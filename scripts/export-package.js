#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const packages = ['login', 'admin'];

function copyDirectory(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }

  const entries = fs.readdirSync(src, { withFileTypes: true });

  for (const entry of entries) {
    // 跳过不需要复制的目录和文件
    if (entry.name === 'node_modules' || 
        entry.name === '.git' || 
        entry.name === 'dist' ||
        entry.name === '.DS_Store' ||
        entry.name === 'coverage') {
      continue;
    }

    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);

    if (entry.isDirectory()) {
      copyDirectory(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function createStandalonePackage(packageName, targetDir) {
  const packagePath = path.join(__dirname, '..', 'packages', packageName);
  const targetPath = path.join(targetDir, packageName);

  console.log(`\n📦 Creating standalone package: ${packageName}`);
  console.log(`📍 Source: ${packagePath}`);
  console.log(`📍 Target: ${targetPath}`);

  // 检查源包是否存在
  if (!fs.existsSync(packagePath)) {
    console.error(`❌ Package ${packageName} not found at ${packagePath}`);
    process.exit(1);
  }

  // 创建目标目录
  if (!fs.existsSync(targetDir)) {
    fs.mkdirSync(targetDir, { recursive: true });
  }

  // 复制包内容
  copyDirectory(packagePath, targetPath);

  // 读取并修改 package.json
  const packageJsonPath = path.join(targetPath, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));

  // 移除 workspace 依赖，添加实际依赖
  if (packageJson.dependencies) {
    Object.keys(packageJson.dependencies).forEach(dep => {
      if (dep.startsWith('@project/')) {
        // 移除 workspace 依赖
        delete packageJson.dependencies[dep];
        console.log(`  🔄 Removed workspace dependency: ${dep}`);
      }
    });
  }

  // 为 admin 包添加 login 包的依赖
  if (packageName === 'admin') {
    packageJson.dependencies = packageJson.dependencies || {};
    packageJson.dependencies['@project/login'] = '^1.0.0';
    console.log(`  ➕ Added dependency: @project/login`);
  }

  // 写入修改后的 package.json
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');

  // 创建 README.md 说明文件
  const readmeContent = `# Standalone ${packageName} Package

This is a standalone version of the ${packageName} package extracted from the React Enterprise Monorepo.

## Installation

\`\`\`bash
npm install
\`\`\`

## Usage

See the original documentation in the README.md file.

## Dependencies

This package requires the following peer dependencies:
- react: ^18.2.0
- react-dom: ^18.2.0
${packageName === 'admin' ? '- @project/login: ^1.0.0' : ''}

## Development

\`\`\`bash
# Install dependencies
npm install

# Start development mode
npm run dev

# Build the package
npm run build

# Run tests
npm test
\`\`\`

## Note

This is a standalone package. For the full monorepo experience, visit the original repository.
`;

  fs.writeFileSync(path.join(targetPath, 'STANDALONE.md'), readmeContent);

  console.log(`✅ Successfully created standalone package: ${packageName}`);
  console.log(`📁 Location: ${targetPath}`);
  console.log(`📖 Documentation: ${path.join(targetPath, 'STANDALONE.md')}`);

  return targetPath;
}

function createInstallScript(targetDir) {
  const installScript = `#!/bin/bash

echo "🚀 Installing standalone packages..."

# Install dependencies for each package
for package in */; do
  if [ -d "$package" ] && [ -f "$package/package.json" ]; then
    echo "📦 Installing dependencies for $package"
    cd "$package"
    npm install
    cd ..
  fi
done

echo "✅ Installation completed!"
echo ""
echo "📋 Available packages:"
for package in */; do
  if [ -d "$package" ] && [ -f "$package/package.json" ]; then
    package_name=$(basename "$package")
    echo "  - $package_name"
  fi
done
echo ""
echo "🔧 Next steps:"
echo "  1. Copy the desired package to your project"
echo "  2. Install its dependencies"
echo "  3. Import and use the components"
`;

  fs.writeFileSync(path.join(targetDir, 'install.sh'), installScript);
  fs.chmodSync(path.join(targetDir, 'install.sh'), '755');
}

function main() {
  const args = process.argv.slice(2);
  const packageName = args[0];
  const targetDir = args[1] || './standalone-packages';

  console.log('🚀 Package Exporter');
  console.log('==================');

  if (!packageName) {
    console.log('Usage: node scripts/export-package.js <package-name> [target-directory]');
    console.log('');
    console.log('Available packages:');
    packages.forEach(pkg => {
      console.log(`  - ${pkg}`);
    });
    console.log('');
    console.log('Examples:');
    console.log('  node scripts/export-package.js admin');
    console.log('  node scripts/export-package.js login ./my-packages');
    console.log('  node scripts/export-package.js admin ./my-project/components');
    process.exit(0);
  }

  if (!packages.includes(packageName)) {
    console.error(`❌ Unknown package: ${packageName}`);
    console.log(`Available packages: ${packages.join(', ')}`);
    process.exit(1);
  }

  try {
    const exportedPath = createStandalonePackage(packageName, targetDir);
    createInstallScript(targetDir);

    console.log(`\n🎉 Package export completed!`);
    console.log(`📦 Exported package: ${packageName}`);
    console.log(`📁 Location: ${exportedPath}`);
    console.log(`\n📋 Next steps:`);
    console.log(`  1. Navigate to: ${exportedPath}`);
    console.log(`  2. Install dependencies: npm install`);
    console.log(`  3. Build the package: npm run build`);
    console.log(`  4. Copy to your project and use!`);
    console.log(`\n💡 Tip: You can also run the install script:`);
    console.log(`  cd ${targetDir} && ./install.sh`);

  } catch (error) {
    console.error(`❌ Failed to export package: ${error.message}`);
    process.exit(1);
  }
}

main();
