/* =====================================================================
   João e Maria – Decoração de Festas
   CONTEÚDO E CONFIGURAÇÃO DO SITE

   Este é o único arquivo que precisa ser editado para publicar o site.
   Tudo marcado como PENDENTE deve ser preenchido com material fornecido
   pela marca (fotos, vídeos, depoimentos e contatos oficiais).
   Enquanto um item estiver vazio, o site exibe um espaço identificado
   ("Foto pendente", "Depoimento pendente"...) no lugar dele.

   IMAGENS — formato do objeto:
     {
       src: 'assets/img/galeria/festa-01-1200.webp',          // obrigatório
       srcset: 'assets/img/galeria/festa-01-600.webp 600w, assets/img/galeria/festa-01-1200.webp 1200w',
       alt: 'Descrição objetiva da foto',                    // obrigatório
       largura: 1200, altura: 1500                            // proporção real
     }
   Deixe `null` para manter o espaço pendente.
   ===================================================================== */

window.JM = {
  config: {
    /* PENDENTE — número oficial com DDI + DDD, só dígitos. Ex.: '5511999999999' */
    whatsapp: '',
    mensagemWhatsApp:
      'Olá, João e Maria! Vim pelo site e gostaria de solicitar um orçamento de decoração para a minha festa.',

    /* PENDENTE — usuário do Instagram sem @. Ex.: 'joaoemariadecoracoes' */
    instagram: '',

    /* PENDENTE — demais contatos oficiais (deixe '' para ocultar) */
    telefone: '',          // Ex.: '(11) 99999-9999'
    email: '',             // Ex.: 'contato@joaoemaria.com.br'
    facebook: '',          // URL completa, opcional
    tiktok: '',            // URL completa, opcional

    /* PENDENTE — cidades / bairros atendidos */
    regiao: '',            // Ex.: 'São Paulo capital e Grande São Paulo'

    /* Envio do formulário de orçamento:
       - '' (padrão): o pedido é montado e enviado pelo WhatsApp oficial.
       - URL de um serviço de formulários (ex.: https://formspree.io/f/xxxx):
         o pedido é enviado por POST e o cliente vê a confirmação na página. */
    formEndpoint: ''
  },

  /* Categorias = serviços da empresa. PENDENTE: confirmar com a marca. */
  categorias: [
    { id: 'infantil', nome: 'Aniversário infantil' },
    { id: 'adulto', nome: 'Aniversário adulto' },
    { id: '15anos', nome: '15 anos' },
    { id: 'cha', nome: 'Chá de bebê e revelação' },
    { id: 'celebracoes', nome: 'Batizado e celebrações' }
  ],

  /* Catálogo. `ref` é o código que segue preenchido no pedido de orçamento.
     PENDENTE: nome, descrição e foto de destaque de cada decoração. */
  catalogo: [
    { ref: 'JM-INF-01', categoria: 'infantil', nome: '', descricao: '', imagem: null },
    { ref: 'JM-INF-02', categoria: 'infantil', nome: '', descricao: '', imagem: null },
    { ref: 'JM-INF-03', categoria: 'infantil', nome: '', descricao: '', imagem: null },
    { ref: 'JM-ADU-01', categoria: 'adulto', nome: '', descricao: '', imagem: null },
    { ref: 'JM-ADU-02', categoria: 'adulto', nome: '', descricao: '', imagem: null },
    { ref: 'JM-15A-01', categoria: '15anos', nome: '', descricao: '', imagem: null },
    { ref: 'JM-15A-02', categoria: '15anos', nome: '', descricao: '', imagem: null },
    { ref: 'JM-CHA-01', categoria: 'cha', nome: '', descricao: '', imagem: null },
    { ref: 'JM-CHA-02', categoria: 'cha', nome: '', descricao: '', imagem: null },
    { ref: 'JM-CEL-01', categoria: 'celebracoes', nome: '', descricao: '', imagem: null }
  ],

  /* Galeria de eventos realizados.
     enquadramento: 'ambiente' (foto ampla) ou 'detalhe' (close da montagem).
     Dica de layout: detalhes ficam verticais e em pares; mantenha um número
     par de itens 'detalhe' para a grade fechar sem espaços.
     Para vídeo: tipo 'video' + video: { src: 'assets/video/x.mp4', poster: {imagem} }
     ou video: { embed: 'https://www.youtube.com/embed/ID' }. */
  galeria: [
    { tipo: 'foto', enquadramento: 'ambiente', evento: '', imagem: null },
    { tipo: 'foto', enquadramento: 'detalhe', evento: '', imagem: null },
    { tipo: 'foto', enquadramento: 'detalhe', evento: '', imagem: null },
    { tipo: 'video', enquadramento: 'ambiente', evento: '', video: null },
    { tipo: 'foto', enquadramento: 'ambiente', evento: '', imagem: null },
    { tipo: 'foto', enquadramento: 'detalhe', evento: '', imagem: null },
    { tipo: 'foto', enquadramento: 'detalhe', evento: '', imagem: null },
    { tipo: 'foto', enquadramento: 'ambiente', evento: '', imagem: null },
    { tipo: 'video', enquadramento: 'ambiente', evento: '', video: null },
    { tipo: 'foto', enquadramento: 'ambiente', evento: '', imagem: null }
  ],

  /* Depoimentos REAIS de clientes, com autorização de uso.
     destaque: frase curta que resume a experiência (pode ser trecho do relato).
     PENDENTE: preencher todos os campos. */
  depoimentos: [
    { destaque: '', texto: '', nome: '', evento: '', foto: null },
    { destaque: '', texto: '', nome: '', evento: '', foto: null },
    { destaque: '', texto: '', nome: '', evento: '', foto: null }
  ],

  /* Publicações do Instagram exibidas na seção da rede social.
     link: URL da publicação. PENDENTE: 6 publicações da marca. */
  instagramPosts: [
    { link: '', imagem: null },
    { link: '', imagem: null },
    { link: '', imagem: null },
    { link: '', imagem: null },
    { link: '', imagem: null },
    { link: '', imagem: null }
  ]
};
