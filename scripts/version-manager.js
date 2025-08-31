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

function updatePackageVersion(packageName, newVersion) {
  const packageJsonPath = path.join(__dirname, '..', 'packages', packageName, 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  packageJson.version = newVersion;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
  console.log(`✅ Updated @project/${packageName} to version ${newVersion}`);
}

function updateRootVersion(newVersion) {
  const packageJsonPath = path.join(__dirname, '..', 'package.json');
  const packageJson = JSON.parse(fs.readFileSync(packageJsonPath, 'utf8'));
  packageJson.version = newVersion;
  fs.writeFileSync(packageJsonPath, JSON.stringify(packageJson, null, 2) + '\n');
  console.log(`✅ Updated root package to version ${newVersion}`);
}

function createGitTag(version, message) {
  try {
    execSync(`git add .`, { stdio: 'inherit' });
    execSync(`git commit -m "chore: bump version to ${version}"`, { stdio: 'inherit' });
    execSync(`git tag -a v${version} -m "${message}"`, { stdio: 'inherit' });
    console.log(`✅ Created git tag v${version}`);
  } catch (error) {
    console.error('❌ Failed to create git tag:', error.message);
    process.exit(1);
  }
}

function pushToGit() {
  try {
    execSync(`git push origin main --tags`, { stdio: 'inherit' });
    console.log(`✅ Pushed changes and tags to remote`);
  } catch (error) {
    console.error('❌ Failed to push to git:', error.message);
    process.exit(1);
  }
}

function validateVersion(version) {
  const semverRegex = /^\d+\.\d+\.\d+$/;
  if (!semverRegex.test(version)) {
    console.error('❌ Invalid version format. Use semantic versioning (e.g., 1.0.0)');
    process.exit(1);
  }
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  const version = args[1];
  const message = args[2] || `Release version ${version}`;

  console.log('🚀 Version Manager');
  console.log('==================');

  if (command === 'bump') {
    if (!version) {
      console.error('❌ Please specify a version');
      console.log('Usage: node scripts/version-manager.js bump <version> [message]');
      process.exit(1);
    }

    validateVersion(version);

    console.log(`\n📋 Current versions:`);
    packages.forEach(pkg => {
      console.log(`  @project/${pkg}: ${getPackageVersion(pkg)}`);
    });

    console.log(`\n🔄 Updating to version ${version}...`);

    // Update all package versions
    packages.forEach(pkg => {
      updatePackageVersion(pkg, version);
    });

    // Update root version
    updateRootVersion(version);

    // Create git tag
    createGitTag(version, message);

    console.log(`\n🎉 Version bump completed!`);
    console.log(`📦 Next steps:`);
    console.log(`   1. Review changes: git log --oneline -5`);
    console.log(`   2. Push to trigger release: git push origin main --tags`);
    console.log(`   3. Or run: node scripts/version-manager.js push`);

  } else if (command === 'push') {
    console.log('\n📤 Pushing changes to remote...');
    pushToGit();

  } else if (command === 'status') {
    console.log(`\n📋 Current versions:`);
    packages.forEach(pkg => {
      console.log(`  @project/${pkg}: ${getPackageVersion(pkg)}`);
    });
    console.log(`  Root: ${JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8')).version}`);

  } else if (command === 'release') {
    if (!version) {
      console.error('❌ Please specify a version');
      console.log('Usage: node scripts/version-manager.js release <version> [message]');
      process.exit(1);
    }

    validateVersion(version);

    console.log(`\n🚀 Creating release for version ${version}...`);

    // Bump versions
    packages.forEach(pkg => {
      updatePackageVersion(pkg, version);
    });
    updateRootVersion(version);

    // Create git tag
    createGitTag(version, message);

    // Push to remote
    pushToGit();

    console.log(`\n🎉 Release ${version} created and pushed!`);
    console.log(`📦 GitHub Actions will automatically publish the packages.`);

  } else {
    console.log('Available commands:');
    console.log('  bump <version> [message]  - Bump all package versions');
    console.log('  push                      - Push changes and tags to remote');
    console.log('  status                    - Show current versions');
    console.log('  release <version> [message] - Create a complete release');
    console.log('');
    console.log('Examples:');
    console.log('  node scripts/version-manager.js bump 1.1.0');
    console.log('  node scripts/version-manager.js bump 1.1.0 "Add new features"');
    console.log('  node scripts/version-manager.js release 1.1.0');
    console.log('  node scripts/version-manager.js status');
  }
}

main();
