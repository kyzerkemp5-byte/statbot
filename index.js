const { Client, GatewayIntentBits } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

client.once('ready', () => {
  console.log(`StatBot online as ${client.user.tag}`);
});

client.on('messageCreate', message => {
  if (message.author.bot) return;

  console.log(`${message.author.tag} sent a message`);
});

client.login(process.env.TOKEN);