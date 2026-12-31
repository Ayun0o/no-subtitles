// Menus and buttons in French, for somebody who does not read Japanese. The list is only loaded when it is asked for.
const UI = {
  d: null, o: null, J: /[\u3040-\u30ff\u4e00-\u9fff]/,
  tr(t) { const k = t.trim(); if (!k || !this.J.test(k)) return null; const D = this.d; if (D.t[k]) return t.replace(k, () => D.t[k]); for (const [r, x] of D.r) if (x && r.test(k)) return k.replace(r, x); const m = k.match(/^(.+)　(\d \/ \d)$/); return m && D.t[m[1]] ? D.t[m[1]] + '  ' + m[2] : null },
  text(n) { const p = n.parentElement; if (!p || p.closest('.ja,.kja,[data-raw]')) return; const x = this.tr(n.nodeValue); if (x !== null && x !== n.nodeValue) n.nodeValue = x },
  attr(e) { for (const a of ['aria-label', 'placeholder']) { const v = e.getAttribute && e.getAttribute(a); if (v) { const x = this.tr(v); if (x !== null && x !== v) e.setAttribute(a, x) } } },
  walk(n) { if (n.nodeType === 3) return this.text(n); if (n.nodeType !== 1) return; this.attr(n); n.querySelectorAll('[aria-label],[placeholder]').forEach(e => this.attr(e)); const w = document.createTreeWalker(n, 4); const L = []; while (w.nextNode()) L.push(w.currentNode); L.forEach(x => this.text(x)) },
  async set() {
    if (S.ui !== 'fr') { this.o && this.o.disconnect(); this.o = null; document.documentElement.lang = 'ja'; const a = ['ホーム', '練習', '単語', '聞こえた', '質問', '会話', '物語']; $$('#dock button span').forEach((x, i) => x.textContent = a[i]); return }
    if (!window.UI_FR) await new Promise(r => { const s = document.createElement('script'); s.src = 'data/ui_fr.js'; s.onload = s.onerror = r; document.head.append(s) }); this.d = window.UI_FR; if (!this.d) return; (window.BIGG || []).concat(THEMES.filter(t => t.g)).forEach(t => { this.d.t[t.ja] = this.d.t[t.ja] || t.fr }); this.d.t['テーマの種類'] = 'Familles de thèmes'; document.documentElement.lang = 'fr';
    if (!this.o) { this.o = new MutationObserver(m => m.forEach(x => { if (x.type === 'childList') x.addedNodes.forEach(n => this.walk(n)); else if (x.type === 'characterData') this.text(x.target); else this.attr(x.target) })); this.o.observe($('#app'), { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'placeholder'] }) } this.walk($('#app'))
  }
};
