const { ModalSubmitInteraction } = require('discord.js');
const { resultEmbed } = require('../embeds/resultEmbed');
const { channelId } = require('../config/config');

module.exports = async function modalHandler(interaction) {
    if (!interaction.isModalSubmit()) return;

    const { customId, fields } = interaction;

    let factionName, reason;

    switch (customId) {
        case 'neueFraktionModal':
            factionName = fields.getTextInputValue('factionName');
            reason = null;
            break;
        case 'fraktionsWarnModal':
            factionName = fields.getTextInputValue('factionName');
            reason = fields.getTextInputValue('reason');
            break;
        case 'fraktionsAufloesungModal':
            factionName = fields.getTextInputValue('factionName');
            reason = fields.getTextInputValue('reason');
            break;
        default:
            return;
    }

    const embed = resultEmbed(factionName, reason, customId);
    const channel = interaction.client.channels.cache.get(channelId);
    await channel.send({ embeds: [embed] });

    await interaction.reply({ content: 'Your submission has been recorded!', ephemeral: true });
};