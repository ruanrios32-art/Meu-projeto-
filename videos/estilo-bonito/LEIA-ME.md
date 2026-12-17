# Estilo mais bonito — motor

Molde: `engenharia-reversa-videos/ANALISE-ESTILO-BONITO.md` (seção 6).

Camadas de cada quadro: fundo → letra de trás → pessoa recortada → letra da frente → cartão.

## Passo a passo
1. **Transcrever** a fala palavra por palavra (faster-whisper) e decidir os cortes (tirar pausas e frases repetidas).
2. **Cortar** com ffmpeg (trim + concat) para 1080x1920, 30 fps, e tirar os quadros: `q/%04d.jpg` e `voz.wav`.
3. **Recortar a pessoa**: `python3 mascaras.py q m` (rembg u2net_human_seg). Depois converter para PNG com alfa.
   Se o recorte pegar objetos atrás da cabeça (no teste, as flores da parede), zerar a máscara acima do topo da cabeça.
4. **Escrever o `roteiro.json`**:
   - `cameras`: zoom e foco de cada plano; os cortes falsos dão ritmo a um vídeo de uma tomada só;
   - `chicotes`: os momentos com desfoque de transição;
   - `blocos`: as letras. Cada palavra entra no tempo em que é falada; `atras: true` põe a palavra atrás da pessoa;
   - `cartao`: o cartão de contato do fim.
5. **Conferir quadros soltos**: `node render.js roteiro.json q ma --fotos <pasta> 1.5 4.2 ...`
6. **Render final**: `node render.js roteiro.json q ma voz.wav saida.mp4` (`--previa` para uma prévia rápida).

Fontes livres (OFL) em `fontes/`: Montserrat, Instrument Serif e Anton.
Os vídeos e as fotos das pessoas **não** vão para o GitHub (ver `.gitignore`).
