const crypto = require("node:crypto");
function siteOrigin(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  const host = process.env.VERCEL_URL || req.headers.host;
  if (!host) throw new Error("Missing site host");
  return "https://" + host;
}
module.exports = async function handler(req, res) {
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return res.status(405).end("Method not allowed"); }
  if (!process.env.DISCORD_CLIENT_SECRET) return res.status(500).send("Missing DISCORD_CLIENT_SECRET environment variable.");
  const clientId = process.env.DISCORD_CLIENT_ID || "1563245882403459143";
  const state = crypto.randomBytes(32).toString("hex");
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  res.setHeader("Set-Cookie", "discord_oauth_state=" + state + "; HttpOnly; SameSite=Lax; Path=/api/auth; Max-Age=600" + secure);
  const redirectUri = siteOrigin(req) + "/api/auth/callback";
  const query = new URLSearchParams({ client_id: clientId, response_type: "code", redirect_uri: redirectUri, scope: "identify", state });
  res.setHeader("Cache-Control", "no-store");
  return res.redirect(302, "https://discord.com/oauth2/authorize?" + query.toString());
};