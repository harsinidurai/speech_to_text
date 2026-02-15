@echo off
REM ClearView Run Script for Windows
REM This script runs both the backend and frontend in separate windows

echo.
echo ========================================
echo  ClearView - Starting Services
echo ========================================
echo.

REM Check if virtual environment exists
if not exist "backend\venv" (
    echo ERROR: Virtual environment not found!
    echo Please run setup_windows.bat first
    pause
    exit /b 1
)

echo [1/2] Starting Backend Server (Flask on port 5000)...
start "ClearView Backend" cmd /k "cd backend && venv\Scripts\activate.bat && python app.py"

echo [2/2] Starting Frontend Server (Vite on port 5173)...
timeout /t 2 /nobreak
start "ClearView Frontend" cmd /k "cd frontend\clear-view-interface-main && npm run dev"

echo.
echo ========================================
echo  Services Starting...
echo ========================================
echo.
echo Backend: http://127.0.0.1:5000
echo Frontend: http://localhost:5173
echo.
echo Close these windows to stop the servers.
echo.

pause
