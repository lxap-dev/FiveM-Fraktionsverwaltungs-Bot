const { MessageFlags } = require('discord.js');
const { createFactionListComponentsV2 } = require('../embeds/factionListEmbed.js');
const { getListMessage, setListMessage } = require('./factionManager.js');
const config = require('../config/config.js');

async function updateFactionList(client) {
    try {
        const listData = getListMessage();
        const channel = client.channels.cache.get(config.factionListChannelId);

        if (!channel) {
            console.error('[FEHLER] Fraktionslisten-Channel nicht gefunden!');
            return;
        }

        const container = createFactionListComponentsV2();

        // Versuche bestehende Nachricht zu bearbeiten
        if (listData.messageId && listData.channelId === config.factionListChannelId) {
            try {
                const message = await channel.messages.fetch(listData.messageId);
                await message.edit({
                    components: [container],
                    flags: MessageFlags.IsComponentsV2
                });
                console.log('[INFO] Fraktionsliste aktualisiert');
                return;
            } catch (error) {
                // Nachricht existiert nicht mehr, erstelle neue
                console.log('[INFO] Erstelle neue Fraktionsliste...');
            }
        }

        // Neue Nachricht erstellen
        const newMessage = await channel.send({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });

        setListMessage(config.factionListChannelId, newMessage.id);
        console.log('[INFO] Neue Fraktionsliste erstellt');

    } catch (error) {
        console.error('[FEHLER] Konnte Fraktionsliste nicht aktualisieren:', error);
    }
}

module.exports = { updateFactionList };