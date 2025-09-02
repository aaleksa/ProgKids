package handlers

// import (
//     "context"
//     // "encoding/json"
//     "net/http"

//     firebase "firebase.google.com/go/v4"
//     "ProgKids/backend/src/services"
// )

// func GetProfileHandler(w http.ResponseWriter, r *http.Request) {
//     ctx := context.Background()

//     idToken := r.Header.Get("Authorization")
//     if idToken == "" {
//         http.Error(w, "Unauthorized", http.StatusUnauthorized)
//         return
//     }

//     // 1. Ініціалізуємо Firebase
//     app, _ := firebase.NewApp(ctx, nil)
//     authClient, _ := app.Auth(ctx)

//     // 2. Перевіряємо токен
//     token, err := authClient.VerifyIDToken(ctx, idToken)
//     if err != nil {
//         http.Error(w, "Invalid token", http.StatusUnauthorized)
//         return
//     }

//     // 3. Firestore клієнт
//    app, fsClient, err := services.InitFirebase()
//     if err != nil {
//         http.Error(w, "Firestore init error", http.StatusInternalServerError)
//         return
//     }
//     defer fsClient.Close()

    // 4. Виклик сервісу
    // profile, err := services.GetUserProfile(ctx, fsClient, token.UID)
    // if err != nil {
    //     http.Error(w, "Failed to get profile", http.StatusInternalServerError)
    //     return
    // }
    // if profile == nil {
    //     http.Error(w, "Profile not found", http.StatusNotFound)
    //     return
    // }

    // w.Header().Set("Content-Type", "application/json")
    // json.NewEncoder(w).Encode(profile)
// }
