// node render.cjs  -> png/banner-youtube-chocotins-kids.png (2560x1440) + png/guias.png (com áreas de corte)
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  fs.mkdirSync(path.join(__dirname, 'png'), { recursive: true });
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 2560, height: 1440 } });
  pg.on('pageerror', e => console.error('ERRO:', e.message));
  for (const [q, nome] of [['', 'banner-youtube-chocotins-kids.png'], ['?guias=1', 'guias.png']]) {
    await pg.goto('file://' + path.join(__dirname, 'banner.html') + q);
    await pg.evaluate(() => document.fonts.ready); await pg.waitForTimeout(300);
    await pg.screenshot({ path: path.join(__dirname, 'png', nome) });
  }
  await b.close(); console.log('ok');
})();
