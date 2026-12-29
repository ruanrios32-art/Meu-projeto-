# Estilo sobrancelha / antes e depois

Para vídeos de sobrancelha e da área da beleza: creme e ameixa, serifa elegante, zoom suave,
desfoque entre cenas, flash branco, comparação com divisória e cartão final "Agende seu horário".

1. Extraia os quadros de cada clipe (30 fps, jpg) numa pasta por clipe. Para clipe HDR (iPhone), use o
   tonemap `hable:desat=2` com `npl=203`: é o que deixa a pele com a cor natural.
2. Escreva o `roteiro.json` (seqs, cenas `video` / `comparar` / `cartao`, textos, brilhos, flashes, sons).
   Os pontos (`foco`, `olhos`) são frações da imagem (0..1).
3. `node render.js roteiro.json --fotos pasta 1.5 6 14` para conferir quadros soltos;
   `node render.js roteiro.json saida.mp4` para o vídeo (música suave + efeitos do estilo-bonito).
