const { 
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize
} = require('discord.js');
const { getAllFactions } = require('../utils/factionManager.js');

function createFactionListComponentsV2() {
    const container = new ContainerBuilder()
        .setAccentColor(0x9B59B6);

    const header = new TextDisplayBuilder()
        .setContent('# Fraktionsübersicht');

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const description = new TextDisplayBuilder()
        .setContent(
            '### Alle registrierten Fraktionen\n' +
            'Hier siehst du alle aktiven Fraktionen auf dem Server.\n' +
            'Die Liste wird automatisch aktualisiert.'
        );

    const separator2 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const factions = getAllFactions();

    let listContent = '### Aktive Fraktionen\n\n';

    if (factions.length === 0) {
        listContent += '> *Noch keine Fraktionen registriert*\n';
    } else {
        factions.forEach((faction) => {
            const warnDisplay = faction.warns > 0 ? `  ─  ⚠ ${faction.warns}` : '';
            listContent += `> ▸  **${faction.name}**${warnDisplay}\n`;
        });
    }

    const factionList = new TextDisplayBuilder()
        .setContent(listContent);

    const separator3 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const totalFactions = factions.length;
    const totalWarns = factions.reduce((sum, f) => sum + f.warns, 0);

    const stats = new TextDisplayBuilder()
        .setContent(
            `> **Aktive Fraktionen:** ${totalFactions}  ─  **Verwarnungen:** ${totalWarns}`
        );

    const footer = new TextDisplayBuilder()
        .setContent(`-# Letzte Aktualisierung: <t:${Math.floor(Date.now() / 1000)}:R>`);

    container.addTextDisplayComponents(header);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(description);
    container.addSeparatorComponents(separator2);
    container.addTextDisplayComponents(factionList);
    container.addSeparatorComponents(separator3);
    container.addTextDisplayComponents(stats);
    container.addTextDisplayComponents(footer);

    return container;
}

module.exports = { createFactionListComponentsV2 };