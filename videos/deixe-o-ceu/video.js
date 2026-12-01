// "Deixe o Céu descer" — roteiro, cenas e letra. Usa o motor em ../engine/lib.js.
'use strict';
const DUR = 64.5;
let HL1, HL2, HL3, HL4, HL5, HL6, HLM, MB, MF, CR1, CR2, FL1, FL2, TR, BOLT, BIRDS;
function videoInit() {
  const r = mulberry(77);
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

// ---------- capa ----------
function cover() {
  const t = 58.2, c = MAIN.getContext('2d');
  c.setTransform(1, 0, 0, 1, 0, 0); c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; c.filter = 'none';
  drawScene(V.SC.length - 1, MAIN, t);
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

const V = { DUR, SC, PH, init: videoInit, cover };
