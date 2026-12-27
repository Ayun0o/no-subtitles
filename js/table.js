// Paper objects she can take in her hand: they fall on the table, follow the finger, and go where they are asked.
const named = (o, lang = S.lang) => (NAMES[o] || ['', '', ''])[lang === 'en' ? 0 : 1], thing = (o, cls = '') => `<img class="${cls}" src="o/${o}.webp" alt="" draggable="false">`;
const sayName = o => say('o' + S.lang[0] + '_' + o, named(o));

/* a paper bag or a suitcase: what is inside sticks out at the top */
class Bag {
  constructor(kind = 'bag', items = []) { this.k = kind; this.items = []; this.e = el(`<div class="bagw k-${kind}"><div class="bin"></div>${thing(kind, 'bfr')}</div>`); this.in = $('.bin', this.e); items.forEach(o => this.put(o, 1)) }
  put(o, quiet) {
    if (this.items.includes(o)) return; const n = this.items.length, h = OBJ[o][1], i = el(thing(o, 'bit')); this.items.push(o); i.dataset.o = o; const w = Math.min(this.k === 'bag' ? 46 : 32, (this.k === 'bag' ? 74 : 56) / h), edge = this.k === 'bag' ? .7 : .4; i.style.cssText = `width:${w}%;bottom:calc(var(--bw) * ${(edge - Math.min(.42 * h * w / 100, .3)).toFixed(3)});left:${[26, 54, 40, 12, 66, 34, 48][n % 7] - w / 2 + 6}%;transform:rotate(${[-11, 9, -3, -19, 17, 5, -7][n % 7]}deg)`; this.in.append(i);
    if (quiet || calm) return; i.animate([{ transform: `translateY(-46%) rotate(${n % 2 ? 22 : -22}deg)` }, { transform: 'translateY(9%)', offset: .7 }, { transform: getComputedStyle(i).transform }], { duration: 430, easing: 'cubic-bezier(.25,.65,.25,1)' }); this.e.animate([{ transform: 'none' }, { transform: 'translateY(4px) rotate(-2.5deg) scale(1.04,.96)' }, { transform: 'translateY(-2px) rotate(1.5deg)' }, { transform: 'none' }], { duration: 500, easing: 'cubic-bezier(.25,.65,.25,1)' }); Fx.noise(.16, 1500, .7, .12, 600)
  }
  out(o) { const k = this.items.indexOf(o); if (k < 0) return; this.items.splice(k, 1); const i = $(`[data-o="${o}"]`, this.in); i && i.remove() }
  mouth() { const r = $('.bfr', this.e).getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top - r.width * .06, w: r.width * .46 } }
}

/* the table: pick(object) → true when it may leave, false when it has to stay */
class Table {
  constructor(host, on, pick) {
    this.h = host; this.pick = pick; this.it = new Map(); this.lock = false; host.classList.add('tbl'); const W = host.clientWidth || innerWidth - 36, n = on.length, per = n < 4 ? n : n === 4 ? 2 : 3, rows = Math.ceil(n / per), H = Math.round(rows > 1 ? clamp(innerHeight * .3, 176, 272) : clamp(innerHeight * .2, 130, 190)); host.style.height = H + 'px';
    on.forEach((o, i) => {
      const row = Math.floor(i / per), many = Math.min(per, n - row * per), cw = W / many, ch = H / rows, h = OBJ[o][1], w = Math.min(cw * .84, ch * .95 / h, 168), x = cw * (i % per) + (cw - w) / 2 + (Math.random() - .5) * Math.max(0, cw - w) * .4, y = ch * row + (ch - w * h) / 2 + (Math.random() - .5) * 8, r = (Math.random() - .5) * 17;
      const b = el(`<button class="tob" data-o="${o}" aria-label="${esc(NAMES[o][2])}" style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px;height:${(w * h).toFixed(1)}px">${thing(o)}</button>`); b.r = r; b.style.transform = `rotate(${r}deg)`; host.append(b); this.it.set(o, b); this.grip(b, o);
      if (!calm) { b.animate([{ transform: `translateY(${-innerHeight * .5}px) rotate(${r * 2.4}deg)` }, { transform: `rotate(${r}deg)` }], { duration: 710, delay: 130 * i, easing: 'cubic-bezier(.25,.65,.25,1)', fill: 'backwards' }); setTimeout(() => host.isConnected && Fx.noise(.08, 900, .8, .06, 420), 130 * i + 430) }
    })
  }
  // a tap takes the object; so does pulling it up and out of the table
  grip(b, o) {
    let x0, y0, id = null, far = false; const end = (e, cut) => { if (e.pointerId !== id) return; id = null; b.classList.remove('up'); if (!far) return; b.skip = 1; setTimeout(() => b.skip = 0, 80); const t = this.h.getBoundingClientRect(); if (!cut && (e.clientY < t.top + 14 || Math.hypot(e.clientX - x0, e.clientY - y0) > 150)) this.take(o); else this.home(b) };
    b.addEventListener('pointerdown', e => { if (this.lock || id !== null) return; id = e.pointerId; x0 = e.clientX; y0 = e.clientY; far = false; try { b.setPointerCapture(id) } catch (x) { } b.classList.add('up') }); b.addEventListener('pointermove', e => { if (e.pointerId !== id) return; const dx = e.clientX - x0, dy = e.clientY - y0; if (!far && Math.hypot(dx, dy) < 9) return; far = true; b.style.transform = `translate(${dx}px,${dy}px) rotate(${b.r * .3}deg) scale(1.12)` });
    b.addEventListener('pointerup', e => end(e)); b.addEventListener('pointercancel', e => end(e, 1)); b.addEventListener('click', () => { if (!b.skip) this.take(o) })
  }
  home(b) { const f = b.style.transform; b.style.transform = `rotate(${b.r}deg)`; if (!calm) b.animate([{ transform: f }, { transform: `rotate(${b.r}deg)` }], { duration: 430, easing: 'cubic-bezier(.25,.65,.25,1)' }) }
  take(o) { const b = this.it.get(o); if (!b || this.lock || b.gone) return; if (this.pick(o, b) === false) { this.home(b); this.no(b); this.tag(o) } }
  no(b) { if (!calm) b.animate([{ transform: `rotate(${b.r}deg)` }, { transform: `translateX(-7px) rotate(${b.r - 5}deg)` }, { transform: `translateX(7px) rotate(${b.r + 5}deg)` }, { transform: `rotate(${b.r}deg)` }], { duration: 500, easing: 'cubic-bezier(.25,.65,.25,1)' }); Fx.strike() }
  // its name, on a strip of paper
  tag(o, ms = 2400) { const b = this.it.get(o), old = $('.tag', b); old && old.remove(); const t = el(`<span class="tag" lang="${S.lang}">${esc(curly(named(o)))}</span>`); t.style.transform = `translateX(-50%) rotate(${-b.r + (Math.random() - .5) * 5}deg)`; b.append(t); if (ms) setTimeout(() => t.remove(), ms) }
  // it flies to a place on the screen
  fly(o, to, end = 1) {
    const b = this.it.get(o), r = b.getBoundingClientRect(), a = $('#app').getBoundingClientRect(), w = b.offsetWidth, k = to.w / w; b.gone = 1; b.style.visibility = 'hidden'; if (calm) return Promise.resolve(); const g = el(`<div class="tfl" style="left:${r.left + r.width / 2 - w / 2 - a.left}px;top:${r.top + r.height / 2 - b.offsetHeight / 2 - a.top}px;width:${w}px">${thing(o)}</div>`); $('#app').append(g); const dx = to.x - r.left - r.width / 2, dy = to.y - r.top - r.height / 2;
    return g.animate([{ transform: `rotate(${b.r}deg) scale(1.1)` }, { transform: `translate(${dx * .55}px,${Math.min(dy, 0) * .6 + dy * .1 - 50}px) rotate(${b.r - 14}deg) scale(${(1 + k) / 2 + .1})`, offset: .55 }, { transform: `translate(${dx}px,${dy}px) rotate(${to.r || 0}deg) scale(${k})` }], { duration: 660, easing: 'cubic-bezier(.25,.65,.25,1)', fill: 'forwards' }).finished.catch(() => { }).then(() => { g.remove() })
  }
  back(o) { const b = this.it.get(o); if (!b) return; b.gone = 0; b.style.visibility = ''; b.style.transform = `rotate(${b.r}deg)`; if (!calm) b.animate([{ transform: `translateY(-190px) rotate(${b.r * 4}deg)` }, { transform: `translateY(5px) rotate(${b.r * .5}deg)`, offset: .7 }, { transform: `rotate(${b.r}deg)` }], { duration: 500, easing: 'cubic-bezier(.25,.65,.25,1)' }) }
  // what is left drops off the table
  clear() { this.lock = true; let n = 0; this.it.forEach(b => { if (b.gone) return; if (calm) return b.remove(); b.animate([{ transform: `rotate(${b.r}deg)` }, { transform: `translateY(${innerHeight * .5}px) rotate(${b.r * 5}deg)` }], { duration: 500, delay: 40 * n++, easing: 'cubic-bezier(.25,.65,.25,1)', fill: 'forwards' }) }); return calm ? Promise.resolve() : wait(500 + 40 * n) }
}
// what she carries, with the name of each thing
function bagSheet(items) { const w = sheet(`<h3>バッグの中</h3><div class="gobs">${items.map(o => `<button class="gob" data-n="${o}">${thing(o)}<span lang="${S.lang}">${esc(curly(named(o)))}</span><small>${NAMES[o][2]}</small></button>`).join('')}</div>`); w.addEventListener('click', e => { const b = e.target.closest('[data-n]'); b && sayName(b.dataset.n) }) }
