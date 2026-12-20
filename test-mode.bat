@echo off
REM Crowns Call test mode: free, offline Firebase on this PC.
REM Needs Node.js 22+ and Java 25+ installed. See TEST-MODE.md.
cd /d "%~dp0"
echo Starting test mode. Open http://localhost:5000 when it says "All emulators ready".
echo Close this window (or press Ctrl+C) to stop. Test accounts are saved for next time.
call npx --yes firebase-tools@latest emulators:start --project demo-crowns-call --import=.emulator-data --export-on-exit=.emulator-data
pause
