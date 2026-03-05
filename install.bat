@echo off
echo Building and installing FormFlow Tools...

REM Compile TypeScript
call npm run compile

REM Package extension
call vsce package --no-dependency-check

REM Install extension
echo y | code --install-extension formflow-tools-1.0.0.vsix

echo.
echo Done! Please reload VS Code (Ctrl+Shift+P -> Developer: Reload Window)
pause
