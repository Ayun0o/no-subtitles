// How things sound. Words turned into sounds, sounds compared the way a Japanese ear hears them, and written back in kana.
const Ph = {
  T: {}, X: {}, need(l = S.lang) { return this.T[l] ? Promise.resolve() : this['p' + l] = this['p' + l] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = `data/ph_${l}.js`; s.onload = () => { const a = window.PHON[l].split(' '), m = new Map(); for (let i = 0; i < a.length; i += 2) m.set(a[i], a[i + 1]); this.T[l] = m; const b = (window.PHON[l + '_x'] || '').split(' '), x = this.X[l] = new Map(); for (let i = 0; i < b.length; i += 2) x.set(b[i], b[i + 1]); ok() }; s.onerror = () => { this['p' + l] = null; no({ code: 'net' }) }; document.head.append(s) }) },
  toks(t, l = S.lang) {
    t = String(t).toLowerCase().replace(/[’`´]/g, "'").replace(/(\d+)\s*[h:]\s*(\d+)/g, l === 'fr' ? '$1 heures $2' : '$1 $2').replace(/€/g, ' euros').replace(/\$(\d+)/g, '$1 dollars').replace(/\d+/g, n => ' ' + Ear.num[l](+n) + ' ').replace(/[-–—/]/g, ' ');
    if (l === 'fr') t = t.replace(/œ/g, 'oe').replace(/aujourd'hui/g, 'aujourdhui').replace(/'/g, ' '); return (t.match(/[\p{L}]+(?:'[\p{L}]+)*/gu) || [])
  },
  // a word that is not in the table: read by the usual rules of spelling
  guess(w, l) {
    if (l === 'fr') return w.replace(/ç/g, 's').replace(/(eaux|eau|aux|au|ô)/g, 'o').replace(/oi[xst]?$/g, 'wa').replace(/oin/g, 'w5').replace(/oi/g, 'wa').replace(/où|oux?|oû/g, 'U').replace(/(ez|er|és?|ées?)$/g, '6').replace(/(ais|ait|aient|et|ê|è|ei|ai|ë)/g, 'E').replace(/é/g, '6').replace(/(ain|ein|in|im|un|yn|um)(?![aeiouyE6nm])/g, '5').replace(/(an|am|en|em)(?![aeiouyE6nm])/g, '1').replace(/(on|om)(?![aeiouyE6nm])/g, '3').replace(/(oeu|eu)/g, '2').replace(/ill/g, 'ij').replace(/ch|sh/g, 'S').replace(/ph/g, 'f').replace(/gn/g, 'N').replace(/qu|ck/g, 'k').replace(/c(?=[eiyE56])/g, 's').replace(/c/g, 'k').replace(/g(?=[eiyE6])/g, 'Z').replace(/gu(?=[eiE6])/g, 'g').replace(/j/g, 'Z').replace(/x/g, 'ks').replace(/h/g, '').replace(/([aeiouyE])s(?=[aeiouyE6])/g, '$1z').replace(/(es|e|[stxdzp])+$/, m => m === w ? m : '').replace(/u/g, 'y').replace(/U/g, 'u').replace(/e/g, '@').replace(/6/g, 'e').replace(/[àâ]/g, 'a').replace(/[îï]/g, 'i').replace(/ù|û/g, 'y').replace(/(.)\1/g, '$1').replace(/[^a-zA-Z@1235]/g, '') || w;
    return w.replace(/'/g, '').replace(/tion/g, 'S@n').replace(/igh/g, 'Y').replace(/ph/g, 'f').replace(/kn/g, 'n').replace(/wr/g, 'r').replace(/th/g, 'T').replace(/sh/g, 'S').replace(/t?ch/g, 'C').replace(/ck|qu?/g, 'k').replace(/ng/g, 'G').replace(/([aeiou])([^aeiou])e$/, (m, a, b) => ({ a: 'e', e: 'i', i: 'Y', o: 'o', u: 'u' })[a] + b).replace(/ee|ea/g, 'i').replace(/oo/g, 'u').replace(/ou|ow/g, 'W').replace(/ai|ay|ey/g, 'e').replace(/oy|oi/g, 'X').replace(/[eiu]r/g, 'R').replace(/c(?=[eiy])/g, 's').replace(/c/g, 'k').replace(/x/g, 'ks').replace(/j/g, 'J').replace(/a/g, 'A').replace(/(^|[^aeiou])i/g, '$1I').replace(/o/g, 'a').replace(/u/g, 'V').replace(/y$/, 'i').replace(/(.)\1/g, '$1').replace(/[^a-zA-Z@]/g, '')
  },
  word(w, l = S.lang) { const m = this.T[l]; return (m && (m.get(w) || m.get(w.replace(/'s$/, '')) && m.get(w.replace(/'s$/, '')) + 'z')) || this.guess(w, l) },
  // the letters at the end that wake up before a vowel: les‿amis, c'est‿à
  LI: { les: 'z', des: 'z', mes: 'z', tes: 'z', ses: 'z', ces: 'z', nous: 'z', vous: 'z', ils: 'z', elles: 'z', aux: 'z', plus: 'z', deux: 'z', trois: 'z', six: 'z', dix: 'z', dans: 'z', sans: 'z', chez: 'z', 'très': 'z', est: 't', petit: 't', grand: 't', quand: 't', tout: 't', on: 'n', un: 'n', mon: 'n', ton: 'n', son: 'n', en: 'n', nos: 'z', vos: 'z', leurs: 'z', quels: 'z', quelles: 'z', bien: 'n', rien: 'n' },
  list(t, l = S.lang) { const W = this.toks(t, l), P = W.map(w => this.word(w, l)); return W.map((w, i) => [w, P[i] + (l === 'fr' && this.LI[w] && P[i + 1] && /^[aeiouyE1235@2]/.test(P[i + 1]) && !/^(oui|onze|et)$/.test(W[i + 1]) && !P[i].endsWith(this.LI[w]) ? this.LI[w] : '')]) },
  of(t, l = S.lang) { return this.list(t, l).map(x => x[1]).join('') },

  /* ---------- two sounds that are easily taken for each other cost little ---------- */
  C: {
    fr: ['lr15 bv15 uy20 yi35 2u30 2@10 2y35 2e40 @e35 @u40 2o40 a@45 1330 1530 3540 1a35 3o30 5E30 5a40 5e40 eE08 ei40 Ei50 Ea45 ou35 oa45 sS25 zZ25 SZ40 sz35 tS50 dZ50 kg35 pb35 td35 mn30 nN20 Hy10 Hw20 Hu30 wu20 ji15 fv35 fh20 _u10 _o10 _@05 _y15 _220 _a40 _i25 _e40 _E40', { '@': .12, _: .06, r: .32, l: .4, j: .4, w: .4, H: .4, n: .45, m: .5, a: .7, e: .7, E: .7, i: .7, o: .7, u: .55, y: .6 }],
    en: ['lr15 bv15 Ts12 TS35 Tf30 Tt35 Dz12 Dd25 DJ35 sS25 zZ25 zJ25 ZJ15 Js45 Ct35 CS30 fh25 AE35 Aa25 AV20 Va20 V@10 A@25 a@25 E@30 I@20 U@30 O@35 R@15 Ra25 RO30 RV30 RA35 Ii12 EI35 eE20 ei50 oO15 Oa25 OV30 oU35 uU10 Wa35 WO35 WA40 Ya35 nG20 mn30 mG35 td30 kg35 pb30 sz30 wu20 wU20 jI20 ji15 fv35 _u10 _U10 _o15 _O15 _@05 _V25 _a30 _I25 _i30 _E40', { '@': .15, _: .06, r: .32, l: .36, t: .3, d: .32, h: .3, G: .45, n: .45, j: .4, w: .4, k: .5, g: .5 }]
  },
  M: {}, map(l) { if (this.M[l]) return this.M[l]; const m = {}, [a, d] = this.C[l]; a.split(' ').forEach(x => { const c = +x.slice(2) / 100; m[x[0] + x[1]] = m[x[1] + x[0]] = c }); return this.M[l] = [m, d] },
  // what she said against a sentence. She may have missed its beginning or its end: that costs very little
  fit(h, p, l = S.lang) {
    const [m, d] = this.map(l), n = p.length, k = h.length, del = c => d[c] === undefined ? .6 : d[c]; let A = new Float32Array(k + 1), F = new Int16Array(k + 1); for (let j = 1; j <= k; j++) A[j] = A[j - 1] + .55; let best = A[k] + n * .07, at = [0, 0];
    for (let i = 1; i <= n; i++) {
      const B = new Float32Array(k + 1), G = new Int16Array(k + 1); B[0] = i * .07; G[0] = i;
      for (let j = 1; j <= k; j++) { const a = p[i - 1], b = h[j - 1], s = A[j - 1] + (a === b ? 0 : m[a + b] === undefined ? 1 : m[a + b]), x = A[j] + del(a), y = B[j - 1] + del(b); if (s <= x && s <= y) { B[j] = s; G[j] = F[j - 1] } else if (x <= y) { B[j] = x; G[j] = F[j] } else { B[j] = y; G[j] = G[j - 1] } }
      A = B; F = G; const e = A[k] + (n - i) * .07; if (e < best) { best = e; at = [F[k], i] }
    } return { c: best / Math.max(4, k), at }
  },
  // word by word: what was wanted, what was heard. Each sound of p with the sound of h in front of it (or null)
  pair(h, p, l = S.lang) {
    const [m, d] = this.map(l), n = p.length, k = h.length, del = c => d[c] === undefined ? .6 : d[c], D = Array.from({ length: n + 1 }, () => new Float32Array(k + 1)); for (let i = 1; i <= n; i++) D[i][0] = D[i - 1][0] + del(p[i - 1]); for (let j = 1; j <= k; j++) D[0][j] = D[0][j - 1] + del(h[j - 1]);
    const sub = (a, b) => a === b ? 0 : m[a + b] === undefined ? 1 : m[a + b]; for (let i = 1; i <= n; i++) for (let j = 1; j <= k; j++) D[i][j] = Math.min(D[i - 1][j - 1] + sub(p[i - 1], h[j - 1]), D[i - 1][j] + del(p[i - 1]), D[i][j - 1] + del(h[j - 1]));
    const o = []; let i = n, j = k; while (i || j) { if (i && j && Math.abs(D[i][j] - D[i - 1][j - 1] - sub(p[i - 1], h[j - 1])) < 1e-4) { o.push([i - 1, p[i - 1], h[j - 1]]); i--; j-- } else if (i && Math.abs(D[i][j] - D[i - 1][j] - del(p[i - 1])) < 1e-4) { o.push([i - 1, p[i - 1], null]); i-- } else { o.push([i - 1, null, h[j - 1]]); j-- } } return { p: o.reverse(), c: D[n][k] }
  },

  /* ---------- kana ---------- */
  K: { k: 'カキクケコ', g: 'ガギグゲゴ', s: 'サシスセソ', z: 'ザジズゼゾ', t: 'タティトゥテト', d: 'ダディドゥデド', n: 'ナニヌネノ', h: 'ハヒフヘホ', b: 'バビブベボ', p: 'パピプペポ', m: 'マミムメモ', r: 'ラリルレロ', l: 'ラリルレロ', f: 'ファフィフフェフォ', v: 'ヴァヴィヴヴェヴォ', S: 'シャシシュシェショ', Z: 'ジャジジュジェジョ', C: 'チャチチュチェチョ', J: 'ジャジジュジェジョ', N: 'ニャニニュニェニョ', j: 'ヤイユイェヨ', w: 'ワウィウウェウォ', H: 'ユァユィユユェユォ', T: 'サシスセソ', D: 'ザジズゼゾ', G: 'ガギグゲゴ' },
  Y: { k: 'キュ', g: 'ギュ', s: 'シュ', z: 'ジュ', t: 'テュ', d: 'デュ', n: 'ニュ', b: 'ビュ', p: 'ピュ', m: 'ミュ', r: 'リュ', l: 'リュ', f: 'フュ', v: 'ヴュ', S: 'シュ', Z: 'ジュ' },
  row(c) { return this.K[c].match(/.[ァィゥェォャュョ]?/g) },
  // a rough kana reading of the sounds, joined together the way they are heard
  // the phonetic alphabet, the one in dictionaries: /ʒə vɛ tə beze/
  IPA: { fr: { 1: 'ɑ̃', 3: 'ɔ̃', 5: 'ɛ̃', '@': 'ə', E: 'ɛ', H: 'ɥ', S: 'ʃ', Z: 'ʒ', N: 'ɲ', r: 'ʁ', g: 'ɡ' }, en: { C: 'tʃ', J: 'dʒ', o: 'oʊ', W: 'aʊ', Y: 'aɪ', X: 'ɔɪ', e: 'eɪ', i: 'iː', u: 'uː', R: 'ɝː', a: 'ɑː', O: 'ɔː', '@': 'ə', U: 'ʊ', V: 'ʌ', I: 'ɪ', E: 'ɛ', A: 'æ', T: 'θ', D: 'ð', S: 'ʃ', Z: 'ʒ', G: 'ŋ', r: 'ɹ', g: 'ɡ' } },
  one(w, p, l) {
    const I = this.IPA[l], x = this.X[l] && this.X[l].get(w), n = c => I[c] || c;
    if (l === 'en') { let at = -1; if (x) { at = +x; const v = /[aeiouAEIOUVRWYX@]/; if (at > 0 && !v.test(p[at - 1])) { at--; if (at > 0 && (/[pbtdkgf][rl]|[ptkbdgTshfmnvl][jw]|s[ptkmnlw]/.test(p[at - 1] + p[at]))) at--; if (at > 0 && p[at - 1] === 's' && /[ptk]/.test(p[at])) at-- } } return [...p].map((c, i) => (i === at ? 'ˈ' : '') + (c === 'R' && i !== p.length - 1 ? 'ɝ' : c === 'R' ? 'ɚ' : n(c))).join('') }
if (x) return x; const v = /[aeiouyE1235@2]/; return [...p].map((c, i) => { if (c !== '2' && c !== 'o') return n(c); const r = p.slice(i + 1), shut = r && !v.test(r[0]) && (r.length === 1 || !v.test(r[1])) && r[0] !== 'z'; return c === '2' ? shut ? 'œ' : 'ø' : shut ? 'ɔ' : 'o' }).join('')
  },
  ipa(t, l = S.lang) {
const P = this.list(t, l), fr = l === 'fr', HA = /^(h[aâ](?!bi|bill|mm?eçon|rmon|llucin|leine|ltère)|honte|hors|haut|hibou|h[eé]ros$|hérisson|heurt|hockey|homard|hoquet|housse|hublot|huit|hurl|onze|oui|ouest$)/; let o = '';
    P.forEach(([w, p], i) => {
      const b = this.word(w, l), nx = P[i + 1] && P[i + 1][0], pv = P[i - 1] && P[i - 1][0]; let li = p.length > b.length ? p.slice(b.length) : '', s = this.one(w, b, l), gap = i === P.length - 1 ? '' : ' ';
      if (fr) {
        if (nx && HA.test(nx)) li = ''; if (nx === 'yeux' && this.LI[w]) li = 'z';
        if (w === 'os' && /^(les|des|ses|mes|tes|nos|vos|aux)$/.test(pv)) s = 'o';
        if (/^(six|dix)$/.test(w) && nx) s = s[0] + 'i';
        if (w === 'bon' && nx && !HA.test(nx) && /^[aeiouyE1235@2]/.test(this.word(nx, l))) { s = 'bɔ'; li = 'n' }
        if (w === 'y' && /^(a|ai|en|avait|aura)$/.test(nx)) { s = 'j'; gap = '' } else if (/^([cdjlmnst]|qu|jusqu|lorsqu|puisqu|quelqu)$/.test(w)) gap = ''
      }
      o += s + (li ? li + '‿' : gap) });
    return o ? '/' + o + '/' : ''
  },
  kana(p, l = S.lang) {
    const en = l === 'en', V = en ? { a: [0, ''], V: [0, ''], A: [0, ''], '@': [0, ''], R: [0, 'ー'], I: [1, ''], i: [1, 'ー'], U: [2, ''], u: [2, 'ー'], E: [3, ''], e: [3, 'イ'], O: [4, 'ー'], o: [4, 'ウ'], Y: [0, 'イ'], W: [0, 'ウ'], X: [4, 'イ'] } : { a: [0, ''], i: [1, ''], u: [2, ''], e: [3, ''], E: [3, ''], o: [4, ''], '2': [2, ''], '@': [2, ''], '1': [0, 'ン'], '3': [4, 'ン'], '5': [0, 'ン'], y: [5, ''] };
    let o = ''; const A = 'アイウエオ', n = p.length; for (let i = 0; i < n; i++) {
      const c = p[i], q = p[i + 1], v = V[c];
      // chien, pied, champignon: シアン, ピエ, ニョ, not シュヤン, プイェ, ヌヨ
      if (!en && !v && q === 'j' && this.K[c] && c !== 'j' && c !== 'H' && V[p[i + 2]]) { const x = V[p[i + 2]]; o += c === 'n' ? this.row('N')[Math.min(x[0], 4)] : this.row(c)[1] + ['ア', 'イ', 'ユ', 'エ', 'オ', 'ユ'][x[0]]; o += x[1]; i += 2; continue }
      if (v) { o += (v[0] === 5 ? 'ユ' : A[v[0]]) + v[1]; continue } if (!this.K[c]) continue;
      if (c === 'H') { o += 'ユ'; continue } if (q === 'H' && this.Y[c]) { o += this.Y[c]; i++; continue }
      if (V[q]) { const x = V[q]; if (c === 'j' && /[iy]/.test(p[i - 1] || '') && x[0] === 0) o += 'ヤ'; else if (c === 'G') o += 'ン' + this.row('g')[x[0]]; else o += x[0] === 5 ? this.Y[c] || this.row(c)[2] : this.row(c)[x[0]]; o += x[1]; i++; continue }
      const w = p[i - 1]; if (c === 'n') o += en || (q && /[tdkgsz]/.test(q)) ? 'ン' : 'ヌ'; else if (c === 'm') o += en && /[pb]/.test(q || '') ? 'ン' : 'ム'; else if (c === 'G') o += /[kg]/.test(q || '') ? 'ン' : 'ング'; else if (c === 'N') o += 'ニュ'; else if (c === 'j') o += /i/.test(w || '') ? 'ーユ' : 'イユ'; else if (c === 'w') o += 'ウ'; else if (en && c === 'r' && /[OaR]/.test(w || '')) o += ''; else if (en && c === 't' && q === 's') { o += 'ツ'; i++ } else o += { t: 'ト', d: 'ド', S: 'シュ', Z: 'ジュ', C: 'チ', J: 'ジ', T: 'ス', D: 'ズ' }[c] || this.row(c)[2]
    } return o.replace(/ーー+/g, 'ー').replace(/ウウ/g, 'ウー')
  },
  isKana: t => /[\u3041-\u30fa]/.test(t),
  // what she wrote in kana, back into sounds. « _ »: a vowel that Japanese adds
  from(t, l = S.lang) {
    const en = l === 'en', k = t.replace(/[\u3041-\u3096]/g, c => String.fromCharCode(c.charCodeAt(0) + 96)).replace(/[^\u30a1-\u30fc]/g, ''), vow = en ? 'VIUEO' : 'aiuEo'; if (!this.B) { const b = this.B = {}; for (const c of 'HNCJDTG') this.row(c).forEach((x, i) => b[x] = b[x] || [c, i]); for (const c of 'jwSZfvhlrmpbndtzsgk') this.row(c).forEach((x, i) => b[x] = [c, i]); Object.entries(this.Y).forEach(([c, x]) => b[x] = [c, 5]); Object.assign(b, { ト: ['t', '_'], ド: ['d', '_'], ツ: ['ts', '_'], ヅ: ['z', 2], ヂ: ['Z', 1], チ: ['tS', 1], チャ: ['tS', 0], チュ: ['tS', 5], チョ: ['tS', 4], チェ: ['tS', 3], キャ: ['kj', 0], キョ: ['kj', 4], ギャ: ['gj', 0], ギョ: ['gj', 4], リャ: ['rj', 0], リョ: ['rj', 4], ヒュ: ['h', 5], フ: ['f', '_'], ヲ: ['', 4], ジ: ['Z', 1], シ: ['S', 1], ヴ: ['v', '_'] }); 'アイウエオ'.split('').forEach((x, i) => b[x] = ['', i]) }
    let o = ''; const M = k.match(/[ア-ヺ][ァィゥェォャュョ]?|[ンッー]/g) || []; for (const x of M) {
      if (x === 'ッ') continue; if (x === 'ー') { if (en) o = o.replace(/E$/, 'e').replace(/O$/, 'o').replace(/I$/, 'i').replace(/U$/, 'u'); continue } if (x === 'ン') { o += '~'; continue } const b = this.B[x] || this.B[x[0]]; if (!b) continue; let [c, v] = b; if (en) c = c === 'tS' ? 'C' : c === 'Z' ? 'J' : c; else if (c === 'h') c = 'h';
      if (en && !c && v === 1 && /[VEO]$/.test(o)) { o = o.replace(/V$/, 'Y').replace(/E$/, 'e').replace(/O$/, 'X'); continue } if (en && !c && v === 2 && /[VO]$/.test(o)) { o = o.replace(/V$/, 'W').replace(/O$/, 'o'); continue }
      o += c + (v === '_' ? '_' : v === 5 ? (en ? 'ju' : 'y') : v === 2 && c && !/[SZCJjwH]$/.test(c) ? '_' : vow[v])
    }
    return en ? o.replace(/~/g, 'n') : o.replace(/a~(?![aiuEoy])/g, '1').replace(/o~(?![aiuEoy])/g, '3').replace(/[Eiu]~(?![aiuEoy])/g, '5').replace(/~/g, 'n')
  }
};
