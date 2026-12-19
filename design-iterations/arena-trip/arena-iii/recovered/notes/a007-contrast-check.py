def h(x):x=x.lstrip('#');return [int(x[i:i+2],16) for i in (0,2,4)]
def L(c):
    r=[]
    for v in c:
        v/=255;r.append(v/12.92 if v<=.03928 else ((v+.055)/1.055)**2.4)
    return .2126*r[0]+.7152*r[1]+.0722*r[2]
def cr(a,b):
    la,lb=L(h(a) if isinstance(a,str) else a),L(h(b) if isinstance(b,str) else b)
    return (max(la,lb)+.05)/(min(la,lb)+.05)
def mix(a,b,p):
    a,b=h(a),h(b);return [round(a[i]*p+b[i]*(1-p)) for i in range(3)]
def hx(c):return '#'+''.join('%02x'%v for v in c)
rl=hx(mix('#ffb84e','#fff8ea',.30)); rd=hx(mix('#ffb84e','#15403f',.24))
pt=hx(mix('#ffffff','#13656d',.12)); ptd=hx(mix('#ffffff','#0b3236',.12))
pairs=[('L cink/cream','#123a3f','#fff8ea'),('L cmute/cream','#4f6b6e','#fff8ea'),('L teal/cream','#13656d','#fff8ea'),
('brown/gold','#3b2412','#ffb84e'),('L brown/tape-rest '+rl,'#3b2412',rl),('L white/teal','#ffffff','#13656d'),('L on/teal','#e2f3f3','#13656d'),
('L on/teal-d','#e2f3f3','#0c4a50'),('L brown/seed','#3b2412','#fff1d6'),('L on/tape-unpressed '+pt,'#e2f3f3',pt),('L tealD/cream','#0c4a50','#fff8ea'),
('L gold/teal (stitch)','#ffb84e','#13656d'),('L cmute/seed','#4f6b6e','#fff1d6'),('L tealL bg teal-d text','#0c4a50','#d9efef'),
('D cink/card','#e9f5f5','#15403f'),('D cmute/card','#a9c8ca','#15403f'),('D mint/card','#8fd6d2','#15403f'),('D on/teal-d','#e2f3f3','#072428'),
('D white/teal','#ffffff','#0b3236'),('D on/teal','#e2f3f3','#0b3236'),('D seedink/tape-rest '+rd,'#ffcf7a',rd),('D cream-text/seed','#fff1d6','#4a3a1c'),('D seedink/seed','#ffcf7a','#4a3a1c'),
('D on/tape-unpressed '+ptd,'#e2f3f3',ptd),('D mint/teal (ring vs quilt)','#8fd6d2','#0b3236'),('D cink/tealL','#e9f5f5','#1d4d52'),('D mint/card ring','#8fd6d2','#15403f'),
('D gold/card (packed disc)','#ffb84e','#15403f'),('L focus tealD/cream','#0c4a50','#fff8ea'),('D focus ffd28a/card','#ffd28a','#15403f'),('L ffd28a/teal','#ffd28a','#13656d'),
('L brown/tealD pocket label? cream/brown','#fff8ea','#3b2412'),('D cmute/teal','#a9c8ca','#0b3236'),('L cmute on tealL','#4f6b6e','#d9efef')]
for n,a,b in pairs:print(f'{n:45s} {cr(a,b):.1f}')
