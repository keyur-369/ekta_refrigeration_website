$htmlPath = "d:\shop website\ekta-refrigeration-electricals.html"
$content = Get-Content -Path $htmlPath -Raw

if ($content -match '(?s)\n\s*<style>(.*?)</style>') {
    $css = $matches[1].Trim()
    Set-Content -Path "d:\shop website\style.css" -Value $css -Encoding UTF8
    $content = $content -replace '(?s)\n\s*<style>.*?</style>', "`n  <link rel=`"stylesheet`" href=`"style.css`">"
}

if ($content -match '(?s)\n\s*<script>(.*?)</script>') {
    $js = $matches[1].Trim()
    Set-Content -Path "d:\shop website\script.js" -Value $js -Encoding UTF8
    $content = $content -replace '(?s)\n\s*<script>.*?</script>', "`n  <script src=`"script.js`"></script>"
}

Set-Content -Path $htmlPath -Value $content -Encoding UTF8
Write-Host "Refactored successfully"
