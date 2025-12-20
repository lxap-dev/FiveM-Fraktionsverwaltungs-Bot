const { 
    ButtonBuilder, 
    ButtonStyle, 
    ActionRowBuilder,
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize
} = require('discord.js');

function createAdminComponentsV2() {
    const container = new ContainerBuilder()
        .setAccentColor(0x9B59B6); // Lila/Magenta

    const header = new TextDisplayBuilder()
        .setContent('# Fraktionsverwaltung');

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const description = new TextDisplayBuilder()
        .setContent(
            '### Willkommen im Verwaltungsbereich\n' +
            'Hey, hier kannst du als Serverleitung alle Fraktionen verwalten.\n' +
            'Jede Aktion wird automatisch dokumentiert und ist für das Team einsehbar.'
        );

    const separator2 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const aktionen = new TextDisplayBuilder()
        .setContent(
            '### Was möchtest du tun?\n\n' +
            '> **Neue Fraktion gründen**\n' +
            '> Eine neue Fraktion wird offiziell im System eingetragen\n' +
            '> und kann ab sofort auf dem Server aktiv werden.\n\n' +
            '> **Fraktion verwarnen**\n' +
            '> Hat eine Fraktion gegen Regeln verstoßen?\n' +
            '> Hier kannst du eine offizielle Verwarnung aussprechen.\n\n' +
            '> **Fraktion auflösen**\n' +
            '> Bei schweren Verstößen oder auf Wunsch der Leitung\n' +
            '> kann eine Fraktion hier aufgelöst werden.'
        );

    const separator3 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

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

    const footer = new TextDisplayBuilder()
        .setContent('-# Alle Aktionen werden im Protokoll festgehalten');

    container.addTextDisplayComponents(header);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(description);
    container.addSeparatorComponents(separator2);
    container.addTextDisplayComponents(aktionen);
    container.addSeparatorComponents(separator3);
    container.addActionRowComponents(buttonRow);
    container.addTextDisplayComponents(footer);

    return container;
}

module.exports = { createAdminComponentsV2 };