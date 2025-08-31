# 发布指南

本指南介绍如何将 `@project/login` 和 `@project/admin` 包发布到 npm。

## 准备工作

### 1. 登录 npm

```bash
npm login
```

### 2. 检查包状态

```bash
# 检查当前版本
npm version

# 检查包内容
npm pack --dry-run
```

## 发布流程

### 发布单个包

```bash
# 发布 login 包
pnpm publish:login

# 发布 admin 包
pnpm publish:admin

# 发布指定版本
node scripts/publish-packages.js publish login 1.1.0
node scripts/publish-packages.js publish admin 1.1.0
```

### 发布所有包

```bash
# 发布所有包
pnpm publish:all
```

## 版本管理

### 语义化版本

- **主版本号 (Major)**: 不兼容的 API 修改
- **次版本号 (Minor)**: 向下兼容的功能性新增
- **修订号 (Patch)**: 向下兼容的问题修正

### 更新版本

```bash
# 手动更新版本
node scripts/publish-packages.js publish login 1.1.0

# 或者直接编辑 package.json
# 然后运行发布命令
```

## 发布前检查清单

- [ ] 所有测试通过
- [ ] 代码已格式化
- [ ] TypeScript 类型检查通过
- [ ] 构建成功
- [ ] README.md 已更新
- [ ] 版本号已更新
- [ ] 包名称正确
- [ ] 依赖关系正确

## 测试发布

### 本地测试

```bash
# 构建包
pnpm build:packages

# 测试包
pnpm test:packages

# 检查包内容
cd packages/login && npm pack --dry-run
cd packages/admin && npm pack --dry-run
```

### 使用测试包

```bash
# 在另一个项目中测试
npm install ../path/to/ReactExample/packages/login
npm install ../path/to/ReactExample/packages/admin
```

## 故障排除

### 常见问题

1. **包名冲突**
   - 确保包名在 npm 上是唯一的
   - 考虑使用作用域包名

2. **依赖问题**
   - 检查 peerDependencies 是否正确
   - 确保所有依赖都已安装

3. **构建失败**
   - 检查 TypeScript 错误
   - 确保所有导入路径正确

4. **发布权限**
   - 确保已登录 npm
   - 检查包的所有权

### 回滚发布

```bash
# 取消发布（仅限发布后 72 小时内）
npm unpublish @project/login@1.0.0
npm unpublish @project/admin@1.0.0
```

## 自动化发布

### GitHub Actions

可以设置 GitHub Actions 来自动化发布流程：

```yaml
name: Publish Packages

on:
  push:
    tags:
      - 'v*'

jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm run build:packages
      - run: npm run test:packages
      - run: npm run publish:all
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

## 包内容

### @project/login

- `LoginForm` - 可扩展的登录表单组件
- `AuthProvider` - 认证上下文提供者
- `useAuth` - 认证状态管理钩子
- 完整的 TypeScript 类型定义

### @project/admin

- `Dashboard` - 管理仪表板组件
- `UserManagement` - 用户管理组件
- 基于角色的访问控制
- Material-UI DataGrid 集成

## 支持

如果遇到发布问题，请：

1. 检查本文档
2. 查看 npm 官方文档
3. 检查项目 Issues
4. 联系维护者
