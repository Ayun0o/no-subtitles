// Reads the shape of a vowel from a voice, a few times a second: how open the mouth is (F1), how far forward the tongue is and how round the lips are (F2).
const Vowel = {
  // the poles of a predictor fitted on a short piece of sound. x: samples at about 11 kHz
  poles(x, sr, order = 12) {
    const n = x.length, w = new Float64Array(n); for (let i = 0; i < n; i++) w[i] = (x[i] - (i ? .97 * x[i - 1] : 0)) * (.54 - .46 * Math.cos(2 * Math.PI * i / (n - 1)));
    const r = new Float64Array(order + 1); for (let k = 0; k <= order; k++) { let s = 0; for (let i = k; i < n; i++) s += w[i] * w[i - k]; r[k] = s } if (r[0] < 1e-9) return []; r[0] *= 1.0001;
    const a = new Float64Array(order + 1); a[0] = 1; let e = r[0]; for (let i = 1; i <= order; i++) { let k = r[i]; for (let j = 1; j < i; j++) k += a[j] * r[i - j]; k = -k / e; const b = a.slice(); for (let j = 1; j < i; j++) b[j] = a[j] + k * a[i - j]; b[i] = k; a.set(b); e *= 1 - k * k; if (e <= 0) return [] }
    // all the roots at once (Durand–Kerner)
    const R = [], I = []; for (let i = 0; i < order; i++) { const t = 2 * Math.PI * i / order + .4; R.push(.9 * Math.cos(t)); I.push(.9 * Math.sin(t)) }
    for (let it = 0; it < 60; it++) { let d = 0; for (let i = 0; i < order; i++) { let pr = 1, pi = 0; for (let k = 1; k <= order; k++) { const q = pr * R[i] - pi * I[i] + a[k]; pi = pr * I[i] + pi * R[i]; pr = q } let qr = 1, qi = 0; for (let j = 0; j < order; j++) if (j !== i) { const x1 = R[i] - R[j], y1 = I[i] - I[j], t = qr * x1 - qi * y1; qi = qr * y1 + qi * x1; qr = t } const m = qr * qr + qi * qi || 1e-20, ur = (pr * qr + pi * qi) / m, ui = (pi * qr - pr * qi) / m; R[i] -= ur; I[i] -= ui; d = Math.max(d, Math.abs(ur) + Math.abs(ui)) } if (d < 1e-6) break }
    const o = []; for (let i = 0; i < order; i++) if (I[i] > 0) { const f = Math.atan2(I[i], R[i]) * sr / 2 / Math.PI, bw = -Math.log(Math.hypot(R[i], I[i])) * sr / Math.PI; if (f > 180 && f < 4800 && bw < 700) o.push([f, bw]) } return o.sort((p, q) => p[0] - q[0])
  },
  // how high the voice is, and how clearly it sings (0 to 1)
  pitch(x, sr) { const n = x.length, lo = Math.floor(sr / 420), hi = Math.min(Math.floor(sr / 75), n >> 1); let e = 0; for (let i = 0; i < n; i++) e += x[i] * x[i]; if (e / n < 1e-7) return [0, 0]; let b = 0, at = 0; for (let k = lo; k <= hi; k++) { let s = 0, u = 0, v = 0; for (let i = 0; i + k < n; i++) { s += x[i] * x[i + k]; u += x[i] * x[i]; v += x[i + k] * x[i + k] } const c = s / Math.sqrt(u * v + 1e-12); if (c > b + .02) { b = c; at = k } } return [at ? sr / at : 0, b] },
  // to about 11 kHz, without the sounds above
  down(x, sr) { const q = Math.max(1, Math.round(sr / 11025)); if (q === 1) return [x, sr]; const L = q * 8 + 1, h = new Float64Array(L); let s = 0; for (let i = 0; i < L; i++) { const t = i - (L - 1) / 2; h[i] = (t ? Math.sin(Math.PI * t / q * .92) / (Math.PI * t) : .92 / q) * (.5 - .5 * Math.cos(2 * Math.PI * (i + 1) / (L + 1))); s += h[i] } const n = Math.floor((x.length - L) / q), o = new Float32Array(Math.max(0, n)); for (let i = 0; i < n; i++) { let v = 0; for (let j = 0; j < L; j++) v += x[i * q + j] * h[j]; o[i] = v / s } return [o, sr / q] },
  // one look: { f1, f2, f0, clear, loud }
  read(x, sr) {
    let e = 0; for (let i = 0; i < x.length; i++) e += x[i] * x[i]; const loud = Math.sqrt(e / x.length), [y, r] = this.down(x, sr), [f0, clear] = this.pitch(y, r); if (clear < .5) return { loud, clear, f0 };
    const P = this.poles(y, r, f0 > 165 ? 11 : 12), c = P.filter(p => p[1] < 550), c1 = c.find(p => p[0] < 1100); if (!c1) return { loud, clear, f0 }; const c2 = c.find(p => p[0] > Math.max(500, c1[0] + 140) && p[0] < 3200); return { loud, clear, f0, f1: c1[0], f2: c2 ? c2[0] : null, P: c.map(p => p.map(Math.round)) }
  }
};
