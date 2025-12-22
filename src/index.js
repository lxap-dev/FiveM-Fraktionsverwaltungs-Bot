const { Client, GatewayIntentBits, Events, REST, Routes, SlashCommandBuilder } = require('discord.js');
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

// Slash Commands definieren
const commands = [
    new SlashCommandBuilder()
        .setName('setup')
        .setDescription('Öffnet das Fraktionsverwaltungs-Panel')
].map(command => command.toJSON());

// Events registrieren
client.once(Events.ClientReady, async () => {
    ready.execute(client);
    
    // Slash Commands registrieren
    const rest = new REST({ version: '10' }).setToken(config.token);
    try {
        console.log('[INFO] Registriere Slash Commands...');
        await rest.put(
            Routes.applicationCommands(client.user.id),
            { body: commands }
        );
        console.log('[INFO] Slash Commands erfolgreich registriert!');
    } catch (error) {
        console.error('[ERROR] Slash Commands konnten nicht registriert werden:', error);
    }
});

client.on(Events.InteractionCreate, (interaction) => interactionCreate.execute(interaction));
client.on(Events.MessageCreate, (message) => messageCreate.execute(message));

// Bot starten
client.login(config.token)
    .then(() => console.log('[INFO] Bot wird eingeloggt...'))
    .catch((error) => console.error('[ERROR] Login fehlgeschlagen:', error));