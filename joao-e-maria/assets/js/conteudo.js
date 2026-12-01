/* =====================================================================
   João e Maria – Decoração de Festas
   DADOS EDITÁVEIS DO SITE — contatos, serviços, categorias, catálogo,
   galeria, depoimentos e Instagram. A interface (index.html, CSS e
   main.js) não precisa ser alterada para trocar conteúdo.

   COMO DESCREVER UMA IMAGEM
   {
     base: 'assets/img/marca/festa-01',  // caminho sem a largura e a extensão
     larguras: [640, 1200],              // arquivos festa-01-640.webp e festa-01-1200.webp
     largura: 1200, altura: 800,         // tamanho real (evita saltos no layout)
     alt: 'Painel redondo com arco de balões rosa e dourado',
     foco: '50% 40%',                    // opcional: ponto que não pode ser cortado
     ilustrativa: false                  // true = imagem de banco, não é trabalho da marca
   }
   Imagens com ilustrativa: true recebem o selo "Imagem ilustrativa".
   Troque-as pelas fotos da loja e apague a linha `ilustrativa`.
   ===================================================================== */

/* Imagens ilustrativas da prévia (Unsplash, licença Unsplash). */
var B = 'assets/img/ilustrativas/';

window.JM = {
  config: {
    /* Faixa de prévia e itens "a configurar". Mude para false ao publicar. */
    modoPrevia: true,

    whatsapp: '5562999162307',
    whatsappExibicao: '(62) 99916-2307',
    mensagemWhatsApp: 'Olá, João e Maria! Vi o site e quero pedir um orçamento de decoração.',

    /* Opcional — serviço de envio do formulário (ex.: https://formspree.io/f/xxxx).
       Sem ele, o formulário envia pelo WhatsApp. */
    formEndpoint: '',

    instagram: 'joaoemariagoianira',

    telefone: '',   // opcional
    email: '',      // opcional
    facebook: '',
    tiktok: '',

    regiao: 'Goianira-GO'
  },

  /* Serviços informados no perfil do Instagram da loja. */
  servicos: [
    'Decoração de festas',
    'Pegue e monte',
    'Locação de artigos para festas',
    'Balões personalizados',
    'Papelaria personalizada',
    'Cestas e presentes'
  ],

  /* Categorias baseadas nos destaques do Instagram. Confirmar com a loja. */
  categorias: [
    { id: 'infantil', nome: 'Infantil' },
    { id: '15anos', nome: '15 anos' },
    { id: 'casamento', nome: 'Casamento' },
    { id: 'adulto', nome: 'Adulto' },
    { id: 'pegue-e-monte', nome: 'Pegue e monte' }
  ],

  /* Catálogo (aparece no livro). `ref` segue para o formulário. */
  catalogo: [
    { ref: 'JM-INF-01', categoria: 'infantil', nome: 'Varal de bandeirolas ao ar livre',
      imagem: { base: B + 'cat-02', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Bandeirolas de aniversário penduradas em um quintal', ilustrativa: true } },
    { ref: 'JM-INF-02', categoria: 'infantil', nome: 'Tropical com balões',
      imagem: { base: B + 'cat-03', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Abacaxis com chapéus de festa e balões coloridos', ilustrativa: true } },
    { ref: 'JM-15A-01', categoria: '15anos', nome: 'Arranjos em cores vivas',
      imagem: { base: B + 'dec-rosas', larguras: [640, 1200], largura: 1200, altura: 1600, alt: 'Arranjo de rosas coloridas', ilustrativa: true } },
    { ref: 'JM-CAS-01', categoria: 'casamento', nome: 'Corredor de flores',
      imagem: { base: B + 'cat-07', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Corredor de cerimônia com arranjos de rosas e cadeiras douradas', ilustrativa: true } },
    { ref: 'JM-CAS-02', categoria: 'casamento', nome: 'Mesa longa ao ar livre',
      imagem: { base: B + 'cat-08', larguras: [640, 1200], largura: 1200, altura: 1800, alt: 'Mesa longa decorada ao ar livre com guardanapos vermelhos', ilustrativa: true, foco: '50% 70%' } },
    { ref: 'JM-ADU-01', categoria: 'adulto', nome: 'Mesa posta com folhagens',
      imagem: { base: B + 'cat-04', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Mesa posta com pratos claros e caminho de folhagens', ilustrativa: true } },
    { ref: 'JM-PM-01', categoria: 'pegue-e-monte', nome: 'Kit de balões coloridos',
      imagem: { base: B + 'dec-baloes', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Balões coloridos presos por fitas', ilustrativa: true } }
  ],

  /* Galeria (aparece na roda giratória). tipo: 'foto' | 'video'.
     Vídeo: video: { src: 'assets/video/festa.mp4' }, imagem = miniatura. */
  galeria: [
    { tipo: 'foto', legenda: 'Mesa de convidados com arranjos de flores',
      imagem: { base: B + 'gal-01', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Mesa longa de convidados com arranjos de flores', ilustrativa: true } },
    { tipo: 'foto', legenda: 'Teto de balões coloridos',
      imagem: { base: B + 'gal-07', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Balões coloridos presos ao teto com fitas', ilustrativa: true } },
    { tipo: 'foto', legenda: 'Salão com mesas e arranjos',
      imagem: { base: B + 'gal-04', larguras: [640, 1200], largura: 1200, altura: 801, alt: 'Salão de festa com mesas postas e arranjos amarelos', ilustrativa: true } },
    { tipo: 'video', legenda: 'Vídeo: detalhes de uma montagem',
      video: { src: 'assets/video/ilustrativo-01.mp4' },
      imagem: { base: B + 'video-01', larguras: [640, 1200], largura: 1200, altura: 675, alt: 'Miniatura do vídeo ilustrativo de montagem', ilustrativa: true } },
    { tipo: 'foto', legenda: 'Copos com boias de rosquinha',
      imagem: { base: B + 'gal-05', larguras: [640, 1200], largura: 1200, altura: 1200, alt: 'Copos decorados com boias em forma de rosquinha', ilustrativa: true } },
    { tipo: 'foto', legenda: 'Balões em tons de rosa',
      imagem: { base: B + 'dec-baloes-rosa', larguras: [640, 1200], largura: 1200, altura: 1200, alt: 'Três balões em tons de rosa sobre fundo rosa', ilustrativa: true } },
    { tipo: 'foto', legenda: 'Confete colorido',
      imagem: { base: B + 'dec-confete', larguras: [640, 1200], largura: 1200, altura: 800, alt: 'Confete colorido caindo sobre fundo azul', ilustrativa: true } }
  ],

  /* Depoimentos REAIS, com a identificação que o cliente autorizou.
     Vazio = seção e link do menu ocultos.
     Ex.: { texto: '...', nome: 'Carla', identificacao: 'mãe da Alice', evento: 'Aniversário de 5 anos' } */
  depoimentos: [],

  /* Publicações escolhidas do Instagram (link + imagem). Vazio = mostra só o cartão do perfil. */
  instagramPosts: [],

  /* Créditos das imagens ilustrativas. Apague quando as fotos forem substituídas. */
  creditos: [
    'https://images.unsplash.com/photo-1519225421980-715cb0215aed',
    'https://images.unsplash.com/photo-1602631985686-1bb0e6a8696e',
    'https://images.unsplash.com/photo-1496843916299-590492c751f4',
    'https://images.unsplash.com/photo-1508610048659-a06b669e3321',
    'https://images.unsplash.com/photo-1469371670807-013ccf25f16a',
    'https://images.unsplash.com/photo-1530023367847-a683933f4172',
    'https://images.unsplash.com/photo-1522413452208-996ff3f3e740',
    'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92',
    'https://images.unsplash.com/photo-1511795409834-ef04bbd61622',
    'https://images.unsplash.com/photo-1530103862676-de8c9debad1d',
    'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3',
    'https://images.unsplash.com/photo-1532117182044-031e7cd916ee',
    'https://images.unsplash.com/photo-1525268771113-32d9e9021a97',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176'
  ]
};
