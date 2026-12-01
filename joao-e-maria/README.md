# João e Maria – Decoração de Festas · site institucional

Site estático de página única (HTML, CSS e JavaScript puros, sem build).
Para visualizar localmente: `python3 -m http.server` nesta pasta e abra http://localhost:8000.
Para publicar: envie a pasta inteira para qualquer hospedagem estática (Netlify, Vercel, GitHub Pages, Hostinger…).

## Estrutura
```
index.html              página com todas as seções
assets/css/styles.css   visual (cores da marca nas variáveis do topo)
assets/js/conteudo.js   ← CONTEÚDO E CONTATOS: o arquivo a editar
assets/js/main.js       interações (filtros, lightbox, vídeos, formulário)
assets/img/…            fotos (catalogo/, galeria/, instagram/)
assets/video/           vídeos MP4 (ou use links do YouTube)
```

## Pendências antes de publicar
Enquanto um item estiver vazio, o site mostra um espaço identificado
("Foto pendente", "Depoimento pendente", "— pendente"). O console do navegador
também lista o que falta.

- [ ] **Cores e logotipo oficiais** — trocar as variáveis `:root` em `styles.css` (paleta provisória: vinho, creme, blush e dourado) e o logotipo em texto no `index.html`.
- [ ] **Contatos** (`conteudo.js › config`): WhatsApp, Instagram, e-mail/telefone, região de atendimento.
- [ ] **Foto principal** (hero) e **2 fotos da seção Sobre** — instruções em comentários no `index.html`.
- [ ] **Categorias do catálogo** — confirmar se correspondem aos serviços da empresa.
- [ ] **Catálogo** — nome, descrição e foto (4:5) de cada decoração.
- [ ] **Galeria** — fotos de ambiente e de detalhe, e vídeos.
- [ ] **Depoimentos reais**, com autorização dos clientes.
- [ ] **6 publicações do Instagram** (imagem + link de cada post).
- [ ] **Texto "Sobre"** — revisar com a marca.
- [ ] Imagem de compartilhamento (`og:image`, 1200×630) no `<head>`.

## Imagens: como otimizar
Exporte cada foto em WebP em duas larguras e informe ambas no `srcset`:

| Uso | Proporção | Larguras sugeridas |
|---|---|---|
| Hero | horizontal 3:2 | 800, 1600, 2400 |
| Catálogo | vertical 4:5 | 600, 1000 |
| Galeria – ambiente | horizontal | 800, 1400 |
| Galeria – detalhe | vertical | 500, 900 |
| Instagram | 1:1 | 400, 700 |

Exemplo com a ferramenta gratuita `sharp-cli`:
`npx sharp-cli -i foto.jpg -o assets/img/galeria/festa-01-800.webp resize 800 --format webp --quality 78`

Todas as imagens fora da tela usam `loading="lazy"`; vídeos só carregam quando o visitante toca em reproduzir.

## Formulário de orçamento
Campos: nome, data do evento, tema e localização (+ referência da decoração escolhida no catálogo).

- **Padrão (sem configuração):** ao enviar, o pedido já formatado abre no WhatsApp oficial e a página exibe a confirmação. Assim a empresa recebe o contato do cliente junto com o pedido.
- **Alternativa:** preencha `formEndpoint` com a URL de um serviço como Formspree para receber por e-mail. Atenção: o formulário não pede telefone; nesse modo, considere adicionar um campo de contato para conseguir responder.

## Acessibilidade e desempenho
Navegação por teclado, link "Pular para o conteúdo", foco visível, rótulos e mensagens de erro ligados aos campos, botões com no mínimo 44 px, contraste AA, e todas as animações desligadas quando o visitante prefere movimento reduzido.
