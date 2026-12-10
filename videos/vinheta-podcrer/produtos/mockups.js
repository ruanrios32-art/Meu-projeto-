// Gera os PNGs dos mockups: node produtos/mockups.js
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const DIR = __dirname;
const srv = http.createServer((q, r) => { const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0])); if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': f.endsWith('.png') ? 'image/png' : 'text/html' }); fs.createReadStream(f).pipe(r); });
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const br = await chromium.launch(), pg = await br.newPage();
  pg.on('pageerror', e => console.error('ERRO:', e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/mockups.html`);
  for (const q of ['caneca', 'caderno', 'combo']) fs.writeFileSync(path.join(DIR, `mockup-${q}.png`), Buffer.from(await pg.evaluate(q => render(q), q), 'base64'));
  await br.close(); srv.close(); console.log('ok');
})();
