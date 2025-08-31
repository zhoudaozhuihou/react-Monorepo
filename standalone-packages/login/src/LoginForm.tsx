import React, { useState } from 'react';
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { LoginFormProps, LoginCredentials } from './types';
import { useAuth } from './AuthContext';

const DefaultUsernameInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}> = ({ value, onChange, error, helperText }) => (
  <TextField
    fullWidth
    label="Email"
    type="email"
    value={value}
    onChange={(e) => onChange(e.target.value)}
    error={error}
    helperText={helperText}
    margin="normal"
    required
    autoComplete="email"
    aria-label="Email address"
  />
);

const DefaultPasswordInput: React.FC<{
  value: string;
  onChange: (value: string) => void;
  error?: boolean;
  helperText?: string;
}> = ({ value, onChange, error, helperText }) => {
  const [showPassword, setShowPassword] = useState(false);

  const handleTogglePassword = () => {
    setShowPassword(!showPassword);
  };

  return (
    <TextField
      fullWidth
      label="Password"
      type={showPassword ? 'text' : 'password'}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      error={error}
      helperText={helperText}
      margin="normal"
      required
      autoComplete="current-password"
      aria-label="Password"
      InputProps={{
        endAdornment: (
          <InputAdornment position="end">
            <IconButton
              aria-label={showPassword ? 'hide password' : 'show password'}
              onClick={handleTogglePassword}
              edge="end"
            >
              {showPassword ? <VisibilityOff /> : <Visibility />}
            </IconButton>
          </InputAdornment>
        ),
      }}
    />
  );
};

const DefaultSubmitButton: React.FC<{
  loading: boolean;
  disabled: boolean;
  children: React.ReactNode;
}> = ({ loading, disabled, children }) => (
  <Button
    type="submit"
    fullWidth
    variant="contained"
    disabled={disabled || loading}
    sx={{ mt: 3, mb: 2 }}
    aria-label="Sign in"
  >
    {loading ? 'Signing in...' : children}
  </Button>
);

export const LoginForm: React.FC<LoginFormProps> = ({
  onSubmit,
  slots = {},
  className,
}) => {
  const { login, authState } = useAuth();
  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: '',
    password: '',
  });
  const [errors, setErrors] = useState<Partial<LoginCredentials>>({});
  const [submitError, setSubmitError] = useState<string>('');

  const UsernameInput = slots.usernameInput || DefaultUsernameInput;
  const PasswordInput = slots.passwordInput || DefaultPasswordInput;
  const SubmitButton = slots.submitButton || DefaultSubmitButton;

  const validateForm = (): boolean => {
    const newErrors: Partial<LoginCredentials> = {};

    if (!credentials.email) {
      newErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(credentials.email)) {
      newErrors.email = 'Email is invalid';
    }

    if (!credentials.password) {
      newErrors.password = 'Password is required';
    } else if (credentials.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitError('');

    if (!validateForm()) {
      return;
    }

    try {
      if (onSubmit) {
        await onSubmit(credentials);
      } else {
        await login(credentials);
      }
    } catch (error) {
      setSubmitError(error instanceof Error ? error.message : 'Login failed');
    }
  };

  const handleEmailChange = (value: string) => {
    setCredentials(prev => ({ ...prev, email: value }));
    if (errors.email) {
      setErrors(prev => ({ ...prev, email: undefined }));
    }
  };

  const handlePasswordChange = (value: string) => {
    setCredentials(prev => ({ ...prev, password: value }));
    if (errors.password) {
      setErrors(prev => ({ ...prev, password: undefined }));
    }
  };

  const isFormValid = credentials.email && credentials.password && !authState.loading;

  return (
    <Box
      component="form"
      onSubmit={handleSubmit}
      className={className}
      sx={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        maxWidth: 400,
        width: '100%',
        mx: 'auto',
      }}
      noValidate
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
        }}
      >
        <Typography component="h1" variant="h4" gutterBottom>
          Sign In
        </Typography>

        {submitError && (
          <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
            {submitError}
          </Alert>
        )}

        <UsernameInput
          value={credentials.email}
          onChange={handleEmailChange}
          error={!!errors.email}
          helperText={errors.email}
        />

        <PasswordInput
          value={credentials.password}
          onChange={handlePasswordChange}
          error={!!errors.password}
          helperText={errors.password}
        />

        <SubmitButton loading={authState.loading} disabled={!isFormValid}>
          Sign In
        </SubmitButton>

        <Typography variant="body2" color="text.secondary" align="center">
          Demo credentials:
          <br />
          Admin: admin@example.com / admin123
          <br />
          User: user@example.com / user123
        </Typography>
      </Paper>
    </Box>
  );
};
