// Renderiza o episódio: node render.cjs [--preview t1,t2,...] [--saida arquivo.mp4]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const args = process.argv.slice(2);
const prev = args.includes('--preview') ? args[args.indexOf('--preview') + 1].split(',').map(Number) : null;
const saida = args.includes('--saida') ? args[args.indexOf('--saida') + 1] : path.join(__dirname, 'video-sem-audio.mp4');
const pasta = args.includes('--pasta') ? args[args.indexOf('--pasta') + 1] : __dirname;
const FPS = 24;
const VERT = args.includes('--vert');
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: VERT ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.error('ERRO NA PÁGINA:', e.message));
  await pg.goto('file://' + path.join(__dirname, 'video.html') + (VERT ? '?v=1' : ''));
  await pg.waitForLoadState('networkidle');
  const env = JSON.parse(fs.readFileSync(path.join(__dirname, 'env.json')));
  const tl = await pg.evaluate(async (e) => await window.iniciar(e), env);
  fs.writeFileSync(path.join(__dirname, 'timeline.json'), JSON.stringify(tl, null, 1));
  console.log('duração total', tl.total.toFixed(2), 's');
  if (prev) {
    for (const t of prev) {
      await pg.evaluate(t => window.frame(t), t);
      await pg.screenshot({ path: path.join(pasta, `prev-${t.toFixed(1)}.jpg`), type: 'jpeg', quality: 80 });
    }
    await b.close(); return;
  }
  const n = Math.ceil(tl.total * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-pix_fmt', 'yuv420p', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
  const t0 = Date.now();
  for (let i = 0; i < n; i++) {
    await pg.evaluate(t => window.frame(t), i / FPS);
    const buf = await pg.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 240 === 0) console.log(`quadro ${i}/${n} (${((Date.now() - t0) / 1000).toFixed(0)} s)`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await b.close(); console.log('ok', saida);
})();
