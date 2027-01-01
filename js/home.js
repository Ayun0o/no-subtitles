// Front of house: the still of the day with its line, the poster wall, the language switch.
const FOCUS = { m_salle: [50, 58], s_stoop: [52, 46], s_ruth: [52, 37], s_room: [74, 42], s_machine: [48, 57], s_key: [45, 62], s_roof: [52, 50], s_bluedoor: [52, 48], s_projector: [57, 40], s_knock: [52, 70], s_photo: [48, 50], s_ruth2: [52, 44], s_victor: [54, 43], s_june: [53, 48], s_cinema: [52, 35], t_nora: [53, 40], t_antoine: [55, 38], h_drill: [62, 52], h_words: [50, 45], h_ask: [58, 52], f_bakery: [48, 34], f_stairs: [47, 37], f_vet: [50, 33], f_market: [50, 43], f_rer: [50, 52], f_doctor: [52, 48], x_train: [53, 37], x_hotel: [52, 40], x_studio: [50, 32], x_party: [48, 35], x_kyoto: [52, 40], f_gardien: [51, 27], f_dog: [50, 62], f_landing: [50, 45], f_colette: [62, 48], f_table: [48, 62], k_fumiko: [45, 36], k_claire: [48, 42], k_inn: [50, 52], k_beach: [52, 52], x_lost: [52, 40], x_salon: [50, 33], x_kitchen: [52, 33], x_stage: [52, 42], x_office: [50, 46], x_taxi: [62, 48], x_shop: [50, 42], m_momo: [50, 44], m_momo2: [50, 45], m_feast: [50, 55], m_kyoto: [50, 42], m_devinn: [50, 46], m_two: [50, 44], m_devcafe: [52, 40], m_victor: [50, 38], f_coucou: [50, 45], f_levain: [42, 56], f_livreur: [52, 44], f_maire: [51, 36], f_mer: [48, 66], f_van: [48, 57], k_baba: [52, 42], k_eiga: [50, 52], k_kuroda: [53, 36], k_nagai: [52, 38], k_okami: [52, 36], k_seance: [50, 56], s_letters: [52, 48], s_post: [54, 38], s_theo: [53, 44], m_noces: [50, 42], m_devroom: [51, 42], m_postduo: [50, 44], m_devtheo: [50, 44], m_devtheo2: [50, 44], m_theoproj: [52, 44], m_gerardmer: [50, 38] };
const focus = id => { const f = FOCUS[id] || [50, 45]; return f[0] + '% ' + f[1] + '%' };
const WD = '日月火水木金土';
const WALL = {
  enq: { img: 'x_taxi', get t() { return qt().t }, s: () => qt().s(Enq.solved()) },
  radio: { img: () => SHOW[S.lang].m, get t() { return lt().radio }, s: () => lt().rs(Longs.heard('radio')) },
  soir: { img: 'f_rer', get t() { return lt().soir }, s: () => lt().ss(Longs.heard('soir')) },
  feuil: { img: () => { const x = Series.cur(); return x.eps[Math.min(Series.at(x), x.eps.length - 1)].img }, get t() { return gt().fe }, s: () => esc(curly(Series.t(Series.cur()))) },
  reg: { img: 'x_office', get t() { return rt().t }, s: () => rt().s(Reg.done(), Reg.all().length) },
  heard: { img: 'x_lost', t: '聞こえた！', s: () => '聞いた言葉を言うと、意味がわかる' },
  talk: { img: () => S.lang === 'en' ? 't_nora' : 't_antoine', t: '会話', s: () => S.lang === 'en' ? 'ノラと話す' : 'アントワーヌと話す' },
  story: { img: () => S.lang === 'en' ? 's_ruth2' : 'f_stairs', t: '物語', s: () => storyState() },
  diary: { img: 's_letters', t: '声の日記', s: () => { const n = Object.keys(L().dia || {}).length; return n ? `${n}日分` : '何でも、自由に話す' } },
  learn: { img: 'x_studio', t: 'レッスン', s: () => { const n = Object.keys(L().les || {}).length; return n ? `${n}課、すみ` : '文法と動詞' } },
  pron: { img: 'x_salon', t: '発音', s: () => { const p = Object.values(L().pron || {}).filter(x => x.best >= .8).length; return p ? `${p}つ、できました` : '通じる音に' } },
  drill: { img: 'h_drill', t: '練習', s: () => { const n = missDue().length; return n ? `間違い直し ${n}問` : '10問ずつ' } },
  words: { img: 'h_words', t: '単語', s: () => { const n = dueCards().length; return n ? `復習 ${n}` : cards().length ? `${cards().length}語` : '調べる' } },
  ask: { img: 'h_ask', t: '質問', s: () => 'なんでも聞く' },
  themes: { img: 'f_market', t: 'テーマ別', s: () => '家族、からだ、劇場…' },
  slang: { img: 'f_colette', t: '生きたフランス語', s: () => '悪い言葉と、毎日の表現', on: () => S.lang === 'fr' },
  test: { img: 'x_stage', t: 'テスト', s: () => { const b = LV.filter(n => ((L().tests || {})[n + '|all'] || {}).s >= .6).pop(); return b ? `${b} 合格` : 'A1 から B2 まで' } }
};
// the front page only has these: the microphone, then four doors. Three of them open on a page with what belongs together
const GROUPS = {
  g_speak: { img: () => wallImg('talk'), t: '話す', k: ['talk', 'reg', 'diary', 'pron'], s: () => '会話・日記・発音' },
  g_story: { img: () => wallImg('story'), t: '聞く', k: ['story', 'enq', 'radio', 'soir', 'feuil'], s: () => '物語・事件・ラジオ' },
  g_study: { img: 'x_studio', t: '学ぶ', k: ['learn', 'drill', 'test'], s: () => { const n = missDue().length; return n ? `間違い直し ${n}問` : 'レッスン・練習・テスト' } },
  g_words: { img: 'h_words', t: '言葉', k: ['slang', 'themes', 'words', 'ask'], s: () => { const n = dueCards().length; return n ? `復習 ${n}` : S.lang === 'fr' ? '表現・テーマ・単語帳' : 'テーマ・単語帳・質問' } }
};
const poster = (k, o, im) => `<button class="poster p-${k}" data-go="${k}">${living(im, { lazy: 1 })}<span class="sh"></span><b>${o.t}</b><small>${o.s()}</small>${k === 'heard' ? `<span class="hm">${ic('mic')}</span>` : ''}</button>`;
const groupView = g => v => { const G = GROUPS[g], K = G.k.filter(k => !WALL[k].on || WALL[k].on()); v.classList.add('dark', 'gscr'); v.innerHTML = `<section class="hgx" data-land><header class="hd"><h2>${G.t}</h2></header><div class="gwall n${K.length}">${K.map(k => poster(k, WALL[k], wallImg(k))).join('')}</div></section>`; wake(v); v.onclick = e => { const b = e.target.closest('[data-go]'); if (b) Nav.go(b.dataset.go, { from: b }) } };
const wallImg = k => { const i = WALL[k].img; return typeof i === 'function' ? i() : i };
const storyState = () => { const s = L().story, C = story().chapters, i = C.findIndex(c => !(s[c.id] && s[c.id].done)); return i < 0 ? '新しい話をつくる' : C.length > 1 ? `第${i + 1}話` : '主役はあなた' };

Object.keys(GROUPS).forEach(g => { if (GROUPS[g]) VIEWS[g] = groupView(g) });
VIEWS.home = v => {
  const D = S.lang === 'en' ? DAILY : DAILY_FR; let i = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY) % D.length, busy = false;
  v.classList.add('dark', 'home');
  v.innerHTML = `<section class="still" data-land aria-label="今日のひとこと"><div class="shots"></div><div class="grad"></div>
    <h1 class="mark" lang="${S.lang}">${S.lang === 'en' ? 'No Subtitles' : 'Sans sous-titres'}</h1>
    <div class="line"><div class="txt"></div><div class="lb"><button class="rb play" data-a="play" aria-label="聞く">${ic('play')}</button><button class="rb" data-a="note" aria-label="説明">${ic('lightbulb')}</button><button class="rb" data-a="keep" aria-label="単語帳に入れる">${ic('star')}</button><button class="rb" data-a="next" aria-label="次のひとこと">${ic('chevron-right')}</button></div></div></section>
  <section class="side"><div class="wall top">${poster('heard', WALL.heard, wallImg('heard'))}${Object.keys(GROUPS).map(k => GROUPS[k] ? poster(k, GROUPS[k], typeof GROUPS[k].img === 'function' ? GROUPS[k].img() : GROUPS[k].img) : poster(k, WALL[k], wallImg(k))).join('')}</div>
  ${Run.bar()}
  <div class="base">${window.ONE ? `<a class="olang" href="${window.OTHER}" target="_blank" rel="noopener" lang="${ONE === 'en' ? 'fr' : 'en'}">${ONE === 'en' ? 'Français' : 'English'}${ic('chevron-right')}</a>` : `<div class="sw" role="group" aria-label="言語"><button data-l="en" aria-pressed="${S.lang === 'en'}" lang="en">English</button><button data-l="fr" aria-pressed="${S.lang === 'fr'}" lang="fr">Français</button><i class="${S.lang}"></i></div>`}<button class="lvc" data-a="lv"><span>レベル</span><b data-lv></b></button><button class="rb" data-a="set" aria-label="設定">${ic('settings')}</button></div></section>`;
  const shots = $('.shots', v), txt = $('.txt', v); v.props = new Props($('.still', v));
  const show = (dir) => {
    const d = D[i], o = shots.lastElementChild, n = el(`<div class="shot"></div>`), f = face(d.img); f.still = 1; n.append(f); shots.append(n); f.enter(o ? 330 : 120); v.f = f;
    if (!calm) $('.cam', n).animate([{ transform: 'scale(1.02)' }, { transform: 'scale(1.16)' }], { duration: 16000, easing: 'ease-in-out', iterations: Infinity, direction: 'alternate' });
    if (o) { if (calm) o.remove(); else { n.animate([{ transform: `translateX(${dir * 100}%)` }, { transform: 'none' }], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)' }); o.animate([{ transform: 'none' }, { transform: `translateX(${dir * -40}%)` }], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)' }).onfinish = () => o.remove() } }
    const p = subLine(d.en, { cls: 'big' }); txt.replaceChildren(p, el(`<p class="ja">${d.ja}</p>`)); if (o && !calm) txt.animate([{ opacity: 0, transform: `translateX(${dir * 26}px)` }, { opacity: 1, transform: 'none' }], { duration: 420, delay: 120, fill: 'backwards' });
    v.play = () => { const b = $('[data-a=play]', v); b.classList.add('on'); say(d.id, d.en, { onWord: v.props.follow(p, d.en, { img: d.img, face: v.f }) }).then(() => b.classList.remove('on')) }; star()
  };
  const star = () => $('[data-a=keep]', v).classList.toggle('on', !!(L().cards[cid(D[i].k)] && !L().cards[cid(D[i].k)].x));
  const step = d => { Snd.stop(); v.props.clear(); i = (i + d + D.length) % D.length; show(d) };
  show(1); paintLevels(); wake(v);
  v.onclick = e => {
    const go = e.target.closest('[data-go]'); if (go) return Nav.go(go.dataset.go, { from: go });
    const l = e.target.closest('[data-l]'); if (l) { if (l.dataset.l === S.lang) return; S.lang = l.dataset.l; save(1); document.title = S.lang === 'en' ? 'No Subtitles' : 'Sans sous-titres'; return Nav.go('home', { still: 1 }) }
    const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; const d = D[i];
    if (a.a === 'play') v.play(); if (a.a === 'next') step(1); if (a.a === 'lv') levelSheet(); if (a.a === 'set') settings(); if (a.a === 'run') Run.open();
    if (a.a === 'keep') { const c = L().cards[cid(d.k)]; if (c && !c.x) { c.x = 1; save(); toast('単語帳から外しました') } else addCard({ en: d.k, ja: d.kja, ex: [[d.en, d.ja]], a: d.id, feel: d.note, src: 'daily' }); star() }
    if (a.a === 'note') sheet(`<h3 lang="${S.lang}">${esc(curly(d.k))}</h3><p class="kja">${d.kja}</p><p>${curly(d.note)}</p>`)
  };
  swipe($('.still', v), dx => step(dx < 0 ? 1 : -1));
};
// horizontal swipe with the finger or the mouse
function swipe(e, fn, { follow } = {}) {
  let x0 = null, y0, id; e.addEventListener('pointerdown', ev => { if (ev.target.closest('button,input,textarea,a')) return; x0 = ev.clientX; y0 = ev.clientY; id = ev.pointerId });
  e.addEventListener('pointermove', ev => { if (x0 === null || ev.pointerId !== id || !follow) return; const dx = ev.clientX - x0; if (Math.abs(dx) > 8) follow(dx) });
  const up = ev => { if (x0 === null) return; const dx = ev.clientX - x0, dy = ev.clientY - y0; x0 = null; if (Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy) * 1.4) fn(dx); else follow && follow(0, true) }; e.addEventListener('pointerup', up); e.addEventListener('pointercancel', up)
}
function settings() {
  const w = sheet(`<h3>設定</h3><div class="sets"><label><span>日本語の字幕</span><input type="checkbox" data-k="sub" ${S.sub ? 'checked' : ''}></label><label><span>声をゆっくりにする</span><input type="checkbox" data-k="slow" ${S.slow ? 'checked' : ''}></label><label><span>自分の番に、マイクを自動で開く</span><input type="checkbox" data-k="hands" ${S.hands === 2 ? 'checked' : ''}></label><label><span>今は話せない（答えを選ぶ）</span><input type="checkbox" data-k="quiet" ${S.quiet ? 'checked' : ''}></label><p class="lb2 mt0">ボタンの言葉</p><div class="seg" role="radiogroup"><button role="radio" data-ui="ja" aria-checked="${S.ui !== 'fr'}">日本語</button><button role="radio" data-ui="fr" aria-checked="${S.ui === 'fr'}" lang="fr">Français</button></div></div>
  ${window.ONE ? '' : '<p class="mut">単語、レベル、間違いの記録は、英語とフランス語で別々に保存されます。</p>'}<div class="shr"><claude-share></claude-share></div><div class="two"><button class="btn line" data-a="exp">${ic('download')}記録を書き出す</button><button class="btn line" data-a="imp">${ic('clipboard-paste')}読み込む</button></div>`);
  w.onchange = e => { const k = e.target.dataset.k; if (k) { S[k] = e.target.checked ? k === 'hands' ? 2 : 1 : 0; save() } };
  w.addEventListener('click', async e => {
    const u = e.target.closest('[data-ui]'); if (u) { S.ui = u.dataset.ui; save(1); w.close(); await UI.set(); return void Nav.go(Nav.scr, { still: 1 }) }
    const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return;
    if (a.a === 'exp') { const t = JSON.stringify(S); try { const d = window.claude && window.claude.use && await window.claude.use('downloads'); if (d) { await d.save({ filename: 'no-subtitles-' + today() + '.json', data: t }); return } } catch (x) { } try { await navigator.clipboard.writeText(t); toast('記録をコピーしました') } catch (x) { const u = URL.createObjectURL(new Blob([t], { type: 'application/json' })), l = el(`<a href="${u}" download="no-subtitles.json"></a>`); l.click() } }
    if (a.a === 'imp') { const s = sheet(`<h3>記録を読み込む</h3><p class="mut">書き出した文字を、ここに貼り付けてください。今の記録は置き換わります。</p><textarea class="ta" rows="5" aria-label="記録"></textarea><button class="btn">読み込む</button>`); $('.btn', s).onclick = () => { try { const o = JSON.parse($('textarea', s).value); if (!o.en || !o.fr) throw 0; S = Object.assign(freshState(), o); if (window.ONE) S.lang = ONE; save(1); s.close(); w.close(); Nav.go('home', { still: 1 }); toast('読み込みました') } catch (x) { toast('この文字は読み込めません') } } }
  });
}
