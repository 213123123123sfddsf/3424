const {
    Client,
    GatewayIntentBits,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
    Events
} = require("discord.js");

require("dotenv").config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.DirectMessages
    ],
    partials: ["CHANNEL"]
});

// 🔑 ключи
const keys = {
    mm2: "MM2ERDTE3",
    rivals: "BLOODY-2026"
};

client.once("ready", () => {
    console.log(`Logged in as ${client.user.tag}`);
});

// 📌 меню
client.on("messageCreate", async (message) => {
    if (message.author.bot) return;

    if (message.content === "/menu") {

        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setCustomId("mm2")
                .setLabel("🎮 MM2")
                .setStyle(ButtonStyle.Primary),

            new ButtonBuilder()
                .setCustomId("rivals")
                .setLabel("🔫 Rivals")
                .setStyle(ButtonStyle.Danger)
        );

        await message.reply({
            content: "🎮 Choose a game and get a key:",
            components: [row]
        });
    }
});

// 📌 кнопки
client.on(Events.InteractionCreate, async (interaction) => {

    if (!interaction.isButton()) return;

    let key;

    if (interaction.customId === "mm2") key = keys.mm2;
    if (interaction.customId === "rivals") key = keys.rivals;

    if (!key) return;

    try {
        await interaction.user.send(`🔑 Your key: **${key}**`);

        await interaction.reply({
            content: "📩 Sent in PM!",
            ephemeral: true
        });

    } catch (err) {
        await interaction.reply({
            content: "❌ I can't send a private message",
            ephemeral: true
        });
    }
});

client.login(process.env.TOKEN);