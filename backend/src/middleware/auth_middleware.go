package middleware

import (
	"context"
	"database/sql"
	"net/http"
	"time"

	"ProgKids/backend/src/security"
)

type contextKey string

const UserIDKey contextKey = "userID"

func AuthMiddleware(db *sql.DB, next http.HandlerFunc) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		cookie, err := r.Cookie("session_id")
		if err != nil {
			ctx := context.WithValue(r.Context(), UserIDKey, 0)
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		// ✅ Використовуємо HMAC валідацію
		sessionID, ok := security.VerifySignedSessionID(cookie.Value)
		if !ok {
			ctx := context.WithValue(r.Context(), UserIDKey, 0)
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		var userID int
		var expiresAt time.Time
		err = db.QueryRow("SELECT user_id, expires_at FROM sessions WHERE id = ?", sessionID).
			Scan(&userID, &expiresAt)
		if err != nil {
			ctx := context.WithValue(r.Context(), UserIDKey, 0)
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		if time.Now().After(expiresAt) {
			ctx := context.WithValue(r.Context(), UserIDKey, 0)
			next.ServeHTTP(w, r.WithContext(ctx))
			return
		}

		// ✅ Автоматичне оновлення
		if time.Until(expiresAt) < time.Hour {
			newExpiry := time.Now().Add(24 * time.Hour)
			_, _ = db.Exec("UPDATE sessions SET expires_at = ? WHERE id = ?", newExpiry, sessionID)
			security.SetSessionCookie(w, sessionID, newExpiry, false) // secure=true на проді
		}

		ctx := context.WithValue(r.Context(), UserIDKey, userID)
		next.ServeHTTP(w, r.WithContext(ctx))
	}
}
