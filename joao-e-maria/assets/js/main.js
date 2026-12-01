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
  function behavior() { return reduceMotion.matches ? 'auto' : 'smooth'; }

  /* ---------- Imagens ---------- */
  function srcOf(img, largest) {
    if (img.src) return img.src;
    var ws = img.larguras || [];
    var w = largest ? ws[ws.length - 1] : ws[0];
    return img.base + '-' + w + '.' + (img.ext || 'webp');
  }
  function srcsetOf(img) {
    if (img.srcset) return img.srcset;
    return (img.larguras || []).map(function (w) { return img.base + '-' + w + '.' + (img.ext || 'webp') + ' ' + w + 'w'; }).join(', ');
  }
  function altOf(img) { return (img.ilustrativa ? 'Imagem ilustrativa: ' : '') + (img.alt || ''); }
  function imgTag(img, sizes, opts) {
    opts = opts || {};
    if (!img || !(img.src || img.base)) return '<div class="ph">Foto pendente</div>';
    return '<img src="' + esc(srcOf(img)) + '" srcset="' + esc(srcsetOf(img)) + '" sizes="' + esc(sizes || '100vw') + '"' +
      (img.largura ? ' width="' + img.largura + '" height="' + img.altura + '"' : '') +
      (img.foco ? ' style="object-position:' + esc(img.foco) + '"' : '') +
      ' alt="' + (opts.decorative ? '' : esc(altOf(img))) + '"' +
      ' loading="' + (opts.eager ? 'eager' : 'lazy') + '" decoding="async">';
  }
  function tag(img) { return img && img.ilustrativa ? '<span class="media__tag">Imagem ilustrativa</span>' : ''; }

  if (preview) $('[data-preview-bar]').hidden = false;

  /* ---------- WhatsApp: só aparece com número válido ---------- */
  var waNumber = String(C.whatsapp || '').replace(/\D/g, '');
  var hasWhats = waNumber.length >= 12;
  function waLink(msg) { return 'https://wa.me/' + waNumber + '?text=' + encodeURIComponent(msg || C.mensagemWhatsApp || ''); }
  $$('[data-whatsapp]').forEach(function (a) { if (hasWhats) { a.href = waLink(); a.hidden = false; } else a.hidden = true; });
  $('[data-quote-alt]').hidden = !hasWhats;
  $('[data-wa-float]').hidden = !hasWhats;

  /* ---------- Menu ---------- */
  var header = $('[data-header]');
  var toggle = $('[data-nav-toggle]');
  var nav = $('[data-nav]');
  var navLabel = $('[data-nav-label]');
  var floatBtn = $('[data-wa-float]');
  var floatBlock = {};
  function updateFloat() {
    var away = nav.classList.contains('is-open') || Object.keys(floatBlock).some(function (k) { return floatBlock[k]; });
    floatBtn.classList.toggle('is-away', away);
  }
  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    navLabel.textContent = open ? 'Fechar' : 'Menu';
    nav.classList.toggle('is-open', open);
    updateFloat();
  }
  toggle.addEventListener('click', function () { setMenu(toggle.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('click', function (e) { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', function (e) { if (nav.classList.contains('is-open') && !header.contains(e.target)) setMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false); toggle.focus(); } });
  window.matchMedia('(min-width: 1024px)').addEventListener('change', function (m) { if (m.matches) setMenu(false); });

  /* ---------- Serviços ---------- */
  $('[data-services]').innerHTML = (D.servicos || []).map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('');

  /* ---------- Depoimentos: só com relatos reais ---------- */
  var testimonials = (D.depoimentos || []).filter(function (t) { return t && t.texto && t.nome; });
  if (testimonials.length) {
    $('[data-testimonials]').innerHTML = testimonials.map(function (t) {
      var who = [t.identificacao, t.evento].filter(Boolean).join(' · ');
      return '<figure class="testimony" data-reveal><blockquote><p>“' + esc(t.texto) + '”</p></blockquote>' +
        '<figcaption><strong>' + esc(t.nome) + '</strong>' + (who ? ' — ' + esc(who) : '') + '</figcaption></figure>';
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

  /* =====================================================================
     CATÁLOGO EM FORMA DE LIVRO
     ===================================================================== */
  var cats = D.categorias || [];
  var catName = {};
  cats.forEach(function (c) { catName[c.id] = c.nome; });
  var items = D.catalogo || [];
  var book = $('[data-book]');
  var bookInner = $('.book__inner', book);
  var bookPage = $('[data-book-page]');
  var bookFront = $('[data-book-open]');
  var prevBtn = $('[data-book-prev]');
  var nextBtn = $('[data-book-next]');
  var countEl = $('[data-book-count]');
  var thumbs = $('[data-book-thumbs]');
  var indexEl = $('[data-book-index]');
  var catFilters = $('[data-catalog-filters]');
  var catStatus = $('[data-catalog-status]');
  var list = items.slice();
  var cur = 0;
  var flipping = false;
  var wide = window.matchMedia('(min-width: 820px)');

  function pageHtml(it, i) {
    if (!it) return '<div class="page__body"><p class="page__name">Nenhuma decoração nesta categoria ainda.</p></div>';
    return '<figure class="media page__media">' + imgTag(it.imagem, '(min-width:820px) 500px, 90vw', { eager: true }) + tag(it.imagem) + '</figure>' +
      '<div class="page__body">' +
        '<p class="page__meta"><span>' + esc(catName[it.categoria] || '') + '</span><span>Ref. ' + esc(it.ref) + '</span></p>' +
        '<h3 class="page__name">' + esc(it.nome || ('Decoração ' + it.ref)) + '</h3>' +
        '<button class="btn btn--primary" type="button" data-ref="' + esc(it.ref) + '">Pedir orçamento com esta referência</button>' +
      '</div>' +
      '<span class="page__num">' + (i + 1) + '</span>';
  }
  function syncControls() {
    prevBtn.disabled = cur <= 0;
    nextBtn.disabled = cur >= list.length - 1;
    countEl.textContent = list.length ? 'Página ' + (cur + 1) + ' de ' + list.length : '';
    $$('button', thumbs).forEach(function (b, i) { if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
    $$('button', indexEl).forEach(function (b, i) { if (i === cur) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
  }
  function renderBook() {
    bookPage.innerHTML = pageHtml(list[cur], cur);
    syncControls();
  }
  function buildNav() {
    thumbs.innerHTML = list.map(function (it, i) {
      return '<li><button type="button" data-goto="' + i + '" aria-label="' + esc((i + 1) + '. ' + (it.nome || it.ref)) + '">' +
        imgTag(it.imagem, '56px', { decorative: true }) + '</button></li>';
    }).join('');
    indexEl.innerHTML = list.map(function (it, i) {
      return '<li><button type="button" data-goto="' + i + '">' + esc(it.nome || it.ref) + '<em>' + esc(catName[it.categoria] || '') + '</em></button></li>';
    }).join('');
  }
  function openBook() {
    if (book.classList.contains('is-open')) return;
    book.classList.add('is-open');
    bookFront.tabIndex = -1;
    bookFront.setAttribute('aria-hidden', 'true');
  }
  function flipTo(to) {
    if (to < 0 || to >= list.length || to === cur || flipping) return;
    openBook();
    var forward = to > cur;
    var oldHtml = bookPage.innerHTML;
    var newHtml = pageHtml(list[to], to);
    cur = to;
    if (reduceMotion.matches || !bookInner.animate) { bookPage.innerHTML = newHtml; syncControls(); return; }
    flipping = true;
    // A folha vira em duas metades: até ficar de lado mostra a página, depois o verso liso.
    var leaf = document.createElement('div');
    leaf.className = 'leaf';
    var face = '<div class="book__page">' + (forward ? oldHtml : newHtml) + '</div>';
    var paper = '<div class="leaf__paper"></div>';
    leaf.innerHTML = forward ? face : paper;
    bookInner.appendChild(leaf);
    var full = wide.matches;
    var end = full ? -180 : -100;
    var opts = { duration: 380, easing: 'cubic-bezier(.4,.1,.6,.9)', fill: 'forwards' };
    if (forward) bookPage.innerHTML = newHtml;
    syncControls();
    var a = leaf.animate(forward
      ? [{ transform: 'rotateY(0deg)' }, { transform: 'rotateY(-90deg)' }]
      : [{ transform: 'rotateY(' + end + 'deg)', opacity: full ? 1 : 0 }, { transform: 'rotateY(-90deg)', opacity: 1 }], opts);
    a.onfinish = function () {
      leaf.innerHTML = forward ? paper : face;
      var b = leaf.animate(forward
        ? [{ transform: 'rotateY(-90deg)', opacity: 1 }, { transform: 'rotateY(' + end + 'deg)', opacity: full ? 1 : 0 }]
        : [{ transform: 'rotateY(-90deg)' }, { transform: 'rotateY(0deg)' }], opts);
      b.onfinish = function () {
        if (!forward) bookPage.innerHTML = newHtml;
        leaf.remove(); flipping = false;
      };
    };
  }
  function applyFilter(filter) {
    list = items.filter(function (it) { return filter === 'todas' || it.categoria === filter; });
    cur = 0;
    buildNav(); renderBook();
    var label = filter === 'todas' ? 'Todas' : catName[filter];
    catStatus.innerHTML = 'Categoria: <strong>' + esc(label) + '</strong> · ' + list.length + (list.length === 1 ? ' decoração' : ' decorações');
  }
  catFilters.innerHTML = [{ id: 'todas', nome: 'Todas' }].concat(cats).map(function (c, i) {
    return '<button class="chip" type="button" aria-pressed="' + (i === 0) + '" data-filter="' + esc(c.id) + '">' + esc(c.nome) + '</button>';
  }).join('');
  catFilters.addEventListener('click', function (e) {
    var b = e.target.closest('[data-filter]'); if (!b) return;
    $$('[data-filter]', catFilters).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    applyFilter(b.getAttribute('data-filter'));
    openBook();
  });
  applyFilter('todas');

  bookFront.addEventListener('click', openBook);
  prevBtn.addEventListener('click', function () { flipTo(cur - 1); });
  nextBtn.addEventListener('click', function () { flipTo(cur + 1); });
  [thumbs, indexEl].forEach(function (el) {
    el.addEventListener('click', function (e) { var b = e.target.closest('[data-goto]'); if (b) flipTo(+b.getAttribute('data-goto')); });
  });
  book.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight') flipTo(cur + 1);
    if (e.key === 'ArrowLeft') flipTo(cur - 1);
  });
  var swipeX = null;
  book.addEventListener('touchstart', function (e) { swipeX = e.touches[0].clientX; }, { passive: true });
  book.addEventListener('touchend', function (e) {
    if (swipeX === null) return;
    var dx = e.changedTouches[0].clientX - swipeX; swipeX = null;
    if (Math.abs(dx) > 50) flipTo(cur + (dx < 0 ? 1 : -1));
  });
  bookPage.addEventListener('click', function (e) {
    var b = e.target.closest('[data-ref]'); if (!b) return;
    var it = items.filter(function (x) { return x.ref === b.getAttribute('data-ref'); })[0];
    if (it) chooseReference(it);
  });
  // O livro se abre sozinho quando aparece na tela.
  if ('IntersectionObserver' in window) {
    var bookObs = new IntersectionObserver(function (en) {
      if (en[0].isIntersecting) { setTimeout(openBook, reduceMotion.matches ? 0 : 350); bookObs.disconnect(); }
    }, { threshold: 0.45 });
    bookObs.observe(book);
  } else openBook();

  /* =====================================================================
     GALERIA EM RODA GIRATÓRIA
     ===================================================================== */
  var gal = D.galeria || [];
  var realWork = gal.some(function (g) { return g.imagem && !g.imagem.ilustrativa; });
  if (!realWork) {
    // "Festas que já ganharam vida" só com material de eventos reais.
    $('[data-gallery-title]').textContent = 'Galeria de festas';
    $('[data-gallery-intro]').textContent = 'Prévia com imagens ilustrativas. As fotos e os vídeos das festas da João e Maria entram aqui. Toque em uma foto para ampliar.';
  }
  var ring = $('[data-ring]');
  var spin = $('[data-ring-spin]');
  var stage = $('.ring__stage', ring);
  var ringCaption = $('[data-ring-caption]');
  var ringToggle = $('[data-ring-toggle]');
  spin.innerHTML = gal.map(function (g, i) {
    var isVideo = g.tipo === 'video';
    return '<button class="ring__item" type="button" data-open="' + i + '" aria-label="' + (isVideo ? 'Assistir vídeo: ' : 'Ampliar foto: ') + esc(g.legenda || '') + '">' +
      imgTag(g.imagem, '240px', { decorative: true }) +
      (isVideo ? '<span class="ring__play"><svg class="icon" aria-hidden="true"><use href="#i-play"></use></svg>Vídeo</span>' : '') +
      tag(g.imagem) + '</button>';
  }).join('');
  var ringItems = $$('.ring__item', spin);
  var n = ringItems.length;
  var step = 360 / Math.max(n, 1);
  var angle = 0, radius = 0, paused = false, hovering = false, focused = false, visible = false, tween = null, last = 0, frontIdx = -1;

  function layoutRing() {
    var W = stage.clientWidth;
    var w = Math.max(130, Math.min(260, W * 0.24));
    radius = (w / 2) / Math.tan(Math.PI / Math.max(n, 3)) * 1.25 + 8;
    spin.style.setProperty('--w', w + 'px');
    ringItems.forEach(function (el, i) { el.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)'; });
    drawRing();
  }
  function drawRing() {
    spin.style.transform = 'translateZ(' + (-radius) + 'px) rotateX(-6deg) rotateY(' + (-angle) + 'deg)';
    var best = -2, bi = 0;
    ringItems.forEach(function (el, i) {
      var c = Math.cos((i * step - angle) * Math.PI / 180);
      el.style.opacity = (0.28 + 0.72 * Math.pow((c + 1) / 2, 1.4)).toFixed(3);
      el.style.zIndex = Math.round((c + 1) * 50);
      if (c > best) { best = c; bi = i; }
    });
    if (bi !== frontIdx) { frontIdx = bi; ringCaption.textContent = gal[bi] ? gal[bi].legenda : ''; }
  }
  function goToAngle(target) {
    if (reduceMotion.matches) { angle = target; drawRing(); return; }
    tween = { from: angle, to: target, start: performance.now(), dur: 650 };
    if (!running) loop();
  }
  function rotateTo(i) {
    var target = i * step;
    var delta = ((target - angle) % 360 + 540) % 360 - 180; // caminho mais curto
    goToAngle(angle + delta);
  }
  var running = false;
  function shouldSpin() { return !paused && !hovering && !focused && visible && !(viewer && viewer.open) && !reduceMotion.matches; }
  function loop() {
    if (running) return;
    running = true; last = performance.now();
    requestAnimationFrame(function frame(now) {
      var dt = Math.min(64, now - last); last = now;
      if (tween) {
        var t = Math.min(1, (now - tween.start) / tween.dur);
        var e = 1 - Math.pow(1 - t, 3);
        angle = tween.from + (tween.to - tween.from) * e;
        if (t >= 1) tween = null;
        drawRing();
      } else if (shouldSpin()) {
        angle += dt * 0.012; // ~12 graus por segundo
        drawRing();
      }
      if (tween || shouldSpin()) requestAnimationFrame(frame); else running = false;
    });
  }
  function kick() { if (shouldSpin()) loop(); }

  if (reduceMotion.matches || n < 3) {
    ring.classList.add('ring--static');
    $('.ring__controls', ring).hidden = true;
    ringCaption.hidden = true;
  } else {
    layoutRing();
    window.addEventListener('resize', layoutRing);
    ring.addEventListener('pointerenter', function () { hovering = true; });
    ring.addEventListener('pointerleave', function () { hovering = false; kick(); });
    spin.addEventListener('focusin', function (e) {
      focused = true;
      var b = e.target.closest('[data-open]'); if (b) rotateTo(+b.getAttribute('data-open'));
    });
    spin.addEventListener('focusout', function () { focused = false; kick(); });
    $('[data-ring-prev]').addEventListener('click', function () { rotateTo(((frontIdx - 1) + n) % n); });
    $('[data-ring-next]').addEventListener('click', function () { rotateTo((frontIdx + 1) % n); });
    ringToggle.addEventListener('click', function () {
      paused = !paused;
      ringToggle.setAttribute('aria-pressed', String(paused));
      ringToggle.textContent = paused ? 'Girar' : 'Pausar';
      kick();
    });
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { visible = en[0].isIntersecting; kick(); }).observe(ring);
    } else { visible = true; kick(); }
  }

  /* ---------- Visualizador de fotos e vídeos ---------- */
  var viewer = $('[data-viewer]');
  var vStage = $('[data-viewer-stage]');
  var vCaption = $('[data-viewer-caption]');
  var vCount = $('[data-viewer-count]');
  var vCur = 0, opener = null;
  function stopMedia() { var v = $('video', vStage); if (v) { v.pause(); v.removeAttribute('src'); v.load(); } }
  function show(i) {
    stopMedia();
    vCur = (i + gal.length) % gal.length;
    var g = gal[vCur], img = g.imagem;
    if (g.tipo === 'video' && g.video && g.video.src) {
      // Carregado só ao abrir, com controles e sem reprodução automática.
      vStage.innerHTML = '<video controls playsinline preload="metadata"' + (img ? ' poster="' + esc(srcOf(img, true)) + '"' : '') + ' src="' + esc(g.video.src) + '"></video>';
    } else if (img && (img.src || img.base)) {
      vStage.innerHTML = '<img src="' + esc(srcOf(img, true)) + '" srcset="' + esc(srcsetOf(img)) + '" sizes="100vw" alt="' + esc(altOf(img)) + '">';
    } else vStage.innerHTML = '<div class="ph">Material pendente</div>';
    vCaption.innerHTML = '<strong>' + esc(g.legenda || '') + '</strong>' + (img && img.ilustrativa ? ' · ' + (g.tipo === 'video' ? 'vídeo ilustrativo' : 'imagem ilustrativa') : '');
    vCount.textContent = (vCur + 1) + ' / ' + gal.length;
  }
  spin.addEventListener('click', function (e) {
    var b = e.target.closest('[data-open]'); if (!b) return;
    opener = b; show(+b.getAttribute('data-open'));
    viewer.showModal(); $('[data-viewer-close]').focus();
  });
  $('[data-viewer-close]').addEventListener('click', function () { viewer.close(); });
  $('[data-viewer-prev]').addEventListener('click', function () { show(vCur - 1); });
  $('[data-viewer-next]').addEventListener('click', function () { show(vCur + 1); });
  viewer.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'VIDEO') return;
    if (e.key === 'ArrowLeft') { e.preventDefault(); show(vCur - 1); }
    if (e.key === 'ArrowRight') { e.preventDefault(); show(vCur + 1); }
  });
  viewer.addEventListener('click', function (e) { if (e.target === viewer || e.target === vStage) viewer.close(); });
  viewer.addEventListener('close', function () { stopMedia(); vStage.innerHTML = ''; if (opener) opener.focus(); kick(); });

  /* ---------- Instagram ---------- */
  var igUser = String(C.instagram || '').replace(/^@/, '').trim();
  var igProfile = igUser ? 'https://www.instagram.com/' + encodeURIComponent(igUser) + '/' : '';
  if (igProfile) {
    $('[data-insta-section]').hidden = false;
    $('[data-insta-handle]').textContent = '@' + igUser;
    var igBtn = $('[data-instagram]'); igBtn.href = igProfile; igBtn.hidden = false;
    $('[data-insta-grid]').innerHTML = (D.instagramPosts || []).filter(function (p) { return p && p.imagem && validUrl(p.link); }).map(function (p) {
      return '<li class="insta__item media"><a href="' + esc(p.link) + '" target="_blank" rel="noopener">' + imgTag(p.imagem, '(min-width:900px) 16vw, 33vw') +
        '<span class="sr-only"> (abre a publicação no Instagram)</span></a></li>';
    }).join('');
  }

  /* ---------- Rodapé: só canais com destino válido ---------- */
  function li(href, text, ext) { return '<li><a href="' + esc(href) + '"' + (ext ? ' target="_blank" rel="noopener"' : '') + '>' + esc(text) + '</a></li>'; }
  function pending(text) { return preview ? '<li class="is-pending">' + esc(text) + '</li>' : ''; }
  var tel = String(C.telefone || '').replace(/[^\d+]/g, '');
  var email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(C.email || '') ? C.email : '';
  var contacts = (hasWhats ? '<li><a href="' + esc(waLink()) + '" target="_blank" rel="noopener"><svg class="icon" aria-hidden="true"><use href="#i-whatsapp"></use></svg><span class="nowrap">' + esc(C.whatsappExibicao || 'WhatsApp') + '</span><span class="sr-only"> (WhatsApp)</span></a></li>' : pending('WhatsApp a configurar')) +
    (tel.length >= 10 ? li('tel:' + tel, C.telefone) : '') + (email ? li('mailto:' + email, email) : '');
  var social = (igProfile ? li(igProfile, '@' + igUser, true) : pending('Instagram a configurar')) +
    (validUrl(C.facebook) ? li(C.facebook, 'Facebook', true) : '') + (validUrl(C.tiktok) ? li(C.tiktok, 'TikTok', true) : '');
  $('[data-footer-contacts]').innerHTML = contacts;
  $('[data-footer-social]').innerHTML = social;
  if (!contacts) $('[data-footer-contacts]').parentNode.hidden = true;
  if (!social) $('[data-footer-social]').parentNode.hidden = true;
  // Temas no rodapé: levam ao livro já filtrado.
  $('[data-footer-themes]').innerHTML = cats.map(function (c) {
    return '<li><a href="#catalogo" data-theme="' + esc(c.id) + '">' + esc(c.nome) + '</a></li>';
  }).join('');
  $('[data-footer-themes]').addEventListener('click', function (e) {
    var a = e.target.closest('[data-theme]'); if (!a) return;
    var chip = $('[data-filter="' + a.getAttribute('data-theme') + '"]', catFilters);
    if (chip) chip.click();
  });
  var region = $('[data-footer-region]');
  if (C.regiao) region.textContent = C.regiao;
  else if (preview) { region.textContent = 'Região de atendimento a configurar'; region.className = 'is-pending'; }
  else region.parentNode.hidden = true;
  $('[data-year]').textContent = new Date().getFullYear();
  var credits = (D.creditos || []).filter(validUrl);
  if (credits.length) {
    $('[data-credits]').hidden = false;
    $('[data-credits-list]').innerHTML = credits.map(function (u, i) { return '<li><a href="' + esc(u) + '" target="_blank" rel="noopener">Foto ' + (i + 1) + ' · Unsplash</a></li>'; }).join('');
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
    if (html) { status.focus({ preventScroll: true }); status.scrollIntoView({ block: 'nearest', behavior: behavior() }); }
  }
  function chooseReference(it) {
    var label = it.ref + (it.nome ? ' — ' + it.nome : '');
    refInput.value = label; refLabel.textContent = label; refBox.hidden = false; // o tema digitado não muda
    setStatus('', '');
    document.getElementById('orcamento').scrollIntoView({ behavior: behavior() });
    var target = $$('input[required]', form).filter(function (i) { return !i.value; })[0] || submit;
    setTimeout(function () { target.focus({ preventScroll: true }); }, reduceMotion.matches ? 0 : 450);
  }
  $('[data-ref-remove]').addEventListener('click', function () { refInput.value = ''; refBox.hidden = true; $('#f-nome').focus(); });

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
    if (msg) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
    document.getElementById(input.getAttribute('aria-describedby')).textContent = msg;
    return !msg;
  }
  Object.keys(rules).forEach(function (name) {
    var input = form.elements[name];
    input.addEventListener('blur', function () { if (input.value) check(input); });
    input.addEventListener('input', function () { if (input.hasAttribute('aria-invalid')) check(input); });
  });
  function fmtDate(iso) { var p = iso.split('-'); return p[2] + '/' + p[1] + '/' + p[0]; }
  function message(d) {
    return 'Olá, João e Maria! Quero pedir um orçamento de decoração.\n\nNome: ' + d.nome + '\nData do evento: ' + fmtDate(d.data) +
      '\nTema: ' + d.tema + '\nLocalização: ' + d.localizacao + (d.referencia ? '\nReferência do catálogo: ' + d.referencia : '');
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = Object.keys(rules).map(function (k) { return form.elements[k]; }).filter(function (i) { return !check(i); });
    if (bad.length) {
      setStatus('error', '<p><strong>Confira ' + (bad.length === 1 ? 'o campo destacado' : 'os ' + bad.length + ' campos destacados') + '.</strong>Suas respostas foram mantidas.</p>');
      bad[0].focus(); return;
    }
    var d = { nome: form.elements.nome.value.trim(), data: form.elements.data.value, tema: form.elements.tema.value.trim(), localizacao: form.elements.localizacao.value.trim(), referencia: refInput.value };
    if (mode === 'whatsapp') {
      var url = waLink(message(d));
      var w = window.open(url, '_blank'); if (w) w.opener = null;
      setStatus('', '<p><strong>Falta confirmar no WhatsApp.</strong>Abrimos o WhatsApp com a sua mensagem pronta. Toque em enviar por lá para o pedido chegar até a gente.</p>' +
        '<p>Não abriu? <a href="' + esc(url) + '" target="_blank" rel="noopener">Abrir o WhatsApp</a></p>');
      return;
    }
    if (mode === 'none') { setStatus('', '<p><strong>Envio ainda não configurado.</strong>Nada foi enviado nesta prévia. Suas respostas continuam no formulário.</p>'); return; }
    submit.setAttribute('aria-busy', 'true'); submit.textContent = 'Enviando…'; setStatus('', '');
    var ctrl = 'AbortController' in window ? new AbortController() : null;
    var timer = ctrl && setTimeout(function () { ctrl.abort(); }, 15000);
    fetch(C.formEndpoint, { method: 'POST', headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' }, body: JSON.stringify(d), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        setStatus('success', '<p><strong>Pedido enviado.</strong>Obrigado, ' + esc(d.nome.split(' ')[0]) + '! Recebemos as informações da sua festa.</p>');
        form.reset(); refInput.value = ''; refBox.hidden = true;
        butterflyBurst(6);
      })
      .catch(function () {
        setStatus('error', '<p><strong>Não foi possível enviar agora.</strong>Suas respostas foram mantidas. Tente novamente em instantes' +
          (hasWhats ? ' ou <a href="' + esc(waLink(message(d))) + '" target="_blank" rel="noopener">envie pelo WhatsApp</a>' : '') + '.</p>');
      })
      .then(function () { if (timer) clearTimeout(timer); submit.removeAttribute('aria-busy'); submit.textContent = submitLabel; });
  });

  /* ---------- WhatsApp flutuante longe do formulário e do rodapé ---------- */
  if (hasWhats && 'IntersectionObserver' in window) {
    var fo = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { floatBlock[en.target.id || 'rodape'] = en.isIntersecting; });
      updateFloat();
    });
    fo.observe(document.getElementById('orcamento'));
    fo.observe($('.book__controls'));
    fo.observe($('.site-footer'));
  }

  /* =====================================================================
     BORBOLETAS — saem voando enquanto a pessoa desce a página
     ===================================================================== */
  var flock = $('[data-butterflies]');
  var colors = [['#BC2618', '#E8574A'], ['#F0A9B8', '#F7C6D0'], ['#F5BE3C', '#FFD66B'], ['#E87FA0', '#F7C6D0'], ['#FF9F43', '#FFD66B']];
  var active = 0;
  function cap() { return window.innerWidth < 700 ? 4 : 10; }
  function butterflyBurst(count) {
    if (reduceMotion.matches || !flock.animate) return;
    if (window.innerWidth < 700) count = Math.min(count, 2);
    for (var k = 0; k < count && active < cap(); k++) setTimeout(spawn, k * 260);
  }
  function spawn() {
    if (active >= cap()) return;
    var vw = window.innerWidth, vh = window.innerHeight;
    var c = colors[Math.floor(Math.random() * colors.length)];
    var el = document.createElement('div');
    el.className = 'butterfly';
    el.innerHTML = '<svg viewBox="0 0 40 32"><g class="wing wing--l"><path fill="' + c[0] + '" d="M19 15C14 3 3 0 2 7c-1 6 7 9 17 9z"/><path fill="' + c[1] + '" d="M19 17C11 17 4 21 7 27c3 5 10 0 12-9z"/></g>' +
      '<g class="wing wing--r"><path fill="' + c[0] + '" d="M21 15C26 3 37 0 38 7c1 6-7 9-17 9z"/><path fill="' + c[1] + '" d="M21 17c8 0 15 4 12 10-3 5-10 0-12-9z"/></g>' +
      '<rect x="19" y="9" width="2" height="15" rx="1" fill="#3B2318"/></svg>';
    flock.appendChild(el); active++;
    var x0 = vw * (0.08 + Math.random() * 0.84), y0 = vh + 40, y1 = -60;
    var amp = 40 + Math.random() * 90, freq = 1 + Math.random() * 1.5, phase = Math.random() * 6.28;
    var scale = 0.75 + Math.random() * 0.6, frames = [];
    for (var i = 0; i <= 10; i++) {
      var p = i / 10, x = x0 + amp * Math.sin(phase + p * 6.28 * freq);
      var tilt = 18 * Math.cos(phase + p * 6.28 * freq);
      frames.push({ transform: 'translate(' + x.toFixed(1) + 'px,' + (y0 + (y1 - y0) * p).toFixed(1) + 'px) rotate(' + tilt.toFixed(1) + 'deg) scale(' + scale.toFixed(2) + ')',
        opacity: p < 0.08 ? p / 0.08 : (p > 0.88 ? (1 - p) / 0.12 : 1) });
    }
    var a = el.animate(frames, { duration: 5200 + Math.random() * 2600, easing: 'linear' });
    a.onfinish = function () { el.remove(); active--; };
  }
  if (!reduceMotion.matches && 'IntersectionObserver' in window) {
    // Algumas borboletas quando cada seção aparece pela primeira vez…
    var seen = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { butterflyBurst(3); seen.unobserve(en.target); } });
    }, { threshold: 0.25 });
    $$('main > section:not([hidden])').slice(1).forEach(function (s) { seen.observe(s); });
    // …e mais uma de vez em quando, conforme a rolagem.
    var lastY = window.scrollY, travelled = 0;
    window.addEventListener('scroll', function () {
      travelled += Math.abs(window.scrollY - lastY); lastY = window.scrollY;
      if (travelled > 900) { travelled = 0; butterflyBurst(1); }
    }, { passive: true });
    setTimeout(function () { butterflyBurst(2); }, 1200);
  }

  /* ---------- Entradas de seção ---------- */
  var reveal = $$('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMotion.matches) reveal.forEach(function (el) { el.classList.add('is-visible'); });
  else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    reveal.forEach(function (el) { io.observe(el); });
  }
})();
