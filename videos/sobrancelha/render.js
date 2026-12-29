// Renderiza um vídeo no estilo "sobrancelha / antes e depois".
// Uso: node render.js <roteiro.json> <saida.mp4> [--fotos pasta t1 t2 ...]
// No roteiro, "seqs": {"A": {"url": "pasta com 0001.jpg...", "n": quadros}} (caminhos relativos ao roteiro)
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn, execFileSync } = require('child_process');
const url = p => 'file://' + path.resolve(p);
const EB = path.join(__dirname, '..', 'estilo-bonito');

(async () => {
  const [rot, saida, ...resto] = process.argv.slice(2);
  const R = JSON.parse(fs.readFileSync(rot, 'utf8'));
  for (const s of Object.values(R.seqs)) s.url = url(path.isAbsolute(s.pasta) ? s.pasta : path.join(path.dirname(rot), s.pasta));
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto(url(path.join(__dirname, 'palco.html')));
  await pg.evaluate(r => window.iniciar(r), R);
  if (saida === '--fotos') {
    const [pasta, ...ts] = resto;
    for (const t of ts.map(Number)) { await pg.evaluate(t => window.desenhar(t), t); await pg.screenshot({ path: path.join(pasta, `t${t.toFixed(2).padStart(5, '0')}.png`) }); }
    await b.close(); return;
  }
  const base = saida.replace(/\.mp4$/, '');
  // trilha: música suave (musica.py) + efeitos (sfx.py com a lista "sons")
  execFileSync('python3', [path.join(EB, 'musica.py'), String(R.duracao), base + '-musica.wav', String(R.musicaSemente || 3), R.musicaEstilo || 'suave'], { stdio: 'inherit' });
  execFileSync('python3', [path.join(EB, 'sfx.py'), rot, base + '-sfx.wav'], { stdio: 'inherit' });
  const total = Math.round(R.duracao * 30);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
    '-i', base + '-musica.wav', '-i', base + '-sfx.wav', '-filter_complex',
    `[1:a]aformat=channel_layouts=stereo,atrim=0:${R.duracao},afade=t=out:st=${R.duracao - 1.2}:d=1.2[m];` +
    `[2:a]volume=${R.sfxVolume ?? 0.35},aformat=channel_layouts=stereo,apad,atrim=0:${R.duracao}[s];` +
    `[m][s]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-14:TP=-1.5:LRA=9[a]`,
    '-map', '0:v', '-map', '[a]', '-c:v', 'libx264', '-preset', 'medium', '-crf', '16', '-pix_fmt', 'yuv420p',
    '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', saida],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < total; f++) {
    await pg.evaluate(t => window.desenhar(t), f / 30);
    const img = await pg.screenshot({ type: 'jpeg', quality: 94 });
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 90 === 0) console.log(`  quadro ${f}/${total}`);
  }
  ff.stdin.end(); await new Promise(r => ff.on('close', r)); await b.close();
  for (const e of ['-musica.wav', '-sfx.wav']) fs.rmSync(base + e, { force: true });
  console.log('pronto: ' + saida);
})();
