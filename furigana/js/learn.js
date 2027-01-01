// Lessons, tests by level, and words by theme. The words and sentences live in data/learn.js.
const LV = ['N5', 'N4', 'N3'], lvOf = d => LV[clamp(Math.floor(d + .001), 1, 3) - 1], LVN = { N5: 'Les bases', N4: 'La vie de tous les jours', N3: 'À l’aise' };
const LK = { part: 'Particules', verb: 'Verbes', phr: 'Tournures', poli: 'Politesse', nb: 'Compter' };
// one block of a lesson: # a row of forms, ! an explanation, = an example (gives back how to play it)
function lesBlock(b, sec) {
  if (b[0] === '#') { const d = el(`<div class="kl-r">${b[1].map(([w, f, id]) => id ? `<button data-r="${id}"><b>${rich(w, 1)}</b><small>${esc(f)}</small></button>` : `<div><b>${rich(w, 1)}</b><small>${esc(f)}</small></div>`).join('')}</div>`); $$('button', d).forEach(q => q.onclick = () => { $$('button', d).forEach(z => z.classList.toggle('on', z === q)); say(q.dataset.r, '').then(() => q.classList.remove('on')) }); sec.append(d) }
  if (b[0] === '!') sec.append(el(`<p class="kl-e">${rich(b[1])}</p>`));
  if (b[0] === '=') { const p = subLine(b[1]), play = () => say(b[4], b[1], { onWord: p.light }); p.ctx = [b[1], b[2], b[4]]; b[3].forEach(k => p.children[k] && p.children[k].classList.add('kl-m')); const d = el(`<div class="kl-ex"><button class="rb" aria-label="Écouter">${ic('volume-2')}</button><div></div></div>`); $('div', d).append(p, el(`<p class="ja">${rich(b[2])}</p>`)); d.onclick = e => { if (!e.target.closest('.w')) play() }; sec.append(d); return play }
}
const Less = {
  c: null, get: id => LESS.find(x => x.id === id),
  items(id) { const x = this.get(id); return x ? x.x.map((r, n) => { const i = Bank.parse(r, id + 'x' + n, 'ja'); if (i) { i.les = id; i.cat = x.k === 'verb' ? 'verb' : 'gram' } return i }).filter(Boolean) : [] },
  // everything written here joins the exercises: mistakes made in a lesson or a test come back there
  bank() { return this.c = this.c || [...LESS.flatMap(x => this.items(x.id)), ...TESTQ.filter(q => q.c === 'v').map(q => { const i = Bank.parse(q.l, q.id, 'ja'); if (i) i.cat = 'v'; return i }).filter(Boolean)] },
  done: id => (L().les || {})[id], keep(id, ok, n) { const o = L().les = L().les || {}, a = o[id] || { s: 0 }; o[id] = { s: Math.max(a.s, ok / n), t: Date.now() }; Jour.did('l', id); save() }
};
{ const all = Bank.all.bind(Bank); Bank.all = lang => all(lang).concat(Less.bank()) }

VIEWS.learn = (v, arg) => {
  v.classList.add('lit'); let tab = 'all', gone = false; v.leave = () => { gone = true; Drill.cur && removeEventListener('keydown', Drill.cur.key); Nav.deep(false) };
  const inTab = x => tab === 'all' || (tab === 'phr' ? ['phr', 'poli', 'nb'].includes(x.k) : x.k === tab);
  const lobby = () => { if (arg && arg.back) return Nav.go(arg.back);
    Nav.deep(false); const next = LESS.find(x => !Less.done(x.id) && x.d >= Math.floor(L().lv)) || LESS.find(x => !Less.done(x.id)), A = [...LESS].sort((a, b) => a.d - b.d);
    v.innerHTML = `<section class="pan has-bar kl"><header class="hd"><h2>Apprendre</h2></header><div class="kl-list"></div><div class="ibar"><div class="seg" role="radiogroup" aria-label="Catégorie">${[['all', 'Tout'], ['part', 'Particules'], ['verb', 'Verbes'], ['phr', 'Tournures']].map(([k, t]) => `<button role="radio" data-t="${k}" aria-checked="${k === tab}">${t}</button>`).join('')}</div></div></section>`;
    const draw = () => { $('.kl-list', v).innerHTML = LV.map(n => { const X = A.filter(x => lvOf(x.d) === n && inTab(x)); return X.length ? `<h3 class="kl-lv">${n}<small>${LVN[n]}</small></h3><div class="kl-g">${X.map(x => { const d = Less.done(x.id); return `<button class="kl-c${x === next ? ' nx' : ''}" data-l="${x.id}"><b>${rich(x.t, 1)}</b><span>${rich(x.s, 1)}</span><small>${x === next ? 'La suite' : LK[x.k]}</small>${d ? `<i class="${d.s >= .8 ? 'ok' : ''}">${d.s >= .8 ? ic('check') : Math.round(d.s * x.x.length) + '/' + x.x.length}</i>` : ''}</button>` }).join('')}</div>` : '' }).join('') }; draw();
    v.onclick = e => { const t = e.target.closest('[data-t]'); if (t) { tab = t.dataset.t; $$('[data-t]', v).forEach(x => x.setAttribute('aria-checked', x === t)); draw(); $('.pan', v).scrollTop = 0; return } const l = e.target.closest('[data-l]'); if (l) lesson(Less.get(l.dataset.l)) }
  };
  const lesson = x => {
    Nav.deep(true); Snd.stop(); v.innerHTML = `<section class="pan kl-p"><p class="kl-k">${lvOf(x.d)}, ${LK[x.k].toLowerCase()}</p><h2 class="kl-t">${rich(x.t, 1)}</h2><p class="kl-q">${rich(x.lead)}</p><div class="kl-b"></div></section><div class="kl-f"><button class="rb" data-a="back" aria-label="Retour à la liste">${ic('x')}</button><button class="rb" data-a="slow" aria-label="Plus lentement" aria-pressed="${S.slow ? 'true' : 'false'}">${ic('snail')}</button><button class="btn next" data-a="more">La suite</button></div>`;
    const B = $('.kl-b', v), pan = $('.pan', v), btn = $('[data-a=more]', v), G = []; x.b.forEach(b => { const last = G[G.length - 1]; b[0] === '=' && last ? last.push(b) : b[0] === '!' && last && last.length === 1 && last[0][0] === '#' ? last.push(b) : G.push([b]) }); let n = 0;
    const step = quiet => {
      if (n >= G.length) return drill(); let first = null; const sec = el('<section class="kl-x"></section>');
      G[n++].forEach(b => { const p = lesBlock(b, sec); first = first || p }); B.append(sec); if (!calm) sec.animate([{ transform: 'translateY(34px) rotate(.8deg)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 520, easing: 'cubic-bezier(.2,.8,.25,1)' }); if (n >= G.length) btn.innerHTML = `S’entraîner : ${x.x.length} questions${ic('arrow-right')}`;
      if (!quiet) { Fx.card && Fx.card(); requestAnimationFrame(() => pan.scrollTo({ top: pan.scrollHeight, behavior: calm ? 'auto' : 'smooth' })); first && setTimeout(() => { if (!gone && sec.isConnected) first() }, 480) }
    };
    const drill = () => { Snd.stop(); v.onclick = null; Drill.start({ items: shuffle(Less.items(x.id)), les: x.id, host: v, onEnd: () => { if (!gone) { v.className = 'scr lit'; v.onclick = null; lobby() } } }) };
    step(true); v.onclick = e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'back') { Snd.stop(); lobby() } if (a.a === 'more') step(); if (a.a === 'slow') { S.slow = S.slow ? 0 : 1; save(); e.target.closest('button').setAttribute('aria-pressed', !!S.slow) } }
  };
  const x = arg && arg.id && Less.get(arg.id); x ? lesson(x) : lobby()
};

/* ---------- tests: nothing is corrected before the end, like at an exam ---------- */
const TCAT = { gram: 'Grammaire', verb: 'Verbes', v: 'Vocabulaire', r: 'Lire', l: 'Écouter' };
const Exam = {
  pool(lv, cat) {
    const inn = d => lvOf(d) === lv; if (cat === 'r' || cat === 'l') { const T = TESTQ.filter(q => q.c === cat && inn(q.d)).map(q => ({ ...q })); if (cat === 'l') earItems().filter(i => i.c.q && i.c.opts && inn(i.d)).forEach(i => T.push({ c: 'l', d: i.d, id: i.id, clip: i.c, q: i.c.q, o: [i.c.opts[i.c.ok], ...i.c.opts.filter((_, k) => k !== i.c.ok)], n: i.c.note || i.c.why || '' })); return T }
    const kind = i => i.cat || (i.k === 'verb' ? 'verb' : i.k === 'word' ? 'v' : i.k === 'mine' ? '' : 'gram'); return Bank.all().filter(i => !i.gen && inn(i.d) && kind(i) === cat && i.right && i.wrong.every(x => x !== ''))
  },
  make(lv, cat) { const seen = L().tq || {}, take = (c, n) => shuffle(this.pool(lv, c)).sort((a, b) => (seen[a.id] || 0) - (seen[b.id] || 0)).slice(0, n).map(q => ({ q, c })), P = cat === 'all' ? [['gram', 4], ['verb', 3], ['v', 4], ['r', 2], ['l', 2]] : [[cat, cat === 'r' || cat === 'l' ? 5 : 10]]; return P.flatMap(([c, n]) => take(c, n)) }
};
VIEWS.test = v => {
  let lv = LV[clamp(Math.floor(L().lv), 1, 3) - 1], cat = 'all', gone = false; v.leave = () => { gone = true; Nav.deep(false) };
  const best = (a, b) => (L().tests || {})[a + '|' + b], two = l => l[0] === 'm' ? 'm' : 'f';
  const lobby = () => {
    Nav.deep(false); v.className = 'scr lit'; v.innerHTML = `<section class="pan has-foot kt"><header class="hd"><h2>Tests</h2></header><p class="kt-p"></p><div class="kt-g" role="radiogroup" aria-label="Niveau">${LV.map(n => `<button role="radio" data-n="${n}" aria-checked="${n === lv}"><b>${n}</b><span>${LVN[n]}</span><i></i></button>`).join('')}</div><div class="kt-c" role="radiogroup" aria-label="Catégorie">${[['all', 'Tout'], ...Object.entries(TCAT)].map(([k, t]) => `<button role="radio" data-c="${k}" aria-checked="${k === cat}">${t}</button>`).join('')}</div></section><div class="kt-go"><button class="btn big" data-a="go">Commencer${ic('arrow-right')}</button></div>`;
    const paint = () => { $$('[data-n]', v).forEach(b => { b.setAttribute('aria-checked', b.dataset.n === lv); const s = best(b.dataset.n, cat); $('i', b).textContent = s ? Math.round(s.s * 100) + ' %' : ''; $('i', b).className = s && s.s >= .6 ? 'ok' : '' }); $$('[data-c]', v).forEach(b => b.setAttribute('aria-checked', b.dataset.c === cat)); const n = Exam.make(lv, cat).length; $('.kt-p', v).textContent = `${n} questions, corrigées à la fin. Les niveaux sont ceux de l’examen officiel de japonais.` }; paint();
    v.onclick = e => { const n = e.target.closest('[data-n]'), c = e.target.closest('[data-c]'); if (n) { lv = n.dataset.n; paint() } if (c) { cat = c.dataset.c; paint() } if (e.target.closest('[data-a=go]')) run() }
  };
  const run = () => {
    const Q = Exam.make(lv, cat).map(x => ({ ...x, o: shuffle(x.q.o ? x.q.o : [x.q.right, ...x.q.wrong]), a: null, right: x.q.o ? x.q.o[0] : x.q.right })), t0 = Date.now(); let n = 0; Nav.deep(true); v.className = 'scr lit kt-run'; const seen = L().tq = L().tq || {}; Q.forEach(x => seen[x.q.id] = Date.now()); save();
    const lines = q => q.clip ? q.clip.lines.map(l => l.en) : q.s.map(l => l[1]);
    const hear = async x => { const b = $('.ear', v); if (!b || x.busy) return; x.busy = 1; x.plays = (x.plays || 0) + 1; b.classList.add('on'); const me = n, T = lines(x.q); for (let k = 0; k < T.length; k++) { if (gone || me !== n || !(await say(x.q.id + '_' + k, T[k]))) break; await wait(260) } b.classList.remove('on'); x.busy = 0; if (x.plays > 1 && me === n && b.isConnected) { b.disabled = true; $('.kt-two', v).textContent = 'Écouté deux fois' } };
    const show = dir => {
      const x = Q[n], q = x.q, jp = q.pre !== undefined; Snd.stop(); v.innerHTML = `<div class="kt-h"><div class="ticks">${Q.map((y, k) => `<i class="${y.a !== null ? 'ok' : ''}${k === n ? ' now' : ''}"></i>`).join('')}</div><p>${lv}, ${TCAT[x.c].toLowerCase()} : ${n + 1} sur ${Q.length}</p></div><article class="kt-q">${x.c === 'r' ? `<div class="kt-doc"><small>${esc(q.h)}</small></div><p class="kt-ask">${rich(q.q, 1)}</p>` : x.c === 'l' ? `<button class="ear" aria-label="Écouter">${ic('volume-2')}<span class="wv"><i></i><i></i><i></i><i></i><i></i></span></button><p class="kt-two">Deux écoutes possibles</p><p class="kt-ask">${rich(q.q, 1)}</p>` : `${blank(q)}<p class="ja">${q.ja}</p>`}</article><div class="foot"><div class="opts">${x.o.map((o, k) => `<button class="opt" data-k="${k}" aria-pressed="${x.a === k}"><kbd>${k + 1}</kbd><span class="ot">${jp ? jx(o) : rich(o, 1)}</span></button>`).join('')}</div><div class="tools"><button class="rb" data-a="quit" aria-label="Quitter">${ic('x')}</button><button class="rb" data-a="prev" aria-label="Question précédente" ${n ? '' : 'disabled'}>${ic('chevron-left')}</button><button class="txt" data-a="next">${n === Q.length - 1 ? 'Voir la correction' : 'Passer'}</button></div></div>`;
      // while the test runs, a word does not explain itself
      if (x.c === 'r') { const p = subLine(q.txt); p.classList.remove('en'); p.classList.add('kt-tx'); $('.kt-doc', v).append(p) }
      if (!calm) $('.kt-q', v).animate([{ transform: `translateX(${dir * 60}px)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.25,1)' }); const ear = $('.ear', v); if (ear) { ear.onclick = () => (x.plays || 0) < 2 && hear(x); if (!x.plays) setTimeout(() => !gone && Q[n] === x && hear(x), 500); else if (x.plays > 1) ear.disabled = true }
    };
    show(1); v.onclick = async e => {
      const o = e.target.closest('[data-k]'); if (o) { const x = Q[n], me = n; x.a = +o.dataset.k; $$('.opt', v).forEach(b => b.setAttribute('aria-pressed', b === o)); Fx.key(); if (x.q.pre !== undefined) { const g = $('[data-gap]', v); g.innerHTML = `<span class="in">${jx(x.o[x.a])}</span>`; g.classList.remove('mt') } await wait(420); if (gone || n !== me) return; if (n < Q.length - 1) { n++; show(1) } return }
      const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'prev' && n) { n--; show(-1) } if (a.a === 'next') { if (n < Q.length - 1) { n++; show(1) } else end() } if (a.a === 'quit') { if (Q.some(x => x.a !== null)) { const w = sheet(`<h3>Quitter le test ?</h3><p class="mut">Tes réponses ne seront pas gardées.</p><div class="two"><button class="btn line" data-y>Quitter</button><button class="btn" data-z>Continuer</button></div>`); $('[data-y]', w).onclick = () => { w.close(); Snd.stop(); lobby() }; $('[data-z]', w).onclick = w.close } else { Snd.stop(); lobby() } }
    };
    const end = () => {
      Snd.stop(); const ok = x => x.a !== null && x.o[x.a] === x.right, s = Q.filter(ok).length, r = s / Q.length, bad = Q.filter(x => !ok(x)), T = L().tests = L().tests || {}, key = lv + '|' + cat, old = T[key]; T[key] = { s: Math.max(old ? old.s : 0, r), n: (old ? old.n : 0) + 1, t: Date.now() };
      // what went wrong comes back later in the exercises
      bad.forEach(x => { if (x.q.pre !== undefined) L().miss[x.q.id] = { n: 0, due: Date.now() + DAY * .8 } }); Q.forEach(x => Jour.ans('e:' + (x.q.id || x.q.full || x.right), ok(x))); countDay('q', Q.length); countDay('ok', s); Jour.did('t', lv); save(); const cats = [...new Set(Q.map(x => x.c))], full = s === Q.length, i = LV.indexOf(lv), min = Math.max(1, Math.round((Date.now() - t0) / 6e4)), left = Math.ceil(Q.length * .6) - s;
      v.className = 'scr lit'; v.innerHTML = `<section class="pan has-foot kt-r"><p class="score"><b>${s}</b><span>/ ${Q.length}</span>${full ? HANA : ''}</p><p class="kt-v ${r >= .6 ? 'ok' : ''}">${r >= .8 && i < 2 && cat === 'all' ? `Le ${lv} est acquis. Tu peux passer au ${LV[i + 1]}.` : r >= .6 ? `Tu dépasses les 60 % du ${lv}.` : `Il te manque ${left} bonne${left > 1 ? 's' : ''} réponse${left > 1 ? 's' : ''} pour atteindre 60 %.`}<small>${min} min</small></p>${cats.length > 1 ? `<div class="kt-bars">${cats.map(c => { const X = Q.filter(x => x.c === c), k = X.filter(ok).length; return `<div><span>${TCAT[c]}</span><i><b style="width:${k / X.length * 100}%"></b></i><em>${k}/${X.length}</em></div>` }).join('')}</div>` : ''}${bad.length ? `<h3 class="sec">À revoir</h3><div class="kt-bad"></div>` : ''}</section><div class="kt-go two"><button class="btn line" data-a="end">Terminer</button><button class="btn" data-a="again">Un autre test</button></div>`;
      const box = $('.kt-bad', v); bad.forEach(x => {
        const q = x.q, b = q.pre !== undefined, d = el(`<article class="kt-m"></article>`), mine = x.a === null ? '' : x.o[x.a]; let pl = () => { };
        if (b) { const p = Object.assign(sentence(q), { ctx: [q.full, q.ja, q.id] }); $$('.g', p).forEach(g => g.classList.add('red')); d.append(p, el(`<p class="ja">${q.ja}</p>`)); pl = () => say(q.id, q.full, { onWord: p.light }); p.onclick = ev => { if (!ev.target.closest('.w')) pl() } }
        else { const P = (x.c === 'r' ? [q.txt] : lines(q)).map(t => { const p = subLine(t); d.append(p); return [p, t] }); d.append(el(`<p class="kt-ask">${rich(q.q, 1)}</p>`), el(`<p class="kt-ok">${rich(x.right, 1)}</p>`)); pl = async () => { for (let k = 0; k < P.length; k++) if (!(await say(x.c === 'r' ? q.id : q.id + '_' + k, P[k][1], { onWord: P[k][0].light }))) break } }
        d.append(el(`<p class="kt-my">${mine ? `Ta réponse : <span>${b ? jx(mine) : rich(mine, 1)}</span>` : 'Tu as passé cette question'}</p>`), el(`<p class="why">${rich(q.why || q.n || '')}</p>`)); const row = el('<div class="kt-row"></div>'), c = el(`<button class="chip">${ic('volume-2')}Écouter</button>`); c.onclick = pl; row.append(c); if (q.les) { const g = el(`<button class="chip">${ic('book-open')}Voir la leçon</button>`); g.onclick = () => Nav.go('learn', { arg: { id: q.les } }); row.append(g) } if (b) { const pb = Point.btn(q, 'pick', mine); if (pb) { pb.className = 'chip'; row.append(pb) } } d.append(row); box.append(d)
      });
      v.onclick = e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'end') lobby(); if (a.a === 'again') run() }
    }
  };
  lobby()
};
