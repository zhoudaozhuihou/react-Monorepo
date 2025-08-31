#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const packages = ['login', 'admin'];

function getPackageVersion(packageName) {
  const packageJsonPath = path.join(__dirname, '..', 'packages', packageName, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  return packageJson.version;
}

function updateVersion(packageName, newVersion) {
  const packageJsonPath = path.join(__dirname, '..', 'packages', packageName, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  packageJson.version = newVersion;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
}

function buildPackage(packageName) {
  console.log(`\n🔨 Building @project/${packageName}...`);
  try {
    execSync(`pnpm --filter @project/${packageName} build`, { stdio: 'inherit' });
    console.log(`✅ @project/${packageName} built successfully`);
  } catch (error) {
    console.error(`❌ Failed to build @project/${packageName}`);
    process.exit(1);
  }
}

function testPackage(packageName) {
  console.log(`\n🧪 Testing @project/${packageName}...`);
  try {
    execSync(`pnpm --filter @project/${packageName} test --run`, { stdio: 'inherit' });
    console.log(`✅ @project/${packageName} tests passed`);
  } catch (error) {
    console.error(`❌ @project/${packageName} tests failed`);
    process.exit(1);
  }
}

function publishPackage(packageName, version) {
  console.log(`\n📦 Publishing @project/${packageName}@${version}...`);
  try {
    const packagePath = path.join(__dirname, '..', 'packages', packageName);
    execSync(`cd ${packagePath} && npm publish --access public`, { stdio: 'inherit' });
    console.log(`✅ @project/${packageName}@${version} published successfully`);
  } catch (error) {
    console.error(`❌ Failed to publish @project/${packageName}`);
    process.exit(1);
  }
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const packageName = args[1];
  const version = args[2];

  console.log('🚀 Package Publisher');
  console.log('==================');

  if (command === 'build') {
    if (packageName) {
      buildPackage(packageName);
    } else {
      packages.forEach(buildPackage);
    }
  } else if (command === 'test') {
    if (packageName) {
      testPackage(packageName);
    } else {
      packages.forEach(testPackage);
    }
  } else if (command === 'publish') {
    if (!packageName) {
      console.error('❌ Please specify a package name');
      console.log('Usage: node scripts/publish-packages.js publish <package-name> [version]');
      process.exit(1);
    }

    if (!packages.includes(packageName)) {
      console.error(`❌ Unknown package: ${packageName}`);
      console.log(`Available packages: ${packages.join(', ')}`);
      process.exit(1);
    }

    const currentVersion = getPackageVersion(packageName);
    const newVersion = version || currentVersion;

    console.log(`📋 Package: @project/${packageName}`);
    console.log(`📋 Current version: ${currentVersion}`);
    console.log(`📋 New version: ${newVersion}`);

    if (version) {
      updateVersion(packageName, newVersion);
    }

    buildPackage(packageName);
    testPackage(packageName);
    publishPackage(packageName, newVersion);
  } else if (command === 'publish-all') {
    packages.forEach(pkg => {
      const currentVersion = getPackageVersion(pkg);
      console.log(`\n📋 Publishing @project/${pkg}@${currentVersion}`);
      
      buildPackage(pkg);
      testPackage(pkg);
      publishPackage(pkg, currentVersion);
    });
  } else {
    console.log('Available commands:');
    console.log('  build [package-name]     - Build package(s)');
    console.log('  test [package-name]      - Test package(s)');
    console.log('  publish <package-name> [version] - Publish a package');
    console.log('  publish-all              - Publish all packages');
    console.log('');
    console.log('Examples:');
    console.log('  node scripts/publish-packages.js build login');
    console.log('  node scripts/publish-packages.js test admin');
    console.log('  node scripts/publish-packages.js publish login 1.1.0');
    console.log('  node scripts/publish-packages.js publish-all');
  }
}

main();
