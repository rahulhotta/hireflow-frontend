import { useState } from 'react'
import { Controller, useForm, type Control, type FieldErrors } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  InputAdornment,
  Stack,
  TextField,
  Typography,
} from '@mui/material'
import { LockOutlined, Visibility, VisibilityOff } from '@mui/icons-material'
import { authApi } from '../../../api/authApi.ts'
import { toApiError } from '../../../api/ApiError.ts'
import { changePasswordSchema, type ChangePasswordFormValues } from './changePasswordSchema.ts'
import styles from './ChangePasswordDialog.module.css'

interface ChangePasswordDialogProps {
  open: boolean
  onClose: () => void
  onSuccess: (message: string) => void
}

const DEFAULT_VALUES: ChangePasswordFormValues = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
}

export function ChangePasswordDialog({ open, onClose, onSuccess }: ChangePasswordDialogProps) {
  const [submitError, setSubmitError] = useState<string | null>(null)

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
    defaultValues: DEFAULT_VALUES,
  })

  const handleClose = () => {
    if (isSubmitting) return
    reset(DEFAULT_VALUES)
    setSubmitError(null)
    onClose()
  }

  const submitHandler = handleSubmit(async (values) => {
    setSubmitError(null)
    try {
      const response = await authApi.changePassword({
        password: values.newPassword,
        current_password: values.currentPassword,
      })
      reset(DEFAULT_VALUES)
      onSuccess(response.message)
    } catch (error) {
      setSubmitError(toApiError(error).message)
    }
  })

  return (
    <Dialog open={open} onClose={handleClose} fullWidth maxWidth="xs">
      <Box component="form" onSubmit={(event) => void submitHandler(event)} noValidate>
        <DialogTitle sx={{ fontWeight: 700 }}>Change password</DialogTitle>
        <DialogContent>
          {submitError && (
            <Alert severity="error" className={styles.alert}>
              {submitError}
            </Alert>
          )}
          <Stack spacing={2.5} sx={{ pt: 1 }}>
            <PasswordField
              name="currentPassword"
              label="Current Password"
              placeholder="Enter your current password"
              autoComplete="current-password"
              control={control}
              errors={errors}
            />
            <PasswordField
              name="newPassword"
              label="New Password"
              placeholder="Enter a new password"
              autoComplete="new-password"
              control={control}
              errors={errors}
            />
            <PasswordField
              name="confirmPassword"
              label="Confirm Password"
              placeholder="Re-enter your new password"
              autoComplete="new-password"
              control={control}
              errors={errors}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleClose} disabled={isSubmitting} className={styles.actionButton}>
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isSubmitting}
            className={styles.actionButton}
          >
            {isSubmitting ? 'Updating…' : 'Submit'}
          </Button>
        </DialogActions>
      </Box>
    </Dialog>
  )
}

interface PasswordFieldProps {
  name: keyof ChangePasswordFormValues
  label: string
  placeholder: string
  autoComplete: string
  control: Control<ChangePasswordFormValues>
  errors: FieldErrors<ChangePasswordFormValues>
}

function PasswordField({
  name,
  label,
  placeholder,
  autoComplete,
  control,
  errors,
}: PasswordFieldProps) {
  const [visible, setVisible] = useState(false)

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => (
        <Box>
          <Typography component="label" htmlFor={name} variant="body2" className={styles.fieldLabel}>
            {label}
          </Typography>
          <TextField
            {...field}
            id={name}
            type={visible ? 'text' : 'password'}
            placeholder={placeholder}
            fullWidth
            size="small"
            autoComplete={autoComplete}
            error={Boolean(errors[name])}
            helperText={errors[name]?.message}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LockOutlined fontSize="small" className={styles.inputIcon} />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label={visible ? 'Hide password' : 'Show password'}
                      onClick={() => setVisible((prev) => !prev)}
                      edge="end"
                      size="small"
                    >
                      {visible ? <VisibilityOff fontSize="small" /> : <Visibility fontSize="small" />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      )}
    />
  )
}
