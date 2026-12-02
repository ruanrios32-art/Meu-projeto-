// ---------- dados dos produtos (lidos da referência) ----------
const SW = { white: "#f4f7fb", blue: "#7fa3c4", silver: "#c9d3dc", black: "#1c242c", grey: "#b9c4ce", navy: "#26364a", "blue gloss": "#9db8d0" };
const PRODUCTS = [
  { img: "p1", name: ["AURORA SILVER", "REFLECTIVE PUFFER JACKET"], colors: ["white", "blue"], price: "$999.99", tag: "white" },
  { img: "p2", name: ["ORBIT SILVER", "HIGH-GLOSS PUFFER"], colors: ["silver"], price: "$1,299.99", tag: "silver" },
  { img: "p3", name: ["STEALTH BLACK", "HEAVY SHIELD PUFFER"], colors: ["black", "white"], price: "$1,199.99", tag: "black" },
  { img: "p4", name: ["GLACIER WHITE", "INSULATED PUFFER JACKET"], colors: ["grey"], price: "$1,299.99", tag: "silver" },
  { img: "p5", name: ["POLAR GLOSS", "BLUE PUFFER JACKET"], colors: ["blue gloss"], price: "$899.99", tag: "blue" },
  { img: "p6", name: ["STEALTH BLACK", "HEAVY PUFFER JACKET"], colors: ["navy", "black"], price: "$1,199.99", tag: "black" },
  { img: "p7", name: ["ICEFIELD BLUE", "TECH PUFFER JACKET"], colors: ["blue"], price: "$999.99", tag: "blue" },
  { img: "p8", name: ["POLAR WHITE", "SHELL PUFFER JACKET"], colors: ["white"], price: "$1,499.99", tag: "white" },
];

const grid = document.getElementById("grid");
grid.insertAdjacentHTML("beforeend", PRODUCTS.map(p => `
  <article class="card reveal" data-tag="${p.tag}" data-name="${p.name[0]}" tabindex="0">
    <div class="card__media"><img src="assets/${p.img}.jpg" alt="${p.name.join(" — ")}" loading="lazy"></div>
    <p class="mono card__name">${p.name[0]}<br>${p.name[1]}</p>
    <p class="mono card__colors">${p.colors.map(c => `<span><i style="background:${SW[c]}"></i>${c}</span>`).join("")}</p>
    <p class="mono card__price">${p.price}</p>
  </article>`).join(""));

// ---------- carrinho ----------
let cart = 0;
const cartN = document.getElementById("cartN");
const toast = document.getElementById("toast");
let tId;
function addToCart(name) {
  cart++;
  cartN.textContent = cart;
  cartN.classList.add("show");
  toast.textContent = `[ ${name} ] ADDED TO CART — ${cart} ITEM${cart > 1 ? "S" : ""}`;
  toast.classList.add("show");
  clearTimeout(tId);
  tId = setTimeout(() => toast.classList.remove("show"), 2200);
}
document.getElementById("addHero").addEventListener("click", () => {
  const size = document.querySelector('[data-group="size"] .on').textContent;
  const col = document.querySelector('[data-group="colour"] .on').textContent;
  addToCart(`ARTIC 01 / ${size} / ${col}`);
});
document.querySelectorAll(".add").forEach(b => b.addEventListener("click", () => addToCart(b.dataset.name)));
grid.addEventListener("click", e => {
  const c = e.target.closest(".card");
  if (c) addToCart(c.dataset.name);
});
grid.addEventListener("keydown", e => {
  const c = e.target.closest(".card");
  if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); addToCart(c.dataset.name); }
});

// ---------- seleção de tamanho / cor ----------
document.querySelectorAll(".opts__row").forEach(row => row.addEventListener("click", e => {
  const b = e.target.closest("button");
  if (!b) return;
  row.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
}));

// ---------- thumbs do hero ----------
const thumbs = [...document.querySelectorAll(".thumb")];
const slideN = document.getElementById("slideN");
thumbs.forEach((t, i) => t.addEventListener("click", () => {
  thumbs.forEach(x => x.classList.toggle("is-active", x === t));
  slideN.textContent = String(i + 1).padStart(2, "0");
}));

// ---------- filtros ----------
const fBtn = document.getElementById("filterBtn");
const fBox = document.getElementById("filters");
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
  grid.querySelectorAll(".card").forEach(c => c.classList.toggle("is-out", f !== "all" && c.dataset.tag !== f));
});

// ---------- código de barras ----------
const bc = document.getElementById("barcode");
const pattern = "2112131221131121231121312211213121131221";
bc.innerHTML = [...pattern].map((w, i) =>
  `<b style="width:calc(var(--u)*${w * 0.55});margin-right:calc(var(--u)*${(i % 3 === 0 ? 1.1 : 0.55)})"></b>`).join("");

// ---------- reveal on scroll ----------
document.querySelectorAll(".collection__head, .feature, .manifesto__title").forEach(el => el.classList.add("reveal"));
const io = new IntersectionObserver(es => es.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
}), { threshold: .12 });
document.querySelectorAll(".reveal").forEach((el, i) => { el.style.transitionDelay = `${(i % 5) * 60}ms`; io.observe(el); });
