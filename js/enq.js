// The inquiries. An inspector, four people, and one sentence that cannot be true. Everything is said; the words stay under strips of paper until they are asked for.
const QT = {
  fr: {
    t: 'L’enquête', s: n => n ? `${n} affaire${n > 1 ? 's' : ''} résolue${n > 1 ? 's' : ''}` : 'Écoute bien, et trouve', file: n => `Affaire ${n}`, open: 'Ouvrir l’affaire', go: 'Reprendre l’enquête', redo: 'Refaire l’enquête', solved: 'Résolue', lv: 'Niveau', back: 'Retour', next: 'Suite', skip: 'Passer',
    facts: 'Les faits', note: 'Carnet', acc: 'J’ai trouvé', board: 'Qui veux-tu entendre ?', pin: 'Noté dans ton carnet', ask: 'Pose une question', say: 'Dire la question', saying: 'Je t’écoute…', nope: 'Je n’ai pas reconnu la question.', all: 'Tu lui as tout demandé.', others: 'Les autres',
    who: 'À ton avis, c’est qui ?', phr: n => `Quelle phrase le prouve ?`, that: 'La preuve', need: 'Écoute d’abord cette personne.', half: 'Bonne piste. Mais cette phrase-là ne prouve rien.', no: 'Ce n’est pas la bonne personne.', empty: 'Rien encore. Va écouter les quatre personnes.', read: 'Lire', done: 'Affaire résolue', keep: 'Des mots à garder', other: 'Une autre affaire', proof: 'Ce qui ne colle pas', first: 'Du premier coup'
  },
  ja: {
    t: '事件', s: n => n ? `${n}件、解決しました` : 'よく聞いて、見つける', file: n => `事件 ${n}`, open: '事件を開く', go: '捜査をつづける', redo: 'もう一度、捜査する', solved: '解決ずみ', lv: 'レベル', back: '戻る', next: 'つぎへ', skip: 'とばす',
    facts: 'わかっていること', note: '手帳', acc: 'わかった！', board: 'だれの話を聞きますか？', pin: '手帳に書きました', ask: '質問する', say: '声に出して聞く', saying: '聞いています…', nope: 'どの質問か、わかりませんでした。', all: '質問は、全部しました。', others: 'ほかの人',
    who: 'だれだと思いますか？', phr: () => 'どの言葉が証拠ですか？', that: 'これが証拠', need: '先に、この人の話を聞いてください。', half: 'いいところです。でも、その言葉は証拠になりません。', no: 'この人ではないようです。', empty: 'まだ何もありません。4人の話を聞いてください。', read: '読む', done: '事件解決', keep: '覚えておきたい言葉', other: 'ほかの事件', proof: '合わないところ', first: '一回で正解'
  }
};
const qt = () => QT[JFR || S.ui === 'fr' ? 'fr' : 'ja'];
const Enq = {
  all: (l = S.lang) => (window.ENQ || {})[l] || [], st(o) { const q = L().enq = L().enq || {}; return q[o.id] = q[o.id] || { h: [], ok: 0, t: 0 } }, peek: o => (L().enq || {})[o.id] || { h: [], ok: 0, t: 0 }, solved: () => Enq.all().filter(o => Enq.peek(o).ok).length,
  first() { const A = this.all(), i = A.findIndex(o => !this.peek(o).ok); return i < 0 ? 0 : i }, id: (o, r) => `${{ fr: 'iqf', en: 'iqe', ja: 'iqj' }[S.lang]}${o.id}_${r}`,
  // a line by its name: i3, h0, c1, e0, a_d, a_q0, a_a2, a_x
  line(o, r) { if (r[1] === '_') { const s = o.S.find(z => z.k === r[0]), y = r.slice(2); return y === 'd' || y === 'x' ? s[y] : s[y[0]][+y.slice(1)] } return o[r[0]][+r.slice(1)] },
  title: o => JFR ? esc(o.t) : `<span lang="${S.lang}">${esc(curly(o.t))}</span>`, sub: o => JFR ? jx(o.ja) : esc(o.ja), name: s => esc(curly(s.n))
};

// a question to choose, with its loudspeaker: each app has its own way of writing the words
const optQ = (k, n, o) => typeof optJ === 'function' ? optJ(k, n, { kbd: 0, ...o }) : optS(k, n, o);

/* ---------- a line said on its strips, with the four helps under it: slower, again, the words, the meaning ---------- */
class Band {
  constructor(h) {
    this.h = h; const T = lt(); h.classList.add('bnd'); h.innerHTML = `<div class="lgy"></div><div class="lgt">${[['slow', 'snail', T.slow, S.slow], ['redo', 'rotate-ccw', T.redo, 0], ['text', 'captions', T.text, S.lgt], ['trad', 'languages', T.sens || T.trad, S.lgj]].map(([a, c, t, on]) => `<button data-a="${a}" class="${on ? 'on' : ''}">${ic(c)}<span>${t}</span></button>`).join('')}</div>`; this.Y = $('.lgy', h); this.paint();
    h.addEventListener('click', e => { if (this.Y.contains(e.target)) { if (h.classList.contains('mk') && !this.Y.classList.contains('seen')) { e.stopPropagation(); this.Y.classList.add('seen'); Fx.card() } else if (e.target.closest('.w')) this.re = this.busy; return } const b = e.target.closest('[data-a]'); if (!b) return; const a = b.dataset.a, on = z => b.classList.toggle('on', !!z); if (a === 'slow') { S.slow = S.slow ? 0 : 1; save(); on(S.slow); Snd.pace() } if (a === 'text') { S.lgt = S.lgt ? 0 : 1; save(); on(S.lgt); this.Y.classList.remove('seen'); this.paint() } if (a === 'trad') { S.lgj = S.lgj ? 0 : 1; save(); on(S.lgj); this.paint() } if (a === 'redo') this.redo() })
  }
  paint() { this.h.classList.toggle('mk', !S.lgt); this.h.classList.toggle('trd', !!S.lgj) }
  put(id, l, open) { this.l = [id, l]; const [t, tr] = l, p = this.p = subLine(t), j = el(`<p class="ja">${esc(tr)}</p>`), z = JFR ? t.length * .62 : t.length; p.ctx = [t, tr, id]; p.classList.toggle('m', z > 80); p.classList.toggle('s', z > 150); this.Y.replaceChildren(p, j); this.Y.classList.toggle('seen', !!open); if (!calm) this.Y.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 240 }) }
  // said to the end; when a word is looked up in the middle, the line starts again afterwards
  async say(id, l, { open = 0, who = 'f' } = {}) { this.put(id, l, open); this.busy = 1; let ok; do { this.re = 0; ok = await say(id, l[0], { onWord: k => this.p.light(k), who }); while (!this.gone && $('.shw')) { this.re = 1; await wait(160) } } while (this.re && !this.gone); this.busy = 0; return !this.gone }
  redo() { if (!this.l) return; this.Y.classList.add('seen'); if (this.busy) { this.re = 1; return Snd.stop() } Snd.stop(); say(this.l[0], this.l[1][0], { onWord: k => this.p.light(k) }) }
  skip() { if (this.busy) Snd.stop() } off() { this.gone = 1; Snd.stop() }
}

VIEWS.enq = (v, arg) => {
  let cur = null, i = Enq.first(); const A = Enq.all(), T = qt(); v.leave = () => { cur && cur.off(); Snd.stop(); Nav.deep(false) };
  const lobby = () => {
    Nav.deep(true); cur = null; const o = A[i], s = Enq.peek(o); v.className = 'scr dark fe eqf'; v.innerHTML = `<div class="fev" data-land>${living(o.img, { full: 1 })}<div class="grad"></div>${s.ok ? `<b class="eqst">${T.solved}</b>` : ''}<div class="fet"><p class="eqn">${ic('siren')}${T.t}</p><h2>${Enq.title(o)}</h2><p>${Enq.sub(o)}</p></div></div><div class="feb"><div class="fer eqr"><p>${esc(curly(o.r))}</p><p class="lgm"><span>${T.lv} ${o.d.toFixed(1)}</span></p></div><div class="fen eqe">${A.map((x, k) => `<button data-e="${k}" class="${Enq.peek(x).ok ? 'ok' : Enq.peek(x).h.length ? 'on' : ''}${k === i ? ' epn' : ''}" aria-label="${T.file(k + 1)}">${Enq.peek(x).ok ? ic('check') : k + 1}</button>`).join('')}</div></div><div class="jqf"><button class="rb" data-b aria-label="${T.back}">${ic('arrow-left')}</button><button class="btn" data-p>${ic(s.ok ? 'rotate-ccw' : 'file-search')}${s.ok ? T.redo : s.h.length ? T.go : T.open}</button></div>`;
    Packs.warm(PACKS[(TIMES[Enq.id(o, 'i0')] || [0])[0]]); v.onclick = e => { const q = s => e.target.closest(s), a = q('[data-e]'); if (a) { i = +a.dataset.e; return lobby() } if (q('[data-b]')) return Nav.go('g_story'); if (q('[data-p]')) { v.onclick = null; if (s.ok) Object.assign(Enq.st(o), { h: [], t: 0 }); cur = new Case(v, o, n => { cur = null; if (n) i = (i + 1) % A.length; lobby() }) } }
  };
  lobby()
};

class Case {
  constructor(v, o, back) { this.v = v; this.o = o; this.back = back; this.st = Enq.st(o); this.T = qt(); Nav.deep(true); this.has('i' + (o.i.length - 1)) ? this.board() : this.brief() }
  has(r) { return this.st.h.includes(r) } mark(r) { if (!this.has(r)) { this.st.h.push(r); save() } } ln(r) { return Enq.line(this.o, r) } id(r) { return Enq.id(this.o, r) }
  off() { this.gone = 1; this.band && this.band.off(); this.mic && Mic.cut(); this.v.onclick = null; Snd.stop() } out(next) { this.off(); this.back(next) }
  clear() { this.band && this.band.off(); this.band = null; Snd.stop(); this.v.onclick = null }
  // one person in front, the strips under them
  stage(img, foot, cls = '') { this.clear(); const v = this.v; v.className = 'scr dark csc ' + cls; v.innerHTML = `<div class="csv"></div><div class="csb"></div><div class="cso"></div><div class="jqf">${foot}</div>`; const f = this.f = face(img); $('.csv', v).append(f); f.enter(); this.band = new Band($('.csb', v)); return this.band }
  async run(rs, after) { const b = this.band; for (const r of rs) { this.f.talk(true); const ok = await b.say(this.id(r), this.ln(r)); if (!ok) return false; if (after) await after(r); await wait(calm ? 50 : 420); if (b.gone) return false } this.f.hear(true); return true }
  // the inspector tells what happened; what matters is pinned in the notebook
  async brief() {
    const T = this.T, o = this.o; this.stage('x_taxi', `<button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-k>${ic('skip-forward')}${T.skip}</button><span class="ntb">${ic('notebook-pen')}<b>0</b></span>`, 'brief'); let n = 0; this.v.onclick = e => { if (e.target.closest('[data-x]')) return this.out(); if (e.target.closest('[data-k]')) this.band.skip() };
    if (await this.run(o.i.map((_, i) => 'i' + i), async r => { this.mark(r); if (o.f.includes(+r.slice(1))) { n++; await this.pin($('.ntb', this.v), n) } })) this.board()
  }
  async pin(to, n) { toast(this.T.pin, 1); const a = $('#app').getBoundingClientRect(), y = $('.lgy', this.v).getBoundingClientRect(), q = to.getBoundingClientRect(), g = el('<i class="pnote"></i>'); $('#app').append(g); Object.assign(g.style, { left: y.left - a.left + y.width / 2 - 60 + 'px', top: y.top - a.top + 'px' }); if (!calm) await g.animate([{ transform: 'scale(.4) rotate(-8deg)', opacity: 0 }, { transform: 'scale(1) rotate(-3deg)', opacity: 1, offset: .35 }, { transform: `translate(${q.left - y.left - y.width / 2 + 40}px,${q.top - y.top}px) scale(.18) rotate(20deg)`, opacity: .9 }], { duration: 900, easing: 'cubic-bezier(.4,.1,.3,1)' }).finished.catch(() => { }); g.remove(); $('b', to).textContent = n; Fx.pencil() }
  board() {
    this.clear(); const T = this.T, o = this.o, v = this.v, all = o.S.some(s => this.has(s.k + '_d')); v.className = 'scr dark cb2'; v.innerHTML = `<div class="cbh"><p class="eqn">${ic('siren')}${Enq.title(o)}</p><h2>${T.board}</h2></div><div class="cbg">${o.S.map(s => { const n = ['d', 'a0', 'a1', 'a2'].filter(y => this.has(s.k + '_' + y)).length; return `<button data-s="${s.k}" class="${n ? 'met' : ''}"><span class="cbp">${living(s.img, { full: 1 })}</span><span class="cbt"><b>${Enq.name(s)}</b><small>${esc(curly(s.role))}</small><i aria-hidden="true">${'<u class="on"></u>'.repeat(n)}${'<u></u>'.repeat(4 - n)}</i></span></button>` }).join('')}</div><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-n>${ic('notebook-pen')}${T.note}</button><button class="btn" data-g ${all ? '' : 'disabled'}>${ic('lightbulb')}${T.acc}</button></div>`;
    v.onclick = e => { const q = s => e.target.closest(s), s = q('[data-s]'); if (s) return this.talk(s.dataset.s); if (q('[data-x]')) return this.out(); if (q('[data-n]')) return this.book(); if (q('[data-g]')) return this.accuse() }
  }
  // face to face: what they say first, then three questions, touched or said aloud
  async talk(k) {
    const T = this.T, o = this.o, s = o.S.find(z => z.k === k), v = this.v; this.stage(s.img, `<button class="rb" data-x aria-label="${T.others}">${ic('users')}</button><button class="btn line" data-k>${ic('skip-forward')}${T.skip}</button><button class="rb mq" data-m aria-label="${T.say}" hidden>${ic('mic')}</button><button class="btn line" data-n>${ic('notebook-pen')}${T.note}</button>`); const b = this.band, O = $('.cso', v), K = $('[data-k]', v), M = $('[data-m]', v), N = $('[data-n]', v); $('.csv', v).append(el(`<p class="csn"><b>${Enq.name(s)}</b><small>${esc(curly(s.role))}</small></p>`));
    const busy = z => { K.hidden = !z; N.hidden = !!z; M.hidden = !!z || Mic.dead || hush() || left().length < 1; O.classList.toggle('dim', !!z) }, left = () => [0, 1, 2].filter(n => !this.has(`${k}_a${n}`));
    const list = () => { O.innerHTML = [0, 1, 2].map(n => { const old = this.has(`${k}_a${n}`); return optQ(s.q[n][0], n, { id: this.id(`${k}_q${n}`), at: 'q', cls: old ? 'old' : '', sub: `<small>${esc(s.q[n][1])}</small>` }) }).join('') }; list();
    const ask = async n => { if (b.busy) return; Mic.cut(); busy(1); $$('.opt', O).forEach((x, i) => x.classList.toggle('askd', i === n)); this.f.talk(false); if (!await b.say(this.id(`${k}_q${n}`), s.q[n], { open: 1, who: 'me' })) return; await wait(220); this.f.talk(true); if (!await b.say(this.id(`${k}_a${n}`), s.a[n])) return; this.mark(`${k}_a${n}`); Jour.ans('i:' + o.id + k + n, 0); countDay('q'); this.f.hear(true); list(); busy(0) };
    v.onclick = e => { const q = z => e.target.closest(z), a = q('[data-q]'); if (q('[data-x]')) return this.board(); if (q('[data-k]')) return b.skip(); if (q('[data-n]')) return this.book(); if (q('[data-m]')) return this.hear(M, s, ask); if (a) return void ask(+a.dataset.q) }; busy(1);
    if (this.has(k + '_d')) { b.put(this.id(k + '_d'), s.d); busy(0); return } this.f.talk(true); if (!await b.say(this.id(k + '_d'), s.d)) return; this.mark(k + '_d'); this.f.hear(true); busy(0)
  }
  // a question said aloud: the closest of the three is asked
  hear(b, s, ask) {
    if (this.mic) return Mic.stop(); if (Mic.can === 'ask') return Mic.ask({ scr: 'enq' }); Snd.stop(); const list = s.q.map(x => x[0]), mk = s.k + S.lang, M = this.mem && this.mem[0] === mk ? this.mem[1] : (this.mem = [mk, Ear.memo(list)])[1]; let end = 0; const stop = () => { this.mic = 0; b.classList.remove('live') }; const take = (a, fin) => { const q = M.hear(a, !!fin); if (fin ? q.yes : q.yes && q.s > .86) { end = 1; M.forget(); stop(); Mic.cut(); countDay('v'); ask(q.i); return true } };
    this.mic = Mic.open({ hand: true, hear: [list.map(plain)], onLive: () => b.classList.add('live'), onCut: stop, onText: (x, a) => { if (!end) take(a) }, onEnd: (x, why, a) => { stop(); if (end || this.gone) return; if (!x || !take(a, 1)) toast(this.T.nope) } }); if (this.mic) toast(this.T.saying, 1)
  }
  /* the notebook: everything heard so far, to be heard again */
  row(r, pick) { const [t, tr] = this.ln(r); return `<li class="nbr" data-r="${r}">${pick ? `<button class="nbk" data-pk="${r}" aria-label="${esc(tr)}"><i></i></button>` : ''}<button class="rb" data-pl="${r}" aria-label="${lt().play}">${ic('volume-2')}</button><div class="nbt mk" data-op>${JFR ? `<p class="en">${Longs.h(t)}</p>` : `<p class="en" lang="${S.lang}">${esc(curly(t))}</p>`}<p class="ja">${esc(tr)}</p></div></li>` }
  wire(h, after) { h.addEventListener('click', e => { const p = e.target.closest('[data-pl]'), t = e.target.closest('[data-op]'), k = e.target.closest('[data-pk]'); if (p) { Snd.stop(); $$('.rb.on', h).forEach(x => x.classList.remove('on')); p.classList.add('on'); say(this.id(p.dataset.pl), this.ln(p.dataset.pl)[0]).then(() => p.classList.remove('on')) } if (t) { const m = t.classList; if (m.contains('mk')) m.remove('mk'); else if (!m.contains('trd')) m.add('trd'); else { m.add('mk'); m.remove('trd') } } if (k) { $$('.nbr.pkd', h).forEach(x => x.classList.remove('pkd')); k.closest('.nbr').classList.add('pkd'); after && after(k.dataset.pk) } }) }
  book() { const T = this.T, o = this.o, P = o.S.map(s => [s, ['d', 'a0', 'a1', 'a2'].map(y => s.k + '_' + y).filter(r => this.has(r))]).filter(x => x[1].length), w = sheet(`<div class="nb"><h3>${T.facts}</h3><ul class="fct">${o.f.map(i => this.row('i' + i)).join('')}</ul>${P.length ? P.map(([s, R]) => `<h3 class="nbh">${bust(s.img)}<span>${Enq.name(s)}</span></h3><ul>${R.map(r => this.row(r)).join('')}</ul>`).join('') : `<p class="mut">${T.empty}</p>`}</div>`, { onClose: () => Snd.stop() }); this.wire(w) }
  /* who, then which words */
  accuse() {
    this.clear(); const T = this.T, o = this.o, v = this.v; v.className = 'scr dark cb2 acc'; v.innerHTML = `<div class="cbh"><h2>${T.who}</h2></div><div class="cbg">${o.S.map(s => `<button data-s="${s.k}"><span class="cbp">${living(s.img, { full: 1 })}</span><span class="cbt"><b>${Enq.name(s)}</b><small>${esc(curly(s.role))}</small></span></button>`).join('')}</div><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('arrow-left')}</button><button class="btn line" data-n>${ic('notebook-pen')}${T.note}</button></div>`;
    v.onclick = e => { const q = s => e.target.closest(s), s = q('[data-s]'); if (q('[data-x]')) return this.board(); if (q('[data-n]')) return this.book(); if (s) { if (!this.has(s.dataset.s + '_d')) return toast(T.need); this.which(s.dataset.s) } }
  }
  which(k) {
    const T = this.T, o = this.o, v = this.v, s = o.S.find(z => z.k === k), R = ['d', 'a0', 'a1', 'a2'].map(y => k + '_' + y).filter(r => this.has(r)); let pick = null; v.className = 'scr dark whc'; v.innerHTML = `<div class="whh">${bust(s.img)}<div><b>${Enq.name(s)}</b><h2>${T.phr(s.n)}</h2></div></div><ul class="whi">${R.map(r => this.row(r, 1)).join('')}</ul><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('arrow-left')}</button><button class="btn line" data-n>${ic('notebook-pen')}${T.note}</button><button class="btn" data-ok disabled>${ic('gavel')}${T.that}</button></div>`;
    this.wire($('.whi', v), r => { pick = r; $('[data-ok]', v).disabled = false; Fx.pencil() }); v.onclick = e => { const q = s => e.target.closest(s); if (q('[data-x]')) return this.accuse(); if (q('[data-n]')) return this.book(); if (q('[data-ok]') && pick) this.judge(k, pick) }
  }
  async judge(k, r) {
    const o = this.o, T = this.T, y = r.slice(2), good = o.sol.who === k && o.sol.by.includes(y); Snd.stop(); if (good) return this.win(r); this.st.t++; save(); const s = o.S.find(z => z.k === k), foot = `<button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-k>${ic('skip-forward')}${T.skip}</button>`, on = () => { this.v.onclick = e => { if (e.target.closest('[data-x]')) return this.board(); if (e.target.closest('[data-k]')) this.band.skip() } };
    if (o.sol.who === k) toast(T.half, 1); else { this.stage(s.img, foot); on(); if (!await this.run([k + '_x'])) return; toast(T.no, 1) }
    this.stage('x_taxi', foot, 'brief'); on(); if (await this.run(['h' + Math.min(o.h.length - 1, this.st.t > 1 ? 1 : 0)])) this.board()
  }
  // the two things that do not fit, side by side; then the truth
  async win(r) {
    const o = this.o, T = this.T, v = this.v, s = o.S.find(z => z.k === o.sol.who); this.clear(); v.className = 'scr dark prf'; v.innerHTML = `<h2>${T.proof}</h2><div class="prn">${[r, ...o.sol.vs.filter(q => q !== r)].map((q, i) => { const w = q[1] === '_' ? o.S.find(z => z.k === q[0]) : null; return `<div class="prc" data-i="${i}">${bust(w ? w.img : 'x_taxi')}<div class="bn2"></div></div>` }).join('')}</div><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-k>${ic('skip-forward')}${T.skip}</button></div>`;
    Fx.strike(); const first = !this.st.ok; let sk = 0; v.onclick = e => { if (e.target.closest('[data-x]')) return this.out(); if (e.target.closest('[data-k]')) { sk = 1; this.band && this.band.skip() } }; const me = this.tk = (this.tk || 0) + 1, C = $$('.prc', v), rs = [r, ...o.sol.vs.filter(q => q !== r)], B = []; C.forEach((c, i) => { const b = new Band($('.bn2', c)); b.put(this.id(rs[i]), this.ln(rs[i]), 1); B.push(b); if (!calm) c.animate([{ transform: `translate(${i % 2 ? 60 : -60}px,30px) rotate(${i % 2 ? 7 : -7}deg)`, opacity: 0 }, { transform: `rotate(${i % 2 ? .8 : -1}deg)`, opacity: 1 }], { duration: 520, delay: i * 130, fill: 'backwards', easing: 'cubic-bezier(.2,.8,.25,1)' }) });
    for (let i = 0; i < B.length && !sk; i++) { this.band = B[i]; C.forEach((c, q) => c.classList.toggle('now', q === i)); C[i].scrollIntoView({ block: 'nearest', behavior: calm ? 'auto' : 'smooth' }); if (!await B[i].say(this.id(rs[i]), this.ln(rs[i]), { open: 1 }) || this.tk !== me) return; await wait(350) } if (this.gone) return; B.forEach(b => b.off()); this.gone = 0;
    const tries = this.st.t; this.st.ok = 1; save(); if (first) Jour.did('h', 'q' + o.id); Jour.ans('q:' + o.id, !tries); countDay('q'); if (!tries) countDay('ok');
    const foot = `<button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-k>${ic('skip-forward')}${T.skip}</button>`, on = () => { v.onclick = e => { if (e.target.closest('[data-x]')) return this.out(); if (e.target.closest('[data-k]')) this.band.skip() } }; this.stage(s.img, foot, 'truth'); on(); if (!await this.run(o.c.map((_, i) => 'c' + i))) return; this.stage('x_taxi', foot, 'brief'); on(); if (!await this.run(o.e.map((_, i) => 'e' + i))) return; this.end(tries)
  }
  end(tries) {
    this.clear(); const T = this.T, o = this.o, v = this.v; v.className = 'scr lit lgz'; v.innerHTML = `<section class="pan jqp"><div class="lge"><b class="eqst">${T.done}</b><h2>${Enq.title(o)}</h2>${tries ? '' : `<p>${T.first}</p>`}</div><h3 class="lgh">${T.keep}</h3><div class="tkeep">${o.keep.map(([w, m], i) => { const c = L().cards[cid(w)]; return `<div class="kp"><div class="kh"><b>${Longs.h(w)}</b><span>${esc(m)}</span><button class="rb${c && !c.x ? ' on' : ''}" data-kp="${i}" aria-label="${gt().keep}">${ic('star')}</button></div><div data-kx="${i}"></div></div>` }).join('')}</div></section><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn" data-n>${ic('siren')}${T.other}</button></div>`;
    $$('[data-kx]', v).forEach(d => { const [, , t, tr, id] = o.keep[+d.dataset.kx]; d.append(wordEx(t, tr, id)) }); if (!calm) $('.eqst', v).animate([{ transform: 'scale(2.6) rotate(-14deg)', opacity: 0 }, { transform: 'scale(.94) rotate(-6deg)', opacity: 1, offset: .7 }, { transform: 'rotate(-6deg)' }], { duration: 520, easing: 'cubic-bezier(.3,.8,.3,1)' }); setTimeout(() => Fx.noise(.18, 240, 1.4, .5, 120), calm ? 0 : 330);
    v.onclick = e => { const b = e.target.closest('[data-kp]'); if (b) { const [w, m, t, tr, id] = o.keep[+b.dataset.kp]; addCard({ en: w, ja: m, ex: [[t, tr]], src: 'enq' }); b.classList.add('on') } if (e.target.closest('[data-x]')) return this.out(); if (e.target.closest('[data-n]')) this.out(1) }
  }
}
