# Menu Board TV 4K — Pamonha Godoi

Vídeo de cardápio digital para TV: **3840 × 2160 (4K), 30 fps, 1min51s, sem som, em loop.**

## Roteiro
| Tempo | Cena |
|---|---|
| 0–7 s | Intro: círculo amarelo, milho se montando, "Pamonha Godoi" + slogan |
| 7–13 s | Close: QUENTINHA (pamonha saindo da panela, com vapor) |
| 13–23 s | Cardápio: Pamonhas (6 sabores) + destaque À Moda |
| 23–33 s | Closes: GRATINADA (chica doida) e DERRETENDO (cachapa) |
| 33–43 s | Cardápio: Chica Doida + Cachapa |
| 43–48 s | Close: CROCANTE (bolinho frito) |
| 48–58 s | Bolinho · Curau · Milho · Massa |
| 58–66 s | Bebidas: café, refrigerante, suco |
| 66–106 s | Os vídeos mais vistos do Instagram (6 vídeos, 3 × 2) |
| 106–111 s | Encerramento com logo, "Faça seu pedido no balcão!" e letreiro |

## Editar
- Preços e itens: topo do `<script>` em `index.html` (`PAMONHAS`, `CHICA`, `CACHAPA`, `BEBIDAS`, `TICKER`).
- Preço das bebidas: em `BEBIDAS`, troque `"CONSULTE"` por, por exemplo, `"R$ 5,00"`.

## Gerar
Antes, extraia os quadros dos vídeos do Instagram (a pasta `assets/insta/` não vai para o git):
```bash
for i in 1 2 3 4 5 6; do mkdir -p assets/insta/v$i; ffmpeg -stream_loop -1 -i ../videos-instagram/video-0$i.mp4 -t 40 -an -vf "fps=30,scale=498:886" -q:v 4 assets/insta/v$i/%04d.jpg; done
NODE_PATH=$(npm root -g) node render.js saida/pamonha-godoi-4k.mp4
```

Fotos de bebida: Unsplash (licença livre). Demais fotos, logo e vídeos: da Pamonha Godoi.
