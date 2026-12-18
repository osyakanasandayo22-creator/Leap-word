$ErrorActionPreference = 'Stop'
$headers = @{ 'User-Agent' = 'LEAPWord/1.0 educational vocabulary study (https://github.com/osyakanasandayo22-creator/Leap-word)' }
$details = Get-Content -Raw -LiteralPath 'scripts/.etymology-details.json' | ConvertFrom-Json -AsHashtable
$titles = @($details.Values | ForEach-Object { $_.topic; $_.word } | Sort-Object -Unique)
$pages = @{}
if (Test-Path -LiteralPath 'scripts/.wiki-images.json') {
    $saved = Get-Content -Raw -LiteralPath 'scripts/.wiki-images.json' | ConvertFrom-Json -AsHashtable
    foreach ($key in $saved.Keys) { $pages[$key]=$saved[$key] }
}
$titles = @($titles | Where-Object { !$pages.ContainsKey($_) })
function Invoke-WikiQuery($uri) {
    for ($attempt=0; $attempt -lt 3; $attempt++) {
        try { return Invoke-RestMethod -Uri $uri -Headers $headers -TimeoutSec 30 }
        catch {
            if ($attempt -eq 2) { Write-Warning $_.Exception.Message; return $null }
            Start-Sleep -Seconds (2 + $attempt * 3)
        }
    }
}
for ($i=0; $i -lt $titles.Count; $i+=50) {
    $last=[Math]::Min($titles.Count-1,$i+49)
    $batch=$titles[$i..$last]
    $encoded=[uri]::EscapeDataString(($batch -join '|'))
    $uri='https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=pageimages%7Cpageterms%7Cinfo%7Cpageprops&ppprop=disambiguation&piprop=thumbnail%7Cname&pithumbsize=320&pilicense=free&inprop=url&titles='+$encoded
    $result=Invoke-WikiQuery $uri
    if ($null -eq $result) { continue }
    $lookup=@{}
    foreach ($p in $result.query.pages) {
        if ($p.thumbnail -and $p.pageimage -and !$p.pageprops.disambiguation -and !($p.pageprops.PSObject.Properties.Name -contains 'disambiguation')) {
            $lookup[$p.title]=$p
        }
    }
    foreach ($name in $batch) {
        $resolved=$name
        foreach ($norm in $result.query.normalized) { if ($norm.from -eq $resolved) {$resolved=$norm.to} }
        foreach ($redirect in $result.query.redirects) { if ($redirect.from -eq $resolved) {$resolved=$redirect.to} }
        if ($lookup.ContainsKey($resolved)) { $pages[$name]=$lookup[$resolved] }
    }
    if ($i % 250 -eq 0) { Write-Host "Wikipedia titles: $i / $($titles.Count), $($pages.Keys.Count) with image" }
}
$pages | ConvertTo-Json -Depth 12 -Compress | Set-Content -LiteralPath 'scripts/.wiki-images.json' -Encoding utf8
Write-Host "Images available: $($pages.Keys.Count)"
