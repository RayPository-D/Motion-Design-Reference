param([string]$Root, [int]$Port = 8765)
# Tiny static server. Supports HTTP Range requests so <video> can seek (needed for scrubbing MP4s).
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Port/")
$l.Start()
Write-Host "Serving $Root on http://localhost:$Port/"
$types = @{ '.html'='text/html; charset=utf-8'; '.png'='image/png'; '.jpg'='image/jpeg'; '.js'='text/javascript'; '.css'='text/css'; '.svg'='image/svg+xml'; '.webm'='video/webm'; '.mp4'='video/mp4'; '.woff2'='font/woff2'; '.ttf'='font/ttf' }
$rootFull = [IO.Path]::GetFullPath($Root)
while ($l.IsListening) {
  $c = $l.GetContext()
  $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/')
  if ($p -eq '' -or $p.EndsWith('/')) { $p = $p + 'index.html' }
  $f = Join-Path $Root $p
  $fs = $null
  try {
    if ((Test-Path -LiteralPath $f -PathType Leaf) -and ([IO.Path]::GetFullPath($f).StartsWith($rootFull))) {
      $ext = [IO.Path]::GetExtension($f).ToLower()
      $c.Response.ContentType = $(if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' })
      # html always fresh; assets cacheable so a reload doesn't re-queue hundreds of images on this single-threaded server
      $c.Response.Headers.Add('Cache-Control', $(if ($ext -eq '.html') { 'no-store' } else { 'max-age=3600' }))
      $c.Response.Headers.Add('Accept-Ranges','bytes')
      $fs = [IO.File]::Open($f, 'Open', 'Read', 'ReadWrite')
      $len = $fs.Length; $start = 0; $end = $len - 1
      $rh = $c.Request.Headers['Range']
      if ($rh -and $rh -match 'bytes=(\d*)-(\d*)') {
        if ($matches[1] -ne '') { $start = [long]$matches[1] }
        if ($matches[2] -ne '') { $end = [math]::Min([long]$matches[2], $len - 1) }
        if ($matches[1] -eq '' -and $matches[2] -ne '') { $start = $len - [long]$matches[2]; $end = $len - 1 }
        # single-threaded server: serve big files in 4 MB slices so one video can't block other requests
        $end = [math]::Min($end, $start + 4MB - 1)
        $c.Response.StatusCode = 206
        $c.Response.Headers.Add('Content-Range', "bytes $start-$end/$len")
      }
      $count = $end - $start + 1
      $c.Response.ContentLength64 = $count
      $fs.Seek($start, 'Begin') | Out-Null
      $buf = New-Object byte[] 1048576
      while ($count -gt 0) {
        $n = $fs.Read($buf, 0, [int][math]::Min($buf.Length, $count))
        if ($n -le 0) { break }
        $c.Response.OutputStream.Write($buf, 0, $n); $count -= $n
      }
    } else { $c.Response.StatusCode = 404 }
  } catch { try { $c.Response.StatusCode = 500 } catch {} }
  finally { if ($fs) { $fs.Dispose() } }
  try { $c.Response.Close() } catch {}
}
