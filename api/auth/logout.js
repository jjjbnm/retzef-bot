module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).end("Method not allowed"); }
  res.setHeader("Set-Cookie", "retzef_discord_session=; HttpOnly; SameSite=Lax; Path=/; Max-Age=0; Secure");
  res.setHeader("Cache-Control", "no-store");
  return res.status(200).json({ ok: true });
};