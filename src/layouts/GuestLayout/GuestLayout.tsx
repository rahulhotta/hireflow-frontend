import { Navigate, Outlet } from 'react-router-dom'
import { LoadingScreen } from '../../components/common/LoadingScreen/LoadingScreen.tsx'
import { ROUTES } from '../../constants/index.ts'
import { useAuth } from '../../features/auth/useAuth.ts'

// Guest-only guard: authenticated users are bounced to home so they can't
// reach /login via the back button or by typing the URL.
export function GuestLayout() {
  const { user, loading } = useAuth()

  if (loading) {
    return <LoadingScreen />
  }

  if (user) {
    return <Navigate to={ROUTES.home} replace />
  }

  return <Outlet />
}
