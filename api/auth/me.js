const crypto = require("node:crypto");
function parseCookies(header) { return Object.fromEntries((header || "").split(";").map(p => p.trim()).filter(Boolean).map(p => { const i = p.indexOf("="); return [p.slice(0, i), decodeURIComponent(p.slice(i + 1))]; })); }
module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  if (req.method !== "GET") { res.setHeader("Allow", "GET"); return res.status(405).json({ error: "method_not_allowed" }); }
  const token = parseCookies(req.headers.cookie).retzef_discord_session;
  if (!token || !process.env.SESSION_SECRET) return res.status(200).json({ user: null });
  const parts = token.split(".");
  if (parts.length !== 2) return res.status(200).json({ user: null });
  const expected = crypto.createHmac("sha256", process.env.SESSION_SECRET).update(parts[0]).digest();
  let actual;
  try { actual = Buffer.from(parts[1], "base64url"); } catch (_) { return res.status(200).json({ user: null }); }
  if (actual.length !== expected.length || !crypto.timingSafeEqual(actual, expected)) return res.status(200).json({ user: null });
  try {
    const data = JSON.parse(Buffer.from(parts[0], "base64url").toString("utf8"));
    if (!data.exp || data.exp < Date.now() || !data.user) return res.status(200).json({ user: null });
    return res.status(200).json({ user: data.user });
  } catch (_) { return res.status(200).json({ user: null }); }
};