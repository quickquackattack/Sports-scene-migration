$src = 'G:\Sportscene\nysportsscene-child'
$out = 'G:\Sportscene\nysportsscene-child-DEPLOY.zip'

if (Test-Path $out) { Remove-Item $out -Force }

Add-Type -AssemblyName System.IO.Compression.FileSystem
$zip = [System.IO.Compression.ZipFile]::Open($out, 'Create')

$excludeDirs  = @('.git','node_modules','src','.next')
$excludeExts  = @('.jfif','.zip')

Get-ChildItem $src -Recurse -File | ForEach-Object {
    $file = $_
    $rel  = $file.FullName.Substring($src.Length + 1)
    $parts = $rel -split '\\'

    $skip = $false

    # Skip if any path component is an excluded directory
    foreach ($dir in $excludeDirs) {
        foreach ($part in $parts[0..($parts.Length - 2)]) {
            if ($part -eq $dir) { $skip = $true; break }
        }
        if ($skip) { break }
    }

    # Skip excluded extensions
    if (-not $skip) {
        foreach ($ext in $excludeExts) {
            if ($file.Extension -eq $ext) { $skip = $true; break }
        }
    }

    if (-not $skip) {
        $entry = 'nysportsscene-child/' + $rel.Replace('\', '/')
        [System.IO.Compression.ZipFileExtensions]::CreateEntryFromFile($zip, $file.FullName, $entry, 'Optimal') | Out-Null
        Write-Host "  + $entry"
    }
}

$zip.Dispose()
$size = [math]::Round((Get-Item $out).Length / 1KB, 1)
Write-Host ""
Write-Host "Created: $out ($size KB)"
