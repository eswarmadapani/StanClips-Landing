@echo off
cd /d "%~dp0"
set "TEMP=%CD%\.tmp"
set "TMP=%TEMP%"
if not exist ".tmp" mkdir ".tmp"
echo Starting StanClips. Keep this window open while reviewing the site.
call npm.cmd run dev -- --host 127.0.0.1 --port 5177 --open
if errorlevel 1 pause
