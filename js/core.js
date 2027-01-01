// Shared pieces: saved state, sound, voice, microphone, Claude, sheets, movement.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstElementChild };
const ic = n => `<svg class="ic" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const wait = ms => new Promise(r => setTimeout(r, ms));
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const pickOne = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1));[a[i], a[j]] = [a[j], a[i]] } return a };
const curly = s => String(s).replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0').replace(/(\w)'(\w)/g, '$1’$2').replace(/'(\w)/g, '’$1').replace(/(\w)'/g, '$1’');
const today = (d = new Date()) => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const DAY = 864e5;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- saved state: one set of words, levels and mistakes per language ---------- */
const KEY = 'nosubs.v1';
const freshLang = lv => ({ lv, sk: {}, seen: {}, miss: {}, cards: {}, look: {}, ask: [], talk: [], story: {}, gen: [], n: 0, best: 0 });
// an app of one language only says which (window.ONE); without it, both are here and she switches
const freshState = () => ({ v: 1, u: 0, lang: window.ONE || 'en', name: 'Tomomi', sub: 1, slow: 0, hands: 1, quiet: 0, days: {}, en: freshLang(2.3), fr: freshLang(1.0) });
let S = freshState();
try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); S = Object.assign(freshState(), o); S.en = Object.assign(freshLang(2.3), o.en); S.fr = Object.assign(freshLang(1.0), o.fr) } } catch (e) { }
if (window.ONE) S.lang = ONE;
const L = () => S[S.lang];
let saveT = 0;
function save(now) {
  S.u = Date.now();
  clearTimeout(saveT);
  const go = () => { try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { } Sync.push() };
  now ? go() : saveT = setTimeout(go, 250);
}
const lvText = v => (Math.round(v * 10) / 10).toFixed(1);
function setLevel(v, lang = S.lang) { const o = S[lang], d = clamp(v, 1, 5) - o.lv; o.lv = clamp(v, 1, 5); for (const k in o.sk) o.sk[k] = clamp(o.sk[k] + d, 1, 5); save(); paintLevels() }
function paintLevels() { $$('[data-lv]').forEach(e => roll(e, lvText(L().lv))) }
// digits that roll from the old value to the new one
function roll(e, txt) {
  if (e.dataset.v === txt) return; const old = e.dataset.v; e.dataset.v = txt;
  if (!old || calm) { e.innerHTML = `<span class="rl">${txt}</span>`; return }
  const up = +txt > +old;
  e.innerHTML = `<span class="rl out ${up ? 'up' : 'dn'}">${old}</span><span class="rl in ${up ? 'up' : 'dn'}">${txt}</span>`;
}
function countDay(k, n = 1) { const d = S.days[today()] = S.days[today()] || { q: 0, ok: 0, s: 0 }; const was = Run.on(today()); d[k] = (d[k] || 0) + n; save(); if (!was && Run.on(today())) Run.win() }
let lastTouch = Date.now(); addEventListener('pointerdown', () => lastTouch = Date.now(), true); addEventListener('keydown', () => lastTouch = Date.now(), true);
setInterval(() => { if (!document.hidden && Date.now() - lastTouch < 60000 && document.body.dataset.scr !== 'home') countDay('s', 15) }, 15000);

/* keeps a private copy on her account when the page is allowed to, so phone and computer match */
const Sync = {
  db: null, uid: null, t: 0, busy: false, last: {},
  async init() {
    try {
      const c = window.claude; if (!c || !c.use) return;
      const [db, user] = await Promise.all([c.use('db'), c.use('user')]); if (!db || !user) return;
      const id = await user.id(); if (!id) return;
      this.db = db; this.uid = id; this.ok = (await user.can('data.write').catch(() => null)) !== false;
      const parts = await Promise.all(['main', 'en', 'fr'].map(k => this.ref(k).get().catch(() => null)));
      const m = parts[0] && parts[0].exists ? parts[0].data() : null;
      if (m && m.u > (S.u || 0)) {
        const n = Object.assign(freshState(), JSON.parse(JSON.stringify(m)));
        n.en = parts[1] && parts[1].exists ? Object.assign(freshLang(2.3), JSON.parse(parts[1].data().j)) : S.en;
        n.fr = parts[2] && parts[2].exists ? Object.assign(freshLang(1.0), JSON.parse(parts[2].data().j)) : S.fr;
        this.days(n.days, S.days); S = n; if (window.ONE) S.lang = ONE; try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { }
        if (document.body.dataset.scr === 'home') Nav.go('home', { still: 1 });
      } else if (S.u) { if (m) this.days(S.days, m.days); this.push() }
    } catch (e) { }
  },
  // the days worked on two devices are put together
  days(a, b) { for (const k in b || {}) { const x = a[k] = a[k] || { q: 0, ok: 0, s: 0 }; for (const q in b[k]) x[q] = Math.max(x[q] || 0, b[k][q] || 0) } },
  ref(k) { return this.db.doc('data/users/' + this.uid + '/' + k) },
  push() { if (!this.db || this.ok === false) return; clearTimeout(this.t); this.t = setTimeout(() => this.flush(), 2500) },
  async flush() {
    if (this.busy) return this.push(); this.busy = true;
    try {
      for (const k of ['en', 'fr']) { const j = JSON.stringify(S[k]); if (this.last[k] !== j && j.length < 250000) { await this.ref(k).set({ j }); this.last[k] = j } }
      const { en, fr, ...m } = S; await this.ref('main').set(JSON.parse(JSON.stringify(m)));
    } catch (e) { if (e && e.code === 'invalid_argument') this.ok = false }
    this.busy = false;
  }
};

/* ---------- sound ---------- */
const SNAIL = .76;
// the snail: slower from now on. What is being said slows down at once; if nothing is, the last line is said again
const snail = (b, again) => { S.slow = S.slow ? 0 : 1; save(); b.classList.toggle('on', !!S.slow); if (!Snd.pace() && S.slow && again) again() };
const Snd = {
  a: new Audio(), id: null, done: null, raf: 0,
  has: id => !!(window.TIMES && window.TIMES[id]),
  stop() { cancelAnimationFrame(this.raf); Hear.hide(); this.a.pause(); if (this.done) { const d = this.done; this.done = null; d(false) } Voice.stop() },
  // plays a recording; onWord(i) follows the voice word by word
  play(id, { rate, onWord, onStart } = {}) {
    this.stop(); const a = this.a, t = window.TIMES[id];
    return new Promise(res => {
      this.done = res; this.id = id;
      a.src = 'a/' + id + '.mp3'; a.preservesPitch = true; a.playbackRate = rate || (S.slow ? SNAIL : 1);
      let k = -1; const tick = () => {
        const s = a.currentTime; let n = k; while (n + 1 < t.length && t[n + 1] <= s + .04) n++;
        if (n !== k) { k = n; onWord && onWord(k) } if (this.done === res) this.raf = requestAnimationFrame(tick)
      };
      a.onended = () => { cancelAnimationFrame(this.raf); if (this.done === res) { this.done = null; onWord && onWord(1e4); res(true) } };
      a.onerror = () => { cancelAnimationFrame(this.raf); if (this.done === res) { this.done = null; res(false) } };
      a.play().then(() => { onStart && onStart(); tick() }).catch(() => { if (this.done === res) { this.done = null; res(false) } });
    });
  }
};
// small interface sounds made of filtered noise, very quiet
const Fx = {
  P: [], K: new Map(), i: 0, vol: 1,
  // filtered noise that dies away; the filter can slide from one pitch to another
  make(d, f, q, g, sweep) {
    const R = 22050, n = Math.floor(R * d), w = new DataView(new ArrayBuffer(44 + n * 2)), t = (o, x) => [...x].forEach((c, k) => w.setUint8(o + k, c.charCodeAt(0))); t(0, 'RIFF'); w.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); w.setUint32(16, 16, true); w.setUint16(20, 1, true); w.setUint16(22, 1, true); w.setUint32(24, R, true); w.setUint32(28, R * 2, true); w.setUint16(32, 2, true); w.setUint16(34, 16, true); t(36, 'data'); w.setUint32(40, n * 2, true);
    let x1 = 0, x2 = 0, y1 = 0, y2 = 0; for (let k = 0; k < n; k++) { const F = sweep ? f * Math.pow(sweep / f, k / n) : f, o = 2 * Math.PI * Math.min(F, R * .45) / R, a = Math.sin(o) / 2 / q, a0 = 1 + a, x = (Math.random() * 2 - 1) * Math.pow(1 - k / n, 1.6), y = (a * x - a * x2 + 2 * Math.cos(o) * y1 - (1 - a) * y2) / a0; x2 = x1; x1 = x; y2 = y1; y1 = y; w.setInt16(44 + 2 * k, clamp(y * g, -1, 1) * 32767, true) } return URL.createObjectURL(new Blob([w], { type: 'audio/wav' }))
  },
  // the players are woken by the first touch
  wake() { if (this.P.length) return; const u = this.make(.01, 500, 1, 0); for (let k = 0; k < 3; k++) { const a = new Audio(u); a.play().catch(() => { }); this.P.push(a) } },
  noise(...a) { if (Mic.s) return; const k = a.map(x => x && x.toFixed ? x.toFixed(3) : x).join(); let L_ = this.K.get(k); if (!L_) this.K.set(k, L_ = []); if (L_.length < 3) L_.push(this.make(...a)); const p = this.P[this.i++ % 3]; if (!p) return; p.src = pickOne(L_); p.play().catch(() => { }) },
  pencil() { this.noise(.34, 3200, 1.2, .10, 2100) }, strike() { this.noise(.2, 2400, 1.4, .12, 1500) }, card() { this.noise(.16, 900, .7, .10, 420) }, key() { this.noise(.05, 1800, 3, .16) }, buzz() { this.noise(.5, 160, 6, .5) }
};

/* ---------- a voice for sentences that were never recorded ---------- */
// the loudspeaker is held only while a voice speaks: after the microphone some phones keep the sound very low, so each voice asks for it;
// but a page that holds it makes the phone ring when the microphone opens or closes, so it is let go of as soon as it is her turn
const Session = {
  t: 0, get type() { try { return navigator.audioSession ? navigator.audioSession.type : '' } catch (e) { return '' } },
  set(t) { clearTimeout(this.t); try { const a = navigator.audioSession; if (a && a.type !== t) a.type = t } catch (e) { } },
  rest() { clearTimeout(this.t); this.t = setTimeout(() => { if (!Snd.done && !Voice.on && $('.turn:not(.pk), .sayit')) this.set('auto') }, 260) }
};
// when a phone refuses to start a voice by itself, one touch is enough: the button waits in plain sight
const Hear = {
  b: null, show(go) { this.hide(); const b = this.b = el(`<button id="hear">${ic('volume-2')}<span>声を聞く</span></button>`); b.onclick = e => { e.stopPropagation(); this.hide(); go() }; $('#app').append(b); if (!calm) b.animate([{ transform: 'translate(-50%,30px)', opacity: 0 }, { transform: 'translate(-50%,0)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.25,1)' }) },
  hide() { if (this.b) { this.b.remove(); this.b = null } }
};
const Voice = {
  tts: null, tok: 0, told: 0,
  // in Safari and on a phone, the voice of the page waits for a button of its own, drawn elsewhere, and nothing is heard meanwhile: there, the voice of the device speaks first
  plat: null, async init() { try { const t = window.claude && window.claude.use ? await window.claude.use('tts') : null, saf = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Safari/.test(navigator.userAgent) && !/Chrom|Edg|Android/.test(navigator.userAgent)) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); if (!t) return; if (saf || /Firefox/.test(navigator.userAgent)) this.plat = t; else this.tts = t } catch (e) { this.tts = null } },
  stop() { this.tok++; try { const t = this.pon && (this.tts || this.plat); this.pon = 0; if (t && t.stop) this.stp = Promise.resolve(t.stop()).catch(() => { }) } catch (e) { } try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); this.cut = Date.now() } } catch (e) { } },
  best(lang, who) {
    const man = /^(m|m2|antoine)$/.test(who || ''), M = /\b(aaron|daniel|thomas|nicolas|david|mark|guy|paul|henri|claude|gordon|arthur|james|ryan|alex)\b/i, F = /\b(samantha|ava|allison|zoe|susan|karen|moira|audrey|am[eé]lie|marie|aurelie|aurélie|zira|jenny|aria|hortense|denise|julie|google)\b/i; let v = []; try { v = speechSynthesis.getVoices() } catch (e) { } v = v.filter(x => x.lang.replace('_', '-').toLowerCase().startsWith(lang));
    const score = x => (/natural|neural|premium|enhanced|siri/i.test(x.name) ? 6 : 0) + (/google/i.test(x.name) ? 4 : 0) + (/samantha|ava|allison|zoe|audrey|amelie|amélie|thomas|marie/i.test(x.name) ? 3 : 0) + (/en-us|fr-fr/i.test(x.lang) ? 2 : 0) + ((man ? M : F).test(x.name) ? 3 : (man ? F : M).test(x.name) ? -2 : 0) - (/albert|bad|bells|boing|bubbles|cellos|fred|jester|organ|trinoids|whisper|wobble|zarvox|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|junior|ralph|kathy/i.test(x.name) ? 20 : 0);
    return v.sort((a, b) => score(b) - score(a))[0]
  },
  none() { if (Date.now() - this.told > 6e3) { this.told = Date.now(); toast('この文は、この端末では読み上げられません') } return false },
  on: 0, async speak(text, o) { const me = ++this.on; try { return await this.speak1(text, o) } finally { if (me === this.on) { this.on = 0; Session.rest() } } },
  async speak1(text, { lang = S.lang, onWord, onStart, who } = {}) {
    Snd.stop(); const me = ++this.tok, words = text.split(/\s+/), slow = S.slow ? SNAIL : 1; Session.set('playback');
    const est = words.map(w => .09 + w.length * .052 + (/[.!?…]$/.test(w) ? .28 : /[,;:]$/.test(w) ? .14 : 0));
    const at = ms => { let s = ms / 1000 * slow, i = 0; while (i < est.length && s > est[i]) { s -= est[i]; i++ } return i };
    const clock = () => { const t0 = performance.now(); const f = () => { if (this.tok !== me) return; onWord && onWord(Math.min(at(performance.now() - t0), words.length - 1)); requestAnimationFrame(f) }; f() };
    // a stop still on its way would silence the next sentence: it is waited for
    if (this.tts && this.stp) { const s = this.stp; this.stp = null; await Promise.race([s, wait(400)]); if (this.tok !== me) return false }
    if (this.tts) {
      let off = () => { }, o2 = () => { }; try {
        off = this.tts.onPosition(({ ms }) => { if (this.tok === me) onWord && onWord(Math.min(at(ms), words.length - 1)) }) || off; o2 = this.tts.onState(({ state }) => { if (state === 'speaking' && this.tok === me) onStart && onStart() }) || o2;
        this.pon = 1; await this.tts.speak(text, { language: lang, rate: slow, voice: /^(antoine|m2?|me|dev|victor|gerard|momo|dasilva)$/.test(who || '') ? 'rounded' : 'airy' }); off(); o2(); if (this.tok === me) { this.pon = 0; onWord && onWord(1e4) } return true
      } catch (e) { try { off(); o2() } catch (x) { } if (this.tok !== me || (e && e.code === 'stopped')) return false; this.pon = 0; if (e && e.code === 'not_granted') { this.tts = null; onWord && onWord(1e4); return this.none() } }
    }
    if (!('speechSynthesis' in window)) { onWord && onWord(1e4); return this.none() }
    // a phone forgets a sentence that comes right after another one was cut
    { const g = 90 - (Date.now() - (this.cut || 0)); if (g > 0) { await wait(g); if (this.tok !== me) return false } }
    // the voice of the device; if nothing starts, a button asks for one touch, then we give up quietly
    return new Promise(res => {
      let tries = 0, over = false; const fin = ok => { if (over) return; over = true; if (this.tok === me) this.tok++; onWord && onWord(1e4); res(ok) };
      const go = () => {
        if (this.tok !== me) return fin(false); tries++; let started = false, b = false; const u = this.u = new SpeechSynthesisUtterance(text), v = this.best(lang, who); if (v) u.voice = v; u.lang = v ? v.lang : lang === 'fr' ? 'fr-FR' : 'en-US'; u.rate = slow;
        const pos = []; { let p = 0; for (const w of words) { p = text.indexOf(w, p); pos.push(p); p += w.length } }
        u.onstart = () => { started = true; onStart && onStart(); setTimeout(() => { if (!b && this.tok === me) clock() }, 350) };
        u.onboundary = e => { if (e.name === 'sentence' || this.tok !== me) return; b = true; let i = 0; while (i + 1 < pos.length && pos[i + 1] <= e.charIndex) i++; onWord && onWord(i) };
        const no = () => { if (over || started) return; if (this.tok !== me) return fin(false); if (tries < 2) { try { speechSynthesis.cancel() } catch (e) { } return Hear.show(go) } if (this.plat) { over = true; this.pon = 1; return void this.plat.speak(text, { language: lang, rate: slow, voice: /^(antoine|m2?|me|dev|victor|gerard|momo|dasilva)$/.test(who || '') ? 'rounded' : 'airy' }).then(() => true, () => this.tok === me && this.none()).then(r => { this.pon = 0; onWord && onWord(1e4); res(!!r) }) } this.none(); fin(false) };
        u.onend = () => started ? fin(true) : no(); u.onerror = () => started ? fin(false) : no(); try { speechSynthesis.resume(); speechSynthesis.speak(u) } catch (e) { return no() } setTimeout(no, 2200)
      }; go()
    });
  }
};
// one door for every voice: the recording if there is one, the live voice otherwise
// a sentence is played from its own recording, or from any recording of the same words; only the rest goes to the voice of the device
const Take = { of(id, text, l = S.lang) { if (id && Snd.has(id)) return id; const k = text && window.SAID && SAID[l] && SAID[l][plain(text.replace(/\u00a0/g, ' '))]; return k && Snd.has(k) ? k : null } };
const say = (id, text, o = {}) => { const k = Take.of(id, o.who ? '' : text, o.lang); return k ? Snd.play(k, o) : Voice.speak(text, o) };

/* ---------- lines to choose from: each one can be heard before it is chosen ---------- */
// data: what the button carries; id: its recording, when there is one
const wordy = k => k.split(/\s+/).map((w, i, A) => `<span class="jw">${esc(curly(w))}</span>` + (i < A.length - 1 ? /^[!?:;»]+$/.test(A[i + 1]) || w === '«' ? '\u00a0' : ' ' : '')).join('');
const optS = (k, n, { fil = 0, id = '', cls = '', sub = '', at = 'o' } = {}) => `<div class="optw"><button class="opt ${cls}${k.length > 58 ? ' lg' : ''}" data-${at}="${n}">${fil ? '<i class="fil"></i>' : ''}<span class="ot"><span lang="${S.lang}">${wordy(k)}</span>${sub}</span></button><button class="osay" data-say="${esc(k)}" data-id="${esc(id || '')}" aria-label="この答えを聞く">${ic('volume-2')}</button></div>`;
// what these lines mean stays hidden until it is asked for, so that they have to be read, or heard
const holdTip = () => { if ((S.held || 0) < 2) { S.held = (S.held || 0) + 1; save(); toast('言葉を長押しすると、意味が出ます', 1) } };
const seeBtn = () => `<button class="chip" data-k="see" aria-pressed="false">${ic('languages')}<span>訳を見る</span></button>`, see = (l, b) => { const on = l.classList.toggle('seen'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) };
let sayT = 0; const sayOne = async (k, b, id) => { const me = ++sayT, t = $$('.turn').find(x => x.on); t && t.pause(); $$('.osay.on').forEach(x => x.classList.remove('on')); b && b.classList.add('on'); await say(id || null, k, { who: 'f' }); if (me !== sayT) return; b && b.classList.remove('on'); t && t.isConnected && t.open() };
addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-say]'); if (!b) return; e.stopPropagation(); e.preventDefault(); sayOne(b.dataset.say, b, b.dataset.id) }, true);

/* ---------- subtitles that light up with the voice ---------- */
function subLine(text, { mask, cls = '' } = {}) {
  const m = (mask || []).map(x => x.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '')), p = el(`<p class="en ${cls}" lang="${S.lang}"></p>`); p.dataset.k = text;
  text.split(/\s+/).forEach((w, i, all) => { const bare = w.toLowerCase().replace(/[^\p{L}\p{N}']/gu, ''); const hide = m.includes(bare); p.append(el(`<span class="w${hide ? ' hid' : ''}" data-i="${i}" data-w="${esc(bare)}">${hide ? '•••' + esc((w.match(/[.,!?]+$/) || [''])[0]) : esc(curly(w))}</span>`), /^[!?:;»]+$/.test(all[i + 1] || '') || w === '«' ? '\u00a0' : ' ') });
  p.light = n => { const k = p.children; for (let i = 0; i < k.length; i++) { k[i].classList.toggle('lit', i <= n); k[i].classList.toggle('now', i === n) } };
  return p
}

/* ---------- her voice ---------- */
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
const Mic = {
  dead: !SR, r: null, perm: null,
  // some places (the phone app) never lend the microphone to a page: then the button is not shown at all
  async look() { try { const p = window.claude && window.claude.use ? await window.claude.use('permissions') : null; if (!p || !p.state) return; this.perm = p; const s = await p.state('speech'); if (s === 'unavailable') this.dead = true; this.first = s === 'prompt'; document.dispatchEvent(new Event('mic')) } catch (e) { } },
  async allow() { try { await this.perm.request(['speech', 'microphone']) } catch (e) { } this.look() },
  listen({ lang = S.lang, onText, onEnd }) {
    if (this.dead) return false; Snd.stop(); const r = this.r = new SR(); r.lang = lang === 'fr' ? 'fr-FR' : 'en-US'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1; let txt = '';
    r.onresult = e => { txt = [...e.results].map(x => x[0].transcript).join(' ').replace(/\s+/g, ' ').trim(); onText(txt) };
    r.onerror = e => { if (e.error === 'not-allowed' || e.error === 'service-not-allowed' || e.error === 'audio-capture') { this.dead = true } };
    r.onend = () => { if (this.r === r) this.r = null; onEnd(txt, this.dead) };
    try { r.start(); return true } catch (e) { this.r = null; return false }
  },
  stop() { if (this.r) try { this.r.stop() } catch (e) { } }
};
const Rec = {
  mr: null, url: null,
  ok: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
  async start() { Snd.stop(); const s = await navigator.mediaDevices.getUserMedia({ audio: true }); const c = [], m = this.mr = new MediaRecorder(s); m.ondataavailable = e => c.push(e.data); this.end = new Promise(r => m.onstop = () => { s.getTracks().forEach(t => t.stop()); if (this.url) URL.revokeObjectURL(this.url); this.url = URL.createObjectURL(new Blob(c, { type: m.mimeType })); r(this.url) }); m.start() },
  async stop() { if (this.mr && this.mr.state !== 'inactive') this.mr.stop(); return this.end }
};

/* where she answers: speak, type, or ask for a start */
function answerBar({ hints = [], ph, onSend, big = true, value = '' }) {
  const b = el(`<div class="ans"><div class="hints" hidden></div><div class="row"><button class="rb" data-a="hint" aria-label="ヒント">${ic('lightbulb')}</button>
  <div class="fld"><textarea rows="1" autocapitalize="sentences" autocomplete="off" spellcheck="false" lang="${S.lang}" placeholder="${esc(ph || (S.lang === 'fr' ? 'En français…' : 'In English…'))}" aria-label="答え"></textarea></div>
  <button class="mic" data-a="mic" aria-label="話す">${ic('mic')}</button><button class="mic snd" data-a="send" aria-label="送る" hidden>${ic('send')}</button></div><p class="mics" aria-live="polite"></p></div>`);
  const t = $('textarea', b), mic = $('[data-a=mic]', b), snd = $('[data-a=send]', b), h = $('.hints', b), st = $('.mics', b); let on = false; t.value = value;
  if (!hints.length) $('[data-a=hint]', b).hidden = true;
  h.innerHTML = hints.map(x => `<button class="chip">${esc(curly(x))}</button>`).join('');
  const fit = () => { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 120) + 'px'; const f = !!t.value.trim(); snd.hidden = !f || on; mic.hidden = (f && !on) || (Mic.dead && !on); if (Mic.dead && !f) snd.hidden = false };
  const tip = () => st.textContent = Mic.dead ? 'キーボードのマイクでも話せます' : '';
  const send = () => { const v = t.value.trim(); if (!v) { t.focus(); return } if (on) { on = false; Mic.cut(); b.classList.remove('live'); st.textContent = '' } t.value = ''; fit(); onSend(v) };
  h.onclick = e => { const c = e.target.closest('.chip'); if (c) { t.value = c.textContent.replace(/[…]/g, '').trim() + ' '; t.focus(); fit() } };
  b.onclick = e => {
    const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return;
    if (a.a === 'hint') h.hidden = !h.hidden; if (a.a === 'send') send();
    if (a.a === 'mic') { if (on) { Mic.stop(); return } on = Mic.listen({ onText: x => { if (!on) return; t.value = x; fit() }, onEnd: (x, dead) => { on = false; b.classList.remove('live'); st.textContent = dead ? 'マイクが使えません。キーボードで入力してください。' : ''; fit() } }); if (on) { b.classList.add('live'); st.textContent = '聞いています。話し終えたら、もう一度タップ。' } else tip(); fit() }
  };
  t.oninput = fit; t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send() } };
  requestAnimationFrame(() => { fit(); tip() }); b.focusIn = () => t.focus(); b.setHints = x => { h.innerHTML = x.map(y => `<button class="chip">${esc(curly(y))}</button>`).join(''); $('[data-a=hint]', b).hidden = !x.length }; return b
}

/* ---------- Claude ---------- */
const AI = {
  fn: null, state: 'wait',
  async init() { try { this.fn = window.claude && window.claude.use ? await window.claude.use('sample') : null } catch (e) { this.fn = null } this.state = this.fn ? 'on' : 'off'; document.dispatchEvent(new Event('ai')) },
  msg: { off: 'この機能は、Claude のアカウントでログインして開いたときに使えます。', not_granted: 'Claude の使用が許可されていません。ページを開き直すと、もう一度選べます。', sampling_disabled: 'このアカウントでは Claude が使えません。', rate_limited: '今日の使用量の上限に近づいています。少し時間をおいて、もう一度どうぞ。', session_expired: 'もう一度 Claude にログインしてください。', refused: 'この内容には答えられませんでした。言い方を変えてみてください。' },
  why(e) { return this.msg[e && e.code] || '通信がうまくいきませんでした。もう一度どうぞ。' },
  // the answer comes back as "key: value" lines, handed over as soon as each line is complete
  async lines(prompt, onLine, { effort = 'low', signal, cache = false } = {}) {
    if (!this.fn) throw { code: 'off' }; if (S.ui === 'fr') prompt = prompt.replace(/です・ます調/g, 'tutoiement').replace(/Japanese(?! woman|-speaker| speaker| food)/g, 'French'); let buf = '', n = 0;
    const eat = (s, end) => { buf = s; const a = buf.split('\n'); const stop = end ? a.length : a.length - 1; for (; n < stop; n++) { const x = a[n].trim(); if (!x) continue; const m = x.match(/^([a-z]{2,6}):\s*(.*)$/i); if (m) onLine(m[1].toLowerCase(), m[2].trim()); else onLine('', x) } };
    try { const r = await this.fn(prompt, { effort, signal, cache, onText: ({ text }) => eat(text, false) }); eat(r.text, true); return r.text }
    catch (e) { if (e && (e.code === 'not_granted' || e.code === 'sampling_disabled')) { this.state = 'off'; this.fn = null } throw e }
  }
};
const parts = s => s.split('||').map(x => x.trim());
const learner = () => S.lang === 'en'
  ? `The learner is a Japanese speaker. She speaks everyday English at level ${lvText(L().lv)} on a scale where 1.0 is beginner, 2.0 is A2, 3.0 is B1, 4.0 is B2. She can hold a conversation, but lacks vocabulary, is not used to hearing fast speech, and makes typical Japanese-speaker mistakes. She is an intelligent adult: never childish, never gushing.${wanted()}`
  : `The learner is a Japanese speaker. She is learning French, level ${lvText(L().lv)} on a scale where 1.0 is beginner, 2.0 is A2, 3.0 is B1. She needs it for daily life in France: shops, doctors, neighbours, paperwork, her dog. She is an intelligent adult: never childish, never gushing.${wanted()}`;
const LN = () => S.lang === 'fr' ? 'French' : 'English';
// the words she starred, said again here and there by whoever talks with her
const wanted = () => { const w = Object.values(L().cards).filter(c => c.x !== 1 && !c.x && c.en && c.en.length < 40).sort((a, b) => b.t - a.t).slice(0, 14).map(c => c.en); return w.length > 2 ? ` Words and expressions she chose to learn: ${w.join('; ')}. When it is natural, and never more than one per answer, use one of them.` : '' };

/* ---------- mistakes Japanese speakers often make, caught without Claude ---------- */
const TRAPS = [
  [/\bi('m| am) agree\b/i, 'I agree', 'agree は動詞なので、be 動詞はいりません。'], [/\bdiscuss about\b/i, 'discuss', 'discuss は「〜について」を含んでいるので、about は不要です。'], [/\bmarried with\b/i, 'married to', '結婚の相手は to で表します。'], [/\b(i|we|they) very (like|love|want|enjoy)\b/i, 'really like', '動詞を強めるのは very ではなく really。'],
  [/\bi('m| am) boring\b/i, "I'm bored", 'I’m boring は「私はつまらない人」。退屈しているなら bored。'], [/\blooking forward to (see|meet|hear|go|visit|work|talk|eat)\b/i, 'looking forward to + -ing', 'この to は前置詞なので、うしろは -ing。'], [/\bgo(ing|es)? to (there|here|home|abroad|shopping)\b/i, 'go there / go home', 'there、home、abroad、shopping の前に to はいりません。'],
  [/\bteach me (your|the) (phone|number|address|name|way|time)\b/i, 'tell me', '情報を「教えて」は tell。teach は、勉強や技術を教えるとき。'], [/\b(informations|advices|furnitures|homeworks|equipments|luggages|baggages)\b/i, '（s なし）', '数えられない名詞なので、s はつきません。'], [/\bmany (money|time|information|work|water|coffee|food|advice|furniture|luggage)\b/i, 'a lot of', '数えられない名詞には a lot of か much。'],
  [/\b(can|will|must|should|could|would) to\b/i, '（to なし）', '助動詞のうしろは、動詞の原形。to はいりません。'], [/\bdid(n'?t| not)? (went|saw|ate|came|bought|took|had|was|got|made|told|said)\b/i, 'did + 原形', 'did のうしろは、動詞の原形。'], [/\bmore (better|easier|faster|bigger|cheaper|older|younger|warmer|colder)\b/i, '（more なし）', '-er がついているので、more は不要です。'],
  [/\bexplain me\b/i, 'explain to me', 'explain は to＋人。'], [/\bsaid me\b/i, 'told me', 'say のすぐうしろに人は置けません。'], [/\bdepends? of\b/i, 'depends on', 'depend のうしろは on。'], [/\blisten (music|you|him|her|the|this|that)\b/i, 'listen to', 'listen には to が必要です。'], [/\bborrow me\b/i, 'lend me', '借りるのは borrow、貸すのは lend。'], [/\b(he|she|it) (have|go|do|like|want|need|say|live|work|come|don't)\b/i, '（三単現の s）', '主語が he、she、it のとき、現在形には s がつきます。'],
  [/\bsince (\w+) (years|months|weeks|days|hours)\b/i, 'for', '長さを言うときは for、始まった時点は since。'], [/\bi('m| am) (easy|difficult|hard|impossible|convenient) (to|for)\b/i, "it's … for me", '「私には〜だ」は It’s … for me。'], [/\benjoy(ed)? to\b/i, 'enjoy + -ing', 'enjoy のうしろは -ing。'], [/\ban? (advice|information|furniture|luggage)\b/i, 'some', '数えられない名詞に a はつきません。'], [/\bplay(ed|ing)? with my friends?\b/i, 'hang out with', '大人が友達と「遊ぶ」は hang out。']
];
const trap = t => S.lang === 'en' ? TRAPS.filter(x => x[0].test(t)).slice(0, 2) : [];
// looks at one sentence of hers: better version, meaning, reason
async function checkLine(said, context, onDone) {
  const local = trap(said).map(t => ({ hint: t[1], why: t[2] })); if (!AI.fn) return onDone({ local });
  const o = { local }; try {
    await AI.lines(`${learner()}\nContext: ${context}\nShe said in ${LN()}: "${said}"\n\nJudge it the way a kind, exacting teacher would. The text may come from speech recognition, so ignore capitals and punctuation. Answer with only these lines:\nok: yes (natural enough that a native speaker would not notice) or almost or no\nbetter: the most natural way to say what she meant, in ${LN()}, keeping her meaning and as many of her words as possible (if ok is yes, repeat her sentence cleaned up)\nja: that sentence in natural Japanese\nwhy: the one most useful point, in Japanese, one or two short sentences, concrete, です・ます調 (if ok is yes, say what makes it work)`, (k, v) => { if (['ok', 'better', 'ja', 'why'].includes(k)) o[k] = v });
  } catch (e) { o.err = e } onDone(o)
}

// the same idea in other words: each one can be heard and kept. L is the list to show, or null to ask for it now
function otherWays(text, L, keep) {
  const d = el('<div class="oth"></div>'), row = o => { const r = el(`<div class="ow"><button class="owt"><b lang="${S.lang}">${esc(curly(o.t))}</b><small>${esc(o.n)}</small></button><button class="rb" aria-label="単語帳に入れる">${ic('star')}</button></div>`); $('.owt', r).onclick = () => { $$('.ow', d).forEach(x => x.classList.toggle('on', x === r)); say(null, o.t).then(() => r.classList.remove('on')) }; $('.rb', r).onclick = e => { addCard({ en: o.t, ja: o.ja || o.n, ex: [[o.t, o.ja || o.n]], feel: o.n, src: 'other' }); e.currentTarget.classList.add('on') }; d.append(r); return r };
  const go = async () => { const w = el('<p class="wt3"><span class="wt"><i></i><i></i><i></i></span></p>'), out = []; d.replaceChildren(w);
    try { await AI.lines(`${learner()}\nShe said, or wants to say, in ${LN()}: "${text}"\n\nGive three other natural ways to say the same thing in ${LN()}, as people really say it. Same meaning and same facts, nothing added, but really different wordings: for example a simpler one, a more relaxed one between friends, a richer or more elegant one. Answer with only these lines, one per way:\nway: the sentence || when to use it or what it changes, in Japanese, ten words at most || its Japanese translation`, (k, v) => { if (k !== 'way') return; const q = parts(v), o = { t: (q[0] || '').replace(/^"|"$/g, ''), n: q[1] || '', ja: q[2] || '' }; if (!o.t || plain(o.t) === plain(text) || out.length > 3) return; out.push(o); w.before(row(o)) }) } catch (e) { }
    w.remove(); if (out.length) keep && keep(out); else { const b = el('<button class="chip">もう一度試す</button>'); b.onclick = go; d.replaceChildren(b) } };
  if (L) L.forEach(row); else go(); return d
}
const otherChip = text => { const c = el(`<button class="chip">${ic('messages-square')}ほかの言い方</button>`); c.onclick = () => c.replaceWith(otherWays(text)); return c };

/* ---------- vocabulary cards ---------- */
const cid = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 60);
function addCard(c, quiet) { const id = cid(c.en); if (!id) return null; const C = L().cards, old = C[id]; if (old && !old.x) { if (!quiet) toast('もう単語帳にあります'); return old } C[id] = Object.assign({ id, n: 0, iv: 0, due: Date.now(), t: Date.now() }, c, { en: c.en, x: 0 }); save(); if (!quiet) toast('単語帳に入れました'); badge(); return C[id] }
const cards = () => Object.values(L().cards).filter(c => !c.x);
const dueCards = () => cards().filter(c => c.due <= Date.now()).sort((a, b) => a.due - b.due);
function grade(c, g) { c.n++; if (g === 0) { c.iv = 0; c.lap = (c.lap || 0) + 1; c.due = Date.now() + 6e5 } else { c.iv = g === 1 ? Math.max(1, c.iv * 1.4) : c.iv ? c.iv * 2.5 : 2; c.due = Date.now() + c.iv * DAY - 36e5 } save(); badge() }
function badge() { const n = dueCards().length, b = $('#dock [data-go=words] i'); if (b) { b.textContent = n > 99 ? '99+' : n; b.hidden = !n } }

/* ---------- small windows ---------- */
let toastT = 0; function toast(t, up) { let b = $('#toast'); b.textContent = t; b.classList.toggle('up', !!up); b.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove('on'), up ? 3200 : 1900) }
function sheet(html, { onClose } = {}) {
  const w = el(`<div class="shw"><div class="shb"></div><section class="sheet" role="dialog" aria-modal="true" tabindex="-1"><div class="shin"></div><button class="shx" aria-label="閉じる">${ic('chevron-down')}</button></section></div>`);
  $('.shin', w).append(typeof html === 'string' ? el(`<div>${html}</div>`) : html); $('#app').append(w); requestAnimationFrame(() => w.classList.add('on')); const f = document.activeElement;
  w.close = () => { w.classList.remove('on'); removeEventListener('keydown', k, true); setTimeout(() => w.remove(), 260); onClose && onClose(); f && f.focus && f.focus({ preventScroll: true }) };
  const k = e => { if (e.key === 'Escape') { e.preventDefault(); w.close() } }; addEventListener('keydown', k, true); $('.shb', w).onclick = $('.shx', w).onclick = w.close; $('.sheet', w).focus({ preventScroll: true }); return w
}
const levelSheet = after => { const w = sheet(`<h3>レベル</h3><p class="mut">答えに合わせて、少しずつ動きます。簡単すぎる、難しすぎると感じたら、自分で変えてください。</p><div class="dial"><button class="rb big" data-d="-.1" aria-label="下げる">${ic('minus')}</button><b class="lvn" data-lv></b><button class="rb big" data-d=".1" aria-label="上げる">${ic('plus')}</button></div><div class="lvbar"><i></i></div><p class="lvd"></p>`); const n = $('[data-lv]', w), p = () => { n.dataset.v = n.dataset.v || ''; roll(n, lvText(L().lv)); $('.lvbar i', w).style.width = (L().lv - 1) / 4 * 100 + '%'; const v = L().lv; $('.lvd', w).textContent = v < 1.6 ? 'ゆっくり、短い文で。' : v < 2 ? 'やさしい言葉で、少しずつ長く。' : v < 2.6 ? 'ふつうの会話を、少しゆっくりめに。' : v < 3.2 ? '自然な速さの会話。言い回しも出てきます。' : 'ネイティブどうしの話し方に近づきます。' }; p(); $('.dial', w).onclick = e => { const b = e.target.closest('[data-d]'); if (b) { setLevel(L().lv + +b.dataset.d); p(); after && after() } } };

/* ---------- moving between screens ---------- */
const VIEWS = {}; const ORDER = ['home', 'seance', 'guichet', 'scene', 'g_story', 'enq', 'radio', 'soir', 'feuil', 'reg', 'g_speak', 'g_study', 'g_words', 'heard', 'pron', 'learn', 'test', 'themes', 'slang', 'diary', 'drill', 'words', 'ask', 'talk', 'story'];
const Nav = {
  cur: null, scr: 'home', busy: false,
  async go(name, { from, still, arg } = {}) {
    Snd.stop(); Mic.cut(); const old = this.cur, app = $('#view'), dir = ORDER.indexOf(name) - ORDER.indexOf(this.scr); if (old && old.leave) old.leave();
    const v = el(`<main class="scr" data-name="${name}" tabindex="-1"></main>`); app.append(v); document.body.dataset.scr = name; document.body.classList.remove('deep'); this.scr = name; this.cur = v;
    VIEWS[name](v, arg); const en = S.lang === 'en', need = { drill: en ? ['en_f', 'en_m', 'oral_en', 'grab_en', 'listen', 'scenes_en', 'scenes_en2', 'more_en', 'scenes_en3', 'listen_en3'] : ['fr_f', 'fr_m', 'oral_fr', 'grab_fr', 'scenes_fr', 'scenes_fr2', 'more_fr', 'listen_fr', 'scenes_fr3', 'listen_fr3'], talk: en ? ['chat_en', 'talk_en', 'scenes_en', 'scenes_en2', 'scenes_en3'] : ['chat_fr', 'talk_fr', 'scenes_fr', 'scenes_fr2', 'scenes_fr3'], story: en ? ['dev', 'cast', 'ruth', 'cx'] : ['story_fr'], learn: ['les_' + S.lang], test: ['tst_' + S.lang, 'les_' + S.lang], themes: ['thm_' + S.lang], slang: ['slg0', 'slg1'], pron: ['prn_' + S.lang], heard: ['hrd_' + S.lang] }[name]; if (need) setTimeout(() => Packs.warm(...need), 600); $$('#dock button').forEach(b => b.setAttribute('aria-current', b.dataset.go === name ? 'page' : 'false')); badge();
    if (old) {
      if (from && !calm) { await grow(from, v, old); old.remove() }
      else if (still || calm) old.remove();
      else { const w = dir >= 0 ? 1 : -1; v.animate([{ transform: `translateX(${w * 100}%)` }, { transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.22,.8,.24,1)' }); old.animate([{ transform: 'none' }, { transform: `translateX(${w * -34}%)`, filter: 'brightness(.6)' }], { duration: 380, easing: 'cubic-bezier(.22,.8,.24,1)' }).onfinish = () => old.remove(); setTimeout(() => old.remove(), 460) }
    }
  },
  deep(on) { document.body.classList.toggle('deep', on) } // hides the tab bar while a film, a round or a talk is running
};
// the picture she touched grows until it is the new screen
async function grow(src, v, old) {
  const r = src.getBoundingClientRect(), a = $('#app').getBoundingClientRect(), g = src.cloneNode(true); g.removeAttribute('id'); g.className = 'ghost'; Object.assign(g.style, { left: r.left - a.left + 'px', top: r.top - a.top + 'px', width: r.width + 'px', height: r.height + 'px' }); $('#app').append(g);
  const t = $('[data-land]', v), q = t ? t.getBoundingClientRect() : a; v.style.opacity = 0; old.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 260, fill: 'forwards' });
  await g.animate([{ left: r.left - a.left + 'px', top: r.top - a.top + 'px', width: r.width + 'px', height: r.height + 'px', borderRadius: '14px' }, { left: q.left - a.left + 'px', top: q.top - a.top + 'px', width: q.width + 'px', height: q.height + 'px', borderRadius: '0px' }], { duration: 460, easing: 'cubic-bezier(.3,.7,.2,1)', fill: 'forwards' }).finished.catch(() => { });
  v.style.opacity = ''; v.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200 }); await g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: 'forwards' }).finished.catch(() => { }); g.remove()
}
// flies one word to its place
function fly(from, to, text, cls) {
  if (calm) return Promise.resolve(); const a = $('#app').getBoundingClientRect(), r = from.getBoundingClientRect(), q = to.getBoundingClientRect(), g = el(`<span class="flyer ${cls || ''}">${esc(text)}</span>`); $('#app').append(g); const w = g.getBoundingClientRect();
  return g.animate([{ transform: `translate(${r.left - a.left + (r.width - w.width) / 2}px,${r.top - a.top + (r.height - w.height) / 2}px)` }, { transform: `translate(${(r.left + q.left) / 2 - a.left}px,${Math.min(r.top, q.top) - a.top - 26}px) scale(1.12)`, offset: .55 }, { transform: `translate(${q.left - a.left + (q.width - w.width) / 2}px,${q.top - a.top + (q.height - w.height) / 2}px)` }], { duration: 420, easing: 'cubic-bezier(.35,.1,.2,1)' }).finished.catch(() => { }).then(() => g.remove())
}
