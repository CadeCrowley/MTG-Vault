@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
  echo Node.js ist nicht installiert. HTML-Datei direkt im Browser oeffnen.
  start "" "%~dp0MTG-Vault.html"
  exit /b
)
node start.cjs
pause
