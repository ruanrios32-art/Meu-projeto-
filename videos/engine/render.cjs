// Uso (rodar de dentro de videos/engine):
//   node render.cjs <video> stills <pasta-saida> 1.5,9,20   -> PNGs desses instantes
//   node render.cjs <video> cover <capa.png>
//   node render.cjs <video> profile <perfil.png>   -> foto de perfil da série (1080×1080)
//   node render.cjs <video> video <saida.mp4> [audio.m4a] [workers=3]
// <video> é o nome da pasta em videos/ (ex.: deixe-o-ceu, quando-passares)
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const fs = require('fs');
const path = require('path');

const FPS = 30;
const VIDEO = process.argv[2];
const page = 'file://' + path.resolve(__dirname, 'index.html') + '?v=' + encodeURIComponent(VIDEO);

async function openPage(browser) {
  const p = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  p.on('pageerror', e => console.error('ERRO NA PÁGINA:', e.message));
  await p.goto(page);
  await p.evaluate(() => window.READY);
  return p;
}

async function renderChunk(browser, f0, f1, out) {
  const p = await openPage(browser);
  const proc = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', out], { stdio: ['pipe', 'ignore', 'inherit'] });
  const done = new Promise((res, rej) => proc.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
  for (let f = f0; f < f1; f++) {
    const b64 = await p.evaluate(t => window.frame(t), f / FPS);
    if (!proc.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => proc.stdin.once('drain', r));
    if ((f - f0) % 150 === 0) console.log(`${path.basename(out)}: quadro ${f}/${f1}`);
  }
  proc.stdin.end();
  await done;
  await p.close();
}

(async () => {
  const [mode, out, a3, a4] = process.argv.slice(3);
  const browser = await chromium.launch();
  if (mode === 'profile') {
    const p = await openPage(browser), tmp = out + '.full.png';
    fs.writeFileSync(tmp, Buffer.from(await p.evaluate(() => window.profile()), 'base64'));
    await new Promise((res, rej) => { const f = spawn('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', 'crop=1080:1080:0:420', out]); f.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))); });
    fs.rmSync(tmp);
  } else if (mode === 'cover') {
    const p = await openPage(browser);
    fs.writeFileSync(out, Buffer.from(await p.evaluate(() => window.cover()), 'base64'));
  } else if (mode === 'stills') {
    fs.mkdirSync(out, { recursive: true });
    const p = await openPage(browser);
    for (const t of a3.split(',').map(Number)) {
      const b64 = await p.evaluate(t => window.still(t), t);
      fs.writeFileSync(path.join(out, `t${t.toFixed(2).padStart(6, '0')}.png`), Buffer.from(b64, 'base64'));
    }
  } else {
    const audio = a3 && a3 !== '-' ? a3 : null, workers = Number(a4 || 3);
    const p = await openPage(browser); const dur = await p.evaluate(() => window.getDur()); await p.close();
    const N = Math.round(dur * FPS), per = Math.ceil(N / workers), tmp = out + '.parts';
    fs.mkdirSync(tmp, { recursive: true });
    const parts = [];
    const jobs = [];
    for (let w = 0; w < workers; w++) {
      const f0 = w * per, f1 = Math.min(N, f0 + per), file = path.join(tmp, `p${w}.mp4`);
      parts.push(file); jobs.push(renderChunk(browser, f0, f1, file));
    }
    await Promise.all(jobs);
    fs.writeFileSync(path.join(tmp, 'list.txt'), parts.map(f => `file '${path.resolve(f)}'`).join('\n'));
    const args = ['-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', path.join(tmp, 'list.txt')];
    if (audio) args.push('-i', audio, '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest');
    else args.push('-c', 'copy');
    args.push('-movflags', '+faststart', out);
    await new Promise((res, rej) => { const f = spawn('ffmpeg', args, { stdio: 'inherit' }); f.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))); });
    fs.rmSync(tmp, { recursive: true });
    console.log('pronto:', out);
  }
  await browser.close();
})().catch(e => { console.error(e); process.exit(1); });
