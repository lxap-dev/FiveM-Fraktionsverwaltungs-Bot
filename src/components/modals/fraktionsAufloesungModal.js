const { ModalBuilder, TextInputBuilder, TextInputStyle, ActionRowBuilder } = require('discord.js');

function createFraktionsAufloesungModal() {
    const modal = new ModalBuilder()
        .setCustomId('fraktions_aufloesung_modal')
        .setTitle('Fraktion auflösen');

    const factionNameInput = new TextInputBuilder()
        .setCustomId('faction_name')
        .setLabel('Welche Fraktion wird aufgelöst?')
        .setPlaceholder('Name der Fraktion eingeben')
        .setStyle(TextInputStyle.Short)
        .setRequired(true)
        .setMinLength(2)
        .setMaxLength(50);

    const reasonInput = new TextInputBuilder()
        .setCustomId('reason')
        .setLabel('Warum wird die Fraktion aufgelöst?')
        .setPlaceholder('Begründe die Auflösung...')
        .setStyle(TextInputStyle.Paragraph)
        .setRequired(true)
        .setMaxLength(1000);

    const row1 = new ActionRowBuilder().addComponents(factionNameInput);
    const row2 = new ActionRowBuilder().addComponents(reasonInput);
    
    modal.addComponents(row1, row2);

    return modal;
}

module.exports = { createFraktionsAufloesungModal };