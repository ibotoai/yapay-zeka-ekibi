@echo off
setlocal
cd /d "%~dp0..\..\.."
set "NS=node-v26.15.1-win-x64"
set "N=node"
node -e "const [a,b]=process.versions.node.split('.').map(Number);process.exit(a>22||(a===22&&b>=19)?0:1)" >nul 2>nul
if errorlevel 1 set "N=.motor\node\node.exe"
if not "%N%"=="node" if not exist "%N%" echo Node.js indiriliyor...
if not "%N%"=="node" if not exist "%N%" if not exist .motor mkdir .motor
if not "%N%"=="node" if not exist "%N%" cd .motor && curl.exe -fsSL --retry 3 -o node.zip https://nodejs.org/dist/v26.15.1/%NS%.zip && "%SystemRoot%\System32\tar.exe" -xf node.zip && ren %NS% node && del node.zip
cd /d "%~dp0..\..\.."
if not "%N%"=="node" if not exist "%N%" echo HATA: Node.js indirilemedi, internet baglantisina bak.
if not "%N%"=="node" if not exist "%N%" exit /b 1
"%N%" "%~dp0motor.mjs" %*
