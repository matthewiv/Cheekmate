/* Capture + measure Arena mockups at 390x844 (iPhone 14 profile).
   node shoot.js <outdir> <dpr> <ids,comma> [modes=light,dark] [scenarios=half]
   Writes <outdir>/<id>-<scenario>-<mode>[-s<y>].png and <outdir>/metrics.json (merged).
   Reduced motion keeps Pip still so shots are comparable. */
const {chromium, devices} = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '../../..');
const MIME = {'.html':'text/html','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg','.mp4':'video/mp4','.woff2':'font/woff2','.json':'application/json','.webmanifest':'application/manifest+json'};
const serve = port => new Promise(r => { const s = http.createServer((q, res) => { let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
  const f = path.join(ROOT, p); fs.readFile(f, (e, d) => { if (e) { res.writeHead(404); return res.end(); } res.writeHead(200, {'content-type': MIME[path.extname(f)] || 'application/octet-stream'}); res.end(d); }); }).listen(port, () => r(s)); });
const [OUT, DPR, IDS, MODES = 'light,dark', SCENS = 'half'] = process.argv.slice(2);
fs.mkdirSync(OUT, {recursive: true});
const MF = path.join(OUT, 'metrics.json'); const metrics = fs.existsSync(MF) ? JSON.parse(fs.readFileSync(MF)) : {};

const measure = () => {
  const R = e => { if (!e) return null; const r = e.getBoundingClientRect(); return {x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height), b: Math.round(r.bottom)}; };
  const tabs = document.getElementById('tabs'), fold = tabs ? Math.round(tabs.getBoundingClientRect().top) : innerHeight;
  const vis = e => { const r = e.getBoundingClientRect(); const cs = getComputedStyle(e); return r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && !e.closest('[hidden]') && !e.closest('details:not([open]) > :not(summary)'); };
  const rings = [...document.querySelectorAll('#app [data-act=adv]')].filter(vis);
  const T = window.ARENA && ARENA.api && ARENA.api.cur(); const stage = b => { const li = b.closest('[data-id]'); const it = T && li && T.items.find(i => i.id === li.dataset.id); return it ? it.stage : null; };
  const pack = rings.filter(b => stage(b) === 'pack').sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
  const rowOf = b => b.closest('li, [data-id]') || b;
  const full = pack.filter(b => { const r = rowOf(b).getBoundingClientRect(); return r.top >= 0 && r.bottom <= fold; });
  const tapHit = pack.filter(b => { const r = b.getBoundingClientRect(); return r.top >= 0 && r.bottom <= fold; });
  const small = [...document.querySelectorAll('#app button, #app [role=button], #app summary, #app input, #app select, header button, #tabs button')].filter(vis)
    .filter(e => { const r = e.getBoundingClientRect(); return r.top < fold && r.bottom > 0 && (r.width < 44 || r.height < 44) && !e.closest('.piprig'); })
    .map(e => (e.getAttribute('aria-label') || e.textContent || e.tagName).trim().slice(0, 30) + ` ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
  const sb = document.querySelector('#app .scenebar');
  const arts = sb ? [...sb.querySelectorAll('.art')].map(R) : [];
  const rig = sb && sb.querySelector('.piprig');
  return {fold, firstPack: pack[0] ? R(rowOf(pack[0])).y : null, firstPackRing: pack[0] ? R(pack[0]) : null, firstAnyRing: rings[0] ? R(rowOf(rings[0])).y : null,
    firstPackName: pack[0] ? pack[0].getAttribute('aria-label') : null, rowsAboveFold: full.length, ringsAboveFold: tapHit.length,
    room: R(sb), arts, pip: R(rig), pipScale: rig ? getComputedStyle(rig).scale : null, docH: document.documentElement.scrollHeight, smallTargets: small,
    errs: window.__errs || []};
};

(async () => {
  const port = 8900 + Math.floor(Math.random() * 90); const srv = await serve(port); const b = await chromium.launch();
  for (const id of IDS.split(',')) for (const sc of SCENS.split(',')) for (const mode of MODES.split(',')) {
    const ctx = await b.newContext(Object.assign({}, devices['iPhone 14'], {viewport: {width: 390, height: 844}, deviceScaleFactor: +DPR, colorScheme: mode, serviceWorkers: 'block', reducedMotion: 'reduce', locale: 'en-US', timezoneId: 'America/Chicago'}));
    const pg = await ctx.newPage(); await pg.route('**/*open-meteo.com/**', r => r.abort());
    await pg.addInitScript(() => { window.__errs = []; addEventListener('error', e => window.__errs.push(String(e.message))); });
    await pg.goto(`http://localhost:${port}/design-iterations/arena-trip/${id}/?demo=${sc}&theme=${mode}`);
    await pg.waitForTimeout(3200);
    await pg.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].map(i => i.complete ? 1 : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); });
    await pg.waitForTimeout(500);
    const key = `${id}-${sc}-${mode}`;
    await pg.screenshot({path: `${OUT}/${key}.png`});
    const m = await pg.evaluate(measure);
    for (const y of [260, 700]) { await pg.evaluate(y => scrollTo(0, y), y); await pg.waitForTimeout(600); await pg.screenshot({path: `${OUT}/${key}-s${y}.png`}); }
    await pg.evaluate(() => scrollTo(0, 260)); await pg.waitForTimeout(400); m.compact = await pg.evaluate(measure);
    metrics[key] = m; console.log(key, 'firstPack', m.firstPack, 'rows', m.rowsAboveFold, 'fold', m.fold, 'room', m.room && m.room.h, m.errs.length ? 'ERRS ' + m.errs.join('|') : '');
    await ctx.close();
  }
  fs.writeFileSync(MF, JSON.stringify(metrics, null, 1)); await b.close(); srv.close();
})();
