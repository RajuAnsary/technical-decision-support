@echo off
echo Installing dependencies...
call npm install

echo.
echo Starting The Referee web interface...
echo.
echo Open your browser to: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run web