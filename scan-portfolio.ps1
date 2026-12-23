<#
.SYNOPSIS
  Scans sub-folders in your portfolio root and updates js/portfolio-data.js
  plus creates a dedicated <folder-slug>.html page for any new category folder.

.DESCRIPTION
  Run this script in PowerShell whenever you add a new folder (e.g. "Logos")
  or drop new PNG/JPG/WEBP images into an existing folder:
    powershell -ExecutionPolicy Bypass -File .\scan-portfolio.ps1

  - System folders (`css`, `js`, `.git`, `.vscode`) are ignored.
  - Existing custom titles, descriptions, and tools in `js/portfolio-data.js`
    are preserved!
  - Any brand-new folder automatically gets added to `window.CATEGORIES`
    and receives its own `<slug>.html` page, so it appears in the navbar
    immediately.
#>

$ErrorActionPreference = "Stop"
$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$DataFile = Join-Path $Root "js\portfolio-data.js"
$IgnoreDirs = @("css", "js", "assets", "New folder", ".git", ".vscode", "node_modules")
$ImageExts = @(".png", ".jpg", ".jpeg", ".webp", ".avif", ".gif")

if (-not (Test-Path $DataFile)) {
  throw "Could not find $DataFile"
}

$raw = Get-Content -Raw -Path $DataFile -Encoding UTF8

# Extract existing file paths already registered in portfolio-data.js
$existingFiles = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
foreach ($m in [regex]::Matches($raw, '"file"\s*:\s*"([^"]+)"|file\s*:\s*"([^"]+)"')) {
  $val = if ($m.Groups[1].Success) { $m.Groups[1].Value } else { $m.Groups[2].Value }
  [void]$existingFiles.Add(($val -replace '\\', '/'))
}

# Extract existing category folders already registered
$existingFolders = [System.Collections.Generic.HashSet[string]]::new([System.StringComparer]::OrdinalIgnoreCase)
foreach ($m in [regex]::Matches($raw, '"folder"\s*:\s*"([^"]+)"|folder\s*:\s*"([^"]+)"')) {
  $val = if ($m.Groups[1].Success) { $m.Groups[1].Value } else { $m.Groups[2].Value }
  [void]$existingFolders.Add($val)
}

function To-Slug([string]$name) {
  return (($name.ToLower() -replace '[^a-z0-9]+', '-').Trim('-'))
}

function To-Title([string]$fileName) {
  $base = [System.IO.Path]::GetFileNameWithoutExtension($fileName)
  $clean = ($base -replace '[_-]+', ' ').Trim()
  if ($clean.Length -eq 0) { return "Untitled Artwork" }
  return (Get-Culture).TextInfo.ToTitleCase($clean.ToLower())
}

$subDirs = Get-ChildItem -Path $Root -Directory | Where-Object { $IgnoreDirs -notcontains $_.Name }

$newCategories = @()
$addedFilesCount = 0

foreach ($dir in $subDirs) {
  $slug = To-Slug $dir.Name
  $pageName = "$slug.html"
  $pagePath = Join-Path $Root $pageName

  $files = Get-ChildItem -Path $dir.FullName -File -Recurse | Where-Object {
    $ImageExts -contains $_.Extension.ToLower()
  }

  if (-not $existingFolders.Contains($dir.Name)) {
    # Create dedicated HTML page for this new folder
    if (-not (Test-Path $pagePath)) {
      $displayTitle = (Get-Culture).TextInfo.ToTitleCase($dir.Name.ToLower())
      $template = Get-Content -Raw -Path (Join-Path $Root "category.html") -Encoding UTF8
      $template = $template -replace '<body data-page="category">', "<body data-page=`"category`" data-category=`"$slug`">"
      $template = $template -replace '<title>Portfolio Category', "<title>$displayTitle"
      Set-Content -Path $pagePath -Value $template -Encoding UTF8
      Write-Host "Created category page: $pageName" -ForegroundColor Green
    }

    $itemsJs = @()
    $idx = 1
    foreach ($f in $files) {
      $rel = $f.FullName.Substring($Root.Length + 1) -replace '\\', '/'
      $title = To-Title $f.Name
      $itemsJs += @"
      {
        id: "$slug-$idx",
        title: "$($title -replace '"', '\"')",
        file: "$($rel -replace '"', '\"')",
        tag: "Design",
        tools: ["Adobe Creative Cloud"],
        description: "Project from the $($dir.Name) folder."
      }
"@
      $idx++
      $addedFilesCount++
    }

    $banner = if ($files.Count -gt 0) {
      ($files[0].FullName.Substring($Root.Length + 1) -replace '\\', '/')
    } else { "" }

    $catObj = @"
  ,{
    slug: "$slug",
    folder: "$($dir.Name -replace '"', '\"')",
    navLabel: "$((Get-Culture).TextInfo.ToTitleCase($dir.Name.ToLower()))",
    title: "$((Get-Culture).TextInfo.ToTitleCase($dir.Name.ToLower()))",
    pageUrl: "$pageName",
    bannerImage: "$($banner -replace '"', '\"')",
    description: "Projects scanned from the $($dir.Name) folder.",
    items: [
$($itemsJs -join ",`n")
    ]
  }
"@
    $newCategories += $catObj
  } else {
    # Check for newly added top-level files in existing folder
    $newItemsForFolder = @()
    foreach ($f in (Get-ChildItem -Path $dir.FullName -File | Where-Object { $ImageExts -contains $_.Extension.ToLower() })) {
      $rel = $f.FullName.Substring($Root.Length + 1) -replace '\\', '/'
      if (-not $existingFiles.Contains($rel)) {
        $title = To-Title $f.Name
        $id = "$slug-$([guid]::NewGuid().ToString('N').Substring(0,6))"
        $newItemsForFolder += [PSCustomObject]@{
          Folder = $dir.Name
          Rel = $rel
          Title = $title
          Id = $id
        }
        $addedFilesCount++
      }
    }

    if ($newItemsForFolder.Count -gt 0) {
      Write-Host "Found $($newItemsForFolder.Count) new file(s) in '$($dir.Name)':" -ForegroundColor Cyan
      foreach ($ni in $newItemsForFolder) {
        Write-Host "  + $($ni.Rel)"
      }
      Write-Host "Tip: Add these entries to the '$($dir.Name)' items array in js/portfolio-data.js (or create a fresh folder for a new category)." -ForegroundColor Yellow
    }
  }
}

if ($newCategories.Count -gt 0) {
  $lastBracket = $raw.LastIndexOf("];")
  if ($lastBracket -gt 0) {
    $updated = $raw.Substring(0, $lastBracket) + ($newCategories -join "`n") + "`n];`n"
    Set-Content -Path $DataFile -Value $updated -Encoding UTF8
    Write-Host "Added $($newCategories.Count) new category folder(s) to js/portfolio-data.js!" -ForegroundColor Green
  }
} else {
  Write-Host "Scan complete. All existing folders are already registered ($addedFilesCount new loose file(s) detected)." -ForegroundColor Green
}
