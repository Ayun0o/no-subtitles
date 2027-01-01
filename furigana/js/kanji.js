// The 2,136 kanji in common use, the most useful first. Each one comes with a drawing that writes itself, a meaning and two words to hear.
const Kj = {
  PK: 20, i: k => Kj.ix.get(k), ix: new Map(KJ.map((x, i) => [x[0], i])),
  // what he knows of each: [box, day it comes back]; box 9 = he already knew it
  d: () => L().kj = L().kj || {}, box: k => (Kj.d()[k] || [0])[0], known: k => Kj.box(k) > 3, n: () => Object.values(Kj.d()).filter(x => x[0] > 0).length,
  now: () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5), GAP: [0, 1, 3, 8, 21, 60, 150],
  due() { const D = this.d(), t = this.now(); return Object.keys(D).filter(k => D[k][0] > 0 && D[k][0] < 9 && D[k][1] <= t && this.ix.has(k)).sort((a, b) => D[a][1] - D[b][1]) },
  next(n = 5) { const D = this.d(); return KJ.filter(x => !D[x[0]]).slice(0, n).map(x => x[0]) },
  ok(k, good) { const D = this.d(), b = D[k] ? D[k][0] : 0; if (b === 9) return; const n = good ? Math.min(6, b + 1) : 1; D[k] = [n, this.now() + (good ? this.GAP[n] : 1)]; save() },
  set(k, on) { const D = this.d(); if (on) D[k] = [9, 0]; else delete D[k]; save() },
  F: {}, strokes(k) { const f = Math.floor(this.i(k) / 100); return (this.F[f] = this.F[f] || fetch(`s/${f}.json`).then(r => r.json()).catch(() => { delete this.F[f]; return {} })).then(o => o[k] || []) },
  say(w) { return say(w[2], w[0].replace(/\{[^}]*\}/g, '')) },
  read: w => Ja.hira(Fu.read(w[0])), bare: w => Fu.plain(w[0]),
  // the drawing: the pale shape first, then the strokes one after the other, in their order
  async draw(box, k, slow = 1) {
    const D = await this.strokes(k); if (!box.isConnected && !box.dataset.off) return; if (!D.length) { box.innerHTML = `<b class="kj-t" lang="ja">${k}</b>`; return }
    box.innerHTML = `<svg viewBox="0 0 109 109" aria-hidden="true"><path class="g" d="M54.5 4V105M4 54.5H105"/>${D.map(d => `<path class="p" d="${d}"/>`).join('')}${D.map(d => `<path class="s" pathLength="1" d="${d}"/>`).join('')}</svg>`;
    if (calm) { $$('.s', box).forEach(p => { p.style.strokeDashoffset = 0 }); return } let t = 180; $$('.s', box).forEach(p => { let n = 60; try { n = p.getTotalLength() } catch (e) { } const T = (170 + n * 5.2) * slow; p.animate([{ strokeDashoffset: 1, opacity: 0 }, { opacity: 1, offset: .01 }, { strokeDashoffset: 0, opacity: 1 }], { duration: T, delay: t, easing: 'cubic-bezier(.4,.1,.4,1)', fill: 'both' }); t += T + 90 * slow })
  },
  // a meaning for a word he touches: the word as it is, or a verb recognised by its beginning
  G: null, gloss(w) {
    if (!this.G) { const m = this.G = new Map(), st = this.ST = new Map(), put = (a, f) => { a = Fu.plain(a).replace(/[\s〜。？！]/g, ''); if (!a || m.has(a)) return; m.set(a, f); const q = a.match(/^(.*[一-龯々][ぁ-ん]*)[うくすつぬむるぐぶいな]$/); if (q) st.set(q[1], st.has(q[1]) && st.get(q[1]) !== f ? '' : f) }; THEMES.forEach(t => t.g && t.g !== 'phrases' && t.w.forEach(x => put(jaOf(x[1]), x[2]))); KJ.forEach(x => [x[2], x[3]].forEach(y => put(y[0], y[1]))) }
    w = Fu.plain(w).replace(/\s/g, ''); if (this.G.has(w)) return this.G.get(w); if (!/[一-龯]/.test(w)) return null; for (let n = w.length - 1; n > 0; n--) { const f = this.ST.get(w.slice(0, n)); if (f && /^[ぁ-ん]+$/.test(w.slice(n))) return f } return null
  },
  chips(w) { const K = [...new Set(Fu.plain(w))].filter(c => this.ix.has(c)); return K.length ? `<div class="kj-in">${K.map(k => `<button data-kj="${k}"><b lang="ja">${k}</b><small>${esc(KJ[this.i(k)][1])}</small></button>`).join('')}</div>` : '' },
  word: w => `<button class="kj-w" data-w="${w[2]}">${ic('volume-2')}<span lang="ja">${Fu.html(w[0])}</span><small>${esc(w[1])}</small></button>`,
  face(k) { const x = KJ[this.i(k)]; return `<div class="kj-top"><button class="kj-d" data-d aria-label="Revoir le tracé"></button><div><h3>${esc(x[1])}</h3><p class="mut">n° ${this.i(k) + 1} sur ${KJ.length}</p></div></div><div class="kj-ws">${this.word(x[2])}${this.word(x[3])}</div>` },
  wire(e, k) { this.draw($('.kj-d', e), k); const x = KJ[this.i(k)]; e.addEventListener('click', ev => { if (ev.target.closest('[data-d]')) this.draw($('.kj-d', e), k); const w = ev.target.closest('[data-w]'); if (w) this.say(x[2][2] === w.dataset.w ? x[2] : x[3]) }) },
  card(k, done) {
    const b = this.box(k), w = sheet(`${this.face(k)}<div class="two"><button class="btn ${b === 9 ? '' : 'line'}" data-a="k">${ic('check')}${b === 9 ? 'Déjà connu' : 'Je le connais'}</button><button class="btn ${b && b < 9 ? '' : 'line'}" data-a="l">${ic('star')}${b && b < 9 ? 'Dans mes révisions' : 'À apprendre'}</button></div><p class="kj-c">Tracés : KanjiVG, Ulrich Apel (CC BY-SA 3.0)</p>`, { onClose: done }); this.wire(w, k); this.say(KJ[this.i(k)][2]);
    w.addEventListener('click', e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'k') this.set(k, b !== 9); if (a.a === 'l') { if (b && b < 9) this.set(k, false); else { this.d()[k] = [1, this.now()]; save() } } w.close() })
  }
};
// in every sentence of the app, a kanji he really knows loses its hiragana (they come back when he touches the word)
Fu.html0 = Fu.html; Fu.html = function (w) { if (S.kjh === 0 || !this.live) return this.html0(w); return this.seg(w).map(([t, r]) => r && [...t].every(c => c === '々' || Kj.known(c)) ? `<ruby class="kk">${esc(t)}<rt>${esc(r)}</rt></ruby>` : this.html0(r ? `${t}{${r}}` : t)).join('') };
Fu.line0 = Fu.line; Fu.line = function (...a) { this.live = 1; try { return this.line0(...a) } finally { this.live = 0 } };

VIEWS.kanji = (v, arg) => {
  let gone = false, cur = null; v.leave = () => { gone = true; Nav.deep(false) }; const P = Math.ceil(KJ.length / Kj.PK), D = Kj.d();
  let pk = L().kjp; if (pk === undefined || pk >= P) { const f = KJ.findIndex(x => !D[x[0]]); pk = f < 0 ? 0 : Math.floor(f / Kj.PK) }
  const lobby = (dir = 0) => {
    Nav.deep(false); cur = null; v.className = 'scr lit'; const A = KJ.slice(pk * Kj.PK, pk * Kj.PK + Kj.PK), n = Kj.n(), due = Kj.due().length, nx = Kj.next(5);
    v.innerHTML = `<section class="pan kj"><header class="hd"><h2>Kanji</h2><p class="kj-n"><b>${n}</b> / ${KJ.length}</p></header><i class="kj-bar"><u style="width:${Math.max(n / KJ.length * 100, n ? .8 : 0)}%"></u></i>
      <div class="kj-g">${A.map(x => { const b = Kj.box(x[0]); return `<button class="kj-k ${b ? b > 3 ? 'ok' : 'on' : ''}" data-k="${x[0]}"><b lang="ja">${x[0]}</b><small>${esc(x[1].split(',')[0])}</small></button>` }).join('')}</div></section>
      <div class="kj-foot"><div class="kj-pg"><button class="rb" data-a="p" aria-label="Paquet précédent" ${pk ? '' : 'disabled'}>${ic('chevron-left')}</button><button class="kj-pn" data-a="all">Paquet ${pk + 1} sur ${P}</button><button class="rb" data-a="n" aria-label="Paquet suivant" ${pk < P - 1 ? '' : 'disabled'}>${ic('chevron-right')}</button></div><div class="two">${due ? `<button class="btn line" data-a="rev">${ic('rotate-ccw')}Revoir ${due}</button>` : ''}<button class="btn" data-a="new" ${nx.length ? '' : 'disabled'}>${ic('sparkles')}${nx.length} nouveaux</button></div></div>`;
    if (dir && !calm) $('.kj-g', v).animate([{ transform: `translateX(${dir * 46}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 260, easing: 'cubic-bezier(.2,.8,.25,1)' });
    swipe($('.pan', v), dx => turn(dx < 0 ? 1 : -1))
  };
  const turn = d => { const n = pk + d; if (n < 0 || n >= P) return; pk = L().kjp = n; save(); Fx.card && Fx.card(); lobby(d) };
  const all = () => { const w = sheet(`<h3>Paquets</h3><p class="mut">Du plus utile au plus rare. La barre rouge montre où tu en es.</p><div class="kj-all">${Array.from({ length: P }, (_, i) => { const A = KJ.slice(i * Kj.PK, (i + 1) * Kj.PK), n = A.filter(x => D[x[0]]).length; return `<button data-p="${i}" class="${i === pk ? 'cur' : ''}"><b lang="ja">${A[0][0]}</b><small>${i + 1}</small><i style="--p:${n / A.length * 100}%"></i></button>` }).join('')}</div><button class="btn line wide" data-a="kall">${ic('check')}Je connais tout le paquet ${pk + 1}</button>`); w.addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (b) { pk = L().kjp = +b.dataset.p; save(); w.close(); lobby(1) } if (e.target.closest('[data-a=kall]')) { KJ.slice(pk * Kj.PK, (pk + 1) * Kj.PK).forEach(x => { D[x[0]] = [9, 0] }); save(); w.close(); lobby() } }) };
  // a series: the new ones are shown, then everything is asked, by ear first
  const run = (K, fresh) => {
    Nav.deep(true); const Q = [], T = ['ear', 'mean', 'read', 'pick'], miss = new Set(), seen = new Set(), tot = { n: 0, ok: 0 };
    if (fresh) { K.forEach(k => Q.push({ k, t: 'show' })); shuffle(K.slice()).forEach(k => Q.push({ k, t: 'mean' })); shuffle(K.slice()).forEach(k => Q.push({ k, t: 'ear' })); shuffle(K.slice()).forEach(k => Q.push({ k, t: 'read', last: 1 })) }
    else shuffle(K.slice()).forEach((k, i) => Q.push({ k, t: T[(i + Kj.box(k)) % 4], last: 1 }));
    const len = Q.length; let at = 0; 
    const frame = (inner, foot = '') => { v.className = 'scr lit kj-run'; v.innerHTML = `<section class="pan kj"><i class="kj-bar"><u style="width:${at / Q.length * 100}%"></u></i>${inner}</section><div class="kj-foot"><div class="kj-pg"><button class="rb" data-a="quit" aria-label="Arrêter">${ic('x')}</button>${foot}</div></div>` };
    // the wrong answers look or mean something close: same pack first, and strokes in common for the drawing
    const others = (k, n, ok) => { const i = Kj.i(k), R = shuffle(KJ.slice(Math.max(0, i - 30), i + 31).filter(x => x[0] !== k && ok(x))); return R.slice(0, n) };
    const step = () => {
      if (gone) return; if (at >= Q.length) return end(); const q = Q[at], x = KJ[Kj.i(q.k)], w = x[2 + ((Kj.box(q.k) + (q.t === 'read' ? 1 : 0)) % 2)];
      if (q.t === 'show') { Jour.note('k', q.k); frame(`<div class="kj-one">${Kj.face(q.k)}</div>`, `<button class="btn" data-a="go">${at + 1 < Q.length && Q[at + 1].t === 'show' ? 'Suivant' : 'À toi'}</button>`); const o = $('.kj-one', v); Kj.wire(o, q.k); Kj.say(x[2]).then(async r => { await wait(350); if (!gone && Q[at] === q && r) Kj.say(x[3]) }); $('[data-a=go]', v).onclick = () => { Snd.stop(); at++; step() }; return }
      let O, head;
      if (q.t === 'ear') { O = [w, ...others(q.k, 3, y => Kj.read(y[2]) !== Kj.read(w)).map(y => y[2])].map((y, i) => ({ h: `<b lang="ja" class="kj-o">${esc(Kj.bare(y))}</b>`, ok: !i })); head = `<button class="kj-ear" data-a="again" aria-label="Réécouter">${ic('volume-2')}</button><p class="kj-q">Lequel entends-tu ?</p>` }
      if (q.t === 'mean') { O = [x, ...others(q.k, 3, y => y[1].split(',')[0] !== x[1].split(',')[0])].map((y, i) => ({ h: `<span>${esc(y[1])}</span>`, ok: !i })); head = `<b class="kj-big" lang="ja">${q.k}</b><p class="kj-q">Ça veut dire…</p>` }
      if (q.t === 'pick') { O = [x, ...others(q.k, 3, () => true)].map((y, i) => ({ h: `<b lang="ja" class="kj-o">${y[0]}</b>`, ok: !i })); head = `<b class="kj-fr">${esc(x[1])}</b><p class="kj-q">Quel kanji ?</p>` }
      if (q.t === 'read') { O = [w, ...others(q.k, 6, y => Kj.read(y[2]) !== Kj.read(w)).map(y => y[2]).sort((a, b) => Math.abs(Kj.read(a).length - Kj.read(w).length) - Math.abs(Kj.read(b).length - Kj.read(w).length)).slice(0, 3)].map((y, i) => ({ h: `<span lang="ja">${esc(Kj.read(y))}</span>`, ok: !i })); head = `<b class="kj-big w${Math.min(4, Kj.bare(w).length)}" lang="ja">${esc(Kj.bare(w))}</b><p class="kj-q">Comment ça se lit ?</p>` }
      O = shuffle(O); frame(`<div class="kj-ask">${head}</div><div class="kj-an">${O.map((o, i) => `<button data-o="${i}">${o.h}</button>`).join('')}</div>`, `<div class="kj-say"></div>`); if (q.t === 'ear') Kj.say(w);
      let tried = 0, over = 0; $('.kj-an', v).onclick = async e => {
        const b = e.target.closest('[data-o]'); if (!b || over) return; const o = O[b.dataset.o]; if (!o.ok) { b.classList.add('no'); Fx.strike(); if (!tried++) { miss.add(q.k); if (Q.length < len + 12) Q.push({ k: q.k, t: q.t === 'mean' ? 'pick' : 'mean', re: 1 }) } return }
        over = 1; b.classList.add('good'); Fx.pencil(); if (!q.re) { tot.n++; if (!tried) tot.ok++; Jour.ans('k:' + q.k + q.t, !tried); countDay('q'); if (!tried) countDay('ok') }
        if (q.last && !seen.has(q.k)) { seen.add(q.k); Kj.ok(q.k, !miss.has(q.k)) }
        const z = q.t === 'mean' || q.t === 'pick' ? x[2] : w; $('.kj-say', v).innerHTML = `<span lang="ja">${Fu.html0(z[0])}</span><small>${esc(z[1])}</small>`; const s = Date.now(); if (q.t !== 'ear') await Kj.say(z); await wait(Math.max(500, 1150 - (Date.now() - s))); if (!gone && Q[at] === q) { at++; step() }
      }; const g = $('[data-a=again]', v); if (g) g.onclick = () => Kj.say(w)
    };
    const end = () => { frame(`<div class="kj-end"><h3>${tot.ok === tot.n ? 'Sans une faute.' : `${tot.ok} sur ${tot.n}`}</h3><p>${fresh ? 'Ces kanji reviennent demain, puis de moins en moins souvent.' : 'Ceux que tu as ratés reviennent demain.'}</p><div class="kj-g">${K.map(k => `<button class="kj-k ${miss.has(k) ? 'on' : 'ok'}" data-k="${k}"><b lang="ja">${k}</b><small>${esc(KJ[Kj.i(k)][1].split(',')[0])}</small></button>`).join('')}</div></div>`, `<button class="btn" data-a="quit">${ic('check')}Terminé</button>`) };
    step()
  };
  v.onclick = e => { const k = e.target.closest('[data-k]'); if (k) return Kj.card(k.dataset.k, () => { if (!gone && !v.classList.contains('kj-run')) lobby() }); const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'p') turn(-1); if (a.a === 'n') turn(1); if (a.a === 'all') all(); if (a.a === 'new') run(Kj.next(5), true); if (a.a === 'rev') run(Kj.due().slice(0, 12), false); if (a.a === 'quit') { Snd.stop(); if (arg && arg.run) { gone = true; return arg.back(!!$('.kj-end', v)) } pk = L().kjp ?? pk; lobby() } };
  if (arg && arg.run) run(arg.run === 'new' ? Kj.next(5) : Kj.due().slice(0, 12), arg.run === 'new'); else lobby()
};
