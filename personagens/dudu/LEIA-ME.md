# DUDU: ficha do personagem

**Eduardo "Dudu", 22 anos, fotógrafo.** Curioso, corajoso e brincalhão quando está com medo. Nunca larga a câmera.

## Visual (fixo em todas as séries)
| Parte | Como é | Cor |
|---|---|---|
| Pele | morena | `#8f5232` |
| Cabelo | crespo, curto, com cachinhos | `#1a120c` |
| Jaqueta | verde-oliva, aberta, com gola e bolsos, mangas compridas | `#46523a` |
| Camiseta | branca | `#f2efe6` |
| Calça | jeans escuro | `#2f3e5a` |
| Tênis | brancos com faixa vermelha | `#f4f4f0` / `#c8302a` |
| Acessórios | câmera no peito com **alça vermelha** + **pulseira vermelha** no pulso esquerdo | `#c8302a` |

## Expressões prontas no modelo
feliz · assustado · curioso · emocionado (com lágrima) · falando · neutro

## Como usar
- **1ª pessoa (POV):** aparecem só as mãos, as mangas verde-oliva (com a pulseira) e a câmera, desenhadas por cima da cena, como nos vídeos.
- **3ª pessoa:** o modelo inteiro em `dudu-modelo.js` (`criarDudu(THREE)` → `.G`, `.expressao('assustado')`, `.bracos`, `.pernas`, `.camera`).

## Arquivos
- `dudu-modelo.js`: o modelo 3D, para usar em qualquer cena.
- `ficha.html` + `gerar.js`: geram a `ficha-dudu.png`.
