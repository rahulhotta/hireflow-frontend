import axios from 'axios'
import { env } from '../config/env.ts'
import { ROUTES } from '../constants/index.ts'
import { toApiError } from './ApiError.ts'

export const axiosClient = axios.create({
  baseURL: env.apiBaseUrl,
  // Send/receive the HttpOnly auth cookie on cross-origin requests.
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const apiError = toApiError(error)
    // A 401 from /auth/me just means "signed out" and is handled by AuthProvider.
    const isSessionProbe = axios.isAxiosError(error) && !!error.config?.url?.endsWith('/auth/me')
    // Any other 401 means the cookie expired or was revoked: hard-redirect so all in-memory state resets.
    if (apiError.statusCode === 401 && !isSessionProbe && window.location.pathname !== ROUTES.login) {
      window.location.assign(ROUTES.login)
    }
    return Promise.reject(apiError)
  },
)
