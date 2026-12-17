import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { authApi } from '../../api/authApi.ts'
import type { CurrentUser } from '../../types/auth.ts'
import { AuthContext, type AuthContextValue } from './useAuth.ts'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<CurrentUser | null>(null)
  const [loading, setLoading] = useState(true)

  const refreshUser = useCallback(async () => {
    try {
      setUser(await authApi.me())
    } catch {
      // 401 simply means "not signed in", not an error worth surfacing.
      setUser(null)
    }
  }, [])

  const logout = useCallback(async () => {
    try {
      await authApi.logout()
    } catch {
      // Ignore server failure; local state is still cleared below.
    }
    setUser(null)
  }, [])

  useEffect(() => {
    authApi
      .me()
      .then(setUser)
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [])

  const value = useMemo<AuthContextValue>(
    () => ({ user, loading, refreshUser, logout }),
    [user, loading, refreshUser, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
