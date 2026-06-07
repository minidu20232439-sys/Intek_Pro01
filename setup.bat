@echo off
REM Quick Start Setup Script for Intek Solution (Windows)

echo.
echo 🚀 Intek Lankan Solution - Quick Start Setup
echo ===========================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ Node.js is not installed. Please install from https://nodejs.org
    exit /b 1
)

for /f "tokens=*" %%i in ('node --version') do set NODE_VERSION=%%i
echo ✓ Node.js %NODE_VERSION% found
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %errorlevel% neq 0 (
    echo ❌ npm is not installed.
    exit /b 1
)

for /f "tokens=*" %%i in ('npm --version') do set NPM_VERSION=%%i
echo ✓ npm %NPM_VERSION% found
echo.

REM Install dependencies
echo 📦 Installing dependencies...
call npm install

if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    exit /b 1
)

echo.
echo ⚙️  Setting up Firebase...
echo.
echo 1. Create a .env.local file (copy from .env.local.example)
echo 2. Add your Firebase project credentials
echo.
echo 3. Firebase Collections to create in Firestore:
echo    - users (user profiles)
echo    - orders (order data)
echo    - products (product catalog)
echo    - templates (design templates)
echo    - messages (chat messages)
echo    - receipts (payment receipts)
echo.

setlocal enabledelayedexpansion
set /p "start_dev=Start development server? (y/n): "
if /i "!start_dev!"=="y" (
    echo.
    echo 🔥 Starting development server...
    call npm run dev
)

endlocal
