# 🎮 FiveM Fraktionsverwaltungs-Bot

Ein Discord Bot zur Verwaltung von Fraktionen auf FiveM Servern. Mit **Discord Components V2** für moderne Embeds und interaktive Buttons.

![Version](https://img.shields.io/badge/Version-1.1.0-blue)
![Discord.js](https://img.shields.io/badge/Discord.js-v14-5865F2)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 👨‍💻 Entwickler

**Made with 💜 by Lxap**

- GitHub: [lxap-dev](https://github.com/lxap-dev)

---

## 📋 Inhaltsverzeichnis

- [Entwickler](#-entwickler)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Voraussetzungen](#-voraussetzungen)
- [Installation](#-installation)
- [Konfiguration](#-konfiguration)
- [Befehle](#-befehle)
- [Projektstruktur](#-projektstruktur)
- [Changelog](#-changelog)
- [FAQ](#-faq)
- [Contributing](#-contributing)
- [Lizenz](#-lizenz)
- [Support](#-support)
- [Credits](#-credits)

---

## ✨ Features

- 🏢 **Fraktionen erstellen** - Staatliche & Bad Fraktionen
- ⚠️ **Verwarnungssystem** - Automatische Auflösung bei 3 Verwarnungen
- 🗑️ **Fraktionen auflösen** - Mit Protokollierung
- 📋 **Automatische Fraktionsliste** - Getrennt nach Typ (Staatlich/Bad)
- 🔗 **Discord-Links** - Direkte Verlinkung zu Fraktions-Discords
- 📝 **Log-System** - Alle Aktionen werden protokolliert
- 🎨 **Components V2** - Moderne Discord Embeds

---

## 📸 Screenshots

### Admin Panel
```
╔═══════════════════════════════════════╗
║     🏢 Fraktionsverwaltung            ║
║                                       ║
║  [➕ Neue Fraktion]                   ║
║  [⚠️ Fraktion verwarnen]              ║
║  [🗑️ Fraktion auflösen]               ║
╚═══════════════════════════════════════╝
```

### Fraktionsliste
```
╔═══════════════════════════════════════╗
║     📜 Fraktionsübersicht             ║
╠═══════════════════════════════════════╣
║  🏛️ Staatliche Fraktionen             ║
║  1. LSPD (Discord-Link)               ║
║  2. LSMD (Discord-Link)               ║
╠═══════════════════════════════════════╣
║  💀 Bad Fraktionen                    ║
║  1. Grove Street (Discord-Link)       ║
║  2. Ballas (Discord-Link)             ║
╚═══════════════════════════════════════╝
```

---

## 📦 Voraussetzungen

- [Node.js](https://nodejs.org/) v18 oder höher
- [Discord Bot Token](https://discord.com/developers/applications)

---

## 🚀 Installation

### 1. Repository klonen
```bash
git clone https://github.com/lxap-dev/FiveM-Fraktionsverwaltungs-Bot.git
cd FiveM-Fraktionsverwaltungs-Bot
```

### 2. Dependencies installieren
```bash
npm install
```

### 3. Konfiguration erstellen

#### `.env` Datei erstellen:

Kopiere `.env.example` zu `.env` und trage dort deinen Bot-Token ein. Die `.env` wird nicht mit hochgeladen.
```env
BOT_TOKEN=dein_bot_token_hier
```

#### `src/config/config.js` anpassen:
```javascript
module.exports = {
    token: process.env.BOT_TOKEN,
    
    // Channel IDs
    logChannelId: 'DEINE_LOG_CHANNEL_ID',
    factionListChannelId: 'DEINE_FRAKTIONSLISTE_CHANNEL_ID',
    
    // Admin Rollen (können den Bot bedienen)
    adminRoles: [
        'ROLLE_ID_1',
        'ROLLE_ID_2'
    ],
    
    // Branding
    logoUrl: 'https://deine-domain.de/logo.png'
};
```

### 4. Bot starten

**Windows:**
```bash
start.bat
```

**Linux/Mac:**
```bash
node src/index.js
```

---

## ⚙️ Konfiguration

### Fraktionsdaten (`data/factions.json`)
```json
{
    "factions": [
        {
            "name": "Los Santos Police Department",
            "isStateFaction": true,
            "discordLink": "https://discord.gg/...",
            "warns": 0,
            "createdAt": 1703123456789,
            "createdBy": "username"
        }
    ],
    "listMessageId": "123456789",
    "listChannelId": "123456789"
}
```

---

## 📋 Befehle

| Befehl | Beschreibung |
|--------|--------------|
| `/setup` | Öffnet das Admin-Panel (Slash Command) |
| `!fraktionen` | Öffnet das Admin-Panel (Message Command) |

---

## 📁 Projektstruktur

```
fivem-faction-bot/
├── 📁 data/
│   └── factions.json          # Fraktionsdaten
├── 📁 src/
│   ├── 📁 commands/
│   │   └── setup.js
│   ├── 📁 components/
│   │   └── 📁 modals/
│   │       ├── neueFraktionModal.js
│   │       ├── fraktionsWarnModal.js
│   │       └── fraktionsAufloesungModal.js
│   ├── 📁 config/
│   │   └── config.js
│   ├── 📁 embeds/
│   │   ├── adminEmbed.js
│   │   ├── factionListEmbed.js
│   │   └── resultEmbed.js
│   ├── 📁 events/
│   │   ├── interactionCreate.js
│   │   ├── messageCreate.js
│   │   └── ready.js
│   ├── 📁 utils/
│   │   ├── factionManager.js
│   │   └── updateFactionList.js
│   └── index.js
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── start.bat
```

---

## 📝 Changelog

### v1.1.0 (Aktuell)
- ✨ **Components V2** - Neue Discord Embed Struktur
- ✨ **Staatliche & Bad Fraktionen** getrennt in der Liste
- ✨ **Discord-Link** für jede Fraktion
- ✨ **Fraktionsliste wird bearbeitet** statt neu gesendet
- ✨ **/setup** Slash-Command hinzugefügt
- 🔧 Modal nur noch 3 Felder (Name, Typ, Discord)
- 🔧 Automatische Aktualisierung der Fraktionsliste
- 🔧 Bessere Fehlerbehandlung

### v1.0.0
- 🎉 Erste stabile Version
- ✨ Fraktionen erstellen, verwarnen, auflösen
- ✨ Verwarnungssystem (3 Warns = Auflösung)
- ✨ Log-System
- ✨ Admin-Panel mit Buttons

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
Bearbeite die `src/config/config.js` und füge weitere Rollen-IDs hinzu:
```javascript
adminRoles: [
    'erste_rolle_id',
    'zweite_rolle_id',
    'neue_rolle_id'
]
```

### Wo werden die Daten gespeichert?
Alle Fraktionsdaten werden in `data/factions.json` gespeichert.

---

## 🤝 Contributing

Beiträge sind willkommen! Erstelle einfach einen Pull Request.

1. Fork das Repository
2. Erstelle einen Feature Branch (`git checkout -b feature/NeuesFeature`)
3. Commit deine Änderungen (`git commit -m 'Add: Neues Feature'`)
4. Push zum Branch (`git push origin feature/NeuesFeature`)
5. Erstelle einen Pull Request

---

## 📄 Lizenz

Dieses Projekt ist unter der MIT-Lizenz lizenziert. Siehe [LICENSE](LICENSE) für Details.

---

## 💬 Support

Bei Fragen oder Problemen erstelle ein [Issue](https://github.com/lxap-dev/FiveM-Fraktionsverwaltungs-Bot/issues).

---

## ⭐ Credits

Entwickelt von [lxap-dev](https://github.com/lxap-dev)

Wenn dir das Projekt gefällt, gib ihm einen ⭐!

---

<div align="center">

**Made with 💜 by Lxap**

*FiveM Fraktionsverwaltungs-Bot v1.1.0*

</div>