// Words by theme. Every theme has its own shape: a family tree, a body, a flat, a stage, a market table, faces, pairs, a line of time, street signs, a grid.
const Theme = {
  all: () => THEMES, get: id => THEMES.find(t => t.id === id),
  // the family a theme belongs to
  fam: t => t.g || { famille: 'people', corps: 'body', maison: 'home', panneaux: 'home', marche: 'food', metiers: 'work', theatre: 'culture', temps: 'world' }[t.id] || 'glue',
  word: (t, [k, w, fr, pos, s, sf]) => { const [i, j] = k.split('='); return { id: t.id + ':' + i, k: i, t, w, fr, pos, s, sf, a: t.g ? j || i : `tw_${t.id}_${k}`, b: t.g ? i + (t.g === 'phrases' ? 'r' : 's') : `ts_${t.id}_${k}` } },
  words(t) { return t.w.map(r => this.word(t, r)) },
  hid: () => { const h = L().hid = L().hid || { w: {}, t: {} }; return h },
  star(x) { const c = L().cards[cid(x.w)]; return !!(c && !c.x) },
  // the same word as it stands in its sentence, so that it can come back as a gap
  quiz(x) { const bare = z => z.toLowerCase().replace(/[^\p{L}'\u200b]/gu, ''), W = x.s.split(' '), n = W.findIndex(z => bare(z) === bare(x.w)); if (n < 0 || x.w.includes(' ')) return null; const o = shuffle(this.words(x.t).filter(y => y.k !== x.k && !y.w.includes(' ') && bare(y.w) !== bare(x.w))).slice(0, 2).map(y => y.w); if (o.length < 2) return null; const e = (W[n].match(/[.,!?…]+$/) || [''])[0]; W[n] = `{${W[n].slice(0, W[n].length - e.length)}/${o.join('/')}}${e}`; return `${W.join(' ')}|${x.sf}|${jaOf(x.w)} : ${x.fr}` },
  keep(x) { const id = cid(x.w), c = L().cards[id]; if (c && !c.x) { c.x = 1; save(); toast('Retiré du carnet'); return false } const q = this.quiz(x); addCard({ en: x.w, jx: jaOf(x.w), ja: x.fr, ex: [[x.s, x.sf]], a: x.a, src: 'theme', ...(q ? { quiz: q } : {}) }); return true }
};
const THIC = { famille: 'network', corps: 'person-standing', maison: 'sofa', theatre: 'theater', marche: 'apple', metiers: 'briefcase', actions: 'arrow-left-right', contraires: 'move-horizontal', temps: 'clock', panneaux: 'signpost' };
// only the head and shoulders of somebody already cut out of paper
const bust = id => { const b = BOX[id] || [20, 20, 80, 90], w = Math.min(b[2] - b[0], 46), cx = (b[0] + b[2]) / 2; return `<span class="kw-h"><img src="c/${id}.webp" alt="" draggable="false" style="width:${(100 / w * 72).toFixed(0)}%;left:${(50 - cx * 72 / w).toFixed(1)}%;top:${(6 - b[1] * 72 / w * 4 / 3).toFixed(1)}%"></span>` };

// a sticker: one square of the sheet of its family (Fluent Emoji by Microsoft, MIT)
const stick = (t, n, c = '') => { if (n === '') return ''; const h = Math.ceil(BIGG.find(g => g.id === t.g).n / 8); return `<span class="kst ${c}" style="background-image:url(k/${t.g}.webp);background-size:800% ${h * 100}%;background-position:${n % 8 / 7 * 100}% ${h > 1 ? Math.floor(n / 8) / (h - 1) * 100 : 0}%"></span>` };
const big3 = t => { const p = [...new Set(t.w.map(w => w[3]).filter(x => x !== ''))].slice(0, 3); return p.length ? `<i class="kw-o st3">${p.map(k => stick(t, +k)).join('')}</i>` : `<i class="kw-i">${ic(t.ic)}</i>` };
VIEWS.themes = (v, arg) => {
  let gone = false; v.leave = () => { gone = true; Nav.deep(false) };
  const lobby = () => {
    Nav.deep(false); v.className = 'scr lit'; const H = Theme.hid(), A = Theme.all(), on = A.filter(t => !H.t[t.id]), nh = A.length - on.length + Object.keys(H.w).filter(k => A.some(t => k.startsWith(t.id + ':'))).length;
    const fam = BIGG.some(g => g.id === L().tfam) ? L().tfam : BIGG[0].id;
    v.innerHTML = `<section class="pan kw fams"><header class="hd"><h2>Mots par thème</h2></header><div class="kw-l">${on.filter(t => Theme.fam(t) === fam).map(t => { const W = Theme.words(t).filter(x => !H.w[x.id]), s = W.filter(Theme.star).length; return `<button class="kw-t ${t.im ? 'im' : ''} t-${t.f}" data-t="${t.id}">${t.im ? `<img src="p/${t.im}_s.webp" alt="" draggable="false">` : t.f === 'faces' ? `<i class="kw-f">${['f_bakery', 'f_vet', 'x_stage'].map(bust).join('')}</i>` : t.f === 'tree' ? `<i class="kw-f">${['s_ruth', 't_antoine', 'f_vet'].map(bust).join('')}</i>` : t.g ? big3(t) : t.f === 'stall' ? `<i class="kw-o">${['cheese', 'leek', 'croissant'].map(o => thing(o)).join('')}</i>` : `<i class="kw-i">${ic(THIC[t.id])}</i>`}<b>${t.t}</b><small>${W.length} ${t.f === 'say' ? 'phrases' : 'mots'}${s ? ` ${ic('star')}${s}` : ''}</small></button>` }).join('')}</div>${nh ? `<button class="btn line kw-hid" data-a="hid">${ic('eye-off')}Masqués : ${nh}</button>` : ''}</section><nav class="kw-fam" aria-label="Familles de thèmes">${BIGG.map(g => `<button data-g="${g.id}"${g.id === fam ? ' aria-current="true"' : ''}>${ic(g.ic)}<span>${g.t}</span></button>`).join('')}</nav>`;
    v.onclick = e => { const g = e.target.closest('[data-g]'); if (g) { L().tfam = g.dataset.g; save(); Fx.card && Fx.card(); return lobby() } const t = e.target.closest('[data-t]'); if (t) return open(Theme.get(t.dataset.t)); if (e.target.closest('[data-a=hid]')) hidden() }
  };
  // everything she put away, to take back
  const hidden = () => {
    const H = Theme.hid(), A = Theme.all(), draw = () => { const T = A.filter(t => H.t[t.id]), W = A.flatMap(t => Theme.words(t)).filter(x => H.w[x.id]); return `<h3>Ce que tu as masqué</h3>${T.length || W.length ? '' : '<p class="mut">Rien n’est masqué.</p>'}<ul class="kw-hl">${T.map(t => `<li><b>${t.t}</b><span>Tout le thème</span><button class="chip" data-ut="${t.id}">${ic('eye')}Remettre</button></li>`).join('')}${W.map(x => `<li><b>${jx(x.w)}</b><span>${x.fr}</span><button class="chip" data-uw="${x.id}">${ic('eye')}Remettre</button></li>`).join('')}</ul>` };
    const w = sheet(`<div class="kw-hb">${draw()}</div>`, { onClose: () => !gone && lobby() }); w.addEventListener('click', e => { const a = e.target.closest('[data-ut]'), b = e.target.closest('[data-uw]'); if (a) delete H.t[a.dataset.ut]; if (b) delete H.w[b.dataset.uw]; if (a || b) { save(); $('.kw-hb', w).innerHTML = draw() } })
  };
  const open = t => {
    Nav.deep(true); Snd.stop(); const H = Theme.hid(); let game = null, cur = null; const words = () => Theme.words(t).filter(x => !H.w[x.id]);
    const lab = x => `<span class="kw-n${jpPlain(x.w).length > 6 ? ' lng' : ''}">${jx(x.w)}</span>`, st = x => Theme.star(x) ? `<i class="kw-s">${ic('star')}</i>` : '';
    const bit = (x, inner, cls = '', style = '') => `<button class="kw-b ${cls}" data-k="${x.k}" ${style ? `style="${style}"` : ''}>${inner}${st(x)}</button>`;
    const FORM = {
      say: W => `<div class="kw-say">${(game ? shuffle(game.W) : W).map(x => bit(x, `${lab(x)}<small>${esc(x.fr)}</small>`)).join('')}</div>`,
      big: W => `<div class="kw-big">${[...W.filter(x => x.pos !== ''), ...W.filter(x => x.pos === '')].map(x => bit(x, `${stick(t, x.pos)}${lab(x)}<small>${esc(x.fr)}</small>`, x.pos === '' ? 'nos' : '')).join('')}</div>`,
      pins: W => `<div class="kw-pic"><img src="p/${t.im}.webp" alt="" draggable="false">${W.filter(x => x.pos).map(x => { const [a, b, z] = x.pos.split(','); return bit(x, `<u></u>${lab(x)}`, 'pin' + (z ? z === 'l' ? ' lft' : ' rgt' : a > 62 ? ' lft' : a < 38 ? ' rgt' : ''), `left:${a}%;top:${b}%`) }).join('')}</div>`,
      tree: W => { const R = [0, 1, 2, 3].map(r => W.filter(x => x.pos && +x.pos.split(',')[1] === r)); return `<div class="kw-tree">${R.map((r, i) => `<div class="rw r${i}">${r.sort((a, b) => a.pos.split(',')[2] - b.pos.split(',')[2]).map(x => bit(x, bust(x.pos.split(',')[0]) + lab(x))).join('')}</div>`).join('')}</div>` },
      faces: W => `<div class="kw-faces">${W.filter(x => x.pos).map(x => bit(x, bust(x.pos) + lab(x))).join('')}</div>`,
      stall: W => `<div class="kw-stall">${W.filter(x => x.pos).map((x, i) => bit(x, thing(x.pos) + lab(x), '', `--r:${(i * 37 % 9) - 4}deg`)).join('')}</div>`,
      duo: W => { const all = Theme.words(t), P = []; for (let i = 0; i < all.length; i += 2) { const a = W.find(x => x.k === all[i].k), b = W.find(x => x.k === all[i + 1].k); if (a || b) P.push([a, b]) } return `<div class="kw-duo">${P.map(p => `<div>${p.map((x, i) => x ? bit(x, `${lab(x)}<small>${x.fr}</small>`, i ? 'b' : 'a') : '<span></span>').join('')}</div>`).join('')}</div>` },
      line: W => `<div class="kw-line">${[['1', 'Les jours'], ['2', 'À quelle fréquence'], ['3', 'Dans la journée']].map(([g, n]) => { const X = W.filter(x => x.pos === g); return X.length ? `<h3>${n}</h3><div class="kw-ax">${X.map((x, i) => bit(x, `${g === '2' ? `<s style="height:${12 + i * 22}%"></s>` : '<u></u>'}${lab(x)}<small>${x.fr}</small>`)).join('')}</div>` : '' }).join('')}</div>`,
      signs: W => `<div class="kw-signs">${W.map(x => bit(x, `${lab(x)}`, 's' + x.pos)).join('')}</div>`
    };
    const draw = () => {
      const W = words(), rest = ['pins', 'tree', 'faces', 'stall'].includes(t.f) ? W.filter(x => !x.pos) : [];
      v.className = 'scr lit kw-o1 f-' + t.f; v.innerHTML = `<section class="pan kw-p"><header class="hd"><h2>${t.t}</h2></header>${FORM[t.f](W)}${rest.length ? `<div class="kw-rest">${rest.map(x => bit(x, `${lab(x)}<small>${x.fr}</small>`)).join('')}</div>` : ''}</section><div class="kw-foot"><div class="kw-c"></div><div class="kw-bar"><button class="rb" data-a="back" aria-label="Retour aux thèmes">${ic('x')}</button><button class="btn" data-a="play">${ic('ear')}Écoute et touche</button><button class="rb" data-a="hide" aria-label="Masquer ce thème">${ic('eye-off')}</button></div></div>`
    };
    const card = x => {
      Jour.note(t.g === 'phrases' || t.f === 'say' ? 'p' : 'w', x.id);
      cur = x; $$('.kw-b', v).forEach(b => b.classList.toggle('on', b.dataset.k === x.k)); const p = Object.assign(subLine(x.s), { ctx: [x.s, x.sf, x.b] }), on = Theme.star(x), d = el(`<article class="kw-card">${t.f === 'big' ? stick(t, x.pos, 'lg') : ''}<header><h3>${jx(x.w)}</h3><p class="kja">${x.fr}</p></header><div class="kw-sx"></div><div class="kw-act"><button class="rb" data-c="say" aria-label="Écouter">${ic('volume-2')}</button><button class="chip ${on ? 'on' : ''}" data-c="star">${ic('star')}<span>${on ? 'Dans le carnet' : 'À apprendre'}</span></button><button class="chip" data-c="off">${ic('eye-off')}Masquer</button></div></article>`); $('.kw-sx', d).append(p, el(`<p class="ja">${x.sf}</p>`)); $('.kw-c', v).replaceChildren(d); if (!calm) d.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.25,1)' });
      const both = async () => { if (await say(x.a, x.w)) { await wait(240); if (cur === x && !gone && !game) say(x.b, x.s, { onWord: p.light }) } }; both();
      d.onclick = e => { const c = (e.target.closest('[data-c]') || {}).dataset; if (!c) { if (!e.target.closest('.w')) say(x.b, x.s, { onWord: p.light }); return } if (c.c === 'say') both(); if (c.c === 'star') { const k = Theme.keep(x); const b = e.target.closest('.chip'); b.classList.toggle('on', k); $('span', b).textContent = k ? 'Dans le carnet' : 'À apprendre'; const q = $(`.kw-b[data-k="${x.k}"]`, v), i = q && $('.kw-s', q); if (k && q && !i) q.insertAdjacentHTML('beforeend', st(x)); if (!k && i) i.remove() } if (c.c === 'off') { H.w[x.id] = 1; save(); Snd.stop(); draw(); cur = null; toast('Masqué. Tu le retrouves en bas de la liste des thèmes') } }
    };
    // she hears a word and touches it; the names are gone
    const start = () => {
      const W = shuffle(words()).slice(0, 8); if (W.length < 3) return toast('Pas assez de mots'); game = { W, n: 0, ok: 0, miss: 0 }; if (t.f === 'say') { draw(); $('.kw-p', v).scrollTop = 0 } v.classList.add('play'); Snd.stop(); $('.kw-c', v).innerHTML = ''; $('[data-a=play]', v).innerHTML = `${ic('volume-2')}Réécouter`; $('[data-a=hide]', v).hidden = true; $$('.kw-b', v).forEach(b => { const x = words().find(y => y.k === b.dataset.k), n = $('.kw-n', b); if (!['pins', 'tree', 'faces', 'stall'].includes(t.f) || !x.pos) { n.dataset.w = n.innerHTML; n.innerHTML = esc(x.fr); n.classList.add('jp') } }); ask()
    };
    const ask = () => { const x = game.W[game.n]; game.miss = 0; $('.kw-c', v).innerHTML = `<p class="kw-ask"><b>${game.n + 1} / ${game.W.length}</b> Touche ce que tu entends</p>`; say(x.a, x.w) };
    const touch = async (x, b) => {
      const w = game.W[game.n]; if (game.lock) return; if (x.k === w.k) { game.lock = 1; if (!game.miss) game.ok++; Fx.pencil(); b.classList.add('good'); $('.kw-c', v).innerHTML = `<p class="kw-ask">${lab(w)} ${w.fr}</p>`; await wait(1100); b.classList.remove('good'); game.lock = 0; if (gone || !game) return; if (++game.n < game.W.length) ask(); else over() }
      else { game.miss++; Fx.strike(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); if (game.miss > 1) { const g = $(`.kw-b[data-k="${w.k}"]`, v); g.classList.add('hint'); g.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); setTimeout(() => g.classList.remove('hint'), 1600) } say(w.a, w.w) }
    };
    const over = () => { const g = game; game = null; g.W.forEach((x, n) => Jour.ans('t:' + x.id, n < g.ok)); countDay('q', g.W.length); countDay('ok', g.ok); draw(); $('.kw-c', v).innerHTML = `<p class="kw-ask"><b>${g.ok} / ${g.W.length}</b> ${g.ok === g.W.length ? 'Tout trouvé du premier coup.' : 'Refais-le pour attraper le reste.'}</p>` };
    draw(); v.onclick = e => {
      const b = e.target.closest('.kw-b'); if (b) { const x = words().find(y => y.k === b.dataset.k); if (x) game ? touch(x, b) : card(x); return }
      const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'back') { Snd.stop(); if (game) { game = null; draw() } else lobby() } if (a.a === 'play') game ? say(game.W[game.n].a, game.W[game.n].w) : start(); if (a.a === 'hide') { H.t[t.id] = 1; save(); Snd.stop(); lobby(); toast('Thème masqué. Tu peux le remettre en bas de la liste') }
    }
  };
  arg && arg.id && Theme.get(arg.id) ? open(Theme.get(arg.id)) : lobby()
};
