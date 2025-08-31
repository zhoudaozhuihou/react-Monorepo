export interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface LoginFormProps {
  onSubmit?: (credentials: LoginCredentials) => Promise<void>;
  slots?: {
    usernameInput?: React.ComponentType<{
      value: string;
      onChange: (value: string) => void;
      error?: boolean;
      helperText?: string;
    }>;
    passwordInput?: React.ComponentType<{
      value: string;
      onChange: (value: string) => void;
      error?: boolean;
      helperText?: string;
    }>;
    submitButton?: React.ComponentType<{
      loading: boolean;
      disabled: boolean;
      children: React.ReactNode;
    }>;
  };
  className?: string;
}

export interface AuthContextValue {
  authState: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}

export interface AuthProviderProps {
  children: React.ReactNode;
  customLogin?: (credentials: LoginCredentials) => Promise<User>;
}
