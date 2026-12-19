const API = "https://discord.com/api/v10";

function botHeaders() {
  if (!process.env.DISCORD_BOT_TOKEN) throw new Error("missing_bot_token");
  return {
    Authorization: `Bot ${process.env.DISCORD_BOT_TOKEN}`,
    "Content-Type": "application/json",
  };
}

async function discord(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    ...options,
    headers: { ...botHeaders(), ...(options.headers || {}) },
  });
  const text = await response.text();
  let data = null;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!response.ok) {
    const error = new Error(`discord_${response.status}`);
    error.status = response.status;
    error.data = data;
    throw error;
  }
  return data;
}

async function createChannel(guildId, body) {
  return discord(`/guilds/${guildId}/channels`, { method: "POST", body: JSON.stringify(body) });
}

async function findGuildRole(guildId, name) {
  const roles = await discord(`/guilds/${guildId}/roles`);
  return roles.find(role => role.name.toLowerCase() === name.toLowerCase()) || null;
}

module.exports = { discord, createChannel, findGuildRole };
