# Menu Board TV 4K — Pamonha Godoi

Vídeo de cardápio digital para TV: **3840 × 2160 (4K), 30 fps, 2min04s, sem som, em loop.**

## Roteiro (versão 2)
| Tempo | Cena |
|---|---|
| 0–8 s | Intro: círculo amarelo, raios de luz, milho se montando com brilho, "Godoi" batendo com onda de choque, slogan e "Jesus te ama" |
| 8–14 s | Close: QUENTINHA (pamonha saindo da panela, vapor) + selo "a partir de R$14" |
| 14–25 s | Cardápio: Pamonhas (6 sabores, letras grandes) + destaque À Moda |
| 25–35 s | Closes: GRATINADA (chica doida) e DERRETENDO (cachapa) |
| 35–45 s | Cardápio: Chica Doida (3 sabores) |
| 45–55 s | Cardápio: Cachapa (3 opções) |
| 55–60 s | Close: CROCANTE (bolinho frito) |
| 60–70 s | Bolinho · Curau · Milho · Massa, preços em faixa de madeira |
| 70–78 s | Bebidas: café, refrigerante, suco |
| 78–118 s | Os vídeos mais vistos do Instagram (6 vídeos, 3 × 2) |
| 118–124 s | Encerramento com logo, "Faça seu pedido no balcão!" e letreiro |

Transições variadas (íris, barras e faixa diagonal). Fundos com textura de palha; fotos ampliadas com IA (Real-ESRGAN) em `assets/foto/hd/`.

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
