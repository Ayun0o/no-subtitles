/* ---------- why it was wrong: the rule behind an exercise, other sentences, and three questions on the same thing ---------- */
const Point = {
  // the rule of an exercise: its lesson, or a card written for the points that have none
  of(i, f, said) {
    if (!i || i.t || i.card) return null; const l = i.lang || S.lang, P = POINT[l], get = id => id && (Less.get(id, l) || P.c.find(x => x.id === id)) || null;
    if (f === 'order' && said) { const m = this.moved(said, i).map(w => plain(w)); const q = /\?\s*$/.test(i.full), has = r => m.some(w => r.test(w)); return get(l === 'fr' ? has(/^(ne|pas|plus|jamais|rien|n'.*)$/) ? 'f05' : q && has(/^(est-ce|que|qu'.*|où|quand|comment|pourquoi|combien|quel.*|qui)$/) ? 'p08' : 'p13' : q ? 'q09' : has(/^(always|often|never|usually|sometimes|ever)$/) ? 'q10' : 'q16') }
    return get(i.les || P.m[i.id])
  },
  // the words of her sentence that are not at their place: what is left when the longest part in the right order is taken away
  moved(said, i) { const A = said.split(' '), B = this.right(i), a = A.map(plain), b = B.map(plain), n = a.length, m = b.length, D = Array.from({ length: n + 1 }, () => new Uint8Array(m + 1)); for (let x = n - 1; x >= 0; x--) for (let y = m - 1; y >= 0; y--) D[x][y] = a[x] === b[y] ? D[x + 1][y + 1] + 1 : Math.max(D[x + 1][y], D[x][y + 1]); const off = []; let x = 0, y = 0; while (x < n) { if (y < m && a[x] === b[y] && D[x][y] === D[x + 1][y + 1] + 1) { x++; y++ } else if (y < m && D[x][y + 1] >= D[x + 1][y]) y++; else off.push(x++) } this.off = off; return off.map(k => A[k]) },
  right: i => i.full.split(' '),
  peers(i, p) { const l = i.lang || S.lang, P = POINT[l], id = p.id; return Bank.all().filter(x => !x.t && !x.card && x.id !== i.id && x.full !== i.full && (x.les || P.m[x.id]) === id).map(x => [(x.right === i.right ? 0 : 2) + (i.verb && x.verb === i.verb ? 0 : 1) + Math.abs(x.d - i.d) * .4 + Math.random() * .6, x]).sort((a, b) => a[0] - b[0]).map(x => x[1]) },
  vocab(i) { if (!i || i.t || i.card || !i.right) return null; return /^(vie|word|phr)$/.test(i.k) ? Dico.draw(i.right, i.full, i.lang) : null },
  // the button under a wrong answer, when there is something to show
  btn(i, f, said) { const p = this.of(i, f, said); if (!p && !this.vocab(i)) return null; const b = el(`<button class="btn line ptb">${ic('book-open')}<span>${p ? '文法ポイント' : 'もっと例を見る'}</span></button>`); b.onclick = e => { e.stopPropagation(); Mic.cut && Mic.cut(); Snd.stop(); p ? this.open(i, p, f, said) : this.words(i) }; return b },
  mine(i, f, said) {
    const d = el('<div class="pt-me"></div>'); if (!said) return d;
    if (f === 'order') { this.moved(said, i); const off = this.off, W = said.split(' '); d.append(el(`<p class="pt-no" lang="${i.lang}">${W.map((w, k) => `<span class="${off.includes(k) ? 'off' : ''}">${esc(curly(w))}</span>`).join(' ')}</p>`)) }
    else if (i.wrong && i.wrong.includes(said)) d.append(el(`<p class="pt-no one" lang="${i.lang}"><s>${esc(curly(said))}</s></p>`)); return d
  },
  line(i) { const p = Object.assign(sentence(i), { ctx: [i.full, i.ja, aud(i)] }); $$('.g', p).forEach(g => g.classList.add('kl-m')); p.classList.add('en'); return p },
  ex(i) { const p = this.line(i), d = el(`<div class="kl-ex"><button class="rb" aria-label="聞く">${ic('volume-2')}</button><div></div></div>`); $('div', d).append(p, el(`<p class="ja">${esc((i || {}).ja || '')}</p>`)); d.onclick = e => { if (!e.target.closest('.w')) say(aud(i), i.full, { onWord: p.light }) }; return d },
  open(i, p, f, said) {
    const X = this.peers(i, p), d = el(`<div class="ptx"><h3>${esc(p.ja)}</h3><p class="kl-s" lang="${i.lang}">${esc(curly(p.t))}</p></div>`), me = this.mine(i, f, said), ok = this.line(i);
    if (f === 'order' && said) { const R = this.right(i), M = this.moved(said, i).map(plain); $$('.g', ok).forEach(g => g.classList.remove('kl-m')); $$('.w', ok).forEach((w, k) => R[k] !== undefined && $$('.w', ok).length === R.length && M.includes(plain(R[k])) && w.classList.add('kl-m')) }
    ok.onclick = e => { if (!e.target.closest('.w')) say(aud(i), i.full, { onWord: ok.light }) }; me.append(ok); if (i.why && f !== 'order') me.append(el(`<p class="pt-w">${rich(i.why)}</p>`)); d.append(me);
    const r = el('<section class="pt-r"></section>'); p.b.forEach(b => lesBlock(b, r)); d.append(r);
    if (X.length) { const m = el('<section class="pt-x"><h4>ほかの例</h4></section>'); X.slice(0, 3).forEach(x => m.append(this.ex(x))); d.append(m) }
    const w = sheet(d, { onClose: () => Snd.stop() }), ask = x => x.right && x.wrong && x.wrong.length === 2, Q0 = X.slice(3).filter(ask), Q = (Q0.length > 1 ? Q0 : X.filter(ask)).slice(0, 3); w.classList.add('ptw');
    const bar = el('<div class="pt-f"></div>'); if (Q.length) { const b = el(`<button class="btn">同じポイントを練習する</button>`); b.onclick = () => this.quiz(w, d, bar, Q); bar.append(b) } if (AI.fn) { const a = el(`<button class="rb" aria-label="質問する">${ic('message-circle-question-mark')}</button>`); a.onclick = () => askSheet({ about: i.full, ja: i.ja, said, right: i.right }); bar.prepend(a) } if (bar.children.length) $('.sheet', w).append(bar); return w
  },
  // three questions on the same thing, in the same sheet; they do not count in the round
  quiz(w, d, bar, Q) {
    let n = 0, good = 0; Snd.stop(); const box = el('<div class="pt-q"></div>'); d.replaceChildren(box); $('.shin', w).scrollTop = 0; $('.sheet', w).scrollTop = 0;
    const ask = () => {
      const i = Q[n]; bar.replaceChildren(); box.innerHTML = `<p class="pt-n">${n + 1} / ${Q.length}</p>${blank(i)}<p class="ja">${esc((i || {}).ja || '')}</p>`; const o = el(`<div class="pt-o" lang="${i.lang}">${shuffle([i.right, ...i.wrong]).map(x => `<button class="opt" data-v="${esc(x)}"><span class="ot">${esc(curly(x)) || 'なし'}</span></button>`).join('')}</div>`); bar.append(o);
      o.onclick = e => {
        const b = e.target.closest('.opt'); if (!b) return; const ok = b.dataset.v === i.right; good += ok; score(i, ok); Fx.card && Fx.card(); const l = this.line(i); $('.sent', box).replaceWith(l); box.append(el(`<p class="pt-v ${ok ? 'ok' : 'ko'}">${ok ? '正解' : '「%」ではありません'.replace('%', () => { const x = b.dataset.v; return esc(curly(x)) || 'なし' })}</p>`), el(`<p class="pt-w">${rich(i.why || '')}</p>`)); say(aud(i), i.full, { onWord: l.light });
        const nx = el(`<button class="btn">${n + 1 < Q.length ? '次へ' : '練習に戻る'}</button>`); nx.onclick = () => { Snd.stop(); ++n < Q.length ? ask() : w.close() }; bar.replaceChildren(nx)
      }
    }; const score = (i, ok) => { const o = L(); o.seen[i.id] = Date.now(); Jour.ans('d:' + i.id, ok); countDay('q'); if (ok) countDay('ok'); save() }; ask()
  },
  words(i) { const d = el(`<div class="ptx"><h3 lang="${i.lang}">${esc(curly(i.right))}</h3></div>`); d.append(this.vocab(i)); return sheet(d, { onClose: () => Snd.stop() }) }
};
