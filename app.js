const $=id=>document.getElementById(id);
const params=new URLSearchParams(location.search);
const notice=$("notice");
$("year").textContent=new Date().getFullYear();
if(params.get("connected")==="1"){notice.textContent="Discord connected successfully. Your manageable servers are ready to load.";notice.hidden=false;}
if(params.has("error")){notice.textContent="Discord sign-in could not be completed. Please try again.";notice.hidden=false;}
if(params.has("connected")||params.has("error"))history.replaceState({},"","/");
const nav=$("main-nav"),toggle=$("menu-toggle");
toggle?.addEventListener("click",()=>{const open=nav.classList.toggle("open");toggle.setAttribute("aria-expanded",String(open));toggle.setAttribute("aria-label",open?"Close navigation":"Open navigation");});
nav?.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");toggle?.setAttribute("aria-expanded","false");toggle?.setAttribute("aria-label","Open navigation");}));
function showState(name){["login-prompt","servers-loading","servers-empty","servers-error"].forEach(id=>$(id).hidden=id!==name);$("servers-grid").innerHTML="";}
function avatarUrl(g){return g.icon?"https://cdn.discordapp.com/icons/"+g.id+"/"+g.icon+".png?size=96":null;}
function renderServers(servers){
 $("servers-grid").innerHTML="";$("server-count").textContent=servers.length+" server"+(servers.length===1?"":"s");
 if(!servers.length){$("servers-subtitle")?.textContent="No manageable servers found.";showState("servers-empty");return;}
 showState("");
 servers.forEach(g=>{
  const card=document.createElement("article");card.className="server-card";
  const top=document.createElement("div");top.className="server-card-top";
  const avatar=document.createElement("div");avatar.className="server-avatar";
  const image=avatarUrl(g);if(image){const img=document.createElement("img");img.src=image;img.alt="";img.onerror=()=>{avatar.textContent=(g.name||"S").slice(0,1).toUpperCase();};avatar.appendChild(img);}else avatar.textContent=(g.name||"S").slice(0,1).toUpperCase();
  const info=document.createElement("div");info.className="server-name";const name=document.createElement("b");name.textContent=g.name||"Discord server";const sub=document.createElement("small");sub.textContent=g.owner?"Server owner":"Manage server permission";const bot=document.createElement("small");bot.className="server-bot-status"+(g.botInstalled?" installed":"");bot.textContent=g.botInstalled?"Retzef Bot detected":"Retzef Bot not detected";info.append(name,sub,bot);top.append(avatar,info);
  const bottom=document.createElement("div");bottom.className="server-bottom";const label=document.createElement("small");label.textContent="SERVER WORKSPACE";const link=document.createElement("a");link.className="manage-link";link.href="/manage.html?guild="+encodeURIComponent(g.id);link.textContent="Open workspace →";bottom.append(label,link);card.append(top,bottom);$("servers-grid").appendChild(card);
 });
}
async function loadServers(){
 showState("servers-loading");
 try{const r=await fetch("/api/auth/servers",{credentials:"same-origin",cache:"no-store"});if(r.status===401){showState("login-prompt");$("server-count").textContent="— servers";return;}const data=await r.json();if(!r.ok)throw new Error(data.error||"Server list request failed");renderServers(data.servers||[]);}
 catch(e){showState("servers-error");$("servers-error-text").textContent=e.message||"Please try again.";}
}
async function loadAccount(){
 try{const r=await fetch("/api/auth/me",{credentials:"same-origin",cache:"no-store"});if(!r.ok)return;const data=await r.json();if(!data.user)return;const user=data.user;const name=user.global_name||user.username||"Discord user";
  $("account-card").hidden=true;$("account-name").textContent=name;$("account-id").textContent="Discord account connected";$("account-avatar").textContent=name.slice(0,1).toUpperCase();$("user-avatar").textContent=name.slice(0,1).toUpperCase();$("user-label").textContent=name;$("user-button").hidden=false;$("connect-button").hidden=true;await loadServers();
 }catch(_){}
}
$("disconnect-button").addEventListener("click",async()=>{
 try{const r=await fetch("/api/auth/logout",{method:"POST",credentials:"same-origin"});if(!r.ok)throw new Error();$("account-card").hidden=true;$("user-button").hidden=true;$("connect-button").hidden=false;$("server-count").textContent="— servers";showState("login-prompt");notice.textContent="You have been logged out.";notice.hidden=false;}
 catch(_){notice.textContent="Could not log out right now. Please try again.";notice.hidden=false;}
});
$("user-button").addEventListener("click",()=>{$("account-card").hidden=!$("account-card").hidden;});
$("retry-servers").addEventListener("click",loadServers);
loadAccount();
