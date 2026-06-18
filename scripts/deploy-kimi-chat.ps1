# Deploy kimi-chat Edge Function to Supabase
# Requires: .env with KIMI_API_KEY, VITE_SUPABASE_URL
# Auth: run `npx supabase login` OR set SUPABASE_ACCESS_TOKEN in .env

$ErrorActionPreference = "Stop"
$root = Split-Path -Parent (Split-Path -Parent $MyInvocation.MyCommand.Path)
Set-Location $root

if (-not (Test-Path ".env")) {
  Write-Error ".env not found"
}

Get-Content ".env" -Encoding UTF8 | ForEach-Object {
  $line = $_.Trim()
  if ($line -eq "" -or $line.StartsWith("#")) { return }
  $eq = $line.IndexOf("=")
  if ($eq -lt 1) { return }
  $name = $line.Substring(0, $eq).Trim()
  $value = $line.Substring($eq + 1).Trim().Trim('"').Trim("'")
  Set-Item -Path "env:$name" -Value $value
}

if (-not $env:VITE_SUPABASE_URL) {
  Write-Error "Set VITE_SUPABASE_URL in .env"
}
if (-not $env:KIMI_API_KEY) {
  Write-Error "Set KIMI_API_KEY in .env"
}

$url = $env:VITE_SUPABASE_URL.Trim().Trim('"').Trim("'")
$prefix = "https://"
$suffix = ".supabase.co"
if (-not ($url.StartsWith($prefix) -and $url.Contains($suffix))) {
  Write-Error "Cannot parse project ref from VITE_SUPABASE_URL: $url"
}
$projectRef = $url.Substring($prefix.Length)
$dot = $projectRef.IndexOf($suffix)
if ($dot -lt 1) {
  Write-Error "Cannot parse project ref from VITE_SUPABASE_URL: $url"
}
$projectRef = $projectRef.Substring(0, $dot)

Write-Host "Project ref: $projectRef"
Write-Host "Setting secret KIMI_API_KEY ..."
& npx supabase secrets set "KIMI_API_KEY=$env:KIMI_API_KEY" --project-ref $projectRef
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

if ($env:KIMI_MODEL) {
  Write-Host "Setting KIMI_MODEL=$env:KIMI_MODEL ..."
  & npx supabase secrets set "KIMI_MODEL=$env:KIMI_MODEL" --project-ref $projectRef
  if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }
}

Write-Host "Deploying kimi-chat ..."
& npx supabase functions deploy kimi-chat --project-ref $projectRef
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host ""
Write-Host "Done. Restart npm run dev and open /ai to test."
