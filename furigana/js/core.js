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
const KEY = 'sanskanji.v1';
const freshLang = lv => ({ lv, sk: {}, seen: {}, miss: {}, cards: {}, look: {}, ask: [], talk: [], story: {}, gen: [], ka: {}, n: 0, best: 0 });
const freshState = () => ({ v: 2, u: 0, lang: 'ja', sub: 1, slow: 0, hands: 1, quiet: 0, fu: 2, days: {}, ja: freshLang(1.6) });
let S = freshState();
try { const raw = localStorage.getItem(KEY); if (raw) { const o = JSON.parse(raw); S = Object.assign(freshState(), { v: 1 }, o); S.ja = Object.assign(freshLang(1.6), o.ja) } } catch (e) { }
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
      const parts = await Promise.all(['main', 'ja'].map(k => this.ref(k).get().catch(() => null)));
      const m = parts[0] && parts[0].exists ? parts[0].data() : null;
      if (m && m.u > (S.u || 0)) {
        const n = Object.assign(freshState(), { v: 1 }, JSON.parse(JSON.stringify(m)));
        n.ja = parts[1] && parts[1].exists ? Object.assign(freshLang(1.6), JSON.parse(parts[1].data().j)) : S.ja;
        this.days(n.days, S.days); S = n; jpMove(); jpLoad(); skin(); try { localStorage.setItem(KEY, JSON.stringify(S)) } catch (e) { }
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
      for (const k of ['ja']) { const j = JSON.stringify(S[k]); if (this.last[k] !== j && j.length < 250000) { await this.ref(k).set({ j }); this.last[k] = j } }
      const { ja, ...m } = S; await this.ref('main').set(JSON.parse(JSON.stringify(m)));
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
  c: null, get ctx() { try { return this.c = this.c || new (window.AudioContext || window.webkitAudioContext)() } catch (e) { return null } },
  noise(d, f, q, g, sweep) {
    const c = this.ctx; if (!c) return; if (c.state === 'suspended') c.resume(); const n = c.createBufferSource(), b = c.createBuffer(1, c.sampleRate * d, c.sampleRate), x = b.getChannelData(0);
    for (let i = 0; i < x.length; i++)x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 1.6); n.buffer = b;
    const fl = c.createBiquadFilter(); fl.type = 'bandpass'; fl.frequency.value = f; fl.Q.value = q; if (sweep) fl.frequency.exponentialRampToValueAtTime(sweep, c.currentTime + d);
    const v = c.createGain(); v.gain.value = g; n.connect(fl).connect(v).connect(c.destination); n.start()
  },
  pencil() { this.noise(.34, 3200, 1.2, .10, 2100) }, strike() { this.noise(.2, 2400, 1.4, .12, 1500) }, card() { this.noise(.16, 900, .7, .10, 420) }, key() { this.noise(.05, 1800, 3, .16) }, buzz() { this.noise(.5, 160, 6, .5) }
};

/* ---------- a voice for sentences that were never recorded ---------- */
// the loudspeaker is held only while a voice speaks: after the microphone some phones keep the sound very low, so each voice asks for it;
// but a page that holds it makes the phone ring when the microphone opens or closes, so it is let go of as soon as it is his turn
const Session = {
  t: 0, get type() { try { return navigator.audioSession ? navigator.audioSession.type : '' } catch (e) { return '' } },
  set(t) { clearTimeout(this.t); try { const a = navigator.audioSession; if (a && a.type !== t) a.type = t } catch (e) { } },
  rest() { clearTimeout(this.t); this.t = setTimeout(() => { if (!Snd.done && !Voice.on && $('.turn:not(.pk), .sayit')) this.set('auto') }, 260) }
};
// when a phone refuses to start a voice by itself, one touch is enough: the button waits in plain sight
const Hear = {
  b: null, show(go) { this.hide(); const b = this.b = el(`<button id="hear">${ic('volume-2')}<span>Écouter la voix</span></button>`); b.onclick = e => { e.stopPropagation(); this.hide(); go() }; $('#app').append(b); if (!calm) b.animate([{ transform: 'translate(-50%,30px)', opacity: 0 }, { transform: 'translate(-50%,0)', opacity: 1 }], { duration: 320, easing: 'cubic-bezier(.2,.8,.25,1)' }) },
  hide() { if (this.b) { this.b.remove(); this.b = null } }
};
const Voice = {
  tts: null, tok: 0, told: 0,
  // in Safari and on a phone, the voice of the page waits for a button of its own, drawn elsewhere, and nothing is heard meanwhile: there, the voice of the device speaks first
  plat: null, async init() { try { const t = window.claude && window.claude.use ? await window.claude.use('tts') : null, saf = /iP(hone|ad|od)/.test(navigator.userAgent) || (/Safari/.test(navigator.userAgent) && !/Chrom|Edg|Android/.test(navigator.userAgent)) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1); if (!t) return; if (saf || /Firefox/.test(navigator.userAgent)) this.plat = t; else this.tts = t } catch (e) { this.tts = null } },
  stop() { this.tok++; try { const t = this.pon && (this.tts || this.plat); this.pon = 0; if (t && t.stop) this.stp = Promise.resolve(t.stop()).catch(() => { }) } catch (e) { } try { if (speechSynthesis.speaking || speechSynthesis.pending) { speechSynthesis.cancel(); this.cut = Date.now() } } catch (e) { } },
  man: who => /^(m|m2|me|cliente|radio)$/.test(who || ''),
  best(lang, who) {
    const man = this.man(who), M = /otoya|hattori|ichiro|keita|daichi|naoki|takumi/i, F = /kyoko|o-?ren|nanami|haruka|ayumi|sayaka|mizuki|google/i; let v = []; try { v = speechSynthesis.getVoices() } catch (e) { } v = v.filter(x => x.lang.replace('_', '-').toLowerCase().startsWith('ja'));
    const score = x => (/natural|neural|premium|enhanced|siri/i.test(x.name) ? 6 : 0) + (/google/i.test(x.name) ? 4 : 0) + (/kyoko|o-?ren|otoya|hattori|nanami|keita/i.test(x.name) ? 3 : 0) + ((man ? M : F).test(x.name) ? 3 : (man ? F : M).test(x.name) ? -2 : 0) - (/eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(x.name) ? 20 : 0);
    return v.sort((a, b) => score(b) - score(a))[0]
  },
  none() { if (Date.now() - this.told > 6e3) { this.told = Date.now(); toast('Cet appareil ne peut pas lire cette phrase') } return false },
  on: 0, async speak(text, o) { const me = ++this.on; try { return await this.speak1(text, o) } finally { if (me === this.on) { this.on = 0; Session.rest() } } },
  async speak1(text, { onWord, onStart, who } = {}) {
    Snd.stop(); const lang = 'ja', kj = Fu.words(jpOf(text)), words = kj.length === text.trim().split(/\s+/).length ? text.trim().split(/\s+/) : Fu.words(Ja.key(jaOf(text))), slow = S.slow ? SNAIL : 1, me = ++this.tok; { const one = Fu.words(jaOf(text)); text = one.length === 1 && Fu.K.test(one[0]) ? Fu.seg(one[0]).map(([t, r]) => r || t).join('') : kj.join('') } text = { は: 'わ', へ: 'え', を: 'お' }[text] || text; Session.set('playback');
    const est = words.map(w => .05 + Ja.mora(w).length * .135 + (/[.!?…]$/.test(w) ? .28 : /[,;:]$/.test(w) ? .14 : 0));
    const at = ms => { let s = ms / 1000 * slow, i = 0; while (i < est.length && s > est[i]) { s -= est[i]; i++ } return i };
    const clock = () => { const t0 = performance.now(); const f = () => { if (this.tok !== me) return; onWord && onWord(Math.min(at(performance.now() - t0), words.length - 1)); requestAnimationFrame(f) }; f() };
    // a stop still on its way would silence the next sentence: it is waited for
    if (this.tts && this.stp) { const s = this.stp; this.stp = null; await Promise.race([s, wait(400)]); if (this.tok !== me) return false }
    if (this.tts) {
      let off = () => { }, o2 = () => { }; try {
        off = this.tts.onPosition(({ ms }) => { if (this.tok === me) onWord && onWord(Math.min(at(ms), words.length - 1)) }) || off; o2 = this.tts.onState(({ state }) => { if (state === 'speaking' && this.tok === me) onStart && onStart() }) || o2;
        this.pon = 1; await this.tts.speak(text, { language: 'ja', rate: slow, voice: Voice.man(who) ? 'rounded' : 'airy' }); off(); o2(); if (this.tok === me) { this.pon = 0; onWord && onWord(1e4) } return true
      } catch (e) { try { off(); o2() } catch (x) { } if (this.tok !== me || (e && e.code === 'stopped')) return false; this.pon = 0; if (e && e.code === 'not_granted') { this.tts = null; onWord && onWord(1e4); return this.none() } }
    }
    if (!('speechSynthesis' in window)) { onWord && onWord(1e4); return this.none() }
    // a phone forgets a sentence that comes right after another one was cut
    { const g = 90 - (Date.now() - (this.cut || 0)); if (g > 0) { await wait(g); if (this.tok !== me) return false } }
    // the voice of the device; if nothing starts, a button asks for one touch, then we give up quietly
    return new Promise(res => {
      let tries = 0, over = false; const fin = ok => { if (over) return; over = true; if (this.tok === me) this.tok++; onWord && onWord(1e4); res(ok) };
      const go = () => {
        if (this.tok !== me) return fin(false); tries++; let started = false, b = false; const u = this.u = new SpeechSynthesisUtterance(text), v = this.best(lang, who); if (v) u.voice = v; u.lang = v ? v.lang : 'ja-JP'; u.rate = slow;
        const pos = []; { let p = 0; const same = kj.length === words.length; words.forEach((w, i) => { pos.push(same ? p : Math.round(i / words.length * text.length)); if (same) p += kj[i].length }) }
        u.onstart = () => { started = true; onStart && onStart(); setTimeout(() => { if (!b && this.tok === me) clock() }, 350) };
        u.onboundary = e => { if (e.name === 'sentence' || this.tok !== me) return; b = true; let i = 0; while (i + 1 < pos.length && pos[i + 1] <= e.charIndex) i++; onWord && onWord(i) };
        const no = () => { if (over || started) return; if (this.tok !== me) return fin(false); if (tries < 2) { try { speechSynthesis.cancel() } catch (e) { } return Hear.show(go) } if (this.plat) { over = true; this.pon = 1; return void this.plat.speak(text, { language: 'ja', rate: slow, voice: Voice.man(who) ? 'rounded' : 'airy' }).then(() => true, () => this.tok === me && this.none()).then(r => { this.pon = 0; onWord && onWord(1e4); res(!!r) }) } this.none(); fin(false) };
        u.onend = () => started ? fin(true) : no(); u.onerror = () => started ? fin(false) : no(); try { speechSynthesis.resume(); speechSynthesis.speak(u) } catch (e) { return no() } setTimeout(no, 2200)
      }; go()
    });
  }
};
// one door for every voice: the recording if there is one, the live voice otherwise
const say = (id, text, o = {}) => id && Snd.has(id) ? Snd.play(id, o) : Voice.speak(text, o);

/* ---------- answers to choose from: each one can be heard before it is chosen ---------- */
// data: what the button carries; id: its recording, when there is one
const optJ = (k, n, { data = n, fil = 0, id = '', cls = '', sub = '', at = 'o', kbd = 1 } = {}) => `<div class="optw"><button class="opt ${cls}" data-${at}="${esc(data)}">${fil ? '<i class="fil"></i>' : ''}${kbd ? `<kbd>${n + 1}</kbd>` : ''}<span class="ot">${jx(k)}${sub}</span></button><button class="osay" data-say="${esc(k)}" data-id="${esc(id || '')}" aria-label="Écouter cette réponse">${ic('volume-2')}</button></div>`;
// what these lines mean stays hidden until it is asked for, so that they have to be read, or heard
const holdTip = () => { if ((S.held || 0) < 2) { S.held = (S.held || 0) + 1; save(); toast('Reste appuyé sur un mot pour savoir ce qu’il veut dire', 1) } };
const seeBtn = () => `<button class="chip" data-k="see" aria-pressed="false">${ic('languages')}<span>Traduction</span></button>`, see = (l, b) => { const on = l.classList.toggle('seen'); b.classList.toggle('on', on); b.setAttribute('aria-pressed', on) };
let sayT = 0; const sayOne = async (k, b, id) => { const me = ++sayT, t = $$('.turn').find(x => x.on); t && t.pause(); $$('.osay.on,.tile.on').forEach(x => x.classList.remove('on')); b && b.classList.add('on'); await say(id || null, k); if (me !== sayT) return; b && b.classList.remove('on'); t && t.isConnected && t.open() };
addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-say]'); if (!b) return; e.stopPropagation(); e.preventDefault(); sayOne(b.dataset.say, b, b.dataset.id) }, true);

/* ---------- subtitles that light up with the voice ---------- */
// one sentence, word by word: kanji with their reading above, the small words a little lighter
function subLine(text, { mask, cls = '' } = {}) {
  text = String(text || ''); const m = (mask || []).map(x => x.toLowerCase().replace(/[^\p{L}\p{N}']/gu, '')), W = jaW(text), R0 = text.split(/\s+/), R = R0.length === W.length ? R0 : Ja.key(W.join(' ')).split(' '), p = el(`<p class="en ${cls}" lang="ja"></p>`); p.dataset.k = text; if (!text) return Object.assign(p, { light() { } });
  p.innerHTML = Fu.line(W, (w, i) => { const r = (R[i] || '').toLowerCase().replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ''), bare = r.replace(/[^\p{L}\p{N}']/gu, ''), hide = m.includes(bare); return `<span class="w${hide ? ' hid' : ''}${Fu.small(w) ? ' pt' : ''}" data-i="${i}" data-w="${esc(bare)}" data-r="${esc(r)}">${hide ? '●●●' + ((Fu.plain(w).match(/[、。！？…」]+$/) || [''])[0]) : Fu.html(w)}</span>` });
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
    if (this.dead) return false; Snd.stop(); const r = this.r = new SR(); r.lang = 'ja-JP'; r.interimResults = true; r.continuous = false; r.maxAlternatives = 1; let txt = '';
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

/* where he answers by writing: his own keyboard is enough, the letters turn into hiragana as he types */
function answerBar({ hints = [], ph, onSend, big = true, value = '' }) {
  const b = el(`<div class="ans"><div class="hints" hidden></div><p class="ime" lang="ja" aria-live="polite"></p><div class="row"><button class="rb" data-a="hint" aria-label="Indice">${ic('lightbulb')}</button>
  <div class="fld"><textarea rows="1" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" placeholder="${esc(ph || 'Tape comme tu l’entends')}" aria-label="Réponse"></textarea></div>
  <button class="mic" data-a="mic" aria-label="Parler">${ic('mic')}</button><button class="mic snd" data-a="send" aria-label="Envoyer" hidden>${ic('send')}</button></div><p class="mics" aria-live="polite"></p></div>`);
  const t = $('textarea', b), mic = $('[data-a=mic]', b), snd = $('[data-a=send]', b), h = $('.hints', b), st = $('.mics', b), im = $('.ime', b); let on = false; t.value = value;
  const chips = x => { h.innerHTML = x.map(y => `<button class="chip" data-v="${esc(y)}">${jx(y)}</button>`).join(''); $('[data-a=hint]', b).hidden = !x.length }; chips(hints);
  const fit = () => { t.style.height = 'auto'; t.style.height = Math.min(t.scrollHeight, 120) + 'px'; const f = !!t.value.trim(), k = typed(t.value); im.textContent = f && k !== t.value ? k : ''; snd.hidden = !f || on; mic.hidden = (f && !on) || (Mic.dead && !on); if (Mic.dead && !f) snd.hidden = false };
  const tip = () => st.textContent = Mic.dead ? 'Tu peux aussi dicter avec le micro du clavier' : '';
  const send = () => { const v = t.value.trim(); if (!v) { t.focus(); return } if (on) { on = false; Mic.cut(); b.classList.remove('live'); st.textContent = '' } t.value = ''; fit(); onSend(typedKey(v)) };
  h.onclick = e => { const c = e.target.closest('.chip'); if (c) { t.value = jpPlain(c.dataset.v).replace(/[…。]/g, '') + ' '; t.focus(); fit() } };
  b.onclick = e => {
    const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return;
    if (a.a === 'hint') h.hidden = !h.hidden; if (a.a === 'send') send();
    if (a.a === 'mic') { if (on) { Mic.stop(); return } on = Mic.listen({ onText: x => { t.value = jpPlain(x); fit() }, onEnd: (x, dead) => { on = false; b.classList.remove('live'); st.textContent = dead ? 'Micro indisponible. Écris ta réponse.' : ''; fit() } }); if (on) { b.classList.add('live'); st.textContent = 'J’écoute. Touche encore quand tu as fini.' } else tip(); fit() }
  };
  t.oninput = fit; t.onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); send() } };
  requestAnimationFrame(() => { fit(); tip() }); b.focusIn = () => t.focus(); b.setHints = chips; return b
}

/* ---------- Claude ---------- */
const AI = {
  fn: null, state: 'wait',
  async init() { try { this.fn = window.claude && window.claude.use ? await window.claude.use('sample') : null } catch (e) { this.fn = null } this.state = this.fn ? 'on' : 'off'; document.dispatchEvent(new Event('ai')) },
  msg: { off: 'Il faut ouvrir la page en étant connecté à un compte Claude.', not_granted: 'Claude n’est pas autorisé. Recharge la page pour choisir à nouveau.', sampling_disabled: 'Claude n’est pas disponible sur ce compte.', rate_limited: 'Limite d’utilisation presque atteinte. Réessaie plus tard.', session_expired: 'Reconnecte-toi à Claude.', refused: 'Pas de réponse possible. Essaie de le dire autrement.' },
  why(e) { return this.msg[e && e.code] || 'Problème de connexion. Réessaie.' },
  // the answer comes back as "key: value" lines, handed over as soon as each line is complete
  async lines(prompt, onLine, { effort = 'low', signal, cache = false } = {}) {
    if (!this.fn) throw { code: 'off' }; let buf = '', n = 0;
    const eat = (s, end) => { buf = s; const a = buf.split('\n'); const stop = end ? a.length : a.length - 1; for (; n < stop; n++) { const x = a[n].trim(); if (!x) continue; const m = x.match(/^([a-z]{2,6}):\s*(.*)$/i); if (m) { const k = m[1].toLowerCase(), v = m[2].trim(); onLine(k, FRK.test(k) ? curly(v) : v) } else onLine('', x) } };
    try { const r = await this.fn(prompt, { effort, signal, cache, onText: ({ text }) => eat(text, false) }); eat(r.text, true); return r.text }
    catch (e) { if (e && (e.code === 'not_granted' || e.code === 'sampling_disabled')) { this.state = 'off'; this.fn = null } throw e }
  }
};
// "a || b": Japanese pieces get their readings, French ones their typography
const parts = s => s.split('||').map(x => x.trim()).map(x => Ja.J.test(x) && !/[a-zà-ÿ]{3}/i.test(x) ? Fu.fix(x) : curly(x));
const FRK = /^(core|feel|alt|trap|why|ja|here|sum|end|pos|next)$/;
// how Japanese has to be written for him, everywhere
const WRITE = 'Write Japanese in its normal writing (kanji, hiragana, katakana), never in romaji. Put a space between words, small words included, and right after each group of kanji its reading in hiragana between braces, like this: 私{わたし} は 毎日{まいにち} 東京{とうきょう} で 働{はたら}いて います。 The same goes for any Japanese word inside a French sentence.';
// the words he chose to learn come back in what Claude writes for him
const wanted = () => { const w = cards().filter(c => c.jx && jpPlain(c.jx).length < 16).sort((a, b) => b.t - a.t).slice(0, 14).map(c => jpPlain(c.jx)); return w.length > 2 ? ` Words and expressions he chose to learn: ${w.join('、')}. When it is natural, and never more than one per answer, use one of them.` : '' };
const learner = () => `The learner is a French speaker who learned Japanese by ear and is now learning to read. His spoken level is ${lvText(L().lv)} on a scale where 1.0 is beginner, 2.0 is JLPT N4, 3.0 is N3, 4.0 is N2. ${WRITE} All explanations are in French, addressing him as "tu". He is an intelligent adult: never childish, never gushing.${wanted()}`;
const LN = () => 'Japanese';

/* ---------- mistakes French speakers often make, caught without Claude ---------- */
const TRAPS = [
  [/\bo suki\b/i, 'が 好{す}き です', '好{す}き s’emploie avec が : 犬{いぬ} が 好{す}き です。'], [/\bo (hoshii|wakari\w*|wakaru|deki\w+)\b/i, 'が …', 'Avec ほしい, 分{わ}かる et できる, la chose prend が, pas を.'], [/\bo (ai(mashita|masu|tai)|atta|au)\b/i, 'に 会{あ}う', 'On rencontre quelqu’un avec に : 友達{ともだち} に 会{あ}いました。'], [/\bo (nori\w+|notta|noru)\b/i, 'に 乗{の}る', 'On monte dans quelque chose avec に : バス に 乗{の}ります。'],
  [/\bde sunde\b/i, 'に 住{す}んで います', 'Habiter quelque part : に, pas で.'], [/\b(oishii|takai|yasui|atsui|samui|tanoshii|omoshiroi|muzukashii|warui|ureshii|hayai|osoi|itai|isogashii) deshita\b/i, '〜かった です', 'Un adjectif en 〜い se met lui-même au passé : おいしい → おいしかった です。'], [/\bii deshita\b|\biikatta\b/i, 'よかった です', 'いい est irrégulier : au passé, よかった.'],
  [/\b(oishii|takai|yasui|atsui|samui|tanoshii|omoshiroi|muzukashii|ii) (ja|de wa|dewa) (nai|arimasen)\b/i, '〜くない です', 'La négation d’un adjectif en 〜い se fait dans l’adjectif : 高{たか}い → 高{たか}くない です。'], [/\b(akai|aoi|shiroi|kuroi|ōkii|chiisai|takai|yasui|atarashii|furui|oishii|omoshiroi) no (?!wa\b|ga\b|o\b|ni\b|desu\b|de\b)\w+/i, '赤{あか}い 傘{かさ}', 'Pas de の entre un adjectif en 〜い et le nom : 赤{あか}い 傘{かさ}。'],
  [/\b(watashi|boku) ?-?san\b/i, '私{わたし}', 'Jamais 〜さん pour soi.'], [/\b(masu|mashita|masen) (desu|deshita(?! ))\b/i, '〜ます', 'Pas de です après un verbe en 〜ます : la phrase est déjà polie.'], [/\bkirei(katta|kunai)\b/i, 'きれい でした、 きれい じゃ ない です', 'きれい a l’air d’un adjectif en 〜い, mais se comporte comme un nom.'], [/\bto omoimashita\b.*\bdesu to\b|\bdesu to omoimasu\b/i, 'だ と 思{おも}います', 'Devant と 思{おも}います, la forme simple : だ, pas です.'], [/\bamari \w+(masu|mashita)\b/i, 'あまり 〜ません', 'あまり appelle une négation : あまり 食{た}べません。']
];
const trap = t => TRAPS.filter(x => x[0].test(t)).slice(0, 2);
// looks at one sentence of his: better version, meaning, reason
async function checkLine(said, context, onDone) {
  const local = trap(said).map(t => ({ hint: t[1], why: t[2] })); if (!AI.fn) return onDone({ local });
  const o = { local }; try {
    await AI.lines(`${learner()}\nContext: ${context}\nHe said in Japanese: "${jpPlain(said)}"\n\nJudge it the way a kind, exacting teacher would. The text comes from speech recognition or was typed by ear: ignore spelling, the choice of kanji, long vowels, word breaks and punctuation. If part of it is in French, supply the missing Japanese. Answer with only these lines:\nok: yes (natural enough that a native speaker would not notice) or almost or no\nbetter: the most natural way to say what he meant, in Japanese, keeping his meaning, his level of politeness and as many of his words as possible (if ok is yes, repeat his sentence cleaned up)\nja: that sentence in natural French\nwhy: the one most useful point, in French, one or two short sentences, concrete (if ok is yes, say what makes it work)`, (k, v) => { if (k === 'better') o.better = jpNote(parts(v)[0]); else if (['ok', 'ja', 'why'].includes(k)) o[k] = v });
  } catch (e) { o.err = e } onDone(o)
}

// the same idea in other words: each one can be heard and kept
const otherChip = text => {
  const c = el(`<button class="chip">${ic('messages-square')}Autres façons de le dire</button>`); c.onclick = () => {
    const d = el('<div class="oth"></div>'); c.replaceWith(d); const row = o => { const r = el(`<div class="ow"><button class="owt"><b>${jx(o.t)}</b><small>${esc(o.n)}</small></button><button class="rb" aria-label="Ajouter au carnet">${ic('star')}</button></div>`); $('.owt', r).onclick = () => { $$('.ow', d).forEach(x => x.classList.toggle('on', x === r)); say(null, o.t).then(() => r.classList.remove('on')) }; $('.rb', r).onclick = e => { addCard({ en: o.t, jx: jaOf(o.t), ja: o.ja, ex: [[o.t, o.ja]], feel: o.n, src: 'other' }); e.currentTarget.classList.add('on') }; return r };
    const go = async () => { const w = el('<p class="wt3"><span class="wt"><i></i><i></i><i></i></span></p>'), out = []; d.replaceChildren(w);
      try { await AI.lines(`${learner()}\nHe has just learnt this in Japanese: "${jpPlain(text)}"\n\nGive three other natural ways to say the same thing in Japanese, as people really say it. Same meaning, nothing added, but really different wordings: for example a simpler one, a relaxed one between friends, a more polite one. Answer with only these lines, one per way:\nway: the sentence, in Japanese || when to use it or what it changes, in French, ten words at most || its French translation`, (k, v) => { if (k !== 'way') return; const q = parts(v); if (!Ja.J.test(q[0]) || out.length > 3) return; const o = { t: jpNote(q[0], 1), n: q[1] || '', ja: q[2] || '' }; if (jpPlain(o.t) === jpPlain(text)) return; out.push(o); w.before(row(o)) }) } catch (e) { }
      w.remove(); if (!out.length) { const b = el('<button class="chip">Réessayer</button>'); b.onclick = go; d.replaceChildren(b) } }; go()
  }; return c
};

/* ---------- vocabulary cards ---------- */
const cid = s => s.toLowerCase().normalize('NFC').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().slice(0, 60);
// a card keeps its own writing: the key says how it sounds, two words that sound the same stay apart
const cardJ = c => c.jx || jaOf(c.en);
function addCard(c, quiet) {
  let id = cid(c.en); if (!id) return null; const C = L().cards, jw = c.jx || JPT[c.en] || JPT[c.en[0].toUpperCase() + c.en.slice(1)] || (Ja.J.test(c.jp || '') ? Fu.fix(c.jp) : '') || Ja.toKana(c.en); while (C[id] && C[id].jx && Fu.plain(C[id].jx) !== Fu.plain(jw) && /[一-龯]/.test(C[id].jx) && /[一-龯]/.test(jw)) id += ' 2';
  const old = C[id]; if (old && !old.x) { if (!quiet) toast('Déjà dans le carnet'); return old } C[id] = Object.assign({ id, n: 0, iv: 0, due: Date.now(), t: Date.now() }, c, { en: c.en, x: 0, ja: curly(c.ja || ''), jx: jw }, c.ex ? { ex: c.ex.map(x => [x[0], curly(x[1] || ''), x[2] || jaOf(x[0])]) } : {}); save(); if (!quiet) toast('Ajouté au carnet'); badge(); return C[id]
}
// at the start, every writing that was saved goes back behind its key
const jpLoad = () => { const o = L(); jpIn(o.jpx); Object.values(o.cards).forEach(c => { if ((c.jx || c.jp) && !JPT[c.en]) JPT[c.en] = c.jx || c.jp; (c.ex || []).forEach(x => { if (x[2] && !JPT[x[0]]) JPT[x[0]] = x[2] }) });[...(o.gen || []), ...(o.gr || []), ...(o.gg || []), ...(o.talk || [])].forEach(x => x && jpIn(x.j)) };
// the first version showed Latin letters: what Claude had written in that form is asked again when it is needed
const jpMove = () => { if ((S.v || 1) > 1) return; const o = S.ja; o.gen = []; o.gr = []; o.gg = []; o.look = {}; delete S.kj; S.v = 2; save() };
const cards = () => Object.values(L().cards).filter(c => !c.x);
const dueCards = () => cards().filter(c => c.due <= Date.now()).sort((a, b) => a.due - b.due);
function grade(c, g) { c.n++; if (g === 0) { c.iv = 0; c.lap = (c.lap || 0) + 1; c.due = Date.now() + 6e5 } else { c.iv = g === 1 ? Math.max(1, c.iv * 1.4) : c.iv ? c.iv * 2.5 : 2; c.due = Date.now() + c.iv * DAY - 36e5 } save(); badge() }
function badge() { const n = dueCards().length, b = $('#dock [data-go=words] i'); if (b) { b.textContent = n > 99 ? '99+' : n; b.hidden = !n } }

/* ---------- small windows ---------- */
let toastT = 0; function toast(t, up) { let b = $('#toast'); b.textContent = t; b.classList.toggle('up', !!up); b.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => b.classList.remove('on'), up ? 3200 : 1900) }
function sheet(html, { onClose } = {}) {
  const w = el(`<div class="shw"><div class="shb"></div><section class="sheet" role="dialog" aria-modal="true" tabindex="-1"><div class="shin"></div><button class="shx" aria-label="Fermer">${ic('chevron-down')}</button></section></div>`);
  $('.shin', w).append(typeof html === 'string' ? el(`<div>${html}</div>`) : html); $('#app').append(w); requestAnimationFrame(() => w.classList.add('on')); const f = document.activeElement;
  w.close = () => { w.classList.remove('on'); removeEventListener('keydown', k, true); setTimeout(() => w.remove(), 260); onClose && onClose(); f && f.focus && f.focus({ preventScroll: true }) };
  const k = e => { if (e.key === 'Escape') { e.preventDefault(); w.close() } }; addEventListener('keydown', k, true); $('.shb', w).onclick = $('.shx', w).onclick = w.close; $('.sheet', w).focus({ preventScroll: true }); return w
}
const levelSheet = after => { const w = sheet(`<h3>Niveau</h3><p class="mut">Il bouge un peu à chaque réponse. Trop facile ou trop dur : change-le toi-même.</p><div class="dial"><button class="rb big" data-d="-.1" aria-label="Baisser">${ic('minus')}</button><b class="lvn" data-lv></b><button class="rb big" data-d=".1" aria-label="Monter">${ic('plus')}</button></div><div class="lvbar"><i></i></div><p class="lvd"></p>`); const n = $('[data-lv]', w), p = () => { n.dataset.v = n.dataset.v || ''; roll(n, lvText(L().lv)); $('.lvbar i', w).style.width = (L().lv - 1) / 4 * 100 + '%'; const v = L().lv; $('.lvd', w).textContent = v < 1.6 ? 'Lentement, avec des phrases courtes.' : v < 2 ? 'Des mots simples, un peu plus longs à chaque fois.' : v < 2.6 ? 'Une conversation normale, un peu ralentie.' : v < 3.2 ? 'À vitesse réelle, avec des expressions.' : 'Presque comme entre natifs.' }; p(); $('.dial', w).onclick = e => { const b = e.target.closest('[data-d]'); if (b) { setLevel(L().lv + +b.dataset.d); p(); after && after() } } };

/* ---------- moving between screens ---------- */
const VIEWS = {}; const ORDER = ['home', 'seance', 'guichet', 'scene', 'g_story', 'enq', 'radio', 'soir', 'feuil', 'reg', 'g_study', 'g_words', 'heard', 'drill', 'learn', 'kanji', 'test', 'themes', 'words', 'ask', 'talk', 'story'];
const Nav = {
  cur: null, scr: 'home', busy: false,
  async go(name, { from, still, arg } = {}) {
    Snd.stop(); Mic.cut(); const old = this.cur, app = $('#view'), dir = ORDER.indexOf(name) - ORDER.indexOf(this.scr); if (old && old.leave) old.leave();
    const v = el(`<main class="scr" data-name="${name}" tabindex="-1"></main>`); app.append(v); document.body.dataset.scr = name; document.body.classList.remove('deep'); this.scr = name; this.cur = v;
    VIEWS[name](v, arg); const need = { drill: ['oral', 'drill', 'grab', 'scenes', 'listen', 'scenes2'], talk: ['chat', 'scenes', 'scenes2'], story: ['j1'], words: ['daily', 'grab'], heard: ['heard'], learn: ['learn'], test: ['tests', 'learn', 'drill'], themes: ['themes'] }[name]; if (need) setTimeout(() => Packs.warm(...need), 600); $$('#dock button').forEach(b => b.setAttribute('aria-current', b.dataset.go === name ? 'page' : 'false')); badge();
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
// flies one word to its place (html: the word as it is shown)
function fly(from, to, html, cls) {
  if (calm) return Promise.resolve(); const a = $('#app').getBoundingClientRect(), r = from.getBoundingClientRect(), q = to.getBoundingClientRect(), g = el(`<span class="flyer ${cls || ''}">${html}</span>`); $('#app').append(g); const w = g.getBoundingClientRect();
  return g.animate([{ transform: `translate(${r.left - a.left + (r.width - w.width) / 2}px,${r.top - a.top + (r.height - w.height) / 2}px)` }, { transform: `translate(${(r.left + q.left) / 2 - a.left}px,${Math.min(r.top, q.top) - a.top - 26}px) scale(1.12)`, offset: .55 }, { transform: `translate(${q.left - a.left + (q.width - w.width) / 2}px,${q.top - a.top + (q.height - w.height) / 2}px)` }], { duration: 420, easing: 'cubic-bezier(.35,.1,.2,1)' }).finished.catch(() => { }).then(() => g.remove())
}
