// Long listening. The radio: two people talking at full speed. The evening stories: one quiet voice, for the bed or the train. One recording each; every word is a strip of paper until the text is asked for.
const LG = {
  fr: {
    radio: 'La radio', soir: 'Histoires du soir', rs: n => n ? `${n} émission${n > 1 ? 's' : ''} écoutée${n > 1 ? 's' : ''}` : 'Deux amis, vitesse réelle', ss: n => n ? `${n} histoire${n > 1 ? 's' : ''} écoutée${n > 1 ? 's' : ''}` : 'Au lit, dans le métro', min: s => `${Math.floor(s / 60)} min ${String(Math.round(s % 60)).padStart(2, '0')}`, lv: 'niveau', done: 'Déjà écoutée', play: 'Écouter', on: 'Reprendre', back: 'Retour', dialr: 'Choisir une émission', dials: 'Choisir une histoire', words: 'Les mots',
    redo: 'Redire', text: 'Texte', trad: 'Traduction', sens: 'Sens', slow: 'Lent', m10: 'Reculer de dix secondes', p10: 'Avancer de dix secondes', pause: 'Pause', pos: 'Où en est la lecture', timer: ['Tout enchaîner', 'S’arrêter après celle-ci', 'S’arrêter après la suivante'], tshort: ['Sans fin', 'Une', 'Deux'],
    q: 'Tu as compris ?', next: 'Suivant', res: (a, b) => `${a} sur ${b}`, keep: 'Des mots à garder', again: 'Réécouter', other: 'Une autre', fin: 'Terminer', night: 'Bonne nuit.', load: 'Je vais chercher la voix…', err: 'La voix n’arrive pas. Vérifie la connexion.', see: 'Touche les bandes pour lire la phrase.', dream: 'Pose le téléphone. L’histoire suivante part toute seule.'
  },
  ja: {
    radio: 'ラジオ', soir: '夜のおはなし', rs: n => n ? `${n}回、聞きました` : 'ふつうの速さで', ss: n => n ? `${n}話、聞きました` : 'ベッドで、電車で', min: s => `${Math.floor(s / 60)}分${String(Math.round(s % 60)).padStart(2, '0')}秒`, lv: 'レベル', done: '聞きました', play: '聞く', on: '続きから聞く', back: '戻る', dialr: '番組を選ぶ', dials: 'お話を選ぶ', words: '言葉',
    redo: 'もう一度', text: '文字', trad: '訳', slow: 'ゆっくり', m10: '10秒戻る', p10: '10秒進む', pause: '一時停止', pos: '再生の位置', timer: ['続けて聞く', 'このお話で止まる', '次のお話で止まる'], tshort: ['ずっと', '1話', '2話'],
    q: '聞き取れましたか？', next: 'つぎへ', res: (a, b) => `${b}問中 ${a}問`, keep: '覚えておきたい言葉', again: 'もう一度聞く', other: 'ほかの回', fin: '終わる', night: 'おやすみなさい。', load: '音声を準備しています…', err: '音声が届きません。通信を確認してください。', see: '紙をタップすると、文が読めます。', dream: '画面を見なくても大丈夫。次のお話は、自動で始まります。'
  }
};
const lt = () => LG[JFR || S.ui === 'fr' ? 'fr' : 'ja'];
// who talks on the radio: name, reading for her, and the stage they share. The order is the order of the figures
const SHOW = {
  fr: { n: 'Deuxième café', ja: '二杯目のコーヒー', m: 'm_rf', w: { I: ['Inès', 'イネス', 0], B: ['Bastien', 'バスティアン', 1] } },
  en: { n: 'Off the Clock', ja: '仕事のあとで', m: 'm_re', w: { D: ['Dana', 'デイナ', 0], M: ['Marcus', 'マーカス', 1] } },
  ja: { n: window.LSHOW, ja: 'Radio Couche-tard', m: 'm_rj', w: { M: ['Misaki', 'ミサキ', 0], D: ['Daichi', 'ダイチ', 1] } }
};
const Longs = {
  all: k => ((window.LONG || {})[S.lang] || []).filter(x => !k || x.k === k), get: id => Longs.all().find(x => x.id === id),
  st(x) { const o = L().lg = L().lg || {}; return o[x.id] = o[x.id] || { n: 0, p: 0 } }, peek: x => (L().lg || {})[x.id] || { n: 0, p: 0 }, seen: x => Longs.peek(x).n > 0, heard: k => Longs.all(k).filter(Longs.seen).length,
  // the first one not heard yet, never far above the level
  first(k) { const A = this.all(k), i = A.findIndex(x => !this.seen(x) && this.peek(x).p > 8), j = i < 0 ? A.findIndex(x => !this.seen(x)) : i; return j < 0 ? 0 : j },
  h: t => JFR ? jx(t) : `<span lang="${S.lang}">${esc(curly(t))}</span>`, sub: x => esc(JFR ? x.t : x.ja), own: x => JFR ? jx(x.ja) : `<span lang="${S.lang}">${esc(curly(x.t))}</span>`,
  rec: x => 'lg_' + x.id,
  // every line can also be played alone: the sound is cut in equal frames, a line is a run of frames of the long file
  cut() { const F = window.LGF || 144; Object.values(window.LONG || {}).flat().forEach(x => { const t = TIMES[this.rec(x)]; if (!t) return; x.s = x.L.map(l => l[3][0] / 100); x.w = x.L.map(l => { let c = 0; return l[3].map((d, i) => { c = i ? c + d : 0; return c / 100 }) }); x.L.forEach((l, n) => { const a = Math.max(0, x.s[n] - .1), b = Math.min(x.T, (x.s[n + 1] || x.T) + .02), f = Math.floor((a + .046) / .024), g = Math.ceil((b + .046) / .024), z = x.s[n] - (f * .024 - .046); if (g * F <= t[2] + F) TIMES[x.id + '_' + n] = [t[0], t[1] + f * F, Math.min(g * F, t[2]) - f * F, ...x.w[n].map(v => +(v + z).toFixed(2))] }) }) }
};
Longs.cut();

/* ---------- the tape: one player, kept from one story to the next so that the phone lets it go on by itself ---------- */
const stillWav = () => { const n = 1102, w = new DataView(new ArrayBuffer(44 + n * 2)), t = (o, x) => [...x].forEach((c, k) => w.setUint8(o + k, c.charCodeAt(0))); t(0, 'RIFF'); w.setUint32(4, 36 + n * 2, true); t(8, 'WAVEfmt '); w.setUint32(16, 16, true); w.setUint16(20, 1, true); w.setUint16(22, 1, true); w.setUint32(24, 22050, true); w.setUint32(28, 44100, true); w.setUint16(32, 2, true); w.setUint16(34, 16, true); t(36, 'data'); w.setUint32(40, n * 2, true); return URL.createObjectURL(new Blob([w], { type: 'audio/wav' })) };
const Reel = {
  a: null, x: null, on: false, cb: {}, raf: 0,
  // a first touch wakes it up
  wake() { if (this.a) return; const a = this.a = new Audio(); a.preload = 'auto'; a.src = stillWav(); a.play().catch(() => { }); a.addEventListener('ended', () => { if (this.x) { this.on = false; this.say('end') } }); a.addEventListener('timeupdate', () => this.x && this.say('time')); a.addEventListener('play', () => { if (this.x) { this.on = true; this.say('state') } }); a.addEventListener('pause', () => { if (this.x) { this.on = false; this.say('state') } }) },
  say(k) { const f = this.cb[k]; f && f() },
  async load(x, at = 0) { this.wake(); this.x = null; const me = this.want = x, u = await Packs.url(Longs.rec(x)); if (this.want !== me) return false; const a = this.a; a.src = u; a.preservesPitch = a.webkitPreservesPitch = true; this.x = x; this.pace(); if (at) { const go = () => { try { a.currentTime = at } catch (e) { } }; a.readyState ? go() : a.addEventListener('loadedmetadata', go, { once: true }) } this.lock(x); return true },
  play() { if (!this.x) return; Snd.stop(); Session.set('playback'); this.pace(); const t = this.a.play(); t && t.catch(e => { if (e && e.name === 'AbortError') return; this.on = false; this.say('state'); Hear.show(() => this.play()) }) },
  pause() { this.a && this.a.pause() }, toggle() { this.on ? this.pause() : this.play() },
  pace() { if (this.a) this.a.playbackRate = this.a.defaultPlaybackRate = S.slow ? .8 : 1 },
  get t() { return this.a && this.x ? this.a.currentTime : 0 }, seek(t) { if (this.x) { this.a.currentTime = clamp(t, 0, this.x.T - .3); this.say('time') } },
  stop() { this.want = null; this.x = null; this.cb = {}; cancelAnimationFrame(this.raf); if (this.a) this.a.pause(); Hear.hide(); try { const m = navigator.mediaSession; if (m) { m.metadata = null; ['play', 'pause', 'seekbackward', 'seekforward', 'nexttrack', 'previoustrack'].forEach(k => { try { m.setActionHandler(k, null) } catch (e) { } }) } } catch (e) { } },
  // the buttons of the locked screen
  lock(x) { try { const m = navigator.mediaSession; if (!m || !window.MediaMetadata) return; const im = MIX[x.img] ? MIX[x.img].b : x.img; m.metadata = new MediaMetadata({ title: JFR ? x.t : x.t, artist: x.k === 'radio' ? (JFR ? SHOW.ja.ja : SHOW[S.lang].n) : lt().soir, artwork: [{ src: new URL(`b/${im}_s.webp`, document.baseURI).href, sizes: '420x562', type: 'image/webp' }] }); const on = (k, f) => { try { m.setActionHandler(k, f) } catch (e) { } }; on('play', () => this.play()); on('pause', () => this.pause()); on('seekbackward', () => this.seek(this.t - 10)); on('seekforward', () => this.seek(this.t + 10)); on('nexttrack', () => this.say('next')); on('previoustrack', () => this.seek(0)) } catch (e) { } }
};

/* ---------- choosing: a dial for the radio, a month of moons for the stories ---------- */
const moon = (p, r = 20) => { p = clamp(p, 0, 1); const c = r + 1, x = Math.abs(1 - 2 * p) * r; return `<svg class="mn" viewBox="0 0 ${2 * c} ${2 * c}" aria-hidden="true"><circle class="mn0" cx="${c}" cy="${c}" r="${r}"/>${p > .995 ? `<circle class="mn1" cx="${c}" cy="${c}" r="${r}"/>` : p > .005 ? `<path class="mn1" d="M${c} ${c - r}A${r} ${r} 0 0 1 ${c} ${c + r}A${x.toFixed(2)} ${r} 0 0 ${p < .5 ? 0 : 1} ${c} ${c - r}"/>` : ''}</svg>` };
const longLobby = k => (v, arg) => {
  const A = Longs.all(k), T = lt(), SH = SHOW[S.lang], pos = n => 5 + n / (A.length - 1) * 90; let i = Math.max(0, arg && arg.id ? A.findIndex(x => x.id === arg.id) : Longs.first(k)), cur = null; v.leave = () => { cur && cur.off(); Reel.stop(); Nav.deep(false) };
  const lobby = () => {
    Nav.deep(true); cur = null; Reel.stop(); v.className = `scr dark lgl ${k}`; v.innerHTML = `<div class="lgp" data-land><div class="lgs"></div><div class="grad"></div></div><div class="lgi"></div><div class="lgd" role="slider" tabindex="0" aria-label="${k === 'radio' ? T.dialr : T.dials}" aria-valuemin="1" aria-valuemax="${A.length}"></div><div class="jqf"><button class="rb" data-b aria-label="${T.back}">${ic('arrow-left')}</button><button class="rb lgwb" data-w aria-label="${T.words}">${ic('bookmark')}</button><button class="btn" data-p></button></div>`;
    const D = $('.lgd', v), I = $('.lgi', v), P = $('.lgs', v); D.innerHTML = k === 'radio' ? `<div class="dl">${A.map((x, n) => `<i class="${Longs.seen(x) ? 'ok' : ''}" style="left:${pos(n).toFixed(2)}%">${n % 2 && A.length > 10 ? '' : n + 1}</i>`).join('')}<u></u></div>` : `<div class="mns">${A.map((x, n) => `<i class="${Longs.seen(x) ? 'ok' : ''}">${moon((n + 1) / A.length, 13)}</i>`).join('')}</div>`;
    const paint = dir => {
      const x = A[i], s = Longs.peek(x), n = el(`<div class="shot">${living(x.img, { full: 1 })}</div>`), o = P.lastElementChild; P.append(n); if (o && dir && !calm) { n.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)' }); o.animate([{ transform: 'none' }, { transform: `translateX(${dir * -40}%)` }], { duration: 420, easing: 'cubic-bezier(.3,.7,.2,1)' }).onfinish = () => o.remove(); setTimeout(() => o.remove(), 520) } else o && o.remove(); while (P.children.length > 3) P.firstElementChild.remove();
      I.innerHTML = `<p class="lgn">${k === 'radio' ? `${ic('radio')}<b>${Longs.h(SH.n)}</b>${JFR ? '' : `<small>${SH.ja}</small>`}` : `${ic('moon')}<b>${T.soir}</b>`}</p><h2>${Longs.own(x)}</h2><p class="lgu">${Longs.sub(x)}</p><p class="lgm"><span>${T.min(x.T)}</span><span>${T.lv} ${x.d.toFixed(1)}</span>${s.n ? `<span class="ok">${ic('check')}${T.done}</span>` : ''}</p>`; if (dir && !calm) I.animate([{ opacity: 0, transform: `translateX(${dir * 22}px)` }, { opacity: 1, transform: 'none' }], { duration: 300 });
      D.setAttribute('aria-valuenow', i + 1); D.setAttribute('aria-valuetext', x.t); if (k === 'radio') $('u', D).style.left = pos(i) + '%'; else $$('i', D).forEach((m, q) => m.classList.toggle('on', q === i)); $('[data-p]', v).innerHTML = ic('play') + (s.p > 8 && s.p < x.T - 8 ? T.on : T.play); $('[data-w]', v).hidden = !s.n; clearTimeout(v.pre); v.pre = setTimeout(() => Packs.warm(PACKS[(TIMES[Longs.rec(x)] || [0])[0]]), 700)
    };
    const to = n => { n = clamp(n, 0, A.length - 1); if (n === i) return; const d = n > i ? 1 : -1; i = n; k === 'radio' ? Fx.noise(.13, 1700, .5, .07, 700) : Fx.card(); paint(d) }, at = e => { const r = D.getBoundingClientRect(); const q = (e.clientX - r.left) / r.width; to(k === 'radio' ? Math.round((q * 100 - 5) / 90 * (A.length - 1)) : Math.floor(q * A.length)) }; paint(0);
    D.onpointerdown = e => { try { D.setPointerCapture(e.pointerId) } catch (x) { } at(e); D.onpointermove = at }; D.onpointerup = D.onpointercancel = () => D.onpointermove = null; D.onkeydown = e => { const q = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (q) { e.preventDefault(); to(i + q) } }; swipe($('.lgp', v), dx => to(i + (dx < 0 ? 1 : -1)));
    v.onclick = e => { const q = s => e.target.closest(s); if (q('[data-b]')) return Nav.go('g_story'); if (q('[data-w]')) return void longWords(A[i]); if (q('[data-p]')) { Reel.wake(); v.onclick = null; cur = new Listen(v, A, i, n => { i = n; lobby() }) } }
  };
  lobby()
};
// the expressions of a show or a story, each in the line it comes from
const keepHtml = x => `<div class="tkeep">${x.keep.map(([w, m, n], i) => { const c = L().cards[cid(w)]; return `<div class="kp"><div class="kh"><b>${Longs.h(w)}</b><span>${esc(m)}</span><button class="rb${c && !c.x ? ' on' : ''}" data-kp="${i}" aria-label="${gt().keep}">${ic('star')}</button></div><div data-kx="${i}"></div></div>` }).join('')}</div>`;
const keepWire = (h, x) => { $$('[data-kx]', h).forEach(d => { const l = x.L[x.keep[+d.dataset.kx][2]]; d.append(wordEx(l[1], l[2], x.id + '_' + x.keep[+d.dataset.kx][2])) }); h.addEventListener('click', e => { const b = e.target.closest('[data-kp]'); if (!b) return; const [w, m, n] = x.keep[+b.dataset.kp], l = x.L[n]; addCard({ en: w, ja: m, ex: [[l[1], l[2]]], src: x.k }); b.classList.add('on') }) };
const longWords = x => { const w = sheet(`<h3>${lt().keep}</h3>${keepHtml(x)}`); keepWire(w, x) };

/* ---------- listening ---------- */
class Listen {
  constructor(v, A, i, back) { this.v = v; this.A = A; this.back = back; this.k = A[i].k; this.left = this.k === 'soir' ? (S.nap === undefined ? 1 : S.nap) : 1; Nav.deep(true); this.start(i) }
  get x() { return this.A[this.i] }
  async start(i, auto) {
    Reel.pause(); this.i = i; this.n = -1; this.wi = -2; this.done = 0; this.sum = 0; this.was = 0; this.open = 0; const x = this.x, T = lt(), k = this.k, SH = SHOW[S.lang], v = this.v, s = Longs.st(x);
    v.className = `scr dark lgx ${k}${S.lgt ? '' : ' mk'}${S.lgj ? ' trd' : ''}`; v.innerHTML = `<div class="lgv"><div class="lgs">${living(k === 'radio' ? SH.m : x.img, { full: 1 })}</div><div class="grad"></div>${k === 'soir' ? `<div class="lgo">${moon(0, 34)}</div>` : ''}</div>
      <div class="lgw"><p class="lgq">${k === 'radio' ? '' : `<span>${Longs.own(x)}</span>`}</p><div class="lgy" aria-live="off"><p class="wtl">${T.load}</p></div></div>
      <div class="lgc"><div class="lgr"><time>0:00</time><input type="range" min="0" max="${Math.round(x.T * 10)}" value="0" aria-label="${T.pos}"><time>${this.mm(x.T)}</time></div>
      <div class="lgt">${[['slow', 'snail', T.slow, S.slow], ['redo', 'rotate-ccw', T.redo, 0], ['text', 'captions', T.text, S.lgt], ['trad', 'languages', T.trad, S.lgj], ...(k === 'soir' ? [['nap', 'timer', T.tshort[this.left] || T.tshort[0], this.left]] : [])].map(([a, c, t, on]) => `<button data-a="${a}" class="${on ? 'on' : ''}"${a === 'nap' ? ` aria-label="${T.timer[this.left] || T.timer[0]}"` : ''}>${ic(c)}<span>${t}</span></button>`).join('')}</div>
      <div class="lgb"><button class="rb" data-a="x" aria-label="${T.back}">${ic('x')}</button><button class="rb" data-a="m" aria-label="${T.m10}">${ic('rewind')}<small>10</small></button><button class="rb big play" data-a="p" aria-label="${T.play}">${ic('pause')}</button><button class="rb" data-a="f" aria-label="${T.p10}">${ic('fast-forward')}<small>10</small></button><button class="rb" data-a="n" aria-label="${T.other}">${ic('skip-forward')}</button></div></div>`;
    this.Y = $('.lgy', v); this.R = $('input', v); this.t0 = $('.lgr time', v); this.fig = $$('.lgv .ctw', v); this.wire(); const at = s.p > 8 && s.p < x.T - 8 ? Math.max(0, this.lineAt(x, s.p)) : 0;
    let ok = false; try { ok = await Reel.load(x, at ? x.s[at] - .15 : 0) } catch (e) { if (this.v.isConnected && !this.gone) this.Y.innerHTML = `<p class="wtl">${T.err}</p>`; return } if (!ok || this.gone) return; Reel.cb = { time: () => this.tick(), state: () => this.state(), end: () => this.end(), next: () => this.skip(1) }; Reel.play(); this.tick(); const loop = () => { if (this.gone || Reel.x !== x) return; this.tick(); Reel.raf = requestAnimationFrame(loop) }; Reel.raf = requestAnimationFrame(loop); this.idle()
  }
  mm(s) { s = Math.max(0, Math.round(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0') }
  lineAt(x, t) { let a = 0, b = x.s.length - 1; while (a < b) { const m = (a + b + 1) >> 1; x.s[m] <= t + .06 ? a = m : b = m - 1 } return a }
  off() { this.gone = 1; clearTimeout(this.it); this.v.onclick = this.v.onpointerdown = null; const x = this.x, s = Longs.st(x); if (!this.done) s.p = Math.round(Reel.t * 10) / 10; save() }
  // the evening screen goes dark by itself, and lights up at a touch
  idle() { clearTimeout(this.it); this.v.classList.remove('rest'); if (this.k === 'soir') this.it = setTimeout(() => { if (!this.gone && Reel.on) this.v.classList.add('rest') }, 14000) }
  state() { const b = $('[data-a=p]', this.v); if (!b) return; b.replaceChildren(el(ic(Reel.on ? 'pause' : 'play'))); b.setAttribute('aria-label', Reel.on ? lt().pause : lt().play); this.v.classList.toggle('off', !Reel.on); if (Reel.on) countPlay.on(); else countPlay.off() }
  tick() {
    if (this.gone || !Reel.x) return; const x = this.x, t = Reel.t, n = this.lineAt(x, t), w = x.w[n]; if (n !== this.n) this.line(n); let k = -1; const d = t - x.s[n]; while (k + 1 < w.length && w[k + 1] <= d + .05) k++; if (k !== this.wi) { this.wi = k; this.p && this.p.light(k) } { const g = t - this.was; if (g > 0 && g < 2.5) this.sum += g; this.was = t }
    const s = Math.floor(t); if (s !== this.sec) { this.sec = s; this.t0.textContent = this.mm(t); if (!this.drag) this.R.value = t * 10; this.R.style.setProperty('--p', (t / x.T * 100).toFixed(1) + '%'); if (this.k === 'soir') $('.lgo', this.v).innerHTML = moon(t / x.T, 34); if (s % 10 === 0 && s) { Longs.st(x).p = s; save() } }
  }
  line(n) {
    this.n = n; this.wi = -2; const x = this.x, l = x.L[n], p = this.p = subLine(l[1]), j = el(`<p class="ja">${esc(l[2])}</p>`); p.ctx = [l[1], l[2], x.id + '_' + n]; const z = JFR ? l[1].length * .62 : l[1].length; p.classList.toggle('m', z > 90); p.classList.toggle('s', z > 170); p.classList.toggle('xs', z > 260); this.Y.replaceChildren(p, j); this.Y.classList.toggle('seen', this.open === n + 1); if (!calm) this.Y.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 260 });
    if (this.k === 'radio') { const h = SHOW[S.lang].w[l[0]]; $('.lgq', this.v).innerHTML = `<b>${JFR || S.ui === 'fr' ? h[0] : h[1]}</b>`; this.fig.forEach((f, i) => { f.classList.toggle('say', i === h[2]); f.classList.toggle('mum', i !== h[2]) }) }
  }
  // a word was looked up: when its card is closed, the line is said again and the rest follows
  async after(x, n) { await wait(500); if (!$('.shw')) return; while ($('.shw')) await wait(160); if (Reel.x !== x || Reel.on || this.x !== x) return; Reel.seek(Math.max(0, x.s[n] - .12)); Reel.play() }
  // the same line again, this time with its words
  redo() { const n = this.n, back = Reel.t - this.x.s[n] < 1.1 && n > 0 && this.open !== n + 1 ? n - 1 : Math.max(0, n); this.open = back + 1; if (back === this.n) this.Y.classList.add('seen'); Reel.seek(this.x.s[back] - .12); Reel.play() }
  skip(d) { const m = this.A.length, i = (this.i + d + m) % m; this.keepPos(); this.start(i) }
  keepPos() { if (!this.done) { Longs.st(this.x).p = Math.round(Reel.t * 10) / 10; save() } }
  wire() {
    const v = this.v, T = lt(); v.onpointerdown = e => { if (v.classList.contains('rest')) { this.woke = Date.now() } this.idle() };
    this.R.oninput = () => { this.drag = 1; this.t0.textContent = this.mm(this.R.value / 10); this.R.style.setProperty('--p', (this.R.value / 10 / this.x.T * 100).toFixed(1) + '%') }; this.R.onchange = () => { this.drag = 0; const n = this.lineAt(this.x, this.R.value / 10); Reel.seek(this.x.s[n] - .12) };
    // the strips are lifted by a touch; once the words are there, a word explains itself
    this.Y.onclick = e => { if (this.woke && Date.now() - this.woke < 600) return e.stopPropagation(); const hid = v.classList.contains('mk') && !this.Y.classList.contains('seen'); if (hid) { e.stopPropagation(); this.open = this.n + 1; this.Y.classList.add('seen'); Fx.card(); return } if (e.target.closest('.w') && Reel.on) { Reel.pause(); this.after(this.x, this.n) } };
    v.onclick = e => {
      const b = e.target.closest('[data-a]'); if (!b || (this.woke && Date.now() - this.woke < 600)) return; const a = b.dataset.a, on = z => b.classList.toggle('on', !!z); if (a === 'x') { this.off(); return this.back(this.i) } if (a === 'p') return Reel.toggle(); if (a === 'm') return Reel.seek(Reel.t - 10); if (a === 'f') return Reel.seek(Reel.t + 10); if (a === 'n') return this.skip(1);
      if (a === 'slow') { S.slow = S.slow ? 0 : 1; save(); on(S.slow); Reel.pace() } if (a === 'redo') this.redo(); if (a === 'text') { S.lgt = S.lgt ? 0 : 1; save(); on(S.lgt); v.classList.toggle('mk', !S.lgt); this.open = 0; this.Y.classList.remove('seen') } if (a === 'trad') { S.lgj = S.lgj ? 0 : 1; save(); on(S.lgj); v.classList.toggle('trd', !!S.lgj) } if (a === 'nap') { this.left = S.nap = (this.left + 1) % 3; save(); on(this.left); $('span', b).textContent = T.tshort[this.left]; b.setAttribute('aria-label', T.timer[this.left]); toast(T.timer[this.left]) }
    }
  }
  end() {
    const x = this.x, s = Longs.st(x), full = this.sum > x.T * .75; this.done = 1; s.p = 0; if (full) { s.n++; Jour.did('h', x.id) } save(); countPlay.off(); if (this.k === 'radio') return this.ask();
    // the next story starts by itself, unless this was the last one for tonight
    if (this.left === 1) { this.off(); this.v.classList.add('rest'); return this.night() } if (this.left > 1) this.left--; const i = (this.i + 1) % this.A.length; setTimeout(() => { if (!this.gone) this.start(i, 1) }, 2600)
  }
  night() { const T = lt(), v = this.v, x = this.x; v.className = 'scr dark lgx soir nite'; v.innerHTML = `<div class="ngt">${moon(1, 60)}<h2>${T.night}</h2></div><div class="jqf"><button class="rb" data-z="x" aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-z="w">${ic('bookmark')}${T.words}</button><button class="btn" data-z="n">${ic('moon')}${T.other}</button></div>`; v.onclick = e => { const b = e.target.closest('[data-z]'); if (!b) return; if (b.dataset.z === 'x') return this.back(this.i); if (b.dataset.z === 'w') return longWords(x); this.gone = 0; this.done = 0; this.start((this.i + 1) % this.A.length) } }
  /* after a show: three questions, then the words worth keeping */
  ask() {
    this.gone = 1; Reel.stop(); const x = this.x, T = lt(), v = this.v; let q = 0, good = 0;
    const one = () => {
      if (q >= x.q.length) return sum(); const [t, r, ...w] = x.q[q], O = shuffle([r, ...w]); v.className = 'scr lit lgz'; v.innerHTML = `<section class="pan jqp"><i class="jqb"><u style="width:${q / x.q.length * 100}%"></u></i><div class="lgk"><small>${T.q}</small><h3>${esc(curly(t))}</h3></div><div class="jqo one">${O.map((o, i) => `<button data-o="${i}">${esc(curly(o))}</button>`).join('')}</div></section><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><div class="jqr"></div></div>`; let tried = 0, over = 0;
      v.onclick = async e => { if (e.target.closest('[data-x]')) return this.back(this.i); const b = e.target.closest('[data-o]'); if (!b || over) return; if (O[+b.dataset.o] !== r) { b.classList.add('no'); Fx.strike(); tried++; return } over = 1; b.classList.add('good'); Fx.pencil(); Jour.ans('r:' + x.id + q, !tried); countDay('q'); if (!tried) { countDay('ok'); good++ } await wait(750); if (!v.isConnected) return; q++; one() }
    }, sum = () => {
      v.className = 'scr lit lgz'; v.innerHTML = `<section class="pan jqp"><div class="lge"><h2>${x.q.length ? T.res(good, x.q.length) : ''}</h2><p>${Longs.own(x)}</p></div><h3 class="lgh">${T.keep}</h3>${keepHtml(x)}</section><div class="jqf"><button class="rb" data-x aria-label="${T.back}">${ic('x')}</button><button class="btn line" data-r>${ic('rotate-ccw')}${T.again}</button><button class="btn" data-n>${ic('radio')}${T.other}</button></div>`; keepWire(v, x); v.onclick = e => { if (e.target.closest('[data-x]')) return this.back(this.i); const r = e.target.closest('[data-r]'), n = e.target.closest('[data-n]'); if (r || n) { Snd.stop(); this.gone = 0; this.done = 0; this.start(r ? this.i : (this.i + 1) % this.A.length) } }
    }; one()
  }
}
// listening counts as work, even when the hands do nothing
const countPlay = { t: 0, on() { if (this.t) return; this.t = setInterval(() => { if (Date.now() - lastTouch > 60000) countDay('s', 15) }, 15000) }, off() { clearInterval(this.t); this.t = 0 } };
VIEWS.radio = longLobby('radio'); VIEWS.soir = longLobby('soir');
