@echo off
REM ClearView Setup Script for Windows
REM This script creates a Python virtual environment and installs dependencies

echo.
echo ========================================
echo  ClearView Setup - Windows
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH.
    echo Please install Python 3.9+ from https://www.python.org/
    echo Make sure to check "Add Python to PATH" during installation.
    pause
    exit /b 1
)

echo [1/3] Creating Python virtual environment...
cd backend
python -m venv venv
if errorlevel 1 (
    echo ERROR: Failed to create virtual environment
    pause
    exit /b 1
)

echo [2/3] Activating virtual environment and installing dependencies...
call venv\Scripts\activate.bat
if errorlevel 1 (
    echo ERROR: Failed to activate virtual environment
    pause
    exit /b 1
)

pip install --upgrade pip
pip install -r requirements.txt
if errorlevel 1 (
    echo ERROR: Failed to install dependencies
    pause
    exit /b 1
)

cd ..

echo [3/3] Installing frontend dependencies...
cd frontend/clear-view-interface-main
npm install
if errorlevel 1 (
    echo WARNING: npm install had issues, but continuing...
)

cd ../..

echo.
echo ========================================
echo  Setup Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Run "run_all.bat" to start the application
echo    (or manually run "npm run dev" in frontend folder and "python app.py" in backend folder)
echo.
echo 2. Make sure Arduino is connected to COM9 (or update app.py if different)
echo.
echo 3. Open http://localhost:5173 in your browser
echo.
pause
