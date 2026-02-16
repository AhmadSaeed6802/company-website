@echo off
echo ============================================
echo Company Website - Quick Start
echo ============================================
echo.

echo Step 1: Installing Frontend Dependencies...
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)

echo.
echo Step 2: Installing Backend Dependencies...
cd backend
call dotnet restore
if %errorlevel% neq 0 (
    echo ERROR: Failed to restore backend dependencies
    cd ..
    pause
    exit /b 1
)
cd ..

echo.
echo ============================================
echo Installation Complete!
echo ============================================
echo.
echo To start development:
echo 1. Run 'npm run dev' for frontend (http://localhost:3000)
echo 2. Run 'cd backend && dotnet run' for backend (http://localhost:5000)
echo.
echo Or use the start-dev.bat script to run both automatically
echo.
pause
