// Exercises: she listens and touches, or she says it out loud. A level per theme moves with each answer.
const Bank = {
  c: {},
  parse(line, id, lang) {
    const a = line.split('|').map(t => t.trim()), m = (a[2] || '').match(/^(.*?)\{([^}]*)\}(.*)$/); if (!m || a.length < 4) return null;
    const cut = m[2].lastIndexOf(':'), o = (cut > 0 ? m[2].slice(0, cut) : m[2]).split('/').map(t => t.trim() === '-' ? '' : t.trim()), verb = cut > 0 ? m[2].slice(cut + 1).trim() : '';
    if (o.length < 3 || new Set(o).size < 3 || !(+a[1] > 0)) return null;
    const full = (m[1] + o[0] + m[3]).replace(/ {2,}/g, ' ').trim(), gs = m[1].length;
    return { id, lang, k: a[0], d: +a[1], pre: m[1], post: m[3], right: o[0], wrong: o.slice(1, 3), verb, ja: a[3], why: a[4] && a[4] !== '-' ? a[4] : '', x: a[5] === 'x', full, gs, ge: gs + o[0].length }
  },
  all(lang = S.lang) {
    if (!this.c[lang]) this.c[lang] = DRILL[lang].raw.trim().split('\n').map((l, i) => this.parse(l, lang + String(i).padStart(3, '0'), lang)).filter(Boolean);
    return this.c[lang].concat(S[lang].gen.map(g => { const i = this.parse(g.l, g.id, lang); if (i) i.gen = 1; return i }).filter(Boolean))
  },
  byId(id) { return this.all().find(i => i.id === id) || [...repItems(), ...picItems(), ...grabItems(), ...mapItems()].find(i => i.id === id) }
};
// her own words as gaps in the sentences she met them in
function cardItems() {
  const C = cards(), out = []; for (const c of C) {
    const core = c.en.replace(/[.?!…]+$/, '').trim(), ex = (c.ex || []).find(x => x[0].toLowerCase().includes(core.toLowerCase())); if (c.quiz) { const i = Bank.parse(`mine|${L().lv}|${c.quiz}`, 'q:' + c.id, S.lang); if (i) { i.card = c.id; out.push(i); continue } }
    if (!ex || core.length < 2) continue; const at = ex[0].toLowerCase().indexOf(core.toLowerCase()), right = ex[0].slice(at, at + core.length); if (at === 0 && right.length > ex[0].length - 3) continue;
    const near = shuffle(C.filter(o => o !== c).map(o => o.en.replace(/[.?!…]+$/, '').trim()).filter(o => o.toLowerCase() !== right.toLowerCase())).slice(0, 2); if (near.length < 2) continue;
    out.push({ id: 'c:' + c.id, lang: S.lang, k: 'mine', d: L().lv, pre: ex[0].slice(0, at), post: ex[0].slice(at + core.length), right, wrong: near, verb: '', ja: ex[1], why: `${c.en}：${c.ja}`, x: true, full: ex[0], gs: at, ge: at + core.length, card: c.id, au: c.a })
  } return out
}
// how a sentence can be asked: how hard that is, what she reads, and what she does: listen, speak, touch or write
const FMT = {
  grab: [.1, '聞いて、バッグに入れる', 'ear'], lc: [.1, '聞いて答える', 'ear'], pic: [0, '聞いて、絵を選ぶ', 'ear'], hop: [.1, '聞こえたのは、どれ？', 'ear'], map: [.1, '聞いて、ドアにさわる', 'ear'],
  rep: [.1, 'なんと答える？', 'say'], echo: [-.1, '聞いて、まねして言う', 'say'], say: [.2, '正しい形を選んで、文ぜんぶを言う', 'say'], out: [.5, '日本語を見て、声に出す', 'say'],
  pick: [0, '正しいものを選ぶ', 'tap'], order: [.2, '並べて文にする', 'tap'], fix: [.3, 'まちがいを1か所見つける', 'tap'], type: [.5, '正しい形にして書く', 'write'], hear: [.3, '聞こえたとおりに書く', 'write']
};
const skOf = k => { const s = L().sk; return s[k] === undefined ? L().lv : s[k] };
const aud = i => (i.t ? null : Take.of(i.au || i.id, i.full)) || i.au || i.id, voiceOn = () => !still();
const repItems = () => [...REP[S.lang], ...(L().gr || [])].map(r => ({ t: 'rep', id: r.id, k: 'speak', d: r.d, full: r.right[0], ja: r.right[1], why: r.why, r, lang: S.lang }));
const picItems = () => PIC[S.lang].map(r => ({ t: 'pic', id: r.id, k: 'ear', d: r.d, full: r.en, ja: r.ja, why: r.why, r, lang: S.lang }));
const grabItems = () => [...GRAB[S.lang], ...(L().gg || [])].map(g => ({ t: 'grab', id: g.id, k: 'ear', d: g.d, full: g.en, ja: g.ja, why: g.why, g, lang: S.lang }));
const mapItems = () => WALK[S.lang].map(w => ({ t: 'map', id: w.id, k: 'ear', d: w.d, full: w.en, ja: w.ja, why: w.why, w, lang: S.lang }));
function formats(i) {
  if (i.t) return [{ listen: 'lc', rep: 'rep', pic: 'pic', grab: 'grab', map: 'map' }[i.t]]; const w = i.full.split(' ').length, f = ['pick'], s = Snd.has(aud(i)), all = i.right && i.wrong.every(Boolean); if (!i.x && all && w > 3) f.push('fix');
  if (['q', 'neg', 'pron', 'phr', 'adj'].includes(i.k) && w >= 4 && w <= 9) f.push('order'); if (s && all) f.push('hop'); if (voiceOn() && w < 14) { if (all) f.push('say'); if (s && w > 2) f.push('echo'); if (w > 2 && w < 11) f.push('out') } if (i.right) { if (i.verb || i.k === 'mine') f.push('type'); if (s && w > 3) f.push('hear') } return f
}
// the rhythm of a round: never twice the same gesture in a row
const MENU = { mix: ['ear', 'say', 'tap', 'say', 'ear', 'say', 'tap', 'ear', 'say', 'tap'], mute: ['ear', 'tap', 'ear', 'ear', 'tap', 'ear', 'tap', 'ear', 'ear', 'tap'], ear: ['ear'], speak: ['say'], grab: ['grab'], map: ['map'], write: ['write'], theme: ['tap', 'say', 'tap', 'say', 'ear'], quiet: ['tap', 'ear', 'tap'] };
const WAYS = { ear: { grab: 3, lc: 3, pic: 2, hop: 2, map: 2 }, say: { rep: 4, echo: 2, say: 2, out: 2 }, tap: { pick: 4, order: 3, fix: 3 }, write: { type: 1, hear: 1 }, grab: { grab: 1 }, map: { map: 1 } };
const ways = k => { const w = { ...(k === 'say' && !voiceOn() ? { rep: 1 } : WAYS[k]) }; if (k === 'ear' && !voiceOn()) w.rep = 4; return Object.entries(w).map(([f, n]) => [Math.random() ** (1 / n), f]).sort((a, b) => b[0] - a[0]).map(x => x[1]) };
// the same difficulty in another sentence: the same verb, the same lesson, or the same answer
const kin = (o, used) => { if (!o || o.t || o.card) return null; const X = Bank.all().filter(i => i.id !== o.id && i.k === o.k && !used.has(i.id) && Math.abs(i.d - o.d) < 1.2 && ((o.verb && i.verb === o.verb) || (o.les && i.les === o.les) || (o.right && i.right.toLowerCase() === o.right.toLowerCase()))); return X.length ? pickOne(X) : null };
const missDue = () => Object.entries(L().miss).filter(([id, m]) => m.due <= Date.now()).map(([id]) => id);

/* ---------- comparing what she wrote ---------- */
const plain = s => s.toLowerCase().replace(/[’`´]/g, "'").replace(/[.,!?;:"“”«»…]/g, ' ').replace(/\s+/g, ' ').trim();
const open_ = s => plain(s).replace(/n't\b/g, ' not').replace(/\bca not\b/, 'can not').replace(/'ve\b/g, ' have').replace(/'m\b/g, ' am').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/\bcannot\b/g, 'can not').replace(/\s+/g, ' ');
const bare = s => plain(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe');
function judge(said, right) { if (plain(said) === plain(right) || open_(said) === open_(right)) return 'ok'; if (bare(said) === bare(right)) return 'accent'; const a = bare(said), b = bare(right); if (b.length > 4 && dist(a, b) === 1) return 'spell'; return 'no' }
function dist(a, b) { if (Math.abs(a.length - b.length) > 1) return 9; const d = [...Array(a.length + 1)].map((_, i) => [i]); for (let j = 1; j <= b.length; j++)d[0][j] = j; for (let i = 1; i <= a.length; i++)for (let j = 1; j <= b.length; j++) { d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1) } return d[a.length][b.length] }

/* ---------- the sentence as lit words, with the answer inside ---------- */
function sentence(i, { gap = true } = {}) {
  let p = 0; const f = i.full, h = f.split(' ').map((w, n) => { const s = p, e = p + w.length; p = e + 1; const a = Math.max(0, i.gs - s), b = Math.min(w.length, i.ge - s); return `<span class="w" data-i="${n}">${gap && b > a ? esc(curly(w.slice(0, a))) + `<b class="g">${esc(curly(w.slice(a, b)))}</b>` + esc(curly(w.slice(b))) : esc(curly(w))}</span>` }).join(' ').replace(/ (<span class="w" data-i="\d+">[!?:;»]+<\/span>)/g, '\u00a0$1');
  const e = el(`<p class="sent" lang="${i.lang}">${h}</p>`), k = e.children; e.light = n => { for (let j = 0; j < k.length; j++) { k[j].classList.toggle('lit', j <= n); k[j].classList.toggle('now', j === n) } }; return e
}
const blank = (i, inner = '') => `<p class="sent" lang="${i.lang}">${esc(curly(i.pre))}<span class="gap${inner ? '' : ' mt'}" data-gap>${inner || '&nbsp;'}</span>${esc(curly(i.post))}</p>`;
// red pencil marks, drawn like a teacher would
const ring = e => { const r = e.getBoundingClientRect(), w = r.width + 15, h = r.height + 12; const s = el(`<svg class="ring" viewBox="0 0 100 40" preserveAspectRatio="none" style="width:${w}px;height:${h}px"><path pathLength="1" d="M62 3C34 .5 6 6 4 20c-2 13 26 18 48 17 26-1 46-8 45-19C96 7 70 2 40 4"/></svg>`); e.append(s) };
const strike = e => e.append(el(`<svg class="stk" viewBox="0 0 100 20" preserveAspectRatio="none"><path pathLength="1" d="M1 12C22 7 48 13 70 9c12-2 21-1 29-3"/></svg>`));

/* turns the top card of the pile over; the card before it is thrown aside */
function deal(deck, c, old, dir) {
  if (old) { if (calm) old.remove(); else { old.style.zIndex = 3; old.animate([{ transform: 'none' }, { transform: `translate(${dir * 118}%,-6%) rotate(${dir * 13}deg)` }], { duration: 330, easing: 'cubic-bezier(.45,0,.8,.45)', fill: 'forwards' }); setTimeout(() => old.remove(), 330) } } if (calm) return;
  const b = el('<div class="cb"></div>'); deck.append(b); const w = old ? 110 : 0; b.animate([{ transform: 'rotateY(0) scale(1)' }, { transform: 'rotateY(90deg) scale(1.05)' }], { duration: 170, delay: w, easing: 'cubic-bezier(.4,0,1,1)', fill: 'both' }).onfinish = () => b.remove(); setTimeout(() => b.remove(), w + 200); c.animate([{ transform: 'rotateY(-90deg) scale(1.05)', visibility: 'hidden' }, { transform: 'rotateY(-90deg) scale(1.05)', visibility: 'visible', offset: .01 }, { transform: 'none', visibility: 'visible' }], { duration: 250, delay: w + 165, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'backwards' }); setTimeout(() => Fx.card(), w)
}

/* ---------- a round ---------- */
const Drill = {
  cur: null,
  start(o = {}) { Nav.deep(true); this.cur = new Round(o); return this.cur }
};
class Round {
  // o: {skill, items, card, title, host, onEnd}
  constructor(o) { this.o = o; this.n = 0; this.max = o.items ? Math.min(10, o.items.length) : 10; this.ok = 0; this.row = 0; this.used = new Set(); this.back = []; this.log = []; this.l0 = L().lv; this.last = []; this.root = o.host; this.build(); this.next() }
  build() {
    this.root.innerHTML = `<div class="round"><div class="rh"><div class="ticks">${'<i></i>'.repeat(this.max)}</div><div class="lvg"><span class="run"></span><span>レベル</span><b data-lv></b><div class="gz"><i></i></div></div></div><div class="deck"></div><div class="foot"></div></div>`;
    this.deck = $('.deck', this.root); this.foot = $('.foot', this.root); paintLevels(); this.gauge(); this.root.onclick = e => { if (e.target.closest('.lvg')) levelSheet(() => this.gauge()) };
    this.key = e => { if (e.target.matches('input,textarea') || document.querySelector('.shw')) return; if (/^[1-4]$/.test(e.key)) { const b = $$('.opt', this.foot)[+e.key - 1]; b && !b.disabled && b.click() } if (e.key === 'Enter' || e.key === 'ArrowRight') { const b = $('.next', this.foot); if (b && document.activeElement !== b) { e.preventDefault(); b.click() } } }; addEventListener('keydown', this.key)
  }
  gauge() { const v = L().lv, f = (v * 10 + .5) % 1; $('.gz i', this.root).style.width = Math.round(f * 100) + '%' }
  // the gesture comes from the rhythm of the round, then one item close to her level, not seen lately
  choose() {
    const now = Date.now(), sk = this.o.skill, may = f => FMT[f][2] !== 'write' || sk === 'write'; this.back.forEach(b => b.in--); const b = this.back.find(x => x.in <= 0); if (b) { this.back.splice(this.back.indexOf(b), 1); const f = formats(b.i).filter(x => x !== b.f && may(x)); return { i: b.i, f: f.length ? pickOne(f) : b.f, again: 1 } }
    if (this.o.items) { const i = this.o.items[this.n], f = formats(i).filter(x => x !== this.last[0] && may(x)); return { i, f: f.length ? pickOne(f) : 'pick' } }
    if (!sk) { const m = missDue().map(id => Bank.byId(id)).filter(i => i && !this.used.has(i.id)); if (m.length && (this.mz || 0) < Math.floor(this.max / 5) && this.n - (this.mAt === undefined ? -9 : this.mAt) > 2 && Math.random() < .3) { this.mz = (this.mz || 0) + 1; this.mAt = this.n; const o = pickOne(m), i = kin(o, this.used) || o, f = formats(i).filter(may); return { i, f: pickOne(f), of: o.id } } if (cards().length > 4 && Math.random() < .16) { const c = cardItems().filter(i => !this.used.has(i.id)); if (c.length) { const i = pickOne(c); return { i, f: pickOne(formats(i).filter(may)) } } } }
    const own = sk === 'mine' ? cardItems() : sk === 'miss' ? missDue().map(id => Bank.byId(id)).filter(Boolean) : sk && !MENU[sk] ? Bank.all().filter(i => i.k === sk) : null, menu = MENU[sk && MENU[sk] ? sk : !sk ? voiceOn() ? 'mix' : 'mute' : voiceOn() ? 'theme' : 'quiet'], seen = L().seen;
    const near = (list, f) => { let c = list.filter(i => !this.used.has(i.id)); if (!c.length) c = list; let best = null; for (const i of c) { const r = i.t === 'listen' ? skOf('ear') : skOf(i.k), age = seen[i.id] ? (now - seen[i.id]) / DAY : 99, v = Math.abs(i.d + FMT[f][0] - r - .05) + (age < 1 ? 1.2 : age < 4 ? .5 : age < 10 ? .15 : 0) + (i.k === this.lk ? .1 : 0) + Math.random() * .3; if (!best || v < best[0]) best = [v, i] } return best && best[1] };
    const F = ways(menu[this.n % menu.length]); if (F.length > 1) F.sort((a, b) => (a === this.last[0]) - (b === this.last[0])); for (const f of F) { const list = !own && f === 'grab' ? grabItems() : !own && f === 'map' ? mapItems() : !own && f === 'lc' ? earItems() : !own && f === 'pic' ? picItems() : !own && f === 'rep' ? repItems() : (own || Bank.all()).filter(i => formats(i).includes(f)); const i = list.length && near(list, f); if (i) return { i, f } }
    const c = own && own.length ? own : Bank.all(), i = near(c, 'pick'); return { i, f: pickOne(formats(i).filter(may)) }
  }
  next() { if (this.n >= this.max) return this.end(); this.show(this.choose()) }
  // she cannot speak here: answers that can be touched stay, the rest of the sentences comes back in another form
  silent() { const i = this.i; Snd.stop(); if (this.f === 'rep') { this.turn.mute(1); return this.hear() } const sk = this.o.skill, f = formats(i).filter(x => FMT[x][2] !== 'write' || sk === 'write'); f.length ? this.show({ i, f: pickOne(f) }) : this.next() }
  show({ i, f, again, of }) {
    this.of = of || null; this.i = i; this.f = f; this.again = again; this.used.add(i.id); this.last = [f, this.last[0]]; this.lk = i.k; this.done = false; this.tries = 0; this.heard = ''; this.turn && this.turn.close(); this.turn = null; Mic.cut(); Snd.stop();
    const old = $('.card', this.deck), c = this.card = el(`<article class="card f-${f}"><p class="task">${f === 'type' && !i.verb ? '入る表現を書く' : FMT[f][1]}</p><div class="body"></div></article>`); this.deck.append(c); this.body = $('.body', c); this.foot.className = 'foot'; this.foot.innerHTML = '';
    this['q_' + f](i); deal(this.deck, c, old, -1); this.left(); $$('.ticks i', this.root)[this.n]?.classList.add('now')
  }
  // what is left of the pile, under the card
  left() { const n = Math.min(4, this.max - this.n - 1); let u = $('.under', this.deck); if (!u) { u = el('<div class="under"></div>'); this.deck.prepend(u) } u.innerHTML = [...Array(Math.max(0, n))].map((_, i) => `<i style="transform:translateY(${(n - i) * 6}px) scale(${1 - (n - i) * .018})"></i>`).join('') }
  tools(extra = '') { return `<div class="tools"><button class="rb" data-a="quit" aria-label="やめる">${ic('x')}</button>${extra}${hush() && !Mic.dead ? `<button class="rb" data-a="talk" aria-label="また話せる">${ic('mic')}</button>` : ''}<button class="txt" data-a="skip">わからない</button></div>` }
  wire() { this.foot.onclick = e => { const o = e.target.closest('[data-o]'); if (o && this.onOpt) return this.onOpt(o); const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'quit') this.quit(); if (a.a === 'skip') { if (!this.done || !$('.after', this.root)) this.answer(false, '') } if (a.a === 'send') this.send(); if (a.a === 'slow') this.hear(true); if (a.a === 'hear') this.hear(); if (a.a === 'undo') this.f === 'grab' ? this.undoBag() : this.undo(); if (a.a === 'bag') this.bagIn(); if (a.a === 'peek') this.peek && this.peek(); if (a.a === 'talk') { setHush(0); $('[data-a=talk]', this.foot).remove(); toast('次の問題から、マイクに戻ります') } } }

  q_pick(i) {
    this.body.innerHTML = blank(i) + `<p class="ja">${i.ja}</p>`; const o = shuffle([i.right, ...i.wrong]);
    this.foot.innerHTML = `<div class="opts">${o.map((x, n) => `<button class="opt" data-o="${esc(x)}" lang="${i.lang}"><kbd>${n + 1}</kbd>${x ? esc(curly(x)) : '<em lang="ja">（なし）</em>'}</button>`).join('')}</div>` + this.tools(); this.wire();
    this.onOpt = async b => { if (this.done) return; this.done = true; const v = b.dataset.o, g = $('[data-gap]', this.body); $$('.opt', this.foot).forEach(x => x.disabled = true); b.style.visibility = 'hidden'; g.innerHTML = v ? `<span class="in">${esc(curly(v))}</span>` : '&nbsp;'; g.classList.remove('mt'); const inn = $('.in', g); if (inn) { inn.style.opacity = 0; await fly(b, inn, curly(v)); inn.style.opacity = 1 } this.answer(v === i.right, v) }
  }
  field(i, ph) {
    this.foot.innerHTML = `<div class="tf"><input type="text" lang="${i.lang}" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" placeholder="${esc(ph)}" aria-label="答え"><button class="btn" data-a="send">答える</button></div>`; const t = $('input', this.foot), g = $('[data-gap]', this.body);
    t.oninput = () => { g.innerHTML = t.value ? `<span class="in">${esc(curly(t.value))}</span>` : '&nbsp;'; g.classList.toggle('mt', !t.value) }; t.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); e.stopPropagation(); this.send() } }; try { t.focus({ preventScroll: true }) } catch (e) { }
  }
  send() { const t = $('input', this.foot); if (!t || this.done) return; const v = t.value.trim(); if (!v) { t.focus(); return } this.done = true; t.blur(); const r = this.f === 'lf' ? this.i.gapText : this.i.right, j = judge(v, r); this.soft = j === 'accent' ? 'つづりは合っています。アクセント記号だけ、見直しましょう。' : ''; this.answer(j === 'ok' || j === 'accent', v, j) }
  q_type(i) { this.body.innerHTML = blank(i) + `<p class="ja">${i.ja}</p>` + (i.verb ? `<p class="vb" lang="${i.lang}">${esc(i.verb)}</p>` : `<p class="vb" lang="${i.lang}">${esc(i.right[0])}${'・'.repeat(Math.max(1, i.right.replace(/\s/g, '').length - 1))}</p>`); this.field(i, i.verb ? `${i.verb} →` : S.lang === 'fr' ? 'En français…' : 'In English…'); this.foot.insertAdjacentHTML('beforeend', this.tools()); this.wire() }
  q_hear(i) { this.body.innerHTML = `<button class="ear" data-ear aria-label="もう一度聞く">${ic('volume-2')}<span class="wv"><i></i><i></i><i></i><i></i><i></i></span></button>` + blank(i) + `<p class="ja">${i.ja}</p>`; this.field(i, '聞こえた部分'); this.foot.insertAdjacentHTML('beforeend', this.tools(`<button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button>`)); this.wire(); $('[data-ear]', this.body).onclick = () => this.hear(); setTimeout(() => this.i === i && !this.done && this.hear(), 380) }
  hear(slow) { const b = $('[data-ear]', this.root); b && b.classList.add('on'); const i = this.i, txt = i.t === 'rep' ? i.r.en : i.full; this.fc && this.fc.talk && this.fc.isConnected && this.fc.talk(true); this.turn && this.turn.pause(); return say(aud(i), txt, { rate: slow ? .68 : undefined, who: i.t === 'rep' ? i.r.v.toLowerCase() : undefined, onWord: n => { if (this.fc && this.fc.word && i.t === 'rep') this.fc.word() } }).then(r => { b && b.classList.remove('on'); this.fc && this.fc.talk && this.fc.talk(false); return r }) }

  q_fix(i) {
    const w = this.bad = pickOne(i.wrong), t = i.pre + w + i.post, gs = i.pre.length, ge = gs + w.length; let p = 0; const src = t.replace(/ {2,}/g, ' ');
    this.body.innerHTML = `<p class="sent tap" lang="${i.lang}">${src.split(' ').map(x => { const s = p, e = p + x.length; p = e + 1; return `<button class="tk" data-g="${s < ge && e > gs ? 1 : 0}">${esc(curly(x))}</button>` }).join(' ')}</p><p class="ja">${i.ja}</p>`; this.foot.innerHTML = this.tools(); this.wire();
    $('.sent', this.body).onclick = e => { const b = e.target.closest('.tk'); if (!b || this.done || this.found) return; if (b.dataset.g === '1') { this.found = 1; $$('.tk[data-g="1"]', this.body).forEach(x => { x.classList.add('bad'); strike(x) }); Fx.strike(); this.fixOpts(i) } else { this.tries++; b.animate([{ transform: 'none' }, { transform: 'translateX(-5px)' }, { transform: 'translateX(5px)' }, { transform: 'none' }], { duration: 220 }); b.classList.add('fine'); if (this.tries > 1) { this.done = true; this.answer(false, w) } else toast('そこは合っています。もう1か所だけ探せます') } }; this.found = 0
  }
  fixOpts(i) { const o = shuffle([i.right, i.wrong.find(x => x !== this.bad)]); this.foot.innerHTML = `<p class="ask">なんと直す？</p><div class="opts">${o.map((x, n) => `<button class="opt" data-o="${esc(x)}" lang="${i.lang}"><kbd>${n + 1}</kbd>${esc(curly(x))}</button>`).join('')}</div>` + this.tools(); this.wire(); this.onOpt = b => { if (this.done) return; this.done = true; this.answer(b.dataset.o === i.right, b.dataset.o) } }

  q_order(i) {
    const w = i.full.split(' '); this.seq = []; let sh = shuffle(w.map((x, n) => [x, n])); if (sh.every((x, n) => x[1] === n)) sh = sh.reverse();
    this.body.innerHTML = `<p class="ja lead">${i.ja}</p><div class="ol" lang="${i.lang}"></div>`; this.foot.innerHTML = `<div class="tiles" lang="${i.lang}">${sh.map(([x, n]) => `<button class="tile" data-n="${n}">${esc(curly(x))}</button>`).join('')}</div>` + this.tools(`<button class="rb" data-a="undo" aria-label="1つ戻す">${ic('undo-2')}</button>`); this.wire(); const ol = $('.ol', this.body);
    const put = async b => { if (this.done || b.classList.contains('gone')) return; b.classList.add('gone'); const t = el(`<button class="tile put">${b.innerHTML}</button>`); ol.append(t); t.style.opacity = 0; this.seq.push([b, t]); Fx.key(); await fly(b, t, b.textContent, 'til'); t.style.opacity = ''; t.onclick = () => this.pull(t); if (this.seq.length === w.length && !this.done && ol.children.length === w.length) { this.done = true; await wait(160); const said = this.seq.map(x => w[+x[0].dataset.n]).join(' '); this.answer(plain(said) === plain(i.full), said) } };
    $('.tiles', this.foot).onclick = e => { const b = e.target.closest('.tile'); if (b) put(b) }
  }
  pull(t) { if (this.done) return; const k = this.seq.findIndex(x => x[1] === t); if (k < 0) return; this.seq[k][0].classList.remove('gone'); t.remove(); this.seq.splice(k, 1) }
  undo() { if (this.seq && this.seq.length) this.pull(this.seq[this.seq.length - 1][1]) }

  q_lc(i) {
    const c = i.c; this.card.classList.add('film'); this.body.innerHTML = `<div class="clip" style="--f:${focus(c.img)}"><div class="cam" style="transform-origin:${focus(c.img)}">${living(c.img, { full: 1 })}</div><button class="ear" data-ear aria-label="もう一度聞く">${ic('volume-2')}<span class="wv"><i></i><i></i><i></i><i></i><i></i></span></button></div><p class="ja">${c.ja}</p><p class="qq">${c.q}</p>`; wake(this.body);
    if (!calm) $('.cam', this.body).animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }], { duration: 12000, fill: 'forwards', easing: 'ease-in-out' }); const o = shuffle(c.opts.map((x, n) => [x, n]));
    this.foot.innerHTML = `<div class="opts">${o.map(([x, n], k) => `<button class="opt ja" data-o="${n}"><kbd>${k + 1}</kbd>${esc(x)}</button>`).join('')}</div>` + this.tools(); this.wire(); const play = async () => { const b = $('[data-ear]', this.body); b.classList.add('on'); for (let k = 0; k < c.lines.length; k++) { if (this.i !== i || !(await say(c.id + '_' + k, c.lines[k].en))) break; await wait(260) } b.classList.remove('on') }; this.replay = play; $('[data-ear]', this.body).onclick = play; setTimeout(() => this.i === i && play(), 420);
    this.onOpt = b => { if (this.done) return; this.done = true; b.classList.add(+b.dataset.o === c.ok ? 'ok' : 'ko'); this.answer(+b.dataset.o === c.ok, b.textContent) }
  }

  // the microphone takes the middle of the bottom row
  mouth(take, o = {}) { const t = this.turn = turnBar({ open: false, typing: false, mute: () => this.silent(), back: { scr: 'drill', arg: { skill: this.o.skill || null, start: 1 } }, judge: take, onDone: () => { }, ...o }); t.classList.add('row'); $('.tkr', t).firstElementChild.replaceWith(el(`<div class="tl"><button class="rb" data-a="quit" aria-label="やめる">${ic('x')}</button><button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button></div>`)); $('.tkr', t).lastElementChild.replaceWith(el(`<div class="tl r">${o.extra || ''}<button class="txt" data-a="skip">わからない</button></div>`)); this.foot.append(t); this.wire(); return t }
  earBtn(cls = '') { return `<button class="ear ${cls}" data-ear aria-label="もう一度聞く">${ic('volume-2')}<span class="wv"><i></i><i></i><i></i><i></i><i></i></span></button>` }
  // plays the sentence, then gives her the floor
  async first(i, then) { await wait(420); if (this.i !== i || this.done) return; const ok = await this.hear(); if (this.i === i && !this.done && then && ok !== false) { await wait(160); this.i === i && !this.done && then() } }

  q_hop(i) { this.body.innerHTML = this.earBtn() + blank(i) + `<p class="ja">${i.ja}</p>`; $('[data-ear]', this.body).onclick = () => this.hear(); this.optRow(i); this.first(i) }
  optRow(i, tools) { const o = this.list = shuffle([i.right, ...i.wrong]); this.foot.innerHTML = `<div class="opts">${o.map((x, n) => `<button class="opt" data-o="${esc(x)}" lang="${i.lang}"><i class="fil"></i><kbd>${n + 1}</kbd>${x ? esc(curly(x)) : '<em lang="ja">（なし）</em>'}</button>`).join('')}</div>` + (tools === false ? '' : this.tools(`<button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button>`)); this.wire(); this.onOpt = b => this.drop(b, i) }
  // the chosen words fly into the gap
  async drop(b, i) { if (this.done) return; this.done = true; this.turn && this.turn.pause(); const v = b.dataset.o, g = $('[data-gap]', this.body); $$('.opt', this.foot).forEach(x => x.disabled = true); b.style.visibility = 'hidden'; g.innerHTML = v ? `<span class="in">${esc(curly(v))}</span>` : '&nbsp;'; g.classList.remove('mt'); const inn = $('.in', g); if (inn) { inn.style.opacity = 0; await fly(b, inn, curly(v)); inn.style.opacity = 1 } this.answer(v === i.right, v) }
  fill(list, alts) { const b = Ear.best(list, alts), o = $$('.opt', this.foot); o.forEach((x, n) => { const f = $('.fil', x); if (f) f.style.transform = `scaleX(${n === b.i ? Math.min(1, b.s).toFixed(2) : 0})` }); return b }

  // she says the whole sentence, with the right words in the gap
  q_say(i) {
    this.body.innerHTML = blank(i) + `<p class="ja">${i.ja}</p>`; this.optRow(i, false); const full = this.list.map(x => (i.pre + x + i.post).replace(/ {2,}/g, ' '));
    const t = this.mouth((x, a, end) => { const b = this.fill(full, a); if (!end) return b.s > .97; if (b.s < .5) return false; this.heard = b.said; const own = this.list.map((w, n) => Ear.align(full[n], b.said).score + Ear.align(w, b.said).score * .5), top = Math.max(...own), n = own[this.list.indexOf(i.right)] >= top - .02 ? this.list.indexOf(i.right) : own.indexOf(top); this.drop($$('.opt', this.foot)[n], i); return true }); $('[data-a=slow]', t).hidden = true; setTimeout(() => this.i === i && !this.done && t.open(), 900)
  }
  // she repeats what she hears; each word lights up when it is heard
  q_echo(i) {
    this.body.innerHTML = this.earBtn(); const p = sentence(i, { gap: false }); p.classList.add('echo'); this.body.append(p, el(`<p class="ja">${i.ja}</p>`)); $('[data-ear]', this.body).onclick = () => { t.pause(); this.hear().then(() => this.i === i && !this.done && t.open()) };
    const M = Ear.memo([i.full]), t = this.mouth((x, a, end) => { const b = M.hear(a, end); lightSaid(p, i.full, b.said || x, end); keepLit(p, b.now); if (!end) return b.s > .97; this.heard = b.said || x; if (b.s >= .72) { Fx.pencil(); setTimeout(() => this.i === i && this.answer(true, x), 420); this.done = true; return true } if (++this.tries > 1) { this.done = true; this.answer(false, x); return true } t.say('うすい言葉を、もう一度。'); setTimeout(() => { if (this.i !== i || this.done) return; this.hear().then(() => { if (this.i === i && !this.done) { $$('.w', p).forEach(w => w.classList.remove('miss')); t.open() } }) }, 900); return true }); this.first(i, () => t.open())
  }
  // she sees the Japanese and says it; every word she finds appears in its place
  q_out(i) {
    this.body.innerHTML = `<p class="ja lead">${i.ja}</p>`; const p = sentence(i, { gap: false }), W = [...p.querySelectorAll('.w')], hit = new Set(); p.classList.add('veil'); this.body.append(p); const n = W.length; const show = (x, a) => { const b = Ear.best([i.full], a), r = Ear.align(i.full, b.said || x); r.ok.forEach((k, j) => { if (k && !hit.has(j)) { hit.add(j); W[j].classList.add('hit'); Fx.key() } }); return b };
    const done = ok => { this.done = true; setTimeout(() => this.i === i && this.answer(ok, this.heard), ok ? 480 : 60) };
    const t = this.mouth((x, a, end) => { const b = show(x, a), all = hit.size / n; if (!end) return all === 1; this.heard = b.said || x; if (all >= .84) { W.forEach(w => w.classList.add('hit')); done(true); return true } this.tries++; if (AI.fn && this.tries === 1 && b.s < .7 && x.split(' ').length > 2) { t.say('……'); this.other(i, x).then(r => { if (this.i !== i || this.done) return; if (r) { this.soft = r; done(true) } else { t.say(hit.size ? '残りの言葉も、言ってみましょう。' : 'もう一度どうぞ。'); setTimeout(() => this.i === i && !this.done && t.open(), 500) } }); return true } if (this.tries > 2) { done(false); return true } t.say(hit.size ? '残りの言葉も、言ってみましょう。' : 'もう一度どうぞ。'); setTimeout(() => this.i === i && !this.done && t.open(), 900); return true }, { extra: `<button class="rb" data-a="peek" aria-label="ヒント">${ic('lightbulb')}</button>` });
    this.peek = () => { const j = W.findIndex((w, k) => !hit.has(k) && !w.classList.contains('half')); if (j >= 0) { W[j].classList.add('half'); Fx.key() } }; $('[data-a=slow]', t).hidden = true; setTimeout(() => this.i === i && !this.done && t.open(), 900)
  }
  // another way of saying it can be right, too
  async other(i, said) { const o = {}; try { await AI.lines(`${learner()}\nShe had to say this in ${LN()}: "${i.ja}" (model: "${i.full}"). Speech recognition heard: "${said}".\nok: yes only if what she said is correct, natural ${LN()} with the same meaning, otherwise no\nwhy: one short sentence in Japanese, です・ます調, about her version`, (k, v) => o[k] = v) } catch (e) { } return /^yes/i.test(o.ok || '') ? 'この言い方でも通じます。' + (o.why || '') : null }

  // somebody talks to her: she says one of four answers, or touches it
  q_rep(i) {
    const r = i.r, o = this.list = shuffle([r.right, ...r.wrong]); this.card.classList.add('film'); this.body.innerHTML = `<div class="clip" style="--f:${focus(r.img)}">${''}</div>`; const c = $('.clip', this.body), f = this.fc = face(r.img); f.still = 1; c.append(f, el(this.earBtn())); f.enter(330); $('[data-ear]', c).onclick = () => { t.pause(); this.hear().then(() => this.i === i && !this.done && t.open()) };
    this.foot.innerHTML = `<div class="opts four">${o.map((x, n) => `<button class="opt" data-o="${n}" lang="${i.lang}"><i class="fil"></i><kbd>${n + 1}</kbd><span>${esc(curly(x[0]))}</span></button>`).join('')}</div>`; const L4 = o.map(x => x[0]);
    this.onOpt = b => { if (this.done) return; this.done = true; const x = o[+b.dataset.o], ok = x === r.right; b.classList.add(ok ? 'ok' : 'ko'); this.answer(ok, x[0]) };
    const t = this.mouth((x, a, end) => { const b = this.fill(L4, a); if (!end) return b.s > .96; if (b.s < .5) return false; this.heard = b.said; this.onOpt($$('.opt', this.foot)[b.i]); return true }); this.first(i, () => t.open())
  }
  q_pic(i) { const r = i.r, o = shuffle([r.ok, ...r.no]); this.card.classList.add('pics'); this.body.innerHTML = `<div class="g4">${o.map(id => `<button class="pc" data-p="${id}" style="--f:${focus(id)}">${living(id)}</button>`).join('')}</div>`; if (!calm) $$('.pc', this.body).forEach((b, n) => b.animate([{ transform: `translateY(40px) rotate(${n % 2 ? 6 : -6}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, delay: 180 + n * 70, easing: 'cubic-bezier(.25,.65,.25,1)', fill: 'backwards' })); this.foot.innerHTML = `<div class="mid">${this.earBtn('m0')}</div>` + this.tools(`<button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button>`); this.wire(); $('[data-ear]', this.foot).onclick = () => this.hear(); this.body.onclick = e => { const b = e.target.closest('[data-p]'); if (!b || this.done) return; this.done = true; this.answer(b.dataset.p === r.ok, '') }; this.first(i) }
  // she puts what she is asked for in the bag
  q_grab(i) {
    const g = i.g, bag = this.bag = new Bag('bag'); this.body.innerHTML = this.earBtn('m0'); this.card.classList.add('gr'); $('[data-ear]', this.body).onclick = () => this.hear(); this.body.append(bag.e); bag.e.onclick = () => undo();
    this.foot.innerHTML = `<div></div><div class="tools"><button class="rb" data-a="quit" aria-label="やめる">${ic('x')}</button><button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button><button class="rb" data-a="undo" aria-label="1つ戻す">${ic('undo-2')}</button><button class="txt" data-a="skip">わからない</button><button class="btn sm" data-a="bag" disabled>これでいい</button></div>`; const ok = $('[data-a=bag]', this.foot); this.seq = null; let n = 0;
    const tb = this.tb = new Table(this.foot.firstElementChild, shuffle(g.on), o => { if (this.done) return false; n++; ok.disabled = false; const m = bag.mouth(); tb.fly(o, { x: m.x, y: m.y, w: m.w }).then(() => this.i === i && bag.put(o)); Fx.card(); this.took = [...(this.took || []), o]; return true }); this.took = [];
    const undo = () => { if (this.done || !this.took.length) return; const o = this.took.pop(); setTimeout(() => { bag.out(o); tb.back(o) }, 60); ok.disabled = !this.took.length }; this.undoBag = undo; this.wire(); this.first(i)
  }
  // she hears the way, and touches the right door on the map; one mistake is allowed
  q_map(i) {
    const w = i.w; let miss = 0; this.card.classList.add('mp'); this.body.innerHTML = '<div class="pbox"></div>'; this.foot.innerHTML = `<div class="mid">${this.earBtn('m0')}</div>` + this.tools(`<button class="rb" data-a="slow" aria-label="ゆっくり聞く">${ic('snail')}</button>`); this.wire(); $('[data-ear]', this.foot).onclick = () => this.hear(); this.walked = 0;
    const pl = this.pl = new Plan($('.pbox', this.body), w.signs, at => { if (this.done) return; if (at === w.at) { this.done = true; this.walked = 1; Snd.stop(); Fx.card(); if (miss) this.soft = '2回目で、着きました。'; pl.walk(at).then(() => this.i === i && this.answer(true, '')); return true } if (++miss > 1) { this.done = true; Snd.stop(); setTimeout(() => this.i === i && this.answer(false, ''), 900) } else setTimeout(() => this.i === i && !this.done && this.hear(true), 800); return false }); this.first(i)
  }
  bagIn() { if (this.done || !this.took.length) return; this.done = true; this.tb.lock = true; const g = this.i.g, t = this.took, ok = t.length === g.ok.length && g.ok.every(o => t.includes(o)); this.answer(ok, t.map(o => named(o)).join(', ')) }

  /* ---------- after her answer ---------- */
  async answer(ok, said, j) {
    this.done = true; this.turn && this.turn.close(); const i = this.i, f = this.f, l0 = L().lv; this.score(ok); this.n++; this.log.push({ i, ok, said }); if (ok) { this.ok++; this.row++ } else this.row = 0; const t = $$('.ticks i', this.root)[this.n - 1]; if (t) t.className = ok ? 'ok' : 'ko'; const run = $('.run', this.root); run.textContent = this.row > 2 ? `${this.row}問連続` : ''; if (this.row > 2 && !calm) run.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], { duration: 300 });
    const c = i.t === 'listen' ? i.c : null, line = this['a_' + (i.t || 'bank')](ok, said || '', f); if (!i.t) stickers(this.card, i.full, i.lang); ok ? Fx.pencil() : Fx.strike(); this.onOpt = null;
    const why = c ? c.note : (j === 'spell' ? 'あと1文字でした。つづりを見くらべてみましょう。' : '') + (this.soft || '') + (this.f === 'order' && !ok && said ? '置き場所がちがう言葉：' + Point.moved(said, i).map(w => curly(w.replace(/[.!?…,]+$/, ''))).join('、') : i.why || ''); this.soft = ''; const lvl = L().lv, up = lvText(lvl) !== lvText(l0);
    this.foot.className = 'foot after ' + (ok ? 'ok' : 'ko'); this.foot.innerHTML = `<div class="ver"><b>${ok ? pickOne(['正解', '正解', 'そのとおり']) : j === 'spell' ? 'おしい' : '正しくは、こう'}</b>${up ? `<span class="lup">レベル ${lvText(lvl)}</span>` : ''}</div>${c && c.sound ? `<p class="snd" lang="${S.lang}">${esc(c.sound)}</p>` : ''}<p class="why">${rich(why)}</p><div class="acts"><button class="rb" data-b="quit" aria-label="やめる">${ic('x')}</button><button class="rb" data-b="play" aria-label="もう一度聞く">${ic('volume-2')}</button><button class="rb" data-b="keep" aria-label="単語帳に入れる">${ic('star')}</button><button class="rb" data-b="ask" aria-label="これについて質問する">${ic('message-circle-question-mark')}</button><button class="btn next">${this.n >= this.max ? '結果を見る' : '次へ'}${ic('arrow-right')}</button></div>`; if (!ok) { const b = Point.btn(i, this.f, said); b && $('.acts', this.foot).before(b) } paintLevels(); this.gauge();
    const play = () => c ? this.replay && this.replay2(c) : say(i.t === 'rep' ? i.id + 'r' : aud(i), i.full, { onWord: n => line && line.light && line.light(n) }); this.foot.onclick = e => {
      if (e.target.closest('.next')) { Mic.cut(); return this.next() } const b = (e.target.closest('[data-b]') || {}).dataset; if (!b) return; if (b.b === 'quit') this.quit(); if (b.b === 'play') { Mic.cut(); play() } if (b.b === 'ask') askSheet({ about: i.t === 'rep' ? i.r.en + ' / ' + i.full : i.full || c.lines.map(x => x.en).join(' '), ja: i.ja || c.ja, said: ok ? '' : said, right: i.right || (i.t === 'rep' ? i.full : undefined) });
      if (b.b === 'keep') { if (c) c.keep.forEach((k, n) => addCard({ en: k.en, ja: k.ja, ex: [[k.ex, k.exja]], src: 'listen', a: k.a }, n > 0)); else keepFrom(i); e.target.closest('.rb').classList.add('on') }
    }; $('.next', this.foot).focus({ preventScroll: true }); if (!c) setTimeout(() => { if (this.i === i && this.done) play() }, 260)
  }
  chip(p, target) { return sayChip(p, target, { scr: 'drill' }) }
  heardBox(ok) { return this.heard && !ok ? el(`<p class="hrd">聞こえた言葉<span lang="${S.lang}">${esc(curly(this.heard))}</span></p>`) : el('<span hidden></span>') }
  a_listen() { const c = this.i.c; $('.body', this.card).append(el(`<div class="lines">${c.lines.map((x, k) => `<div class="ln" data-k="${k}"></div>`).join('')}</div>`)); $$('.ln', this.card).forEach((d, k) => { const p = subLine(c.lines[k].en); d.append(p, el(`<p class="ja">${c.lines[k].ja}</p>`)); d.onclick = e => { if (!e.target.closest('.w,.sayit')) say(c.id + '_' + k, c.lines[k].en, { onWord: p.light }) }; if (k === c.lines.length - 1) d.append(this.chip(p, c.lines[k].en)) }); $('.qq', this.card).remove() }
  a_rep(ok, said) {
    const i = this.i, r = i.r, d = el(`<div class="lines rp"><div class="ln q"></div>${!ok && said ? `<p class="yours" lang="${i.lang}">${esc(curly(said))}</p>` : ''}<div class="ln a"></div></div>`), q = subLine(r.en), a = subLine(i.full); $('.q', d).append(q, el(`<p class="ja">${r.ja}</p>`)); $('.a', d).append(a, el(`<p class="ja">${i.ja}</p>`), this.chip(a, i.full)); $('.q', d).onclick = e => { if (!e.target.closest('.w')) say(i.id, r.en, { onWord: q.light, who: r.v.toLowerCase() }) }; $('.body', this.card).append(d); return a
  }
  a_pic(ok) { const i = this.i, r = i.r, p = subLine(i.full); $$('.pc', this.body).forEach(b => { if (b.dataset.p === r.ok) ring(b); else b.classList.add('dim') }); const d = el('<div class="cap"></div>'); d.append(p, el(`<p class="ja">${i.ja}</p>`), this.chip(p, i.full)); this.body.append(d); return p }
  a_map() { const i = this.i, p = subLine(i.full), d = el('<div class="cap"></div>'); if (!this.walked) { this.walked = 1; this.pl.walk(i.w.at) } this.card.classList.add('got'); d.append(p, el(`<p class="ja">${i.ja}</p>`), this.chip(p, i.full)); this.body.append(d); return p }
  a_grab(ok) {
    const i = this.i, g = i.g, took = this.took || [], p = subLine(i.full); this.card.classList.remove('gr'); const d = el(`<div class="gres"></div>`), row = el(`<div class="gobs">${g.on.map(o => `<button class="gob ${g.ok.includes(o) ? 'is' : took.includes(o) ? 'not' : 'dim'}" data-n="${o}"><i class="gi">${thing(o)}</i><span lang="${S.lang}">${esc(curly(named(o)))}</span></button>`).join('')}</div>`); d.append(p, el(`<p class="ja">${i.ja}</p>`), row, this.chip(p, i.full)); this.body.replaceChildren(d); $$('.gob', row).forEach(b => { const q = $('.gi', b); if (g.ok.includes(b.dataset.n)) ring(q); else if (took.includes(b.dataset.n)) strike(q); b.onclick = () => sayName(b.dataset.n) }); return p
  }
  a_bank(ok, said, f) {
    const i = this.i, line = sentence(i), old = $('.sent,.ol', this.body), ja = $('.ja.lead', this.body); old.replaceWith(line); if (ja) line.after(ja); const g = $$('.g', line), spoken = FMT[f][2] === 'say' && f !== 'say';
    if (spoken) { const h = Ear.align(i.full, this.heard || ''); if (!ok) $$('.w', line).forEach((w, k) => h.ok[k] === false && w.classList.add('miss')); g.forEach(q => q.classList.add(ok ? 'fine' : 'soft')) }
    else if (f !== 'order') { if (ok) { const last = g[g.length - 1]; if (g.length === 1) ring(g[0]); else if (g.length) { const s = el('<span class="grp"></span>'); const a = g[0].parentNode, z = last.parentNode; a.before(s); let n = a; while (n) { const nx = n.nextSibling; s.append(n); if (n === z) break; n = nx } ring(s) } } else if (said && plain(said) !== plain(i.right)) { const a = g.length ? g[0].parentNode : line.children[Math.min(line.children.length - 1, i.pre.split(' ').length - 1)]; const x = el(`<span class="was">${esc(curly(f === 'fix' && !this.found ? this.bad : said))}</span>`); a.before(x, ' '); strike(x); g.forEach(q => q.classList.add('red')) } else g.forEach(q => q.classList.add('red')) }
    else { g.forEach(q => q.classList.add(ok ? 'fine' : 'soft')); if (!ok && said) $('.body', this.card).append(Point.mine(i, 'order', said)) }
    $('.vb', this.card)?.remove(); $('.body', this.card).append(spoken ? this.heardBox(ok) : '', this.chip(line, i.full)); return line
  }
  async replay2(c) { for (let k = 0; k < c.lines.length; k++) { const p = $$('.ln p.en', this.card)[k]; if (!(await say(c.id + '_' + k, c.lines[k].en, { onWord: p && p.light }))) return } }
  score(ok) {
    const i = this.i, o = L(), k = i.t === 'listen' ? 'ear' : i.k, r = skOf(k), d = i.d + FMT[this.f][0], E = 1 / (1 + Math.exp(-(r - d) * 2.2 - 1.1)), n = o.n, K = (n < 25 ? .16 : n < 80 ? .1 : .07) * (!ok && this.heard ? .6 : 1); o.n++;
    if (!this.again) { const s = K * (this.o.les ? .35 : 1) * ((ok ? 1 : 0) - E); if (k !== 'mine') o.sk[k] = clamp(r + s * 1.6, 1, 5); o.lv = clamp(o.lv + s * .8, 1, 5) } o.seen[i.id] = Date.now(); Jour.ans('d:' + (this.of || i.id), ok); countDay('q'); if (ok) countDay('ok');
    if (i.t !== 'listen' && !i.card) { const id = this.of || i.id, m = o.miss[id]; if (!ok) { Jour.note('x', id); o.miss[id] = { n: 0, due: Date.now() + DAY * .8 }; if (this.max - this.n > 3 && (this.bk = (this.bk || 0) + 1) < 3) this.back.push({ i, f: this.f, in: 3 }) } else if (m && !this.again) { m.n++; if (m.n > 1) delete o.miss[id]; else m.due = Date.now() + 4 * DAY } }
    if (i.card && o.cards[i.card]) grade(o.cards[i.card], ok ? (this.again ? 1 : 2) : 0); save()
  }
  quit() { if (this.n === 0) return this.leave(); this.end() }
  leave() { removeEventListener('keydown', this.key); this.turn && this.turn.close(); Mic.cut(); Snd.stop(); Nav.deep(false); this.o.onEnd && this.o.onEnd(this) }
  end() {
    if (this.o.les) Less.keep(this.o.les, this.ok, Math.max(this.log.length, this.o.items.length)); removeEventListener('keydown', this.key); this.turn && this.turn.close(); Mic.cut(); Snd.stop(); const w = this.log.filter(x => !x.ok), seen = new Set(), bad = w.filter(x => !seen.has(x.i.id) && seen.add(x.i.id)), full = this.ok === this.log.length && this.log.length > 4, d = Math.round((L().lv - this.l0) * 10) / 10;
    this.root.innerHTML = `<div class="round res"><div class="deck"><article class="card"><p class="score"><b>${this.ok}</b><span>/ ${this.log.length}</span>${full ? HANA : ''}</p><p class="lvr">レベル <b>${lvText(L().lv)}</b>${lvText(L().lv) !== lvText(this.l0) ? `<span class="${d > 0 ? 'up' : ''}">${d > 0 ? '+' : ''}${d.toFixed(1)}</span>` : ''}</p>${bad.length ? `<h3>もう一度見ておく</h3><ul class="bads">${bad.map((x, n) => `<li><button data-p="${n}" aria-label="聞く">${ic('volume-2')}</button><div><p lang="${S.lang}">${esc(curly(x.i.full || x.i.c.lines[0].en))}</p><p class="ja">${x.i.ja || x.i.c.ja}</p></div></li>`).join('')}</ul>` : `<p class="mut">${full ? '全問正解。次は、少しだけむずかしくなります。' : ''}</p>`}</article></div><div class="foot"><div class="acts"><button class="btn line" data-a="end">終わる</button><button class="btn next" data-a="more">${this.o.les ? 'もう一度' : this.o.items ? 'ほかの練習をする' : 'もう10問'}${ic('arrow-right')}</button></div></div></div>`;
    if (!calm) $('.card', this.root).animate([{ transform: 'translateY(40px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 380, easing: 'cubic-bezier(.2,.8,.25,1)' });
    this.root.onclick = e => { const p = e.target.closest('[data-p]'); if (p) { const x = bad[+p.dataset.p].i; return void say(x.t === 'listen' ? x.id + '_0' : aud(x), x.full || x.c.lines[0].en) } const a = (e.target.closest('[data-a]') || {}).dataset; if (!a || (a.a !== 'end' && a.a !== 'more')) return; this.root.onclick = null; if (a.a === 'end') this.leave(); if (a.a === 'more') Drill.start(this.o.les ? { ...this.o, items: shuffle(this.o.items), host: this.root } : { skill: this.o.items ? null : this.o.skill, host: this.root, onEnd: this.o.onEnd }) }; L().best = Math.max(L().best, this.ok); save(); if (!this.o.items) topUp(this.o.skill)
  }
}
const HANA = `<svg class="hana" viewBox="0 0 100 100" aria-label="はなまる"><path pathLength="1" d="M52 50c-3-6-12-3-11 5 1 9 15 10 20 2 6-11-4-23-17-21-16 2-22 20-13 32 10 13 32 11 40-3 9-16 0-36-17-41"/><path pathLength="1" d="M54 24c4-14 22-12 21 3 14-5 23 10 12 19 13 6 9 24-6 22 3 15-15 21-22 9-8 13-27 6-23-9-15 3-22-14-10-22-12-8-4-25 10-20-1-15 15-18 18-2"/></svg>`;
const earItems = () => [...(S.lang === 'en' ? LISTEN : LISTEN_FR).map((c, n) => [c, c.d || 2 + n * .06]), ...SCENES[S.lang].map(s => [s.c = s.c || { ...s, lines: s.lines.map(l => ({ who: l[0], en: l[1], ja: l[2] })) }, s.d])].map(([c, d]) => ({ t: 'listen', id: c.id, c, k: 'ear', d, full: '' }));
function keepFrom(i) { const c = i.card && L().cards[i.card]; if (c) return toast('もう単語帳にあります'); addCard({ en: i.right && i.right.length > 3 && (i.k === 'phr' || i.k === 'word' || i.k === 'vie') ? i.right : i.full.replace(/[.]$/, ''), ja: i.ja, ex: [[i.full, i.ja]], a: i.t === 'rep' ? Snd.has(i.id + 'r') ? i.id + 'r' : null : Snd.has(i.id) ? i.id : null, feel: i.why, src: 'drill' }) }

/* fresh sentences written by Claude at her level, checked against the format before they are used */
let topping = false;
async function makeItems({ skill, word, n = 6 }) {
  const sk = DRILL[S.lang].skills, ks = skill && sk[skill] ? [skill] : Object.keys(sk), lv = lvText(skill && sk[skill] ? skOf(skill) : L().lv), out = [], ex = shuffle(Bank.all().filter(i => (!skill || i.k === skill) && !i.gen)).slice(0, 4).map(i => { const r = DRILL[S.lang].raw.trim().split('\n')[+i.id.slice(2)]; return r }).filter(Boolean).join('\n');
  await AI.lines(`${learner()}\nWrite ${n} new ${LN()} exercise sentences for her${word ? ` around the word or expression "${word}". The first two use it. The others teach words that go with it, in the same situation` : ''}. Themes allowed: ${ks.map(k => k + ' = ' + sk[k]).join(', ')}. Difficulty between ${(+lv - .1).toFixed(1)} and ${(+lv + .4).toFixed(1)}.\nOne exercise per line, exactly this format, nothing else:\nitem: theme|difficulty|Sentence with {correct answer/wrong answer/wrong answer:base verb}|Japanese translation|short explanation in Japanese\nThe part ":base verb" only when the gap is a conjugated verb. Exactly three options, all different, none containing "/" . Only one option may be possible in the sentence: check that both wrong ones are truly wrong, not just less common. Everyday adult situations, natural spoken ${LN()}, 4 to 12 words, varied. The explanation says why the right one is right and why the tempting wrong one is not, です・ます調, under 60 characters.\nExamples of the format and tone:\n${ex}`, (k, v) => { const l = k === 'item' ? v : v.includes('{') ? v : ''; const i = l && Bank.parse(l, 'g' + Date.now().toString(36) + out.length, S.lang); if (i && sk[i.k] === undefined) i.k = ks[0]; if (i) out.push({ id: i.id, l: l.split('|').map((x, n) => n === 0 ? i.k : x).join('|') }) }); return out
}
async function topUp(skill) {
  if (topping || !AI.fn || skill === 'mine' || skill === 'miss' || skill === 'write') return; const seen = L().seen, lang = S.lang, old = i => !(seen[i.id] > Date.now() - 6 * DAY); const few = (list, k, n) => list.filter(i => old(i) && Math.abs(i.d - skOf(k)) < .6).length < n;
  topping = true; try {
    if ((!skill || skill === 'speak') && few(repItems(), 'speak', 7)) { const g = await makeReplies(6); S[lang].gr = (S[lang].gr || []).concat(g).slice(-40); save() }
    else if ((!skill || skill === 'grab' || skill === 'ear') && few(grabItems(), 'ear', 7)) { const g = await makeGrab(6); S[lang].gg = (S[lang].gg || []).concat(g).slice(-40); save() }
    else if (!skill || DRILL[lang].skills[skill]) { const r = skill ? skOf(skill) : L().lv, fresh = Bank.all().filter(i => (!skill || i.k === skill) && old(i) && Math.abs(i.d - r) < .6).length; if (fresh <= (skill ? 5 : 12)) { const g = await makeItems({ skill, n: 8 }); if (g.length) { S[lang].gen = S[lang].gen.concat(g).slice(-140); save() } } }
  } catch (e) { } topping = false
}
const CAST = { f: ['t_nora', 's_june', 'f_bakery', 'f_doctor', 'x_studio', 'x_train', 's_ruth'], m: ['s_stoop', 's_roof', 'x_party', 'f_vet', 'f_market', 't_antoine', 'x_hotel', 's_victor', 'f_stairs'] };
// new exchanges at her level, written by Claude and spoken by the voice of the device
async function makeReplies(n) {
  const out = [], lv = lvText(skOf('speak')), ex = shuffle(REP[S.lang]).slice(0, 2).map(r => 'item: ' + [r.d, r.v.toLowerCase(), r.en, r.ja, ...r.right, ...r.wrong.flat(), r.why].join(' | ')).join('\n');
  await AI.lines(`${learner()}\nWrite ${n} new listening-and-answering exercises in ${LN()}. Somebody says one short thing to her in an everyday adult situation${S.lang === 'fr' ? ' in France' : ''}. She has four ways to answer: one fits, the three others are correct sentences that a learner would pick if she misheard or misunderstood a word (similar sounds, a different meaning of a word, the wrong tense, when instead of where). Difficulty around ${lv}. Each on one line, exactly these fields separated by " | ", nothing else:\nitem: difficulty | f or m (who speaks) | what is said | Japanese | the right answer | Japanese | wrong 1 | Japanese | wrong 2 | Japanese | wrong 3 | Japanese | why, in Japanese, です・ます調, under 60 characters: the word that decides\nAnswers have 2 to 9 words. Exactly one may fit.\nExamples:\n${ex}`, (k, v) => { const a = (k === 'item' ? v : '').split('|').map(x => x.trim()); if (a.length !== 13 || a.some(x => !x) || !(+a[0] > 0) || new Set([a[4], a[6], a[8], a[10]]).size < 4) return; const w = /^m/i.test(a[1]) ? 'm' : 'f'; out.push({ id: 'gr' + Date.now().toString(36) + out.length, d: +a[0], v: w, img: pickOne(CAST[w]), en: a[2], ja: a[3], right: [a[4], a[5]], wrong: [[a[6], a[7]], [a[8], a[9]], [a[10], a[11]]], why: a[12] }) }); return out
}
async function makeGrab(n) {
  const out = [], lv = lvText(skOf('ear')), k = S.lang === 'en' ? 0 : 1, list = Object.entries(NAMES).filter(([o]) => !['bag', 'door', 'train'].includes(o)).map(([o, v]) => `${o} (${v[k]})`).join(', '), ex = shuffle(GRAB[S.lang]).slice(0, 3).map(g => 'item: ' + [g.d, g.who, g.en, g.ja, g.on.join(','), g.ok.join(','), g.why].join(' | ')).join('\n');
  await AI.lines(`${learner()}\nPaper objects lie on a table. A voice says one to three short sentences in ${LN()}, and she has to put the right objects in a bag. The objects: ${list}.\nWrite ${n} new ones around level ${lv}. Several objects are named but only some are wanted: use corrections, exceptions, refusals, or a hint without naming the object. Dry humour is welcome. Exactly these fields separated by " | ", nothing else:\nitem: difficulty | f or m | what is said | Japanese | 3 to 5 object codes on the table, separated by commas | the code or codes to take | the point, in Japanese, です・ます調, under 60 characters\nExamples:\n${ex}`, (kk, v) => { const a = (kk === 'item' ? v : '').split('|').map(x => x.trim()); if (a.length !== 7 || a.some(x => !x) || !(+a[0] > 0)) return; const on = [...new Set(a[4].split(/\s*,\s*/))], ok = [...new Set(a[5].split(/\s*,\s*/))]; if (on.length < 3 || on.length > 6 || on.some(o => !OBJ[o]) || ok.some(o => !on.includes(o)) || ok.length === on.length) return; out.push({ id: 'gg' + Date.now().toString(36) + out.length, d: +a[0], who: /^m/i.test(a[1]) ? 'm' : 'f', en: a[2], ja: a[3], on, ok, why: a[6] }) }); return out
}

VIEWS.drill = (v, arg) => {
  v.classList.add('lit', 'duo'); const lobby = () => {
    const sk = DRILL[S.lang].skills, m = missDue().length, C = cardItems().length;
    v.innerHTML = `<aside class="pic" data-land><div class="cam" style="transform-origin:${focus('h_drill')}">${living('h_drill', { full: 1 })}</div></aside><section class="pan"><header class="hd"><h2>練習</h2><button class="lvb" data-a="lv"><span>レベル</span><b data-lv></b></button></header>
    <div class="thm" role="radiogroup" aria-label="テーマ"><button class="th all" role="radio" data-t="" aria-checked="true"><b>おまかせ</b><small>聞く・話す・選ぶ、10問</small></button>
    <button class="th two" role="radio" data-t="speak" aria-checked="false">${ic('mic')}<b>話す</b><small>${lvText(skOf('speak'))}</small></button><button class="th two" role="radio" data-t="ear" aria-checked="false">${ic('ear')}<b>聞く</b><small>${lvText(skOf('ear'))}</small></button>
    <button class="th grab" role="radio" data-t="grab" aria-checked="false"><span><b>聞いて、つかむ</b><em>頼まれたものだけ、バッグへ</em></span><i>${['lamp', 'key', 'croissant', 'letter'].map(o => thing(o)).join('')}</i></button>
    <button class="th grab walk" role="radio" data-t="map" aria-checked="false"><span><b>聞いて、歩く</b><em>道を聞いて、ドアを見つける</em></span><i>${['map', 'umbrella', 'door'].map(o => thing(o)).join('')}</i></button>
    ${m ? `<button class="th" role="radio" data-t="miss" aria-checked="false"><b>間違い直し</b><small>${m}問</small></button>` : ''}${C > 2 ? `<button class="th" role="radio" data-t="mine" aria-checked="false"><b>自分の単語</b><small>${C}語</small></button>` : ''}${Object.keys(sk).map(k => `<button class="th" role="radio" data-t="${k}" aria-checked="false"><b>${sk[k]}</b><small>${lvText(skOf(k))}</small></button>`).join('')}<button class="th" role="radio" data-t="write" aria-checked="false"><b>書く</b><small>${lvText(L().lv)}</small></button></div>
    <div class="go"><button class="btn big" data-a="go">はじめる${ic('arrow-right')}</button></div></section>`; paintLevels(); wake(v); let t = '';
    v.onclick = e => { const b = e.target.closest('.th'); if (b) { t = b.dataset.t; $$('.th', v).forEach(x => x.setAttribute('aria-checked', x === b)); return } const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'lv') levelSheet(); if (a.a === 'go') { if ((!t || t === 'speak') && Mic.can === 'ask' && !S.noask && !hush()) return micSheet(() => run({ skill: t || null }), { scr: 'drill', arg: { skill: t || null, start: 1 } }); run({ skill: t || null }) } }
  };
  const run = o => { v.onclick = null; Drill.start({ ...o, host: v, onEnd: () => { if (o.back) Nav.go(o.back); else lobby() } }) };
  v.leave = () => { if (Drill.cur) removeEventListener('keydown', Drill.cur.key); Nav.deep(false) };
  arg && (arg.items || arg.start || arg.skill) ? run(arg) : lobby()
};
// asked once, with a real touch, before the first round that needs her voice
function micSheet(go, back) { const w = sheet(`<h3>マイクを使います</h3><p>マイクは、押したときだけ開きます。話し終わったら、もう一度押すと送れます。聞こえた言葉が光ります。許可すると、ページが一度開き直ります。</p><div class="two"><button class="btn line" data-a="no">今は話せない</button><button class="btn" data-a="yes">${ic('mic')}使う</button></div>`); w.addEventListener('click', e => { const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'yes') { Mic.ask(back).then(() => { w.close(); go() }) } else { setHush(1); w.close(); go() } }) }
