$ErrorActionPreference='Stop'
$headers=@{'User-Agent'='LEAPWord/1.0 educational vocabulary study (https://github.com/osyakanasandayo22-creator/Leap-word)'}
$files=@(Get-Content -Raw -LiteralPath 'scripts/.etymology-image-files.json' | ConvertFrom-Json)
$credits=@{}
for($i=0;$i -lt $files.Count;$i+=35){
    $batch=$files[$i..([Math]::Min($files.Count-1,$i+34))]
    $titles=[uri]::EscapeDataString((($batch | ForEach-Object { 'File:' + $_ }) -join '|'))
    $uri='https://commons.wikimedia.org/w/api.php?action=query&format=json&formatversion=2&redirects=1&prop=imageinfo&iiprop=url%7Cextmetadata&iiurlwidth=320&iiextmetadatafilter=Artist%7CLicenseShortName%7CLicenseUrl%7CAttributionRequired%7CUsageTerms&titles='+$titles
    $result=$null
    for($attempt=0;$attempt -lt 3;$attempt++){
        try{$result=Invoke-RestMethod -Uri $uri -Headers $headers -TimeoutSec 30;break}
        catch{Start-Sleep -Seconds (2+$attempt)}
    }
    if(!$result){continue}
    $lookup=@{}
    foreach($p in $result.query.pages){if($p.imageinfo){$lookup[$p.title]=$p.imageinfo[0]}}
    foreach($f in $batch){
        $title='File:'+$f.Replace('_',' ')
        foreach($norm in $result.query.normalized){if($norm.from -eq $title){$title=$norm.to}}
        foreach($redirect in $result.query.redirects){if($redirect.from -eq $title){$title=$redirect.to}}
        $info=$lookup[$title]
        if($info -and $info.extmetadata.LicenseShortName.value){
            $credits[$f]=@{
                url=$info.thumburl
                page=$info.descriptionurl
                artist=$info.extmetadata.Artist.value
                license=$info.extmetadata.LicenseShortName.value
                licenseUrl=$info.extmetadata.LicenseUrl.value
            }
        }
    }
    if($i%175 -eq 0){Write-Host "Credits: $i / $($files.Count), $($credits.Keys.Count) found"}
}
$credits|ConvertTo-Json -Depth 6 -Compress|Set-Content -LiteralPath 'scripts/.etymology-image-credits.json' -Encoding utf8
Write-Host "Credits complete: $($credits.Keys.Count) / $($files.Count)"
