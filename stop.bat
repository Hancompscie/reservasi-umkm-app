@echo off
title Menghentikan Aplikasi
color 0C

echo ========================================
echo    MENGHENTIKAN APLIKASI
echo ========================================
echo.

echo Menutup semua terminal Node.js...
taskkill /f /im node.exe > nul 2>&1

echo Menutup browser...
taskkill /f /im chrome.exe > nul 2>&1
taskkill /f /im msedge.exe > nul 2>&1
taskkill /f /im firefox.exe > nul 2>&1

echo.
echo ========================================
echo    APLIKASI DIHENTIKAN
echo ========================================
echo.

pause