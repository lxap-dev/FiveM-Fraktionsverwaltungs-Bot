const { 
    ContainerBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    SectionBuilder,
    ThumbnailBuilder
} = require('discord.js');
const { getStateFactions, getBadFactions } = require('../utils/factionManager.js');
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

    const stateFactions = getStateFactions();
    const badFactions = getBadFactions();

    // Staatliche Fraktionen
    let stateListContent = '### 🏛️ Staatliche Fraktionen\n';
    if (stateFactions.length === 0) {
        stateListContent += '> *Keine staatlichen Fraktionen vorhanden*\n';
    } else {
        stateFactions.forEach((faction, index) => {
            const warnDisplay = faction.warns > 0 ? `  ─  ⚠ ${faction.warns}` : '';
            stateListContent += `> **${index + 1}.** [${faction.name}](${faction.discordLink})${warnDisplay}\n`;
        });
    }

    const stateList = new TextDisplayBuilder()
        .setContent(stateListContent);

    const separator2 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    // Bad Fraktionen
    let badListContent = '### 💀 Bad Fraktionen\n';
    if (badFactions.length === 0) {
        badListContent += '> *Keine Bad Fraktionen vorhanden*\n';
    } else {
        badFactions.forEach((faction, index) => {
            const warnDisplay = faction.warns > 0 ? `  ─  ⚠ ${faction.warns}` : '';
            badListContent += `> **${index + 1}.** [${faction.name}](${faction.discordLink})${warnDisplay}\n`;
        });
    }

    const badList = new TextDisplayBuilder()
        .setContent(badListContent);

    // Statistiken
    const totalFactions = stateFactions.length + badFactions.length;
    const totalWarns = [...stateFactions, ...badFactions].reduce((sum, f) => sum + f.warns, 0);

    const stats = new TextDisplayBuilder()
        .setContent(
            `\n> **Staatliche:** ${stateFactions.length}  ─  **Bad:** ${badFactions.length}  ─  **Gesamt:** ${totalFactions}  ─  **Verwarnungen:** ${totalWarns}\n` +
            `-# Letzte Aktualisierung: <t:${Math.floor(Date.now() / 1000)}:R>`
        );

    container.addSectionComponents(section);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(stateList);
    container.addSeparatorComponents(separator2);
    container.addTextDisplayComponents(badList);
    container.addTextDisplayComponents(stats);

    return container;
}

module.exports = { createFactionListComponentsV2 };