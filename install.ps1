Write-Host "Building and installing FormFlow Tools..." -ForegroundColor Cyan

# Compile TypeScript
Write-Host "Compiling TypeScript..." -ForegroundColor Yellow
npm run compile

# Package extension
Write-Host "Packaging extension..." -ForegroundColor Yellow
vsce package -y

# Install extension
Write-Host "Installing extension..." -ForegroundColor Yellow
code --install-extension "formflow-tools-1.0.0.vsix"

Write-Host ""
Write-Host "Done! Please reload VS Code (Ctrl+Shift+P -> Developer: Reload Window)" -ForegroundColor Green
Read-Host "Press Enter to continue"
