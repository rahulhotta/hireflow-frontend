export interface LogoutResponse {
  status: string
  message: string
}

export interface CurrentUser {
  id: string
  full_name: string
  email: string
  is_active: boolean
  created_at: string
}
