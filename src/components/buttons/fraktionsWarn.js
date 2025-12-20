import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { ModalBuilder } from 'discord.js';
import { fraktionsWarnModal } from '../modals/fraktionsWarnModal';

const fraktionsWarnButton = new ButtonBuilder()
    .setCustomId('fraktionsWarn')
    .setLabel('Fraktions Warn')
    .setStyle(ButtonStyle.Secondary);

fraktionsWarnButton.setOnClick(async (interaction) => {
    await interaction.showModal(fraktionsWarnModal);
});

export default fraktionsWarnButton;