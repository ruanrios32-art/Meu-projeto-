// CHOCOTINS KIDS — elenco de apoio (adultos, leão, anjo). Usa COR, membro, mao, pt, f, L de personagens.js.
// Adulto: caixa 400 x 720, pés em y≈705, centro x=200.
const TIPOS = {
  papai:    { pele: '#B87442', cabelo: '#2E1B10', barba: 'curta', camisa: '#F5E5C9', camisaEsc: '#E2CBA4', calca: '#3E5C8A', sapato: '#75432C', listra: '#03BB85' },
  daniel:   { pele: '#C98A55', cabelo: '#4A2A16', barba: 'longa', tunica: '#2F7FC1', tunicaEsc: '#235F92', manto: '#F5E5C9', faixa: '#FFC928', sandalia: true },
  rei:      { pele: '#D9A066', cabelo: '#E9E4DA', barba: 'rei', tunica: '#B3263A', tunicaEsc: '#861B2B', manto: '#6B2D8C', coroa: true, sandalia: true },
  invejoso: { pele: '#B98055', cabelo: '#1E1E28', barba: 'bigode', tunica: '#6E4A9E', tunicaEsc: '#52357A', manto: '#3B2A57', sandalia: true },
  invejoso2:{ pele: '#D2A070', cabelo: '#5A3A22', barba: 'cavanhaque', tunica: '#2F6E5A', tunicaEsc: '#215044', manto: '#5A3A22', sandalia: true },
};

const POSES_ADULTO = {
  baixo:    { bE: [105, 95], bD: [75, 85] },
  orar:     { bE: [100, -25], bD: [80, 205] },
  abertos:  { bE: [165, 200], bD: [15, -20] },
  alto:     { bE: [-120, -100], bD: [-60, -80] },
  apontar:  { bE: [105, 95], bD: [-10, -10] },
  cochicho: { bE: [105, 95], bD: [-60, 200] },
  copo:     { bE: [105, 95], bD: [80, -60], copo: true },
  livro:    { bE: [70, -10], bD: [110, 190], livro: true },
  preocupado:{ bE: [70, -40], bD: [110, 220], frente: true },
  correndo: { bE: [150, 210], bD: [30, -30] },
};

function Adulto(opts = {}) {
  const T = TIPOS[opts.tipo || 'papai'];
  const p = Object.assign({}, POSES_ADULTO[opts.pose || 'baixo'], opts.ajuste || {});
  const ab = Math.max(0, Math.min(1, opts.boca || 0)); // 0 fechada … 1 bem aberta
  const olhos = opts.olhos || 'aberto';
  const sobr = opts.sobr || 'normal';
  const ol = opts.olhar || [0, 0];
  const LN = COR.linha;
  const ombE = [138, 300], ombD = [262, 300];

  // pernas / pés
  let pernas;
  if (T.calca) {
    const passo = opts.passo || 0;
    pernas = `${membro([[170, 500], [170 - passo * 30, 690]], T.calca, 56)}${membro([[230, 500], [230 + passo * 30, 690]], T.calca, 56)}
      <ellipse cx="${164 - passo * 30}" cy="700" rx="40" ry="16" fill="${T.sapato}" stroke="${LN}" stroke-width="${L}"/>
      <ellipse cx="${236 + passo * 30}" cy="700" rx="40" ry="16" fill="${T.sapato}" stroke="${LN}" stroke-width="${L}"/>`;
  } else {
    pernas = `<ellipse cx="168" cy="700" rx="34" ry="13" fill="#8A5A34" stroke="${LN}" stroke-width="${L}"/>
      <ellipse cx="232" cy="700" rx="34" ry="13" fill="#8A5A34" stroke="${LN}" stroke-width="${L}"/>
      <path d="M150,694 l30,-14 M214,694 l30,-14" stroke="${LN}" stroke-width="4"/>`;
  }

  // corpo
  let corpo;
  if (T.camisa) {
    corpo = `<path d="M120,320 C118,284 150,262 200,262 C250,262 282,284 280,320 L272,520 L128,520 Z" fill="${T.camisa}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/>
      <path d="M130,360 H270 M128,410 H272 M128,460 H272" stroke="${T.listra}" stroke-width="10" opacity=".55"/>
      <path d="M170,264 Q200,300 230,264" fill="${T.camisaEsc}" stroke="${LN}" stroke-width="${L}"/>
      <rect x="126" y="500" width="148" height="34" rx="8" fill="${T.calca}" stroke="${LN}" stroke-width="${L}"/>
      <rect x="188" y="506" width="24" height="20" rx="4" fill="${COR.dourado}" stroke="${LN}" stroke-width="3"/>`;
  } else {
    corpo = `<path d="M128,300 C120,270 160,258 200,258 C240,258 280,270 272,300 L300,690 L100,690 Z" fill="${T.tunica}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/>
      <path d="M200,300 L200,690" stroke="${T.tunicaEsc}" stroke-width="10" opacity=".6"/>
      <path d="M126,290 C110,400 104,560 96,690 L140,690 C150,520 160,380 170,280 Z" fill="${T.manto}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/>
      <path d="M274,290 C290,400 296,560 304,690 L260,690 C250,520 240,380 230,280 Z" fill="${T.manto}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/>
      <rect x="130" y="440" width="140" height="22" rx="10" fill="${T.faixa || COR.dourado}" stroke="${LN}" stroke-width="4"/>`;
  }

  const braco = (o, a, cor) => {
    const c = pt(o, a[0], 92), h = pt(c, a[1], 82);
    return { svg: `${membro([o, c, h], cor, 40)}${mao(h, a[1], true)}`, mao: h };
  };
  const corBraco = T.camisa || T.manto;
  const bE = braco(ombE, p.bE, corBraco), bD = braco(ombD, p.bD, corBraco);
  let objeto = '';
  if (p.copo) objeto = `<g transform="translate(${f(bD.mao[0])},${f(bD.mao[1] - 20)})"><path d="M-18,-30 L18,-30 L14,24 L-14,24Z" fill="#CFEFFF" fill-opacity=".8" stroke="${LN}" stroke-width="4"/><path d="M-15,-6 L15,-6 L13,22 L-13,22Z" fill="#7FD3F7" opacity=".8"/></g>`;
  if (p.livro) objeto = `<g transform="translate(200,${f(bE.mao[1] + 10)})"><rect x="-70" y="-50" width="140" height="100" rx="8" fill="${COR.choco}" stroke="${LN}" stroke-width="${L}"/><text x="0" y="12" text-anchor="middle" font-family="Lilita One" font-size="30" fill="${COR.dourado}">DANIEL</text></g>`;

  // cabeça
  const cx = 200, cy = 170;
  let cabelo = '';
  if (T.coroa) cabelo = `<ellipse cx="200" cy="120" rx="92" ry="60" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}"/>`;
  else if (opts.tipo === 'papai') cabelo = [[130, 130], [155, 100], [185, 88], [215, 88], [245, 100], [270, 130], [118, 160], [282, 160]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="24" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}"/>`).join('');
  else cabelo = `<path d="M110,190 C96,90 304,90 290,190 L300,250 L270,220 L130,220 L100,250Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/>`;
  const orelhas = `<ellipse cx="114" cy="178" rx="15" ry="20" fill="${T.pele}" stroke="${LN}" stroke-width="${L}"/><ellipse cx="286" cy="178" rx="15" ry="20" fill="${T.pele}" stroke="${LN}" stroke-width="${L}"/>`;
  const rosto = `<path d="M118,160 C116,96 284,96 282,160 C288,226 254,262 200,264 C146,262 112,226 118,160Z" fill="${T.pele}" stroke="${LN}" stroke-width="${L}"/>`;
  const topo = opts.tipo === 'papai' ? [[150, 116], [180, 104], [210, 102], [240, 110], [262, 126]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="20" fill="${T.cabelo}"/>`).join('') : '';
  let barba = '';
  if (T.barba === 'curta') barba = `<path d="M122,190 C130,250 170,270 200,270 C230,270 270,250 278,190 C268,226 240,236 200,236 C160,236 132,226 122,190Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}"/>`;
  if (T.barba === 'longa') barba = `<path d="M120,180 C120,270 160,320 200,324 C240,320 280,270 280,180 C266,226 240,234 200,234 C160,234 134,226 120,180Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}"/>`;
  if (T.barba === 'rei') barba = `<path d="M118,176 C110,290 160,350 200,356 C240,350 290,290 282,176 C266,226 240,234 200,234 C160,234 134,226 118,176Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="${L}"/><path d="M170,270 q10,40 0,70 M230,270 q-10,40 0,70 M200,280 v60" stroke="#C9C2B4" stroke-width="5" fill="none"/>`;
  if (T.barba === 'bigode') barba = `<path d="M160,222 C176,210 196,214 200,220 C204,214 224,210 240,222 C226,226 210,228 200,226 C190,228 174,226 160,222Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="3"/>`;
  if (T.barba === 'cavanhaque') barba = `<path d="M182,248 Q200,280 218,248 Q200,256 182,248Z" fill="${T.cabelo}" stroke="${LN}" stroke-width="3"/>`;
  const faixa = opts.tipo === 'daniel' ? `<path d="M116,140 C150,124 250,124 284,140 L284,154 C250,140 150,140 116,154Z" fill="${T.faixa}" stroke="${LN}" stroke-width="4"/>` : '';
  const coroa = T.coroa ? `<path d="M128,112 L136,52 L166,90 L200,40 L234,90 L264,52 L272,112 Z" fill="${COR.dourado}" stroke="${LN}" stroke-width="${L}" stroke-linejoin="round"/><circle cx="200" cy="84" r="9" fill="#E0483E" stroke="${LN}" stroke-width="3"/><circle cx="150" cy="96" r="6" fill="#03BB85"/><circle cx="250" cy="96" r="6" fill="#03BB85"/>` : '';

  const olhoA = (x) => {
    if (olhos === 'fechado') return `<path d="M${x - 16},170 Q${x},182 ${x + 16},170" fill="none" stroke="${LN}" stroke-width="6" stroke-linecap="round"/>`;
    if (olhos === 'feliz') return `<path d="M${x - 16},176 Q${x},158 ${x + 16},176" fill="none" stroke="${LN}" stroke-width="6" stroke-linecap="round"/>`;
    const big = olhos === 'arregalado' ? 1.2 : 1;
    return `<ellipse cx="${x}" cy="170" rx="${18 * big}" ry="${21 * big}" fill="#fff" stroke="${LN}" stroke-width="4"/>
      <circle cx="${x + ol[0] * 6}" cy="${173 + ol[1] * 6}" r="${olhos === 'arregalado' ? 8 : 11}" fill="#3A2214"/><circle cx="${x + ol[0] * 6 + 4}" cy="${168 + ol[1] * 6}" r="3.5" fill="#fff"/>`;
  };
  const S = { normal: [[148, 140], [172, 132], [190, 138]], bravo: [[150, 130], [172, 140], [192, 150]], triste: [[150, 146], [172, 140], [190, 128]], alto: [[148, 128], [172, 118], [190, 126]] }[sobr];
  const sob = `<path d="M${S[0]} Q${S[1]} ${S[2]} M${400 - S[0][0]},${S[0][1]} Q${400 - S[1][0]},${S[1][1]} ${400 - S[2][0]},${S[2][1]}" fill="none" stroke="${T.barba === 'rei' ? '#BDB6A8' : T.cabelo}" stroke-width="9" stroke-linecap="round"/>`;
  const nariz = `<path d="M190,196 Q200,208 210,196" fill="none" stroke="${LN}" stroke-width="4" stroke-linecap="round" opacity=".6"/>`;
  const my = 228;
  const bocaS = ab > 0.08
    ? `<ellipse cx="200" cy="${my + 4}" rx="${14 + ab * 8}" ry="${4 + ab * 14}" fill="${COR.boca}" stroke="${LN}" stroke-width="4"/><ellipse cx="200" cy="${my + 8 + ab * 8}" rx="${8 + ab * 4}" ry="${2 + ab * 4}" fill="${COR.lingua}"/>`
    : (opts.sorriso === false ? `<path d="M184,${my + 6} Q200,${my} 216,${my + 6}" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`
      : `<path d="M180,${my} Q200,${my + 16} 220,${my}" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`);

  const cabeca = `<g>${orelhas}${cabelo}${rosto}${topo}${barba}${faixa}${coroa}${olhoA(170)}${olhoA(230)}${sob}${nariz}${bocaS}</g>`;
  const frente = p.livro || p.frente || (p.bD[0] === 80 && p.bD[1] === 205);
  return `<g class="adulto"><ellipse cx="200" cy="712" rx="120" ry="14" fill="#000" opacity=".14"/>
    ${pernas}${frente ? '' : bE.svg + bD.svg}${corpo}${frente ? bE.svg + bD.svg : ''}${objeto}
    <g transform="${opts.giro ? `rotate(${opts.giro} 200 260)` : ''}">${cabeca}</g></g>`;
}

// Leão fofo: caixa 320 x 280, base y≈270
function Leao(opts = {}) {
  const LN = COR.linha, e = opts.expr || 'ruge';
  const crina = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2; return `<circle cx="${f(160 + Math.cos(a) * 82)}" cy="${f(110 + Math.sin(a) * 76)}" r="34" fill="#B5652A" stroke="${LN}" stroke-width="${L}"/>`;
  }).join('');
  let olhos, boca;
  if (e === 'ruge') {
    olhos = `<path d="M118,96 l30,10 M202,96 l-30,10" stroke="${LN}" stroke-width="7" stroke-linecap="round"/><circle cx="134" cy="112" r="8" fill="${LN}"/><circle cx="186" cy="112" r="8" fill="${LN}"/>`;
    boca = `<path d="M124,150 Q160,130 196,150 Q190,206 160,208 Q130,206 124,150Z" fill="${COR.boca}" stroke="${LN}" stroke-width="${L}"/><path d="M132,150 l8,16 8,-14 M188,150 l-8,16 -8,-14" fill="#fff" stroke="${LN}" stroke-width="2"/>`;
  } else if (e === 'dorme') {
    olhos = `<path d="M120,112 Q134,122 148,112 M172,112 Q186,122 200,112" fill="none" stroke="${LN}" stroke-width="6" stroke-linecap="round"/>`;
    boca = `<path d="M146,160 Q160,170 174,160" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`;
  } else {
    olhos = `<ellipse cx="134" cy="110" rx="10" ry="12" fill="${LN}"/><ellipse cx="186" cy="110" rx="10" ry="12" fill="${LN}"/><circle cx="138" cy="106" r="3.5" fill="#fff"/><circle cx="190" cy="106" r="3.5" fill="#fff"/>`;
    boca = `<path d="M140,156 Q150,168 160,156 Q170,168 180,156" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>`;
  }
  return `<g class="leao"><ellipse cx="160" cy="276" rx="130" ry="12" fill="#000" opacity=".15"/>
    <path d="M250,220 q60,-10 50,-70" fill="none" stroke="${LN}" stroke-width="16" stroke-linecap="round"/><path d="M250,220 q60,-10 50,-70" fill="none" stroke="#E8A54B" stroke-width="8" stroke-linecap="round"/><circle cx="300" cy="148" r="14" fill="#B5652A" stroke="${LN}" stroke-width="4"/>
    <ellipse cx="170" cy="220" rx="110" ry="56" fill="#E8A54B" stroke="${LN}" stroke-width="${L}"/>
    <ellipse cx="100" cy="262" rx="28" ry="14" fill="#E8A54B" stroke="${LN}" stroke-width="${L}"/><ellipse cx="220" cy="262" rx="28" ry="14" fill="#E8A54B" stroke="${LN}" stroke-width="${L}"/>
    ${crina}
    <circle cx="160" cy="116" r="70" fill="#F2B95E" stroke="${LN}" stroke-width="${L}"/>
    <circle cx="112" cy="56" r="16" fill="#F2B95E" stroke="${LN}" stroke-width="${L}"/><circle cx="208" cy="56" r="16" fill="#F2B95E" stroke="${LN}" stroke-width="${L}"/>
    <ellipse cx="160" cy="152" rx="42" ry="32" fill="#FBE3B8" stroke="${LN}" stroke-width="4"/>
    <path d="M150,134 h20 l-10,12z" fill="#6B3A22" stroke="${LN}" stroke-width="3" stroke-linejoin="round"/>
    ${olhos}${boca}
    <ellipse cx="114" cy="138" rx="12" ry="7" fill="${COR.bochecha}" opacity=".5"/><ellipse cx="206" cy="138" rx="12" ry="7" fill="${COR.bochecha}" opacity=".5"/>
    ${e === 'dorme' ? `<text x="230" y="60" font-family="Lilita One" font-size="40" fill="#fff" stroke="${LN}" stroke-width="2">z</text>` : ''}</g>`;
}

// Anjo: caixa 400 x 600
function Anjo(opts = {}) {
  const LN = COR.linha;
  return `<g class="anjo">
    <circle cx="200" cy="260" r="260" fill="url(#luzAnjo)"/>
    <path d="M150,260 C40,170 10,300 60,380 C90,330 120,320 150,320Z" fill="#fff" stroke="#BFD9F2" stroke-width="5"/>
    <path d="M250,260 C360,170 390,300 340,380 C310,330 280,320 250,320Z" fill="#fff" stroke="#BFD9F2" stroke-width="5"/>
    <path d="M150,250 C150,230 250,230 250,250 L300,560 L100,560Z" fill="#FFFDF5" stroke="#D9C9A0" stroke-width="5"/>
    <path d="M140,300 L70,${opts.braco ? 200 : 380} M260,300 L330,${opts.braco ? 200 : 380}" stroke="#FFFDF5" stroke-width="34" stroke-linecap="round"/>
    <circle cx="200" cy="170" r="62" fill="#F3D2A8" stroke="#D9B98A" stroke-width="4"/>
    <path d="M140,160 C140,100 260,100 260,160 C250,130 150,130 140,160Z" fill="#FFD86B"/>
    <ellipse cx="200" cy="92" rx="52" ry="12" fill="none" stroke="${COR.dourado}" stroke-width="8"/>
    <path d="M176,172 Q184,180 192,172 M208,172 Q216,180 224,172" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/>
    <path d="M186,198 Q200,210 214,198" fill="none" stroke="${LN}" stroke-width="5" stroke-linecap="round"/></g>`;
}

if (typeof window !== 'undefined') Object.assign(window, { Adulto, Leao, Anjo });
