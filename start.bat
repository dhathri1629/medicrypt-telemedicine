@echo off
echo =======================================================
echo   Starting MediCrypt Full-Stack Telemedicine Platform
echo =======================================================
echo.

echo Starting Backend Server on http://localhost:5000...
start cmd /k "cd server && npm start"

timeout /t 2 >nul

echo Starting Frontend Server on http://localhost:3000...
start cmd /k "npm run dev"

echo.
echo =======================================================
echo   MediCrypt is starting!
echo   Frontend: http://localhost:3000
echo   Backend:  http://localhost:5000
echo =======================================================
