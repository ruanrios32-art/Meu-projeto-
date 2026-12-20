// CHOCOTINS KIDS — personagens desenhados 100% por código (SVG).
// Chocotins(opts) e Cacau(opts) devolvem um <g> SVG em coordenadas locais.
//   Chocotins: caixa 400 x 620, pés em y≈600, centro x=200.
//   Cacau:     caixa 300 x 320, base em y≈300, centro x=150.
// Paleta oficial (não mudar):
const COR = {
  verde: '#03BB85', verdeEsc: '#029468', verdeClaro: '#5FD9B0',
  choco: '#75432C', chocoEsc: '#4E2A1A', marrom2: '#A56B38',
  creme: '#F5E5C9', branco: '#FFFFFF', dourado: '#FFC928', douradoEsc: '#D99A00',
  linha: '#3A2216',
  pele: '#C27C48', peleSombra: '#A5643A', peleClara: '#D9965F',
  cabelo: '#3B2314', cabeloLuz: '#5A3620',
  iris: '#5A3420', boca: '#7A2318', lingua: '#E46A6A', bochecha: '#E8735F',
  capi: '#A8642F', capiEsc: '#7E4522', capiClaro: '#C98A50', capiFocinho: '#8A4F2A',
};
const L = 5; // espessura do contorno

const rad = (d) => (d * Math.PI) / 180;
const pt = (p, ang, len) => [p[0] + Math.cos(rad(ang)) * len, p[1] + Math.sin(rad(ang)) * len];
const f = (n) => Math.round(n * 10) / 10;

// membro com contorno: polyline grossa (contorno) + polyline de cor por cima
function membro(pts, cor, larg) {
  const d = pts.map((p, i) => (i ? 'L' : 'M') + f(p[0]) + ',' + f(p[1])).join(' ');
  return `<path d="${d}" fill="none" stroke="${COR.linha}" stroke-width="${larg + L * 2}" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="${d}" fill="none" stroke="${cor}" stroke-width="${larg}" stroke-linecap="round" stroke-linejoin="round"/>`;
}

function mao(p, ang = 90, aberta = true) {
  const [x, y] = p;
  const pol = pt(p, ang - 70, 15);
  let dedos = '';
  if (aberta) {
    for (let i = -2; i <= 1; i++) {
      const q = pt(p, ang + i * 22 + 10, 16);
      dedos += `<circle cx="${f(q[0])}" cy="${f(q[1])}" r="7" fill="${COR.pele}" stroke="${COR.linha}" stroke-width="${L - 1}"/>`;
    }
  }
  return `<g>${dedos}
    <circle cx="${f(pol[0])}" cy="${f(pol[1])}" r="7" fill="${COR.pele}" stroke="${COR.linha}" stroke-width="${L - 1}"/>
    <circle cx="${f(x)}" cy="${f(y)}" r="16" fill="${COR.pele}" stroke="${COR.linha}" stroke-width="${L}"/>
    <circle cx="${f(x)}" cy="${f(y)}" r="11" fill="${COR.pele}"/></g>`;
}

// ---------- CABEÇA DO CHOCOTINS ----------
function olho(cx, cy, e, lado) {
  const lx = e.olhar ? e.olhar[0] : 0, ly = e.olhar ? e.olhar[1] : 0;
  const t = e.olhos || 'aberto';
  if (t === 'feliz') // ^ ^ (rindo, cantando)
    return `<path d="M${cx - 22},${cy + 8} Q${cx},${cy - 22} ${cx + 22},${cy + 8}" fill="none" stroke="${COR.linha}" stroke-width="8" stroke-linecap="round"/>`;
  if (t === 'fechado') // ‿ (orando, calmo)
    return `<path d="M${cx - 20},${cy} Q${cx},${cy + 16} ${cx + 20},${cy}" fill="none" stroke="${COR.linha}" stroke-width="7" stroke-linecap="round"/>
            <path d="M${cx - 20},${cy} l-7,-5 M${cx + 20},${cy} l7,-5" stroke="${COR.linha}" stroke-width="4" stroke-linecap="round"/>`;
  const arreg = t === 'arregalado';
  const rx = arreg ? 33 : 29, ry = arreg ? 38 : 34;
  const ri = arreg ? 15 : 20, rp = arreg ? 7 : 11;
  const ix = cx + lx * 9, iy = cy + 4 + ly * 9;
  let palp = '';
  if (t === 'triste') palp = `<path d="M${cx - rx - 3},${cy - 14} Q${cx},${cy - ry - 6} ${cx + rx + 3},${cy - 14} L${cx + rx + 3},${cy - ry - 8} L${cx - rx - 3},${cy - ry - 8}Z" fill="${COR.pele}"/>
     <path d="M${cx - rx},${cy - 14} Q${cx},${cy - 24} ${cx + rx},${cy - 14}" fill="none" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round"/>`;
  if (t === 'meio') palp = `<path d="M${cx - rx - 3},${cy - 4} L${cx + rx + 3},${cy - 4} L${cx + rx + 3},${cy - ry - 8} L${cx - rx - 3},${cy - ry - 8}Z" fill="${COR.pele}"/>
     <path d="M${cx - rx + 2},${cy - 4} L${cx + rx - 2},${cy - 4}" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/>`;
  const brilho = e.brilho ? `<path d="M${ix - 4},${iy - 12} l3,8 8,3 -8,3 -3,8 -3,-8 -8,-3 8,-3z" fill="#fff"/>` :
    `<circle cx="${ix + 6}" cy="${iy - 7}" r="6.5" fill="#fff"/><circle cx="${ix - 6}" cy="${iy + 7}" r="3" fill="#fff"/>`;
  return `<g><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#fff" stroke="${COR.linha}" stroke-width="${L}"/>
    <clipPath id="co${lado}${cx}${cy}${t}"><ellipse cx="${cx}" cy="${cy}" rx="${rx - 2}" ry="${ry - 2}"/></clipPath>
    <g clip-path="url(#co${lado}${cx}${cy}${t})">
      <circle cx="${ix}" cy="${iy}" r="${ri}" fill="${COR.iris}"/>
      <circle cx="${ix}" cy="${iy}" r="${ri - 6}" fill="#7A4A2A" opacity=".55"/>
      <circle cx="${ix}" cy="${iy}" r="${rp}" fill="#160b05"/>${brilho}${palp}
    </g><ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="none" stroke="${COR.linha}" stroke-width="${L}"/></g>`;
}

function sobrancelhas(e) {
  const t = e.sobr || 'normal';
  const S = { // [x1,y1,cx,cy,x2,y2] esquerda (a direita é espelhada)
    normal: [134, 190, 158, 180, 184, 188],
    alta: [134, 182, 158, 168, 184, 178],
    preocupada: [136, 190, 160, 186, 184, 176],
    brava: [136, 180, 160, 186, 186, 196],
    pensativa: [134, 192, 158, 184, 184, 192],
  };
  const a = S[t];
  const esq = `M${a[0]},${a[1]} Q${a[2]},${a[3]} ${a[4]},${a[5]}`;
  let b = a;
  if (t === 'pensativa') b = [134, 178, 158, 164, 184, 174]; // uma levantada
  const dir = `M${400 - b[0]},${b[1]} Q${400 - b[2]},${b[3]} ${400 - b[4]},${b[5]}`;
  return `<path d="${esq} ${dir}" fill="none" stroke="${COR.cabelo}" stroke-width="11" stroke-linecap="round"/>`;
}

function boca(e) {
  const t = e.boca || 'sorriso';
  const cx = 200, y = 290;
  if (t === 'aberta' || t === 'risada') {
    const w = t === 'risada' ? 42 : 34, h = t === 'risada' ? 52 : 42;
    return `<path d="M${cx - w},${y} Q${cx},${y + 6} ${cx + w},${y} Q${cx + w - 4},${y + h} ${cx},${y + h + 2} Q${cx - w + 4},${y + h} ${cx - w},${y}Z" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
      <clipPath id="cb${t}"><path d="M${cx - w},${y} Q${cx},${y + 6} ${cx + w},${y} Q${cx + w - 4},${y + h} ${cx},${y + h + 2} Q${cx - w + 4},${y + h} ${cx - w},${y}Z"/></clipPath>
      <g clip-path="url(#cb${t})"><rect x="${cx - w}" y="${y - 4}" width="${w * 2}" height="14" fill="#fff"/>
      <ellipse cx="${cx}" cy="${y + h + 4}" rx="${w * 0.62}" ry="${h * 0.42}" fill="${COR.lingua}"/></g>`;
  }
  if (t === 'o') return `<ellipse cx="${cx}" cy="${y + 16}" rx="14" ry="18" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="${L}"/><ellipse cx="${cx}" cy="${y + 26}" rx="8" ry="6" fill="${COR.lingua}"/>`;
  if (t === 'cantando') return `<ellipse cx="${cx}" cy="${y + 18}" rx="22" ry="25" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="${L}"/><rect x="${cx - 14}" y="${y - 4}" width="28" height="9" rx="3" fill="#fff"/><ellipse cx="${cx}" cy="${y + 33}" rx="13" ry="8" fill="${COR.lingua}"/>`;
  if (t === 'triste') return `<path d="M${cx - 24},${y + 20} Q${cx},${y + 2} ${cx + 24},${y + 20}" fill="none" stroke="${COR.linha}" stroke-width="7" stroke-linecap="round"/>`;
  if (t === 'medo') return `<path d="M${cx - 30},${y + 14} q7.5,-10 15,0 t15,0 t15,0 t15,0" fill="none" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>`;
  if (t === 'lado') return `<path d="M${cx - 6},${y + 12} Q${cx + 14},${y + 18} ${cx + 30},${y + 6}" fill="none" stroke="${COR.linha}" stroke-width="7" stroke-linecap="round"/>`;
  // sorriso fechado
  return `<path d="M${cx - 30},${y + 4} Q${cx},${y + 32} ${cx + 30},${y + 4}" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M${cx - 30},${y + 4} Q${cx},${y + 12} ${cx + 30},${y + 4}" fill="none" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round"/>`;
}

function cachos(lista, r, cor = COR.cabelo, luz = true) {
  return lista.map(([x, y, rr]) => `<circle cx="${x}" cy="${y}" r="${rr || r}" fill="${cor}" stroke="${COR.linha}" stroke-width="${L}"/>` +
    (luz ? `<path d="M${x - (rr || r) * 0.5},${y - (rr || r) * 0.1} q${(rr || r) * 0.45},${-(rr || r) * 0.55} ${(rr || r) * 0.9},0" fill="none" stroke="${COR.cabeloLuz}" stroke-width="4" stroke-linecap="round"/>` : '')).join('');
}

function cabeca(e = {}) {
  // cabelo de trás (cachos que saem do boné, até a altura das orelhas)
  const tras = cachos([[96, 190, 26], [92, 225, 22], [100, 255, 18], [304, 190, 26], [308, 225, 22], [300, 255, 18], [118, 150, 26], [282, 150, 26]], 24);
  const aba = `<g transform="rotate(-42 116 118)"><path d="M40,124 C40,92 192,92 192,124 C192,140 40,140 40,124Z" fill="${COR.verdeEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
               <path d="M52,118 C60,102 176,102 184,118" fill="none" stroke="${COR.verde}" stroke-width="10" stroke-linecap="round"/></g>`;
  const orelhas = [[104, 228], [296, 228]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="24" fill="${COR.pele}" stroke="${COR.linha}" stroke-width="${L}"/><path d="M${x + (x < 200 ? 4 : -4)},${y - 10} q${x < 200 ? -8 : 8},10 0,20" fill="none" stroke="${COR.peleSombra}" stroke-width="5" stroke-linecap="round"/>`).join('');
  const rosto = `<path d="M110,190 C108,120 292,120 290,190 C298,280 262,336 200,338 C138,336 102,280 110,190Z" fill="${COR.pele}" stroke="${COR.linha}" stroke-width="${L}"/>
                 <path d="M120,250 C130,300 160,326 200,330 C170,318 140,295 128,250Z" fill="${COR.peleSombra}" opacity=".35"/>`;
  // boné virado pra trás: copa + abertura com fita marrom + botão
  const bone = `<path d="M100,178 C88,70 312,70 300,178 C268,160 132,160 100,178Z" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M200,84 C186,110 182,140 184,166 M200,84 C214,110 218,140 216,166" fill="none" stroke="${COR.verdeEsc}" stroke-width="4"/>
    <path d="M120,110 C150,94 180,96 196,88" fill="none" stroke="${COR.verdeClaro}" stroke-width="7" stroke-linecap="round" opacity=".8"/>
    <path d="M150,170 C152,128 248,128 250,170 C230,164 170,164 150,170Z" fill="${COR.cabelo}" stroke="${COR.linha}" stroke-width="${L}"/>
    ${cachos([[172, 150, 13], [200, 142, 14], [228, 150, 13]], 13, COR.cabelo, true)}
    <path d="M144,170 C170,160 230,160 256,170 L256,186 C230,176 170,176 144,186Z" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <circle cx="178" cy="174" r="3.5" fill="${COR.creme}"/><circle cx="200" cy="172" r="3.5" fill="${COR.creme}"/><circle cx="222" cy="174" r="3.5" fill="${COR.creme}"/>
    <ellipse cx="200" cy="82" rx="11" ry="6" fill="${COR.verdeEsc}" stroke="${COR.linha}" stroke-width="4"/>`;
  // cachinhos da frente (franja que escapa por baixo do boné)
  const franja = cachos([[114, 192, 16], [106, 216, 13], [286, 192, 16], [294, 216, 13]], 15);
  const boch = `<ellipse cx="130" cy="282" rx="18" ry="10" fill="${COR.bochecha}" opacity=".45"/><ellipse cx="270" cy="282" rx="18" ry="10" fill="${COR.bochecha}" opacity=".45"/>`;
  const nariz = `<path d="M188,270 Q200,283 212,270" fill="none" stroke="${COR.peleSombra}" stroke-width="6" stroke-linecap="round"/><ellipse cx="200" cy="265" rx="10" ry="7" fill="${COR.peleClara}"/>`;
  let extra = '';
  if (e.lagrima) extra += `<path d="M150,274 q-8,16 0,22 q8,-6 0,-22z" fill="#7FD3F7" stroke="${COR.linha}" stroke-width="3"/>`;
  if (e.suor) extra += `<path d="M300,150 q-10,18 0,24 q10,-6 0,-24z" fill="#9EE3FF" stroke="${COR.linha}" stroke-width="3"/><path d="M318,180 q-7,12 0,16 q7,-4 0,-16z" fill="#9EE3FF" stroke="${COR.linha}" stroke-width="3"/>`;
  return `<g class="cabeca">${aba}${tras}${orelhas}${rosto}${boch}${franja}<g transform="translate(0,-6)">${bone}</g>
    ${olho(158, 236, e, 'e')}${olho(242, 236, e, 'd')}${sobrancelhas(e)}${nariz}${boca(e)}${extra}</g>`;
}

// ---------- CORPO DO CHOCOTINS ----------
// pose: { bE:[a1,a2], bD:[a1,a2], pE:[a1,a2], pD:[a1,a2], dy, maoE, maoD, bracosNaFrente, inclina }
// ângulos em graus da tela (0 = direita, 90 = para baixo)
const POSES = {
  frente:     { bE: [112, 98], bD: [68, 82], pE: [93, 90], pD: [87, 90] },
  bracosAbertos: { bE: [160, 200], bD: [20, -20], pE: [96, 90], pD: [84, 90] },
  acenando:   { bE: [112, 98], bD: [-30, -80], pE: [93, 90], pD: [87, 90] },
  apontando:  { bE: [115, 100], bD: [-5, -12], pE: [96, 92], pD: [84, 88], maoD: 'aponta' },
  caminhando: { bE: [118, 95], bD: [72, 100], pE: [110, 92], pD: [72, 92] },
  correndo:   { bE: [150, 220], bD: [55, 95], pE: [130, 70], pD: [55, 120], dy: -10, inclina: 6 },
  pulando:    { bE: [-130, -110], bD: [-50, -70], pE: [120, 60], pD: [60, 120], dy: -45 },
  dancando:   { bE: [-150, -100], bD: [40, 120], pE: [92, 90], pD: [40, 70], inclina: -6 },
  sentado:    { bE: [100, 50], bD: [80, 130], pE: [110, 92], pD: [70, 88], dy: 50, coxa: 22, sentado: true },
  orando:     { bE: [100, -15], bD: [80, 195], pE: [93, 90], pD: [87, 90], maoE: 'junta', maoD: 'junta' },
  cantando:   { bE: [112, 98], bD: [60, -100], pE: [94, 90], pD: [84, 90], microfone: true },
  pensando:   { bE: [112, 98], bD: [80, 235], pE: [93, 90], pD: [87, 90], maoD: 'queixo', maoNaCara: true },
  abracando:  { bE: [75, 5], bD: [105, 175], pE: [94, 90], pD: [86, 90], bracosNaFrente: true },
};

function Chocotins(opts = {}) {
  const e = opts.expr || {};
  const p = Object.assign({}, POSES.frente, POSES[opts.pose] || {}, opts.ajuste || {});
  const dy = p.dy || 0;
  const coxa = p.coxa || 62, canela = 62;
  const ombE = [146, 330], ombD = [254, 330];
  const quadE = [176, 452], quadD = [224, 452];
  const LB1 = 58, LB2 = 52;

  const perna = (q, a, lado) => {
    const j = pt(q, a[0], coxa), pe = pt(j, a[1], canela);
    const virado = lado === 'e' ? -1 : 1;
    const barra = pt(j, a[1], canela - 12);
    return `${membro([q, j, pe], COR.choco, 46)}
      ${membro([barra, pe], COR.marrom2, 48)}
      <g transform="translate(${f(pe[0])},${f(pe[1] + 14)})">
        <path d="M${-30 * (virado < 0 ? 1.15 : 0.85)},4 C${-30},-20 ${30},-20 ${30 * (virado > 0 ? 1.15 : 0.85)},4 Z" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="${L}"/>
        <rect x="-34" y="2" width="68" height="12" rx="6" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/>
        <path d="M-12,-12 l8,6 M0,-14 l8,6" stroke="${COR.choco}" stroke-width="4" stroke-linecap="round"/>
      </g>`;
  };

  const braco = (o, a, tipoMao) => {
    const c = pt(o, a[0], LB1), h = pt(c, a[1], LB2);
    let m;
    if (tipoMao === 'aponta') {
      const tip = pt(h, a[1], 26);
      m = `${membro([h, tip], COR.pele, 11)}${mao(h, a[1], false)}`;
    } else m = mao(h, a[1], tipoMao !== 'junta' && tipoMao !== 'queixo');
    return { svg: `${membro([o, c, h], COR.verde, 36)}<circle cx="${f(h[0])}" cy="${f(h[1])}" r="20" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}"/>${m}`, mao: h };
  };

  const torso = `
    <path d="M128,350 C126,318 160,304 200,304 C240,304 274,318 272,350 L266,462 L134,462 Z" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M160,306 C170,330 230,330 240,306" fill="${COR.verdeEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M186,322 l-4,26 M214,322 l4,26" stroke="${COR.creme}" stroke-width="4" stroke-linecap="round"/>
    <path d="M146,392 L254,392 L262,470 C240,482 160,482 138,470 Z" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M156,384 L244,384 L240,436 L160,436 Z" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M150,326 L162,390 M250,326 L238,390" stroke="${COR.linha}" stroke-width="${22 + L * 2}" stroke-linecap="round"/>
    <path d="M150,326 L162,390 M250,326 L238,390" stroke="${COR.choco}" stroke-width="22" stroke-linecap="round"/>
    <circle cx="163" cy="388" r="9" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="4"/>
    <circle cx="237" cy="388" r="9" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="4"/>
    <g transform="translate(200,412) scale(.42)">${rostoCapivara()}</g>
    <path d="M168,442 v22 M160,450 h16" stroke="${COR.dourado}" stroke-width="6" stroke-linecap="round"/>
    <path d="M168,442 v22 M160,450 h16" stroke="${COR.douradoEsc}" stroke-width="2" stroke-linecap="round" opacity=".6"/>
    <path d="M200,470 L200,478" stroke="${COR.chocoEsc}" stroke-width="4"/>`;

  const pernas = `${perna(quadE, p.pE, 'e')}${perna(quadD, p.pD, 'd')}`;
  const bE = braco(ombE, p.bE, p.maoE), bD = braco(ombD, p.bD, p.maoD);
  let mic = '';
  if (p.microfone) {
    const h = bD.mao;
    mic = `<g transform="translate(${f(h[0])},${f(h[1])}) rotate(-20)"><rect x="-8" y="-6" width="16" height="44" rx="6" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="4"/><circle cx="0" cy="-16" r="15" fill="#C9C9D2" stroke="${COR.linha}" stroke-width="4"/><path d="M-9,-20 h18 M-11,-13 h22" stroke="#8B8B99" stroke-width="2"/></g>`;
  }
  const sombra = `<ellipse cx="200" cy="618" rx="${110 - Math.max(0, -dy) * 0.6}" ry="14" fill="#000" opacity=".12"/>`;
  const assento = p.sentado ? `<g transform="translate(200,500)"><rect x="-140" y="0" width="280" height="110" rx="18" fill="${COR.marrom2}" stroke="${COR.linha}" stroke-width="${L}"/><rect x="-140" y="0" width="280" height="26" rx="12" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/><path d="M-120,60 h240" stroke="${COR.choco}" stroke-width="5" opacity=".5"/></g>` : '';
  const frente = p.bracosNaFrente;
  const corpo = `<g transform="translate(0,${dy}) rotate(${p.inclina || 0} 200 460)">
      ${pernas}${torso}
      ${opts.noColo || ''}
      ${bE.svg}${p.maoNaCara ? '' : bD.svg}
      <g transform="${e.giro ? `rotate(${e.giro} 200 300)` : ''}">${cabeca(e)}</g>
      ${p.maoNaCara ? bD.svg : ''}${mic}
    </g>`;
  return `<g class="chocotins">${sombra}${assento}${corpo}</g>`;
}

// ---------- CACAU (capivara) ----------
function rostoCapivara() { // ícone (usado no bolso da jardineira e na mochila), centro 0,0
  return `<ellipse cx="-34" cy="-34" rx="14" ry="13" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="6"/>
    <ellipse cx="34" cy="-34" rx="14" ry="13" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="6"/>
    <ellipse cx="0" cy="0" rx="50" ry="42" fill="${COR.capi}" stroke="${COR.linha}" stroke-width="6"/>
    <ellipse cx="0" cy="14" rx="28" ry="20" fill="${COR.capiFocinho}"/>
    <path d="M-28,-6 q8,-8 16,0 M12,-6 q8,-8 16,0" fill="none" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round"/>
    <rect x="-7" y="22" width="14" height="10" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="3"/>`;
}

function olhoCapi(cx, cy, t, olhar = [0, 0]) {
  if (t === 'feliz') return `<path d="M${cx - 13},${cy + 5} Q${cx},${cy - 12} ${cx + 13},${cy + 5}" fill="none" stroke="${COR.linha}" stroke-width="7" stroke-linecap="round"/>`;
  if (t === 'dormindo') return `<path d="M${cx - 13},${cy} Q${cx},${cy + 10} ${cx + 13},${cy}" fill="none" stroke="${COR.linha}" stroke-width="6" stroke-linecap="round"/>`;
  if (t === 'arregalado') return `<ellipse cx="${cx}" cy="${cy}" rx="17" ry="20" fill="#fff" stroke="${COR.linha}" stroke-width="5"/><circle cx="${cx + olhar[0] * 5}" cy="${cy + olhar[1] * 5}" r="6" fill="#1a0d06"/><circle cx="${cx + olhar[0] * 5 + 2}" cy="${cy + olhar[1] * 5 - 2}" r="2" fill="#fff"/>`;
  if (t === 'brilho') return `<ellipse cx="${cx}" cy="${cy}" rx="13" ry="15" fill="#1a0d06"/><path d="M${cx},${cy - 9} l2.5,6.5 6.5,2.5 -6.5,2.5 -2.5,6.5 -2.5,-6.5 -6.5,-2.5 6.5,-2.5z" fill="#fff"/><circle cx="${cx - 5}" cy="${cy + 7}" r="2" fill="#fff"/>`;
  const x = cx + olhar[0] * 4, y = cy + olhar[1] * 4;
  return `<ellipse cx="${x}" cy="${y}" rx="12" ry="14" fill="#1a0d06"/><circle cx="${x + 4}" cy="${y - 5}" r="4.5" fill="#fff"/><circle cx="${x - 4}" cy="${y + 5}" r="2" fill="#fff"/>`;
}

// expr: feliz | dormindo | assustado | curioso | rindo | surpreso | fome | animado | normal
function Cacau(opts = {}) {
  const ex = opts.expr || 'normal';
  const C = {
    normal:    { olhos: 'normal', boca: 'sorriso' },
    feliz:     { olhos: 'feliz', boca: 'aberta' },
    dormindo:  { olhos: 'dormindo', boca: 'fechada', zzz: true },
    assustado: { olhos: 'arregalado', boca: 'o', suor: true, pelo: true, olhar: [0, 0] },
    curioso:   { olhos: 'normal', boca: 'lado', giro: 10, olhar: [1, -1], pergunta: true },
    rindo:     { olhos: 'feliz', boca: 'risada', lagrimas: true },
    surpreso:  { olhos: 'arregalado', boca: 'o', exclama: true, olhar: [0, -0.5] },
    fome:      { olhos: 'normal', boca: 'lingua', baba: true, olhar: [1, 0.5], comida: true },
    animado:   { olhos: 'brilho', boca: 'aberta', bracos: true, pulo: true },
    piscando:  { olhos: 'normal', olhos2: 'feliz', boca: 'aberta' },
  }[ex];
  const dy = C.pulo ? -18 : 0;
  const bocaY = 176;
  let boca = '';
  if (C.boca === 'sorriso') boca = `<path d="M130,${bocaY} Q140,${bocaY + 10} 150,${bocaY} Q160,${bocaY + 10} 170,${bocaY}" fill="none" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/><rect x="143" y="${bocaY + 2}" width="14" height="12" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="3"/>`;
  if (C.boca === 'fechada') boca = `<path d="M134,${bocaY} Q150,${bocaY + 8} 166,${bocaY}" fill="none" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/>`;
  if (C.boca === 'aberta' || C.boca === 'risada') {
    const w = C.boca === 'risada' ? 28 : 22, h = C.boca === 'risada' ? 30 : 22;
    boca = `<path d="M${150 - w},${bocaY - 2} Q150,${bocaY + 4} ${150 + w},${bocaY - 2} Q${150 + w - 4},${bocaY + h} 150,${bocaY + h} Q${150 - w + 4},${bocaY + h} ${150 - w},${bocaY - 2}Z" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="5" stroke-linejoin="round"/>
      <ellipse cx="150" cy="${bocaY + h - 6}" rx="${w * 0.55}" ry="6" fill="${COR.lingua}"/>
      <rect x="142" y="${bocaY}" width="16" height="12" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="3"/>`;
  }
  if (C.boca === 'o') boca = `<ellipse cx="150" cy="${bocaY + 10}" rx="11" ry="14" fill="${COR.boca}" stroke="${COR.linha}" stroke-width="5"/><rect x="144" y="${bocaY - 2}" width="12" height="8" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="2.5"/>`;
  if (C.boca === 'lado') boca = `<path d="M146,${bocaY + 2} Q160,${bocaY + 8} 172,${bocaY - 2}" fill="none" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/><rect x="146" y="${bocaY + 3}" width="13" height="11" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="3"/>`;
  if (C.boca === 'lingua') boca = `<path d="M130,${bocaY} Q150,${bocaY + 12} 170,${bocaY}" fill="none" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/><path d="M152,${bocaY + 5} q4,22 16,18 q8,-4 0,-22z" fill="${COR.lingua}" stroke="${COR.linha}" stroke-width="4"/><rect x="138" y="${bocaY + 2}" width="13" height="11" rx="2" fill="#fff" stroke="${COR.linha}" stroke-width="3"/>`;

  const olhar = C.olhar || [0, 0];
  const pelo = C.pelo ? `<path d="M70,110 l-14,-8 M64,140 l-16,0 M230,110 l14,-8 M236,140 l16,0 M150,58 l0,-16 M120,62 l-6,-14 M180,62 l6,-14" stroke="${COR.linha}" stroke-width="5" stroke-linecap="round"/>` : '';
  const zzz = C.zzz ? `<text x="214" y="70" font-family="Lilita One" font-size="34" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="2">z</text><text x="236" y="44" font-family="Lilita One" font-size="44" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="2">Z</text><circle cx="182" cy="160" r="10" fill="#CFF3FF" stroke="#7FC8E8" stroke-width="3" opacity=".9"/>` : '';
  const suor = C.suor ? `<path d="M224,92 q-10,18 0,24 q10,-6 0,-24z" fill="#9EE3FF" stroke="${COR.linha}" stroke-width="3"/>` : '';
  const perg = C.pergunta ? `<text x="222" y="70" font-family="Lilita One" font-size="62" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="3">?</text>` : '';
  const excl = C.exclama ? `<text x="228" y="72" font-family="Lilita One" font-size="66" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="3">!</text>` : '';
  const lagr = C.lagrimas ? `<path d="M100,140 q-14,10 -10,22 q10,-2 10,-22z M200,140 q14,10 10,22 q-10,-2 -10,-22z" fill="#9EE3FF" stroke="${COR.linha}" stroke-width="3"/>` : '';
  const baba = C.baba ? `<path d="M134,${bocaY + 4} q-4,16 2,20 q6,-4 -2,-20z" fill="#BFEFFF" stroke="${COR.linha}" stroke-width="2.5"/>` : '';
  const comida = C.comida ? `<g transform="translate(250,180) rotate(20)"><path d="M-30,0 A30,30 0 0 0 30,0 Z" fill="#3FAE4A" stroke="${COR.linha}" stroke-width="4"/><path d="M-24,0 A24,24 0 0 0 24,0 Z" fill="#FF5A5F"/><circle cx="-8" cy="8" r="2.5" fill="#222"/><circle cx="6" cy="12" r="2.5" fill="#222"/><circle cx="0" cy="4" r="2.5" fill="#222"/></g><text x="0" y="250" font-family="Lilita One" font-size="26" fill="${COR.choco}" stroke="#fff" stroke-width="5" paint-order="stroke">ronc!</text>` : '';
  const pulo = C.pulo ? `<path d="M90,300 l-12,10 M110,306 l-6,12 M210,300 l12,10 M190,306 l6,12" stroke="${COR.linha}" stroke-width="4" stroke-linecap="round"/>` : '';
  const patasCima = C.bracos ? `<ellipse cx="44" cy="150" rx="18" ry="24" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}" transform="rotate(-35 44 150)"/><ellipse cx="256" cy="150" rx="18" ry="24" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}" transform="rotate(35 256 150)"/>` : '';
  const patasFrente = C.bracos ? '' : `<ellipse cx="118" cy="282" rx="22" ry="16" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/><ellipse cx="182" cy="282" rx="22" ry="16" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
      <path d="M110,290 v-6 M120,292 v-6 M174,290 v-6 M184,292 v-6" stroke="${COR.linha}" stroke-width="3" stroke-linecap="round"/>`;

  return `<g class="cacau"><ellipse cx="150" cy="304" rx="${96 - (C.pulo ? 14 : 0)}" ry="11" fill="#000" opacity=".12"/>
   <g transform="translate(0,${dy})">
    <ellipse cx="76" cy="276" rx="26" ry="18" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
    <ellipse cx="224" cy="276" rx="26" ry="18" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M58,240 C50,170 100,150 150,150 C200,150 250,170 242,240 C238,290 200,296 150,296 C100,296 62,290 58,240Z" fill="${COR.capi}" stroke="${COR.linha}" stroke-width="${L}"/>
    <ellipse cx="150" cy="250" rx="54" ry="38" fill="${COR.capiClaro}" opacity=".7"/>
    ${patasCima}
    <g transform="${C.giro ? `rotate(${C.giro} 150 150)` : ''}">
      <ellipse cx="88" cy="74" rx="18" ry="16" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/><ellipse cx="90" cy="76" rx="8" ry="7" fill="#5C2F16"/>
      <ellipse cx="212" cy="74" rx="18" ry="16" fill="${COR.capiEsc}" stroke="${COR.linha}" stroke-width="${L}"/><ellipse cx="210" cy="76" rx="8" ry="7" fill="#5C2F16"/>
      <path d="M70,150 C62,90 96,62 150,62 C204,62 238,90 230,150 C226,192 196,204 150,204 C104,204 74,192 70,150Z" fill="${COR.capi}" stroke="${COR.linha}" stroke-width="${L}"/>
      <path d="M100,80 C120,70 140,68 160,70" fill="none" stroke="${COR.capiClaro}" stroke-width="7" stroke-linecap="round" opacity=".7"/>
      <path d="M98,164 C96,136 120,130 150,130 C180,130 204,136 202,164 C200,190 180,198 150,198 C120,198 100,190 98,164Z" fill="${COR.capiFocinho}" stroke="${COR.linha}" stroke-width="${L - 1}"/>
      <ellipse cx="136" cy="150" rx="6" ry="4" fill="${COR.linha}"/><ellipse cx="164" cy="150" rx="6" ry="4" fill="${COR.linha}"/>
      <ellipse cx="96" cy="150" rx="13" ry="8" fill="${COR.bochecha}" opacity=".5"/><ellipse cx="204" cy="150" rx="13" ry="8" fill="${COR.bochecha}" opacity=".5"/>
      ${olhoCapi(112, 118, C.olhos, olhar)}${olhoCapi(188, 118, C.olhos2 || C.olhos, olhar)}
      ${boca}${baba}${lagr}
    </g>
    <path d="M86,196 C120,212 180,212 214,196 L206,214 C180,226 120,226 94,214Z" fill="${COR.verdeEsc}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M110,208 C130,216 170,216 190,208 L150,262 Z" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <g transform="translate(150,226)" fill="${COR.creme}"><ellipse cx="0" cy="4" rx="7" ry="6"/><circle cx="-8" cy="-5" r="3"/><circle cx="-2.5" cy="-9" r="3"/><circle cx="3" cy="-9" r="3"/><circle cx="8.5" cy="-5" r="3"/></g>
    <path d="M206,200 l20,-8 l-4,18z M206,200 l18,14 l-14,6z" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="4" stroke-linejoin="round"/>
    ${patasFrente}${pelo}${suor}
   </g>${zzz}${perg}${excl}${comida}${pulo}</g>`;
}

// ---------- ACESSÓRIOS ----------
const Acessorios = {
  mochila: () => `<g><path d="M60,40 C60,0 140,0 140,40" fill="none" stroke="${COR.linha}" stroke-width="18"/><path d="M60,40 C60,0 140,0 140,40" fill="none" stroke="${COR.choco}" stroke-width="10"/>
    <rect x="20" y="36" width="160" height="190" rx="40" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/>
    <rect x="20" y="36" width="160" height="40" rx="20" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}"/>
    <rect x="44" y="140" width="112" height="70" rx="18" fill="${COR.marrom2}" stroke="${COR.linha}" stroke-width="${L}"/>
    <rect x="44" y="140" width="112" height="22" rx="10" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}"/>
    <g transform="translate(100,104) scale(.55)">${rostoCapivara()}</g>
    <rect x="94" y="156" width="12" height="16" rx="3" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="3"/></g>`,
  biblia: () => `<g><path d="M30,40 L160,24 L176,190 L46,206Z" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M22,36 L152,20 L168,186 L38,202Z" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M36,40 L146,27 L160,180 L50,194Z" fill="none" stroke="${COR.marrom2}" stroke-width="4" stroke-dasharray="8 6"/>
    <path d="M96,62 L104,150 M70,92 L130,86" stroke="${COR.dourado}" stroke-width="16" stroke-linecap="round"/>
    <path d="M120,196 l4,36 l10,-10 l10,8 l-4,-36z" fill="#E0483E" stroke="${COR.linha}" stroke-width="4"/>
    <text x="100" y="176" text-anchor="middle" font-family="Lilita One" font-size="20" fill="${COR.dourado}" transform="rotate(-6 100 176)">BÍBLIA</text></g>`,
  livrinhos: () => {
    const l = (x, y, c, t, r) => `<g transform="translate(${x},${y}) rotate(${r})"><rect x="0" y="0" width="120" height="30" rx="5" fill="${c}" stroke="${COR.linha}" stroke-width="${L}"/><rect x="6" y="6" width="108" height="18" rx="3" fill="none" stroke="#fff" stroke-width="2" opacity=".6"/><text x="60" y="22" text-anchor="middle" font-family="Lilita One" font-size="15" fill="#fff">${t}</text></g>`;
    return `<g>${l(30, 180, COR.choco, 'DAVI', 0)}${l(40, 148, COR.verde, 'NOÉ', -3)}${l(26, 116, COR.dourado, 'JONAS', 2)}${l(38, 84, '#E86A5A', 'DANIEL', -2)}</g>`;
  },
  tambor: () => `<g><ellipse cx="100" cy="190" rx="80" ry="24" fill="${COR.verdeEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
    <rect x="20" y="80" width="160" height="110" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M20,90 L60,180 L100,90 L140,180 L180,90" fill="none" stroke="${COR.dourado}" stroke-width="7" stroke-linejoin="round"/>
    <ellipse cx="100" cy="80" rx="80" ry="24" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M150,20 L118,74 M182,36 L134,80" stroke="${COR.linha}" stroke-width="12" stroke-linecap="round"/><path d="M150,20 L118,74 M182,36 L134,80" stroke="${COR.marrom2}" stroke-width="6" stroke-linecap="round"/>
    <circle cx="150" cy="20" r="9" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="4"/><circle cx="182" cy="36" r="9" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="4"/></g>`,
  pandeiro: () => `<g><circle cx="100" cy="110" r="78" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/><circle cx="100" cy="110" r="62" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="${L}"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => { const q = pt([100, 110], a, 70); return `<ellipse cx="${f(q[0])}" cy="${f(q[1])}" rx="10" ry="6" transform="rotate(${a + 90} ${f(q[0])} ${f(q[1])})" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="3"/>`; }).join('')}
    <g transform="translate(100,110) scale(.6)">${rostoCapivara()}</g></g>`,
  violao: () => `<g transform="rotate(-25 100 120)"><rect x="90" y="-10" width="22" height="120" rx="4" fill="${COR.chocoEsc}" stroke="${COR.linha}" stroke-width="${L}"/>
    <rect x="84" y="-34" width="34" height="34" rx="6" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M100,100 C40,90 40,160 70,170 C40,190 60,250 101,240 C142,250 162,190 132,170 C162,160 162,90 101,100Z" fill="${COR.dourado}" stroke="${COR.linha}" stroke-width="${L}"/>
    <circle cx="101" cy="176" r="18" fill="${COR.chocoEsc}" stroke="${COR.linha}" stroke-width="4"/>
    <rect x="80" y="210" width="42" height="10" rx="3" fill="${COR.choco}"/>
    <path d="M96,-20 V214 M101,-20 V214 M106,-20 V214" stroke="#fff" stroke-width="1.5" opacity=".9"/></g>`,
  microfone: () => `<g transform="rotate(-20 100 120)"><rect x="86" y="96" width="28" height="110" rx="12" fill="${COR.choco}" stroke="${COR.linha}" stroke-width="${L}"/><rect x="86" y="96" width="28" height="18" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="4"/>
    <circle cx="100" cy="66" r="40" fill="#C9C9D2" stroke="${COR.linha}" stroke-width="${L}"/><path d="M66,56 h68 M64,72 h72 M100,28 v76 M82,32 v68 M118,32 v68" stroke="#8B8B99" stroke-width="3"/></g>`,
  bola: () => `<g><circle cx="100" cy="110" r="74" fill="${COR.creme}" stroke="${COR.linha}" stroke-width="${L}"/>
    <path d="M100,36 C60,70 60,150 100,184 M100,36 C140,70 140,150 100,184" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="4"/>
    <path d="M28,96 C70,110 130,110 172,96" fill="none" stroke="${COR.dourado}" stroke-width="12"/>
    <ellipse cx="72" cy="70" rx="16" ry="10" fill="#fff" opacity=".7" transform="rotate(-30 72 70)"/></g>`,
  pipa: () => `<g><path d="M100,10 L170,90 L100,190 L30,90Z" fill="${COR.verde}" stroke="${COR.linha}" stroke-width="${L}" stroke-linejoin="round"/>
    <path d="M100,10 L100,190 M30,90 L170,90" stroke="${COR.linha}" stroke-width="4"/><path d="M100,10 L170,90 L100,90Z M30,90 L100,190 L100,90Z" fill="${COR.dourado}"/>
    <path d="M100,190 q-20,20 0,36 q20,16 0,34" fill="none" stroke="${COR.linha}" stroke-width="3"/>
    <path d="M90,214 l20,8 M90,244 l20,-8" stroke="#E86A5A" stroke-width="8" stroke-linecap="round"/></g>`,
};

if (typeof window !== 'undefined') Object.assign(window, { COR, Chocotins, Cacau, Acessorios, POSES });
if (typeof module !== 'undefined') module.exports = { COR, Chocotins, Cacau, Acessorios, POSES };
