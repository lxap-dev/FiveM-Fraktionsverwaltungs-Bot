# 🎮 FiveM Fraktionsverwaltung

Ein Discord Bot zur Verwaltung von Fraktionen auf FiveM Servern. Erstelle, verwarne und löse Fraktionen auf - alles direkt über Discord.

![Version](https://img.shields.io/badge/Version-1.0.0-purple)
![Discord.js](https://img.shields.io/badge/Discord.js-v14-blue)
![Node.js](https://img.shields.io/badge/Node.js-v18+-green)
![Made by](https://img.shields.io/badge/Made%20by-Synzx-ff69b4)

---

## 👨‍💻 Entwickler

**Made with 💜 by Synzx**

- Discord: `zollfahndungsdienst`
- GitHub: [dxe-synzx](https://github.com/dxe-synzx)

---

## 📋 Inhaltsverzeichnis

- [Entwickler](#-entwickler)
- [Features](#-features)
- [Voraussetzungen](#-voraussetzungen)
- [Installation](#-installation)
- [Konfiguration](#-konfiguration)
- [Verwendung](#-verwendung)
- [FiveM Integration](#-fivem-integration)
- [Befehle](#-befehle)
- [Ordnerstruktur](#-ordnerstruktur)
- [FAQ](#-faq)

---

## ✨ Features

### Fraktionsverwaltung
- **Fraktion gründen** - Neue Fraktionen im System registrieren
- **Fraktion verwarnen** - Verwarnungen mit Begründung aussprechen
- **Fraktion auflösen** - Fraktionen aus dem System entfernen
- **Automatische Auflösung** - Nach 3 Verwarnungen wird eine Fraktion automatisch aufgelöst

### Übersicht & Protokoll
- **Fraktionsliste** - Automatisch aktualisierte Liste aller Fraktionen
- **Log-System** - Alle Aktionen werden protokolliert
- **Statistiken** - Aktive Fraktionen und Verwarnungen auf einen Blick

### Sicherheit
- **Rollenbasierte Berechtigung** - Nur autorisierte Rollen können den Bot nutzen
- **Persistente Speicherung** - Daten bleiben auch nach Neustart erhalten

---

## 📦 Voraussetzungen

- [Node.js](https://nodejs.org/) v18 oder höher
- [Discord Bot Token](https://discord.com/developers/applications)
- Discord Server mit Administrator-Rechten

---

## 🚀 Installation

### Schritt 1: Repository herunterladen

```bash
git clone <repository-url>
cd fivem-faction-bot
```

Oder als ZIP herunterladen und entpacken.

### Schritt 2: Abhängigkeiten installieren

```bash
npm install
```

### Schritt 3: Discord Bot erstellen

1. Gehe zu [Discord Developer Portal](https://discord.com/developers/applications)
2. Klicke auf **"New Application"**
3. Gib einen Namen ein (z.B. "Fraktionsverwaltung")
4. Gehe zu **"Bot"** → **"Add Bot"**
5. Kopiere den **Token** (wird später benötigt)
6. Aktiviere unter **"Privileged Gateway Intents"**:
   - ✅ Message Content Intent
   - ✅ Server Members Intent

### Schritt 4: Bot einladen

1. Gehe zu **"OAuth2"** → **"URL Generator"**
2. Wähle bei **Scopes**: `bot`, `applications.commands`
3. Wähle bei **Bot Permissions**:
   - Send Messages
   - Embed Links
   - Read Message History
   - Use External Emojis
   - Manage Messages
4. Kopiere die generierte URL und öffne sie im Browser
5. Wähle deinen Server aus und bestätige

---

## ⚙️ Konfiguration

### .env Datei

Erstelle eine `.env` Datei im Hauptverzeichnis:

```env
BOT_TOKEN=dein_bot_token_hier
```

### config.json

Bearbeite die `config.json` im Hauptverzeichnis:

```json
{
    "channels": {
        "logChannelId": "DEINE_LOG_CHANNEL_ID",
        "factionListChannelId": "DEINE_FRAKTIONSLISTEN_CHANNEL_ID"
    },
    "roles": {
        "adminRoles": [
            "ADMIN_ROLLE_ID_1",
            "ADMIN_ROLLE_ID_2"
        ],
        "testServerRoles": [
            "TEST_ROLLE_ID"
        ]
    }
}
```

#### Channel IDs finden:
1. Discord Einstellungen → Erweitert → **Entwicklermodus aktivieren**
2. Rechtsklick auf Channel → **"ID kopieren"**

#### Rollen IDs finden:
1. Server Einstellungen → Rollen
2. Rechtsklick auf Rolle → **"ID kopieren"**

---

## 🎯 Verwendung

### Bot starten

**Windows (start.bat):**
```bash
start.bat
```

**Manuell:**
```bash
node src/index.js
```

### Admin-Panel aufrufen

Schreibe in einen beliebigen Channel:
```
!fraktionen
```

Es erscheint ein Panel mit drei Buttons:
- **Fraktion gründen** - Öffnet ein Formular zur Fraktionserstellung
- **Verwarnung erteilen** - Öffnet ein Formular zur Verwarnung
- **Fraktion auflösen** - Öffnet ein Formular zur Auflösung

### Ablauf

1. **Fraktion gründen**
   - Button klicken
   - Fraktionsname eingeben
   - Bestätigen
   - → Fraktion erscheint in der Fraktionsliste
   - → Log-Eintrag wird erstellt

2. **Fraktion verwarnen**
   - Button klicken
   - Fraktionsname eingeben
   - Begründung eingeben
   - Bestätigen
   - → Verwarnung wird in der Liste angezeigt
   - → Log-Eintrag wird erstellt
   - → Bei 3 Verwarnungen: Automatische Auflösung

3. **Fraktion auflösen**
   - Button klicken
   - Fraktionsname eingeben
   - Begründung eingeben
   - Bestätigen
   - → Fraktion wird aus der Liste entfernt
   - → Log-Eintrag wird erstellt

---

## 🖥️ FiveM Integration

Der Bot kann direkt mit deinem FiveM Server starten und stoppen.

### Installation auf FiveM Server

1. Kopiere den gesamten `fivem-faction-bot` Ordner in deinen `resources` Ordner:

```
resources/
└── fivem-faction-bot/
    ├── fivem-resource/
    │   ├── fxmanifest.lua
    │   └── server.js
    ├── src/
    ├── data/
    ├── config.json
    ├── .env
    └── package.json
```

2. In deiner `server.cfg` hinzufügen:

```cfg
ensure fivem-faction-bot/fivem-resource
```

3. Server starten - Bot startet automatisch!

### FiveM Konsolen-Befehle

| Befehl | Beschreibung |
|--------|--------------|
| `startbot` | Startet den Discord Bot |
| `stopbot` | Stoppt den Discord Bot |
| `restartbot` | Startet den Bot neu |

---

## 📝 Befehle

### Discord Befehle

| Befehl | Beschreibung | Berechtigung |
|--------|--------------|--------------|
| `!fraktionen` | Öffnet das Admin-Panel | Admin-Rolle |

### Buttons

| Button | Beschreibung |
|--------|--------------|
| Fraktion gründen | Neue Fraktion erstellen |
| Verwarnung erteilen | Fraktion verwarnen |
| Fraktion auflösen | Fraktion löschen |

---

## 📁 Ordnerstruktur

```
fivem-faction-bot/
├── 📁 src/
│   ├── 📁 config/
│   │   └── config.js           # Konfiguration laden
│   ├── 📁 components/
│   │   └── 📁 modals/
│   │       ├── neueFraktionModal.js
│   │       ├── fraktionsWarnModal.js
│   │       └── fraktionsAufloesungModal.js
│   ├── 📁 embeds/
│   │   ├── adminEmbed.js       # Admin-Panel Design
│   │   ├── resultEmbed.js      # Log-Einträge Design
│   │   └── factionListEmbed.js # Fraktionsliste Design
│   ├── 📁 events/
│   │   ├── ready.js            # Bot Start Event
│   │   ├── messageCreate.js    # Befehl Handler
│   │   └── interactionCreate.js # Button/Modal Handler
│   ├── 📁 utils/
│   │   ├── factionManager.js   # Fraktionen verwalten
│   │   └── updateFactionList.js # Liste aktualisieren
│   └── index.js                # Hauptdatei
├── 📁 data/
│   └── factions.json           # Fraktionen Datenbank
├── 📁 fivem-resource/
│   ├── fxmanifest.lua          # FiveM Manifest
│   ├── server.js               # FiveM Server Script
│   └── README.md
├── config.json                 # Bot Konfiguration
├── .env                        # Bot Token
├── package.json
├── start.bat                   # Windows Starter
└── README.md
```

---

## ❓ FAQ

### Der Bot reagiert nicht auf !fraktionen
- Prüfe ob der Bot online ist
- Prüfe ob du eine der Admin-Rollen hast
- Prüfe ob der Bot Leserechte im Channel hat

### Die Fraktionsliste wird nicht angezeigt
- Prüfe ob die `factionListChannelId` in der config.json korrekt ist
- Prüfe ob der Bot Schreibrechte im Channel hat

### Fraktion wird nicht gefunden beim Verwarnen/Auflösen
- Der Name muss exakt übereinstimmen (Groß-/Kleinschreibung egal)
- Prüfe die Schreibweise in der Fraktionsliste

### Bot startet nicht auf FiveM Server
- Stelle sicher, dass Node.js auf dem Server installiert ist
- Prüfe die FiveM Konsole auf Fehlermeldungen
- Stelle sicher, dass die Resource richtig eingetragen ist

### Wie füge ich weitere Admin-Rollen hinzu?
Bearbeite die `config.json` und füge weitere Rollen-IDs hinzu:
```json
"adminRoles": [
    "erste_rolle_id",
    "zweite_rolle_id",
    "neue_rolle_id"
]
```

### Wo werden die Daten gespeichert?
Alle Fraktionsdaten werden in `data/factions.json` gespeichert.

---

## 🎨 Anpassung

### Farben ändern

Die Farben sind in den Embed-Dateien definiert:

| Datei | Farbe | Hex-Code |
|-------|-------|----------|
| adminEmbed.js | Lila | `0x9B59B6` |
| factionListEmbed.js | Lila | `0x9B59B6` |
| resultEmbed.js (Neu) | Grün | `0x57F287` |
| resultEmbed.js (Warn) | Orange | `0xF0B232` |
| resultEmbed.js (Auflösung) | Rot | `0xED4245` |

### Texte ändern

Alle Texte können in den jeweiligen Embed-Dateien unter `src/embeds/` angepasst werden.

---

## 📄 Lizenz

Dieses Projekt steht unter der MIT Lizenz.

© 2024 Synzx - Alle Rechte vorbehalten.

---

## 💜 Support & Credits

**Entwickelt von Synzx**

Bei Fragen oder Problemen:
- Erstelle ein Issue auf GitHub
- Discord: `zollfahndungsdienst`

Wenn dir das Projekt gefällt, lass gerne einen ⭐ da!

---

<div align="center">

**Made with 💜 by Synzx**

*FiveM Fraktionsverwaltung v1.0.0*

</div>