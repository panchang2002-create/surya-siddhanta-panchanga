# సైట్‌లోని SS పంచాంగం కాపీ (app\) కి మాత్రమే మార్పులు. Play Store యాప్ మూల కోడ్ మారదు.
# సైట్‌లో: సాధారణ ముహూర్తాలు + "ఈ ముహూర్తం పరిశీలించండి" అందరికీ; కుజ దోషం, వ్యక్తిగత ముహూర్తం, సిజేరియన్ నమోదులు PIN తర్వాతే.
$ErrorActionPreference = 'Stop'
$enc = New-Object System.Text.UTF8Encoding $false
$script:bad = 0
function R([string]$file, [string]$old, [string]$new) {
  $t = [System.IO.File]::ReadAllText($file, [System.Text.Encoding]::UTF8)
  if ($t.Contains($new)) { return }
  if (-not $t.Contains($old)) { Write-Host ("PATCH MISSING: " + $file + " :: " + $old.Substring(0, [Math]::Min(50, $old.Length))); $script:bad++; return }
  $t = $t.Replace($old, $new)
  [System.IO.File]::WriteAllText($file, $t, $enc)
}
R 'app\index.html' '<script src="app.js' '<script>window.SS_WEB=1</script><script src="app.js'
R 'app\index.html' '</body>' '<script src=../js/ss-go.js></script></body>'
R 'app\app.js' 'let ADM_OK=false;' 'let ADM_OK=!!window.SS_WEB;window.__ssGo=k=>{S.view=''more'';S.more=k;nav();};'
R 'app\app.js' '${ADM_OK?(k=>`<div class="card"><h3 style="margin-top:0">కుజ దోషం' '${(ADM_OK&&(!window.SS_WEB||window.__ssReal))?(k=>`<div class="card"><h3 style="margin-top:0">కుజ దోషం'
R 'app\app.js' 'function kgDayCard(J){if(!ADM_OK)return'''';' 'function kgDayCard(J){if(!ADM_OK||(window.SS_WEB&&!window.__ssReal))return'''';'
R 'app\app.js' 'ADM_OK=true;adminHome();' 'ADM_OK=true;window.__ssReal=1;document.documentElement.classList.add(''ss-adm'');adminHome();'
R 'app\app.js' '+'' శాస్త్ర గణితం ఆధారంగా సూచించినవి; తుది నిర్ణయం స్థానిక సిద్ధాంతి గారిది.'',meta:pkMeta()};}' '+(window.SS_WEB&&!window.__ssReal?'' ఇవి కేవలం ఒక అంచనా కోసం మాత్రమే; పూర్తి వివరాల కోసం, తుది నిర్ణయం కోసం మీ సిద్ధాంతి గారిని సంప్రదించండి.'':'' శాస్త్ర గణితం ఆధారంగా సూచించినవి; తుది నిర్ణయం స్థానిక సిద్ధాంతి గారిది.''),meta:pkMeta()};}'
if ($script:bad -gt 0) { Write-Host 'Site patch kudaraledu - SS app code maari undavachu.'; exit 1 }
Write-Host 'site patch OK'
exit 0
