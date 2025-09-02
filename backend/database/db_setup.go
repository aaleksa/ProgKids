package db

import (
	"database/sql"
	"fmt"
	"github.com/joho/godotenv"
	"os"
	"path/filepath"

	_ "github.com/mattn/go-sqlite3"
)

func SetupDatabase() error {
	// Отримуємо шлях до бази або використовуємо дефолт
	dbPath := os.Getenv("DB_PATH")
	if dbPath == "" {
		dbPath = filepath.Join("app", "database", "forum.db")
	}

	// Створюємо директорію бази, якщо її немає
	dbDir := filepath.Dir(dbPath)
	if err := os.MkdirAll(dbDir, 0755); err != nil {
		return fmt.Errorf("failed to create database directory '%s': %v", dbDir, err)
	}

	// Відкриваємо або створюємо базу
	db, err := sql.Open("sqlite3", dbPath)
	if err != nil {
		return fmt.Errorf("failed to open database: %v", err)
	}
	defer db.Close()

	// Перевірка підключення
	if err := db.Ping(); err != nil {
		return fmt.Errorf("database connection failed: %v", err)
	}

	// Увімкнення підтримки зовнішніх ключів
	if _, err := db.Exec(`PRAGMA foreign_keys = ON;`); err != nil {
		return fmt.Errorf("failed to enable foreign keys: %v", err)
	}

	fmt.Printf("Database successfully initialized at: %s\n", dbPath)

	// SQL schema for table creation
	schema := `
	CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    avatar_url TEXT DEFAULT NULL,
    progress INTEGER DEFAULT 0,
    verified BOOLEAN DEFAULT FALSE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

	CREATE TABLE IF NOT EXISTS sessions (
    id TEXT PRIMARY KEY,      
    user_id INTEGER NOT NULL,
    expires_at DATETIME NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
);

	CREATE TABLE IF NOT EXISTS password_resets (
		id INTEGER PRIMARY KEY AUTOINCREMENT,
		user_id INTEGER NOT NULL,
		token TEXT NOT NULL,
		expires_at DATETIME NOT NULL,
		FOREIGN KEY (user_id) REFERENCES users(id)
	);
	`

	// Execute schema to create tables
	if _, err := db.Exec(schema); err != nil {
		return fmt.Errorf("failed to create tables: %v", err)
	}

	// Check if admin already exists in the users table
	var count int
	err = db.QueryRow(`SELECT COUNT(*) FROM users WHERE role = 'admin'`).Scan(&count)
	if err != nil {
		return fmt.Errorf("failed to check admin existence: %v", err)
	}

	if count == 0 {
		// If there is no admin, create one
		adminUsername := "admin"
		adminEmail := "admin@example.com"
		adminPassword := "admin123"
		passwordHash := adminPassword // тимчасово, якщо немає функції хешування

		_, err := db.Exec(`INSERT INTO users (username, email, password, role) VALUES (?, ?, ?, 'admin')`,
			adminUsername, adminEmail, passwordHash)
		if err != nil {
			return fmt.Errorf("failed to create admin user: %v", err)
		}

		fmt.Println("Admin user created with username 'admin' and password 'admin123'")
	}

	return nil
}

func OpenDatabase() (*sql.DB, error) {
	// Завантажуємо .env (опціонально, щоб брати шлях до БД із змінних)
	_ = godotenv.Load()

	path := os.Getenv("DB_PATH")
	if path == "" {
		path = "./progkids.db" // дефолтне ім’я, якщо не задано
	}

	// Підключення до SQLite (звичайна БД без шифрування)
	db, err := sql.Open("sqlite3", path)
	if err != nil {
		return nil, err
	}

	// Перевірка з’єднання
	if err = db.Ping(); err != nil {
		db.Close()
		return nil, err
	}

	return db, nil
}