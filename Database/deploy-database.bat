@echo off
REM Gift Card Database Deployment Batch Script

echo 🚀 Gift Card Database Deployment Tool
echo =====================================

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ✗ Node.js not found. Please install Node.js first.
    echo Download from: https://nodejs.org/
    pause
    exit /b 1
)

echo ✓ Node.js found

REM Navigate to script directory
cd /d "%~dp0"

REM Install dependencies
echo 📦 Installing dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ⚠ Failed with npm install, trying individual packages...
    call npm install mysql2 dotenv
    if %errorlevel% neq 0 (
        echo ✗ Failed to install dependencies
        pause
        exit /b 1
    )
)

echo ✓ Dependencies installed

REM Run deployment
echo 🎯 Starting database deployment...
node deploy.js

if %errorlevel% equ 0 (
    echo 🎉 Database deployment completed successfully!
) else (
    echo ⚠ Database deployment completed with errors
)

pause
