import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { createAppServer } from '../server.js';
import { features,modules,serverPages } from '../public/content.js';
import * as pages from '../public/pages.js';
import {header,navLinks} from '../public/ui.js';
import { dashboardShell,overview,settingsPage,canEdit } from '../public/dashboard.js';

const serverSample={id:'1001',name:'Gta',initials:'G',color:'#397786'};
test('public views render their expected content and local routes',()=>{
  const views=[
    [pages.home(),'The all in one bot for your community'],
    [pages.featurePage(),'Everything Retzef bot can do'],
    ...features.slice(0,3).map(f=>[pages.featureDetail(f.slug),f.name]),
    [pages.commandPage(),'Search commands'],
    [pages.discoverPage(),'Find a server to join'],
    [pages.leaderboardPage(),'Leaderboards'],
    [pages.docsPage(),'Getting started'],
    [pages.statusPage(),'Retzef bot is online'],
    [pages.loginPage('https://example.com/existing-login'),'existing Retzef sign-in service'],
    [pages.accountPage(true),'Demo account'],
    [pages.serversPage([serverSample]),'Gta'],
    [pages.contactPage(),'Talk to the Retzef bot team'],
    [pages.ideasPage(),'What should Retzef bot do next?'],
    [pages.musicPage([serverSample]),'Music']
  ];
  for(const [html,expected] of views) {
    assert.ok(html.includes(expected),expected);
    assert.ok(!html.includes('undefined'),expected);
    for(const match of html.matchAll(/href="(\/[^"#?]*)/g)) {
      const href=match[1];
      const valid=/^\/(?:$|features(?:\/(?:welcomer|moderation|leveling))?$|commands$|discover$|leaderboard(?:\/me)?$|docs(?:\/getting-started)?$|status$|login$|account$|servers(?:\/\d+)?$|contact$|ideas$|music(?:\/\d+)?$)/.test(href);
      assert.ok(valid,'Unexpected local link '+href);
    }
  }
  assert.equal(pages.featureDetail('missing'),null);
  assert.ok(!pages.featurePage('Fun').includes('Welcome cards and messages'));
  assert.ok(pages.commandList('send-dashboard').includes('/send-dashboard'));
  assert.ok(!pages.commandList('send-dashboard').includes('Direct Message a user'));
});

test('dashboard views render all navigation destinations',()=>{
  const shell=dashboardShell(serverSample,[serverSample],'',{},overview(serverSample,{}),false);
  for(const m of [...modules,...serverPages]) assert.ok(shell.includes(m.name),m.name);
  for(const m of modules) {
    const view=settingsPage(serverSample,m.slug,{enabled:true,parts:{}},0);
    assert.ok(view.toLowerCase().includes(m.name.toLowerCase()),m.slug);
    assert.ok(!view.includes('undefined'),m.slug);
  }
  assert.equal(canEdit('website'),true);
  assert.equal(canEdit('welcomer'),true);
});

test('local preview settings and ideas persist independently',async()=>{
  const file=path.resolve('work','test-'+randomUUID()+'.json');
  let app=createAppServer({dataFile:file});
  const start=async()=>{
    await new Promise(resolve=>app.listen(0,'127.0.0.1',resolve));
    return 'http://127.0.0.1:'+app.address().port;
  };
  const stop=async()=>new Promise((resolve,reject)=>app.close(err=>err?reject(err):resolve()));
  let base=await start();
  const request=async(route,method='GET',body)=>{
    const response=await fetch(base+route,{method,headers:{'Content-Type':'application/json'},body:body===undefined?undefined:JSON.stringify(body)});
    assert.ok(response.ok,route+' '+response.status);
    return response.json();
  };
  try {
    const list=await request('/api/servers');
    assert.equal(list.servers.length,2);
    const route='/api/servers/1001/settings/welcomer';
    const initial=await request(route);
    assert.equal(initial.settings.enabled,true);
    await request(route,'PUT',{...initial.settings,channel:'welcome',message:'Hello {user}'});
    assert.equal((await request(route)).settings.channel,'welcome');
    assert.equal((await request('/api/servers/1002/settings/welcomer')).settings.channel,'');
    await request('/api/servers/1001/settings/website','PUT',{listed:true,description:'Preview community',category:'Gaming'});
    assert.equal((await request('/api/preview/listed')).servers[0].name,'Gta');
    const idea=await request('/api/preview/ideas','POST',{title:'A new game',message:'Add a word game.'});
    await request('/api/preview/ideas','PATCH',{id:idea.item.id});
    assert.equal((await request('/api/preview/ideas')).items[0].votes,1);
    const html=await fetch(base+'/features/welcomer');
    assert.ok((await html.text()).includes('/app.js'));
    const font=await fs.readFile('public/fonts/raj-bold.ttf');
    assert.equal(font.readUInt32BE(0),0x00010000);
    await stop();
    app=createAppServer({dataFile:file});base=await start();
    assert.equal((await request(route)).settings.message,'Hello {user}');
  } finally {
    if(app.listening)await stop();
    await fs.unlink(file).catch(()=>{});
  }
});

test('public navigation follows the BotGhost website header',()=>{
  assert.deepEqual(navLinks.map(([label])=>label),['Features','Commands','Discover','Docs']);
  const html=header('/features',false,false);
  const desktop=html.split('<span class="bps-sp">')[0];
  assert.match(desktop,/href="\/features" aria-current="page"/);
  assert.ok(!desktop.includes('Leaderboards'));
  assert.ok(html.includes('Dashboard') && html.includes('Sign in') && html.includes('Add to Discord'));
  assert.match(html,/class="bps-mnav" id="mobile-menu"/);
  assert.ok(pages.home().includes('Online right now'));
});
