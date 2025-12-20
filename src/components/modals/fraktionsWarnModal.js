const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

function createFraktionsWarnModal() {
    const modal = new ModalBuilder()
        .setCustomId('fraktions_warn_modal')
        .setTitle('Fraktion verwarnen');

    const factionNameInput = new TextInputBuilder()
        .setCustomId('faction_name')
        .setLabel('Welche Fraktion soll verwarnt werden?')
        .setPlaceholder('Name der Fraktion eingeben')
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMinLength(2)
        .setMaxLength(50);

    const reasonInput = new TextInputBuilder()
        .setCustomId('reason')
        .setLabel('Was ist der Grund für die Verwarnung?')
        .setPlaceholder('Beschreibe hier, was vorgefallen ist...')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true)
        .setMaxLength(1000);

    const row1 = new ActionRowBuilder().addComponents(factionNameInput);
    const row2 = new ActionRowBuilder().addComponents(reasonInput);
    
    modal.addComponents(row1, row2);

    return modal;
}

module.exports = { createFraktionsWarnModal };