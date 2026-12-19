const crypto = require("node:crypto");
const { discord, createChannel, findGuildRole } = require("../_lib/discord");

function readSession(req) {
  const raw = (req.headers.cookie || "").split(";").map(x => x.trim()).find(x => x.startsWith("retzef_discord_session="));
  if (!raw || !process.env.SESSION_SECRET) return null;
  const token = decodeURIComponent(raw.slice("retzef_discord_session=".length));
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  const expected = crypto.createHmac("sha256", process.env.SESSION_SECRET).update(payload).digest("base64url");
  if (!crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    return data.exp > Date.now() ? data : null;
  } catch { return null; }
}

function json(res, status, body) { res.status(status).json(body); }

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return json(res, 405, { error: "method_not_allowed" });
  const session = readSession(req);
  if (!session) return json(res, 401, { error: "not_authenticated" });
  const guildId = String(req.body?.guild || "");
  if (!/^\d{17,20}$/.test(guildId)) return json(res, 400, { error: "invalid_guild" });
  try {
    const memberships = await fetch("https://discord.com/api/users/@me/guilds", { headers: { Authorization: `Bearer ${session.access_token}` } }).then(r => r.json());
    const membership = memberships.find(g => g.id === guildId);
    if (!membership) return json(res, 403, { error: "no_server_access" });
    const memberPermissions = BigInt(membership.permissions || "0");
    if (!membership.owner && (memberPermissions & 32n) !== 32n && (memberPermissions & 8n) !== 8n) return json(res, 403, { error: "manage_server_required" });
    const guild = await discord(`/guilds/${guildId}`);
    let channels = await discord(`/guilds/${guildId}/channels`);
    let staff = channels.find(c => c.type === 4 && c.name.toLowerCase() === "staff");
    if (!staff) staff = await createChannel(guildId, { name: "staff", type: 4, reason: "Retzef Tickets staff category" });

    let panel = channels.find(c => c.type === 0 && c.name === "open-a-ticket" && c.parent_id !== staff.id);
    if (!panel) panel = await createChannel(guildId, {
      name: "open-a-ticket", type: 0, topic: "Open a private support ticket. Ticket channels are created in staff.",
      reason: "Retzef Tickets public ticket panel"
    });

    channels = await discord(`/guilds/${guildId}/channels`);
    const existingPanel = channels.find(c => c.id === panel.id) || panel;
    const staffRole = await findGuildRole(guildId, "staff");
    const botUser = await discord("/users/@me");

    const permissions = [
      { id: guildId, type: 0, allow: "1024", deny: "2048" },
      { id: botUser.id, type: 1, allow: "85008", deny: "0" },
    ];
    if (staffRole) permissions.push({ id: staffRole.id, type: 0, allow: "3072", deny: "0" });
    await discord(`/channels/${existingPanel.id}`, {
      method: "PATCH",
      body: JSON.stringify({ permission_overwrites: permissions, topic: "Need help? Open a private ticket below. Your support team will answer as soon as possible." })
    });

    const panelMessage = {
      embeds: [{
        title: "Need help? Open a ticket",
        description: "Pick a category below to open a private ticket with the Retzef support team. We’ll get back to you as soon as we can.",
        color: 0xff963d,
        footer: { text: "Retzef Tickets · Support" }
      }],
      components: [{ type: 1, components: [
        { type: 2, style: 1, label: "General Support", custom_id: "retzef_ticket_open:general", emoji: { name: "💬" } },
        { type: 2, style: 1, label: "Report a Problem", custom_id: "retzef_ticket_open:problem", emoji: { name: "🛠️" } },
        { type: 2, style: 1, label: "Other", custom_id: "retzef_ticket_open:other", emoji: { name: "📩" } }
      ] }]
    };
    const messages = await discord(`/channels/${existingPanel.id}/messages?limit=20`);
    const prior = messages.find(m => m.author?.id === botUser.id && m.components?.some(row => row.components?.some(c => String(c.custom_id || "").startsWith("retzef_ticket_open:"))));
    if (prior) await discord(`/channels/${existingPanel.id}/messages/${prior.id}`, { method: "PATCH", body: JSON.stringify(panelMessage) });
    else await discord(`/channels/${existingPanel.id}/messages`, { method: "POST", body: JSON.stringify(panelMessage) });

    return json(res, 200, { ok: true, guild: { id: guild.id, name: guild.name }, staffCategory: { id: staff.id, name: staff.name }, panelChannel: { id: existingPanel.id, name: existingPanel.name }, staffRole: staffRole ? { id: staffRole.id, name: staffRole.name } : null });
  } catch (error) {
    return json(res, error.status || 500, { error: error.message, detail: error.data || null });
  }
};
