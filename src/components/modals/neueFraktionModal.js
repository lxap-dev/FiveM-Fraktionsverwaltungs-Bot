const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

function createNeueFraktionModal() {
    const modal = new ModalBuilder()
        .setCustomId('neue_fraktion_modal')
        .setTitle('Neue Fraktion gründen');

    const factionNameInput = new TextInputBuilder()
        .setCustomId('faction_name')
        .setLabel('Wie soll die Fraktion heißen?')
        .setPlaceholder('z.B. Los Santos Police Department')
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMinLength(2)
        .setMaxLength(50);

    const isStateInput = new TextInputBuilder()
        .setCustomId('faction_is_state')
        .setLabel('Staatliche Fraktion? (Ja/Nein)')
        .setPlaceholder('Ja oder Nein')
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMaxLength(10);

    const discordInput = new TextInputBuilder()
        .setCustomId('faction_discord')
        .setLabel('Discord-Server Link')
        .setPlaceholder('https://discord.gg/...')
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMaxLength(100);

    const row1 = new ActionRowBuilder().addComponents(factionNameInput);
    const row2 = new ActionRowBuilder().addComponents(isStateInput);
    const row3 = new ActionRowBuilder().addComponents(discordInput);

    modal.addComponents(row1, row2, row3);

    return modal;
}

module.exports = { createNeueFraktionModal };