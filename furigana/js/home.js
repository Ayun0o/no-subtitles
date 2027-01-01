// Front of house: the still of the day with its line, the poster wall, the language switch.
const FOCUS = { s_stoop: [52, 46], s_ruth: [52, 37], s_room: [74, 42], s_machine: [48, 57], s_key: [45, 62], s_roof: [52, 50], s_bluedoor: [52, 48], s_projector: [57, 40], s_knock: [52, 70], s_photo: [48, 50], s_ruth2: [52, 44], s_victor: [54, 43], s_june: [53, 48], s_cinema: [52, 35], t_nora: [53, 40], t_antoine: [55, 38], h_drill: [62, 52], h_words: [50, 45], h_ask: [58, 52], f_bakery: [48, 34], f_stairs: [47, 37], f_vet: [50, 33], f_market: [50, 43], f_rer: [50, 52], f_doctor: [52, 48], x_train: [53, 37], x_hotel: [52, 40], x_studio: [50, 32], x_party: [48, 35], x_kyoto: [52, 40], f_gardien: [51, 27], f_dog: [50, 62], f_landing: [50, 45], f_colette: [62, 48], f_table: [48, 62], k_fumiko: [45, 36], k_claire: [48, 42], k_inn: [50, 52], k_beach: [52, 52], x_lost: [52, 40], x_salon: [50, 33], x_kitchen: [52, 33], x_stage: [52, 42], x_office: [50, 46], x_taxi: [62, 48], x_shop: [50, 42], m_momo: [50, 44], m_momo2: [50, 45], m_feast: [50, 55], m_kyoto: [50, 42], m_devinn: [50, 46], m_two: [50, 44], m_devcafe: [52, 40], m_victor: [50, 38], m_client: [50, 42], m_poste: [50, 44], m_tomo: [52, 44], f_coucou: [50, 45], f_levain: [42, 56], f_livreur: [52, 44], f_maire: [51, 36], f_mer: [48, 66], f_van: [48, 57], k_baba: [52, 42], k_eiga: [50, 52], k_kuroda: [53, 36], k_taisho: [51, 34], k_nagai: [52, 38], k_okami: [52, 36], k_seance: [50, 56], s_letters: [52, 48], s_post: [54, 38], s_theo: [53, 44], m_okamicafe: [52, 36], m_babainn: [52, 42], m_deux: [50, 40] };
const focus = id => { const f = FOCUS[id] || [50, 45]; return f[0] + '% ' + f[1] + '%' };
const WD = 'DLMMJVS';
const WALL = {
  enq: { img: 'x_taxi', get t() { return qt().t }, s: () => qt().s(Enq.solved()) },
  radio: { img: () => SHOW[S.lang].m, get t() { return lt().radio }, s: () => lt().rs(Longs.heard('radio')) },
  soir: { img: 'f_rer', get t() { return lt().soir }, s: () => lt().ss(Longs.heard('soir')) },
  feuil: { img: () => { const x = Series.cur(); return x.eps[Math.min(Series.at(x), x.eps.length - 1)].img }, get t() { return gt().fe }, s: () => esc(curly(Series.t(Series.cur()))) },
  reg: { img: 'x_office', get t() { return rt().t }, s: () => rt().s(Reg.done(), Reg.all().length) },
  heard: { img: 'x_lost', t: 'J’ai entendu…', s: () => 'Redis-le, je te dis ce que c’était' },
  talk: { img: 'k_fumiko', t: 'Parler', s: () => 'Avec Fumiko' },
  story: { img: () => { const C = story().chapters, s = L().story; return (C.find(c => !(s[c.id] && s[c.id].done)) || C[C.length - 1]).id === 'j1' ? 'x_kyoto' : (C.find(c => !(s[c.id] && s[c.id].done)) || C[C.length - 1]).img }, t: 'Histoire', s: () => storyState() },
  drill: { img: 'h_drill', t: 'Exercices', s: () => { const n = missDue().length; return n ? `${n} à reprendre` : 'Par séries de 10' } },
  words: { img: 'h_words', t: 'Mots', s: () => { const n = dueCards().length; return n ? `${n} à revoir` : cards().length ? `${cards().length} mots` : 'Chercher' } },
  ask: { img: 'h_ask', t: 'Questions', s: () => 'Tout demander' },
  learn: { img: 'x_studio', t: 'Leçons', s: () => { const n = LESS.filter(x => Less.done(x.id)).length; return n ? `${n} sur ${LESS.length}` : `${LESS.length} leçons` } },
  test: { img: 'x_office', t: 'Tests', s: () => 'N5, N4, N3' },
  kanji: { img: 'k_seance', t: 'Kanji', s: () => { const n = Kj.due().length; return n ? `${n} à revoir` : `${Kj.n()} sur ${KJ.length}` } },
  themes: { img: 'f_market', t: 'Thèmes', s: () => 'Mots en images' }
};
// the front page only has these: the microphone, then four doors. Two of them open on a page with what belongs together
const READ = { img: 'f_landing', t: 'Lire', s: () => `Hiragana et katakana ${Kana.done()}` };
const GROUPS = {
  g_speak: { img: 'k_fumiko', t: 'Parler', k: ['talk', 'reg'], s: () => 'Conversations, politesse' },
  g_story: { img: () => wallImg('story'), t: 'Écouter', k: ['story', 'enq', 'radio', 'soir', 'feuil'], s: () => 'Histoires, enquêtes, radio' },
  g_study: { img: 'x_studio', t: 'Apprendre', k: ['learn', 'drill', 'kanji', 'kana', 'test'], s: () => { const n = missDue().length + Kj.due().length; return n ? `${n} à revoir` : 'Leçons, exercices, kanji' } },
  g_words: { img: 'h_words', t: 'Les mots', k: ['themes', 'words', 'ask'], s: () => { const n = dueCards().length; return n ? `${n} à revoir` : 'Thèmes, carnet, questions' } }
};
const poster = (k, o, im) => `<button class="poster p-${k}" data-go="${k}">${living(im, { lazy: 1 })}<span class="sh"></span><b>${o.t}</b><small>${o.s()}</small>${k === 'heard' ? `<span class="hm">${ic('mic')}</span>` : ''}</button>`;
const groupView = g => v => { const G = GROUPS[g]; v.classList.add('dark', 'gscr'); v.innerHTML = `<section class="hgx" data-land><header class="hd"><h2>${G.t}</h2></header><div class="gwall n${G.k.length}">${G.k.map(k => k === 'kana' ? poster(k, READ, READ.img) : poster(k, WALL[k], wallImg(k))).join('')}</div></section>`; wake(v); v.onclick = e => { const b = e.target.closest('[data-go]'); if (b) b.dataset.go === 'kana' ? Nav.go('drill', { arg: { kana: 1 }, from: b }) : Nav.go(b.dataset.go, { from: b }) } };
const wallImg = k => { const i = WALL[k].img; return typeof i === 'function' ? i() : i };
const storyState = () => { const s = L().story, C = story().chapters, i = C.findIndex(c => !(s[c.id] && s[c.id].done)); return i < 0 ? 'Inventer une histoire' : C.length > 1 ? `Épisode ${i + 1}` : '' };

Object.keys(GROUPS).forEach(g => { if (GROUPS[g]) VIEWS[g] = groupView(g) });
VIEWS.home = v => {
  const D = DAILY; let i = Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / DAY) % D.length, busy = false;
  v.classList.add('dark', 'home');
  v.innerHTML = `<section class="still" data-land aria-label="La phrase du jour"><div class="shots"></div><div class="grad"></div>
    <h1 class="mark" lang="ja" aria-label="Furigana"><ruby>振<rt>ふ</rt></ruby>り<ruby>仮名<rt>がな</rt></ruby></h1>
    <div class="line"><div class="txt"></div><div class="lb"><button class="rb play" data-a="play" aria-label="Écouter">${ic('play')}</button><button class="rb" data-a="note" aria-label="Explication">${ic('lightbulb')}</button><button class="rb" data-a="keep" aria-label="Ajouter au carnet">${ic('star')}</button><button class="rb" data-a="next" aria-label="Phrase suivante">${ic('chevron-right')}</button></div></div></section>
  <section class="side"><div class="wall top">${poster('heard', WALL.heard, wallImg('heard'))}${Object.keys(GROUPS).map(k => GROUPS[k] ? poster(k, GROUPS[k], typeof GROUPS[k].img === 'function' ? GROUPS[k].img() : GROUPS[k].img) : poster(k, WALL[k], wallImg(k))).join('')}</div>
  ${Run.bar()}
  <div class="base"><button class="kab" data-a="kana"><b lang="ja" aria-hidden="true">あ</b><span>Lire<small>${Kana.done()}</small></span></button><button class="lvc" data-a="lv"><span>Niveau</span><b data-lv></b></button><button class="rb" data-a="set" aria-label="Réglages">${ic('settings')}</button></div></section>`;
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
    const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return; const d = D[i];
    if (a.a === 'play') v.play(); if (a.a === 'next') step(1); if (a.a === 'lv') levelSheet(); if (a.a === 'set') settings(); if (a.a === 'run') Run.open(); if (a.a === 'kana') Nav.go('drill', { arg: { kana: 1 } });
    if (a.a === 'keep') { const c = L().cards[cid(d.k)]; if (c && !c.x) { c.x = 1; save(); toast('Retiré du carnet') } else addCard({ en: d.k, ja: d.kja, ex: [[d.en, d.ja]], a: d.id, feel: d.note, src: 'daily' }); star() }
    if (a.a === 'note') sheet(`<h3 class="wdj">${jx(d.k)}</h3><p class="kja">${esc(d.kja)}</p><p>${rich(d.note)}</p>`)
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
  const w = sheet(`<h3>Réglages</h3><div class="sets"><label><span>Traduction sous les phrases</span><input type="checkbox" data-k="sub" ${S.sub ? 'checked' : ''}></label><label><span>Voix plus lente</span><input type="checkbox" data-k="slow" ${S.slow ? 'checked' : ''}></label><label><span>Ouvrir le micro quand c’est à toi</span><input type="checkbox" data-k="hands" ${S.hands === 2 ? 'checked' : ''}></label><label><span>Je ne peux pas parler : choisir mes réponses</span><input type="checkbox" data-k="quiet" ${S.quiet ? 'checked' : ''}></label></div><p class="lb2">Hiragana au-dessus</p><div class="seg" role="radiogroup" data-fu>${[[2, 'Kanji et katakana'], [1, 'Kanji seulement'], [0, 'Jamais']].map(([v, t]) => `<button role="radio" data-v="${v}" aria-checked="${S.fu === v}">${t}</button>`).join('')}</div><div class="sets"><label><span>Cacher les hiragana des kanji que je connais</span><input type="checkbox" data-k="kjh" ${S.kjh !== 0 ? 'checked' : ''}></label></div><p class="mut sm">Même cachée, la lecture d’un mot revient quand tu le touches.</p>
  <div class="shr"><claude-share></claude-share></div><div class="two"><button class="btn line" data-a="exp">${ic('download')}Exporter</button><button class="btn line" data-a="imp">${ic('clipboard-paste')}Importer</button></div>`);
  w.onchange = e => { const k = e.target.dataset.k; if (k) { S[k] = e.target.checked ? k === 'hands' ? 2 : 1 : 0; save(); skin() } };
  w.addEventListener('click', async e => {
    const f = e.target.closest('[data-fu] [data-v]'); if (f) { S.fu = +f.dataset.v; save(); skin(); $$('[data-fu] [data-v]', w).forEach(x => x.setAttribute('aria-checked', x === f)); return } const a = (e.target.closest('[data-a]') || {}).dataset; if (!a) return;
    if (a.a === 'exp') { const t = JSON.stringify(S); try { const d = window.claude && window.claude.use && await window.claude.use('downloads'); if (d) { await d.save({ filename: 'furigana-' + today() + '.json', data: t }); return } } catch (x) { } try { await navigator.clipboard.writeText(t); toast('Copié') } catch (x) { const u = URL.createObjectURL(new Blob([t], { type: 'application/json' })), l = el(`<a href="${u}" download="furigana.json"></a>`); l.click() } }
    if (a.a === 'imp') { const s = sheet(`<h3>Importer une sauvegarde</h3><p class="mut">Colle ici le texte exporté. Il remplace ce qui est enregistré.</p><textarea class="ta" rows="5" aria-label="Sauvegarde"></textarea><button class="btn">Importer</button>`); $('.btn', s).onclick = () => { try { const o = JSON.parse($('textarea', s).value); if (!o.ja) throw 0; S = Object.assign(freshState(), { v: 1 }, o); jpMove(); jpLoad(); skin(); save(1); s.close(); w.close(); Nav.go('home', { still: 1 }); toast('Importé') } catch (x) { toast('Ce texte ne peut pas être importé') } } }
  });
}

const skin = () => { const f = S.fu ?? 2; document.body.classList.toggle('fu1', f === 1); document.body.classList.toggle('fu0', f === 0); document.body.classList.toggle('nofr', !S.sub) };
