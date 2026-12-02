@echo off
cd /d "%~dp0"
echo Nhap du lieu kiem thu chung (chuyen khoa, loai kham, bac si, le tan, benh nhan).
echo Can da cai dat xong o http://localhost:8888
set /p EAUSER=Ten dang nhap admin: 
set /p EAPASS=Mat khau admin: 
docker compose exec -T app php /seed/seed-data.php "%EAUSER%" "%EAPASS%"
pause
