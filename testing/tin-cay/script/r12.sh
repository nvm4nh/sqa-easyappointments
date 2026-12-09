#!/bin/bash
# Chay lan luot cac lenh cua testing/tin-cay/do-tin-cay.bat (ban tren main 8569205), khong tuong tac.
# Khac biet so voi .bat (ghi ro trong log): ghi them body phan hoi R2; "up -d app mailpit" thay "up -d" vi cong 8080 bi chiem.
ENV=/c/Users/Admin/Downloads/QAQC/sqa-easyappointments/env
OUTDIR=/c/Users/Admin/Downloads/QAQC/sqa-easyappointments/testing/evidence/tin-cay
mkdir -p "$OUTDIR"
TS=$(date +%Y%m%d-%H%M%S)
OUT=$OUTDIR/tin-cay-$TS.txt
echo "$OUT" > /c/Users/Admin/AppData/Local/Temp/claude/s/819944257980/scratchpad/outpath
cd "$ENV"
BASE=http://localhost:8888/index.php/api/v1
EAUSER=admin
EAPASS=$(sed -n 's/^password: //p' /c/Users/Admin/Downloads/QAQC/admin.txt | tr -d '\r')
SQL() { docker compose exec -T mysql mysql -uuser -ppassword easyappointments -t -e "$1" 2>&1 | grep -v 'Using a password'; }
COUNT="SELECT (SELECT COUNT(*) FROM ea_appointments) AS so_lich, (SELECT COUNT(*) FROM ea_users) AS so_nguoi_dung, (SELECT COUNT(*) FROM ea_services) AS so_loai_kham, (SELECT COUNT(*) FROM ea_settings) AS so_cai_dat, (SELECT MAX(id) FROM ea_appointments) AS id_lich_lon_nhat;"
{
echo "Do tinh tin cay - $TS (chay boi Claude tren may Nam Anh, may MSI-Katana, khong tuong tac)"
echo "Script goc: testing/tin-cay/do-tin-cay.bat (main 8569205). Cac lenh duoc chay lan luot bang bash voi cung tham so."
echo "Sai khac co chu dich: (1) R2 ghi them body phan hoi (cat 300 ky tu) de lay id neu HTTP 201;"
echo "  (2) R1b dung 'docker compose up -d app mailpit' thay 'up -d' vi cong 8080 (phpmyadmin) bi container fairshare-backend chiem; mysql len theo depends_on."
echo "Tai khoan API: admin (mat khau trong admin.txt ngay 05/12, khong ghi vao log)."
echo
echo "===== R1. Truoc khi khoi dong lai: $(date '+%F %T') ====="
docker compose ps
SQL "$COUNT"
curl -s -o /dev/null -w "Trang dat lich truoc R1: HTTP %{http_code}, %{time_total} s\n" http://localhost:8888/index.php
echo "----- R1a docker compose restart: $(date '+%F %T') -----"
docker compose restart 2>&1
echo "Cho 40 giay..."; sleep 40
echo "----- Sau R1a: $(date '+%F %T') -----"
docker compose ps
SQL "$COUNT"
curl -s -o /dev/null -w "Trang dat lich sau R1a: HTTP %{http_code}, %{time_total} s\n" http://localhost:8888/index.php
echo "----- R1b docker compose down / up -d app mailpit (KHONG -v): $(date '+%F %T') -----"
docker compose down 2>&1
docker compose up -d app mailpit 2>&1
echo "Cho 60 giay..."; sleep 60
echo "----- Sau R1b: $(date '+%F %T') -----"
docker compose ps
SQL "$COUNT"
curl -s -o /dev/null -w "Trang dat lich sau R1b: HTTP %{http_code}, %{time_total} s\n" http://localhost:8888/index.php
docker volume ls | grep ea-db
echo
echo "===== R2. Du lieu sai qua REST API (mong doi 4xx, khong 5xx): $(date '+%F %T') ====="
r2() { local id="$1"; shift; local desc="$1"; shift
  local b; b=$(curl -s -u "$EAUSER:$EAPASS" -H "Content-Type: application/json" -w "\n__HTTP %{http_code}" "$@")
  local code=${b##*__HTTP }; local body=${b%__HTTP*}
  echo "$id $desc: HTTP $code"
  echo "   body: $(echo "$body" | tr -d '\n' | cut -c1-300)"; }
r2 R2-01 "POST customers thieu email" -X POST "$BASE/customers" -d '{"firstName":"Tin","lastName":"Cay","phone":"0900000099"}'
r2 R2-02 "POST customers email sai dinh dang" -X POST "$BASE/customers" -d '{"firstName":"Tin","lastName":"Cay","email":"abc","phone":"0900000099"}'
r2 R2-03 "POST customers body khong phai JSON" -X POST "$BASE/customers" -d 'day khong phai json'
r2 R2-04 "POST appointments bac si khong ton tai" -X POST "$BASE/appointments" -d '{"start":"2026-12-16 09:00:00","end":"2026-12-16 09:30:00","serviceId":2,"providerId":9999,"customerId":9999}'
r2 R2-05 "POST appointments gio ket thuc truoc gio bat dau" -X POST "$BASE/appointments" -d '{"start":"2026-12-16 10:00:00","end":"2026-12-16 09:00:00","serviceId":2,"providerId":4,"customerId":9999}'
r2 R2-06 "POST appointments ngay gio sai dinh dang" -X POST "$BASE/appointments" -d '{"start":"abc","end":"xyz","serviceId":2,"providerId":4,"customerId":9999}'
r2 R2-07 "GET appointments/999999 (khong ton tai)" "$BASE/appointments/999999"
r2 R2-08 "PUT customers/999999 (khong ton tai)" -X PUT "$BASE/customers/999999" -d '{"firstName":"X"}'
r2 R2-09 "DELETE appointments/999999 (khong ton tai)" -X DELETE "$BASE/appointments/999999"
r2 R2-10 "POST services thoi luong am" -X POST "$BASE/services" -d '{"name":"Test tin cay","duration":-5,"price":0,"currency":"VND","availabilitiesType":"flexible","attendantsNumber":1}'
r2 R2-11 "GET availabilities thieu tham so" "$BASE/availabilities"
r2 R2-12 "GET availabilities ngay sai dinh dang" "$BASE/availabilities?providerId=4&serviceId=2&date=abc"
} > "$OUT" 2>&1
echo done
