/* Interaction checks for A, B, C with real taps: tabs, open item, toggle, rename (panel stays), move + undo, delete + undo, Escape, add, bulk move, day-pack editor, arrow keys, search.
   Serve the repo root (python3 -m http.server 8765), then: node design-iterations/closet-inventory/tools/check-flows.js */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const v of ['a','b','c']){const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:8765/design-iterations/closet-inventory/${v}/index.html?inv=default`);await p.waitForTimeout(3000);
const r=[];const db=async f=>{await p.waitForTimeout(600);return p.evaluate(f)};const ok=(n,x)=>{r.push((x?'ok ':'FAIL ')+n);};
await p.click('.iv-tab[data-v="Kids"]');ok('tab Kids',await p.locator('.iv-cell2[data-cid]').count()===7);
await p.click('.iv-item[aria-label^="Sippy cup"]');ok('detail opens',await p.locator('.iv-detail h2').textContent()==='Sippy cup');
ok('focus in sheet',await p.evaluate(()=>!!document.activeElement.closest('.iv-detail')));
const t=p.locator('.iv-tog[data-act=cnight]');const was=await t.getAttribute('aria-pressed');await t.click();ok('toggle per night',await p.locator('.iv-tog[data-act=cnight]').getAttribute('aria-pressed')!==was);
ok('still open after toggle',await p.locator('.iv-detail').count()===1);
await p.click('.iv-act[data-act=cren]');await p.fill('#ren','Sippy cups');await p.keyboard.press('Enter');await p.waitForTimeout(200);
ok('renamed',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.some(i=>i.name==='Sippy cups')));
ok('sheet after rename', await p.locator('.iv-detail').count());
if(await p.locator('.iv-detail').count()===0){await p.click('.iv-item[aria-label^="Sippy cups"]')}
await p.click('.iv-detail [data-inv=move]');await p.click('.iv-glist [data-v="Beach"]');await p.waitForTimeout(100);
ok('moved to Beach',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.find(i=>i.name==='Sippy cups').kit==='Beach'));
await p.click('#undo');ok('undo move',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.find(i=>i.name==='Sippy cups').kit==='Kids'));
if(await p.locator('.iv-detail').count()===0){await p.click('.iv-item[aria-label^="Sippy cups"]')}
await p.click('.iv-act[data-act=rmc]');ok('deleted',await db(()=>!JSON.parse(localStorage.getItem('pw:closet')).items.some(i=>i.name==='Sippy cups')));
await p.click('#undo');ok('undo delete',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.some(i=>i.name==='Sippy cups')));
await p.keyboard.press('Escape');ok('escape closes',await p.locator('.iv-detail').count()===0);
await p.click('.iv-ib.iv-plus');await p.fill('#c-name','Fishing rod');await p.selectOption('#c-kit','Outdoors');await p.click('.iv-addf .addgo');await p.waitForTimeout(150);
ok('added',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.some(i=>i.name==='Fishing rod'&&i.kit==='Outdoors')));
await p.click('[data-inv=addx]');ok('Outdoors tab appears',await p.locator('.iv-tab[data-v="Outdoors"]').count()===1);
await p.click('[data-inv=sel]');await p.click('.iv-tab[data-v="Kids"]');const picks=p.locator('[data-inv=pick]');await picks.nth(0).click();await picks.nth(1).click();
await p.click('[data-inv=bulkmove]');await p.click('.iv-glist [data-v="Other"]');
ok('bulk move',await db(()=>JSON.parse(localStorage.getItem('pw:closet')).items.filter(i=>i.kit==='Other').length===3));
await p.click('[data-inv=seldone]');
await p.click('.iv-pack[aria-label^="Dog"]');ok('pack editor',await p.evaluate(()=>document.getElementById('pkd').open&&!!document.querySelector('#pkd .iv-pkprev')));
await p.click('#pkd [data-pk=col]:nth-child(3)');ok('preview recolours',await p.evaluate(()=>getComputedStyle(document.querySelector('#pkd .iv-bag')).getPropertyValue('--pc').trim()));
await p.click('#pkd [data-pk=done]');ok('pack closed',await p.evaluate(()=>!document.getElementById('pkd').open));
await p.click('.iv-tab[aria-selected=true]');await p.keyboard.press('ArrowRight');ok('arrow key tabs',await p.evaluate(()=>document.activeElement.getAttribute('aria-selected')==='true'));
await p.click('[data-inv=search]');await p.keyboard.type('sun');ok('search',await p.locator('.iv-cell2[data-cid]').count()>=1);
console.log(v,r.filter(x=>x.startsWith('FAIL')).join(' | ')||'all ok ('+r.length+')',errs.join(';'));await c.close()}
await b.close()})();
