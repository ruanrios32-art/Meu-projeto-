// Motor comum dos vídeos em traço de gravura com letra animada (9:16).
// Cada vídeo define `V` em <pasta>/video.js: { DUR, SC (cenas), PH (letra), init(), cover() }.
// Tudo é desenhado por código, de forma determinística: render(t) desenha o quadro do instante t.
'use strict';
const W = 1080, H = 1920;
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
  c.save(); c.translate(x, y); c.scale(h, h); const px = 1 / (h * (o.ps || 1));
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
  if (!o.noLantern) { c.translate(0.284, -0.445); c.rotate(-L.ang); lantern(c, 0.13, lit, fl, px); }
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
  c.save(); c.translate(x, y); c.scale(h, h); const px = 1 / (h * (o.ps || 1));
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
  const fg = c.createLinearGradient(0.04, -0.94, -0.03, -0.81), lt = o.light ?? (0.25 + 0.75 * raise);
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

// ---------- mar, fogo, chuva, figura de luz (compartilhados) ----------
function sea(c, t, y0, o = {}) {
  const amp = o.amp ?? 6, spd = o.spd ?? 1, N = o.n ?? 40, a0 = o.a ?? 1;
  c.fillStyle = o.fill ?? '#080b12'; c.fillRect(-60, y0 - 2, W + 120, H - y0 + 80);
  c.lineCap = 'round';
  for (let i = 0; i < N; i++) {
    const k = i / (N - 1), y = y0 + Math.pow(k, 1.8) * (H - y0 + 80), A = amp * (0.3 + 2.4 * k);
    c.strokeStyle = INK(lerp(0.5, 0.24, k) * a0); c.lineWidth = lerp(1, 2.3, k);
    c.beginPath();
    for (let X = -30; X <= W + 30; X += 10) {
      const yy = y + Math.sin(X * (0.012 - k * 0.006) + t * 1.3 * spd + i * 1.7) * A + Math.sin(X * 0.031 + t * 2.1 * spd + i) * A * 0.35;
      X < -20 ? c.moveTo(X, yy) : c.lineTo(X, yy);
    }
    c.stroke();
  }
  c.strokeStyle = INK(0.8 * a0); c.lineWidth = 1.8; c.beginPath(); c.moveTo(-20, y0); c.lineTo(W + 20, y0); c.stroke();
  if (o.glowX !== undefined && o.glowA > 0) {
    c.save(); c.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 28; i++) {
      const k = i / 27, y = y0 + 4 + Math.pow(k, 1.8) * (H - y0), wd = lerp(24, 300, k) * (o.glowW ?? 1), xo = Math.sin(t * 2 + i * 1.3) * 12 * k;
      c.strokeStyle = GOLDL(0.55 * (1 - k * 0.6) * o.glowA); c.lineWidth = 2 + 3 * k;
      c.beginPath(); c.moveTo(o.glowX - wd / 2 + xo, y); c.lineTo(o.glowX + wd / 2 + xo, y); c.stroke();
    }
    c.restore();
  }
}
function tongue(c, x, y, h, w, t, ph, a) {
  const s1 = Math.sin(t * 3.3 + ph) * 0.16, s2 = Math.sin(t * 5.1 + ph * 1.7) * 0.08;
  const tipX = x + h * (s1 + s2), tipY = y - h * (0.92 + 0.08 * Math.sin(t * 6 + ph));
  const p = new Path2D();
  p.moveTo(x - w, y);
  p.bezierCurveTo(x - w * 1.2, y - h * 0.35, x - w * 0.2 + h * s1 * 0.6, y - h * 0.55, tipX - h * s2 * 0.5, tipY + h * 0.18);
  p.quadraticCurveTo(tipX - h * s1 * 0.3, tipY + h * 0.05, tipX, tipY);
  p.bezierCurveTo(tipX + w * 0.3, tipY + h * 0.3, x + w * 0.9 + h * s1 * 0.4, y - h * 0.4, x + w, y);
  p.closePath();
  const g = c.createLinearGradient(0, y, 0, tipY);
  g.addColorStop(0, `rgba(220,118,46,${0.42 * a})`); g.addColorStop(0.7, `rgba(150,60,25,${0.15 * a})`); g.addColorStop(1, 'rgba(120,40,20,0)');
  c.fillStyle = g; c.fill(p);
  c.strokeStyle = `rgba(255,200,120,${0.9 * a})`; c.lineWidth = Math.max(1.1, h / 140); c.stroke(p);
  c.strokeStyle = `rgba(255,220,160,${0.4 * a})`; c.lineWidth = Math.max(0.8, h / 220);
  c.beginPath(); c.moveTo(x, y - h * 0.03); c.quadraticCurveTo(x + h * s1 * 0.5, y - h * 0.45, lerp(x, tipX, 0.85), lerp(y, tipY, 0.7)); c.stroke();
}
function flame(c, x, y, h, t, ph, a = 1) {
  const w = h * 0.13;
  tongue(c, x - w * 1.3, y, h * 0.62, w * 0.8, t, ph + 1.3, a * 0.85);
  tongue(c, x + w * 1.3, y, h * 0.55, w * 0.8, t, ph + 2.6, a * 0.85);
  tongue(c, x, y, h, w, t, ph, a);
}
function fireGlow(c, x, y, r, a) {
  if (a <= 0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, `rgba(230,120,50,${a})`); g.addColorStop(0.5, `rgba(160,60,30,${a * 0.4})`); g.addColorStop(1, 'rgba(120,40,20,0)');
  c.fillStyle = g; c.fillRect(x - r, y - r, 2 * r, 2 * r); c.restore();
}
function embers(c, t, x0, x1, yb, n, a = 1, rise = 1100) {
  for (let i = 0; i < n; i++) {
    const q = ((i * 0.137) + t * 0.18) % 1, x = lerp(x0, x1, (i * 0.618) % 1) + Math.sin(t * 2 + i) * 25, y = yb - q * rise;
    c.fillStyle = `rgba(255,${180 + (i % 3) * 25},110,${a * 0.85 * Math.sin(q * Math.PI)})`;
    c.beginPath(); c.arc(x, y, 1.5 + (i % 3), 0, 7); c.fill();
  }
}
function robePath() {
  const p = new Path2D();
  p.moveTo(-0.055, -0.835);
  p.bezierCurveTo(-0.12, -0.82, -0.17, -0.8, -0.19, -0.74);
  p.bezierCurveTo(-0.215, -0.55, -0.24, -0.25, -0.27, 0);
  p.bezierCurveTo(-0.1, 0.02, 0.1, 0.02, 0.27, 0);
  p.bezierCurveTo(0.24, -0.25, 0.215, -0.55, 0.19, -0.74);
  p.bezierCurveTo(0.17, -0.8, 0.12, -0.82, 0.055, -0.835);
  p.closePath(); return p;
}
function lightFigure(c, x, y, h, t, a = 1) {
  if (a <= 0) return;
  glowAt(c, x, y - h * 0.55, h * 0.95, 0.38 * a);
  c.save(); c.translate(x, y); c.scale(h, h); const px = 1 / h;
  const robe = robePath();
  const g = c.createLinearGradient(0, -0.9, 0, 0);
  g.addColorStop(0, `rgba(255,232,176,${0.5 * a})`); g.addColorStop(1, `rgba(236,180,90,${0.1 * a})`);
  c.fillStyle = g; c.fill(robe);
  c.save(); c.clip(robe); c.strokeStyle = GOLDL(0.32 * a); c.lineWidth = 1.2 * px;
  for (let i = 0; i <= 30; i++) { const u = i / 30, x0 = lerp(-0.3, 0.3, u); c.beginPath(); c.moveTo(x0 * 0.35, -0.84); c.quadraticCurveTo(x0 * 0.85, -0.45, x0, 0.02); c.stroke(); }
  c.restore();
  c.shadowColor = GOLD(a); c.shadowBlur = 22; c.strokeStyle = GOLDL(0.95 * a); c.lineWidth = 2.2 * px; c.stroke(robe);
  c.beginPath(); c.ellipse(0, -0.905, 0.056, 0.068, 0, 0, 7); c.fillStyle = `rgba(255,238,196,${0.55 * a})`; c.fill(); c.stroke();
  c.beginPath(); c.moveTo(-0.056, -0.92); c.quadraticCurveTo(-0.074, -0.85, -0.06, -0.8); c.moveTo(0.056, -0.92); c.quadraticCurveTo(0.074, -0.85, 0.06, -0.8); c.stroke();
  c.shadowBlur = 0;
  c.strokeStyle = GOLDL(0.45 * a); c.lineWidth = 1.5 * px; c.beginPath(); c.arc(0, -0.905, 0.11, 0, 7); c.stroke();
  c.strokeStyle = GOLDL(0.55 * a); c.beginPath(); c.moveTo(-0.2, -0.5); c.quadraticCurveTo(0, -0.47, 0.2, -0.5); c.stroke();
  c.restore();
}
function rain(c, t, a, ang = 0.28, n = 160) {
  c.strokeStyle = INK(0.2 * a); c.lineWidth = 1.2; c.beginPath();
  for (let i = 0; i < n; i++) {
    const L = 40 + (i % 5) * 18, x = ((i * 97.3 + t * 1500 * ang) % (W + 400)) - 200, y = ((i * 173.1 + t * 1500) % (H + 200)) - 100;
    c.moveTo(x, y); c.lineTo(x - ang * L, y - L);
  }
  c.stroke();
}
function coldTint(c, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(120,150,200,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

// ---------- camadas pré-montadas ----------
function engineInit() {
  const r = mulberry(7);
  for (let i = 0; i < 260; i++) STARS.push({ x: r() * W, y: r() * H * 0.78, s: r() * 1.5 + 0.4, big: r() < 0.035, p: r() * 6.28, f: 0.5 + r() * 2 });
  for (let i = 0; i < 80; i++) DUST.push({ x: r() * W, y: r() * H, s: r() * 2 + 0.6, v: 8 + r() * 25, p: r() * 6.28 });
  NOISE = mk(256, 256);
  const nc = NOISE.getContext('2d'), id = nc.createImageData(256, 256);
  for (let i = 0; i < id.data.length; i += 4) { const v = r() * 255; id.data[i] = id.data[i + 1] = id.data[i + 2] = v; id.data[i + 3] = 255; }
  nc.putImageData(id, 0, 0);
  SVGP = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  V.init();
  layoutText();
}

let PHL = [];
// Linha com tempo automático: palavras entre *asteriscos* ficam douradas.
// Os instantes de cada palavra são distribuídos pelas sílabas ao longo de `span` segundos.
function syl(w) { return Math.max(1, (w.toLowerCase().match(/[aeiouáéíóúâêôãõàü]+/g) || []).length); }
function line(t0, txt, span = 2.2) {
  const ws = txt.split(' ').filter(Boolean), wt = ws.map(w => syl(w.replace(/\*/g, '')));
  const tot = wt.reduce((a, b) => a + b, 0); let acc = 0;
  return ws.map((w, i) => { const t = t0 + span * acc / tot; acc += wt[i]; const g = /^\*.*\*[,.?!]*$/.test(w); return [w.replace(/\*/g, ''), +t.toFixed(2), g ? 1 : 0]; });
}
function layoutText() {
  const c = MAIN.getContext('2d');
  PHL = V.PH.map(ph => {
    const n = ph.L.length;
    const lines = ph.L.map((ln, li) => {
      const items = ln.map(([w, t, g]) => { c.font = g ? `400 ${GS}px ${SCRIPT}` : `500 ${NS}px ${SERIF}`; return { w, t, g: !!g, wd: c.measureText(w).width }; });
      const total = items.reduce((s, it) => s + it.wd, 0) + SP * (items.length - 1);
      const sc = Math.min(1, 960 / total);
      let x = W / 2 - total * sc / 2;
      items.forEach(it => { it.sc = sc; it.x = x; x += (it.wd + SP) * sc; it.y = n === 1 ? 500 : 430 + li * 140; });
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
      c.fillStyle = INK(0.075 * ga); c.fillText(ghost.w.replace(/[,.?!]/g, ''), W / 2 - 30 + (t - ghost.t) * 14, 560); c.restore();
    }
    for (const ln of ph.lines) for (const it of ln) {
      if (t < it.t) continue;
      const e = eout(prog(t, it.t, it.t + 0.45)), a = e * pa;
      if (a <= 0.002) continue;
      const bl = (1 - e) * 9 + (1 - pa) * 6, dy = (1 - e) * 14;
      c.save(); c.globalAlpha = a; if (bl > 0.3) c.filter = `blur(${bl.toFixed(1)}px)`;
      if (it.g) {
        c.font = `400 ${GS * it.sc}px ${SCRIPT}`;
        const g = c.createLinearGradient(0, it.y - 95, 0, it.y + 25);
        g.addColorStop(0, '#FBE6AE'); g.addColorStop(0.55, '#E8B65C'); g.addColorStop(1, '#B98230');
        c.fillStyle = g; c.shadowColor = 'rgba(236,180,80,0.7)'; c.shadowBlur = 32; c.fillText(it.w, it.x, it.y + dy);
        c.shadowBlur = 0; c.fillText(it.w, it.x, it.y + dy);
        const sp = eout(prog(t, it.t + 0.15, it.t + 0.7));
        if (sp > 0) { c.filter = 'none'; star4(c, it.x + it.wd * it.sc + 12, it.y - 84 * it.sc + dy, 14 * sp * (0.85 + 0.15 * Math.sin(t * 5)), 0.95, GOLDL); }
      } else {
        c.font = `500 ${NS * it.sc}px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.65)'; c.shadowBlur = 14;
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
  V.SC[i].f(c, t); c.restore();
}
function render(t) {
  const c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  let i = V.SC.findIndex(s => t >= s.a && t < s.b); if (i < 0) i = V.SC.length - 1;
  let done = false;
  for (const j of [i, i + 1]) {
    if (j <= 0 || j >= V.SC.length) continue;
    const s = V.SC[j], ta = s.a - s.d / 2, tb = s.a + s.d / 2;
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
  const fa = Math.max(1 - prog(t, 0, 0.8), prog(t, V.DUR - 1.8, V.DUR));
  if (fa > 0) { c.fillStyle = `rgba(0,0,0,${fa})`; c.fillRect(0, 0, W, H); }
}

window.READY = (async () => {
  await document.fonts.load(`500 ${NS}px ${SERIF}`, 'Céu glória amém');
  await document.fonts.load(`400 ${GS}px ${SCRIPT}`, 'Céu glória amém');
  engineInit(); return true;
})();
window.frame = (t, q = 0.93) => { render(t); return MAIN.toDataURL('image/jpeg', q).split(',')[1]; };
window.still = t => { render(t); return MAIN.toDataURL('image/png').split(',')[1]; };

window.getDur = () => V.DUR;
window.cover = () => V.cover();

// ---------- foto de perfil da série (quadrado 1080×1080, recortar y 420–1500) ----------
window.profile = () => {
  const c = MAIN.getContext('2d'), t = 2.0, cx = W / 2, cy = 960;
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  const fx = 435, fy = 2060, fh = 1100, L = frontLantern(fx, fy, fh, 1, t);
  sky(c, t, { warm: 1, wx: L.x, wy: L.y, wr: 1000, stars: 0.8 });
  rays(c, L.x, L.y, 36, 0.2, 1300, 0.42, 0.035);
  glowAt(c, L.x, L.y, 700, 0.4);
  glowAt(c, L.x, L.y, fh * 0.5, 0.6);
  figFront(c, fx, fy, fh, { t, raise: 1, lit: 1 });
  glowAt(c, L.x, L.y, 90, 1);
  for (const d of DUST) { if (Math.abs(d.y - cy) > 540) continue; c.fillStyle = GOLDL(0.35); c.beginPath(); c.arc(d.x, d.y, d.s, 0, 7); c.fill(); }
  const v = c.createRadialGradient(cx, cy, 380, cx, cy, 640);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)');
  c.fillStyle = v; c.fillRect(0, cy - 540, W, 1080);
  c.strokeStyle = GOLD(0.85); c.lineWidth = 4; c.beginPath(); c.arc(cx, cy, 512, 0, 7); c.stroke();
  c.strokeStyle = GOLD(0.35); c.lineWidth = 1.5; c.beginPath(); c.arc(cx, cy, 496, 0, 7); c.stroke();
  for (const a of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) star4(c, cx + Math.cos(a) * 512, cy + Math.sin(a) * 512, 14, 0.95, GOLDL);
  return MAIN.toDataURL('image/png').split(',')[1];
};
