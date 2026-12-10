# Vinheta POD CRER (versão 2, com as caricaturas)

- `vinheta-podcrer.mp4`: vídeo final, 1920×1080, 60 fps, 15 s, com música.
- `vinheta.html`: a animação (abra com um servidor local para ver a prévia ao vivo: Espaço = play/pause, setas = andar).
- `musica.wav`: trilha original sintetizada por `tools/musica.py` (100 BPM, Ré maior, sem direitos de terceiros).
- `assets/logo/`: logo separado em peças (símbolo do "O", P, D, CRER, balão, slogan, linhas) por `tools/separar_logo.py`.

## Roteiro (1 batida = 0,6 s)
| Tempo | Cena |
|---|---|
| 0–2,4 s | Cartões em cascata nas cores do logo |
| 2,4–4,2 s | Cada pessoa aparece sozinha e acena, fundo troca na batida |
| 4,2–6,3 s | As três lado a lado: entram, pulam uma de cada vez, acenam juntas |
| 6,3–7,2 s | Uma por vez no centro, trocando a cada meia batida |
| 7,2–8,1 s | Olham pra cima: surge o balão com a cruz |
| 8,1–9,4 s | Ondas de som, a cor turquesa inunda e o redemoinho fecha a tela |
| 9,4–9,6 s | Respiro escuro |
| 9,6 s | Impacto: o símbolo gira e vira o "O"; P e D saem de dentro dele; CRER sobe; balão; slogan; PODCAST |
| 11,6–15 s | Logo parado, com reflexo e brilhos |

## Caricaturas
- Originais em `assets/pessoas/originais/` (2 expressões por pessoa: `a` e `b`).
- `python3 tools/recortar_caricaturas.py` tira o fundo branco e gera os adesivos (contorno branco + sombra) em `assets/pessoas/`.
- Em `vinheta.html`, a lista `PESSOAS` diz a ordem e quais arquivos usar. Para trocar uma caricatura, substitua o JPG em `originais/` com o mesmo nome, rode o script e depois `node render.js`.
- Cacheada: a = surpresa, b = joinha · Menino: a = sério, b = joinha · Cabelo liso: a = piscadinha, b = joinha.

Depois: `node render.js` (precisa de Playwright e ffmpeg). Se mexer na música: `python3 tools/musica.py`.
