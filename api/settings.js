const crypto = require("node:crypto");
function cookies(header){return Object.fromEntries((header||"").split(";").map(x=>x.trim()).filter(Boolean).map(x=>{const i=x.indexOf("=");return [x.slice(0,i),decodeURIComponent(x.slice(i+1))]}))}
function session(token){if(!token||!process.env.SESSION_SECRET)return null;const p=token.split(".");if(p.length!==2)return null;const sig=crypto.createHmac("sha256",process.env.SESSION_SECRET).update(p[0]).digest();let got;try{got=Buffer.from(p[1],"base64url")}catch{return null}if(got.length!==sig.length||!crypto.timingSafeEqual(got,sig))return null;try{const d=JSON.parse(Buffer.from(p[0],"base64url").toString());return d.exp>Date.now()&&d.access_token?d:null}catch{return null}}
module.exports=async function(req,res){
 res.setHeader("Cache-Control","no-store");res.setHeader("Content-Type","application/json; charset=utf-8");
 const s=session(cookies(req.headers.cookie).retzef_discord_session);if(!s)return res.status(401).json({error:"not_authenticated"});
 const guild=String(req.query.guild||"");if(!/^\d{17,20}$/.test(guild))return res.status(400).json({error:"invalid_guild"});
 try{
  const gr=await fetch("https://discord.com/api/users/@me/guilds",{headers:{Authorization:"Bearer "+s.access_token}});if(!gr.ok)return res.status(502).json({error:"discord_check_failed"});
  const gs=await gr.json();const g=gs.find(x=>x.id===guild);if(!g)return res.status(403).json({error:"no_server_access"});
  const p=BigInt(g.permissions||"0");if(g.owner!==true&&(p&8n)!==8n&&(p&32n)!==32n)return res.status(403).json({error:"manage_server_required"});
  const base=process.env.UPSTASH_REDIS_REST_URL,token=process.env.UPSTASH_REDIS_REST_TOKEN;if(!base||!token)return res.status(503).json({error:"storage_not_configured",message:"Add UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN in Vercel to enable cloud saving."});
  const key="retzef:server-settings:"+guild;
  if(req.method==="GET"){
   const r=await fetch(base.replace(/\/$/,"")+"/get/"+encodeURIComponent(key),{headers:{Authorization:"Bearer "+token}});const d=await r.json();let settings={};try{settings=d.result?JSON.parse(d.result):{}}catch{}return res.status(200).json({ok:true,settings});
  }
  if(req.method==="POST"){
   const b=req.body||{};const allowed={aiEnabled:!!b.aiEnabled,ticketAi:!!b.ticketAi,aiModel:String(b.aiModel||"retzef-default").slice(0,80),aiName:String(b.aiName||"Retzef Support").slice(0,40),aiPrompt:String(b.aiPrompt||"").slice(0,2000),handoff:b.handoff!==false,ticketCategory:String(b.ticketCategory||"").slice(0,24),staffRole:String(b.staffRole||"").slice(0,24),welcomeMessage:String(b.welcomeMessage||"").slice(0,1000)};
   const r=await fetch(base.replace(/\/$/,"")+"/set/"+encodeURIComponent(key),{method:"POST",headers:{Authorization:"Bearer "+token,"Content-Type":"text/plain"},body:JSON.stringify(allowed)});const d=await r.json();if(!r.ok||d.error)return res.status(502).json({error:"storage_write_failed"});return res.status(200).json({ok:true,settings:allowed});
  }
  res.setHeader("Allow","GET, POST");return res.status(405).json({error:"method_not_allowed"});
 }catch(e){return res.status(500).json({error:"settings_request_failed"})}
};