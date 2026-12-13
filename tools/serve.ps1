# Tiny local web server for previewing the website (no installs needed).
# It is started by start-website.bat in the project folder.
#
# Why this exists: YouTube videos only play inside a page that is opened through a web
# address (http://...), not when index.html is opened straight from the folder (file://).
param([int]$Port = 3000)

$root = (Resolve-Path (Join-Path $PSScriptRoot '..')).Path
$mime = @{
  '.html' = 'text/html; charset=utf-8'; '.css' = 'text/css; charset=utf-8'
  '.js' = 'application/javascript; charset=utf-8'; '.json' = 'application/json'
  '.png' = 'image/png'; '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.webp' = 'image/webp'
  '.svg' = 'image/svg+xml'; '.ico' = 'image/x-icon'; '.woff2' = 'font/woff2'; '.txt' = 'text/plain; charset=utf-8'
}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$Port/")
try {
  $listener.Start()
} catch {
  Write-Host ""
  Write-Host "  Could not start the website on port $Port." -ForegroundColor Red
  Write-Host "  It may already be running in another window. Close that window and try again."
  exit 1
}

Write-Host ""
Write-Host "  Dhalpa Driving Center is running at http://localhost:$Port/" -ForegroundColor Green
Write-Host "  Keep this window open while you use the site. Close it to stop."
Write-Host ""
Start-Process "http://localhost:$Port/"

try {
  while ($listener.IsListening) {
    $context = $listener.GetContext()
    $response = $context.Response
    try {
      $urlPath = [System.Uri]::UnescapeDataString($context.Request.Url.AbsolutePath)
      if ($urlPath.EndsWith('/')) { $urlPath = $urlPath + 'index.html' }
      $relative = $urlPath.TrimStart('/').Replace('/', '\')
      $file = [System.IO.Path]::GetFullPath((Join-Path $root $relative))

      # Only serve files that are inside the project folder.
      $inside = $file.StartsWith($root, [System.StringComparison]::OrdinalIgnoreCase)
      if ($inside -and (Test-Path -LiteralPath $file -PathType Leaf)) {
        $ext = [System.IO.Path]::GetExtension($file).ToLower()
        if ($mime.ContainsKey($ext)) { $response.ContentType = $mime[$ext] } else { $response.ContentType = 'application/octet-stream' }
        $bytes = [System.IO.File]::ReadAllBytes($file)
        $response.ContentLength64 = $bytes.Length
        $response.OutputStream.Write($bytes, 0, $bytes.Length)
      } else {
        $response.StatusCode = 404
      }
    } catch {
      $response.StatusCode = 500
    } finally {
      $response.Close()
    }
  }
} finally {
  $listener.Stop()
}
