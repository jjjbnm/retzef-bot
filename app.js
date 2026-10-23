const notice = document.getElementById("notice");
document.getElementById("year").textContent = new Date().getFullYear();
const params = new URLSearchParams(window.location.search);
if (params.get("connected") === "1") notice.textContent = "Discord connected successfully.";
if (params.get("error")) notice.textContent = "Discord sign-in could not be completed. Please try again.";
if (params.has("connected") || params.has("error")) history.replaceState({}, "", "/");
async function loadAccount() {
  try {
    const response = await fetch("/api/auth/me", { credentials: "same-origin" });
    if (!response.ok) return;
    const data = await response.json();
    if (!data.user) return;
    document.getElementById("account-card").hidden = false;
    document.getElementById("account-name").textContent = data.user.global_name || data.user.username || "Discord user";
    document.getElementById("account-id").textContent = "ID: " + data.user.id;
    document.getElementById("account-avatar").textContent = (data.user.global_name || data.user.username || "D").slice(0, 1).toUpperCase();
    document.getElementById("connect-button").textContent = "Discord Connected ✓";
    document.getElementById("connect-button").setAttribute("href", "#account-card");
    document.getElementById("connect-button").addEventListener("click", event => { event.preventDefault(); document.getElementById("account-card").scrollIntoView({behavior:"smooth",block:"center"}); });
  } catch (_) {}
}
document.getElementById("disconnect-button").addEventListener("click", async () => {
  try {
    await fetch("/api/auth/logout", { method: "POST", credentials: "same-origin" });
    document.getElementById("account-card").hidden = true;
    document.getElementById("connect-button").textContent = "Connect Discord";
    document.getElementById("connect-button").href = "/api/auth/discord";
    notice.textContent = "Your Discord session has been disconnected.";
  } catch (_) { notice.textContent = "Could not disconnect right now. Please try again."; }
});
loadAccount();