# @project/login

Enterprise-grade React login components and authentication utilities built with Material-UI and TypeScript.

## Features

- 🔐 **Flexible Login Form** - Highly customizable login form with validation
- 🎯 **Authentication Context** - React Context for managing authentication state
- 🎨 **Material-UI Integration** - Built with Material-UI v5 for consistent design
- 📱 **Responsive Design** - Mobile-first responsive components
- ♿ **Accessibility** - Full ARIA support and keyboard navigation
- 🔧 **TypeScript** - Full TypeScript support with comprehensive types
- 🧪 **Tested** - Comprehensive test coverage with Vitest

## Installation

```bash
npm install @project/login
# or
yarn add @project/login
# or
pnpm add @project/login
```

## Peer Dependencies

This package requires the following peer dependencies:

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0"
}
```

## Usage

### Basic Login Form

```tsx
import { LoginForm, AuthProvider } from '@project/login';

function App() {
  return (
    <AuthProvider>
      <LoginForm />
    </AuthProvider>
  );
}
```

### Custom Login Logic

```tsx
import { LoginForm, AuthProvider } from '@project/login';

function App() {
  const customLogin = async (credentials) => {
    // Your custom login logic here
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    return response.json();
  };

  return (
    <AuthProvider customLogin={customLogin}>
      <LoginForm />
    </AuthProvider>
  );
}
```

### Custom Form Slots

```tsx
import { LoginForm } from '@project/login';
import { TextField, Button } from '@mui/material';

function CustomLoginForm() {
  const customSlots = {
    usernameInput: (props) => (
      <TextField
        {...props}
        label="Username"
        variant="outlined"
        fullWidth
      />
    ),
    passwordInput: (props) => (
      <TextField
        {...props}
        label="Password"
        type="password"
        variant="outlined"
        fullWidth
      />
    ),
    submitButton: (props) => (
      <Button
        {...props}
        variant="contained"
        color="primary"
        fullWidth
      >
        Sign In
      </Button>
    ),
  };

  return <LoginForm slots={customSlots} />;
}
```

## API Reference

### LoginForm

A flexible login form component with built-in validation and customization options.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onSubmit` | `(credentials: LoginCredentials) => void` | - | Custom submit handler |
| `slots` | `LoginFormSlots` | - | Custom component slots |
| `className` | `string` | - | Additional CSS class |

#### LoginFormSlots

```tsx
interface LoginFormSlots {
  usernameInput?: React.ComponentType<any>;
  passwordInput?: React.ComponentType<any>;
  submitButton?: React.ComponentType<any>;
}
```

### AuthProvider

Provides authentication context to the component tree.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `customLogin` | `(credentials: LoginCredentials) => Promise<any>` | - | Custom login function |
| `children` | `React.ReactNode` | - | Child components |

### useAuth

Hook to access authentication context.

```tsx
import { useAuth } from '@project/login';

function MyComponent() {
  const { authState, login, logout } = useAuth();
  
  return (
    <div>
      {authState.isAuthenticated ? (
        <button onClick={logout}>Logout</button>
      ) : (
        <button onClick={() => login({ email: 'test@example.com', password: 'password' })}>
          Login
        </button>
      )}
    </div>
  );
}
```

## Types

```tsx
interface LoginCredentials {
  email: string;
  password: string;
}

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'admin';
}

interface AuthState {
  isAuthenticated: boolean;
  user: User | null;
  loading: boolean;
}
```

## Development

```bash
# Install dependencies
pnpm install

# Start development mode
pnpm dev

# Build the package
pnpm build

# Run tests
pnpm test

# Type check
pnpm type-check
```

## License

MIT
