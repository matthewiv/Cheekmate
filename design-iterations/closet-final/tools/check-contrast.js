const {chromium}=require('playwright');
const lum=c=>{const [r,g,b]=c.map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*r+.7152*g+.0722*b};
const cr=(a,b)=>{const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)};
const rgb=s=>{const m=s.match(/[\d.]+/g).map(Number);return s.startsWith('color(')?m.slice(0,3).map(v=>v*255):m.slice(0,3)};
(async()=>{const b=await chromium.launch();let worst=99;
for(const th of ['light','dark']){const p=await b.newPage({viewport:{width:390,height:844}});await p.goto(`http://localhost:8765/design-iterations/closet-final/app/index.html?inv=large&theme=${th}`);await p.waitForTimeout(2800);
const tabs=await p.evaluate(()=>[...document.querySelectorAll('.iv-tab[role=tab]')].map(t=>t.dataset.v));
for(const k of tabs){await p.evaluate(k=>INV.set({cat:k}),k);await p.waitForTimeout(120);
 const r=await p.evaluate(()=>{const h=document.querySelector('.iv-cathead'),n=h.querySelector('.iv-catname'),c=h.querySelector('.iv-catn'),s=h.querySelector('.iv-sort');const cs=e=>getComputedStyle(e);return {bg:cs(h).backgroundColor,name:cs(n).color,pillbg:c?cs(c).backgroundColor:null,pill:c?cs(c).color:null,sort:s?cs(s).color:null}});
 const bg=rgb(r.bg);const out=[cr(rgb(r.name),bg)];
 if(r.pillbg){const pb=r.pillbg.match(/[\d.]+/g).map(Number);if(r.pillbg.startsWith('color(')){pb[0]*=255;pb[1]*=255;pb[2]*=255;pb[3]=pb[3]===undefined?1:pb[3]}else if(pb.length===3)pb.push(1);const a=pb[3]===undefined?1:pb[3];const mix=[0,1,2].map(i=>Math.round(pb[i]*a+bg[i]*(1-a)));out.push(cr(rgb(r.pill),mix))}
 const m=Math.min(...out);worst=Math.min(worst,m);if(m<4.5)console.log('LOW',th,k,m.toFixed(2))}
await p.close()}
console.log('worst',worst.toFixed(2));await b.close()})();
