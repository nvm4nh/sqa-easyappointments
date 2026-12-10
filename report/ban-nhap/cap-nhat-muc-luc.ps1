# Mo file Word bang Microsoft Word, cap nhat muc luc, danh muc hinh, danh muc bang va moi truong (F9),
# luu lai va xuat PDF cung ten. Cach chay:
#   powershell -ExecutionPolicy Bypass -File cap-nhat-muc-luc.ps1 ..\Bao-cao-ban-nhap-2026-12-10.docx
param([Parameter(Mandatory=$true)][string]$Path)
$full = (Resolve-Path $Path).Path
$pdf = [System.IO.Path]::ChangeExtension($full, '.pdf')
$word = New-Object -ComObject Word.Application
$word.Visible = $false
$word.DisplayAlerts = 0
try {
    $doc = $word.Documents.Open($full)
    $doc.Fields.Update() | Out-Null
    foreach ($t in $doc.TablesOfContents) { $t.Update() | Out-Null }
    foreach ($t in $doc.TablesOfFigures) { $t.Update() | Out-Null }
    $doc.Repaginate()
    foreach ($t in $doc.TablesOfContents) { $t.UpdatePageNumbers() | Out-Null }
    $doc.Save()
    $doc.ExportAsFixedFormat($pdf, 17)
    $pages = $doc.ComputeStatistics(2)
    "So trang: $pages"
    "Muc luc: $($doc.TablesOfContents.Count); cac truong: $($doc.Fields.Count)"
    $doc.Close()
} finally {
    $word.Quit()
}
"Da luu $full va $pdf"
