import { icons } from './icons.js';
import { invite, description } from './content.js';
export const esc = value => String(value ?? '').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export const icon = name => icons[name] || (name==='chart-line'?'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3v18h19M6 15l5-6 4 3 6-7"/></svg>':icons['circle-info']);
export const avatar = (cls='') => '<img class="bps-av '+cls+'" src="/retzef.webp" alt="">';
export const btn = (label,href,kind='ghost',symbol='',size='') => '<a class="bps-btn bps-btn--'+kind+(size?' bps-btn--'+size:'')+'" href="'+esc(href)+'"'+(href.startsWith('https:')?' target="_blank" rel="noopener noreferrer"':'')+'>'+(symbol&&symbol!=='arrow-right'?icon(symbol):'')+esc(label)+(symbol==='arrow-right'?icon(symbol):'')+'</a>';
export const addButton = (size='lg') => btn('Add to Discord',invite,'acc','discord',size);
export const search = (placeholder,id,shortcut=false) => '<label class="bps-search">'+icon('magnifying-glass')+'<span class="bps-sr">'+esc(placeholder)+'</span><input id="'+id+'" type="search" placeholder="'+esc(placeholder)+'" autocomplete="off">'+(shortcut?'<kbd>/</kbd>':'')+'</label>';
export const pageHead = (title,lead,extra='') => '<header class="bps-ph"><span class="bps-ph-glow"></span><h1 class="bps-page-h">'+esc(title)+'</h1><p class="bps-lead">'+esc(lead)+'</p>'+extra+'</header>';
export const wrapBody = html => '<div class="bps-wrap bps-body">'+html+'</div>';
export const navLinks = [['Features','/features','table-cells'],['Commands','/commands','terminal'],['Discover','/discover','compass'],['Docs','/docs','book']];
export function header(path,light,preview) {
  const link = ([label,href]) => '<a class="bps-link" href="'+href+'"'+(path===href||path.startsWith(href+'/')?' aria-current="page"':'')+'>'+label+'</a>';
  const mobileLinks=[['Home','/','house'],...navLinks,['Status','/status','user-check'],['Contact','/contact','envelope'],['Ideas','/ideas','lightbulb'],['Music','/music','music'],['My account','/account','user'],['Dashboard','/login','sliders']];
  const mobileLink=([label,href,symbol])=>'<a href="'+href+'"'+(path===href?' aria-current="page"':'')+'>'+icon(symbol)+' '+label+'</a>';
  return '<header class="bps-nav"><div class="bps-wrap"><a class="bps-logo" href="/" aria-label="Retzef bot home">'+avatar()+'<span>Retzef bot</span></a>'+
    '<nav class="bps-links" aria-label="Retzef bot’s pages">'+navLinks.map(link).join('')+'</nav><span class="bps-sp"></span>'+
    '<div class="bps-nav-act">'+btn('Dashboard','/login','ghost','sliders','sm')+
      (preview?'<div class="local-menu-wrap"><button class="bps-me-btn" data-action="account-menu" aria-label="Open account menu" aria-expanded="false">D</button><div id="account-menu" hidden></div></div>':btn('Sign in','/login','ghost','user','sm'))+'</div>'+
    '<button class="bps-btn bps-btn--sm bps-mode" data-action="theme" aria-label="Switch to '+(light?'dark':'light')+' mode" title="'+(light?'Dark':'Light')+' mode">'+icon('sun')+'</button>'+
    (preview?'<a class="bps-btn bps-btn--acc bps-btn--sm" href="/servers">'+icon('server')+'<span class="bps-add-long">Your servers</span><span class="bps-add-short">Servers</span></a>':
      '<a class="bps-btn bps-btn--acc bps-btn--sm" href="'+esc(invite)+'" target="_blank" rel="noopener noreferrer">'+icon('discord')+'<span class="bps-add-long">Add to Discord</span><span class="bps-add-short">Add</span></a>')+
    '<button class="bps-btn bps-btn--sm bps-burger" data-action="mobile-menu" aria-label="Menu" aria-expanded="false">'+icon('bars')+'</button></div>'+
    '<nav class="bps-mnav" id="mobile-menu" aria-label="Mobile navigation" hidden>'+mobileLinks.map(mobileLink).join('')+
    (preview?btn('Your servers','/servers','acc'):btn('Add to Discord',invite,'acc','discord'))+'</nav></header>';
}
export function footer() {
  return '<footer class="bps-foot"><div class="bps-wrap"><div class="bps-foot-grid"><div class="bps-foot-brand"><a class="bps-logo" href="/">'+avatar()+'<span>Retzef bot</span></a><p>'+description+'</p></div>'+
    '<div class="bps-foot-col"><h5>Retzef bot</h5>'+[['Features','/features'],['Commands','/commands'],['Discover servers','/discover'],['Music','/music']].map(([n,h])=>'<a href="'+h+'">'+n+'</a>').join('')+'</div>'+
    '<div class="bps-foot-col"><h5>Help</h5>'+[['Docs','/docs'],['Contact us','/contact'],['Suggest an idea','/ideas'],['Status','/status']].map(([n,h])=>'<a href="'+h+'">'+n+'</a>').join('')+'</div></div>'+
    '<div class="bps-foot-bar"><span>© 2026 Retzef bot . Not made by or with Discord.</span></div></div></footer>';
}
export function tile(f) {
  const linked=['welcomer','moderation','leveling'].includes(f.slug);
  const tag=linked?'a':'div';
  return '<'+tag+' class="bps-ftile"'+(linked?' href="/features/'+f.slug+'"':'')+'><span class="bps-tile">'+icon(f.icon)+'</span><h4>'+esc(f.name)+'</h4><p>'+esc(f.desc)+'</p>'+(linked?'<span class="more">Learn more '+icon('arrow-right')+'</span>':'')+'</'+tag+'>';
}
export function dcPreview(feature=null) {
  const time=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  const botName='<div class="bps-dm-name"><b>Retzef bot</b><span class="bps-app">APP</span><small>Today at '+time+'</small></div>';
  const bot = body => '<div class="bps-dm">'+avatar('bps-dm-av')+'<div class="bps-dm-main">'+botName+body+'</div></div>';
  const person = text => '<div class="bps-dm"><span class="bps-person">Y</span><div class="bps-dm-main"><div class="bps-dm-name"><b>You</b><small>Today at '+time+'</small></div><p>'+esc(text)+'</p></div></div>';
  const embed = (title,lines) => '<div class="bps-emb"><b>'+esc(title)+'</b>'+lines.map(l=>'<div>'+esc(l)+'</div>').join('')+'</div>';
  let body,channel=feature?.channel || 'general';
  if (!feature) body=person('/send')+bot(embed('/send',['Direct Message a user or send a message (administrator)']))+person('/send-dashboard')+bot(embed('/send-dashboard',['Dashboard for Direct message and send']));
  else if (feature.embed) body=bot(embed(feature.embed[0],feature.embed.slice(1))+'<div class="bps-dbs"><span class="bps-db">Undo</span><span class="bps-db">History</span></div>');
  else body=bot('<p>'+ (feature.slug==='welcomer'?'Hey <span class="bps-mn">@New member</span>, welcome to your server! You are our newest member.':esc(feature.message))+'</p>');
  return '<div class="bps-dc"><div class="bps-dc-top">'+icon('hashtag')+' '+channel+'</div><div class="bps-dc-body">'+body+'</div></div>';
}
export function ticks(items) {
  return '<ul class="bps-ticks">'+items.map(x=>'<li>'+icon('check')+'<span>'+esc(x)+'</span></li>').join('')+'</ul>';
}
export function dialog(title,body,actions='') {
  return '<div class="dialog-backdrop" data-action="backdrop"><section class="dialog-box" role="dialog" aria-modal="true" aria-label="'+esc(title)+'"><h2>'+esc(title)+'</h2>'+body+(actions?'<div class="dialog-actions">'+actions+'</div>':'')+'</section></div>';
}
export function actionButton(label,action,kind='ghost',extra='') {
  return '<button class="bps-btn bps-btn--'+kind+'" data-action="'+action+'" '+extra+'>'+esc(label)+'</button>';
}
export async function api(url,options={}) {
  const res=await fetch(url,{...options,headers:{'Content-Type':'application/json',...options.headers}});
  const data=await res.json();
  if(!res.ok) throw new Error(data.error || 'Unable to load this page');
  return data;
}
