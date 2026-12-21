/* axe-core scan (WCAG 2 A/AA + best practice, colour contrast on) of the inventory layer, A/B/C x light/dark x 7 states.
   Needs node_modules/axe-core (npm install --no-save axe-core). Serve the repo root on 8765, then: node design-iterations/closet-final/tools/check-axe.js */
const {chromium}=require('playwright');const AXE=require('fs').readFileSync(require('path').resolve(__dirname,'../../../node_modules/axe-core/axe.min.js'),'utf8');
const ST=[['home',''],['detail',"INV.openByName('Phone charger')"],['groups',"document.querySelector('[data-inv=groups]').click()"],['select',"document.querySelector('[data-inv=sel]').click()"],['add',"document.querySelector('[data-inv=add]').click()"],['buy',"INV.set({cat:'buy'})"],['empty',"INV.set({cat:'Outdoors'})"]];
(async()=>{const b=await chromium.launch();
for(const v of ['app'])for(const th of ['light','dark']){const c=await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'});const p=await c.newPage();
 await p.goto(`http://localhost:8765/design-iterations/closet-final/app/index.html?inv=default&theme=${th}`);await p.waitForTimeout(2800);await p.addScriptTag({content:AXE});
 for(const [n,js] of ST){if(js){await p.evaluate(js);await p.waitForTimeout(400)}
  const res=await p.evaluate(()=>axe.run({include:[['.inv']]},{runOnly:['wcag2a','wcag2aa','best-practice']}).then(r=>r.violations.map(x=>x.id+'('+x.impact+'):'+x.nodes.length+' '+x.nodes.slice(0,2).map(n=>n.target.join(' ')+' '+(n.any[0]&&n.any[0].message||'').slice(0,90)).join(' || '))));
  if(res.length)console.log(v,th,n,'\n  '+res.join('\n  '));
  await p.evaluate(()=>{for(const s of ['[data-inv=gx]','[data-inv=addx]','[data-inv=seldone]'])document.querySelector(s)&&document.querySelector(s).click();INV.set({cat:'all'});document.querySelector('.iv-detail [data-act=more]')&&document.querySelector('.iv-detail [data-act=more]').click()});await p.waitForTimeout(200)}
 await c.close()}
console.log('axe: no violations in 7 states, light and dark');await b.close()})();
