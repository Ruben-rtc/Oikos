@echo off
rem Fichier     : demarrer-oikos.bat
rem Auteur      : Ruben ten Cate, avec l'IA (Claude)
rem Date        : 23.12.2026
rem Note        : Hors périmètre du module, généré par l'IA (Claude)
rem Description : Double-clic pour lancer Oikos en local (API + interface) et ouvrir le navigateur.

title Oikos
echo.
echo   Demarrage d'Oikos...
echo.

rem 1. Node.js est obligatoire
where node >nul 2>nul
if errorlevel 1 (
  echo   Node.js n'est pas installe. Telecharge-le sur https://nodejs.org puis relance ce fichier.
  pause
  exit /b 1
)

rem 2. Premier lancement : installer les dependances
if not exist "%~dp0frontend\node_modules" (
  echo   Premier lancement : installation de l'interface...
  pushd "%~dp0frontend"
  call npm install
  popd
)
if not exist "%~dp0backend\node_modules" (
  echo   Premier lancement : installation de l'API...
  pushd "%~dp0backend"
  call npm install
  popd
)

rem 3. L'API a besoin de MySQL et du fichier .env. Sans eux, la demo marche quand meme.
if exist "%~dp0backend\.env" (
  start "Oikos - API" /d "%~dp0backend" cmd /k npm run dev
) else (
  echo   Pas de fichier backend\.env : l'API n'est pas lancee.
  echo   Clique sur "Essayer la demo" dans le navigateur, ou suis le README pour la base de donnees.
  echo.
)

rem 4. L'interface, qui ouvre le navigateur sur http://localhost:5173
start "Oikos - Interface" /d "%~dp0frontend" cmd /k npm run dev -- --open --strictPort

echo   C'est parti : le navigateur s'ouvre sur http://localhost:5173
echo   Pour arreter Oikos, ferme les deux fenetres noires.
echo.
timeout /t 8 >nul
