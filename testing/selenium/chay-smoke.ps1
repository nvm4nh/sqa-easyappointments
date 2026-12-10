param([int]$lan = 1)
# Chay 3 kich ban Selenium IDE (smoke.side) bang selenium-side-runner tren Chrome.
# Mat khau admin lay tu admin.txt, chi thay vao ban sao tam, khong luu vao repo.
$ErrorActionPreference = 'Continue'
$here = 'C:\Users\Admin\Downloads\QAQC\_selenium-run'
Set-Location $here
$src = 'C:\Users\Admin\Downloads\QAQC\sqa-easyappointments\testing\selenium\smoke.side'
$pw = ((Get-Content 'C:\Users\Admin\Downloads\QAQC\admin.txt')[2] -split ':\s*', 2)[1].Trim()
$tmp = Join-Path $here 'smoke.tmp.side'
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText($tmp, ([IO.File]::ReadAllText($src, $utf8)).Replace('MAT_KHAU_ADMIN', $pw), $utf8)
$log = Join-Path $here ("selenium-run-lan$lan.log")
$shots = Join-Path $here ("shots-lan$lan")
New-Item -ItemType Directory -Force $shots | Out-Null
$start = Get-Date
"Bat dau: $($start.ToString('yyyy-MM-dd HH:mm:ss')) | selenium-side-runner $(npx.cmd selenium-side-runner --version) | Chrome $((Get-Item 'C:\Program Files\Google\Chrome\Application\chrome.exe').VersionInfo.ProductVersion)" | Tee-Object $log
& npx.cmd selenium-side-runner -w 1 --base-url http://localhost:8888 --timeout 60000 `
  --screenshot-failure-directory $shots `
  -c "browserName=chrome goog:chromeOptions.args=[headless=new,window-size=1280x900]" $tmp 2>&1 |
  ForEach-Object { ($_.ToString()).Replace($pw, '***') } | Tee-Object -Append $log
$code = $LASTEXITCODE
$end = Get-Date
"Ket thuc: $($end.ToString('yyyy-MM-dd HH:mm:ss')) | Tong thoi gian: $([math]::Round(($end-$start).TotalSeconds,1)) giay | exit code $code" | Tee-Object -Append $log
Remove-Item $tmp

