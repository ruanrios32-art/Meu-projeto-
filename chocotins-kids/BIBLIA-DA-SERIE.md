# CHOCOTINS KIDS — bíblia da série

*Pequenos corações, grandes aventuras com Deus!*

Série infantil cristã ORIGINAL: histórias bíblicas, músicas, aventuras e humor.
Referência visual oficial: `referencia/ficha-oficial.png` (mandada pelo dono do projeto).
O jeito dos clipes de música segue `engenharia-reversa-videos/ANALISE-MUSICA-INFANTIL.md`.

## Personagens

### Chocotins (protagonista)
- **Nas histórias ele é chamado pelo apelido: CHOCOLATE.** "Chocotins Kids" é o nome do canal/série.
- Menino de ~7 anos, pele morena quente, cabelo castanho-escuro cacheado e volumoso, olhos castanhos grandes, sobrancelhas marcantes, rosto redondo, cabeça grande.
- Roupa fixa: boné verde-água **virado pra trás** (#03BB85), blusa verde-água de manga comprida com capuz, jardineira marrom chocolate (#75432C) com 2 botões dourados, capivarinha no peito, cruz dourada no bolso, barra dobrada marrom-claro, tênis creme com detalhes marrons.
- Alegre, curioso, faz muitas perguntas, ama histórias da Bíblia, canta e dança, bondoso.

### Cacau (a capivara dele)
- Capivara pequena, redonda, marrom chocolate, focinho escuro, olhos grandes, orelhinhas, um dentinho na frente, patinhas curtas.
- Lenço verde-água (#03BB85) no pescoço com patinha creme.
- Carinhosa, engraçada, curiosa e um pouco atrapalhada. Não fala: faz sons e caretas de capivara.

## Paleta oficial
| Cor | HEX |
|---|---|
| Verde-água (principal) | #03BB85 |
| Marrom chocolate (principal) | #75432C |
| Marrom secundário | #A56B38 |
| Creme | #F5E5C9 |
| Branco | #FFFFFF |
| Dourado | #FFC928 |

Fontes: **Lilita One** (títulos e legendas) e **Baloo 2** (textos), ambas gratuitas (OFL), em `fonts/`.

## Regras de continuidade (nunca mudar)
Rosto, cabelo cacheado, tom de pele, boné virado pra trás, blusa verde-água, jardineira marrom e seus detalhes, a aparência da Cacau e o lenço dela. Não trocar roupa entre cenas e não criar versões diferentes.

## Como os personagens são feitos
Desenhados 100% por código em `personagens/personagens.js` (SVG), sempre iguais:
- `Chocotins({ pose, expr })`, com as poses `frente, bracosAbertos, acenando, apontando, caminhando, correndo, pulando, dancando, sentado, orando, cantando, pensando, abracando`.
  - `expr`: `olhos` (aberto, feliz, fechado, arregalado, triste), `sobr` (normal, alta, preocupada, brava, pensativa), `boca` (sorriso, aberta, risada, o, cantando, triste, medo, lado), além de `olhar:[x,y]`, `brilho`, `lagrima`, `suor` e `giro`.
- `Cacau({ expr })`, com as expressões `normal, feliz, dormindo, assustado, curioso, rindo, surpreso, fome, animado`.
- `Acessorios.mochila()`, `biblia()`, `livrinhos()`, `tambor()`, `pandeiro()`, `violao()`, `microfone()`, `bola()` e `pipa()`.

As fichas ficam em `fichas/png/`. Para gerá-las de novo, rode `node chocotins-kids/fichas/render.cjs`.
