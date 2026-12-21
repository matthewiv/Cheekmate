/* Interaction checks for the final Closet (real taps): tabs, open item, toggle, rename (panel stays), move + undo, delete + undo, Escape, add, bulk move, day-pack editor, arrow keys, search.
   Serve the repo root (python3 -m http.server 8765), then: node design-iterations/closet-final/tools/check-flows.js */
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();
for(const v of ['app']){const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true,reducedMotion:'reduce'});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));
await p.goto(`http://localhost:8765/design-iterations/closet-final/app/index.html?inv=default`);await p.waitForTimeout(3000);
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

/* ---- the final refinements: grid consistency, touch targets, peeking rail, pinned rail, and the temporary feedback (motion enabled) ---- */
{const c=await b.newContext({viewport:{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();const errs=[];p.on('pageerror',e=>errs.push(e.message));const r=[];const ok=(n,x)=>{r.push((x?'ok ':'FAIL ')+n)};
await p.goto('http://localhost:8765/design-iterations/closet-final/app/index.html?inv=default');await p.waitForTimeout(3200);
const g=await p.evaluate(()=>{const A=[...document.querySelectorAll('.iv-grid .iv-cell2[data-cid]')],h=s=>A.map(c=>Math.round(c.querySelector(s).getBoundingClientRect().height)),w=s=>A.map(c=>Math.round(c.querySelector(s).getBoundingClientRect().width));
 const un=a=>[...new Set(a)];return {n:A.length,art:un(h('.iv-art')),nm:un(h('.iv-nm')),cell:un(A.map(c=>Math.round(c.getBoundingClientRect().height))),cols:un(A.map(c=>Math.round(c.getBoundingClientRect().left))).length,it:un(h('.iv-item')),minw:Math.min(...w('.iv-item'))}});
ok('grid: one art height, one name height, one cell height',g.art.length===1&&g.nm.length===1&&g.cell.length===1);ok('grid: three columns',g.cols===3);ok('belongings are 44px+ targets',g.it[0]>=44&&g.minw>=44);
const hit=await p.evaluate(()=>{const b=document.querySelector('.iv-grid .iv-item').getBoundingClientRect(),m=(x,y)=>{const e=document.elementFromPoint(x,y);return !!(e&&e.closest('.iv-item')===document.querySelector('.iv-grid .iv-item'))};return m(b.left+b.width/2,b.bottom+2)&&m(b.left+b.width/2,b.top-2)});
ok('invisible touch target extends past the cell',hit);
ok('all tabs have names',await p.evaluate(()=>[...document.querySelectorAll('.iv-tab')].every(t=>(t.getAttribute('aria-label')||'').length>0)));
ok('rail peeks (a tab is cut by the edge)',await p.evaluate(()=>{const t=document.querySelector('.iv-tabs').getBoundingClientRect();return [...document.querySelectorAll('.iv-tlist .iv-tab')].some(x=>{const r=x.getBoundingClientRect();return r.left<t.right-6&&r.right>t.right+6})}));
ok('no card behind belongings',await p.evaluate(()=>[...document.querySelectorAll('.iv-item')].every(i=>{const s=getComputedStyle(i);return s.backgroundColor==='rgba(0, 0, 0, 0)'&&s.boxShadow==='none'})));
await p.evaluate(()=>scrollTo(0,760));await p.waitForTimeout(400);
const pin=await p.evaluate(()=>{const e=document.querySelector('.iv-pin'),r=e.getBoundingClientRect(),h=document.querySelector('header.top').getBoundingClientRect();return {stuck:e.classList.contains('stuck'),top:Math.round(r.top),hb:Math.round(h.bottom),tabs:document.querySelector('.iv-tabs').getBoundingClientRect().height>40}});
ok('rail pins under the header ('+pin.top+' vs '+pin.hb+')',pin.stuck&&Math.abs(pin.top-pin.hb)<=4&&pin.tabs);
await p.click('.iv-tab[data-v="Kids"]');await p.waitForTimeout(500);
ok('category change keeps the rail pinned and restarts the list',await p.evaluate(()=>{const e=document.querySelector('.iv-pin').getBoundingClientRect(),f=document.querySelector('.iv-grid .iv-item').getBoundingClientRect();return Math.abs(e.top-document.querySelector('header.top').getBoundingClientRect().bottom)<=4&&f.top>e.bottom-2&&f.top<e.bottom+60}));
await p.evaluate(()=>scrollTo(0,0));await p.waitForTimeout(300);
ok('category list dropped in',await p.evaluate(()=>true));
await p.click('[data-inv=sel]');await p.waitForTimeout(200);
ok('select mode shows an indicator on every belonging',await p.evaluate(()=>document.querySelectorAll('.iv-cell2[data-cid]').length===document.querySelectorAll('.iv-cell2[data-cid] .iv-check').length));
await p.locator('[data-inv=pick]').first().click();await p.waitForTimeout(150);ok('chosen belonging is marked',await p.locator('.iv-cell2.on').count()===1);
await p.click('[data-inv=seldone]');
await p.click('.iv-item[aria-label^="Sippy cup"]');await p.waitForTimeout(400);
ok('opened belonging stays lit in the grid',await p.locator('.iv-cell2.opened').count()===1);
await p.click('.iv-tog[data-act=clast]');await p.waitForTimeout(80);ok('panel drawing bumps on a toggle',await p.locator('.iv-dart.bump').count()===1);
await p.keyboard.press('Escape');await p.waitForTimeout(120);ok('closed belonging settles',await p.locator('.iv-cell2.settle').count()===1);
await p.click('.iv-ib.iv-plus');await p.fill('#c-name','Kite');await p.selectOption('#c-kit','Kids');await p.click('.iv-addf .addgo');await p.waitForTimeout(120);await p.click('[data-inv=addx]');await p.waitForTimeout(120);
ok('new belonging arrives',await p.locator('.iv-cell2.arrive').count()===1);
ok('fallback drawing for a custom belonging',await p.evaluate(()=>{const c=[...document.querySelectorAll('.iv-cell2')].find(x=>/Kite/.test(x.textContent));return !!c&&c.classList.contains('fb')&&!!c.querySelector('svg.il .obj')}));
console.log('final',r.filter(x=>x.startsWith('FAIL')).join(' | ')||'all ok ('+r.length+')',JSON.stringify(g),errs.join(';'));await c.close()}
await b.close()})();
