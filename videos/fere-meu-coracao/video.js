// "Fere meu coração" — roteiro, cenas e letra. Usa o motor em ../engine/lib.js.
// Terceiro vídeo da série da moça do lampião: deserto (fome e sede) → clamor → "até que o Senhor venha" → altar.
'use strict';
const DUR = 85;
let DES, DES2, CRK, ALT, HLf, MTNf, TRF;

// ---------- elementos novos ----------
function tree(x, c, x0, y0, len, ang, d, r) {
  const x1 = x0 + Math.cos(ang) * len, y1 = y0 + Math.sin(ang) * len;
  x.strokeStyle = INK(0.85); x.lineWidth = Math.max(1, d * 1.6); x.lineCap = 'round';
  x.beginPath(); x.moveTo(x0, y0); x.quadraticCurveTo((x0 + x1) / 2 + (r() - 0.5) * len * 0.2, (y0 + y1) / 2, x1, y1); x.stroke();
  if (d > 1) for (let k = 0; k < 2 + (r() < 0.3 ? 1 : 0); k++) tree(x, c, x1, y1, len * (0.62 + r() * 0.15), ang + (r() - 0.5) * 1.1 + (k ? 0.35 : -0.35), d - 1, r);
}
function desertLayer(seed, hy, o = {}) {
  const cv = mk(), x = cv.getContext('2d'), r = mulberry(seed);
  const ridge = X => hy + Math.sin(X * 0.0032 + seed) * 26 + Math.sin(X * 0.009 + seed * 2) * 10;
  // dunas ao fundo
  x.fillStyle = '#0b0c11'; x.beginPath(); x.moveTo(-20, H);
  for (let X = -20; X <= W + 20; X += 10) x.lineTo(X, ridge(X)); x.lineTo(W + 20, H); x.fill();
  x.save(); x.beginPath(); x.moveTo(-20, H); for (let X = -20; X <= W + 20; X += 10) x.lineTo(X, ridge(X)); x.lineTo(W + 20, H); x.clip();
  for (let i = 1; i < 30; i++) {
    const k = i / 29, yoff = Math.pow(k, 1.8) * (H - hy + 60);
    x.strokeStyle = INK(lerp(0.42, 0.16, k)); x.lineWidth = lerp(1.1, 2, k); x.beginPath();
    for (let X = -20; X <= W + 20; X += 10) { const y = ridge(X) + yoff + Math.sin(X * (0.006 + 0.004 * (i % 3)) + i * 1.3) * 18 * k; X < -10 ? x.moveTo(X, y) : x.lineTo(X, y); }
    x.stroke();
  }
  if (o.cracks) {
    x.lineWidth = 1.3;
    for (let i = 0; i < 140; i++) {
      let px = r() * W, py = lerp(hy + 30, H, Math.pow(r(), 0.7)); const k = (py - hy) / (H - hy);
      x.strokeStyle = INK(0.18 + 0.3 * k); x.beginPath(); x.moveTo(px, py);
      for (let s = 0; s < 4 + r() * 4; s++) { px += (r() - 0.5) * 90 * k; py += (r() - 0.5) * 26 * k; x.lineTo(px, py); }
      x.stroke();
    }
  }
  x.restore();
  x.strokeStyle = INK(0.85); x.lineWidth = 2; x.beginPath(); for (let X = -20; X <= W + 20; X += 10) X < -10 ? x.moveTo(X, ridge(X)) : x.lineTo(X, ridge(X)); x.stroke();
  for (let i = 0; i < 14; i++) { const X = r() * W, y = ridge(X); x.strokeStyle = INK(0.5); x.lineWidth = 1.2; for (let k = 0; k < 4; k++) { x.beginPath(); x.moveTo(X, y); x.lineTo(X + (k - 1.5) * 6, y - 10 - r() * 10); x.stroke(); } }
  if (o.tree) tree(x, null, o.tree[0], ridge(o.tree[0]) + 4, 120, -Math.PI / 2 - 0.1, 6, mulberry(seed + 9));
  return { c: cv, ridge };
}
function altarLayer(cx, by) {
  const cv = mk(), x = cv.getContext('2d'), r = mulberry(91);
  const rows = [{ n: 4, w: 420, h: 70 }, { n: 4, w: 390, h: 66 }, { n: 3, w: 360, h: 62 }, { n: 3, w: 330, h: 58 }];
  let y = by;
  for (const R of rows) {
    const sw = R.w / R.n;
    for (let k = 0; k < R.n; k++) {
      const x0 = cx - R.w / 2 + k * sw + (r() - 0.5) * 6, w = sw - 6 + (r() - 0.5) * 8, h = R.h - 6, yy = y - R.h;
      const p = new Path2D(); p.roundRect(x0, yy + 3, w, h, 14 + r() * 8);
      x.fillStyle = '#0d1018'; x.fill(p);
      x.save(); x.clip(p); x.strokeStyle = INK(0.22); x.lineWidth = 1.2;
      for (let l = yy + h * 0.35; l < yy + h; l += 7) { x.beginPath(); x.moveTo(x0, l); x.lineTo(x0 + w, l + (r() - 0.5) * 3); x.stroke(); }
      x.restore();
      x.strokeStyle = INK(0.85); x.lineWidth = 2; x.stroke(p);
    }
    y -= R.h;
  }
  const slab = new Path2D(); slab.roundRect(cx - 220, y - 34, 440, 40, 10);
  x.fillStyle = '#0f121b'; x.fill(slab); x.strokeStyle = INK(0.9); x.lineWidth = 2.2; x.stroke(slab);
  x.strokeStyle = INK(0.3); x.lineWidth = 1.2; for (let l = y - 26; l < y + 4; l += 7) { x.beginPath(); x.moveTo(cx - 215, l); x.lineTo(cx + 215, l); x.stroke(); }
  return { c: cv, top: y - 34 };
}
function heartD(cx, cy, s) {
  const P = (a, b) => `${(cx + a * s).toFixed(1)} ${(cy + b * s).toFixed(1)}`;
  return `M${P(0, 0.36)} C${P(-0.06, 0.26)} ${P(-0.5, 0.02)} ${P(-0.5, -0.2)} C${P(-0.5, -0.5)} ${P(-0.1, -0.56)} ${P(0, -0.26)} C${P(0.1, -0.56)} ${P(0.5, -0.5)} ${P(0.5, -0.2)} C${P(0.5, 0.02)} ${P(0.06, 0.26)} ${P(0, 0.36)} Z`;
}
let HEART, HEART_L, WOUND, WOUND_L;
function lightDrop(c, x, y0, y1, p) {
  if (p <= 0 || p >= 1.6) return;
  if (p < 1) {
    const y = lerp(y0, y1, ein(p));
    c.fillStyle = GOLDL(0.95); c.beginPath(); c.moveTo(x, y - 18); c.quadraticCurveTo(x + 9, y, x, y + 8); c.quadraticCurveTo(x - 9, y, x, y - 18); c.fill();
    glowAt(c, x, y, 50, 0.7);
  } else {
    const q = p - 1;
    c.save(); c.strokeStyle = GOLDL(0.8 * (1 - q / 0.6)); c.lineWidth = 2.5;
    for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(x, y1, 30 + (q + k * 0.12) * 260, 8 + (q + k * 0.12) * 60, 0, 0, 7); c.stroke(); }
    c.restore(); glowAt(c, x, y1, 160, 0.6 * (1 - q / 0.6));
  }
}
function stream(c, t, hy, p, x0 = W / 2 + 40) {
  if (p <= 0) return;
  const yEnd = lerp(hy, H + 40, p), cxAt = y => x0 + Math.sin((y - hy) * 0.007) * 110 * ((y - hy) / (H - hy)) - (y - hy) * 0.05, wAt = y => lerp(5, 260, (y - hy) / (H - hy));
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, hy, 0, H); g.addColorStop(0, 'rgba(255,226,160,0.6)'); g.addColorStop(1, 'rgba(236,180,90,0.35)');
  c.fillStyle = g; c.beginPath();
  for (let y = hy; y <= yEnd; y += 8) c.lineTo(cxAt(y) - wAt(y) / 2, y);
  for (let y = yEnd; y >= hy; y -= 8) c.lineTo(cxAt(y) + wAt(y) / 2, y);
  c.fill();
  c.strokeStyle = 'rgba(255,246,220,0.75)'; c.lineWidth = 2;
  for (let i = 0; i < 40; i++) { const q = ((i * 0.13) + t * 0.12) % 1, y = lerp(hy, yEnd, Math.pow(q, 1.6)), w = wAt(y) * 0.6, xo = Math.sin(i * 7.1) * w * 0.4; c.beginPath(); c.moveTo(cxAt(y) + xo - w * 0.2, y); c.lineTo(cxAt(y) + xo + w * 0.2, y); c.stroke(); }
  c.restore();
  glowAt(c, cxAt(yEnd), yEnd, 120, 0.5);
}
function simpleBeam(c, x, y0, y1, a) {
  if (a <= 0 || y1 <= y0) return;
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, `rgba(255,228,170,${a})`); g.addColorStop(1, `rgba(236,180,90,${a * 0.6})`);
  c.fillStyle = g; c.filter = 'blur(10px)'; c.beginPath(); c.moveTo(x - 40, y0); c.lineTo(x + 40, y0); c.lineTo(x + 90, y1); c.lineTo(x - 90, y1); c.fill();
  c.filter = 'none'; c.fillStyle = `rgba(255,248,226,${a})`; c.beginPath(); c.moveTo(x - 6, y0); c.lineTo(x + 6, y0); c.lineTo(x + 14, y1); c.lineTo(x - 14, y1); c.fill();
  c.restore();
}

function videoInit() {
  DES = desertLayer(61, 1300, { tree: [820] });
  DES2 = desertLayer(62, 1250, { cracks: true });
  CRK = desertLayer(63, 1180, { cracks: true });
  HLf = hillsLayer(64, 1420, { amp: 2 });
  MTNf = mountainsLayer(65, 1650, [[-60, 250], [200, 520], [420, 760], [560, 900], [700, 760], [900, 520], [1140, 260]], 0.8);
  ALT = altarLayer(W / 2 + 120, 1560);
  { const r = mulberry(66); TRF = []; for (let i = 0; i < 240; i++) TRF.push({ r: 60 + Math.sqrt(r()) * 1400, th: r() * 6.28, a: 0.12 + r() * 0.4, w: 0.8 + r() * 1.6, g: r() < 0.12 }); }
  HEART = new Path2D(heartD(W / 2, 1330, 230)); HEART_L = pathLen(heartD(W / 2, 1330, 230));
  const wd = `M${W / 2 - 8} ${1330 - 0.26 * 230} L${W / 2 + 14} ${1330 - 20} L${W / 2 - 12} ${1330 + 10} L${W / 2 + 10} ${1330 + 40} L${W / 2 - 4} ${1330 + 0.36 * 230 - 6}`;
  WOUND = new Path2D(wd); WOUND_L = pathLen(wd);
}

// ---------- cenas ----------
// 1. Deserto, árvore seca: "Fere meu coração… de fome por Ti"
function r1(c, t) {
  c.save(); cam(c, 1 + 0.05 * prog(t, 0, 6.8), W / 2, 1350); sky(c, t, { stars: 0.9 });
  c.drawImage(DES.c, 0, 0);
  const fx = W / 2 - 140, fy = 1640, fh = 440, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, 140, 0.3);
  figBack(c, fx, fy - Math.abs(Math.sin(t * 3.4)) * 5, fh, { t, lit: 0.45, flame: 0.6 });
  c.restore();
}
// 2. Chão rachado, uma gota de luz: "de sede por Ti"
function r2(c, t) {
  c.save(); cam(c, 1.04 + 0.04 * prog(t, 6.4, 12.6), W / 2, 1400); sky(c, t, { stars: 0.8 });
  c.drawImage(DES2.c, 0, 0);
  const fx = W / 2 - 160, fy = 1700, fh = 520, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, 150, 0.3);
  figBack(c, fx, fy, fh, { t, lit: 0.45, flame: 0.6 });
  lightDrop(c, W / 2 + 170, 200, 1640, prog(t, 10.6, 11.6) + (t > 11.6 ? prog(t, 11.6, 12.4) * 0.6 : 0));
  c.restore();
}
// 3. Clamor: ela de frente ergue o lampião
function r3(c, t) {
  const raise = eout(prog(t, 12.6, 14.6)), sup = eout(prog(t, 16.8, 18.4));
  c.save(); cam(c, 1.0 + 0.05 * prog(t, 12.2, 19.8), W / 2, 1200);
  const fx = W / 2 - 30, fy = 1900, fh = 760, L = frontLantern(fx, fy, fh, raise, t);
  sky(c, t, { stars: 1, warm: 0.3 + 0.4 * sup, wx: L.x, wy: L.y });
  rays(c, L.x, L.y, 30, t * 0.04, 1400, 0.1 + 0.25 * sup, 0.03);
  c.drawImage(HLf.c, 0, 0);
  glowAt(c, L.x, L.y, fh * 0.5, 0.5);
  figFront(c, fx, fy, fh, { t, raise, lit: 1 });
  glowAt(c, L.x, L.y, 70, 0.9);
  c.restore();
}
// 4. "até que o Senhor venha": aurora no horizonte
function r4(c, t) {
  const v = eout(prog(t, 21.4, 23.8));
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 19.4, 24.8), W / 2, 1300);
  sky(c, t, { warm: 0.3 + 0.7 * v, wy: 1260, wr: 1100, stars: 0.9 - 0.5 * v });
  rays(c, W / 2 + 120, 1250, 34, t * 0.04, 1500, 0.08 + 0.3 * v, 0.03); glowAt(c, W / 2 + 120, 1250, 450, 0.2 + 0.5 * v);
  c.drawImage(DES.c, 0, 0);
  const fx = W / 2 - 80, fy = 1720, fh = 500, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, 140, 0.45);
  figBack(c, fx, fy, fh, { t, lit: 0.8 });
  c.restore();
}
// 5. Instrumental: o tempo passa (estrelas girando), ela vigia
function r5(c, t) {
  c.save(); cam(c, 1.0 + 0.03 * prog(t, 24, 29.5), W / 2, 1300); sky(c, t, { stars: 0.35 });
  const px = W / 2, py = 620, len = 0.3 + (t - 24) * 0.1; c.lineCap = 'round';
  for (const s of TRF) { c.strokeStyle = s.g ? GOLD(s.a + 0.15) : INK(s.a); c.lineWidth = s.w; c.beginPath(); c.arc(px, py, s.r, s.th, s.th + len); c.stroke(); }
  star4(c, px, py, 12, 0.9, GOLDL);
  c.drawImage(HLf.c, 0, 0);
  const gx = W * 0.4, gy = HLf.ridge(gx) + 8, gh = 230, lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, 130, 0.5); figBack(c, gx, gy, gh, { t, lit: 1 }); glowAt(c, lp.x, lp.y, 35, 0.9);
  c.restore();
}
// 6. O coração de luz, com a ferida
function r6(c, t) {
  const hp = eout(prog(t, 29.2, 31.2)), wp = eout(prog(t, 32.0, 32.8)), pulse = Math.max(0, Math.sin((t - 33.5) * 4)) * (t > 33.5 ? 1 : 0);
  c.save(); cam(c, 1.0 + 0.05 * prog(t, 28.6, 36.6), W / 2, 1200);
  sky(c, t, { warm: 0.5, wy: 1330, wr: 900, stars: 0.6 });
  figFront(c, W / 2, 2250, 1500, { t, raise: 0, lit: 1, light: 0.55 });
  const L = frontLantern(W / 2, 2250, 1500, 0, t); glowAt(c, L.x, L.y, 160, 0.6);
  glowAt(c, W / 2, 1320, 340, (0.25 + 0.25 * pulse) * hp);
  c.save(); c.lineCap = 'round'; c.lineJoin = 'round';
  c.setLineDash([HEART_L, HEART_L]); c.lineDashOffset = HEART_L * (1 - hp);
  c.strokeStyle = GOLD(0.95); c.lineWidth = 5; c.shadowColor = GOLD(1); c.shadowBlur = 30; c.stroke(HEART);
  c.shadowBlur = 0; c.strokeStyle = GOLDL(1); c.lineWidth = 2; c.stroke(HEART);
  if (wp > 0) { c.setLineDash([WOUND_L, WOUND_L]); c.lineDashOffset = WOUND_L * (1 - wp); c.strokeStyle = 'rgba(255,250,236,1)'; c.lineWidth = 4; c.shadowColor = GOLDL(1); c.shadowBlur = 25; c.stroke(WOUND); }
  c.restore();
  c.restore();
}
// 7. A nascente de luz chega até ela: "de sede por Ti"
function r7(c, t) {
  const sp = eout(prog(t, 38.4, 41.6));
  c.save(); cam(c, 1.0 + 0.05 * prog(t, 36, 43.8), W / 2, 1300);
  sky(c, t, { warm: 0.2 + 0.5 * sp, wy: 1180, wr: 900, stars: 0.8 });
  glowAt(c, W / 2 + 40, 1180, 300, 0.2 + 0.4 * sp);
  c.drawImage(CRK.c, 0, 0);
  stream(c, t, 1180, sp);
  const fx = W / 2 - 230, fy = 1820, fh = 560, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, 150, 0.45);
  figBack(c, fx, fy, fh, { t, lit: 0.6 + 0.4 * sp });
  c.restore();
}
// 8. No alto do monte, clamando
function r8(c, t) {
  const raise = eout(prog(t, 44.0, 45.8)), sup = eout(prog(t, 46.8, 48.4));
  c.save(); cam(c, 1.0 + 0.05 * prog(t, 43, 49.4), W / 2, 1100);
  const fx = 560, fy = MTNf.ry(560) + 6, fh = 240, L = frontLantern(fx, fy, fh, raise, t);
  sky(c, t, { stars: 1, warm: 0.2 + 0.5 * sup, wx: L.x, wy: L.y, wr: 900 });
  rays(c, L.x, L.y, 32, t * 0.05, 1200, 0.1 + 0.3 * sup, 0.03);
  c.drawImage(MTNf.c, 0, 0);
  glowAt(c, L.x, L.y, 200, 0.5); figFront(c, fx, fy, fh, { t, raise, lit: 1 }); glowAt(c, L.x, L.y, 30, 0.9);
  c.strokeStyle = INK(0.12); c.lineWidth = 1.5;
  for (let i = 0; i < 24; i++) { const x = ((i * 137 + t * 600) % 1600) - 300, y = 500 + (i * 61) % 1200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 110, y - 4); c.stroke(); }
  c.restore();
}
// 9–10. O céu começa a se abrir: "até que o Senhor venha"
function r9(c, t) {
  const op = sstep(prog(t, 49, 56)), v = eout(prog(t, 51, 53));
  c.save(); cam(c, 1.0 + 0.05 * prog(t, 48.6, 56.6), W / 2, 1100); sky(c, t, { stars: 0.8 });
  glowAt(c, W / 2, 800, 260 + 300 * v, 0.3 + 0.5 * v);
  rays(c, W / 2, 800, 28, t * 0.03, 1100, 0.08 + 0.2 * v, 0.03);
  cloudRings(c, W / 2, 800, 0.6, op * 0.6, t);
  c.drawImage(HLf.c, 0, 0);
  const gx = W / 2 - 40, gy = HLf.ridge(gx) + 40, gh = 330, lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, 130, 0.5); figBack(c, gx, gy, gh, { t, lit: 1 }); glowAt(c, lp.x, lp.y, 35, 0.9);
  c.restore();
}
function r10(c, t) {
  const bp = eout(prog(t, 57.6, 59.8));
  c.save(); cam(c, 1.06 + 0.04 * prog(t, 56, 60.2), W / 2, 1100); sky(c, t, { stars: 0.7, warm: 0.4 * bp, wy: 1400 });
  glowAt(c, W / 2, 800, 560, 0.85);
  rays(c, W / 2, 800, 30, t * 0.03, 1300, 0.3, 0.03);
  cloudRings(c, W / 2, 800, 0.6, 0.6 + 0.4 * bp, t);
  c.drawImage(HLf.c, 0, 0);
  const gx = W / 2 - 40, gy = HLf.ridge(gx) + 40, gh = 330, lp = backLantern(gx, gy, gh, t);
  simpleBeam(c, W / 2, 850, lerp(850, gy - gh * 0.6, bp), 0.4);
  glowAt(c, lp.x, lp.y, 130, 0.5); figBack(c, gx, gy, gh, { t, lit: 1 }); glowAt(c, lp.x, lp.y, 35, 0.9);
  c.restore();
}
// 11. "Eu vou clamar!": de frente, lampião no alto, raios fortes
function r11(c, t) {
  const raise = eout(prog(t, 59.8, 61.2));
  c.save(); cam(c, 1.06 - 0.05 * prog(t, 59.6, 63.6), W / 2, 1150);
  const fx = W / 2 - 80, fy = 1980, fh = 950, L = frontLantern(fx, fy, fh, raise, t);
  sky(c, t, { warm: 1, wx: L.x, wy: L.y, wr: 1200, stars: 0.5 });
  rays(c, L.x, L.y, 40, t * 0.06, 1800, 0.45, 0.034); glowAt(c, L.x, L.y, 800, 0.35);
  c.drawImage(HLf.c, 0, 0);
  glowAt(c, L.x, L.y, fh * 0.5, 0.6); figFront(c, fx, fy, fh, { t, raise, lit: 1 }); glowAt(c, L.x, L.y, 90, 1);
  c.restore();
}
// 12. Nascer do sol sobre o deserto
function r12(c, t) {
  const p = sstep(prog(t, 63, 67.4)), sy = lerp(1420, 1120, p);
  c.save(); cam(c, 1.0 + 0.04 * p, W / 2, 1300); sky(c, t, { warm: 0.6 + 0.4 * p, wy: sy, wr: 1300, stars: 0.4 * (1 - p) });
  rays(c, W / 2 + 60, sy, 36, t * 0.05, 1700, 0.2 + 0.3 * p, 0.035); glowAt(c, W / 2 + 60, sy, 500, 0.6);
  c.fillStyle = '#fff1cf'; c.beginPath(); c.arc(W / 2 + 60, sy, 100, 0, 7); c.fill();
  c.drawImage(DES.c, 0, 0);
  const fx = W / 2 - 160, fy = 1760, fh = 520, lp = backLantern(fx, fy, fh, t);
  figBack(c, fx, fy, fh, { t, lit: 1 }); glowAt(c, lp.x, lp.y, 50, 0.9);
  c.restore();
}
// 13. "Eu não vou descansar": caminhando pela noite
function r13(c, t) {
  const p = prog(t, 66.6, 71);
  c.save(); cam(c, 1.0 + 0.04 * p, W / 2, 1300); sky(c, t, { stars: 1, warm: 0.15 });
  const mx = lerp(260, 300, p); c.fillStyle = '#f3e9cf'; c.beginPath(); c.arc(mx, 760, 60, 0, 7); c.fill(); c.fillStyle = '#0f1522'; c.beginPath(); c.arc(mx + 24, 748, 56, 0, 7); c.fill(); glowAt(c, mx, 760, 180, 0.2);
  c.drawImage(DES2.c, 0, 0);
  c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = 'rgba(236,180,90,0.12)'; c.beginPath(); c.moveTo(W / 2 - 12, 1250); c.lineTo(W / 2 + 12, 1250); c.lineTo(W / 2 + 300, H + 20); c.lineTo(W / 2 - 300, H + 20); c.fill(); c.restore();
  const fx = W / 2, fy = lerp(1820, 1740, p), fh = lerp(620, 560, p), lp = backLantern(fx, fy, fh, t, 0.5);
  glowAt(c, lp.x, lp.y, 160, 0.5);
  figBack(c, fx, fy - Math.abs(Math.sin(t * 4.4)) * 7, fh, { t, lit: 1, wind: 0.5 });
  glowAt(c, lp.x, lp.y, 50, 0.9);
  c.restore();
}
// 14. A cidade de luz no horizonte
function r14(c, t) {
  const p = prog(t, 70.2, 74.4);
  c.save(); cam(c, 1.0 + 0.05 * p, W / 2, 1200); sky(c, t, { warm: 0.75, wy: 1180, wr: 950, stars: 0.6 });
  rays(c, W / 2, 1110, 32, t * 0.04, 1200, 0.25, 0.035); glowAt(c, W / 2, 1120, 420, 0.55);
  c.drawImage(DES.c, 0, 0);
  city(c, W / 2, DES.ridge(W / 2) + 4, 300, 1);
  const fx = W / 2 - 60, fy = lerp(1800, 1730, p), fh = lerp(560, 500, p), lp = backLantern(fx, fy, fh, t);
  figBack(c, fx, fy - Math.abs(Math.sin(t * 4.2)) * 7, fh, { t, lit: 1 }); glowAt(c, lp.x, lp.y, 55, 0.9);
  c.restore();
}
// 15. O altar: ela entrega o lampião, e o fogo sobe
function r15(c, t) {
  const tr = prog(t, 77.6, 79.4), ig = eout(prog(t, 79.4, 80.6)), fin = prog(t, 79.4, 85);
  c.save(); cam(c, 1.04 - 0.04 * sstep(prog(t, 74, 85)), W / 2, 1300);
  const ax = W / 2 + 120, top = ALT.top;
  sky(c, t, { warm: 0.4 + 0.6 * ig, wx: ax, wy: top - 200, wr: 1300, stars: 0.6 * (1 - ig) });
  rays(c, ax, top - 160, 40, t * 0.05, 1900, 0.1 + 0.4 * ig, 0.03);
  glowAt(c, ax, top - 220, 900, 0.4 * ig);
  c.drawImage(HLf.c, 0, 0);
  if (ig > 0) {
    simpleBeam(c, ax, -100, top - 10, 0.45 * ig);
    fireGlow(c, ax, top - 60, 500, 0.4 * ig);
  }
  c.drawImage(ALT.c, 0, 0);
  if (ig > 0) for (let k = 0; k < 9; k++) flame(c, ax - 170 + k * 42, top + 6, (150 + 90 * Math.sin(k * 1.9 + 1)) * ig * (1 + 0.25 * fin), t, k * 3.1, ig);
  if (ig > 0) embers(c, t, ax - 220, ax + 220, top, 60, ig, 1300);
  const fx = W / 2 - 260, fy = 1830, fh = 600, hand = backLantern(fx, fy, fh, t);
  figBack(c, fx, fy, fh, { t, lit: 1, noLantern: tr > 0 });
  if (tr > 0 && ig < 1) {
    const k = eout(tr), lx = lerp(hand.x, ax, k), ly = lerp(hand.y, top - 50, k) - Math.sin(k * Math.PI) * 220;
    c.save(); c.translate(lx, ly - 0.065 * fh); lantern(c, 0.13 * fh, 1, 1.3, 1); c.restore();
    glowAt(c, lx, ly, 220, 0.6 * (1 - ig)); glowAt(c, lx, ly, 50, 0.9 * (1 - ig));
  } else if (tr <= 0) glowAt(c, hand.x, hand.y, 60, 0.9);
  c.restore();
  if (t > 79.4) { c.save(); c.globalCompositeOperation = 'lighter'; c.fillStyle = `rgba(255,226,170,${0.55 * Math.exp(-(t - 79.4) * 2.2)})`; c.fillRect(0, 0, W, H); c.restore(); }
}

const SC = [
  { a: 0, b: 6.6, f: r1 },
  { a: 6.6, b: 12.4, f: r2, tr: 'fade', d: 1.0 },
  { a: 12.4, b: 19.6, f: r3, tr: 'fade', d: 1.0 },
  { a: 19.6, b: 24.5, f: r4, tr: 'fade', d: 1.0 },
  { a: 24.5, b: 29.0, f: r5, tr: 'fade', d: 1.2 },
  { a: 29.0, b: 36.2, f: r6, tr: 'fade', d: 1.0 },
  { a: 36.2, b: 43.5, f: r7, tr: 'fade', d: 1.2 },
  { a: 43.5, b: 49.0, f: r8, tr: 'fade', d: 1.0 },
  { a: 49.0, b: 56.3, f: r9, tr: 'fade', d: 1.0 },
  { a: 56.3, b: 60.0, f: r10, tr: 'fade', d: 0.8 },
  { a: 60.0, b: 63.4, f: r11, tr: 'flash', d: 0.8 },
  { a: 63.4, b: 67.0, f: r12, tr: 'fade', d: 0.8 },
  { a: 67.0, b: 70.6, f: r13, tr: 'fade', d: 0.8 },
  { a: 70.6, b: 74.0, f: r14, tr: 'fade', d: 0.8 },
  { a: 74.0, b: DUR + 1, f: r15, tr: 'fade', d: 1.0 },
];

// ---------- letra (tempos lidos da legenda do vídeo de referência) ----------
const PH = [
  { s: 0.0, e: 6.4, L: [line(0.0, 'Fere meu *coração*', 1.6), line(3.0, 'com uma *ferida*', 0.9), line(4.0, 'de *fome* por Ti', 1.2)] },
  { s: 7.0, e: 12.4, L: [line(7.0, 'Fere meu *coração*', 1.6), line(10.0, 'com uma ferida', 0.9), line(11.5, 'de *sede* por Ti', 0.8)] },
  { s: 12.5, e: 19.4, L: [line(12.5, 'Ensina-me a *clamar*', 1.8), line(17.0, 'e a *suplicar*', 1.2)] },
  { s: 20.0, e: 24.2, L: [line(20.0, 'até que o *Senhor*', 1.1), line(21.5, '*venha*', 0.4)] },
  { s: 29.0, e: 35.8, L: [line(29.0, 'Fere meu *coração*', 1.6), line(32.0, 'com uma *ferida*', 0.9), line(33.5, 'de *fome* por Ti', 1.2)] },
  { s: 36.5, e: 42.9, L: [line(36.5, 'Fere meu *coração*', 1.6), line(39.0, 'com uma ferida', 0.9), line(40.5, 'de *sede* por Ti', 1.2)] },
  { s: 44.0, e: 48.8, L: [line(44.0, 'Ensina-me a *clamar*', 1.8), line(47.0, 'e a *suplicar*', 1.0)] },
  { s: 49.0, e: 55.0, L: [line(49.0, 'até que o *Senhor*', 1.2), line(51.0, '*venha*', 0.4)] },
  { s: 56.5, e: 59.9, L: [line(56.5, 'até que o *Senhor*', 1.0), line(58.0, '*venha*', 0.4)] },
  { s: 60.0, e: 63.2, L: [line(60.0, 'Eu vou *clamar!*', 1.2)] },
  { s: 63.5, e: 66.9, L: [line(63.5, 'Até que o *Senhor*', 1.2), line(65.5, '*venha*', 0.4)] },
  { s: 67.0, e: 70.4, L: [line(67.0, 'Eu não vou *descansar*', 1.5)] },
  { s: 71.0, e: 73.9, L: [line(71.0, 'Até que o *Senhor*', 1.0), line(72.5, '*venha*', 0.4)] },
  { s: 74.0, e: DUR + 1, L: [line(74.0, 'Eu vou gastar a minha *vida*', 2.0), line(77.5, 'diante do teu *altar*', 1.6)] },
];

// ---------- capa ----------
function cover() {
  const t = 82, c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  drawScene(SC.length - 1, MAIN, t);
  overlays(c, t);
  const g = c.createLinearGradient(0, 0, 0, 900);
  g.addColorStop(0, 'rgba(5,7,12,0.85)'); g.addColorStop(1, 'rgba(5,7,12,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 900);
  c.save(); c.textAlign = 'center';
  c.font = `400 470px ${SCRIPT}`; c.fillStyle = INK(0.07); c.textBaseline = 'middle'; c.fillText('coração', W / 2, 450);
  c.textBaseline = 'alphabetic';
  c.font = `500 110px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 18;
  c.fillText('Fere meu', W / 2, 330);
  c.font = `400 230px ${SCRIPT}`;
  const gg = c.createLinearGradient(0, 380, 0, 580);
  gg.addColorStop(0, '#FCE9B4'); gg.addColorStop(0.55, '#E8B65C'); gg.addColorStop(1, '#B98230');
  c.fillStyle = gg; c.shadowColor = 'rgba(236,180,80,0.75)'; c.shadowBlur = 50; c.fillText('coração', W / 2, 560);
  c.shadowBlur = 0; c.fillText('coração', W / 2, 560);
  c.restore();
  star4(c, W / 2 + 330, 400, 24, 0.95, GOLDL);
  c.strokeStyle = GOLD(0.7); c.lineWidth = 2;
  c.beginPath(); c.moveTo(W / 2 - 150, 640); c.lineTo(W / 2 - 22, 640); c.moveTo(W / 2 + 22, 640); c.lineTo(W / 2 + 150, 640); c.stroke();
  star4(c, W / 2, 640, 10, 0.9, GOLDL);
  return MAIN.toDataURL('image/png').split(',')[1];
}

const V = { DUR, SC, PH, init: videoInit, cover };
