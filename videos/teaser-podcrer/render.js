// Renderiza o teaser vertical: node render.js   |   prévias: node render.js --previa 1,5.2,9
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const DIR = __dirname, RAIZ = path.dirname(DIR), FPS = 60;
const tipos = { '.html': 'text/html', '.png': 'image/png', '.json': 'application/json', '.wav': 'audio/wav', '.woff2': 'font/woff2' };
const srv = http.createServer((q, r) => {
  const f = path.join(RAIZ, decodeURIComponent(q.url.split('?')[0].split('#')[0]));
  if (!f.startsWith(RAIZ) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const br = await chromium.launch(), pg = await br.newPage({ viewport: { width: 1080, height: 1920 } });
  pg.on('pageerror', e => console.error('ERRO NA PÁGINA:', e.message));
  await pg.goto(`http://127.0.0.1:${srv.address().port}/teaser-podcrer/teaser.html#render`); await pg.evaluate(() => window.pronto);
  const grab = async t => Buffer.from(await pg.evaluate(t => { desenhar(t); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, t), 'base64');
  const iP = process.argv.indexOf('--previa');
  if (iP > 0) {
    fs.mkdirSync(path.join(DIR, 'previa'), { recursive: true });
    for (const s of process.argv[iP + 1].split(',').map(Number)) fs.writeFileSync(path.join(DIR, 'previa', `t${s.toFixed(2)}.png`), await grab(s));
  } else {
    const dur = await pg.evaluate(() => DURACAO), n = Math.round(dur * FPS), out = path.join(DIR, 'teaser-podcrer.mp4');
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', path.join(DIR, 'musica.wav'),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-t', String(dur), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) { const buf = await grab(i / FPS); if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok)); if (i % 300 === 0) console.log(`quadro ${i}/${n}`); }
    ff.stdin.end(); await new Promise(ok => ff.on('close', ok)); console.log('pronto:', out);
  }
  await br.close(); srv.close();
})();
