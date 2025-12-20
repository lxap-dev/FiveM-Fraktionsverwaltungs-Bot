require('dotenv').config();
const path = require('path');
const settings = require(path.join(__dirname, '../../config.json'));

module.exports = {
    token: process.env.BOT_TOKEN,
    logChannelId: settings.channels.logChannelId,
    factionListChannelId: settings.channels.factionListChannelId,
    adminRoles: [...settings.roles.adminRoles, ...settings.roles.testServerRoles],
    logoUrl: settings.branding?.logoUrl || 'https://example.com/your-logo.png'
};