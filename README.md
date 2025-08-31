# Enterprise React Monorepo

A modern, enterprise-grade React monorepo built with Yarn Workspaces, Turborepo, Vite, Material UI, and TypeScript.

## 🚀 Features

- **Monorepo Architecture**: Yarn Workspaces + Turborepo for efficient package management
- **Modern Tech Stack**: React 18+, Vite, TypeScript, Material UI v5, Tailwind CSS
- **Reusable Modules**: Extensible login and admin packages
- **Full Accessibility**: ARIA labels, keyboard navigation, screen reader support
- **Type Safety**: Comprehensive TypeScript coverage
- **Testing**: Vitest with React Testing Library
- **Code Quality**: ESLint + Prettier configuration

## 📦 Package Structure

```
packages/
├── app/          # Main application
├── login/        # Reusable login module (@project/login)
└── admin/        # Reusable admin module (@project/admin)
```

### 📦 独立包发布

`@project/login` 和 `@project/admin` 可以作为独立的 npm 包发布：

#### @project/login
- 🔐 企业级登录组件库
- 🎯 可扩展的登录表单
- 🔧 认证上下文管理
- 📱 响应式设计
- ♿ 完整的无障碍支持

#### @project/admin  
- 📊 管理仪表板组件
- 👥 用户管理系统
- 🎨 Material-UI 集成
- 🔐 基于角色的访问控制
- 📱 响应式设计

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+
- Yarn 1.22+

### Installation

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build all packages
yarn build

# Run tests
yarn test

# Lint code
yarn lint
```

## 📋 Available Scripts

- `pnpm dev` - Start development server for all packages
- `pnpm build` - Build all packages
- `pnpm test` - Run tests across all packages
- `pnpm lint` - Lint all packages
- `pnpm format` - Format code with Prettier
- `pnpm type-check` - Run TypeScript type checking

### 📦 包发布脚本

- `pnpm build:packages` - 构建所有可发布包
- `pnpm test:packages` - 测试所有可发布包
- `pnpm publish:login` - 发布 login 包
- `pnpm publish:admin` - 发布 admin 包
- `pnpm publish:all` - 发布所有包

## 🔐 Authentication

The login module provides:

- **LoginForm**: Extensible form component with slots for customization
- **AuthContext**: Authentication state management
- **useAuth**: Hook for accessing auth state and methods

### Demo Credentials

- **Admin**: `admin@example.com` / `admin123`
- **User**: `user@example.com` / `user123`

## 🎨 Customization

### Login Form Slots

```tsx
import { LoginForm } from '@project/login';

<LoginForm
  slots={{
    usernameInput: CustomEmailInput,
    passwordInput: CustomPasswordInput,
    submitButton: CustomSubmitButton,
  }}
  onSubmit={handleCustomLogin}
/>
```

### Theme Customization

```tsx
import { createTheme } from '@mui/material/styles';

const customTheme = createTheme({
  palette: {
    primary: {
      main: '#your-color',
    },
  },
});
```

## 🧪 Testing

```bash
# Run tests for specific package
cd packages/login && yarn test

# Run tests with coverage
yarn test --coverage
```

## 📦 Publishing

Each package can be published independently:

```bash
cd packages/login
yarn build
npm publish
```

## 🏗️ Architecture

### Login Package (@project/login)

- **LoginForm**: Extensible form with validation and accessibility
- **AuthContext**: Context provider with custom login support
- **useAuth**: Hook for authentication state management

### Admin Package (@project/admin)

- **Dashboard**: Admin dashboard with statistics and overview
- **UserManagement**: User management with data grid
- **Role-based access control**

### App Package (@project/app)

- **Main application** integrating all modules
- **Routing** with protected routes
- **Theme provider** and global styling

## 🔧 Development

### Adding New Packages

1. Create package directory in `packages/`
2. Add package.json with workspace dependencies
3. Configure Vite for library/app mode
4. Update root turbo.json pipelines

### Code Style

- Use TypeScript for all new code
- Follow ESLint configuration
- Use Prettier for formatting
- Write tests for new components

## 📄 License

MIT License - see LICENSE file for details.
