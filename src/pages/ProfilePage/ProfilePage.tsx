import { useState, type ReactNode } from 'react'
import {
  Alert,
  Box,
  Button,
  Chip,
  CircularProgress,
  Container,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Typography,
} from '@mui/material'
import { ArrowBack, LockReset } from '@mui/icons-material'
import { Link as RouterLink } from 'react-router-dom'
import { ROUTES } from '../../constants/index.ts'
import { useCurrentUser } from '../../features/auth/useCurrentUser.ts'
import { ChangePasswordDialog } from '../../features/auth/ChangePasswordDialog/ChangePasswordDialog.tsx'
import { formatDate } from '../../utils/format.ts'
import styles from './ProfilePage.module.css'

export function ProfilePage() {
  const { user, loading, error } = useCurrentUser()
  const [dialogOpen, setDialogOpen] = useState(false)
  const [successMessage, setSuccessMessage] = useState<string | null>(null)

  const handleSuccess = (message: string) => {
    setDialogOpen(false)
    setSuccessMessage(message)
  }

  const rows: { label: string; value: ReactNode }[] = user
    ? [
        { label: 'Full name', value: user.full_name },
        { label: 'Email', value: user.email },
        {
          label: 'Status',
          value: (
            <Chip
              size="small"
              label={user.is_active ? 'Active' : 'Inactive'}
              color={user.is_active ? 'success' : 'default'}
            />
          ),
        },
        { label: 'Member since', value: formatDate(user.created_at) },
        { label: 'User ID', value: user.id },
      ]
    : []

  return (
    <Container maxWidth="md" sx={{ py: 6 }}>
      <Button
        component={RouterLink}
        to={ROUTES.home}
        startIcon={<ArrowBack />}
        className={styles.actionButton}
        sx={{ mb: 2 }}
      >
        Back to home
      </Button>

      <Box className={styles.header}>
        <Typography variant="h4" component="h1" className={styles.title}>
          Profile
        </Typography>
        <Button
          variant="contained"
          startIcon={<LockReset />}
          onClick={() => {
            setSuccessMessage(null)
            setDialogOpen(true)
          }}
          disabled={!user}
          className={styles.actionButton}
        >
          Change password
        </Button>
      </Box>

      {successMessage && (
        <Alert
          severity="success"
          className={styles.alert}
          onClose={() => setSuccessMessage(null)}
        >
          {successMessage}
        </Alert>
      )}

      {loading ? (
        <Box className={styles.loading}>
          <CircularProgress />
        </Box>
      ) : error ? (
        <Alert severity="error">{error}</Alert>
      ) : (
        <TableContainer component={Paper} variant="outlined">
          <Table aria-label="Profile details">
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.label} sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
                  <TableCell component="th" scope="row" className={styles.labelCell}>
                    {row.label}
                  </TableCell>
                  <TableCell>{row.value}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <ChangePasswordDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        onSuccess={handleSuccess}
      />
    </Container>
  )
}
