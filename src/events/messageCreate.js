const { MessageFlags } = require('discord.js');
const { createAdminComponentsV2 } = require('../embeds/adminEmbed.js');
const config = require('../config/config.js');

module.exports = {
    name: 'messageCreate',
    async execute(message) {
        if (message.author.bot) return;

        if (message.content === '!fraktionen') {
            const hasPermission = config.adminRoles.some(roleId => 
                message.member.roles.cache.has(roleId)
            );

            if (!hasPermission) {
                return message.reply({ 
                    content: '**Keine Berechtigung**\nDu hast nicht die erforderliche Rolle.'
                }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 5000));
            }

            const container = createAdminComponentsV2();

            await message.channel.send({
                components: [container],
                flags: MessageFlags.IsComponentsV2
            });

            await message.delete().catch(() => {});
        }
    }
};