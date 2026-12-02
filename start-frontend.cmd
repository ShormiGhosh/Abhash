@echo off
setlocal
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\start_frontend.ps1" %*
if errorlevel 1 (
  echo.
  echo The frontend preview could not start. See the message above.
)
echo.
pause
