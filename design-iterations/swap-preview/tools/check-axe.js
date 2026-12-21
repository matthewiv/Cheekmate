/* axe-core scan (WCAG 2 A/AA + best practice, colour contrast on) of the swapped Trip and Closet, light and dark, several states.
   Needs node_modules/axe-core (npm install --no-save axe-core). Serve the repo root on 8765, then: node design-iterations/swap-preview/tools/check-axe.js */
const { chromium } = require('playwright'); const AXE = require('fs').readFileSync(require('path').resolve(__dirname, '../../../node_modules/axe-core/axe.min.js'), 'utf8');
const ST = {
  trip: [['to-pack', ''], ['kit', "document.querySelector('.sw-nav [aria-label^=Kids]').click()"], ['buy', "document.querySelector('.sw-nav [aria-label^=\"Buy or prep\"]').click()"], ['packed', "document.querySelector('.sw-nav [aria-label^=Packed]').click()"]],
  closet: [['closed', ''], ['open', "INV.openDrawer('Kids')"], ['detail', "INV.openByName('Phone charger')"], ['groups', "document.querySelector('[data-inv=groups]').click()"], ['search', "document.querySelector('[data-inv=search]').click()"]],
};
(async () => { const b = await chromium.launch(); let bad = 0;
  for (const th of ['light', 'dark']) for (const [view, sts] of Object.entries(ST)) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce' }); const p = await c.newPage();
    await p.goto(`http://localhost:8765/design-iterations/swap-preview/app/index.html?inv=default&theme=${th}#${view}`); await p.waitForTimeout(2800); await p.addScriptTag({ content: AXE });
    for (const [n, js] of sts) { if (js) { await p.evaluate(js); await p.waitForTimeout(450); }
      const res = await p.evaluate(() => axe.run({ include: [['#app'], ['.iv-detail']] }, { runOnly: ['wcag2a', 'wcag2aa', 'best-practice'], rules: { 'color-contrast': { enabled: true } } }).then(r => r.violations.map(x => x.id + '(' + x.impact + '):' + x.nodes.length + ' ' + x.nodes.slice(0, 3).map(n => n.target.join(' ')).join(' | '))));
      if (res.length) { bad++; console.log(view, th, n, '\n  ' + res.join('\n  ')); } }
    await c.close(); }
  console.log(bad ? 'axe: ' + bad + ' states with findings' : 'axe: no violations (Trip 4 states, Closet 5 states, light and dark)'); await b.close(); })();
