import { useEffect, useState } from 'react'
import { Alert, Box, Button, Typography } from '@mui/material'
import { Google, WorkOutlineRounded } from '@mui/icons-material'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { authApi } from '../../api/authApi.ts'
import { APP_NAME, ROUTES } from '../../constants/index.ts'
import styles from './LoginPage.module.css'

const GOOGLE_AUTH_FAILED = 'google_auth_failed'

export function LoginPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const [authFailed] = useState(() => searchParams.get('error') === GOOGLE_AUTH_FAILED)
  const [signingIn, setSigningIn] = useState(false)

  // Drop the query param so a refresh doesn't show the error again.
  useEffect(() => {
    if (searchParams.has('error')) {
      navigate(ROUTES.login, { replace: true })
    }
  }, [searchParams, navigate])

  // Re-enable the button if the browser restores this page from the back/forward cache.
  useEffect(() => {
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        setSigningIn(false)
      }
    }
    window.addEventListener('pageshow', handlePageShow)
    return () => window.removeEventListener('pageshow', handlePageShow)
  }, [])

  return (
    <Box className={styles.page}>
      <Box className={styles.hero}>
        <Box className={styles.brand}>
          <Box className={styles.brandIcon}>
            <WorkOutlineRounded className={styles.brandIconSvg} />
          </Box>
          <Typography variant="h6" className={styles.brandTitle}>
            {APP_NAME}
          </Typography>
        </Box>

        <Box className={styles.heroContent}>
          <Typography variant="h3" className={styles.heroTitle}>
            Find your next career milestone.
          </Typography>
          <Typography className={styles.heroSubtitle}>
            Join thousands of professionals finding their dream jobs with {APP_NAME}.
            Your next opportunity is just one login away.
          </Typography>

          <Box className={styles.socialProof}>
            <Typography variant="body2" className={styles.socialText}>
              +12k people joined this week
            </Typography>
          </Box>
        </Box>
      </Box>

      <Box className={styles.formColumn}>
        <Box className={styles.formColumnInner}>
          <Box className={styles.formWrapper}>
            <Typography variant="h4" component="h1" className={styles.title}>
              Welcome back
            </Typography>
            <Typography variant="body2" className={styles.subtitle}>
              Sign in with your Google account to continue.
            </Typography>

            {authFailed && (
              <Alert severity="error" className={styles.alert}>
                Google sign-in failed or was cancelled. Please try again.
              </Alert>
            )}

            <Button
              href={authApi.googleLoginUrl}
              variant="contained"
              fullWidth
              size="large"
              startIcon={<Google />}
              disabled={signingIn}
              onClick={() => setSigningIn(true)}
              className={styles.submitButton}
            >
              {signingIn ? 'Signing you in…' : 'Sign in with Google'}
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  )
}
