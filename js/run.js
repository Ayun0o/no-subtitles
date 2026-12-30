/* ---------- days in a row, like a show that keeps running: one ticket a day, and an understudy who saves the day she misses ---------- */
const Run = {
  Q: 5, T: 120, FROM: '2026-12-31', // a day counts from five answers or two minutes; the days before this existed keep the easier rule they were shown with
  on(k) { const x = S.days[k]; return !!x && (k < this.FROM ? !!(x.q || x.s > 60) : x.q >= this.Q || x.s >= this.T) },
  // everything is worked out again from the days themselves, so nothing can get out of step
  get() {
    const K = Object.keys(S.days).filter(k => this.on(k)).sort(), t = today(), o = { n: 0, best: 0, spare: 1, saved: new Set(), today: this.on(t), total: K.length }; if (!K.length) return o; const d = new Date(K[0] + 'T12:00:00');
    for (let g = 0; g < 4000; g++) { const k = today(d); if (k > t) break; if (this.on(k)) { o.n++; if (o.n % 7 === 0) o.spare = Math.min(2, o.spare + 1) } else if (k < t && o.n) { if (o.spare) { o.spare--; o.saved.add(k) } else { o.n = 0; o.spare = 1 } } o.best = Math.max(o.best, o.n); d.setDate(d.getDate() + 1) } return o
  },
  STEPS: [3, 7, 14, 30, 50, 100, 200, 365, 500, 1000], next: n => Run.STEPS.find(x => x > n) || Math.ceil((n + 1) / 500) * 500,
  week(o = this.get()) { const t = new Date(); return [...Array(7)].map((_, k) => { const d = new Date(t); d.setDate(t.getDate() - 6 + k); const q = today(d); return `<i class="${this.on(q) ? 'on' : o.saved.has(q) ? 'sv' : ''}${k === 6 ? ' now' : ''}">${WD[d.getDay()]}</i>` }).join('') },
  bar() { const o = this.get(); return `<button class="run2${o.today ? ' done' : ''}" data-a="run"><b class="rn">${o.n}</b><span class="rt"><strong>日連続</strong><small>${o.today ? '今日の分は、できました' : o.n ? '今日は、まだです' : '今日から始めましょう'}</small></span><span class="rw" aria-hidden="true">${this.week(o)}</span></button>` },
  left() { const x = S.days[today()] || { q: 0, s: 0 }; return Math.max(1, this.Q - x.q) },
  open() {
    const o = this.get(), nx = this.next(o.n), pv = [0, ...this.STEPS].filter(x => x <= o.n).pop(); let m = new Date(); m.setDate(1);
    const w = sheet(`<div class="rs"><div class="rhd"><b class="rbig">${o.n}</b><div><h3>日連続</h3><p>${o.today ? '今日の分は、できました。' : `今日は、あと${Run.left()}問か、2分で続きます。`}</p></div></div><div class="rgo"><i style="width:${Math.round((o.n - pv) / (nx - pv) * 100)}%"></i></div><p class="rnx">次の目標は${nx}日。あと${nx - o.n}日です。</p><div class="rcal"></div><div class="rst"><div><b>${o.best}</b><span>最長記録</span></div><div><b>${o.total}</b><span>練習した日</span></div><div><b>${o.spare}</b><span>お休み券</span></div></div><p class="rwhy">1日に5問答えるか、2分使うと、その日がつきます。英語でもフランス語でもかまいません。お休み券があれば、1日あいても記録は続きます。7日続けるごとに1枚もらえます（2枚まで）。</p></div>`), box = $('.rcal', w);
    const cal = () => { const y = m.getFullYear(), k = m.getMonth(), n = new Date(y, k + 1, 0).getDate(), now = new Date(), last = y === now.getFullYear() && k === now.getMonth(), s = (new Date(y, k, 1).getDay() + 0) % 7; box.innerHTML = `<div class="rch"><button class="rb" data-m="-1" aria-label="前の月">${ic('arrow-left')}</button><b>${`${y}年${k + 1}月`}</b><button class="rb" data-m="1" aria-label="次の月" ${last ? 'disabled' : ''}>${ic('arrow-right')}</button></div><div class="rcg">${[...Array(7)].map((_, i) => `<em>${WD[(i + 7 - 0) % 7]}</em>`).join('')}${'<i></i>'.repeat(s)}${[...Array(n)].map((_, i) => { const q = today(new Date(y, k, i + 1, 12)); return `<i class="${this.on(q) ? 'on' : o.saved.has(q) ? 'sv' : ''}${q === today() ? ' now' : ''}">${i + 1}</i>` }).join('')}</div>` };
    box.onclick = e => { const b = e.target.closest('[data-m]'); if (b && !b.disabled) { m.setMonth(m.getMonth() + +b.dataset.m); cal() } }; cal()
  },
  // the day has just been won: a ticket comes down, nothing has to be touched, nothing is covered for long
  win() {
    const o = this.get(), big = this.STEPS.includes(o.n), e = el(`<div class="tick2${big ? ' big' : ''}" role="status"><b class="rn"><span>${Math.max(0, o.n - 1)}</span><span>${o.n}</span></b><div><strong>${o.n}日連続！</strong><small>${big ? `${o.n}日達成です。すばらしい！` : o.n % 7 === 0 ? 'お休み券を1枚どうぞ' : 'また明日。'}</small></div></div>`);
    const go = (n = 0) => { if (n < 40 && ((window.Mic && Mic.s) || Snd.done)) return setTimeout(() => go(n + 1), 400); $('#app').append(e); Fx.card && Fx.card(); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on'))); setTimeout(() => { e.classList.remove('on'); setTimeout(() => e.remove(), 500) }, big ? 4600 : 3400) }; setTimeout(go, 500)
  }
};
