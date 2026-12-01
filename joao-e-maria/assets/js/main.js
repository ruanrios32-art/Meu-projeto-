/* João e Maria – Decoração de Festas · interações */
(function () {
  'use strict';

  var D = window.JM || {};
  var C = D.config || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- Links de WhatsApp e Instagram ---------- */
  function waLink(msg) {
    var num = (C.whatsapp || '').replace(/\D/g, '');
    return 'https://wa.me/' + num + '?text=' + encodeURIComponent(msg || C.mensagemWhatsApp || '');
  }
  function igLink() {
    var u = (C.instagram || '').replace(/^@/, '');
    return u ? 'https://www.instagram.com/' + u + '/' : 'https://www.instagram.com/';
  }
  $$('[data-whatsapp]').forEach(function (a) { a.href = waLink(); });
  $$('[data-instagram]').forEach(function (a) { a.href = igLink(); });
  if (C.instagram) $$('[data-instagram-handle]').forEach(function (el) { el.textContent = '@' + C.instagram.replace(/^@/, ''); });

  /* ---------- Mídia (imagem otimizada ou espaço pendente) ---------- */
  function media(img, o) {
    o = o || {};
    if (img && img.src) {
      return '<img src="' + esc(img.src) + '"' +
        (img.srcset ? ' srcset="' + esc(img.srcset) + '" sizes="' + esc(o.sizes || '100vw') + '"' : '') +
        ' alt="' + esc(img.alt || '') + '"' +
        (img.largura ? ' width="' + img.largura + '" height="' + img.altura + '"' : '') +
        ' loading="lazy" decoding="async">';
    }
    return '<div class="ph' + (o.cls ? ' ' + o.cls : '') + '" role="img" aria-label="Espaço reservado: ' + esc(o.note || 'foto') + '">' +
      '<span class="ph__badge">' + esc(o.badge || 'Foto pendente') + '</span>' +
      (o.note ? '<span class="ph__note">' + esc(o.note) + '</span>' : '') + '</div>';
  }

  /* ---------- Cabeçalho ---------- */
  var header = $('[data-header]');
  var toggle = $('[data-nav-toggle]');
  var nav = $('[data-nav]');
  var hero = $('.hero');

  function onScroll() {
    var limit = hero ? hero.offsetHeight - 120 : 40;
    header.classList.toggle('is-solid', window.scrollY > Math.max(40, limit));
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.querySelector('.sr-only').textContent = open ? 'Fechar menu' : 'Abrir menu';
    nav.classList.toggle('is-open', open);
    header.classList.toggle('is-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 960px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* Destaque do item de menu da seção atual */
  if ('IntersectionObserver' in window) {
    var links = $$('.nav__list a');
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (l) {
          if (l.getAttribute('href') === '#' + en.target.id) l.setAttribute('aria-current', 'true');
          else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['inicio', 'sobre', 'catalogo', 'galeria', 'depoimentos', 'orcamento'].forEach(function (id) {
      var s = document.getElementById(id); if (s) spy.observe(s);
    });
  }

  /* ---------- Animações de entrada ---------- */
  function observeReveal(root) {
    var els = $$('[data-reveal]:not(.is-visible)', root);
    if (!('IntersectionObserver' in window) || reduceMotion.matches) {
      els.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    els.forEach(function (el) { io.observe(el); });
  }
  /* ---------- Catálogo ---------- */
  var cats = D.categorias || [];
  var catName = {};
  cats.forEach(function (c) { catName[c.id] = c.nome; });
  var catGrid = $('[data-catalog-grid]');
  var catFilters = $('[data-catalog-filters]');
  var catStatus = $('[data-catalog-status]');

  function itemName(it) { return it.nome || ('Decoração ' + it.ref); }

  function renderCatalog(filter) {
    var list = (D.catalogo || []).filter(function (it) { return filter === 'todas' || it.categoria === filter; });
    catGrid.innerHTML = list.map(function (it, i) {
      return '<li><article class="card" style="animation-delay:' + Math.min(i, 6) * 60 + 'ms">' +
        '<div class="card__media">' +
          media(it.imagem, { sizes: '(min-width:1000px) 33vw, (min-width:560px) 50vw, 100vw', note: 'Foto de destaque · vertical 4:5' }) +
          '<span class="card__tag">' + esc(catName[it.categoria] || '') + '</span>' +
        '</div>' +
        '<div class="card__body">' +
          '<span class="card__ref">REF. ' + esc(it.ref) + '</span>' +
          '<h3 class="card__title">' + esc(itemName(it)) + '</h3>' +
          (it.descricao
            ? '<p class="card__desc">' + esc(it.descricao) + '</p>'
            : '<p class="card__desc is-pending-text">Nome e descrição pendentes: tema, estilo e itens inclusos.</p>') +
          '<button class="btn btn--primary" type="button" data-choose="' + esc(it.ref) + '">Quero esta decoração</button>' +
        '</div>' +
      '</article></li>';
    }).join('');
    catStatus.textContent = list.length + (list.length === 1 ? ' decoração exibida' : ' decorações exibidas');
  }

  catFilters.innerHTML = [{ id: 'todas', nome: 'Todas' }].concat(cats).map(function (c, i) {
    return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(c.id) + '">' + esc(c.nome) + '</button>';
  }).join('');
  catFilters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    $$('[data-filter]', catFilters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    renderCatalog(b.dataset.filter);
  });
  renderCatalog('todas');

  catGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-choose]'); if (!b) return;
    var it = (D.catalogo || []).filter(function (x) { return x.ref === b.dataset.choose; })[0];
    if (it) chooseReference(it);
  });

  /* ---------- Galeria ---------- */
  var galGrid = $('[data-gallery-grid]');
  var galFilters = $('[data-gallery-filters]');
  var galStatus = $('[data-gallery-status]');
  var gal = D.galeria || [];
  var photos = []; // índices das fotos navegáveis no lightbox

  function frameLabel(it) { return it.enquadramento === 'detalhe' ? 'Detalhe' : 'Ambiente'; }

  galGrid.innerHTML = gal.map(function (it, i) {
    var cls = 'gallery__item gallery__item--' + (it.enquadramento === 'detalhe' ? 'detalhe' : 'ambiente');
    var caption = (it.evento ? it.evento + ' · ' : '') + frameLabel(it);
    if (it.tipo === 'video') {
      var poster = it.video && it.video.poster;
      return '<li class="' + cls + '" data-kind="video" data-frame="' + it.enquadramento + '">' +
        '<button class="gallery__btn gallery__btn--video" type="button" data-video="' + i + '" aria-label="Reproduzir vídeo' + (it.evento ? ': ' + esc(it.evento) : '') + '">' +
          media(poster, { cls: 'ph--video', badge: 'Vídeo pendente', note: 'Vídeo do evento · MP4 ou link do YouTube' }) +
          '<span class="gallery__play" aria-hidden="true"><svg class="icon"><use href="#i-play"></use></svg></span>' +
        '</button>' +
        '<span class="gallery__label">Vídeo</span>' +
      '</li>';
    }
    photos.push(i);
    return '<li class="' + cls + '" data-kind="foto" data-frame="' + it.enquadramento + '">' +
      '<button class="gallery__btn" type="button" data-photo="' + i + '" aria-label="Ampliar foto: ' + esc(caption) + '">' +
        media(it.imagem, {
          sizes: it.enquadramento === 'detalhe' ? '(min-width:768px) 25vw, 50vw' : '(min-width:768px) 50vw, 100vw',
          note: it.enquadramento === 'detalhe' ? 'Close de detalhe da montagem' : 'Ambiente completo do evento'
        }) +
      '</button>' +
      '<span class="gallery__label">' + esc(frameLabel(it)) + '</span>' +
    '</li>';
  }).join('');

  galFilters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    var f = b.dataset.filter, n = 0;
    $$('[data-filter]', galFilters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    $$('.gallery__item', galGrid).forEach(function (li) {
      var show = f === 'todos' || (f === 'video' ? li.dataset.kind === 'video' : li.dataset.kind === 'foto' && li.dataset.frame === f);
      li.hidden = !show; if (show) n++;
    });
    galStatus.textContent = n + ' itens exibidos';
  });

  /* Vídeo carregado sob demanda */
  galGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-video]'); if (!b) return;
    var v = gal[+b.dataset.video].video;
    var li = b.parentNode;
    if (!v || !(v.src || v.embed)) {
      b.querySelector('.ph__note').textContent = 'Este vídeo será adicionado em breve.';
      return;
    }
    var el;
    if (v.embed) {
      el = document.createElement('iframe');
      el.src = v.embed + (v.embed.indexOf('?') > -1 ? '&' : '?') + 'autoplay=1';
      el.title = 'Vídeo do evento';
      el.allow = 'autoplay; encrypted-media; picture-in-picture';
      el.allowFullscreen = true;
    } else {
      el = document.createElement('video');
      el.src = v.src; el.controls = true; el.playsInline = true; el.autoplay = true;
      if (v.poster && v.poster.src) el.poster = v.poster.src;
    }
    li.replaceChild(el, b);
    var label = li.querySelector('.gallery__label'); if (label) label.remove();
    if (el.focus) el.focus();
  });

  /* Lightbox */
  var lb = $('[data-lightbox]');
  var lbStage = $('[data-lightbox-stage]');
  var lbCap = $('[data-lightbox-caption]');
  var lbPos = 0, lbOpener = null;

  function showPhoto(pos) {
    var visible = photos.filter(function (i) { return !galGrid.children[i].hidden; });
    if (!visible.length) return;
    lbPos = (pos + visible.length) % visible.length;
    var it = gal[visible[lbPos]];
    var img = it.imagem;
    lbStage.innerHTML = img && img.src
      ? '<img src="' + esc(img.src) + '"' + (img.srcset ? ' srcset="' + esc(img.srcset) + '" sizes="100vw"' : '') + ' alt="' + esc(img.alt || '') + '">'
      : media(null, { note: 'A foto ampliada aparecerá aqui' });
    lbCap.textContent = (it.evento ? it.evento + ' · ' : '') + frameLabel(it) + '  —  ' + (lbPos + 1) + ' de ' + visible.length;
    lb._visible = visible;
  }
  galGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-photo]'); if (!b) return;
    lbOpener = b;
    var visible = photos.filter(function (i) { return !galGrid.children[i].hidden; });
    showPhoto(visible.indexOf(+b.dataset.photo));
    if (lb.showModal) lb.showModal(); else lb.setAttribute('open', '');
    document.body.style.overflow = 'hidden';
  });
  function closeLb() { if (lb.open) lb.close(); }
  lb.addEventListener('close', function () { document.body.style.overflow = ''; if (lbOpener) lbOpener.focus(); });
  $('[data-lightbox-close]').addEventListener('click', closeLb);
  $('[data-lightbox-prev]').addEventListener('click', function () { showPhoto(lbPos - 1); });
  $('[data-lightbox-next]').addEventListener('click', function () { showPhoto(lbPos + 1); });
  lb.addEventListener('click', function (e) { if (e.target === lb || e.target === lbStage) closeLb(); });
  lb.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') showPhoto(lbPos - 1);
    if (e.key === 'ArrowRight') showPhoto(lbPos + 1);
  });
  var touchX = null;
  lb.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX == null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) showPhoto(lbPos + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  /* ---------- Depoimentos ---------- */
  $('[data-testimonials]').innerHTML = (D.depoimentos || []).map(function (t) {
    var pending = !t.texto;
    var initial = t.nome ? t.nome.trim().charAt(0).toUpperCase() : '?';
    return '<li class="quote-card' + (pending ? ' quote-card--pending' : '') + '" data-reveal>' +
      '<p class="quote-card__highlight">' + esc(pending ? 'Depoimento pendente' : (t.destaque ? '“' + t.destaque + '”' : '')) + '</p>' +
      '<blockquote class="quote-card__text">' +
        esc(pending ? 'Inserir relato real de cliente, com autorização, destacando o atendimento e o resultado da decoração.' : t.texto) +
      '</blockquote>' +
      '<div class="quote-card__who">' +
        '<span class="quote-card__avatar" aria-hidden="true">' + (t.foto && t.foto.src ? media(t.foto) : esc(initial)) + '</span>' +
        '<div><p class="quote-card__name">' + esc(t.nome || 'Nome do cliente') + '</p>' +
        '<p class="quote-card__event">' + esc(t.evento || 'Tipo de festa · mês/ano') + '</p></div>' +
      '</div>' +
    '</li>';
  }).join('');

  /* ---------- Instagram ---------- */
  $('[data-instagram-grid]').innerHTML = (D.instagramPosts || []).map(function (p, i) {
    var inner = media(p.imagem, { sizes: '(min-width:1100px) 16vw, (min-width:768px) 33vw, 50vw', note: 'Publicação ' + (i + 1) });
    return '<li class="insta__item"><a href="' + esc(p.link || igLink()) + '" target="_blank" rel="noopener" aria-label="Ver publicação ' + (i + 1) + ' no Instagram">' + inner + '</a></li>';
  }).join('');

  /* ---------- Rodapé ---------- */
  function li(href, icon, text, ext) {
    return '<li><a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' +
      (icon ? '<svg class="icon" aria-hidden="true"><use href="#' + icon + '"></use></svg>' : '') + esc(text) + '</a></li>';
  }
  function pendingLi(t) { return '<li class="is-pending-text">' + esc(t) + '</li>'; }

  var contacts = '';
  contacts += C.whatsapp ? li(waLink(), 'i-whatsapp', 'WhatsApp', true) : pendingLi('WhatsApp oficial — pendente');
  if (C.telefone) contacts += li('tel:' + C.telefone.replace(/[^\d+]/g, ''), '', C.telefone);
  contacts += C.email ? li('mailto:' + C.email, '', C.email) : pendingLi('E-mail oficial — pendente');
  $('[data-footer-contacts]').innerHTML = contacts;

  var social = C.instagram ? li(igLink(), 'i-instagram', '@' + C.instagram.replace(/^@/, ''), true) : pendingLi('Instagram oficial — pendente');
  if (C.facebook) social += li(C.facebook, '', 'Facebook', true);
  if (C.tiktok) social += li(C.tiktok, '', 'TikTok', true);
  $('[data-footer-social]').innerHTML = social;

  var region = $('[data-footer-region]');
  region.textContent = C.regiao || 'Região de atendimento — pendente';
  if (!C.regiao) region.className = 'is-pending-text';
  $('[data-year]').textContent = new Date().getFullYear();

  /* ---------- Formulário de orçamento ---------- */
  var form = $('[data-quote-form]');
  var refBox = $('[data-ref-box]');
  var refInput = $('[data-ref-input]');
  var refLabel = $('[data-ref-label]');
  var success = $('[data-success]');
  var submitBtn = $('[data-submit]');
  var note = $('[data-form-note]');
  var dateInput = $('#f-data');

  var today = new Date();
  today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  dateInput.min = today.toISOString().slice(0, 10);

  function chooseReference(it) {
    var label = it.ref + (it.nome ? ' — ' + it.nome : '');
    refInput.value = label;
    refLabel.textContent = label;
    refBox.hidden = false;
    var tema = $('#f-tema');
    if (!tema.value && it.nome) tema.value = it.nome;
    showForm();
    document.getElementById('orcamento').scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    setTimeout(function () { $('#f-nome').focus({ preventScroll: true }); }, reduceMotion.matches ? 0 : 600);
  }
  $('[data-ref-remove]').addEventListener('click', function () {
    refInput.value = ''; refBox.hidden = true; $('#f-nome').focus();
  });

  var rules = {
    nome: function (v) { return v.trim().length >= 2 ? '' : 'Informe seu nome.'; },
    data: function (v) {
      if (!v) return 'Informe a data do evento.';
      return v < dateInput.min ? 'Escolha uma data a partir de hoje.' : '';
    },
    tema: function (v) { return v.trim() ? '' : 'Conte o tema da festa (mesmo que ainda seja uma ideia).'; },
    localizacao: function (v) { return v.trim() ? '' : 'Informe o bairro, a cidade ou o espaço do evento.'; }
  };
  function validate(input) {
    var msg = rules[input.name](input.value);
    var err = document.getElementById(input.getAttribute('aria-describedby'));
    input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    err.textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { if (input.value) validate(input); });
    input.addEventListener('input', function () { if (input.getAttribute('aria-invalid') === 'true') validate(input); });
  });

  function fmtDate(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }

  function buildMessage(d) {
    return 'Olá, João e Maria! Gostaria de um orçamento de decoração.\n\n' +
      '• Nome: ' + d.nome + '\n' +
      '• Data do evento: ' + fmtDate(d.data) + '\n' +
      '• Tema: ' + d.tema + '\n' +
      '• Localização: ' + d.localizacao +
      (d.referencia ? '\n• Decoração do catálogo: ' + d.referencia : '');
  }

  function showSuccess(d, viaWhats) {
    $('[data-success-title]').textContent = viaWhats ? 'Pedido pronto!' : 'Pedido enviado!';
    $('[data-success-text]').textContent = viaWhats
      ? 'Abrimos o WhatsApp com o seu pedido já escrito — é só tocar em enviar. Em seguida, retornamos com uma proposta personalizada.'
      : 'Obrigado, ' + d.nome.split(' ')[0] + '! Recebemos o seu pedido e vamos retornar com uma proposta personalizada.';
    var rows = [['Nome', d.nome], ['Data', fmtDate(d.data)], ['Tema', d.tema], ['Local', d.localizacao]];
    if (d.referencia) rows.push(['Decoração', d.referencia]);
    $('[data-success-summary]').innerHTML = rows.map(function (r) { return '<dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('');
    $('[data-whatsapp]', success).href = waLink(buildMessage(d));
    form.hidden = true;
    success.hidden = false;
    success.focus();
  }
  function showForm() { success.hidden = true; form.hidden = false; }

  $('[data-new-request]').addEventListener('click', function () {
    form.reset(); refInput.value = ''; refBox.hidden = true;
    $$('input', form).forEach(function (i) { i.removeAttribute('aria-invalid'); });
    showForm(); $('#f-nome').focus();
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    note.textContent = '';
    var firstBad = null;
    Object.keys(rules).forEach(function (name) {
      var ok = validate(form.elements[name]);
      if (!ok && !firstBad) firstBad = form.elements[name];
    });
    if (firstBad) { firstBad.focus(); return; }

    var d = {
      nome: form.elements.nome.value.trim(),
      data: form.elements.data.value,
      tema: form.elements.tema.value.trim(),
      localizacao: form.elements.localizacao.value.trim(),
      referencia: refInput.value
    };

    if (!C.formEndpoint) {
      // Envio pelo WhatsApp oficial (padrão)
      var w = window.open(waLink(buildMessage(d)), '_blank', 'noopener');
      showSuccess(d, true);
      if (!w) $('[data-success-text]').textContent += ' Se o WhatsApp não abriu, toque em “Continuar no WhatsApp”.';
      return;
    }

    submitBtn.setAttribute('aria-busy', 'true');
    submitBtn.textContent = 'Enviando…';
    fetch(C.formEndpoint, {
      method: 'POST',
      headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
      body: JSON.stringify(d)
    }).then(function (r) {
      if (!r.ok) throw new Error(r.status);
      showSuccess(d, false);
    }).catch(function () {
      note.textContent = 'Não foi possível enviar agora. Tente novamente ou fale com a gente pelo WhatsApp.';
    }).then(function () {
      submitBtn.removeAttribute('aria-busy');
      submitBtn.textContent = 'Enviar pedido de orçamento';
    });
  });

  observeReveal(document);

  /* Aviso para quem for publicar: lista o que ainda falta */
  var pend = [];
  if (!C.whatsapp) pend.push('WhatsApp oficial');
  if (!C.instagram) pend.push('Instagram oficial');
  if (!C.regiao) pend.push('região de atendimento');
  var nPh = $$('.ph').length;
  if (nPh) pend.push(nPh + ' fotos/vídeos');
  if ((D.depoimentos || []).some(function (t) { return !t.texto; })) pend.push('depoimentos');
  if (pend.length && window.console) console.info('[João e Maria] Conteúdo pendente antes da publicação: ' + pend.join(', ') + '. Edite assets/js/conteudo.js.');
})();
