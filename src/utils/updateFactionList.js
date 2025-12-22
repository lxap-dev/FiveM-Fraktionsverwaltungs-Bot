const { MessageFlags } = require('discord.js');
const { createFactionListComponentsV2 } = require('../embeds/factionListEmbed.js');
const { getListMessage, setListMessage } = require('./factionManager.js');
const config = require('../config/config.js');

async function updateFactionList(client) {
    try {
        const listChannel = client.channels.cache.get(config.factionListChannelId);
        if (!listChannel) {
            console.log('[WARNUNG] Fraktionslisten-Channel nicht gefunden');
            return;
        }

        const container = createFactionListComponentsV2();
        const { messageId } = getListMessage();

        // Versuche die bestehende Nachricht zu bearbeiten
        if (messageId) {
            try {
                const existingMessage = await listChannel.messages.fetch(messageId);
                
                await existingMessage.edit({
                    components: [container],
                    flags: MessageFlags.IsComponentsV2
                });
                
                console.log('[INFO] Fraktionsliste wurde aktualisiert');
                return;
            } catch (error) {
                // Nachricht existiert nicht mehr, neue erstellen
                console.log('[INFO] Alte Nachricht nicht gefunden, erstelle neue...');
            }
        }

        // Neue Nachricht senden und ID speichern
        const newMessage = await listChannel.send({
            components: [container],
            flags: MessageFlags.IsComponentsV2
        });

        setListMessage(listChannel.id, newMessage.id);
        console.log('[INFO] Neue Fraktionsliste erstellt und ID gespeichert');

    } catch (error) {
        console.error('[FEHLER] Fraktionsliste konnte nicht aktualisiert werden:', error);
    }
}

module.exports = { updateFactionList };