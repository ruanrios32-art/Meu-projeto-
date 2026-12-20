// node render.cjs 1   -> png/capa-ep01.png (1280x720, padrão do YouTube)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
const ep = process.argv[2] || '1';
(async () => {
  fs.mkdirSync(path.join(__dirname, 'png'), { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1280, height: 720 } });
  pg.on('pageerror', e => console.error('ERRO:', e.message));
  await pg.goto('file://' + path.join(__dirname, 'capa.html') + '?ep=' + ep);
  await pg.evaluate(() => document.fonts.ready); await pg.waitForLoadState('networkidle'); await pg.waitForTimeout(300);
  const saida = path.join(__dirname, 'png', `capa-ep${String(ep).padStart(2, '0')}.png`);
  await pg.screenshot({ path: saida });
  await b.close(); console.log('ok', saida);
})();
