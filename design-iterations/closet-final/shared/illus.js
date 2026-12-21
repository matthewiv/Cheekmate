/* Pipsqueak belongings: an original illustration set for the Closet inventory preview (not production, not final art).
   One construction for every object so they read as a collection from Pip's world:
     - 64 x 64 grid, the object stands on a baseline at y 56 over a soft ground shadow and a tighter contact shadow,
     - every object sits in a <g class="obj"> that inventory.js lights from the top left (soft form shading and a small specular), so it reads as a small physical thing,
     - a warm brown outline (.o), light from the top left: one shade shape on the right or bottom (.s), one highlight stroke (.h),
     - natural object colours (brand teal stays in the interface), detail lines (.l) thinner than the outline.
   These drawings are a style reference and a working placeholder; final art comes from Higgsfield (see README).
   ILL.svg(name, kit) picks a drawing by keyword, then falls back to the category's drawing, then to a parcel.
   It returns {svg, key, fallback}. */
(() => {
const C = {
  coral:'#ee8a6c', coralD:'#d9694c', mustard:'#f2b64a', sage:'#9dbb8a', sageD:'#7f9e6d', sky:'#8cc6da', skyD:'#64a7c0',
  plum:'#a983a6', denim:'#6d8fbd', denimD:'#55759f', char:'#4d525c', cream:'#fbf5e6', paper:'#fffdf7', tan:'#e2b57c', tanD:'#c99257',
  leather:'#b0703f', red:'#df5b47', pink:'#f2a7ae', navy:'#34507f', gold:'#f2c14e', straw:'#ecc98a', steel:'#c9d0d6', mint:'#a8dccb', lilac:'#c3b1e1', amber:'#e09a3c'
};
const o = (d, f) => `<path class="o" d="${d}" fill="${f}"/>`;
const s = d => `<path class="s" d="${d}"/>`;
const h = d => `<path class="h" d="${d}"/>`;
const l = d => `<path class="l" d="${d}"/>`;
const n = (d, f) => `<path class="n" d="${d}" fill="${f}"/>`;
const ci = (x, y, r, f, cls = 'o') => `<circle class="${cls}" cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`;
const rr = (x, y, w, hh, r, f, cls = 'o') => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="${hh}" rx="${r}" fill="${f}"/>`;
const el = (x, y, a, b, f, cls = 'o', t = '') => `<ellipse class="${cls}" cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${t ? ` transform="${t}"` : ''}/>`;

/* one flip-flop, seen from above: a footprint sole, a V strap and a toe post */
const sandal = () => o('M20 8 C27 8 29.5 14 28.5 21 C27.7 28 25 31 25 37 C25 43 26.6 47 25.2 51 C23.8 55.4 16.2 55.4 14.8 51 C13.4 47 15 43 15 37 C15 31 11.5 27 12 20 C12.5 13 14 8 20 8 Z', C.tan)
  + s('M25.5 38 C25.5 43 26.8 47 25.4 51 C24.6 53.6 21 54.6 18.5 54 C22 52 23 46 22 38 Z') + o('M12.6 26 Q20 20 27.4 26 L26.4 31 Q20 26.5 13.6 31 Z', C.coral) + o('M18.6 18 H21.4 V27 H18.6 Z', C.coral) + h('M15.5 14 Q16 11 18.5 10');
const D = {
  tshirt: () => o('M21 14 L27 11 Q32 16 37 11 L43 14 L53 23 L47 30 L43 27 V53 H21 V27 L17 30 L11 23 Z', C.coral)
    + s('M36 53 H43 V27 L47 30 L50 26.5 L44 21 Q42 40 36 53 Z') + l('M27 11 Q32 18 37 11') + h('M25 31 V45'),
  pants: () => o('M20 9 H44 L46.5 54 H35.5 L32 24 L28.5 54 H17.5 Z', C.denim) + s('M37 22 L39 54 H46.5 L44.5 14 Q42 20 37 22 Z')
    + l('M20 15 H44') + l('M32 15 V22') + h('M23 20 L22 44'),
  shorts: () => o('M17 17 H47 L50 45 H36 L32 30 L28 45 H14 Z', C.denim) + s('M39 25 L41 45 H50 L48 24 Z') + l('M17 23 H47') + l('M32 23 V29') + h('M20 28 L19 39'),
  swimsuit: () => o('M23 9 H27 Q29 21 32 21 Q35 21 37 9 H41 Q40 22 44 30 Q41 48 32 53 Q23 48 20 30 Q24 22 23 9 Z', C.coral)
    + n('M21.5 36 Q32 41 42.5 36 L41.7 39.5 Q32 44.5 22.3 39.5 Z', C.gold) + s('M38 27 Q43 32 42 38 Q40 47 33 52 Q39 42 38 27 Z') + h('M24.5 30 Q24 34 25 37'),
  pajamas: () => o('M21 12 L28 10 L32 15 L36 10 L43 12 L53 26 L47 30 L43 25 V54 H21 V25 L17 30 L11 26 Z', C.lilac)
    + l('M32 15 V54') + l('M26 20 V52') + l('M38 20 V52') + ci(32, 24, 1.3, C.paper, 'n') + ci(32, 33, 1.3, C.paper, 'n') + ci(32, 42, 1.3, C.paper, 'n')
    + s('M39 54 H43 V25 L47 30 L49.5 28.5 L43 18 Q41 38 39 54 Z') + h('M23 30 V40'),
  sandals: () => `<g transform="translate(-3 2)">${sandal()}</g><g transform="translate(24 5)">${sandal()}</g>`,
  shoes: () => o('M8 45 Q8 31 19 30 L28 33 Q34 37 46 38 Q57 39 57 46 V47 H8 Z', C.sky)
    + o('M7.5 46 H57.5 V50 Q57.5 53 54 53 H11 Q7.5 53 7.5 50 Z', C.paper) + l('M22 33 L26 40') + l('M26 34.5 L30 41') + l('M30 36 L33 42')
    + s('M40 38.5 Q52 39 56 43 L57 46 H38 Z') + h('M12 38 Q14 33 18 32'),
  jacket: () => o('M22 12 Q32 6 42 12 L52 22 L49 52 H40 L39 29 L38 54 H26 L25 29 L24 52 H15 L12 22 Z', C.mustard)
    + o('M26 12 Q32 19 38 12 Q36 17 32 18 Q28 17 26 12 Z', C.tanD) + l('M32 18 V54') + l('M27 41 H30') + l('M34 41 H37')
    + s('M42 15 L52 22 L49 52 H44 Q47 30 42 15 Z') + h('M20 24 Q18 30 18 38'),
  raincoat: () => o('M24 8 Q32 3 40 8 L42 16 L52 24 L49 52 H15 L12 24 L22 16 Z', C.gold) + o('M26 10 Q32 6 38 10 L37 17 Q32 20 27 17 Z', C.amber)
    + l('M32 20 V52') + ci(29, 28, 1.2, C.char, 'n') + ci(29, 38, 1.2, C.char, 'n') + s('M43 18 L52 24 L49 52 H44 Q47 32 43 18 Z') + h('M18 28 Q17 34 17 40'),
  socks: () => o('M16 10 H27 V36 Q27 41 31 44 L35 47 Q38 51 34 54 Q31 56 27 53 L18 46 Q15 43 16 38 Z', C.paper)
    + n('M16.2 16 H27 V20 H16.2 Z', C.coral) + n('M16.2 24 H27 V27 H16.2 Z', C.coral)
    + o('M33 8 H44 V33 Q44 38 48 41 L52 44 Q55 48 51 51 Q48 53 44 50 L35 43 Q32 40 33 35 Z', C.sage) + l('M33 13 H44')
    + s('M40 33 Q41 40 47 43 L50 45 Q47 41 44 33 Z') + h('M19 22 V36'),
  underwear: () => o('M12 16 H52 L50 26 Q40 30 36 44 H28 Q24 30 14 26 Z', C.sky) + l('M12 21 H52') + s('M40 30 Q38 36 36 44 H32 Q35 34 40 30 Z') + h('M17 25 Q20 26 22 28'),
  hat: () => el(32, 44, 26, 8, C.straw) + o('M17 43 Q16 22 32 20 Q48 22 47 43 Q32 48 17 43 Z', C.straw)
    + n('M17.4 36 Q32 41 46.6 36 L46.9 41 Q32 46 17.1 41 Z', C.coral) + l('M17 41 Q32 46 47 41') + s('M39 23 Q46 28 46.6 36 Q43 37 41 38 Q42 29 39 23 Z') + h('M22 31 Q23 26 27 24'),
  sunglasses: () => o('M8 26 H56', 'none') + o('M9 25 H29 Q29 40 19 40 Q9 40 9 25 Z', C.char) + o('M35 25 H55 Q55 40 45 40 Q35 40 35 25 Z', C.char)
    + l('M29 27 Q32 25 35 27') + h('M13 29 Q14 34 17 35') + h('M39 29 Q40 34 43 35') + l('M9 26 L4 22') + l('M55 26 L60 22'),
  glasses: () => ci(19, 32, 9, 'none') + ci(45, 32, 9, 'none') + `<circle class="n" cx="19" cy="32" r="8" fill="${C.sky}" opacity=".35"/><circle class="n" cx="45" cy="32" r="8" fill="${C.sky}" opacity=".35"/>`
    + l('M28 31 Q32 28 36 31') + l('M10 30 L5 26') + l('M54 30 L59 26') + h('M15 28 Q14 31 15 34') + h('M41 28 Q40 31 41 34'),
  toothbrush: () => o('M10 50 L44 16 Q47 13 50 16 Q53 19 50 22 L16 56 Q13 59 10 56 Q7 53 10 50 Z', C.mint) + o('M40 12 L52 24 L58 18 L46 6 Z', C.paper)
    + l('M44 10 L50 16') + l('M48 8 L54 14') + l('M43 14 L49 20') + h('M14 50 L36 28'),
  toothpaste: () => o('M12 22 L44 16 Q50 15 51 20 L53 34 Q54 39 48 40 L16 46 Z', C.paper) + o('M51 21 L58 20 L59.5 33 L53 34 Z', C.red)
    + o('M8 20 L13 19.5 L17 46 L12 47 Z', C.coral) + n('M24 22.5 L38 20 L40 37 L26 39.5 Z', C.coral) + s('M17 45 L48 40 Q53 39 53 34 L52 30 Q49 38 17 41 Z') + h('M20 25 L40 21.5'),
  sunscreen: () => o('M22 18 H42 L44 53 H20 Z', C.mustard) + o('M26 9 H38 V18 H26 Z', C.coral) + ci(32, 34, 5, C.paper, 'n')
    + l('M32 25 V27') + l('M32 41 V43') + l('M23 34 H25') + l('M39 34 H41') + s('M37 18 H42 L44 53 H39 Z') + h('M25 22 L24 46'),
  deodorant: () => o('M21 20 H43 V52 Q43 55 40 55 H24 Q21 55 21 52 Z', C.sage) + o('M22 9 H42 Q43 9 43 11 V20 H21 V11 Q21 9 22 9 Z', C.paper)
    + n('M24 31 H40 V40 H24 Z', C.paper) + s('M37 20 H43 V52 Q43 55 40 55 H37 Z') + h('M25 24 V28'),
  shampoo: () => o('M20 24 Q20 19 25 19 H39 Q44 19 44 24 V51 Q44 55 40 55 H24 Q20 55 20 51 Z', C.sky) + o('M28 12 H36 V19 H28 Z', C.paper)
    + o('M30 6 H42 V10 H30 Z', C.paper) + l('M33 10 V12') + n('M24 32 H40 V44 H24 Z', C.paper) + s('M38 19 Q44 19 44 24 V51 Q44 55 40 55 H38 Z') + h('M24 25 V29'),
  razor: () => o('M29 26 H35 L37 56 H27 Z', C.coral) + o('M18 12 H46 Q48 12 48 14 V24 Q48 26 46 26 H18 Q16 26 16 24 V14 Q16 12 18 12 Z', C.steel)
    + l('M20 17 H44') + l('M20 21 H44') + s('M33 26 H35 L37 56 H34 Z') + h('M20 15 H26'),
  hairbrush: () => o('M28 36 H36 L37 57 H27 Z', C.leather) + el(32, 22, 15, 17, C.tan) + el(32, 22, 10.5, 12.5, C.char, 'n')
    + `<g fill="${C.paper}">${[[28, 15], [36, 15], [32, 19], [28, 23], [36, 23], [32, 27], [28, 31], [36, 31]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.2"/>`).join('')}</g>` + h('M21 17 Q20 22 21 27'),
  liquids: () => o('M11 18 H53 V52 Q53 55 50 55 H14 Q11 55 11 52 Z', '#e9f4f6') + o('M11 18 H53 V23 H11 Z', C.sky)
    + rr(16, 31, 9, 21, 2, C.coral) + rr(27, 27, 10, 25, 2, C.mint) + rr(39, 34, 9, 18, 2, C.mustard) + h('M15 26 H22'),
  charger: () => o('M18 22 Q18 18 22 18 H42 Q46 18 46 22 V40 Q46 44 42 44 H22 Q18 44 18 40 Z', C.paper)
    + o('M25 10 H29 V18 H25 Z', C.steel) + o('M35 10 H39 V18 H35 Z', C.steel) + l('M32 44 V48 Q32 54 26 54 Q19 54 19 49')
    + s('M40 18 Q46 18 46 22 V40 Q46 44 42 44 H40 Z') + h('M22 23 V30') + ci(32, 31, 2, C.sage, 'n'),
  headphones: () => o('M13 38 Q11 12 32 11 Q53 12 51 38', 'none') + l('M16 38 Q15 17 32 16 Q49 17 48 38')
    + rr(9, 33, 11, 18, 5, C.char) + rr(44, 33, 11, 18, 5, C.char) + n('M12 37 H17 V47 H12 Z', C.coral) + n('M47 37 H52 V47 H47 Z', C.coral) + h('M20 18 Q24 14 29 13'),
  earbuds: () => o('M14 30 Q14 20 24 20 H40 Q50 20 50 30 V44 Q50 53 41 53 H23 Q14 53 14 44 Z', C.paper) + l('M14 32 H50')
    + ci(26, 26, 3, C.cream) + ci(38, 26, 3, C.cream) + s('M44 21 Q50 23 50 30 V44 Q50 53 41 53 H40 Q46 48 44 21 Z') + ci(32, 42, 1.4, C.sage, 'n'),
  tablet: () => rr(13, 9, 38, 47, 6, C.char) + n('M17 14 H47 V49 H17 Z', C.sky) + n('M17 36 Q30 30 47 38 V49 H17 Z', C.sage)
    + ci(39, 23, 4, C.gold, 'n') + h('M20 17 L26 17'),
  phone: () => rr(20, 8, 24, 47, 6, C.char) + n('M23 13 H41 V48 H23 Z', C.sky) + n('M23 38 Q31 34 41 39 V48 H23 Z', C.sage) + h('M25 16 H29'),
  powerbank: () => rr(17, 12, 30, 43, 6, C.sage) + rr(23, 20, 18, 26, 3, C.paper) + n('M26 38 H38 V43 H26 Z', C.sageD) + n('M26 31 H38 V36 H26 Z', C.sageD)
    + rr(28, 8, 8, 4, 1.5, C.char) + s('M41 12 Q47 12 47 18 V49 Q47 55 41 55 Z') + h('M20 18 V24'),
  laptop: () => o('M14 14 Q14 11 17 11 H47 Q50 11 50 14 V40 H14 Z', C.char) + n('M18 15 H46 V37 H18 Z', C.sky)
    + o('M7 41 H57 L54 49 Q53 51 50 51 H14 Q11 51 10 49 Z', C.steel) + l('M27 44 H37') + h('M21 18 H27'),
  camera: () => o('M10 23 Q10 19 14 19 H22 L26 13 H38 L42 19 H50 Q54 19 54 23 V48 Q54 52 50 52 H14 Q10 52 10 48 Z', C.char)
    + ci(32, 35, 11, C.steel) + ci(32, 35, 7, C.navy) + `<circle class="n" cx="29" cy="32" r="2" fill="#fff" opacity=".8"/>` + rr(44, 23, 6, 4, 1, C.gold, 'n') + h('M14 26 V32'),
  wallet: () => o('M10 22 Q10 17 15 17 H49 Q54 17 54 22 V48 Q54 53 49 53 H15 Q10 53 10 48 Z', C.leather)
    + o('M36 28 H56 V42 H36 Q33 42 33 39 V31 Q33 28 36 28 Z', C.tanD) + ci(41, 35, 2.4, C.gold) + `<path class="l" d="M14 21 H50" stroke-dasharray="2.5 2.5"/>`
    + s('M10 44 V48 Q10 53 15 53 H49 Q54 53 54 48 V44 Z') + h('M14 26 V33'),
  passport: () => o('M15 9 H45 Q49 9 49 13 V51 Q49 55 45 55 H15 Z', C.navy) + l('M19 9 V55') + ci(34, 28, 8, 'none')
    + `<path class="g" d="M26 28 H42 M34 20 Q29 28 34 36 M34 20 Q39 28 34 36"/>` + rr(26, 43, 16, 3, 1.5, C.gold, 'n') + h('M23 14 H30'),
  ticket: () => o('M8 20 H56 V28 Q52 28 52 32 Q52 36 56 36 V44 H8 V36 Q12 36 12 32 Q12 28 8 28 Z', C.paper)
    + `<path class="l" d="M42 21 V43" stroke-dasharray="2 2.5"/>` + n('M14 25 H34 V29 H14 Z', C.coral) + l('M14 34 H30') + l('M14 38 H26')
    + `<g class="bar">${[45, 47.5, 49, 51.5, 53].map(x => `<path d="M${x} 25 V39"/>`).join('')}</g>`,
  keys: () => ci(22, 22, 9, 'none') + ci(22, 22, 9, C.gold, 'o') + ci(22, 22, 4.5, C.paper)
    + o('M27 27 L47 47 L44 50 L41 47 L39 49 L36 46 L38 44 L35 41 L37 39 L24 30 Z', C.gold) + o('M28 18 L48 12 L49 16 L46 18 L47 21 L43 22 L42 19 L29 23 Z', C.steel)
    + h('M16 19 Q16 16 19 15'),
  meds: () => o('M20 22 H44 V52 Q44 55 41 55 H23 Q20 55 20 52 Z', C.amber) + o('M18 10 H46 V22 H18 Z', C.paper) + l('M22 14 V18') + l('M28 14 V18') + l('M34 14 V18') + l('M40 14 V18')
    + n('M23 30 H41 V45 H23 Z', C.paper) + l('M26 35 H38') + l('M26 40 H34') + s('M39 22 H44 V52 Q44 55 41 55 H39 Z') + h('M23 25 V28'),
  firstaid: () => o('M10 22 Q10 18 14 18 H50 Q54 18 54 22 V50 Q54 54 50 54 H14 Q10 54 10 50 Z', C.red)
    + o('M25 18 V13 Q25 10 28 10 H36 Q39 10 39 13 V18', 'none') + n('M29 26 H35 V32 H41 V38 H35 V44 H29 V38 H23 V32 H29 Z', C.paper)
    + s('M10 46 V50 Q10 54 14 54 H50 Q54 54 54 50 V46 Z') + h('M14 24 V31'),
  snacks: () => o('M16 12 L48 12 L46 17 Q50 32 47 50 L49 55 H15 L17 50 Q14 32 18 17 Z', C.mustard) + l('M18 17 H46') + l('M17 50 H47')
    + el(32, 33, 9, 8, C.paper, 'n') + ci(29, 32, 2, C.coral, 'n') + ci(35, 35, 2, C.coral, 'n') + s('M41 17 Q46 32 43 50 H47 Q50 32 46 17 Z') + h('M21 22 Q20 30 21 38'),
  sippy: () => o('M20 24 H44 L42 51 Q41 55 37 55 H27 Q23 55 22 51 Z', C.pink) + o('M18 18 H46 V24 H18 Z', C.sky) + o('M28 18 L30 9 H34 L36 18 Z', C.sky)
    + o('M20 30 Q11 30 11 37 Q11 43 21 42', 'none') + o('M44 30 Q53 30 53 37 Q53 43 43 42', 'none') + s('M39 24 H44 L42 51 Q41 55 37 55 Z') + h('M25 29 L26 44'),
  bear: () => ci(19, 15, 6, C.tan) + ci(45, 15, 6, C.tan) + ci(19, 15, 2.8, C.tanD, 'n') + ci(45, 15, 2.8, C.tanD, 'n')
    + el(32, 44, 15, 12, C.tan) + ci(32, 24, 13, C.tan) + el(32, 28, 6, 4.5, C.cream, 'n') + ci(27, 21, 1.6, C.char, 'n') + ci(37, 21, 1.6, C.char, 'n')
    + el(32, 26.5, 2.2, 1.6, C.char, 'n') + l('M30 30 Q32 31.5 34 30') + el(32, 45, 7, 6, C.cream, 'n') + h('M24 16 Q26 13 29 12'),
  diapers: () => o('M10 18 H54 Q54 34 42 38 L38 52 H26 L22 38 Q10 34 10 18 Z', C.paper) + n('M10 18 H54 V23 H10 Z', C.sky)
    + o('M8 22 H14 V28 H8 Z', C.mint) + o('M50 22 H56 V28 H50 Z', C.mint) + s('M42 38 L38 52 H34 Q40 44 42 38 Z') + ci(32, 30, 2.5, C.pink, 'n'),
  wipes: () => o('M10 24 Q10 18 16 18 H48 Q54 18 54 24 V48 Q54 54 48 54 H16 Q10 54 10 48 Z', C.sky) + o('M22 18 Q22 13 27 13 H37 Q42 13 42 18 V24 H22 Z', C.paper)
    + n('M17 32 H47 V44 H17 Z', C.paper) + ci(32, 38, 3, C.mint, 'n') + s('M10 46 V48 Q10 54 16 54 H48 Q54 54 54 48 V46 Z') + h('M14 23 V29'),
  stroller: () => o('M14 14 Q14 34 30 34 H44 Q44 14 24 12 Z', C.sage) + o('M14 34 H48 Q48 42 40 42 H20 Q14 42 14 34 Z', C.sageD)
    + l('M44 22 L52 10 H57') + l('M20 42 L18 48') + l('M42 42 L45 48') + ci(18, 51, 5, C.char) + ci(45, 51, 5, C.char) + ci(18, 51, 1.6, C.steel, 'n') + ci(45, 51, 1.6, C.steel, 'n') + h('M19 18 Q19 26 23 30'),
  bottle: () => o('M24 20 Q24 16 28 16 H36 Q40 16 40 20 V52 Q40 56 36 56 H28 Q24 56 24 52 Z', C.sage) + o('M26 8 H38 V16 H26 Z', C.char)
    + o('M38 10 Q44 10 44 15', 'none') + n('M24 30 H40 V40 H24 Z', C.paper) + s('M35 16 Q40 16 40 20 V52 Q40 56 36 56 H35 Z') + h('M27.5 21 V27'),
  book: () => o('M10 14 Q21 10 32 15 Q43 10 54 14 V51 Q43 47 32 52 Q21 47 10 51 Z', C.coral) + o('M13 15.5 Q22 12.5 31 17 V49 Q22 45 13 48 Z', C.paper)
    + o('M33 17 Q42 12.5 51 15.5 V48 Q42 45 33 49 Z', C.paper) + l('M17 22 Q22 20 27 22') + l('M17 27 Q22 25 27 27') + l('M37 22 Q42 20 47 22') + l('M37 27 Q42 25 47 27'),
  towel: () => o('M10 30 Q10 25 15 25 H49 Q54 25 54 30 V37 H10 Z', C.sky) + o('M10 37 H54 V44 Q54 49 49 49 H15 Q10 49 10 44 Z', C.coral)
    + o('M14 14 Q14 10 18 10 H46 Q50 10 50 14 V25 H14 Z', C.gold) + l('M14 18 H50') + l('M10 41 H54') + h('M18 30 H26'),
  umbrella: () => o('M8 30 Q10 10 32 9 Q54 10 56 30 Q51 26 44 30 Q38 26 32 30 Q26 26 20 30 Q13 26 8 30 Z', C.coral)
    + n('M20 30 Q22 15 32 9.6 Q26 18 26 28 Q23 27 20 30 Z', C.paper) + n('M44 30 Q42 15 32 9.6 Q38 18 38 28 Q41 27 44 30 Z', C.paper)
    + l('M32 30 V53 Q32 57 28 56') + h('M14 22 Q17 16 22 13'),
  bucket: () => o('M15 24 H49 L45 54 H19 Z', C.coral) + o('M14 20 H50 V25 H14 Z', C.mustard) + o('M18 21 Q32 4 46 21', 'none')
    + o('M42 6 L46 7 L40 34 L36 33 Z', C.sky) + s('M41 25 H49 L45 54 H38 Z') + h('M20 30 L22 46') + ci(32, 39, 4, C.gold, 'n'),
  tent: () => o('M6 52 L32 10 L58 52 Z', C.mustard) + o('M32 10 L58 52 H40 Z', C.amber) + o('M24 52 L32 30 L40 52 Z', C.char) + l('M32 10 L29 4') + h('M20 36 L26 26'),
  sleepingbag: () => o('M10 30 Q10 20 20 20 H46 Q50 20 50 26 V46 Q50 52 44 52 H20 Q10 52 10 42 Z', C.denim) + el(18, 36, 8, 14, C.denimD)
    + el(18, 36, 4, 7, C.sky, 'n') + l('M28 21 V51') + l('M38 21 V51') + o('M44 18 H50 V54 H44 Z', C.char) + h('M24 24 H34'),
  headlamp: () => o('M5 36 Q32 20 59 36 V43 Q32 28 5 43 Z', C.denim) + n('M5 36 Q32 20 59 36 V39 Q32 24 5 39 Z', C.denimD)
    + rr(19, 21, 26, 25, 8, C.mustard) + rr(23, 17, 18, 6, 3, C.char) + ci(32, 34, 9.5, C.paper) + ci(32, 34, 6, C.gold) + `<circle class="n" cx="29.5" cy="31.5" r="2" fill="#fff" opacity=".85"/>`
    + s('M40 22 Q45 24 45 30 V40 Q45 46 38 46 Q42 36 40 22 Z') + h('M22 26 Q22 24 24 23'),
  leash: () => `<path d="M17 18 Q6 18 6 29 Q6 40 17 40 Q27 40 29 32 Q31 24 40 24 Q50 24 50 34 Q50 43 43 46" fill="none" stroke="#5a3a24" stroke-width="7.4" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M17 18 Q6 18 6 29 Q6 40 17 40 Q27 40 29 32 Q31 24 40 24 Q50 24 50 34 Q50 43 43 46" fill="none" stroke="${C.red}" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>`
    + `<path d="M14 21 Q9 23 9 29" fill="none" stroke="#fff" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>`
    + o('M40 43 L53 41 Q58 41 58 46 Q58 51 53 51 L41 53 Q37 53 37 48 Q37 44 40 43 Z', C.steel) + ci(41, 48, 3, C.paper, 'n') + l('M48 45 V50') + h('M43 44.5 H52'),
  bone: () => o('M18 26 Q12 20 17 16 Q22 13 24 19 L40 27 Q46 21 50 25 Q54 30 48 33 Q54 37 50 42 Q46 45 42 39 L26 31 Q22 37 17 34 Q12 30 18 26 Z', C.cream)
    + s('M42 39 Q46 45 50 42 Q53 39 50 36 Q48 40 42 39 Z') + h('M18 20 Q19 18 21 18'),
  ball: () => ci(32, 33, 21, C.paper) + `<path class="n" d="M32 24 L40 30 L37 39 H27 L24 30 Z" fill="${C.char}"/>` + l('M32 24 V13') + l('M40 30 L50 26') + l('M37 39 L43 48') + l('M27 39 L21 48') + l('M24 30 L14 26')
    + n('M28 12.6 L36 12.6 L32 16 Z', C.char) + s('M45 18 Q55 30 49 44 Q44 52 34 54 Q50 44 45 18 Z') + h('M18 24 Q21 18 26 16'),
  watch: () => rr(24, 6, 16, 52, 6, C.leather) + ci(32, 32, 13, C.steel) + ci(32, 32, 9.5, C.paper) + l('M32 32 V25.5') + l('M32 32 L36.5 34.5') + rr(44, 30, 3, 4, 1, C.steel) + h('M25 27 Q26 24 28 23'),
  notebook: () => o('M16 9 H48 Q50 9 50 11 V53 Q50 55 48 55 H16 Z', C.sage) + n('M16 9 H22 V55 H16 Z', C.sageD) + o('M46 9 V30 L49 27 L52 30 V9', 'none')
    + n('M27 20 H43 V27 H27 Z', C.paper) + `<g class="ring">${[14, 22, 30, 38, 46].map(y => `<path d="M13 ${y} H19"/>`).join('')}</g>`,
  poncho: () => o('M32 6 Q42 6 42 16 L56 46 Q32 56 8 46 L22 16 Q22 6 32 6 Z', C.gold) + o('M25 12 Q32 6 39 12 Q38 20 32 20 Q26 20 25 12 Z', C.amber)
    + l('M31 20 V28') + l('M33 20 V28') + s('M42 16 L56 46 Q50 48.5 44 50 Q46 30 42 16 Z') + h('M20 30 L15 41'),
  fan: () => ci(32, 23, 16, C.sky) + ci(32, 23, 12, C.paper, 'n') + `<path class="n" d="M32 23 Q24 14 32 12 Q36 16 32 23 Q42 18 43 26 Q37 29 32 23 Q31 33 24 31 Q24 25 32 23 Z" fill="${C.skyD}"/>`
    + ci(32, 23, 2.5, C.char, 'n') + o('M28 38 H36 L37 57 H27 Z', C.char) + h('M20 16 Q22 12 26 10'),
  lanyard: () => o('M20 6 L30 30 M44 6 L34 30', 'none') + l('M20 6 L30 30') + l('M44 6 L34 30') + rr(29, 27, 6, 5, 1.5, C.steel)
    + rr(18, 31, 28, 24, 4, C.paper) + n('M22 36 H32 V46 H22 Z', C.sky) + l('M35 38 H42') + l('M35 43 H40') + n('M18.6 50 H45.4 V54 H18.6 Z', C.coral),
  idcard: () => o('M7 14 H57 Q60 14 60 17 V47 Q60 50 57 50 H7 Q4 50 4 47 V17 Q4 14 7 14 Z', C.paper) + rr(10, 20, 17, 20, 3, C.sky, 'n') + ci(18.5, 28, 4.2, C.tan, 'n')
    + n('M11 40 Q18.5 31 26 40 Z', C.tan) + l('M33 22 H53') + l('M33 29 H49') + l('M33 36 H45') + n('M4 43 H60 V47 Q60 50 57 50 H7 Q4 50 4 47 Z', C.coral)
    + s('M50 14 H57 Q60 14 60 17 V47 Q60 50 57 50 H50 Z') + h('M9 18 H17'),
  stove: () => el(32, 18, 14, 4.6, C.steel) + l('M18 17 L12 10') + l('M46 17 L52 10') + l('M24 21 L23 12') + l('M40 21 L41 12')
    + o('M27 21 H37 V27 H27 Z', C.char) + o('M20 27 H44 V52 Q44 55 41 55 H23 Q20 55 20 52 Z', C.red) + n('M24 33 H40 V46 H24 Z', C.paper) + ci(32, 39.5, 3.4, C.gold, 'n')
    + s('M40 27 H44 V52 Q44 55 41 55 H40 Z') + h('M23 31 V36'),
  pad: () => el(15, 36, 8, 16, C.sageD) + o('M15 20 H49 Q57 20 57 36 Q57 52 49 52 H15 Q7 52 7 36 Q7 20 15 20 Z', C.mustard) + el(15, 36, 8, 16, C.sage) + el(15, 36, 4.6, 9.5, C.sageD, 'n')
    + l('M15 31 Q18 36 15 41') + o('M33 18 H40 V54 H33 Z', C.coral) + s('M42 21 Q57 22 57 36 Q57 50 49 52 H46 Q52 38 42 21 Z') + h('M22 25 H30'),
  filter: () => o('M17 20 H47 L45 53 Q45 55 43 55 H21 Q19 55 19 53 Z', C.sky) + o('M15 13 H49 V21 H15 Z', C.paper) + o('M26 5 H38 V13 H26 Z', C.char)
    + n('M32 28 Q39 38 39 43 Q39 49 32 49 Q25 49 25 43 Q25 38 32 28 Z', C.paper) + l('M22 16.5 H42') + s('M41 21 H47 L45 53 Q45 55 43 55 H40 Q44 40 41 21 Z') + h('M21 26 V32'),
  pillow: () => o('M16 50 Q6 44 8 30 Q10 14 26 12 Q38 11 46 18 Q50 22 44 26 Q36 22 30 26 Q24 31 30 40 Q34 47 26 51 Q21 53 16 50 Z', C.lilac)
    + s('M30 40 Q34 47 26 51 Q22 52.5 18 51 Q28 46 30 40 Z') + h('M13 30 Q14 22 20 18'),
  spray: () => o('M22 22 H42 V53 Q42 56 39 56 H25 Q22 56 22 53 Z', C.sage) + o('M24 14 H40 V22 H24 Z', C.paper) + o('M30 8 H38 V14 H30 Z', C.char)
    + l('M40 10 H46') + l('M44 7 L48 5') + l('M44 13 L48 15') + n('M25 31 H39 V43 H25 Z', C.paper) + s('M37 22 H42 V53 Q42 56 39 56 H37 Z'),
  tote: () => o('M12 24 H52 L49 54 H15 Z', C.straw) + o('M22 24 Q22 10 32 10 Q42 10 42 24', 'none') + l('M25 24 Q25 14 32 14 Q39 14 39 24')
    + n('M22 32 H42 V44 H22 Z', C.coral) + s('M44 24 H52 L49 54 H42 Q46 40 44 24 Z') + h('M17 30 L18 44'),
  quilt: () => o('M8 26 H56 V40 H8 Z', C.coral) + o('M8 40 H56 V52 H8 Z', C.mustard) + o('M12 14 H52 V26 H12 Z', C.sky)
    + `<g class="l2"><path d="M22 14 V26 M32 14 V26 M42 14 V26 M18 26 V40 M30 26 V40 M42 26 V40 M20 40 V52 M36 40 V52"/></g>` + h('M15 17 H21'),
  // --- category fallbacks: neutral containers and emblems, so a custom belonging never looks wrong ---
  clothes: () => o('M12 44 H52 V52 Q52 54 50 54 H14 Q12 54 12 52 Z', C.denim) + o('M14 36 H50 V44 H14 Z', C.coral) + o('M16 28 H48 V36 H16 Z', C.sage)
    + o('M20 16 L27 14 Q32 18 37 14 L44 16 V28 H20 Z', C.mustard) + l('M27 14 Q32 20 37 14') + h('M16 39 H24'),
  washbag: () => o('M10 26 Q10 18 18 18 H46 Q54 18 54 26 V48 Q54 54 48 54 H16 Q10 54 10 48 Z', C.mint) + l('M14 24 H50')
    + o('M44 22 L48 14 H52 L50 24 Z', C.steel) + o('M18 18 Q18 10 26 10 H30', 'none') + s('M10 46 V48 Q10 54 16 54 H48 Q54 54 54 48 V46 Z') + h('M15 30 V38'),
  gadget: () => o('M10 22 Q10 16 16 16 H48 Q54 16 54 22 V48 Q54 54 48 54 H16 Q10 54 10 48 Z', C.char) + l('M10 26 H54')
    + o('M20 32 Q26 28 32 34 Q38 40 44 34', 'none') + rr(40, 30, 8, 8, 2, C.paper) + rr(16, 36, 7, 10, 2, C.sage) + h('M14 20 H22'),
  folder: () => o('M8 18 Q8 14 12 14 H24 L28 19 H52 Q56 19 56 23 V50 Q56 54 52 54 H12 Q8 54 8 50 Z', C.tan) + o('M14 24 H48 V30 H14 Z', C.paper)
    + o('M8 28 H56 V50 Q56 54 52 54 H12 Q8 54 8 50 Z', C.straw) + s('M8 46 V50 Q8 54 12 54 H52 Q56 54 56 50 V46 Z') + h('M12 32 V40'),
  duffel: () => o('M8 32 Q8 22 20 22 H44 Q56 22 56 32 V46 Q56 52 50 52 H14 Q8 52 8 46 Z', C.sky) + o('M22 22 Q22 12 32 12 Q42 12 42 22', 'none')
    + l('M8 34 H56') + ci(32, 42, 6, C.paper) + l('M27 39 Q32 42 37 39') + s('M8 46 Q8 52 14 52 H50 Q56 52 56 46 V44 H8 Z') + h('M13 27 Q16 25 20 25'),
  blocks: () => rr(9, 32, 22, 22, 3, C.coral) + rr(33, 32, 22, 22, 3, C.sky) + rr(21, 10, 22, 22, 3, C.mustard)
    + `<text x="20" y="49" class="blk">A</text><text x="44" y="49" class="blk">B</text><text x="32" y="27" class="blk">C</text>`,
  ship: () => o('M6 38 H58 L52 52 H12 Z', C.paper) + n('M8 42 H56 L55 45 H9 Z', C.coral) + o('M16 26 H48 V38 H16 Z', C.paper) + o('M24 16 H40 V26 H24 Z', C.paper)
    + o('M30 8 H38 V16 H30 Z', C.red) + `<g class="win">${[20, 26, 32, 38, 44].map(x => `<circle cx="${x}" cy="32" r="1.8"/>`).join('')}</g>` + s('M50 38 H58 L52 52 H46 Z'),
  balloon: () => o('M8 24 H40 V30 Q36 30 36 34 Q36 38 40 38 V44 H8 Z', C.paper) + n('M12 28 H30 V31 H12 Z', C.coral) + l('M12 36 H26')
    + el(46, 20, 10, 12, C.red) + o('M44 32 L46 31 L48 32 Z', C.red) + l('M46 32 Q42 42 46 56') + h('M41 15 Q42 12 45 11'),
  car: () => o('M8 40 Q8 34 14 33 L20 22 Q22 19 26 19 H40 Q44 19 46 22 L52 33 Q58 34 58 40 V46 H8 Z', C.coral)
    + n('M22 31 L25 24 H31 V31 Z', C.sky) + n('M35 31 V24 H40 L44 31 Z', C.sky) + ci(20, 47, 6, C.char) + ci(46, 47, 6, C.char) + ci(20, 47, 2, C.steel, 'n') + ci(46, 47, 2, C.steel, 'n') + h('M14 36 H20'),
  briefcase: () => o('M8 24 Q8 20 12 20 H52 Q56 20 56 24 V50 Q56 54 52 54 H12 Q8 54 8 50 Z', C.leather) + o('M24 20 V15 Q24 12 27 12 H37 Q40 12 40 15 V20', 'none')
    + l('M8 33 H56') + rr(29, 30, 6, 7, 1.5, C.gold) + s('M8 50 Q8 54 12 54 H52 Q56 54 56 50 V47 H8 Z') + h('M12 26 V30'),
  parcel: () => o('M9 22 H55 V53 Q55 55 53 55 H11 Q9 55 9 53 Z', C.tan) + o('M7 14 H57 Q59 14 59 16 V24 Q59 26 57 26 H7 Q5 26 5 24 V16 Q5 14 7 14 Z', C.straw)
    + n('M27 14 H37 V55 H27 Z', C.paper) + l('M27 14 V55') + l('M37 14 V55') + n('M12 33 H22 V43 H12 Z', C.paper) + l('M14 37 H20') + l('M14 40 H18')
    + s('M46 26 H55 V53 Q55 55 53 55 H46 Z') + h('M10 18 H18')
};
/* keyword -> drawing. Order matters: specific before general. */
const MATCH = [
  [/sun ?screen|sunblock|lotion/i, 'sunscreen'], [/toothbrush/i, 'toothbrush'], [/toothpaste/i, 'toothpaste'], [/deodorant/i, 'deodorant'],
  [/shampoo|conditioner|body wash|soap/i, 'shampoo'], [/razor|shav/i, 'razor'], [/hair ?brush|comb/i, 'hairbrush'], [/liquids bag|toiletr/i, 'liquids'],
  [/bug spray|repellent|spray/i, 'spray'], [/laptop|computer|macbook/i, 'laptop'], [/charger|cable|plug|adapter|power strip/i, 'charger'], [/earbud|airpod/i, 'earbuds'], [/headphone/i, 'headphones'],
  [/medic|\bpills?\b|\btablets\b|pain reliever|vitamin|fever|motion sickness|allerg|ibuprofen/i, 'meds'], [/first[- ]aid|band-?aid/i, 'firstaid'],
  [/tablet|ipad|kindle|e-?reader/i, 'tablet'], [/power ?bank|battery/i, 'powerbank'], [/camera/i, 'camera'], [/\bphone\b(?! (charger|mount))/i, 'phone'],
  [/wallet|purse/i, 'wallet'], [/passport/i, 'passport'], [/\bid\b|licen[sc]e|registration|business card|\bcards?\b(?! game)/i, 'idcard'], [/ticket|boarding|pass\b|park app/i, 'ticket'], [/keys?\b/i, 'keys'],
  [/lanyard|badge/i, 'lanyard'], [/sunglass/i, 'sunglasses'], [/glasses|contacts/i, 'glasses'],
  [/swim ?suit|bathing|swim diaper/i, 'swimsuit'], [/pajama|sleepwear|pyjama/i, 'pajamas'], [/sandal|flip[- ]?flop|slides/i, 'sandals'],
  [/cleat|shoe|sneaker|boot|trainer/i, 'shoes'], [/poncho/i, 'poncho'], [/rain ?(jacket|coat)/i, 'raincoat'], [/jacket|coat|hoodie|sweater|fleece/i, 'jacket'],
  [/sock/i, 'socks'], [/underwear|boxers|briefs/i, 'underwear'], [/short/i, 'shorts'], [/pants|jeans|trousers|leggings/i, 'pants'],
  [/hat\b|cap\b|beanie/i, 'hat'], [/t-?shirt|tee|shirt|top|outfit|clothes|dress|work clothes/i, 'tshirt'],
  [/sippy|bottles?\b(?=.*baby)|formula|bottles$/i, 'sippy'], [/water filter|purifier|filter/i, 'filter'], [/water bottle|bottle/i, 'bottle'], [/stuffed|teddy|comfort toy|lovey|plush|unicorn toy/i, 'bear'],
  [/diaper|pull-?up/i, 'diapers'], [/wipe/i, 'wipes'], [/stroller|pram|buggy/i, 'stroller'], [/snack|cracker|treat(?!s? for)|orange slices/i, 'snacks'],
  [/notebook|journal|\bpen\b/i, 'notebook'], [/book|magazine|activity/i, 'book'], [/towel/i, 'towel'], [/umbrella|parasol/i, 'umbrella'], [/sand toy|bucket|spade/i, 'bucket'],
  [/stove|burner|grill/i, 'stove'], [/sleeping pad|camp(ing)? mat|yoga mat|foam mat|\bmat\b/i, 'pad'], [/tent/i, 'tent'], [/sleeping bag|sleep sack/i, 'sleepingbag'], [/headlamp|flashlight|torch|night light/i, 'headlamp'], [/leash|collar|poop bag/i, 'leash'],
  [/dog treat|bone|bowl/i, 'bone'], [/ball\b|soccer/i, 'ball'], [/watch\b/i, 'watch'], [/fan\b/i, 'fan'], [/pillow|cushion/i, 'pillow'], [/quilt|blanket|throw/i, 'quilt'], [/\bbags?\b|tote/i, 'tote']
];
const KIT = { Clothes:'clothes', Toiletries:'washbag', Tech:'gadget', Documents:'folder', Health:'firstaid', Sport:'duffel', Kids:'blocks', Beach:'bucket',
  Outdoors:'tent', Cruise:'ship', 'Theme park':'balloon', Pets:'bone', Car:'car', Work:'briefcase', Other:'parcel' };
const wrap = (key, body) => `<svg class="il il-${key}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><ellipse class="gs" cx="32" cy="57.6" rx="21" ry="3.4" filter="url(#iv-soft)"/><ellipse class="gc" cx="32" cy="56.6" rx="13" ry="1.7" filter="url(#iv-soft2)"/><g class="fit"><g class="obj">${body}</g></g></svg>`;
function pick(name, kit){ for (const [re, k] of MATCH) if (re.test(name || '')) return { key: k, fallback: false }; return { key: KIT[kit] || 'parcel', fallback: true }; }
/* Normalise every drawing so the set has one visual weight: measure the object once, scale it to a common size (clamped, so a ticket stays a ticket)
   and either seat it on the shared baseline (belongings) or centre it (tab and list icons). Outline widths follow the scale (--sc in illus.css). */
const FITC = {};
function fit(root){
  (root || document).querySelectorAll('svg.il:not([data-fit])').forEach(svg => {
    svg.dataset.fit = '1';
    const g = svg.querySelector('.obj'), f = svg.querySelector('.fit'); if (!g || !f) return;
    const center = !!svg.closest('.iv-tart,.iv-kart,.iv-gart'), key = svg.getAttribute('class') + (center ? '#c' : '#b');
    if (!(key in FITC)){
      try {
        const b = g.getBBox(), m = Math.max(b.height, b.width * .92), s = Math.max(.82, Math.min(1.3, (center ? 38 : 47) / m));
        const cx = b.x + b.width / 2, cy = center ? b.y + b.height / 2 : b.y + b.height;
        FITC[key] = { s, t: `translate(${center ? '32 32' : '32 56.2'}) scale(${s.toFixed(3)}) translate(${(-cx).toFixed(2)} ${(-cy).toFixed(2)})` };
      } catch (e) { FITC[key] = null; }
    }
    const r = FITC[key]; if (r){ f.setAttribute('transform', r.t); f.style.setProperty('--sc', r.s.toFixed(3)); }
  });
}
window.ILL = {
  fit,
  keys: Object.keys(D), C,
  svg(name, kit){ const p = pick(name, kit); return { svg: wrap(p.key, D[p.key]()), key: p.key, fallback: p.fallback }; },
  draw(key){ return wrap(key, (D[key] || D.parcel)()); },
  kit(kit){ const k = KIT[kit] || 'parcel'; return wrap(k, D[k]()); },
  pick
};

/* the shared lighting and shadow filters, defined once per page (zero-size, not display:none, so every browser applies them) */
(function(){ if (document.getElementById('iv-obj')) return;
  const d = document.createElement('div'); d.setAttribute('aria-hidden', 'true'); d.style.cssText = 'position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0"><defs>
  <filter id="iv-soft" x="-30%" y="-200%" width="160%" height="500%"><feGaussianBlur stdDeviation="1.5"/></filter>
  <filter id="iv-soft2" x="-30%" y="-300%" width="160%" height="700%"><feGaussianBlur stdDeviation=".8"/></filter>
  <filter id="iv-obj" x="-8%" y="-8%" width="116%" height="116%" color-interpolation-filters="sRGB">
    <feGaussianBlur in="SourceAlpha" stdDeviation="1.9" result="b"/>
    <feDiffuseLighting in="b" surfaceScale="3.2" diffuseConstant="1.13" lighting-color="#fff" result="dl"><feDistantLight azimuth="225" elevation="62"/></feDiffuseLighting>
    <feComposite in="SourceGraphic" in2="dl" operator="arithmetic" k1="1" k2="0" k3="0" k4="0" result="lit"/>
    <feSpecularLighting in="b" surfaceScale="3.2" specularConstant=".5" specularExponent="20" lighting-color="#fff7e2" result="sp"><feDistantLight azimuth="225" elevation="58"/></feSpecularLighting>
    <feComposite in="sp" in2="SourceAlpha" operator="in" result="spin"/>
    <feComposite in="lit" in2="spin" operator="arithmetic" k1="0" k2="1" k3=".55" k4="0" result="out"/>
    <feComposite in="out" in2="SourceAlpha" operator="in"/>
  </filter>
  </defs></svg>`;
  const add = () => document.body.appendChild(d); if (document.body) add(); else document.addEventListener('DOMContentLoaded', add); })();
})();
