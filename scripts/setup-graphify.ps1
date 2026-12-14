# Run once in PowerShell from the project root:
#   powershell -ExecutionPolicy Bypass -File scripts\setup-graphify.ps1
$ErrorActionPreference = 'Stop'
if (Get-Command uv -ErrorAction SilentlyContinue) {
    uv tool install graphifyy==0.9.129
    if ($LASTEXITCODE -ne 0) { throw 'graphify install failed' }
    $env:Path = "$(uv tool dir --bin);$env:Path"
} else {
    py -3 -m pip install --user graphifyy==0.9.129
    if ($LASTEXITCODE -ne 0) { throw 'graphify install failed. Python 3.10 or later is required.' }
    $scripts = py -3 -c "import sysconfig; print(sysconfig.get_path('scripts', 'nt_user'))"
    $env:Path = "$scripts;$env:Path"
}
if (-not (Get-Command graphify -ErrorAction SilentlyContinue)) { throw 'graphify installed but is not on PATH' }
graphify update .
Write-Host ''
Write-Host 'Done. If a new terminal cannot find "graphify", add this folder to your user PATH:'
Write-Host (Split-Path (Get-Command graphify).Source)
