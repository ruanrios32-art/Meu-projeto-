/* João e Maria – Decoração de Festas · interface
   Os dados ficam em conteudo.js; este arquivo só monta e controla a página. */
(function () {
  'use strict';

  var D = window.JM || {};
  var C = D.config || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var preview = !!C.modoPrevia;

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function validUrl(u) { return /^https?:\/\/[^\s]+\.[^\s]+/i.test(u || ''); }
  function scrollBehavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }

  /* ---------- Imagens ---------- */
  function srcOf(img, largest) {
    if (img.src) return img.src;
    var ws = img.larguras || [];
    var w = largest ? ws[ws.length - 1] : ws[Math.min(1, ws.length - 1)];
    return img.base + '-' + w + '.' + (img.ext || 'webp');
  }
  function srcsetOf(img) {
    if (img.srcset) return img.srcset;
    return (img.larguras || []).map(function (w) { return img.base + '-' + w + '.' + (img.ext || 'webp') + ' ' + w + 'w'; }).join(', ');
  }
  function imgTag(img, sizes, extra) {
    if (!img || !(img.src || img.base)) return '<div class="ph">Foto pendente</div>';
    var set = srcsetOf(img);
    return '<img src="' + esc(srcOf(img)) + '"' +
      (set ? ' srcset="' + esc(set) + '" sizes="' + esc(sizes || '100vw') + '"' : '') +
      (img.largura ? ' width="' + img.largura + '" height="' + img.altura + '"' : '') +
      (img.foco ? ' style="object-position:' + esc(img.foco) + '"' : '') +
      ' alt="' + esc((img.ilustrativa ? 'Imagem ilustrativa: ' : '') + (img.alt || '')) + '"' +
      ' loading="lazy" decoding="async"' + (extra || '') + '>';
  }
  function tag(img) { return img && img.ilustrativa ? '<span class="media__tag">Imagem ilustrativa</span>' : ''; }

  /* ---------- Prévia ---------- */
  if (preview) $('[data-preview-bar]').hidden = false;

  /* ---------- WhatsApp: só aparece com número válido ---------- */
  var waNumber = String(C.whatsapp || '').replace(/\D/g, '');
  var hasWhats = waNumber.length >= 10;
  function waLink(msg) { return 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg || C.mensagemWhatsApp || ''); }
  $$('[data-whatsapp]').forEach(function (a) {
    if (hasWhats) { a.href = waLink(); a.hidden = false; } else { a.hidden = true; }
  });
  $('[data-quote-alt]').hidden = !hasWhats;
  $('[data-wa-float]').hidden = !hasWhats;

  /* ---------- Menu ---------- */
  var header = $('[data-header]');
  var toggle = $('[data-nav-toggle]');
  var nav = $('[data-nav]');
  var navLabel = $('[data-nav-label]');
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navLabel.textContent = open ? 'Fechar' : 'Menu';
    nav.classList.toggle('is-open', open);
    updateFloat();
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) {
    if (nav.classList.contains('is-open') && !header.contains(e.target)) setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Depoimentos: só com relatos reais ---------- */
  var testimonials = (D.depoimentos || []).filter(function (t) { return t && t.texto && t.nome; });
  if (testimonials.length) {
    $('[data-testimonials]').innerHTML = testimonials.map(function (t) {
      var who = [t.identificacao, t.evento].filter(Boolean).join(' · ');
      return '<figure class="testimony" data-reveal>' +
        '<blockquote><p>“' + esc(t.texto) + '”</p></blockquote>' +
        '<figcaption><strong>' + esc(t.nome) + '</strong>' + (who ? ' — ' + esc(who) : '') + '</figcaption>' +
      '</figure>';
    }).join('');
    $('[data-testimonials-section]').hidden = false;
    $('[data-nav-depoimentos]').hidden = false;
  }

  /* Seção atual destacada no menu */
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
    }, { rootMargin: '-40% 0px -55% 0px' });
    ['inicio', 'sobre', 'catalogo', 'galeria', 'depoimentos', 'orcamento'].forEach(function (id) {
      var s = document.getElementById(id); if (s && !s.hidden) spy.observe(s);
    });
  }

  /* ---------- Catálogo ---------- */
  var cats = D.categorias || [];
  var catName = {};
  cats.forEach(function (c) { catName[c.id] = c.nome; });
  var items = D.catalogo || [];
  var catGrid = $('[data-catalog-grid]');
  var catFilters = $('[data-catalog-filters]');
  var catStatus = $('[data-catalog-status]');

  /* Distribui os itens em linhas de 2 e 3 peças, sem deixar um item sozinho
     ao fim (com 1 item, ele ocupa a linha inteira). */
  function layout(n) {
    var rows = [], left = n, k = 0;
    if (n <= 3) rows = [n];
    else while (left > 0) { var r = Math.min(k++ % 2 ? 3 : 2, left); rows.push(r); left -= r; }
    if (rows.length > 1 && rows[rows.length - 1] === 1) {
      if (rows[rows.length - 2] === 2) { rows.pop(); rows[rows.length - 1] = 3; }
      else { rows[rows.length - 2] = 2; rows[rows.length - 1] = 2; }
    }
    var out = [], twos = 0;
    rows.forEach(function (r) {
      if (r === 1) out.push({ desk: 12, tab: 2 });
      else if (r === 2) {
        var big = twos++ % 2 === 0;
        out.push({ desk: n === 2 ? 6 : (big ? 7 : 5), tab: 1 }, { desk: n === 2 ? 6 : (big ? 5 : 7), tab: 1 });
      } else out.push({ desk: 4, tab: 2 }, { desk: 4, tab: 1, mid: true }, { desk: 4, tab: 1 });
    });
    return out;
  }

  function renderCatalog(filter) {
    var list = items.filter(function (it) { return filter === 'todas' || it.categoria === filter; });
    var plan = layout(list.length);
    catGrid.innerHTML = list.map(function (it, i) {
      var L = plan[i];
      return '<li class="item" data-desk="' + L.desk + '" data-tab="' + L.tab + '"' + (L.mid ? ' data-mid' : '') +
        ' style="animation-delay:' + Math.min(i, 5) * 50 + 'ms">' +
        '<figure class="media item__media">' +
          imgTag(it.imagem, '(min-width:1024px) 50vw, (min-width:640px) 50vw, 100vw') + tag(it.imagem) +
        '</figure>' +
        '<p class="item__meta"><span>' + esc(catName[it.categoria] || '') + '</span><span>Ref. ' + esc(it.ref) + '</span></p>' +
        '<h3 class="item__name">' + esc(it.nome || ('Decoração ' + it.ref)) + '</h3>' +
        '<button class="item__action" type="button" data-ref="' + esc(it.ref) + '" aria-label="Pedir orçamento com esta referência: ' + esc(it.nome || it.ref) + '">Pedir orçamento com esta referência</button>' +
      '</li>';
    }).join('');
    var label = filter === 'todas' ? 'Todas' : catName[filter];
    catStatus.innerHTML = 'Categoria: <strong>' + esc(label) + '</strong> · ' + list.length + (list.length === 1 ? ' decoração' : ' decorações');
  }
  catFilters.innerHTML = [{ id: 'todas', nome: 'Todas' }].concat(cats).map(function (c, i) {
    return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(c.id) + '">' + esc(c.nome) + '</button>';
  }).join('');
  catFilters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    $$('[data-filter]', catFilters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    renderCatalog(b.getAttribute('data-filter'));
  });
  renderCatalog('todas');
  catGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ref]'); if (!b) return;
    var it = items.filter(function (x) { return x.ref === b.getAttribute('data-ref'); })[0];
    if (it) chooseReference(it);
  });

  /* ---------- Galeria ---------- */
  var gal = D.galeria || [];
  var galGrid = $('[data-gallery-grid]');
  var realWork = gal.some(function (g) { return g.imagem && !g.imagem.ilustrativa; });
  if (!realWork) {
    // O título "Festas que já ganharam vida" só aparece com material de eventos reais.
    $('[data-gallery-title]').textContent = 'Galeria de eventos';
    $('[data-gallery-intro]').textContent = 'Prévia com imagens ilustrativas. As fotos e os vídeos das festas da João e Maria entram aqui.';
  }
  galGrid.innerHTML = gal.map(function (g, i) {
    var isVideo = g.tipo === 'video';
    var sizes = g.formato === 'ampla' ? '(min-width:768px) 66vw, 100vw' : '(min-width:768px) 33vw, 50vw';
    return '<li class="tile tile--' + (g.formato === 'detalhe' ? 'detalhe' : 'ampla') + '">' +
      '<button class="tile__btn media' + (isVideo ? ' tile__btn--video' : '') + '" type="button" data-open="' + i + '"' +
        ' aria-label="' + (isVideo ? 'Assistir vídeo: ' : 'Ampliar foto: ') + esc(g.legenda || '') + '">' +
        imgTag(g.imagem, sizes, ' aria-hidden="true"').replace(/ alt="[^"]*"/, ' alt=""') +
        (isVideo ? '<span class="tile__play"><svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>Ver vídeo</span>' : '') +
        tag(g.imagem) +
      '</button></li>';
  }).join('');

  /* Visualizador de fotos e vídeos */
  var viewer = $('[data-viewer]');
  var stage = $('[data-viewer-stage]');
  var caption = $('[data-viewer-caption]');
  var count = $('[data-viewer-count]');
  var current = 0, opener = null;

  function stopMedia() { var v = $('video', stage); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } }
  function show(i) {
    stopMedia();
    current = (i + gal.length) % gal.length;
    var g = gal[current];
    var img = g.imagem;
    if (g.tipo === 'video' && g.video && g.video.src) {
      // Carregado só ao abrir, com controles e sem reprodução automática.
      stage.innerHTML = '<video controls playsinline preload="metadata"' +
        (img ? ' poster="' + esc(srcOf(img, true)) + '"' : '') + ' src="' + esc(g.video.src) + '"></video>';
    } else if (img && (img.src || img.base)) {
      stage.innerHTML = '<img src="' + esc(srcOf(img, true)) + '" srcset="' + esc(srcsetOf(img)) + '" sizes="100vw" alt="' +
        esc((img.ilustrativa ? 'Imagem ilustrativa: ' : '') + (img.alt || '')) + '">';
    } else {
      stage.innerHTML = '<div class="ph">Material pendente</div>';
    }
    caption.innerHTML = '<strong>' + esc(g.legenda || '') + '</strong>' +
      (img && img.ilustrativa ? ' · ' + (g.tipo === 'video' ? 'Vídeo' : 'Imagem') + ' ilustrativ' + (g.tipo === 'video' ? 'o' : 'a') : '');
    count.textContent = (current + 1) + ' / ' + gal.length;
  }
  galGrid.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    opener = b;
    show(+b.getAttribute('data-open'));
    viewer.showModal();
    $('[data-viewer-close]').focus();
  });
  $('[data-viewer-close]').addEventListener('click', function () { viewer.close(); });
  $('[data-viewer-prev]').addEventListener('click', function () { show(current - 1); });
  $('[data-viewer-next]').addEventListener('click', function () { show(current + 1); });
  viewer.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'VIDEO') return; // setas controlam o vídeo quando ele está em foco
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(current - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(current + 1); }
  });
  viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target === stage) viewer.close(); });
  viewer.addEventListener('close', function () {
    stopMedia(); stage.innerHTML = '';
    if (opener) opener.focus(); // devolve o foco ao item de origem
  });
  var touchX = null;
  stage.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX; touchX = null;
    if (Math.abs(dx) > 60 && !$('video', stage)) show(current + (dx < 0 ? 1 : -1));
  });

  /* ---------- Instagram ---------- */
  var igUser = String(C.instagram || '').replace(/^@/, '').trim();
  var igProfile = igUser ? 'https://www.instagram.com/' + encodeURIComponent(igUser) + '/' : '';
  var posts = (D.instagramPosts || []).filter(function (p) { return p && p.imagem; });
  if ((igProfile || preview) && posts.length) {
    $('[data-insta-section]').hidden = false;
    var profileBtn = $('[data-instagram]');
    if (igProfile) { profileBtn.href = igProfile; profileBtn.hidden = false; profileBtn.textContent = 'Ver @' + igUser + ' no Instagram'; }
    else $('[data-insta-pending]').hidden = false;
    $('[data-insta-grid]').innerHTML = posts.map(function (p) {
      var inner = imgTag(p.imagem, '(min-width:900px) 16vw, 33vw') + tag(p.imagem);
      return validUrl(p.link)
        ? '<li class="insta__item media"><a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + inner + '<span class="sr-only"> (abre a publicação no Instagram)</span></a></li>'
        : '<li class="insta__item media">' + inner + '</li>';
    }).join('');
  }

  /* ---------- Rodapé: só canais com destino válido ---------- */
  function li(href, text, ext) {
    return '<li><a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(text) + '</a></li>';
  }
  function pending(text) { return preview ? '<li class="is-pending">' + esc(text) + '</li>' : ''; }
  var tel = String(C.telefone || '').replace(/[^\d+]/g, '');
  var email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email || '') ? C.email : '';
  var contacts =
    (hasWhats ? li(waLink(), 'WhatsApp', true) : pending('WhatsApp a configurar')) +
    (tel.length >= 10 ? li('tel:' + tel, C.telefone) : pending('Telefone a configurar')) +
    (email ? li('mailto:' + email, email) : pending('E-mail a configurar'));
  var social =
    (igProfile ? li(igProfile, 'Instagram', true) : pending('Instagram a configurar')) +
    (validUrl(C.facebook) ? li(C.facebook, 'Facebook', true) : '') +
    (validUrl(C.tiktok) ? li(C.tiktok, 'TikTok', true) : '');
  $('[data-footer-contacts]').innerHTML = contacts;
  $('[data-footer-social]').innerHTML = social;
  if (!contacts) $('[data-footer-contacts]').parentNode.hidden = true;
  if (!social) $('[data-footer-social]').parentNode.hidden = true;
  var region = $('[data-footer-region]');
  if (C.regiao) region.textContent = C.regiao;
  else if (preview) { region.textContent = 'Região de atendimento a configurar'; region.className = 'is-pending'; }
  else region.parentNode.hidden = true;
  $('[data-year]').textContent = new Date().getFullYear();

  var credits = (D.creditos || []).filter(validUrl);
  if (credits.length) {
    $('[data-credits]').hidden = false;
    $('[data-credits-list]').innerHTML = credits.map(function (u, i) {
      return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">Foto ' + (i + 1) + ' · Unsplash</a></li>';
    }).join('');
  }

  /* ---------- Formulário de orçamento ---------- */
  var form = $('[data-quote-form]');
  var submit = $('[data-submit]');
  var hint = $('[data-form-hint]');
  var status = $('[data-form-status]');
  var refBox = $('[data-ref-box]');
  var refInput = $('[data-ref-input]');
  var refLabel = $('[data-ref-label]');
  var dateInput = $('#f-data');
  var mode = validUrl(C.formEndpoint) ? 'endpoint' : (hasWhats ? 'whatsapp' : 'none');
  var submitLabel = mode === 'whatsapp' ? 'Enviar pelo WhatsApp' : 'Enviar pedido de orçamento';
  submit.textContent = submitLabel;
  if (mode === 'whatsapp') { hint.textContent = 'O WhatsApp vai abrir com a sua mensagem pronta. Para concluir, confirme o envio por lá.'; hint.hidden = false; }
  if (mode === 'none' && preview) { hint.textContent = 'Prévia: o envio do formulário ainda não foi configurado.'; hint.hidden = false; }

  var t = new Date(); t.setMinutes(t.getMinutes() - t.getTimezoneOffset());
  dateInput.min = t.toISOString().slice(0, 10);

  function setStatus(kind, html) {
    status.className = 'form__status' + (kind ? ' form__status--' + kind : '');
    status.innerHTML = html;
    if (html) status.focus({ preventScroll: true });
    if (html) status.scrollIntoView({ block: 'nearest', behavior: scrollBehavior() });
  }

  function chooseReference(it) {
    var label = it.ref + (it.nome ? ' — ' + it.nome : '');
    refInput.value = label;          // o tema digitado pelo visitante não é alterado
    refLabel.textContent = label;
    refBox.hidden = false;
    setStatus('', '');
    document.getElementById('orcamento').scrollIntoView({ behavior: scrollBehavior() });
    var target = $$('input[required]', form).filter(function (i) { return !i.value; })[0] || submit;
    setTimeout(function () { target.focus({ preventScroll: true }); }, reduceMotion.matches ? 0 : 450);
  }
  $('[data-ref-remove]').addEventListener('click', function () {
    refInput.value = ''; refBox.hidden = true; $('#f-nome').focus();
  });

  var rules = {
    nome: function (v) { return v.trim().length >= 2 ? '' : 'Informe o seu nome.'; },
    data: function (v) {
      if (!v) return 'Informe a data do evento.';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(v)) return 'Use uma data válida.';
      return v < dateInput.min ? 'Escolha uma data a partir de hoje.' : '';
    },
    tema: function (v) { return v.trim().length >= 2 ? '' : 'Conte o tema, mesmo que ainda seja uma ideia.'; },
    localizacao: function (v) { return v.trim().length >= 2 ? '' : 'Informe a cidade ou o bairro do evento.'; }
  };
  function check(input) {
    var msg = rules[input.name](input.value);
    var err = document.getElementById(input.getAttribute('aria-describedby'));
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    err.textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { if (input.value) check(input); });
    input.addEventListener('input', function () { if (input.hasAttribute('aria-invalid')) check(input); });
  });

  function fmtDate(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function data() {
    return {
      nome: form.elements.nome.value.trim(),
      data: form.elements.data.value,
      tema: form.elements.tema.value.trim(),
      localizacao: form.elements.localizacao.value.trim(),
      referencia: refInput.value
    };
  }
  function message(d) {
    return 'Olá, João e Maria! Quero pedir um orçamento de decoração.\n\n' +
      'Nome: ' + d.nome + '\nData do evento: ' + fmtDate(d.data) + '\nTema: ' + d.tema +
      '\nLocalização: ' + d.localizacao + (d.referencia ? '\nReferência do catálogo: ' + d.referencia : '');
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).map(function (n) { return form.elements[n]; }).filter(function (i) { return !check(i); });
    if (bad.length) {
      setStatus('error', '<p><strong>Confira ' + (bad.length === 1 ? 'o campo destacado' : 'os ' + bad.length + ' campos destacados') + '.</strong>Suas respostas foram mantidas.</p>');
      bad[0].focus();
      return;
    }
    var d = data();

    if (mode === 'whatsapp') {
      var url = waLink(message(d));
      var w = window.open(url, '_blank');
      if (w) w.opener = null;
      setStatus('', '<p><strong>Falta confirmar no WhatsApp.</strong>Abrimos o WhatsApp com a sua mensagem pronta. Toque em enviar por lá para o pedido chegar até a gente.</p>' +
        '<p>Não abriu? <a href="' + esc(url) + '" target="_blank" rel="noopener">Abrir o WhatsApp</a></p>');
      return;
    }

    if (mode === 'none') {
      setStatus('', '<p><strong>Envio ainda não configurado.</strong>Nada foi enviado nesta prévia. Suas respostas continuam no formulário.</p>');
      return;
    }

    // Serviço de envio: sucesso só depois da confirmação.
    submit.setAttribute('aria-busy', 'true');
    submit.textContent = 'Enviando…';
    setStatus('', '');
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 15000);
    fetch(C.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(d),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      setStatus('success', '<p><strong>Pedido enviado.</strong>Obrigado, ' + esc(d.nome.split(' ')[0]) + '! Recebemos as informações da sua festa.</p>');
      form.reset(); refInput.value = ''; refBox.hidden = true;
    }).catch(function () {
      setStatus('error', '<p><strong>Não foi possível enviar agora.</strong>Suas respostas foram mantidas. Tente novamente em instantes' +
        (hasWhats ? ' ou <a href="' + esc(waLink(message(d))) + '" target="_blank" rel="noopener">envie pelo WhatsApp</a>' : '') + '.</p>');
    }).then(function () {
      if (timer) clearTimeout(timer);
      submit.removeAttribute('aria-busy');
      submit.textContent = submitLabel;
    });
  });

  /* ---------- WhatsApp flutuante fora do formulário e do rodapé ---------- */
  var floatBtn = $('[data-wa-float]');
  var blocking = {};
  function updateFloat() {
    var away = nav.classList.contains('is-open') || Object.keys(blocking).some(function (k) { return blocking[k]; });
    floatBtn.classList.toggle('is-away', away);
  }
  if (hasWhats && 'IntersectionObserver' in window) {
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { blocking[en.target.id || 'footer'] = en.isIntersecting; });
      updateFloat();
    });
    fo.observe(document.getElementById('orcamento'));
    fo.observe($('.site-footer'));
  }

  /* ---------- Entradas de seção ---------- */
  var reveal = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) {
    reveal.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveal.forEach(function (el) { io.observe(el); });
  }
})();
