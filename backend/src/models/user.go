package models

type User struct {
	ID          int    `json:"id"`
	Nickname    string `json:"nickname"`
	ParentEmail string `json:"parentEmail"`
	Avatar      string `json:"avatar"`
	Progress    int    `json:"progress"`
}

type AuthRequest struct {
	Nickname    string `json:"nickname"`
	ParentEmail string `json:"parentEmail"`
	Avatar      string `json:"avatar"`
	Password    string `json:"password"`
}

type AuthResponse struct {
	UID   int    `json:"uid,omitempty"`
	Error string `json:"error,omitempty"`
}