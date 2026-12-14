@echo off
title WNC Team Dashboard server
cd /d "%~dp0"
set PORT=8080

echo ==============================================
echo   WNC Team Dashboard - local web server
echo ==============================================
echo.
echo   On this PC :  http://localhost:%PORT%
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do echo   For team   :  http://%%b:%PORT%
)
echo.
echo   Keep this window open. Close it (or press Ctrl+C) to stop.
echo ==============================================
echo.

start "" "http://localhost:%PORT%"
python -m http.server %PORT% --bind 0.0.0.0
pause
