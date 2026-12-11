"""Cheekmate end-to-end checks. Run from the repo root:

    pip install playwright && playwright install chromium
    npm install --no-save axe-core
    python3 tests/test_app.py

Starts a local server, walks through the app in a phone-sized Chromium,
runs accessibility checks on every screen (light and dark), saves screenshots
to tests/shots/, and exits with an error if anything fails.
"""
import asyncio, datetime, functools, http.server, json, os, sys, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SHOTS = os.path.join(ROOT, 'tests', 'shots')
AXE = next((p for p in [os.path.join(ROOT, 'node_modules/axe-core/axe.min.js'), os.environ.get('AXE_JS', '')] if p and os.path.exists(p)), None)
PORT = 8799
URL = f'http://localhost:{PORT}/index.html'
fails, passes = [], 0


def check(ok, what):
    global passes
    if ok:
        passes += 1
        print('  ok  ', what)
    else:
        fails.append(what)
        print('  FAIL', what)


def serve():
    class Quiet(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a):
            pass
    h = functools.partial(Quiet, directory=ROOT)
    s = http.server.ThreadingHTTPServer(('localhost', PORT), h)
    threading.Thread(target=s.serve_forever, daemon=True).start()


def day(n):
    return (datetime.date.today() + datetime.timedelta(days=n)).isoformat()


def seeded(start=3, nights=4, out=False, extra=None):
    """A saved family trip, written straight into storage."""
    ppl = [{'id': 'p0', 'name': 'Matt', 'kid': False}, {'id': 'pd', 'name': 'Danielle', 'kid': False}, {'id': 'pk', 'name': 'Ava', 'kid': True, 'age': 'toddler'}]
    closet = [{'id': f'c{i}', 'name': n, 'kit': k} for i, (n, k) in enumerate([('T-shirts', 'Clothes'), ('Toothbrush', 'Toiletries'), ('Phone charger', 'Tech'), ('Wallet', 'Documents'), ('Snacks', 'Kids')])]
    items = []
    for c in closet:
        for p in (ppl if c['kit'] in ('Clothes', 'Toiletries') else [None]):
            items.append({'id': f'i{len(items)}', 'ref': c['id'], 'name': c['name'], 'kit': c['kit'], 'who': p['id'] if p else '', 'stage': 'packed' if len(items) % 3 == 0 else 'pack', 'qty': 4 if c['kit'] == 'Clothes' else 1, 'last': c['name'] in ('Wallet', 'Phone charger'), 'verdict': None})
    trip = {'id': 't1', 'name': 'Chicago', 'type': 'flight', 'from': 'Orlando', 'start': day(start), 'nights': nights, 'phase': 'pack', 'wish': [], 'people': ppl, 'items': items}
    if out:
        trip['outAt'] = 1
    trips = {'t1': trip}
    if extra:
        trips[extra['id']] = extra
    ls = {'pw:closet': json.dumps({'items': closet}), 'pw:prefs': json.dumps({'cur': 't1', 'name': 'Matt', 'welcomed': 1, 'coach': 1, 'people': ppl, 'mig': {'id': 1}}), 'pw:keys': json.dumps(['closet', 'prefs'] + ['trip_' + k for k in trips])}
    for k, v in trips.items():
        ls['pw:trip_' + k] = json.dumps(v)
    return ls


async def page(browser, ls=None, dark=False):
    ctx = await browser.new_context(viewport={'width': 390, 'height': 844}, device_scale_factor=2, color_scheme='dark' if dark else 'light', service_workers='block')
    pg = await ctx.new_page()
    pg.errors = []
    pg.on('pageerror', lambda e: pg.errors.append(str(e)))
    await pg.add_init_script("(()=>{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');localStorage.clear();const ls=%s;for(const k in ls)localStorage.setItem(k,ls[k])})()" % json.dumps(ls or {}))
    await pg.goto(URL)
    await pg.wait_for_timeout(600)
    return pg


async def axe(pg, name):
    if not AXE:
        return
    await pg.add_script_tag(path=AXE)
    res = await pg.evaluate("axe.run(document,{runOnly:['wcag2a','wcag2aa','best-practice'],rules:{'color-contrast':{enabled:false}}}).then(r=>r.violations.filter(v=>['serious','critical'].includes(v.impact)).map(v=>v.id+': '+v.nodes.length))")
    check(not res, f'{name}: no serious accessibility problems {res if res else ""}')


async def shot(pg, name):
    os.makedirs(SHOTS, exist_ok=True)
    await pg.screenshot(path=os.path.join(SHOTS, name + '.png'))


async def first_run(b, dark):
    tag = 'dark' if dark else 'light'
    print(f'First run ({tag})')
    pg = await page(b, dark=dark)
    vid = await pg.get_attribute('.wscene video', 'src')
    check(('dark' in vid) == dark, f'welcome video matches {tag} mode')
    await shot(pg, f'welcome-{tag}')
    await axe(pg, f'welcome {tag}')
    await pg.fill('#w-me', 'Matt')
    await pg.click('.wform button')
    await pg.wait_for_timeout(300)
    check(await pg.evaluate("document.activeElement.tagName") == 'H1', 'focus lands on the starter heading')
    check('items' in await pg.inner_text('#st-kits label'), 'starter groups say how many items')
    await shot(pg, f'starter-{tag}')
    await pg.click('[data-act=start]')
    await pg.wait_for_timeout(400)
    # trip types: one radio group
    tabs = await pg.evaluate("[...document.querySelectorAll('#f-type [role=radio]')].map(b=>b.tabIndex)")
    check(tabs.count(0) == 1, 'trip types have a single Tab stop')
    await pg.focus('#f-type [aria-checked=true]')
    before = await pg.get_attribute('#f-type [aria-checked=true]', 'data-type')
    await pg.keyboard.press('ArrowRight')
    after = await pg.get_attribute('#f-type [aria-checked=true]', 'data-type')
    check(before != after, 'arrow keys pick the next trip type')
    await pg.click('#f-type [data-type=park]')
    await pg.fill('#f-name', 'Anaheim')
    await pg.fill('#f-pname', 'Danielle')
    await pg.click('.pages [data-page=adult]')
    await pg.fill('#f-pname', 'Ava')
    await pg.click('.pages [data-page=toddler]')
    await pg.wait_for_timeout(300)
    prev = await pg.inner_text('#f-prev')
    check('Sippy cup' in prev and 'Formula' not in prev, 'a toddler adds toddler things, not baby things')
    check('Ear protection' in prev, 'theme park adds kid extras')
    await pg.fill('#f-nights', '70')
    await pg.dispatch_event('#f-nights', 'input')
    check(await pg.is_visible('#f-nmsg'), 'too many nights shows a message')
    await pg.click('#f-go')
    check(await pg.is_visible('#dlg'), 'too many nights keeps the sheet open')
    await pg.fill('#f-nights', '3')
    await pg.dispatch_event('#f-nights', 'input')
    await shot(pg, f'new-trip-{tag}')
    await axe(pg, f'new trip sheet {tag}')
    await pg.click('#f-go')
    await pg.wait_for_timeout(700)
    check(await pg.evaluate("document.activeElement.tagName") == 'H1', 'focus lands on the trip heading')
    check(await pg.get_attribute('#tab-trip', 'aria-current') == 'page', 'Trip tab is marked current')
    items = await pg.inner_text('#app')
    check('Sippy cup' in items, 'toddler items are on the list')
    lbl = await pg.text_content('[data-act=packall]')
    check('items' in lbl and 'everyone' in lbl, 'Pack all says what and for whom')
    await shot(pg, f'trip-{tag}')
    await axe(pg, f'trip {tag}')
    for v in ('closet', 'history'):
        await pg.click(f'#tab-{v}')
        await pg.wait_for_timeout(300)
        await shot(pg, f'{v}-{tag}')
        await axe(pg, f'{v} {tag}')
    await pg.click('#tab-trip')
    await pg.wait_for_timeout(300)
    await pg.click('.hero [data-act=leave]')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('#leave'), 'Final call opens')
    await pg.evaluate("document.querySelector('#leave img')._keep='1';document.querySelector('#leave .wrap').scrollTop=200")
    await pg.click('#leave [data-act=lvtog]')
    await pg.wait_for_timeout(300)
    kept = await pg.evaluate("[document.querySelector('#leave img')._keep, document.querySelector('#leave [data-act=lvtog]').getAttribute('aria-pressed')]")
    check(kept == ['1', 'true'], 'ticking in Final call updates in place')
    await shot(pg, f'final-call-{tag}')
    await axe(pg, f'final call {tag}')
    await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(300)
    check(not pg.errors, f'no script errors ({tag}) {pg.errors}')


async def edge_cases(b):
    print('Edge cases')
    pg = await page(b, seeded(out=True))
    await pg.click('[data-act=phase][data-v=review]')
    await pg.wait_for_timeout(400)
    txt = await pg.inner_text('#app')
    check('After the trip' not in txt and 'Anything you didn' in txt, 'Review works before the start date once you have left')
    # a trip that starts the day another ends is not an overlap
    pg = await page(b, seeded(start=3, nights=4))
    await pg.click('#new-btn')
    await pg.wait_for_timeout(300)
    await pg.fill('#f-start', day(7))
    await pg.dispatch_event('#f-start', 'input')
    check(not await pg.is_visible('#f-clash'), 'same-day handover is not an overlap')
    await pg.fill('#f-start', day(5))
    await pg.dispatch_event('#f-start', 'input')
    check(await pg.is_visible('#f-clash'), 'a real overlap is shown')
    check(await pg.get_attribute('#f-clash', 'role') == 'status', 'the overlap message is announced')
    # the phone can't save
    pg = await page(b, seeded())
    await pg.evaluate("()=>{Storage.prototype.setItem=function(){throw new Error('full')}}")
    await pg.click('.list [data-act=adv]')
    await pg.wait_for_timeout(900)
    check(await pg.is_visible('#sfail'), 'a banner stays when the phone cannot save')
    each = await pg.evaluate("[...document.querySelectorAll('.it[data-ids] .main')].map(b=>b.getAttribute('aria-label')).join('|')")
    check(' each' in each, 'screen readers hear "4 each"')
    check(not pg.errors, f'no script errors (edge cases) {pg.errors}')


async def main():
    serve()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        await first_run(b, False)
        await first_run(b, True)
        await edge_cases(b)
        await b.close()
    if not AXE:
        print('  (accessibility checks skipped: axe-core not installed)')
    print(f'\n{passes} passed, {len(fails)} failed')
    if fails:
        print('\n'.join(' - ' + f for f in fails))
        sys.exit(1)


asyncio.run(main())
