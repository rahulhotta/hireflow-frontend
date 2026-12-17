import { env } from '../config/env.ts'
import type { CurrentUser, LogoutResponse } from '../types/auth.ts'
import { http } from './http.ts'

const GOOGLE_LOGIN_ENDPOINT = '/v1/auth/google/login'
const ME_ENDPOINT = '/v1/auth/me'
const LOGOUT_ENDPOINT = '/v1/auth/logout'

export const authApi = {
  // Full-page navigation only: the backend 302-redirects the whole tab to Google.
  googleLoginUrl: `${env.apiBaseUrl}${GOOGLE_LOGIN_ENDPOINT}`,

  // Authenticated via the HttpOnly cookie set by the Google callback.
  me: (): Promise<CurrentUser> => http.get<CurrentUser>(ME_ENDPOINT),

  logout: (): Promise<LogoutResponse> => http.post<LogoutResponse>(LOGOUT_ENDPOINT),
}
