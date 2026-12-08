@echo off
rem Do chi so Tinh tin cay (ISO 9126: Reliability) - dau viec 16
rem Chay tu thu muc env\ khong can: script tu chuyen thu muc.
rem Ket qua ghi vao testing\evidence\tin-cay\ (moi lan chay mot file co ngay gio).
rem KHONG dung "docker compose down -v" (xoa du lieu).

setlocal EnableExtensions
cd /d "%~dp0..\..\env"
set OUTDIR=%~dp0..\evidence\tin-cay
if not exist "%OUTDIR%" mkdir "%OUTDIR%"
for /f %%t in ('powershell -NoProfile -Command "Get-Date -Format yyyyMMdd-HHmmss"') do set TS=%%t
set OUT=%OUTDIR%\tin-cay-%TS%.txt
set BASE=http://localhost:8888/index.php/api/v1
set SQL=docker compose exec -T mysql mysql -uuser -ppassword easyappointments -t -e

echo Do tinh tin cay - %TS% > "%OUT%"
echo Ket qua ghi vao %OUT%

set /p EAUSER=Ten dang nhap admin (mac dinh admin):
if "%EAUSER%"=="" set EAUSER=admin
set /p EAPASS=Mat khau admin:

echo.
echo ===== R1. Phuc hoi: du lieu con sau khi khoi dong lai =====
echo ===== R1. Truoc khi khoi dong lai ===== >> "%OUT%"
%SQL% "SELECT (SELECT COUNT(*) FROM ea_appointments) AS so_lich, (SELECT COUNT(*) FROM ea_users) AS so_nguoi_dung, (SELECT COUNT(*) FROM ea_services) AS so_loai_kham, (SELECT COUNT(*) FROM ea_settings) AS so_cai_dat, (SELECT MAX(id) FROM ea_appointments) AS id_lich_lon_nhat;" >> "%OUT%" 2>&1

echo R1a: docker compose restart (khoang 30-60 giay)...
echo ----- R1a docker compose restart: %TIME% ----- >> "%OUT%"
docker compose restart >> "%OUT%" 2>&1
echo Cho 40 giay cho MySQL va app san sang...
timeout /t 40 /nobreak >nul
echo ----- Sau R1a: %TIME% ----- >> "%OUT%"
%SQL% "SELECT (SELECT COUNT(*) FROM ea_appointments) AS so_lich, (SELECT COUNT(*) FROM ea_users) AS so_nguoi_dung, (SELECT COUNT(*) FROM ea_services) AS so_loai_kham, (SELECT COUNT(*) FROM ea_settings) AS so_cai_dat, (SELECT MAX(id) FROM ea_appointments) AS id_lich_lon_nhat;" >> "%OUT%" 2>&1
curl -s -o NUL -w "Trang dat lich sau R1a: HTTP %%{http_code}, %%{time_total} s\n" http://localhost:8888/index.php >> "%OUT%"

echo R1b: docker compose down roi up -d (KHONG co -v)...
echo ----- R1b docker compose down / up -d: %TIME% ----- >> "%OUT%"
docker compose down >> "%OUT%" 2>&1
docker compose up -d >> "%OUT%" 2>&1
echo Cho 60 giay...
timeout /t 60 /nobreak >nul
echo ----- Sau R1b: %TIME% ----- >> "%OUT%"
%SQL% "SELECT (SELECT COUNT(*) FROM ea_appointments) AS so_lich, (SELECT COUNT(*) FROM ea_users) AS so_nguoi_dung, (SELECT COUNT(*) FROM ea_services) AS so_loai_kham, (SELECT COUNT(*) FROM ea_settings) AS so_cai_dat, (SELECT MAX(id) FROM ea_appointments) AS id_lich_lon_nhat;" >> "%OUT%" 2>&1
curl -s -o NUL -w "Trang dat lich sau R1b: HTTP %%{http_code}, %%{time_total} s\n" http://localhost:8888/index.php >> "%OUT%"

echo.
echo ===== R2. Chiu loi: dem ma HTTP 5xx khi gui du lieu sai qua API =====
echo. >> "%OUT%"
echo ===== R2. Du lieu sai qua REST API (mong doi 4xx, khong 5xx) ===== >> "%OUT%"
set C=curl -s -o NUL -u "%EAUSER%:%EAPASS%" -H "Content-Type: application/json"
%C% -w "R2-01 POST customers thieu email: HTTP %%{http_code}\n" -X POST "%BASE%/customers" -d "{\"firstName\":\"Tin\",\"lastName\":\"Cay\",\"phone\":\"0900000099\"}" >> "%OUT%"
%C% -w "R2-02 POST customers email sai dinh dang: HTTP %%{http_code}\n" -X POST "%BASE%/customers" -d "{\"firstName\":\"Tin\",\"lastName\":\"Cay\",\"email\":\"abc\",\"phone\":\"0900000099\"}" >> "%OUT%"
%C% -w "R2-03 POST customers body khong phai JSON: HTTP %%{http_code}\n" -X POST "%BASE%/customers" -d "day khong phai json" >> "%OUT%"
%C% -w "R2-04 POST appointments bac si khong ton tai: HTTP %%{http_code}\n" -X POST "%BASE%/appointments" -d "{\"start\":\"2026-12-16 09:00:00\",\"end\":\"2026-12-16 09:30:00\",\"serviceId\":2,\"providerId\":9999,\"customerId\":9999}" >> "%OUT%"
%C% -w "R2-05 POST appointments gio ket thuc truoc gio bat dau: HTTP %%{http_code}\n" -X POST "%BASE%/appointments" -d "{\"start\":\"2026-12-16 10:00:00\",\"end\":\"2026-12-16 09:00:00\",\"serviceId\":2,\"providerId\":4,\"customerId\":9999}" >> "%OUT%"
%C% -w "R2-06 POST appointments ngay gio sai dinh dang: HTTP %%{http_code}\n" -X POST "%BASE%/appointments" -d "{\"start\":\"abc\",\"end\":\"xyz\",\"serviceId\":2,\"providerId\":4,\"customerId\":9999}" >> "%OUT%"
%C% -w "R2-07 GET appointments/999999 (khong ton tai): HTTP %%{http_code}\n" "%BASE%/appointments/999999" >> "%OUT%"
%C% -w "R2-08 PUT customers/999999 (khong ton tai): HTTP %%{http_code}\n" -X PUT "%BASE%/customers/999999" -d "{\"firstName\":\"X\"}" >> "%OUT%"
%C% -w "R2-09 DELETE appointments/999999 (khong ton tai): HTTP %%{http_code}\n" -X DELETE "%BASE%/appointments/999999" >> "%OUT%"
%C% -w "R2-10 POST services thoi luong am: HTTP %%{http_code}\n" -X POST "%BASE%/services" -d "{\"name\":\"Test tin cay\",\"duration\":-5,\"price\":0,\"currency\":\"VND\",\"availabilitiesType\":\"flexible\",\"attendantsNumber\":1}" >> "%OUT%"
%C% -w "R2-11 GET availabilities thieu tham so: HTTP %%{http_code}\n" "%BASE%/availabilities" >> "%OUT%"
%C% -w "R2-12 GET availabilities ngay sai dinh dang: HTTP %%{http_code}\n" "%BASE%/availabilities?providerId=4&serviceId=2&date=abc" >> "%OUT%"

echo.
echo ===== R3. Lich trung cua cung bac si (dung sau khi thu dat dong thoi) =====
echo. >> "%OUT%"
echo ===== R3. Cap lich chong gio cua cung bac si, loai kham 1 nguoi ===== >> "%OUT%"
%SQL% "SELECT a.id AS lich_1, b.id AS lich_2, a.id_users_provider AS bac_si, a.start_datetime AS bat_dau_1, b.start_datetime AS bat_dau_2 FROM ea_appointments a JOIN ea_appointments b ON a.id_users_provider = b.id_users_provider AND a.id < b.id AND a.start_datetime < b.end_datetime AND b.start_datetime < a.end_datetime JOIN ea_services s ON s.id = a.id_services WHERE a.is_unavailability = 0 AND b.is_unavailability = 0 AND s.attendants_number = 1;" >> "%OUT%" 2>&1

echo.
echo Xong. Mo file ket qua:
echo %OUT%
echo Neu R2 tao ra ban ghi (HTTP 201) thi xoa ban ghi do trong trang quan tri.
pause
