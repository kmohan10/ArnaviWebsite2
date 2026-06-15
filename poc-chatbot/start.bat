@echo off
title Arnavi AI Chatbot POC

echo.
echo  ============================================
echo   Arnavi Machines -- AI Chatbot POC Server
echo  ============================================
echo.

echo  [1/2] Installing / verifying dependencies...
python -m pip install -r requirements.txt -q

echo  [2/2] Building knowledge base from PDF + machines.json...
python build_knowledge.py

echo.
echo  Server starting on http://localhost:8000
echo  Open that URL in your browser to use the chatbot.
echo  Press Ctrl+C to stop.
echo.

python -m uvicorn server:app --host 0.0.0.0 --port 8000

pause
