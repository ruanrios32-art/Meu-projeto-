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
    ["Nome da Professora", "professora"],
    ["Nome Sobrenome", "participante 01"],
    ["Nome Sobrenome", "participante 02"],
    ["Nome Sobrenome", "participante 03"],
    ["Nome Sobrenome", "participante 04"],
    ["Nome Sobrenome", "participante 05"],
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
    const gap = innerHeight * (innerWidth < 820 ? .15 : .19);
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
    // fundo escuro → azul da moda
    const bg = lerpC([13, 20, 24], [175, 197, 218], ease(seg(p, .88, 1)));
    opStage.style.background = `rgb(${bg})`;
    opening.style.background = `rgb(${bg})`;
  }

  // =======================================================
  // TRANSIÇÃO 3 — revelação: a luz vermelha do quarto escuro
  // acende, o papel cai na bandeja e o retrato aparece nele
  // =======================================================
  const tr3 = $("tr3"), devStage = $("devStage"), cv4 = $("devCv"), c4 = cv4.getContext("2d");
  const devPaper = $("devPaper"), devImg = $("devImg"), devSafe = $("devSafe"), devWord = $("devWord"),
        devLamp = $("devLamp"), devTitle = $("devTitle"), devCap = $("devCap");
  const CREAM = [240, 226, 208], RED = [46, 6, 8], END = [26, 13, 7];
  const lerp3 = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const R4 = rng(77);
  const specks = Array.from({ length: 40 }, () => ({ x: R4(), y: R4(), r: .5 + R4() * 1.6, s: .2 + R4() * .8, ph: R4() * 6.28 }));
  function drawDev(time) {
    const p = stickyProgress(tr3);
    const lamp = ease(seg(p, .02, .22));        // luz vermelha acende
    const drop = easeOut(seg(p, .18, .36));     // papel cai na bandeja
    const dev = seg(p, .34, .72);               // imagem revelando
    const lights = ease(seg(p, .74, .9));       // luz normal volta
    const zoom = ease(seg(p, .74, 1));          // aproxima até preencher

    const bg = lights > 0 ? lerp3(RED, END, lights) : lerp3(CREAM, RED, lamp);
    devStage.style.backgroundColor = `rgb(${bg})`;
    devLamp.style.opacity = lamp * (1 - lights);
    devWord.style.opacity = 1 - lamp;
    devWord.style.transform = `translate(-50%, -50%) scale(${1 + lamp * .15})`;
    devWord.style.filter = `blur(${lamp * 10}px)`;

    // papel: cai girando, assenta, depois endireita e cresce
    const W = innerWidth, H = innerHeight;
    const ph = Math.min(H * .66, W * 1.05), pw = ph * .78;
    const cover = H / ph;  // termina com a altura da tela, sem cortar o rosto
    const sc = (1.25 - drop * .25) * (1 + (cover - 1) * zoom);
    const rot = (1 - drop) * -14 + drop * (1 - zoom) * -3;
    const ty = (1 - drop) * -H * .12;
    devPaper.style.width = `${pw}px`; devPaper.style.height = `${ph}px`;
    devPaper.style.opacity = drop > 0 ? Math.min(1, drop * 3) : 0;
    devPaper.style.transform = `translate(-50%, calc(-50% + ${ty}px)) rotate(${rot}deg) scale(${sc})`;
    devPaper.style.setProperty("--b", 12 * (1 - ease(seg(p, .74, .84))));
    devPaper.style.boxShadow = `0 30px 70px rgba(0,0,0,${(.55 * (1 - zoom)).toFixed(3)})`;

    // a imagem surge do papel branco: primeiro as sombras, depois os detalhes
    const d1 = ease(dev);
    devImg.style.opacity = Math.min(1, d1 * 1.6);
    devImg.style.filter = `brightness(${(3 - d1 * 1.85 + lights * .1).toFixed(3)}) contrast(${(.3 + d1 * .78).toFixed(3)}) grayscale(${(1 - lights).toFixed(3)})`;
    devSafe.style.opacity = (1 - lights) * .6;

    // ondas do líquido e poeira na luz vermelha
    const C = cv4.width, Hh = cv4.height;
    c4.clearRect(0, 0, C, Hh);
    const vis = lamp * (1 - lights);
    if (vis > .01) {
      const cx = C / 2, cy = Hh / 2, base = pw * DPR * .62;
      for (let i = 0; i < 4; i++) {
        const k = ((time / 3200 + i / 4) % 1);
        const rr = base + k * Math.max(C, Hh) * .5;
        c4.strokeStyle = `rgba(255,90,80,${(.22 * (1 - k) * vis * drop).toFixed(3)})`;
        c4.lineWidth = 1.2 * DPR;
        c4.beginPath(); c4.ellipse(cx, cy, rr, rr * .9, 0, 0, Math.PI * 2); c4.stroke();
      }
      for (const s of specks) {
        const x = (s.x + Math.sin(time / 4000 + s.ph) * .02) * C;
        const y = ((s.y - time * s.s / 60000) % 1 + 1) % 1 * Hh;
        c4.fillStyle = `rgba(255,120,100,${(.45 * vis * (.5 + .5 * Math.sin(time / 700 + s.ph))).toFixed(3)})`;
        c4.beginPath(); c4.arc(x, y, s.r * DPR, 0, Math.PI * 2); c4.fill();
      }
    }

    // título e cronômetro do revelador
    const tp = easeOut(seg(p, .8, .97));
    devTitle.style.opacity = tp;
    devTitle.style.transform = `translate(-50%, calc(-50% + ${(1 - tp) * 30}px))`;
    devTitle.style.letterSpacing = `${(.3 - tp * .28).toFixed(3)}em`;
    const secs = Math.round(dev * 90);
    devCap.textContent = `revelador · ${Math.floor(secs / 60)}:${String(secs % 60).padStart(2, "0")}`;
    devCap.style.opacity = drop * (1 - lights);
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
  dPhotos.innerHTML = DARK.map((d, i) => `<figure class="dark__ph" data-i="${i}"><img src="assets/real/${d.img}.jpg" alt="Retrato ${pad2(i + 1)} — ${d.light.toLowerCase()}"${i > 1 ? ' loading="lazy"' : ""}></figure>`).join("");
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

    dPh.forEach((el, k) => {
      if (k < i) { el.style.visibility = "hidden"; return; }
      el.style.visibility = k <= next ? "visible" : "hidden";
      el.style.zIndex = k;
    });
    // foto atual: escurece e recua quando a próxima entra
    const cur = dPh[i];
    cur.style.clipPath = "inset(0 0 0 0)";
    cur.style.filter = `brightness(${1 - t * .6}) saturate(${1 - t * .4})`;
    // próxima: revelada pela fenda (da direita para a esquerda)
    if (next !== i) {
      const n = dPh[next];
      n.style.clipPath = `inset(0 0 0 ${(1 - t) * 100}%)`;
      n.style.filter = `brightness(${.6 + t * .4})`;
    }
    // fenda de luz alinhada à borda da revelação
    const pr = dPhotos.getBoundingClientRect(), sr = dStage.getBoundingClientRect();
    dSlit.style.left = `${pr.left - sr.left + pr.width * (1 - t)}px`;
    dSlit.style.top = `${pr.top - sr.top - 20}px`; dSlit.style.bottom = "auto"; dSlit.style.height = `${pr.height + 40}px`;
    dSlit.style.opacity = next !== i && t > .01 && t < .99 ? Math.sin(t * Math.PI) : 0;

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
    ["assets/real/w-hands.jpg", "Mãos à mesa"], ["assets/real/w-scene.jpg", "A mesa"], ["assets/real/w-board-close.jpg", "Detalhe"]];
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
    const ob = opening.getBoundingClientRect().bottom;
    const tops = {
      moda: ob - innerHeight * 1.05,
      vinho: tr1.getBoundingClientRect().top + tr1.offsetHeight * .55 - innerHeight * .5,
      perfume: tr2.getBoundingClientRect().top + tr2.offsetHeight * .6 - innerHeight * .5,
      retrato: tr3.getBoundingClientRect().top + tr3.offsetHeight * .5 - innerHeight * .5,
    };
    let cur = "inicio";
    for (const k of ["moda", "vinho", "perfume", "retrato"]) if (tops[k] <= 0) cur = k;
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
    if (near(tr3)) { fit(cv4); drawDev(reduced ? 0 : time); }
    if (near(dark)) drawDark(reduced ? 0 : time);
    if (near($("wgal"))) drawWgal();
    chapterNow();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
