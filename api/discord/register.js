const { discord } = require("../_lib/discord");

function readSession(req) {
  const raw = (req.headers.cookie || "").split(";").map(x => x.trim()).find(x => x.startsWith("retzef_discord_session="));
  if (!raw || !process.env.SESSION_SECRET) return null;
  const token = decodeURIComponent(raw.slice("retzef_discord_session=".length));
  const [payload, signature] = token.split(".");
  if (!payload || !signature) return null;
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (data.exp < Date.now()) return null;
    const expected = require("node:crypto").createHmac("sha256", process.env.SESSION_SECRET).update(payload).digest("base64url");
    return expected === signature ? data : null;
  } catch { return null; }
}

module.exports = async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "method_not_allowed" });
  const session = readSession(req);
  if (!session) return res.status(401).json({ error: "not_authenticated" });
  const guildId = String(req.body?.guild || "");
  if (!/^\d{17,20}$/.test(guildId)) return res.status(400).json({ error: "invalid_guild" });
  if (!process.env.DISCORD_APPLICATION_ID) return res.status(503).json({ error: "missing_application_id" });
  try {
    const memberships = await fetch("https://discord.com/api/users/@me/guilds", { headers: { Authorization: `Bearer ${session.access_token}` } }).then(r => r.json());
    const membership = memberships.find(g => g.id === guildId);
    if (!membership) return res.status(403).json({ error: "no_server_access" });
    const permissions = BigInt(membership.permissions || "0");
    if (!membership.owner && (permissions & 32n) !== 32n && (permissions & 8n) !== 8n) return res.status(403).json({ error: "manage_server_required" });
    const commands = [
      { name: "ticket", description: "Open a Retzef support ticket", type: 1 },
      { name: "ticket-close", description: "Close the current Retzef ticket", type: 1 },
      {
        name: "kick",
        description: "Kick a member from the server",
        type: 1,
        default_member_permissions: "2",
        dm_permission: false,
        options: [
          { type: 6, name: "user", description: "The member to kick", required: true },
          { type: 3, name: "reason", description: "Why the member is being kicked", required: false, max_length: 512 },
        ],
      },
    ];
    const results = [];
    for (const command of commands) {
      results.push(await discord(`/applications/${process.env.DISCORD_APPLICATION_ID}/guilds/${guildId}/commands`, { method: "POST", body: JSON.stringify(command) }));
    }
    return res.status(200).json({ ok: true, commands: results.map(c => ({ id: c.id, name: c.name })) });
  } catch (error) {
    return res.status(error.status || 500).json({ error: error.message, detail: error.data || null });
  }
};
