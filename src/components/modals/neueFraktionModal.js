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

    const row = new ActionRowBuilder().addComponents(factionNameInput);
    modal.addComponents(row);

    return modal;
}

module.exports = { createNeueFraktionModal };