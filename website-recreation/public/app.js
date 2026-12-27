import {features,modules,serverPages,categories} from './content.js';
import {esc,icon,header,footer,api,dialog,actionButton} from './ui.js';
import * as pages from './pages.js';
import {dashboardShell,overview,settingsPage,canEdit,serverMenu,searchResults} from './dashboard.js';

const root=document.getElementById('root');
const live=document.documentElement.dataset.live==='true';
const state={
  light:localStorage.getItem('retzef-theme')==='light',
  preview:!live && sessionStorage.getItem('retzef-preview')==='yes',
  config:{loginUrl:'https://1586767919935656091.botghost.app/login'},
  servers:[],filter:'All',commandQuery:'',commandOpen:'',category:'All',sort:'Most members',discoverQuery:'',
  ideaSort:'Most votes',ideas:[],listed:[],contactKind:'Idea',rankHidden:localStorage.getItem('retzef-rank-hidden')==='yes',
  slug:'',server:null,summary:{},settings:{},saved:{},tab:0,dirty:false,sidebar:false,modal:'',pending:null
};
let routeVersion=0, toastTimer;
const path=()=>location.pathname.replace(/\/+$/,'')||'/';
const isDashboard=()=>/^\/servers\/[^/]+$/.test(path());
const dashId=()=>path().split('/')[2];
const copy=x=>JSON.parse(JSON.stringify(x));
const showToast=message=>{
  document.querySelector('.toast')?.remove();
  const el=document.createElement('div');el.className='toast';el.setAttribute('role','status');el.textContent=message;
  root.querySelector('.bps')?.append(el);clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.remove(),3500);
};
function shell(content) {
  const p=path();
  root.innerHTML='<div class="bps bps--simple bps--'+(state.light?'light':'dark')+'" style="--acc:#3fc9df;--acc-btn:#3fc9df;--acc-ink:#111111;--acc-text:'+(state.light?'#087e90':'#3fc9df')+'">'+header(p,state.light,state.preview)+'<main class="bps-main"><div class="bps-page">'+content+'</div></main>'+footer()+'</div>';
}
function renderDashboard() {
  if(!state.server)return;
  const body=state.slug?settingsPage(state.server,state.slug,state.settings,state.tab):overview(state.server,state.summary);
  root.innerHTML='<div class="bps bps--simple bps--app bps--'+(state.light?'light':'dark')+'" style="--acc:#3fc9df;--acc-btn:#3fc9df;--acc-ink:#111111;--acc-text:'+(state.light?'#087e90':'#3fc9df')+'">'+
    dashboardShell(state.server,state.servers,state.slug,state.summary,body,state.light,state.sidebar)+'</div>';
}
function refreshDashboard(keepScroll=true) {
  const main=document.querySelector('.bpd-main'),side=document.querySelector('.bpd-list-col');
  const a=main?.scrollTop||0,b=side?.scrollTop||0;
  if(main) main.innerHTML='<button class="bpd-list-back" data-action="dash-back">'+icon('arrow-right')+' All settings</button>'+(state.slug?settingsPage(state.server,state.slug,state.settings,state.tab):overview(state.server,state.summary));
  updateSaveBar();
  if(keepScroll&&main)main.scrollTop=a;
  if(side)side.scrollTop=b;
}
function updateSaveBar() {
  const bar=document.getElementById('save-bar');
  if(bar)bar.hidden=!state.dirty;
}
function markDirty() {
  state.dirty=JSON.stringify(state.settings)!==JSON.stringify(state.saved);
  updateSaveBar();
}
function setField(key,value) {
  const match=key.match(/^part\.(\d+)\.(.+)$/);
  if(match){state.settings.parts ||= {};state.settings.parts[match[1]] ||= {};state.settings.parts[match[1]][match[2]]=value;}
  else state.settings[key]=value;
  markDirty();
}
function getField(key) {
  const match=key.match(/^part\.(\d+)\.(.+)$/);
  return match?state.settings.parts?.[match[1]]?.[match[2]]:state.settings[key];
}
function titleFor(p) {
  if(p==='/')return 'Retzef bot';
  const names={'/features':'Features','/commands':'Commands','/leaderboard':'Leaderboard','/leaderboard/me':'My rank','/discover':'Discover servers','/docs':'Docs','/docs/getting-started':'Docs','/status':'Status','/contact':'Contact','/ideas':'Ideas','/login':'Sign in','/account':'My account','/servers':'Pick a server','/music':'Music'};
  return (names[p]|| (p.startsWith('/features/')?'Features':p.startsWith('/servers/')?'Server dashboard':p.startsWith('/music/')?'Music player':'Page not found'))+' | Retzef bot';
}
async function loadRoute({scroll=true}={}) {
  const version=++routeVersion,p=path();
  if(live){
    const query=new URLSearchParams(location.search);
    if(p==='/' && (query.has('connected')||query.has('error'))){location.replace('/workspace.html'+location.search);return;}
    if(['/login','/servers','/account'].includes(p)||p.startsWith('/servers/')){location.replace('/workspace.html#servers');return;}
  }
  if(p==='/login'&&state.preview){history.replaceState({},'','/servers');return loadRoute({scroll});}
  document.title=titleFor(p);state.modal='';state.pending=null;state.sidebar=false;
  if(isDashboard()) {
    const server=state.servers.find(s=>s.id===dashId());
    if(!server){shell(pages.notFound());return;}
    state.server=server;state.slug=location.hash.slice(1);state.tab=0;state.dirty=false;
    if(state.slug && ![...modules,...serverPages].some(m=>m.slug===state.slug))state.slug='';
    try {
      const [sum,settings]=await Promise.all([
        api('/api/servers/'+server.id+'/summary'),
        state.slug&&canEdit(state.slug)?api('/api/servers/'+server.id+'/settings/'+state.slug):Promise.resolve({settings:{}})
      ]);
      if(version!==routeVersion)return;
      state.summary=sum.values;state.settings=settings.settings;state.saved=copy(state.settings);renderDashboard();
    }catch(e){shell(pages.notFound());showToast(e.message);}
    return;
  }
  state.server=null;state.slug='';state.dirty=false;
  let content;
  if(p==='/')content=pages.home();
  else if(p==='/features')content=pages.featurePage(state.filter);
  else if(p.startsWith('/features/'))content=pages.featureDetail(p.split('/')[2]);
  else if(p==='/commands')content=pages.commandPage(state.commandQuery,state.commandOpen);
  else if(p==='/discover') {
    if(!live)try{state.listed=(await api('/api/preview/listed')).servers;}catch{}
    if(version!==routeVersion)return;
    content=pages.discoverPage(state.category,state.sort,state.discoverQuery);
  }
  else if(p==='/leaderboard'||p==='/leaderboard/me')content=pages.leaderboardPage(state.preview,p.endsWith('/me'),state.rankHidden);
  else if(p==='/docs'||p==='/docs/getting-started')content=pages.docsPage();
  else if(p==='/status')content=pages.statusPage();
  else if(p==='/login')content=pages.loginPage(state.config.loginUrl);
  else if(p==='/account') {
    let messages=[];if(state.preview)try{messages=(await api('/api/preview/messages')).items;}catch{}
    content=pages.accountPage(state.preview,messages);
  }
  else if(p==='/servers')content=pages.serversPage(state.servers);
  else if(p==='/contact') {
    let messages=[];if(!live)try{messages=(await api('/api/preview/messages')).items;}catch{}
    content=pages.contactPage(state.contactKind,messages);
  }
  else if(p==='/ideas') {
    if(!live)try{state.ideas=(await api('/api/preview/ideas')).items;}catch{}
    if(version!==routeVersion)return;
    content=pages.ideasPage(state.ideas,state.ideaSort);
  }
  else if(p==='/music'||p.startsWith('/music/'))content=pages.musicPage(state.servers,p.split('/')[2]||'');
  else if(/^\/appeals\/review\/\d+$/.test(p))content=pages.appealsPage(p.split('/')[3]);
  else content=pages.notFound();
  if(version!==routeVersion)return;
  shell(content||pages.notFound());
  if(p==='/discover')updateDiscover();
  if(p==='/commands') {const q=document.getElementById('command-search');if(q)q.value=state.commandQuery;}
  if(p==='/discover') {const q=document.getElementById('server-search');if(q)q.value=state.discoverQuery;}
  if(scroll)window.scrollTo(0,0);
  if(location.hash && (p==='/docs'||p==='/docs/getting-started'))document.getElementById(location.hash.slice(1))?.scrollIntoView();
}
function closeModal() {
  root.querySelector('.dialog-backdrop')?.remove();state.modal='';
}
function openModal(kind) {
  closeModal();state.modal=kind;
  let html='';
  if(kind==='search')html=dialog('Find a setting','<label class="plain-field"><input id="dash-search-input" placeholder="Search settings" autocomplete="off"></label><div id="dash-search-results">'+searchResults('',state.server.id)+'</div>',actionButton('Close','close-modal'));
  if(kind==='idea')html=dialog('Post an idea','<form id="idea-form"><label class="plain-field"><b>Title</b><input name="title" required maxlength="120"></label><label class="plain-field"><b>Message</b><textarea name="message" required maxlength="2000"></textarea></label><p class="local-note">Ideas in this preview are saved locally.</p><div class="dialog-actions">'+actionButton('Cancel','close-modal')+'<button class="bps-btn bps-btn--acc" type="submit">Post an idea</button></div></form>');
  if(kind==='discard')html=dialog('Unsaved changes','<p>Discard your changes and continue?</p>',actionButton('Stay here','close-modal')+actionButton('Discard changes','discard-navigate','acc'));
  if(kind==='tags')html=dialog('Add a tag','<div class="tag-options">'+['{user}','{server}','{member_number_ordinal}'].map(t=>actionButton(t,'choose-tag','ghost','data-value="'+esc(t)+'"')).join(' ')+'</div>',actionButton('Close','close-modal'));
  root.querySelector('.bps')?.insertAdjacentHTML('beforeend',html);
  root.querySelector('.dialog-box input, .dialog-box button')?.focus();
}
function closeMenus(except='') {
  for(const [id,action] of [['account-menu','account-menu'],['server-menu','server-menu'],['mobile-menu','mobile-menu']]) {
    if(action===except)continue;
    const el=document.getElementById(id);if(el){el.hidden=true;if(id!=='mobile-menu')el.innerHTML='';}
    root.querySelectorAll('[data-action="'+action+'"]').forEach(b=>b.setAttribute('aria-expanded','false'));
  }
}
function toggleMenu(kind) {
  const id=kind==='account-menu'?'account-menu':kind==='server-menu'?'server-menu':'mobile-menu';
  const el=document.getElementById(id),button=root.querySelector('[data-action="'+kind+'"]');
  if(!el||!button)return;
  const wasOpen=!el.hidden;closeMenus(kind);el.hidden=wasOpen;button.setAttribute('aria-expanded',String(!wasOpen));
  if(wasOpen)return;
  if(kind==='account-menu')el.innerHTML='<div class="local-menu"><a href="/account">'+icon('user')+' My account</a><a href="/servers">'+icon('server')+' Your servers</a>'+
    (state.preview?'<button data-action="end-preview">Sign out of preview</button>':'<a href="/login">Sign in</a>')+'</div>';
  if(kind==='server-menu')el.innerHTML=serverMenu(state.server,state.servers);
}
function navigate(href,force=false) {
  const u=new URL(href,location.href);
  if(u.origin!==location.origin)return;
  if(live && (['/login','/servers','/account'].includes(u.pathname)||u.pathname.startsWith('/servers/'))){location.assign('/workspace.html#servers');return;}
  if(state.dirty&&!force){state.pending=u.pathname+u.search+u.hash;openModal('discard');return;}
  closeModal();history.pushState({},'',u.pathname+u.search+u.hash);
  loadRoute();
}
function updateDiscover() {
  const el=document.getElementById('discover-results');if(!el)return;
  const list=state.listed.filter(s=>(state.category==='All'||s.category===state.category)&&
    (s.name+' '+(s.description||'')).toLowerCase().includes(state.discoverQuery.toLowerCase()));
  if(!list.length){el.innerHTML=pages.discoverResults(state.discoverQuery,state.category);return;}
  el.innerHTML='<div class="bps-grid g3">'+list.map(s=>'<article class="bps-svcard"><div class="bps-sv-banner"></div><div class="bps-sv-content"><span class="bps-guild" style="background:'+esc(s.color)+'">'+esc(s.initials)+'</span><h3>'+esc(s.name)+'</h3><p>'+esc(s.description)+'</p>'+
    (/^https:\/\/(discord\.gg|discord\.com\/invite)\//i.test(s.invite||'')?'<a class="bps-btn bps-btn--acc" href="'+esc(s.invite)+'" target="_blank" rel="noopener noreferrer">Join</a>':'')+'</div></article>').join('')+'</div>';
}
async function saveSettings() {
  if(!state.server||!state.slug||!state.dirty)return;
  try {
    const r=await api('/api/servers/'+state.server.id+'/settings/'+state.slug,{method:'PUT',body:JSON.stringify(state.settings)});
    state.settings=r.settings;state.saved=copy(r.settings);state.dirty=false;
    state.summary[state.slug]=r.settings;
    const mainScroll=document.querySelector('.bpd-main')?.scrollTop||0,sideScroll=document.querySelector('.bpd-list-nav')?.scrollTop||0;
    renderDashboard();
    document.querySelector('.bpd-main').scrollTop=mainScroll;
    document.querySelector('.bpd-list-nav').scrollTop=sideScroll;
    showToast('Changes saved to the local preview.');
  }catch(e){showToast(e.message);}
}
root.addEventListener('click',async e=>{
  const action=e.target.closest('[data-action]');
  if(action) {
    const a=action.dataset.action,v=action.dataset.value;
    if(a==='backdrop'&&e.target!==action)return;
    if(action.tagName==='BUTTON')e.preventDefault();
    switch(a) {
      case 'theme': state.light=!state.light;localStorage.setItem('retzef-theme',state.light?'light':'dark');if(isDashboard())renderDashboard();else await loadRoute({scroll:false});break;
      case 'account-menu':case 'server-menu':case 'mobile-menu':toggleMenu(a);break;
      case 'feature-filter':state.filter=v;shell(pages.featurePage(v));break;
      case 'command-toggle':state.commandOpen=state.commandOpen===v?'':v;document.getElementById('command-results').innerHTML=pages.commandList(state.commandQuery,state.commandOpen);break;
      case 'discover-category':state.category=v;shell(pages.discoverPage(v,state.sort,state.discoverQuery));document.getElementById('server-search').value=state.discoverQuery;updateDiscover();break;
      case 'discover-sort':state.sort=v;shell(pages.discoverPage(state.category,v,state.discoverQuery));document.getElementById('server-search').value=state.discoverQuery;updateDiscover();break;
      case 'toggle-rank':state.rankHidden=!state.rankHidden;localStorage.setItem('retzef-rank-hidden',state.rankHidden?'yes':'no');shell(pages.leaderboardPage(state.preview,path().endsWith('/me'),state.rankHidden));break;
      case 'start-preview':state.preview=true;sessionStorage.setItem('retzef-preview','yes');navigate('/servers');break;
      case 'end-preview':state.preview=false;sessionStorage.removeItem('retzef-preview');navigate('/login');break;
      case 'contact-kind':state.contactKind=v;root.querySelectorAll('[data-action="contact-kind"]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.value===v)));break;
      case 'post-idea':if(live){showToast('Ideas are unavailable on this site.');break;}openModal('idea');break;
      case 'idea-sort':state.ideaSort=v;shell(pages.ideasPage(state.ideas,v));break;
      case 'vote-idea':
        if(live){showToast('Ideas are unavailable on this site.');break;}
        try{await api('/api/preview/ideas',{method:'PATCH',body:JSON.stringify({id:v})});state.ideas=(await api('/api/preview/ideas')).items;shell(pages.ideasPage(state.ideas,state.ideaSort));}catch(err){showToast(err.message);}break;
      case 'dash-search':openModal('search');break;
      case 'dash-back':state.sidebar=true;document.querySelector('.bpd-list')?.setAttribute('data-at','list');break;
      case 'setting-toggle':setField(action.dataset.field,!getField(action.dataset.field));refreshDashboard();break;
      case 'settings-tab':state.tab=Number(v);refreshDashboard(false);document.querySelector('.bpd-main').scrollTop=0;break;
      case 'first-setting':state.tab=0;refreshDashboard(false);document.querySelector('.bpd-control select')?.focus();document.querySelector('.bpd-control select')?.scrollIntoView({block:'center'});break;
      case 'reset-settings':state.settings=copy(state.saved);state.dirty=false;refreshDashboard();break;
      case 'save-settings':await saveSettings();break;
      case 'insert-tag':if(v===' 👋'){const area=root.querySelector('textarea[data-field]');if(area){area.value+=v;area.dispatchEvent(new Event('input',{bubbles:true}));}}else openModal('tags');break;
      case 'choose-tag':{const area=root.querySelector('textarea[data-field]');if(area){area.value+=v;area.dispatchEvent(new Event('input',{bubbles:true}));}closeModal();break;}
      case 'close-modal':case 'backdrop':closeModal();break;
      case 'discard-navigate':{const dest=state.pending;state.dirty=false;closeModal();if(dest)navigate(dest,true);break;}
    }
    return;
  }
  const a=e.target.closest('a[href]');
  if(a && !a.target && !e.ctrlKey&&!e.metaKey&&!e.shiftKey&&e.button===0) {
    const u=new URL(a.href,location.href);
    if(live && (u.pathname.endsWith('.html')||u.pathname.startsWith('/api/')))return;
    if(u.origin===location.origin && !a.hasAttribute('download')) {
      if(u.pathname===path() && u.hash && !isDashboard())return;
      e.preventDefault();navigate(u.href);return;
    }
  }
  if(!e.target.closest('.local-menu-wrap,.bps-nav'))closeMenus();
});
root.addEventListener('input',e=>{
  const el=e.target;
  if(el.id==='command-search'){state.commandQuery=el.value;document.getElementById('command-results').innerHTML=pages.commandList(el.value,state.commandOpen);}
  if(el.id==='server-search'){state.discoverQuery=el.value;updateDiscover();}
  if(el.id==='docs-search'){
    document.getElementById('doc-nav-results').innerHTML=!el.value||'getting started'.includes(el.value.toLowerCase())?'<h6>Getting started</h6><a href="/docs/getting-started" aria-current="page">Getting started</a>':'<p class="local-note">No matching pages.</p>';
  }
  if(el.id==='dash-search-input')document.getElementById('dash-search-results').innerHTML=searchResults(el.value,state.server.id);
  if(el.name==='message'&&el.closest('#contact-form'))document.getElementById('message-count').textContent=(2000-el.value.length).toLocaleString()+' characters left';
  if(el.dataset.field && el.tagName!=='SELECT'){
    setField(el.dataset.field,el.type==='number'?Number(el.value):el.value);
    const preview=document.getElementById('message-preview');
    if(preview && el.tagName==='TEXTAREA')preview.textContent=el.value.replaceAll('{user}','@Tom').replaceAll('{server}',state.server.name).replaceAll('{member_number_ordinal}','1,204th').replaceAll('**','');
  }
});
root.addEventListener('change',e=>{
  const el=e.target;if(!el.dataset.field||el.tagName!=='SELECT')return;
  setField(el.dataset.field,el.value==='Pick a text channel'?'':el.value);
});
root.addEventListener('submit',async e=>{
  const form=e.target;if(!['idea-form','contact-form'].includes(form.id))return;e.preventDefault();
  if(live){showToast('This form is currently unavailable.');return;}
  const fd=new FormData(form),idea=form.id==='idea-form';
  const title=String(fd.get(idea?'title':'field0')||''),message=String(fd.get('message')||'');
  try {
    await api('/api/preview/'+(idea?'ideas':'messages'),{method:'POST',body:JSON.stringify({title,message})});
    if(idea){closeModal();state.ideas=(await api('/api/preview/ideas')).items;shell(pages.ideasPage(state.ideas,state.ideaSort));}
    else {form.reset();await loadRoute({scroll:false});}
    showToast('Saved to the local preview.');
  }catch(err){showToast(err.message);}
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){closeModal();closeMenus();}
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&isDashboard()){e.preventDefault();openModal('search');}
  if(e.key==='/'&&path()==='/commands'&&!['INPUT','TEXTAREA'].includes(document.activeElement?.tagName)){e.preventDefault();document.getElementById('command-search')?.focus();}
});
window.addEventListener('popstate',()=>loadRoute());
window.addEventListener('hashchange',()=>{if(isDashboard())loadRoute();});
window.addEventListener('beforeunload',e=>{if(state.dirty){e.preventDefault();e.returnValue='';}});
try {
  if(!live){
    const [config,servers]=await Promise.all([api('/api/config'),api('/api/servers')]);
    state.config=config;state.servers=servers.servers;
  }
}catch{}
await loadRoute();
