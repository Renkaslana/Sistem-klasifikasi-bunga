@echo off
echo ========================================
echo    FlowerID - Starting Application
echo ========================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python tidak ditemukan!
    echo Silakan install Python 3.8+ terlebih dahulu
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js tidak ditemukan!
    echo Silakan install Node.js 18+ terlebih dahulu
    pause
    exit /b 1
)

echo [1/4] Menyiapkan Backend...
cd backend
if not exist "venv" (
    echo Membuat virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat

echo Mengupgrade pip dan install dependencies...
python -m pip install --upgrade pip --quiet
pip install -r requirements.txt --quiet

echo.
echo [2/4] Menyiapkan Frontend...
cd ..\frontend
if not exist "node_modules" (
    echo Menginstall dependencies frontend...
    call npm install
)

echo.
echo [3/4] Menjalankan Backend Server (Port 5000)...
cd ..\backend
start "FlowerID Backend" cmd /k "call venv\Scripts\activate.bat && echo. && echo ====================================== && echo    Backend running on port 5000 && echo ====================================== && echo. && python app.py"
timeout /t 5 /nobreak >nul

echo [4/4] Menjalankan Frontend Server (Port 3000)...
cd ..\frontend
start "FlowerID Frontend" cmd /k "echo. && echo ====================================== && echo    Frontend running on port 3000 && echo ====================================== && echo. && npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo ========================================
echo    FlowerID Berhasil Dijalankan!
echo ========================================
echo.
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo.
echo Tekan tombol apapun untuk membuka browser...
pause >nul

start http://localhost:3000

echo.
echo Untuk menghentikan: tutup kedua window server
echo.
pause
