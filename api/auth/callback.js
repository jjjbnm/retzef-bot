const crypto = require("node:crypto");
function parseCookies(header) {
  return Object.fromEntries((header || "").split(";").map(part => part.trim()).filter(Boolean).map(part => { const i = part.indexOf("="); return [part.slice(0, i), decodeURIComponent(part.slice(i + 1))]; }));
}
function siteOrigin(req) {
  if (process.env.SITE_URL) return process.env.SITE_URL.replace(/\/$/, "");
  return "https://" + (process.env.VERCEL_URL || req.headers.host);
}
function signedSession(user) {
  const payload = Buffer.from(JSON.stringify({ user, exp: Date.now() + 7 * 24 * 60 * 60 * 1000 })).toString("base64url");
  const sig = crypto.createHmac("sha256", process.env.SESSION_SECRET).update(payload).digest("base64url");
  return payload + "." + sig;
}
module.exports = async function handler(req, res) {
  const cookies = parseCookies(req.headers.cookie);
  const clearCookies = [
    "discord_oauth_state=; HttpOnly; SameSite=Lax; Path=/api/auth; Max-Age=0; Secure",
  ];
  const fail = (reason) => { res.setHeader("Set-Cookie", clearCookies); return res.redirect(302, "/?error=" + encodeURIComponent(reason)); };
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return res.status(405).end("Method not allowed"); }
  if (req.query.error) return fail("discord_denied");
  const { code, state } = req.query;
  if (!code || !state || !cookies.discord_oauth_state || state.length !== cookies.discord_oauth_state.length ||
      !crypto.timingSafeEqual(Buffer.from(state), Buffer.from(cookies.discord_oauth_state))) return fail("invalid_state");
  if (!process.env.DISCORD_CLIENT_SECRET || !process.env.SESSION_SECRET) return res.status(500).send("OAuth server environment is not configured.");
  const origin = siteOrigin(req);
  const redirectUri = origin + "/api/auth/callback";
  try {
    const tokenResponse = await fetch("https://discord.com/api/oauth2/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ client_id: process.env.DISCORD_CLIENT_ID || "1563245882403459143", client_secret: process.env.DISCORD_CLIENT_SECRET, grant_type: "authorization_code", code, redirect_uri: redirectUri })
    });
    if (!tokenResponse.ok) return fail("token_exchange_failed");
    const token = await tokenResponse.json();
    const userResponse = await fetch("https://discord.com/api/users/@me", { headers: { Authorization: "Bearer " + token.access_token } });
    if (!userResponse.ok) return fail("profile_failed");
    const user = await userResponse.json();
    const session = signedSession({ id: user.id, username: user.username, global_name: user.global_name || null, avatar: user.avatar || null });
    res.setHeader("Set-Cookie", [
      "retzef_discord_session=" + session + "; HttpOnly; SameSite=Lax; Path=/; Max-Age=604800; Secure",
      "discord_oauth_state=; HttpOnly; SameSite=Lax; Path=/api/auth; Max-Age=0; Secure"
    ]);
    res.setHeader("Cache-Control", "no-store");
    return res.redirect(302, "/?connected=1");
  } catch (_) { return fail("oauth_failed"); }
};