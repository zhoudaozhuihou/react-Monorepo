#!/bin/bash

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
