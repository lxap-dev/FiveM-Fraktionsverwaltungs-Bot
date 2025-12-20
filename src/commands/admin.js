const { MessageActionRow, ButtonBuilder, EmbedBuilder } = require('discord.js');
const { channelId } = require('../config/config');

module.exports = async (client) => {
    const channel = await client.channels.fetch(channelId);
    
    const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('Administrative Actions')
        .setDescription('Please select an action below:')
        .setTimestamp();

    const row = new MessageActionRow()
        .addComponents(
            new ButtonBuilder()
                .setCustomId('neueFraktion')
                .setLabel('Neue Fraktion')
                .setStyle('Success'),
            new ButtonBuilder()
                .setCustomId('fraktionsWarn')
                .setLabel('Fraktions Warn')
                .setStyle('Warning'),
            new ButtonBuilder()
                .setCustomId('fraktionsAufloesung')
                .setLabel('Fraktions Auflösung')
                .setStyle('Danger')
        );

    await channel.send({ embeds: [embed], components: [row] });
};