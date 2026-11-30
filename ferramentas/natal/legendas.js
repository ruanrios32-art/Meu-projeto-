// Gera PNGs transparentes (1080x1920) das legendas engraçadas. uso: node legendas.js <legendas.json> <pasta-saida>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const F = path.resolve(__dirname, '../../.claude/skills/maquina-de-reels/fontes/arquivos');
(async () => {
  const itens = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = process.argv[3];
  const pag = path.join(out, '_l.html');
  fs.writeFileSync(pag, `<html><head><style>
  @font-face{font-family:M;font-weight:900;src:url(file://${F}/montserrat-latin-900-normal.woff2)}@font-face{font-family:M;font-weight:900;src:url(file://${F}/montserrat-latin-ext-900-normal.woff2);unicode-range:U+0100-024F}
  body{margin:0;background:transparent;width:1080px;height:1920px;position:relative;font-family:M,'Noto Color Emoji',sans-serif}
  .t{position:absolute;left:50px;right:50px;text-align:center;font:900 78px/1.08 M,'Noto Color Emoji';color:#fff;-webkit-text-stroke:14px #1d1414;paint-order:stroke fill;text-shadow:0 7px 0 #1d1414}
  .t b{color:#FFD23F}.t i{font-style:normal;color:#7CFF7A}
  .p{position:absolute;left:0;right:0;display:flex;justify-content:center}
  .p span{background:#D7263D;color:#fff;font:900 52px M,'Noto Color Emoji';padding:16px 34px;border-radius:999px;border:7px solid #fff;box-shadow:0 8px 0 rgba(0,0,0,.35);transform:rotate(-3deg)}
  .p.g span{background:#1E8E3E}
  .e{position:absolute;font-size:150px;font-family:'Noto Color Emoji'}
  </style></head><body><div id="a"></div></body></html>`);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + path.resolve(pag)); await p.evaluate(() => document.fonts.ready);
  for (const it of itens) {
    await p.evaluate(it => {
      let h = '';
      if (it.t) h += `<div class="t" style="top:${it.y || 250}px">${it.t}</div>`;
      if (it.p) h += `<div class="p ${it.g ? 'g' : ''}" style="top:${it.py || 1330}px"><span>${it.p}</span></div>`;
      (it.e || []).forEach(([em, x, y, r]) => h += `<div class="e" style="left:${x}px;top:${y}px;transform:rotate(${r || 0}deg)">${em}</div>`);
      document.getElementById('a').innerHTML = h;
    }, it);
    await p.waitForTimeout(60);
    await p.screenshot({ path: path.join(out, it.id + '.png'), omitBackground: true });
  }
  await b.close(); fs.unlinkSync(pag); console.log('legendas ok', itens.length);
})();
