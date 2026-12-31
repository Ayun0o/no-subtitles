// Who are you talking to? The same thing is not said the same way to a friend, to a neighbour, to a boss. By ear first: who is this for? Then the other way round.
const RT = {
  fr: { t: 'À qui tu parles', s: (a, b) => a ? `${a} sur ${b}` : 'Ami, voisin ou chef ?', who: 'À qui on dit ça ?', how: 'Comment tu lui dis ?', p: ['Un ami', 'Quelqu’un que tu connais peu', { c: 'Ton chef', b: 'Ta belle-mère' }], sp: ['Ami', 'Voisin', { c: 'Chef', b: 'Belle-mère' }], next: 'Suivant', back: 'Arrêter', end: 'Série finie', res: (a, b) => `${a} sur ${b}`, more: 'Une autre série', all: n => `${n} situation${n > 1 ? 's' : ''} sur 60`, again: 'Réécouter', weak: 'À réécouter' },
  ja: { t: 'だれに言う？', s: (a, b) => a ? `${b}のうち ${a}` : '友だち？ 上司？', who: 'だれに話していますか？', how: 'なんと言いますか？', p: ['友だち', 'あまり知らない人', { c: '上司', b: '義理のお母さん' }], sp: ['友だち', '近所の人', { c: '上司', b: 'お義母さん' }], next: 'つぎへ', back: 'やめる', end: 'おしまい', res: (a, b) => `${b}問中 ${a}問`, more: 'もう8問', all: n => `60のうち ${n}、できました`, again: 'もう一度聞く', weak: 'もう一度聞きたいもの' }
};
const rt = () => RT[JFR || S.ui === 'fr' ? 'fr' : 'ja'];
const Reg = {
  all: () => (window.REG || {})[S.lang] || [], id: (i, k) => `${{ fr: 'rgf', en: 'rge', ja: 'rgj' }[S.lang]}${String(i).padStart(2, '0')}${'pns'[k]}`, done: () => Object.keys(L().reg || {}).length,
  face: (k, w) => (JFR ? ['s_theo', 'k_fumiko', { c: 'k_kuroda', b: 'k_okami' }] : [S.lang === 'fr' ? 'x_shop' : 's_june', 'f_gardien', { c: 'x_office', b: 's_ruth2' }])[k][w] || (JFR ? ['s_theo', 'k_fumiko'] : [S.lang === 'fr' ? 'x_shop' : 's_june', 'f_gardien'])[k],
  lab: (k, w, s) => { const x = (s ? rt().sp : rt().p)[k]; return typeof x === 'string' ? x : x[w] }, w: t => JFR ? jx(t) : `<span lang="${S.lang}">${esc(curly(t))}</span>`
};
VIEWS.reg = v => {
  const T = rt(), A = Reg.all(), D = L().reg = L().reg || {}; let Q = [], at = 0, good = 0, gone = 0, bad = [], band = null; v.leave = () => { gone = 1; band && band.off(); Snd.stop(); Mic.cut(); Nav.deep(false) }; Nav.deep(true);
  // eight at a time: what has never been found first, then what is oldest; one out of two by ear
  const deal = () => { const I = A.map((_, i) => i), N = I.filter(i => !D[i]), O = I.filter(i => D[i]).sort((a, b) => D[a] - D[b]); Q = [...N, ...O].slice(0, 8).map((i, n) => ({ i, k: Math.floor(Math.random() * 3), t: n % 2 ? 'how' : 'who' })); at = good = 0; bad = []; Packs.warm({ fr: 'rgf', en: 'rge', ja: 'rg' }[S.lang]) };
  const foot = x => `<div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button>${x}</div>`, bar = () => `<i class="jqb"><u style="width:${at / Q.length * 100}%"></u></i>`;
  const step = () => {
    if (gone) return; band && band.off(); Snd.stop(); const q = Q[at]; if (!q) return end(); const [it, w, X, note] = A[q.i]; let tried = 0, over = 0; v.className = 'scr lit rgs';
    if (q.t === 'who') v.innerHTML = `<section class="pan jqp">${bar()}<h3 class="rgh">${T.who}</h3><div class="rgb"></div><div class="rgp">${[0, 1, 2].map(k => `<button data-k="${k}">${bust(Reg.face(k, w))}<b>${Reg.lab(k, w)}</b></button>`).join('')}</div></section>${foot('<div class="jqr"></div>')}`;
    else v.innerHTML = `<section class="pan jqp">${bar()}<div class="rgw">${bust(Reg.face(q.k, w))}<div><b>${Reg.lab(q.k, w)}</b><p>${esc(curly(it))}</p></div></div><h3 class="rgh">${T.how}</h3><div class="rgc">${shuffle([0, 1, 2]).map(k => `<div class="rgl"><button data-k="${k}">${Reg.w(X[k])}</button><button class="rb" data-pl="${k}" aria-label="${T.again}">${ic('volume-2')}</button></div>`).join('')}</div></section>${foot('<div class="jqr"></div>')}`;
    if (q.t === 'who') { band = new Band($('.rgb', v)); band.say(Reg.id(q.i, q.k), [X[q.k], it]) } else band = null;
    v.onclick = async e => {
      const z = s => e.target.closest(s); if (z('[data-x]')) return Nav.go('g_speak'); const pl = z('[data-pl]'); if (pl) { Snd.stop(); return void say(Reg.id(q.i, +pl.dataset.pl), X[+pl.dataset.pl]) } const b = z('.rgp [data-k], .rgl [data-k]'); if (!b || over) return; const k = +b.dataset.k; if (k !== q.k) { b.classList.add('no'); Fx.strike(); tried++; Snd.stop(); return void say(Reg.id(q.i, k), X[k]) }
      over = 1; b.classList.add('good'); Fx.pencil(); Jour.ans('w:' + q.i + q.t + q.k, !tried); countDay('q'); if (!tried) { countDay('ok'); good++; D[q.i] = Date.now() } else bad.push(q); save(); await wait(520); if (!gone) card(q)
    }
  };
  // the three ways, one under the other, and what to know about them
  const card = q => {
    band && band.off(); band = null; const [it, w, X, note] = A[q.i], id = k => Reg.id(q.i, k); v.innerHTML = `<section class="pan jqp">${bar()}<h3 class="rgh">${esc(curly(it))}</h3><ul class="rg3">${[0, 1, 2].map(k => `<li class="${k === q.k ? 'on' : ''}"><button data-pl="${k}">${bust(Reg.face(k, w))}<span><small>${Reg.lab(k, w, 1)}</small><b>${Reg.w(X[k])}</b></span>${ic('volume-2')}</button></li>`).join('')}</ul><p class="rgn">${JFR ? rich(note) : esc(curly(note))}</p><div class="rgv"></div></section>${foot(`<button class="btn" data-n>${T.next}${ic('arrow-right')}</button>`)}`;
    const p = subLine(X[q.k]); p.ctx = [X[q.k], it, id(q.k)]; p.classList.add('rgs1'); const c = sayChip(p, X[q.k], { scr: 'reg' }); if (!c.hidden) $('.rgv', v).append(p, c); if (q.t === 'how') say(id(q.k), X[q.k]);
    v.onclick = e => { const z = s => e.target.closest(s), pl = z('[data-pl]'); if (z('[data-x]')) return Nav.go('g_speak'); if (pl) { Snd.stop(); return void say(id(+pl.dataset.pl), X[+pl.dataset.pl]) } if (z('[data-n]')) { Snd.stop(); Mic.cut(); at++; step() } }
  };
  const end = () => {
    const n = Reg.done(); if (good > 4) Jour.did('h', 'g' + Math.floor(n / 8)); v.className = 'scr lit lgz'; v.innerHTML = `<section class="pan jqp"><div class="lge"><h2>${T.res(good, Q.length)}</h2><p>${T.all(n)}</p></div>${bad.length ? `<h3 class="lgh">${T.weak}</h3><ul class="rg3">${bad.map((q, i) => `<li><button data-pl="${i}">${bust(Reg.face(q.k, A[q.i][1]))}<span><small>${Reg.lab(q.k, A[q.i][1], 1)}</small><b>${Reg.w(A[q.i][2][q.k])}</b></span>${ic('volume-2')}</button></li>`).join('')}</ul>` : ''}</section>${foot(`<button class="btn" data-n>${ic('repeat')}${T.more}</button>`)}`;
    v.onclick = e => { const z = s => e.target.closest(s), pl = z('[data-pl]'); if (z('[data-x]')) return Nav.go('g_speak'); if (pl) { const q = bad[+pl.dataset.pl]; Snd.stop(); return void say(Reg.id(q.i, q.k), A[q.i][2][q.k]) } if (z('[data-n]')) { deal(); step() } }
  };
  deal(); step()
};
