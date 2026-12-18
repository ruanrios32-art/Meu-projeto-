// Renderiza um vídeo no "estilo mais bonito".
// Uso:
//   node render.js <roteiro.json> <pasta_quadros> <pasta_mascaras> <voz.wav> <saida.mp4> [--previa]
//   node render.js <roteiro.json> <pasta_quadros> <pasta_mascaras> --fotos <pasta_saida> t1 t2 ...
// pasta_quadros: JPGs 1080x1920 (0001.jpg...), já cortados, 30 fps
// pasta_mascaras: PNGs com alfa = pessoa, mesmos nomes
const { chromium } = require('playwright');
const fs = require('fs'), path = require('path'), { spawn } = require('child_process');
const url = p => 'file://' + path.resolve(p);

(async () => {
  const [rot, qd, md, a4, a5, ...resto] = process.argv.slice(2);
  const R = JSON.parse(fs.readFileSync(rot, 'utf8'));
  R.imagensUrl = {};
  for (const [k, f] of Object.entries(R.imagens || {}))
    R.imagensUrl[k] = url(path.isAbsolute(f) ? f : path.join(path.dirname(rot), f));
  const fps = R.fps || 30;
  const Q = fs.readdirSync(qd).filter(f => f.endsWith('.jpg')).sort();
  const b = await chromium.launch();
  const pg = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await pg.goto(url(path.join(__dirname, 'palco.html')));
  await pg.evaluate(r => window.iniciar(r), R);
  const desenhar = async t => {
    const q = Q[Math.min(Math.round(t * fps), Q.length - 1)];
    await pg.evaluate(([t, q, m]) => window.desenhar(t, q, m),
      [t, url(path.join(qd, q)), url(path.join(md, q.replace('.jpg', '.png')))]);
  };

  if (a4 === '--fotos') {                     // só alguns quadros, para conferir
    for (const t of resto.map(Number)) {
      await desenhar(t);
      await pg.screenshot({ path: path.join(a5, `t${t.toFixed(2).padStart(5, '0')}.png`) });
    }
    await b.close(); return;
  }

  const previa = resto.includes('--previa');
  const passo = previa ? 2 : 1, fpsOut = fps / passo;
  const total = Math.round(R.duracao * fps);
  // efeitos sonoros: cliques, whoosh, riser, pop (sfx.py), mixados ~13 dB abaixo da voz
  const sfxWav = a5.replace(/\.mp4$/, '') + '-sfx.wav';
  require('child_process').execFileSync('python3', [path.join(__dirname, 'sfx.py'), rot, sfxWav], { stdio: 'inherit' });
  const sfxVol = R.sfxVolume ?? 0.22;
  // música de fundo suave (musica.py), ~10 dB abaixo da voz e abaixando mais quando alguém fala
  const { spawnSync: ss0 } = require('child_process');
  const musWav = a5.replace(/\.mp4$/, '') + '-musica.wav';
  const semente = R.musicaSemente ?? (parseInt((path.basename(a5).match(/\d+/) || ['1'])[0]) || 1);
  // R.semMusica: o áudio de entrada já é uma música (jingle) — não gera trilha e mantém estéreo
  if (!R.semMusica) require('child_process').execFileSync('python3', [path.join(__dirname, 'musica.py'), String(R.duracao), musWav, String(semente), R.musicaEstilo || 'suave'], { stdio: 'inherit' });
  const lufs = f => parseFloat(([...(ss0('ffmpeg', ['-v', 'info', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g))].pop() || [0, '-20'])[1]);
  const musGanho = R.semMusica ? 0 : (lufs(a4) - (R.musicaAbaixo ?? 10)) - lufs(musWav);
  const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', String(fpsOut), '-c:v', 'mjpeg', '-i', '-',
    '-i', a4, '-i', sfxWav, ...(R.semMusica ? [] : ['-i', musWav]), '-filter_complex',
    (R.semMusica ?
    `[1:a]aresample=48000,aformat=channel_layouts=stereo,apad,atrim=0:${R.duracao}[voz];` +
    `[2:a]volume=${sfxVol},aformat=channel_layouts=stereo,atrim=0:${R.duracao}[sfx];` +
    `[voz][sfx]amix=inputs=2:normalize=0:duration=first,loudnorm=I=-12.5:TP=-1.5:LRA=11[a]` :
    `[1:a]aresample=48000,aformat=channel_layouts=mono,apad,atrim=0:${R.duracao},asplit[voz][vsc];` +
    `[2:a]volume=${sfxVol},atrim=0:${R.duracao}[sfx];` +
    `[3:a]volume=${musGanho.toFixed(2)}dB,aformat=channel_layouts=mono,atrim=0:${R.duracao}[mus0];` +
    `[mus0][vsc]sidechaincompress=threshold=0.03:ratio=2:attack=40:release=700:makeup=1[mus];` +
    `[voz][sfx][mus]amix=inputs=3:normalize=0:duration=first,loudnorm=I=-12.5:TP=-1.5:LRA=11,aformat=channel_layouts=stereo[a]`) +
    (previa ? ';[0:v]scale=540:960[v]' : (R.hdr ? ';[0:v]scale=out_color_matrix=bt2020:out_range=tv,format=yuv420p10le[v]' : ';[0:v]null[v]')),
    '-map', '[v]', '-map', '[a]',
    // HDR (HLG, igual ao iPhone): os quadros já vêm com os valores HLG; só codifica e marca como HDR
    ...(R.hdr ? ['-c:v', 'libx265', '-preset', 'medium', '-crf', previa ? '26' : '18', '-tag:v', 'hvc1',
      '-x265-params', 'colorprim=bt2020:transfer=arib-std-b67:colormatrix=bt2020nc:range=limited:log-level=error',
      '-pix_fmt', 'yuv420p10le', '-colorspace', 'bt2020nc', '-color_primaries', 'bt2020', '-color_trc', 'arib-std-b67']
      : ['-c:v', 'libx264', '-preset', 'medium', '-crf', previa ? '26' : '17',
      '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709']),
    '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', '-movflags', '+faststart', a5],
    { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let f = 0; f < total; f += passo) {
    await desenhar(f / fps);
    const img = await pg.screenshot({ type: 'jpeg', quality: 93 });
    if (!ff.stdin.write(img)) await new Promise(r => ff.stdin.once('drain', r));
    if (f % 60 === 0) console.log(`  quadro ${f}/${total}`);
  }
  ff.stdin.end();
  await new Promise(r => ff.on('close', r));
  await b.close();
  // 2ª passada de volume: mede e corrige para -14 LUFS (o loudnorm sozinho fica baixo em vídeo curto)
  const { execFileSync, spawnSync } = require('child_process');
  const m = [...(spawnSync('ffmpeg', ['-v', 'info', '-i', a5, '-af', 'ebur128', '-f', 'null', '-'], { encoding: 'utf8' }).stderr.matchAll(/I:\s+(-?[\d.]+) LUFS/g))].pop();
  if (m) {
    const ganho = -14 - parseFloat(m[1]);
    if (Math.abs(ganho) > 0.4) {
      const tmp = a5.replace(/\.mp4$/, '') + '-tmp.mp4';
      fs.renameSync(a5, tmp);
      execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-c:v', 'copy', '-af', `volume=${ganho.toFixed(2)}dB,alimiter=limit=0.89:level=false`,
        '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', a5]);
      fs.unlinkSync(tmp);
      console.log(`  volume corrigido em ${ganho.toFixed(1)} dB`);
    }
  }
  console.log('pronto:', a5);
})();
