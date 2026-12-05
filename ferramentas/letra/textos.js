// Gera PNGs transparentes das palavras da letra (estilo "Love ... Me"). uso: node textos.js <itens.json> <pasta> <W> <H>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const F = path.resolve(__dirname, '../../.claude/skills/maquina-de-reels/fontes/arquivos');
(async () => {
  const itens = JSON.parse(fs.readFileSync(process.argv[2], 'utf8')); const out = process.argv[3]; const W = +process.argv[4], H = +process.argv[5];
  const pag = path.join(out, '_t.html');
  fs.writeFileSync(pag, `<html><head><style>
  @font-face{font-family:IS;font-style:italic;src:url(file://${F}/instrument-serif-latin-400-italic.woff2)}
  @font-face{font-family:IS;font-style:normal;src:url(file://${F}/instrument-serif-latin-400-normal.woff2)}
  body{margin:0;background:transparent;width:${W}px;height:${H}px;position:relative;overflow:hidden}
  .w{position:absolute;white-space:nowrap;font-family:IS;font-style:italic;letter-spacing:.01em;-webkit-text-stroke:2.5px rgba(20,12,12,.55);paint-order:stroke fill;text-shadow:0 0 2px rgba(0,0,0,.6),0 3px 10px rgba(0,0,0,.55),0 8px 28px rgba(0,0,0,.35)}
  </style></head><body><div id="a"></div></body></html>`);
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: W, height: H } });
  await p.goto('file://' + path.resolve(pag)); await p.evaluate(() => document.fonts.ready);
  for (const it of itens) {
    await p.evaluate(it => {
      const pos = it.lado === 'esq' ? `left:${it.x}px;top:${it.y}px` : it.lado === 'dir' ? `right:${it.x}px;top:${it.y}px` : `left:0;right:0;text-align:center;top:${it.y}px`;
      document.getElementById('a').innerHTML = `<div class="w" style="${pos};font-size:${it.tam}px;color:${it.cor}">${it.txt}</div>`;
    }, it);
    await p.waitForTimeout(40);
    await p.screenshot({ path: path.join(out, it.id + '.png'), omitBackground: true });
  }
  await b.close(); fs.unlinkSync(pag); console.log('textos ok', itens.length);
})();
