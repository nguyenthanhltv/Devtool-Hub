#!/bin/bash
echo "Building and installing FormFlow Tools..."

# Compile TypeScript
npm run compile

# Package extension
vsce package -y

# Install extension
code --install-extension formflow-tools-1.0.0.vsix

echo ""
echo "Done! Please reload VS Code (Ctrl+Shift+P -> Developer: Reload Window)"
