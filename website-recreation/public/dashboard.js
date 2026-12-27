import {modules,serverPages,commands,categories} from './content.js';
import {esc,icon,avatar,btn,actionButton} from './ui.js';
export const unavailable=new Set(['honeypot','verification','moderation','access','roles','mod-cases','blocked-members','appeals']);
export const canEdit = slug => slug==='website'||slug==='commands'||(modules.some(m=>m.slug===slug&&m.tabs.length)&&!unavailable.has(slug));
const glyphs=['house',...modules.map(m=>m.icon)];
const switcher=(key,on,label)=>'<button type="button" class="bpd-switch'+(on?' on':'')+'" role="switch" aria-checked="'+!!on+'" aria-label="'+esc(label)+'" data-action="setting-toggle" data-field="'+key+'"><span></span></button>';
const guild=(s,size=36)=>'<span class="bps-guild" style="width:'+size+'px;height:'+size+'px;background:'+esc(s.color)+'">'+esc(s.initials)+'</span>';
const dashUrl=(id,slug='')=>slug==='music-player'?'/music/'+id:slug==='contact'?'/contact?server='+id:slug==='appeals'?'/appeals/review/'+id:'/servers/'+id+(slug?'#'+slug:'');
function navRow(s,slug,name,ico,active,summary,child=false) {
  const state=summary?.[slug], m=modules.find(x=>x.slug===slug);
  const missing=m?.needed && !state?.channel;
  return '<a class="bpd-lrow'+(active?' active':'')+(child?' child':'')+'" href="'+dashUrl(s.id,slug)+'"'+(active?' aria-current="page"':'')+'><span class="bpd-lrow-ic" style="--mc:'+(m?.color||'#3fc9df')+'">'+icon(ico)+'</span><span>'+esc(name)+'</span>'+
    (missing?'<i class="bpd-dot warn"></i>':state?.enabled&&slug!=='welcomer'?'<small class="on-text">On</small>':'')+icon('chevron-right')+'</a>';
}
export function dashboardShell(s,servers,slug,summary,body,light,sidebar=false) {
  const children=new Set(['open-tickets','modmail-inbox','blocked-members','member-notes','poll-list','qotd-review','mod-cases']);
  return '<div class="bpd-app bpd-app--list"><a class="bpd-skip" href="#bpd-main">Skip to the page</a><header class="bpd-bar"><a class="bpd-brand" href="/">'+avatar()+'<span>Retzef bot</span></a><span class="bpd-bar-sp"></span>'+
    '<button class="bpd-iconbtn dash-mobile-search" data-action="dash-search" aria-label="Find a setting">'+icon('magnifying-glass')+'</button>'+
    '<button class="bpd-iconbtn" data-action="theme" aria-label="Switch to '+(light?'dark':'light')+' mode">'+icon('sun')+'</button>'+
    '<div class="local-menu-wrap"><button class="bpd-user-btn" data-action="account-menu" aria-label="Open account menu">D <b>Demo account</b> '+icon('chevron-down')+'</button><div id="account-menu" hidden></div></div></header>'+
    '<div class="bpd-list" data-at="'+(sidebar?'list':'page')+'"><aside class="bpd-list-col"><div class="bpd-list-head"><div class="local-menu-wrap"><button class="bpd-sv-btn" data-action="server-menu" aria-expanded="false">'+guild(s)+'<span class="bpd-sv-name"><b>'+esc(s.name)+'</b><small>You own this server</small></span>'+icon('chevron-down')+'</button><div id="server-menu" hidden></div></div>'+
    '<button class="bpd-findbtn" data-action="dash-search">'+icon('magnifying-glass')+' <span>Find a setting</span><kbd>Ctrl K</kbd></button></div>'+
    '<nav class="bpd-list-nav" aria-label="Dashboard pages"><div class="bpd-lgroup"><div class="bpd-lgroup-rows">'+navRow(s,'','Overview','house',!slug,summary)+'</div></div>'+
    '<div class="bpd-lgroup"><p class="bpd-lgroup-h">Modules</p><div class="bpd-lgroup-rows">'+modules.map(m=>navRow(s,m.slug,m.name,m.icon,slug===m.slug,summary,children.has(m.slug))).join('')+'</div></div>'+
    '<div class="bpd-lgroup"><p class="bpd-lgroup-h">Server</p><div class="bpd-lgroup-rows">'+serverPages.map(m=>navRow(s,m.slug,m.name,m.icon,slug===m.slug,summary)).join('')+'</div></div></nav>'+
    '<div class="bpd-list-foot"><a href="/">'+icon('house')+' Retzef bot’s website</a></div></aside>'+
    '<main class="bpd-main bpd-list-main" id="bpd-main"><button class="bpd-list-back" data-action="dash-back">'+icon('arrow-right')+' All settings</button>'+body+'</main></div></div>';
}
export function serverMenu(s,servers) {
  return '<div class="local-menu">'+servers.map(x=>'<a href="'+dashUrl(x.id)+'">'+guild(x,28)+' '+esc(x.name)+(x.id===s.id?' '+icon('check'):'')+'</a>').join('')+'<a href="/servers">'+icon('server')+' All servers</a></div>';
}
export function overview(s,summary={}) {
  const on=Object.values(summary).filter(x=>x.enabled).length;
  const todo=modules.filter(m=>m.needed&&!summary[m.slug]?.channel).length;
  const cards=modules.filter(m=>m.tabs.length).map(m=>{
    const state=summary[m.slug], missing=m.needed&&!state?.channel, total=m.needed||1, filled=missing?0:total;
    return '<article class="bpd-mc" style="--mc:'+m.color+';--mc-ink:#fff"><div class="bpd-mc-top"><span class="bpd-mc-tile">'+icon(m.icon)+'</span><div class="bpd-mc-words"><h3>'+esc(m.name)+'</h3><p>'+esc(m.desc)+'</p></div></div>'+
      '<div class="bpd-mc-prog"><span class="bpd-mc-segs">'+Array.from({length:total},()=>'<i style="--fill:'+(filled?'var(--mc)':'var(--ring)')+'"></i>').join('')+'</span><small>'+filled+' of '+total+' set</small></div>'+
      '<div class="bpd-mc-foot"><span class="bpd-mc-state '+(missing?'warn':'ok')+'">'+icon(missing?'triangle-exclamation':'check')+' '+esc(missing?m.missing:'All set')+'</span>'+btn(missing?'Fill in':'Open',dashUrl(s.id,m.slug),'ghost','arrow-right','sm')+'</div></article>';
  }).join('');
  return '<div class="bpd-page bpd-page--overview"><header class="bpd-ovh">'+guild(s,64)+'<div class="bpd-ovh-words"><h1>'+esc(s.name)+'</h1><p>You own this server.</p><div class="bpd-ovh-chips"><span class="bps-chip ok">'+icon('check')+' '+on+' on</span><span class="bps-chip warn">'+icon('triangle-exclamation')+' '+todo+' to fill in</span></div></div></header>'+
    '<div class="bpd-ov"><div class="bpd-ov-grid"><div class="bpd-ov-main"><section class="bpd-ov-group"><div class="bpd-ov-head"><h2>Modules</h2></div><div class="bpd-mcs">'+cards+'</div></section></div>'+
    '<aside class="bpd-ov-aside"><section><div class="bpd-ov-head"><h2>Server</h2></div><div class="bpd-ov-links">'+[['Commands','commands','terminal','2 commands','All on'],['Ban appeals','appeals','gavel','None waiting','']].map(([n,slug,ic,sub,status])=>'<a href="'+dashUrl(s.id,slug)+'"><span class="bpd-lrow-ic">'+icon(ic)+'</span><span><b>'+n+'</b><small>'+sub+'</small></span><em>'+status+'</em>'+icon('chevron-right')+'</a>').join('')+'</div></section>'+
    '<section><div class="bpd-ov-head"><h2>Recent changes</h2></div><div class="bpd-ov-links recent">'+icon('clock-rotate-left')+' No changes in the last 90 days. When someone saves a setting, you will see it here with their name.</div></section></aside></div></div></div>';
}
function field(key,label,help='',type='text',value='',options=[]) {
  let ctl;
  if(type==='toggle') return '<div class="bpd-opt bpd-full'+(value?' is-on':'')+'"><div class="bpd-opt-row"><div><b>'+esc(label)+'</b><small>'+esc(help)+'</small></div>'+switcher(key,value,label)+'</div></div>';
  if(type==='select') ctl='<select data-field="'+key+'" aria-label="'+esc(label)+'">'+options.map(o=>'<option'+(String(value)===String(o)?' selected':'')+' value="'+esc(o)+'">'+esc(o)+'</option>').join('')+'</select>';
  else if(type==='message') ctl='<textarea data-field="'+key+'" aria-label="'+esc(label)+'">'+esc(value)+'</textarea>';
  else ctl='<input type="'+(type==='number'?'number':'text')+'" data-field="'+key+'" aria-label="'+esc(label)+'" value="'+esc(value)+'">';
  return '<div class="bpd-field bpd-full"><label class="bpd-label">'+esc(label)+'</label><div class="bpd-control">'+ctl+'</div>'+(help?'<small class="bpd-help">'+esc(help)+'</small>':'')+'</div>';
}
const channelOptions=['Pick a text channel','general','welcome','announcements','mod-log','bot-commands'];
function channel(key,label,value,help='') {
  return field(key,label,help,'select',value||channelOptions[0],channelOptions);
}
function section(title,help,fields,ic='circle-info') {
  return '<section class="bpd-sec bpd-wide bpd-sec--look"><div class="bpd-sec-row"><span class="bpd-sec-ic">'+icon(ic)+'</span><div class="bpd-sec-words"><h2 class="bpd-sec-title">'+esc(title)+'</h2><p class="bpd-sec-text">'+esc(help)+'</p></div></div><div class="bpd-sec-body"><div class="bpd-fields c2">'+fields+'</div></div></section>';
}
function welcomeForm(v,tab,s) {
  const channelKey=['channel','leaveChannel','boostChannel'][tab], messageKey=['message','leaveMessage','boostMessage'][tab];
  const label=['Welcome','Goodbye','Boost'][tab], msg=v[messageKey]||'';
  const msgField='<div class="bpd-field bpd-full"><label class="bpd-label">'+label+' message</label><small class="bpd-help">{user} mentions them. {member_number_ordinal} says which member they are.</small>'+
    '<div class="message-grid"><div class="bpd-control"><textarea data-field="'+messageKey+'" aria-label="'+label+' message">'+esc(msg)+'</textarea><div class="message-tools"><button class="bps-btn bps-btn--ghost bps-btn--sm" data-action="insert-tag" data-value="{user}">+ Add a tag</button> <button class="bps-btn bps-btn--ghost bps-btn--sm" data-action="insert-tag" data-value=" 👋">Emoji</button></div></div>'+
    '<div class="local-preview">'+avatar()+' <b>Retzef bot</b> <span class="bps-app">APP</span><p id="message-preview">'+esc(msg.replaceAll('{user}','@Tom').replaceAll('{server}',s.name).replaceAll('{member_number_ordinal}','1,204th').replaceAll('**',''))+'</p></div></div></div>';
  return section(['Everyone else','Members who leave','Server boosts'][tab],['The welcome most new members get.','Messages sent when someone leaves.','Thank members when they boost your server.'][tab],
    field(tab===0?'join':tab===1?'leave':'boost','Send a '+label.toLowerCase()+' message','When someone '+['joins','leaves','boosts the server'][tab]+'.','toggle',tab===0?v.join:v[tab===1?'leave':'boost'])+
    channel(channelKey,label+' channel',v[channelKey]||'','Where the message goes.')+msgField+
    field('imageCard','Add an image card','A picture card made for them, in the design the bot’s owner picked.','toggle',v.imageCard)+
    field('directMessage','Also send them a direct message','A private message only they see.','toggle',v.directMessage)+
    field('roles','Give roles when they join','Choose a role for new members.','select',v.roles||'No role',['No role','Member','Regular','Contributor'])+
    field('timing','When the welcome goes out','','select',v.timing||'Straight away',['Straight away','After a short wait','After the rules'])+
    field('delay','Skip people who leave within','Seconds. Leave it empty to keep it.','number',v.delay??5), 'door-open')+
    (tab===0?['Returning member','Joined via an invite','Milestone','Bot joined','Lots at once','Suspicious account','Join and leave spam','Accepted the rules','First message','Stayed a while','Didn’t accept the rules'].map((n,i)=>'<section class="bpd-sec bpd-wide bpd-sec--look"><div class="bpd-sec-row"><span class="bpd-sec-ic">'+icon('user')+'</span><div class="bpd-sec-words"><h2 class="bpd-sec-title">'+n+'</h2><p class="bpd-sec-text">'+['People who were in your server before.','People who join through an invite you list.','Round numbers of members, like your 1,000th.','Bots that someone adds to your server.','Lots of people joining at once, like a raid.','New accounts and names that look risky.','Someone who keeps joining and leaving.','Later, once they accept the rules.','Later, the first time they say something.','Later, a few days after they join.','Later, if they’re still stuck at the rules.'][i]+'</p></div></div></section>').join(''):'');
}
function genericForm(m,v,tab) {
  const part=v.parts?.[tab]||{}, prefix='part.'+tab+'.';
  const rename=html=>html.replaceAll('data-field="','data-field="'+prefix);
  if(m.slug==='leveling'&&tab===0) return section('XP from messages','Give XP for messages',
    field('enabled','Give XP for messages','Give XP for messages','toggle',v.enabled)+field('xpMin','Least XP a message','Each XP message earns a random amount between these two.','number',v.xpMin??15)+
    field('xpMax','Most XP a message','','number',v.xpMax??25)+field('cooldown','Once every','Seconds between messages that earn XP.','number',v.cooldown??60),'comment')+
    section('XP from voice','Give XP for voice',field('voice','Give XP for voice','Members earn XP while in voice.','toggle',v.voice),'headset');
  if(m.slug==='reactionroles'&&tab===0) return section('How members pick','Buttons, a dropdown or reactions. Post the menu again after changing it.',
    field('mode','Members pick with','','select',v.mode||'Buttons',['Buttons','Dropdown','Reactions'])+
    field('roles','Roles members can pick','The role members get.','select',v.roles||'No role',['No role','Member','Regular','Contributor']),'tags');
  return section(m.tabs[tab]||m.name,m.desc,rename(
    channel('channel',m.needed?'Channel':'Default channel',part.channel||v.channel,'Where messages for this module go.')+
    field('message','Message','Use your own words.','message',part.message||v.message||'')+
    field('mode','Style','','select',part.mode||'Buttons',['Buttons','Dropdown','Reactions'])+
    field('count','Count','','number',part.count??1)+field('interval','Interval','In minutes.','number',part.interval??60)),m.icon);
}
function websiteForm(v) {
  const panels=[
    ['Leaderboard','leaderboard','Show this server’s leaderboard on the website','The top 50 members by XP, XP this week, XP this month and Invites. Members can hide their own name.','Off. Nothing about this server’s members is on the website.'],
    ['Trusted by','trusted','Show this server on Retzef bot’s home page','Its name, picture and member count, in the row of servers that use Retzef bot.','Off. This server is not on the home page.'],
    ['Discover servers','listed','List this server on the website','People looking for a server can find it on Retzef bot’s Discover page, with your words, tags and a Join button.','Off. This server is not on the website.'],
    ['Music panel','musicPanel','Show this server’s music on the website','What Retzef bot is playing here, the queue, and controls for the people allowed to use them.','Off. The music panel is hidden.']
  ];
  return '<header class="website-head"><span class="bps-tile">'+icon('compass')+'</span><div><h1>On the website</h1><p>What Retzef bot’s website shows about this server. The music panel starts on; the rest stays off until you turn it on.</p><div class="website-chips">'+panels.map(([n,k])=>'<span class="bps-chip'+(v[k]?' ok':'')+'">'+(v[k]?n+' on':n==='Discover servers'?'Not listed':n==='Trusted by'?'Not on the home page':n+' off')+'</span>').join('')+'</div></div></header>'+
    panels.map(([title,key,label,help,off])=>'<section class="bpd-sec bpd-wide"><h2 class="bpd-sec-title">'+title+'</h2><div class="bpd-opt-row"><div><b>'+label+'</b><small>'+help+'</small></div>'+switcher(key,v[key],label)+'</div>'+
      (key==='listed'&&v.listed?field('description','About this server','','message',v.description)+field('invite','Invite link','','text',v.invite)+field('category','Server type','','select',v.category,categories.slice(1)):'')+
      '<p class="bpd-help">'+icon('circle-info')+' '+(v[key]?'On. Share the link in your server.':off)+'</p></section>').join('');
}
export function settingsPage(s,slug,v,tab=0) {
  const m=modules.find(x=>x.slug===slug), page=serverPages.find(x=>x.slug===slug);
  let body='';
  if(slug==='website') body=websiteForm(v);
  else if(slug==='commands') body='<header class="bpd-mhead bpd-mhead--bg"><span class="bpd-mhead-ic">'+icon('terminal')+'</span><div class="bpd-mhead-main"><h1>Commands</h1><p>Choose which commands are on in this server.</p></div></header>'+
    section('Commands','Commands available in this server.',commands.map((c,i)=>field(i?'sendDashboard':'send','/'+c.name,c.desc,'toggle',v[i?'sendDashboard':'send'])).join(''),'terminal');
  else if(!m||!canEdit(slug)) body='<header class="bpd-mhead bpd-mhead--bg"><span class="bpd-mhead-ic">'+icon(m?.icon||page?.icon||'circle-info')+'</span><div class="bpd-mhead-main"><h1>'+esc(m?.name||page?.name||'Server settings')+'</h1><p>'+esc(m?.desc||'Server dashboard')+'</p></div></header>'+
    '<section class="bpd-sec"><h2 class="bpd-sec-title">No items to show</h2><p class="bpd-help">This page requires the connected Retzef bot service.</p></section>';
  else {
    body='<header class="bpd-mhead bpd-mhead--bg"><span class="bpd-mhead-ic" style="--mc:'+m.color+'">'+icon(m.icon)+'</span><div class="bpd-mhead-main"><h1>'+esc(m.name)+'</h1><p>'+esc(m.desc)+'</p></div>'+switcher('enabled',v.enabled,m.name+' on in '+s.name)+'</header>';
    if(m.needed&&!v.channel) body+='<section class="bpd-bg-setup has-left"><span class="bpd-bg-ring"><span>'+m.needed+'</span></span><div class="bpd-bg-setup-words"><strong>'+m.needed+' '+(m.needed===1?'step':'steps')+' to go</strong><span>Press a step to go straight to its setting.</span></div><ul class="bpd-bg-steps"><li><button class="bpd-bg-step todo" data-action="first-setting">'+icon('triangle-exclamation')+'<span class="bpd-bg-step-words">'+esc(m.missing)+'<small>in '+esc(m.tabs[0])+'</small></span>'+icon('arrow-right')+'</button></li></ul></section>';
    body+='<div class="bpd-mtabs bpd-wide bpd-mtabs--flat" role="tablist">'+m.tabs.map((t,i)=>'<button class="bpd-mtab" data-action="settings-tab" data-value="'+i+'" role="tab" aria-selected="'+(tab===i)+'"><span class="bpd-mtab-ic">'+icon(i===0?m.icon:['user-xmark','rocket','list'][((i-1)%3)])+'</span><span class="bpd-mtab-words"><span class="bpd-mtab-name">'+esc(t)+'</span></span></button>').join('')+'</div>'+
      '<div class="bpd-secs bpd-secs--mod bpd-secs--bg">'+(slug==='welcomer'?welcomeForm(v,tab,s):genericForm(m,v,tab))+'</div>';
  }
  return '<div class="bpd-page bpd-page--module">'+body+'<div class="local-save" id="save-bar" hidden><span>Unsaved changes</span><div>'+actionButton('Reset','reset-settings')+' '+actionButton('Save changes','save-settings','acc')+'</div></div></div>';
}
export function searchResults(query,id) {
  return [...modules,...serverPages].filter(m=>m.name.toLowerCase().includes(query.toLowerCase())).slice(0,12).map(m=>'<a class="search-result" href="'+dashUrl(id,m.slug)+'">'+icon(m.icon)+' '+esc(m.name)+'</a>').join('') || '<p>No settings found.</p>';
}
