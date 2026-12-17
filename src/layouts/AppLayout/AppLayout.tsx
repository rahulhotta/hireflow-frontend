import { Suspense } from 'react'
import { Navigate, Outlet } from 'react-router-dom'
import { TopBar } from '../../components/common/TopBar/TopBar.tsx'
import { LoadingScreen } from '../../components/common/LoadingScreen/LoadingScreen.tsx'
import { ROUTES } from '../../constants/index.ts'
import { useAuth } from '../../features/auth/useAuth.ts'

export function AppLayout() {
  const { user, loading } = useAuth()

  // Wait for /auth/me before deciding, or a just-signed-in user would flicker to /login.
  if (loading) {
    return <LoadingScreen />
  }

  if (!user) {
    return <Navigate to={ROUTES.login} replace />
  }

  return (
    <>
      <TopBar />
      <Suspense fallback={<LoadingScreen />}>
        <Outlet />
      </Suspense>
    </>
  )
}
