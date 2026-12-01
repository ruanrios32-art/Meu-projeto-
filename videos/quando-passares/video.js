// "Quando passares pelo fogo" — roteiro, cenas e letra. Usa o motor em ../engine/lib.js.
// Mesma identidade da série: a moça do lampião, traço de gravura, dourado.
'use strict';
const DUR = 93.5;
let HLa, HLb, HLc, MTN, FIRE1, FIRE2, FIRE3, FIRE4, TRAIL;

// ---------- elementos novos ----------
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
function makeFire(seed, n, x0, x1, y0, y1, h0, h1, skip) {
  const r = mulberry(seed), arr = [];
  while (arr.length < n) {
    const y = lerp(y0, y1, r()), x = lerp(x0, x1, r());
    if (skip && skip(x, y)) continue;
    arr.push({ x, y, h: lerp(h0, h1, (y - y0) / Math.max(1, y1 - y0)) * (0.7 + 0.6 * r()), ph: r() * 20, a: 0.7 + 0.3 * r() });
  }
  return arr.sort((a, b) => a.y - b.y);
}
function fire(c, t, list, a = 1, k = 1, filt) { for (const f of list) if (!filt || filt(f)) flame(c, f.x, f.y, f.h * k, t, f.ph, a * f.a); }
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
// A figura de luz (o Mestre): só contorno e brilho, sem rosto.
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
function wing(c, cx, cy, s, a, t, flip = 1) {
  if (a <= 0) return;
  c.save(); c.translate(cx, cy); c.scale(flip * s, s); const px = 1 / s; c.lineCap = 'round'; c.lineJoin = 'round';
  const rows = [{ n: 12, L: 0.8, from: 0.2, w: 0.055, a: 0.95 }, { n: 14, L: 0.48, from: 0.08, w: 0.05, a: 0.75 }, { n: 15, L: 0.26, from: 0.0, w: 0.04, a: 0.6 }];
  for (const R of rows) for (let k = 0; k < R.n; k++) {
    const q = lerp(R.from, 1, k / (R.n - 1));
    const bx = 2 * (1 - q) * q * 0.35 + q * q * 0.95, by = 2 * (1 - q) * q * (-0.45) + q * q * (-0.35);
    const ang = lerp(2.2, 1.05, q) + Math.sin(t * 1.2 + k) * 0.02, L = R.L * lerp(0.8, 1.15, q);
    const ex = bx + Math.cos(ang) * L, ey = by + Math.sin(ang) * L, nx = -Math.sin(ang) * R.w, ny = Math.cos(ang) * R.w;
    const f = new Path2D(); f.moveTo(bx, by);
    f.quadraticCurveTo((bx + ex) / 2 + nx, (by + ey) / 2 + ny, ex, ey); f.quadraticCurveTo((bx + ex) / 2 - nx, (by + ey) / 2 - ny, bx, by);
    c.fillStyle = 'rgba(16,15,14,0.88)'; c.fill(f);
    c.strokeStyle = GOLDL(R.a * a); c.lineWidth = 1.8 * px; c.stroke(f);
    c.strokeStyle = GOLD(0.4 * a); c.lineWidth = 1 * px; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
  }
  c.strokeStyle = GOLDL(a); c.lineWidth = 3 * px; c.beginPath(); c.moveTo(0, 0); c.quadraticCurveTo(0.35, -0.45, 0.95, -0.35); c.stroke();
  c.restore();
}
const HULL = new Path2D('M-0.62 -0.12 Q-0.5 0.12 -0.2 0.16 L0.25 0.16 Q0.55 0.1 0.66 -0.16 Q0.3 -0.06 0 -0.07 Q-0.35 -0.07 -0.62 -0.12 Z');
function boatLantern(x, y, s, tilt, t) {
  const L = backLantern(-0.05, 0.05, 0.75, t), cs = Math.cos(tilt), sn = Math.sin(tilt);
  return { x: x + s * (L.x * cs - L.y * sn), y: y + s * (L.x * sn + L.y * cs) };
}
function boat(c, x, y, s, tilt, t, o = {}) {
  c.save(); c.translate(x, y); c.rotate(tilt); c.scale(s, s); const px = 1 / s;
  figBack(c, -0.05, 0.05, 0.75, { t, lit: o.lit ?? 1, flame: o.flame ?? 1, ps: s });
  c.fillStyle = DARK; c.fill(HULL);
  c.save(); c.clip(HULL); c.strokeStyle = INK(0.45); c.lineWidth = 1.3 * px;
  for (let k = 0; k < 6; k++) { const yy = -0.07 + k * 0.042; c.beginPath(); c.moveTo(-0.7, yy - 0.04); c.quadraticCurveTo(0, yy + 0.04, 0.7, yy - 0.06); c.stroke(); }
  c.restore();
  c.strokeStyle = INK(0.95); c.lineWidth = 2.2 * px; c.lineJoin = 'round'; c.stroke(HULL);
  c.beginPath(); c.moveTo(-0.62, -0.12); c.quadraticCurveTo(0, -0.03, 0.66, -0.16); c.stroke();
  c.lineWidth = 2 * px; c.beginPath(); c.moveTo(-0.3, -0.12); c.lineTo(-0.72, 0.24); c.stroke();
  c.beginPath(); c.ellipse(-0.74, 0.26, 0.06, 0.02, -0.75, 0, 7); c.stroke();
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
function waterWall(c, t, s, hy) {
  const iT = [W / 2 + s * 30, hy - 30], iB = [W / 2 + s * 330, H + 30], oT = [s < 0 ? -40 : W + 40, 230], oB = [s < 0 ? -40 : W + 40, H + 30];
  const p = new Path2D(); p.moveTo(...iT); p.lineTo(...iB); p.lineTo(...oB); p.lineTo(...oT); p.closePath();
  const g = c.createLinearGradient(iT[0], 0, oT[0], 0); g.addColorStop(0, '#0c1424'); g.addColorStop(1, '#070a12');
  c.fillStyle = g; c.fill(p);
  c.save(); c.clip(p); c.lineCap = 'round';
  for (let i = 0; i <= 46; i++) {
    const u = i / 46, a = lerp(lerp(iT[0], oT[0], u), 0, 0), top = [lerp(iT[0], oT[0], u), lerp(iT[1], oT[1], u)], bot = [lerp(iB[0], oB[0], u), H + 30];
    c.strokeStyle = INK(lerp(0.42, 0.14, u)); c.lineWidth = lerp(1.2, 2, u); c.beginPath();
    for (let k = 0; k <= 30; k++) { const q = k / 30, x = lerp(top[0], bot[0], q) + Math.sin(q * 9 + t * 1.6 + i * 0.7) * 6 * (0.3 + u), y = lerp(top[1], bot[1], q); k ? c.lineTo(x, y) : c.moveTo(x, y); }
    c.stroke();
  }
  c.restore();
  c.strokeStyle = INK(0.9); c.lineWidth = 2.2;
  c.beginPath(); c.moveTo(...iT); for (let k = 1; k <= 30; k++) { const q = k / 30; c.lineTo(lerp(iT[0], iB[0], q) + Math.sin(q * 9 + t * 1.6) * 5, lerp(iT[1], iB[1], q)); } c.stroke();
  c.beginPath(); for (let k = 0; k <= 40; k++) { const q = k / 40, x = lerp(iT[0], oT[0], q), y = lerp(iT[1], oT[1], q) + Math.sin(q * 30 + t * 3) * 7; k ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke();
  c.strokeStyle = INK(0.5); c.lineWidth = 1.4;
  for (let k = 0; k < 14; k++) { const q = (k + 0.5) / 14, x = lerp(iT[0], oT[0], q), y = lerp(iT[1], oT[1], q); c.beginPath(); c.arc(x, y - 6, 8 + q * 10, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); }
}
function dryPath(c, hy, t) {
  c.save(); c.globalCompositeOperation = 'lighter';
  const g = c.createLinearGradient(0, hy, 0, H); g.addColorStop(0, 'rgba(255,214,140,0.4)'); g.addColorStop(1, 'rgba(236,170,80,0.1)');
  c.fillStyle = g; c.beginPath(); c.moveTo(W / 2 - 30, hy); c.lineTo(W / 2 + 30, hy); c.lineTo(W / 2 + 330, H + 30); c.lineTo(W / 2 - 330, H + 30); c.fill();
  c.restore();
  c.strokeStyle = INK(0.3); c.lineWidth = 1.3;
  for (let i = 1; i < 22; i++) { const k = Math.pow(i / 22, 1.8), y = lerp(hy, H, k), hw = lerp(30, 330, k); c.beginPath(); c.moveTo(W / 2 - hw, y); c.quadraticCurveTo(W / 2, y + 4, W / 2 + hw, y); c.stroke(); }
}
function footprints(c, x0, y0, x1, y1, n, a) {
  for (let i = 0; i < n; i++) {
    const q = i / n, x = lerp(x0, x1, q) + (i % 2 ? 9 : -9) * lerp(1, 0.4, q), y = lerp(y0, y1, q), s = lerp(14, 5, q);
    c.strokeStyle = INK(a * lerp(0.6, 0.2, q)); c.lineWidth = 1.4; c.beginPath(); c.ellipse(x, y, s * 0.45, s * 0.22, 0, 0, 7); c.stroke();
  }
}
function flick(d) { if (d < 0 || d > 0.8) return 0; if (d < 0.07) return 1; if (d < 0.14) return 0.25; if (d < 0.24) return 0.95; return Math.max(0, 1 - (d - 0.24) / 0.5); }
function coldTint(c, a) { if (a <= 0) return; c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = `rgba(120,150,200,${a})`; c.fillRect(0, 0, W, H); c.restore(); }

function videoInit() {
  HLa = hillsLayer(41, 1320); HLb = hillsLayer(42, 1450, { amp: 1.8 }); HLc = hillsLayer(43, 1240, { n: 40 });
  MTN = mountainsLayer(44, 1700, [[-60, 300], [180, 760], [380, 980], [560, 1240], [760, 1020], [930, 820], [1140, 420]], 0.8);
  FIRE1 = makeFire(51, 40, -60, W + 60, 1380, 1900, 120, 280, (x, y) => Math.abs(x - W / 2) < 150 + (y - 1380) * 0.35);
  FIRE2 = makeFire(52, 52, -60, W + 60, 1300, 1950, 100, 260, (x, y) => Math.hypot((x - W / 2) / 1.0, (y - 1560) * 2.2) < 330);
  FIRE3 = makeFire(53, 30, -60, W + 60, 1500, 1950, 110, 230);
  FIRE4 = makeFire(54, 40, -60, W + 60, 1250, 1500, 120, 280);
  TRAIL = [[540, 1650], [380, 1520], [640, 1380], [430, 1250], [600, 1130], [500, 1030], [560, 960]];
}

// ---------- cenas ----------
// 1. Águas: atravessando o rio
function q1(c, t) {
  c.save(); cam(c, 1 + 0.05 * prog(t, 0, 7.7), W / 2, 1300); sky(c, t, { warm: 0.35, wy: 1200 });
  rays(c, W / 2, 300, 22, t * 0.03, 1400, 0.1, 0.03); glowAt(c, W / 2, 250, 380, 0.3);
  sea(c, t, 1180, { amp: 4, n: 26, glowX: W / 2 + 120, glowA: 0.5 });
  const fx = W / 2, fy = 1760, fh = 620, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, fh * 0.7, 0.5);
  figBack(c, fx, fy + Math.sin(t * 2.2) * 4, fh, { t, lit: 1 });
  c.save(); c.beginPath(); c.rect(0, 1600, W, H); c.clip();
  c.fillStyle = 'rgba(8,11,18,0.88)'; c.fillRect(0, 1610, W, H);
  for (let i = 0; i < 16; i++) { const y = 1615 + i * 22, A = 5 + i * 0.6; c.strokeStyle = INK(0.55 - i * 0.02); c.lineWidth = 1.8; c.beginPath(); for (let X = -10; X <= W + 10; X += 10) { const yy = y + Math.sin(X * 0.02 + t * 2 + i) * A; X < 0 ? c.moveTo(X, yy) : c.lineTo(X, yy); } c.stroke(); }
  c.restore();
  c.strokeStyle = INK(0.7); c.lineWidth = 2; c.beginPath(); for (let X = fx - 210; X <= fx + 210; X += 8) { const yy = 1610 + Math.sin(X * 0.05 + t * 3) * 4 - 10 * Math.exp(-Math.pow((X - fx) / 150, 2)); X === fx - 210 ? c.moveTo(X, yy) : c.lineTo(X, yy); } c.stroke();
  glowAt(c, lp.x, lp.y, 60, 0.9);
  c.restore();
}
// 2. Fogo: caminhando entre as chamas
function q2(c, t) {
  const p = prog(t, 7.4, 15.6);
  c.save(); cam(c, 1.02 + 0.06 * p, W / 2, 1400); sky(c, t, { warm: 0.9, wy: 1500, wr: 1300, stars: 0.4 });
  fireGlow(c, W / 2, 1650, 1000, 0.35);
  c.drawImage(HLa.c, 0, 0);
  fire(c, t, FIRE1, 1, 1, f => f.y < 1560);
  const fx = W / 2, fy = 1640 - p * 40, fh = 520, lp = backLantern(fx, fy, fh, t);
  glowAt(c, lp.x, lp.y, fh * 0.6, 0.5);
  figBack(c, fx, fy - Math.abs(Math.sin(t * 4)) * 6, fh, { t, lit: 1 });
  glowAt(c, fx, fy - fh * 0.5, fh * 0.8, 0.18 + 0.2 * eout(prog(t, 12, 13)));
  fire(c, t, FIRE1, 1, 1, f => f.y >= 1560);
  embers(c, t, 0, W, 1900, 70, 1);
  c.restore();
}
// 3. Águas abertas: caminho seco entre muralhas de água
function q3(c, t) {
  const p = prog(t, 15, 23.5), hy = 1000;
  c.save(); cam(c, 1 + 0.05 * p, W / 2, 1100); sky(c, t, { warm: 0.6, wy: hy, wr: 800 });
  rays(c, W / 2, hy - 20, 30, t * 0.04, 1100, 0.22, 0.03); glowAt(c, W / 2, hy, 360, 0.6);
  c.fillStyle = '#090c13'; c.fillRect(0, hy, W, H);
  dryPath(c, hy, t);
  waterWall(c, t, -1, hy); waterWall(c, t, 1, hy);
  const fh = lerp(520, 470, p), fy = lerp(1820, 1740, p), lp = backLantern(W / 2, fy, fh, t);
  glowAt(c, lp.x, lp.y, fh * 0.6, 0.5);
  figBack(c, W / 2, fy - Math.abs(Math.sin(t * 4)) * 6, fh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 55, 0.9);
  c.restore();
}
// 4. Fogo em volta, escudo de luz
function q4(c, t) {
  const sh = eout(prog(t, 26.6, 27.6));
  c.save(); cam(c, 1.06 - 0.05 * prog(t, 23, 30.6), W / 2, 1500); sky(c, t, { warm: 1, wy: 1550, wr: 1300, stars: 0.3 });
  fireGlow(c, W / 2, 1600, 1100, 0.4);
  c.drawImage(HLa.c, 0, 0);
  fire(c, t, FIRE2, 1, 1, f => f.y < 1560);
  const fx = W / 2, fy = 1600, fh = 440, lp = backLantern(fx, fy, fh, t);
  glowAt(c, fx, fy - fh * 0.5, fh * (0.9 + 0.6 * sh), 0.25 + 0.3 * sh);
  c.save(); c.strokeStyle = GOLDL(0.25 + 0.6 * sh); c.lineWidth = 2.5; c.shadowColor = GOLD(1); c.shadowBlur = 25;
  const R = fh * 0.75;
  for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(fx, fy - fh * 0.42, R + k * 14, R * 1.05 + k * 14, 0, 0, 7); c.globalAlpha = 1 - k * 0.3; c.stroke(); }
  c.restore();
  figBack(c, fx, fy, fh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 55, 0.9);
  fire(c, t, FIRE2, 1, 1, f => f.y >= 1560);
  embers(c, t, 0, W, 1950, 70, 1);
  c.restore();
}
// 5. O Mestre caminhando ao lado, na praia
function q5(c, t) {
  const p = prog(t, 30, 38), ma = eout(prog(t, 33.4, 35.5));
  c.save(); cam(c, 1.0 + 0.05 * p, W / 2, 1250); sky(c, t, { warm: 0.5, wy: 1050, wr: 900 });
  glowAt(c, W / 2 + 60, 1050, 320, 0.4);
  sea(c, t, 1060, { amp: 3, n: 20, glowX: W / 2 + 60, glowA: 0.6 });
  const sand = new Path2D(); sand.moveTo(-20, H + 20); sand.lineTo(-20, 1330); sand.bezierCurveTo(300, 1290, 700, 1360, W + 20, 1300); sand.lineTo(W + 20, H + 20); sand.closePath();
  c.fillStyle = '#0b0d13'; c.fill(sand);
  c.save(); c.clip(sand); c.strokeStyle = INK(0.2); c.lineWidth = 1.2;
  for (let i = 0; i < 30; i++) { const y = 1330 + Math.pow(i / 30, 1.6) * 650; c.beginPath(); c.moveTo(-20, y); c.quadraticCurveTo(W / 2, y + 10, W + 20, y - 6); c.stroke(); }
  c.restore();
  c.strokeStyle = INK(0.75); c.lineWidth = 2; c.beginPath(); c.moveTo(-20, 1330); c.bezierCurveTo(300, 1290 + Math.sin(t) * 6, 700, 1360, W + 20, 1300); c.stroke();
  const walk = p * 50, gx = W / 2 - 110, gy = 1720 - walk, gh = 470;
  footprints(c, gx, H + 40, gx + 5, gy + 40, 9, 1);
  footprints(c, gx + 230, H + 40, gx + 225, gy + 40, 9, ma);
  lightFigure(c, gx + 230, gy - 4 - Math.abs(Math.sin(t * 4 + 1)) * 5, gh * 1.12, t, ma);
  const lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, gh * 0.5, 0.45);
  figBack(c, gx, gy - Math.abs(Math.sin(t * 4)) * 5, gh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 50, 0.9);
  c.restore();
}
// 6. Asas que guardam
function q6(c, t) {
  const p = prog(t, 37.4, 45.5), wa = 0.35 + 0.65 * eout(prog(t, 40.9, 42.6));
  c.save(); cam(c, 1.06 - 0.06 * p, W / 2, 1350); sky(c, t, { warm: 0.85, wy: 1500, wr: 1200, stars: 0.3 });
  fireGlow(c, W / 2, 1750, 900, 0.25);
  rays(c, W / 2, 900, 30, t * 0.04, 1300, 0.18 * wa, 0.03);
  c.drawImage(HLa.c, 0, 0);
  fire(c, t, FIRE3, 0.85, 0.9);
  const fx = W / 2, fy = 1620, fh = 480, lp = backLantern(fx, fy, fh, t);
  glowAt(c, fx, fy - fh * 0.6, fh * 1.4, 0.3 * wa);
  wing(c, fx - 10, 1020, 520, wa, t, -1); wing(c, fx + 10, 1020, 520, wa, t, 1);
  figBack(c, fx, fy, fh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 55, 0.9);
  embers(c, t, 0, W, 1950, 40, 0.8);
  c.restore();
}
// 7. A prova: subida difícil na montanha
function q7(c, t) {
  const p = prog(t, 45, 52.9);
  c.save(); cam(c, 1.0 + 0.04 * p, W / 2, 1200); sky(c, t, { stars: 0.8, warm: 0.25, wy: 700 });
  glowAt(c, 560, 470, 220, 0.5); star4(c, 560, 470, 16, 0.9, GOLDL);
  c.drawImage(MTN.c, 0, 0);
  c.save(); c.strokeStyle = GOLD(0.6); c.lineWidth = 3; c.setLineDash([2, 12]); c.lineCap = 'round';
  c.beginPath(); TRAIL.forEach((q, i) => i ? c.lineTo(q[0], q[1]) : c.moveTo(q[0], q[1])); c.stroke(); c.restore();
  const seg = clamp(0.15 + p * 0.6) * (TRAIL.length - 1), i0 = Math.floor(seg), k = seg - i0, P = TRAIL[i0], Q = TRAIL[Math.min(i0 + 1, TRAIL.length - 1)];
  const gx = lerp(P[0], Q[0], k), gy = lerp(P[1], Q[1], k), gh = 190;
  const seg2 = Math.min(seg + 0.35, TRAIL.length - 1), j0 = Math.floor(seg2), k2 = seg2 - j0, P2 = TRAIL[j0], Q2 = TRAIL[Math.min(j0 + 1, TRAIL.length - 1)];
  const la = eout(prog(t, 48.6, 50.6));
  lightFigure(c, lerp(P2[0], Q2[0], k2), lerp(P2[1], Q2[1], k2) + 6, gh * 1.12, t, la);
  const lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, 130, 0.5);
  figBack(c, gx, gy, gh, { t, lit: 1, wind: 0.6 });
  c.strokeStyle = INK(0.12); c.lineWidth = 1.5;
  for (let i = 0; i < 26; i++) { const x = ((i * 137 + t * 700) % 1600) - 300, y = 500 + (i * 61) % 1200; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 110, y - 4); c.stroke(); }
  c.restore();
}
// 8. Saindo do fogo sem se queimar
function q8(c, t) {
  const p = prog(t, 52.4, 59.6), cool = eout(prog(t, 55.8, 58.5));
  c.save(); cam(c, 1.08 - 0.06 * p, W / 2, 1300); sky(c, t, { warm: 0.9 - 0.3 * cool, wy: 1300, wr: 1200, stars: 0.3 + 0.5 * cool });
  fireGlow(c, W / 2, 1350, 1000, 0.4 * (1 - cool));
  c.drawImage(HLa.c, 0, 0);
  fire(c, t, FIRE4, 1 - 0.85 * cool, 1 - 0.5 * cool);
  embers(c, t, 0, W, 1500, 90, 1, 1400);
  const fx = W / 2, fy = lerp(1860, 1900, p), fh = 760;
  const L = frontLantern(fx, fy, fh, 0, t);
  glowAt(c, L.x, L.y, fh * 0.5, 0.45);
  figFront(c, fx, fy - Math.abs(Math.sin(t * 3.6)) * 7, fh, { t, raise: 0, lit: 1, light: 0.55 });
  glowAt(c, L.x, L.y, 60, 0.9);
  c.restore();
}
// 9. "Pois Eu estou contigo": o Mestre ao lado, braço no ombro
function q9(c, t) {
  const p = prog(t, 59, 63.8);
  c.save(); cam(c, 1.0 + 0.05 * p, W / 2, 1400); sky(c, t, { warm: 0.6, wy: 1200, wr: 1000 });
  c.drawImage(HLb.c, 0, 0);
  const gx = W / 2 - 100, gy = 1960, gh = 1000, mx = W / 2 + 110, mh = 1120;
  lightFigure(c, mx, gy + 20, mh, t, 1);
  const lp = backLantern(gx, gy, gh, t);
  glowAt(c, lp.x, lp.y, gh * 0.4, 0.45);
  figBack(c, gx, gy, gh, { t, lit: 1 });
  glowAt(c, lp.x, lp.y, 70, 0.9);
  c.restore();
}
// 10. Os dois no alto do monte sob as estrelas
function q10(c, t) {
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 63, 67.5), W / 2, 1300); sky(c, t, { stars: 1, warm: 0.3, wy: 1300 });
  const px = W / 2, py = 640, len = 0.25 + (t - 63) * 0.08; c.lineCap = 'round';
  for (let i = 0; i < 160; i++) { const r = 80 + ((i * 0.618) % 1) * 1300, th = i * 2.4; c.strokeStyle = i % 9 ? INK(0.12 + (i % 5) * 0.05) : GOLD(0.4); c.lineWidth = 1 + (i % 3) * 0.5; c.beginPath(); c.arc(px, py, r, th, th + len); c.stroke(); }
  c.drawImage(HLb.c, 0, 0);
  const gx = W / 2 - 50, gy = HLb.ridge(W / 2 - 50) + 8, gh = 230;
  lightFigure(c, gx + 105, gy + 2, gh * 1.12, t, 1);
  const lp = backLantern(gx, gy, gh, t); glowAt(c, lp.x, lp.y, 120, 0.5);
  figBack(c, gx, gy, gh, { t, lit: 1 });
  c.restore();
}
// 11. Rosto em paz, iluminado
function q11(c, t) {
  const p = prog(t, 66.6, 70.6);
  c.save(); cam(c, 1.0 + 0.06 * p, W / 2, 1150); sky(c, t, { warm: 0.9, wx: W, wy: 900, wr: 1300, stars: 0.4 });
  rays(c, W + 100, 700, 26, t * 0.04, 1600, 0.2, 0.035);
  figFront(c, W / 2, 3430, 2600, { t, raise: 0, lit: 1, light: 0.85 });
  glowAt(c, W * 0.85, 1000, 700, 0.25);
  c.restore();
}
// 12. Nascer do sol: os dois de costas
function q12(c, t) {
  const p = sstep(prog(t, 70, 74)), sy = lerp(1500, 1260, p);
  c.save(); cam(c, 1.0 + 0.05 * p, W / 2, 1400); sky(c, t, { warm: 0.6 + 0.4 * p, wy: sy, wr: 1300, stars: 0.4 * (1 - p) });
  rays(c, W / 2, sy, 36, t * 0.05, 1700, 0.2 + 0.3 * p, 0.035); glowAt(c, W / 2, sy, 500, 0.6);
  c.fillStyle = '#fff1cf'; c.beginPath(); c.arc(W / 2, sy, 95, 0, 7); c.fill();
  c.drawImage(HLb.c, 0, 0);
  const gx = W / 2 - 150, gy = 1870, gh = 520;
  lightFigure(c, gx + 260, gy + 4, gh * 1.12, t, 1);
  const lp = backLantern(gx, gy, gh, t); glowAt(c, lp.x, lp.y, 60, 0.9);
  figBack(c, gx, gy, gh, { t, lit: 1 });
  c.restore();
}
// 13–14. O barco na tempestade
function storm(c, t, o) {
  const fl = o.fl || 0;
  sky(c, t, { stars: 0, warm: 0 });
  c.fillStyle = `rgba(200,215,240,${0.18 * fl})`; c.fillRect(0, 0, W, H);
  for (let row = 0; row < 4; row++) {
    const y = 120 + row * 210, n = 9, drift = t * (row % 2 ? 18 : -14);
    for (let j = 0; j < n; j++) {
      const x = ((j * 150 + row * 70 + drift) % (W + 300) + W + 300) % (W + 300) - 150, br = 95 + 35 * Math.sin(j * 2.3 + row);
      const pp = new Path2D(); pp.ellipse(x, y, br, br * 0.72, 0, 0, 7);
      c.fillStyle = '#0f1420'; c.fill(pp);
      c.save(); c.clip(pp); c.strokeStyle = INK(0.14); c.lineWidth = 1.1; for (let yy = y - br * 0.1; yy < y + br; yy += 9) { c.beginPath(); c.moveTo(x - br, yy); c.lineTo(x + br, yy); c.stroke(); } c.restore();
      c.strokeStyle = INK(0.45); c.lineWidth = 1.5; c.beginPath(); c.ellipse(x, y, br, br * 0.72, 0, Math.PI * 1.0, Math.PI * 2.0); c.stroke();
    }
  }
  if (fl > 0) { c.save(); c.strokeStyle = `rgba(255,250,235,${fl})`; c.lineWidth = 3; c.shadowColor = 'rgba(220,230,255,1)'; c.shadowBlur = 30; c.beginPath(); c.moveTo(820, 150); c.lineTo(760, 420); c.lineTo(810, 470); c.lineTo(720, 800); c.stroke(); c.restore(); }
  sea(c, t, o.hy, { amp: o.amp, spd: 2.2, n: 34 });
}
function boatOnWaves(c, t, x, hy, s, amp, tiltAmp) {
  const wave = X => hy + 90 + Math.sin(X * 0.006 + t * 2.4) * amp;
  const y = wave(x), tilt = Math.sin(t * 2.4 + 0.6) * tiltAmp;
  const lp = boatLantern(x, y, s, tilt, t);
  glowAt(c, lp.x, lp.y, s * 0.6, 0.45);
  boat(c, x, y, s, tilt, t, { lit: 1 });
  glowAt(c, lp.x, lp.y, s * 0.08, 0.9);
  c.fillStyle = '#080b12'; c.beginPath(); c.moveTo(-20, H + 20);
  for (let X = -20; X <= W + 20; X += 10) c.lineTo(X, wave(X) + s * 0.1);
  c.lineTo(W + 20, H + 20); c.fill();
  c.strokeStyle = INK(0.85); c.lineWidth = 2.2; c.beginPath();
  for (let X = -20; X <= W + 20; X += 10) X < -10 ? c.moveTo(X, wave(X) + s * 0.1) : c.lineTo(X, wave(X) + s * 0.1);
  c.stroke();
  c.strokeStyle = INK(0.3); c.lineWidth = 1.5;
  for (let i = 1; i < 14; i++) { c.beginPath(); for (let X = -20; X <= W + 20; X += 10) { const yy = wave(X) + s * 0.1 + i * 30 + Math.sin(X * 0.02 + t * 3 + i) * 5; X < -10 ? c.moveTo(X, yy) : c.lineTo(X, yy); } c.stroke(); }
  for (let k = 0; k < 6; k++) { const X = ((k * 230 + t * 120) % (W + 200)) - 100, Y = wave(X) + s * 0.1; c.beginPath(); c.arc(X, Y - 10, 22, Math.PI * 1.1, Math.PI * 1.95); c.stroke(); }
}
function q13(c, t) {
  const fl = Math.max(flick(t - 75.9), flick(t - 76.8) * 0.6);
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 73.5, 77.9), W / 2, 1300, Math.sin(t * 80) * fl * 6, 0);
  storm(c, t, { hy: 1250, amp: 14, fl });
  boatOnWaves(c, t, W / 2, 1250, 380, 40, 0.12);
  rain(c, t, 1);
  c.restore();
}
function q14(c, t) {
  c.save(); c.translate(W / 2, H / 2); c.rotate(Math.sin(t * 2.4) * 0.05); c.translate(-W / 2, -H / 2);
  cam(c, 1.08, W / 2, 1300);
  storm(c, t, { hy: 1150, amp: 20, fl: flick(t - 79.6) * 0.7 });
  boatOnWaves(c, t, W / 2, 1180, 620, 90, 0.2);
  rain(c, t, 1.3, 0.35);
  c.restore();
}
// 15. Medo: rosto no escuro, chuva
function q15(c, t) {
  const fl = 0.5 + 0.5 * Math.sin(t * 13) * Math.sin(t * 7.3);
  c.save(); cam(c, 1.05 + 0.03 * prog(t, 81.4, 84.9), W / 2, 1150); sky(c, t, { stars: 0, warm: 0.15 * fl, wx: W, wy: 1500 });
  figFront(c, W / 2, 3430, 2600, { t, raise: 0, lit: 1, light: 0.12 + 0.05 * fl });
  rain(c, t, 1.4, 0.3, 200);
  c.restore();
  coldTint(c, 0.25);
}
// 16. Dúvida: mar escuro e vazio
function q16(c, t) {
  const p = prog(t, 84.4, 88);
  c.save(); cam(c, 1.06 - 0.06 * p, W / 2, 1300);
  storm(c, t, { hy: 1200, amp: 8, fl: 0 });
  const x = W / 2 + 40, y = 1320 + Math.sin(t * 2) * 10, tilt = Math.sin(t * 2) * 0.06, s = 170, lp = boatLantern(x, y, s, tilt, t);
  boat(c, x, y, s, tilt, t, { lit: 0.35, flame: 0.6 });
  glowAt(c, lp.x, lp.y, 60, 0.35 + 0.15 * Math.sin(t * 9));
  rain(c, t, 0.7);
  c.restore();
  coldTint(c, 0.18);
}
// 17. "Mas olha só quem vem aí": luz no horizonte
function q17(c, t) {
  const p = eout(prog(t, 88, 90.8)), hx = W / 2 - 60, hy = 1180;
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 87.6, 90.9), W / 2, 1300);
  storm(c, t, { hy, amp: lerp(8, 4, p), fl: 0 });
  rays(c, hx, hy - 60, 34, t * 0.04, 1600, 0.35 * p, 0.035); glowAt(c, hx, hy - 60, 520, 0.6 * p);
  sea(c, t, hy, { amp: lerp(8, 4, p), spd: 1.4, n: 34, glowX: hx, glowA: p });
  lightFigure(c, hx, hy + 8, 120, t, p);
  const x = W / 2 + 160, y = 1500 + Math.sin(t * 2) * 8, s = 260, tilt = Math.sin(t * 2) * 0.05, lp = boatLantern(x, y, s, tilt, t);
  boat(c, x, y, s, tilt, t, { lit: 0.6 });
  glowAt(c, lp.x, lp.y, 50, 0.6);
  rain(c, t, 0.6 * (1 - p));
  c.restore();
}
// 18. "Andando sobre as águas"
function q18(c, t) {
  const p = eout(prog(t, 90.4, 93)), hy = 1150, fx = W / 2 - 40, fy = lerp(1500, 1640, p), fh = lerp(560, 700, p);
  c.save(); cam(c, 1.0 + 0.04 * prog(t, 90.4, 93.5), W / 2, 1300);
  sky(c, t, { warm: 0.9, wx: fx, wy: fy - fh * 0.6, wr: 1300, stars: 0.5 });
  rays(c, fx, fy - fh * 0.55, 40, t * 0.05, 1800, 0.4, 0.033);
  sea(c, t, hy, { amp: 3, spd: 0.8, n: 36, glowX: fx, glowA: 1, glowW: 1.4 });
  lightFigure(c, fx, fy, fh, t, 1);
  c.save(); c.globalCompositeOperation = 'lighter'; c.strokeStyle = GOLDL(0.5); c.lineWidth = 2.5;
  for (let k = 0; k < 4; k++) { const r = ((t * 0.6 + k * 0.25) % 1); c.globalAlpha = 1 - r; c.beginPath(); c.ellipse(fx, fy + 6, 60 + r * 260, 12 + r * 52, 0, 0, 7); c.stroke(); }
  c.restore();
  const x = W - 200, y = 1700 + Math.sin(t * 1.6) * 6, s = 300, tilt = Math.sin(t * 1.6) * 0.03, lp = boatLantern(x, y, s, tilt, t);
  boat(c, x, y, s, tilt, t, { lit: 1 });
  glowAt(c, lp.x, lp.y, 60, 0.9);
  c.restore();
}

const SC = [
  { a: 0, b: 7.7, f: q1 },
  { a: 7.7, b: 15.3, f: q2, tr: 'fade', d: 1.2 },
  { a: 15.3, b: 23.2, f: q3, tr: 'fade', d: 1.2 },
  { a: 23.2, b: 30.3, f: q4, tr: 'fade', d: 1.2 },
  { a: 30.3, b: 37.7, f: q5, tr: 'fade', d: 1.2 },
  { a: 37.7, b: 45.2, f: q6, tr: 'fade', d: 1.2 },
  { a: 45.2, b: 52.7, f: q7, tr: 'fade', d: 1.2 },
  { a: 52.7, b: 59.2, f: q8, tr: 'fade', d: 1.2 },
  { a: 59.2, b: 63.5, f: q9, tr: 'flash', d: 0.8 },
  { a: 63.5, b: 67.0, f: q10, tr: 'fade', d: 1.0 },
  { a: 67.0, b: 70.3, f: q11, tr: 'fade', d: 1.0 },
  { a: 70.3, b: 73.7, f: q12, tr: 'fade', d: 1.0 },
  { a: 73.7, b: 77.7, f: q13, tr: 'fade', d: 0.8 },
  { a: 77.7, b: 81.6, f: q14, tr: 'fade', d: 0.6 },
  { a: 81.6, b: 84.6, f: q15, tr: 'fade', d: 0.6 },
  { a: 84.6, b: 87.7, f: q16, tr: 'fade', d: 0.8 },
  { a: 87.7, b: 90.7, f: q17, tr: 'fade', d: 0.8 },
  { a: 90.7, b: DUR + 1, f: q18, tr: 'flash', d: 0.8 },
];

// ---------- letra (tempos lidos da legenda do vídeo de referência) ----------
const PH = [
  { s: 0.0, e: 7.6, L: [line(0.0, 'Quando passares pelas *águas*', 2.0), line(2.7, 'Eu estarei contigo, *Filho*', 2.4)] },
  { s: 7.8, e: 14.8, L: [line(7.8, 'Quando passares pelo *fogo*', 2.2), line(10.9, 'Ele não te *queimará*', 2.4)] },
  { s: 15.8, e: 22.6, L: [line(15.8, 'Quando passares pelas *águas*', 2.2), line(18.8, 'Eu estarei contigo, *Filho*', 2.4)] },
  { s: 23.6, e: 29.8, L: [line(23.6, 'Quando passares pelo *fogo*', 2.2), line(26.8, 'Ele não te *queimará*', 2.2)] },
  { s: 30.8, e: 37.6, L: [line(30.8, 'Quando passares pelas *águas*', 2.2), line(33.7, 'Olha o *mestre* passeando contigo', 2.6)] },
  { s: 37.8, e: 44.6, L: [line(37.8, 'Quando passares pelo *fogo*', 2.2), line(40.9, 'Olha *Deus* a te guardar', 2.4)] },
  { s: 45.8, e: 52.6, L: [line(45.8, 'Quando passares pela *prova*', 2.2), line(48.8, 'Olha Deus andando *contigo*, filho', 2.6)] },
  { s: 52.8, e: 58.8, L: [line(52.8, 'Quando passares pelo *fogo*', 2.2), line(55.8, 'Ele não te *queimará*', 2.2)] },
  { s: 59.4, e: 63.0, L: [line(59.4, 'Pois Eu estou *contigo*, filho', 2.2)] },
  { s: 63.8, e: 66.7, L: [line(63.8, 'Eu estou *contigo*, filho', 1.8)] },
  { s: 66.9, e: 70.1, L: [line(66.9, 'Eu estou *contigo*, filho', 1.8)] },
  { s: 70.4, e: 73.6, L: [line(70.4, 'Eu estou *contigo*, filho', 1.8)] },
  { s: 73.8, e: 77.6, L: [line(73.8, 'E se o teu *barco*', 1.3), line(75.2, 'parecer que vai *naufragar*', 1.6)] },
  { s: 77.8, e: 81.6, L: [line(77.8, 'Está *balançando*', 1.3), line(79.3, 'pra lá e pra cá', 1.5)] },
  { s: 81.7, e: 84.6, L: [line(81.7, 'Está causando *medo*', 1.2), line(83.0, 'em teu coração', 1.2)] },
  { s: 84.7, e: 87.6, L: [line(84.7, 'Está causando *dúvidas*,', 1.3), line(86.2, 'cadê *Jesus?*', 1.0)] },
  { s: 87.8, e: 90.6, L: [line(87.8, 'Mas olha só', 1.0), line(89.0, 'quem vem *aí*', 1.0)] },
  { s: 90.7, e: DUR + 1, L: [line(90.7, 'Andando sobre', 1.0), line(91.8, 'as *águas*', 0.6)] },
];

// ---------- capa ----------
function cover() {
  const t = 92.6, c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  drawScene(SC.length - 1, MAIN, t);
  overlays(c, t);
  const g = c.createLinearGradient(0, 0, 0, 900);
  g.addColorStop(0, 'rgba(5,7,12,0.85)'); g.addColorStop(1, 'rgba(5,7,12,0)');
  c.fillStyle = g; c.fillRect(0, 0, W, 900);
  c.save(); c.textAlign = 'center';
  c.font = `400 520px ${SCRIPT}`; c.fillStyle = INK(0.07); c.textBaseline = 'middle'; c.fillText('fogo', W / 2 - 20, 450);
  c.textBaseline = 'alphabetic';
  c.font = `500 96px ${SERIF}`; c.fillStyle = '#EFE6D2'; c.shadowColor = 'rgba(0,0,0,0.7)'; c.shadowBlur = 18;
  c.fillText('Quando passares', W / 2, 290); c.fillText('pelo', W / 2, 400);
  c.font = `400 280px ${SCRIPT}`;
  const gg = c.createLinearGradient(0, 430, 0, 640);
  gg.addColorStop(0, '#FCE9B4'); gg.addColorStop(0.55, '#E8B65C'); gg.addColorStop(1, '#B98230');
  c.fillStyle = gg; c.shadowColor = 'rgba(236,180,80,0.75)'; c.shadowBlur = 50; c.fillText('fogo', W / 2, 620);
  c.shadowBlur = 0; c.fillText('fogo', W / 2, 620);
  c.restore();
  star4(c, W / 2 + 230, 450, 24, 0.95, GOLDL);
  c.strokeStyle = GOLD(0.7); c.lineWidth = 2;
  c.beginPath(); c.moveTo(W / 2 - 150, 700); c.lineTo(W / 2 - 22, 700); c.moveTo(W / 2 + 22, 700); c.lineTo(W / 2 + 150, 700); c.stroke();
  star4(c, W / 2, 700, 10, 0.9, GOLDL);
  return MAIN.toDataURL('image/png').split(',')[1];
}

const V = { DUR, SC, PH, init: videoInit, cover };
