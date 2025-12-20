const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../../data/factions.json');

// Stelle sicher, dass der data Ordner existiert
function ensureDataDir() {
    const dir = path.dirname(dataPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

// Lade alle Fraktionen
function loadFactions() {
    ensureDataDir();
    if (!fs.existsSync(dataPath)) {
        fs.writeFileSync(dataPath, JSON.stringify({ factions: [], listMessageId: null, listChannelId: null }, null, 2));
    }
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
}

// Speichere Fraktionen
function saveFactions(data) {
    ensureDataDir();
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

// Neue Fraktion hinzufügen
function addFaction(name, createdBy) {
    const data = loadFactions();
    
    // Prüfe ob Fraktion bereits existiert
    const exists = data.factions.find(f => f.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        return { success: false, message: 'Diese Fraktion existiert bereits.' };
    }

    data.factions.push({
        name: name,
        warns: 0,
        createdAt: Date.now(),
        createdBy: createdBy
    });

    saveFactions(data);
    return { success: true, message: 'Fraktion wurde erstellt.' };
}

// Fraktion verwarnen
function warnFaction(name) {
    const data = loadFactions();
    const faction = data.factions.find(f => f.name.toLowerCase() === name.toLowerCase());
    
    if (!faction) {
        return { success: false, message: 'Diese Fraktion wurde nicht gefunden.' };
    }

    faction.warns += 1;
    saveFactions(data);
    return { success: true, message: 'Fraktion wurde verwarnt.', warns: faction.warns };
}

// Fraktion auflösen
function removeFaction(name) {
    const data = loadFactions();
    const index = data.factions.findIndex(f => f.name.toLowerCase() === name.toLowerCase());
    
    if (index === -1) {
        return { success: false, message: 'Diese Fraktion wurde nicht gefunden.' };
    }

    data.factions.splice(index, 1);
    saveFactions(data);
    return { success: true, message: 'Fraktion wurde aufgelöst.' };
}

// Alle Fraktionen abrufen
function getAllFactions() {
    const data = loadFactions();
    return data.factions;
}

// Listen-Message ID speichern
function setListMessage(channelId, messageId) {
    const data = loadFactions();
    data.listChannelId = channelId;
    data.listMessageId = messageId;
    saveFactions(data);
}

// Listen-Message ID abrufen
function getListMessage() {
    const data = loadFactions();
    return { channelId: data.listChannelId, messageId: data.listMessageId };
}

module.exports = {
    loadFactions,
    saveFactions,
    addFaction,
    warnFaction,
    removeFaction,
    getAllFactions,
    setListMessage,
    getListMessage
};