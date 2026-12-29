# Godoizinhos: bíblia da série (3ª versão, traço aprovado em 26/12/2026)

Canal infantil de músicas bíblicas muito animadas. Nome escrito **sem acento**. Separado do Chocotins Kids. As duas primeiras turmas e intros foram descartadas pelo dono do canal.

## Traço (inspirado nas crianças da Galinha Pintadinha, com personagens nossos)
- Contorno na **cor escura de cada parte**, nunca preto.
- Olhinhos pretos pequenos com um brilho; bochecha rosada; cabeça larga; orelhas grandes; roupa lisa.
- Susto e raiva exagerados no olho e na boca (humor de perseguição).

## Turma (imagem: `turma.png`)
Cabelo, pele, altura, barba, óculos e as roupas marcadas com * foram pedidos pelo dono. O resto é proposta.

**Os 3 pequenos**
- Ryan: o menorzinho e arteiro, cabelo espetado; camiseta vermelha com raio
- Helena: loira, cabelo ondulado, vestido rosa*
- Débora: cabelo castanho liso, lacinho vermelho*; vestido turquesa

**Os 7 grandes**
- Rayane: branquinha, cabelo liso castanho com mechas loiras (morena iluminada); vestido amarelo de flores
- Fernanda: branquinha, um pouco baixinha, cabelo preto (preso em rabo de cavalo); jardineira verde
- Alessandra: branquinha, um pouco baixinha, morena iluminada (ondulado, no ombro); blusa lilás
- Mayara: branquinha, um pouco alta, morena iluminada (duas tranças); camiseta listrada laranja
- Ailton: branquinho, cabelo preto liso, barba, camisa 7* (verde)
- Adriel: branquinho, cabelo preto liso com cachinhos, barba, moletom azul*
- Ruan: moreninho, cabelo ondulado e cacheadinho, óculos*; jaqueta laranja

## Marca
Logo: oval amarela com letras vermelhas de borda branca. O primeiro **O é costurado**, com pontinhos azuis. Sem frase embaixo do nome (o dono pediu para tirar).

## Intro completa (15,4 s, 160 BPM): história do dono do canal
| Tempo | Cena |
|---|---|
| 0–4,9 | linha branca no azul: o Ryan passeia, acha uma linha e vai andando e puxando; o nome cai todo no chão; a Helena pega o O e foge |
| 4,9–7,5 | sala: os dois passam por baixo do tapete; Ruan e Ailton se jogam e erram |
| 7,5–10,9 | corredor das portas; os grandes acabam enrolados no fio; o Ryan pega o O da Helena |
| 10,9–12,4 | o Ryan joga o O na logo e a Débora costura |
| 12,4–15,4 | a turma toda em volta da logo |

**Intro curta (4,5 s):** só a parte da costura e a turma, para abrir cada clipe. A completa fica para a estreia ou o trailer do canal.

## Montagem de cada clipe (pedido do dono)
1. **Abre rápido** (uns 3 s): a Débora dá o último ponto, a turma pula com o grito "Godoizinhos!" da própria música e um novelo gigante passa e já entra na história.
2. **Clipe** com a letra na tela, palavra por palavra (amarelo quem canta, rosa a resposta da turma, novelo pulando em cima).
3. **Fecha com a intro completa** de 15 s, emendada no mesmo azul.

## Estilo dos clipes (pedido do dono depois do 1º clipe)
- **Chapado**, na linha da Galinha Pintadinha: cor lisa, sem brilho no cabelo, fundo em degradê simples nas cenas de criança e cenário só em algumas.
- **Principais: Débora, Helena e Ryan.** Poucos personagens por cena (de 1 a 4), grandes, muitas vezes da cintura para cima. O resto da turma aparece na intro do final.
- **Logo pequena no canto de cima, à esquerda**, o clipe inteiro.
- **Letra** amarela, maiúscula, com sombra dura; o novelo vermelho pula de sílaba em sílaba.
- **Curto**: perto de 1:20 de música, mais a intro completa.

A versão curta é `clipe2.js` (1:36 com a intro); a tabela `MAPA` diz quais trechos da música tocam. A longa, `clipe.js`, sai com `CLIPE=1`.
O clipe mais novo é `clipe5.js` ("Trava-Língua dos Godoizinhos", 196 BPM, 1:54 com a intro): lanchonete anos 50, rato que rói a roupa do rei Davi, três tigres na arca do Noé e Pedro puxando o peixe. Carrega o `clipe4.js` junto por causa dos quadros coloridos. Personagens novos: `pedro` (turma.js), `rato` e `tigre` (bichos.js).

Antes dele veio o `clipe4.js`, com `CLIPE=4` ("Passinho do Davi", 160 BPM, 1:44 com a intro), com o rei Davi, as ovelhinhas coloridas de óculos de estrela e os `quadros()`: a tela se divide em 1, 2, 3 e 4 na batida e cada quadro tem a sua cor. A dancinha está em `passo()`: dois passos para um lado, dois para o outro, roda e pula.

O anterior é `clipe3.js`, com `CLIPE=3` ("Alegria da Arca", corinho a 161 BPM, 1:47 com a intro), que reaproveita as cenas de `clipe2.js`. Para uma música nova: medir palavras e batidas, gravar um `clipe-tempos-N.js` (`PAL`, `BT` e `window.TP3` com os tempos fixos) e trocar só as cenas que mudam. A versão curta antiga sai com `CLIPE=2`.

## Molde das capas (YouTube e em pé)
Sempre igual, para o canal ser reconhecido de longe (`molde()` em `artes.js`):
- moldura de **pano amarelo costurada**, com a linha vermelha do novelo em volta;
- **logo no alto, à esquerda**; título branco em duas linhas embaixo, à esquerda, com contorno vermelho e sombra azul;
- **uma cena só**, grande, à direita, com contorno branco de figurinha e saindo um pouco da moldura;
- fundo simples em degradê: muda a cor a cada música, o resto não muda;
- nada importante no canto de baixo à direita, onde o YouTube põe o tempo do vídeo.

## Clipe 1: "Quem vem pra arca?" (2:40)
`clipe.js` tem as cenas, `bichos.js` o Noé, a arca, os bichos e os cenários, `clipe-tempos.js` o tempo medido de cada palavra e batida e `render-clipe.cjs` gera os quadros. Personagens novos: Noé, leão, sapo, gato, cachorro, elefante, ovelha e pombinha. Se a música mudar, é só medir os tempos de novo.
A música desta versão veio de gravação de tela do Suno grátis: serve para teste, não para o canal.

Das referências vem só a estrutura e o jeito de desenhar. Personagens, piadas, logo e música são nossos.

**Arquivos:** `turma.js` (personagens e poses), `intro.html` (cenas), `trilha.py` (música e efeitos), `render.cjs` (gera os quadros). Fontes: Titan One e Fredoka (gratuitas).
