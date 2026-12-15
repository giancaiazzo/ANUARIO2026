@echo off
cd /d "%~dp0"
where node.exe >nul 2>nul
if errorlevel 1 (
  echo Esta opcion requiere Node.js. Se abrira la edicion de lectura con enlaces a los videos.
  start "" "Abrir_Anuario.html"
  pause
  exit /b
)
node.exe servidor-local.cjs --abrir
if errorlevel 1 pause
