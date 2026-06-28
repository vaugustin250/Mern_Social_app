# PowerShell startup script
Start-Process -FilePath "cmd.exe" -ArgumentList "/k cd server && node server.js" -WindowStyle Normal

# Start frontend
cd client
$env:PORT=3000
npm start
