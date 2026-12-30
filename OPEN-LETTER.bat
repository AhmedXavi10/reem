@echo off
setlocal
cd /d "%~dp0"
if exist "%ProgramFiles%\nodejs\npm.cmd" set "PATH=%ProgramFiles%\nodejs;%PATH%"

if not exist node_modules (
  echo Installing project dependencies...
  call npm.cmd ci
  if errorlevel 1 (
    echo.
    echo Could not install dependencies. Check Node.js and your internet connection.
    pause
    exit /b 1
  )
)

call npm.cmd run dev -- --host 127.0.0.1 --open
pause
