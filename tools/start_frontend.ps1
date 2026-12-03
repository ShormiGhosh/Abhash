param(
  [ValidateRange(1024, 65526)]
  [int]$Port = 3000
)

$ErrorActionPreference = 'Stop'
$frontendRoot = Join-Path (Split-Path -Parent $PSScriptRoot) 'frontend-mockup'
if (-not (Test-Path -LiteralPath (Join-Path $frontendRoot 'index.html'))) {
  throw 'The frontend-mockup folder is missing beside the launcher.'
}

# Reuse a healthy preview. Never stop another application to claim its port.
$selectedPort = $null
foreach ($candidate in $Port..($Port + 9)) {
  $client = New-Object System.Net.Sockets.TcpClient
  try {
    $connection = $client.ConnectAsync('127.0.0.1', $candidate)
    $occupied = $connection.Wait(500) -and $client.Connected
  } catch {
    $occupied = $false
  } finally {
    $client.Dispose()
  }
  $previewUrl = 'http://127.0.0.1:' + $candidate + '/'
  if (-not $occupied) {
    $selectedPort = $candidate
    break
  }
  try {
    $page = Invoke-WebRequest -UseBasicParsing -Uri $previewUrl -TimeoutSec 2
    $module = Invoke-WebRequest -UseBasicParsing -Uri ($previewUrl + 'app.js') -TimeoutSec 2
    if ($page.Content -match '<title>Abhash' -and $module.Content -match "from './core.js'") {
      Write-Host ('Abhash is already running. Open ' + $previewUrl)
      exit 0
    }
  } catch {
    # A busy or unresponsive port is skipped without changing its process.
  }
  Write-Host ('Port ' + $candidate + ' is in use; checking the next port.')
}
if ($null -eq $selectedPort) {
  throw 'No free preview port was found. Try: .\start-frontend.cmd 3010'
}

$python = Get-Command py -ErrorAction SilentlyContinue
$pythonArguments = @('-3')
if (-not $python) {
  $python = Get-Command python -ErrorAction SilentlyContinue
  $pythonArguments = @()
}
if (-not $python) {
  throw 'Python 3 is required. Install Python 3, reopen the terminal, and try again.'
}

Write-Host ('Open http://127.0.0.1:' + $selectedPort + '/')
Write-Host 'Keep this window open. Press Ctrl+C here to stop the preview.'
# This invokes standard static-file tooling; it implements no application service.
$staticPreviewScript = Join-Path $PSScriptRoot 'serve_frontend.py'
& $python.Source @pythonArguments $staticPreviewScript --port $selectedPort --bind 127.0.0.1 --directory $frontendRoot
exit $LASTEXITCODE
