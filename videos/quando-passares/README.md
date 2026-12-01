# Vídeo "Quando passares pelo fogo"

9:16 (1080×1920, 30 fps, ~93 s). Segundo vídeo da série da **moça do lampião**, no mesmo estilo de traço de gravura.
Letra e tempos lidos da legenda do vídeo de referência enviado pelo usuário.

Cenas: rio → caminhada no fogo → águas abertas → escudo de luz no fogo → o Mestre caminhando ao lado na praia →
asas que guardam → a prova (subida na montanha) → saindo do fogo → "Eu estou contigo" (o Mestre ao lado, monte, rosto, nascer do sol) →
barco na tempestade → medo → dúvida → luz no horizonte → o Mestre andando sobre as águas.

## Gerar (de dentro de `videos/engine`)
```bash
node render.cjs quando-passares stills ./previa 12,43,76
node render.cjs quando-passares cover capa.png
node render.cjs quando-passares video saida.mp4 audio.m4a 4
```
O áudio não fica no repositório (gravação de terceiros, pedir autorização antes de publicar).
