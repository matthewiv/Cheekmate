"""Pipsqueak end-to-end checks. Run from the repo root:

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
PORT = int(os.environ.get('PORT', 8799))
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
    await pg.route('**/*open-meteo.com/**', lambda r: r.abort())  # keep tests off the real weather service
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
    # the app opens in light mode; the dark run picks Dark the way Settings would
    tag = 'dark' if dark else 'light'
    print(f'First run ({tag})')
    pg = await page(b, {'pw:theme': 'dark'} if dark else None, dark=dark)
    check(await pg.is_visible('.v-s-hello .v-sprite'), f'welcome shows Pip waving in the cage ({tag} mode)')
    await shot(pg, f'welcome-{tag}')
    await axe(pg, f'welcome {tag}')
    await pg.click('.wform button')
    await pg.wait_for_timeout(300)
    check(await pg.evaluate("document.activeElement.tagName") == 'H1', 'focus lands on the first setup heading')
    check(await pg.is_disabled('.onb [data-onb=next]'), 'Next waits for a destination')
    await shot(pg, f'setup-where-{tag}')
    await pg.fill('#o-dest', 'Disney World')
    await pg.click('.onb [data-onb=next]')
    await pg.click('.onb [data-onb=next]')
    check(await pg.locator('.otype2 [data-v=park], .otype2 [data-v=day]').count() == 0, 'setup offers trips, not theme park or day trips')
    await pg.click('.onb [data-onb=back]')
    await pg.click('.onb [data-onb=back]')
    await pg.fill('#o-dest', 'Anaheim')
    await pg.click('.onb [data-onb=next]')
    await pg.click('[data-onb=day]:has-text("Tomorrow")')
    check(await pg.get_attribute('[data-onb=day]:has-text("Tomorrow")', 'aria-pressed') == 'true', 'Tomorrow chip sets the date')
    await pg.click('[data-onb="n+"]')
    await pg.click('.onb [data-onb=next]')
    await pg.click('[data-onb=type][data-v=flight]')
    await pg.wait_for_timeout(200)
    await shot(pg, f'setup-type-{tag}')
    await axe(pg, f'setup trip type {tag}')
    await pg.click('.onb [data-onb=next]')
    await pg.wait_for_timeout(300)
    await pg.fill('#o-name', 'Matt')
    await pg.fill('#o-pname', 'Danielle')
    await pg.click('[data-onb=padd][data-v=adult]')
    await pg.fill('#o-pname', 'Ava')
    await pg.click('[data-onb=padd][data-v=toddler]')
    await pg.wait_for_timeout(300)
    check(await pg.evaluate("document.querySelectorAll('.oppl li').length") == 2, 'people are added by age')
    await shot(pg, f'setup-who-{tag}')
    await axe(pg, f'setup who {tag}')
    await pg.click('.onb [data-onb=next]')
    await pg.wait_for_timeout(300)
    check(await pg.locator('.osum').count() == 1 and 'Anaheim' in await pg.inner_text('.osum'), 'review shows the destination')
    await shot(pg, f'setup-review-{tag}')
    await axe(pg, f'setup review {tag}')
    await pg.click('.onb [data-onb=next]')
    await pg.wait_for_timeout(300)
    prev = await pg.inner_text('.olist')
    check('Sippy cup' in prev and 'Formula' not in prev, 'a toddler adds toddler things, not baby things')
    check('ID or passport' in prev, 'flying keeps ID or passport')
    await shot(pg, f'setup-list-{tag}')
    await axe(pg, f'setup list {tag}')
    import re as _re
    want = int(await pg.get_attribute('.ohi .ohn', 'data-n'))
    await pg.click('.onb [data-onb=next]')
    await pg.wait_for_timeout(800)
    got = await pg.evaluate("(()=>{const S=JSON.parse(localStorage.getItem('pw:prefs'));return JSON.parse(localStorage.getItem('pw:trip_'+S.cur)).items.length})()")
    check(want == got, f'setup count matches the trip ({want} vs {got})')
    check(await pg.evaluate("document.activeElement.tagName") == 'H1', 'focus lands on the trip heading')
    check(await pg.get_attribute('#tab-trip', 'aria-current') == 'page', 'Trip tab is marked current')
    items = await pg.inner_text('#app')
    check('Sippy cup' in items, 'toddler items are on the list')
    check(await pg.locator('[data-act=packall]').count() == 0, 'no one-tap Pack all on a long list')
    await shot(pg, f'trip-{tag}')
    await axe(pg, f'trip {tag}')
    for v in ('closet', 'history'):
        await pg.click(f'#tab-{v}')
        await pg.wait_for_timeout(300)
        await shot(pg, f'{v}-{tag}')
        await axe(pg, f'{v} {tag}')
    await pg.click('#tab-trip')
    await pg.wait_for_timeout(300)
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('.ti-scroll'), 'the trip line slides up with the trip details')
    edges = await pg.evaluate("[document.querySelector('.v-quest').getBoundingClientRect().top, document.querySelector('header.top').getBoundingClientRect().bottom]")
    check(edges[0] >= edges[1], f'the trip card stops under the trip name and settings {edges}')
    await shot(pg, f'trip-details-{tag}')
    await axe(pg, f'trip details {tag}')
    await pg.click('[data-act=leave]')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('#leave'), 'Heading out opens')
    await pg.evaluate("document.querySelector('#leave img')._keep='1';document.querySelector('#leave .wrap').scrollTop=200")
    await pg.click('#leave [data-act=lvtog]')
    await pg.wait_for_timeout(300)
    kept = await pg.evaluate("[document.querySelector('#leave img')._keep, document.querySelector('#leave [data-act=lvtog]').getAttribute('aria-pressed')]")
    check(kept == ['1', 'true'], 'ticking in Heading out updates in place')
    await shot(pg, f'final-call-{tag}')
    await axe(pg, f'heading out {tag}')
    await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(300)
    check(not pg.errors, f'no script errors ({tag}) {pg.errors}')


async def edge_cases(b):
    print('Edge cases')
    pg = await page(b, seeded(out=True))
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('.ti-scroll [data-act=ckday]') and await pg.is_visible('.ti-scroll [data-act=cksweep]'), 'Day bag and Checkout sweep are on the open card')
    await pg.click('[data-act=phase][data-v=review]')
    await pg.wait_for_timeout(400)
    txt = await pg.inner_text('#app')
    check('After the trip' not in txt and 'What didn' in txt, 'Review works before the start date once you have left')
    pg = await page(b, seeded(start=3))
    check(await pg.locator('[data-act=leave]').count() == 0, 'Heading out stays hidden three days out')
    pg = await page(b, seeded(start=1))
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('[data-act=leave]'), 'Heading out shows the day before')
    await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(500)
    check(not await pg.is_visible('.ti-scroll'), 'Escape puts the trip details away')
    pg = await page(b, dark=True)
    check(await pg.evaluate("document.documentElement.dataset.theme") == 'light', 'a phone in dark mode still opens Pipsqueak in light mode')
    # a trip that starts the day another ends is not an overlap
    pg = await page(b, seeded(start=3, nights=4))
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('.ti-switch')
    await pg.click('.tl-new[data-act=new]')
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
    await pg.click('.list [data-act=adv] .ring')
    await pg.wait_for_timeout(900)
    check(await pg.is_visible('#sfail'), 'a banner stays when the phone cannot save')
    each = await pg.evaluate("""()=>{const out=[];const tabs=[...document.querySelectorAll('.sw-nav [role=tab]')];const grab=()=>document.querySelectorAll('.it[data-ids] .main').forEach(b=>out.push(b.getAttribute('aria-label')));if(!tabs.length)grab();for(let i=0;i<tabs.length;i++){document.querySelectorAll('.sw-nav [role=tab]')[i].click();grab()}return out.join('|')}""")
    check(' each' in each, 'screen readers hear "4 each"')
    check(not pg.errors, f'no script errors (edge cases) {pg.errors}')


async def data_safety(b):
    print('Data safety')
    # a trip that can't be saved keeps the banner up, and is never listed as saved
    pg = await page(b, seeded())
    await pg.evaluate("()=>{const o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(/^pw:trip_/.test(k)&&k!=='pw:trip_t1')throw new Error('full');return o.call(this,k,v)}}")
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('.ti-switch')
    await pg.click('.tl-new[data-act=new]')
    await pg.wait_for_timeout(300)
    await pg.fill('#f-name', 'Denver')
    await pg.fill('#f-start', day(30))
    await pg.click('#f-go')
    await pg.wait_for_timeout(1200)
    check(await pg.is_visible('#sfail'), 'banner stays when a new trip cannot be saved')
    keys = await pg.evaluate("JSON.parse(localStorage.getItem('pw:keys'))")
    check(all(localStorage_ok for localStorage_ok in [k == 'closet' or k == 'prefs' or k == 'trip_t1' for k in keys]), 'unsaved trips are not listed as saved')
    # one unreadable saved trip doesn't hide the rest
    ls = seeded()
    ls['pw:trip_t2'] = '{broken'
    ls['pw:keys'] = json.dumps(['closet', 'prefs', 'trip_t1', 'trip_t2'])
    pg = await page(b, ls)
    txt = await pg.inner_text('#app')
    check('Chicago' in txt and not await pg.is_visible('.welcome'), 'an unreadable trip is set aside and the rest still loads')
    check(await pg.evaluate("localStorage.getItem('pw:bad:trip_t2')") == '{broken', 'the unreadable trip is kept, not deleted')
    # lost key list: data is still found
    ls = seeded()
    del ls['pw:keys']
    pg = await page(b, ls)
    check('Chicago' in await pg.inner_text('#app'), 'trips are found even if the key list is lost')
    # editing: adding a baby adds baby things; camping adds outdoor gear; names can't repeat
    pg = await page(b, seeded())
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('.ti-switch')
    await pg.click('#tripsd [data-act=edit]')
    await pg.wait_for_timeout(300)
    await pg.fill('#f-pname', 'Matt')
    await pg.click('.pages [data-page=adult]')
    check(await pg.evaluate("document.querySelectorAll('#f-people > span').length") == 3, 'a repeated name is not added twice')
    await pg.fill('#f-pname', 'Max')
    await pg.click('.pages [data-page=baby]')
    await pg.click('#f-type [data-type=camp]')
    await pg.click('#f-go')
    await pg.wait_for_timeout(700)
    txt = await pg.inner_text('#app')
    check('Diapers' in txt, 'adding a baby while editing adds baby things to the trip')
    check('Tent' in txt or 'Sleeping bag' in txt, 'switching to camping adds outdoor gear')
    # day trips are built from day packs
    pg = await page(b, seeded())
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('.ti-switch')
    await pg.click('.tl-new[data-act=new]')
    await pg.wait_for_timeout(300)
    check(await pg.locator('#f-type [data-type=park]').count() == 0, 'theme park is no longer a trip type')
    await pg.click('#f-type [data-type=day]')
    await pg.wait_for_timeout(200)
    check(await pg.is_visible('#f-packs') and not await pg.is_visible('#f-nights') and not await pg.is_visible('#f-kits'), 'a day trip asks for packs, not nights or groups')
    await pg.fill('#f-name', 'Cocoa Beach')
    await pg.wait_for_timeout(200)
    beach = await pg.evaluate("packs().find(p=>p.name==='Beach').id")
    dog = await pg.evaluate("packs().find(p=>p.name==='Dog').id")
    check(await pg.get_attribute(f'[data-pkpick="{beach}"]', 'aria-pressed') == 'true', 'a beach name picks the Beach pack')
    await pg.click(f'[data-pkpick="{dog}"]')
    await shot(pg, 'daytrip-form')
    await pg.click('#f-go')
    await pg.wait_for_timeout(700)
    # the Trip shows one list at a time (tabs): gather the text of every tab
    txt = await pg.evaluate("""()=>{let t='';const n=document.querySelectorAll('.sw-nav [role=tab]').length;for(let i=0;i<n;i++){document.querySelectorAll('.sw-nav [role=tab]')[i].click();t+=' '+document.querySelector('.sw-panel').innerText}return t||document.getElementById('app').innerText}""")
    check('Leash' in txt and 'Sunscreen' in txt and 'Phone' in txt, 'the day trip list has the basics and both packs')
    nsun = await pg.evaluate("""()=>{const ids=new Set();const n=document.querySelectorAll('.sw-nav [role=tab]').length;for(let i=0;i<n;i++){document.querySelectorAll('.sw-nav [role=tab]')[i].click();document.querySelectorAll('.sw-panel li.it[data-id]').forEach(l=>{if(/Sunscreen/.test(l.innerText))ids.add(l.dataset.id)})}return ids.size}""")
    check(nsun == 1, 'things in two packs show up once')
    await shot(pg, 'daytrip-list')
    await pg.click('#tab-closet')
    await pg.wait_for_timeout(300)
    check(await pg.locator('.iv-shelf .iv-cell').count() == 7, 'the Closet shows six starter packs and New pack')
    await pg.click(f'.iv-pack[data-v="{dog}"]')
    await pg.wait_for_timeout(200)
    await pg.fill('#pk-item', 'Frisbee')
    await pg.press('#pk-item', 'Enter')
    await pg.wait_for_timeout(150)
    check('Frisbee' in await pg.inner_text('#pkd'), 'you can add to a pack')
    await shot(pg, 'pack-edit')
    await axe(pg, 'pack editor')
    await pg.click('[data-pk=done]')
    await pg.wait_for_timeout(300)
    check('7 things' in await pg.inner_text(f'.iv-pack[data-v="{dog}"]'), 'pack count updates')
    check(not pg.errors, f'no script errors (data safety) {pg.errors}')


async def features(b):
    print('Features')
    ls = seeded()
    t = json.loads(ls['pw:trip_t1']); t['wx'] = {'q': 'Chicago', 'on': '2099-01-01', 'src': 'forecast', 'hi': 38, 'lo': 22, 'rain': True, 'snow': True}; t['people'][2]['age'] = 'kid'; ls['pw:trip_t1'] = json.dumps(t)
    pg = await page(b, ls)
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    check('22–38' in await pg.inner_text('.ti-in'), 'the trip details show the weather')
    await pg.click('[data-act=wxadd][data-v="Warm coat"]')
    await pg.wait_for_timeout(400)
    check('Warm coat' in await pg.inner_text('#app'), 'a weather pick goes on the list')
    check(await pg.is_visible('.ti-scroll'), 'the trip details stay up after adding a pick')
    check('Warm coat' in await pg.text_content('#pip-say'), 'Pip mentions what was just added')
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    line = await pg.inner_text('#pip-say')
    await pg.dispatch_event('.scenebar .piprig', 'click')
    await pg.wait_for_timeout(500)
    check(await pg.is_visible('#pip-say') and await pg.inner_text('#pip-say') != line, 'tapping Pip gets something new out of him')
    await pg.click('[data-act=pf][data-v=pk]')
    await pg.wait_for_timeout(300)
    await pg.click('[data-act=kidmode]')
    await pg.wait_for_timeout(300)
    check(await pg.is_visible('#ckl'), 'a kid can open their own list')
    before = await pg.evaluate("document.querySelectorAll('#ckl [aria-pressed=true]').length")
    await pg.click('#ckl [data-ck=tog][aria-pressed=false]')
    await pg.wait_for_timeout(300)
    check(await pg.evaluate("document.querySelectorAll('#ckl [aria-pressed=true]').length") == before + 1, 'ticking a tile packs it')
    await axe(pg, 'kid list')
    await pg.keyboard.press('Escape')
    await pg.wait_for_timeout(300)
    check(not await pg.is_visible('#ckl'), 'Escape closes the kid list')
    check(await pg.evaluate("document.activeElement.dataset.act") == 'kidmode', 'focus returns to the button that opened the kid list')
    pg = await page(b, seeded(start=-1))
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('[data-act=ckday]')
    await pg.wait_for_timeout(300)
    check('Day bag' in await pg.inner_text('#ckl'), 'the day bag opens while away')
    await pg.click('#ckl [data-ck=pk]:has-text("Kids")')
    await pg.click('#ckl [data-ck=pk]:has-text("Dog")')
    await pg.wait_for_timeout(250)
    dtxt = await pg.inner_text('#ckl')
    check('Leash' in dtxt and 'Wipes' in dtxt and 'KIDS' in dtxt.upper(), 'stacking Kids and Dog adds both, grouped')
    await shot(pg, 'daybag-packs')
    await axe(pg, 'day bag with packs')
    await pg.click('#ckl [data-ck=tog]')
    await pg.click('#ckl [data-ck=close]')
    await pg.click('.sw-open')
    await pg.wait_for_timeout(500)
    await pg.click('[data-act=cksweep]')
    await pg.wait_for_timeout(300)
    check('Checkout sweep' in await pg.inner_text('#ckl'), 'the checkout sweep opens while away')
    await shot(pg, 'checkout-sweep-light')
    check(not pg.errors, f'no script errors (features) {pg.errors}')


async def round11(b):
    print('Two windows, retries, older copies, review by person')
    ctx = await b.new_context(viewport={'width': 390, 'height': 844}, service_workers='block')
    await ctx.route('**/*open-meteo.com/**', lambda r: r.abort())
    await ctx.add_init_script("(()=>{if(localStorage.getItem('pw:keys'))return;const ls=%s;for(const k in ls)localStorage.setItem(k,ls[k])})()" % json.dumps(seeded()))
    a = await ctx.new_page(); await a.goto(URL); await a.wait_for_timeout(600)
    c = await ctx.new_page(); await c.goto(URL); await c.wait_for_timeout(600)
    ids_a = await a.evaluate("[...document.querySelectorAll('.list [data-act=adv]')].map(b=>b.closest('li').dataset.id)")
    # pack one item in each window within 400 ms
    await a.click('.list [data-act=adv] .ring >> nth=0')
    await c.click('.list [data-act=adv] .ring >> nth=1')
    await a.wait_for_timeout(1500)
    saved = await a.evaluate("JSON.parse(localStorage.getItem('pw:trip_t1')).items.filter(i=>i.stage==='packed').length")
    start = sum(1 for n in range(len(json.loads(seeded()['pw:trip_t1'])['items'])) if n % 3 == 0)
    check(saved >= start + 2, f'quick changes in two windows are both kept ({saved} packed, started with {start})')
    pg = await page(b, seeded())
    await pg.click('.list .main .nm >> nth=0')
    await pg.wait_for_timeout(300)
    check(not await pg.locator('#ctx').is_hidden(), 'tapping an item name opens its menu instead of packing')
    # a failed save is retried
    pg = await page(b, seeded())
    await pg.evaluate("()=>{window.__o=Storage.prototype.setItem;Storage.prototype.setItem=function(k,v){if(/^pw:trip_/.test(k))throw new Error('full');return window.__o.call(this,k,v)}}")
    await pg.click('.list [data-act=adv] .ring >> nth=0')
    await pg.wait_for_timeout(900)
    await pg.evaluate("()=>{Storage.prototype.setItem=window.__o}")
    await pg.click('#sfail [data-act=sretry]')
    await pg.wait_for_timeout(300)
    check(not await pg.is_visible('#sfail'), 'Try again saves once there is room')
    # review: one person on a shared row
    ls = seeded(start=-6, nights=2)
    t = json.loads(ls['pw:trip_t1']); [i.update(stage='packed') for i in t['items']]; t['phase'] = 'review'; ls['pw:trip_t1'] = json.dumps(t)
    pg = await page(b, ls)
    await pg.wait_for_timeout(400)
    chips = await pg.query_selector_all('.pvd [data-act=verdict1]')
    check(len(chips) > 0, 'shared rows in Review show each person')
    if chips:
        await chips[0].click()
        await pg.wait_for_timeout(900)
        n_no = await pg.evaluate("JSON.parse(localStorage.getItem('pw:trip_t1')||'{}').items?.filter(i=>i.verdict==='no').length")
        check(n_no == 1, 'marking one person leaves the others as used')
    check(not pg.errors, f'no script errors (round 11) {pg.errors}')


async def main():
    serve()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        await first_run(b, False)
        await first_run(b, True)
        await edge_cases(b)
        await data_safety(b)
        await features(b)
        await round11(b)
        await b.close()
    if not AXE:
        print('  (accessibility checks skipped: axe-core not installed)')
    print(f'\n{passes} passed, {len(fails)} failed')
    if fails:
        print('\n'.join(' - ' + f for f in fails))
        sys.exit(1)


asyncio.run(main())
