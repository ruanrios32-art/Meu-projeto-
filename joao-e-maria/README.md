# João e Maria – Decoração de Festas · site institucional

Página única em HTML, CSS e JavaScript puros, sem etapa de build.

- Ver localmente: `python3 -m http.server` nesta pasta e abrir http://localhost:8000
- Publicar: enviar a pasta inteira para uma hospedagem estática (Netlify, Vercel, GitHub Pages, Hostinger…).

## Onde editar

| O quê | Onde |
|---|---|
| Contatos, Instagram, região, envio do formulário, modo prévia | `assets/js/conteudo.js` → `config` |
| Categorias, catálogo, galeria, depoimentos, posts do Instagram | `assets/js/conteudo.js` |
| Foto de abertura e foto da seção Sobre | `index.html` (comentários `TROCAR FOTO`) e `<link rel="preload">` no `<head>` |
| Cores e fontes | variáveis no topo de `assets/css/styles.css` |
| Logotipo | `assets/img/logo-240.webp`, `logo-600.webp` e `favicon-64.png` (substituir pelos arquivos originais) |

## Movimento

- **Borboletas** saem voando quando cada seção aparece e, de vez em quando, durante a rolagem (no celular são menos).
- **Livro de decorações:** o catálogo abre sozinho quando aparece na tela. Mostra o índice à esquerda, vira as páginas pelas setas, pelo teclado, pelas miniaturas ou deslizando o dedo, e cada página tem "Pedir orçamento com esta referência".
- **Roda da galeria:** gira devagar, para ao passar o mouse ou com o botão "Pausar" e abre o visualizador ao tocar numa foto.
- **Balões** flutuam na abertura.
- Com "reduzir movimento" ativado no aparelho, nada disso se move: a roda vira uma grade e não aparecem borboletas.

## Comportamentos que dependem da configuração

- **WhatsApp:** botão flutuante e links só aparecem com `whatsapp` preenchido. O botão some sobre o formulário, os controles do livro e o rodapé.
- **Formulário:** com `formEndpoint`, o sucesso só aparece depois da confirmação do serviço. Sem ele, o botão vira "Enviar pelo WhatsApp" e a página avisa que é preciso confirmar o envio no aplicativo.
- **Depoimentos:** a seção e o link do menu ficam ocultos enquanto a lista estiver vazia.
- **Galeria:** o título "Festas que já ganharam vida" aparece quando houver pelo menos uma foto real.
- **Instagram:** cartão do perfil, mais as publicações escolhidas em `instagramPosts`.
- **`modoPrevia: true`:** mostra a faixa de prévia. Mude para `false` na publicação.

## Já configurado

WhatsApp (62) 99916-2307, Instagram @joaoemariagoianira, região Goianira-GO, serviços do perfil, logotipo (recortado de uma captura de tela) e paleta tirada do logotipo.

## Pendências para publicar

- [ ] Fotos e vídeos reais da loja (só decoração) para abertura, Sobre, catálogo e galeria. Sugestão: uma pasta no Google Drive com subpastas por categoria.
- [ ] Logotipo em arquivo original (PNG ou SVG em boa resolução); o atual veio de uma captura de tela.
- [ ] Confirmar as categorias: Infantil, 15 anos, Casamento, Adulto, Pegue e monte.
- [ ] Nomes reais das decorações do catálogo.
- [ ] Depoimentos reais, com a identificação autorizada.
- [ ] Área "Administrar" (login e envio de fotos pela dona): depende de criar uma conta num serviço como o Supabase.
- [ ] Imagem de compartilhamento 1200×630 e domínio no `<head>`.

Depois de trocar todo o material: apagar `assets/img/ilustrativas/`, `assets/video/ilustrativo-01.mp4` e a lista `creditos`, e definir `modoPrevia: false`.

## Imagens

Exporte em WebP (qualidade ~72), com duas ou três larguras, e informe `larguras` no `conteudo.js`:

| Uso | Formato | Larguras |
|---|---|---|
| Abertura | horizontal 3:2 | 800, 1200, 1800 |
| Sobre | vertical 4:5 | 600, 900 |
| Catálogo e galeria | original | 640, 1200 |
| Instagram | 1:1 | 480, 760 |

A foto de abertura é pré-carregada; as demais carregam conforme a rolagem; vídeos só carregam ao abrir o visualizador.

## Imagens ilustrativas da prévia

Fotos do Unsplash (licença Unsplash), identificadas com o selo “Imagem ilustrativa” e listadas nos créditos do rodapé. O vídeo ilustrativo foi montado a partir dessas fotos. Nenhuma delas é trabalho da João e Maria.
