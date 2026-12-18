$ErrorActionPreference='Stop'
$headers=@{'User-Agent'='LEAPWord/1.0 educational vocabulary study (https://github.com/osyakanasandayo22-creator/Leap-word)'}
$details=Get-Content -Raw -LiteralPath 'scripts/.etymology-details.json' | ConvertFrom-Json -AsHashtable
$wiki=Get-Content -Raw -LiteralPath 'scripts/.wiki-images.json' | ConvertFrom-Json -AsHashtable
$topics=@($details.Values | ForEach-Object { $_.topic } | Sort-Object -Unique | Where-Object { !$wiki.ContainsKey($_) })
$specific=@{
    'Ariadne'='Theseus and Ariande.jpg'
    'Vulcan (mythology)'='Rubens - Vulcano forjando los rayos de Júpiter.jpg'
}
$commons=@{}
function Query($uri) {
    for($attempt=0;$attempt -lt 2;$attempt++){
        try{return Invoke-RestMethod -Uri $uri -Headers $headers -TimeoutSec 20}
        catch{Start-Sleep -Seconds 2}
    }
    return $null
}
foreach($topic in $specific.Keys){
    $file=[uri]::EscapeDataString('File:'+$specific[$topic])
    $r=Query ('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=320&titles='+$file)
    if ($r.query.pages[0].imageinfo) { $commons[$topic]=$r.query.pages[0] }
}
$n=0
foreach($topic in $topics){
    $search=[uri]::EscapeDataString('intitle:"'+$topic+'" filetype:bitmap')
    $r=Query ('https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&generator=search&gsrnamespace=6&gsrlimit=5&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=320&gsrsearch='+$search)
    if ($r.query.pages) {
        foreach($entry in ($r.query.pages | Sort-Object index)) {
            $info=$entry.imageinfo[0]
            $license=$info.extmetadata.LicenseShortName.value
            if($info.thumburl -and $license -match '^(CC BY|CC0|Public domain)' -and $entry.title -notmatch '(?i)logo|icon|map|flag|coat of arms|porn|nude|blood|gore|wound') {
                $commons[$topic]=$entry
                break
            }
        }
    }
    $n++
    if($n%25 -eq 0){
        $commons|ConvertTo-Json -Depth 14 -Compress|Set-Content -LiteralPath 'scripts/.commons-images.json' -Encoding utf8
        Write-Host "Commons: $n / $($topics.Count), found $($commons.Keys.Count)"
    }
}
$commons|ConvertTo-Json -Depth 14 -Compress|Set-Content -LiteralPath 'scripts/.commons-images.json' -Encoding utf8
Write-Host "Commons complete: $($commons.Keys.Count)"
