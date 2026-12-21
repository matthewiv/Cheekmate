/* Capture the review shots of the final Closet (390x844, DPR 2, reduced motion, light unless noted).
   Serve the repo root first:  python3 -m http.server 8765
   Then:  node design-iterations/closet-final/tools/shots.js [port] [outdir]
   Writes PNGs; tools/webp.py converts them to WebP in shots/. Needs Playwright (preinstalled in cloud sessions). */
const { chromium } = require('playwright');
const port = process.argv[2] || 8765, out = process.argv[3] || 'shots-png';
const base = `http://localhost:${port}/design-iterations/closet-final/`;
const UNI = 'Ava’s purple unicorn water bottle with the spare lid';
const TRAY = `scrollTo(0,document.querySelector('.iv-tray').getBoundingClientRect().top+scrollY-70)`;
const STATES = [
  ['1-home', 'inv=default', null],
  ['2-category', 'inv=default', `INV.set({cat:'Kids'});` + TRAY],
  ['3-empty', 'inv=default', `INV.set({cat:'Outdoors'});` + TRAY],
  ['4-detail', 'inv=default', `INV.set({cat:'Kids'});INV.openByName(${JSON.stringify(UNI)})`],
  ['5-daypack', 'inv=default', `INV.openPack('Beach')`],
  ['6-add-custom', 'inv=default&add=1', `const n=document.getElementById('c-name');n.value='Grandpa’s fishing rod';document.getElementById('c-kit').value='Outdoors';n.dispatchEvent(new Event('input',{bubbles:true}))`],
  ['7-select', 'inv=default&sel=1', `INV.set({cat:'Kids'});const p=()=>document.querySelectorAll('[data-inv=pick]');p()[1].click();p()[3].click();` + TRAY],
  ['8-dark', 'inv=default&theme=dark', `INV.set({cat:'Beach'});` + TRAY],
  ['9-large-dark', 'inv=large&theme=dark', `scrollTo(0,420)`],
  ['10-detail-dark', 'inv=default&theme=dark', `INV.openByName('Sunglasses')`],
  ['11-plain', 'inv=default&wall=plain', null],
  ['12-pinned', 'inv=default', `scrollTo(0,820)`],
  ['13-pinned-large-dark', 'inv=large&theme=dark', `INV.set({cat:'Clothes'});scrollTo(0,900)`],
  ['14-long-names', 'inv=default', `INV.set({cat:'Kids'});` + TRAY],
];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(STATES.map(async ([name, qs, js]) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce', hasTouch: true, isMobile: true });
    const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, e.message));
    await p.goto(`${base}app/index.html?${qs}`); await p.waitForTimeout(3000);
    if (js) { await p.evaluate(js); await p.waitForTimeout(700); }
    await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.id !== 'c-name' && document.activeElement.blur());
    await p.screenshot({ path: `${out}/${name}.png` }); await c.close(); console.log(name);
  }));
  await b.close();
})();
