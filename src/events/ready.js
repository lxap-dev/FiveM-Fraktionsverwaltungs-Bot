const { ActivityType } = require('discord.js');
const { updateFactionList } = require('../utils/updateFactionList.js');

module.exports = {
    name: 'ready',
    once: true,
    async execute(client) {
        console.log('========================================');
        console.log(`[READY] ${client.user.tag} ist online!`);
        console.log(`[INFO] Bot ist auf ${client.guilds.cache.size} Server(n)`);
        console.log('========================================');
        
        // Status setzen
        client.user.setActivity('Fraktionen verwalten', { type: ActivityType.Watching });

        // Fraktionsliste beim Start aktualisieren
        await updateFactionList(client);
    }
};