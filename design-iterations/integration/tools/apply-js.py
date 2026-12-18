#!/usr/bin/env python3
"""Applies the V2 rebuild's markup/logic changes to index.html (idempotent guard: each anchor must match exactly once)."""
import re,sys
p='index.html';s=open(p,encoding='utf-8').read()
def rep(old,new,cnt=1):
    global s
    n=s.count(old)
    if n!=cnt: sys.exit(f'anchor x{n} (want {cnt}): {old[:90]!r}')
    s=s.replace(old,new)

# 1. Pip's walking range across the static cage: V2's resting spot (63%) is p=.5
rep("const pipPL=p=>p<.5?40+20*p:50+26*(p-.5);","const pipPL=p=>p<.5?34+58*p:63+34*(p-.5);")

# 2. trip hero: V2 room + quest card (production Pip rig, hooks and logic stay)
i=s.index("  const hero=()=>`<h1 class=\"vh\"");j=s.index("\n",i)
s=s[:i]+r"""  const MI=t.items.filter(i=>!i.last&&i.stage!=='get'),md=MI.filter(i=>i.stage==='packed').length,mt=MI.length,ml=mt-md,LI=t.items.filter(i=>i.last&&i.stage!=='get'),ld=LI.filter(i=>i.stage==='packed').length,lt=LI.length,vall=mt+lt>0&&md+ld===mt+lt,vp=t.phase==='review'?100:mt?Math.round(md/mt*100):0;
  const vstat=vall?'Cheeks full. Let’s go.':mt&&!ml?'Full to the whiskers. Just the last-minute things now.':!md?'My cheeks are empty. Tap something in.':ml<=3?'Just a few more nibbles.':vp>=50?'Halfway. Cheeks getting round.':'Nom. Keep them coming.';
  const vmeter=c=>`<div class="v-meter ${c}" role="progressbar" aria-label="Packed" aria-valuenow="${vp}" aria-valuemin="0" aria-valuemax="100" style="--v-w:${vp}%"><i></i><span>${md} / ${mt} in Pip’s cheeks</span></div>`;
  let LV='';const STUB2=STUB.replace(/^<div class="stubrow"><p>[\s\S]*?<\/p>/,'<div class="stubrow">').replace(/<button class="fcall(?: soft)?" data-act="leave">[\s\S]*?<\/button>/,m=>{LV=m;return ''}).replace('<div class="stubrow"></div>','');
  VLEAVE=LV?`<button type="button" class="v-btn v-press v-outcta vx" data-act="leave"><span class="ic ms" aria-hidden="true"><svg class="mi"><use href="#m-luggage"/></svg></span>Heading out</button>`:'';
  const vprops=`<div class="v-prop v-postcard" data-asset="prop.postcard"><span class="v-pin"></span>${tIcon(ty)}<b class="v-pc-dest">${esc(t.name)}</b></div>${ty==='day'?'':`<div class="v-prop v-cal" data-asset="prop.calendar"><i></i><b>${+t.nights||0}</b><small>${t.nights==1?'night':'nights'}</small></div>`}`;
  const hero=()=>`<h1 class="vh" tabindex="-1">${esc(t.name)} trip</h1><div class="scenebar v-room v-collapsible vx" data-trip="${esc(t.id)}" data-at="${PIP.at}" style="--p:${PIP.p};--pl:${pipPL(PIP.p)}"><div class="cage v-scene"><img class="art" src="${PIPA.cageBack}" alt="" aria-hidden="true"><img class="art wp" src="${PIPA.cageFront}" alt="" aria-hidden="true">${vprops}</div><p class="v-bubble" id="pip-say">${esc(vstat)}</p><div class="v-mini" aria-hidden="true">${vmeter('v-m-mini')}</div>${pipMarkup()}</div><div class="v-board"><section class="hero v-quest" aria-label="${tOf(t).n} to ${esc(t.name)}"><div class="v-quest-top"><span class="v-seed">${tIcon(ty)}</span><span><b>${esc(t.name)} · ${over?'Back home':when}</b><small>${ty==='day'?'Day trip':`${+t.nights||0} night${t.nights==1?'':'s'}`} · ${tOf(t).n}</small></span></div>${vmeter('')}${WXL}${STUB2}</section><div class="v-lefthd"><h2>${ml?`${ml} ${ml===1?'thing':'things'} left to pack`:'Main list done'}</h2>${lt?`<small>+ ${lt-ld} on the way out</small>`:''}</div>`;"""+s[j:]
# the board wrapper closes after the list content
rep("if(t.phase==='review')return head.replace('<!--strip-->','')+reviewHTML(t);","if(t.phase==='review')return head.replace('<!--strip-->','')+reviewHTML(t)+'</div>';")
rep("  return head.replace('<!--strip-->',strip)+packHTML(t);","  return head.replace('<!--strip-->',strip)+packHTML(t)+'</div>';")
rep("function tripHTML(){","let VLEAVE='';\nfunction tripHTML(){")
# Heading out button sits after Pack last (as in V2)
rep("  if(pk.length)h+=sec('packed',false,'Packed'","  h+=VLEAVE;\n  if(pk.length)h+=sec('packed',false,'Packed'")

# 3. render(): keep the preserved room's text/props in sync with the fresh markup
rep("if(oldSB&&nSB&&oldSB.dataset.trip===nSB.dataset.trip){oldSB.classList.toggle('slim',nSB.classList.contains('slim'));nSB.replaceWith(oldSB)}",
    "if(oldSB&&nSB&&oldSB.dataset.trip===nSB.dataset.trip){oldSB.classList.toggle('slim',nSB.classList.contains('slim'));oldSB.querySelectorAll('.v-bubble,.v-mini,.v-prop').forEach(e=>e.remove());const nb=nSB.querySelector('.v-bubble'),nc=nSB.querySelector('.cage');if(nb)oldSB.appendChild(nb);nSB.querySelectorAll('.v-mini').forEach(e=>oldSB.appendChild(e));nSB.querySelectorAll('.v-prop').forEach(e=>oldSB.querySelector('.cage').appendChild(e));nSB.replaceWith(oldSB)}")

# 4. onboarding: V2 frame (room + cream panel); step bodies and every data-onb hook are production's
rep("const onbPip=n=>`<img class=\"opip\" src=\"media/pip-sprite-${n}.webp\" alt=\"\" width=\"132\" height=\"150\">`;","let ONBPOSE='idle-1';const onbPip=n=>{ONBPOSE=n;return ''};")
open(p,'w',encoding='utf-8').write(s);print('ok')
