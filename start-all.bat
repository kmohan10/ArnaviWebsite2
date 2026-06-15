@echo off
title Arnavi Machines — Website + AI Chatbot
color 0B

echo.
echo  ╔══════════════════════════════════════════════╗
echo  ║      Arnavi Machines — Full Stack Start      ║
echo  ╚══════════════════════════════════════════════╝
echo.

REM ── Start the static website on port 3000 ────────────────────────────────
echo  [1/2] Starting Website on http://localhost:3000 ...
start "Arnavi Website (port 3000)" python -m http.server 3000
timeout /t 1 /nobreak >nul

REM ── Start the AI Chatbot API on port 8000 ────────────────────────────────
echo  [2/2] Starting AI Chatbot API on http://localhost:8000 ...
start "Arnavi AI Chatbot (port 8000)" cmd /c "cd /d "%~dp0poc-chatbot" && python -m uvicorn server:app --host 0.0.0.0 --port 8000 --reload"
timeout /t 3 /nobreak >nul

echo.
echo  ✓ Both servers started!
echo.
echo  ┌─────────────────────────────────────────────┐
echo  │  Website:  http://localhost:3000            │
echo  │  Chat API: http://localhost:8000            │
echo  │                                             │
echo  │  Open http://localhost:3000 in browser      │
echo  │  The AI chatbot will appear automatically   │
echo  └─────────────────────────────────────────────┘
echo.
echo  Press any key to open the website in your browser...
pause >nul
start "" http://localhost:3000
