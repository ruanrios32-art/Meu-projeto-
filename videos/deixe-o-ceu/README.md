# Vídeo "Deixe o Céu descer"

Vídeo 9:16 (1080×1920, 30 fps, ~64 s) no estilo estudado em `../../engenharia-reversa-videos/ANALISE-HINOS.md`,
com identidade própria: a **moça do lampião**, traço de gravura branco sobre azul-noite, acentos dourados.
Roteiro: `../../roteiros/deixe-o-ceu-descer.md`.

Tudo é desenhado por código: motor comum em `../engine/lib.js`, cenas e letra em `video.js` (canvas), sem imagens externas.

## Gerar (de dentro de `videos/engine`)
```bash
# quadros de prévia (PNG) nos instantes indicados
node render.cjs deixe-o-ceu stills ./previa 3,10,20,57
# capa (PNG 1080×1920)
node render.cjs deixe-o-ceu cover capa.png
# vídeo completo (áudio opcional; 4 processos em paralelo)
node render.cjs deixe-o-ceu video saida.mp4 audio.m4a 4
```
Requer Node + Playwright (Chromium) + ffmpeg.

## Onde ajustar
- **Tempo da letra**: lista `PH` em `video.js` (`['palavra', segundo, 1 = dourada]`).
- **Tempo das cenas/transições**: lista `SC` (`a` início, `b` fim, `tr` fade/flash, `d` duração).
- **Cores**: `INK`, `GOLD`, `GOLDL`, `DARK`.
- **Fontes**: Cormorant Garamond (texto) e Great Vibes (palavra dourada), licença SIL OFL, em `fonts/`.

O áudio não fica no repositório (gravação de terceiros, pedir autorização antes de publicar).
