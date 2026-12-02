@echo off
cd /d "%~dp0"
echo ==== docker version ====
docker version
echo ==== trang thai ====
docker compose ps -a
echo ==== log app ====
docker compose logs --tail 40 app
echo ==== log mysql ====
docker compose logs --tail 20 mysql
pause
