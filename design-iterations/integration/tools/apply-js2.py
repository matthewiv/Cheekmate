#!/usr/bin/env python3
"""Part 2: V2 onboarding frame."""
import sys
p='index.html';s=open(p,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s=s.replace(old,new)
rep("""  const next=(lbl,ok)=>`<div class="ofoot"><button class="pri go wide" data-onb="next"${ok?'':' disabled'}>${lbl}</button></div>`;""",
    """  let NEXTB='';const next=(lbl,ok)=>{NEXTB=`<button type="button" class="v-btn v-press vx" data-onb="next"${ok?'':' disabled'}>${lbl}</button>`;return ''};""")
rep("""  return `<div class="onb" data-step="${st}">${top}<div class="osheet">${body}</div></div>`}""",
    """  const key=['','where','when','type','who','review','list'][st],pose={1:'thinking',2:'sitting',3:'surprised',4:'wave',5:'jump',6:'thumbs-up'}[st],up=st===6?4:st-1;
  const oty=o.type||'flight',oic=tIcon(oty),fresh=n=>n===up&&st<6?' v-is-new':'';
  const oprops=(up>=1?`<div class="v-prop${fresh(1)} v-postcard" data-asset="prop.postcard"><span class="v-pin"></span>${oic}<b class="v-pc-dest">${esc(o.dest.trim()||'Somewhere')}</b></div>`:'')+(up>=2?`<div class="v-prop${fresh(2)} v-cal" data-asset="prop.calendar"><i></i><b>${o.nights}</b><small>${o.nights===1?'night':'nights'}</small></div>`:'')+(up>=3?`<div class="v-prop${fresh(3)} v-tag" data-asset="prop.luggage-tag"><span class="v-pin"></span>${oic}<b>${esc((TYPES[oty]||{}).n||'')}</b></div>`:'')+(up>=4?`<div class="v-prop${fresh(4)} v-bunting" data-asset="prop.bunting">${[o.name.trim()||'Me',...o.ppl.map(x=>x.name)].map(x=>`<i>${esc((x||'?')[0])}</i>`).join('')}</div>`:'');
  return `<div class="onb v-onb vx v-s-${key}" data-step="${st}"><div class="v-room vx" aria-hidden="true"><div class="v-scene" style="background-image:url(media/cage-back.webp)"><div class="v-scene-front" style="background-image:url(media/cage-wheel.webp)"></div>${oprops}</div><div class="v-pip"><div class="v-ps-slot"><img class="v-sprite v-bob" src="media/pip-sprite-${pose}.webp" alt="" draggable="false"></div></div></div>
  <section class="v-panel"><div class="v-steps" role="img" aria-label="Step ${st} of 6">${[1,2,3,4,5,6].map(n=>`<i class="${n<=st?'v-on':''}"></i>`).join('')}</div><div class="osheet">${body}</div><div class="v-acts"><button type="button" class="v-iconbtn v-back v-press vx" data-onb="back" aria-label="Back"><span class="ic ms" aria-hidden="true"><svg class="mi"><use href="#m-arrow_back"/></svg></span></button>${NEXTB}</div></section></div>`}""")
rep("""function welcomeHTML(){return `<div class="welcome w2"><div class="wscene vid"><video src="${isDark()?WVID_D:WVID}" poster="${isDark()?WPOST_D:WPOST}" ${matchMedia('(prefers-reduced-motion: reduce)').matches?'':'autoplay'} muted playsinline preload="auto" aria-hidden="true"></video></div><div class="wsheet w3"><h1>Pipsqueak</h1><p class="wl">A little help for your next adventure.</p>
  <div class="wlinks"></div><form class="wform" data-onb-form="go"><button class="pri wgo" type="submit">Get packing</button></form></div></div>`}""",
    """function welcomeHTML(){return `<div class="welcome onb0 v-onb vx v-s-hello"><div class="v-room vx" aria-hidden="true"><div class="v-scene" style="background-image:url(media/cage-back.webp)"><div class="v-scene-front" style="background-image:url(media/cage-wheel.webp)"></div></div><div class="v-pip"><div class="v-ps-slot"><img class="v-sprite v-bob" src="media/pip-sprite-wave.webp" alt="" draggable="false"></div></div></div>
  <section class="v-panel"><h1>Hi, I’m Pip!<span>Your packing pal.</span></h1><p class="v-lede">I keep your packing list in my cheeks. Everything you pack goes in, and they get rounder.</p><form class="wform" data-onb-form="go"><div class="v-acts"><button class="v-btn v-press vx wgo" type="submit">Let’s pack</button></div></form></section></div>`}""")
open(p,'w',encoding='utf-8').write(s);print('ok')
