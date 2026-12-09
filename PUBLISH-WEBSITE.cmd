@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo SS Panchangam yap taaja roopam site loki teesukuntunnam...
robocopy "%~dp0..\ss-panchangam-app\web" "%~dp0app" /MIR /NFL /NDL /NJH /NJS /NP >nul
if errorlevel 8 (echo SS app copy lo samasya. & timeout /t 20 >nul & exit /b 1)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0site-patch.ps1"
if errorlevel 1 (echo Site patch kudaraledu - Claude ki cheppandi. & timeout /t 30 >nul & exit /b 1)
echo Sivaswamy website - Vercel ki pampistunnam...
call npx --yes vercel@latest deploy --prod --yes > "%~dp0deploy_log.txt" 2>&1
echo Ayipoyindi. Ee window close cheyyandi.
timeout /t 15 >nul
