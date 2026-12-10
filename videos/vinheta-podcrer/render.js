// Renderiza a vinheta: abre vinheta.html no Chromium, desenha quadro a quadro e
// manda os PNGs direto pro ffmpeg junto com a música.
// Uso:  node render.js                 → vinheta-podcrer.mp4 (60 fps)
//       node render.js --previa 0.5,3,8 → só PNGs desses segundos em previa/
const { chromium } = require('playwright');
const http = require('http'), fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const DIR = __dirname, FPS = 60;
const tipos = { '.html': 'text/html', '.png': 'image/png', '.json': 'application/json', '.wav': 'audio/wav', '.js': 'text/javascript' };
const srv = http.createServer((q, r) => {
  const f = path.join(DIR, decodeURIComponent(q.url.split('?')[0].split('#')[0]));
  if (!f.startsWith(DIR) || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Type': tipos[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
});
(async () => {
  await new Promise(ok => srv.listen(0, ok));
  const url = `http://127.0.0.1:${srv.address().port}/vinheta.html#render`;
  const br = await chromium.launch();
  const pg = await br.newPage({ viewport: { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.error('ERRO NA PÁGINA:', e.message));
  await pg.goto(url); await pg.evaluate(() => window.pronto);
  const grab = async t => Buffer.from(await pg.evaluate(t => { desenhar(t); return document.getElementById('c').toDataURL('image/png').split(',')[1]; }, t), 'base64');
  const iPrev = process.argv.indexOf('--previa');
  if (iPrev > 0) {
    fs.mkdirSync(path.join(DIR, 'previa'), { recursive: true });
    for (const s of process.argv[iPrev + 1].split(',').map(Number)) fs.writeFileSync(path.join(DIR, 'previa', `t${s.toFixed(2)}.png`), await grab(s));
  } else {
    const dur = await pg.evaluate(() => DURACAO), n = Math.round(dur * FPS);
    const out = path.join(DIR, 'vinheta-podcrer.mp4');
    const ff = spawn('ffmpeg', ['-y', '-v', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-i', path.join(DIR, 'musica.wav'),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '256k', '-t', String(dur), '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = 0; i < n; i++) {
      const buf = await grab(i / FPS);
      if (!ff.stdin.write(buf)) await new Promise(ok => ff.stdin.once('drain', ok));
      if (i % 120 === 0) console.log(`quadro ${i}/${n}`);
    }
    ff.stdin.end(); await new Promise(ok => ff.on('close', ok));
    console.log('pronto:', out);
  }
  await br.close(); srv.close();
})();
