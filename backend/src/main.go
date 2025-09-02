package main

import (
	"log"
	"net/http"

	db "ProgKids/backend/database"
	"ProgKids/backend/src/handlers"
	"ProgKids/backend/src/middleware"
	"ProgKids/backend/src/security"
)

func main() {
	// Ініціалізація секрету для HMAC
	security.InitHMACSecret()

	// Ініціалізація бази даних
	if err := db.SetupDatabase(); err != nil {
		log.Fatalf("Failed to setup database: %v", err)
	}

	// Відкриваємо коннект до БД, щоб передавати його у middleware
	conn, err := db.OpenDatabase()
	if err != nil {
		log.Fatalf("DB connection error: %v", err)
	}
	defer conn.Close()

	// Обгортаємо SignUpHandler через AuthMiddleware
	http.HandleFunc("/signup", middleware.AuthMiddleware(conn, handlers.SignUpHandler))

	log.Println("✅ Server started on :8080")
	log.Fatal(http.ListenAndServe(":8080", nil))
}
