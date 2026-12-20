
const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers
  ]
});

const activity = new Map();

client.once("ready", () => {
  console.log("StatBot is online!");
});

client.on("messageCreate", message => {
  if (message.author.bot) return;

  activity.set(
    `${message.guild.id}-${message.author.id}`,
    Date.now()
  );
});

client.on("messageCreate", async message => {
  if (message.content === "!inactive") {
    if (!message.member.permissions.has("ManageGuild")) return;

    const members = await message.guild.members.fetch();
    const week = 7 * 24 * 60 * 60 * 1000;

    const inactive = members.filter(member => {
      if (member.user.bot) return false;

      const lastActive = activity.get(
        `${message.guild.id}-${member.id}`
      ) || 0;

      return Date.now() - lastActive >= week;
    });

    message.channel.send(
      `Inactive members: ${inactive.map(m => m.user.username).join(", ") || "None"}`
    );
  }
});

client.login(process.env.TOKEN);
