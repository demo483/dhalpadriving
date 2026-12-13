@echo off
rem ---------------------------------------------------------------------------
rem  Double-click this file to preview the website with working YouTube videos.
rem  It starts a small local web server and opens http://localhost:3000 in your
rem  browser. Nothing needs to be installed (it uses PowerShell, built into Windows).
rem  Keep the black window open while you use the site. Close it to stop.
rem ---------------------------------------------------------------------------
title Dhalpa Driving Center - local website
cd /d "%~dp0"
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0tools\serve.ps1"
echo.
echo The website has stopped. Press any key to close this window.
pause >nul
