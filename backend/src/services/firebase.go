package services

import (
    "context"
    "fmt"
    firebase "firebase.google.com/go/v4"
    "cloud.google.com/go/firestore"
    "google.golang.org/api/option"
)

// Ініціалізація Firebase Admin SDK
func InitFirebase() (*firebase.App, *firestore.Client, error) {
    ctx := context.Background()
    sa := option.WithCredentialsFile("path/to/serviceAccountKey.json")
    app, err := firebase.NewApp(ctx, nil, sa)
    if err != nil {
        return nil, nil, fmt.Errorf("failed to init firebase app: %v", err)
    }

    fsClient, err := app.Firestore(ctx)
    if err != nil {
        return nil, nil, fmt.Errorf("failed to init firestore client: %v", err)
    }

    return app, fsClient, nil
}
