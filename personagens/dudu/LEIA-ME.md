# DUDU: ficha do personagem

**Eduardo "Dudu", 22 anos, fotógrafo.** Curioso, corajoso e brincalhão quando está com medo. Nunca larga a câmera.

## Visual (fixo em todas as séries), versão 2, inspirada no visual do criador
| Parte | Como é | Cor |
|---|---|---|
| Pele | morena clara | `#b07a52` |
| Cabelo | bem cacheado (cachinhos), um pouco volumoso, com franja de cachos na testa | `#1f1610` |
| Rosto | óculos de armação fina (lente levemente arroxeada), cavanhaque curto, **aparelho no sorriso** | `#3a3a40` |
| Camisa | xadrez clara (bege com linhas marrom-avermelhadas), aberta, mangas compridas | `#ece4d6` |
| Moletom | **verde-água claro** (cor favorita), gola redonda: o destaque do personagem | `#a7dad3` |
| Calça | jeans cinza-claro, larga | `#b9bcc2` |
| Tênis | preto, com faixa e sola brancas | `#1a1a1a` |
| Acessórios | câmera no peito com **alça vermelha** + **pulseira vermelha** no pulso esquerdo | `#c8302a` |

> Versão 1 (jaqueta verde-oliva) guardada em `dudu-modelo-v1-jaqueta.js` / `ficha-dudu-v1-jaqueta.png`.
> Nos vídeos em 1ª pessoa, as mangas agora são **xadrez** (antes eram verde-oliva).

## Expressões prontas no modelo
feliz · assustado · curioso · emocionado (com lágrima) · falando · neutro

## Como usar
- **1ª pessoa (POV):** aparecem só as mãos, as mangas xadrez (com a pulseira vermelha) e a câmera, desenhadas por cima da cena, como nos vídeos.
- **3ª pessoa:** o modelo inteiro em `dudu-modelo.js` (`criarDudu(THREE)` → `.G`, `.expressao('assustado')`, `.bracos`, `.pernas`, `.camera`).

## Arquivos
- `dudu-modelo.js`: o modelo 3D, para usar em qualquer cena.
- `ficha.html` + `gerar.js`: geram a `ficha-dudu.png`.
