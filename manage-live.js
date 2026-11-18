(() => {
const q = id => document.getElementById(id);
const guild = new URLSearchParams(location.search).get("guild");
const ids = ["aiEnabled","aiModel","aiName","aiPrompt","handoff","ticketCategory","staffRole","welcomeMessage","ticketAi"];
const localKey = "retzef-ticket-settings:" + guild;
["/manage-mobile.css","/dashboard-upgrade.css"].forEach(href => {
  const link=document.createElement("link");link.rel="stylesheet";link.href=href;document.head.appendChild(link);
});
if (!guild) return;
function read() {
  const out = {};
  ids.forEach(id => { const el=q(id); if(el) out[id]=el.type==="checkbox"?el.checked:el.value; });
  return out;
}
function apply(data) {
  ids.forEach(id => { const el=q(id); if(el && data && data[id]!==undefined) { if(el.type==="checkbox") el.checked=!!data[id]; else el.value=data[id]; } });
  if(q("overviewAi")) q("overviewAi").textContent=data.aiEnabled?"Enabled":"Disabled";
}
function localSettings() {
  try { return JSON.parse(localStorage.getItem(localKey)||"{}"); } catch(_) { return {}; }
}
function showToast(message) {
  const t=q("toast");
  if(t){t.textContent=message;t.style.display="block";clearTimeout(showToast.timer);showToast.timer=setTimeout(()=>t.style.display="none",2600);}
}
async function request(method, body) {
  const r=await fetch("/api/settings?guild="+encodeURIComponent(guild), {
    method, credentials:"same-origin",
    headers:{"Content-Type":"application/json"},
    body:body?JSON.stringify(body):undefined
  });
  const d=await r.json();
  if(!r.ok) { const error=new Error(d.message||d.error||"Request failed");error.code=d.error;throw error; }
  return d;
}
async function load() {
  try {
    const d=await request("GET");
    apply(d.settings||{});
    if(q("saveState")) q("saveState").textContent="Saved securely for this server.";
    document.querySelector(".notice")?.remove();
  } catch(e) {
    const saved=localSettings();apply(saved);
    if(q("saveState")) q("saveState").textContent=e.code==="storage_not_configured"?"Local mode: settings are saved on this device. Cloud sync is not configured yet.":"Could not load cloud settings. Showing this device's saved settings.";
    const notice=document.querySelector(".notice");
    if(notice && e.code==="storage_not_configured") notice.innerHTML="<strong>Local save mode:</strong> Your settings can be saved on this device. Cloud sync across devices is not configured yet.";
  }
}
async function save() {
  const values=read();
  try {
    const d=await request("POST",values);
    apply(d.settings||values);
    if(q("saveState")) q("saveState").textContent="Saved to cloud for this server.";
    showToast("Settings saved to cloud.");
  } catch(e) {
    if(e.code==="storage_not_configured") {
      try {
        localStorage.setItem(localKey,JSON.stringify(values));
        apply(values);
        if(q("saveState")) q("saveState").textContent="Saved on this device only. Cloud sync is not configured.";
        showToast("Saved on this device.");
      } catch(_) {
        if(q("saveState")) q("saveState").textContent="Could not save settings on this device.";
        showToast("Local save failed. Check your browser storage.");
      }
      return;
    }
    if(q("saveState")) q("saveState").textContent="Not saved to cloud: "+e.message;
    showToast("Cloud save failed. Your previous settings were kept.");
  }
}
["saveAi","saveTickets"].forEach(id=>q(id)?.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();save();},true));
q("resetAi")?.addEventListener("click",()=>{if(q("saveState"))q("saveState").textContent="Reset the fields, then save to apply.";});
load();
})();