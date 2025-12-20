@echo off
chcp 65001 >nul
title Fraktionsverwaltung - FiveM Server
mode con: cols=75 lines=40
color 0D

:start
cls
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║   ███████╗██████╗  █████╗ ██╗  ██╗████████╗██╗ ██████╗ ███╗   ██╗    ║
echo  ║   ██╔════╝██╔══██╗██╔══██╗██║ ██╔╝╚══██╔══╝██║██╔═══██╗████╗  ██║    ║
echo  ║   █████╗  ██████╔╝███████║█████╔╝    ██║   ██║██║   ██║██╔██╗ ██║    ║
echo  ║   ██╔══╝  ██╔══██╗██╔══██║██╔═██╗    ██║   ██║██║   ██║██║╚██╗██║    ║
echo  ║   ██║     ██║  ██║██║  ██║██║  ██╗   ██║   ██║╚██████╔╝██║ ╚████║    ║
echo  ║   ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝    ║
echo  ║                                                                       ║
echo  ║                    » VERWALTUNGSSYSTEM v1.0 «                         ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

:: Prüfe Node.js Installation
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] Node.js wurde nicht gefunden!                                    │
    echo  │      Bitte installiere Node.js von https://nodejs.org                 │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    pause
    exit
)

:: Prüfe ob node_modules existiert
if not exist "node_modules" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [~] Erstinstallation erkannt                                         │
    echo  │      Lade erforderliche Pakete herunter...                            │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    npm install
    echo.
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [OK] Installation abgeschlossen                                      │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
)

:: Prüfe ob .env existiert
if not exist ".env" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] Konfigurationsdatei nicht gefunden!                              │
    echo  │                                                                       │
    echo  │      Erstelle eine .env Datei mit folgendem Inhalt:                   │
    echo  │                                                                       │
    echo  │      BOT_TOKEN=dein_bot_token                                         │
    echo  │      LOG_CHANNEL_ID=deine_channel_id                                  │
    echo  │      FACTION_LIST_CHANNEL_ID=deine_channel_id                         │
    echo  └───────────────────────────────────────────────────────────────────────┘
    echo.
    pause
    exit
)

echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [~] Verbindung wird hergestellt...                                   │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.
timeout /t 1 >nul

echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║  [OK] Status: ONLINE                                                  ║
echo  ║                                                                       ║
echo  ║       » Befehl:    !fraktionen                                        ║
echo  ║       » Version:   1.0.0                                              ║
echo  ║                                                                       ║
echo  ║       Druecke STRG+C um das System zu beenden.                        ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.
echo  ═══════════════════════════════════════════════════════════════════════════
echo   » Konsolen-Output:
echo  ═══════════════════════════════════════════════════════════════════════════
echo.

node src/index.js

echo.
echo  ═══════════════════════════════════════════════════════════════════════════
echo.
echo  ┌───────────────────────────────────────────────────────────────────────┐
echo  │  [X] Verbindung getrennt                                              │
echo  │      Das System wurde beendet oder die Verbindung ging verloren.      │
echo  └───────────────────────────────────────────────────────────────────────┘
echo.
echo  Druecke eine beliebige Taste zum Beenden...
pause >nul