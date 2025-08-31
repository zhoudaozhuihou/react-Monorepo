# @project/admin

Enterprise-grade React admin dashboard and user management components built with Material-UI and TypeScript.

## Features

- 📊 **Admin Dashboard** - Comprehensive dashboard with statistics and analytics
- 👥 **User Management** - Full-featured user management with DataGrid
- 🎨 **Material-UI Integration** - Built with Material-UI v5 and X-Data-Grid
- 📱 **Responsive Design** - Mobile-first responsive components
- ♿ **Accessibility** - Full ARIA support and keyboard navigation
- 🔧 **TypeScript** - Full TypeScript support with comprehensive types
- 🧪 **Tested** - Comprehensive test coverage with Vitest
- 🔐 **Role-based Access** - Built-in role-based access control

## Installation

```bash
npm install @project/admin
# or
yarn add @project/admin
# or
pnpm add @project/admin
```

## Peer Dependencies

This package requires the following peer dependencies:

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "@project/login": "^1.0.0"
}
```

## Usage

### Basic Dashboard

```tsx
import { Dashboard } from '@project/admin';
import { AuthProvider } from '@project/login';

function App() {
  return (
    <AuthProvider>
      <Dashboard />
    </AuthProvider>
  );
}
```

### User Management

```tsx
import { UserManagement } from '@project/admin';
import { AuthProvider } from '@project/login';

function App() {
  const handleUserUpdate = (updatedUser) => {
    console.log('User updated:', updatedUser);
    // Your update logic here
  };

  const handleUserDelete = (userId) => {
    console.log('User deleted:', userId);
    // Your delete logic here
  };

  return (
    <AuthProvider>
      <UserManagement 
        onUserUpdate={handleUserUpdate}
        onUserDelete={handleUserDelete}
      />
    </AuthProvider>
  );
}
```

### Custom Dashboard Stats

```tsx
import { Dashboard } from '@project/admin';

function CustomDashboard() {
  const customStats = {
    totalUsers: 1250,
    activeUsers: 892,
    newUsersThisMonth: 45,
    totalRevenue: 125000,
  };

  return <Dashboard stats={customStats} />;
}
```

## API Reference

### Dashboard

A comprehensive admin dashboard component with statistics and recent activity.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `stats` | `DashboardStats` | - | Custom dashboard statistics |
| `className` | `string` | - | Additional CSS class |

#### DashboardStats

```tsx
interface DashboardStats {
  totalUsers: number;
  activeUsers: number;
  newUsersThisMonth: number;
  totalRevenue: number;
}
```

### UserManagement

A full-featured user management component with DataGrid integration.

#### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `onUserUpdate` | `(user: UserData) => void` | - | User update handler |
| `onUserDelete` | `(userId: string) => void` | - | User delete handler |
| `className` | `string` | - | Additional CSS class |

#### UserData

```tsx
interface UserData {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  status: 'active' | 'inactive' | 'pending';
  createdAt: string;
  lastLogin: string;
}
```

## Features

### Role-based Access Control

Both components automatically check for admin privileges using the `useAuth` hook from `@project/login`. Non-admin users will see an access denied message.

### DataGrid Features

The UserManagement component includes:

- **Sorting** - Click column headers to sort
- **Filtering** - Built-in filtering capabilities
- **Pagination** - Configurable page sizes
- **Row Selection** - Select multiple rows
- **Inline Editing** - Edit user details in a dialog
- **Actions** - View, edit, and delete actions per row

### Responsive Design

All components are fully responsive and work well on:

- Desktop computers
- Tablets
- Mobile devices

## Styling

The components use Material-UI's theming system and can be customized using:

- Material-UI theme overrides
- CSS-in-JS styling
- Tailwind CSS classes (if available)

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

## Examples

### Custom Theme Integration

```tsx
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { Dashboard, UserManagement } from '@project/admin';
import { AuthProvider } from '@project/login';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Dashboard />
        <UserManagement />
      </AuthProvider>
    </ThemeProvider>
  );
}
```

### Custom User Actions

```tsx
import { UserManagement } from '@project/admin';

function CustomUserManagement() {
  const handleUserUpdate = async (updatedUser) => {
    try {
      const response = await fetch(`/api/users/${updatedUser.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedUser),
      });
      
      if (!response.ok) {
        throw new Error('Failed to update user');
      }
      
      // Show success message
      console.log('User updated successfully');
    } catch (error) {
      // Handle error
      console.error('Error updating user:', error);
    }
  };

  const handleUserDelete = async (userId) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const response = await fetch(`/api/users/${userId}`, {
          method: 'DELETE',
        });
        
        if (!response.ok) {
          throw new Error('Failed to delete user');
        }
        
        // Show success message
        console.log('User deleted successfully');
      } catch (error) {
        // Handle error
        console.error('Error deleting user:', error);
      }
    }
  };

  return (
    <UserManagement 
      onUserUpdate={handleUserUpdate}
      onUserDelete={handleUserDelete}
    />
  );
}
```

## License

MIT
