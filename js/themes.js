// Words by theme. Every theme has its own shape: a family tree, a body, a flat, a stage, a market table, faces, pairs, a line of time, street signs, a grid.
const Theme = {
  all: (l = S.lang) => THEMES.filter(t => !t.lang || t.lang === l), get: id => THEMES.find(t => t.id === id),
  // one word as this language says it: a the article, w the word itself
  word(t, r, l = S.lang) { const [k, fr, g, en, ja, pos, sf, se, sj, note = '', v = [], base = '', br = ''] = r, full = l === 'fr' ? fr : en, m = l === 'fr' && g !== '-' ? full.match(/^(le |la |les |l'|un |une |mon |ma |mes |ton |ta |tes |son |sa |ses |notre |nos |votre |vos |leurs? )(.*)$/) : null; return { id: t.id + ':' + k, k, t, full, a: m ? m[1] : '', w: m ? m[2] : full, g: l === 'fr' ? g : '-', ja, pos, s: l === 'fr' ? sf : se, sj, note, v, base, br, en } },
  words(t) { return t.w.map(r => this.word(t, r)) },
  hid: () => { const h = L().hid = L().hid || { w: {}, t: {} }; return h },
  star(x) { const c = L().cards[cid(x.full)]; return !!(c && !c.x) },
  // the same word as it stands in its sentence, so that it can come back as a gap
  quiz(x) { const W = x.s.split(/(\s+)/), bare = z => z.toLowerCase().replace(/^(l'|d'|j'|s'|qu')/, '').replace(/[.,!?;:]+$/, ''), h = x.w.toLowerCase().split(' ')[0], n = W.findIndex(z => { const b = bare(z); return b === h || (h.length > 3 && b.slice(0, Math.max(4, h.length - 2)) === h.slice(0, Math.max(4, h.length - 2)) && Math.abs(b.length - h.length) < 3) }); if (n < 0 || x.w.includes(' ')) return null; const m = W[n].match(/^(l'|d'|j'|s'|qu')?(.*?)([.,!?;:]*)$/i), o = shuffle(this.words(x.t).filter(y => y.k !== x.k && y.g === x.g && !y.w.includes(' ') && y.w !== x.w)).slice(0, 2).map(y => y.w); if (o.length < 2) return null; W[n] = `${m[1] || ''}{${m[2]}/${o.join('/')}}${m[3]}`; return `${W.join('')}|${x.sj}|${x.full}：${x.ja}` },
  keep(x) { const id = cid(x.full), c = L().cards[id]; if (c && !c.x) { c.x = 1; save(); toast('単語帳から外しました'); return false } const q = this.quiz(x); addCard({ en: x.full, ja: x.ja, ...(x.en && S.lang === 'fr' ? { eng: x.en } : {}), ex: [[x.s, x.sj]], src: 'theme', ...(q ? { quiz: q } : {}) }); return true }
};
const THIC = { x_gros: 'zap', x_insultes: 'swords', x_argot: 'flame', x_corps2: 'person-standing', x_animaux: 'cat', x_manger: 'croissant', x_quotidien: 'message-circle', famille: 'network', corps: 'person-standing', maison: 'sofa', theatre: 'theater', marche: 'apple', metiers: 'briefcase', actions: 'arrow-left-right', contraires: 'move-horizontal', temps: 'clock', panneaux: 'signpost', possfr: 'book-user', possen: 'book-user' };
// only the head and shoulders of somebody already cut out of paper
const bust = id => { const b = BOX[id] || [20, 20, 80, 90], w = Math.min(b[2] - b[0], 46), cx = (b[0] + b[2]) / 2; return `<span class="kw-h"><img src="c/${id}_s.webp" alt="" draggable="false" style="width:${(100 / w * 72).toFixed(0)}%;left:${(50 - cx * 72 / w).toFixed(1)}%;top:${(6 - b[1] * 72 / w * 4 / 3).toFixed(1)}%"></span>` };
const gcls = g => g === 'm' ? 'gm' : g === 'f' ? 'gf' : g === 'p' ? 'gp' : '';

// the verb and the words inside an expression, each with its own meaning
const wordsIn = t => t.replace(/([^、＝]+)＝/g, (m, a) => `<b lang="fr">${esc(curly(a))}</b> `);
// how strong a word is, from 5 (never) to 1 (nobody minds): nothing for the everyday ones
const FORCE = ['', '軽い', '友だちとならOK', 'きつい', 'とてもきつい', '絶対に言わない'], FSAY = ['', 'だれも怒らない', '仕事や知らない人には言わない', '言われた人は傷つく', '本気でけんかするときの言葉', 'なぐられるかもしれない'], force = x => +x.pos > 0 ? `<i class="fc f${x.pos}">${FORCE[x.pos]}</i>` : '';
// the living language: swear words, slang, expressions. Same shelves as the words by theme, on a page of their own
const ranked = t => t.id === 'x_gros' || t.id === 'x_insultes';
VIEWS.slang = (v, arg) => VIEWS.themes(v, { ...arg, say: 1 });
VIEWS.themes = (v, arg) => {
  const own = !!(arg && arg.say);
  let gone = false; v.leave = () => { gone = true; Nav.deep(false) };
  const lobby = () => {
    Nav.deep(false); v.className = 'scr lit'; const H = Theme.hid(), A = Theme.all().filter(t => (t.f === 'say') === own), on = A.filter(t => !H.t[t.id]), nh = A.length - on.length + Object.keys(H.w).filter(k => A.some(t => k.startsWith(t.id + ':'))).length;
    v.innerHTML = `<section class="pan kw"><header class="hd"><h2>${own ? '生きたフランス語' : 'テーマ別'}</h2></header>${own ? `<p class="mut kw-in">学校では習わない、でも毎日聞く言葉。</p><button class="btn wide kw-dr" data-a="one">${ic('sparkles')}ひとつ教えて</button>` : ''}<div class="kw-l">${on.map(t => { const W = Theme.words(t).filter(x => !H.w[x.id]), s = W.filter(Theme.star).length; return `<button class="kw-t ${t.im ? 'im' : ''} t-${t.f}" data-t="${t.id}">${t.im ? `<img src="p/${t.im}_s.webp" alt="" draggable="false">` : t.f === 'faces' ? `<i class="kw-f">${['f_bakery', 'f_vet', 'x_stage'].map(bust).join('')}</i>` : t.f === 'tree' ? `<i class="kw-f">${['s_ruth', 't_antoine', 'f_vet'].map(bust).join('')}</i>` : t.f === 'stall' ? `<i class="kw-o">${['cheese', 'leek', 'croissant'].map(o => thing(o)).join('')}</i>` : `<i class="kw-i">${ic(THIC[t.id])}</i>`}<b>${t.ja}</b><small>${W.length}${own ? '' : '語'}${s ? `　${ic('star')}${s}` : ''}</small></button>` }).join('')}</div>${nh ? `<button class="btn line kw-hid" data-a="hid">${ic('eye-off')}隠したもの　${nh}</button>` : ''}</section>`;
    v.onclick = e => { const t = e.target.closest('[data-t]'); if (t) return open(Theme.get(t.dataset.t)); if (e.target.closest('[data-a=hid]')) hidden(); if (e.target.closest('[data-a=one]')) one() }
  };
  // one expression she has not seen yet
  const one = () => { const H = Theme.hid(), Z = L().sseen = L().sseen || {}, A = Theme.all().filter(t => t.f === 'say' && !H.t[t.id]).flatMap(t => Theme.words(t)).filter(x => !H.w[x.id]); if (!A.length) return toast('言葉がありません'); let N = A.filter(x => !Z[x.id] && !Theme.star(x)); if (!N.length) { L().sseen = {}; N = A } const x = N[Math.floor(Math.random() * N.length)]; open(x.t, x.k, true) };
  // everything she put away, to take back
  const hidden = () => {
    const H = Theme.hid(), A = Theme.all().filter(t => (t.f === 'say') === own), draw = () => { const T = A.filter(t => H.t[t.id]), W = A.flatMap(t => Theme.words(t)).filter(x => H.w[x.id]); return `<h3>隠したもの</h3>${T.length || W.length ? '' : '<p class="mut">なにも隠していません。</p>'}<ul class="kw-hl">${T.map(t => `<li><b>${t.ja}</b><span>テーマぜんぶ</span><button class="chip" data-ut="${t.id}">${ic('eye')}戻す</button></li>`).join('')}${W.map(x => `<li><b lang="${S.lang}">${esc(curly(x.full))}</b><span>${x.ja}</span><button class="chip" data-uw="${x.id}">${ic('eye')}戻す</button></li>`).join('')}</ul>` };
    const w = sheet(`<div class="kw-hb">${draw()}</div>`, { onClose: () => !gone && lobby() }); w.addEventListener('click', e => { const a = e.target.closest('[data-ut]'), b = e.target.closest('[data-uw]'); if (a) delete H.t[a.dataset.ut]; if (b) delete H.w[b.dataset.uw]; if (a || b) { save(); $('.kw-hb', w).innerHTML = draw() } })
  };
  const open = (t, first, lot) => {
    Nav.deep(true); Snd.stop(); const H = Theme.hid(); let game = null, cur = null; const words = () => Theme.words(t).filter(x => !H.w[x.id]);
    const lab = x => `<span class="kw-n ${gcls(x.g)}${x.w.length > 11 ? ' lng' : ''}" lang="${S.lang}">${x.a ? `<em>${esc(curly(x.a))}</em>` : ''}${esc(curly(x.w))}</span>`, st = x => Theme.star(x) ? `<i class="kw-s">${ic('star')}</i>` : '';
    const bit = (x, inner, cls = '', style = '') => `<button class="kw-b ${cls}" data-k="${x.k}" ${style ? `style="${style}"` : ''}>${inner}${st(x)}</button>`;
    const FORM = {
      say: W => `<div class="kw-say">${(game ? shuffle(game.W) : W).map((x, i, Z) => (!game && ranked(t) && (!i || Z[i - 1].pos !== x.pos) ? `<h3 class="kw-rk r${x.pos}"><b>${FORCE[x.pos]}</b><small>${FSAY[x.pos]}</small></h3>` : '') + bit(x, `${lab({ ...x, a: '', w: x.full, g: '-' })}${ipaTag(x.full)}<small>${esc(x.ja)}${Eng.tag(x.full, x.en)}</small>${ranked(t) ? '' : force(x)}`)).join('')}</div>`,
      pins: W => `<div class="kw-pic"><img src="p/${t.im}.webp" alt="" draggable="false">${W.filter(x => x.pos).map(x => { const [a, b, z] = x.pos.split(','); return bit(x, `<u></u>${lab(x)}`, 'pin' + (z ? z === 'l' ? ' lft' : ' rgt' : a > 62 ? ' lft' : a < 38 ? ' rgt' : ''), `left:${a}%;top:${b}%`) }).join('')}</div>`,
      tree: W => { const R = [0, 1, 2, 3].map(r => W.filter(x => x.pos && +x.pos.split(',')[1] === r)); return `<div class="kw-tree">${R.map((r, i) => `<div class="rw r${i}">${r.sort((a, b) => a.pos.split(',')[2] - b.pos.split(',')[2]).map(x => bit(x, bust(x.pos.split(',')[0]) + lab(x))).join('')}</div>`).join('')}</div>` },
      faces: W => `<div class="kw-faces">${W.filter(x => x.pos).map(x => bit(x, bust(x.pos) + lab(x))).join('')}</div>`,
      stall: W => `<div class="kw-stall">${W.filter(x => x.pos).map((x, i) => bit(x, thing(x.pos) + lab(x), '', `--r:${(i * 37 % 9) - 4}deg`)).join('')}</div>`,
      duo: W => { const all = Theme.words(t), P = []; for (let i = 0; i < all.length; i += 2) { const a = W.find(x => x.k === all[i].k), b = W.find(x => x.k === all[i + 1].k); if (a || b) P.push([a, b]) } return `<div class="kw-duo">${P.map(p => `<div>${p.map((x, i) => x ? bit(x, `${lab(x)}<small>${x.ja}</small>`, i ? 'b' : 'a') : '<span></span>').join('')}</div>`).join('')}</div>` },
      line: W => `<div class="kw-line">${[['1', '日'], ['2', 'どのくらい'], ['3', '一日の中で']].map(([g, n]) => { const X = W.filter(x => x.pos === g); return X.length ? `<h3>${n}</h3><div class="kw-ax">${X.map((x, i) => bit(x, `${g === '2' ? `<s style="height:${12 + i * 22}%"></s>` : '<u></u>'}${lab(x)}<small>${x.ja}</small>`)).join('')}</div>` : '' }).join('')}</div>`,
      signs: W => `<div class="kw-signs">${W.map(x => bit(x, `${lab({ ...x, a: '', g: '-' })}`, 's' + x.pos)).join('')}</div>`,
      grid: W => { const R = [...new Set(W.map(x => x.pos))]; return `<div class="kw-grid ${S.lang}">${R.map(r => `<div><i lang="${S.lang}">${esc(r)}</i>${W.filter(x => x.pos === r).map(x => bit(x, lab(x))).join('')}</div>`).join('')}</div>` }
    };
    const draw = () => {
      const W = words(), rest = ['pins', 'tree', 'faces', 'stall'].includes(t.f) ? W.filter(x => !x.pos) : [], fr = S.lang === 'fr' && W.some(x => x.g !== '-');
      v.className = 'scr lit kw-o1 f-' + t.f; v.innerHTML = `<section class="pan kw-p"><header class="hd"><h2>${t.ja}</h2>${fr ? `<p class="kw-lg"><span class="gm">男性</span><span class="gf">女性</span><span class="gp">複数</span></p>` : ''}</header>${FORM[t.f](W)}${rest.length ? `<div class="kw-rest">${rest.map(x => bit(x, `${lab(x)}<small>${x.ja}</small>`)).join('')}</div>` : ''}</section><div class="kw-foot"><div class="kw-c"></div><div class="kw-bar"><button class="rb" data-a="back" aria-label="一覧へ戻る">${ic('x')}</button><button class="btn" data-a="play">${ic('ear')}聞いて、さわる</button><button class="rb" data-a="hide" aria-label="このテーマを隠す">${ic('eye-off')}</button></div></div>`; ipaIn(v)
    };
    const card = x => {
      cur = x; if (t.f === 'say') { (L().sseen = L().sseen || {})[x.id] = 1; save() } $$('.kw-b', v).forEach(b => b.classList.toggle('on', b.dataset.k === x.k)); const p = subLine(x.s), on = Theme.star(x), d = el(`<article class="kw-card"><header><h3 class="${gcls(x.g)}" lang="${S.lang}">${x.a ? `<em>${esc(curly(x.a))}</em>` : ''}${esc(curly(x.w))}</h3><p class="kja">${x.ja}</p>${t.f === 'say' ? force(x) : ''}</header><p class="wkn">${ipaTag(x.full)}${Eng.tag(x.full, x.en)}</p>${x.br ? `<p class="kw-br">${wordsIn(x.br)}</p>` : ''}${x.note ? `<p class="kw-nt">${rich(x.note)}</p>` : ''}${x.v.length || x.base ? `<p class="kw-nt kw-v" lang="fr">${[x.base, ...x.v].filter(Boolean).map(y => `<span>${esc(curly(y))}</span>`).join('')}</p>` : ''}<div class="kw-sx"></div><div class="kw-act"><button class="rb" data-c="say" aria-label="聞く">${ic('volume-2')}</button><button class="chip ${on ? 'on' : ''}" data-c="star">${ic('star')}<span>${on ? '覚え中' : '覚えたい'}</span></button><button class="chip" data-c="off">${ic('eye-off')}隠す</button></div></article>`); $('.kw-sx', d).append(p, el(`<p class="ja">${x.sj}</p>`)); $('.kw-c', v).replaceChildren(d); ipaIn(d); if (!calm) d.animate([{ transform: 'translateY(26px)', opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 300, easing: 'cubic-bezier(.2,.8,.25,1)' });
      const both = async () => { if (await say('W:' + S.lang + ':' + x.id, x.full.replace(/ \/ .*/, ''))) { await wait(240); if (cur === x && !gone && !game) say('X:' + S.lang + ':' + x.id, x.s, { onWord: p.light }) } }; both();
      d.onclick = e => { const c = (e.target.closest('[data-c]') || {}).dataset; if (!c) { if (!e.target.closest('.w')) say('X:' + S.lang + ':' + x.id, x.s, { onWord: p.light }); return } if (c.c === 'next') return one(); if (c.c === 'say') both(); if (c.c === 'star') { const k = Theme.keep(x); const b = e.target.closest('.chip'); b.classList.toggle('on', k); $('span', b).textContent = k ? '覚え中' : '覚えたい'; const q = $(`.kw-b[data-k="${x.k}"]`, v), i = q && $('.kw-s', q); if (k && q && !i) q.insertAdjacentHTML('beforeend', st(x)); if (!k && i) i.remove() } if (c.c === 'off') { H.w[x.id] = 1; save(); Snd.stop(); draw(); cur = null; toast('隠しました。一覧の「隠したもの」から戻せます') } }
    };
    // she hears a word and touches it; the names are gone
    const start = () => {
      const W = shuffle(words()).slice(0, 8); if (W.length < 3) return toast('言葉が少なすぎます'); game = { W, n: 0, ok: 0, miss: 0 }; if (t.f === 'say') { draw(); $('.kw-p', v).scrollTop = 0 } v.classList.add('play'); Snd.stop(); $('.kw-c', v).innerHTML = ''; $('[data-a=play]', v).innerHTML = `${ic('volume-2')}もう一度聞く`; $('[data-a=hide]', v).hidden = true; if (['duo', 'line', 'signs', 'grid'].includes(t.f) || true) $$('.kw-b', v).forEach(b => { const x = words().find(y => y.k === b.dataset.k), n = $('.kw-n', b); if (!['pins', 'tree', 'faces', 'stall'].includes(t.f) || !x.pos) { n.dataset.w = n.innerHTML; n.innerHTML = esc(x.ja); n.classList.add('jp') } }); ask()
    };
    const ask = () => { const x = game.W[game.n]; game.miss = 0; $('.kw-c', v).innerHTML = `<p class="kw-ask"><b>${game.n + 1} / ${game.W.length}</b>　どれのこと？</p>`; say('W:' + S.lang + ':' + x.id, x.full) };
    const touch = async (x, b) => {
      const w = game.W[game.n]; if (game.lock) return; if (x.k === w.k) { game.lock = 1; if (!game.miss) game.ok++; Fx.pencil(); b.classList.add('good'); $('.kw-c', v).innerHTML = `<p class="kw-ask">${lab(w)}　${w.ja}</p>`; await wait(1100); b.classList.remove('good'); game.lock = 0; if (gone || !game) return; if (++game.n < game.W.length) ask(); else over() }
      else { game.miss++; Fx.strike(); b.classList.add('no'); setTimeout(() => b.classList.remove('no'), 500); if (game.miss > 1) { const g = $(`.kw-b[data-k="${w.k}"]`, v); g.classList.add('hint'); g.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); setTimeout(() => g.classList.remove('hint'), 1600) } say('W:' + S.lang + ':' + w.id, w.full) }
    };
    const over = () => { const g = game; game = null; countDay('q'); draw(); $('.kw-c', v).innerHTML = `<p class="kw-ask"><b>${g.ok} / ${g.W.length}</b>　${g.ok === g.W.length ? '全部、一度で見つけました。' : 'もう一度やると、残りも入ります。'}</p>` };
    draw(); if (first) { const x = words().find(y => y.k === first); if (x) { card(x); $(`.kw-b[data-k="${x.k}"]`, v)?.scrollIntoView({ block: 'center' }); if (lot) $('.kw-act', v).append(el(`<button class="chip" data-c="next">${ic('sparkles')}もうひとつ</button>`)) } }
    v.onclick = e => {
      const b = e.target.closest('.kw-b'); if (b) { const x = words().find(y => y.k === b.dataset.k); if (x) game ? touch(x, b) : card(x); return }
      const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; if (a.a === 'back') { Snd.stop(); if (game) { game = null; draw() } else lobby() } if (a.a === 'play') game ? say('W:' + S.lang + ':' + game.W[game.n].id, game.W[game.n].full) : start(); if (a.a === 'hide') { H.t[t.id] = 1; save(); Snd.stop(); lobby(); toast('テーマを隠しました。下の「隠したもの」から戻せます') }
    }
  };
  arg && arg.id && Theme.get(arg.id) ? open(Theme.get(arg.id)) : lobby()
};
