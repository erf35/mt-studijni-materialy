$ErrorActionPreference = "Stop"
$dir = Split-Path -Parent $MyInvocation.MyCommand.Path
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

$html = [System.IO.File]::ReadAllText((Join-Path $dir "index.html"), [System.Text.Encoding]::UTF8)
$css  = [System.IO.File]::ReadAllText((Join-Path $dir "styles.css"), [System.Text.Encoding]::UTF8)
$diag = [System.IO.File]::ReadAllText((Join-Path $dir "diagrams.js"), [System.Text.Encoding]::UTF8)
$data = [System.IO.File]::ReadAllText((Join-Path $dir "data\topics.js"), [System.Text.Encoding]::UTF8)
$app  = [System.IO.File]::ReadAllText((Join-Path $dir "app.js"), [System.Text.Encoding]::UTF8)

# Escape any </script> sequences inside inlined JS
$safeDiag = $diag -replace '</script>', '<\/script>'
$safeData = $data -replace '</script>', '<\/script>'
$safeApp  = $app  -replace '</script>', '<\/script>'

$html = $html.Replace('<link rel="stylesheet" href="styles.css">', "<style>`n$css`n</style>")
$scripts = @"
  <script>window.MT_STANDALONE = true;</script>
  <script>
$safeDiag
  </script>
  <script>
$safeData
  </script>
  <script>
$safeApp
  </script>
"@

$targetBlock = @"
  <script>window.MT_REF_BASE = "pdfs/";</script>
  <script src="diagrams.js"></script>
  <script src="data/topics.js"></script>
  <script src="app.js"></script>
"@

# Normalize line endings for reliable match
$htmlNorm = $html -replace "`r`n", "`n"
$targetNorm = $targetBlock -replace "`r`n", "`n"
if (-not $htmlNorm.Contains($targetNorm)) {
  throw "Could not locate script tags in index.html"
}
$outHtml = $htmlNorm.Replace($targetNorm, ($scripts -replace "`r`n", "`n"))
$outPath = Join-Path $dir "MT-mobil.html"
[System.IO.File]::WriteAllText($outPath, $outHtml, $utf8NoBom)

$kb = [math]::Round((Get-Item $outPath).Length / 1KB, 1)
Write-Host "Built $outPath ($kb KB)"
