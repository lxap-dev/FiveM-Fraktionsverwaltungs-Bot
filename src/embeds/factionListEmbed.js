const { 
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    SectionBuilder,
    ThumbnailBuilder
} = require('discord.js');
const { getAllFactions } = require('../utils/factionManager.js');
const config = require('../config/config.js');

function createFactionListComponentsV2() {
    const container = new ContainerBuilder()
        .setAccentColor(0x9B59B6);

    const thumbnail = new ThumbnailBuilder()
        .setURL(config.logoUrl);

    const headerText = new TextDisplayBuilder()
        .setContent('# Fraktionsübersicht\n### Alle registrierten Fraktionen\nHier siehst du alle aktiven Fraktionen auf dem Server.\nDie Liste wird automatisch aktualisiert.');

    const section = new SectionBuilder()
        .addTextDisplayComponents(headerText)
        .setThumbnailAccessory(thumbnail);

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const factions = getAllFactions();

    let listContent = '### Aktive Fraktionen\n';

    if (factions.length === 0) {
        listContent += '> *Noch keine Fraktionen registriert*';
    } else {
        factions.forEach((faction) => {
            const warnDisplay = faction.warns > 0 ? `  ─  ⚠ ${faction.warns}` : '';
            listContent += `> ▸  **${faction.name}**${warnDisplay}\n`;
        });
    }

    const factionList = new TextDisplayBuilder()
        .setContent(listContent);

    const totalFactions = factions.length;
    const totalWarns = factions.reduce((sum, f) => sum + f.warns, 0);

    const stats = new TextDisplayBuilder()
        .setContent(
            `> **Aktive Fraktionen:** ${totalFactions}  ─  **Verwarnungen:** ${totalWarns}\n` +
            `-# Letzte Aktualisierung: <t:${Math.floor(Date.now() / 1000)}:R>`
        );

    container.addSectionComponents(section);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(factionList);
    container.addTextDisplayComponents(stats);

    return container;
}

module.exports = { createFactionListComponentsV2 };