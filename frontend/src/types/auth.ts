export interface AuthUser {
  id: string
  name: string
  email: string
  role: string
}

export interface AuthResponse {
  success: true
  accessToken: string
  user: AuthUser
}
