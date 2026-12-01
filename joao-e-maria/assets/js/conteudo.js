/* =====================================================================
   João e Maria – Decoração de Festas
   DADOS EDITÁVEIS DO SITE — contatos, categorias, catálogo, galeria,
   depoimentos e Instagram. A interface (index.html, CSS e main.js) não
   precisa ser alterada para trocar conteúdo.

   ---------------------------------------------------------------------
   COMO DESCREVER UMA IMAGEM
   {
     base: 'assets/img/marca/festa-01',  // caminho sem a largura e a extensão
     larguras: [640, 1200],              // arquivos festa-01-640.webp e festa-01-1200.webp
     largura: 1200, altura: 800,         // tamanho real (evita saltos no layout)
     alt: 'Mesa de doces com arco de flores em tons de rosa',
     foco: '50% 40%',                    // opcional: ponto que não pode ser cortado
     ilustrativa: false                  // true = imagem de banco, não é trabalho da marca
   }
   Imagens com ilustrativa: true recebem o selo "Imagem ilustrativa" e
   nunca são apresentadas como portfólio. Troque-as pelas fotos da marca
   e mude para false (ou apague a linha).
   ===================================================================== */

/* Pasta das imagens ilustrativas da prévia (fotos do Unsplash, licença Unsplash). */
var B = 'assets/img/ilustrativas/';

window.JM = {
  config: {
    /* Mostra a faixa de prévia, os selos e os itens "a configurar".
       Mude para false na publicação. */
    modoPrevia: true,

    /* PENDENTE — WhatsApp oficial com DDI + DDD, só dígitos. Ex.: '5511999999999'.
       Vazio = botão flutuante e links de WhatsApp ficam ocultos. */
    whatsapp: '',
    mensagemWhatsApp: 'Olá, João e Maria! Vi o site e quero pedir um orçamento de decoração.',

    /* PENDENTE — serviço de envio do formulário (ex.: https://formspree.io/f/xxxx).
       Com ele, o sucesso só aparece depois da confirmação do serviço.
       Sem ele e com WhatsApp, o formulário vira "Enviar pelo WhatsApp". */
    formEndpoint: '',

    /* PENDENTE — perfil oficial do Instagram, sem @. */
    instagram: '',

    /* PENDENTE — demais canais oficiais. Vazio = não aparece. */
    telefone: '',   // Ex.: '(11) 99999-9999'
    email: '',      // Ex.: 'contato@dominio.com.br'
    facebook: '',   // URL completa
    tiktok: '',     // URL completa

    /* PENDENTE — região de atendimento. Ex.: 'Campinas e região' */
    regiao: ''
  },

  /* PROVISÓRIO — trocar pelas categorias reais de serviço. */
  categorias: [
    { id: 'infantis', nome: 'Aniversários infantis' },
    { id: 'adultos', nome: 'Aniversários adultos' },
    { id: 'especiais', nome: 'Eventos especiais' }
  ],

  /* Catálogo: `ref` segue para o formulário como referência do pedido. */
  catalogo: [
    { ref: 'JM-INF-01', categoria: 'infantis', nome: 'Bolo em tons pastel',
      imagem: { base: B + 'cat-01', larguras: [640, 1200], largura: 1200, altura: 2075, alt: 'Bolo com cobertura rosa e confeitos sobre boleira', ilustrativa: true, foco: '50% 60%' } },
    { ref: 'JM-INF-02', categoria: 'infantis', nome: 'Varal de bandeirolas ao ar livre',
      imagem: { base: B + 'cat-02', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Bandeirolas de feliz aniversário penduradas em um quintal', ilustrativa: true } },
    { ref: 'JM-INF-03', categoria: 'infantis', nome: 'Tropical com balões',
      imagem: { base: B + 'cat-03', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Abacaxis com chapéus de festa e balões coloridos', ilustrativa: true } },
    { ref: 'JM-ADU-01', categoria: 'adultos', nome: 'Mesa posta com folhagens',
      imagem: { base: B + 'cat-04', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Mesa posta com pratos claros e caminho de folhagens', ilustrativa: true } },
    { ref: 'JM-ADU-02', categoria: 'adultos', nome: 'Doces finos em cores suaves',
      imagem: { base: B + 'cat-05', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Macarons em tons pastel lado a lado', ilustrativa: true } },
    { ref: 'JM-ADU-03', categoria: 'adultos', nome: 'Bolo colorido em fundo escuro',
      imagem: { base: B + 'cat-06', larguras: [640, 1200], largura: 1200, altura: 1095, alt: 'Bolo colorido de camadas sobre boleira azul', ilustrativa: true } },
    { ref: 'JM-ESP-01', categoria: 'especiais', nome: 'Corredor de flores',
      imagem: { base: B + 'cat-07', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Corredor de cerimônia com arranjos de rosas e cadeiras douradas', ilustrativa: true } },
    { ref: 'JM-ESP-02', categoria: 'especiais', nome: 'Mesa longa à beira-mar',
      imagem: { base: B + 'cat-08', larguras: [640, 1200], largura: 1200, altura: 1800, alt: 'Mesa longa decorada ao ar livre com guardanapos vermelhos', ilustrativa: true, foco: '50% 70%' } }
  ],

  /* Galeria. tipo: 'foto' | 'video'. formato: 'ampla' | 'detalhe'.
     Vídeo: video: { src: 'assets/video/festa.mp4' }, imagem = miniatura.
     Para a grade fechar sem buracos, use o mesmo número de itens 'ampla' e 'detalhe'. */
  galeria: [
    { tipo: 'foto', formato: 'ampla', legenda: 'Mesa de convidados com arranjos de flores',
      imagem: { base: B + 'gal-01', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Mesa longa de convidados com arranjos de flores', ilustrativa: true } },
    { tipo: 'foto', formato: 'detalhe', legenda: 'Sobremesas servidas em potes de vidro',
      imagem: { base: B + 'gal-02', larguras: [640, 1200], largura: 1200, altura: 1800, alt: 'Sobremesas com morangos em potes de vidro', ilustrativa: true } },
    { tipo: 'foto', formato: 'detalhe', legenda: 'Fatia de bolo com vela',
      imagem: { base: B + 'gal-03', larguras: [640, 1200], largura: 1200, altura: 1800, alt: 'Fatia de bolo colorido com uma vela rosa', ilustrativa: true } },
    { tipo: 'video', formato: 'ampla', legenda: 'Vídeo: detalhes de uma montagem',
      video: { src: 'assets/video/ilustrativo-01.mp4' },
      imagem: { base: B + 'video-01', larguras: [640, 1200], largura: 1200, altura: 675, alt: 'Miniatura do vídeo ilustrativo de montagem', ilustrativa: true } },
    { tipo: 'foto', formato: 'ampla', legenda: 'Salão com mesas e arranjos',
      imagem: { base: B + 'gal-04', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Salão de festa com mesas postas e arranjos amarelos', ilustrativa: true } },
    { tipo: 'foto', formato: 'detalhe', legenda: 'Copos com boias de rosquinha',
      imagem: { base: B + 'gal-05', larguras: [640, 1200], largura: 1200, altura: 1200, alt: 'Copos decorados com boias em forma de rosquinha', ilustrativa: true } },
    { tipo: 'foto', formato: 'detalhe', legenda: 'Prato com mensagem de aniversário',
      imagem: { base: B + 'gal-06', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Prato escrito feliz aniversário em chocolate', ilustrativa: true } },
    { tipo: 'foto', formato: 'ampla', legenda: 'Teto de balões coloridos',
      imagem: { base: B + 'gal-07', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Balões coloridos presos ao teto com fitas', ilustrativa: true } }
  ],

  /* Depoimentos REAIS, com a identificação que o cliente autorizou.
     Enquanto a lista estiver vazia, a seção e o link do menu ficam ocultos.
     Ex.: { texto: '...', nome: 'Carla', identificacao: 'mãe da Alice', evento: 'Aniversário de 5 anos' } */
  depoimentos: [],

  /* Publicações escolhidas do Instagram: link da publicação + imagem. */
  instagramPosts: [
    { link: '', imagem: { base: B + 'ins-01', larguras: [480, 760], largura: 760, altura: 760, alt: 'Cupcake com confeitos', ilustrativa: true } },
    { link: '', imagem: { base: B + 'ins-02', larguras: [480, 760], largura: 760, altura: 760, alt: 'Cupcakes em verde-menta', ilustrativa: true } },
    { link: '', imagem: { base: B + 'ins-03', larguras: [480, 760], largura: 760, altura: 760, alt: 'Bolo de chocolate', ilustrativa: true } },
    { link: '', imagem: { base: B + 'ins-04', larguras: [480, 760], largura: 760, altura: 760, alt: 'Detalhe de doces', ilustrativa: true } },
    { link: '', imagem: { base: B + 'sobre', larguras: [600, 900], largura: 900, altura: 1125, alt: 'Bolo com flores', ilustrativa: true } },
    { link: '', imagem: { base: B + 'gal-05', larguras: [640, 1200], largura: 1200, altura: 1200, alt: 'Copos decorados', ilustrativa: true } }
  ],

  /* Créditos das imagens ilustrativas da prévia: endereços originais das fotos no Unsplash
     (licença Unsplash). Apague quando as fotos forem substituídas. */
  creditos: [
    'https://images.unsplash.com/photo-1558301211-0d8c8ddee6ec',
    'https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e',
    'https://images.unsplash.com/photo-1496843916299-590492c751f4',
    'https://images.unsplash.com/photo-1522413452208-996ff3f3e740',
    'https://images.unsplash.com/photo-1569864358642-9d1684040f43',
    'https://images.unsplash.com/photo-1464349095431-e9a21285b5f3',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a',
    'https://images.unsplash.com/photo-1530023367847-a683933f4172',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',
    'https://images.unsplash.com/photo-1488477181946-6428a0291777',
    'https://images.unsplash.com/photo-1527481138388-31827a7c94d5',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3',
    'https://images.unsplash.com/photo-1532117182044-031e7cd916ee',
    'https://images.unsplash.com/photo-1558636508-e0db3814bd1d',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
    'https://images.unsplash.com/photo-1576618148400-f54bed99fcfd',
    'https://images.unsplash.com/photo-1486427944299-d1955d23e34d',
    'https://images.unsplash.com/photo-1557925923-cd4648e211a0',
    'https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c',
    'https://images.unsplash.com/photo-1535254973040-607b474cb50d'
  ]
};
