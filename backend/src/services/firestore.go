package services

// import (
//     "context"
//     "fmt"
//     "cloud.google.com/go/firestore"
// 	"ProgKids/backend/src/models"
// )

// func CreateUserProfile(ctx context.Context, fsClient *firestore.Client, uid string, profile models.UserProfile) error {
//     _, err := fsClient.Collection("users").Doc(uid).Set(ctx, profile)
//     if err != nil {
//         return fmt.Errorf("failed to create user profile: %v", err)
//     }
//     return nil
// }

// func GetUserProfile(ctx context.Context, fsClient *firestore.Client, uid string) (*models.UserProfile, error) {
//     docSnap, err := fsClient.Collection("users").Doc(uid).Get(ctx)
//     if err != nil {
//         return nil, fmt.Errorf("failed to get user profile: %v", err)
//     }
//     if !docSnap.Exists() {
//         return nil, nil
//     }

//     var profile models.UserProfile
//     if err := docSnap.DataTo(&profile); err != nil {
//         return nil, fmt.Errorf("failed to parse user profile: %v", err)
//     }
//     return &profile, nil
// }

// func UpdateUserProfile(ctx context.Context, fsClient *firestore.Client, uid string, data map[string]interface{}) error {
//     updates := []firestore.Update{}
//     for k, v := range data {
//         updates = append(updates, firestore.Update{Path: k, Value: v})
//     }
//     _, err := fsClient.Collection("users").Doc(uid).Update(ctx, updates)
//     return err
// }
