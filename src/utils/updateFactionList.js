const { MessageFlags } = require('discord.js');
const { createFactionListComponentsV2 } = require('../embeds/factionListEmbed.js');
const config = require('../config/config.js');

let factionListMessageId = null;

async function updateFactionList(client) {
    try {
        const channel = client.channels.cache.get(config.factionListChannelId);
        if (!channel) {
            console.log('[FEHLER] Fraktionslisten-Channel nicht gefunden');
            return;
        }

        const container = createFactionListComponentsV2();

        const messages = await channel.messages.fetch({ limit: 10 });
        const botMessages = messages.filter(msg => msg.author.id === client.user.id);
        
        for (const [, msg] of botMessages) {
            await msg.delete().catch(() => {});
        }

        const newMessage = await channel.send({ 
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });
        factionListMessageId = newMessage.id;
        console.log('[INFO] Fraktionsliste erstellt');

    } catch (error) {
        console.error('[FEHLER] Fraktionsliste konnte nicht aktualisiert werden:', error);
    }
}

module.exports = { updateFactionList };