import {features, commands, faq, description, docSections, categories, invite} from './content.js';
import {esc,icon,avatar,btn,addButton,search,pageHead,wrapBody,tile,dcPreview,ticks,actionButton} from './ui.js';

export function home() {
  const show=features.slice(0,3).map((f,i)=>'<div class="bps-show'+(i===1?' rev':'')+'"><div><span class="bps-chip acc">'+f.name+'</span><h3>'+f.title+'</h3><p>'+f.desc+'</p>'+ticks(f.ticks)+btn('See '+f.name,'/features/'+f.slug,'ghost','arrow-right')+'</div><div>'+dcPreview(f)+'</div></div>').join('');
  const sec=(html)=>'<div><section class="bps-sec"><div class="bps-wrap">'+html+'</div></section></div>';
  return '<section class="bps-hero"><span class="bps-glow" aria-hidden="true"></span><div class="bps-wrap"><div class="bps-hero-grid"><div><div><span class="bps-pill"><i></i>Online in 2 servers right now</span></div><h1 class="bps-h">The all in one bot for your community</h1><p class="bps-sub">'+description+'</p><div class="bps-ctas">'+addButton()+btn('Open dashboard','/login','ghost','arrow-right','lg')+'</div></div><div class="bps-hero-vis">'+dcPreview()+'</div></div></div></section>'+
    sec('<div class="bps-grid g3">'+[['2','servers'],['17','members reached'],['100%','uptime, last 90 days']].map(([n,t])=>'<div class="bps-card bps-stat"><b>'+n+'</b><span>'+t+'</span></div>').join('')+'</div>')+
    sec('<div class="bps-sec-h c"><div><h2>Welcome cards, moderation and levels in one bot</h2><p>Retzef bot does the jobs most servers need, from one dashboard.</p></div></div>'+show)+
    sec('<div class="bps-sec-h"><div><h2>Everything else Retzef bot does</h2></div>'+btn('See all features','/features','ghost','arrow-right')+'</div><div class="bps-grid g4">'+features.slice(3).map(tile).join('')+'</div>')+
    sec('<div class="bps-sec-h"><div><h2>Popular commands</h2><p>Type a slash in Discord to use any of Retzef bot’s commands.</p></div>'+btn('See all 2 commands','/commands','ghost','arrow-right')+'</div><div class="bps-grid g4">'+commands.map(c=>'<div class="bps-ftile"><span class="bps-tile">'+icon('terminal')+'</span><h4>/ '+c.name+'</h4><p>'+c.desc+'</p></div>').join('')+'</div>')+
    sec('<div class="bps-sec-h c"><div><h2>Questions and answers</h2></div></div><div class="bps-faq">'+faq.map(([q,a])=>'<details><summary>'+q+icon('plus')+'</summary><div class="a bps-text"><p>'+a+'</p></div></details>').join('')+'</div>')+
    sec('<div class="bps-cta"><span class="bps-glow"></span><h2>Get Retzef bot for your server</h2><p>Add Retzef bot to your server in two clicks.</p><div class="bps-ctas">'+addButton()+'</div></div>');
}
export function featurePage(filter='All') {
  const filters=['All','Community','Moderation','Fun','Alerts'];
  const chips='<div class="bps-filters">'+filters.map(f=>'<button class="bps-fchip" data-action="feature-filter" data-value="'+f+'" aria-pressed="'+(filter===f)+'">'+f+'<span>'+(f==='All'?features.length:features.filter(x=>x.category===f).length)+'</span></button>').join('')+'</div>';
  return '<div class="bps-wrap">'+pageHead('Everything Retzef bot can do','What Retzef bot brings to your server.',chips)+'</div>'+
    wrapBody('<div class="bps-grid g3">'+features.filter(f=>filter==='All'||f.category===filter).map(tile).join('')+'</div>');
}
export function featureDetail(slug) {
  const f=features.slice(0,3).find(x=>x.slug===slug);
  if(!f) return null;
  const more=features.slice(0,3).filter(x=>x!==f);
  return '<div class="bps-wrap detail-wrap"><div class="bps-crumb"><a href="/features">Features</a>'+icon('chevron-right')+'<span>'+f.name+'</span></div>'+
    '<section class="bps-fhero"><div><span class="bps-tile bps-fhero-ic">'+icon(f.icon)+'</span><h1>'+f.name+'</h1><p>'+f.desc+'</p>'+ticks(f.ticks)+'<div class="bps-ctas">'+addButton()+btn('Set it up','/login','ghost','','lg')+'</div></div>'+dcPreview(f)+'</section>'+
    '<div class="bps-prose"><p>'+f.detail+'</p></div>'+
    (f.steps?'<section class="bps-sec"><div class="bps-sec-h"><div><h2>Set it up in a minute</h2></div></div><div class="bps-grid g3">'+f.steps.map(([a,b],i)=>'<div class="bps-card bps-step"><b>0'+(i+1)+'</b><h4>'+a+'</h4><p>'+b+'</p></div>').join('')+'</div></section>':'')+
    '<section class="bps-sec"><div class="bps-sec-h"><div><h2>More from Retzef bot</h2></div></div><div class="bps-grid g3">'+more.map(tile).join('')+'</div></section></div>';
}
export function commandList(query='',open='') {
  const list=commands.filter(c=>(c.name+' '+c.desc).toLowerCase().includes(query.toLowerCase()));
  return list.length?'<div class="bps-cmds">'+list.map(c=>'<div class="bps-cmd"><button data-action="command-toggle" data-value="'+c.name+'" aria-expanded="'+(open===c.name)+'"><code>/'+c.name+'</code><span class="d">'+c.desc+'</span>'+icon('chevron-down')+'</button>'+
    (open===c.name?'<div class="bps-cmd-body"><div><h4>How to use it</h4><div class="bps-cmd-example">/'+c.name+'</div><h4>Who can use it</h4><p>Everyone, unless the server changed it.</p></div><div><h4>Example</h4><div class="bps-cmd-example"><b>/'+c.name+'</b><p>'+c.desc+'</p></div></div></div>':'')+'</div>').join('')+'</div>':
    '<div class="bps-empty">No commands match your search.</div>';
}
export function commandPage(query='',open='') {
  return '<div class="bps-wrap">'+pageHead('Commands','Every slash command Retzef bot has. Open one to see how to use it.',search('Search commands','command-search',true))+'</div>'+
    wrapBody('<div id="command-results">'+commandList(query,open)+'</div>');
}
export function discoverResults(query='',category='All') {
  return '<div class="bps-empty">'+icon('compass')+'<p>'+(query||category!=='All'?'No servers match your search.':'No servers are listed yet.')+'</p></div>';
}
export function discoverPage(category='All',sort='Most members',query='') {
  const chips='<div class="bpx-filters"><div class="bps-filters">'+categories.map(c=>'<button class="bps-fchip" data-action="discover-category" data-value="'+c+'" aria-pressed="'+(category===c)+'">'+c+'</button>').join('')+'</div></div>';
  return '<div class="bps-wrap">'+pageHead('Find a server to join','Servers that use Retzef bot and chose to be listed here.',search('Search servers','server-search')+chips)+'</div>'+
    wrapBody('<div class="bpx-bar"><span class="bpx-count"></span><div class="bps-seg bpx-sort">'+['Most members','Most active'].map((s,i)=>'<button data-action="discover-sort" data-value="'+s+'" aria-pressed="'+(sort===s)+'">'+icon(i?'user-check':'users')+' '+s+'</button>').join('')+'</div></div><div id="discover-results">'+discoverResults(query,category)+'</div>'+
    '<div class="bps-promo bpl-promo"><h3>List your server</h3><p>Manage a server with Retzef bot? List it from your server’s dashboard, under On the website, with a line about it and an invite.</p>'+btn('Open dashboard','/login','acc')+'</div>');
}
export function leaderboardPage(preview=false,mine=false,hidden=false) {
  return '<div class="bps-wrap">'+pageHead(mine?'My rank':'Leaderboards',mine?'Your place on every board.':'The top members of servers that use Retzef bot, by XP, XP this week, XP this month, Invites. Pick a server.')+'</div>'+
    wrapBody((mine?'': '<a class="bplv-pick" href="/leaderboard/me"><span class="bps-tile">'+icon('user')+'</span><b>My rank: your place on every board</b>'+icon('arrow-right')+'</a>')+
    '<div class="bps-empty">'+icon('trophy')+'<p>No server shows its leaderboard yet.</p></div>'+
    '<div class="bps-promo bpl-promo"><h3>Show your server’s board</h3><p>If you manage a server with Retzef bot, turn its leaderboard on from your server’s dashboard, under On the website.</p>'+btn('Open dashboard','/login','acc')+'</div>'+
    '<div class="bplv-pick"><span class="bps-tile">'+icon('user')+'</span><div><b>'+(hidden?'Your name is hidden':'Your name shows')+'</b><p>Hide your name and picture from every Retzef bot board. Your place stays.</p></div>'+actionButton(hidden?'Show my name':'Hide my name','toggle-rank','ghost')+'</div>');
}
export function statusPage() {
  return '<div class="bps-wrap">'+pageHead('Retzef bot status','Whether Retzef bot is running right now.')+'</div>'+
    wrapBody('<div class="bps-narrow"><div class="bps-sbanner"><span class="ic">'+icon('check')+'</span><div><h2>Retzef bot is online</h2><p>Commands are answering.</p></div></div><div class="bps-grid g2">'+[['2','servers'],['2','commands']].map(([n,t])=>'<div class="bps-card bps-stat"><b>'+n+'</b><span>'+t+'</span></div>').join('')+'</div></div>');
}
export function docsPage(query='') {
  const nav='<nav class="bps-dnav">'+search('Search the docs','docs-search')+'<div id="doc-nav-results"><h6>Getting started</h6><a href="/docs/getting-started" aria-current="page">Getting started</a></div></nav>';
  const sections=[
    '<p>Press <strong>Add to Discord</strong> at the top of this site, pick your server and keep the permissions it asks for. Each one is used by a feature.</p>',
    '<p>Members with <strong>Manage Server</strong> can change Retzef bot’s settings for their server.</p><ol><li>Pick the channel new members see first.</li><li>Write a welcome message in your own words.</li><li>Turn on the image card and pick your colours.</li></ol>',
    '<p>Type <code>/</code> in any channel to see every command. The <a href="/commands">Commands</a> page on this site lists them all, with what each one does.</p>',
    '<p>Something not working? Join the support server and ask. Check the <a href="/status">Status</a> page first to see if the bot is online.</p>'
  ];
  const toc=docSections.map(([n,id],i)=>'<a href="#'+id+'" class="sub"'+(!i?' aria-current="true"':'')+'>'+n+'</a>').join('');
  const article='<article class="bps-article"><div class="bps-crumb"><a href="/docs">Docs</a>'+icon('chevron-right')+'<span>Getting started</span></div><h1>Getting started</h1><p class="bps-lead">Everything you need to get Retzef bot running in your server.</p><details class="bpm-toc-m"><summary>On this page '+icon('chevron-down')+'</summary><nav>'+toc+'</nav></details><div class="bpm bpm-guide">'+docSections.map(([n,id],i)=>'<h3 class="bpm-h" id="'+id+'">'+n+'</h3>'+sections[i]).join('')+'</div></article>';
  return '<div class="bps-wrap"><div class="bps-docs toc">'+nav+article+'<aside class="bps-toc"><b>On this page</b>'+toc+'</aside></div></div>';
}
export function loginPage(loginUrl) {
  return '<div class="bps-wrap"><section class="bps-auth"><div class="bps-auth-bot">'+avatar()+'</div><h1>Retzef bot’s server dashboard</h1><p>Change how Retzef bot works in the servers you manage. You sign in on Discord’s own site, and Retzef bot only learns your name, avatar and which servers you are in. It never sees your password.</p>'+
    '<a class="bps-btn bps-btn--acc bps-btn--block bps-btn--lg" href="'+esc(loginUrl)+'">'+icon('discord')+' Sign in with Discord</a><small>Opens the existing Retzef sign-in service.</small>'+
    '<div class="bps-auth-preview"><button data-action="start-preview">Explore the local dashboard preview</button></div></section></div>';
}
export function accountPage(preview,messages=[]) {
  return '<div class="bps-wrap">'+pageHead('My account','Your Premium, votes and numbers on Retzef bot. Only you can see this page.')+
    wrapBody(preview?'<div class="bps-grid"><div class="bps-card"><h3>Demo account</h3><p>Local preview</p>'+actionButton('Sign out of preview','end-preview')+'</div><div class="bps-card"><h3>'+icon('circle-info')+' Premium</h3><p>You do not have Retzef bot Premium.</p></div><div class="bps-card"><h3>'+icon('envelope')+' Messages and ideas</h3>'+(messages.length?messages.map(m=>'<p><b>'+esc(m.title)+'</b> '+esc(m.message)+'</p>').join(''):'<p>No messages yet. Questions, bug reports and ideas you send the team show here with their replies.</p>')+'<div class="bps-ctas">'+btn('Send a message','/contact')+btn('Suggest an idea','/ideas')+'</div></div></div>': '<div class="bps-empty"><p>Sign in to see your account.</p>'+btn('Open dashboard','/login','acc')+'</div>')+'</div>';
}
export function serversPage(servers) {
  return '<div class="bps-wrap">'+pageHead('Pick a server','Servers where you have Manage Server. Pick one to change how Retzef bot works there.')+
    wrapBody('<p class="local-note">Local dashboard preview</p><h4 class="server-section-title">Servers with Retzef bot</h4><div class="bps-grid g3">'+servers.map(s=>
    '<article class="bps-svcard"><div class="bps-sv-banner"></div><div class="bps-sv-content"><span class="bps-guild" style="background:'+s.color+'">'+esc(s.initials)+'</span><h3>'+esc(s.name)+'</h3><p><i class="local-online"></i> You own this server</p>'+btn('Open dashboard','/servers/'+s.id,'acc','arrow-right')+'</div></article>').join('')+'</div>'+
    '<div class="bps-promo"><h3>Not seeing a server?</h3><p>The list is from when you signed in. If you just joined a server, were given Manage Server or a role that lets you in, sign in again to see it.</p>'+btn('Sign in again','/login','ghost')+'</div>')+'</div>';
}
export function contactPage(kind='Idea',messages=[]) {
  return '<div class="bps-wrap">'+pageHead('Talk to the Retzef bot team','Send an idea, a bug report or a question. The team answers here, and you can add more any time.')+
    wrapBody('<div class="form-layout"><form class="form-card" id="contact-form"><div class="plain-field"><b>What is it?</b><div class="bps-filters">'+['Idea','Bug','Question'].map((k,i)=>'<button type="button" class="bps-fchip" data-action="contact-kind" data-value="'+k+'" aria-pressed="'+(k===kind)+'">'+icon(['lightbulb','hammer','message'][i])+' '+k+'</button>').join('')+'</div></div>'+
    (kind==='Idea'?'<p>'+icon('lightbulb')+' Want people to vote for it? <a class="local-plain-link" href="/ideas">Post it on the Ideas board</a></p>':'')+
    [['Title','the title the ticket will be',''],['discord username','your discord username','@YOU'],['how should we call you (optional)','the name you prefer the support will Answer','Alex'],['discord id (optional)','your discord id',''],['Email Address','the email the support will contect you','']].map(([n,h,p],i)=>'<label class="plain-field"><b>'+n+'</b><small>'+h+'</small><input name="field'+i+'" '+(i===0||i===1||i===4?'required ':'')+(i===4?'type="email" ':'')+'placeholder="'+esc(p)+'"></label>').join('')+
    '<label class="plain-field"><b>Message</b><textarea name="message" required maxlength="2000"></textarea><small id="message-count">2,000 characters left</small></label>'+
    '<label class="plain-field"><b>image (optional)</b><input type="file" accept="image/png,image/jpeg,image/webp,image/gif"><small>PNG, JPG, WebP or GIF, up to 4 MB. Attachments are unavailable in local preview.</small></label>'+
    '<label class="plain-field"><b>Server (optional)</b><select name="server"><option>None</option><option>Gta</option><option>קבוצת רצף</option></select></label>'+
    '<button class="bps-btn bps-btn--acc" type="submit">'+icon('paper-plane')+' Send to the Retzef bot team</button><p class="local-note">Preview submissions are saved locally.</p></form>'+
    '<aside class="form-card"><h3>Your messages</h3>'+(messages.length?messages.map(m=>'<p><b>'+esc(m.title)+'</b></p><p>'+esc(m.message)+'</p>').join(''):'<p>Nothing sent yet. Your messages and the team’s replies show here.</p>')+'<label class="plain-field"><span><input type="checkbox" checked> Tell me in a Discord DM when the team replies</span></label></aside></div>')+'</div>';
}
export function ideasPage(ideas=[],sort='Most votes') {
  const ordered=[...ideas].sort((a,b)=>sort==='Newest'?b.time-a.time:b.votes-a.votes);
  return '<div class="bps-wrap">'+pageHead('What should Retzef bot do next?','Post your ideas for Retzef bot and vote for the ones you want most. The team marks what is planned and what is done.',
    '<div class="bps-ctas">'+actionButton('Post an idea','post-idea','acc')+'</div>')+'</div>'+
    wrapBody('<div class="bpk-board"><div class="bpx-bar"><div class="bps-filters">'+['Most votes','Newest'].map(s=>'<button class="bps-fchip" data-action="idea-sort" data-value="'+s+'" aria-pressed="'+(sort===s)+'">'+s+'</button>').join('')+'</div><span class="bps-chip acc">All &nbsp;'+ideas.length+'</span></div>'+
    (ordered.length?ordered.map(i=>'<article class="bps-card local-idea"><h3>'+esc(i.title)+'</h3><p>'+esc(i.message)+'</p><button class="bps-btn bps-btn--ghost" data-action="vote-idea" data-value="'+esc(i.id)+'" aria-pressed="'+!!i.voted+'">'+icon('thumbs-up')+' '+i.votes+'</button></article>').join(''):
      '<div class="bps-empty">'+icon('lightbulb')+'<p>No ideas yet. Be the first to tell Retzef bot’s team what you want.</p></div>')+'</div>');
}
export function musicPage(servers,id='') {
  if(id) return '<div class="bps-wrap">'+pageHead('Music player','See what Retzef bot is playing in your server, skip songs and change the queue from here.')+wrapBody('<div class="bps-empty">'+icon('music')+'<p>Nothing is playing in this server.</p></div>'+btn('Back to music','/music','ghost'))+'</div>';
  return '<div class="bps-wrap">'+pageHead('Music','See what Retzef bot is playing in your server, skip songs and change the queue from here.')+
    wrapBody('<div class="bps-grid g3">'+servers.map(s=>'<a class="bplv-pick" href="/music/'+s.id+'"><span class="bps-guild" style="background:'+s.color+'">'+esc(s.initials)+'</span><div><b>'+esc(s.name)+'</b><p>See what is playing</p></div>'+icon('arrow-right')+'</a>').join('')+'</div>')+'</div>';
}
export function appealsPage(id) {
  return '<div class="bps-wrap">'+pageHead('Ban appeals','Review appeals for this server.')+
    wrapBody('<div class="bps-empty">'+icon('gavel')+'<p>No appeals to review in the local preview.</p></div>'+btn('Back to dashboard','/servers/'+id))+'</div>';
}
export function notFound() {
  return '<div class="bps-wrap">'+pageHead('Page not found','This page is unavailable.')+wrapBody(btn('Back to home','/','acc','arrow-right'))+'</div>';
}
