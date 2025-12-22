@echo off
chcp 65001 >nul
setlocal EnableDelayedExpansion
title Fraktionsverwaltung - FiveM Server
mode con: cols=75 lines=40
color 0D

REM Setze Console Font auf Consolas (unterstützt Unicode)
reg add "HKCU\Console" /v "FaceName" /t REG_SZ /d "Consolas" /f >nul 2>nul

:start
cls
echo.
echo  ╔═══════════════════════════════════════════════════════════════════════╗
echo  ║                                                                       ║
echo  ║   ███████╗██████╗  █████╗ ██╗  ██╗████████╗██╗ ██████╗ ███╗   ██╗     ║
echo  ║   ██╔════╝██╔══██╗██╔══██╗██║ ██╔╝╚══██╔══╝██║██╔═══██╗████╗  ██║     ║
echo  ║   █████╗  ██████╔╝███████║█████╔╝    ██║   ██║██║   ██║██╔██╗ ██║     ║
echo  ║   ██╔══╝  ██╔══██╗██╔══██║██╔═██╗    ██║   ██║██║   ██║██║╚██╗██║     ║
echo  ║   ██║     ██║  ██║██║  ██║██║  ██╗   ██║   ██║╚██████╔╝██║ ╚████║     ║
echo  ║   ╚═╝     ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝   ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝     ║
echo  ║                                                                       ║
echo  ║                    » VERWALTUNGSSYSTEM v1.0 «                         ║
echo  ║                                                                       ║
echo  ╚═══════════════════════════════════════════════════════════════════════╝
echo.

cd /d "%~dp0"

:: Pruefe Node.js Installation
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

:: Pruefe ob node_modules existiert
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

:: Pruefe ob .env existiert
if not exist ".env" (
    echo  ┌───────────────────────────────────────────────────────────────────────┐
    echo  │  [X] Konfigurationsdatei nicht gefunden!                              │
    echo  │                                                                       │
    echo  │      Erstelle eine .env Datei mit folgendem Inhalt:                   │
    echo  │                                                                       │
    echo  │      BOT_TOKEN=dein_bot_token                                         │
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
echo  ║       » Befehl:    /setup                                             ║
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