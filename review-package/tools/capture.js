const L=require('./lib');const fs=require('fs');const {chromium,serve,day,seed,ctxPage,W,ready}=L;
const MODE=process.argv[2],PORT=+process.argv[3],OUT=process.argv[4];fs.mkdirSync(`${OUT}/${MODE}`,{recursive:true});
const manifest=[];const fails=[];
const shot=async(pg,id,group,title,note='',o={})=>{await ready(pg,o.settle??700);await pg.screenshot({path:`${OUT}/${MODE}/${id}.png`,caret:'hide',clip:o.clip});manifest.push({id,group,title,note})};
const room=async(pg,id,group,title,note='',o={})=>{await pg.evaluate(()=>scrollTo(0,0));await ready(pg,o.settle??700);const bb=await pg.evaluate(()=>{const r=document.querySelector('#app .scenebar').getBoundingClientRect();return {x:0,y:0,width:390,height:Math.round(r.bottom)}});await pg.screenshot({path:`${OUT}/${MODE}/${id}.png`,clip:bb});manifest.push({id,group,title,note})};
const FILTER=process.argv[5]?new RegExp(process.argv[5]):null;
const tap=async(pg,loc)=>{await loc.evaluate(e=>e.scrollIntoView({block:'center'}));await W(pg,350);await loc.click()};
const cancelSheet=async pg=>{const bs=pg.locator('dialog.asheet button');const n=await bs.count();for(let i=n-1;i>=0;i--){const t=(await bs.nth(i).innerText()).trim();if(/keep|cancel|stay|not now|go back/i.test(t)){await bs.nth(i).click();break}}await W(pg,500)};
const step=async(name,fn)=>{if(FILTER&&!FILTER.test(name))return;try{await fn()}catch(e){fails.push(name+': '+e.message.split('\n')[0]);console.log('FAIL',name,e.message.split('\n')[0])}};
const sc=(pg,y)=>pg.evaluate(y=>scrollTo(0,y),y);
const secTo=async(pg,t,off=150)=>{await pg.evaluate(([t,off])=>{const s=[...document.querySelectorAll('#app summary')].find(x=>x.innerText.trim().toLowerCase().startsWith(t.toLowerCase()));if(!s)throw new Error('no section '+t);const r=s.getBoundingClientRect();scrollTo(0,r.top+scrollY-off)},[t,off]);await W(pg,500)};
const openSec=async(pg,t)=>{await pg.evaluate(t=>{const s=[...document.querySelectorAll('#app summary')].find(x=>x.innerText.trim().toLowerCase().startsWith(t.toLowerCase()));if(!s)throw new Error('no section '+t);if(!s.parentElement.open)s.click()},t);await W(pg,450)};
const esc=async pg=>{await pg.keyboard.press('Escape');await W(pg,500)};
const dlgScroll=(pg,sel,y)=>pg.evaluate(([s,y])=>{const d=document.querySelector(s);d.scrollTo(0,y==='end'?1e5:y)},[sel,y]);
const T=(o={})=>Object.assign({},o);
const UP=[{id:'t1',pct:.5},{id:'t2',pct:0,t:{name:'Lake house',type:'road',from:'Chicago',start:day(21),nights:3}},{id:'t7',pct:0,t:{name:'Boston',type:'train',from:'New York',start:day(48),nights:4}}];
const DONE=[{id:'t3',pct:1,phase:'done',t:{name:'Chicago',type:'flight',from:'Austin',start:day(-40),nights:3,phase:'done'},verd:['Tablet','Light jacket','Pajamas']},
 {id:'t4',pct:1,t:{name:'Lake Geneva',type:'camp',from:'Chicago',start:day(-95),nights:2,phase:'done'},verd:['Sandals','Stuffed animal']},
 {id:'t5',pct:1,t:{name:'Alaska',type:'cruise',from:'Seattle',start:day(-210),nights:7,phase:'done'},verd:['Headphones','Boarding passes','Shorts','Swimsuit']}];
const withVerd=o=>{const closet=L.closetItems();const items=L.tripItems(closet,1,{noGet:true});for(const n of o.verd||[])items.forEach(i=>{if(i.name===n)i.verdict='no'});return Object.assign({},o,{items})};
(async()=>{const srv=await serve(PORT);const b=await chromium.launch();
const mk=(ls,quick)=>ctxPage(b,MODE,ls,PORT,quick);

/* ---------- A. onboarding ---------- */
await step('onboarding',async()=>{const pg=await mk(null,true);await W(pg,500);
 await shot(pg,'A01a-welcome-wave','A · Onboarding','Welcome (Pip waving)','First moment after launch',{settle:300});
 await shot(pg,'A01b-welcome','A · Onboarding','Welcome (settled)','',{settle:2500});
 await pg.click('.wform button');await W(pg,700);await shot(pg,'A02-where','A · Onboarding','Step 1 · Where to (empty)');
 await pg.fill('#o-dest','Orlando');await shot(pg,'A03-where-filled','A · Onboarding','Step 1 · Where to (filled)','',{settle:300});
 await pg.click('.onb [data-onb=next]');await W(pg,700);await shot(pg,'A04-when','A · Onboarding','Step 2 · Dates (default)');
 await pg.click('[data-onb=day] >> nth=1');await pg.click('[data-onb=n+]').catch(()=>{});await pg.click('[data-onb=n+]').catch(()=>{});await shot(pg,'A05-when-chosen','A · Onboarding','Step 2 · Dates (day chosen, nights adjusted)');
 await pg.click('.onb [data-onb=next]');await W(pg,700);await shot(pg,'A06-type','A · Onboarding','Step 3 · Trip type (default selection)');
 await pg.click('[data-onb=type][data-v=road]');await shot(pg,'A07a-type-road','A · Onboarding','Step 3 · Trip type (road trip chosen)','',{settle:400});
 await pg.click('[data-onb=type][data-v=flight]');await shot(pg,'A07b-type-flight','A · Onboarding','Step 3 · Trip type (flight chosen)','',{settle:400});
 await pg.click('.onb [data-onb=next]');await W(pg,700);await pg.fill('#o-name','Matt');await shot(pg,'A08-who','A · Onboarding','Step 4 · Travelers (you)');
 await pg.fill('#o-pname','Danielle');await pg.click('[data-onb=padd][data-v=adult]');await pg.fill('#o-pname','Ava');await pg.click('[data-onb=padd][data-v=toddler]');await shot(pg,'A09-who-added','A · Onboarding','Step 4 · Travelers (added)');
 await pg.click('.onb [data-onb=next]');await W(pg,700);await shot(pg,'A10-review','A · Onboarding','Step 5 · Review');
 await pg.click('.onb [data-onb=next]');await W(pg,1500);await shot(pg,'A11-list','A · Onboarding','Step 6 · Initial packing list');
 await sc(pg,1e5);await shot(pg,'A12-list-end','A · Onboarding','Step 6 · Packing list (scrolled to end, groups)');
 await pg.click('.onb [data-onb=next]');await W(pg,600);await shot(pg,'A13a-complete-arrival','A · Onboarding','Completion · first trip screen (arrival)','Pip greets the new trip',{settle:200});
 await shot(pg,'A13b-complete','A · Onboarding','Completion · first trip screen (settled)','',{settle:3500});
 await pg.context().close()});

/* ---------- B. home + packing ---------- */
await step('home-empty',async()=>{const pg=await mk(seed({trips:[],cur:null}));await shot(pg,'B01-home-no-trip','B · Home','Home, no active trip (empty state)');await pg.context().close()});
await step('home-0',async()=>{const pg=await mk(seed({coach:1,trips:[{pct:0}]}),true);await W(pg,500);
 await shot(pg,'B02a-home-0-arrival','B · Home','Home · 0% packed · arrival wave','',{settle:250});
 await shot(pg,'B02b-home-0-coach','B · Home','Home · 0% packed · first-run coach tip','',{settle:3000});
 await pg.click('[data-act=coachok]').catch(()=>{});await sc(pg,0);await W(pg,700);await shot(pg,'B03-home-0','B · Home','Home · 0% packed (settled)');
 await room(pg,'P-cheeks-00','F · Pip and environment','Room crop · cheeks empty (0%)');
 await sc(pg,320);await shot(pg,'B03b-home-0-scrolled','B · Home','Home · 0% packed · scrolled (compact room)');
 await pg.context().close()});
for(const [pct,id] of [[.1,'10'],[.25,'25'],[.5,'50'],[.75,'75'],[.9,'90'],[1,'100']])await step('home-'+id,async()=>{const pg=await mk(seed({trips:[{pct}]}));
 if(['25','50','75','100'].includes(id))await shot(pg,`B04-home-${id}`,'B · Home',`Home · ${id}% packed`,id==='100'?'Main list done, Heading out highlighted':'');
 await room(pg,`P-cheeks-${id}`,'F · Pip and environment',`Room crop · cheek progression (${id}%)`);
 if(id==='50'){await sc(pg,320);await shot(pg,'B05-home-50-scrolled','B · Home','Home · 50% · scrolled, compact room with meter');}
 await pg.context().close()});
await step('sections',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));
 await secTo(pg,'Buy or prep');await shot(pg,'B06-state-buy','B · Home','Item states · Buy or prep section');
 await secTo(pg,'To pack');await shot(pg,'B07-state-topack','B · Home','Item states · To pack (unpacked) section');
 await secTo(pg,'Pack last');await shot(pg,'B08-state-last','B · Home','Item states · Pack last section');
 await openSec(pg,'Packed');await secTo(pg,'Packed');await shot(pg,'B09-state-packed','B · Home','Item states · Packed section (expanded)');
 await sc(pg,0);for(const s of await pg.$$('#app details.sec[open] > summary'))await s.click().catch(()=>{});await W(pg,600);await sc(pg,300);await shot(pg,'B10-sections-collapsed','B · Home','All sections collapsed');
 await pg.context().close()});
await step('item-options',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));const opt=n=>pg.locator('#app [data-act=opt]').filter({hasText:n}).first();
 await secTo(pg,'To pack',200);await tap(pg,opt('Toothbrush'));await W(pg,600);await shot(pg,'B11-item-options','B · Home','Item options · menu on an unpacked item','Pack last, amount, remove, per-person');await esc(pg);
 await tap(pg,opt('Toothpaste'));await W(pg,500);const pp=pg.locator('#ctx button').filter({hasText:/Pack or skip/}).first();if(await pp.count()){await pp.click().catch(()=>{});await W(pg,600)}await shot(pg,'B12-item-options-person','B · Home','Item options · per-person actions (shared item)');await esc(pg);
 await secTo(pg,'Pack last',200);await tap(pg,opt('Wallet'));await W(pg,600);await shot(pg,'B13-item-options-last','B · Home','Item options · pack-last item');await esc(pg);
 await secTo(pg,'Buy or prep',200);await tap(pg,opt('Ponchos'));await W(pg,600);await shot(pg,'B13b-item-options-buy','B · Home','Item options · buy/prep item');await esc(pg);
 await secTo(pg,'To pack',300);await pg.fill('#ai-name','Rain jacket').catch(()=>{});await W(pg,400);await shot(pg,'B14-add-item','B · Home','Add item (typed)');
 await pg.context().close()});
await step('toast',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await secTo(pg,'To pack',200);await tap(pg,pg.locator('#app [data-act=adv][aria-label*="Toothbrush"]').first());await W(pg,600);await shot(pg,'B15-toast-packed','B · Home','Feedback · item packed toast with Undo','',{settle:200});await pg.context().close()});
await step('weather',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await sc(pg,0);await sc(pg,330);await W(pg,500);await shot(pg,'B16-weather-suggestions','B · Home','Weather suggestions card + people filter');await pg.locator('#app [data-act=pf]').nth(1).click();await W(pg,500);await shot(pg,'B17-filter-person','B · Home','People filter · Matt selected');await pg.context().close()});
await step('cheers',async()=>{const ls=seed({trips:[{pct:1,remain:'Tablet'}]});const pg=await mk(ls);await secTo(pg,'To pack',160);await tap(pg,pg.locator('#app [data-act=adv]').first());await W(pg,900);await shot(pg,'B18-cheeks-full','B · Home','Celebration · cheeks full','',{settle:600});await pg.context().close()});
await step('empty-trip',async()=>{const pg=await mk(seed({trips:[{items:[],t:{items:[]}}]}));await shot(pg,'B19-empty-list','B · Home','Empty state · trip with no items');await pg.context().close()});

/* heading out */
await step('leave',async()=>{const pg=await mk(seed({trips:[{pct:.7,t:{start:day(1)}}]}));await pg.locator('[data-act=leave]').first().scrollIntoViewIfNeeded();await pg.locator('[data-act=leave]').first().click();await W(pg,900);
 await shot(pg,'B20-heading-out','B · Heading out','Heading out · items still to grab');
 await pg.locator('[data-act=lvwho]').nth(1).click();await W(pg,500);await shot(pg,'B21-heading-out-person','B · Heading out','Heading out · filtered to one person');
 await pg.locator('[data-act=lvwho]').first().click();await W(pg,400);await pg.locator('[data-act=lvtog]').first().click();await W(pg,600);await shot(pg,'B22-heading-out-toggled','B · Heading out','Heading out · item grabbed');
 await pg.evaluate(()=>{const w=document.querySelector('#leave .wrap');if(w)w.scrollTo(0,1e5);document.querySelector('#leave').scrollTo(0,1e5)});await W(pg,400);await shot(pg,'B23-heading-out-scrolled','B · Heading out','Heading out · scrolled (travel bag, buy items)');
 await pg.context().close()});
await step('leave-done',async()=>{const pg=await mk(seed({trips:[{pct:1,t:{start:day(1)}}]}));await pg.locator('[data-act=leave]').first().scrollIntoViewIfNeeded();await pg.locator('[data-act=leave]').first().click();await W(pg,1400);
 await shot(pg,'B24-heading-out-all-set','B · Heading out','Heading out · all set (celebration)','',{settle:900});
 await pg.locator('[data-act=outdoor]').first().click();await W(pg,1200);await shot(pg,'B25-out-the-door','B · Heading out','After "I’m out the door"','',{settle:1500});
 await pg.context().close()});
/* away + review + finish */
await step('away',async()=>{const away=[{pct:.8,t:{start:day(-1),nights:4,outAt:Date.now()-86400000}}];const pg=await mk(seed({trips:away}));await shot(pg,'B26-away','B · Trip completion','Away from home (trip in progress)','',{settle:1500});
 for(const [a,id,t] of [['ckday','B27-away-daybag','Day bag'],['cksweep','B28-away-sweep','Checkout sweep']]){const bt=pg.locator(`[data-act=${a}]`).first();if(await bt.count()){await bt.scrollIntoViewIfNeeded();await bt.click();await W(pg,800);await shot(pg,id,'B · Trip completion',t,'',{settle:2200});await esc(pg);await pg.evaluate(()=>{const c=document.querySelector('.ckl');if(c)c.hidden=true});await W(pg,300)}}
 await pg.context().close()});
await step('review',async()=>{const t=withVerd({id:'t1',phase:'review',pct:1,t:{name:'Orlando',type:'flight',start:day(-6),nights:4,phase:'review'},verd:['Tablet','Light jacket','Pajamas','Headphones']});
 const ls=seed({trips:[Object.assign({},t,{t:t.t,items:t.items})]});const pg=await mk(ls,true);await W(pg,3000);await shot(pg,'B29-review','B · Trip completion','Home from the trip · what didn’t you use?','',{settle:1500});
 await sc(pg,360);await shot(pg,'B30-review-list','B · Trip completion','Review list (used vs unused)');
 await sc(pg,1e5);await shot(pg,'B31-review-finish','B · Trip completion','Review · Finish trip');
 const f=pg.locator('[data-act=finish]').first();if(await f.count()){await f.click();await W(pg,1500);await shot(pg,'B32-after-finish','B · Trip completion','After finishing a trip','',{settle:1500})}
 await pg.context().close()});

/* ---------- C. closet ---------- */
await step('closet',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await pg.click('#tab-closet');await W(pg,800);
 await shot(pg,'C01-closet','C · Closet','Closet (top: day packs)');
 await pg.locator('.pkrow').first().evaluate(e=>e.scrollTo(e.scrollWidth,0));await W(pg,400);await shot(pg,'C02-daypacks-scrolled','C · Closet','Day packs shelf (scrolled sideways)');
 await pg.locator('.pkt[data-act=pkopen]').first().click();await W(pg,800);await shot(pg,'C03-pack-editor','C · Closet','Day pack customisation · editor (default selection)');
 await pg.locator('#pkd [data-pk=icon][data-v=pool]').click();await pg.locator('#pkd [data-pk=col]').nth(5).click();await W(pg,500);await shot(pg,'C04-pack-editor-changed','C · Closet','Day pack customisation · icon and colour changed (selected vs unselected)');
 await dlgScroll(pg,'#pkd',1e5);await W(pg,300);await shot(pg,'C05-pack-editor-end','C · Closet','Day pack editor · item list, add field, actions');
 await pg.locator('#pkd [data-pk=del]').click();await W(pg,700);await shot(pg,'C06-pack-delete-confirm','C · Closet','Confirmation · delete day pack');await esc(pg);
 await pg.keyboard.press('Escape');await W(pg,600);
 await pg.locator('[data-act=pknew]').click();await W(pg,800);await shot(pg,'C07-pack-new','C · Closet','New day pack (blank editor)');await esc(pg);await W(pg,400);
 await pg.context().close()});
await step('closet-kits',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await pg.click('#tab-closet');await W(pg,800);
 await pg.locator('[data-act=foldall]').click();await W(pg,600);await secTo(pg,'Clothes',130);await shot(pg,'C08-categories-expanded','C · Closet','Item categories expanded');
 await secTo(pg,'Toiletries',130);await shot(pg,'C09-categories-more','C · Closet','Item categories (further down)');
 await secTo(pg,'Clothes',130);await tap(pg,pg.locator('[data-act=more]').first());await W(pg,600);await secTo(pg,'Clothes',130);await shot(pg,'C10-item-options','C · Closet','Closet item · options (selected/unselected toggles)');
 const rn=pg.locator('[data-act=cren]').first();if(await rn.count()){await rn.click();await W(pg,500);await shot(pg,'C11-item-rename','C · Closet','Closet item · renaming')}
 await pg.keyboard.press('Escape');await W(pg,400);
 await sc(pg,0);await W(pg,300);await pg.fill('#c-name','Rain poncho');await pg.selectOption('#c-kit','Theme park').catch(()=>{});await tap(pg,pg.locator('#c-name'));await shot(pg,'C12-add-item','C · Closet','Adding an item (typed, category chosen)');
 await sc(pg,0);await secTo(pg,'To buy',130).catch(()=>{});await shot(pg,'C13-to-buy','C · Closet','Closet · To buy list');
 await pg.context().close()});

/* ---------- D. trip management ---------- */
await step('trips',async()=>{const ls=seed({trips:UP.concat(DONE.map(withVerd).map(d=>({id:d.id,items:d.items,t:d.t,pct:1}))) });const pg=await mk(ls);
 await pg.click('#tpick');await W(pg,700);await shot(pg,'D01-trips-sheet','D · Trip management','Trip switcher sheet');
 await pg.locator('.tl-new[data-act=new]').click();await W(pg,900);await shot(pg,'D02-new-trip','D · Trip management','New trip · empty form (iPhone layout)');
 await pg.fill('#f-name','Austin');await pg.locator('#f-type button').nth(1).click().catch(()=>{});await W(pg,500);await shot(pg,'D03-new-trip-filled','D · Trip management','New trip · filled, road trip type');
 await dlgScroll(pg,'#dlg',420);await W(pg,400);await shot(pg,'D04-new-trip-people','D · Trip management','New trip · who’s going / people editing');
 await pg.fill('#f-pname','Grandma').catch(()=>{});await pg.locator('.pages [data-page=adult]').click().catch(()=>{});await W(pg,400);await shot(pg,'D05-new-trip-person-added','D · Trip management','Family members · person added');
 await dlgScroll(pg,'#dlg',1e5);await W(pg,400);await shot(pg,'D06-new-trip-bottom','D · Trip management','New trip · kits to bring and items');
 const fi=pg.locator('.fitems summary');if(await fi.count()){await fi.click();await W(pg,500);await dlgScroll(pg,'#dlg',1e5);await W(pg,300);await shot(pg,'D07-new-trip-items','D · Trip management','New trip · item preview expanded')}
 await dlgScroll(pg,'#dlg',0);await pg.locator('#f-type button').last().click().catch(()=>{});await W(pg,700);await shot(pg,'D08-new-trip-day','D · Trip management','New trip · day trip (day pack selection)');
 const pk=pg.locator('#f-packs button, #f-packs label');if(await pk.count()){await dlgScroll(pg,'#dlg',500);await pk.first().click().catch(()=>{});await W(pg,500);await shot(pg,'D09-day-packs-selected','D · Trip management','Day pack selection · one selected')}
 await esc(pg);await W(pg,500);await shot(pg,'D10-discard-confirm','D · Trip management','Confirmation · discard unsaved trip','',{settle:400});
 await pg.locator('dialog.asheet button').filter({hasText:/Discard trip/}).click();await W(pg,700);
 await pg.click('#tpick');await W(pg,600);await pg.locator('#tripsd [data-act=edit]').click();await W(pg,900);await shot(pg,'D11-edit-trip','D · Trip management','Edit trip');
 await dlgScroll(pg,'#dlg',1e5);await W(pg,400);await shot(pg,'D12-edit-trip-end','D · Trip management','Edit trip · bottom (delete trip)');
 const del=pg.locator('#f-del');if(await del.count()&&await del.isVisible()){await del.click();await W(pg,700);await shot(pg,'D13-delete-confirm','D · Trip management','Confirmation · delete trip');await cancelSheet(pg)}
 await esc(pg).catch(()=>{});await esc(pg).catch(()=>{});
 await pg.evaluate(()=>{document.querySelectorAll('dialog[open]').forEach(d=>d.close())});await W(pg,500);
 await pg.click('#tpick');await W(pg,600);await pg.locator('#tripsd [data-act=goto]').nth(1).click();await W(pg,1500);await shot(pg,'D14-switched-trip','D · Trip management','Trip switched (Lake house, road trip)','',{settle:2000});
 await pg.click('#tab-history');await W(pg,900);await shot(pg,'D15-past-trips','D · Trip management','Past trips');
 await sc(pg,500);await shot(pg,'D16-past-trips-scrolled','D · Trip management','Past trips · scrolled (completed trip details)');
 await sc(pg,0);const hf=pg.locator('[data-act=hf]').nth(1);if(await hf.count()){await hf.click();await W(pg,600);await shot(pg,'D17-past-filter','D · Trip management','Past trips · filtered by trip type')}
 await pg.locator('[data-act=rmtrip]').first().click().catch(()=>{});await W(pg,700);await shot(pg,'D18-past-remove-confirm','D · Trip management','Confirmation · remove a past trip');await cancelSheet(pg);
 await pg.context().close()});
await step('history-empty',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await pg.click('#tab-history');await W(pg,900);await shot(pg,'D19-past-empty','D · Trip management','Past trips · empty state');await pg.context().close()});
await step('trip-state-after-review',async()=>{const ls=seed({trips:[{pct:.5},{id:'t6',pct:1,t:{name:'Chicago',type:'flight',start:day(-8),nights:3,phase:'done'}}]});const pg=await mk(ls);await pg.click('#tab-history');await W(pg,800);const lk=pg.locator('[data-act=like]').first();if(await lk.count()){await lk.scrollIntoViewIfNeeded();await lk.click();await W(pg,1000);await shot(pg,'D20-pack-like-this','D · Trip management','"Pack like this" from a past trip')}await pg.context().close()});

/* ---------- E. settings + secondary ---------- */
await step('settings',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await pg.click('#appr-btn');await W(pg,900);
 await shot(pg,'E01-settings','E · Settings','Settings (household, appearance)');
 await dlgScroll(pg,'#setd',320);await W(pg,400);await shot(pg,'E02-settings-appearance','E · Settings','Settings · appearance, squeaks, tilt');
 await pg.locator('#s-sound button').nth(1).click();await pg.locator('#s-tilt button').first().click();await W(pg,400);await shot(pg,'E03-settings-toggles','E · Settings','Settings · toggles switched');
 await dlgScroll(pg,'#setd',1e5);await W(pg,400);await shot(pg,'E04-settings-data','E · Settings','Settings · your data and about');
 await pg.locator('#s-reset').click();await W(pg,700);await shot(pg,'E05-reset-confirm','E · Settings','Confirmation · start over');await cancelSheet(pg);
 await dlgScroll(pg,'#setd',0);await pg.locator('[data-act=housereset]').click().catch(()=>{});await W(pg,700);await shot(pg,'E06-household-changed','E · Settings','Family members · "just me" chosen','',{settle:600});
 await pg.context().close()});
await step('failsave',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await pg.evaluate(()=>{Storage.prototype.setItem=function(){throw new Error('QuotaExceededError')}});await secTo(pg,'To pack',160);await tap(pg,pg.locator('#app [data-act=adv]').first());await W(pg,1500);await sc(pg,0);await shot(pg,'E07-save-failed','E · Settings','Feedback · “changes aren’t saving” banner','',{settle:800});await pg.context().close()});
/* ---------- F. Pip + environment ---------- */
await step('pip',async()=>{const pg=await ctxPage(b,MODE,seed({trips:[{pct:.5}]}),PORT,false,true);await W(pg,1500);
 const js=(code)=>pg.evaluate(`(()=>{const sb=document.querySelector('#app .scenebar');const R=__pip.api.rig(sb);${code}})()`);
 for(const [p,n,t] of [[0,'water','Pip at the water bottle'],[.5,'mid','Pip in the middle'],[1,'wheel','Pip at the wheel']]){await js(`__pip.api.setP(sb,${p})`);await W(pg,1500);await room(pg,`P-pos-${n}`,'F · Pip and environment',t,'Position driven by phone tilt in the real app',{settle:300})}
 await js(`__pip.api.setP(sb,.5)`);await W(pg,1500);
 for(const f of ['neutral','happy','excited','curious','surprised','content','playful','sleepy','huff','embarrassed']){await js(`__pip.api.face(R,'${f}',.2)`);await W(pg,700);await shot(pg,`P-face-${f}`,'F · Pip and environment',`Pip expression · ${f}`,'Close-up',{settle:150,clip:{x:60,y:150,width:270,height:215}})}
 await pg.context().close();
 const pn=await mk(seed({trips:[{pct:.5}]}));await W(pn,2500);
 const run=(n)=>pn.evaluate(`(()=>{const R=__pip.api.rig(document.querySelector('#app .scenebar'));__pip.api.run(R,'${n}',(R,c)=>__pip.api.idle.${n}(R,c),'idle')})()`);
 await run('doze');await W(pn,2500);await room(pn,'P-doze','F · Pip and environment','Pip dozing (idle, eyes closing)','',{settle:200});
 await run('nap');await W(pn,4500);await room(pn,'P-nap','F · Pip and environment','Pip napping (idle)','Sleeping sprite with zz',{settle:200});
 await pn.context().close()});
for(const ty of ['flight','road','park','camp','train','cruise','day'])await step('room-'+ty,async()=>{const pg=await ctxPage(b,MODE,seed({trips:[{pct:.5,t:{type:ty,name:{flight:'Orlando',road:'Lake house',park:'Disney',camp:'Yosemite',train:'Boston',cruise:'Alaska',day:'Zoo day'}[ty]}}]}),PORT,false,true);await room(pg,`P-room-${ty}`,'F · Pip and environment',`Cage with ${ty} trip props`,'Postcard and calendar props per trip type');await pg.context().close()});
await step('compact',async()=>{const pg=await mk(seed({trips:[{pct:.5}]}));await sc(pg,400);await W(pg,700);await shot(pg,'P-compact-room','F · Pip and environment','Collapsed room (compact header with meter) over the card','',{clip:{x:0,y:0,width:390,height:260}});await pg.context().close()});

{let old=[];try{old=JSON.parse(fs.readFileSync(`${OUT}/${MODE}/manifest.json`))}catch(e){}const ids=new Set(manifest.map(m=>m.id));fs.writeFileSync(`${OUT}/${MODE}/manifest.json`,JSON.stringify(old.filter(m=>!ids.has(m.id)).concat(manifest),null,1))}console.log(MODE,'shots',manifest.length,'fails',fails.length);fs.writeFileSync(`${OUT}/${MODE}/fails.txt`,fails.join('\n'));
await b.close();srv.close()})();
