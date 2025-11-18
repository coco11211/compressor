@echo off
echo ========================================
echo    Compressor Pro - Windows Builder
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Download the LTS version and run the installer.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if npm is available
npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not available!
    pause
    exit /b 1
)

echo [OK] npm is available
npm --version
echo.

echo ========================================
echo Step 1: Installing Dependencies
echo ========================================
echo This may take a few minutes...
echo.

call npm install
if errorlevel 1 (
    echo.
    echo [ERROR] Failed to install dependencies!
    echo.
    echo Try running these commands manually:
    echo   npm cache clean --force
    echo   npm install
    echo.
    pause
    exit /b 1
)

echo.
echo [OK] Dependencies installed successfully!
echo.

echo ========================================
echo Step 2: Building Application
echo ========================================
echo This will take 5-10 minutes...
echo Please wait while we build your app...
echo.

call npm run build:win
if errorlevel 1 (
    echo.
    echo [ERROR] Build failed!
    echo.
    echo Common solutions:
    echo   1. Make sure you have at least 2GB free disk space
    echo   2. Try running as Administrator
    echo   3. Temporarily disable antivirus
    echo   4. Check WINDOWS_BUILD_GUIDE.md for more help
    echo.
    pause
    exit /b 1
)

echo.
echo ========================================
echo          BUILD SUCCESSFUL!
echo ========================================
echo.
echo Your application is ready!
echo.
echo Find it here:
echo   Portable:  release\win-unpacked\Compressor Pro.exe
echo   Installer: release\Compressor-Pro-Setup-1.0.0.exe
echo.
echo You can now:
echo   1. Run the portable version (no installation needed)
echo   2. Install using the setup file
echo   3. Share these files with others
echo.
echo ========================================
echo.

REM Ask if user wants to open the release folder
set /p OPEN="Open release folder now? (Y/N): "
if /i "%OPEN%"=="Y" (
    explorer release
)

echo.
echo Thank you for building Compressor Pro!
echo.
pause
