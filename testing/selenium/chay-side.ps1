param([string]$side = 'quan-tri.side', [string]$ten = 'quan-tri', [int]$lan = 1)
# Chay mot file .side cua Selenium IDE bang selenium-side-runner tren Chrome headless.
# Mat khau admin lay tu admin.txt, chi thay vao ban sao tam, khong luu vao repo; log che mat khau.
$ErrorActionPreference = 'Continue'
$here = 'C:\Users\Admin\Downloads\QAQC\_selenium-run'
Set-Location $here
$src = Join-Path $here $side
$pw = ((Get-Content 'C:\Users\Admin\Downloads\QAQC\admin.txt')[2] -split ':\s*', 2)[1].Trim()
$tmp = Join-Path $here "$ten.tmp.side"
$utf8 = New-Object System.Text.UTF8Encoding($false)
[IO.File]::WriteAllText($tmp, ([IO.File]::ReadAllText($src, $utf8)).Replace('MAT_KHAU_ADMIN', $pw), $utf8)
$log = Join-Path $here ("selenium-$ten-lan$lan.log")
$shots = Join-Path $here ("shots-$ten-lan$lan")
New-Item -ItemType Directory -Force $shots | Out-Null
$start = Get-Date
"Bat dau: $($start.ToString('yyyy-MM-dd HH:mm:ss')) | selenium-side-runner $(npx.cmd selenium-side-runner --version) | Chrome $((Get-Item 'C:\Program Files\Google\Chrome\Application\chrome.exe').VersionInfo.ProductVersion)" | Out-File -Encoding utf8 $log
"Bat dau: $($start.ToString('yyyy-MM-dd HH:mm:ss'))"
& npx.cmd selenium-side-runner -w 1 --base-url http://localhost:8888 --timeout 60000 `
  --screenshot-failure-directory $shots `
  -c "browserName=chrome goog:chromeOptions.args=[headless=new,window-size=1280x900]" $tmp 2>&1 |
  ForEach-Object { ($_.ToString()).Replace($pw, '***') } | Tee-Object -Variable out | Out-Null
$out | Out-File -Append -Encoding utf8 $log
$out
$code = $LASTEXITCODE
$end = Get-Date
$tail = "Ket thuc: $($end.ToString('yyyy-MM-dd HH:mm:ss')) | Tong thoi gian: $([math]::Round(($end-$start).TotalSeconds,1)) giay | exit code $code"
$tail | Out-File -Append -Encoding utf8 $log
$tail
Remove-Item $tmp
