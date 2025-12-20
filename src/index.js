const { Client, GatewayIntentBits, Events } = require('discord.js');
const config = require('./config/config.js');

// Event Handler imports
const ready = require('./events/ready.js');
const interactionCreate = require('./events/interactionCreate.js');
const messageCreate = require('./events/messageCreate.js');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers
    ]
});

// Events registrieren (ClientReady statt ready)
client.once(Events.ClientReady, () => ready.execute(client));
client.on(Events.InteractionCreate, (interaction) => interactionCreate.execute(interaction));
client.on(Events.MessageCreate, (message) => messageCreate.execute(message));

// Bot starten
client.login(config.token)
    .then(() => console.log('[INFO] Bot wird eingeloggt...'))
    .catch((error) => console.error('[ERROR] Login fehlgeschlagen:', error));