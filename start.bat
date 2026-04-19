@echo off
title Aplikasi Reservasi UMKM
color 0A

echo ========================================
echo    APLIKASI RESERVASI UMKM
echo ========================================
echo.

echo [1/4] Memeriksa Node.js...
node --version > nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js tidak terinstall!
    echo Silakan install Node.js dari https://nodejs.org/
    pause
    exit /b
)
echo OK: Node.js terinstall
echo.

echo [2/4] Memeriksa MySQL...
mysql --version > nul 2>&1
if errorlevel 1 (
    echo PERINGATAN: MySQL tidak ditemukan di PATH
    echo Pastikan XAMPP atau MySQL sedang berjalan
)
echo.

echo [3/4] Memeriksa instalasi backend...
cd backend
if not exist "node_modules" (
    echo Menginstall dependencies backend...
    call npm install
)
echo OK: Backend siap
echo.

echo [4/4] Memeriksa instalasi frontend...
cd ..\frontend
if not exist "node_modules" (
    echo Menginstall dependencies frontend...
    call npm install
)
echo OK: Frontend siap
echo.

echo ========================================
echo    MENJALANKAN APLIKASI
echo ========================================
echo.

echo Membuka terminal untuk backend...
start "Backend Server" cmd /k "cd backend && npm run dev"

timeout /t 2 /nobreak > nul

echo Membuka terminal untuk frontend...
start "Frontend Server" cmd /k "cd frontend && npm start"

timeout /t 5 /nobreak > nul

echo Membuka browser...
start http://localhost:3000

echo.
echo ========================================
echo    APLIKASI BERHASIL DIJALANKAN!
echo ========================================
echo.
echo Backend : http://localhost:5000
echo Frontend: http://localhost:3000
echo.
echo JANGAN TUTUP terminal yang terbuka!
echo.
pause