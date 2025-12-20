const { MessageFlags } = require('discord.js');
const { createNeueFraktionModal } = require('../components/modals/neueFraktionModal.js');
const { createFraktionsWarnModal } = require('../components/modals/fraktionsWarnModal.js');
const { createFraktionsAufloesungModal } = require('../components/modals/fraktionsAufloesungModal.js');
const { createNeueFraktionResult, createFraktionsWarnResult, createFraktionsAufloesungResult } = require('../embeds/resultEmbed.js');
const { addFaction, warnFaction, removeFaction } = require('../utils/factionManager.js');
const { updateFactionList } = require('../utils/updateFactionList.js');
const config = require('../config/config.js');

module.exports = {
    name: 'interactionCreate',
    async execute(interaction) {
        // Berechtigungsprüfung für Buttons
        if (interaction.isButton()) {
            const hasPermission = config.adminRoles.some(roleId => 
                interaction.member.roles.cache.has(roleId)
            );

            if (!hasPermission) {
                return interaction.reply({ 
                    content: '**Keine Berechtigung**\nDu hast nicht die erforderliche Rolle.',
                    flags: MessageFlags.Ephemeral
                });
            }

            try {
                switch (interaction.customId) {
                    case 'neue_fraktion':
                        await interaction.showModal(createNeueFraktionModal());
                        break;
                    case 'fraktions_warn':
                        await interaction.showModal(createFraktionsWarnModal());
                        break;
                    case 'fraktions_aufloesung':
                        await interaction.showModal(createFraktionsAufloesungModal());
                        break;
                }
            } catch (error) {
                console.error('[FEHLER] Button konnte nicht verarbeitet werden:', error);
            }
        }

        if (interaction.isModalSubmit()) {
            try {
                const logChannel = interaction.client.channels.cache.get(config.logChannelId);

                switch (interaction.customId) {
                    case 'neue_fraktion_modal': {
                        const factionName = interaction.fields.getTextInputValue('faction_name');
                        
                        const result = addFaction(factionName, interaction.user.tag);
                        
                        if (!result.success) {
                            await interaction.reply({ 
                                content: `**Fehler**\n${result.message}`, 
                                flags: MessageFlags.Ephemeral
                            });
                            return;
                        }

                        const container = createNeueFraktionResult(factionName, interaction.user);

                        if (logChannel) {
                            await logChannel.send({ 
                                components: [container],
                                flags: MessageFlags.IsComponentsV2
                            });
                        }

                        await updateFactionList(interaction.client);

                        await interaction.reply({ 
                            content: `**Erledigt**\nDie Fraktion **${factionName}** wurde gegründet.\n-# Protokoll wurde erstellt`, 
                            flags: MessageFlags.Ephemeral
                        });
                        break;
                    }

                    case 'fraktions_warn_modal': {
                        const factionName = interaction.fields.getTextInputValue('faction_name');
                        const reason = interaction.fields.getTextInputValue('reason');
                        
                        const result = warnFaction(factionName);
                        
                        if (!result.success) {
                            await interaction.reply({ 
                                content: `**Fehler**\n${result.message}`, 
                                flags: MessageFlags.Ephemeral
                            });
                            return;
                        }

                        const container = createFraktionsWarnResult(factionName, reason, interaction.user, result.warns);

                        if (logChannel) {
                            await logChannel.send({ 
                                components: [container],
                                flags: MessageFlags.IsComponentsV2
                            });
                        }

                        // Automatische Auflösung bei 3 Warns
                        if (result.warns >= 3) {
                            removeFaction(factionName);
                            
                            const aufloesungContainer = createFraktionsAufloesungResult(
                                factionName, 
                                'Automatische Auflösung: 3 Verwarnungen erreicht', 
                                interaction.user
                            );

                            if (logChannel) {
                                await logChannel.send({ 
                                    components: [aufloesungContainer],
                                    flags: MessageFlags.IsComponentsV2
                                });
                            }

                            await updateFactionList(interaction.client);

                            await interaction.reply({ 
                                content: `**Erledigt**\nDie Fraktion **${factionName}** hat die 3. Verwarnung erhalten und wurde **automatisch aufgelöst**.\n-# Protokoll wurde erstellt`, 
                                flags: MessageFlags.Ephemeral
                            });
                            return;
                        }

                        await updateFactionList(interaction.client);

                        await interaction.reply({ 
                            content: `**Erledigt**\nDie Fraktion **${factionName}** wurde verwarnt. (${result.warns}/3)\n-# Protokoll wurde erstellt`, 
                            flags: MessageFlags.Ephemeral
                        });
                        break;
                    }

                    case 'fraktions_aufloesung_modal': {
                        const factionName = interaction.fields.getTextInputValue('faction_name');
                        const reason = interaction.fields.getTextInputValue('reason');
                        
                        const result = removeFaction(factionName);
                        
                        if (!result.success) {
                            await interaction.reply({ 
                                content: `**Fehler**\n${result.message}`, 
                                flags: MessageFlags.Ephemeral
                            });
                            return;
                        }

                        const container = createFraktionsAufloesungResult(factionName, reason, interaction.user);

                        if (logChannel) {
                            await logChannel.send({ 
                                components: [container],
                                flags: MessageFlags.IsComponentsV2
                            });
                        }

                        await updateFactionList(interaction.client);

                        await interaction.reply({ 
                            content: `**Erledigt**\nDie Fraktion **${factionName}** wurde aufgelöst.\n-# Protokoll wurde erstellt`, 
                            flags: MessageFlags.Ephemeral
                        });
                        break;
                    }
                }
            } catch (error) {
                console.error('[FEHLER] Modal konnte nicht verarbeitet werden:', error);
                await interaction.reply({
                    content: '**Fehler**\nDa ist etwas schiefgelaufen. Versuch es nochmal.',
                    flags: MessageFlags.Ephemeral
                }).catch(() => {});
            }
        }
    }
};