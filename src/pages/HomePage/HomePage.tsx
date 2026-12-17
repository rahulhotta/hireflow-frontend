import { Button, Container, Stack, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { ROUTES } from '../../constants/index.ts'
import { useAuth } from '../../features/auth/useAuth.ts'

export function HomePage() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  const handleLogout = async () => {
    await logout()
    navigate(ROUTES.login, { replace: true })
  }

  return (
    <Container maxWidth="md" sx={{ py: 8 }}>
      <Stack spacing={3} sx={{ alignItems: 'flex-start' }}>
        <Typography variant="h3" component="h1">
          Welcome, {user?.full_name}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {user?.email}
        </Typography>
        <Button variant="contained" onClick={handleLogout}>
          Log out
        </Button>
      </Stack>
    </Container>
  )
}
