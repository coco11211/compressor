@echo off
echo ========================================
echo  Compressor Pro - Development Mode
echo ========================================
echo.

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

echo [OK] Node.js is installed
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo Installing dependencies first...
    call npm install
    if errorlevel 1 (
        echo [ERROR] Failed to install dependencies!
        pause
        exit /b 1
    )
)

echo.
echo Starting Development Server...
echo.
echo This will open TWO windows:
echo   1. Vite dev server (React)
echo   2. Electron app window
echo.
echo Press Ctrl+C in this window to stop both servers.
echo.
echo ========================================
echo.

REM Start both dev server and electron
start "Vite Dev Server" cmd /k "npm run dev:react"
timeout /t 5 /nobreak >nul
echo Waiting for dev server to start...
timeout /t 3 /nobreak >nul
npm run dev:electron

echo.
echo Development session ended.
pause
