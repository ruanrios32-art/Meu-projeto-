// "Deixe o Céu descer" — vídeo 9:16 em traço de gravura, letra animada.
// Tudo é desenhado por código, de forma determinística: render(t) desenha o quadro do instante t.
'use strict';
const W = 1080, H = 1920, DUR = 64.5;
const SERIF = '"Cormorant Garamond"', SCRIPT = '"Great Vibes"';
const NS = 84, GS = 132, SP = 24;

// ---------- utilidades ----------
function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const clamp = (x, a = 0, b = 1) => x < a ? a : x > b ? b : x;
const lerp = (a, b, k) => a + (b - a) * k;
const sstep = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const eout = x => 1 - Math.pow(1 - clamp(x), 3);
const ein = x => Math.pow(clamp(x), 3);
const prog = (t, a, b) => clamp((t - a) / (b - a));
const INK = a => `rgba(238,228,206,${a})`;
const GOLD = a => `rgba(236,184,92,${a})`;
const GOLDL = a => `rgba(255,226,160,${a})`;
const DARK = '#0b0e16';
function mk(w = W, h = H) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function cam(c, z, cx, cy, dx = 0, dy = 0) { c.translate(cx + dx, cy + dy); c.scale(z, z); c.translate(-cx, -cy); }

function star4(c, x, y, r, a, col = INK) {
  c.save(); c.fillStyle = col(a); c.beginPath();
  c.moveTo(x, y - r); c.quadraticCurveTo(x, y, x + r, y); c.quadraticCurveTo(x, y, x, y + r);
  c.quadraticCurveTo(x, y, x - r, y); c.quadraticCurveTo(x, y, x, y - r); c.fill(); c.restore();
}
function glowAt(c, x, y, r, a) {
  if (a <= 0 || r <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(255,214,140,${a})`); g.addColorStop(0.3, `rgba(236,170,80,${a * 0.38})`);
  g.addColorStop(1, 'rgba(236,170,80,0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore();
}
function rays(c, cx, cy, n, rot, len, a, width = 0.05) {
  if (a <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(cx, cy, 0, cx, cy, len);
  g.addColorStop(0, `rgba(255,215,140,${a})`); g.addColorStop(0.45, `rgba(236,170,80,${a * 0.35})`);
  g.addColorStop(1, 'rgba(236,170,80,0)');
  c.fillStyle = g; c.beginPath();
  for (let i = 0; i < n; i++) {
    const th = rot + i * 2 * Math.PI / n, wv = width * (0.55 + 0.45 * Math.sin(i * 7.3));
    c.moveTo(cx, cy); c.arc(cx, cy, len, th - wv, th + wv); c.closePath();
  }
  c.fill(); c.restore();
}
function groundGlow(c, cx, cy, r, a) {
  if (r <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter'; c.translate(cx, cy); c.scale(1, 0.26);
  const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
  g.addColorStop(0, `rgba(255,214,140,${a})`); g.addColorStop(0.7, `rgba(236,170,80,${a * 0.3})`); g.addColorStop(1, 'rgba(236,170,80,0)');
  c.fillStyle = g; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.restore();
}

// ---------- céu, partículas, textura ----------
let STARS = [], DUST = [], NOISE;
function sky(c, t, o = {}) {
  const g = c.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#06090f'); g.addColorStop(0.45, '#0f1522'); g.addColorStop(0.75, '#0c111b'); g.addColorStop(1, '#06080d');
  c.fillStyle = g; c.fillRect(0, 0, W, H);
  if (o.warm) {
    const x = o.wx ?? W / 2, y = o.wy ?? H * 0.6, r = o.wr ?? 950;
    const rg = c.createRadialGradient(x, y, 0, x, y, r);
    rg.addColorStop(0, `rgba(196,140,70,${0.32 * o.warm})`); rg.addColorStop(0.5, `rgba(120,84,48,${0.14 * o.warm})`); rg.addColorStop(1, 'rgba(60,40,30,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
  }
  for (let i = 0; i < 4; i++) {
    const x = W * (0.15 + 0.7 * ((i * 0.37 + t * 0.004 * (i + 1)) % 1)), y = H * (0.2 + 0.16 * i);
    const rg = c.createRadialGradient(x, y, 0, x, y, 520);
    rg.addColorStop(0, 'rgba(140,155,185,0.05)'); rg.addColorStop(1, 'rgba(140,155,185,0)');
    c.fillStyle = rg; c.fillRect(0, 0, W, H);
  }
  const sa = o.stars ?? 1;
  if (sa > 0) for (const s of STARS) {
    const a = sa * (0.3 + 0.7 * (0.5 + 0.5 * Math.sin(t * s.f + s.p)));
    if (s.big) star4(c, s.x, s.y, 8, a * 0.9);
    else { c.fillStyle = INK(a * 0.75); c.beginPath(); c.arc(s.x, s.y, s.s, 0, 7); c.fill(); }
  }
}
function overlays(c, t) {
  for (const d of DUST) {
    const y = ((d.y - t * d.v) % H + H) % H, x = d.x + Math.sin(t * 0.5 + d.p) * 22;
    c.fillStyle = GOLDL(0.18 + 0.16 * Math.sin(t * 2 + d.p)); c.beginPath(); c.arc(x, y, d.s, 0, 7); c.fill();
  }
  const v = c.createRadialGradient(W / 2, H * 0.5, H * 0.28, W / 2, H * 0.5, H * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.7)');
  c.fillStyle = v; c.fillRect(0, 0, W, H);
  c.save(); c.globalAlpha = 0.06; c.globalCompositeOperation = 'overlay';
  const ox = Math.floor((t * 997) % 256), oy = Math.floor((t * 613) % 256);
  c.translate(-ox, -oy); c.fillStyle = c.createPattern(NOISE, 'repeat'); c.fillRect(0, 0, W + 256, H + 256); c.restore();
}

// ---------- chão em linhas (colinas gravadas) ----------
function hillsLayer(seed, hy, opt = {}) {
  const cv = mk(), x = cv.getContext('2d'), r = mulberry(seed);
  const ph = [r() * 6, r() * 6];
  const amp = opt.amp ?? 1;
  const ridge = (X, k = 0) => hy + amp * (Math.sin(X * 0.004 + ph[0]) * 18 * (1 + k * 2) + Math.sin(X * 0.011 + ph[1]) * 8 * (1 + k));
  const ground = new Path2D(); ground.moveTo(-20, H + 20);
  for (let X = -20; X <= W + 20; X += 10) ground.lineTo(X, ridge(X));
  ground.lineTo(W + 20, H + 20); ground.closePath();
  x.fillStyle = '#080b12'; x.fill(ground);
  x.save(); x.clip(ground);
  const N = opt.n || 34;
  for (let i = 1; i < N; i++) {
    const k = i / (N - 1), yoff = Math.pow(k, 1.7) * (H - hy + 80);
    x.strokeStyle = INK(lerp(0.5, 0.22, k)); x.lineWidth = lerp(1.2, 2.2, k);
    x.beginPath();
    for (let X = -10; X <= W + 10; X += 8) { const y = ridge(X, k) + yoff + Math.sin(X * 0.02 + i) * 1.4 * k; X < 0 ? x.moveTo(X, y) : x.lineTo(X, y); }
    x.stroke();
  }
  for (let j = 0; j < 4; j++) {
    const sx = r() * W, a2 = 120 + r() * 220;
    x.strokeStyle = INK(0.3); x.lineWidth = 1.5; x.beginPath();
    for (let X = sx - 700; X <= sx + 700; X += 8) { const u = (X - sx) / 700, y = hy + 70 + j * 110 + a2 * u * u; X === sx - 700 ? x.moveTo(X, y) : x.lineTo(X, y); }
    x.stroke();
  }
  const fade = x.createLinearGradient(0, hy, 0, H);
  fade.addColorStop(0, 'rgba(8,11,18,0)'); fade.addColorStop(1, 'rgba(8,11,18,0.35)');
  x.fillStyle = fade; x.fillRect(0, hy - 60, W, H);
  x.restore();
  x.strokeStyle = INK(0.85); x.lineWidth = 2; x.beginPath();
  for (let X = -10; X <= W + 10; X += 8) X < 0 ? x.moveTo(X, ridge(X)) : x.lineTo(X, ridge(X));
  x.stroke();
  x.lineWidth = 1.2;
  for (let i = 0; i < 320; i++) {
    const X = r() * W, y = ridge(X) + 1, h = 5 + r() * 16, lean = (r() - 0.5) * 9;
    x.strokeStyle = INK(0.35 + r() * 0.35); x.beginPath(); x.moveTo(X, y); x.quadraticCurveTo(X + lean * 0.3, y - h * 0.6, X + lean, y - h); x.stroke();
  }
  return { c: cv, ridge };
}

// ---------- montanhas gravadas ----------
function mountainsLayer(seed, base, ctrl, a = 1) {
  const cv = mk(), x = cv.getContext('2d'), r = mulberry(seed);
  let pts = ctrl.map(p => [p[0], base - p[1]]);
  for (let it = 0, d = 70; it < 4; it++, d *= 0.5) {
    const np = [];
    for (let i = 0; i < pts.length - 1; i++) { const A = pts[i], B = pts[i + 1]; np.push(A, [(A[0] + B[0]) / 2 + (r() - 0.5) * d * 0.4, (A[1] + B[1]) / 2 + (r() - 0.5) * d]); }
    np.push(pts[pts.length - 1]); pts = np;
  }
  const ry = X => { for (let i = 0; i < pts.length - 1; i++) if (X >= pts[i][0] && X <= pts[i + 1][0]) return lerp(pts[i][1], pts[i + 1][1], (X - pts[i][0]) / (pts[i + 1][0] - pts[i][0])); return base; };
  const path = new Path2D(); path.moveTo(pts[0][0], H); pts.forEach(p => path.lineTo(p[0], p[1])); path.lineTo(pts[pts.length - 1][0], H); path.closePath();
  x.fillStyle = '#0a0d15'; x.fill(path);
  x.save(); x.clip(path); x.lineWidth = 1.3;
  for (let X = 0; X <= W; X += 5) {
    const y0 = ry(X), s = (ry(X + 8) - ry(X - 8)) / 16, shadow = s > 0;
    if (!shadow && r() < 0.65) continue;
    const len = shadow ? 160 + r() * 420 : 60 + r() * 120, dx = shadow ? 0.22 : -0.12;
    x.strokeStyle = INK((shadow ? 0.34 : 0.22) * a); x.beginPath(); x.moveTo(X, y0 + 3);
    x.quadraticCurveTo(X + dx * len * 0.5, y0 + len * 0.5, X + dx * len * 0.8, y0 + len); x.stroke();
  }
  const g = x.createLinearGradient(0, base - 120, 0, base + 220);
  g.addColorStop(0, 'rgba(10,13,21,0)'); g.addColorStop(1, 'rgba(10,13,21,1)');
  x.fillStyle = g; x.fillRect(0, base - 120, W, H);
  x.restore();
  x.strokeStyle = INK(0.9 * a); x.lineWidth = 2; x.beginPath(); pts.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1])); x.stroke();
  return { c: cv, ry };
}

// ---------- nuvens em anéis (céu se abrindo) ----------
function cloudRings(c, cx, cy, sc, op, t) {
  const rings = [{ r: 580, n: 22, b: 100 }, { r: 440, n: 18, b: 88 }, { r: 315, n: 15, b: 72 }, { r: 210, n: 12, b: 56 }];
  rings.forEach((R, i) => {
    const rr = (R.r + op * (80 + i * 50)) * sc, rot = t * 0.02 * (i % 2 ? 1 : -1) + i;
    for (let j = 0; j < R.n; j++) {
      const th = rot + j * 2 * Math.PI / R.n, px = cx + Math.cos(th) * rr * 1.08, py = cy + Math.sin(th) * rr * 0.72;
      const br = R.b * sc * (0.85 + 0.3 * Math.sin(j * 3.7 + i));
      const inner = i === rings.length - 1;
      const pp = new Path2D(); pp.ellipse(px, py, br, br * 0.8, 0, 0, 7);
      c.fillStyle = '#111727'; c.fill(pp);
      c.save(); c.clip(pp); c.strokeStyle = INK(0.16); c.lineWidth = Math.max(0.8, 1.1 * sc);
      const hs = Math.max(4, 9 * sc); for (let yy = py - br * 0.1; yy < py + br; yy += hs) { c.beginPath(); c.moveTo(px - br, yy); c.lineTo(px + br, yy); c.stroke(); }
      c.restore();
      c.strokeStyle = INK(0.7); c.lineWidth = Math.max(1, 1.8 * sc);
      c.beginPath(); c.ellipse(px, py, br, br * 0.8, 0, th - 1.6, th + 1.6); c.stroke();
      c.strokeStyle = INK(0.22); c.lineWidth = Math.max(0.8, 1.2 * sc);
      for (let k = 1; k <= 4; k++) { c.beginPath(); c.ellipse(px, py, br * (1 - 0.17 * k), br * 0.8 * (1 - 0.17 * k), 0, th - 1.0, th + 1.0); c.stroke(); }
      if (inner || i === rings.length - 2) { c.strokeStyle = GOLD((inner ? 0.75 : 0.35) * (0.4 + 0.6 * op)); c.lineWidth = Math.max(1, 2.2 * sc);
        c.beginPath(); c.ellipse(px, py, br, br * 0.8, 0, th + Math.PI - 1.2, th + Math.PI + 1.2); c.stroke(); }
    }
  });
}

// ---------- coroa (desenho de traço) ----------
let SVGP;
function pathLen(d) { SVGP.setAttribute('d', d); return SVGP.getTotalLength(); }
function makeCrown(cx, cy, w) {
  const P = (x, y) => `${(cx + x * w).toFixed(1)} ${(cy + y * w).toFixed(1)}`;
  const circ = (x, y, r) => `M${P(x + r, y)} A${(r * w).toFixed(1)} ${(r * w).toFixed(1)} 0 1 0 ${P(x - r, y)} A${(r * w).toFixed(1)} ${(r * w).toFixed(1)} 0 1 0 ${P(x + r, y)}`;
  const ds = [
    `M${P(-0.42, 0.2)} L${P(-0.45, 0.06)} Q${P(-0.5, -0.06)} ${P(-0.5, -0.2)} Q${P(-0.4, -0.06)} ${P(-0.3, -0.02)} Q${P(-0.25, -0.18)} ${P(-0.22, -0.34)} Q${P(-0.16, -0.14)} ${P(-0.1, -0.04)} Q${P(-0.03, -0.2)} ${P(0, -0.44)} Q${P(0.03, -0.2)} ${P(0.1, -0.04)} Q${P(0.16, -0.14)} ${P(0.22, -0.34)} Q${P(0.25, -0.18)} ${P(0.3, -0.02)} Q${P(0.4, -0.06)} ${P(0.5, -0.2)} Q${P(0.5, -0.06)} ${P(0.45, 0.06)} L${P(0.42, 0.2)} Q${P(0, 0.3)} ${P(-0.42, 0.2)}`,
    `M${P(-0.45, 0.06)} Q${P(0, 0.16)} ${P(0.45, 0.06)}`,
    `M${P(-0.43, 0.13)} Q${P(0, 0.23)} ${P(0.43, 0.13)}`,
    `M${P(-0.38, 0.04)} Q${P(-0.3, -0.06)} ${P(-0.24, -0.22)} M${P(0.38, 0.04)} Q${P(0.3, -0.06)} ${P(0.24, -0.22)} M${P(-0.12, 0.08)} Q${P(-0.05, -0.08)} ${P(-0.01, -0.3)} M${P(0.12, 0.08)} Q${P(0.05, -0.08)} ${P(0.01, -0.3)}`,
    `M${P(0, -0.475)} L${P(0, -0.6)} M${P(-0.045, -0.55)} L${P(0.045, -0.55)}`,
    circ(-0.5, -0.23, 0.03) + circ(-0.22, -0.37, 0.03) + circ(0.22, -0.37, 0.03) + circ(0.5, -0.23, 0.03),
    circ(-0.27, 0.14, 0.028) + circ(0.27, 0.14, 0.028) + `M${P(0, 0.12)} L${P(0.04, 0.165)} L${P(0, 0.21)} L${P(-0.04, 0.165)} Z`,
  ];
  return ds.map(d => ({ p: new Path2D(d), L: pathLen(d) }));
}
function drawCrown(c, cr, p, a, lw = 3) {
  if (a <= 0) return;
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  cr.forEach((s, i) => {
    const q = clamp(p * 1.4 - i * 0.06);
    if (q <= 0) return;
    c.setLineDash([s.L, s.L]); c.lineDashOffset = s.L * (1 - q);
    c.strokeStyle = GOLD(0.9 * a); c.lineWidth = lw; c.shadowColor = GOLD(0.9 * a); c.shadowBlur = 24; c.stroke(s.p);
    c.shadowBlur = 0; c.strokeStyle = GOLDL(a); c.lineWidth = lw * 0.5; c.stroke(s.p);
  });
  c.restore();
}

// ---------- flores, pássaros, cidade ----------
function makeFlowers(seed, n, cx, cy, hy, maxR) {
  const r = mulberry(seed), arr = [];
  while (arr.length < n) {
    const ang = r() * 2 * Math.PI, d = Math.sqrt(r()), x = cx + Math.cos(ang) * d * maxR, y = cy + Math.sin(ang) * d * maxR * 0.3;
    if (y < hy + 12 || Math.abs(x - cx) < 40 && Math.abs(y - cy) < 30) continue;
    arr.push({ x, y, s: lerp(26, 120, (y - hy) / (H - hy)), dist: d * maxR, petals: 5 + Math.floor(r() * 3), rot: r() * 6, bend: (r() - 0.5) * 0.35 });
  }
  return arr.sort((a, b) => a.y - b.y);
}
function flower(c, f, p, glow) {
  if (p <= 0) return;
  const { x, y, s } = f, p1 = eout(p * 1.8), p2 = eout((p - 0.45) / 0.55);
  const tx = x + f.bend * s * p1, ty = y - s * p1;
  c.strokeStyle = INK(0.75); c.lineWidth = Math.max(1, s / 55);
  c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + f.bend * s * 0.15, y - s * 0.5 * p1, tx, ty); c.stroke();
  if (p1 > 0.6) {
    const lx = x + f.bend * s * 0.1, ly = y - s * 0.4, ls = s * 0.16 * (p1 - 0.6) / 0.4;
    c.beginPath(); c.ellipse(lx + ls * 0.8, ly, ls, ls * 0.35, -0.5, 0, 7); c.stroke();
  }
  if (p2 > 0) {
    const pr = s * 0.17 * p2;
    for (let k = 0; k < f.petals; k++) {
      const a = f.rot + k * 2 * Math.PI / f.petals;
      c.save(); c.translate(tx + Math.cos(a) * pr * 0.9, ty + Math.sin(a) * pr * 0.9); c.rotate(a);
      c.beginPath(); c.ellipse(0, 0, pr, pr * 0.42, 0, 0, 7);
      if (glow > 0) { c.fillStyle = GOLDL(0.28 * glow); c.fill(); }
      c.stroke(); c.restore();
    }
    c.fillStyle = glow > 0 ? GOLDL(0.95) : INK(0.8); c.beginPath(); c.arc(tx, ty, pr * 0.3, 0, 7); c.fill();
    if (glow > 0) glowAt(c, tx, ty, s * 0.4, 0.07 * glow * p2);
  }
}
function bird(c, x, y, s, ph, a) {
  if (a <= 0) return;
  const f = Math.sin(ph) * s * 0.5;
  c.strokeStyle = INK(a); c.lineWidth = Math.max(1.5, s / 10); c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - s, y - f); c.quadraticCurveTo(x - s * 0.45, y - s * 0.35 - f * 0.3, x, y);
  c.quadraticCurveTo(x + s * 0.45, y - s * 0.35 - f * 0.3, x + s, y - f); c.stroke();
}
function city(c, cx, by, w, glowA) {
  const u = w / 100;
  c.save(); c.translate(cx, by); c.scale(u, u); c.lineWidth = 1.6 / u; c.lineJoin = 'round';
  const tower = (x0, wd, ht) => new Path2D(`M${x0} 0 L${x0} ${-ht} L${x0 + wd / 2} ${-ht - wd * 1.1} L${x0 + wd} ${-ht} L${x0 + wd} 0 Z`);
  const wall = new Path2D('M-50 0 L-50 -13 L50 -13 L50 0 Z');
  const gate = new Path2D('M-17 0 L-17 -30 L17 -30 L17 0 Z');
  const dome = new Path2D('M-13 -30 C-13 -49 13 -49 13 -30 Z');
  const arch = new Path2D('M-7 0 L-7 -14 C-7 -23 7 -23 7 -14 L7 0 Z');
  for (const p of [tower(-49, 7, 21), tower(42, 7, 21), wall, tower(-33, 10, 31), tower(23, 10, 31), gate, dome]) {
    c.fillStyle = '#0c0f18'; c.fill(p); c.strokeStyle = INK(0.9); c.stroke(p);
  }
  const g = c.createLinearGradient(0, -22, 0, 0);
  g.addColorStop(0, GOLDL(0.95)); g.addColorStop(1, GOLD(0.5 + 0.4 * glowA));
  c.fillStyle = g; c.fill(arch); c.strokeStyle = GOLD(0.9); c.stroke(arch);
  c.fillStyle = GOLDL(0.55 + 0.4 * glowA);
  for (const [wx, wy] of [[-28, -21], [28, -21], [-11, -24], [11, -24], [-45.5, -12], [45.5, -12], [-40, -7], [40, -7]]) { c.beginPath(); c.ellipse(wx, wy, 1.3, 2.4, 0, 0, 7); c.fill(); }
  c.strokeStyle = INK(0.5);
  for (let k = -2; k <= 2; k++) { c.beginPath(); c.moveTo(k * 4.6, -30); c.quadraticCurveTo(k * 2.6, -43, 0, -44.5); c.stroke(); }
  c.strokeStyle = INK(0.9); c.beginPath(); c.moveTo(0, -44.5); c.lineTo(0, -55); c.moveTo(-3, -51.5); c.lineTo(3, -51.5); c.stroke();
  c.strokeStyle = INK(0.3);
  for (let yy = -11; yy < 0; yy += 2.2) { c.beginPath(); c.moveTo(-50, yy); c.lineTo(-17, yy); c.moveTo(17, yy); c.lineTo(50, yy); c.stroke(); }
  c.restore();
}

// ---------- a personagem: a moça do lampião ----------
function lantern(c, s, lit, fl, px) {
  c.save(); c.scale(s, s); c.lineWidth = 1.7 * px / s; c.strokeStyle = INK(0.95); c.lineJoin = 'round';
  c.beginPath(); c.arc(0, 0.12, 0.12, Math.PI, 2 * Math.PI); c.stroke();
  const cap = new Path2D('M-0.1 0.12 L0.1 0.12 L0.21 0.25 L-0.21 0.25 Z');
  const glass = new Path2D('M-0.18 0.25 L0.18 0.25 L0.18 0.78 L-0.18 0.78 Z');
  const base = new Path2D('M-0.22 0.78 L0.22 0.78 L0.15 0.9 L-0.15 0.9 Z');
  c.fillStyle = DARK; c.fill(cap); c.stroke(cap);
  if (lit > 0) {
    const g = c.createRadialGradient(0, 0.56, 0, 0, 0.56, 0.36);
    g.addColorStop(0, `rgba(255,244,210,${lit})`); g.addColorStop(1, `rgba(236,170,80,${0.55 * lit})`);
    c.fillStyle = '#10141e'; c.fill(glass); c.fillStyle = g;
  } else c.fillStyle = '#10141e';
  c.fill(glass); c.stroke(glass);
  c.beginPath(); c.moveTo(-0.06, 0.25); c.lineTo(-0.06, 0.78); c.moveTo(0.06, 0.25); c.lineTo(0.06, 0.78); c.stroke();
  if (lit > 0) {
    const fh = 0.17 * fl; c.fillStyle = `rgba(255,252,240,${lit})`;
    c.beginPath(); c.moveTo(0, 0.62 - fh); c.quadraticCurveTo(0.075, 0.58, 0, 0.66); c.quadraticCurveTo(-0.075, 0.58, 0, 0.62 - fh); c.fill();
  } else { c.beginPath(); c.moveTo(0, 0.64); c.lineTo(0, 0.57); c.stroke(); }
  c.fillStyle = DARK; c.fill(base); c.stroke(base);
  c.restore();
}
function cloakBack(w, t) {
  const f = Math.sin(t * 5) * 0.018 * w, f2 = Math.sin(t * 3.3 + 1) * 0.012 * w;
  const p = new Path2D();
  p.moveTo(-0.07, -0.95);
  p.bezierCurveTo(-0.06, -1.015, 0.06, -1.015, 0.07, -0.95);
  p.bezierCurveTo(0.095, -0.9, 0.095, -0.845, 0.12, -0.81);
  p.bezierCurveTo(0.19, -0.775, 0.205, -0.62, 0.215 + 0.02 * w, -0.42);
  p.bezierCurveTo(0.23 + 0.05 * w, -0.25, 0.25 + 0.1 * w, -0.1 - 0.03 * w, 0.28 + 0.16 * w + f, -0.05 * w);
  p.bezierCurveTo(0.18 + 0.1 * w, 0.02, 0.1 + 0.04 * w, -0.01 + f2, 0.0 + 0.05 * w, 0.01);
  p.bezierCurveTo(-0.1 + 0.04 * w, 0.025, -0.2 + 0.03 * w, 0.0, -0.28 + 0.05 * w, 0.0);
  p.bezierCurveTo(-0.25 + 0.03 * w, -0.1, -0.225, -0.25, -0.215, -0.42);
  p.bezierCurveTo(-0.205, -0.62, -0.19, -0.775, -0.12, -0.81);
  p.bezierCurveTo(-0.095, -0.845, -0.095, -0.9, -0.07, -0.95);
  p.closePath(); return p;
}
function backLantern(x, y, h, t, w = 0) {
  const ang = Math.sin(t * 1.6) * 0.05 * (1 + 2 * w) + 0.18 * w, d = 0.0715;
  return { ang, x: x + h * (0.284 + d * Math.sin(ang)), y: y + h * (-0.445 + d * Math.cos(ang)) };
}
function figBack(c, x, y, h, o = {}) {
  const t = o.t || 0, w = o.wind || 0, lit = o.lit || 0, fl = o.flame || 1;
  const L = backLantern(x, y, h, t, w);
  c.save(); c.translate(x, y); c.scale(h, h); const px = 1 / h;
  const cloak = cloakBack(w, t);
  c.fillStyle = DARK; c.fill(cloak);
  c.save(); c.clip(cloak); c.lineWidth = 1.3 * px;
  for (let i = 0; i <= 72; i++) {
    const u = i / 72; if (u > 0.55 && i % 2) continue;
    const x0 = lerp(-0.34, 0.34, u);
    c.strokeStyle = INK(0.1 + 0.38 * (1 - u)); c.beginPath(); c.moveTo(x0 * 0.35, -1.02);
    c.quadraticCurveTo(x0 * 0.9 + 0.03 * w * u, -0.55, x0 + 0.16 * w * u, 0.05); c.stroke();
  }
  if (lit > 0) {
    const g = c.createLinearGradient(0.04, 0, 0.3, 0); g.addColorStop(0, GOLD(0)); g.addColorStop(1, GOLD(0.32 * lit));
    c.fillStyle = g; c.fillRect(0, -1.1, 0.5, 1.2);
  }
  c.restore();
  c.strokeStyle = INK(0.92); c.lineWidth = 2.4 * px; c.lineJoin = 'round'; c.stroke(cloak);
  if (lit > 0) { c.save(); c.clip(new Path2D('M0.1 -1.1 L0.6 -1.1 L0.6 0.1 L0.1 0.1 Z')); c.strokeStyle = GOLD(0.7 * lit); c.stroke(cloak); c.restore(); }
  c.lineWidth = 1.4 * px; c.strokeStyle = INK(0.45);
  for (const [a, b, cx_] of [[-0.06, -0.15, -0.1], [0.03, 0.05 + 0.04 * w, 0.04], [0.09, 0.17 + 0.12 * w, 0.14], [-0.11, -0.22, -0.17]]) {
    c.beginPath(); c.moveTo(a, -0.76); c.quadraticCurveTo(cx_, -0.35, b, 0.0); c.stroke();
  }
  c.strokeStyle = INK(0.6); c.lineWidth = 1.6 * px;
  c.beginPath(); c.moveTo(-0.085, -0.85); c.quadraticCurveTo(0, -0.8, 0.085, -0.85); c.stroke();
  c.beginPath(); c.moveTo(0, -1.0); c.quadraticCurveTo(0.01, -0.92, 0, -0.84); c.stroke();
  c.strokeStyle = INK(0.55); c.lineWidth = 1.5 * px;
  c.beginPath(); c.moveTo(-0.2, -0.64); c.bezierCurveTo(-0.12, -0.58, 0.12, -0.58, 0.2 + 0.02 * w, -0.64); c.stroke();
  c.strokeStyle = INK(0.3);
  for (let k = -5; k <= 5; k++) { const xx = k * 0.034; c.beginPath(); c.moveTo(xx * 0.55, -0.8); c.lineTo(xx, -0.6 - 0.012 * (5 - Math.abs(k)) / 5); c.stroke(); }
  const sleeve = new Path2D('M0.165 -0.73 Q0.255 -0.67 0.285 -0.505 L0.312 -0.468 Q0.285 -0.452 0.252 -0.468 Q0.222 -0.56 0.158 -0.61 Z');
  c.fillStyle = DARK; c.fill(sleeve); c.strokeStyle = INK(0.88); c.lineWidth = 1.8 * px; c.stroke(sleeve);
  c.strokeStyle = INK(0.3); c.lineWidth = 1.1 * px;
  for (let k = 1; k < 7; k++) { const q = k / 7; c.beginPath(); c.moveTo(lerp(0.17, 0.26, q), lerp(-0.71, -0.49, q)); c.lineTo(lerp(0.165, 0.245, q), lerp(-0.62, -0.475, q)); c.stroke(); }
  c.fillStyle = '#3a2f25'; c.strokeStyle = INK(0.85); c.lineWidth = 1.4 * px;
  c.beginPath(); c.ellipse(0.284, -0.452, 0.013, 0.016, 0.3, 0, 7); c.fill(); c.stroke();
  c.translate(0.284, -0.445); c.rotate(-L.ang); lantern(c, 0.13, lit, fl, px);
  c.restore();
  return L;
}
function cloakFront(t) {
  const f = Math.sin(t * 2) * 0.006;
  const p = new Path2D();
  p.moveTo(-0.075, -0.95);
  p.bezierCurveTo(-0.065, -1.02, 0.065, -1.02, 0.075, -0.95);
  p.bezierCurveTo(0.1, -0.9, 0.1, -0.84, 0.125, -0.805);
  p.bezierCurveTo(0.19, -0.77, 0.205, -0.62, 0.215, -0.42);
  p.bezierCurveTo(0.225, -0.25, 0.25, -0.1, 0.28 + f, 0.0);
  p.bezierCurveTo(0.15, 0.02, 0.05, 0.0, 0, 0.01);
  p.bezierCurveTo(-0.05, 0.0, -0.15, 0.02, -0.28 - f, 0.0);
  p.bezierCurveTo(-0.25, -0.1, -0.225, -0.25, -0.215, -0.42);
  p.bezierCurveTo(-0.205, -0.62, -0.19, -0.77, -0.125, -0.805);
  p.bezierCurveTo(-0.1, -0.84, -0.1, -0.9, -0.075, -0.95);
  p.closePath(); return p;
}
function frontLantern(x, y, h, raise, t) {
  const hx = lerp(0.25, 0.19, raise), hy = lerp(-0.47, -1.22, raise), ang = Math.sin(t * 1.5) * 0.04, d = 0.0715;
  return { hx, hy, ang, x: x + h * (hx + d * Math.sin(ang)), y: y + h * (hy + 0.012 + d * Math.cos(ang)) };
}
function figFront(c, x, y, h, o = {}) {
  const t = o.t || 0, raise = o.raise || 0, lit = o.lit ?? 1;
  const L = frontLantern(x, y, h, raise, t);
  c.save(); c.translate(x, y); c.scale(h, h); const px = 1 / h;
  const cloak = cloakFront(t);
  c.fillStyle = DARK; c.fill(cloak);
  c.save(); c.clip(cloak); c.lineWidth = 1.3 * px;
  for (let i = 0; i <= 72; i++) {
    const u = i / 72, e = Math.abs(u - 0.5) * 2; if (e < 0.5 && i % 2) continue;
    const x0 = lerp(-0.34, 0.34, u);
    c.strokeStyle = INK(0.1 + 0.38 * Math.pow(e, 1.4)); c.beginPath(); c.moveTo(x0 * 0.35, -1.02);
    c.quadraticCurveTo(x0 * 0.9, -0.55, x0, 0.05); c.stroke();
  }
  const g = c.createLinearGradient(0, -1.05, 0, -0.45);
  g.addColorStop(0, GOLD(0.3 * raise * lit)); g.addColorStop(1, GOLD(0));
  c.fillStyle = g; c.fillRect(-0.4, -1.1, 0.8, 0.7);
  c.restore();
  c.strokeStyle = INK(0.92); c.lineWidth = 2.4 * px; c.lineJoin = 'round'; c.stroke(cloak);
  c.strokeStyle = GOLD(0.6 * raise); c.save(); c.clip(new Path2D('M-0.5 -1.1 L0.5 -1.1 L0.5 -0.6 L-0.5 -0.6 Z')); c.stroke(cloak); c.restore();
  c.lineWidth = 1.5 * px; c.strokeStyle = INK(0.55);
  c.beginPath(); c.moveTo(-0.004, -0.8); c.quadraticCurveTo(-0.01, -0.4, -0.03, 0.005); c.stroke();
  c.beginPath(); c.moveTo(0.004, -0.8); c.quadraticCurveTo(0.01, -0.4, 0.03, 0.005); c.stroke();
  c.strokeStyle = INK(0.35);
  for (const [a, b] of [[-0.08, -0.17], [0.08, 0.17], [-0.15, -0.24], [0.15, 0.24]]) { c.beginPath(); c.moveTo(a, -0.74); c.quadraticCurveTo((a + b) / 2 * 1.1, -0.35, b, 0.0); c.stroke(); }
  const rim = new Path2D('M0 -0.978 C0.05 -0.968 0.07 -0.905 0.066 -0.85 C0.062 -0.81 0.032 -0.788 0 -0.786 C-0.032 -0.788 -0.062 -0.81 -0.066 -0.85 C-0.07 -0.905 -0.05 -0.968 0 -0.978 Z');
  c.fillStyle = '#07090e'; c.fill(rim); c.strokeStyle = INK(0.8); c.lineWidth = 1.8 * px; c.stroke(rim);
  const hair = new Path2D('M0 -0.962 C0.046 -0.955 0.06 -0.9 0.057 -0.845 L0.05 -0.79 C0.044 -0.835 0.04 -0.9 0 -0.928 C-0.04 -0.9 -0.044 -0.835 -0.05 -0.79 L-0.057 -0.845 C-0.06 -0.9 -0.046 -0.955 0 -0.962 Z');
  c.fillStyle = '#1c1611'; c.fill(hair);
  c.strokeStyle = INK(0.3); c.lineWidth = 1 * px;
  for (const sd of [-1, 1]) for (let k = 0; k < 4; k++) { c.beginPath(); c.moveTo(sd * 0.004 * k, -0.958 + 0.004 * k); c.quadraticCurveTo(sd * (0.048 - 0.003 * k), -0.93, sd * (0.051 - 0.002 * k), -0.8 - 0.008 * k); c.stroke(); }
  const face = new Path2D('M0 -0.93 C0.034 -0.93 0.041 -0.898 0.039 -0.87 C0.037 -0.836 0.02 -0.81 0 -0.806 C-0.02 -0.81 -0.037 -0.836 -0.039 -0.87 C-0.041 -0.898 -0.034 -0.93 0 -0.93 Z');
  const fg = c.createLinearGradient(0.04, -0.94, -0.03, -0.81), lt = 0.25 + 0.75 * raise;
  fg.addColorStop(0, `rgb(${lerp(50, 214, lt) | 0},${lerp(42, 170, lt) | 0},${lerp(36, 118, lt) | 0})`);
  fg.addColorStop(1, `rgb(${lerp(26, 86, lt) | 0},${lerp(22, 64, lt) | 0},${lerp(20, 46, lt) | 0})`);
  c.fillStyle = fg; c.fill(face); c.strokeStyle = INK(0.5); c.lineWidth = 1.1 * px; c.stroke(face);
  c.strokeStyle = 'rgba(40,26,16,0.85)'; c.lineWidth = 1.5 * px; c.lineCap = 'round';
  for (const ex of [-0.0155, 0.0155]) { c.beginPath(); c.arc(ex, -0.879, 0.0085, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke(); }
  c.lineWidth = 1.1 * px; c.beginPath(); c.moveTo(0.002, -0.866); c.quadraticCurveTo(0.007, -0.85, 0.0, -0.846); c.stroke();
  c.beginPath(); c.moveTo(-0.007, -0.828); c.quadraticCurveTo(0, -0.824, 0.007, -0.828); c.stroke();
  // braço erguido
  const S = [0.15, -0.77], Hd = [L.hx, L.hy + 0.02];
  const dx = Hd[0] - S[0], dy = Hd[1] - S[1], len = Math.hypot(dx, dy), ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
  const fo = lerp(0.88, 0.52, raise), E = [S[0] + dx * fo, S[1] + dy * fo];
  const skin = `rgb(${lerp(58, 150, raise) | 0},${lerp(46, 112, raise) | 0},${lerp(36, 76, raise) | 0})`;
  // antebraço
  const fw = 0.014, arm = new Path2D(`M${E[0] + nx * fw} ${E[1] + ny * fw} L${Hd[0] + nx * fw * 0.8} ${Hd[1] + ny * fw * 0.8} L${Hd[0] - nx * fw * 0.8} ${Hd[1] - ny * fw * 0.8} L${E[0] - nx * fw} ${E[1] - ny * fw} Z`);
  c.fillStyle = skin; c.fill(arm); c.strokeStyle = INK(0.8); c.lineWidth = 1.4 * px; c.stroke(arm);
  // manga larga caindo do braço erguido
  const P1 = [E[0] + nx * 0.022, E[1] + ny * 0.022], P2 = [E[0] - nx * 0.022, E[1] - ny * 0.022];
  const sl = new Path2D(`M${P1[0]} ${P1[1]} Q0.225 ${lerp(P1[1], -0.74, 0.55)} 0.215 -0.74 L0.085 -0.775 Q0.1 ${lerp(P2[1], -0.775, 0.45)} ${P2[0]} ${P2[1]} Z`);
  c.fillStyle = DARK; c.fill(sl);
  c.save(); c.clip(sl); c.strokeStyle = INK(0.3); c.lineWidth = 1.1 * px;
  for (let k = 0; k <= 12; k++) { const q = k / 12; c.beginPath(); c.moveTo(lerp(P2[0], P1[0], q), lerp(P2[1], P1[1], q)); c.quadraticCurveTo(lerp(0.1, 0.22, q), lerp(-0.85, -0.82, q), lerp(0.085, 0.215, q), lerp(-0.775, -0.74, q)); c.stroke(); }
  c.restore();
  c.strokeStyle = INK(0.9); c.lineWidth = 2 * px; c.stroke(sl);
  c.strokeStyle = INK(0.5); c.lineWidth = 1.3 * px;
  for (const q of [0.3, 0.65]) { c.beginPath(); c.moveTo(lerp(P2[0], P1[0], q), lerp(P2[1], P1[1], q) + 0.01); c.quadraticCurveTo(lerp(0.12, 0.2, q), -0.86, lerp(0.1, 0.2, q), -0.765); c.stroke(); }
  c.strokeStyle = GOLD(0.7 * raise); c.lineWidth = 1.8 * px;
  c.beginPath(); c.ellipse(E[0], E[1], 0.024, 0.008, Math.atan2(ny, nx), 0, 7); c.stroke();
  c.fillStyle = skin; c.strokeStyle = INK(0.85); c.lineWidth = 1.4 * px;
  c.beginPath(); c.ellipse(L.hx, L.hy + 0.004, 0.015, 0.018, 0, 0, 7); c.fill(); c.stroke();
  c.translate(L.hx, L.hy + 0.012); c.rotate(-L.ang); lantern(c, 0.13, lit, 1.25, px);
  c.restore();
  return L;
}

// ---------- camadas pré-montadas ----------
let HL1, HL2, HL3, HL4, HL5, HL6, HLM, MB, MF, CR1, CR2, FL1, FL2, TR, BOLT, BIRDS;
function init() {
  const r = mulberry(7);
  for (let i = 0; i < 260; i++) STARS.push({ x: r() * W, y: r() * H * 0.78, s: r() * 1.5 + 0.4, big: r() < 0.035, p: r() * 6.28, f: 0.5 + r() * 2 });
  for (let i = 0; i < 80; i++) DUST.push({ x: r() * W, y: r() * H, s: r() * 2 + 0.6, v: 8 + r() * 25, p: r() * 6.28 });
  NOISE = mk(256, 256);
  const nc = NOISE.getContext('2d'), id = nc.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nc.putImageData(id, 0, 0);
  SVGP = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  HL1 = hillsLayer(11, 1300); HL2 = hillsLayer(12, 1660, { n: 14 }); HL3 = hillsLayer(13, 1420, { amp: 2.2 });
  HL4 = hillsLayer(14, 1180, { n: 42 }); HL5 = hillsLayer(15, 1350); HL6 = hillsLayer(16, 1520, { amp: 1.6 }); HLM = hillsLayer(17, 1660, { n: 16 });
  MB = mountainsLayer(21, 1520, [[-60, 300], [150, 600], [330, 470], [560, 800], [790, 520], [930, 660], [1140, 350]], 0.55);
  MF = mountainsLayer(22, 1600, [[-60, 220], [120, 360], [300, 270], [480, 470], [680, 290], [860, 430], [1140, 230]], 1);
  CR1 = makeCrown(W / 2, 1060, 640); CR2 = makeCrown(W / 2, 830, 620);
  FL1 = makeFlowers(31, 90, W / 2, 1485, 1300, 640);
  FL2 = makeFlowers(32, 230, W / 2, 1485, 1300, 1050);
  TR = []; for (let i = 0; i < 240; i++) TR.push({ r: 60 + Math.sqrt(r()) * 1400, th: r() * 6.28, a: 0.12 + r() * 0.4, w: 0.8 + r() * 1.6, g: r() < 0.12 });
  BOLT = []; { let x = 700, y = 540; BOLT.push([x, y]); while (y < 1180) { x += (r() - 0.55) * 70; y += 40 + r() * 50; BOLT.push([x, y]); } }
  BIRDS = []; for (let i = 0; i < 11; i++) BIRDS.push({ st: 46.9 + i * 0.13, dx: (r() - 0.5) * 500, ox: (r() - 0.5) * 160, s: 16 + r() * 16, ph: r() * 6 });
  layoutText();
}

// ---------- cenas ----------
function s1(c, t) {
  c.save(); cam(c, 1 + 0.05 * sstep(t / 6.6), W / 2, 1350); sky(c, t);
  const fp = prog(t, 2.3, 4.4);
  if (fp > 0 && fp < 1) {
    const x0 = 860, y0 = 230, x1 = 560, y1 = 640, k = eout(fp), hx = lerp(x0, x1, k), hy = lerp(y0, y1, k);
    const tx = lerp(x0, hx, 0.45), ty = lerp(y0, hy, 0.45), g = c.createLinearGradient(tx, ty, hx, hy);
    g.addColorStop(0, GOLDL(0)); g.addColorStop(1, GOLDL(0.9 * (1 - fp)));
    c.strokeStyle = g; c.lineWidth = 2.5; c.beginPath(); c.moveTo(tx, ty); c.lineTo(hx, hy); c.stroke();
    glowAt(c, hx, hy, 40, 0.8 * (1 - fp));
  }
  c.drawImage(HL1.c, 0, 0);
  figBack(c, W / 2, 1480, 360, { t, lit: 0 });
  c.restore();
}
function s2(c, t) {
  const op = sstep(prog(t, 6.6, 13.4));
  c.save(); cam(c, 1.02 + 0.06 * op, W / 2, 980); sky(c, t, { stars: 0.9 });
  const cx = W / 2, cy = 1000;
  glowAt(c, cx, cy, 260 + op * 420, 0.4 + 0.5 * op);
  rays(c, cx, cy, 28, t * 0.03, 700 + op * 500, 0.1 + 0.2 * op, 0.03);
  cloudRings(c, cx, cy, 1, op, t);
  glowAt(c, cx, cy, 120 + op * 100, 0.5 * op);
  c.drawImage(HL2.c, 0, 0);
  c.restore();
}
function beam(c, x0, y0, x1, y1, a, t) {
  if (y1 <= y0 + 2) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const dx = x1 - x0, dy = y1 - y0, len = Math.hypot(dx, dy), nx = -dy / len, ny = dx / len, w0 = 34, w1 = 70;
  const g = c.createLinearGradient(x0, y0, x1, y1);
  g.addColorStop(0, `rgba(255,224,160,${a})`); g.addColorStop(1, `rgba(236,180,90,${a * 0.75})`);
  c.fillStyle = g; c.filter = 'blur(10px)';
  c.beginPath(); c.moveTo(x0 + nx * w0, y0 + ny * w0); c.lineTo(x1 + nx * w1, y1 + ny * w1); c.lineTo(x1 - nx * w1, y1 - ny * w1); c.lineTo(x0 - nx * w0, y0 - ny * w0); c.fill();
  c.filter = 'none'; c.fillStyle = `rgba(255,246,220,${a})`;
  c.beginPath(); c.moveTo(x0 + nx * 6, y0 + ny * 6); c.lineTo(x1 + nx * 12, y1 + ny * 12); c.lineTo(x1 - nx * 12, y1 - ny * 12); c.lineTo(x0 - nx * 6, y0 - ny * 6); c.fill();
  for (let i = 0; i < 46; i++) {
    const q = (i * 0.137 + t * 0.22) % 1, off = Math.sin(i * 12.9) * 0.8;
    const px = lerp(x0, x1, q) + nx * off * lerp(w0, w1, q), py = lerp(y0, y1, q) + ny * off * lerp(w0, w1, q);
    c.fillStyle = `rgba(255,236,190,${0.8 * Math.sin(q * Math.PI)})`; c.beginPath(); c.arc(px, py, 1.5 + (i % 3), 0, 7); c.fill();
  }
  c.restore();
}
function s3(c, t) {
  const lit = eout(prog(t, 22.6, 23.3));
  c.save(); cam(c, 1 + 0.12 * sstep(prog(t, 13.4, 24.5)), W / 2, 1260);
  sky(c, t, { warm: lit * 0.7, wy: 1380 });
  cloudRings(c, W / 2, 170, 0.42, 1, t); glowAt(c, W / 2, 190, 320, 0.75);
  c.drawImage(HL1.c, 0, 0);
  const fx = W / 2, fy = 1480, fh = 380, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, fh * 1.1 * lit, 0.55 * lit);
  figBack(c, fx, fy, fh, { t, lit });
  const bp = sstep(prog(t, 13.8, 22.6)), yTop = 200;
  const ex = lerp(W / 2, lp.x, bp), ey = lerp(yTop, lp.y, bp);
  beam(c, W / 2, yTop, ex, ey, 0.42 * (1 - 0.55 * lit), t);
  if (bp > 0 && lit < 1) glowAt(c, ex, ey, 110, 0.9 * (1 - lit));
  glowAt(c, lp.x, lp.y, 60, 0.9 * lit);
  c.restore();
  if (t > 22.6) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,226,170,${0.6 * Math.exp(-(t - 22.6) * 2.5)})`; c.fillRect(0, 0, W, H); c.restore(); }
}
function s4(c, t) {
  c.save(); cam(c, 1.1 + 0.06 * prog(t, 24.5, 30.5), W / 2, 1320);
  sky(c, t, { warm: 0.65, wy: 1450 });
  c.drawImage(HL1.c, 0, 0);
  const R = eout(prog(t, 24.4, 29.8)) * 820;
  groundGlow(c, W / 2, 1485, R, 0.35);
  const fx = W / 2, fy = 1480, fh = 380, lp = backLantern(fx, fy, fh, t);
  for (const f of FL1) if (f.y < fy) flower(c, f, clamp((R - f.dist) / 170), 0.4);
  glowAt(c, lp.x, lp.y, fh * 1.1, 0.55);
  figBack(c, fx, fy, fh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 60, 0.9);
  for (const f of FL1) if (f.y >= fy) flower(c, f, clamp((R - f.dist) / 170), 0.4);
  c.restore();
}
function s5(c, t) {
  const p = eout(prog(t, 29.9, 32.0));
  c.save(); cam(c, 1 + 0.05 * prog(t, 29.6, 33), W / 2, 1060); sky(c, t, { stars: 0.8, warm: 0.35 * p, wy: 1060 });
  rays(c, W / 2, 1060, 26, t * 0.05, 850, 0.2 * p, 0.035);
  glowAt(c, W / 2, 1060, 520, 0.28 * p);
  drawCrown(c, CR1, p, 1, 3.2);
  c.drawImage(HL2.c, 0, 0);
  c.restore();
}
function flick(d) { if (d < 0 || d > 0.8) return 0; if (d < 0.07) return 1; if (d < 0.14) return 0.25; if (d < 0.24) return 0.95; return Math.max(0, 1 - (d - 0.24) / 0.5); }
function s6(c, t) {
  const fl = flick(t - 34.75), sh = fl * 7;
  c.save(); cam(c, 1.03 + 0.04 * prog(t, 32.4, 36), W / 2, 1300, Math.sin(t * 90) * sh, Math.cos(t * 77) * sh);
  sky(c, t, { stars: 0.6 });
  if (fl > 0) {
    c.fillStyle = `rgba(255,236,200,${0.22 * fl})`; c.fillRect(0, 0, W, H);
    c.save(); c.lineJoin = 'round'; c.lineCap = 'round';
    c.strokeStyle = GOLD(0.9 * fl); c.lineWidth = 7; c.shadowColor = GOLD(1); c.shadowBlur = 40;
    c.beginPath(); BOLT.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1])); c.stroke();
    c.shadowBlur = 0; c.strokeStyle = `rgba(255,250,235,${fl})`; c.lineWidth = 2.5; c.stroke();
    c.restore();
    glowAt(c, BOLT[0][0], BOLT[0][1] + 300, 500, 0.35 * fl);
  }
  c.drawImage(MB.c, 0, 0); c.drawImage(MF.c, 0, 0); c.drawImage(HLM.c, 0, 0);
  c.restore();
}
function s7(c, t) {
  const p = sstep(prog(t, 35.6, 39.6)), sy = lerp(1320, 930, eout(prog(t, 35.4, 39.2))), sx = 790;
  c.save(); cam(c, 1.02 + 0.05 * p, W / 2, 1200);
  sky(c, t, { warm: 0.4 + 0.6 * p, wx: sx, wy: sy + 100, wr: 1200, stars: 0.5 * (1 - p) });
  rays(c, sx, sy, 30, t * 0.06, 1500, 0.18 + 0.32 * p, 0.04);
  glowAt(c, sx, sy, 460, 0.6);
  const g = c.createRadialGradient(sx, sy, 0, sx, sy, 105);
  g.addColorStop(0, '#fff3d6'); g.addColorStop(0.7, '#f3c875'); g.addColorStop(1, '#d99a42');
  c.fillStyle = g; c.beginPath(); c.arc(sx, sy, 105, 0, 7); c.fill();
  c.strokeStyle = INK(0.9); c.lineWidth = 2; c.stroke();
  c.drawImage(MB.c, 0, 0); c.drawImage(MF.c, 0, 0); c.drawImage(HLM.c, 0, 0);
  c.restore();
}
function s8(c, t) {
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 39, 43.4), W / 2, 1200); sky(c, t, { stars: 0.35 });
  const px = W / 2, py = 660, len = 0.3 + (t - 39.0) * 0.1;
  c.lineCap = 'round';
  for (const s of TR) { c.strokeStyle = s.g ? GOLD(s.a + 0.15) : INK(s.a); c.lineWidth = s.w; c.beginPath(); c.arc(px, py, s.r, s.th, s.th + len); c.stroke(); }
  star4(c, px, py, 12, 0.9, GOLDL); glowAt(c, px, py, 80, 0.4);
  c.drawImage(HL3.c, 0, 0);
  const gx = W * 0.66, gy = HL3.ridge(gx) + 10, gh = 240, lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, gh * 1.2, 0.5);
  figBack(c, gx, gy, gh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 40, 0.9);
  c.restore();
}
function lightPath(c, hy, t) {
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, hy, 0, H);
  g.addColorStop(0, 'rgba(255,214,140,0.45)'); g.addColorStop(1, 'rgba(236,170,80,0.12)');
  c.fillStyle = g; c.beginPath(); c.moveTo(W / 2 - 10, hy); c.lineTo(W / 2 + 10, hy); c.lineTo(W / 2 + 330, H + 20); c.lineTo(W / 2 - 330, H + 20); c.fill();
  for (let i = 0; i < 26; i++) {
    const q = ((i / 26) + t * 0.06) % 1, k = Math.pow(q, 2.2), y = lerp(hy, H, k);
    for (const sd of [-1, 1]) { const x = W / 2 + sd * lerp(10, 330, k) * 0.92; c.fillStyle = `rgba(255,236,190,${0.7 * q})`; c.beginPath(); c.arc(x, y, 1 + 4 * k, 0, 7); c.fill(); }
  }
  c.restore();
  c.strokeStyle = INK(0.6); c.lineWidth = 1.5;
  c.beginPath(); c.moveTo(W / 2 - 10, hy); c.lineTo(W / 2 - 330, H + 20); c.moveTo(W / 2 + 10, hy); c.lineTo(W / 2 + 330, H + 20); c.stroke();
}
function s9(c, t) {
  const p = prog(t, 42.6, 47.2);
  c.save(); cam(c, 1.0 + 0.05 * p, W / 2, 1200);
  sky(c, t, { warm: 0.75, wy: 1130, wr: 950, stars: 0.6 });
  const cy = HL4.ridge(W / 2) + 4;
  rays(c, W / 2, cy - 90, 32, t * 0.04, 1200, 0.25, 0.035); glowAt(c, W / 2, cy - 80, 420, 0.55);
  c.drawImage(HL4.c, 0, 0);
  lightPath(c, cy, t);
  city(c, W / 2, cy, 330, 1);
  const bob = Math.abs(Math.sin(t * 4.2)) * 8, fh = lerp(600, 540, p), fx = W / 2 - 20, fy = lerp(1770, 1700, p) - bob;
  const lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, fh * 0.8, 0.5);
  figBack(c, fx, fy, fh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 60, 0.9);
  c.restore();
}
function s10(c, t) {
  const p = prog(t, 46.4, 49.5);
  c.save(); cam(c, 1.0 + 0.04 * p, W / 2, 1400);
  sky(c, t, { warm: 0.35 + 0.35 * p, wy: 1500, stars: 0.7 });
  c.drawImage(HL5.c, 0, 0);
  c.strokeStyle = INK(0.12); c.lineWidth = 1.5;
  for (let i = 0; i < 32; i++) { const x = ((i * 137 + t * 900) % 1700) - 350, y = 560 + (i * 53) % 1150, l = 90 + (i % 5) * 40; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + l / 2, y - 6, x + l, y); c.stroke(); }
  const fx = W * 0.44, fy = 1935, fh = 1000, flame = 1 + 0.9 * eout(prog(t, 47.4, 48.6)), lp = backLantern(fx, fy, fh, t, 1);
  glowAt(c, lp.x, lp.y, fh * 0.5 * flame, 0.55);
  figBack(c, fx, fy, fh, { t, lit: 1, wind: 1, flame });
  glowAt(c, lp.x, lp.y, 90 * flame, 0.9);
  for (const b of BIRDS) {
    const q = prog(t, b.st, b.st + 2.6); if (q <= 0) continue;
    const bx = lp.x + b.ox + b.dx * eout(q), by = lp.y - 40 - 1500 * ein(q * 0.9 + 0.1) - q * 200;
    bird(c, bx, by, b.s * (1 + q * 0.6), t * 13 + b.ph, 0.9 * (1 - ein(q)));
  }
  c.restore();
}
function s11(c, t) {
  const p = prog(t, 49.0, 54.4), b = prog(t, 49.3, 50.6);
  c.save(); cam(c, 1.14 - 0.12 * eout(p), W / 2, 1350);
  sky(c, t, { warm: 0.55 + 0.4 * p, wy: 1450, wr: 1250 });
  const fx = W / 2, fy = 1480, fh = 380, lp = backLantern(fx, fy, fh, t);
  rays(c, lp.x, lp.y, 36, t * 0.05, 1600, 0.3 * eout(b), 0.03);
  c.drawImage(HL1.c, 0, 0);
  const R = eout(prog(t, 49.3, 52.8)) * 1100;
  groundGlow(c, W / 2, 1485, R, 0.42);
  for (const f of FL2) if (f.y < fy) flower(c, f, clamp((R - f.dist) / 180), 1);
  glowAt(c, lp.x, lp.y, fh * (1.2 + 2.5 * Math.exp(-(t - 49.3) * 1.5) * (t > 49.3)), 0.6);
  figBack(c, fx, fy, fh, { t, lit: 1, flame: 1.3 });
  glowAt(c, lp.x, lp.y, 70, 1);
  for (const f of FL2) if (f.y >= fy) flower(c, f, clamp((R - f.dist) / 180), 1);
  c.restore();
}
function s12(c, t) {
  const raise = eout(prog(t, 54.4, 56.3));
  c.save(); cam(c, 1.08 - 0.08 * sstep(prog(t, 54.1, 63.5)), W / 2, 1150);
  const fx = W / 2, fy = 1960, fh = 900, lp = frontLantern(fx, fy, fh, raise, t);
  sky(c, t, { warm: 0.55 + 0.45 * raise, wx: lp.x, wy: lp.y, wr: 1300, stars: 0.5 });
  rays(c, lp.x, lp.y, 40, t * 0.05, 1800, 0.12 + 0.36 * raise, 0.03);
  glowAt(c, lp.x, lp.y, 950, 0.3 * raise);
  drawCrown(c, CR2, 1, 0.12 + 0.2 * eout(prog(t, 55.4, 57.5)), 2.6);
  c.drawImage(HL6.c, 0, 0);
  for (let i = 0; i < 70; i++) {
    const q = ((i * 0.071) + t * 0.07) % 1, x = (i * 151) % W + Math.sin(t + i) * 20, y = H - q * 1700;
    c.fillStyle = GOLDL(0.7 * Math.sin(q * Math.PI)); c.beginPath(); c.arc(x, y, 1.5 + (i % 3), 0, 7); c.fill();
  }
  glowAt(c, lp.x, lp.y, fh * 0.55, 0.6);
  figFront(c, fx, fy, fh, { t, raise, lit: 1 });
  glowAt(c, lp.x, lp.y, 90, 1);
  c.restore();
}

const SC = [
  { a: 0, b: 6.6, f: s1 },
  { a: 6.6, b: 13.4, f: s2, tr: 'fade', d: 1.4 },
  { a: 13.4, b: 24.5, f: s3, tr: 'fade', d: 1.4 },
  { a: 24.5, b: 30.0, f: s4, tr: 'fade', d: 1.2 },
  { a: 30.0, b: 32.6, f: s5, tr: 'flash', d: 0.8 },
  { a: 32.6, b: 35.7, f: s6, tr: 'fade', d: 0.6 },
  { a: 35.7, b: 39.4, f: s7, tr: 'flash', d: 0.6 },
  { a: 39.4, b: 43.0, f: s8, tr: 'fade', d: 0.9 },
  { a: 43.0, b: 46.7, f: s9, tr: 'fade', d: 0.8 },
  { a: 46.7, b: 49.2, f: s10, tr: 'fade', d: 0.6 },
  { a: 49.2, b: 54.1, f: s11, tr: 'flash', d: 0.6 },
  { a: 54.1, b: DUR + 1, f: s12, tr: 'flash', d: 0.8 },
];

// ---------- letra ----------
// [palavra, instante em s, dourada?]
const PH = [
  { s: 0.0, e: 6.4, L: [[['Deixe', 0.0], ['o', 0.8], ['Céu', 1.0, 1]], [['descer', 2.3]]] },
  { s: 7.0, e: 12.9, L: [[['Deixe', 7.0], ['o', 7.5], ['Céu', 8.0]], [['descer', 9.2, 1]]] },
  { s: 13.6, e: 16.7, L: [[['Deixe', 13.6], ['o', 14.0], ['Céu', 14.4, 1]], [['descer', 15.9]]] },
  { s: 16.9, e: 27.4, L: [[['Deixe', 16.9], ['o', 17.2], ['Céu', 17.6]], [['descer', 22.6, 1]]] },
  { s: 30.0, e: 35.6, L: [[['Teu', 30.0], ['é', 30.6], ['o', 31.2], ['reino', 31.6, 1]], [['Teu,', 32.7], ['é', 33.6], ['o', 34.3], ['poder', 34.8, 1]]] },
  { s: 35.8, e: 42.8, L: [[['Tua', 35.8], ['é', 37.2], ['a', 38.3], ['glória', 38.6, 1]], [['Pra', 39.5], ['sempre,', 40.0], ['amém', 41.0, 1]]] },
  { s: 43.0, e: 49.1, L: [[['Teu', 43.0], ['é', 43.7], ['o', 44.6], ['reino', 45.4, 1]], [['Teu,', 46.8], ['é', 47.4], ['o', 47.9], ['poder', 48.4, 1]]] },
  { s: 49.3, e: 54.0, L: [[['Tua', 49.3], ['é', 50.5], ['a', 51.6], ['glória', 52.0, 1]], [['Pra', 53.0], ['sempre,', 53.3], ['amém', 53.6, 1]]] },
  { s: 54.2, e: 59.4, L: [[['Teu', 54.2], ['é', 54.6], ['o', 55.0], ['reino', 55.5, 1]], [['Teu,', 56.3], ['o', 57.0], ['poder', 57.4, 1]]] },
  { s: 59.5, e: DUR + 1, L: [[['Tua', 59.5], ['é', 59.9], ['a', 60.2], ['glória', 60.5, 1]], [['Pra', 61.1], ['sempre,', 61.4], ['amém', 61.8, 1]]] },
];
let PHL = [];
function layoutText() {
  const c = MAIN.getContext('2d');
  PHL = PH.map(ph => {
    const n = ph.L.length;
    const lines = ph.L.map((ln, li) => {
      const items = ln.map(([w, t, g]) => { c.font = g ? `400 ${GS}px ${SCRIPT}` : `500 ${NS}px ${SERIF}`; return { w, t, g: !!g, wd: c.measureText(w).width }; });
      const total = items.reduce((s, it) => s + it.wd, 0) + SP * (items.length - 1);
      let x = W / 2 - total / 2;
      items.forEach(it => { it.x = x; x += it.wd + SP; it.y = n === 1 ? 500 : 430 + li * 140; });
      return items;
    });
    return { s: ph.s, e: ph.e, lines };
  });
}
function drawText(c, t) {
  for (const ph of PHL) {
    if (t < ph.s - 0.05 || t > ph.e) continue;
    const pa = 1 - sstep(prog(t, ph.e - 0.55, ph.e));
    let ghost = null;
    for (const ln of ph.lines) for (const it of ln) if (it.g && t >= it.t) ghost = it;
    if (ghost) {
      const ga = eout(prog(t, ghost.t, ghost.t + 0.9)) * pa;
      c.save(); c.font = `400 470px ${SCRIPT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      c.fillStyle = INK(0.075 * ga); c.fillText(ghost.w.replace(',', ''), W / 2 - 30 + (t - ghost.t) * 14, 560); c.restore();
    }
    for (const ln of ph.lines) for (const it of ln) {
      if (t < it.t) continue;
      const e = eout(prog(t, it.t, it.t + 0.45)), a = e * pa;
      if (a <= 0.002) continue;
      const bl = (1 - e) * 9 + (1 - pa) * 6, dy = (1 - e) * 14;
      c.save(); c.globalAlpha = a; if (bl > 0.3) c.filter = `blur(${bl.toFixed(1)}px)`;
      if (it.g) {
        c.font = `400 ${GS}px ${SCRIPT}`;
        const g = c.createLinearGradient(0, it.y - 95, 0, it.y + 25);
        g.addColorStop(0, '#FBE6AE'); g.addColorStop(0.55, '#E8B65C'); g.addColorStop(1, '#B98230');
        c.fillStyle = g; c.shadowColor = 'rgba(236,180,80,0.7)'; c.shadowBlur = 32; c.fillText(it.w, it.x, it.y + dy);
        c.shadowBlur = 0; c.fillText(it.w, it.x, it.y + dy);
        const sp = eout(prog(t, it.t + 0.15, it.t + 0.7));
        if (sp > 0) { c.filter = 'none'; star4(c, it.x + it.wd + 12, it.y - 84 + dy, 14 * sp * (0.85 + 0.15 * Math.sin(t * 5)), 0.95, GOLDL); }
      } else {
        c.font = `500 ${NS}px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 14;
        c.fillText(it.w, it.x, it.y + dy);
      }
      c.restore();
    }
  }
}

// ---------- composição ----------
const MAIN = document.getElementById('c');
const BUFA = mk(), BUFB = mk();
function drawScene(i, cv, t) {
  const c = cv.getContext('2d');
  c.save(); c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  SC[i].f(c, t); c.restore();
}
function render(t) {
  const c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  let i = SC.findIndex(s => t >= s.a && t < s.b); if (i < 0) i = SC.length - 1;
  let done = false;
  for (const j of [i, i + 1]) {
    if (j <= 0 || j >= SC.length) continue;
    const s = SC[j], ta = s.a - s.d / 2, tb = s.a + s.d / 2;
    if (t >= ta && t < tb) {
      const k = sstep(prog(t, ta, tb));
      drawScene(j - 1, BUFA, t); drawScene(j, BUFB, t);
      c.drawImage(BUFA, 0, 0); c.globalAlpha = k; c.drawImage(BUFB, 0, 0); c.globalAlpha = 1;
      if (s.tr === 'flash') { c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,228,175,${0.65 * Math.sin(Math.PI * k)})`; c.fillRect(0, 0, W, H); c.globalCompositeOperation = 'source-over'; }
      done = true; break;
    }
  }
  if (!done) drawScene(i, MAIN, t);
  overlays(c, t);
  drawText(c, t);
  const fa = Math.max(1 - prog(t, 0, 0.8), prog(t, DUR - 1.8, DUR));
  if (fa > 0) { c.fillStyle = `rgba(0,0,0,${fa})`; c.fillRect(0, 0, W, H); }
}

window.READY = (async () => {
  await document.fonts.load(`500 ${NS}px ${SERIF}`, 'Céu glória amém');
  await document.fonts.load(`400 ${GS}px ${SCRIPT}`, 'Céu glória amém');
  init(); return true;
})();
window.DUR = DUR;
window.frame = (t, q = 0.93) => { render(t); return MAIN.toDataURL('image/jpeg', q).split(',')[1]; };
window.still = t => { render(t); return MAIN.toDataURL('image/png').split(',')[1]; };

// ---------- capa ----------
function cover() {
  const t = 58.2, c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  drawScene(SC.length - 1, MAIN, t);
  overlays(c, t);
  // escurece o topo para o título respirar
  const g = c.createLinearGradient(0, 0, 0, 900);
  g.addColorStop(0, 'rgba(5,7,12,0.85)'); g.addColorStop(1, 'rgba(5,7,12,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 900);
  c.save(); c.textAlign = 'center';
  c.font = `400 520px ${SCRIPT}`; c.fillStyle = INK(0.07); c.textBaseline = 'middle'; c.fillText('Céu', W / 2 - 20, 450);
  c.textBaseline = 'alphabetic';
  c.font = `500 104px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 18;
  c.fillText('Deixe o', W / 2, 300);
  c.font = `400 300px ${SCRIPT}`;
  const gg = c.createLinearGradient(0, 330, 0, 560);
  gg.addColorStop(0, '#FCE9B4'); gg.addColorStop(0.55, '#E8B65C'); gg.addColorStop(1, '#B98230');
  c.fillStyle = gg; c.shadowColor = 'rgba(236,180,80,0.75)'; c.shadowBlur = 50; c.fillText('Céu', W / 2, 545);
  c.shadowBlur = 0; c.fillText('Céu', W / 2, 545);
  c.font = `500 104px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 18;
  c.fillText('descer', W / 2, 680);
  c.restore();
  star4(c, W / 2 + 205, 345, 24, 0.95, GOLDL);
  star4(c, W / 2 - 230, 600, 12, 0.7, GOLDL);
  c.strokeStyle = GOLD(0.7); c.lineWidth = 2;
  c.beginPath(); c.moveTo(W / 2 - 150, 735); c.lineTo(W / 2 - 22, 735); c.moveTo(W / 2 + 22, 735); c.lineTo(W / 2 + 150, 735); c.stroke();
  star4(c, W / 2, 735, 10, 0.9, GOLDL);
  return MAIN.toDataURL('image/png').split(',')[1];
}
window.cover = cover;
