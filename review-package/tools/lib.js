const {chromium,devices}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path');
const ROOT='/home/user/Cheekmate';
const MIME={'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'};
function serve(port){return new Promise(r=>{const s=http.createServer((q,res)=>{let p=decodeURIComponent(q.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';const f=path.join(ROOT,p);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{'content-type':MIME[path.extname(f)]||'application/octet-stream'});res.end(d)})}).listen(port,()=>r(s))})}
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return iso(d)};
const PEOPLE=[{id:'p0',name:'Matt',kid:false},{id:'pd',name:'Danielle',kid:false},{id:'pk',name:'Ava',kid:true,age:'toddler'}];
const CLOSET=[['T-shirts','Clothes'],['Shorts','Clothes'],['Swimsuit','Clothes'],['Pajamas','Clothes'],['Sandals','Clothes'],['Light jacket','Clothes'],
['Toothbrush','Toiletries'],['Toothpaste','Toiletries'],['Sunscreen','Toiletries'],['Deodorant','Toiletries'],
['Phone charger','Tech'],['Headphones','Tech'],['Tablet','Tech'],['Wallet','Documents'],['ID or passport','Documents'],['Boarding passes','Documents'],
['Medications','Health'],['First-aid kit','Health'],['Snacks','Kids'],['Sippy cup','Kids'],['Stuffed animal','Kids'],['Diapers','Kids'],['Wipes','Kids'],
['Beach towels','Beach'],['Sunglasses','Beach'],['Ponchos','Theme park'],['Portable fan','Theme park']];
const LAST=['Phone charger','Wallet','ID or passport','Medications'],GET=['Sunscreen','Portable fan','Ponchos'];
const PER=['Clothes','Toiletries'];
function closetItems(extra){return CLOSET.map(([n,k],i)=>Object.assign({id:'c'+i,name:n,kit:k},n==='Portable fan'||n==='Ponchos'?{buy:true}:{},n==='Sandals'?{noT:['cruise']}:{},extra&&extra[n]||{}))}
function tripItems(closet,pct,opt={}){const items=[];
 for(const c of closet){const who=PER.includes(c.kit)?PEOPLE.map(p=>p.id):c.kit==='Kids'?['pk']:[''];
  for(const w of who)items.push({id:'i'+items.length,ref:c.id,name:c.name,kit:c.kit,who:w,stage:'pack',qty:c.kit==='Clothes'&&c.name!=='Light jacket'&&c.name!=='Sandals'?(c.name==='Swimsuit'?2:4):1,last:LAST.includes(c.name),verdict:null})}
 const main=items.filter(i=>!i.last&&!(GET.includes(i.name)&&!opt.noGet));
 for(const i of items)if(GET.includes(i.name)&&!opt.noGet&&pct<1)i.stage='get';
 const k=Math.round(main.length*pct);main.forEach((i,ix)=>{if(ix<k)i.stage='packed'});
 if(pct>=1)items.forEach(i=>{i.stage='packed'});
 if(opt.remain)items.forEach(i=>{if(i.name===opt.remain)i.stage='pack'});
 return items}
function trip(o){const closet=o.closet||closetItems();const items=o.items||tripItems(closet,o.pct||0,o);
 const t=Object.assign({id:o.id||'t1',name:'Orlando',type:'flight',from:'Chicago',start:day(3),nights:5,phase:'pack',wish:[],people:PEOPLE,items},o.t||{});
 if(o.wx!==false&&t.phase==='pack')t.wx={q:t.name,on:day(0),src:'forecast',hi:86,lo:71,rain:true,snow:false,place:t.name};return t}
function seed(o={}){const closet=closetItems(o.cx);const trips=[];
 if(o.trips)for(const t of o.trips)trips.push(trip(Object.assign({closet},t)));
 const ls={'pw:closet':JSON.stringify({items:closet}),'pw:prefs':JSON.stringify(Object.assign({cur:o.cur===undefined?(trips[0]&&trips[0].id):o.cur,name:'Matt',welcomed:1,coach:o.coach?0:1,people:PEOPLE,mig:{id:1}},o.prefs||{}))};
 const keys=['closet','prefs'];for(const t of trips){ls['pw:trip_'+t.id]=JSON.stringify(t);keys.push('trip_'+t.id)}ls['pw:keys']=JSON.stringify(keys);return ls}
const dev=devices['iPhone 14'];
async function ctxPage(b,mode,ls,port,quick,rm){const ctx=await b.newContext(Object.assign({},dev,{viewport:{width:390,height:844},deviceScaleFactor:3,colorScheme:mode,serviceWorkers:'block',reducedMotion:rm?'reduce':'no-preference',locale:'en-US',timezoneId:'America/Chicago'}));
 const pg=await ctx.newPage();await pg.route('**/*open-meteo.com/**',r=>r.abort());pg.errs=[];pg.on('pageerror',e=>pg.errs.push(String(e)));
 await pg.addInitScript(`(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();const ls=${JSON.stringify(ls||{})};for(const k in ls)localStorage.setItem(k,ls[k])})()`);
 await pg.goto('http://localhost:'+port+'/');if(quick){await pg.waitForFunction(()=>{const s=document.getElementById('splash');return !s||!s.isConnected||getComputedStyle(s).display==='none'||+getComputedStyle(s).opacity===0},null,{timeout:8000}).catch(()=>{});return pg}await pg.waitForTimeout(ls&&ls['pw:prefs']?3500:1500);return pg}
const W=(pg,t=400)=>pg.waitForTimeout(t);
async function ready(pg,settle=900){await pg.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(i=>i.complete&&i.naturalWidth?1:new Promise(r=>{i.onload=i.onerror=r;setTimeout(r,4000)})))});await pg.waitForTimeout(settle)}
module.exports={chromium,serve,day,iso,PEOPLE,seed,trip,tripItems,closetItems,ctxPage,W,ready,dev};
