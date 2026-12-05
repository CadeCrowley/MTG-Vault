@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js LTS is required. Bitte Node.js LTS installieren.
  echo https://nodejs.org/en/download
  pause
  exit /b 1
)
node start.cjs
pause
