const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '../../data/factions.json');

function ensureDataDir() {
    const dir = path.dirname(dataPath);
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
}

function loadFactions() {
    ensureDataDir();
    if (!fs.existsSync(dataPath)) {
        fs.writeFileSync(dataPath, JSON.stringify({ 
            factions: [], 
            listMessageId: null, 
            listChannelId: null 
        }, null, 2));
    }
    const data = fs.readFileSync(dataPath, 'utf8');
    return JSON.parse(data);
}

function saveFactions(data) {
    ensureDataDir();
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
}

function addFaction(name, isStateFaction, discordLink, createdBy) {
    const data = loadFactions();
    
    const exists = data.factions.find(f => f.name.toLowerCase() === name.toLowerCase());
    if (exists) {
        return { success: false, message: 'Diese Fraktion existiert bereits.' };
    }

    data.factions.push({
        name: name,
        isStateFaction: isStateFaction,
        discordLink: discordLink,
        warns: 0,
        createdAt: Date.now(),
        createdBy: createdBy
    });

    saveFactions(data);
    return { success: true, message: 'Fraktion wurde erstellt.' };
}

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

function getAllFactions() {
    const data = loadFactions();
    return data.factions;
}

function getStateFactions() {
    const data = loadFactions();
    return data.factions.filter(f => f.isStateFaction === true);
}

function getBadFactions() {
    const data = loadFactions();
    return data.factions.filter(f => f.isStateFaction === false);
}

function setListMessage(channelId, messageId) {
    const data = loadFactions();
    data.listChannelId = channelId;
    data.listMessageId = messageId;
    saveFactions(data);
}

function getListMessage() {
    const data = loadFactions();
    return { 
        channelId: data.listChannelId, 
        messageId: data.listMessageId 
    };
}

module.exports = {
    loadFactions,
    saveFactions,
    addFaction,
    warnFaction,
    removeFaction,
    getAllFactions,
    getStateFactions,
    getBadFactions,
    setListMessage,
    getListMessage
};