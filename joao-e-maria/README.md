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
| Logotipo | `index.html` (cabeçalho e rodapé, comentários `PENDENTE`) |

## Comportamentos que dependem da configuração

- **WhatsApp:** botão flutuante e links só aparecem com `whatsapp` preenchido. O botão some sobre o formulário e o rodapé para não cobrir campos.
- **Formulário:**
  - Com `formEndpoint`, o botão mostra “Enviar pedido de orçamento” e o sucesso só aparece depois da confirmação do serviço. Se o envio falhar, as respostas continuam no formulário.
  - Sem `formEndpoint` e com `whatsapp`, o botão vira “Enviar pelo WhatsApp”. O WhatsApp abre com a mensagem pronta, e a página avisa que o visitante precisa confirmar o envio por lá.
  - Sem os dois, nada é enviado e a página avisa isso.
- **Depoimentos:** a seção e o link do menu ficam ocultos enquanto a lista estiver vazia.
- **Galeria:** o título “Festas que já ganharam vida” aparece quando há pelo menos uma foto real (`ilustrativa` ausente ou `false`). Até lá, aparece “Galeria de eventos”, com o aviso de prévia.
- **Instagram:** fora do modo prévia, a seção só aparece com o perfil configurado. Posts sem link são exibidos sem link.
- **`modoPrevia: true`:** mostra a faixa de prévia e os itens “a configurar” no rodapé. Mude para `false` na publicação.

## Pendências para publicar

**Material da marca**
- [ ] Logotipo oficial (SVG, versões para fundo claro e escuro) e paleta oficial
- [ ] Foto de abertura: montagem completa, horizontal, mín. 1800 px
- [ ] Foto de detalhe para a seção Sobre (vertical 4:5)
- [ ] Categorias reais de serviço e itens do catálogo (nome + foto de cada um)
- [ ] Fotos e vídeos de eventos reais para a galeria
- [ ] Depoimentos reais, com a identificação que cada cliente autorizou
- [ ] Seis publicações do Instagram (imagem + link)
- [ ] Imagem de compartilhamento 1200×630 (`assets/img/og-1200x630.jpg`) e domínio no `<head>`
- [ ] Confirmar o texto da seção Sobre

**Contatos e integrações**
- [ ] WhatsApp oficial
- [ ] Perfil oficial do Instagram
- [ ] Telefone, e-mail e outras redes, se houver
- [ ] Região de atendimento
- [ ] Serviço de envio do formulário (opcional). O formulário não pede telefone nem e-mail; para responder pedidos recebidos por esse serviço, será preciso incluir um campo de contato.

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
