#!/bin/sh
# CL-12: cache khong ghi duoc thi gioi han dang nhap co bi tat khong (fail-open)?
# Chay 2 vong: A = cache binh thuong (doi chung), B = thu muc cache chi doc. Sau do tra lai quyen cu.
cd /var/www/html
grep -n "csrf_token_name\|csrf_cookie_name\|csrf_protection'" application/config/config.php
which curl >/dev/null || { echo "khong co curl"; exit 1; }
B=http://localhost
run_round() {
  label=$1
  rm -f storage/cache/login_attempts_* /tmp/cj
  curl -s -c /tmp/cj -o /tmp/login.html $B/index.php/login
  tok=$(awk '$6=="csrf_cookie"{print $7}' /tmp/cj)
  for i in 1 2 3 4 5 6 7; do
    code=$(curl -s -b /tmp/cj -o /tmp/r.json -w "%{http_code}" -X POST \
      --data-urlencode "csrf_token=$tok" --data-urlencode "username=cl12_khong_ton_tai" \
      --data-urlencode "password=sai_mat_khau_$i" $B/index.php/login/validate)
    echo "$label lan $i: HTTP $code $(head -c 90 /tmp/r.json)"
  done
  echo "$label file dem trong cache: $(ls storage/cache | grep -c login_attempts)"
}
date '+%Y-%m-%d %H:%M:%S'
run_round A
ls -ld storage/cache
chmod 555 storage/cache
ls -ld storage/cache
run_round B
chmod 755 storage/cache
ls -ld storage/cache
rm -f storage/cache/login_attempts_*
tail -n 20 storage/logs/log-$(date +%Y-%m-%d).php 2>/dev/null | grep -i "cache\|rate limit" | tail -5
date '+%Y-%m-%d %H:%M:%S'
