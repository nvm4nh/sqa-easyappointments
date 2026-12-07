@echo off
cd /d "%~dp0"
echo Khoi dong moi truong kiem thu kem giao dien moi "phongkham"...
docker compose -f docker-compose.yml -f docker-compose.giao-dien.yml up -d --build
if errorlevel 1 (
  echo LOI: chay kiem-tra.bat va gui ket qua.
  pause
  exit /b 1
)
echo.
echo Xong. Vao http://localhost:8888 , dang nhap admin, Settings ^> General Settings:
echo   - Theme: chon phongkham
echo   - Company Color: #0B7A83
echo Nho doi Theme ve default TRUOC khi chay lai start.bat.
pause
