@echo off
title Install Aplikasi Reservasi UMKM
color 0E

echo ========================================
echo    INSTALL APLIKASI RESERVASI UMKM
echo ========================================
echo.

echo [1/3] Install dependencies backend...
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Gagal install backend
    pause
    exit /b
)
echo OK: Backend selesai
echo.

echo [2/3] Install dependencies frontend...
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ERROR: Gagal install frontend
    pause
    exit /b
)
echo OK: Frontend selesai
echo.

echo [3/3] Install selesai!
echo.

echo ========================================
echo    INSTALL SELESAI!
echo ========================================
echo.
echo Jalankan start.bat untuk memulai aplikasi
echo.

pause