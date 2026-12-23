#requires -version 5.1
<#
Capy Desktop 简体中文汉化补丁 - 还原脚本

用法：
  powershell -NoProfile -ExecutionPolicy Bypass -File restore.ps1
  powershell -NoProfile -ExecutionPolicy Bypass -File restore.ps1 -AppDir "C:\Path\To\Capy"
  powershell -NoProfile -ExecutionPolicy Bypass -File restore.ps1 -Force
#>
[CmdletBinding()]
param(
  [string]$AppDir = "",
  [switch]$Force,
  [switch]$Yes,
  [switch]$SkipRunningCheck
)

$ErrorActionPreference = "Stop"
try { [Console]::OutputEncoding = [System.Text.Encoding]::UTF8 } catch {}

$BackupDir = if ($env:CAPY_ZH_CN_BACKUP_DIR) { $env:CAPY_ZH_CN_BACKUP_DIR } else { Join-Path $env:LOCALAPPDATA "Capy-ZH-CN\backup" }
$MetaFile = Join-Path $BackupDir "meta.json"
$InstalledFile = Join-Path $BackupDir "installed.json"
$OriginShell = Join-Path $BackupDir "_shell.html"
$OriginAsar = Join-Path $BackupDir "app.asar"

function Write-Step([string]$msg) { Write-Host "• $msg" -ForegroundColor Cyan }
function Write-Ok([string]$msg) { Write-Host "✓ $msg" -ForegroundColor Green }
function Write-Warn2([string]$msg) { Write-Host "! $msg" -ForegroundColor Yellow }
function Fail([string]$msg) {
  Write-Host "✗ $msg" -ForegroundColor Red
  exit 1
}

function Get-Sha256([byte[]]$Bytes) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try {
    return ([BitConverter]::ToString($sha.ComputeHash($Bytes)) -replace "-", "").ToLowerInvariant()
  } finally {
    $sha.Dispose()
  }
}

function Normalize-AppDir([string]$Dir) {
  if ([string]::IsNullOrWhiteSpace($Dir)) { return "" }
  $p = $Dir.Trim().Trim('"')
  if ($p.ToLowerInvariant().EndsWith(".exe")) { $p = Split-Path -Parent $p }
  try { return [System.IO.Path]::GetFullPath($p) } catch { return $p }
}

function Test-ValidAppDir([string]$Dir) {
  if ([string]::IsNullOrWhiteSpace($Dir)) { return $false }
  $asar = Join-Path $Dir "resources\app.asar"
  return (Test-Path -LiteralPath $asar -PathType Leaf)
}

function Find-AppDir([string]$Explicit) {
  $cand = @()
  if ($Explicit) { $cand += (Normalize-AppDir $Explicit) }
  if ($env:CAPY_APP_DIR) { $cand += (Normalize-AppDir $env:CAPY_APP_DIR) }
  $cand += (Join-Path $env:LOCALAPPDATA "Programs\Capy")
  if ($env:ProgramFiles) { $cand += (Join-Path $env:ProgramFiles "Capy") }
  if (${env:ProgramFiles(x86)}) { $cand += (Join-Path ${env:ProgramFiles(x86)} "Capy") }
  foreach ($c in $cand) {
    if (Test-ValidAppDir $c) { return $c }
  }
  return ""
}

function Read-AsarArchive([string]$Path) {
  $bytes = [System.IO.File]::ReadAllBytes($Path)
  if ($bytes.Length -lt 16) { throw "app.asar 格式异常：文件过小" }
  $headerPickleSize = [BitConverter]::ToUInt32($bytes, 4)
  $jsonSize = [BitConverter]::ToUInt32($bytes, 12)
  if ($jsonSize -eq 0 -or (16 + [int64]$jsonSize) -gt $bytes.Length) { throw "app.asar 格式异常：头部长度无效" }
  $json = [System.Text.Encoding]::UTF8.GetString($bytes, 16, [int]$jsonSize)
  $header = $json | ConvertFrom-Json
  return @{ Bytes = $bytes; Header = $header; DataOffset = (8 + [int]$headerPickleSize) }
}

function Get-AsarText($Archive, [string]$RelPath) {
  $parts = $RelPath.Split("/")
  $node = $Archive.Header
  foreach ($p in $parts) {
    $prop = $node.files.PSObject.Properties[$p]
    if (-not $prop) { return $null }
    $node = $prop.Value
  }
  if ($node.PSObject.Properties.Name -contains "files") { return $null }
  $offset = [int64]$Archive.DataOffset + [int64]$node.offset
  $size = [int]$node.size
  $buf = New-Object byte[] $size
  [Array]::Copy($Archive.Bytes, $offset, $buf, 0, $size)
  return [System.Text.Encoding]::UTF8.GetString($buf)
}

Write-Host ""
Write-Host "Capy Desktop 简体中文汉化补丁 - 还原" -ForegroundColor White
Write-Host ""

if (-not ((Test-Path -LiteralPath $OriginShell -PathType Leaf) -and (Test-Path -LiteralPath $OriginAsar -PathType Leaf))) {
  Write-Host "未找到原始备份（$BackupDir），当前可能未安装补丁，无需还原。" -ForegroundColor Yellow
  exit 0
}

$meta = $null
if (Test-Path -LiteralPath $MetaFile -PathType Leaf) {
  try { $meta = Get-Content -LiteralPath $MetaFile -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $meta = $null }
}
$installed = $null
if (Test-Path -LiteralPath $InstalledFile -PathType Leaf) {
  try { $installed = Get-Content -LiteralPath $InstalledFile -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $installed = $null }
}

$dir = ""
if ($AppDir) { $dir = Find-AppDir $AppDir }
if (-not $dir -and $installed -and $installed.appDir) { $dir = Find-AppDir $installed.appDir }
if (-not $dir -and $meta -and $meta.appDir) { $dir = Find-AppDir $meta.appDir }
if (-not $dir) { $dir = Find-AppDir "" }
if (-not $dir) {
  Write-Warn2 "未找到 Capy 安装目录"
  $inputDir = Read-Host "请输入 Capy 安装目录（包含 Capy.exe 的文件夹，可直接拖入 Capy.exe）"
  $dir = Find-AppDir $inputDir
  if (-not $dir) { Fail "未找到有效的 Capy 安装目录（缺少 resources\app.asar）" }
}
Write-Ok "安装目录：$dir"

$AsarPath = Join-Path $dir "resources\app.asar"
$ShellPath = Join-Path $dir "resources\renderer\_shell.html"
$EngineOut = Join-Path $dir "resources\renderer\assets\zh-cn.js"
$PakOut = Join-Path $dir "locales\zh-CN.pak"

try {
  $archive = Read-AsarArchive $AsarPath
  $pkgText = Get-AsarText $archive "package.json"
  $currentVersion = ($pkgText | ConvertFrom-Json).version
} catch {
  Fail "无法读取当前 app.asar 版本：$($_.Exception.Message)"
}
$backupVersion = if ($meta -and $meta.appVersion) { $meta.appVersion } else { $null }
if ($backupVersion -and ($backupVersion -ne $currentVersion)) {
  Fail "当前 Capy 版本（$currentVersion）与备份版本（$backupVersion）不一致，直接还原可能损坏应用；请重新安装 Capy 或重新运行 install.bat"
}

$running = @(Get-Process -Name Capy -ErrorAction SilentlyContinue)
if ($running.Count -gt 0 -and -not $SkipRunningCheck) {
  Write-Warn2 "检测到 Capy 正在运行"
  $doKill = $false
  if ($Force -or $Yes) {
    $doKill = $true
  } else {
    $ans = Read-Host "请先退出 Capy。输入 Y 由脚本关闭 Capy 并继续（其他键退出）"
    if ($ans -match '^(y|yes)$') { $doKill = $true } else { Write-Host "已取消。请退出 Capy 后重新运行 restore.bat。"; exit 0 }
  }
  if ($doKill) {
    Write-Step "正在关闭 Capy…"
    Stop-Process -Name Capy -Force -ErrorAction SilentlyContinue
    $t0 = Get-Date
    while (((Get-Date) - $t0) -lt [TimeSpan]::FromSeconds(10)) {
      if (@(Get-Process -Name Capy -ErrorAction SilentlyContinue).Count -eq 0) { break }
      Start-Sleep -Milliseconds 300
    }
    if (@(Get-Process -Name Capy -ErrorAction SilentlyContinue).Count -gt 0) { Fail "无法关闭 Capy，请手动退出后重试" }
  }
}

Copy-Item -LiteralPath $OriginShell -Destination $ShellPath -Force
Copy-Item -LiteralPath $OriginAsar -Destination $AsarPath -Force
if (Test-Path -LiteralPath $EngineOut -PathType Leaf) { Remove-Item -LiteralPath $EngineOut -Force }
$hadPak = $true
if ($meta -and $meta.PSObject.Properties.Name -contains "hadZhPak") { $hadPak = [bool]$meta.hadZhPak }
if (-not $hadPak -and (Test-Path -LiteralPath $PakOut -PathType Leaf)) { Remove-Item -LiteralPath $PakOut -Force }
if (Test-Path -LiteralPath $InstalledFile -PathType Leaf) { Remove-Item -LiteralPath $InstalledFile -Force }

Write-Ok "已还原 _shell.html 与 app.asar"
if (-not $hadPak) { Write-Ok "已移除 locales\zh-CN.pak" }
if (Test-Path -LiteralPath $EngineOut -PathType Leaf) { Fail "还原校验失败：zh-cn.js 仍存在" }

if ($meta) {
  $shellOk = $true
  $asarOk = $true
  if ($meta.shellSha256) { $shellOk = ((Get-Sha256 ([System.IO.File]::ReadAllBytes($ShellPath))) -eq [string]$meta.shellSha256) }
  if ($meta.asarSha256) { $asarOk = ((Get-Sha256 ([System.IO.File]::ReadAllBytes($AsarPath))) -eq [string]$meta.asarSha256) }
  if (-not ($shellOk -and $asarOk)) { Fail "还原校验失败：文件哈希与备份不一致" }
}
Write-Host ""
Write-Host "已还原为原版 Capy。可以重新启动 Capy 了。" -ForegroundColor Green
exit 0
