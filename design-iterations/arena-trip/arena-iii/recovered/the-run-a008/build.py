import pathlib, sys
HERE = pathlib.Path(__file__).resolve().parent
ROOT = HERE.parents[6]
SRC = (ROOT / 'index.html').read_text()
rel = str(HERE.relative_to(ROOT))
base = '../' * len(HERE.relative_to(ROOT).parts)
HOOK = ("if(window.ARENA){const H=ARENA.hook({cur,people,esc,fmt,daysTo,addDays,put,getS:()=>S,tIcon,tOf,getPf:()=>pf,render,kGroups,sec,ic,code,pName});"
        "if(H.tripHTML)tripHTML=H.tripHTML(tripHTML);if(H.packHTML)packHTML=H.packHTML(packHTML);"
        "if(H.wxHTML)wxHTML=H.wxHTML(wxHTML);if(H.itemRow)itemRow=H.itemRow(itemRow)}\n")
h = SRC
def sub(old, new):
    global h
    assert h.count(old) == 1, old
    h = h.replace(old, new)
sub('<head>', f'<head>\n<base href="{base}">\n<script src="design-iterations/arena-trip/shared/arena.js" data-concept="a008"></script>')
sub('<link rel="stylesheet" href="burrow.css">', f'<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="{rel}/concept.css">')
sub('<script>\nif(/iPhone|iPad|iPod/', f'<script src="{rel}/concept.js"></script>\n<script>\nif(/iPhone|iPad|iPod/')
sub("if('serviceWorker' in navigator&&", "if(false&&")
sub('\nrender();boot();\n', '\n' + HOOK + 'render();boot();\n')
(HERE / 'index.html').write_text(h); print('built', rel)
