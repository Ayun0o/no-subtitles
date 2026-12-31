// The day: what was done, what was learnt, how hot the fire burns, and the session prepared for today. The same file serves both apps.
const JT = {
  fr: {
    loc: 'fr-FR', mon: 1, wd: 'DLMMJVS', fire: ['Éteint', 'Braise', 'Flamme', 'Beau feu', 'Grand feu', 'Brasier'], meter: 'Firemètre', pts: n => `${n} point${n > 1 ? 's' : ''}`, more: (n, f) => `Encore ${n} pour : ${f}`, top: 'Au maximum. Rien ne brûle plus fort.',
    days: n => n > 1 ? 'jours d’affilée' : 'jour d’affilée', today: 'Aujourd’hui', ok: 'C’est fait pour aujourd’hui.', left: n => `Encore ${n} réponse${n > 1 ? 's' : ''}, ou deux minutes, et la journée compte.`, none: 'Rien encore aujourd’hui', cap: (a, b) => `Prochain cap : ${a} jours. Encore ${b}.`,
    best: 'record', total: 'jours en tout', joker: n => n > 1 ? 'jokers' : 'joker', touch: 'Touche un jour pour revoir ce que tu y as appris.', why: 'Chaque réponse rapporte un point, deux si elle est juste, mais ce que tu sais déjà ne rapporte presque rien. Parler, apprendre un mot nouveau, finir une leçon ou une histoire rapportent plus. Un joker sauve un jour manqué ; tu en gagnes un tous les sept jours.',
    pm: 'Mois précédent', nm: 'Mois suivant', pd: 'Jour précédent', nd: 'Jour suivant', back: 'Calendrier', min: 'min', q: 'réponses', okq: 'justes', v: 'à voix haute', neww: 'Mots nouveaux', newk: 'Kanji nouveaux', newp: 'Phrases', kept: 'Mis dans le carnet', bad: 'À revoir', did: 'Ce que tu as fait', again: n => `Revoir ${n} mots`, again1: 'Revoir', c: ', ', e: '. ', old: 'Le détail des mots n’était pas encore noté ce jour-là. Il l’est depuis le 31 décembre.', empty: 'Pas de travail ce jour-là.', emptyT: 'Rien encore aujourd’hui. La séance du jour t’attend.', joked: 'Un joker a sauvé ce jour.',
    K: { l: 'Leçon', h: 'Histoire', g: 'Conversation', s: 'Scène', f: 'Épisode', t: 'Test', j: 'Séance du jour' },
    ses: 'Séance du jour', start: 'Commencer', go: 'Continuer', mins: n => `Environ ${n} minutes`, doneS: 'Séance finie', recap: 'Voir ma journée', extra: 'Encore des mots', later: 'Fermer', home: n => n ? `Il reste ${n} étape${n > 1 ? 's' : ''}` : 'Finie. Beau travail.',
    st: { rev: ['Réviser', n => `${n} mots que tu allais oublier`], kjr: ['Réviser les kanji', n => `${n} à revoir`], mots: ['Mots nouveaux', (n, t) => `${n}, thème : ${t}`], kanji: ['Kanji', n => `${n} nouveaux`], lecon: ['Leçon', (n, t) => t], exo: ['Exercices', () => 'Une série à ton niveau'], parler: ['Parler', (n, t) => t] },
    next: 'Suivant', you: 'À toi', hear: 'Lequel entends-tu ?', mean: 'Ça veut dire…', pick: 'Comment ça se dit ?', all: 'Sans une faute.', of: (a, b) => `${a} sur ${b}`, fin: 'Terminé', saved: 'Ces mots sont dans ton carnet. Ils reviendront avant que tu les oublies.', quit: 'Arrêter', replay: 'Réécouter', up: f => `${f} !`, w: n => `${n} mot${n > 1 ? 's' : ''}`
  },
  ja: {
    loc: 'ja-JP', mon: 0, wd: '日月火水木金土', fire: ['まだ', '火種', '小さな火', 'たき火', '大きな火', '炎'], meter: '今日の火', pts: n => `${n}点`, more: (n, f) => `あと${n}点で「${f}」`, top: '最大です。これ以上は燃えません。',
    days: () => '日連続', today: '今日', ok: '今日の分は、できました。', left: n => `今日は、あと${n}問か、2分で続きます。`, none: '今日は、まだです', cap: (a, b) => `次の目標は${a}日。あと${b}日です。`,
    best: '最長記録', total: '練習した日', joker: () => 'お休み券', touch: '日付をタップすると、その日に覚えたことが見られます。', why: '答えると1点、正解なら2点。もう知っていることは、ほとんど点になりません。声に出す、新しい言葉を覚える、レッスンや物語を終えると、もっと入ります。お休み券は、休んだ日を1日守ります。7日ごとに1枚もらえます。',
    pm: '前の月', nm: '次の月', pd: '前の日', nd: '次の日', back: 'カレンダー', min: '分', q: '問', okq: '正解', v: '回、声に出した', neww: '新しい言葉', newk: '新しい漢字', newp: '文', kept: '単語帳に入れた言葉', bad: 'もう一度見たい文', did: 'この日にしたこと', again: n => `${n}語を復習`, again1: '復習する', c: '、', e: '。', old: 'この日は、言葉の記録がまだありませんでした。12月31日から、くわしく残しています。', empty: 'この日は、お休みでした。', emptyT: '今日は、まだです。今日のレッスンが待っています。', joked: 'お休み券で、連続が守られました。',
    K: { l: 'レッスン', h: '相談', g: '会話', s: '場面', f: '物語', t: 'テスト', j: '今日のレッスン' },
    ses: '今日のレッスン', start: '始める', go: 'つづける', mins: n => `約${n}分`, doneS: '今日のレッスン、おわり', recap: '今日のまとめ', extra: 'もっと言葉を', later: '閉じる', home: n => n ? `あと${n}つ` : 'できました。おつかれさま。',
    st: { rev: ['復習', n => `忘れかけの${n}語`], mots: ['新しい言葉', (n, t) => `${n}語　${t}`], lecon: ['レッスン', (n, t) => t], exo: ['練習', () => '今のレベルで10問'], parler: ['話す', (n, t) => t] },
    next: 'つぎへ', you: 'やってみる', hear: 'どれが聞こえた？', mean: '意味は？', pick: 'なんと言う？', all: '全問正解です。', of: (a, b) => `${b}問中 ${a}問`, fin: '終わる', saved: '単語帳に入りました。忘れかけたころに、また出てきます。', quit: 'やめる', replay: 'もう一度聞く', up: f => `${f}になりました！`, w: n => `${n}語`
  }
};
const JFR = typeof Kj !== 'undefined', talkOf = l => JFR || l === 'en' ? TALK : TALK_FR, jt = () => JT[JFR || S.ui === 'fr' ? 'fr' : 'ja'];
const Jour = {
  KEY: KEY + '.jr', D: {}, met: null, T: [1, 30, 75, 140, 230],
  load() { try { this.D = JSON.parse(localStorage.getItem(this.KEY) || '{}') || {} } catch (e) { this.D = {} } try { this.readA(localStorage.getItem(this.KEY.replace(/jr$/, 'an'))) } catch (e) { } },
  keep() { try { localStorage.setItem(this.KEY, JSON.stringify(this.D)) } catch (e) { } this.push() },
  // everything already met before, to tell what is new
  known() { if (!this.met) { this.met = new Set(); Object.values(this.D).forEach(a => a.forEach(r => this.met.add(r))) } return this.met },
  has: (k, ref, d = today(), l = S.lang) => (Jour.D[d] || []).includes(`${l}|${k}|${ref}`),
  // one thing noted for today. k: w word, p sentence, k kanji, c kept, x mistake, and what was finished: l h g s f t j
  note(k, ref, l = S.lang) { const r = `${l}|${k}|${ref}`, a = this.D[today()] = this.D[today()] || []; if (a.includes(r) || a.length > 400) return false; const fresh = !this.known().has(r); if (!fresh && 'wpk'.includes(k)) return false; a.push(r); this.met.add(r); this.keep(); if (fresh && 'wpk'.includes(k)) countDay('n'); return true },
  did(k, ref) { const r = `${S.lang}|${k}|${ref}`, first = !this.known().has(r); if (this.note(k, String(ref)) && first) countDay('d') },
  // points of a day, from what was counted; the days before this existed get theirs too
  pts(d) { const x = S.days[d]; return x ? Math.round((x.q || 0) + (x.ok || 0) - (x.r || 0) + Math.min(20, (x.s || 0) / 60) + (x.v || 0) * 2 + (x.n || 0) * 2 + (x.d || 0) * 10) : 0 },
  // every question answered, with its last day: asked again the same week it is worth nothing, later one point
  A: {}, hash(t) { let a = 5381, b = 52711; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 + c) >>> 0 } return a.toString(36) + (b % 1296).toString(36) },
  ans(key, ok = 1, l = S.lang) { const k = this.hash(l + key), p = this.A[k], d = Seance.day(); let r = 0; if (p !== undefined) { const gap = d - (p >> 1), was = p & 1; r = gap > 2 ? (was && ok ? 1 : 0) : ok ? was ? 2 : 0 : 1 } this.A[k] = d * 2 + (ok ? 1 : p !== undefined && d - (p >> 1) < 3 ? p & 1 : 0); this.keepA(); if (r) countDay('r', r) },
  keepA() { clearTimeout(this.ta); this.ta = setTimeout(() => { try { localStorage.setItem(KEY + '.an', this.packA()) } catch (e) { } this.push() }, 900) }, packA() { return Object.entries(this.A).sort((a, b) => b[1] - a[1]).slice(0, 18000).map(([k, v]) => k + ':' + v.toString(36)).join(',') }, readA(t) { (t || '').split(',').forEach(x => { const [k, v] = x.split(':'), n = parseInt(v, 36); if (n && !(this.A[k] >= n)) this.A[k] = n }) },
  lv(p) { let n = 0; this.T.forEach(t => p >= t && n++); return n },
  fire: (n, c = '') => `<i class="fi f${n} ${c}"><img src="o/fire.webp" alt="" draggable="false"></i>`,
  meter(p) { const n = this.lv(p), T = [0, ...this.T.slice(1)], w = T.map((a, i) => { const b = T[i + 1] || a * 1.35; return clamp((p - a) / (b - a), 0, 1) }); return `<span class="fm" aria-hidden="true">${w.map((x, i) => `<s class="f${i + 1}"><u style="width:${Math.round(x * 100)}%"></u></s>`).join('')}</span>` },
  // a new degree of the fire is said, once
  up(a, b) { const n = this.lv(b); if (n < 3 || n <= this.lv(a)) return; const e = el(`<div class="tick2 tfi" role="status">${this.fire(n)}<div><strong>${jt().up(jt().fire[n])}</strong><small>${jt().pts(b)}</small></div></div>`), go = (k = 0) => { if (k < 60 && ((window.Mic && Mic.s) || Snd.done || $('.tick2'))) return setTimeout(() => go(k + 1), 400); $('#app').append(e); requestAnimationFrame(() => requestAnimationFrame(() => e.classList.add('on'))); setTimeout(() => { e.classList.remove('on'); setTimeout(() => e.remove(), 500) }, 2600) }; setTimeout(go, 700) },
  /* on her account: one small document a month */
  last: {}, tm: 0, push() { clearTimeout(this.tm); this.tm = setTimeout(() => this.flush(), 4000) },
  async flush() { if (!Sync.db || Sync.ok === false) return; const M = {}; for (const d in this.D) (M[d.slice(0, 7)] = M[d.slice(0, 7)] || {})[d] = this.D[d]; for (const m in M) { const j = JSON.stringify(M[m]); if (this.last[m] === j || j.length > 250000) continue; try { await Sync.ref('jr-' + m).set({ j }); this.last[m] = j } catch (e) { return } } const a = this.packA(); if (a && a !== this.last.a && a.length < 250000) try { await Sync.ref('an').set({ j: a }); this.last.a = a } catch (e) { } },
  async pull() { if (!Sync.db) return 0; const M = [...new Set([...Object.keys(S.days), today()].map(d => d.slice(0, 7)))].sort().slice(-18); let ch = 0; const an = await Sync.ref('an').get().catch(() => null); if (an && an.exists) { this.readA(an.data().j); this.last.a = an.data().j } for (const m of M) { const r = await Sync.ref('jr-' + m).get().catch(() => null); if (!r || !r.exists) continue; let o = {}; try { o = JSON.parse(r.data().j) } catch (e) { } this.last[m] = r.data().j; for (const d in o) { const a = this.D[d] = this.D[d] || []; o[d].forEach(x => { if (!a.includes(x)) { a.push(x); ch = 1 } }) } } if (ch) { this.met = null; try { localStorage.setItem(this.KEY, JSON.stringify(this.D)) } catch (e) { } } this.push(); return ch },
  /* one shape for every word, wherever it comes from: h as it is shown, m its meaning, say(), x its sentence */
  W: {
    theme(x, l = S.lang) { return JFR ? { ref: x.id, k: x.t.g === 'phrases' ? 'p' : 'w', h: jx(x.w), pl: jpPlain(x.w), m: x.fr, st: x.t.f === 'big' ? [x.t, x.pos] : null, x: jx(x.s), xm: x.sf, say: () => say(x.a, x.w), sayx: () => say(x.b, x.s), card: { en: x.w, jx: jaOf(x.w), ja: x.fr, ex: [[x.s, x.sf]], a: x.a }, l } : { ref: x.id, k: x.t.g === 'phrases' ? 'p' : 'w', h: `<span lang="${l}" class="${gcls(x.g)}">${esc(curly(x.full))}</span>`, pl: x.full, m: x.ja, st: x.t.f === 'big' ? [x.t, x.pos] : null, x: `<span lang="${l}">${esc(curly(x.s))}</span>`, xm: x.sj, say: () => say('W:' + l + ':' + x.id, x.full, { lang: l }), sayx: () => say('X:' + l + ':' + x.id, x.s, { lang: l }), card: { en: x.full, ja: x.ja, ...(x.en && l === 'fr' ? { eng: x.en } : {}), ex: [[x.s, x.sj]] }, l } },
    card(c, l = S.lang) { const e = (c.ex || [])[0]; return { ref: c.id, k: 'c', c, h: JFR ? jx(c.en) : `<span lang="${l}">${esc(curly(c.en))}</span>`, pl: JFR ? jpPlain(c.en) : c.en, m: c.ja || '', x: e ? JFR ? jx(e[0]) : `<span lang="${l}">${esc(curly(e[0]))}</span>` : '', xm: e ? e[1] : '', say: () => say(JFR && c.a && c.src !== 'daily' && !/s$|x$/.test(c.a) ? c.a : null, c.en, { lang: l }), sayx: () => e && say(null, e[0], { lang: l }), l } },
    kanji(k) { const x = KJ[Kj.i(k)], w = x[2]; return { ref: k, k: 'k', h: `<span lang="ja">${k}</span>`, pl: k, m: x[1], say: () => Kj.say(w), l: 'ja' } }
  },
  // a reference written in the diary -> its word
  word(r) { const [l, k, ...q] = r.split('|'), ref = q.join('|'); try { if (k === 'k') return Kj.i(ref) >= 0 ? this.W.kanji(ref) : null; if (k === 'c') { const c = S[l].cards[ref]; return c ? this.W.card(c, l) : null } if (k === 'w' || k === 'p') { const i = ref.indexOf(':'), t = Theme.get(ref.slice(0, i)), w = t && (JFR ? Theme.words(t).find(x => x.id === ref) : t.w.map(y => Theme.word(t, y, l)).find(x => x.id === ref)); return w ? this.W.theme(w, l) : null } } catch (e) { } return null },
  // what was finished, by its name
  name(l, k, ref) {
    const J = !JFR && S.ui !== 'fr', ti = x => x && (J ? x.ja : x.title || x.t || x.ja); let n = '';
    if (k === 'l') { const x = JFR ? LESS.find(y => y.id === ref) : LESS[l].find(y => y.id === ref); n = x ? J ? x.ja : JFR ? rich(x.t, 1) : esc(curly(x.t)) : ''; return n }
    if (k === 'h') n = ti([...(TOLD[l] || []), ...Series.all(l).flatMap(x => x.eps), ...((window.LONG || {})[l] || []), ...((window.ENQ || {})[l] || []).map(x => ({ id: 'q' + x.id, t: x.t, ja: x.ja })), ...[0, 1, 2, 3, 4, 5, 6, 7].map(i => ({ id: 'g' + i, t: RT.fr.t, ja: RT.ja.t }))].find(x => x.id === ref)); if (k === 's') n = ti(SCENES[l].find(x => x.id === ref)); if (k === 'g') { const x = talkOf(l).find(y => y.id === ref); n = x ? JFR ? x.ja : ti(x) : '' } if (k === 'f') { n = ti(story(l).chapters.find(x => x.id === ref)) } if (k === 't') n = ref; return n ? esc(curly(String(n))) : ''
  },
  // the whole of a day, put together again
  of(d) {
    const A = this.D[d] || [], o = { p: this.pts(d), x: S.days[d] || {}, w: [], k: [], ph: [], c: [], bad: [], did: [], rich: A.length > 0 }, seen = new Set(), put = (L_, w) => { if (w && !seen.has(w.pl + w.l)) { seen.add(w.pl + w.l); L_.push(w) } };
    A.forEach(r => { const [l, k, ...q] = r.split('|'), ref = q.join('|'); if (k === 'w') put(o.w, this.word(r)); else if (k === 'p') put(o.ph, this.word(r)); else if (k === 'k') put(o.k, this.word(r)); else if (k === 'c') put(o.c, this.word(r)); else if (k === 'x') { const i = (JFR ? Bank.all() : Bank.all(l)).find(y => y.id === ref); if (i && i.full) o.bad.push({ i, l }) } else { const n = this.name(l, k, ref); if (n || k === 'j') o.did.push([k, n]) } });
    // before the diary: what the notebook and the lessons remember by themselves
    for (const l of JFR ? ['ja'] : ['fr', 'en']) { const s = S[l]; Object.values(s.cards).forEach(c => { if (!c.x && c.t && today(new Date(c.t)) === d) put(o.c, this.W.card(c, l)) }); if (!A.length) { Object.entries(s.les || {}).forEach(([i, v]) => { if (v.t && today(new Date(v.t)) === d) { const n = this.name(l, 'l', i); n && o.did.push(['l', n]) } }); (s.talk || []).forEach(t => { if (today(new Date(t.t)) === d) { const n = this.name(l, 'g', t.id) || this.name(l, 'h', t.id); o.did.push(['g', n]) } }) } }
    return o
  }
};
Jour.load();
/* what is counted by itself, wherever it happens */
{ const o = countDay; countDay = function (k, n = 1) { const a = Jour.pts(today()); o(k, n); Jour.up(a, Jour.pts(today())) } }
{ const o = addCard; addCard = function (c, q) { const n = cards().length, r = o(c, q); if (r && cards().length > n && c.src !== 'jour') Jour.note('c', r.id); return r } }
{ const o = Mic.open.bind(Mic); Mic.open = p => o({ ...p, onEnd: (...a) => { if (a[0] && a[1] !== 'rest' && a[1] !== 'error') { const k = Jour.hash(S.lang + 'v:' + plain(String(a[0]))), d = Seance.day(); if (!(Jour.A[k] >= d * 2 - 4)) { Jour.A[k] = d * 2 + 1; Jour.keepA(); countDay('v') } } p.onEnd && p.onEnd(...a) } }) }
{ const o = Sync.init.bind(Sync); Sync.init = async () => { await o(); if (await Jour.pull() && document.body.dataset.scr === 'home' && !$('.shw')) Nav.go('home', { still: 1 }) } }

/* ---------- the strip on the front page, the calendar, and one day of it ---------- */
Run.week = function (o = this.get()) { const t = new Date(), W = jt().wd; return [...Array(7)].map((_, k) => { const d = new Date(t); d.setDate(t.getDate() - 6 + k); const q = today(d); return `<i class="h${Jour.lv(Jour.pts(q))}${o.saved.has(q) ? ' sv' : ''}${k === 6 ? ' now' : ''}">${W[d.getDay()]}</i>` }).join('') };
Run.bar = function () { const o = this.get(), T = jt(), p = Jour.pts(today()), n = Jour.lv(p); return `${Seance.bar()}<div class="rrow"><button class="run2 fi2" data-a="run"><b class="rn">${o.n}</b><span class="rt"><strong>${T.days(o.n)}</strong><small>${p ? `${T.fire[n]}${T.c}${T.pts(p)}` : T.none}</small></span>${Jour.fire(n)}<span class="rw" aria-hidden="true">${this.week(o)}</span></button>${Purse.btn()}</div>` };
Run.open = function (day) {
  const T = jt(), o = this.get(), nx = this.next(o.n), m = new Date(day ? day + 'T12:00' : Date.now()); m.setDate(1); const w = sheet('<div class="rs"></div>'), root = $('.rs', w), t = today();
  const cal = () => {
    const y = m.getFullYear(), k = m.getMonth(), n = new Date(y, k + 1, 0).getDate(), now = new Date(), last = y === now.getFullYear() && k === now.getMonth(), s = (new Date(y, k, 1).getDay() + 7 - T.mon) % 7;
    $('.rcal', root).innerHTML = `<div class="rcg">${[...Array(7)].map((_, i) => `<em>${T.wd[(i + T.mon) % 7]}</em>`).join('')}${'<i></i>'.repeat(s)}${[...Array(n)].map((_, i) => { const q = today(new Date(y, k, i + 1, 12)), f = Jour.lv(Jour.pts(q)); return `<button class="h${f}${o.saved.has(q) ? ' sv' : ''}${q === t ? ' now' : ''}" data-d="${q}" ${q > t ? 'disabled' : ''} aria-label="${i + 1}, ${T.fire[f]}">${i + 1}</button>` }).join('')}</div><div class="rch"><button class="rb" data-m="-1" aria-label="${T.pm}">${ic('chevron-left')}</button><b>${new Date(y, k, 1).toLocaleDateString(T.loc, { month: 'long', year: 'numeric' })}</b><button class="rb" data-m="1" aria-label="${T.nm}" ${last ? 'disabled' : ''}>${ic('chevron-right')}</button></div>`
  };
  const main = () => {
    const p = Jour.pts(t), n = Jour.lv(p); root.className = 'rs'; root.innerHTML = `<div class="rhd">${Jour.fire(n, 'big')}<div><h3>${T.fire[n]}</h3><p>${T.pts(p)}${T.e}${n < 5 ? T.more(Jour.T[n] - p, T.fire[n + 1]) : T.top}</p></div></div>${Jour.meter(p)}<p class="rnx"><b>${o.n}</b> ${T.days(o.n)}${T.e}${o.today ? T.cap(nx, nx - o.n) : T.left(this.left())}</p><p class="rtc">${T.touch}</p><div class="rcal"></div><div class="rst"><div><b>${o.best}</b><span>${T.best}</span></div><div><b>${o.total}</b><span>${T.total}</span></div><div><b>${o.spare}</b><span>${T.joker(o.spare)}</span></div></div><p class="rwhy">${T.why}</p>`; cal(); $('.shin', w).scrollTop = 0
  };
  let R = null; const one = d => {
    const x = R = Jour.of(d), D = new Date(d + 'T12:00'), n = Jour.lv(x.p), play = []; const list = (h, A, c = '') => A.length ? `<h4>${h}<small>${A.length}</small></h4><ul class="jl ${c}">${A.map(z => { play.push(z); return `<li><button data-y="${play.length - 1}"><b>${z.h}</b><span>${esc(z.m)}</span>${ic('volume-2')}</button></li>` }).join('')}</ul>` : '';
    const W = [...x.w, ...x.c, ...x.ph], N = [...W, ...x.k].length, st = [[Math.round((x.x.s || 0) / 60), T.min], [x.x.q || 0, T.q], [x.x.ok || 0, T.okq], [x.x.v || 0, T.v]].filter(z => z[0]);
    root.className = 'rs one'; root.innerHTML = `<div class="rhd">${Jour.fire(n, 'big')}<div><h3>${d === t ? T.today : D.toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long' })}</h3><p>${x.p ? `${T.fire[n]}${T.c}${T.pts(x.p)}` : o.saved.has(d) ? T.joked : d === t ? T.emptyT : T.empty}</p></div></div>${x.p ? Jour.meter(x.p) : ''}${st.length ? `<p class="jst">${st.map(z => `<span><b>${z[0]}</b> ${z[1]}</span>`).join('')}</p>` : ''}${list(T.neww, x.w)}${x.k.length ? `<h4>${T.newk}<small>${x.k.length}</small></h4><div class="jk">${x.k.map(z => `<button data-kj="${z.pl}"><b lang="ja">${z.pl}</b><small>${esc(z.m.split(',')[0])}</small></button>`).join('')}</div>` : ''}${list(T.newp, x.ph, 'ph')}${list(T.kept, x.c)}${x.bad.length ? `<h4>${T.bad}<small>${x.bad.length}</small></h4><ul class="jl ph">${x.bad.slice(0, 20).map((z, i) => `<li><button data-b="${i}"><b>${JFR ? jx(z.i.full) : `<span lang="${z.l}">${esc(curly(z.i.full))}</span>`}</b><span>${esc(z.i.ja || '')}</span>${ic('volume-2')}</button></li>`).join('')}</ul>` : ''}${x.did.length ? `<h4>${T.did}</h4><ul class="jd">${x.did.map(([k, n]) => `<li><small>${T.K[k]}</small>${n ? `<b>${n}</b>` : ''}</li>`).join('')}</ul>` : ''}${x.p && !x.rich && d < '2026-12-31' ? `<p class="rwhy">${T.old}</p>` : ''}<div class="jft"><button class="rb" data-z="-1" aria-label="${T.pd}">${ic('chevron-left')}</button>${N > 2 ? `<button class="btn" data-r>${N <= 12 ? T.again(N) : T.again1}</button><button class="rb" data-c aria-label="${T.back}">${ic('calendar')}</button>` : `<button class="btn line" data-c>${ic('calendar')}${T.back}</button>`}<button class="rb" data-z="1" aria-label="${T.nd}" ${d >= t ? 'disabled' : ''}>${ic('chevron-right')}</button></div>`; $('.shin', w).scrollTop = 0;
    root.dataset.d = d; root.play = play
  };
  root.onclick = e => {
    const q = s => e.target.closest(s), a = q('[data-m]'), d = q('[data-d]'), z = q('[data-z]'), y = q('[data-y]'), b = q('[data-b]'), k = q('[data-kj]'); if (a && !a.disabled) { m.setMonth(m.getMonth() + +a.dataset.m); return cal() } if (d && d !== root && !d.disabled) return one(d.dataset.d);
    if (z && !z.disabled) { const x = new Date(root.dataset.d + 'T12:00'); x.setDate(x.getDate() + +z.dataset.z); return one(today(x)) } if (y) { const x = root.play[+y.dataset.y]; Snd.stop(); return void x.say() } if (b) { const x = R.bad[+b.dataset.b]; Snd.stop(); return void say(aud(x.i), x.i.full, { lang: x.l }) } if (k) { w.close(); return void setTimeout(() => Kj.card(k.dataset.kj, () => 0), 80) }
    if (q('[data-c]')) { const x = new Date(root.dataset.d + 'T12:00'); m.setFullYear(x.getFullYear(), x.getMonth(), 1); return main() } if (q('[data-r]')) { const l = S.lang, P = [...R.w, ...R.c, ...R.ph].filter(x => x.l === l || JFR), Q = P.length > 2 ? P : [...R.w, ...R.c, ...R.ph], K = R.k; w.close(); Nav.go('seance', { arg: { words: [...Q, ...K] } }) }
  };
  day ? one(day) : main()
};

/* ---------- a series on a handful of words: shown first when they are new, then asked, by ear first ---------- */
class Mots {
  constructor(host, W, { fresh = false, onEnd } = {}) {
    this.h = host; this.W = W.slice(0, 12); this.back = onEnd; this.at = 0; this.miss = new Set(); this.n = this.ok = 0; this.seen = new Set(); Nav.deep(true); const mix = () => shuffle(this.W.slice()), T = ['ear', 'mean', 'pick'];
    this.Q = fresh ? [...this.W.map(w => ({ w, t: 'show' })), ...mix().map(w => ({ w, t: 'mean' })), ...mix().map(w => ({ w, t: 'ear' })), ...mix().map(w => ({ w, t: 'pick', last: 1 }))] : mix().map((w, i) => ({ w, t: T[i % 3], last: 1 })); this.len = this.Q.length; this.step()
  }
  frame(a, foot) { this.h.className = 'scr lit jq'; this.h.innerHTML = `<section class="pan jqp"><i class="jqb"><u style="width:${this.at / this.Q.length * 100}%"></u></i>${a}</section><div class="jqf"><button class="rb" data-a="quit" aria-label="${jt().quit}">${ic('x')}</button>${foot}</div>`; $('[data-a=quit]', this.h).onclick = () => this.out(false) }
  out(done) { Snd.stop(); this.gone = 1; Nav.deep(false); this.back && this.back(done) }
  // the wrong answers come from the same series, then from the same theme
  others(w) { const pool = [...shuffle(this.W.filter(x => x !== w)), ...(w.k === 'w' || w.k === 'p' ? shuffle(Theme.words(Theme.get(w.ref.slice(0, w.ref.indexOf(':')))).map(x => Jour.W.theme(x))) : shuffle(THEMES.filter(t => t.f === 'big').slice(0, 8)).flatMap(t => Theme.words(t).slice(0, 3)).map(x => Jour.W.theme(x)))], o = [], s = new Set([w.pl]), m = new Set([w.m]), ph = x => x.pl.length > (JFR ? 7 : 20) || x.k === 'p', ks = x => (x.k === 'k') === (w.k === 'k') && ph(x) === ph(w); if (ph(w)) pool.push(...THEMES.filter(t => t.g === 'phrases').slice(0, 3).flatMap(t => Theme.words(t)).map(x => Jour.W.theme(x))); if (w.k === 'k') pool.push(...shuffle(KJ.slice(0, 80)).slice(0, 6).map(x => Jour.W.kanji(x[0]))); for (const x of [...pool.filter(ks), ...pool.filter(x => !ks(x))]) { if (o.length > 2) break; if (s.has(x.pl) || m.has(x.m)) continue; s.add(x.pl); m.add(x.m); o.push(x) } return o }
  pic(w, c) { return w.st && w.st[1] !== '' ? stick(w.st[0], w.st[1], c) : '' }
  step() {
    if (this.gone) return; const T = jt(), q = this.Q[this.at]; if (!q) return this.end(); const w = q.w;
    if (q.t === 'show') { Jour.note(w.k, w.ref, w.l); this.frame(`<div class="jqs">${this.pic(w, 'xl')}<h3>${w.h}</h3><p class="jm">${esc(w.m)}</p>${w.x ? `<button class="jx1" data-x>${ic('volume-2')}<span><b>${w.x}</b><small>${esc(w.xm)}</small></span></button>` : ''}</div>`, `<button class="rb" data-a="re" aria-label="${T.replay}">${ic('volume-2')}</button><button class="btn" data-a="go">${(this.Q[this.at + 1] || {}).t === 'show' ? T.next : T.you}</button>`); const s = this.at, on = () => !this.gone && this.at === s; w.say().then(async r => { await wait(380); if (on() && r && w.sayx) w.sayx() }); $('[data-a=re]', this.h).onclick = () => { Snd.stop(); w.say() }; if (w.x) $('[data-x]', this.h).onclick = () => { Snd.stop(); w.sayx() }; $('[data-a=go]', this.h).onclick = () => { Snd.stop(); this.at++; this.step() }; return }
    const O = shuffle([w, ...this.others(w)]), H = q.t === 'mean' ? `<h3 class="jw1">${w.h}</h3><p class="jql">${T.mean}</p>` : q.t === 'ear' ? `<button class="jqe" data-a="re" aria-label="${T.replay}">${ic('volume-2')}</button><p class="jql">${T.hear}</p>` : `${this.pic(w, 'xl')}<h3 class="jm1">${esc(w.m)}</h3><p class="jql">${T.pick}</p>`;
    this.frame(`<div class="jqa">${H}</div><div class="jqo">${O.map((x, i) => `<button data-o="${i}">${q.t === 'mean' ? `<span>${esc(x.m)}</span>` : `<b>${x.h}</b>`}</button>`).join('')}</div>`, '<div class="jqr"></div>'); if (q.t !== 'pick') w.say(); const re = $('[data-a=re]', this.h); if (re) re.onclick = () => { Snd.stop(); w.say() };
    let tried = 0, over = 0; const s = this.at; $('.jqo', this.h).onclick = async e => {
      const b = e.target.closest('[data-o]'); if (!b || over) return; if (O[+b.dataset.o] !== w) { b.classList.add('no'); Fx.strike(); if (!tried++) { this.miss.add(w); if (this.Q.length < this.len + 8) this.Q.push({ w, t: q.t === 'mean' ? 'pick' : 'mean', re: 1 }) } return }
      over = 1; b.classList.add('good'); Fx.pencil(); if (!q.re) { this.n++; if (!tried) this.ok++; Jour.ans('m:' + w.k + w.ref + q.t, !tried); countDay('q'); if (!tried) countDay('ok') } if (q.last && !this.seen.has(w)) { this.seen.add(w); this.grade(w, !this.miss.has(w)) }
      $('.jqr', this.h).innerHTML = `<b>${w.h}</b><small>${esc(w.m)}</small>`; const t = Date.now(); if (q.t !== 'ear') await Promise.race([w.say(), wait(3500)]); await wait(Math.max(350, 950 - (Date.now() - t))); if (!this.gone && this.at === s) { this.at++; this.step() }
    }
  }
  // what is learnt here goes to the notebook, and comes back before it is forgotten
  grade(w, good) { if (w.k === 'k') return Kj.box(w.ref) ? Kj.ok(w.ref, good) : 0; if (w.l !== S.lang) return; const c = w.c || (w.card && addCard({ ...w.card, src: 'jour' }, 1)); if (c) { const o = L().cards[c.id]; if (o) grade(o, good ? 2 : 0) } }
  end() { const T = jt(); this.at = this.Q.length; this.frame(`<div class="jqs jqz"><h3>${this.ok === this.n ? T.all : T.of(this.ok, this.n)}</h3><p>${T.saved}</p><ul class="jl">${this.W.map((w, i) => `<li><button data-i="${i}" class="${this.miss.has(w) ? 'ms' : ''}"><b>${w.h}</b><span>${esc(w.m)}</span>${ic('volume-2')}</button></li>`).join('')}</ul></div>`, `<button class="btn" data-a="ok">${ic('check')}${T.fin}</button>`); $('[data-a=ok]', this.h).onclick = () => this.out(true); $('.jl', this.h).onclick = e => { const b = e.target.closest('[data-i]'); if (b) { Snd.stop(); this.W[+b.dataset.i].say() } } }
}

/* ---------- today's session: ten minutes, prepared once a day, done in one go or in pieces ---------- */
const Seance = {
  get() { const p = L().ses; if (p && p.d === today()) return p; const n = { d: today(), s: this.make() }; L().ses = n; save(); return n },
  day: () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY),
  // words nobody has met yet, from one theme: a different one every day, never far above the level
  fresh(n = 6) { const K = Jour.known(), H = Theme.hid(), l = S.lang, ok = x => !K.has(`${l}|w|${x.id}`) && !H.w[x.id] && !L().cards[cid(JFR ? x.w : x.full)], A = THEMES.filter(t => t.f === 'big' && !H.t[t.id]).map(t => [t, Theme.words(t).filter(ok)]).filter(([, w]) => w.length > 2).sort((a, b) => a[0].d - b[0].d).slice(0, 10); if (!A.length) return null; const [t, w] = A[this.day() * 3 % A.length]; return { t: t.id, w: w.slice(0, n).map(x => x.id) } },
  phr() { const K = Jour.known(), A = THEMES.filter(t => t.g === 'phrases'); for (let i = 0; i < A.length; i++) { const t = A[(this.day() + i) % A.length], w = Theme.words(t).filter(x => !K.has(`${S.lang}|p|${x.id}`)); if (w.length) return w.slice(0, 2).map(x => x.id) } return [] },
  make() {
    const s = [], due = dueCards().filter(c => c.ja).slice(0, 10), f = this.fresh(); if (due.length > 2) s.push({ k: 'rev', c: due.map(c => c.id) }); if (JFR) { const n = Kj.due().length; if (n > 2) s.push({ k: 'kjr', n: Math.min(12, n) }) }
    if (f) s.push({ k: 'mots', t: f.t, w: [...f.w, ...this.phr()] }); if (JFR && Kj.next(5).length) s.push({ k: 'kanji', n: 5 });
    const A = JFR ? LESS : Less.all(), x = A.find(y => !Less.done(y.id) && y.d >= Math.floor(L().lv)) || A.find(y => !Less.done(y.id)); s.push(x ? { k: 'lecon', id: x.id } : { k: 'exo' });
    const H = TOLD[S.lang], h = H.filter(t => !Told.seen(t)), G = talkOf(S.lang); if (h.length) s.push({ k: 'parler', h: h[0].id }); else { const R = [...H.map(t => ({ h: t.id })), ...G.map(t => ({ g: t.id }))]; s.push({ k: 'parler', ...R[this.day() % R.length] }) } return s
  },
  // a lesson or a story is done when it has been finished today, wherever it was opened from
  done(x) { return !!x.ok || (x.k === 'lecon' && Jour.has('l', x.id)) || (x.k === 'parler' && Jour.has(x.h ? 'h' : 'g', x.h || x.g)) },
  left(p = this.get()) { return p.s.filter(x => !this.done(x)).length },
  IC: { rev: 'rotate-ccw', kjr: 'rotate-ccw', mots: 'sparkles', kanji: 'languages', lecon: 'graduation-cap', exo: 'pencil-line', parler: 'messages-square' }, MIN: { rev: 1.5, kjr: 1.5, mots: 3, kanji: 2, lecon: 3, exo: 3, parler: 2.5 },
  label(x) { const T = jt().st[x.k], n = x.k === 'rev' ? x.c.length : x.k === 'mots' ? x.w.length : x.n || 0; let t = ''; if (x.k === 'mots') { const h = Theme.get(x.t); t = JFR ? h.t : jt() === JT.fr ? h.fr : h.ja } if (x.k === 'lecon') t = Jour.name(S.lang, 'l', x.id); if (x.k === 'parler') t = Jour.name(S.lang, x.h ? 'h' : 'g', x.h || x.g); return [T[0], T[1](n, t)] },
  bar() { const T = jt(), p = this.get(), n = this.left(p); return `<button class="sbar${n ? '' : ' ok'}" data-go="seance"><span class="sbi">${ic(n ? 'play' : 'check')}</span><span><b>${T.ses}</b><small>${n === p.s.length ? T.mins(Math.round(p.s.reduce((a, x) => a + this.MIN[x.k], 0))) : T.home(n)}</small></span><span class="sbd" aria-hidden="true">${p.s.map(x => `<i class="${this.done(x) ? 'on' : ''}"></i>`).join('')}</span></button>` }
};
VIEWS.seance = (v, arg) => {
  let gone = false, cur = null; v.leave = () => { gone = true; if (cur) cur.gone = 1; Drill.cur && removeEventListener('keydown', Drill.cur.key); Nav.deep(false) }; const T = jt(); const words = (W, fresh, end) => { cur = new Mots(v, W.filter(Boolean), { fresh, onEnd: d => { cur = null; if (!gone) end(d) } }) };
  if (arg && arg.words) return words(arg.words, false, () => Nav.go('home'));
  const p = Seance.get(), mark = (x, d) => { if (d) { x.ok = 1; save() } lobby() };
  const run = x => {
    Snd.stop(); if (x.k === 'rev') { const W = x.c.map(i => L().cards[i]).filter(c => c && !c.x).map(c => Jour.W.card(c)); return W.length ? words(W, false, d => mark(x, d)) : mark(x, 1) }
    if (x.k === 'mots') { const W = x.w.map(r => Jour.word(`${S.lang}|${r.slice(0, r.indexOf(':')).match(/^(b_ph|p_)/) ? 'p' : 'w'}|${r}`)); return words(W, true, d => mark(x, d)) }
    if (x.k === 'kanji' || x.k === 'kjr') return Nav.go('kanji', { arg: { run: x.k === 'kanji' ? 'new' : 'due', back: d => { if (d) { x.ok = 1; save() } Nav.go('seance') } } });
    if (x.k === 'lecon') return Nav.go('learn', { arg: { id: x.id, back: 'seance' } }); if (x.k === 'parler') return Nav.go('talk', { arg: { topic: x.h || x.g, back: 'seance' } });
    v.onclick = null; Drill.start({ host: v, onEnd: r => { if (!gone) mark(x, r && r.log && r.log.length > 4) } })
  };
  const lobby = () => {
    Nav.deep(false); cur = null; const n = Seance.left(p), nx = p.s.find(x => !Seance.done(x)), first = n === p.s.length; if (!n && !p.end) { p.end = 1; save(); Jour.did('j', p.d) } const pts = Jour.pts(today()), f = Jour.lv(pts);
    v.className = 'scr lit ses'; v.innerHTML = `<section class="pan sep"><header class="hd"><div><h2>${n ? T.ses : T.doneS}</h2><p>${new Date().toLocaleDateString(T.loc, { weekday: 'long', day: 'numeric', month: 'long' })}</p></div><button class="seh" data-gu>${Purse.chip()}${Jour.fire(f, 'mid')}</button></header>${Jour.meter(pts)}<p class="sepp">${T.fire[f]}${T.c}${T.pts(pts)}${f < 5 ? `${T.e}${T.more(Jour.T[f] - pts, T.fire[f + 1])}` : ''}</p><ol class="sel">${p.s.map((x, i) => { const [a, b] = Seance.label(x), d = Seance.done(x); return `<li><button data-i="${i}" class="${d ? 'ok' : x === nx ? 'nx' : ''}"><i>${ic(d ? 'check' : Seance.IC[x.k])}</i><span><b>${a}</b><small>${b}</small></span></button></li>` }).join('')}</ol></section><div class="jqf">${n ? `<button class="btn" data-go2>${ic('play')}${first ? T.start : `${T.go} : ${Seance.label(nx)[0]}`}</button>` : `<button class="btn line" data-ex>${ic('sparkles')}${T.extra}</button><button class="btn" data-rc>${ic('calendar')}${T.recap}</button>`}</div>`;
    v.onclick = e => { if (e.target.closest('[data-gu]')) return Nav.go('guichet'); const i = e.target.closest('[data-i]'); if (i) return run(p.s[+i.dataset.i]); if (e.target.closest('[data-go2]')) return run(nx); if (e.target.closest('[data-rc]')) return Run.open(today()); if (e.target.closest('[data-ex]')) { const f = Seance.fresh(); if (f) words(f.w.map(r => Jour.word(`${S.lang}|w|${r}`)), true, lobby) } }
  };
  lobby()
};
