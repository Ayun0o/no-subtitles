// The app's own ear. The phone's recogniser rings each time it opens and lowers the voices after; this one listens to the microphone itself and understands inside the phone.
const Own = {
  w: null, lang: null, p: null, n: 0, on: {}, bad: false, PARTS: { fr: [['fr0', 'fr1', 'fr2', 'fr3'], 45942548], en: [['en0', 'en1', 'en2'], 41136502] },
  // on phones and tablets; computers keep their own recogniser, which does not ring
  has: !!window.WEB, // only the version on its own address carries the model files; artifacts do not serve them
  use() { return this.has && !this.bad && S.ear !== 'phone' && (S.ear === 'own' || /iP(hone|ad|od)|Android/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1)) && this.can },
  get can() { return !!(window.Worker && window.WebAssembly && window.DecompressionStream && navigator.mediaDevices && navigator.mediaDevices.getUserMedia && (window.AudioContext || window.webkitAudioContext)) },
  // the model of one language, brought in once (about 45 MB), then kept by the phone
  ready(l = S.lang) {
    if (this.lang === l && this.w) return this.up; if (this.w) this.w.terminate(); this.lang = l; this.p = 0; const w = this.w = new Worker('js/voice-worker.js'), [q, size] = this.PARTS[l], url = x => new URL(x, location.href).href; const t0 = Date.now();
    return this.up = new Promise((ok, no) => {
      const fail = m => { if (this.w !== w) return; this.log({ err: String(m).slice(0, 200) }); this.bad = true; this.p = null; this.w = null; w.terminate(); no({ code: 'ear' }); this.tell() };
      w.onmessage = ({ data: m }) => { if (this.w !== w) return; if (m.e === 'load') { this.p = m.p; return this.tell() } if (m.e === 'ready') { this.p = 1; this.log({ ready: Date.now() - t0 }); this.tell(); return ok() } const f = this.on[m.id]; if (f) return f(m); if (m.e === 'err') fail(m.m) }; w.onerror = e => { e.preventDefault && e.preventDefault(); fail(e.message || 'worker') }; w.postMessage({ do: 'load', parts: q.map(x => url('v/' + x + '.bin')), wasm: url('v/vosk.wasm'), size })
    })
  },
  warm(l) { if (this.use() && !hush() && Mic.can === 'yes') this.ready(l).catch(() => { }) },
  tell() { document.dispatchEvent(new Event('ear')) },
  // a few figures about how it went on this device, kept with her own data, to find out what is wrong if it does not work
  log(o) { try { const a = S.earlog = (S.earlog || []).slice(-11); a.push({ t: Date.now(), l: this.lang, ...o }); save() } catch (e) { } },
  // to 16 000 samples a second
  rate(sr) { const q = sr / 16000, L = Math.max(9, Math.round(q * 10) | 1), h = new Float32Array(L); let s = 0; for (let i = 0; i < L; i++) { const t = i - (L - 1) / 2, c = .92 / q; h[i] = (t ? Math.sin(Math.PI * t * c) / (Math.PI * t) : c) * (.5 - .5 * Math.cos(2 * Math.PI * (i + 1) / (L + 1))); s += h[i] } let tail = new Float32Array(L), at = 0; return x => { const y = new Float32Array(tail.length + x.length); y.set(tail); y.set(x, tail.length); const o = []; for (; at + L + 1 < y.length; at += q) { const k = Math.floor(at), f = at - k; let a = 0, b = 0; for (let i = 0; i < L; i++) { a += y[k + i] * h[i]; b += y[k + 1 + i] * h[i] } o.push((a + (b - a) * f) / s) } const cut = Math.floor(at); tail = y.slice(cut); at -= cut; return Float32Array.from(o) } },
  open(M, { lang = S.lang, onLive = () => { }, onText = () => { }, onEnd = () => { }, onCut = () => { }, onLevel = () => { }, hear = null } = {}) {
    M.cut(); Snd.stop(); Session.set('auto'); const id = ++this.n, s = { kept: '', cur: '', over: 0, want: 1, err: null, tm: 0, t0: Date.now(), pcm: [], up: false, mx: 0 }; let c, st = null, pr = null, down = null; const T0 = performance.now();
    try { c = new (window.AudioContext || window.webkitAudioContext)(); c.resume && c.resume().catch(() => { }) } catch (e) { return false }
    const wakeUp = () => { if (c && c.state !== 'running') c.resume().catch(() => { }) }; ['pointerup', 'touchend', 'click'].forEach(k => addEventListener(k, wakeUp, true)); // on an iPhone, only the end of a touch may start the sound
    const shut = () => { ['pointerup', 'touchend', 'click'].forEach(k => removeEventListener(k, wakeUp, true)); clearTimeout(s.df); onLevel(0); if (pr) { pr.onaudioprocess = null; try { pr.disconnect() } catch (e) { } pr = null } if (st) { st.getTracks().forEach(t => t.stop()); st = null } if (c) { const x = c; c = null; x.close().catch(() => { }) } M.off = Date.now() };
    const send = d => { if (s.up) this.w.postMessage({ do: 'audio', id, d }, [d.buffer]); else s.pcm.push(d) };
    s.fin = (why, A) => { if (s.over) return; s.over = 1; clearTimeout(s.tm); shut(); delete this.on[id]; if (M.s === s) M.s = null; const x = s.cur; onEnd(x, why || s.err || (x ? 'ok' : 'silence'), A && A.length ? A : [x]) };
    // the button is often touched while the last sound is still in the air: a third of a second more
    s.stop = () => { if (s.over || !s.want) return; s.want = 0; setTimeout(finish, pr ? 340 : 0) };
    const finish = () => { if (s.over) return; shut(); const t1 = performance.now(), G = hear ? hear() : null, end = () => { if (s.over) return; s.tm = setTimeout(() => s.fin(), 9000); this.w.postMessage({ do: 'end', id, hear: G || [] }); this.on[id] = m => { if (m.e === 'err') { s.err = 'error'; return s.fin() } if (m.e !== 'end') return; s.cur = m.t; this.log({ s: +((t1 - T0) / 1000).toFixed(1), calc: Math.round(performance.now() - t1), n: m.t.split(' ').length, mx: +s.mx.toFixed(2) }); const A = [m.t, ...m.alts.slice(1).filter(a => a && this.near(a, m.t, lang))].filter(Boolean); if (!s.cur && m.alts[1]) s.cur = ''; s.fin(null, A) } }; s.up ? end() : s.wait = end };
    s.cut = () => { if (s.over) return; s.over = 1; clearTimeout(s.tm); shut(); delete this.on[id]; if (s.up && this.w) this.w.postMessage({ do: 'drop', id }); onCut() }; s.rest = () => { if (s.over) return; const w = this.w; shut(); if (s.up && w) w.postMessage({ do: 'drop', id }); s.fin('rest') };
    M.s = s; this.on[id] = m => { if (s.over) return; if (m.e === 'text' && m.t !== s.cur) { s.cur = m.t; onText(m.t, [m.t]) } };
    this.ready(lang).then(() => { if (s.over) return; this.w.postMessage({ do: 'new', id, rate: 16000 }); s.up = true; s.pcm.forEach(d => this.w.postMessage({ do: 'audio', id, d }, [d.buffer])); s.pcm = []; if (s.wait) s.wait() }, () => { if (!s.over) { s.err = 'error'; s.fin() } });
    navigator.mediaDevices.getUserMedia({ audio: true }).then(async x => {
      if (s.over || !c) { x.getTracks().forEach(t => t.stop()); return } st = x; M.good = 1; if (c.state !== 'running') await Promise.race([c.resume().catch(() => { }), wait(500)]); if (s.over || !c) return; down = this.rate(c.sampleRate); pr = c.createScriptProcessor(4096, 1, 1); const z = c.createGain(); z.gain.value = 0; let lit = 0;
      // nothing at all from the microphone, not even the noise of the room: next time the phone's own recogniser takes over
      s.df = setTimeout(() => { if (s.over || s.mx > 0) return; this.log({ sourd: c ? c.state : '-', sr: c ? c.sampleRate : 0 }); this.deaf = (this.deaf || 0) + 1; if (this.deaf > 1 && SR) this.bad = true; if (this.w) this.w.postMessage({ do: 'drop', id }); s.fin('deaf') }, 3500);
      pr.onaudioprocess = e => { const d = e.inputBuffer.getChannelData(0); let q = 0; for (let i = 0; i < d.length; i += 8) { const a = Math.abs(d[i]); if (a > q) q = a } if (q > s.mx) s.mx = q; if (q) this.deaf = 0; onLevel(q); if (!lit) { lit = 1; onLive() } send(down(d)) }; c.createMediaStreamSource(x).connect(pr); pr.connect(z); z.connect(c.destination)
    }, e => { if (s.over) return; this.log({ refus: e && e.name }); if (M.good) s.err = 'error'; else { s.err = 'blocked'; M.dead = true } s.fin() }); return true
  },
  // heard again among the sentences that could be said here: only believed when it sounds like what was heard freely
  near(a, t, l) { if (!Ph.T[l]) return false; if (!t) return false; const x = Ph.of(a, l), y = Ph.of(t, l); return Ph.pair(y, x, l).c / Math.max(3, x.length) < .42 }
};
// on its own address the app hears by itself, whatever the phone's recogniser can do there; what needs Claude says where to find it
if (Own.has) { if (Own.use()) Mic.dead = false; AI.msg.off = 'この機能は、Claude の中の「No Subtitles」で使えます。ここでは、会話・練習・物語・発音が使えます。' }
