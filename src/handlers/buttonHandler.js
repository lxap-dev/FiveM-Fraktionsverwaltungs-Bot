const { InteractionType } = require('discord.js');
const { neueFraktionModal } = require('../components/modals/neueFraktionModal');
const { fraktionsWarnModal } = require('../components/modals/fraktionsWarnModal');
const { fraktionsAufloesungModal } = require('../components/modals/fraktionsAufloesungModal');

module.exports = async (interaction) => {
    if (interaction.type === InteractionType.Button) {
        switch (interaction.customId) {
            case 'neueFraktion':
                await interaction.showModal(neueFraktionModal());
                break;
            case 'fraktionsWarn':
                await interaction.showModal(fraktionsWarnModal());
                break;
            case 'fraktionsAufloesung':
                await interaction.showModal(fraktionsAufloesungModal());
                break;
            default:
                await interaction.reply({ content: 'Unrecognized button interaction.', ephemeral: true });
        }
    }
};