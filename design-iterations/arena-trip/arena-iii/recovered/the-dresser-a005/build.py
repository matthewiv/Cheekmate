import pathlib
ROOT = pathlib.Path('/home/user/Cheekmate')
SRC = (ROOT/'index.html').read_text()
D = pathlib.Path(__file__).resolve().parent
rel = str(D.relative_to(ROOT))
HOOK = ("if(window.ARENA){const H=ARENA.hook({cur,people,esc,fmt,daysTo,addDays,put,getS:()=>S,tIcon,tOf,getPf:()=>pf,render,kGroups,sec,ic,code,pName});"
        "if(H.tripHTML)tripHTML=H.tripHTML(tripHTML);if(H.packHTML)packHTML=H.packHTML(packHTML);"
        "if(H.wxHTML)wxHTML=H.wxHTML(wxHTML);if(H.itemRow)itemRow=H.itemRow(itemRow)}\n")
h = SRC
def sub(o,n):
    global h
    assert h.count(o)==1,o[:50]
    h=h.replace(o,n)
up = '../'*len(pathlib.Path(rel).parts)
sub('<head>', f'<head>\n<base href="{up}">\n<script src="design-iterations/arena-trip/shared/arena.js" data-concept="a005dr"></script>')
sub('<link rel="stylesheet" href="burrow.css">', f'<link rel="stylesheet" href="burrow.css">\n<link rel="stylesheet" href="{rel}/concept.css">')
sub('<script>\nif(/iPhone|iPad|iPod/', f'<script src="{rel}/concept.js"></script>\n<script>\nif(/iPhone|iPad|iPod/')
sub("if('serviceWorker' in navigator&&", "if(false&&")
sub('\nrender();boot();\n', '\n'+HOOK+'render();boot();\n')
(D/'index.html').write_text(h); print('ok', rel)
