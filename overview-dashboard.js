(() => {
  const nameNode = document.getElementById("overviewUserName");
  const guildNode = document.getElementById("overviewGuildName");
  const guild = new URLSearchParams(location.search).get("guild");
  async function loadDiscordContext() {
    try {
      const response = await fetch("/api/auth/me", { credentials: "same-origin", cache: "no-store" });
      if (response.ok) {
        const payload = await response.json();
        const user = payload.user || payload;
        const name = user.global_name || user.display_name || user.username || user.name;
        if (nameNode && name) nameNode.textContent = name;
      }
    } catch (_) { /* Keep the neutral greeting if account details are unavailable. */ }
    if (guild && guildNode) {
      try {
        const response = await fetch("/api/auth/servers", { credentials: "same-origin", cache: "no-store" });
        if (response.ok) {
          const payload = await response.json();
          const server = (payload.servers || []).find(item => item.id === guild);
          if (server && server.name) guildNode.textContent = server.name;
        }
      } catch (_) { /* Keep the fallback server label. */ }
    }
  }
  loadDiscordContext();
})();
