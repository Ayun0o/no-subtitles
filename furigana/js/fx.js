// The small sounds of the app: real recordings of cards, paper, wood and cloth (Kenney and OpenGameArt, CC0), already at the right level
{
  const F = { tap: 1, ok: 1, no: 1, shuffle: 1, card: 4, place: 3, knock: 2, step: 3, creak: 2, cloth: 2, unlock: 1, paper: 3 }, last = {}, U = {}, P = []; let n = 0, woke = 0, shuf = 0;
  const get = f => U[f] = U[f] || fetch('f/' + f + '.mp3').then(r => r.ok ? r.blob() : Promise.reject()).then(b => URL.createObjectURL(b)).catch(() => { delete U[f] });
  const play = async k => { if (Mic.s || !F[k]) return; let i = 1 + Math.floor(Math.random() * F[k]); if (F[k] > 1 && i === last[k]) i = i % F[k] + 1; last[k] = i; const u = await get(k + (F[k] > 1 ? i : '')); if (!u || Mic.s) return; const a = P[n++ % 4]; if (!a) return; a.src = u; a.play().catch(() => { }) };
  // which recording stands for each movement of a scene
  const noise = (d, f, q) => { if (d === .3) { if (Date.now() - shuf < 900) return; shuf = Date.now(); return play('shuffle') } if (d === .22 || d === .03) return; if (d === .035) return play('step'); if (f === 300 || d === 1.1) return play('creak'); if (d >= .7) return play('cloth'); if (f === 150 || f === 240) return play('knock'); play(d === .16 || d === .18 ? 'paper' : 'place') };
  Object.assign(Fx, { play, noise, card() { play('card') }, key() { play('tap') }, pencil() { play('ok') }, strike() { play('no') }, buzz() { play('unlock') }, wake() { if (woke) return; woke = 1; const u = stillWav(); for (let i = 0; i < 4; i++) { const a = new Audio(u); a.play().catch(() => { }); P.push(a) } Object.keys(F).forEach(k => { for (let i = 1; i <= F[k]; i++) get(k + (F[k] > 1 ? i : '')) }) } });
  addEventListener('click', () => Fx.wake(), { capture: true, once: true })
}
