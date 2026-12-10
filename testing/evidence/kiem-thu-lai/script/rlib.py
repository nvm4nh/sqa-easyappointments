import sys, subprocess, re, json
sys.path.insert(0, r"C:\Users\Admin\Downloads\QAQC\_run0512")
import lib
from lib import *
EVR=r"C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\testing\evidence\kiem-thu-lai"
os.makedirs(EVR, exist_ok=True); lib.EV=EVR
COMPOSE=["docker","compose","-f",r"C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\env\docker-compose.yml","-p","sqa-ea-retest"]
def sql(q):
    return subprocess.run(COMPOSE+["exec","-T","mysql","sh","-c",'mysql --default-character-set=utf8mb4 -uroot -p"$MYSQL_ROOT_PASSWORD" -N easyappointments 2>/dev/null'],input=q,capture_output=True,text=True,encoding="utf-8").stdout.strip()
lib.sql=sql
def app(cmd):
    return subprocess.run(COMPOSE+["exec","-T","app","sh","-c",cmd],capture_output=True,text=True,encoding="utf-8").stdout.strip()
PW=[l.split(":",1)[1].strip() for l in open(r"C:\Users\Admin\Downloads\QAQC\admin.txt",encoding="utf-8") if l.startswith("password:")][0]
