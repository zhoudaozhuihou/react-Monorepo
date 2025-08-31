# 包复制使用指南

本指南介绍如何将 `packages/admin` 和 `packages/login` 包复制到其他项目中使用。

## 🚀 快速开始

### 方法一：使用导出脚本（推荐）

```bash
# 导出 admin 包
pnpm export:admin

# 导出 login 包
pnpm export:login

# 导出所有包
pnpm export:all
```

这将在 `./standalone-packages/` 目录下创建独立的包。

### 方法二：手动复制

```bash
# 直接复制整个目录
cp -r packages/admin /path/to/your/project/components/admin
cp -r packages/login /path/to/your/project/components/login
```

## 📦 包结构说明

### Admin 包结构
```
admin/
├── src/
│   ├── Dashboard.tsx          # 管理仪表板组件
│   ├── UserManagement.tsx     # 用户管理组件
│   └── index.ts              # 导出文件
├── package.json              # 包配置
├── vite.config.ts           # 构建配置
├── tsconfig.json            # TypeScript 配置
├── README.md                # 文档
└── .npmignore               # 发布忽略文件
```

### Login 包结构
```
login/
├── src/
│   ├── LoginForm.tsx         # 登录表单组件
│   ├── AuthContext.tsx       # 认证上下文
│   ├── useAuth.ts           # 认证钩子
│   └── index.ts             # 导出文件
├── package.json             # 包配置
├── vite.config.ts          # 构建配置
├── tsconfig.json           # TypeScript 配置
├── README.md               # 文档
└── .npmignore              # 发布忽略文件
```

## 🔧 在其他项目中使用

### 1. 复制包到目标项目

```bash
# 方法一：使用导出脚本
pnpm export:admin ./my-project/src/components

# 方法二：手动复制
cp -r packages/admin ./my-project/src/components/
```

### 2. 安装依赖

```bash
cd ./my-project/src/components/admin
npm install
```

### 3. 构建包

```bash
npm run build
```

### 4. 在项目中使用

```tsx
// 在你的项目中导入
import { Dashboard, UserManagement } from './components/admin';
import { LoginForm, AuthProvider } from './components/login';

function App() {
  return (
    <AuthProvider>
      <Dashboard />
      <UserManagement />
    </AuthProvider>
  );
}
```

## 📋 依赖管理

### Admin 包依赖
```json
{
  "dependencies": {
    "@emotion/react": "^11.11.1",
    "@emotion/styled": "^11.11.0",
    "@mui/material": "^5.15.0",
    "@mui/icons-material": "^5.15.0",
    "@mui/x-data-grid": "^6.18.0",
    "@project/login": "^1.0.0",  // 需要 login 包
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

### Login 包依赖
```json
{
  "dependencies": {
    "@emotion/react": "^11.11.1",
    "@emotion/styled": "^11.11.0",
    "@mui/material": "^5.15.0",
    "@mui/icons-material": "^5.15.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0"
  }
}
```

## 🎯 使用场景

### 场景一：快速原型开发
```bash
# 在新项目中快速添加管理功能
pnpm export:admin ./my-prototype/src/
cd ./my-prototype/src/admin
npm install && npm run build
```

### 场景二：现有项目集成
```bash
# 在现有项目中添加登录功能
cp -r packages/login ./existing-project/src/auth
cd ./existing-project/src/auth
npm install
```

### 场景三：组件库开发
```bash
# 创建独立的组件库
pnpm export:all ./my-component-library/
cd ./my-component-library
./install.sh
```

## 🔄 更新和维护

### 从原仓库更新
```bash
# 1. 更新原仓库
git pull origin main

# 2. 重新导出包
pnpm export:admin ./my-project/src/components

# 3. 更新依赖
cd ./my-project/src/components/admin
npm install
```

### 自定义修改
```bash
# 1. 复制包
cp -r packages/admin ./my-project/src/components/

# 2. 修改组件
# 编辑 ./my-project/src/components/admin/src/Dashboard.tsx

# 3. 重新构建
cd ./my-project/src/components/admin
npm run build
```

## 🛠️ 构建配置

### Vite 配置
每个包都有自己的 `vite.config.ts`，支持：
- TypeScript 编译
- CSS 处理
- 库模式构建
- 类型声明生成

### TypeScript 配置
- 严格的类型检查
- 模块解析
- 路径别名支持

## 📝 注意事项

### 1. 依赖冲突
如果目标项目已有相同依赖，注意版本兼容性：
```bash
# 检查版本冲突
npm ls @mui/material
```

### 2. 样式冲突
确保 Material-UI 主题配置一致：
```tsx
import { ThemeProvider } from '@mui/material/styles';

const theme = createTheme({
  // 你的主题配置
});

<ThemeProvider theme={theme}>
  <Dashboard />
</ThemeProvider>
```

### 3. 路由配置
Admin 组件可能需要路由支持：
```tsx
import { BrowserRouter } from 'react-router-dom';

<BrowserRouter>
  <UserManagement />
</BrowserRouter>
```

### 4. 认证集成
Login 包需要认证上下文：
```tsx
import { AuthProvider } from './components/login';

<AuthProvider>
  <App />
</AuthProvider>
```

## 🚨 常见问题

### Q: 构建失败怎么办？
A: 检查依赖版本和 Node.js 版本：
```bash
node --version  # 需要 18+
npm ls          # 检查依赖
```

### Q: 样式不显示？
A: 确保导入了 Material-UI 样式：
```tsx
import '@mui/material/styles';
```

### Q: TypeScript 错误？
A: 检查 tsconfig.json 配置和类型声明文件。

### Q: 组件无法导入？
A: 确保构建成功且导出路径正确：
```bash
npm run build
ls dist/        # 检查构建输出
```

## 📚 更多资源

- [Login 包文档](./packages/login/README.md)
- [Admin 包文档](./packages/admin/README.md)
- [独立使用示例](./examples/standalone-usage.md)
- [发布指南](./PUBLISHING.md)

## 🤝 贡献

如果您在使用过程中遇到问题或有改进建议，请：
1. 检查本文档
2. 查看相关包的 README
3. 提交 Issue 或 Pull Request
