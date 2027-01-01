// Her voice: opening the microphone when it is her turn, and comparing what was heard with what was meant.

/* ---------- two sentences, compared by ear and not by spelling ---------- */
const Ear = {
  num: {
    en: n => { const a = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), t = '  twenty thirty forty fifty sixty seventy eighty ninety'.split(' '); return n < 20 ? a[n] : n < 100 ? t[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '') : n < 1000 ? a[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + Ear.num.en(n % 100) : '') : String(n) },
    fr: n => { const a = 'zéro un deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize'.split(' '), t = { 2: 'vingt', 3: 'trente', 4: 'quarante', 5: 'cinquante', 6: 'soixante', 7: 'soixante', 8: 'quatre vingt', 9: 'quatre vingt' }; if (n < 17) return a[n]; if (n < 20) return 'dix ' + a[n - 10]; if (n < 100) { const d = Math.floor(n / 10), u = n % 10, k = d === 7 || d === 9 ? u + 10 : u; return t[d] + (k ? (k === 1 && d < 8 || k === 11 && d === 7 ? ' et ' : ' ') + Ear.num.fr(k) : '') } return n < 1000 ? (n < 200 ? 'cent' : a[Math.floor(n / 100)] + ' cent') + (n % 100 ? ' ' + Ear.num.fr(n % 100) : '') : String(n) }
  },
  // the words of a sentence, the way they are pronounced
  words(t, lang = S.lang) {
    let s = String(t).toLowerCase().replace(/[’`´]/g, "'").replace(/…/g, ' ').replace(/(\d+)\s*[h:]\s*(\d+)/g, lang === 'fr' ? '$1 heures $2' : '$1 $2').replace(/(\d+)\s*h\b/g, '$1 heures').replace(/€/g, ' euros').replace(/\d+/g, n => ' ' + Ear.num[lang](+n) + ' ').replace(/[-–—/]/g, ' ');
    if (lang === 'en') s = s.replace(/\bcan't\b/g, 'can not').replace(/\bcannot\b/g, 'can not').replace(/\bwon't\b/g, 'will not').replace(/n't\b/g, ' not').replace(/\blet's\b/g, 'let us').replace(/'re\b/g, ' are').replace(/'ve\b/g, ' have').replace(/'ll\b/g, ' will').replace(/\bi'm\b/g, 'i am').replace(/\bi'd\b/g, 'i would').replace(/\b(he|she|it|that|what|where|who|there|here|how|when|everything|something|nobody|somebody)'s\b/g, '$1 is').replace(/'d\b/g, ' would').replace(/\bgonna\b/g, 'going to').replace(/\bwanna\b/g, 'want to').replace(/\bgotta\b/g, 'got to').replace(/\bkinda\b/g, 'kind of').replace(/(^| )'?(cause|cuz)\b/g, ' because').replace(/\bokay\b/g, 'ok').replace(/\byeah\b|\byep\b/g, 'yes').replace(/\bmister\b/g, 'mr');
    else s = s.replace(/'/g, ' ').replace(/œ/g, 'oe').replace(/\bouais\b/g, 'oui');
    return s.replace(/[^\p{L}\p{N}' ]/gu, ' ').split(/\s+/).map(w => w.replace(/^'+|'+$/g, '')).filter(Boolean)
  },
  twin: Object.fromEntries("there their|to too two|your you're|its it's|no know|right write|hear here|for four fore|buy by bye|one won|our hour|week weak|wait weight|meet meat|see sea|sun son|whole hole|new knew|where wear|ate eight|aloud allowed|piece peace|leek leak|leeks leaks|reel real|mail male|night knight|red read|blue blew|be bee|or oar|so sew|some sum|than then|through threw|way weigh|which witch|wood would|break brake|fair fare|great grate|pair pear|plain plane|tail tale|wine whine|cent sent scent|scene seen|check cheque|grey gray|cafe café|an and in|a uh|the da|them em|taking takin".split('|').flatMap(g => { const a = g.split(' '); return a.map(w => [w, a[0]]) })),
  // French spelling hides many letters that are never heard
  fr(w) {
    return w.normalize('NFC').replace(/h/g, '').replace(/ph/g, 'f').replace(/(eaux|eau|aux|au|ô)/g, 'o').replace(/(ez|er|ée?s?|ai[st]?|aient|è|ê|ë|ei)$/g, 'E').replace(/(é|è|ê|ë|ai|ei)/g, 'E').replace(/(ain|ein|in|im|un|yn)(?![aeiouyE])/g, '5').replace(/(an|am|en|em)(?![aeiouyEnm]|$)/g, '1').replace(/(an|en|am)$/g, '1').replace(/(on|om)(?![aeiouyEnm])/g, '3').replace(/qu/g, 'k').replace(/ç/g, 's').replace(/c(?=[eiyE5])/g, 's').replace(/c/g, 'k').replace(/g(?=[eiyE])/g, 'j').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/(.)\1/g, '$1').replace(/y/g, 'i').replace(/ent$/g, '').replace(/(e?[sxtdpz]|e)+$/g, '') || w
  },
  same(a, b, lang) {
    if (a === b) return 1; if (lang === 'en') { if ((this.twin[a] || a) === (this.twin[b] || b)) return .95 } else if (this.fr(a) === this.fr(b)) return .95;
    const n = Math.max(a.length, b.length); if (n < 4) return 0; const d = Ear.lev(a, b); return d <= (n > 7 ? 2 : 1) ? .75 : 0
  },
  lev(a, b) { let p = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1])); p = c } return p[b.length] },
  // for every word on screen: was it heard? and if not, what was heard in its place
  align(target, said, lang = S.lang) {
    const show = target.split(/\s+/), T = []; show.forEach((w, i) => Ear.words(w, lang).forEach(x => T.push([x, i]))); const H = Ear.words(said, lang), n = T.length, m = H.length, D = Array.from({ length: n + 1 }, () => new Float32Array(m + 1));
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) { const s = Ear.same(T[i][0], H[j], lang); D[i][j] = Math.max(D[i + 1][j], D[i][j + 1], s ? D[i + 1][j + 1] + s : 0) }
    const got = show.map(() => [0, 0]), at = Array(n).fill(-1); let i = 0, j = 0; while (i < n && j < m) { const s = Ear.same(T[i][0], H[j], lang); if (s && D[i][j] <= D[i + 1][j + 1] + s + 1e-4) { at[i] = j; i++; j++ } else if (D[i + 1][j] >= D[i][j + 1]) i++; else j++ }
    T.forEach(([, k], q) => { got[k][1]++; if (at[q] >= 0) got[k][0]++ }); const ok = got.map(g => g[1] ? g[0] / g[1] >= .5 : null); const hits = at.filter(x => x >= 0).length;
    return { ok, score: n ? hits / n : 0, extra: m - hits, H }
  },
  score(target, said, lang) { return Ear.align(target, said, lang).score },
  // which of several sentences did she say?
  best(list, alts, lang) { let b = { i: -1, s: 0 }; for (const said of alts.length ? alts : ['']) list.forEach((t, i) => { const a = Ear.align(t, said, lang), s = a.score - Math.min(.3, a.extra * .04); if (s > b.s) b = { i, s, said } }); return b }
};
// What was understood stays understood: between two tries at the same line, the words already heard are kept, so the rest is enough, and so is the whole line again.
// A name (Madame Renard…) is never what makes her fail: the phone writes names any way it likes.
Ear.memo = list => {
  const WEIGH = x => Ear.words(x).length, TITLE = /^(madame|mme|monsieur|m|mr|mrs|ms|miss|mademoiselle|mlle|docteur|dr)$/i, NAMED = (b, x, first, p, n) => /^\p{Lu}/u.test(b) && !/^I('|’|$)/.test(b) && (!first || TITLE.test(b) || (n && /^\p{Lu}/u.test(n))), COST = a => Math.min(.3, a.extra * .04), LIKE = (a, b) => 1 - Ear.lev(a, b) / Math.max(a.length, b.length, 1), W = list.map(t => { const w = t.split(/\s+/); return w.map((x, i) => { const b = x.replace(/[^\p{L}\p{N}'’-]/gu, ''), n = WEIGH(x), s0 = !i || /[.!?…:»"]$/.test(w[i - 1]); return { n, name: NAMED(b, x, s0, w[i - 1], w[i + 1]), b: b.toLowerCase() } }) }), got = W.map(w => w.map(() => false)); let tries = 0;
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
      // sure enough? the line must be ahead of the others; the more she has tried, the less it takes
      const lead = r ? q.s - r.s : 1, sure = !r || ((q.d > 0 || !q.D || r.s < .2 || tries > 2) && (lead >= .12 || q.d > r.d || q.cur - r.cur > .1)), need = tries > 2 ? .2 : tries > 1 ? .34 : .5; return { i: q.i, s: q.s, said: q.said, sure, yes: sure && q.s >= need && (!r || q.s < .999 || r.s < .999 || q.cur >= r.cur), now: q.now, all: R }
    }
  }
};
// lights the words of a sentence as they are heard; at the end, marks the ones that were not
function lightSaid(p, target, said, end) { const r = Ear.align(target, said), w = [...p.querySelectorAll('.w')]; w.forEach((x, i) => { const ok = r.ok[i]; if (ok) { if (!x.classList.contains('hit')) { x.classList.add('hit'); if (!calm) x.animate([{ transform: 'translateY(0)' }, { transform: 'translateY(-5px)' }, { transform: 'none' }], { duration: 310, easing: 'cubic-bezier(.25,.65,.25,1)' }) } x.classList.remove('miss') } else { if (end) { x.classList.remove('hit'); ok === false && x.classList.add('miss') } } }); return r }
const keepLit = (p, ok) => { const w = p.querySelectorAll('.w'); if (w.length === ok.length) w.forEach((x, i) => { if (ok[i]) { x.classList.add('hit'); x.classList.remove('miss') } }) };

/* ---------- the microphone ---------- */
// It opens when she presses and closes when she says so, never after a silence. If the phone stops listening by itself, it starts again, and what was said before is kept.
const droid = /android/i.test(navigator.userAgent);
Object.assign(Mic, {
  auto: true, s: null, r: null, busy: false, then: null, tq: 0, get can() { return this.dead ? 'no' : this.first ? 'ask' : 'yes' }, join: (a, b) => [a, b].filter(Boolean).join(' '),
  // the pieces the phone sends, put end to end. Some phones send the same piece again and again, a little longer each time
  glue(R, k) { const a = []; for (const x of R) { const t = ((x[Math.min(k, x.length - 1)] || {}).transcript || '').trim(), p = a[a.length - 1]; if (!t) continue; if (p && (t.toLowerCase().startsWith(p.toLowerCase()) || (droid && this.grown(p, t)))) a[a.length - 1] = t; else a.push(t) } return a.join(' ').replace(/\s+/g, ' ').trim() },
  bits: t => plain(t).split(' ').filter(Boolean),
  grown(p, t) { const P = this.bits(p), T = this.bits(t); let c = 0; while (c < P.length && P[c] === T[c]) c++; return T.length > P.length && P.length > 2 && c >= P.length * .75 },
  // is b the same sentence as a, longer or corrected? After a pause, some phones forget the beginning and only write what comes next
  same(a, b) { const A = this.bits(a), B = this.bits(b); if (!B.length) return true; let c = 0; while (c < B.length && A[c] === B[c]) c++; return c > 1 || B.filter(x => A.includes(x)).length >= B.length / 2 },
  // onLive(): it really listens. onText(text, alternatives): everything heard so far. onEnd(text, why, alternatives): why is ok, silence, rest (closed before she had finished), blocked or error
  open({ lang = S.lang, onLive = () => { }, onText = () => { }, onEnd = () => { }, onCut = () => { }, onLevel = () => { }, hand = false, alts = 3, hear = null } = {}) {
    if (this.dead) return false; if (Own.use()) return Own.open(this, { lang, onLive, onText, onEnd, onCut, onLevel, hear }); this.cut(); Snd.stop(); const s = { kept: '', cur: '', alts: [], seen: Date.now(), t0: Date.now(), runs: 0, dry: 0, want: 1, over: 0, lit: 0, err: null, tm: 0 }, two = (a, b) => [a, b].filter(Boolean).join(' '), all = x => two(s.kept && x && x.length >= s.kept.length && this.same(x, s.kept) ? '' : s.kept, x), key = x => x;
    const out = () => { const x = key(all(s.cur)), A = [...new Set(s.alts.map(y => key(all(y))))].filter(Boolean); return [x, A.length ? A : [x]] }, lit = () => { if (!s.lit && !s.over) { s.lit = 1; onLive() } };
    s.fin = why => { if (s.over) return; s.over = 1; clearTimeout(s.tm); if (this.s === s) this.s = null; this.off = Date.now(); const [x, A] = out(); onEnd(x, why || s.err || (x ? 'ok' : 'silence'), A) };
    // the end, when she wants it: the last words may still be on their way
    s.stop = () => { if (s.over || !s.want) return; s.want = 0; clearTimeout(s.tm); if (!this.busy || this.then) { this.then = null; return s.fin() } this.quit(); s.tm = setTimeout(() => s.fin(), 1300) };
    s.cut = () => { if (s.over) return; s.over = 1; clearTimeout(s.tm); this.then = null; this.off = Date.now(); this.quit(1); onCut() };
    s.rest = () => { if (s.over) return; this.then = null; s.fin('rest'); this.quit(1) };
    const begin = () => {
      if (s.over) return; if (this.busy) { if (droid) { this.then = begin; return } this.drop() } let r, up = 0; try { r = this.r = new SR() } catch (e) { this.dead = true; return s.fin('blocked') }
      r.lang = lang === 'fr' ? 'fr-FR' : 'en-US'; r.interimResults = true; r.continuous = true; r.maxAlternatives = alts; r.onaudiostart = () => { up = 2; this.good = this.aud = 1; lit() }; r.onstart = () => { up = up || 1; setTimeout(lit, 450) };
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
  // allowing the microphone reloads the page: she comes back where she was
  async ask(back) { Trail.put(back || Trail.was()); S.back = { ...(back || { scr: Nav.scr }), t: Date.now() }; save(1); await this.allow(); delete S.back; save() }
});
document.addEventListener('visibilitychange', () => { if (document.hidden && Mic.s) Mic.s.rest() });

/* ---------- when nothing can be said out loud ---------- */
// hush: she has said that she cannot speak for now. still: no voice to expect here, whatever the reason
const hush = () => !!S.quiet, still = () => Mic.dead || hush();
const setHush = on => { S.quiet = on ? 1 : 0; save(); if (on) Mic.cut() };
const Ready = {
  mix: a => shuffle(a).map(([en, ja, c, id]) => ({ en, ja, c, a: id })), has: id => !!ANS[S.lang][id],
  // the answers that go with the last question of a turn
  of(l) { for (let i = l.length - 1; i >= 0; i--) if (this.has(l[i].id)) return this.mix(ANS[S.lang][l[i].id]); return null },
  any(k = 'any') { return this.mix(shuffle(ANS[S.lang][k]).slice(0, 4)) },
  // four others, written by Claude for this very moment
  async ask(ctx, not = []) {
    const l = []; if (AI.fn) try { await AI.lines(`${learner()}\nShe cannot speak out loud right now, so she will touch one of four ready-made answers.\n${ctx}\n\nWrite exactly four lines, nothing else:\nans: what she could say, in ${LN()}, one or two short sentences a woman would really say || natural Japanese translation\nThe four must be truly different in meaning: a plain one, one with a concrete detail, one that turns the conversation another way, one with a little dry humour. Each must fit what has just been said, at her level.${not.length ? `\nNot these again: ${not.join(' / ')}` : ''}`, (k, v) => { const p = parts(v); if (k === 'ans' && p[1]) l.push({ en: p[0].replace(/^["“«]\s*|\s*["”»]$/g, ''), ja: p[1] }) }) } catch (e) { } return l.length > 2 ? l.slice(0, 4) : null
  }
};

/* ---------- it is her turn ---------- */
// The microphone waits for her: kept pressed, it listens until the finger leaves; a short touch opens it, and the next one sends. Nothing is ever sent because she paused.
// hints: beginnings. back: where to come back to after the microphone is allowed.
// ready(): the answers already written for this moment (null: not yet), more(): others. mute(): what happens when she cannot speak and there is nothing to choose from in the bar.
// onDone(text, { by: 'voice' | 'type' | 'pick', a, from }), onLive(text), judge(text, alts, end) → true when the answer can be taken at once
function turnBar({ hints = [], back, onDone, onLive, judge: take, open = true, typing = true, ready, more, mute, seen, alts, voice, ph, hear }) {
  if (back && window.Trail !== 0 && typeof Trail !== 'undefined') Trail.put(back);
  const shut = () => Mic.dead || (!voice && hush()); let since = 0; // voice: a screen made for speaking keeps its microphone, even if she could not speak elsewhere
  const b = el(`<div class="turn"><p class="tkt" aria-live="polite" lang="${S.lang}"></p><div class="hints" hidden></div><div class="tkr"><button class="rb" data-k="hint" aria-label="ヒント">${ic('lightbulb')}</button><button class="mic big" data-k="mic" aria-label="話す">${ic('mic')}</button><button class="rb" data-k="type" aria-label="文字で答える">${ic('keyboard')}</button></div><p class="tks" aria-live="polite"></p><div class="rdy" hidden><div></div><div class="rdr">${seeBtn()}<button class="chip" data-k="more" hidden>${ic('refresh-cw')}<span>別の答え</span></button><button class="chip" data-k="talk" aria-label="話す">${ic('mic')}</button><button class="chip" data-k="type" aria-label="文字で答える">${ic('keyboard')}</button></div></div><div class="rdr low">${seen ? seeBtn() : ''}<button class="cant" data-k="cant" hidden></button><button class="cant" data-k="redo" hidden>${ic('rotate-ccw')}<span>言い直す</span></button></div></div>`);
  const show = x => { t.textContent = curly(x); t.scrollTop = 1e6 }, t = $('.tkt', b), st = $('.tks', b), mic = $('[data-k=mic]', b), H = $('.hints', b), R = $('.rdy', b), O = R.firstElementChild, C = $('.cant', b), again = $('.low [data-k=redo]', b); let on = false, lit = false, end = false, down = 0, at = 0, now = '', held = '', msg = '', done = false, typed = null, way = 'mic', list = null, tk = 0;
  const label = s => { st.textContent = s }, idle = s => label(s !== undefined ? s : Mic.can === 'ask' ? 'マイクを使えるようにします（最初の1回だけ）' : '準備ができたら、押して話す'), icon = n => { if (mic.dataset.i !== n) { mic.dataset.i = n; mic.firstElementChild.replaceWith(el(ic(n))) } };
  // what to do next, in one short line under the button
  const guide = () => label(Own.use() && Own.p !== null && Own.p < 1 ? `音声の準備中… ${Math.round(Own.p * 100)}%（最初の1回だけ）` : !lit || end ? '……' : down ? 'はなすと、送ります' : '話し終わったら、もう一度押す'), face = () => { b.classList.toggle('opening', on && !lit); b.classList.toggle('live', on && lit && !end); icon(on && now ? 'send' : 'mic'); again.hidden = !(on && lit && now && !take); if (!again.hidden) C.hidden = true; else if (way === 'mic') C.hidden = !(ready || mute) || shut(); if (on) guide() };
  const setHints = x => { hints = x; H.innerHTML = x.map(y => `<button class="chip" lang="${S.lang}">${esc(curly(y))}</button>`).join(''); $('.tkr [data-k=hint]', b).style.visibility = x.length ? '' : 'hidden' }; setHints(hints); $('.tkr [data-k=type]', b).style.visibility = typing ? '' : 'hidden'; $('.rdr [data-k=type]', b).hidden = !typing;
  const hide = () => { const s = $('[data-k=see]', R); O.classList.remove('seen'); s.classList.remove('on'); s.setAttribute('aria-pressed', false) };
  // three ways of answering: with the voice, by choosing, by writing
  const go = w => { way = w; const m = w === 'mic'; b.classList.toggle('pk', w === 'pick'); O.className = w === 'pick' ? 'opts' : ''; hide(); R.hidden = w !== 'pick'; $('.tkr', b).hidden = t.hidden = st.hidden = !m; if (!m) H.hidden = true; if (typed) typed.hidden = w !== 'type'; $('[data-k=talk]', R).hidden = Mic.dead; again.hidden = true; C.hidden = w === 'pick' || !(ready || mute) || (m && shut()); C.innerHTML = m ? ic('mic-off') + '<span>今は話せない</span>' : '<span>答えを選ぶ</span>'; b.dispatchEvent(new CustomEvent('way', { bubbles: true, detail: w })) };
  const fin = (x, o) => { if (done) return; done = true; b.classList.remove('live', 'opening', 'held'); icon('mic'); label(''); onDone(x, o) };
  // stopped halfway: nothing is lost, she goes on, starts again or sends it as it is
  const rest = x => { held = x; show(x); b.classList.add('held'); st.innerHTML = `<button class="txt" data-k="redo">言い直す</button><button class="btn sm" data-k="ok">これで答える</button>` };
  const start = hand => {
    if (done || on || way !== 'mic' || shut()) return; if (Mic.can === 'ask') { if (hand) Mic.ask(back); else idle(); return }
    // her turn: the microphone waits, for as long as she likes (unless she has chosen, in the settings, to have it open by itself)
    if (!hand && !(S.hands === 2 && Mic.auto)) { Session.rest(); return held && !take ? rest(held) : msg ? label(msg) : idle() }
    const was = take ? '' : held; b.classList.remove('held'); lit = end = false; now = was; msg = ''; if (!was) show('');
    since = Date.now(); got = false; on = Mic.open({
      hand, alts, hear: hear || (ready && (() => { const l = Array.isArray(list) ? list : b.four; return l && l.length ? [l.map(o => plain(o.en))] : null })), onLive: () => { lit = true; face() }, onLevel: x => mic.style.setProperty('--lv', Math.min(1, x * 4).toFixed(2)), onCut: () => { if (!on) return; on = lit = end = false; face(); now && !take ? rest(now) : idle() },
      onText: (x, a) => { got = true; now = Mic.join(was, x); show(now); face(); a = a.map(y => Mic.join(was, y)); onLive && onLive(now, a); if (take && !end && take(now, a, false)) { end = true; face(); Mic.stop() } },
      onEnd: (x, why, a) => {
        on = lit = end = false; now = Mic.join(was, x); face(); if (done) return; x = now; a = a.map(y => Mic.join(was, y));
        if (why === 'blocked') { if (Mic.dead) return lost(); return idle() } if (why === 'deaf') return idle('マイクから音が来ませんでした。もう一度、押してください。'); if (why === 'error') return x && !take ? rest(x) : idle('通信がうまくいきませんでした。もう一度、押してください。'); if (why === 'rest') return x && !take ? rest(x) : idle();
        if (!x) return idle('聞こえませんでした。もう一度、押して話してください。'); if (take) { const r = take(x, a, true); if (r === false) return idle('もう一度、ゆっくりどうぞ。'); if (typeof r === 'string') return idle(r); if (r === true) return } fin(x, { by: 'voice', alts: a })
      }
    });
    if (on) face(); else if (Mic.dead) lost(); else idle()
  };
  const send = () => { if (!on || end) return; end = true; face(); Mic.stop() }, off = () => { if (on) { on = false; Mic.cut() } lit = end = false; b.classList.remove('live', 'opening', 'held'); icon('mic'); again.hidden = true }, lost = () => ready ? choose() : toType();
  mic.addEventListener('pointerdown', e => { if (e.button || done || way !== 'mic') return; at = Date.now(); down = 0; if (Mic.can === 'ask' || b.classList.contains('mutd')) return; try { mic.setPointerCapture(e.pointerId) } catch (x) { } if (on) { if (at - since < (now ? 900 : 1400)) return; return send() } down = at; dt = e.timeStamp; start(true) });
  let dt = 0, got = false; const up = e => { at = Date.now(); if (!down) return; const ms = e.timeStamp - dt; down = 0; if (on) ms > 380 && lit && (got || ms > 1500) ? send() : face() }; mic.addEventListener('pointerup', up); mic.addEventListener('pointercancel', up); mic.addEventListener('contextmenu', e => e.preventDefault());
  b.mute = x => { off(); b.classList.toggle('mutd', !!x); icon(x ? 'mic-off' : 'mic'); mic.setAttribute('aria-label', x ? 'また話せる' : '話す'); held = now = msg = ''; show(''); label(''); C.hidden = !!x || !(ready || mute) };
  const toType = () => { if (typed && way === 'type' || !typing) { if (!typing) { if (Mic.dead) { b.classList.add('nomic'); C.hidden = true; label('') } else b.mute(1) } return } off(); if (!typed) { typed = answerBar({ hints, ph, onSend: x => fin(x, { by: 'type' }), noauto: 1 }); C.parentElement.before(typed) } go('type'); if (!Mic.dead && open !== null) typed.focusIn() };
  // the four answers come in one after the other, once it is her turn
  const draw = async other => {
    if (done || way !== 'pick' || (list && !other)) return; let l = other ? more() : ready(); if (!l) return; const me = ++tk, was = list; list = l.then ? [] : l; if (l.then) { O.innerHTML = '<span class="wt"><i></i><i></i><i></i></span>'; l = await l; if (me !== tk || done || !b.isConnected) return; list = l || was || Ready.any() }
    Packs.near(list.map(o => o.a));
    O.innerHTML = list.map((o, n) => optS(o.en, n, { id: o.a, cls: 'two2', at: 'r', sub: `<small>${esc(o.ja)}</small>` })).join(''); hide(); holdTip(); $('[data-k=more]', R).hidden = !(more && AI.fn); if (!calm) $$('.optw', O).forEach((x, i) => x.animate([{ transform: 'translateX(60px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 320, delay: i * 70, easing: 'cubic-bezier(.2,.8,.25,1)', fill: 'backwards' }))
  };
  const choose = () => { off(); go('pick'); draw() };
  b.onclick = e => {
    const r = e.target.closest('[data-r]'); if (r) { if (done) return; sayT++; const o = list[+r.dataset.r]; $$('.osay', O).forEach(x => x.style.visibility = 'hidden'); $$('.opt', O).forEach(x => x !== r && (x.style.opacity = .15)); b.picked = 1; return fin(o.en, { by: 'pick', a: o, from: r }) }
    const k = (e.target.closest('[data-k]') || {}).dataset, c = e.target.closest('.hints .chip'); if (c) { t.textContent = c.textContent; return } if (!k) return; if (k.k === 'mic') { if (b.classList.contains('mutd')) { setHush(0); b.mute(0); return start(true) } if (Mic.can === 'ask') return start(true); if (Date.now() - at > 900) on ? send() : start(true) } if (k.k === 'type') toType(); if (k.k === 'hint') H.hidden = !H.hidden; if (k.k === 'redo') { off(); held = now = ''; show(''); start(true) } if (k.k === 'ok') fin(held, { by: 'voice' });
    if (k.k === 'see') return see(way === 'pick' ? O : seen, e.target.closest('[data-k]')); if (k.k === 'more') draw(1); if (k.k === 'talk') { sayT++; Snd.stop(); setHush(0); go('mic'); idle(); start(true) } if (k.k === 'cant') { if (!Mic.dead) setHush(1); if (ready) return choose(); off(); mute() }
  };
  b.open = hand => way === 'pick' ? draw() : start(hand); b.close = () => { done = true; off() }; b.pause = () => { if (!on) return; const x = now; off(); x && !take ? rest(x) : idle() }; b.again = () => { done = false; held = now = msg = ''; show(''); b.classList.remove('held'); tk++; list = null; O.innerHTML = '' }; b.keep = x => { done = false; if (typed) { const f = $('textarea', typed); f.value = x; f.oninput(); return } rest(x) }; b.setHints = setHints; b.say = x => { msg = x; label(x) }; Object.defineProperty(b, 'on', { get: () => on });
  const ear = () => { if (!b.isConnected) return document.removeEventListener('ear', ear); if (on) guide() }; document.addEventListener('ear', ear); setTimeout(() => b.isConnected && Own.warm(), 900);
  if (ready && shut()) { go('pick'); if (open) setTimeout(() => b.isConnected && draw(), 350) } else if (shut()) { go('mic'); requestAnimationFrame(toType) } else { go('mic'); idle(''); if (open) setTimeout(() => b.isConnected && start(false), 350) } return b
}
// a ready answer leaves the list, becomes her line, and is said for her; a touch goes on
async function sayMine(from, p, o, host) {
  p.style.opacity = 0; from.style.visibility = 'hidden'; await fly(from, p, curly(o.en), 'ln'); p.style.opacity = ''; Fx.card(); const ok = await Promise.race([say(o.a, o.en, { onWord: p.light, who: 'f' }), wait(o.a ? 25e3 : 9e3), new Promise(r => host.addEventListener('pointerdown', () => r(1), { once: true }))]); p.light(1e4); if (ok === false) await wait(500)
}

/* a small microphone under a sentence worth keeping: she can say it aloud, as often as she likes */
function sayChip(p, target, back) {
  if (still()) return el('<span hidden></span>'); const b = el(`<button class="chip sayit">${ic('mic')}<span>声に出す</span></button>`), t = $('span', b);
  let live = false; const quiet = () => { live = false; b.classList.remove('live') };
  const go = () => { $$('.w', p).forEach(w => w.classList.remove('hit', 'miss')); live = Mic.open({ hand: true, onLive: () => { b.classList.add('live'); t.textContent = '終わったら、もう一度押す' }, onCut: () => { quiet(); t.textContent = '声に出す' }, onText: (x, a) => { const q = Ear.best([target], a); lightSaid(p, target, q.said || x); if (q.s > .97) Mic.stop() }, onEnd: (x, why, a) => { quiet(); if (Mic.dead) return b.remove(); if (!x) { t.textContent = 'もう一度どうぞ'; return } const q = Ear.best([target], a), r = lightSaid(p, target, q.said || x, true); t.textContent = r.score > .85 ? 'いい声です' : 'もう一度'; if (r.score > .85) Fx.pencil(); countDay('q') } }); if (live) t.textContent = '……' };
  b.onclick = e => { e.stopPropagation(); if (live) return Mic.stop(); if (Mic.can === 'ask') return Mic.ask(back); go() }; return b
}
