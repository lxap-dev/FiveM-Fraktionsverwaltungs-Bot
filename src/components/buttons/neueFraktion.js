import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { MODAL_IDS } from '../../constants';

const neueFraktionButton = new ButtonBuilder()
    .setCustomId(MODAL_IDS.NEUE_FRAKTION)
    .setLabel('Neue Fraktion')
    .setStyle(ButtonStyle.Success);

export default neueFraktionButton;