# 独立包使用示例

本示例展示如何在其他项目中使用 `@project/login` 和 `@project/admin` 包。

## 安装依赖

```bash
# 安装登录包
npm install @project/login

# 安装管理包
npm install @project/admin

# 安装必要的 peer dependencies
npm install react react-dom @mui/material @emotion/react @emotion/styled
```

## 基本使用示例

### 1. 登录表单

```tsx
import React from 'react';
import { LoginForm, AuthProvider } from '@project/login';
import { ThemeProvider, createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <div style={{ padding: '20px' }}>
          <LoginForm />
        </div>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
```

### 2. 管理仪表板

```tsx
import React from 'react';
import { Dashboard, UserManagement } from '@project/admin';
import { AuthProvider } from '@project/login';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/admin" element={<Dashboard />} />
            <Route path="/admin/users" element={<UserManagement />} />
          </Routes>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
```

### 3. 完整应用示例

```tsx
import React from 'react';
import { LoginForm, AuthProvider, useAuth } from '@project/login';
import { Dashboard, UserManagement } from '@project/admin';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2',
    },
  },
});

function Navigation() {
  const { authState, logout } = useAuth();

  if (!authState.isAuthenticated) {
    return null;
  }

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Admin Panel
        </Typography>
        <Button color="inherit" component={Link} to="/admin">
          Dashboard
        </Button>
        <Button color="inherit" component={Link} to="/admin/users">
          Users
        </Button>
        <Button color="inherit" onClick={logout}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}

function ProtectedRoute({ children }) {
  const { authState } = useAuth();
  
  if (!authState.isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function App() {
  return (
    <ThemeProvider theme={theme}>
      <AuthProvider>
        <Router>
          <Navigation />
          <Box sx={{ p: 3 }}>
            <Routes>
              <Route path="/login" element={<LoginForm />} />
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute>
                    <Dashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/users" 
                element={
                  <ProtectedRoute>
                    <UserManagement />
                  </ProtectedRoute>
                } 
              />
              <Route path="/" element={<Navigate to="/login" replace />} />
            </Routes>
          </Box>
        </Router>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
```

## 自定义配置

### 自定义登录逻辑

```tsx
import { AuthProvider } from '@project/login';

function App() {
  const customLogin = async (credentials) => {
    // 调用你的 API
    const response = await fetch('/api/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(credentials),
    });
    
    if (!response.ok) {
      throw new Error('Login failed');
    }
    
    return response.json();
  };

  return (
    <AuthProvider customLogin={customLogin}>
      <LoginForm />
    </AuthProvider>
  );
}
```

### 自定义用户管理回调

```tsx
import { UserManagement } from '@project/admin';

function App() {
  const handleUserUpdate = async (updatedUser) => {
    const response = await fetch(`/api/users/${updatedUser.id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedUser),
    });
    
    if (!response.ok) {
      throw new Error('Failed to update user');
    }
  };

  const handleUserDelete = async (userId) => {
    const response = await fetch(`/api/users/${userId}`, {
      method: 'DELETE',
    });
    
    if (!response.ok) {
      throw new Error('Failed to delete user');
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

## 样式定制

### 使用 Tailwind CSS

```tsx
import { LoginForm } from '@project/login';

function CustomLoginForm() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full">
        <LoginForm className="bg-white shadow-lg rounded-lg p-8" />
      </div>
    </div>
  );
}
```

### 自定义 Material-UI 主题

```tsx
import { createTheme } from '@mui/material/styles';

const customTheme = createTheme({
  palette: {
    primary: {
      main: '#2196f3',
      light: '#64b5f6',
      dark: '#1976d2',
    },
    secondary: {
      main: '#f50057',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 8,
        },
      },
    },
  },
});
```

## 类型安全

所有组件都提供完整的 TypeScript 类型定义：

```tsx
import { LoginForm, AuthProvider, useAuth } from '@project/login';
import { Dashboard, UserManagement } from '@project/admin';
import type { LoginCredentials, User, AuthState } from '@project/login';
import type { UserData, DashboardStats } from '@project/admin';

// 类型安全的组件使用
function TypedExample() {
  const { authState, login } = useAuth();
  
  const handleLogin = (credentials: LoginCredentials) => {
    login(credentials);
  };
  
  const handleUserUpdate = (user: UserData) => {
    console.log('Updated user:', user);
  };
  
  return (
    <AuthProvider>
      <LoginForm onSubmit={handleLogin} />
      {authState.isAuthenticated && (
        <>
          <Dashboard />
          <UserManagement onUserUpdate={handleUserUpdate} />
        </>
      )}
    </AuthProvider>
  );
}
```

## 注意事项

1. **Peer Dependencies**: 确保安装了所有必要的 peer dependencies
2. **主题提供**: 建议使用 Material-UI 的 ThemeProvider 包装应用
3. **路由**: 管理组件需要 React Router 进行导航
4. **认证**: 管理组件依赖于 @project/login 的认证状态
5. **样式**: 确保正确导入 Material-UI 的样式
