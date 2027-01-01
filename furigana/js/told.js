// Somebody tells him something that matters to them and asks what he thinks. The story is written, every line is recorded, and his answer chooses the way.
class Told extends Talk {
  static way() { return L().tw || (L().lv < 2 ? 's' : 'n') }
  static ends(t) { return Object.values(t.n).filter(x => x.end).length }
  static seen(t) { return ((L().told || {})[t.id] || []).length }
  begin() { this.path = []; this.miss = 0; this.go('a') }
  lines2(id, w) { const x = this.t.n[id]; return (x[w] || x.s).map(([en, ja], i) => ({ id: `${this.t.id}_${id}_${w}${i}`, k: 'own', t: [], en, ja })) }
  go(id, w = Told.way()) { const x = this.t.n[id]; this.at = id; this.path.push(id); const n = this.turn(this.lines2(id, w)); n.way = w; if (x.end) { this.over = true; n.end = 1; const D = L().told = L().told || {}, l = D[this.t.id] = D[this.t.id] || []; if (!l.includes(id)) l.push(id); Jour.did('h', this.t.id); save() } }
  // a long story is shown one piece at a time; the dots go back to any of them
  turn(list) { const n = this.now = { l: list.slice(), p: null, i: 0, run: null, open: false }; list.forEach(l => this.used.add(l.id)); n.run = this.speak(n); return n }
  add(l) { this.now && this.now.l.push(l) }
  piece(n, i) {
    const l = n.l[i], p = subLine(l.en), j = el(`<p class="ja">${esc(l.ja)}</p>`); p.ctx = [l.en, l.ja, l.id]; n.p = p; n.i = i; this.subs.replaceChildren(p, j); if (n.l.length > 1) { const d = el(`<div class="tdots">${n.l.map((_, k) => `<button data-n="${k}" aria-label="Écouter la phrase ${k + 1}"${k === i ? ' class="on"' : ''}><i></i></button>`).join('')}</div>`); d.onclick = e => { const b = e.target.closest('[data-n]'); if (!b || this.busy || this.now !== n) return; Snd.stop(); n.tk = (n.tk || 0) + 1; n.run = this.speak(n, +b.dataset.n, 1) }; this.subs.prepend(d) }
    if (!calm) p.animate([{ opacity: 0, transform: 'translateY(12px)' }, { opacity: 1, transform: 'none' }], { duration: 300 }); return p
  }
  async speak(n, from = 0, only = 0) {
    const me = n.tk = (n.tk || 0) + 1, live = () => this.now === n && !this.gone && n.tk === me; this.bar.pause(); this.f.hear(false); this.f.talk(true); this.props.clear();
    for (let i = from; live() && i < n.l.length; i++) { const l = n.l[i], p = this.piece(n, i), f = this.props.follow(p, l.en, { img: this.img, face: this.f }); if (i > from) await wait(160); if (!live()) return; await say(l.id, l.en, { onWord: f, who: this.T.who, lang: this.lang }); if (!live()) return; p.light(1e4); if (only) break; if (i < n.l.length - 1) await wait(340) }
    if (!live()) return; n.run = null; this.f.talk(false); this.f.hear(true); this.cur = n; if (n.end) return this.closing(); if (!this.over) { if (this.asked !== n) { this.asked = n; this.bar.again() } if (!this.busy) this.bar.open() }
  }
  replay() { const n = this.now; if (!n || !n.l.length || n.run) return; n.run = this.speak(n) }
  // the same thing, in simpler words; then slower
  lost() { const n = this.now; if (!n || this.busy || this.over) return; if (n.way === 'n') { S.sub = 1; this.paintSub(); this.bar.pause(); Snd.stop(); const m = this.turn(this.lines2(this.at, 's')); m.way = 's'; return } super.lost() }
  ready() { const x = this.t.n[this.at], n = this.now; if (!n || !n.l.length || x.end) return null; return this.four = x.o.map(([en, ja, go], k) => ({ en, ja, go, a: `${this.t.id}_${this.at}_o${k}` })) }
  others() { return null }
  // which of the ways is closest to what he said
  route(x) {
    const p = ' ' + plain(x) + ' ', O = this.t.n[this.at].o; let b = [-1, 0]; O.forEach((o, k) => { let s = 0; const seen = new Set(); for (const m of p.matchAll(new RegExp(o[3], 'giu'))) if (m[0] && !seen.has(m[0])) { seen.add(m[0]); s += 1 } s += Ear.align(o[0], x).score * 2.2; if (s > b[1]) b = [k, s] }); return b[1] >= .8 ? b[0] : -1
  }
  async her(x, o = {}) {
    if (this.busy) return; this.busy = true; this.bar.pause(); Snd.stop(); Jour.ans('s:' + this.t.id + this.at + plain(x), 0); countDay('q'); const a = o.by === 'pick' ? o.a : null, was = this.now; this.fx.replaceChildren(); this.k++;
    if (was && was.l.length && !was.kept) { was.kept = 1; this.log.push({ w: 't', en: was.l.map(l => l.en).join(' '), ja: was.l.map(l => l.ja).join(' '), l: was.l }) } const me = { w: 'h', en: x, ...(a ? { ja: a.ja, r: 1, a: a.a } : {}) }; this.log.push(me);
    if (a) { await this.mine(o); if (this.gone) return; this.busy = false; return this.go(a.go) }
    const O = this.t.n[this.at].o, tr = trap(x), node = this.at; let k = -1; if (tr.length && !AI.fn) { const f = { said: x, better: tr[0][1], why: tr[0][2] }; this.fix.push(f); this.note(f.better, x, f.why) }
    if (AI.fn) {
      this.now = { l: [] }; this.waitDots(); this.ctl = new AbortController(); const late = setTimeout(() => this.ctl.abort(), 9000); let done; const got = new Promise(r => done = r);
      AI.lines(`${learner()}\n${this.T.n} is telling him something in Japanese and asks for his opinion:\n${this.log.slice(-5, -1).map(l => (l.w === 't' ? this.T.n : 'He') + ': ' + jpPlain(l.en)).join('\n')}\n\nHe answers (speech recognition, or typed by ear, or even in French: ignore punctuation and obvious recognition errors such as wrong kanji): "${jpPlain(x)}"\n\nThe story can go on in these ways:\n${O.map((q, i) => `${i + 1}. as if he had said: ${jpPlain(q[0])}`).join('\n')}\n\nAnswer with these lines only:\ngo: the number of the way that is closest in meaning to his answer, even if he uses quite other words, or 0 only if his answer cannot be understood at all\nfix: only if his line had a mistake or was clearly unnatural: the most natural way to say it, in Japanese, keeping his words || the reason in French, one short sentence, with "tu" (write - if it was fine)`, (key, v) => { if (key === 'go') { const n = parseInt(v); k = n > 0 && n <= O.length ? n - 1 : -1; done(1) } if (key === 'fix' && v !== '-' && v.length > 2) { const q = parts(v), b = Ja.J.test(q[0]) ? jpNote(q[0]) : '', w = q[1]; if (b && plain(b) !== plain(x)) { const f = { said: x, better: b, why: w || '' }; me.fix = f; this.fix.push(f); if (!this.gone) this.note(b, x, w) } } }, { signal: this.ctl.signal }).catch(e => { if (AI.state === 'off') toast(AI.msg[e.code] || AI.msg.off); k = this.route(x) }).then(() => { clearTimeout(late); done(1) }); await got
    } else k = this.route(x);
    if (this.gone) return; this.busy = false;
    // not understood: the same question in simpler words; the second time, the answers to choose from
    if (k < 0) { this.miss++; this.log.pop(); this.log.pop(); const all = this.miss > 1; if (all) this.miss = 0; toast(all ? 'Choisis une réponse' : 'Je n’ai pas compris. Redis-le autrement ?'); this.turn(this.lines2(node, 's')).way = 's'; if (all) this.now.run.then(() => { if (!this.gone && this.at === node) $('[data-k=cant]', this.bar)?.click() }); return }
    this.miss = 0; this.go(O[k][2])
  }
  async end() {
    const t = this.t, over = this.over; await super.end(); const rc = $('.rc', this.h); if (!rc || !over) return; const k = el(`<div class="tkeep"><h3>Les mots de cette histoire</h3></div>`); t.keep.forEach(x => { const d = el(`<div class="kp"><div class="kh"><b>${jx(x[0])}</b><span>${esc(x[1])}</span><button class="rb" aria-label="Ajouter au carnet">${ic('star')}</button></div></div>`), b = $('.kh .rb', d), on = () => { const c = L().cards[cid(x[0])]; return c && !c.x }; k.append(d); d.append(wordEx(x[2], x[3], x[4])); b.classList.toggle('on', !!on()); b.onclick = () => { if (on()) return toast('Déjà dans ton carnet'); addCard({ en: x[0], ja: x[1], ex: [[x[2], x[3]]], a: x[4], src: 'talk' }); b.classList.add('on') } });
    const n = Told.ends(t), m = Told.seen(t), again = el(`<p class="tend">Fins trouvées : ${m} / ${n}<button class="chip">${ic('rotate-ccw')}<span>Rejouer autrement</span></button></p>`); $('.chip', again).onclick = () => { this.h.classList.add('dark'); this.h.classList.remove('lit'); this.h.told = new Told(this.h, t, this.back) }; rc.prepend(again); $('.lead', rc) ? $('.lead', rc).after(k) : again.after(k)
  }
}
