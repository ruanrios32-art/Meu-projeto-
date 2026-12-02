# Vídeo "Fere meu coração"

9:16 (1080×1920, 30 fps, 85 s). Terceiro vídeo da série da **moça do lampião**.
Música: vídeo enviado pelo usuário na pasta CODE do Google Drive. Letra e tempos lidos da legenda desse vídeo.

Cenas: deserto com árvore seca (fome) → chão rachado e gota de luz (sede) → clamor de frente → aurora ("até que o Senhor venha") →
estrelas girando (instrumental) → coração de luz com a ferida → nascente de luz → clamor no alto do monte → céu se abrindo →
"Eu vou clamar!" → nascer do sol → caminhada noturna ("não vou descansar") → cidade de luz → o altar: ela entrega o lampião e o fogo sobe.

## Gerar (de dentro de `videos/engine`)
```bash
node render.cjs fere-meu-coracao stills ./previa 33.5,41.5,82
node render.cjs fere-meu-coracao cover capa.png
node render.cjs fere-meu-coracao video saida.mp4 audio.m4a 4
```
O áudio não fica no repositório (gravação de terceiros, pedir autorização antes de publicar).
