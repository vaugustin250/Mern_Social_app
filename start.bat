@echo off
REM Start backend server in a new window
start "Backend Server" cmd /k "cd server && node server.js"

REM Start frontend dev server on port 3000
cd client
set PORT=3000
npm start
