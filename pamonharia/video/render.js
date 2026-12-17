// Renderiza o index.html quadro a quadro em 3840x2160 e gera o MP4.
// Uso: node render.js [saida.mp4] [--stills t1,t2,...]
// Requer: playwright (chromium), ffmpeg e python3 (servidor local).
const { chromium } = require('playwright');
const { spawn, execFileSync } = require('child_process');
const fs = require('fs'), path = require('path'), os = require('os');

const ROOT = __dirname;
const args = process.argv.slice(2);
const stillsArg = args.indexOf('--stills');
const OUT = args.find(a => a.endsWith('.mp4')) || path.join(ROOT, 'saida', 'menu-board-4k.mp4');
const TMP = process.env.FRAMES_DIR || path.join(os.tmpdir(), 'menu-board-frames');
const WORKERS = Math.max(1, Math.min(4, os.cpus().length));
const PORT = 8765 + Math.floor(Math.random() * 500);

async function openPage(browser) {
  const page = await browser.newPage({ viewport: { width: 3840, height: 2160 }, deviceScaleFactor: 1 });
  await page.goto(`http://127.0.0.1:${PORT}/index.html?render`);
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all([...document.images].map(i => i.decode().catch(() => {})));
  });
  return page;
}

(async () => {
  const srv = spawn('python3', ['-m', 'http.server', String(PORT), '--bind', '127.0.0.1'], { cwd: ROOT, stdio: 'ignore' });
  await new Promise(r => setTimeout(r, 800));
  const browser = await chromium.launch();
  try {
    if (stillsArg >= 0) {
      const times = args[stillsArg + 1].split(',').map(Number);
      const page = await openPage(browser);
      fs.mkdirSync(path.join(ROOT, 'saida', 'previas'), { recursive: true });
      for (const t of times) {
        await page.evaluate(t => render(t), t);
        await page.screenshot({ path: path.join(ROOT, 'saida', 'previas', `t${String(t).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 85 });
      }
      return;
    }
    const ONLY = process.env.ONLY ? process.env.ONLY.split(',').map(r => r.split('-').map(Number)) : null; // ex.: ONLY=0-240,3180-3330
    if (!ONLY) fs.rmSync(TMP, { recursive: true, force: true }); fs.mkdirSync(TMP, { recursive: true });
    const probe = await openPage(browser);
    const { DUR, FPS } = await probe.evaluate(() => ({ DUR: window.DUR, FPS: window.FPS }));
    await probe.close();
    const total = DUR * FPS; let done = 0; const t0 = Date.now();
    await Promise.all([...Array(WORKERS)].map(async (_, w) => {
      const page = await openPage(browser);
      for (let f = w; f < total; f += WORKERS) {
        if (ONLY && !ONLY.some(([a, b]) => f >= a && f < b)) continue;
        await page.evaluate(t => render(t), f / FPS);
        await page.screenshot({ path: path.join(TMP, `f${String(f).padStart(5, '0')}.jpg`), type: 'jpeg', quality: 95 });
        if (++done % 60 === 0) console.log(`${done}/${total} quadros (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
      }
    }));
    fs.mkdirSync(path.dirname(OUT), { recursive: true });
    execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', path.join(TMP, 'f%05d.jpg'),
      '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-profile:v', 'high', '-level', '5.1',
      '-movflags', '+faststart', '-r', String(FPS), OUT], { stdio: 'inherit' });
    console.log('OK ->', OUT);
  } finally { await browser.close(); srv.kill(); }
})();
