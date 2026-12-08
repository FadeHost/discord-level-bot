
import { Client, GatewayIntentBits, Events } from 'discord.js';

const token = (process.env.DISCORD_TOKEN || '').trim();

if (!token) {
  console.error('DISCORD_TOKEN is missing!');
  process.exit(1);
}

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

const replies = [
  'يا عم هو أنا كنت فاتح إذاعة؟ 😂',
  'الغباء معدي ولا إيه؟ شكلك ناقل لي العدوى 💀',
  'واش راك تقول خويا؟ 😂',
  'يا زول اهدأ شوية، راني هنا 😂',
  'ياخي دخلت بقوة وخرجت بلا نتيجة 💀',
  'يا حبيبي خف علينا شوية 😂',
  'وش فيك؟ شكلك صاحي من النوم الحين 😂'
];

client.once(Events.ClientReady, (c) => {
  console.log(`BLACK BOT is online as ${c.user.tag}`);
  c.user.setActivity('BLACK SMP');
});

client.on(Events.MessageCreate, async (message) => {
  if (message.author.bot) return;

  const mentioned = message.mentions.has(client.user);
  const replied = message.reference &&
    (await message.fetchReference().catch(() => null))
      ?.author?.id === client.user.id;

  if (!mentioned && !replied) return;

  const reply = replies[Math.floor(Math.random() * replies.length)];

  await message.reply(reply);
});

client.login(token);
