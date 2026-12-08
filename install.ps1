# Installs (or updates) the /brand-reel skill for Claude Code from this repo.
# Run from the downloaded repo folder:
#   powershell -NoProfile -ExecutionPolicy Bypass -File .\install.ps1
# It assembles one self-contained skill folder:
#   skills\brand-reel\  -> the skill itself
#   README.md           -> reference\motion-design-reference.md
#   anemon\             -> assets\anemon\   (posts, logo, glass)
param([string]$Dest = (Join-Path $env:USERPROFILE '.claude\skills\brand-reel'))

$ErrorActionPreference = 'Stop'
$repo  = $PSScriptRoot
$src   = Join-Path $repo 'skills\brand-reel'
$readme = Join-Path $repo 'README.md'
$anemon = Join-Path $repo 'anemon'

foreach ($p in @($src, $readme, $anemon)) {
  if (-not (Test-Path -LiteralPath $p)) {
    Write-Host "Missing: $p" -ForegroundColor Red
    Write-Host 'Run this script from the root of the downloaded Motion-Design-Reference folder (branch Brand-Portfolio-Motion).'
    exit 1
  }
}

# Keep a copy of the old rules if they were changed locally and differ from the repo's.
if (Test-Path -LiteralPath $Dest) {
  $oldRules = Join-Path $Dest 'motion-rules.md'
  $newRules = Join-Path $src 'motion-rules.md'
  if ((Test-Path -LiteralPath $oldRules) -and
      ((Get-FileHash -LiteralPath $oldRules).Hash -ne (Get-FileHash -LiteralPath $newRules).Hash)) {
    $backupDir = Join-Path (Split-Path $Dest -Parent) 'brand-reel-backups'
    New-Item -ItemType Directory -Force $backupDir | Out-Null
    $stamp = Get-Date -Format 'yyyy-MM-dd_HHmm'
    Copy-Item -LiteralPath $oldRules (Join-Path $backupDir "motion-rules_$stamp.md")
    Write-Host "Your previous motion-rules.md differed from the repo's; saved a copy in $backupDir" -ForegroundColor Yellow
  }
  Remove-Item -LiteralPath $Dest -Recurse -Force
}

New-Item -ItemType Directory -Force $Dest | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $Dest -Recurse -Force

$refDir = Join-Path $Dest 'reference'
New-Item -ItemType Directory -Force $refDir | Out-Null
Copy-Item -LiteralPath $readme (Join-Path $refDir 'motion-design-reference.md') -Force

$assetDir = Join-Path $Dest 'assets'
New-Item -ItemType Directory -Force $assetDir | Out-Null
Copy-Item -LiteralPath $anemon -Destination $assetDir -Recurse -Force

$glass = @(Get-ChildItem -LiteralPath (Join-Path $assetDir 'anemon\glass') -File -ErrorAction SilentlyContinue).Count
$logos = @(Get-ChildItem -LiteralPath (Join-Path $assetDir 'anemon\logo') -File -ErrorAction SilentlyContinue).Count
"Installed $(Get-Date -Format 'yyyy-MM-dd HH:mm') from $repo`r`nGlass objects: $glass, logo files: $logos" |
  Out-File -FilePath (Join-Path $Dest 'INSTALLED.txt') -Encoding utf8

Write-Host ''
Write-Host "brand-reel installed to $Dest" -ForegroundColor Green
Write-Host "  glass objects: $glass   logo files: $logos"
Write-Host 'Start a new Claude Code session and type /brand-reel followed by your brand folder path.'
