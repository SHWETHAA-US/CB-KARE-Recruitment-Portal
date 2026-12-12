@echo off
cd /d "%~dp0"
findstr /r /c:"^MONGO_URI=$" backend\.env >nul && (echo Open backend\.env and paste MONGO_URI and JWT_SECRET first. & pause & exit /b)
if not exist node_modules (echo Installing, this takes a minute the first time... & call npm run setup)
start "" http://localhost:5173
call npm start
pause
