# 通过 GitHub REST API 发布 AKIOI（PowerShell 版，绕过 Node 的 DNS 问题）
param([string]$Message = "chore: 更新站点")
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
$token = $env:GITHUB_TOKEN
if (-not $token) { throw 'GITHUB_TOKEN not set' }
$api = 'https://api.github.com/repos/cuberxl/AKIOI'
$headers = @{ Authorization = "token $token"; 'User-Agent' = 'akioi-publish'; Accept = 'application/vnd.github+json' }

function Call($url, $method = 'GET', $body = $null) {
  if ($null -ne $body) {
    $json = $body | ConvertTo-Json -Depth 8 -Compress
    $bytes = [System.Text.Encoding]::UTF8.GetBytes($json)
    return Invoke-RestMethod -Uri $url -Method $method -Headers $headers -ContentType 'application/json' -Body $bytes -TimeoutSec 60
  }
  return Invoke-RestMethod -Uri $url -Method $method -Headers $headers -TimeoutSec 60
}

$skipDirs = @('.git', 'node_modules', 'tools\pages')
$skipFiles = @('tools\cookies.txt', 'tools\live-data.js', 'probe.html')
$files = New-Object System.Collections.Generic.List[string]
Get-ChildItem $root -Recurse -File -Force | ForEach-Object {
  $rel = $_.FullName.Substring($root.Length + 1).Replace('\', '/')
  $segs = $rel.Split('/')
  if ($segs[0] -eq '.git') { return }
  if ($segs | Where-Object { $_ -like 'chrome-prof*' -or $_ -eq 'node_modules' }) { return }
  if ($rel -like 'tools/pages/*') { return }
  if ($rel -eq 'tools/cookies.txt' -or $rel -eq 'tools/live-data.js' -or $rel -eq 'probe.html') { return }
  if ($rel -like 'tools/*' -and $rel -match '\.(png|txt|bak\.json|backup\.json)$') { return }
  $files.Add($rel)
}
$files = $files | Sort-Object
foreach ($f in $files) {
  if ($f -match '\.html$' -and (Get-Item (Join-Path $root $f)).Length -eq 0) { throw "0 字节 HTML: $f" }
}
if ($files.Count -gt 70) { throw "文件数异常 $($files.Count)" }

$ref = Call "$api/git/ref/heads/main"
$base = $ref.object.sha
$baseCommit = Call "$api/git/commits/$base"
Write-Output "files=$($files.Count) base=$($base.Substring(0,7))"

$tree = @()
foreach ($f in $files) {
  $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes((Join-Path $root $f)))
  $blob = Call "$api/git/blobs" 'POST' @{ content = $b64; encoding = 'base64' }
  $tree += @{ path = $f; mode = '100644'; type = 'blob'; sha = $blob.sha }
}
$newTree = Call "$api/git/trees" 'POST' @{ base_tree = $baseCommit.tree.sha; tree = $tree }
$commit = Call "$api/git/commits" 'POST' @{ message = $Message; tree = $newTree.sha; parents = @($base) }
Call "$api/git/refs/heads/main" 'PATCH' @{ sha = $commit.sha; force = $true } | Out-Null
Write-Output "pushed $($commit.sha.Substring(0,7)) — $Message"

