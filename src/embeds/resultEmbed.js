const { 
    EmbedBuilder,
    TextDisplayBuilder,
    SeparatorBuilder,
    SeparatorSpacingSize,
    ContainerBuilder
} = require('discord.js');

function createNeueFraktionEmbed(factionName, user) {
    return new EmbedBuilder()
        .setTitle('Neue Fraktion registriert')
        .setColor(0x57F287)
        .setDescription(
            `Eine neue Fraktion wurde erfolgreich im System registriert.\n\n` +
            `Die Fraktion ist ab sofort offiziell anerkannt und kann ihre Aktivitäten aufnehmen.`
        )
        .addFields(
            { 
                name: 'Fraktionsname', 
                value: `\`\`\`${factionName}\`\`\``, 
                inline: false 
            },
            { 
                name: 'Registriert von', 
                value: `<@${user.id}>`, 
                inline: true 
            },
            { 
                name: 'Zeitpunkt', 
                value: `<t:${Math.floor(Date.now() / 1000)}:F>`, 
                inline: true 
            }
        )
        .setFooter({ 
            text: `Administrator: ${user.tag} • ID: ${user.id}` 
        })
        .setTimestamp();
}

function createFraktionsWarnEmbed(factionName, reason, user) {
    return new EmbedBuilder()
        .setTitle('Fraktions Warnung erteilt')
        .setColor(0xFEE75C)
        .setDescription(
            `Eine offizielle Verwarnung wurde ausgesprochen.\n\n` +
            `Die betroffene Fraktion wird hiermit auf ihr Fehlverhalten hingewiesen. ` +
            `Bei weiteren Verstößen können zusätzliche Maßnahmen bis hin zur Auflösung erfolgen.`
        )
        .addFields(
            { 
                name: 'Betroffene Fraktion', 
                value: `\`\`\`${factionName}\`\`\``, 
                inline: false 
            },
            { 
                name: 'Grund der Verwarnung', 
                value: `\`\`\`${reason}\`\`\``, 
                inline: false 
            },
            { 
                name: 'Verwarnung erteilt von', 
                value: `<@${user.id}>`, 
                inline: true 
            },
            { 
                name: 'Zeitpunkt', 
                value: `<t:${Math.floor(Date.now() / 1000)}:F>`, 
                inline: true 
            }
        )
        .setFooter({ 
            text: `Administrator: ${user.tag} • ID: ${user.id}` 
        })
        .setTimestamp();
}

function createFraktionsAufloesungEmbed(factionName, reason, user) {
    return new EmbedBuilder()
        .setTitle('Fraktion aufgelöst')
        .setColor(0xED4245)
        .setDescription(
            `Eine Fraktion wurde unwiderruflich aufgelöst.\n\n` +
            `Diese Entscheidung ist endgültig. Die Fraktion verliert damit alle Rechte ` +
            `und Privilegien. Alle Mitglieder werden aus der Fraktion entlassen.`
        )
        .addFields(
            { 
                name: 'Aufgelöste Fraktion', 
                value: `\`\`\`${factionName}\`\`\``, 
                inline: false 
            },
            { 
                name: 'Grund der Auflösung', 
                value: `\`\`\`${reason}\`\`\``, 
                inline: false 
            },
            { 
                name: 'Auflösung durchgeführt von', 
                value: `<@${user.id}>`, 
                inline: true 
            },
            { 
                name: 'Zeitpunkt', 
                value: `<t:${Math.floor(Date.now() / 1000)}:F>`, 
                inline: true 
            }
        )
        .setFooter({ 
            text: `Administrator: ${user.tag} • ID: ${user.id}` 
        })
        .setTimestamp();
}

// Components V2 Versionen
function createNeueFraktionComponentsV2(factionName, user) {
    const header = new TextDisplayBuilder()
        .setContent('# Neue Fraktion registriert');

    const separator = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            `Eine neue Fraktion wurde erfolgreich im System registriert.\n\n` +
            `### Details\n\n` +
            `**Fraktionsname**\n` +
            `> ${factionName}\n\n` +
            `**Registriert von**\n` +
            `> <@${user.id}>\n\n` +
            `**Zeitpunkt**\n` +
            `> <t:${Math.floor(Date.now() / 1000)}:F>\n\n` +
            `-# Administrator: ${user.tag} • ID: ${user.id}`
        );

    return [header, separator, content];
}

function createFraktionsWarnComponentsV2(factionName, reason, user) {
    const header = new TextDisplayBuilder()
        .setContent('# Fraktions Warnung erteilt');

    const separator = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            `Eine offizielle Verwarnung wurde ausgesprochen.\n\n` +
            `Die betroffene Fraktion wird hiermit auf ihr Fehlverhalten hingewiesen. ` +
            `Bei weiteren Verstößen können zusätzliche Maßnahmen erfolgen.\n\n` +
            `### Details\n\n` +
            `**Betroffene Fraktion**\n` +
            `> ${factionName}\n\n` +
            `**Grund der Verwarnung**\n` +
            `> ${reason}\n\n` +
            `**Verwarnung erteilt von**\n` +
            `> <@${user.id}>\n\n` +
            `**Zeitpunkt**\n` +
            `> <t:${Math.floor(Date.now() / 1000)}:F>\n\n` +
            `-# Administrator: ${user.tag} • ID: ${user.id}`
        );

    return [header, separator, content];
}

function createFraktionsAufloesungComponentsV2(factionName, reason, user) {
    const header = new TextDisplayBuilder()
        .setContent('# Fraktion aufgelöst');

    const separator = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            `Eine Fraktion wurde unwiderruflich aufgelöst.\n\n` +
            `Diese Entscheidung ist endgültig. Die Fraktion verliert damit alle Rechte ` +
            `und Privilegien.\n\n` +
            `### Details\n\n` +
            `**Aufgelöste Fraktion**\n` +
            `> ${factionName}\n\n` +
            `**Grund der Auflösung**\n` +
            `> ${reason}\n\n` +
            `**Auflösung durchgeführt von**\n` +
            `> <@${user.id}>\n\n` +
            `**Zeitpunkt**\n` +
            `> <t:${Math.floor(Date.now() / 1000)}:F>\n\n` +
            `-# Administrator: ${user.tag} • ID: ${user.id}`
        );

    return [header, separator, content];
}

function createNeueFraktionResult(factionName, user) {
    const container = new ContainerBuilder()
        .setAccentColor(0x57F287);

    const header = new TextDisplayBuilder()
        .setContent('# Neue Fraktion gegründet');

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            'Eine neue Fraktion wurde auf dem Server gegründet.\n\n' +
            `> **Fraktion:** ${factionName}\n` +
            `> **Eingetragen von:** <@${user.id}>\n` +
            `> **Datum:** <t:${Math.floor(Date.now() / 1000)}:F>`
        );

    const footer = new TextDisplayBuilder()
        .setContent(`-# ${user.tag}`);

    container.addTextDisplayComponents(header);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(content);
    container.addTextDisplayComponents(footer);

    return container;
}

function createFraktionsWarnResult(factionName, reason, user, warnCount = 1) {
    const container = new ContainerBuilder()
        .setAccentColor(0xF0B232);

    const header = new TextDisplayBuilder()
        .setContent('# Fraktionswarnung erteilt');

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            'Eine Fraktion wurde wegen Regelverstößen verwarnt.\n\n' +
            `> **Fraktion:** ${factionName}\n` +
            `> **Verwarnungen:** ${warnCount}/3\n` +
            `> **Grund:** ${reason}\n` +
            `> **Verwarnt von:** <@${user.id}>\n` +
            `> **Datum:** <t:${Math.floor(Date.now() / 1000)}:F>`
        );

    const footer = new TextDisplayBuilder()
        .setContent(`-# ${user.tag}`);

    container.addTextDisplayComponents(header);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(content);
    container.addTextDisplayComponents(footer);

    return container;
}

function createFraktionsAufloesungResult(factionName, reason, user) {
    const container = new ContainerBuilder()
        .setAccentColor(0xED4245);

    const header = new TextDisplayBuilder()
        .setContent('# Fraktion aufgelöst');

    const separator1 = new SeparatorBuilder()
        .setSpacing(SeparatorSpacingSize.Small)
        .setDivider(true);

    const content = new TextDisplayBuilder()
        .setContent(
            'Eine Fraktion wurde aus dem System entfernt.\n\n' +
            `> **Fraktion:** ${factionName}\n` +
            `> **Grund:** ${reason}\n` +
            `> **Aufgelöst von:** <@${user.id}>\n` +
            `> **Datum:** <t:${Math.floor(Date.now() / 1000)}:F>`
        );

    const footer = new TextDisplayBuilder()
        .setContent(`-# ${user.tag}`);

    container.addTextDisplayComponents(header);
    container.addSeparatorComponents(separator1);
    container.addTextDisplayComponents(content);
    container.addTextDisplayComponents(footer);

    return container;
}

module.exports = { 
    createNeueFraktionEmbed, 
    createFraktionsWarnEmbed, 
    createFraktionsAufloesungEmbed,
    createNeueFraktionComponentsV2,
    createFraktionsWarnComponentsV2,
    createFraktionsAufloesungComponentsV2,
    createNeueFraktionResult, 
    createFraktionsWarnResult, 
    createFraktionsAufloesungResult
};