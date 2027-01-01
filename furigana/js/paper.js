// Paper theatre: every picture is a printed sheet with a figure cut out in front of it. All the movement is made here, no film needed.
const SLOW = 'steps(9)', feet = id => { const b = BOX[id] || [20, 20, 80, 100]; return `${(b[0] + b[2]) / 2}% ${Math.min(100, b[3])}%` };
// pictures put together from figures already cut out, on the background of another one: [figure, where its middle stands (% of the width), shift down, size]
const MIX = {
  m_momo: { b: 'f_stairs', c: [['f_market', 50, 0, 1]] }, m_momo2: { b: 'f_dog', c: [['f_market', 50, -17, .84], ['f_dog', 50, 3, .84]] }, m_feast: { b: 'f_table', c: [['f_bakery', 29, -4, .7], ['f_stairs', 50, -8, .8], ['f_market', 72, -2, .74], ['f_table', 50, 5, .74]] },
  m_kyoto: { b: 'x_kyoto', c: [['s_ruth', 35, 0, .82], ['s_roof', 66, 1, .84]] }, m_devinn: { b: 'k_inn', c: [['s_roof', 50, -10, .86], ['k_inn', 50, 27, 1.3]] }, m_two: { b: 'k_fumiko', c: [['s_ruth', 34, 0, .84], ['k_fumiko', 66, 1, .88]] }, m_devcafe: { b: 'k_fumiko', c: [['s_projector', 50, 0, 1]] }, m_victor: { b: 'x_kyoto', c: [['s_victor', 50, 0, 1.06]] }, m_client: { b: 'k_fumiko', c: [['t_antoine', 50, 6, 1.02]] }, m_poste: { b: 'x_office', c: [['t_nora', 50, -1, .88]] }, m_tomo: { b: 'k_fumiko', c: [['h_ask', 50, 6, 1.9]] }, m_sea: { b: 'k_beach', c: [['f_rer', 50, 2, 1]] }, m_okamicafe: { b: 'k_fumiko', c: [['k_okami', 50, 0, 1]] }, m_babainn: { b: 'k_okami', c: [['k_baba', 50, 0, 1]] }, m_deux: { b: 'k_fumiko', c: [['k_fumiko', 66, 0, .88], ['k_okami', 33, 3, .9]] }
};
function living(id, { cls = '', lazy, full } = {}) {
  const s = full ? '' : '_s', z = lazy ? 'loading="lazy"' : '', m = MIX[id], fig = (f, st) => `<div class="ctw"><div class="ctp"${st ? ` style="${st}"` : ''}><div class="ctn" style="transform-origin:${feet(f)}"><img class="ct" src="c/${f}.webp" alt="" ${z} draggable="false" style="transform-origin:${feet(f)};animation-delay:-${(f.charCodeAt(2) * 37 + f.length * 91) % 2900}ms"></div></div></div>`;
  return `<div class="liv pap ${cls}" data-liv="${id}"><img class="bk" src="b/${m ? m.b : id}${s}.webp" alt="" ${z} draggable="false">${m ? m.c.map(([f, x, y, k]) => { const b = BOX[f]; return fig(f, `transform-origin:${feet(f)};transform:translate(${(x - (b[0] + b[2]) / 2).toFixed(1)}%,${y}%) scale(${k})`) }).join('') : fig(id)}</div>`
}
const wake = () => { };

/* one figure on stage: it comes in, tilts its head, starts at each word, and goes */
function face(id) {
  const d = el(`<div class="face"><div class="cam" style="transform-origin:${focus(id)}">${living(id, { full: 1 })}</div></div>`), cam = $('.cam', d); let z = null, dir = 1; d.dataset.id = id;
  // one very slow move towards the picture and back, for as long as it is on screen
  const drift = () => { if (calm || d.still || z || !d.isConnected) return; z = cam.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.13)' }], { duration: 24000, easing: 'ease-in-out', direction: 'alternate', iterations: Infinity }) }; requestAnimationFrame(drift);
  const N = $$('.ctn', d), go = (k, o, gap = 0) => { if (!calm) N.forEach((n, i) => n.animate(k, { ...o, delay: (o.delay || 0) + i * gap })) };
  d.talk = drift; d.hear = on => N.forEach(n => { n.style.transition = 'transform 2.2s ease-in-out'; n.style.transform = on ? 'rotate(1deg) translateX(.8%)' : '' });
  d.enter = (ms = 260) => Stage.enter(d, id, ms);
  d.leave = () => go([{ transform: 'none' }, { transform: 'translateY(104%) rotate(-3deg)' }], { duration: 700, easing: 'cubic-bezier(.5,0,.8,.4)', fill: 'forwards' });
  d.shake = k => { for (let i = 0; i < k; i++) setTimeout(() => { go([{ transform: 'none' }, { transform: 'translateX(-1.4%) rotate(-.5deg)' }, { transform: 'translateX(1.2%) rotate(.4deg)' }, { transform: 'none' }], { duration: 190, easing: 'steps(4)' }); Fx.noise(.13, 150, 2, .9, 90) }, i * 340) }; return d
}

/* paper objects that fall into the scene when their word is said */
const OBJW = {
  ja: [[/^(sūtsukēsu|ryokō|hikkoshi|nimotsu)$/, 'suitcase'], [/^(kagi)$/, 'key'], [/^(ongaku|rekōdo|jazu)$/, 'record'], [/^(denwa|odenwa)$/, 'phone'], [/^(isu|seki)$/, 'chair'], [/^doa$/, 'door'], [/^shashin$/, 'photo'], [/^(eiga|firumu)$/, 'reel'], [/^kōhī$/, 'coffee'], [/^kurowassan$/, 'croissant'], [/^(tegami|otayori)$/, 'letter'], [/^rusuban$/, 'machine'], [/^(kasa|ame)$/, 'umbrella'], [/^(densha|shinkansen|shūden|eki)$/, 'train'], [/^inu$/, 'dog'], [/^(nōto|hon|benkyō)$/, 'notebook'], [/^shinbun$/, 'paper'], [/^(pan|pan'ya-san)$/, 'baguette'], [/^(negi|yasai|ichiba)$/, 'leek'], [/^mikan$/, 'oranges'], [/^(ranpu|denki)$/, 'lamp'], [/^wain$/, 'glass'], [/^fukuro$/, 'bag'], [/^sukajan$/, 'jacket'], [/^chizu$/, 'map'], [/^(kēki|tanjōbi)$/, 'cake'], [/^rōsoku$/, 'candle'], [/^chīzu$/, 'cheese'], [/^tamanegi$/, 'onion'], [/^(nabe|sūpu)$/, 'pot'], [/^hōki$/, 'broom'], [/^(beru)$/, 'bell'], [/^ryukku$/, 'backpack'], [/^(neko|koneko)$/, 'kitten'], [/^zabuton$/, 'cushion'], [/^hanko$/, 'stamp'], [/^(surippa|kutsu)$/, 'slippers'], [/^piano$/, 'score'], [/^chōchin$/, 'lantern'], [/^ocha$/, 'tea'], [/^(kappu)$/, 'cup'], [/^(oyu)$/, 'kettle']]
};
const HERE = { f_van: ['leek'], f_mer: ['umbrella'], s_letters: ['letter', 'chair'], s_theo: ['dog'], k_nagai: ['reel'], k_kuroda: ['bag', 'suitcase'], k_eiga: ['door'], s_key: ['key', 'napkin'], s_photo: ['photo'], s_ruth2: ['photo'], s_machine: ['machine', 'phone', 'lamp'], s_bluedoor: ['door'], s_knock: ['door'], s_room: ['door', 'record'], x_train: ['suitcase', 'train'], f_bakery: ['baguette'], f_vet: ['dog'], f_market: ['leek'], f_rer: ['umbrella'], s_roof: ['coffee', 'cup'], s_projector: ['reel', 'photo'], x_kyoto: ['lantern'], f_landing: ['door', 'baguette', 'bag'], f_gardien: ['broom'], f_dog: ['dog', 'croissant', 'kitten', 'bag'], f_colette: ['score', 'umbrella'], f_table: ['cake', 'cheese', 'quiche', 'candle', 'glass'], m_feast: ['cake', 'cheese', 'quiche', 'candle', 'glass', 'leek', 'baguette', 'letter'], m_momo: ['leek'], m_momo2: ['leek', 'dog', 'kitten', 'croissant'], k_fumiko: ['kettle', 'coffee', 'cup'], m_two: ['kettle', 'coffee', 'cup'], m_devcafe: ['reel'], m_client: ['suitcase'], m_tomo: [], k_claire: ['umbrella', 'backpack'], k_inn: ['tea', 'cushion', 'slippers'], m_devinn: ['tea', 'coffee'], x_lost: ['map', 'backpack'], x_kitchen: ['pot', 'onion'], x_shop: ['jacket'], x_office: ['bell', 'stamp'] };
const wordKey = w => w.toLowerCase().replace(/’/g, "'").replace(/[^\p{L}'-]/gu, '').replace(/'s$/, '');
// some words only name the thing in the right company: la porte, but not je porte; I called you, but not she called it
const objOf = (w, lang, prev = null, next = null) => { const k = wordKey(w), r = OBJW.ja.find(x => x[0].test(k)); return r ? r[1] : null };
const objsIn = (t, lang) => { const a = t.split(/\s+/); return [...new Set(a.map((w, i) => objOf(w, lang, a[i - 1] || '', a[i + 1] || '')).filter(Boolean))] };
class Props {
  constructor(view) { this.v = view; this.n = 0; this.on = [] }
  clear() { this.on.forEach(o => this.off(o)); this.on = [] }
  off(o) { if (o.gone) return; o.gone = 1; if (calm) return o.remove(); o.animate([{ transform: getComputedStyle(o).transform }, { transform: `translateY(${innerHeight}px) rotate(${o.r * 4}deg)` }], { duration: 900, easing: 'cubic-bezier(.5,0,.85,.5)', fill: 'forwards' }).onfinish = () => o.remove() }
  drop(id) {
    if (this.on.some(o => o.dataset.o === id && !o.gone)) return; if (this.on.length > 1) this.off(this.on.shift()); const [w, h] = OBJ[id], k = this.n++ % 2, r = (k ? 1 : -1) * (5 + Math.random() * 9), b = this.v.getBoundingClientRect(), W = Math.min(b.width * .36, b.height * .2 / h, w); const o = el(`<img class="ob" data-o="${id}" src="o/${id}.webp" alt="" draggable="false" style="width:${W}px;${k ? 'right' : 'left'}:${3 + Math.random() * 5}%;top:calc(${(k && this.v.parentElement && $('.bagw:not([hidden])', this.v.parentElement) ? 14 : 5) + Math.random() * 5}% + var(--st))">`); o.r = r; o.style.transform = `rotate(${r}deg)`; this.v.append(o); this.on.push(o);
    if (!calm) { o.animate([{ transform: `translateY(-170%) rotate(${r * 2.4}deg)` }, { transform: `rotate(${r}deg)` }], { duration: 1050, easing: 'cubic-bezier(.2,.7,.25,1)' }); setTimeout(() => Fx.noise(.09, 900, .8, .05, 420), 620) } setTimeout(() => { if (this.on.includes(o)) { this.on.splice(this.on.indexOf(o), 1); this.off(o) } }, 5200)
  }
  // follows a line word by word: figure and objects react
  follow(p, text, { img, face: f, mask, at = 0 } = {}) { const w = text.split(/\s+/), hid = (mask || []).map(x => x.toLowerCase()), obj = w.map((x, i) => { const o = objOf(x, S.lang, w[i - 1] || '', w[i + 1] || ''); return o && !(HERE[img] || []).includes(o) && !hid.includes(wordKey(x)) ? o : null }); let last = -1; return n => { p && p.light(n >= 1e4 ? at ? at + w.length - 1 : n : n + at); if (n >= 1e4 || n === last) return; last = n; if (obj[n]) this.drop(obj[n]) } }
}
// the same objects, stuck on an exercise card once the sentence is known
function stickers(card, text, lang) {
  const o = objsIn(text, lang).slice(0, 2); o.forEach((id, k) => { const [w, h] = OBJ[id], W = Math.min(w, 116, 118 / h), r = (k ? -1 : 1) * (6 + Math.random() * 8), s = el(`<img class="stick2" src="o/${id}.webp" alt="" draggable="false" style="width:${W}px;${k ? 'right:16px;bottom:14px' : 'right:14px;top:12px'};transform:rotate(${r}deg)">`); card.append(s); if (!calm) { s.animate([{ transform: `rotate(${r * 3}deg) scale(1.5)`, opacity: 0 }, { transform: `rotate(${r}deg)`, opacity: 1 }], { duration: 620, delay: 260 + k * 220, easing: 'cubic-bezier(.2,.75,.25,1)', fill: 'backwards' }); setTimeout(() => Fx.noise(.07, 1100, .8, .08, 500), 400 + k * 160) } })
}
