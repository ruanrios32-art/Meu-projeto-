// Gera a logo: node chocotins-kids/logo/render.cjs [pasta-de-saida]
const { chromium } = require('playwright');
const path = require('path');
const out = process.argv[2] || path.join(__dirname, 'png');
(async () => {
  require('fs').mkdirSync(out, { recursive: true });
  const b = await chromium.launch();
  const jobs = [['logo', 1600, 1130, 2, true], ['branco', 1600, 1130, 2, false], ['perfil', 1080, 1080, 1, false]];
  for (const [v, w, h, s, transp] of jobs) {
    const pg = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: s });
    await pg.goto('file://' + path.join(__dirname, 'logo.html') + '?v=' + v);
    await pg.waitForSelector('body[data-pronto]');
    await pg.evaluate(() => document.fonts.ready);
    const nome = { logo: 'logo-chocotins-kids-transparente', branco: 'logo-chocotins-kids-fundo-branco', perfil: 'logo-chocotins-kids-perfil' }[v];
    await pg.locator('#palco').screenshot({ path: path.join(out, nome + '.png'), omitBackground: transp });
    console.log('ok', nome);
    await pg.close();
  }
  await b.close();
})();
