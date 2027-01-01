// His voice: opening the microphone when it is his turn, and comparing what was heard with what was meant.

/* ---------- two sentences, compared by ear and not by spelling ---------- */
const Ear = {
  // Japanese is compared syllable by syllable: the phone cuts words where it likes, and hears no difference between ō and o
  near: { wa: 'ha', ha: 'wa', e: 'he', he: 'e', o: 'wo', ji: 'zi', zu: 'du', shi: 'si', chi: 'ti', tsu: 'tu', fu: 'hu' },
  same(a, b) { if (a === b) return 1; if (this.near[a] === b) return .9; const v = x => x.slice(-1), c = x => x.slice(0, -1); if (a.length > 1 && b.length > 1 && v(a) === v(b)) { const p = c(a) + c(b); if (/^(kg|gk|td|dt|sz|zs|bp|pb|hb|bh|rd|dr|shch|chsh|shj|jsh|chj|jch|nm|mn|rn|nr|tsz|ztss?|tss|sts|kyky|shsy)$/.test(p)) return .7 } return 0 },
  // the words of the target win over other ways of reading the same kanji
  heard(said, target) { const raw = Mic.raw && Mic.raw.get(said); if (!raw) return said; const W = jaW(target), ro = target.split(/\s+/), h = new Map(); if (W.length === ro.length) W.forEach((w, i) => { const a = w.replace(/[。、！？…「」]/g, ''), x = Fu.plain(a); if (x && Ja.J.test(x)) h.set(x, [ro[i].toLowerCase().replace(/[^a-zāīūēō'-]/g, ''), a]) }); return Ja.toRo(raw, h) },
  // for every word on screen: was it heard? and if not, what was heard in its place
  align(target, said) {
    const show = target.split(/\s+/), T = []; show.forEach((w, i) => Ja.mora(w).forEach(x => T.push([x, i]))); const H = Ja.mora(this.heard(said, target)), n = T.length, m = H.length, D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) { const s = this.same(T[i][0], H[j]); D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], s ? D[i + 1][j + 1] + s : 0) }
    const got = show.map(() => [0, 0]), at = Array(n).fill(-1); let i = 0, j = 0; while (i < n && j < m) { const s = this.same(T[i][0], H[j]); if (s && D[i][j] <= D[i + 1][j + 1] + s + 1e-4) { at[i] = j; i++; j++ } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++ }
    T.forEach(([, k], q) => { got[k][1]++; if (at[q] >= 0) got[k][0]++ }); const ok = got.map(g => g[1] ? g[0] / g[1] >= (g[1] < 3 ? .5 : .6) : null); const hits = at.filter(x => x >= 0).length;
    return { ok, score: n ? hits / n : 0, extra: m - hits, H }
  },
  score(target, said) { return Ear.align(target, said).score },
  // which of several sentences did he say?
  best(list, alts) { let b = { i: -1, s: 0 }; for (const said of alts.length ? alts : ['']) list.forEach((t, i) => { const a = Ear.align(t, said), s = a.score - Math.min(.35, a.extra / Math.max(6, Ja.mora(t).length) * .6); if (s > b.s) b = { i, s, said } }); return b }
};
// What was understood stays understood: between two tries at the same line, the words already heard are kept, so the rest is enough, and so is the whole line again.
// A name (Madame Renard…) is never what makes him fail: the phone writes names any way it likes.
Ear.memo = list => {
  const WEIGH = x => Ja.mora(x).length, NAMED = (b, x, first, p, n) => /^(san|sama|kun|chan|sensei)$/i.test((n || '').replace(/[^a-z]/gi, '')), COST = (a, t) => Math.min(.35, a.extra / Math.max(6, Ja.mora(t).length) * .6), LIKE = () => 0, W = list.map(t => { const w = t.split(/\s+/); return w.map((x, i) => { const b = x.replace(/[^\p{L}\p{N}'’-]/gu, ''), n = WEIGH(x), s0 = !i || /[.!?…:»"]$/.test(w[i - 1]); return { n, name: NAMED(b, x, s0, w[i - 1], w[i + 1]), b: b.toLowerCase() } }) }), got = W.map(w => w.map(() => false)); let tries = 0;
  const own = W.map((w, i) => w.map(x => x.n > 0 && !W.some((v, j) => j !== i && v.some(y => y.b === x.b)))); // the words that only this line has
  const rate = (i, ok) => { let a = 0, t = 0, d = 0, D = 0; W[i].forEach((x, k) => { if (!x.n) return; const free = x.name && !ok[k] && W[i].some(y => y.n && !y.name); if (!free) { t += x.n; if (ok[k]) a += x.n } if (own[i][k]) { D += x.n; if (ok[k]) d += x.n } }); return { u: t ? a / t : 0, d, D } };
  return {
    get tries() { return tries }, ok: i => got[i], forget() { tries = 0; got.forEach(g => g.fill(false)) },
    hear(alts, end) {
      if (end) tries++; const R = list.map((t, i) => {
        let best = null; const now = got[i].slice(); for (const said of alts.length ? alts : ['']) {
          const a = Ear.align(t, said), s = a.score - COST(a, t), ok = a.ok.map((x, k) => x === true || (!!x === false && W[i][k] && W[i][k].n > 0 && (W[i][k].name || (end && tries > 1)) && a.H.some(h => LIKE(W[i][k].b, h) >= (W[i][k].name ? .5 : .6)))); ok.forEach((x, k) => { if (x) now[k] = true }); if (!best || s > best.s) best = { s, said }
        }
        const r = rate(i, now); return { i, cur: best.s, said: best.said, now, ...r, s: Math.max(best.s, r.u * .98) }
      }).sort((a, b) => b.s - a.s || b.cur - a.cur || b.d - a.d); if (R[1] && R[0].u < .95) { const k = R.findIndex(x => x.cur >= .45 && x.cur - R[0].cur >= .15); if (k > 0) R.unshift(R.splice(k, 1)[0]) } const q = R[0], r = R[1]; if (end) R.forEach(x => { got[x.i] = x.now });
      // sure enough? the line must be ahead of the others; the more he has tried, the less it takes
      const lead = r ? q.s - r.s : 1, sure = !r || ((q.d > 0 || !q.D || r.s < .2 || tries > 2) && (lead >= .12 || q.d > r.d || q.cur - r.cur > .1)), need = tries > 2 ? .2 : tries > 1 ? .34 : .5; return { i: q.i, s: q.s, said: q.said, sure, yes: sure && q.s >= need && (!r || q.s < .999 || r.s < .999 || q.cur >= r.cur), now: q.now, all: R }
    }
  }
};
// lights the words of a sentence as they are heard; at the end, marks the ones that were not
function lightSaid(p, target, said, end) { const r = Ear.align(target, said), w = [...p.querySelectorAll('.w')]; w.forEach((x, i) => { const ok = r.ok[i]; if (ok) { if (!x.classList.contains('hit')) { x.classList.add('hit'); if (!calm) x.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 310, easing: 'cubic-bezier(.25,.65,.25,1)' }) } x.classList.remove('miss') } else { if (end) { x.classList.remove('hit'); ok === false && x.classList.add('miss') } } }); return r }
const keepLit = (p, ok) => { const w = p.querySelectorAll('.w'); if (w.length === ok.length) w.forEach((x, i) => { if (ok[i]) { x.classList.add('hit'); x.classList.remove('miss') } }) };

/* ---------- the microphone ---------- */
// It opens when he presses and closes when he says so, never after a silence. If the phone stops listening by itself, it starts again, and what was said before is kept.
const droid = /android/i.test(navigator.userAgent);
Object.assign(Mic, {
  auto: true, s: null, r: null, busy: false, then: null, tq: 0, raw: new Map(),
  // what the phone wrote -> its key; the writing, with readings, stays behind it
  key(t) { const [k, a] = Ja.both(t); this.raw.set(k, t); if (!JPT[k]) JPT[k] = a; return k }, join(a, b) { return a && b ? this.key((this.raw.get(a) || jpPlain(a)) + ' ' + (this.raw.get(b) || jpPlain(b))) : a || b }, get can() { return this.dead ? 'no' : this.first ? 'ask' : 'yes' },
  // the pieces the phone sends, put end to end. Some phones send the same piece again and again, a little longer each time
  glue(R, k) { const a = []; for (const x of R) { const t = ((x[Math.min(k, x.length - 1)] || {}).transcript || '').trim(), p = a[a.length - 1]; if (!t) continue; if (p && (t.toLowerCase().startsWith(p.toLowerCase()) || (droid && this.grown(p, t)))) a[a.length - 1] = t; else a.push(t) } return a.join(' ').replace(/\s+/g, ' ').trim() },
  bits: t => [...String(t).replace(/[\s。、！？!?…・,.]/g, '')].map((x, i, a) => x + (a[i + 1] || '')),
  grown(p, t) { const P = this.bits(p), T = this.bits(t); let c = 0; while (c < P.length && P[c] === T[c]) c++; return T.length > P.length && P.length > 2 && c >= P.length * .75 },
  // is b the same sentence as a, longer or corrected? After a pause, some phones forget the beginning and only write what comes next
  same(a, b) { const A = this.bits(a), B = this.bits(b); if (!B.length) return true; let c = 0; while (c < B.length && A[c] === B[c]) c++; return c > 1 || B.filter(x => A.includes(x)).length >= B.length / 2 },
  // onLive(): it really listens. onText(text, alternatives): everything heard so far. onEnd(text, why, alternatives): why is ok, silence, rest (closed before he had finished), blocked or error
  open({ lang = S.lang, onLive = () => { }, onText = () => { }, onEnd = () => { }, onCut = () => { }, hand = false, alts = 3 } = {}) {
    if (this.dead) return false; this.cut(); Snd.stop(); const s = { kept: '', cur: '', alts: [], seen: Date.now(), t0: Date.now(), runs: 0, dry: 0, want: 1, over: 0, lit: 0, err: null, tm: 0 }, two = (a, b) => [a, b].filter(Boolean).join(' '), all = x => two(s.kept && x && x.length >= s.kept.length && this.same(x, s.kept) ? '' : s.kept, x), key = x => x ? this.key(x) : x;
    const out = () => { const x = key(all(s.cur)), A = [...new Set(s.alts.map(y => key(all(y))))].filter(Boolean); return [x, A.length ? A : [x]] }, lit = () => { if (!s.lit && !s.over) { s.lit = 1; onLive() } };
    s.fin = why => { if (s.over) return; s.over = 1; clearTimeout(s.tm); if (this.s === s) this.s = null; this.off = Date.now(); const [x, A] = out(); onEnd(x, why || s.err || (x ? 'ok' : 'silence'), A) };
    // the end, when he wants it: the last words may still be on their way
    s.stop = () => { if (s.over || !s.want) return; s.want = 0; clearTimeout(s.tm); if (!this.busy || this.then) { this.then = null; return s.fin() } this.quit(); s.tm = setTimeout(() => s.fin(), 1300) };
    s.cut = () => { if (s.over) return; s.over = 1; clearTimeout(s.tm); this.then = null; this.off = Date.now(); this.quit(1); onCut() };
    s.rest = () => { if (s.over) return; this.then = null; s.fin('rest'); this.quit(1) };
    const begin = () => {
      if (s.over) return; if (this.busy) { if (droid) { this.then = begin; return } this.drop() } let r, up = 0; try { r = this.r = new SR() } catch (e) { this.dead = true; return s.fin('blocked') }
      r.lang = 'ja-JP'; r.interimResults = true; r.continuous = true; r.maxAlternatives = alts; r.onaudiostart = () => { up = 2; this.good = this.aud = 1; lit() }; r.onstart = () => { up = up || 1; setTimeout(lit, 450) };
      r.onresult = e => { up = 2; this.good = 1; if (s.over) return; lit(); const R = [...e.results], x = this.glue(R, 0); if (!x) return; if (s.cur && Date.now() - s.seen > 900 && !R[R.length - 1].isFinal && !this.same(s.cur, x)) s.kept = all(s.cur); s.cur = x; s.alts = Array.from({ length: alts }, (_, k) => this.glue(R, k)).filter(Boolean); s.seen = Date.now(); s.runs = 0; onText(...out()) };
      r.onerror = e => { if (s.over || e.error === 'no-speech' || e.error === 'aborted') return; if (this.good && /allowed|capture/.test(e.error)) { s.err = 'error'; return } if (e.error === 'not-allowed' || e.error === 'service-not-allowed') { s.err = 'blocked'; if (hand) this.dead = true; else this.auto = false } else if (e.error === 'audio-capture' || e.error === 'language-not-supported') { s.err = 'blocked'; this.dead = true } else s.err = 'error' };
      r.onend = () => { up = 3; if (this.r !== r) return; this.r = null; this.busy = false; clearTimeout(this.tq); const n = this.then; this.then = null; if (n) return n(); if (s.over) return; if (s.err || !s.want) return s.fin(); s.kept = all(s.cur); s.cur = ''; s.alts = []; if (++s.runs > (droid ? 3 : 10) || Date.now() - s.t0 > 3e5) return s.fin('rest'); setTimeout(begin, s.runs > 1 ? 500 : 60) };
      this.busy = true; try { r.start() } catch (e) { this.busy = false; this.r = null; if (++s.runs > 3) return s.fin('error'); setTimeout(begin, 300) }
      // it has worked before, and now nothing comes: the phone sleeps on the second opening. A new listener is made, twice at most, then she is told
      if (this.good) { const look = (n, ms) => setTimeout(() => { if (s.over || !s.want || this.r !== r || up >= n || (n > 1 && !this.aud)) return; this.drop(); if (++s.dry > 2) return s.fin('error'); begin() }, ms); look(1, 1500); look(2, 3200) }
    };
    // a page that holds the loudspeaker makes the phone ring when the microphone opens: let go of it first
    const held = Session.type === 'playback'; Session.set('auto'); this.s = s; if (held) setTimeout(begin, 240); else begin(); return true
  },
  // lets go of a listener for good: a phone often refuses to open the same one twice
  drop() { const r = this.r; clearTimeout(this.tq); this.r = null; this.busy = false; this.then = null; if (!r) return; r.onend = r.onresult = r.onerror = r.onstart = r.onaudiostart = null; try { r.abort() } catch (e) { } },
  // closes the phone's own listener; if it never answers, another one will be made
  quit(hard) { const r = this.r; if (!r || !this.busy) return; try { hard && droid ? r.abort() : r.stop() } catch (e) { } clearTimeout(this.tq); this.tq = setTimeout(() => { if (!this.busy) return; try { r.abort() } catch (e) { } this.tq = setTimeout(() => { if (!this.busy) return; r.onend = r.onresult = r.onerror = r.onstart = r.onaudiostart = null; this.r = null; this.busy = false; const n = this.then; this.then = null; n && n() }, 900) }, 1700) },
  stop() { this.s && this.s.stop() }, cut() { const s = this.s; this.s = null; s && s.cut() },
  listen({ lang, onText, onEnd }) { return this.open({ lang, onText, onEnd: t => onEnd(t, this.dead), onCut: () => onEnd('', this.dead), hand: true }) },
  // allowing the microphone reloads the page: he comes back where he was
  async ask(back) { Trail.put(back || Trail.was()); S.back = { ...(back || { scr: Nav.scr }), t: Date.now() }; save(1); await this.allow(); delete S.back; save() }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && Mic.s) Mic.s.rest() });

/* ---------- when nothing can be said out loud ---------- */
// hush: he has said that he cannot speak for now. still: no voice to expect here, whatever the reason
const hush = () => !!S.quiet, still = () => Mic.dead || hush();
const setHush = on => { S.quiet = on ? 1 : 0; save(); if (on) Mic.cut() };
const Ready = {
  mix: a => shuffle(a).map(([en, ja, c, id]) => ({ en, ja, c, a: id })),
  // the answers that go with the last question of a turn
  of(l) { for (let i = l.length - 1; i >= 0; i--) if (ANS[l[i].id]) return this.mix(ANS[l[i].id]); return null },
  any(k = 'any') { return this.mix(shuffle(ANS[k]).slice(0, 4)) },
  // four others, written by Claude for this very moment
  async ask(ctx, not = []) {
    const l = []; if (AI.fn) try { await AI.lines(`${learner()}\nHe cannot speak out loud right now, so he will touch one of four ready-made answers.\n${ctx}\n\nWrite exactly four lines, nothing else:\nans: what he could say, in Japanese, one or two short sentences a man would really say, polite (です, ます) || natural French translation\nThe four must be truly different in meaning: a plain one, one with a concrete detail, one that turns the conversation another way, one with a little dry humour. Each must fit what has just been said, at his level.${not.length ? `\nNot these again: ${not.map(jpPlain).join(' / ')}` : ''}`, (k, v) => { const p = parts(v); if (k === 'ans' && p[1] && Ja.J.test(p[0])) l.push({ en: jpNote(p[0]), ja: p[1] }) }) } catch (e) { } return l.length > 2 ? l.slice(0, 4) : null
  }
};

/* ---------- it is his turn ---------- */
// The microphone waits for him: kept pressed, it listens until the finger leaves; a short touch opens it, and the next one sends. Nothing is ever sent because he paused.
// hints: beginnings. back: where to come back to after the microphone is allowed.
// ready(): the answers already written for this moment (null: not yet), more(): others. mute(): what happens when he cannot speak and there is nothing to choose from in the bar.
// onDone(text, { by: 'voice' | 'type' | 'pick', a, from }), onLive(text), judge(text, alts, end) → true when the answer can be taken at once
function turnBar({ hints = [], back, onDone, onLive, judge: take, open = true, typing = true, ready, more, mute, seen, alts, voice, ph }) {
  if (back && window.Trail !== 0 && typeof Trail !== 'undefined') Trail.put(back);
  const shut = () => Mic.dead || (!voice && hush()); let since = 0; // voice: a screen made for speaking keeps its microphone, even if she could not speak elsewhere
  const b = el(`<div class="turn"><p class="tkt" aria-live="polite" lang="ja"></p><div class="hints" hidden></div><div class="tkr"><button class="rb" data-k="hint" aria-label="Indice">${ic('lightbulb')}</button><button class="mic big" data-k="mic" aria-label="Parler">${ic('mic')}</button><button class="rb" data-k="type" aria-label="Répondre par écrit">${ic('keyboard')}</button></div><p class="tks" aria-live="polite"></p><div class="rdy" hidden><div></div><div class="rdr">${seeBtn()}<button class="chip" data-k="more" hidden>${ic('refresh-cw')}<span>Autres</span></button><button class="chip" data-k="talk" aria-label="Parler">${ic('mic')}</button><button class="chip" data-k="type" aria-label="Répondre par écrit">${ic('keyboard')}</button></div></div><div class="rdr low">${seen ? seeBtn() : ''}<button class="cant" data-k="cant" hidden></button><button class="cant" data-k="redo" hidden>${ic('rotate-ccw')}<span>Recommencer</span></button></div></div>`);
  const show = k => { t.innerHTML = k ? Fu.line(jaW(k)) : ''; t.dataset.k = k || ''; t.scrollTop = 1e6 }, t = $('.tkt', b), st = $('.tks', b), mic = $('[data-k=mic]', b), H = $('.hints', b), R = $('.rdy', b), O = R.firstElementChild, C = $('.cant', b), again = $('.low [data-k=redo]', b); let on = false, lit = false, end = false, down = 0, at = 0, now = '', held = '', msg = '', done = false, typed = null, way = 'mic', list = null, tk = 0;
  const label = s => { st.textContent = s }, idle = s => label(s !== undefined ? s : Mic.can === 'ask' ? 'On active le micro (une seule fois)' : 'Quand tu es prêt, appuie et parle'), icon = n => { if (mic.dataset.i !== n) { mic.dataset.i = n; mic.firstElementChild.replaceWith(el(ic(n))) } };
  // what to do next, in one short line under the button
  const guide = () => label(!lit || end ? '……' : down ? 'Relâche pour envoyer' : 'Quand tu as fini, appuie encore'), face = () => { b.classList.toggle('opening', on && !lit); b.classList.toggle('live', on && lit && !end); icon(on && now ? 'send' : 'mic'); again.hidden = !(on && lit && now && !take); if (!again.hidden) C.hidden = true; else if (way === 'mic') C.hidden = !(ready || mute) || shut(); if (on) guide() };
  const setHints = x => { hints = x; H.innerHTML = x.map(y => `<button class="chip" data-v="${esc(y)}">${jx(y)}</button>`).join(''); $('.tkr [data-k=hint]', b).style.visibility = x.length ? '' : 'hidden' }; setHints(hints); $('.tkr [data-k=type]', b).style.visibility = typing ? '' : 'hidden'; $('.rdr [data-k=type]', b).hidden = !typing;
  const hide = () => { const s = $('[data-k=see]', R); O.classList.remove('seen'); s.classList.remove('on'); s.setAttribute('aria-pressed', false) };
  // three ways of answering: with the voice, by choosing, by writing
  const go = w => { way = w; const m = w === 'mic'; b.classList.toggle('pk', w === 'pick'); O.className = w === 'pick' ? 'opts' : ''; hide(); R.hidden = w !== 'pick'; $('.tkr', b).hidden = t.hidden = st.hidden = !m; if (!m) H.hidden = true; if (typed) typed.hidden = w !== 'type'; $('[data-k=talk]', R).hidden = Mic.dead; again.hidden = true; C.hidden = w === 'pick' || !(ready || mute) || (m && shut()); C.innerHTML = m ? ic('mic-off') + '<span>Je ne peux pas parler</span>' : '<span>Choisir une réponse toute prête</span>'; b.dispatchEvent(new CustomEvent('way', { bubbles: true, detail: w })) };
  const fin = (x, o) => { if (done) return; done = true; b.classList.remove('live', 'opening', 'held'); icon('mic'); label(''); onDone(x, o) };
  // stopped halfway: nothing is lost, he goes on, starts again or sends it as it is
  const rest = x => { held = x; show(x); b.classList.add('held'); st.innerHTML = `<button class="txt" data-k="redo">Recommencer</button><button class="btn sm" data-k="ok">Répondre avec ça</button>` };
  const start = hand => {
    if (done || on || way !== 'mic' || shut()) return; if (Mic.can === 'ask') { if (hand) Mic.ask(back); else idle(); return }
    // his turn: the microphone waits, for as long as he likes (unless he has chosen, in the settings, to have it open by itself)
    if (!hand && !(S.hands === 2 && Mic.auto)) { Session.rest(); return held && !take ? rest(held) : msg ? label(msg) : idle() }
    const was = take ? '' : held; b.classList.remove('held'); lit = end = false; now = was; msg = ''; if (!was) show('');
    since = Date.now(); got = false; on = Mic.open({
      hand, alts, onLive: () => { lit = true; face() }, onCut: () => { if (!on) return; on = lit = end = false; face(); now && !take ? rest(now) : idle() },
      onText: (x, a) => { got = true; now = Mic.join(was, x); show(now); face(); a = a.map(y => Mic.join(was, y)); onLive && onLive(now, a); if (take && !end && take(now, a, false)) { end = true; face(); Mic.stop() } },
      onEnd: (x, why, a) => {
        on = lit = end = false; now = Mic.join(was, x); face(); if (done) return; x = now; a = a.map(y => Mic.join(was, y));
        if (why === 'blocked') { if (Mic.dead) return lost(); return idle() } if (why === 'error') return x && !take ? rest(x) : idle('Problème de connexion. Appuie pour réessayer.'); if (why === 'rest') return x && !take ? rest(x) : idle();
        if (!x) return idle('Je n’ai rien entendu. Appuie et réessaie.'); if (take) { const r = take(x, a, true); if (r === false) return idle('Encore une fois, doucement.'); if (typeof r === 'string') return idle(r); if (r === true) return } fin(x, { by: 'voice', alts: a })
      }
    });
    if (on) face(); else if (Mic.dead) lost(); else idle()
  };
  const send = () => { if (!on || end) return; end = true; face(); Mic.stop() }, off = () => { if (on) { on = false; Mic.cut() } lit = end = false; b.classList.remove('live', 'opening', 'held'); icon('mic'); again.hidden = true }, lost = () => ready ? choose() : toType();
  mic.addEventListener('pointerdown', e => { if (e.button || done || way !== 'mic') return; at = Date.now(); down = 0; if (Mic.can === 'ask' || b.classList.contains('mutd')) return; try { mic.setPointerCapture(e.pointerId) } catch (x) { } if (on) { if (at - since < (now ? 900 : 1400)) return; return send() } down = at; dt = e.timeStamp; start(true) });
  let dt = 0, got = false; const up = e => { at = Date.now(); if (!down) return; const ms = e.timeStamp - dt; down = 0; if (on) ms > 380 && lit && (got || ms > 1500) ? send() : face() }; mic.addEventListener('pointerup', up); mic.addEventListener('pointercancel', up); mic.addEventListener('contextmenu', e => e.preventDefault());
  // the microphone stays in sight while he cannot speak: struck through, and one touch brings it back
  b.mute = x => { off(); b.classList.toggle('mutd', !!x); icon(x ? 'mic-off' : 'mic'); mic.setAttribute('aria-label', x ? 'Je peux parler à nouveau' : 'Parler'); held = now = msg = ''; show(''); label(''); C.hidden = !!x || !(ready || mute) };
  const toType = () => { if (typed && way === 'type' || !typing) { if (!typing) { if (Mic.dead) { b.classList.add('nomic'); C.hidden = true; label('') } else b.mute(1) } return } off(); if (!typed) { typed = answerBar({ hints, onSend: x => fin(x, { by: 'type' }), noauto: 1 }); C.parentElement.before(typed) } go('type'); if (!Mic.dead && open !== null) typed.focusIn() };
  // the four answers come in one after the other, once it is his turn
  const draw = async other => {
    if (done || way !== 'pick' || (list && !other)) return; let l = other ? more() : ready(); if (!l) return; const me = ++tk, was = list; list = l.then ? [] : l; if (l.then) { O.innerHTML = '<span class="wt"><i></i><i></i><i></i></span>'; l = await l; if (me !== tk || done || !b.isConnected) return; list = l || was || Ready.any() }
    Packs.near(list.map(o => o.a));
    O.innerHTML = list.map((o, n) => optJ(o.en, n, { id: o.a, cls: 'two2', kbd: 0, at: 'r', sub: `<small>${esc(o.ja)}</small>` })).join(''); hide(); holdTip(); $('[data-k=more]', R).hidden = !(more && AI.fn); if (!calm) $$('.optw', O).forEach((x, i) => x.animate([{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: i * 70, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' }))
  };
  const choose = () => { off(); go('pick'); draw() };
  b.onclick = e => {
    const r = e.target.closest('[data-r]'); if (r) { if (done) return; sayT++; const o = list[+r.dataset.r]; $$('.osay', O).forEach(x => x.style.visibility = 'hidden'); $$('.opt', O).forEach(x => x !== r && (x.style.opacity = .15)); b.picked = 1; return fin(o.en, { by: 'pick', a: o, from: r }) }
    const k = (e.target.closest('[data-k]') || {}).dataset, c = e.target.closest('.hints .chip'); if (c) { show(c.dataset.v); sayOne(c.dataset.v, null); return } if (!k) return; if (k.k === 'mic') { if (b.classList.contains('mutd')) { setHush(0); b.mute(0); return start(true) } if (Mic.can === 'ask') return start(true); if (Date.now() - at > 900) on ? send() : start(true) } if (k.k === 'type') toType(); if (k.k === 'hint') H.hidden = !H.hidden; if (k.k === 'redo') { off(); held = now = ''; show(''); start(true) } if (k.k === 'ok') fin(held, { by: 'voice' });
    if (k.k === 'see') return see(way === 'pick' ? O : seen, e.target.closest('[data-k]')); if (k.k === 'more') draw(1); if (k.k === 'talk') { sayT++; Snd.stop(); setHush(0); go('mic'); idle(); start(true) } if (k.k === 'cant') { if (!Mic.dead) setHush(1); if (ready) return choose(); off(); mute() }
  };
  b.open = hand => way === 'pick' ? draw() : start(hand); b.close = () => { done = true; off() }; b.pause = () => { if (!on) return; const x = now; off(); x && !take ? rest(x) : idle() }; b.again = () => { done = false; held = now = msg = ''; show(''); b.classList.remove('held'); tk++; list = null; O.innerHTML = '' }; b.keep = x => { done = false; if (typed) { const f = $('textarea', typed); f.value = jpPlain(x); f.oninput(); return } rest(x) }; b.setHints = setHints; b.say = x => { msg = x; label(x) }; Object.defineProperty(b, 'on', { get: () => on });
  if (ready && shut()) { go('pick'); if (open) setTimeout(() => b.isConnected && draw(), 350) } else if (shut()) { go('mic'); requestAnimationFrame(toType) } else { go('mic'); idle(''); if (open) setTimeout(() => b.isConnected && start(false), 350) } return b
}
// a ready answer leaves the list, becomes his line, and is said for him; a touch goes on
async function sayMine(from, p, o, host) {
  p.style.opacity = 0; from.style.visibility = 'hidden'; await fly(from, p, jx(o.en), 'ln'); p.style.opacity = ''; Fx.card(); await Promise.race([say(o.a, o.en, { onWord: p.light, who: 'm' }), wait(o.a ? 25e3 : 9e3), new Promise(r => host.addEventListener('pointerdown', r, { once: true }))]); p.light(1e4)
}

/* a small microphone under a sentence worth keeping: she can say it aloud, as often as she likes */
function sayChip(p, target, back) {
  if (still()) return el('<span hidden></span>'); const b = el(`<button class="chip sayit">${ic('mic')}<span>Dis-le à voix haute</span></button>`), t = $('span', b);
  let live = false; const quiet = () => { live = false; b.classList.remove('live') };
  const go = () => { $$('.w', p).forEach(w => w.classList.remove('hit', 'miss')); live = Mic.open({ hand: true, onLive: () => { b.classList.add('live'); t.textContent = 'Quand tu as fini, appuie encore' }, onCut: () => { quiet(); t.textContent = 'Dis-le à voix haute' }, onText: (x, a) => { const q = Ear.best([target], a); lightSaid(p, target, q.said || x); if (q.s > .97) Mic.stop() }, onEnd: (x, why, a) => { quiet(); if (Mic.dead) return b.remove(); if (!x) { t.textContent = 'Encore une fois'; return } const q = Ear.best([target], a), r = lightSaid(p, target, q.said || x, true); t.textContent = r.score > .85 ? 'Très bien' : 'Encore une fois'; if (r.score > .85) Fx.pencil(); countDay('q') } }); if (live) t.textContent = '……' };
  b.onclick = e => { e.stopPropagation(); if (live) return Mic.stop(); if (Mic.can === 'ask') return Mic.ask(back); go() }; return b
}
