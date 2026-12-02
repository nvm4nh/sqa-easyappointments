@echo off
cd /d "%~dp0"
echo Dang build va khoi dong moi truong kiem thu Easy!Appointments...
docker compose up -d --build
if errorlevel 1 (
  echo.
  echo LOI: chay kiem-tra.bat va gui ket qua.
  pause
  exit /b 1
)
echo.
docker compose ps
echo.
echo Doi khoang 30 giay cho MySQL, roi mo http://localhost:8888
pause
