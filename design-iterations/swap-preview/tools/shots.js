/* Review shots of the swap preview (390x844, DPR 2, reduced motion). Serve the repo root first: python3 -m http.server 8765
   node design-iterations/swap-preview/tools/shots.js [port] [outdir]   then python3 design-iterations/swap-preview/tools/webp.py */
const { chromium } = require('playwright');
const port = process.argv[2] || 8765, out = process.argv[3] || 'shots-png';
const base = `http://localhost:${port}/design-iterations/swap-preview/app/index.html?inv=default`;
const NAV = `scrollTo(0,document.querySelector('.sw-nav').getBoundingClientRect().top+scrollY-66)`;
const DRW = `scrollTo(0,document.querySelector('.sw-closet').getBoundingClientRect().top+scrollY-70)`;
const STATES = [
  ['t1-trip-top', 'trip', '', null],
  ['t2-trip-topack', 'trip', '', NAV],
  ['t3-trip-kit', 'trip', '', `document.querySelector('.sw-nav [aria-label^=Kids]').click();` + NAV],
  ['t4-trip-buy', 'trip', '', `document.querySelector('.sw-nav [aria-label^="Buy or prep"]').click();` + NAV],
  ['t5-trip-packed', 'trip', '', `document.querySelector('.sw-nav [aria-label^=Packed]').click();` + NAV],
  ['t6-trip-dark', 'trip', '&theme=dark', `document.querySelector('.sw-nav [aria-label^=Kids]').click();` + NAV],
  ['c1-closet-closed', 'closet', '', null],
  ['c2-closet-open', 'closet', '', `INV.openDrawer('Kids');` + DRW],
  ['c3-closet-two', 'closet', '', `INV.openDrawer('Clothes');INV.openDrawer('Kids');` + DRW],
  ['c4-closet-detail', 'closet', '', `INV.openDrawer('Kids');INV.openByName('Sippy cup')`],
  ['c5-closet-search', 'closet', '', `document.querySelector('[data-inv=search]').click();` + `const q=document.getElementById('inv-q');q.value='s';q.dispatchEvent(new Event('input',{bubbles:true}));` + DRW],
  ['c6-closet-select', 'closet', '', `INV.openDrawer('Kids');document.querySelector('[data-inv=sel]').click();document.querySelectorAll('[data-inv=pick]')[1].click();` + DRW],
  ['c7-closet-dark', 'closet', '&theme=dark', `INV.openDrawer('Clothes');` + DRW],
  ['c8-closet-daypack', 'closet', '', `INV.openPack('Beach')`],
];
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  await Promise.all(STATES.map(async ([name, view, qs, js]) => {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, reducedMotion: 'reduce', hasTouch: true, isMobile: true });
    const p = await c.newPage(); p.on('pageerror', e => console.log('ERR', name, e.message));
    await p.goto(`${base}${qs}#${view}`); await p.waitForTimeout(3000);
    if (js) { await p.evaluate(js); await p.waitForTimeout(700); }
    await p.evaluate(() => document.activeElement && document.activeElement.blur && document.activeElement.id !== 'inv-q' && document.activeElement.blur());
    await p.screenshot({ path: `${out}/${name}.png` }); await c.close(); console.log(name);
  }));
  await b.close();
})();
