import http from 'node:http';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { modules } from './public/content.js';

const root = path.dirname(fileURLToPath(import.meta.url));
const publicDir = path.join(root, 'public');
const seeds = [
  {id:'1001', name:'Gta', initials:'G', color:'#397786'},
  {id:'1002', name:'קבוצת רצף', initials:'רצף', color:'#5543b8'}
];
const editable = new Set(modules.filter(m=>m.tabs.length && !['honeypot','verification','moderation'].includes(m.slug)).map(m=>m.slug).concat('commands'));
const allowed = new Set(['enabled','channel','message','imageCard','directMessage','roles','timing','delay','join','leave','boost','leaveMessage','boostMessage','leaveChannel','boostChannel','xpMin','xpMax','cooldown','voice','mode','title','description','leaderboard','trusted','listed','musicPanel','invite','category','postChannel','logChannel','question','count','interval','color','send','sendDashboard']);
const types = {'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.webp':'image/webp','.ttf':'font/ttf','.txt':'text/plain; charset=utf-8','.json':'application/json'};
function initialSettings(slug) {
  if (slug==='welcomer') return {enabled:true,join:true,leave:false,boost:false,channel:'',message:'Hey {user}, welcome to **{server}**! You are our **{member_number_ordinal}** member.',imageCard:false,directMessage:false,roles:'',timing:'Straight away',delay:5};
  if (slug==='website') return {leaderboard:false,trusted:false,listed:false,musicPanel:true,description:'',invite:'',category:'Community'};
  if (slug==='commands') return {send:true,sendDashboard:true};
  if (slug==='leveling') return {enabled:false,xpMin:15,xpMax:25,cooldown:60,voice:false,message:'GG {user}! You reached level {level}.'};
  return {enabled:['reactionroles','starboard'].includes(slug),channel:'',message:'',mode:'Buttons',count:1,interval:60};
}
export function createAppServer({dataFile=path.join(root,'data','preview.json'), loginUrl=process.env.RETZEF_LOGIN_URL || 'https://1586767919935656091.botghost.app/login'}={}) {
  let statePromise;
  let writes=Promise.resolve();
  async function getState() {
    statePromise ||= fs.readFile(dataFile,'utf8').then(JSON.parse).catch(()=>({settings:{},messages:[]}));
    return statePromise;
  }
  function send(res,code,value) {
    res.writeHead(code,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'});
    res.end(JSON.stringify(value));
  }
  return http.createServer(async(req,res)=>{
    try {
      const url=new URL(req.url,'http://localhost');
      const p=url.pathname;
      if (p==='/api/config' && req.method==='GET') return send(res,200,{loginUrl,preview:true});
      if (p==='/api/panel/me/brief' && req.method==='GET') return send(res,200,{user:null,preview:true});
      if (p==='/api/servers' && req.method==='GET') return send(res,200,{servers:seeds,preview:true});
      if (p==='/api/preview/listed' && req.method==='GET') {
        const db=await getState();
        const listed=seeds.flatMap(s=>{const w=db.settings[s.id+'/website'];return w?.listed?[{...s,description:w.description,invite:w.invite,category:w.category}]:[];});
        return send(res,200,{servers:listed,preview:true});
      }
      if (p==='/api/preview/ideas' || p==='/api/preview/messages') {
        const db=await getState(), kind=p.endsWith('ideas')?'ideas':'messages';
        db[kind] ||= [];
        if (req.method==='GET') return send(res,200,{items:db[kind],preview:true});
        if (req.method==='POST') {
          let body='';
          for await (const chunk of req) {body+=chunk;if(body.length>10000)return send(res,413,{error:'Request too large'});}
          let input;try{input=JSON.parse(body);}catch{return send(res,400,{error:'Invalid JSON'});}
          if (!input || typeof input.title!=='string' || typeof input.message!=='string' || !input.title.trim() || !input.message.trim()) return send(res,400,{error:'Title and message are required'});
          const item={id:Date.now().toString(36),title:input.title.trim().slice(0,120),message:input.message.trim().slice(0,2000),time:Date.now(),votes:0,voted:false};
          db[kind].push(item);
          const snapshot=JSON.stringify(db,null,2);
          writes=writes.then(async()=>{await fs.mkdir(path.dirname(dataFile),{recursive:true});await fs.writeFile(dataFile,snapshot);});
          await writes;
          return send(res,201,{item,preview:true});
        }
        if (req.method==='PATCH' && kind==='ideas') {
          let body='';for await(const chunk of req){body+=chunk;if(body.length>1000)return send(res,413,{error:'Request too large'});}
          let input;try{input=JSON.parse(body);}catch{return send(res,400,{error:'Invalid JSON'});}
          const item=db.ideas.find(i=>i.id===input.id);
          if(!item)return send(res,404,{error:'Idea not found'});
          item.voted=!item.voted;item.votes+=item.voted?1:-1;
          const snapshot=JSON.stringify(db,null,2);
          writes=writes.then(async()=>{await fs.mkdir(path.dirname(dataFile),{recursive:true});await fs.writeFile(dataFile,snapshot);});
          await writes;
          return send(res,200,{item,preview:true});
        }
        return send(res,405,{error:'Method not supported'});
      }
      const summary=p.match(/^\/api\/servers\/([^/]+)\/summary$/);
      if (summary && req.method==='GET') {
        if (!seeds.some(s=>s.id===summary[1])) return send(res,404,{error:'Server not found'});
        const db=await getState(), values={};
        for (const m of modules) if (editable.has(m.slug)) values[m.slug]=db.settings[summary[1]+'/'+m.slug] || initialSettings(m.slug);
        return send(res,200,{values,preview:true});
      }
      const match=p.match(/^\/api\/servers\/([^/]+)\/settings\/([^/]+)$/);
      if (match) {
        const [,id,slug]=match;
        if (!seeds.some(s=>s.id===id)) return send(res,404,{error:'Server not found'});
        if (!editable.has(slug) && slug!=='website') return send(res,404,{error:'Settings unavailable in preview'});
        const db=await getState(), key=id+'/'+slug;
        if (req.method==='GET') return send(res,200,{settings:db.settings[key] || initialSettings(slug),preview:true});
        if (req.method==='PUT') {
          let body='';
          for await (const chunk of req) {
            body+=chunk;
            if (body.length>50000) return send(res,413,{error:'Request too large'});
          }
          let input;
          try { input=JSON.parse(body); } catch { return send(res,400,{error:'Invalid JSON'}); }
          if (!input || typeof input!=='object' || Array.isArray(input)) return send(res,400,{error:'Invalid settings'});
          const clean={...initialSettings(slug)};
          for (const [k,v] of Object.entries(input)) if (allowed.has(k) && ['string','number','boolean'].includes(typeof v)) clean[k]=typeof v==='string'?v.slice(0,4000):v;
          if (input.parts && typeof input.parts==='object' && !Array.isArray(input.parts)) {
            clean.parts={};
            for (const [index,part] of Object.entries(input.parts)) {
              if (!/^\d{1,2}$/.test(index) || !part || typeof part!=='object') continue;
              clean.parts[index]={};
              for (const [k,v] of Object.entries(part)) if(allowed.has(k) && ['string','number','boolean'].includes(typeof v)) clean.parts[index][k]=typeof v==='string'?v.slice(0,4000):v;
            }
          }
          db.settings[key]=clean;
          const snapshot=JSON.stringify(db,null,2);
          writes=writes.then(async()=>{await fs.mkdir(path.dirname(dataFile),{recursive:true});await fs.writeFile(dataFile,snapshot);});
          await writes;
          return send(res,200,{settings:clean,preview:true});
        }
        return send(res,405,{error:'Method not supported'});
      }
      if (p.startsWith('/api/')) return send(res,404,{error:'Route not found'});
      if (req.method!=='GET' && req.method!=='HEAD') return send(res,405,{error:'Method not supported'});
      const relative=decodeURIComponent(p).replace(/^\/+/, '');
      let file=path.resolve(publicDir,relative || 'index.html');
      if (!file.startsWith(publicDir+path.sep)) return send(res,404,{error:'Not found'});
      let ext=path.extname(file);
      if (!ext) {file=path.join(publicDir,'index.html');ext='.html';}
      let content;
      try {content=await fs.readFile(file);} catch {return send(res,404,{error:'Not found'});}
      res.writeHead(200,{'Content-Type':types[ext] || 'application/octet-stream'});
      res.end(req.method==='HEAD'?undefined:content);
    } catch (error) {
      console.error(error);
      if (!res.headersSent) send(res,500,{error:'Unable to complete request'});
      else res.end();
    }
  });
}
if (process.argv[1] && path.resolve(process.argv[1])===fileURLToPath(import.meta.url)) {
  const port=Number(process.env.PORT || 3000);
  createAppServer().listen(port,'127.0.0.1',()=>console.log('Retzef bot site: http://127.0.0.1:'+port));
}
