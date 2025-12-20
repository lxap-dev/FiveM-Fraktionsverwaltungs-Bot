# FiveM Fraktionsbot Resource

## Installation

1. Kopiere den gesamten `fivem-faction-bot` Ordner in deinen FiveM Server `resources` Ordner

2. Struktur sollte so aussehen:
```
resources/
└── fivem-faction-bot/
    ├── fivem-resource/
    │   ├── fxmanifest.lua
    │   ├── server.js
    │   └── README.md
    ├── src/
    ├── data/
    ├── config.json
    ├── .env
    └── package.json
```

3. In deiner `server.cfg` hinzufügen:
```
ensure fivem-faction-bot/fivem-resource
```

## Konsolen-Befehle

- `restartbot` - Startet den Bot neu
- `stopbot` - Stoppt den Bot
- `startbot` - Startet den Bot

## Hinweise

- Der Bot startet automatisch wenn der Server startet
- Der Bot stoppt automatisch wenn der Server stoppt
- Node.js muss auf dem Server installiert sein
- Die `.env` und `config.json` müssen korrekt konfiguriert sein