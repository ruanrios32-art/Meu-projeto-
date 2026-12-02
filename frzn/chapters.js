// =========================================================
// CAPÍTULOS 02 (VINHO) e 03 (PERFUME) + TRANSIÇÕES
// Tudo é guiado pela posição do scroll: descer avança,
// subir volta — a animação "anda junto" com a página.
// =========================================================
(() => {
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const DPR = Math.min(devicePixelRatio || 1, 1.5);
  const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const seg = (p, a, b) => clamp((p - a) / (b - a));
  const $ = id => document.getElementById(id);

  // gerador pseudo-aleatório com semente (o desenho é sempre o mesmo)
  function rng(seed) { return () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646; }

  // progresso 0..1 de uma seção "sticky"
  function stickyProgress(el) {
    const r = el.getBoundingClientRect();
    const range = el.offsetHeight - innerHeight;
    return range > 0 ? clamp(-r.top / range) : 0;
  }
  const near = el => { const r = el.getBoundingClientRect(); return r.bottom > -200 && r.top < innerHeight + 200; };

  function fit(canvas) {
    const w = canvas.clientWidth, h = canvas.clientHeight;
    if (canvas.width !== Math.round(w * DPR) || canvas.height !== Math.round(h * DPR)) {
      canvas.width = Math.round(w * DPR); canvas.height = Math.round(h * DPR);
      return true;
    }
    return false;
  }

  // sprite de "névoa" macia (reaproveitado por todas as partículas)
  const puff = document.createElement("canvas");
  puff.width = puff.height = 128;
  {
    const g = puff.getContext("2d");
    const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, "rgba(250,244,236,1)");
    gr.addColorStop(.45, "rgba(250,244,236,.45)");
    gr.addColorStop(1, "rgba(250,244,236,0)");
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }

  // gota de vinho brilhante
  function drop(ctx, x, y, r, stretch, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.translate(x, y);
    ctx.scale(1, stretch);
    const g = ctx.createRadialGradient(-r * .35, -r * .35, r * .1, 0, 0, r);
    g.addColorStop(0, "#ff5a78");
    g.addColorStop(.35, "#c2213f");
    g.addColorStop(1, "#5a0a1c");
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(255,235,240,.75)";
    ctx.beginPath(); ctx.arc(-r * .38, -r * .4, r * .18, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // =======================================================
  // TRANSIÇÃO 1 — veias vermelhas tomam o azul
  // =======================================================
  const tr1 = $("tr1"), cv1 = $("veins"), c1 = cv1.getContext("2d");
  let veins = [], drops1 = [];

  function buildVeins() {
    const W = cv1.width, H = cv1.height, R = rng(7);
    veins = [];
    const reach = Math.hypot(W, H) * .62;
    const step = Math.max(W, H) * .018;
    function grow(x, y, ang, dist, depth, maxLen) {
      let len = 0;
      while (len < maxLen) {
        // leve atração para o centro + ruído = traço orgânico
        const toC = Math.atan2(H / 2 - y, W / 2 - x);
        let d = toC - ang; d = Math.atan2(Math.sin(d), Math.cos(d));
        ang += d * .05 + (R() - .5) * .7;
        const nx = x + Math.cos(ang) * step, ny = y + Math.sin(ang) * step;
        veins.push({ x1: x, y1: y, x2: nx, y2: ny, t: dist / reach, w: Math.max(.6, 5.2 - depth * 1.25) * DPR });
        x = nx; y = ny; len += step; dist += step;
        if (depth < 3 && R() < .1) grow(x, y, ang + (R() < .5 ? -1 : 1) * (.5 + R() * .7), dist, depth + 1, maxLen * (.35 + R() * .3));
      }
    }
    const roots = [];
    for (let i = 0; i < 7; i++) roots.push([W * (.06 + i * .148 + (R() - .5) * .06), H + 4, -Math.PI / 2]);
    for (let i = 0; i < 3; i++) roots.push([-4, H * (.25 + i * .28), 0]);
    for (let i = 0; i < 3; i++) roots.push([W + 4, H * (.2 + i * .3), Math.PI]);
    roots.push([W * .2, -4, Math.PI / 2], [W * .8, -4, Math.PI / 2]);
    roots.forEach(([x, y, a]) => grow(x, y, a + (R() - .5) * .4, 0, 0, reach * (.55 + R() * .3)));

    drops1 = Array.from({ length: 70 }, () => ({
      x: R() * W, y0: H * (1.05 + R() * .9), r: (2 + Math.pow(R(), 2.2) * 16) * DPR,
      sp: .9 + R() * 1.6, wob: R() * 6.28, b: .15 + R() * .35,
    }));
  }

  function drawVeins(p) {
    const W = cv1.width, H = cv1.height, ctx = c1;
    // fundo: o azul da página escurecendo levemente
    const blue = ctx.createLinearGradient(0, 0, 0, H);
    blue.addColorStop(0, "#afc5da"); blue.addColorStop(1, "#8ea6bd");
    ctx.fillStyle = blue; ctx.fillRect(0, 0, W, H);

    const grow = seg(p, .02, .5) * 1.25;          // quanto as veias já cresceram
    const flood = seg(p, .22, .86);               // quanto o vermelho já tomou

    // 1) mancha que preenche entre as veias (como teia sendo tomada)
    if (flood > 0) {
      ctx.fillStyle = "#7a1026";
      ctx.beginPath();
      const k = Math.max(W, H) * .2;
      for (let i = 0; i < veins.length; i += 3) {
        const v = veins[i];
        const r = (flood * 1.7 - v.t * .9) * k;
        if (r <= 0) continue;
        ctx.moveTo(v.x2 + r, v.y2);
        ctx.arc(v.x2, v.y2, r, 0, Math.PI * 2);
      }
      ctx.fill();
    }

    // 2) as veias
    ctx.lineCap = "round";
    for (const v of veins) {
      if (v.t > grow) continue;
      const part = clamp((grow - v.t) * 40);
      ctx.strokeStyle = flood > .5 ? "rgba(194,33,63,.75)" : "#5c0a1d";
      ctx.lineWidth = v.w;
      ctx.beginPath();
      ctx.moveTo(v.x1, v.y1);
      ctx.lineTo(v.x1 + (v.x2 - v.x1) * part, v.y1 + (v.y2 - v.y1) * part);
      ctx.stroke();
    }

    // 3) fechamento: degradê final igual ao início do capítulo do vinho
    const fin = seg(p, .78, .95);
    if (fin > 0) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#6d1024"); g.addColorStop(1, "#8e1530");
      ctx.globalAlpha = fin; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    }

    // 4) gotas subindo
    for (const d of drops1) {
      const a = seg(p, d.b, d.b + .12);
      if (a <= 0) continue;
      const y = d.y0 - (p - d.b) * d.sp * H * 1.6;
      if (y < -40 * DPR) continue;
      const x = d.x + Math.sin(d.wob + p * 9) * 10 * DPR;
      drop(ctx, x, y, d.r, 1 + d.sp * .12, a * (1 - seg(p, .92, 1) * .7));
    }

    const t = $("tr1Title"), tp = easeOut(seg(p, .7, .92));
    t.style.opacity = tp;
    t.style.transform = `translate(-50%, -50%) scale(${1.12 - .12 * tp})`;
    t.style.letterSpacing = `${(1 - tp) * .3}em`;
  }

  // =======================================================
  // TRANSIÇÃO 2 — borrifo de perfume clareia a tela
  // =======================================================
  const tr2 = $("tr2"), cv2 = $("mist"), c2 = cv2.getContext("2d"), mb = $("mistBottle");
  let puffs = [];
  function buildMist() {
    const R = rng(11);
    puffs = Array.from({ length: 220 }, () => ({
      b: .18 + R() * .42,                          // quando nasce
      ang: -Math.PI / 2 + .55 + (R() - .5) * 1.1,  // cone para cima/direita
      sp: .25 + R() * .75,
      s: .5 + R() * 1.6,
      a: .18 + R() * .35,
      rot: R() * 6.28,
    }));
  }

  function drawMist(p) {
    const W = cv2.width, H = cv2.height, ctx = c2;
    const bg = ctx.createRadialGradient(W / 2, H * .52, 0, W / 2, H * .52, Math.max(W, H) * .75);
    bg.addColorStop(0, "#9a1a36"); bg.addColorStop(1, "#5a0f1f");
    ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

    // garrafa entra, gira de leve, e some na névoa
    const inP = easeOut(seg(p, 0, .28)), out = seg(p, .62, .82);
    mb.style.opacity = (inP * (1 - out)).toFixed(3);
    mb.style.transform = `translate(-50%, calc(-50% + ${(1 - inP) * 18}vh)) scale(${.82 + .18 * inP + out * .1}) rotate(${(1 - inP) * -8}deg)`;
    mb.style.filter = `blur(${out * 10}px)`;

    // bico do frasco (posição medida na foto)
    const r = mb.getBoundingClientRect(), cr = cv2.getBoundingClientRect();
    const nx = (r.left - cr.left + r.width * .58) * DPR, ny = (r.top - cr.top + r.height * .1) * DPR;
    const D = Math.hypot(W, H);

    // névoa
    for (const q of puffs) {
      const age = p - q.b;
      if (age <= 0) continue;
      const k = easeOut(clamp(age / .45));
      const dist = k * q.sp * D * .55;
      const x = nx + Math.cos(q.ang) * dist + Math.sin(q.rot + age * 6) * 12 * DPR;
      const y = ny + Math.sin(q.ang) * dist;
      const size = (30 + k * 260 * q.s) * DPR;
      const alpha = q.a * clamp(age * 12) * (1 - seg(age, .25, .6));
      if (alpha <= 0) continue;
      ctx.globalAlpha = alpha * .5;
      ctx.drawImage(puff, x - size / 2, y - size / 2, size, size);
    }
    ctx.globalAlpha = 1;

    // creme se espalhando a partir do bico
    const rev = ease(seg(p, .5, .93));
    if (rev > 0) {
      const R = rev * D * 1.05;
      const g = ctx.createRadialGradient(nx, ny, R * .55, nx, ny, R);
      g.addColorStop(0, "rgba(245,239,231,1)");
      g.addColorStop(1, "rgba(245,239,231,0)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }

    const t = $("tr2Title"), tp = easeOut(seg(p, .78, .95));
    t.style.opacity = tp;
    t.style.transform = `translate(-50%, calc(-50% + ${(1 - tp) * 30}px))`;
    t.style.filter = `blur(${(1 - tp) * 8}px)`;
  }

  // =======================================================
  // CAPÍTULO VINHO — parallax da garrafa, letras e gotas
  // =======================================================
  const whero = $("whero"), wb = $("wbottle"), wl = $("wbigL"), wr = $("wbigR");
  const cv3 = $("wdrops"), c3 = cv3.getContext("2d");
  const R3 = rng(23);
  const floaters = Array.from({ length: 26 }, () => ({ x: .3 + R3() * .45, y: R3(), r: (1.5 + Math.pow(R3(), 2) * 7), sp: .02 + R3() * .05, ph: R3() * 6.28 }));
  function drawWineHero(time) {
    const r = whero.getBoundingClientRect();
    const q = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1); // -1..1
    wb.style.transform = `translateX(-46%) translateY(${q * 40}px) rotate(${q * -9}deg) scale(${1 - Math.abs(q) * .06})`;
    wl.style.transform = `translateX(${q * 70}px)`;
    wr.style.transform = `translateX(${q * -70}px)`;
    fit(cv3);
    const W = cv3.width, H = cv3.height;
    c3.clearRect(0, 0, W, H);
    for (const f of floaters) {
      const y = ((f.y - time * f.sp / 1000 - q * .25) % 1 + 1) % 1;
      drop(c3, (f.x + Math.sin(f.ph + time / 1400) * .01) * W, y * H, f.r * DPR, 1.1, .85 * Math.sin(y * Math.PI));
    }
  }

  // =======================================================
  // CAPÍTULO PERFUME — coleção, parallax e lightbox
  // =======================================================
  const PERF = [
    { img: "perf-1", name: "Âmbar Nº 1", meta: "Série Seda", rate: "4.8 (124)", price: "R$ 158,00" },
    { img: "perf-2", name: "Noite de Baunilha", meta: "Série Seda", rate: "4.9 (98)", price: "R$ 178,00" },
    { img: "perf-3", name: "Branco", meta: "Série Vidro", rate: "4.8 (76)", price: "R$ 165,00" },
    { img: "perf-4", name: "Honra", meta: "Série Vidro", rate: "4.9 (62)", price: "R$ 210,00" },
  ];
  $("pgrid").innerHTML = PERF.map(p => `
    <article class="pitem" data-img="assets/${p.img}.jpg" data-cap="${p.name}">
      <div class="pitem__img"><img src="assets/${p.img}.jpg" alt="${p.name}" loading="lazy"></div>
      <h4>${p.name}</h4><p class="pmeta">${p.meta}</p>
      <p class="pstars">★★★★★<span>${p.rate}</span></p>
      <p class="pprice">${p.price}</p>
      <span class="pview">VER FOTO</span>
    </article>`).join("");

  const lb = $("lightbox");
  function openLB(src, cap) { $("lbImg").src = src; $("lbCap").textContent = cap; lb.hidden = false; }
  $("pgrid").addEventListener("click", e => { const it = e.target.closest(".pitem"); if (it) openLB(it.dataset.img, it.dataset.cap); });
  $("wplay").addEventListener("click", () => openLB("assets/wine-hero.jpg", "Bastidores — o respingo congelado"));
  $("lbClose").addEventListener("click", () => (lb.hidden = true));
  lb.addEventListener("click", e => { if (e.target === lb) lb.hidden = true; });
  addEventListener("keydown", e => { if (e.key === "Escape") lb.hidden = true; });

  const pImg = $("pheroImg"), pFlower = $("pflower"), phero = $("phero");
  function drawPerf() {
    const r = phero.getBoundingClientRect();
    const q = clamp((r.top + r.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
    pImg.style.transform = `translateY(${q * 40}px) scale(${1.04 + Math.abs(q) * .04})`;
    const r2 = pFlower.parentElement.getBoundingClientRect();
    const q2 = clamp((r2.top + r2.height / 2 - innerHeight / 2) / innerHeight, -1, 1);
    pFlower.style.transform = `translateY(${-6 + q2 * 6}%)`;
  }

  // =======================================================
  // índice de capítulos
  // =======================================================
  const links = [...document.querySelectorAll(".chapters a")];
  function chapterNow() {
    const mid = innerHeight * .5;
    const tops = {
      moda: 0,
      vinho: tr1.getBoundingClientRect().top + tr1.offsetHeight * .55 - innerHeight * .5,
      perfume: tr2.getBoundingClientRect().top + tr2.offsetHeight * .6 - innerHeight * .5,
      retrato: $("retrato").getBoundingClientRect().top - mid,
    };
    let cur = "moda";
    for (const k of ["vinho", "perfume", "retrato"]) if (tops[k] <= 0) cur = k;
    links.forEach(a => a.classList.toggle("on", a.dataset.ch === cur));
  }

  // =======================================================
  // loop
  // =======================================================
  buildMist();
  function frame(time) {
    if (near(tr1)) { if (fit(cv1) || !veins.length) buildVeins(); drawVeins(stickyProgress(tr1)); }
    if (near(tr2)) { fit(cv2); drawMist(stickyProgress(tr2)); }
    if (near(whero)) drawWineHero(reduced ? 0 : time);
    if (near(phero) || near(pFlower)) drawPerf();
    chapterNow();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
