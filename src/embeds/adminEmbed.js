const { 
    ButtonBuilder, 
    ButtonStyle, 
    ActionRowBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    SectionBuilder,
    ThumbnailBuilder
} = require('discord.js');
const config = require('../config/config.js');

function createAdminComponentsV2() {
    const container = new ContainerBuilder()
        .setAccentColor(0x9B59B6);

    const thumbnail = new ThumbnailBuilder()
        .setURL(config.logoUrl);

    const headerText = new TextDisplayBuilder()
        .setContent('# Fraktionsverwaltung\n### Willkommen im Verwaltungsbereich\nHey, hier kannst du als Serverleitung alle Fraktionen verwalten.\nJede Aktion wird automatisch dokumentiert und ist für das Team einsehbar.');

    const section = new SectionBuilder()
        .addTextDisplayComponents(headerText)
        .setThumbnailAccessory(thumbnail);

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const aktionen = new TextDisplayBuilder()
        .setContent(
            '### Was möchtest du tun?\n' +
            '> **Neue Fraktion gründen**\n' +
            '> Eine neue Fraktion wird offiziell im System eingetragen.\n\n' +
            '> **Fraktion verwarnen**\n' +
            '> Bei Regelverstößen eine offizielle Verwarnung aussprechen.\n\n' +
            '> **Fraktion auflösen**\n' +
            '> Eine Fraktion aus dem System entfernen.\n\n' +
            '-# Alle Aktionen werden im Protokoll festgehalten'
        );

    const neueFraktionButton = new ButtonBuilder()
        .setCustomId('neue_fraktion')
        .setLabel('Fraktion gründen')
        .setStyle(ButtonStyle.Secondary);

    const fraktionsWarnButton = new ButtonBuilder()
        .setCustomId('fraktions_warn')
        .setLabel('Verwarnung erteilen')
        .setStyle(ButtonStyle.Secondary);

    const fraktionsAufloesungButton = new ButtonBuilder()
        .setCustomId('fraktions_aufloesung')
        .setLabel('Fraktion auflösen')
        .setStyle(ButtonStyle.Secondary);

    const buttonRow = new ActionRowBuilder().addComponents(
        neueFraktionButton,
        fraktionsWarnButton,
        fraktionsAufloesungButton
    );

    container.addSectionComponents(section);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(aktionen);
    container.addActionRowComponents(buttonRow);

    return container;
}

module.exports = { createAdminComponentsV2 };