# Molde das historinhas (desenho 2D narrado, 9:16)

Tirado de 5 vídeos de referência da pasta CODE do Drive (10 a 21 min). Serve de inspiração de **formato**: personagens, histórias, falas e desenhos são sempre nossos.

## História
- **1ª frase já é o acontecimento** ("Eu tava fazendo X quando aconteceu Y"). Sem apresentação.
- Narrador em 1ª pessoa, gente simples (faxineira, caminhoneiro, professora), fala do dia a dia.
- Dois motores: **dom mágico** ganho sem querer, ou **injustiça/traição** que o herói vira com esperteza.
- Muito diálogo curto; o vilão humilha antes de cair. Valor em dinheiro aparece cedo e na tela.
- Um golpe novo a cada 20–30 s. O fim repete, invertida, uma frase ou objeto do começo.
- Ritmo: cerca de 180 a 220 palavras por minuto.

## Imagem
- Gente sem contorno, olhos ovais pretos com brilho, nariz triangular, bochecha rosada.
- Metade do rosto em meia-sombra e borda de luz creme do lado oposto.
- Fundo cheio de detalhe no plano aberto e **desfocado** no plano de perto.
- Bordas escuras, poeira brilhando, luz quente. Close do objeto importante com brilho.
- Troca de tomada a cada 1,2–2 s, sempre com leve aproximação.

## Legenda
Até 3 palavras, maiúsculas, branca com contorno escuro; palavra falada em amarelo; altura de 75% da tela.

## Som
Voz na frente, trilha leve que muda com o clima, "vup" nos cortes, brilho na magia, batida no susto.

## Como gerar
Precisa de `edge-tts` e `numpy` (Python), Playwright e ffmpeg.
```bash
python voz.py guarda-chuva /tmp/voz            # voz provisória + tempos.js
node render.cjs guarda-chuva cortes > /tmp/cortes.json
python som.py guarda-chuva /tmp/voz /tmp/cortes.json /tmp/som.wav
node render.cjs guarda-chuva fotos /tmp/fotos todas   # conferir as tomadas
node render.cjs guarda-chuva video /tmp/mudo.mp4 4    # depois juntar com o som no ffmpeg
```
`motor.js` = gente, luz, legenda (serve para todas). Cada história tem sua pasta: `falas.json`, `elenco.js`, `cenarios.js`, `cena.js`. O `som.py` ainda tem os tempos de efeitos desta história.

## Com vozes gravadas (Google AI Studio)
Ordem: história → roteiro aprovado → textos por personagem → a pessoa manda os áudios → montagem.
```bash
python cortar.py convite /tmp/vozc                 # corta os áudios de convite/vozes por fala e gera tempos.js
node render.cjs convite cortes > /tmp/cortes.json
python convite/som.py /tmp/vozc /tmp/cortes.json /tmp/som.wav
node render.cjs convite video /tmp/mudo.mp4 4
```
`sintese.py` = sons compartilhados. `pausas.json` = respiro depois de cada fala.
