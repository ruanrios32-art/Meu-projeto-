// Uso: node renderizar.js cena.json saida.mp4 [audio.mp3]
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');

(async () => {
  const [cenaArq, saida, audio] = process.argv.slice(2);
  const cena = JSON.parse(fs.readFileSync(cenaArq, 'utf8'));
  const fps = cena.fps || 30, dur = cena.duracao;
  const tmp = fs.mkdtempSync(path.join(require('os').tmpdir(), 'mao-'));
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: cena.largura, height: cena.altura } });
  await page.goto('file://' + path.join(__dirname, cena.motor || 'motor.html'));
  await page.evaluate(async c => { window.CENA = c; await montar(); }, cena);
  const n = Math.round(dur * fps);
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => quadro(t), i / fps);
    await page.screenshot({ path: path.join(tmp, String(i).padStart(5, '0') + '.png') });
  }
  await browser.close();
  const args = ['-v', 'error', '-y', '-framerate', String(fps), '-i', path.join(tmp, '%05d.png')];
  if (audio) args.push('-i', audio, '-af', 'loudnorm=I=-14:TP=-1.5:LRA=11', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-ac', '2', '-shortest');
  args.push('-movflags', '+faststart');
  args.push('-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', saida);
  execFileSync('ffmpeg', args);
  fs.rmSync(tmp, { recursive: true });
  console.log('ok:', saida);
})();
