# Menu Board TV 4K — "Brasa Burger" (modelo)

Vídeo de cardápio digital para TV, **3840 × 2160 (4K UHD), 30 fps, 48 s, em loop perfeito**
(o fim emenda no começo, então dá para deixar repetindo na TV o dia todo).

## Roteiro (48 s)
| Tempo | Cena |
|---|---|
| 0–3 s | Abertura: logo BRASA Burger com brasas subindo |
| 3–15 s | Board 1 (3 colunas): Smash Duplo · lista de hambúrgueres · Bacon Lovers "mais pedido" |
| 15–27 s | Food porn / B-roll: SUCULENTO · DERRETENDO · CROCANTE · DOURADINHO (corte em chicote) |
| 27–39 s | Board 2: Batata crocante · Porções e Bebidas · Balde de frango |
| 39–48 s | Oferta: COMBO FAMÍLIA R$ 79,90 + letreiro correndo embaixo |

Transições entre cenas: cortinas em 3 colunas (como as 3 telas do menu board).

## Como editar
- Nomes, descrições e preços da lista: no topo do `<script>` em `index.html` (`BURGERS`, `PORCOES`, `BEBIDAS`, `TICKER`, `BRAND`).
- Destaques (Smash, Bacon, Batata, Frango, Combo): texto direto no HTML de cada `<section>`.
- Abrir `index.html` num navegador (com um servidor local) mostra a prévia ao vivo.

## Gerar o vídeo
```bash
python3 -m http.server   # opcional, só para ver a prévia
NODE_PATH=$(npm root -g) node render.js            # -> saida/menu-board-4k.mp4
NODE_PATH=$(npm root -g) node render.js --stills 6,20,42   # só imagens de prévia
```
Precisa de Playwright (Chromium) e ffmpeg.

## Créditos
- Fotos: Unsplash (licença Unsplash, uso comercial livre). Fundos recortados com rembg.
- Fontes: Anton, Bebas Neue, Caveat Brush, Inter (SIL Open Font License).
- "Brasa Burger" é uma marca fictícia de exemplo — troque pelo nome, logo e preços reais do cliente.
