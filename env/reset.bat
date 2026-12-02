@echo off
cd /d "%~dp0"
echo CANH BAO: lenh nay XOA TOAN BO du lieu kiem thu (lich hen, benh nhan, cai dat).
set /p ok=Go YES de tiep tuc: 
if /i not "%ok%"=="YES" exit /b 0
docker compose down -v
docker compose up -d --build
echo Mo http://localhost:8888 de cai dat lai.
pause
