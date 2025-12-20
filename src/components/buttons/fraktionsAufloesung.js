import { ButtonBuilder, ButtonStyle } from 'discord.js';
import { interactionHandler } from '../../handlers/buttonHandler';

const fraktionsAufloesungButton = new ButtonBuilder()
    .setCustomId('fraktionsAufloesung')
    .setLabel('Fraktions Auflösung')
    .setStyle(ButtonStyle.Danger);

export default fraktionsAufloesungButton;