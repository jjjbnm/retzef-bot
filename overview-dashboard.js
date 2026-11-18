(() => {
  const nameNode = document.getElementById("overviewUserName");
  const guildNode = document.getElementById("overviewGuildName");
  const params = new URLSearchParams(location.search);
  async function loadDiscordName() {
    try {
      const response = await fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" });
      if (!response.ok) return;
      const payload = await response.json();
      const user = payload.user || payload;
      const name = user.global_name || user.display_name || user.username || user.name;
      if (nameNode && name) nameNode.textContent = name;
    } catch (_) { /* Keep the neutral greeting if account details are unavailable. */ }
  }
  if (guildNode) {
    const serverName = document.getElementById("serverName")?.textContent;
    if (serverName && !serverName.includes("Loading")) guildNode.textContent = serverName;
  }
  loadDiscordName();
})();
