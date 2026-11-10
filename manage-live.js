(() => {
const q = id => document.getElementById(id);
const guild = new URLSearchParams(location.search).get("guild");
const ids = ["aiEnabled","aiModel","aiName","aiPrompt","handoff","ticketCategory","staffRole","welcomeMessage","ticketAi"];
const css = document.createElement("link");
css.rel = "stylesheet";
css.href = "/manage-mobile.css";
document.head.appendChild(css);
if (!guild) return;
function read() {
  const out = {};
  ids.forEach(id => { const el=q(id); if(el) out[id]=el.type==="checkbox"?el.checked:el.value; });
  return out;
}
function apply(data) {
  ids.forEach(id => { const el=q(id); if(el && data && data[id]!==undefined) { if(el.type==="checkbox") el.checked=!!data[id]; else el.value=data[id]; } });
  if(q("overviewAi")) q("overviewAi").textContent=data.aiEnabled?"Enabled":"Disabled";
  if(q("saveState")) q("saveState").textContent="Cloud settings loaded.";
}
async function request(method, body) {
  const r=await fetch("/api/settings?guild="+encodeURIComponent(guild), {
    method, credentials:"same-origin",
    headers:{"Content-Type":"application/json"},
    body:body?JSON.stringify(body):undefined
  });
  const d=await r.json();
  if(!r.ok) throw new Error(d.message||d.error||"Request failed");
  return d;
}
async function load() {
  try {
    const d=await request("GET");
    apply(d.settings||{});
    if(q("saveState")) q("saveState").textContent="Saved securely for this server.";
    document.querySelector(".notice")?.remove();
  } catch(e) {
    if(q("saveState")) q("saveState").textContent=e.message==="storage_not_configured"?"Cloud storage needs setup in Vercel.":"Could not load cloud settings: "+e.message;
  }
}
async function save() {
  try {
    const d=await request("POST",read());
    apply(d.settings||read());
    if(q("saveState")) q("saveState").textContent="Saved to cloud for this server.";
    const t=q("toast"); if(t){t.textContent="Settings saved to cloud.";t.style.display="block";setTimeout(()=>t.style.display="none",2400);}
  } catch(e) {
    if(q("saveState")) q("saveState").textContent="Not saved to cloud: "+e.message;
    alert("Cloud save failed: "+e.message);
  }
}
["saveAi","saveTickets"].forEach(id=>q(id)?.addEventListener("click",e=>{e.preventDefault();e.stopImmediatePropagation();save();},true));
q("resetAi")?.addEventListener("click",()=>{if(q("saveState"))q("saveState").textContent="Reset the fields, then save to apply.";});
load();
})();