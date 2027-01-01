/* ---------- days in a row, like a show that keeps running: one ticket a day, and an understudy who saves the day she misses ---------- */
const Run = {
  Q: 5, T: 120, FROM: '2026-12-31', // a day counts from five answers or two minutes; the days before this existed keep the easier rule they were shown with
  on(k) { const x = S.days[k]; return !!x && (k < this.FROM ? !!(x.q || x.s > 60) : x.q >= this.Q || x.s >= this.T) },
  // everything is worked out again from the days themselves, so nothing can get out of step
  get() {
    const K = Object.keys(S.days).filter(k => this.on(k)).sort(), t = today(), o = { n: 0, best: 0, spare: 1, saved: new Set(), more: 0, today: this.on(t), total: K.length }; const Jk = Purse.joks(); if (!K.length) { o.more = Object.values(Jk).reduce((a, b) => a + b, 0); o.spare += o.more; return o } const d = new Date(K[0] + 'T12:00:00');
    for (let g = 0; g < 4000; g++) { const k = today(d); if (k > t) break; o.more += Jk[k] || 0; if (this.on(k)) { o.n++; if (o.n % 7 === 0) o.spare = Math.min(2, o.spare + 1) } else if (k < t && o.n) { if (o.spare) { o.spare--; o.saved.add(k) } else if (o.more) { o.more--; o.saved.add(k) } else { o.n = 0; o.spare = 1 } } o.best = Math.max(o.best, o.n); d.setDate(d.getDate() + 1) } o.spare += o.more; return o
  },
  STEPS: [3, 7, 14, 30, 50, 100, 200, 365, 500, 1000], next: n => Run.STEPS.find(x => x > n) || Math.ceil((n + 1) / 500) * 500,
  left() { const x = S.days[today()] || { q: 0, s: 0 }; return Math.max(1, this.Q - x.q) },
  // the day has just been won: a ticket comes down, nothing has to be touched, nothing is covered for long
  win() {
    const o = this.get(), big = this.STEPS.includes(o.n), e = el(`<div class="tick2${big ? ' big' : ''}" role="status"><b class="rn"><span>${Math.max(0, o.n - 1)}</span><span>${o.n}</span></b><div><strong>${o.n} jour${o.n > 1 ? 's' : ''} d’affilée</strong><small>${big ? `Le cap des ${o.n} jours est passé.` : o.n % 7 === 0 ? 'Et un joker de plus' : 'À demain.'}</small></div></div>`);
    const go = (n = 0) => { if (n < 40 && ((window.Mic && Mic.s) || Snd.done)) return setTimeout(() => go(n + 1), 400); $('#app').append(e); Fx.card && Fx.card(); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on'))); setTimeout(() => { e.classList.remove('on'); setTimeout(() => e.remove(), 500) }, big ? 4600 : 3400) }; setTimeout(go, 500)
  }
};
