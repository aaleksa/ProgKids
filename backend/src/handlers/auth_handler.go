package handlers

import (
	"database/sql"
	"encoding/json"
	"net/http"

	db "ProgKids/backend/database"
	"ProgKids/backend/src/security"
	"ProgKids/backend/src/models"
)

func SignUpHandler(w http.ResponseWriter, r *http.Request) {
	if r.Method != http.MethodPost {
		http.Error(w, "Method not allowed", http.StatusMethodNotAllowed)
		return
	}

	var req models.AuthRequest
	if err := json.NewDecoder(r.Body).Decode(&req); err != nil {
		http.Error(w, "Invalid request body", http.StatusBadRequest)
		return
	}

	dbConn, err := db.OpenDatabase()
	if err != nil {
		http.Error(w, "DB connection error", http.StatusInternalServerError)
		return
	}
	defer dbConn.Close()

	var uid int
	var hashedPwd string
	var verified bool

	err = dbConn.QueryRow("SELECT id, password, verified FROM users WHERE email = ?", req.ParentEmail).
		Scan(&uid, &hashedPwd, &verified)

	if err == sql.ErrNoRows {
		// Користувача ще немає → створюємо
		hashed, err := security.HashPassword(req.Password)
		if err != nil {
			http.Error(w, "Failed to hash password", http.StatusInternalServerError)
			return
		}

		res, err := dbConn.Exec(
			"INSERT INTO users (username, email, password, avatar_url, progress, verified) VALUES (?, ?, ?, ?, ?, ?)",
			req.Nickname, req.ParentEmail, hashed, req.Avatar, 0, false,
		)
		if err != nil {
			http.Error(w, "Failed to create user", http.StatusInternalServerError)
			return
		}
		lastID, _ := res.LastInsertId()
		uid = int(lastID)

		// TODO: надіслати email підтвердження
	} else if err != nil {
		http.Error(w, "DB query error", http.StatusInternalServerError)
		return
	} else {
		// Користувач існує → перевірка пароля
		if !security.CheckPasswordHash(req.Password, hashedPwd) {
			http.Error(w, "Invalid password", http.StatusUnauthorized)
			return
		}
		if !verified {
			// TODO: повторно відправити email підтвердження
			http.Error(w, "Email not verified. Please check your inbox.", http.StatusForbidden)
			return
		}
	}

	// Створення сесії
	if err := security.CreateSession(w, uid, dbConn); err != nil {
		http.Error(w, "Failed to create session", http.StatusInternalServerError)
		return
	}

	w.Header().Set("Content-Type", "application/json")
	json.NewEncoder(w).Encode(models.AuthResponse{UID: uid})
}
