@echo off
echo ========================================
echo    FlowerID - System Check
echo ========================================
echo.

echo [1/3] Memeriksa Python...
python --version >nul 2>&1
if errorlevel 1 (
    echo [X] Python TIDAK ditemukan
    echo     Download: https://www.python.org/
) else (
    python --version
    echo [OK] Python terinstall
)

echo.
echo [2/3] Memeriksa Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [X] Node.js TIDAK ditemukan
    echo     Download: https://nodejs.org/
) else (
    node --version
    echo [OK] Node.js terinstall
)

echo.
echo [3/3] Memeriksa file penting...
if exist "flower_classification_model_MobileNetV2.keras" (
    echo [OK] Model file ditemukan
) else (
    echo [X] Model file TIDAK ditemukan!
    echo     Pastikan flower_classification_model_MobileNetV2.keras ada di root
)

if exist "cat_to_name.json" (
    echo [OK] Mapping file ditemukan
) else (
    echo [X] Mapping file TIDAK ditemukan!
    echo     Pastikan cat_to_name.json ada di root
)

echo.
echo ========================================
echo    System Check Selesai
echo ========================================
echo.
pause

