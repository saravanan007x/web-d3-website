@echo off
cd /d "%~dp0"
if not exist "node_modules\vite\bin\vite.js" (
  echo Installing website dependencies...
  call npm install
  if errorlevel 1 (
    echo Installation failed. Check that Node.js and npm are installed.
    pause
    exit /b 1
  )
)
call npm run open
if errorlevel 1 pause
