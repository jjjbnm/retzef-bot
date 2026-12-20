const crypto = require("node:crypto");
const { discord, createChannel, findGuildRole } = require("./_lib/discord");

function verify(req, raw) {
  const signature = req.headers["x-signature-ed25519"];
  const timestamp = req.headers["x-signature-timestamp"];
  if (!signature || !timestamp || !process.env.DISCORD_PUBLIC_KEY) return false;
  try {
    return crypto.verify(null, Buffer.from(timestamp + raw), Buffer.from(process.env.DISCORD_PUBLIC_KEY, "hex"), Buffer.from(signature, "hex"));
  } catch { return false; }
}

function cleanName(name) { return String(name || "user").toLowerCase().replace(/[^a-z0-9-]/g, "-").replace(/-+/g, "-").slice(0, 24) || "user"; }
function reply(res, data) { return res.status(200).json(data); }
function commandOption(interaction, name) { return interaction.data?.options?.find(option => option.name === name); }

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).end();
  const raw = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  if (!verify(req, raw)) return res.status(401).end("invalid request signature");
  const interaction = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  if (interaction.type === 1) return reply(res, { type: 1 });
  try {
    if (interaction.type === 3 && String(interaction.data?.custom_id || "").startsWith("retzef_ticket_open:")) {
      const guildId = interaction.guild_id;
      const user = interaction.member?.user || interaction.user;
      const category = String(interaction.data.custom_id).split(":")[1] || "general";
      const channels = await discord(`/guilds/${guildId}/channels`);
      const staff = channels.find(c => c.type === 4 && c.name.toLowerCase() === "staff");
      if (!staff) return reply(res, { type: 4, data: { content: "The staff category is not configured yet. Ask an administrator to run the setup.", flags: 64 } });
      const open = channels.find(c => c.parent_id === staff.id && c.topic === `retzef-ticket:${user.id}`);
      if (open) return reply(res, { type: 4, data: { content: `You already have an open ticket: <#${open.id}>`, flags: 64 } });
      const staffRole = await findGuildRole(guildId, "staff");
      const bot = await discord("/users/@me");
      const overwrites = [
        { id: guildId, type: 0, allow: "0", deny: "1024" },
        { id: user.id, type: 1, allow: "68608", deny: "0" },
        { id: bot.id, type: 1, allow: "85008", deny: "0" },
      ];
      if (staffRole) overwrites.push({ id: staffRole.id, type: 0, allow: "68608", deny: "0" });
      const channel = await createChannel(guildId, {
        name: `ticket-${cleanName(user.username)}-${category}`,
        type: 0, parent_id: staff.id, topic: `retzef-ticket:${user.id}`,
        permission_overwrites: overwrites, reason: "Retzef Tickets opened"
      });
      await discord(`/channels/${channel.id}/messages`, { method: "POST", body: JSON.stringify({
        content: `<@${user.id}>`,
        embeds: [{ title: "Ticket created", description: "Thanks for opening a ticket. A staff member will be with you shortly.", color: 0xff963d, fields: [{ name: "Category", value: category, inline: true }] }],
        components: [{ type: 1, components: [{ type: 2, style: 4, label: "Close ticket", custom_id: "retzef_ticket_close", emoji: { name: "🔒" } }] }]
      }) });
      return reply(res, { type: 4, data: { content: `Your ticket is ready: <#${channel.id}>`, flags: 64 } });
    }
    if (interaction.type === 3 && interaction.data?.custom_id === "retzef_ticket_close") {
      const channel = await discord(`/channels/${interaction.channel_id}`);
      if (!channel.topic?.startsWith("retzef-ticket:")) return reply(res, { type: 4, data: { content: "This is not a Retzef ticket.", flags: 64 } });
      await discord(`/channels/${interaction.channel_id}`, { method: "PATCH", body: JSON.stringify({ name: `closed-${channel.name.replace(/^ticket-/, "")}`.slice(0, 100), topic: `closed-${channel.topic}`, reason: "Retzef Tickets closed" }) });
      return reply(res, { type: 4, data: { content: "Ticket closed. This channel is now marked closed.", flags: 64 } });
    }
    if (interaction.type === 2) {
      if (interaction.data?.name === "kick") {
        const invokerPermissions = BigInt(interaction.member?.permissions || "0");
        if ((invokerPermissions & 2n) !== 2n) {
          return reply(res, { type: 4, data: { content: "You need the **Kick Members** permission to use this command.", flags: 64 } });
        }
        const targetOption = commandOption(interaction, "user");
        const targetId = targetOption?.value;
        const reason = String(commandOption(interaction, "reason")?.value || "No reason provided").slice(0, 512);
        const target = interaction.data?.resolved?.users?.[targetId];
        if (!targetId) return reply(res, { type: 4, data: { content: "Choose a member to kick.", flags: 64 } });
        if (targetId === interaction.member?.user?.id) {
          return reply(res, { type: 4, data: { content: "You cannot kick yourself.", flags: 64 } });
        }
        await discord(`/guilds/${interaction.guild_id}/members/${targetId}?reason=${encodeURIComponent(reason)}`, { method: "DELETE" });
        const displayName = target?.global_name || target?.username || `<@${targetId}>`;
        return reply(res, { type: 4, data: { content: `${displayName} has been kicked.\nReason: ${reason}`, allowed_mentions: { parse: [] } } });
      }
      if (interaction.data?.name === "ticket") return reply(res, { type: 4, data: { content: "Use the ticket panel in #open-a-ticket to open a private support ticket.", flags: 64 } });
      if (interaction.data?.name === "ticket-close") {
        const channel = await discord(`/channels/${interaction.channel_id}`);
        if (!channel.topic?.startsWith("retzef-ticket:")) return reply(res, { type: 4, data: { content: "This command only works inside a Retzef ticket.", flags: 64 } });
        await discord(`/channels/${interaction.channel_id}`, { method: "PATCH", body: JSON.stringify({ name: `closed-${channel.name.replace(/^ticket-/, "")}`.slice(0, 100), topic: `closed-${channel.topic}` }) });
        return reply(res, { type: 4, data: { content: "Ticket closed.", flags: 64 } });
      }
    }
    return reply(res, { type: 4, data: { content: "Retzef Tickets is connected.", flags: 64 } });
  } catch (error) {
    return reply(res, { type: 4, data: { content: "I could not complete that ticket action. Check the bot permissions and try again.", flags: 64 } });
  }
};
