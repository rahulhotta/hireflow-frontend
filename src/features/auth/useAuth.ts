import { createContext, useContext } from 'react'
import type { CurrentUser } from '../../types/auth.ts'

export interface AuthContextValue {
  user: CurrentUser | null
  loading: boolean
  refreshUser: () => Promise<void>
  logout: () => Promise<void>
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
