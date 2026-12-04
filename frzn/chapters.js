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
    // fundo: o creme do perfume
    const blue = ctx.createLinearGradient(0, 0, 0, H);
    blue.addColorStop(0, "#f5efe7"); blue.addColorStop(1, "#e6dccf");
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
  // TRANSIÇÃO 4 — o vinho congela e vira o azul da moda
  // =======================================================
  const tr4 = $("tr4"), cv5 = $("frost"), c5 = cv5.getContext("2d");
  let frost = [], flakes = [];
  function buildFrost() {
    const W = cv5.width, H = cv5.height, R = rng(31);
    frost = [];
    const reach = Math.hypot(W, H) * .6, step = Math.max(W, H) * .014;
    function arm(x, y, ang, dist, depth, maxLen) {
      let len = 0;
      while (len < maxLen) {
        ang += (R() - .5) * .18;                        // cristal: quase reto
        const nx = x + Math.cos(ang) * step, ny = y + Math.sin(ang) * step;
        frost.push({ x1: x, y1: y, x2: nx, y2: ny, t: dist / reach, w: Math.max(.5, 3.4 - depth * 1.1) * DPR });
        x = nx; y = ny; len += step; dist += step;
        if (depth < 3 && R() < .16) {                  // galhos a 60°, como gelo
          const s = R() < .5 ? -1 : 1;
          arm(x, y, ang + s * 1.05, dist, depth + 1, maxLen * (.22 + R() * .25));
        }
      }
    }
    const roots = [];
    for (let i = 0; i < 6; i++) roots.push([-4, H * (i + .5) / 6, 0]);
    for (let i = 0; i < 6; i++) roots.push([W + 4, H * (i + .5) / 6, Math.PI]);
    for (let i = 0; i < 5; i++) roots.push([W * (i + .5) / 5, -4, Math.PI / 2]);
    for (let i = 0; i < 5; i++) roots.push([W * (i + .5) / 5, H + 4, -Math.PI / 2]);
    roots.forEach(([x, y, a]) => arm(x, y, a + (R() - .5) * .8, 0, 0, reach * (.4 + R() * .35)));
    flakes = Array.from({ length: 90 }, () => ({ x: R(), y: R(), r: (1 + R() * 2.6) * DPR, sp: .3 + R() * .8, ph: R() * 6.28 }));
  }
  function drawFrost(p, time) {
    const W = cv5.width, H = cv5.height, ctx = c5;
    const red = ctx.createLinearGradient(0, 0, 0, H);
    red.addColorStop(0, "#6d1024"); red.addColorStop(1, "#8e1530");
    ctx.fillStyle = red; ctx.fillRect(0, 0, W, H);

    const grow = seg(p, .04, .55) * 1.2, ice = seg(p, .25, .85);
    // geada avançando das bordas para o centro
    if (ice > 0) {
      const R = Math.hypot(W, H) / 2, inner = (1 - ice) * R * .95;
      const g = ctx.createRadialGradient(W / 2, H / 2, inner, W / 2, H / 2, inner + R * .55 + 1);
      g.addColorStop(0, "rgba(200,220,236,0)"); g.addColorStop(.55, "rgba(200,220,236,.75)"); g.addColorStop(1, "rgba(214,230,242,.95)");
      ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
    }
    ctx.lineCap = "round";
    for (const v of frost) {
      if (v.t > grow) continue;
      const part = clamp((grow - v.t) * 40);
      ctx.strokeStyle = ice > .5 ? "rgba(255,255,255,.7)" : "rgba(235,245,255,.9)";
      ctx.shadowColor = "rgba(190,225,255,.8)"; ctx.shadowBlur = 6 * DPR;
      ctx.lineWidth = v.w;
      ctx.beginPath(); ctx.moveTo(v.x1, v.y1);
      ctx.lineTo(v.x1 + (v.x2 - v.x1) * part, v.y1 + (v.y2 - v.y1) * part); ctx.stroke();
    }
    ctx.shadowBlur = 0;
    // fecha no azul da moda
    const fin = seg(p, .76, .95);
    if (fin > 0) {
      const g = ctx.createLinearGradient(0, 0, 0, H);
      g.addColorStop(0, "#afc5da"); g.addColorStop(1, "#8ea6bd");
      ctx.globalAlpha = fin; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1;
    }
    // neve caindo
    const sn = seg(p, .15, .35) * (1 - seg(p, .9, 1) * .6);
    if (sn > 0) {
      ctx.fillStyle = "#fff";
      for (const f of flakes) {
        const x = (f.x + Math.sin(time / 1800 + f.ph) * .015) * W;
        const y = ((f.y + p * f.sp * 1.4 + time * f.sp / 90000) % 1) * H;
        ctx.globalAlpha = sn * (.35 + .5 * f.sp);
        ctx.beginPath(); ctx.arc(x, y, f.r, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    const t = $("tr4Title"), tp = easeOut(seg(p, .7, .92));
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
    const nx = (r.left - cr.left + r.width * .39) * DPR, ny = (r.top - cr.top + r.height * .08) * DPR;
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
    wb.style.transform = `translateX(-50%) translateY(${q * 40}px) rotate(${q * -9}deg) scale(${1 - Math.abs(q) * .06})`;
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
    { img: "real/p1", name: "Salto & Ouro", meta: "Série Salto", pos: "50% 40%" },
    { img: "real/p6", name: "Caixa de Flores", meta: "Série Salto", pos: "40% 66%" },
    { img: "real/p7", name: "Entre a Seda", meta: "Série Ouro", pos: "50% 45%" },
    { img: "real/p5", name: "Ouro Líquido", meta: "Série Ouro", pos: "45% 50%" },
  ];
  $("pgrid").innerHTML = PERF.map(p => `
    <article class="pitem" data-img="assets/${p.img}.jpg" data-cap="${p.name}">
      <div class="pitem__img"><img src="assets/${p.img}.jpg" alt="${p.name}" loading="lazy" style="object-position:${p.pos}"></div>
      <h4>${p.name}</h4><p class="pmeta">${p.meta}</p>
      <p class="pstars">Nº ${String(PERF.indexOf(p) + 1).padStart(2, "0")}</p>
      <span class="pview">VER FOTO</span>
    </article>`).join("");

  const lb = $("lightbox");
  function openLB(src, cap) { $("lbImg").src = src; $("lbCap").textContent = cap; lb.hidden = false; }
  $("pgrid").addEventListener("click", e => { const it = e.target.closest(".pitem"); if (it) openLB(it.dataset.img, it.dataset.cap); });
  $("wplay").addEventListener("click", () => openLB("assets/real/w-pour.jpg", "Bastidores — o vinho sendo servido"));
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
  // ABERTURA — nomes da equipe com zoom no centro
  // Troque os nomes aqui ↓
  // =======================================================
  const NAMES = [
    ["Ana Terra", "professora"],
    ["Ruan Rios da Silva", "estudante 01"],
    ["Mayara Oliveira Lucena", "estudante 02"],
    ["Mariana Gonçalves Navajas", "estudante 03"],
    ["Matheus Rocha dos Santos", "estudante 04"],
    ["Lyla Macedo Rodrigues", "estudante 05"],
    ["Khailany da Silva Soares", "estudante 06"],
    ["Michelly Cristina de Sousa", "estudante 07"],
    ["Marcus Vinicius Alves de Oliveira", "estudante 08"],
    ["Clara Mariana Alves Bertoldo", "estudante 09"],
    ["Ana Julia Gomes dos Santos", "estudante 10"],
    ["Marianna Moreira do Nascimento", "estudante 11"],
  ];
  const opening = $("inicio"), opStage = $("opStage"), opNames = $("opNames");
  opNames.innerHTML = NAMES.map(([n, r]) => `<li>${n}<small>${r}</small></li>`).join("");
  const nameEls = [...opNames.children];
  const lerpC = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  function drawOpening() {
    const p = stickyProgress(opening);
    const tp = seg(p, 0, .16);
    const t = $("opTitle");
    t.style.transform = `translate(-50%, -50%) scale(${1 + tp * tp * 3})`;
    t.style.opacity = 1 - tp;
    t.style.filter = `blur(${tp * 10}px)`;
    $("opSub").style.opacity = .7 * (1 - seg(p, 0, .06));
    $("opHint").style.opacity = .6 * (1 - seg(p, 0, .05));

    const N = nameEls.length;
    const c = seg(p, .16, .84) * (N - 1);
    const vis = seg(p, .1, .18), exit = seg(p, .86, .97);
    const gap = innerHeight * (innerWidth < 820 ? .16 : .23);
    nameEls.forEach((el, i) => {
      const d = i - c, ad = Math.abs(d);
      const focus = Math.max(0, 1 - ad);
      const isLast = i === N - 1;
      let scale = .42 + .78 * focus;
      let op = (1 - Math.min(ad, 2.4) / 2.4 * .85) * vis;
      let blur = Math.min(ad, 2) * 1.6;
      if (exit > 0) {                      // o último nome "atravessa" a tela
        if (isLast) { scale += exit * exit * 6; op *= 1 - exit; blur += exit * 8; }
        else op *= 1 - exit;
      }
      el.style.transform = `translate(-50%, calc(-50% + ${d * gap}px)) scale(${scale})`;
      el.style.opacity = op.toFixed(3);
      el.style.filter = `blur(${blur.toFixed(2)}px)`;
      el.style.color = focus > .5 ? "#f4f7fb" : "rgba(244,247,251,.75)";
    });
    const ci = Math.round(c);
    $("opCount").textContent = `${String(ci + 1).padStart(2, "0")} / ${String(N).padStart(2, "0")}`;
    $("opCount").style.opacity = $("opLabel").style.opacity = (.7 * vis * (1 - exit)).toFixed(3);
    // fundo escuro → creme (o mesmo da lente que vai fechar)
    const bg = lerpC([13, 20, 24], [245, 239, 231], ease(seg(p, .88, 1)));
    opStage.style.background = `rgb(${bg})`;
    opening.style.background = `rgb(${bg})`;
  }

  // =======================================================
  // TRANSIÇÃO 3 — diafragma da câmera fecha e abre
  // =======================================================
  const tr3 = $("tr3"), cv4 = $("iris"), c4 = cv4.getContext("2d");
  const irisA = tr3.querySelector(".iris__a"), irisB = tr3.querySelector(".iris__b");
  function drawIris() {
    const p = stickyProgress(tr3);
    const W = cv4.width, H = cv4.height, D = Math.hypot(W, H) / 2;
    const second = p >= .5;
    irisA.style.visibility = second ? "hidden" : "visible";
    irisB.style.visibility = second ? "visible" : "hidden";
    const k = second ? ease(seg(p, .54, .92)) : 1 - ease(seg(p, .08, .46));
    const R = k * D * 1.08;
    const rot = p * 2.4;
    c4.clearRect(0, 0, W, H);
    if (k < 1) {
      const n = 7, cx = W / 2, cy = H / 2, pts = [];
      for (let i = 0; i < n; i++) { const a = rot + i * Math.PI * 2 / n; pts.push([cx + Math.cos(a) * R, cy + Math.sin(a) * R]); }
      c4.fillStyle = "#0a0d10";
      c4.beginPath(); c4.rect(0, 0, W, H);
      c4.moveTo(...pts[0]); for (let i = 1; i < n; i++) c4.lineTo(...pts[i]); c4.closePath();
      c4.fill("evenodd");
      // lâminas
      c4.strokeStyle = "rgba(255,255,255,.13)"; c4.lineWidth = 1.2 * DPR;
      for (let i = 0; i < n; i++) {
        const [x1, y1] = pts[i], [x0, y0] = pts[(i + n - 1) % n];
        const dx = x1 - x0, dy = y1 - y0, L = Math.hypot(dx, dy) || 1;
        c4.beginPath(); c4.moveTo(x1, y1); c4.lineTo(x1 + dx / L * D * 2, y1 + dy / L * D * 2); c4.stroke();
      }
      // brilho do anel
      const g = c4.createRadialGradient(cx, cy, R * .9, cx, cy, R * 1.25 + 1);
      g.addColorStop(0, "rgba(255,255,255,0)"); g.addColorStop(.3, "rgba(255,255,255,.06)"); g.addColorStop(1, "rgba(255,255,255,0)");
      c4.fillStyle = g; c4.fillRect(0, 0, W, H);
    }
    $("irisFlash").style.opacity = Math.max(0, 1 - Math.abs(p - .5) / .04) * .7;
    const title = tr3.querySelector(".iris__title");
    const tp = easeOut(seg(p, .62, .9));
    title.style.opacity = tp;
    title.style.transform = `translate(-50%, calc(-50% + ${(1 - tp) * 24}px))`;
  }

  // =======================================================
  // CAPÍTULO RETRATO — "quarto escuro"
  // Cada retrato é revelado por uma fenda de luz que corre
  // pela tela; o fundo e a luz mudam de cor com a foto.
  // Troque as frases aqui ↓
  // =======================================================
  const DARK = [
    { img: "r6", light: "FUMAÇA",        bg: [26, 13, 7],   acc: [217, 160, 102], frase: "Frase do retrato 01 — em breve." },
    { img: "r1", light: "LUZ VIOLETA",   bg: [42, 18, 48],  acc: [180, 108, 255], frase: "Frase do retrato 02 — em breve." },
    { img: "r2", light: "LUZ VERMELHA",  bg: [58, 12, 16],  acc: [255, 74, 74],   frase: "Frase do retrato 03 — em breve." },
    { img: "r3", light: "LUZ ÂMBAR",     bg: [46, 16, 10],  acc: [255, 122, 61],  frase: "Frase do retrato 04 — em breve." },
    { img: "r4", light: "LUZ CARMIM",    bg: [51, 9, 12],   acc: [232, 51, 58],   frase: "Frase do retrato 05 — em breve." },
    { img: "r5", light: "FUMAÇA E OURO", bg: [42, 20, 8],   acc: [255, 170, 85],  frase: "Frase do retrato 06 — em breve." },
  ];
  const dark = $("dark"), dStage = $("darkStage"), dPhotos = $("darkPhotos"), dSlit = $("darkSlit"),
        dGhost = $("darkGhost"), dFrase = $("dFrase");
  const pad2 = n => String(n).padStart(2, "0");
  dPhotos.innerHTML = DARK.map((d, i) => `<figure class="dark__ph" data-i="${i}"><img src="assets/real/${d.img}.jpg" alt="Retrato ${pad2(i + 1)} — ${d.light.toLowerCase()}"${i > 1 ? ' loading="lazy"' : ""}><figcaption>nº ${pad2(i + 1)} · ${d.light.toLowerCase()}</figcaption></figure>`).join("");
  $("dThumbs").innerHTML = DARK.map((d, i) => `<li data-i="${i}" title="Retrato ${pad2(i + 1)}"><img src="assets/real/${d.img}.jpg" alt="" loading="lazy"></li>`).join("");
  $("dTot").textContent = pad2(DARK.length);
  const dPh = [...dPhotos.children], dTh = [...$("dThumbs").children];
  const SEG = 1 / DARK.length;
  function darkGo(i) {
    const top = dark.getBoundingClientRect().top + scrollY + (i + .5) * SEG * (dark.offsetHeight - innerHeight);
    scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  }
  $("dThumbs").addEventListener("click", e => { const li = e.target.closest("li"); if (li) darkGo(+li.dataset.i); });
  dPhotos.addEventListener("click", () => openLB(`assets/real/${DARK[dCur].img}.jpg`, `Retrato ${pad2(dCur + 1)} — ${DARK[dCur].light.toLowerCase()}`));
  dPhotos.style.cursor = "zoom-in";

  // luz que segue o mouse (e passeia sozinha quando parado)
  let mx = .5, my = .4, sx = .5, sy = .4, lastMove = -1e9;
  dStage.addEventListener("pointermove", e => {
    const r = dStage.getBoundingClientRect();
    mx = (e.clientX - r.left) / r.width; my = (e.clientY - r.top) / r.height; lastMove = performance.now();
  });
  let dCur = -1;
  const mix = (a, b, t) => a.map((v, k) => Math.round(v + (b[k] - v) * t));
  function drawDark(time) {
    const p = stickyProgress(dark);
    // posição contínua: cada foto ocupa um segmento; a fenda revela a próxima na 2ª metade
    const f = clamp(p * DARK.length - .5, 0, DARK.length - 1);
    const i = Math.floor(f), t = ease(clamp((f - i) * 1.6 - .3)); // pausa em cada foto
    const next = Math.min(i + 1, DARK.length - 1);

    // pilha de fotos impressas: a de cima é jogada para o lado
    // e a de baixo sobe, endireita e acende
    const pos = i + t, W = innerWidth;
    dPh.forEach((el, k) => {
      const d = k - pos;
      if (d < -1.05 || d > 3.2) { el.style.visibility = "hidden"; return; }
      el.style.visibility = "visible";
      el.style.zIndex = 100 - k;
      const side = k % 2 ? 1 : -1;
      if (d < 0) {                       // saindo: voa para a esquerda girando
        const o = -d;
        el.style.transform = `translate(${-o * W * .62}px, ${o * o * 60}px) rotate(${-o * 24}deg) scale(${1 + o * .04})`;
        el.style.opacity = 1 - Math.max(0, o - .6) / .4;
        el.style.filter = "none";
      } else {                           // na pilha, um pouco torta embaixo
        el.style.transform = `translate(${side * d * 14}px, ${d * 16}px) rotate(${side * Math.min(d, 3) * 3}deg) scale(${1 - d * .05})`;
        el.style.opacity = 1;
        el.style.filter = `brightness(${(1 - Math.min(d, 1) * .45).toFixed(3)})`;
      }
    });
    dSlit.style.opacity = 0;

    // cores
    const k = t > .5 ? next : i;
    const bg = mix(DARK[i].bg, DARK[next].bg, t), acc = mix(DARK[i].acc, DARK[next].acc, t);
    dStage.style.backgroundColor = `rgb(${bg})`;
    dStage.style.setProperty("--acc", acc.join(","));

    // luz: segue o mouse ou passeia
    const idle = performance.now() - lastMove > 2500;
    const tx = idle ? .5 + Math.sin(time / 4000) * .08 : mx, ty = idle ? .5 + Math.cos(time / 3400) * .06 : my;
    sx += (tx - sx) * .08; sy += (ty - sy) * .08;
    
    // inclinação 3D das fotos e texto fantasma
    const rx = (sy - .5) * -8, ry = (sx - .5) * 10;
    dPhotos.style.transform = `translate(-50%, -50%) rotateX(${rx}deg) rotateY(${ry}deg)`;
    dGhost.style.transform = `translate(calc(-50% + ${(.5 - sx) * 60 + (p - .5) * -200}px), calc(-50% + ${(.5 - sy) * 30}px))`;

    if (k !== dCur) {
      if (dCur >= 0 && !reduced) { dStage.classList.remove("flash"); void dStage.offsetWidth; dStage.classList.add("flash"); }
      dCur = k;
      $("dNum").textContent = pad2(k + 1); $("dNow").textContent = pad2(k + 1);
      $("dLight").textContent = DARK[k].light;
      dFrase.classList.add("swap");
      setTimeout(() => { dFrase.textContent = DARK[dCur].frase; dFrase.classList.remove("swap"); }, reduced ? 0 : 250);
      dTh.forEach((li, j) => li.classList.toggle("on", j === k));
    }
  }

  // folha de contato — tira de filme com todas as fotos
  const ALL = [...DARK.map((d, i) => [`assets/real/${d.img}.jpg`, `Retrato ${pad2(i + 1)}`]),
    ["assets/real/w-pour.jpg", "Vinho servido"], ["assets/real/w-still.jpg", "Still"], ["assets/real/w-board.jpg", "Tábua de frios"],
    ["assets/real/w-hands.jpg", "Mãos à mesa"], ["assets/real/w-scene.jpg", "A mesa"], ["assets/real/w-board-close.jpg", "Detalhe"],
    ["assets/moda/m2174.jpg", "Moda — a dupla"], ["assets/moda/m2172.jpg", "Moda — viola"], ["assets/moda/m2175.jpg", "Moda — ombro"],
    ["assets/moda/m2178.jpg", "Moda — chapéu"], ["assets/moda/m2169.jpg", "Moda — costas"], ["assets/moda/m2180.jpg", "Moda — banqueta"]];
  const frames = ALL.map(([src, cap], i) => `<button class="frame-ph" data-img="${src}" data-cap="${cap}" aria-label="Ampliar: ${cap}"><img src="${src}" alt="" loading="lazy"><span>${pad2(i + 1)}A ▸</span></button>`).join("");
  $("strip").innerHTML = frames + frames.replace(/<button /g, '<button tabindex="-1" aria-hidden="true" ');
  $("strip").addEventListener("click", e => { const b = e.target.closest(".frame-ph"); if (b) openLB(b.dataset.img, b.dataset.cap); });

  // fotos do vinho — ampliar, revelar e parallax
  document.querySelectorAll(".wduo__ph, .wph").forEach(el => el.addEventListener("click", () => openLB(el.dataset.img, el.dataset.cap)));
  const wphs = [...document.querySelectorAll(".wph")];
  const wio = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.querySelectorAll(".wph").forEach((f, j) => setTimeout(() => f.classList.add("in"), j * 140)); wio.unobserve(e.target); }
  }), { threshold: .15 });
  wio.observe($("wgal"));
  function drawWgal() {
    wphs.forEach(f => {
      const b = f.getBoundingClientRect();
      if (b.bottom < 0 || b.top > innerHeight) return;
      const k = (b.top + b.height / 2) / innerHeight - .5;
      f.firstElementChild.style.transform = `translateY(${-7 + k * 12}%)`;
    });
  }

  // =======================================================
  // índice de capítulos
  // =======================================================
  const links = [...document.querySelectorAll(".chapters a")];
  function chapterNow() {
    const mid = (el, f) => el.getBoundingClientRect().top + el.offsetHeight * f - innerHeight * .5;
    const tops = { retrato: mid(tr3, .5), perfume: mid(tr2, .6), vinho: mid(tr1, .55), moda: mid(tr4, .55) };
    let cur = "inicio";
    for (const k of ["retrato", "perfume", "vinho", "moda"]) if (tops[k] <= 0) cur = k;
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
    if (near(opening)) drawOpening();
    if (near(tr3)) { fit(cv4); drawIris(); }
    if (near(tr4)) { if (fit(cv5) || !frost.length) buildFrost(); drawFrost(stickyProgress(tr4), reduced ? 0 : time); }
    if (near(dark)) drawDark(reduced ? 0 : time);
    if (near($("wgal"))) drawWgal();
    chapterNow();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
