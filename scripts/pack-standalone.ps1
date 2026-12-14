# Pack Next.js standalone for Linux deploy.
# Use -Build so .env.production wins over .env.local (Next.js would otherwise bake localhost into the bundle).
param([switch]$Build)

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root

function Import-EnvFile([string]$Path) {
    Get-Content $Path | ForEach-Object {
        $line = $_.Trim()
        if (-not $line -or $line.StartsWith('#')) { return }
        $idx = $line.IndexOf('=')
        if ($idx -lt 1) { return }
        $name = $line.Substring(0, $idx).Trim()
        $value = $line.Substring($idx + 1).Trim()
        Set-Item -Path "Env:$name" -Value $value
    }
}

if ($Build) {
    $prodEnv = Join-Path $root ".env.production"
    if (-not (Test-Path $prodEnv)) {
        throw "Missing .env.production — create it from .env.production.example"
    }
    Import-EnvFile $prodEnv
    Write-Host "npm run build (NEXT_PUBLIC_API_BASE=$env:NEXT_PUBLIC_API_BASE)"
    npm run build
}

$standalone = Join-Path $root ".next\standalone"
$static = Join-Path $root ".next\static"
$bundle = Join-Path $root "deploy-bundle"

if (-not (Test-Path (Join-Path $standalone "server.js"))) {
    throw "Missing $standalone\server.js — run: npm run build"
}

if (-not (Test-Path $static)) {
    throw "Missing $static — run: npm run build"
}

if (Test-Path $bundle) {
    Remove-Item -Recurse -Force $bundle
}
New-Item -ItemType Directory -Path $bundle | Out-Null

Copy-Item -Path (Join-Path $standalone "*") -Destination $bundle -Recurse -Force
New-Item -ItemType Directory -Path (Join-Path $bundle ".next\static") -Force | Out-Null
Copy-Item -Path (Join-Path $static "*") -Destination (Join-Path $bundle ".next\static") -Recurse -Force

if (-not (Test-Path (Join-Path $bundle "public"))) {
    Copy-Item -Path (Join-Path $root "public") -Destination (Join-Path $bundle "public") -Recurse -Force
}

$buildId = Join-Path $bundle ".next\BUILD_ID"
if (-not (Test-Path $buildId)) {
    throw "PACK INCOMPLETE: .next\BUILD_ID missing (do not upload with deploy-bundle\* — use this folder as a whole)."
}

$chunkDir = Join-Path $bundle ".next\static\chunks"
if (Test-Path $chunkDir) {
    $localhostHit = Get-ChildItem $chunkDir -Filter *.js -Recurse | Select-String -Pattern 'localhost:8000' -SimpleMatch -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($localhostHit) {
        throw @"
deploy-bundle still references localhost:8000.
Rebuild with production env (wins over .env.local):
  .\scripts\pack-standalone.ps1 -Build
"@
    }
}

Write-Host "OK: deploy-bundle ready (includes .next/BUILD_ID)"
Write-Host "Upload entire folder, e.g.:"
Write-Host '  scp -i $env:USERPROFILE\.ssh\afarm_deploy -r deploy-bundle ec2-user@13.207.119.202:/tmp/keshariya-fe-upload'
Write-Host '  # On EC2: sudo rsync -a --delete /tmp/keshariya-fe-upload/deploy-bundle/ /srv/keshariya/keshariya-frontend-release/'