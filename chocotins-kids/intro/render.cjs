// node render.cjs [--vert] [--preview t1,t2 --pasta dir] [--saida arquivo.mp4]
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs'), { spawn } = require('child_process');
const args = process.argv.slice(2);
const VERT = args.includes('--vert');
const prev = args.includes('--preview') ? args[args.indexOf('--preview') + 1].split(',').map(Number) : null;
const pasta = args.includes('--pasta') ? args[args.indexOf('--pasta') + 1] : __dirname;
const saida = args.includes('--saida') ? args[args.indexOf('--saida') + 1] : path.join(__dirname, VERT ? 'intro-vert-sem-audio.mp4' : 'intro-sem-audio.mp4');
const FPS = 24;
(async () => {
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: VERT ? { width: 1080, height: 1920 } : { width: 1920, height: 1080 } });
  pg.on('pageerror', e => console.error('ERRO NA PÁGINA:', e.message));
  await pg.goto('file://' + path.join(__dirname, 'intro.html') + (VERT ? '?v=1' : ''));
  await pg.evaluate(() => document.fonts.ready);
  await pg.evaluate(() => window.frame(5)); await pg.waitForTimeout(300);
  const dur = await pg.evaluate(() => window.DURACAO);
  fs.writeFileSync(path.join(__dirname, 'eventos.json'), JSON.stringify(await pg.evaluate(() => ({ ...window.EV, duracao: window.DURACAO }))));
  if (prev) {
    for (const t of prev) { await pg.evaluate(t => window.frame(t), t); await pg.screenshot({ path: path.join(pasta, `intro-${t.toFixed(2)}.jpg`), type: 'jpeg', quality: 85 }); }
    await b.close(); return;
  }
  const n = Math.round(dur * FPS);
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(FPS), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-crf', '17', '-pix_fmt', 'yuv420p', saida], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await pg.evaluate(t => window.frame(t), i / FPS);
    const buf = await pg.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r));
  await b.close(); console.log('ok', saida);
})();
