// Gera a ficha do personagem: node gerar.js → comparar-dudu.png (1920x1080)
const { chromium } = require('playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const ROOT = __dirname; const srv = http.createServer((q, r) => { const f = path.join(ROOT, decodeURIComponent(q.url.split('?')[0]));
  if (!fs.existsSync(f)) { r.writeHead(404); return r.end(); } r.writeHead(200, { 'Content-Type': f.endsWith('.js') ? 'text/javascript' : 'text/html' }); fs.createReadStream(f).pipe(r); }).listen(0);
(async () => { const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const p = await b.newPage({ viewport: { width: 1600, height: 1000 } }); p.on('pageerror', e => { console.error(e.message); process.exit(1) });
  await p.goto(`http://127.0.0.1:${srv.address().port}/comparar.html`); await p.waitForFunction(() => document.title === 'pronto', null, { timeout: 60000 });
  await p.locator('#out').screenshot({ path: path.join(ROOT, 'comparar-dudu.png') }); await b.close(); srv.close(); })();
