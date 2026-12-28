#requires -version 5.1
<#
Capy Desktop 简体中文汉化补丁 - 安装脚本

用法：
  powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1
  powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1 -AppDir "C:\Path\To\Capy"
  powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1 -Force -Yes

说明：
  - 不修改业务 JS，仅向 _shell.html 注入同源脚本、向 app.asar 前置主进程引导、安装 locales/zh-CN.pak。
  - 原始文件会备份到 %LOCALAPPDATA%\Capy-ZH-CN\backup，可用 restore.ps1 还原。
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

$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$PayloadDir = Join-Path $ScriptDir "payload"
$BackupDir = if ($env:CAPY_ZH_CN_BACKUP_DIR) { $env:CAPY_ZH_CN_BACKUP_DIR } else { Join-Path $env:LOCALAPPDATA "Capy-ZH-CN\backup" }
$MetaFile = Join-Path $BackupDir "meta.json"
$InstalledFile = Join-Path $BackupDir "installed.json"
$OriginShell = Join-Path $BackupDir "_shell.html"
$OriginAsar = Join-Path $BackupDir "app.asar"
$ScriptTag = '<script src="/assets/zh-cn.js"></script>'
$PatchTag = "/* CAPY-ZH-CN-BOOTSTRAP"
$PatchEndTag = "CAPY-ZH-CN-BOOTSTRAP-END */"
$SupportedVersions = @("0.14.1", "0.13.3")
$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)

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
  $uninstallRoots = @(
    "HKCU:\Software\Microsoft\Windows\CurrentVersion\Uninstall",
    "HKLM:\Software\Microsoft\Windows\CurrentVersion\Uninstall",
    "HKLM:\Software\WOW6432Node\Microsoft\Windows\CurrentVersion\Uninstall"
  )
  foreach ($root in $uninstallRoots) {
    try {
      if (Test-Path $root) {
        foreach ($key in Get-ChildItem $root -ErrorAction SilentlyContinue) {
          try {
            $props = Get-ItemProperty $key.PSPath -ErrorAction SilentlyContinue
            if ($props -and $props.DisplayName -like "*Capy*" -and $props.InstallLocation) {
              $d = Normalize-AppDir $props.InstallLocation
              if (Test-ValidAppDir $d) { return $d }
            }
          } catch {}
        }
      }
    } catch {}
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

function Get-AsarEntries($Node, [string]$Prefix, [System.Collections.ArrayList]$List) {
  foreach ($prop in $Node.files.PSObject.Properties) {
    $child = $prop.Value
    $rel = if ($Prefix) { "$Prefix/$($prop.Name)" } else { $prop.Name }
    if ($child.PSObject.Properties.Name -contains "files") {
      Get-AsarEntries -Node $child -Prefix $rel -List $List
    } else {
      [void]$List.Add([pscustomobject]@{ Path = $rel; Entry = $child })
    }
  }
}

function Write-AsarArchive([string]$OutPath, $Header, [System.Collections.ArrayList]$Entries, [hashtable]$Contents) {
  $sha = [System.Security.Cryptography.SHA256]::Create()
  try {
    $offset = [int64]0
    foreach ($item in $Entries) {
      $buf = [byte[]]($Contents[$item.Path])
      $entry = $item.Entry
      $entry.size = $buf.Length
      $entry.offset = [string]$offset
      $blockSize = 4194304
      $blocks = @()
      if ($buf.Length -eq 0) {
        $blocks += Get-Sha256 (New-Object byte[] 0)
      } else {
        for ($i = 0; $i -lt $buf.Length; $i += $blockSize) {
          $len = [Math]::Min($blockSize, $buf.Length - $i)
          $hashBytes = $sha.ComputeHash($buf, $i, $len)
          $blocks += ([BitConverter]::ToString($hashBytes) -replace "-", "").ToLowerInvariant()
        }
      }
      $entry.integrity = [pscustomobject]@{
        algorithm = "SHA256"
        hash = [string]$blocks[0]
        blockSize = $blockSize
        blocks = @($blocks)
      }
      $offset += $buf.Length
    }
  } finally {
    $sha.Dispose()
  }
  $json = $Header | ConvertTo-Json -Depth 100 -Compress
  $jsonBytes = [System.Text.Encoding]::UTF8.GetBytes($json)
  $payloadSize = 4 + $jsonBytes.Length
  $pad = (4 - ($payloadSize % 4)) % 4
  $paddedPayload = $payloadSize + $pad
  $headerPickleSize = 4 + $paddedPayload
  $fs = [System.IO.File]::Open($OutPath, [System.IO.FileMode]::Create, [System.IO.FileAccess]::Write)
  try {
    $fs.Write([BitConverter]::GetBytes([uint32]4), 0, 4)
    $fs.Write([BitConverter]::GetBytes([uint32]$headerPickleSize), 0, 4)
    $fs.Write([BitConverter]::GetBytes([uint32]$paddedPayload), 0, 4)
    $fs.Write([BitConverter]::GetBytes([uint32]$jsonBytes.Length), 0, 4)
    $fs.Write($jsonBytes, 0, $jsonBytes.Length)
    if ($pad -gt 0) { $fs.Write((New-Object byte[] $pad), 0, $pad) }
    foreach ($item in $Entries) {
      $b = [byte[]]($Contents[$item.Path])
      $fs.Write($b, 0, $b.Length)
    }
  } finally {
    $fs.Close()
  }
}

Write-Host ""
Write-Host "Capy Desktop 简体中文汉化补丁 v1.1.0" -ForegroundColor White
Write-Host ""

foreach ($f in @("zh-cn.js", "main-bootstrap.js", "build-info.json")) {
  if (-not (Test-Path -LiteralPath (Join-Path $PayloadDir $f) -PathType Leaf)) {
    Fail "缺少 payload\$f，请确认补丁包完整（或先运行 node source/build.mjs）"
  }
}

$dir = Find-AppDir $AppDir
if (-not $dir) {
  Write-Warn2 "未在默认位置找到 Capy 安装目录（%LOCALAPPDATA%\Programs\Capy）"
  $inputDir = Read-Host "请输入 Capy 安装目录（包含 Capy.exe 的文件夹，可直接拖入 Capy.exe）"
  $dir = Find-AppDir $inputDir
  if (-not $dir) { Fail "未找到有效的 Capy 安装目录（缺少 resources\app.asar）" }
}
Write-Ok "安装目录：$dir"

$AsarPath = Join-Path $dir "resources\app.asar"
$ShellPath = Join-Path $dir "resources\renderer\_shell.html"
$AssetsDir = Join-Path $dir "resources\renderer\assets"
$EngineOut = Join-Path $AssetsDir "zh-cn.js"
$PakOut = Join-Path $dir "locales\zh-CN.pak"

if (-not (Test-Path -LiteralPath $ShellPath -PathType Leaf)) { Fail "未找到 resources\renderer\_shell.html，安装目录可能不正确" }
if (-not (Test-Path -LiteralPath $AssetsDir -PathType Container)) { Fail "未找到 resources\renderer\assets 目录" }

$archive = Read-AsarArchive $AsarPath
$pkgText = Get-AsarText $archive "package.json"
if (-not $pkgText) { Fail "无法读取 app.asar 中的 package.json" }
try { $appVersion = ($pkgText | ConvertFrom-Json).version } catch { Fail "无法解析 package.json" }
Write-Step "Capy 版本：$appVersion"

if ($SupportedVersions -notcontains $appVersion) {
  Write-Warn2 "当前版本 $appVersion 尚未验证（已验证版本：$($SupportedVersions -join ', ')）"
  if (-not $Yes) {
    $ans = Read-Host "仍要继续吗？(y/N)"
    if ($ans -notmatch '^(y|yes)$') { Write-Host "已取消。"; exit 0 }
  }
}

$running = @(Get-Process -Name Capy -ErrorAction SilentlyContinue)
if ($running.Count -gt 0 -and -not $SkipRunningCheck) {
  Write-Warn2 "检测到 Capy 正在运行"
  $doKill = $false
  if ($Force -or $Yes) {
    $doKill = $true
  } else {
    $ans = Read-Host "是否关闭 Capy 并继续安装？(Y/n)"
    if ([string]::IsNullOrWhiteSpace($ans) -or $ans -match '^(y|yes)$') { $doKill = $true } else { Write-Host "已取消。请退出 Capy 后重新运行 install.bat。"; exit 0 }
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

if (-not (Test-Path -LiteralPath $BackupDir -PathType Container)) {
  [void](New-Item -ItemType Directory -Path $BackupDir -Force)
}
$haveBackup = (Test-Path -LiteralPath $OriginShell -PathType Leaf) -and (Test-Path -LiteralPath $OriginAsar -PathType Leaf)
$meta = $null
if ($haveBackup -and (Test-Path -LiteralPath $MetaFile -PathType Leaf)) {
  try { $meta = Get-Content -LiteralPath $MetaFile -Raw -Encoding UTF8 | ConvertFrom-Json } catch { $meta = $null }
}
if ($haveBackup -and $meta -and ($meta.appVersion -eq $appVersion)) {
  Write-Step "复用已有原始备份：$BackupDir"
} else {
  $shellTextNow = [System.IO.File]::ReadAllText($ShellPath, [System.Text.Encoding]::UTF8)
  $mainTextNow = Get-AsarText $archive "out/main/main.js"
  $patched = $shellTextNow.Contains('src="/assets/zh-cn.js"') -or ($mainTextNow -and $mainTextNow.StartsWith($PatchTag))
  if ($haveBackup -and $patched) {
    $oldVer = if ($meta) { $meta.appVersion } else { "未知" }
    Fail "当前安装已被旧版补丁修改，且原始备份版本（$oldVer）与当前版本（$appVersion）不一致；请先重新安装原版 Capy 再打补丁"
  }
  Write-Step "备份原始文件到：$BackupDir"
  Copy-Item -LiteralPath $ShellPath -Destination $OriginShell -Force
  Copy-Item -LiteralPath $AsarPath -Destination $OriginAsar -Force
  $metaObj = [ordered]@{
    appVersion = $appVersion
    appDir = $dir
    createdAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
    hadZhPak = [bool](Test-Path -LiteralPath $PakOut -PathType Leaf)
    shellSha256 = Get-Sha256 ([System.IO.File]::ReadAllBytes($OriginShell))
    asarSha256 = Get-Sha256 ([System.IO.File]::ReadAllBytes($OriginAsar))
  }
  [System.IO.File]::WriteAllText($MetaFile, ($metaObj | ConvertTo-Json -Depth 10), $Utf8NoBom)
}

Copy-Item -LiteralPath (Join-Path $PayloadDir "zh-cn.js") -Destination $EngineOut -Force
Write-Ok "已写入渲染进程翻译引擎：resources\renderer\assets\zh-cn.js"

$shellText = [System.IO.File]::ReadAllText($OriginShell, [System.Text.Encoding]::UTF8)
if (-not $shellText.Contains('src="/assets/zh-cn.js"')) {
  if ($shellText.Contains("</head>")) {
    $shellText = $shellText.Replace("</head>", "$ScriptTag</head>")
  } else {
    $shellText = $ScriptTag + $shellText
  }
}
[System.IO.File]::WriteAllText($ShellPath, $shellText, $Utf8NoBom)
Write-Ok "已注入 _shell.html"

Write-Step "正在重打包 app.asar 主进程引导…"
$originArchive = Read-AsarArchive $OriginAsar
$entries = New-Object System.Collections.ArrayList
Get-AsarEntries -Node $originArchive.Header -Prefix "" -List $entries
$contents = @{}
foreach ($item in $entries) {
  $entry = $item.Entry
  $offset = [int64]$originArchive.DataOffset + [int64]$entry.offset
  $size = [int]$entry.size
  $buf = New-Object byte[] $size
  [Array]::Copy($originArchive.Bytes, $offset, $buf, 0, $size)
  $contents[$item.Path] = $buf
}
$mainKey = "out/main/main.js"
if (-not $contents.ContainsKey($mainKey)) { Fail "app.asar 中缺少 out/main/main.js" }
$bootstrap = [System.IO.File]::ReadAllText((Join-Path $PayloadDir "main-bootstrap.js"), [System.Text.Encoding]::UTF8)
$mainText = [System.Text.Encoding]::UTF8.GetString([byte[]]($contents[$mainKey]))
$stripPattern = '(?s)^/\* CAPY-ZH-CN-BOOTSTRAP.*?CAPY-ZH-CN-BOOTSTRAP-END \*/\r?\n?'
$mainText = [System.Text.RegularExpressions.Regex]::Replace($mainText, $stripPattern, "")
$contents[$mainKey] = $Utf8NoBom.GetBytes($bootstrap + "`n" + $mainText)
$tmpAsar = "$AsarPath.zh-cn-tmp"
Write-AsarArchive -OutPath $tmpAsar -Header $originArchive.Header -Entries $entries -Contents $contents
[System.IO.File]::Copy($tmpAsar, $AsarPath, $true)
[System.IO.File]::Delete($tmpAsar)
Write-Ok "app.asar 已写入主进程引导"

$payloadPak = Join-Path $PayloadDir "zh-CN.pak"
if (Test-Path -LiteralPath $payloadPak -PathType Leaf) {
  $localeDir = Join-Path $dir "locales"
  if (-not (Test-Path -LiteralPath $localeDir -PathType Container)) {
    [void](New-Item -ItemType Directory -Path $localeDir -Force)
  }
  Copy-Item -LiteralPath $payloadPak -Destination $PakOut -Force
  Write-Ok "已安装 locales\zh-CN.pak"
} else {
  Write-Warn2 "未找到 payload\zh-CN.pak，跳过 Chromium 语言包"
}

$buildInfo = $null
try {
  $buildInfo = Get-Content -LiteralPath (Join-Path $PayloadDir "build-info.json") -Raw -Encoding UTF8 | ConvertFrom-Json
} catch { $buildInfo = $null }
$patchVersion = "1.1.0"
$dictCount = 0; $ruleCount = 0; $mainCount = 0; $mainRuleCount = 0
if ($buildInfo) {
  if ($buildInfo.version) { $patchVersion = $buildInfo.version }
  $dictCount = $buildInfo.dictCount
  $ruleCount = $buildInfo.ruleCount
  $mainCount = $buildInfo.mainCount
  $mainRuleCount = $buildInfo.mainRuleCount
}
$installedObj = [ordered]@{
  version = $patchVersion
  appliedAt = (Get-Date).ToUniversalTime().ToString("yyyy-MM-ddTHH:mm:ss.fffZ")
  appVersion = $appVersion
  appDir = $dir
  dictCount = $dictCount
  ruleCount = $ruleCount
  mainCount = $mainCount
  mainRuleCount = $mainRuleCount
  shellSha256 = Get-Sha256 ([System.IO.File]::ReadAllBytes($ShellPath))
  asarSha256 = Get-Sha256 ([System.IO.File]::ReadAllBytes($AsarPath))
}
[System.IO.File]::WriteAllText($InstalledFile, ($installedObj | ConvertTo-Json -Depth 10), $Utf8NoBom)

$ok = $true
if (-not ([System.IO.File]::ReadAllText($ShellPath, [System.Text.Encoding]::UTF8)).Contains('src="/assets/zh-cn.js"')) {
  $ok = $false; Write-Warn2 "校验失败：_shell.html 未包含脚本标签"
}
if (-not (Test-Path -LiteralPath $EngineOut -PathType Leaf)) {
  $ok = $false; Write-Warn2 "校验失败：zh-cn.js 不存在"
}
try {
  $checkArchive = Read-AsarArchive $AsarPath
  $checkMain = Get-AsarText $checkArchive "out/main/main.js"
  if (-not $checkMain -or -not $checkMain.StartsWith($PatchTag)) {
    $ok = $false; Write-Warn2 "校验失败：app.asar 主进程引导未写入"
  } elseif (-not $checkMain.Contains($PatchEndTag)) {
    $ok = $false; Write-Warn2 "校验失败：app.asar 主进程引导不完整"
  }
} catch {
  $ok = $false; Write-Warn2 "校验失败：无法读取重打包后的 app.asar"
}
if (-not $ok) { Fail "安装校验失败；可运行 restore.bat 还原后重试" }

Write-Ok "校验通过，汉化补丁已安装（v$patchVersion，词条 $dictCount 条，规则 $ruleCount 条，主进程 $mainCount 条）"

$exePath = Join-Path $dir "Capy.exe"
$stillRunning = @(Get-Process -Name Capy -ErrorAction SilentlyContinue).Count -gt 0
if ($stillRunning) {
  Write-Ok "Capy 正在运行，界面将显示为简体中文"
} elseif (Test-Path -LiteralPath $exePath -PathType Leaf) {
  Write-Step "正在启动 Capy…"
  try {
    $startArgs = '/c start "" "' + $exePath + '"'
    Start-Process -FilePath "cmd.exe" -ArgumentList $startArgs -WorkingDirectory $dir -WindowStyle Hidden | Out-Null
  } catch {
    Write-Warn2 "无法启动 Capy：$($_.Exception.Message)"
    Write-Host "请手动启动 Capy。" -ForegroundColor Yellow
    exit 1
  }
  $started = $false
  $seen = $false
  $goneSince = $null
  $t0 = Get-Date
  while (((Get-Date) - $t0) -lt [TimeSpan]::FromSeconds(120)) {
    $procs = @(Get-Process -Name Capy -ErrorAction SilentlyContinue)
    if ($procs.Count -gt 0) {
      $seen = $true
      $goneSince = $null
      $withWindow = @($procs | Where-Object { $_.MainWindowHandle -ne 0 })
      if ($withWindow.Count -gt 0) { $started = $true; break }
    } elseif ($seen) {
      if (-not $goneSince) {
        $goneSince = Get-Date
      } elseif (((Get-Date) - $goneSince) -gt [TimeSpan]::FromSeconds(5)) {
        break
      }
    }
    Start-Sleep -Milliseconds 500
  }
  if (-not $started) {
    Write-Warn2 "Capy 启动超时或未检测到主窗口，请手动检查"
    exit 1
  }
  Write-Ok "Capy 已启动，窗口已就绪"
} else {
  Write-Warn2 "未找到 Capy.exe，无法自动启动"
  exit 1
}
Write-Host ""
Write-Host "界面将显示为简体中文。" -ForegroundColor Green
Write-Host "还原原版：双击 restore.bat" -ForegroundColor DarkGray
if (-not $Yes -and -not [Console]::IsInputRedirected) {
  Write-Host ""
  Write-Host "按任意键关闭此窗口…" -ForegroundColor DarkGray
  try { [void][System.Console]::ReadKey($true) } catch {}
}
exit 0
