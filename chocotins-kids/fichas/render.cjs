// Gera as fichas em PNG: node chocotins-kids/fichas/render.cjs [pasta-de-saida]
const { chromium } = require('playwright');
const path = require('path');
const out = process.argv[2] || path.join(__dirname, 'png');
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
  for (const f of ['apresentacao', 'expressoes', 'cacau', 'poses', 'acessorios']) {
    await pg.goto('file://' + path.join(__dirname, 'fichas.html') + '?ficha=' + f);
    await pg.waitForSelector('body[data-pronto]');
    await pg.evaluate(() => document.fonts.ready);
    await pg.screenshot({ path: path.join(out, f + '.png') });
    console.log('ok', f);
  }
  await b.close();
})();
