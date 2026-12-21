/* Closet inventory preview: Closet scenarios, loaded right after arena-trip/shared/arena.js (storage is already namespaced per variation).
   ?inv=default  the demo family's closet with real use history, two custom belongings and one long name (default on first load)
   ?inv=large    every starter group the app offers, about 100 belongings
   ?inv=fresh    a new user: five belongings, so most groups are empty
   Nothing here reaches the real app's data. */
(function(){
  const q = new URLSearchParams(location.search); new URLSearchParams(location.hash.slice(1)).forEach((v, k) => { if (!q.has(k)) q.set(k, v); });
  const inv = q.get('inv');
  const ls = window.localStorage, get = k => { try { return JSON.parse(ls.getItem(k)); } catch (e) { return null; } };
  if (!inv && get('pw:closet') && get('pw:closet').invSeed) return;
  if (!get('pw:prefs') || inv) { if (window.ARENA) ARENA.seed('half', q.get('theme') || undefined); }
  let n = 0; const id = () => 'v' + (n++);
  const it = (name, kit, o) => Object.assign({ id: id(), name, kit, last: false, trips: 0, used: 0 }, o || {});
  const used = (t, u) => ({ trips: t, used: u });
  const base = () => [
    it('T-shirts', 'Clothes', Object.assign({ perNight: true }, used(7, 7))), it('Shorts', 'Clothes', Object.assign({ perNight: true }, used(5, 5))),
    it('Swimsuit', 'Clothes', used(4, 4)), it('Pajamas', 'Clothes', used(7, 6)), it('Sandals', 'Clothes', Object.assign({ noT: ['cruise'] }, used(4, 3))),
    it('Light jacket', 'Clothes', used(6, 2)), it('Socks', 'Clothes', Object.assign({ perNight: true }, used(7, 7))),
    it('Toothbrush', 'Toiletries', Object.assign({ last: true }, used(7, 7))), it('Toothpaste', 'Toiletries', used(7, 7)), it('Sunscreen', 'Toiletries', used(4, 4)),
    it('Deodorant', 'Toiletries', Object.assign({ last: true }, used(7, 7))),
    it('Phone charger', 'Tech', Object.assign({ last: true }, used(7, 7))), it('Headphones', 'Tech', used(5, 4)), it('Tablet', 'Tech', used(5, 5)), it('Power bank', 'Tech', used(3, 1)),
    it('Wallet', 'Documents', Object.assign({ last: true }, used(7, 7))), it('ID or passport', 'Documents', Object.assign({ last: true, personal: true }, used(4, 4))), it('Boarding passes', 'Documents', used(3, 3)),
    it('Medications', 'Health', Object.assign({ last: true }, used(6, 3))), it('First-aid kit', 'Health', used(5, 1)),
    it('Snacks', 'Kids', used(6, 6)), it('Sippy cup', 'Kids', used(6, 6)), it('Stuffed animal', 'Kids', Object.assign({ last: true }, used(6, 6))), it('Diapers', 'Kids', used(6, 6)), it('Wipes', 'Kids', used(6, 6)),
    it('Ava’s purple unicorn water bottle with the spare lid', 'Kids', used(2, 2)),
    it('White noise machine', 'Kids', used(3, 3)),
    it('Beach towels', 'Beach', used(3, 3)), it('Sunglasses', 'Beach', Object.assign({ personal: true }, used(4, 4))),
    it('Ponchos', 'Theme park', { buy: true }), it('Portable fan', 'Theme park', { buy: true }),
    it('Grandma’s quilt', 'Other', used(2, 2))
  ];
  const STARTER = { Clothes: ['Underwear', 'Pants or jeans', 'Sleepwear', 'Rain jacket', 'Sneakers', 'Hat'],
    Toiletries: ['Liquids bag', 'Shampoo', 'Razor', 'Hairbrush'], Tech: ['Earbuds', 'Camera', 'Laptop and charger'],
    Documents: ['Keys', 'Driver’s license', 'Travel insurance card'], Health: ['Glasses or contacts', 'Pain reliever', 'Vitamins'],
    Sport: ['Workout clothes', 'Running shoes', 'Watch', 'Yoga mat'], Kids: ['Books or tablet', 'Activity book', 'Stroller', 'Comfort toy', 'Night light'],
    Beach: ['Beach umbrella', 'Sand toys', 'Flip-flops', 'Snorkel set'], Outdoors: ['Tent', 'Sleeping bag', 'Sleeping pad', 'Headlamp', 'Camp stove', 'Bug spray', 'Water filter'],
    Cruise: ['Formal night outfit', 'Lanyard', 'Motion sickness tablets', 'Dry bag', 'Day bag for excursions'],
    'Theme park': ['Park tickets or app', 'Cooling towel', 'Autograph book', 'Ziploc bag for phone'],
    Pets: ['Leash', 'Poop bags', 'Collapsible bowl', 'Dog treats', 'Dog bed'], Car: ['Phone mount', 'Car charger', 'Road snacks', 'Travel pillow'],
    Work: ['Work clothes', 'Work badge', 'Notebook and pen', 'Business cards'], Other: ['Reusable shopping bag', 'Laundry bag', 'Extra hangers'] };
  let items = base();
  if (inv === 'large') Object.entries(STARTER).forEach(([k, a]) => a.forEach((nm, i) => items.push(it(nm, k, used(i % 3 ? 2 : 0, i % 3 ? 1 : 0)))));
  if (inv === 'fresh') items = [it('T-shirts', 'Clothes', { perNight: true }), it('Toothbrush', 'Toiletries', { last: true }), it('Phone charger', 'Tech', { last: true }), it('Wallet', 'Documents', { last: true }), it('Snacks', 'Kids')];
  const closet = get('pw:closet') || {};
  closet.items = items; closet.invSeed = inv || 'default';
  ls.setItem('pw:closet', JSON.stringify(closet));
})();
