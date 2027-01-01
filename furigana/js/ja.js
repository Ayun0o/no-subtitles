// Japanese as it is written, with its reading in hiragana above. Every sentence also has a key in Latin letters: it is never shown, it only
// serves to compare what was said with what was meant, syllable by syllable.
const Ja = {
  T: { あ: 'a', い: 'i', う: 'u', え: 'e', お: 'o', か: 'ka', き: 'ki', く: 'ku', け: 'ke', こ: 'ko', さ: 'sa', し: 'shi', す: 'su', せ: 'se', そ: 'so', た: 'ta', ち: 'chi', つ: 'tsu', て: 'te', と: 'to', な: 'na', に: 'ni', ぬ: 'nu', ね: 'ne', の: 'no', は: 'ha', ひ: 'hi', ふ: 'fu', へ: 'he', ほ: 'ho', ま: 'ma', み: 'mi', む: 'mu', め: 'me', も: 'mo', や: 'ya', ゆ: 'yu', よ: 'yo', ら: 'ra', り: 'ri', る: 'ru', れ: 're', ろ: 'ro', わ: 'wa', を: 'o', ん: 'n', が: 'ga', ぎ: 'gi', ぐ: 'gu', げ: 'ge', ご: 'go', ざ: 'za', じ: 'ji', ず: 'zu', ぜ: 'ze', ぞ: 'zo', だ: 'da', ぢ: 'ji', づ: 'zu', で: 'de', ど: 'do', ば: 'ba', び: 'bi', ぶ: 'bu', べ: 'be', ぼ: 'bo', ぱ: 'pa', ぴ: 'pi', ぷ: 'pu', ぺ: 'pe', ぽ: 'po', ゔ: 'vu', ぁ: 'a', ぃ: 'i', ぅ: 'u', ぇ: 'e', ぉ: 'o', ゃ: 'ya', ゅ: 'yu', ょ: 'yo' },
  T2: { ふぁ: 'fa', ふぃ: 'fi', ふぇ: 'fe', ふぉ: 'fo', てぃ: 'ti', でぃ: 'di', しぇ: 'she', じぇ: 'je', ちぇ: 'che', うぃ: 'wi', うぇ: 'we', うぉ: 'wo', ゔぁ: 'va', ゔぃ: 'vi', ゔぇ: 've', ゔぉ: 'vo', でゅ: 'dyu', とぅ: 'tu', どぅ: 'du' },
  M: { a: 'ā', i: 'ī', u: 'ū', e: 'ē', o: 'ō' }, U: { ā: 'a', ī: 'i', ū: 'u', ē: 'e', ō: 'o' },
  J: /[぀-ヿ一-龯々]/, hira: s => s.replace(/[ァ-ヶ]/g, c => String.fromCharCode(c.charCodeAt(0) - 0x60)),
  // one word in kana -> Latin letters
  ro(k) {
    const kat = /^[ァ-ヶー]+$/.test(k); k = this.hira(k); let o = '', q = 0; for (let i = 0; i < k.length; i++) {
      let c = k[i], m = this.T2[k.slice(i, i + 2)]; if (m) i++; else if ('ゃゅょ'.includes(k[i + 1] || '-') && this.T[c] && this.T[c].endsWith('i')) { const b = this.T[c].slice(0, -1); m = (/(sh|ch|j)$/.test(b) ? b : b + 'y') + { ゃ: 'a', ゅ: 'u', ょ: 'o' }[k[i + 1]]; i++ } else if (c === 'っ') { q = 1; continue } else if (c === 'ー') { const l = o.slice(-1); if (this.M[l]) o = o.slice(0, -1) + this.M[l]; continue } else m = this.T[c] || c;
      if (q) { m = (m.startsWith('ch') ? 't' : m[0]) + m; q = 0 } const l = o.slice(-1); if (o.endsWith('n') && /^[aiueoy]/.test(m) && k[i - 1] === 'ん') o += "'";
      if (m === 'u' && (l === 'o' || l === 'u') && !(i === k.length - 1 && this.vb && l === 'o')) o = o.slice(0, -1) + this.M[l]; else if (m === 'o' && l === 'o' || m === 'a' && l === 'a' || m === 'e' && l === 'e') o = o.slice(0, -1) + this.M[l]; else if (m === 'i' && l === 'i' && kat) o = o.slice(0, -1) + 'ī'; else o += m
    } return o
  },
  // numbers, with the counters that change shape
  num(n) {
    if (n === 0) return 'ぜろ'; const U = ['', 'いち', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'], a = []; let o = ''; if (n >= 1e4) { o += (n >= 2e4 ? this.num(Math.floor(n / 1e4)) : 'いち') + 'まん'; n %= 1e4; o && a.push(o); o = '' } const k = Math.floor(n / 1000), h = Math.floor(n / 100) % 10, d = Math.floor(n / 10) % 10, u = n % 10;
    if (k) a.push({ 1: 'せん', 3: 'さんぜん', 8: 'はっせん' }[k] || U[k] + 'せん'); if (h) a.push({ 1: 'ひゃく', 3: 'さんびゃく', 6: 'ろっぴゃく', 8: 'はっぴゃく' }[h] || U[h] + 'ひゃく'); if (d) a.push((d > 1 ? U[d] : '') + 'じゅう'); if (u) d ? a.push(a.pop() + U[u]) : a.push(U[u]); return a.join(' ')
  },
  C: { 人: { 1: 'ひとり', 2: 'ふたり', 4: 'よにん', 7: 'しちにん', _: 'にん' }, 時: { 4: 'よじ', 7: 'しちじ', 9: 'くじ', _: 'じ' }, 円: { 4: 'よえん', _: 'えん' }, 分: { 1: 'いっぷん', 3: 'さんぷん', 4: 'よんぷん', 6: 'ろっぷん', 8: 'はっぷん', 0: 'じゅっぷん', _: 'ふん' }, 本: { 1: 'いっぽん', 3: 'さんぼん', 6: 'ろっぽん', 8: 'はっぽん', 0: 'じゅっぽん', _: 'ほん' }, 杯: { 1: 'いっぱい', 3: 'さんばい', 6: 'ろっぱい', 8: 'はっぱい', 0: 'じゅっぱい', _: 'はい' }, 匹: { 1: 'いっぴき', 3: 'さんびき', 6: 'ろっぴき', 8: 'はっぴき', 0: 'じゅっぴき', _: 'ひき' }, 回: { 1: 'いっかい', 6: 'ろっかい', 8: 'はっかい', 0: 'じゅっかい', _: 'かい' }, 階: { 1: 'いっかい', 3: 'さんがい', 6: 'ろっかい', 8: 'はっかい', 0: 'じゅっかい', _: 'かい' }, 個: { 1: 'いっこ', 6: 'ろっこ', 8: 'はっこ', 0: 'じゅっこ', _: 'こ' }, 歳: { 1: 'いっさい', 8: 'はっさい', 0: 'じゅっさい', _: 'さい' }, 冊: { 1: 'いっさつ', 8: 'はっさつ', 0: 'じゅっさつ', _: 'さつ' }, 足: { 1: 'いっそく', 3: 'さんぞく', 8: 'はっそく', 0: 'じゅっそく', _: 'そく' }, 年: { 4: 'よねん', _: 'ねん' }, 月: { 4: 'しがつ', 7: 'しちがつ', 9: 'くがつ', _: 'がつ' }, つ: { 1: 'ひとつ', 2: 'ふたつ', 3: 'みっつ', 4: 'よっつ', 5: 'いつつ', 6: 'むっつ', 7: 'ななつ', 8: 'やっつ', 9: 'ここのつ' } },
  DAY: { 1: 'ついたち', 2: 'ふつか', 3: 'みっか', 4: 'よっか', 5: 'いつか', 6: 'むいか', 7: 'なのか', 8: 'ようか', 9: 'ここのか', 10: 'とおか', 14: 'じゅうよっか', 20: 'はつか', 24: 'にじゅうよっか' },
  count(n, c) { if (c === '日') return this.DAY[n] || this.num(n) + 'にち'; const t = this.C[c]; if (!t) return this.num(n); const u = n % 10; if ((c === '人' || c === 'つ') && t[n]) return t[n]; if (c === '人' && u < 3 && n > 2) return this.num(n) + 'にん'; if (t[u] && u) { const p = n - u; return (p > 0 ? this.num(p) + (n % 100 > 10 ? '' : ' ') : '') + t[u] } if (t[0] && !u && n % 100) { const d = Math.floor(n / 10) % 10, h = n - n % 100; return (h ? this.num(h) + ' ' : '') + (d > 1 ? ['', '', 'に', 'さん', 'よん', 'ご', 'ろく', 'なな', 'はち', 'きゅう'][d] : '') + t[0] } return this.num(n) + (c === '円' || n > 99 ? ' ' : '') + t._ },
  /* what the phone has heard, in Japanese writing -> Latin letters. A pocket analyser: every way of cutting the sentence is weighed, the lightest wins */
  D: null, load() {
    if (this.D || !window.LEX) return; const D = this.D = new Map(), X = this.X = new Uint8Array(127); let n = 0; for (let c = 0x23; c < 0x7f; c++) if (c !== 0x5c && c !== 0x7c) X[c] = n++;
    window.LEX.w.split('\n').forEach(l => { const i = l.indexOf(' '); D.set(l.slice(0, i), l.slice(i + 1)) }); const m = window.LEX.m; this.W = new Float32Array(8100); for (let i = 0; i < 8100; i++) this.W[i] = (X[m.charCodeAt(2 * i)] * 90 + X[m.charCodeAt(2 * i + 1)]) * 5 - 8000
  },
  // the readings of one written word: [reading, left family, right family, weight, how it sits on the line]
  look(w) { let e = this.D.get(w); if (typeof e === 'string') { const X = this.X, o = []; e.split(' ').forEach(g => { const [k, v] = g.split('|'); for (let i = 0; i < v.length; i += 5) o.push([k || w, X[v.charCodeAt(i)], X[v.charCodeAt(i + 1)], (X[v.charCodeAt(i + 2)] * 90 + X[v.charCodeAt(i + 3)]) * 5 - 8000, v[i + 4]]) }); this.D.set(w, e = o) } return e },
  KN: { 〇: 0, 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9 },
  kn(s) { let t = 0, u = 0; for (const c of s) { if (c in this.KN) u = u * 10 + this.KN[c]; else if (c === '万') { t = (t + u || 1) * 1e4; u = 0 } else { t += (u || 1) * { 十: 10, 百: 100, 千: 1000 }[c]; u = 0 } } return t + u },
  // counted things: 3本, 二人, 八時半
  counted(s) {
    const m = s.match(/^(\d+|[一二三四五六七八九十百千万〇]+)(か月|ヶ月|カ月|ヵ月|時間|週間|年間|日間|分間|人前|[人時円分本杯匹回階個歳冊足年月つ日枚台番度名])?/); if (!m) return null; const K = !/\d/.test(m[1]); if (K && !m[2] && m[1].length < 2) return null; if (K && /^(十|百|千|万)$/.test(m[1]) && !/[人時円分本杯匹回階個歳冊足年日枚]/.test(m[2] || '')) return null; if (K && m[1].includes('〇') && m[1].length > 2) return [[...m[1]].map(c => c === '〇' ? 'ぜろ' : this.num(this.KN[c]) || '').join(''), m[1].length];
    let n = K ? this.kn(m[1]) : +m[1], k = m[2] || ''; if (K && m[0] === '十分') return null; if (k === 'つ' && n > 9) return null; if (n > 99999999) return [m[1], m[1].length]; const t = s.slice(m[0].length); let r;
    if (/月$/.test(k) && k.length > 1) r = n === 1 ? 'いっかげつ' : n === 6 ? 'ろっかげつ' : n % 10 === 0 ? this.num(n).replace(/う$/, 'っ') + 'かげつ' : this.num(n) + 'かげつ'; else if (k === '週間') r = n === 1 ? 'いっしゅうかん' : n === 8 ? 'はっしゅうかん' : n === 10 ? 'じゅっしゅうかん' : this.num(n) + 'しゅうかん'; else if (k === '人前') r = this.num(n) + 'にんまえ'; else if (k.length === 2) r = (k === '日間' && n > 10 ? this.num(n) + 'にち' : this.count(n, k[0])) + 'かん'; else if (k === '枚') r = this.num(n) + 'まい'; else if (k === '台') r = this.num(n) + 'だい'; else if (k === '番') r = this.num(n) + 'ばん'; else if (k === '度') r = n === 1 ? 'いちど' : this.num(n) + 'ど'; else if (k === '名') r = this.num(n) + 'めい'; else if (k === '日' && n === 1) { if (t[0] === '中') return ['いちにちじゅう', m[0].length + 1]; r = 'いちにち' } else r = this.count(n, k); let l = m[0].length; r = r.replace(/ /g, '').replace(/^じゅうふん/, 'じゅっぷん'); if (k === '時' && t[0] === '半') { r += 'はん'; l++ } return [r, l]
  },
  // [key in Latin letters, writing with readings], word for word; the punctuation stays with the writing when it is wanted
  both(t, hints, pun) {
    t = String(t).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/(\d),(\d)/g, '$1$2'); const R = [], A = []; let open = '';
    t.split(/([、。！？!?.,「」『』…・〜~\s]+)/).forEach((p, i) => {
      if (i % 2) { if (!pun) return; const m = p.replace(/\s+/g, '').replace(/!/g, '！').replace(/\?/g, '？').replace(/,/g, '、').replace(/\./g, '。').match(/^([^「『〜]*)(.*)$/); if (A.length) A[A.length - 1] += m[1]; else open = m[1]; open += m[2]; return }
      if (!p) return; const [r, a] = this.cut(p, hints); R.push(r); const w = a.split(' '); if (open) { w[0] = open + w[0]; open = '' } A.push(...w)
    }); return [R.join(' ').replace(/\s+/g, ' ').trim(), A.join(' ')]
  },
  toRo(t, hints) { return this.both(t, hints)[0] }, furi(t, hints) { return this.both(t, hints, 1)[1] },
  cut(t, hints) {
    this.load(); if (!this.D) return [t, t]; const N = t.length, I = window.LEX.ids, W = this.W, at = Array.from({ length: N + 1 }, () => []), put = (i, len, r, l, rr, c, ty, w, an) => { let b = null, bc = Infinity; for (const p of at[i]) { const x = p.c + W[l * 90 + p.r]; if (x < bc) { bc = x; b = p } } if (b) at[i + len].push({ c: bc + c, r: rr, p: b, ro: r, ty, w, an }) };
    at[0].push({ c: 0, r: I.bos, p: null, w: '' }); for (let i = 0; i < N; i++) {
      if (!at[i].length) continue; const c = t[i]; let any = false; const rest = t.slice(i);
      const num = /[\d一二三四五六七八九十百千万〇]/.test(c) && !(i && /[\d]/.test(t[i - 1])) && this.counted(rest); if (num) { put(i, num[1], num[0], I.num[0], I.cnt[1], /^\d/.test(rest) ? -4000 : num[1] > 1 && !/[一二三四五六七八九十百千万〇]$/.test(rest.slice(0, num[1])) ? -1500 : 3000, 's', rest.slice(0, num[1])); any = true }
      const lat = rest.match(/^[A-Za-zÀ-ÿ]+/); if (lat) { put(i, lat[0].length, lat[0].toLowerCase(), I.name[0], I.name[1], 4000, 's', lat[0]); continue }
      if (hints) for (let n = Math.min(12, N - i); n > 0; n--) { const w = rest.slice(0, n), h = hints.get(w); if (h && (n > 1 || /[一-龯]/.test(w))) { const e = this.look(w); if (e) e.slice(0, 1).forEach(x => put(i, n, h[0], x[1], x[2], x[3] - 6000 - n * 900, 's', w, h[1])); else put(i, n, h[0], I.noun[0], I.noun[1], 2000 - n * 900, 's', w, h[1]); any = true } }
      for (let n = Math.min(9, N - i); n > 0; n--) { const w = rest.slice(0, n), e = this.look(w); if (e) { e.forEach(x => put(i, n, x[0], x[1], x[2], x[3], x[4], w)); any = true } }
      const kat = rest.match(/^[ァ-ヶー]+/); if (kat && !(i && /[ァ-ヶー]/.test(t[i - 1]))) { put(i, kat[0].length, this.hira(kat[0]), I.name[0], I.name[1], 9000 + kat[0].length * 300, 's', kat[0]); any = true }
      if (!any || !at[i + 1].length) put(i, 1, this.T[c] ? c : c, I.noun[0], I.noun[1], 18000, 's', c)
    }
    let e = null, ec = Infinity; for (const p of at[N]) { const x = p.c + W[I.eos * 90 + p.r]; if (x < ec) { ec = x; e = p } } const Q = []; for (; e && e.p; e = e.p) Q.unshift(e); return this.lay(Q)
  },
  // the words found, written with the spaces of a textbook
  lay(Q) {
    const out = [], an = [], verb = q => q && 'vm'.includes(q.ty), J10 = 'じゅっぷん'; let glue = false, last = null; Q.forEach((q, i) => {
      let ty = q.ty, r = q.ro; const nx = Q[i + 1], w = q.w;
      // a few readings that only the neighbours can settle
      if (w === '人' && last && /[ァ-ヶー国本]$/.test(last.w)) { r = 'じん'; ty = 'a' } if (w === '語' && last && /[ァ-ヶー国本]$/.test(last.w)) { r = 'ご'; ty = 'a' } if (i === 1 && last.w === 'だ' && /^(から|けど|けれど|って)$/.test(w)) ty = 'a'; if (w === '日' && last && /曜$/.test(last.w)) { r = 'び'; ty = 'a' } if (w === '十分' && ((last && /^(あと|後|時|約|もう)$/.test(last.w) && last.w !== 'もう') || (last && /時$/.test(last.w)) || (i > 1 && /^(歩|徒歩|車|電車|バス|自転車)/.test(Q[i - 2].w)) || (nx && /^(前|後|ぐらい|くらい|間|ほど|遅|待|歩|休)/.test(nx.w)))) r = J10;
      if (w === '後' && last && /(分|時間|日|週間|か月|ヶ月|年|日間)$/.test(last.w) && last.w.length > 1) { r = 'ご'; ty = 'a' } if (/^なん(です|だ)/.test(w) && (!last || /^(は|って|も|これ|それ|あれ|が)$/.test(last.w))) r = r.replace('な~ん', 'なん'); if (/^た/.test(w) && last && /^[てで]$/.test(last.w)) ty = 's'; if (/^空/.test(w) && /腹|おなか/.test((last ? last.w : '') + (i > 1 ? Q[i - 2].w : ''))) r = r.replace(/^あ/, 'す'); if (/^降/.test(w)) r = r.replace(/^[おふ]り?/, x => (last && /^[をお]$/.test(last.w) ? 'お' : 'ふ') + (/^降り/.test(w) ? 'り' : /^降[っ]/.test(w) ? '' : '')).replace(/^お(?=っ)/, 'おり').replace(/^おりっ/, 'ふっ');
      if (ty === 'm') ty = last && verb(last) && /[いきぎしちにひびみりえけげせてねべめれ一-龯]$/.test(last.w) && !/[てで]$/.test(last.w) ? 'a' : 's'; if (ty === 'o') ty = last && (verb(last) || last.ty === 'a') && !/[るいただうくすむぶつぐ]$/.test(last.w) ? 'a' : 's'; const name = last && (last.ty === 'n' || /^[ァ-ヶーA-Za-z]+$/.test(last.w)); if (ty === 'h' && !name) ty = 'a'; if (ty === 'v' || ty === 'n') ty = 's'; if (!out.length) ty = ty === 'p' ? 'p' : 's';
      const x = q.an || Fu.mark(w, r); if (ty === 'r') { out[out.length - 1] = this.join(out[out.length - 1], r[0]); an[an.length - 1] += w[0]; if (r.length > 1) { out.push([r.slice(1)]); an.push(w.slice(1)) } } else if (ty === 'h') { out[out.length - 1].push('-' + r); an[an.length - 1] += x } else if ((glue || ty === 'a') && out.length) { out[out.length - 1] = this.join(out[out.length - 1], r); an[an.length - 1] += x } else { out.push([r]); an.push(x) } glue = ty === 'p'; last = q
    }); return [out.map((w, i) => { this.vb = /[一-龯]う$/.test(Fu.plain(an[i])); const o = w.map(x => /[ぁ-ゖー]/.test(x) ? x.split('~').map(y => y[0] === '-' ? '-' + this.ro(y.slice(1)) : this.ro(y)).join(' ') : x).join(''); this.vb = 0; return o }).join(' '), an.join(' ')]
  },
  join(w, r) { const l = w[w.length - 1]; if (/^[ぁ-ゖー~]+$/.test(l) && /^[ぁ-ゖー~]+$/.test(r)) w[w.length - 1] = l + r; else if (/っ$/.test(l)) w[w.length - 1] = l + r; else w.push(r); return w },
  // writing with readings -> key. The small words are written は, へ, を and said wa, e, o
  key(t) {
    return Fu.words(t).map(w => { const m = w.match(/^([「『（〜…]*)(.*?)([」』）、。！？…〜!?.,]*)$/), b = m[2], p = Fu.plain(b); let k = Fu.read(b); if (/^[A-Za-zÀ-ÿ'-]+$/.test(p)) return p; if (p === 'は') k = 'わ'; else if (p === 'へ') k = 'え'; else if (/^(で|に|と|から|まで|の|て|へ|より|だけ|こんにち|こんばん|って|しか|んで|ばかり)は$/.test(p)) k = k.slice(0, -1) + 'わ'; this.vb = /[一-龯]う$/.test(p); const r = this.ro(k); this.vb = 0; return r + [...m[3]].map(c => ({ '。': '.', '、': ',', '！': '!', '？': '?', '…': '…' })[c] || '').join('') }).join(' ')
  },
  // Latin letters -> kana: what he types on an ordinary keyboard, and the words kept before the app showed kanji
  toKana(s) {
    if (!this.R) { this.R = {}; for (const k in this.T) if (!'ぁぃぅぇぉゃゅょぢづを'.includes(k)) this.R[this.T[k]] = k; for (const k in this.T2) this.R[this.T2[k]] = k; for (const [b, k] of Object.entries({ ky: 'き', sh: 'し', ch: 'ち', ny: 'に', hy: 'ひ', my: 'み', ry: 'り', gy: 'ぎ', j: 'じ', by: 'び', py: 'ぴ' })) for (const [v, y] of [['a', 'ゃ'], ['u', 'ゅ'], ['o', 'ょ']]) this.R[b + v] = k + y }
    return s.toLowerCase().split(/\s+/).map(w => { const p = w.match(/[.,!?…]+$/); w = w.replace(/[^a-zāīūēō'-]/g, ''); if (w === 'wa') w = 'は'; else if (w === 'e') w = 'へ'; else if (w === 'o') w = 'を'; else { w = w.replace(/ā/g, 'aa').replace(/ī/g, 'ii').replace(/ū/g, 'uu').replace(/ē/g, 'ee').replace(/ō/g, 'ou').replace(/tch/g, 'っch').replace(/([kstpgdbzfhjr])\1/g, 'っ$1').replace(/-/g, ''); let o = '', i = 0; while (i < w.length) { let m = null; for (let n = 3; n > 0 && !m; n--) { const x = w.slice(i, i + n); if (this.R[x] && !(x === 'n' && /[aiueoy]/.test(w[i + 1] || ''))) { m = x; o += this.R[x] } } if (!m) { m = w[i]; if (m !== "'") o += m === 'n' ? 'ん' : m } i += m.length } w = o } return w + (p ? p[0].replace(/\./g, '。').replace(/,/g, '、').replace(/!/g, '！').replace(/\?/g, '？') : '') }).join(' ')
  },
  // syllables, without what the ear cannot be sure of: the length of the vowels
  mora(s) { return String(s).toLowerCase().replace(/[āīūēō]/g, c => this.U[c]).replace(/[^a-z' ]/g, ' ').replace(/'/g, '').replace(/tch/g, 'qch').replace(/([kstpgdbzfhjr])\1/g, 'q$1').replace(/o[ou]+/g, 'o').replace(/u+/g, 'u').replace(/aa+/g, 'a').replace(/ii+/g, 'i').replace(/e[ei]+/g, 'e').match(/q|n(?![aiueoy])|(?:sh|ch|ts|[kgnhbpmr]y|[kgsztdnhbpmyrwjfv])?[aiueo]|[a-z]/g) || [] }
};

/* ---------- the writing, word by word, with a reading over each group of kanji: 私{わたし} は 食{た}べます。 ---------- */
const Fu = {
  eq: (w, k) => Ja.hira(w) === k || { は: 'わ', へ: 'え', を: 'お' }[w] === k, K: /[一-龯々〇0-9]/, J: /[一-龯々〇0-9]+|[^一-龯々〇0-9]+/g, plain: t => String(t ?? '').replace(/\{[^{}]*\}/g, ''), words: t => String(t ?? '').trim().split(/\s+/).filter(Boolean),
  // as written + as read -> [[piece, its reading]]; null when they do not fit together
  align(s, k) { if (!this.K.test(s)) return null; const P = s.match(this.J), m = Ja.hira(k).match(new RegExp('^' + P.map(p => this.K.test(p) ? '(.+?)' : Ja.hira(p).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('') + '$')); if (!m) return null; let n = 0; return P.map(p => this.K.test(p) ? [p, m[++n]] : [p, '']) },
  mark(w, k) {
    if (!this.K.test(w)) return k.includes('~') && k.replace(/[~-]/g, '').length === w.length ? k.split('~').map((x, i, a) => { const at = a.slice(0, i).join('').length; return w.slice(at, at + x.length) }).join(' ') : w; const J = a => a.map(([t, r]) => r ? `${t}{${r}}` : t).join(''), c = k.replace(/-/g, '');
    if (c.includes('~')) { const [x, y] = [c.slice(0, c.indexOf('~')), c.slice(c.indexOf('~') + 1).replace(/~/g, '')]; for (let i = w.length - 1; i > 0; i--) { const p = w.slice(0, i), q = w.slice(i), A = this.K.test(p) ? this.align(p, x) : this.eq(p, x) ? [[p, '']] : null, B = this.K.test(q) ? this.align(q, y) : this.eq(q, y) ? [[q, '']] : null; if (A && B) return J(A) + ' ' + J(B) } }
    const a = this.align(w, c.replace(/~/g, '')); return a ? J(a) : `${w}{${c.replace(/~/g, '')}}`
  },
  seg(w) {
    const o = [], re = /\{([^{}]*)\}/g; let m, at = 0; while (m = re.exec(w)) { const x = w.slice(at, m.index), r = Ja.hira(m[1]); at = re.lastIndex; const a = this.align(x, r); if (a) { o.push(...a); continue } const k = x.match(/[一-龯々〇0-9]+$/); if (k) { k.index && o.push([x.slice(0, k.index), '']); o.push([k[0], r]) } else o.push([x, '']) } at < w.length && o.push([w.slice(at), '']); return o
  },
  read(w) { return Ja.hira(this.seg(w).map(([t, r]) => r || t).join('')) },
  html(w) { return this.seg(w).map(([t, r]) => r ? `<ruby>${esc(t)}<rt>${esc(r)}</rt></ruby>` : esc(t).replace(/[ァ-ヶ][ァ-ヶー]*/g, k => `<ruby class="kt">${k}<rt>${Ja.hira(k)}</rt></ruby>`)).join('') },
  // the small words that lean on the one before: no space, no new line in front of them
  S: /^(は|が|を|に|で|へ|と|の|も|や|か|ね|よ|な|わ|さ|ぞ|から|まで|より|だけ|しか|けど|けれど|ので|のに|って|よね|かな|かも|ごろ|など|ばかり|くらい|ぐらい|ほど|ずつ|さん|さま|です|でした|だ|だった|でしょう|だろう|だったら|なら|じゃ|では|ん|るの|る|た|て)$/,
  lean(w) { return this.S.test(this.plain(w).replace(/[「」『』、。！？…〜]/g, '')) },
  P: /^(は|が|を|に|で|へ|と|の|も|や|か|から|まで|より)$/, small(w) { return this.P.test(this.plain(w).replace(/[「」『』、。！？…〜]/g, '')) },
  line(W, f = w => `<span class="jw">${this.html(w)}</span>`) { return W.map((w, i) => (i ? this.lean(w) ? '\u2060' : /[、。！？」』]$/.test(W[i - 1]) ? '\u200b' : ' ' : '') + f(w, i)).join('') },
  // what Claude writes: braces of any kind, readings in brackets, spaces around the punctuation; and what is missing is added here
  fix(t) {
    t = String(t ?? '').replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 0xFEE0)).replace(/｛/g, '{').replace(/｝/g, '}').replace(/《([ぁ-ゖー]+)》/g, '{$1}').replace(/([一-龯々〇][ぁ-ゖ]{0,3})\s?[（(]([ぁ-ゖー]+)[)）]/g, '$1{$2}').replace(/\{\s*([^{}]*?)\s*\}/g, (m, r) => /^[ぁ-ゖァ-ヶー]+$/.test(r) ? `{${r}}` : '').replace(/[\s　]+/g, ' ').replace(/ +(\{|[、。！？…」』）])/g, '$1').replace(/([、。！？]」?)(?=[^\s、。！？」』）…])/g, '$1 ').trim(); if (!Ja.J.test(t)) return t;
    const p = this.plain(t); if (p.length > 7 && !/ /.test(p.replace(/([、。！？]」?) /g, '$1')) && Ja.ready()) return Ja.furi(p); return this.words(t).map(w => this.fill(w)).join(' ')
  },
  fill(w) { if (!/[一-龯々〇]/.test(w) || !this.seg(w).some(([x, r]) => !r && /[一-龯々〇]/.test(x)) || !Ja.ready()) return w; const m = this.plain(w).match(/^([「『（〜]*)(.*?)([」』）、。！？…〜]*)$/); return m[1] + Ja.furi(m[2]).replace(/ /g, '') + m[3] }
};
Ja.ready = () => { Ja.load(); return !!Ja.D };
Ja.RO = /^(?:(?:(?:ky|gy|sh|sy|ch|ty|j|jy|zy|ny|hy|by|py|my|ry)[auoāūō]|(?:sh|ch|j)[ieīē]|ts[uū]|[fv][aiueoūō]|[kgszbpmr][aiueoāīūēō]|[td][aiueoāīūēō]|n[aiueoāīūēō]|h[aiueoāīūēō]|y[auoāūō]|w[aioā]|[aiueoāīūēō]|n(?![aiueoy])|n')|([kstpgdbzfhjr])(?=\1)|t(?=ch)|-)+$/i;
Ja.latin = t => { const W = String(t).toLowerCase().replace(/[’`]/g, "'").split(/[^a-zāīūēō'-]+/).filter(Boolean); return W.length > 0 && W.every(w => Ja.RO.test(w)) && !/[à-öø-ÿ]/i.test(t.replace(/[âîûêô]/gi, '')) };
// what he typed: kana and kanji stay, Latin letters become hiragana; a sentence in French is left alone
const typed = t => { t = String(t).replace(/[âîûêôÂÎÛÊÔ]/g, c => 'āīūēōāīūēō'['âîûêôÂÎÛÊÔ'.indexOf(c)]); const lat = t.match(/[A-Za-zĀāĪīŪūĒēŌō'’-]+/g); if (!lat) return t; return lat.every(w => Ja.RO.test(w.replace(/’/g, "'"))) && !/[à-ÿÀ-ß]/.test(t) ? t.replace(/[A-Za-zĀāĪīŪūĒēŌō'’-]+/g, w => Ja.toKana(w)).replace(/\?/g, '？').replace(/!/g, '！').replace(/\.(?!\.)/g, '。').replace(/,/g, '、') : t };
const typedKey = t => { const k = typed(t.trim()); if (!Ja.J.test(k)) return k; const W = Fu.words(k), a = W.length > 1 || !/[一-龯]/.test(k) && k.length < 5 ? Fu.fix(k) : Ja.furi(k) || k; const key = Ja.key(a); if (!JPT[key]) JPT[key] = a; return key };
const jpKeep = (k, a) => { if (!S || !S.ja) return; const o = S.ja.jpx = S.ja.jpx || {}; o[k] = a; const K = Object.keys(o); if (K.length > 400) K.slice(0, K.length - 400).forEach(x => delete o[x]) };
// a sentence written in Japanese -> its key; the writing is remembered behind it. Two writings that sound the same get two keys: an invisible mark tells them apart
const jpUni = (a, tmp) => { let k = Ja.key(a); while (JPT[k] && Fu.plain(JPT[k]) !== Fu.plain(a)) k += '\u200b'; if (!JPT[k]) { JPT[k] = a; tmp || jpKeep(k, a) } return k };
const jpNote = (t, tmp) => { const a = Fu.fix(t); return Ja.J.test(a) ? jpUni(a, tmp) : a };
// writings travel with what is saved: jpPack to put them in, jpIn to take them out again
const jpPack = K => Object.fromEntries(K.filter(k => JPT[k]).map(k => [k, JPT[k]])), jpIn = o => { for (const k in o || {}) if (!JPT[k]) JPT[k] = o[k] };
// a key -> its writing with readings, words separated by spaces. What was kept in Latin letters only comes back in hiragana
const jaOf = k => { k = String(k ?? '').replace(/’/g, "'").replace(/\u00a0/g, ' ').trim(); if (Ja.J.test(k)) return Fu.fix(k); let a = JPT[k] || JPT[k.replace(/[.!?]$/, '')] || JPT[k[0] && k[0].toUpperCase() + k.slice(1)] || (S.ja.jpx || {})[k]; if (a && !a.includes('{') && /[一-龯]/.test(a) && Ja.ready()) a = JPT[k] = Fu.fix(a); return a || (Ja.latin(k) ? Ja.toKana(k) : k) };
const jaW = k => { const W = Fu.words(jaOf(k)); return W.length ? W : [''] };
const jpOf = k => Fu.plain(jaOf(k)), jpPlain = k => jpOf(k).replace(/\s+/g, '');
// the same, ready to be shown inside a button, a title, a list
const jx = (k, cls = '') => `<span class="jx${cls ? ' ' + cls : ''}" lang="ja">${Fu.line(jaW(k))}</span>`;
