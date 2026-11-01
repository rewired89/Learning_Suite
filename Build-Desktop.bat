@echo off
rem Builds LearnSuite.exe (a standalone app, no browser) into the dist folder. Needs Node.js installed once.
cd /d "%~dp0"
call npm install && call npm run dist
echo.
echo Done. Your app is dist\LearnSuite.exe
pause
