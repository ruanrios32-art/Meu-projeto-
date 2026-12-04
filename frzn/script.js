// ---------- dados dos looks (lidos da referência) ----------
// Para trocar pelas suas fotos: substitua assets/cut-N.png (PNG com fundo transparente)
const SW = { grafite: "#55585c", oliva: "#56653f", terra: "#5a3426", bege: "#e2cfa6", cinza: "#8b8784", marinho: "#1e2347", preto: "#141414", jeans: "#6f93bd" };
const PRODUCTS = [
  { img: "moda/c2174", name: ["ENCONTRO", "GRAFITE + OLIVA"], colors: ["grafite", "oliva", "jeans"], price: "LOOK 01", tag: "dupla" },
  { img: "moda/c2172", name: ["VIOLA", "CAMISETAS DW + JEANS"], colors: ["grafite", "oliva", "jeans"], price: "LOOK 02", tag: "dupla" },
  { img: "moda/c2169", name: ["COSTAS", "BEGE + TERRA"], colors: ["bege", "terra", "jeans"], price: "LOOK 03", tag: "dupla" },
  { img: "moda/c2170", name: ["POLOS", "CINZA + MARINHO"], colors: ["cinza", "marinho", "jeans"], price: "LOOK 04", tag: "dupla" },
  { img: "moda/c2168", name: ["TERRA", "CAMISETA LISA + JEANS"], colors: ["terra", "jeans"], price: "LOOK 05", tag: "solo" },
  { img: "moda/c2178", name: ["CHAPÉU", "PRETO TOTAL"], colors: ["preto"], price: "LOOK 06", tag: "solo" },
  { img: "moda/c2180", name: ["BANQUETA", "GRAFITE + JEANS CLARO"], colors: ["grafite", "jeans"], price: "LOOK 07", tag: "solo" },
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = id => document.getElementById(id);

// ---------- carrinho ----------
let cart = 0, tId;
function addToCart(name) {
  cart++;
  $("cartN").textContent = cart;
  $("cartN").classList.add("show");
  const t = $("toast");
  t.textContent = `[ ${name} ] SALVO NOS FAVORITOS — ${cart} LOOK${cart > 1 ? "S" : ""}`;
  t.classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => t.classList.remove("show"), 2200);
}
$("addHero").addEventListener("click", () => {
  const size = document.querySelector('[data-group="size"] .on').textContent;
  const col = document.querySelector('[data-group="colour"] .on').textContent;
  addToCart(`DUPLA 01 / ${size} / ${col}`);
});
document.querySelectorAll(".add").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.name)));

// ---------- tamanho / cor ----------
document.querySelectorAll(".opts__row").forEach(row => row.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (b) row.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
}));

// ---------- thumbs do hero ----------
const thumbs = [...document.querySelectorAll(".thumb")];
thumbs.forEach((t, i) => t.addEventListener("click", () => {
  thumbs.forEach(x => x.classList.toggle("is-active", x === t));
  $("slideN").textContent = String(i + 1).padStart(2, "0");
}));

// =========================================================
// RUNWAY — o scroll vertical move os looks para o lado;
// o look que chega ao centro cresce e vira o selecionado.
// =========================================================
const runway = $("runway"), stage = $("stage"), track = $("track");
let list = [];          // produtos visíveis (após filtro)
let els = [];
let target = 0, current = 0, active = -1;

function stepPx() { return innerHeight * (innerWidth < 820 ? 0.5 : 0.6); }

function build() {
  track.innerHTML = list.map((p, i) =>
    `<button class="look" data-i="${i}" aria-label="${p.name.join(" — ")}"><img src="assets/${p.img}.webp" alt="" loading="lazy"></button>`).join("");
  els = [...track.children];
  $("rwTotal").textContent = String(list.length).padStart(2, "0");
  runway.style.height = `${innerHeight + stepPx() * Math.max(list.length - 1, 0)}px`;
  active = -1;
  onScroll();
  current = target;
  render();
}

function onScroll() {
  const r = runway.getBoundingClientRect();
  const range = runway.offsetHeight - innerHeight;
  const p = range > 0 ? Math.min(Math.max(-r.top / range, 0), 1) : 0;
  target = p * (list.length - 1);
  $("rwBar").style.width = `${p * 100}%`;
}

function render() {
  const w = stage.clientWidth;
  const mobile = innerWidth < 820;
  const gap = w * (mobile ? 0.36 : 0.2);
  els.forEach((el, i) => {
    const d = i - current, ad = Math.abs(d);
    const near = Math.max(0, 1 - ad);                 // 1 no centro → 0 a um passo
    const scale = 0.62 + 0.38 * near;                 // zoom do look central
    const x = d * gap * (1 - Math.min(ad, 3) * 0.06); // aproxima os de longe
    const y = -near * 8;                              // leve "passo à frente"
    el.style.transform = `translate(calc(-50% + ${x}px), calc(-100% + ${y}px)) scale(${scale})`;
    el.style.opacity = ad > 3.2 ? 0 : (1 - Math.min(ad, 3) * 0.24).toFixed(3);
    el.style.filter = `brightness(${(0.72 + 0.28 * near).toFixed(3)}) blur(${(Math.max(0, ad - 1) * 1.2).toFixed(2)}px)`;
    el.style.zIndex = 100 - Math.round(ad * 10);
    el.tabIndex = Math.round(current) === i ? 0 : -1;
  });
  const idx = Math.round(current);
  if (idx !== active && list[idx]) setActive(idx);
}

function setActive(i) {
  active = i;
  const p = list[i], info = $("lookInfo");
  info.classList.add("swap");
  setTimeout(() => {
    $("liName").innerHTML = `${p.name[0]}<br>${p.name[1]}`;
    $("liColors").innerHTML = p.colors.map(c => `<span><i style="background:${SW[c]}"></i>${c}</span>`).join("");
    $("liPrice").textContent = p.price;
    info.classList.remove("swap");
  }, reduced ? 0 : 140);
  $("rwNow").textContent = String(i + 1).padStart(2, "0");
  $("rwGhost").textContent = p.name[0].split(" ")[0];
  $("rwPrev").disabled = i === 0;
  $("rwNext").disabled = i === list.length - 1;
}

function loop() {
  const diff = target - current;
  current = reduced || Math.abs(diff) < 0.001 ? target : current + diff * 0.14;
  render();
  requestAnimationFrame(loop);
}

// ir até um look = rolar a página até a posição correspondente
function goTo(i) {
  i = Math.max(0, Math.min(list.length - 1, i));
  const top = runway.getBoundingClientRect().top + scrollY + i * stepPx();
  scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
}

// encaixe suave no look mais próximo quando o scroll para
let snapT;
addEventListener("scroll", () => {
  onScroll();
  clearTimeout(snapT);
  const r = runway.getBoundingClientRect();
  const inside = r.top <= 1 && r.bottom >= innerHeight - 1;
  if (inside && list.length > 1) snapT = setTimeout(() => {
    const near = Math.round(target);
    if (Math.abs(target - near) > 0.02) goTo(near);
  }, 160);
}, { passive: true });
addEventListener("resize", build);

track.addEventListener("click", e => {
  const b = e.target.closest(".look");
  if (!b || dragMoved) return;
  const i = +b.dataset.i;
  if (i === Math.round(current)) addToCart(list[i].name[0]);
  else goTo(i);
});
$("rwPrev").addEventListener("click", () => goTo(Math.round(target) - 1));
$("rwNext").addEventListener("click", () => goTo(Math.round(target) + 1));
$("liAdd").addEventListener("click", () => list[active] && addToCart(list[active].name[0]));

addEventListener("keydown", e => {
  if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
  const r = runway.getBoundingClientRect();
  if (r.top > innerHeight * 0.5 || r.bottom < innerHeight * 0.5) return;
  e.preventDefault();
  goTo(Math.round(target) + (e.key === "ArrowRight" ? 1 : -1));
});

// arrastar para o lado (mouse e toque)
let dragX = null, dragMoved = false;
stage.addEventListener("pointerdown", e => { dragX = e.clientX; dragMoved = false; });
addEventListener("pointermove", e => {
  if (dragX !== null && Math.abs(e.clientX - dragX) > 8) dragMoved = true;
});
addEventListener("pointerup", e => {
  if (dragX === null) return;
  const dx = e.clientX - dragX;
  dragX = null;
  if (Math.abs(dx) > 40) goTo(Math.round(target) + (dx < 0 ? 1 : -1));
  setTimeout(() => (dragMoved = false), 0);
});

// ---------- filtros ----------
const fBtn = $("filterBtn"), fBox = $("filters");
fBtn.addEventListener("click", () => {
  const open = fBox.hidden;
  fBox.hidden = !open;
  fBtn.setAttribute("aria-expanded", open);
});
fBox.addEventListener("click", e => {
  const b = e.target.closest(".chip");
  if (!b) return;
  fBox.querySelectorAll(".chip").forEach(x => x.classList.toggle("on", x === b));
  const f = b.dataset.f;
  list = PRODUCTS.filter(p => f === "all" || p.tag === f);
  $("rwFilter").textContent = f === "all" ? "TODOS" : f.toUpperCase();
  build();
  goTo(0);
});

list = PRODUCTS.slice();
build();
requestAnimationFrame(loop);

// ---------- código de barras ----------
const pattern = "2112131221131121231121312211213121131221";
$("barcode").innerHTML = [...pattern].map((w, i) =>
  `<b style="width:calc(var(--u)*${w * 0.55});margin-right:calc(var(--u)*${(i % 3 === 0 ? 1.1 : 0.55)})"></b>`).join("");

// ---------- reveal on scroll ----------
document.querySelectorAll(".collection__head, .feature, .intro, .manifesto__title").forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 5) * 60}ms`; io.observe(el); });
