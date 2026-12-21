#!/usr/bin/env python3
"""Build the pull-up list demo: a copy of the production app plus pull.css / pull.js and sample data. Production files are not changed.
Usage: python3 build.py <output-dir>"""
import json, shutil, sys, pathlib
HERE = pathlib.Path(__file__).resolve().parent.parent; ROOT = HERE.parent.parent
out = pathlib.Path(sys.argv[1]); shutil.rmtree(out, ignore_errors=True); out.mkdir(parents=True)
for d in ('media', 'icons'): shutil.copytree(ROOT / d, out / d)
shutil.copy(ROOT / 'burrow.css', out / 'burrow.css')

PEOPLE = [{'id': 'p0', 'name': 'Alex', 'kid': False}, {'id': 'p1', 'name': 'Sam', 'kid': False}, {'id': 'pk', 'name': 'Kit', 'kid': True, 'age': 'toddler'}]
THINGS = [('T-shirts', 'Clothes'), ('Shorts', 'Clothes'), ('Pajamas', 'Clothes'), ('Sandals', 'Clothes'), ('Toothbrush', 'Toiletries'), ('Toothpaste', 'Toiletries'), ('Deodorant', 'Toiletries'), ('Sunscreen', 'Toiletries'),
          ('Phone charger', 'Tech'), ('Headphones', 'Tech'), ('Tablet', 'Tech'), ('Wallet', 'Documents'), ('Boarding passes', 'Documents'), ('First-aid kit', 'Health'), ('Medications', 'Health'), ('Snacks', 'Kids'), ('Sippy cup', 'Kids'), ('Wipes', 'Kids')]
closet = [{'id': f'c{i}', 'name': n, 'kit': k} for i, (n, k) in enumerate(THINGS)]
items = []
for c in closet:
    for who in ([p['id'] for p in PEOPLE] if c['kit'] in ('Clothes', 'Toiletries') else ['pk'] if c['kit'] == 'Kids' else ['']):
        items.append({'id': f'i{len(items)}', 'ref': c['id'], 'name': c['name'], 'kit': c['kit'], 'who': who, 'stage': 'pack', 'qty': 4 if c['kit'] == 'Clothes' and c['name'] != 'Sandals' else 1, 'last': c['name'] in ('Phone charger', 'Wallet', 'Medications'), 'verdict': None})
seed = """<script>/* demo data: a sample trip leaving tomorrow, only when this browser has none */
try{if(!localStorage.getItem('pw:keys')){const day=n=>{const d=new Date();d.setDate(d.getDate()+n);return d.toLocaleDateString('en-CA')};
const people=%s,closet=%s,trip={id:'t1',name:'Orlando',type:'flight',from:'Chicago',start:day(1),nights:5,phase:'pack',wish:[],people,items:%s,wx:{q:'Orlando',on:day(0),src:'forecast',hi:86,lo:71,rain:true,snow:false,place:'Orlando'}};
const put=(k,v)=>localStorage.setItem('pw:'+k,JSON.stringify(v));put('closet',{items:closet});put('prefs',{cur:'t1',name:'Alex',welcomed:1,coach:1,people,mig:{id:1}});put('trip_t1',trip);put('keys',['closet','prefs','trip_t1'])}}catch(e){}</script>
""" % (json.dumps(PEOPLE), json.dumps(closet), json.dumps(items))

s = (ROOT / 'index.html').read_text()
def rep(a, b, n=1):
    global s
    assert s.count(a) == n, (a, s.count(a)); s = s.replace(a, b)
rep('<link rel="manifest" href="manifest.webmanifest">', '')
rep("if('serviceWorker' in navigator&&", "if(false&&")
i = s.index('</title>') + len('</title>')
s = s[:i] + '\n<meta name="claude:search" content="A demo of the Pipsqueak packing app trip screen with a pull-up item list. Drag the category tabs up to cover the hamster and see more items, and drag down to bring the hamster back.">' + s[i:]
i = s.index('<body'); i = s.index('>', i) + 1
s = s[:i] + '\n' + seed + s[i:]
i = s.rindex('</body>')
s = s[:i] + '<style>\n' + (HERE / 'pull.css').read_text() + '</style>\n<script>\n' + (HERE / 'pull.js').read_text() + '</script>\n' + s[i:]
(out / 'index.html').write_text(s)
print('built', out, sum(1 for p in out.rglob('*') if p.is_file()), 'files')
