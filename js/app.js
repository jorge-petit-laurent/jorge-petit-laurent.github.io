(function(){
  'use strict';

  var doc = document.documentElement;
  var reduceMotion = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasGsap = typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined';
  var isEn = doc.lang === 'en';

  I18N_EN['bot.hint'] = 'Scroll to continue';
  I18N_EN['bot.cv'] = 'Download CV (PDF)';
  I18N_EN['bot.atlas'] = 'Atlas of the physical and political history of Chile';
  I18N_EN['bot.plate1'] = 'Pl. I';
  I18N_EN['bot.plate2'] = 'Pl. II';
  I18N_EN['bot.s1'] = 'Pl. 58';
  I18N_EN['bot.s2'] = 'Pl. 68';
  I18N_EN['bot.s3'] = 'Pl. 71';

  /* ---------- i18n: Spanish is the HTML, English comes from I18N_EN ---------- */
  var i18nNodes = document.querySelectorAll('[data-i18n]');
  i18nNodes.forEach(function(el){ el.setAttribute('data-es', el.innerHTML); });
  var ariaNodes = document.querySelectorAll('[data-i18n-aria]');
  ariaNodes.forEach(function(el){ el.setAttribute('data-es-aria', el.getAttribute('aria-label') || ''); });

  function applyLang(lang){
    doc.lang = lang;
    i18nNodes.forEach(function(el){
      var k = el.getAttribute('data-i18n');
      el.innerHTML = (lang === 'en' && I18N_EN[k] !== undefined) ? I18N_EN[k] : el.getAttribute('data-es');
    });
    ariaNodes.forEach(function(el){
      var k = el.getAttribute('data-i18n-aria');
      el.setAttribute('aria-label', (lang === 'en' && I18N_EN[k] !== undefined) ? I18N_EN[k] : el.getAttribute('data-es-aria'));
    });
    document.querySelectorAll('[data-cv]').forEach(function(l){ l.href = 'assets/cv/Jorge_Petit-Laurent_CV_' + (lang === 'en' ? 'EN' : 'ES') + '.pdf'; });
    renderArchive();
    renderTrail();
    if (overlay.classList.contains('is-open') && currentId) renderModal(currentId);
  }

  var langToggle = document.getElementById('langToggle');
  langToggle.addEventListener('click', function(){
    isEn = !isEn;
    langToggle.classList.toggle('is-en', isEn);
    langToggle.setAttribute('aria-pressed', isEn ? 'true' : 'false');
    applyLang(isEn ? 'en' : 'es');
    try { localStorage.setItem('jpl-lang', isEn ? 'en' : 'es'); } catch(e){}
    // la URL refleja el idioma, así un enlace copiado abre en el mismo idioma
    try { var u = new URL(location.href); if (isEn) u.searchParams.set('lang', 'en'); else u.searchParams.delete('lang'); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch(e){}
  });

  /* ---------- archive index ---------- */
  var archiveList = document.getElementById('archiveList');
  var activeFilter = 'all';

  function renderArchive(){
    var lang = isEn ? 'en' : 'es';
    archiveList.innerHTML = '';
    ARCHIVE_ORDER.forEach(function(id){
      var d = CARD_DATA[id], c = d[lang];
      var li = document.createElement('li');
      li.className = 'ix';
      li.setAttribute('data-cats', d.cats);
      li.style.setProperty('--c1', d.c1);
      li.style.setProperty('--c2', d.c2);
      li.innerHTML =
        '<button type="button" class="ix-btn" data-open="' + id + '">' +
          '<span class="ix-y mono">' + d.year + '</span>' +
          '<svg class="ix-icon" aria-hidden="true"><use href="#icon-' + d.icon + '"></use></svg>' +
          '<span class="ix-t">' + c.title + '</span>' +
          '<span class="ix-tag">' + c.tag + '</span>' +
        '</button>';
      archiveList.appendChild(li);
    });
    applyArchive();
  }

  /* Show the first ARCH_LIMIT entries of the active filter; the button reveals the rest. */
  var ARCH_LIMIT = 5;
  var archExpanded = false;
  var archiveMore = document.getElementById('archiveMore');

  function applyArchive(){
    var n = 0;
    archiveList.querySelectorAll('.ix').forEach(function(li){
      var match = activeFilter === 'all' || li.getAttribute('data-cats').indexOf(activeFilter) !== -1;
      li.hidden = !match || (!archExpanded && n >= ARCH_LIMIT);
      if (match) { if (!li.hidden) li.style.setProperty('--i', Math.min(n, 14)); n++; }
    });
    if (!archiveMore) return;
    archiveMore.hidden = n <= ARCH_LIMIT;
    archiveMore.setAttribute('aria-expanded', archExpanded ? 'true' : 'false');
    archiveMore.textContent = archExpanded
      ? (isEn ? 'Show less' : 'Ver menos')
      : (isEn ? 'Show all ' + n + ' entries' : 'Ver las ' + n + ' entradas');
    if (window.ScrollTrigger) setTimeout(function(){ ScrollTrigger.refresh(); }, 60);
  }

  if (archiveMore) archiveMore.addEventListener('click', function(){
    archExpanded = !archExpanded;
    applyArchive();
    if (archExpanded) {
      var next = archiveList.querySelectorAll('.ix:not([hidden]) .ix-btn')[ARCH_LIMIT];
      if (next) next.focus({ preventScroll: true });
    } else if (archiveList.getBoundingClientRect().top < 0) {
      document.getElementById('archivo').scrollIntoView({ behavior: 'smooth' });
    }
  });

  document.querySelectorAll('.filter').forEach(function(btn){
    btn.addEventListener('click', function(){
      activeFilter = btn.getAttribute('data-filter');
      document.querySelectorAll('.filter').forEach(function(b){ b.classList.toggle('is-active', b === btn); });
      archExpanded = false;
      applyArchive();
      archiveList.classList.remove('is-refresh'); void archiveList.offsetWidth; archiveList.classList.add('is-refresh');
    });
  });

  /* ---------- the route: an elevation profile of the last five years ---------- */
  var TRAIL = [
    { y:'2021', alt:.05, open:'admission', es:'Ingreso a la UAI', en:'Start at UAI' },
    { y:'2022', alt:.14, open:'tid', es:'Premio TID e intercambio en México', en:'TID award, exchange in Mexico' },
    { y:'2023', alt:.10, open:'docongress', es:'Primer póster, Data Observatory', en:'First poster, Data Observatory' },
    { y:'2024', alt:.24, open:'acciona', es:'Las Campanas y ACCIONA', en:'Las Campanas and ACCIONA' },
    { y:'2024', alt:.30, open:'upenn', es:'Beca Santander, Pensilvania', en:'Santander scholarship, Pennsylvania' },
    { y:'2024', alt:.27, open:'atamostec', es:'Póster y Ruta del Sol', en:'Poster and Ruta del Sol' },
    { y:'2025', alt:.44, open:'thesis', es:'Magíster y fondo FEI', en:'MSc and FEI grant' },
    { y:'2025', alt:.56, open:'sherpas', es:'Sherpas', en:'Sherpas' },
    { y:'2025', alt:.50, open:'conference', es:'SICyR, CEES y beca de tesis', en:'SICyR, CEES and thesis grant' },
    { y:'2026', alt:.66, open:'calabria', es:'Calabria, Italia', en:'Calabria, Italy' },
    { y:'2026', alt:.82, open:'eeeic', es:'Lisboa, EEEIC', en:'Lisbon, EEEIC' },
    { y:'2026', alt:.96, open:'defense', es:'Titulación, paper y Premio A. Ibáñez Boggiano', en:'Graduation, paper and A. Ibáñez Boggiano Award' }
  ];
  var trail = document.getElementById('trail');
  var trailBuilt = false;
  var W = 1200, H = 420, PADX = 56, TOP = 120, BOTTOM = 40;

  function trailPoints(){
    return TRAIL.map(function(p, i){
      return { x: PADX + i * (W - 2 * PADX) / (TRAIL.length - 1), y: H - BOTTOM - p.alt * (H - TOP - BOTTOM) };
    });
  }
  function smoothPath(pts){
    var d = 'M' + pts[0].x + ' ' + pts[0].y;
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      var c1x = p1.x + (p2.x - p0.x) / 6, c1y = p1.y + (p2.y - p0.y) / 6;
      var c2x = p2.x - (p3.x - p1.x) / 6, c2y = p2.y - (p3.y - p1.y) / 6;
      d += ' C' + c1x.toFixed(1) + ' ' + c1y.toFixed(1) + ',' + c2x.toFixed(1) + ' ' + c2y.toFixed(1) + ',' + p2.x.toFixed(1) + ' ' + p2.y.toFixed(1);
    }
    return d;
  }

  var STOPS = [[92,168,133],[237,176,72],[219,36,66]];
  function bloom(t){
    var k = t < 0.5 ? 0 : 1, f = t < 0.5 ? t * 2 : (t - 0.5) * 2, a = STOPS[k], b = STOPS[k + 1];
    return 'rgb(' + a.map(function(v, j){ return Math.round(v + (b[j] - v) * f); }).join(',') + ')';
  }
  function renderTrail(){
    var lang = isEn ? 'en' : 'es';
    var pts = trailPoints();
    var d = smoothPath(pts);
    var area = d + ' L' + pts[pts.length - 1].x + ' ' + (H - BOTTOM + 14) + ' L' + pts[0].x + ' ' + (H - BOTTOM + 14) + ' Z';
    var marks = '';
    for (var g = 0; g < 6; g++) {
      var gy = H - BOTTOM - g * (H - TOP - BOTTOM) / 5;
      marks += '<line x1="0" x2="' + W + '" y1="' + gy + '" y2="' + gy + '" class="trail-grid' + (g % 5 === 0 ? ' major' : '') + '"/>';
    }
    var dots = TRAIL.map(function(p, i){
      var pt = pts[i];
      return '<button type="button" class="wp" data-open="' + p.open + '" style="--fc:' + bloom(i / (TRAIL.length - 1)) + ';left:' + (pt.x / W * 100).toFixed(2) + '%;top:' + (pt.y / H * 100).toFixed(2) + '%">' +
        '<span class="wp-dot"></span><span class="wp-label"><span class="wp-y mono">' + p.y + '</span>' + p[lang] + '</span></button>';
    }).join('');
    var list = TRAIL.map(function(p, i){
      return '<li style="--fc:' + bloom(i / (TRAIL.length - 1)) + '"><button type="button" data-open="' + p.open + '"><span class="mono">' + p.y + '</span> ' + p[lang] + '</button></li>';
    }).join('');

    trail.innerHTML =
      '<svg class="trail-svg" viewBox="0 0 ' + W + ' ' + H + '" aria-hidden="true"><defs><linearGradient id="tg" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="' + W + '" y2="0"><stop offset="0" stop-color="#5CA885"/><stop offset=".5" stop-color="#EDB048"/><stop offset="1" stop-color="#DB2442"/></linearGradient></defs>' +
        marks + '<clipPath id="tc"><rect id="tcr" x="0" y="0" width="0" height="' + H + '"/></clipPath><path class="trail-area" clip-path="url(#tc)" d="' + area + '"/><path class="trail-line-bg" d="' + d + '"/><path class="trail-line" id="trailLine" d="' + d + '"/></svg>' +
      '<div class="wps">' + dots + '</div>' +
      '<ol class="trail-list">' + list + '</ol>';

    var line = document.getElementById('trailLine');
    var len = line.getTotalLength();
    line.style.strokeDasharray = len;
    var wps = trail.querySelectorAll('.wp');
    var clipR = document.getElementById('tcr');
    if (!hasGsap || reduceMotion) {
      line.style.strokeDashoffset = 0; clipR.setAttribute('width', W);
      wps.forEach(function(w){ w.classList.add('is-on'); });
      trail.classList.add('is-drawn');
      return;
    }
    line.style.strokeDashoffset = trailBuilt ? 0 : len;
    if (trailBuilt) { wps.forEach(function(w){ w.classList.add('is-on'); }); clipR.setAttribute('width', W); trail.classList.add('is-drawn'); return; }
    trailBuilt = true;
    ScrollTrigger.create({
      trigger: trail, start: 'top 78%', end: 'bottom 55%', scrub: 0.6,
      onUpdate: function(self){
        var l = document.getElementById('trailLine');
        l.style.strokeDashoffset = len * (1 - self.progress);
        document.getElementById('tcr').setAttribute('width', W * self.progress);
        trail.querySelectorAll('.wp').forEach(function(w, i){
          w.classList.toggle('is-on', self.progress >= i / (TRAIL.length - 1) - 0.02);
        });
        trail.classList.toggle('is-drawn', self.progress > 0.98);
      }
    });
  }

  /* ---------- láminas interiores (ventanas) ---------- */
  var overlay = document.getElementById('modalOverlay');
  var hoja = document.getElementById('modalHoja');
  var plantas = document.getElementById('modalPlants');
  var panel = document.getElementById('modalPanel');
  var cartela = panel.parentNode;
  var carousel = document.getElementById('modalCarousel');
  var track = document.getElementById('modalCarouselTrack');
  var nav = document.getElementById('modalCarouselNav');
  var prevBtn = document.getElementById('modalCarouselPrev');
  var nextBtn = document.getElementById('modalCarouselNext');
  var dots = document.getElementById('modalCarouselDots');
  var mTag = document.getElementById('modalTag');
  var mTitle = document.getElementById('modalTitle');
  var mFig = document.getElementById('modalFig');
  var mTxt = document.querySelector('.m-txt');
  var mBody = document.getElementById('modalBody');
  var mLinks = document.getElementById('modalLinks');
  var mEmbed = document.getElementById('modalEmbed');
  var mLam = document.getElementById('modalLam'), mAutor = document.getElementById('modalAutor');
  var mClose = document.getElementById('modalClose');
  var fondo = document.querySelectorAll('.skip-link, #bar, #main, #contacto');
  var lastFocus = null, currentId = null, lastRendered = null, slideCount = 0, slide = 0, volviendo = 0;

  // la guirnalda de la apertura también va bajo el título de cada lámina
  (function(){
    var g = document.querySelector('.cart--name .orn');
    if (g) document.querySelector('.m-head').appendChild(g.cloneNode(true)).classList.add('is-in');
  })();

  // tira de fotos: cada una en su proporción; la elegida queda al centro
  function slideIndex(){
    var kids = track.children, x = track.scrollLeft, best = 0, min = Infinity;
    if (!kids.length || x <= 2) return 0;
    if (x >= track.scrollWidth - track.clientWidth - 2) return slideCount - 1;
    for (var i = 0; i < kids.length; i++) { var diff = Math.abs(kids[i].offsetLeft + kids[i].offsetWidth / 2 - x - track.clientWidth / 2); if (diff < min) { min = diff; best = i; } }
    return best;
  }
  function marca(i){ slide = i; Array.prototype.forEach.call(dots.children, function(d, k){ d.classList.toggle('is-active', k === i); }); }
  function goTo(i, smooth){
    if (!slideCount) return;
    var n = ((i % slideCount) + slideCount) % slideCount, k = track.children[n];
    marca(n);
    track.scrollTo({ left: k.offsetLeft - (track.clientWidth - k.offsetWidth) / 2, behavior: smooth === false || reduceMotion ? 'auto' : 'smooth' });
  }
  prevBtn.addEventListener('click', function(){ goTo(slide - 1); });
  nextBtn.addEventListener('click', function(){ goTo(slide + 1); });
  var quieto; track.addEventListener('scroll', function(){ clearTimeout(quieto); quieto = setTimeout(function(){ marca(slideIndex()); }, 110); }, { passive: true });
  // flechas y puntos solo cuando hay fotos fuera de la vista
  function navega(){ nav.hidden = slideCount < 2 || track.scrollWidth <= track.clientWidth + 4; }

  /* número de lámina: el de Gay si hay un ejemplar rotulado; si no, sigue la cuenta de la apertura (I) y el cierre (II) */
  var ROMANAS = Object.keys(CARD_DATA).filter(function(id){ var l = CARD_DATA[id].lam; return !l || !l.planta; });
  function romano(n){
    return [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']].reduce(function(s, r){ while (n >= r[0]) { s += r[1]; n -= r[0]; } return s; }, '');
  }

  // comillas de imprenta en los textos de la lámina
  function imprenta(t){ return (t || '').replace(/(^|[\s(\[])"/g, '$1\u201C').replace(/"/g, '\u201D').replace(/\u201C(\S{1,3}) /g, '\u201C$1\u00A0').replace(/(\w)'/g, '$1\u2019'); }

  function renderModal(id){
    var data = CARD_DATA[id]; if (!data) return;
    var lang = isEn ? 'en' : 'es', c = data[lang], lam = data.lam;
    var photos = data.photos || [];
    var same = id === lastRendered;
    var keep = same ? slide : 0;
    track.innerHTML = ''; dots.innerHTML = ''; slideCount = photos.length;
    photos.forEach(function(src, i){
      var img = document.createElement('img');
      var m = PHOTO_SIZE[src.split('/').pop()]; if (m) img.style.setProperty('--r', (m[0] / m[1]).toFixed(4));
      img.src = src; img.alt = c.title + (photos.length > 1 ? ' (' + (i + 1) + '/' + photos.length + ')' : ''); img.decoding = 'async';
      if (i) img.loading = 'lazy';
      track.appendChild(img);
      if (photos.length > 1) {
        var dot = document.createElement('button');
        dot.type = 'button'; dot.className = 'modal-carousel-dot' + (i === 0 ? ' is-active' : '');
        dot.setAttribute('aria-label', (isEn ? 'Photo ' : 'Foto ') + (i + 1));
        dot.addEventListener('click', function(){ goTo(i); });
        dots.appendChild(dot);
      }
    });
    carousel.hidden = !photos.length;

    mTag.textContent = imprenta(c.tag); mTitle.textContent = imprenta(c.title);
    mBody.innerHTML = '';
    imprenta(c.body).split('\n\n').forEach(function(t){
      if (!t) return;
      var p = document.createElement('p'), k = /^([^:.,\u201C]{4,32}): /.exec(t);
      if (k) { var b = document.createElement('b'); b.textContent = k[1] + '.'; p.appendChild(b); p.appendChild(document.createTextNode(' ' + t.slice(k[0].length).replace(/^./, function(x){ return x.toUpperCase(); }))); }
      else p.textContent = t;
      mBody.appendChild(p);
    });
    mLinks.innerHTML = '';
    (c.links || []).forEach(function(l){
      var a = document.createElement('a');
      a.href = l.url; a.target = '_blank'; a.rel = 'noopener noreferrer'; a.textContent = imprenta(l.label);
      mLinks.appendChild(a);
    });
    if (data.embed_html) { mEmbed.innerHTML = data.embed_html; mEmbed.hidden = false; }
    else { mEmbed.innerHTML = ''; mEmbed.hidden = true; }

    var texto = !!(c.body || (c.links || []).length), ej = !!lam && !!lam.planta, tira = ej && photos.length > 2, foto = !lam && photos.length > 0;
    hoja.classList.toggle('hoja--ej', !!lam); hoja.classList.toggle('hoja--foto', foto);
    panel.classList.toggle('con-texto', foto || (ej && (texto || photos.length > 0)));
    panel.classList.toggle('con-foto', foto);
    panel.classList.toggle('fotos-al-lado', ej && photos.length > 0 && !tira);
    panel.classList.toggle('en-dos', !!lam && !ej);
    panel.classList.toggle('es-breve', !lam && (c.body || '').length < 480 && (c.body || '').indexOf('\n') < 0);
    // sin ejemplar, las fotos ocupan su lugar, al lado del texto; con ejemplar acompañan al texto o, si son varias, van en una tira de ancho completo
    if (foto) mFig.parentNode.insertBefore(carousel, mFig);
    else if (tira || (lam && !ej)) panel.insertBefore(carousel, mEmbed);
    else mTxt.parentNode.insertBefore(carousel, mTxt);
    mFig.hidden = !lam;
    mFig.innerHTML = '';
    if (lam) Laminas.pinta(mFig, lam, lang, imprenta);
    var pl = lam && lam.planta && Botanico.planta(lam.planta);
    mAutor.innerHTML = { G: 'Claudio Gay<em>, ' + (isEn ? I18N_EN['bot.atlas'] : 'Atlas de la historia física y política de Chile') + '</em>',
      P: 'Eduard Poeppig<em>, Nova genera ac species plantarum</em>', H: 'Joseph D. Hooker<em>, Flora Antarctica</em>' }[Botanico.autor(id)];
    mLam.textContent = (isEn ? 'Pl. ' : 'Lám. ') + (pl ? pl[5] : romano(ROMANAS.indexOf(id) + 3));

    navega(); goTo(keep, false);
    lastRendered = id;
    if (!same) panel.scrollTop = 0;
    sigue();
  }
  // difuminado al pie de la cartela mientras quede texto por leer
  function sigue(){ cartela.classList.toggle('sigue', panel.scrollHeight - panel.scrollTop - panel.clientHeight > 24); }
  panel.addEventListener('scroll', sigue, { passive: true });

  // si con la lámina abierta se giró el teléfono o cambió el ancho, al cerrar se vuelve a la entrada de donde salió
  var origen = null, partida = { y: 0, ancho: 0, cambio: false };
  function vuelve(id){
    if (!partida.cambio) return;
    if (window.innerWidth === partida.ancho) { window.scrollTo({ top: partida.y, behavior: 'instant' }); return; }
    var o = [origen].concat(Array.prototype.slice.call(document.querySelectorAll('[data-open="' + id + '"]')))
      .filter(function(n){ return n && n.getClientRects().length; })[0];
    if (o) o.scrollIntoView({ block: 'center', behavior: 'instant' });
  }

  var limpia, ultima;
  function openModal(id, conAdelante, desde){
    if (!CARD_DATA[id]) return;
    var abierta = overlay.classList.contains('is-open');
    clearTimeout(limpia);
    currentId = id;
    if (!abierta) { lastFocus = document.activeElement; partida = { y: window.scrollY, ancho: window.innerWidth, cambio: false }; }
    if (desde) origen = desde;
    renderModal(id);
    overlay.inert = false; overlay.classList.add('is-open');
    doc.classList.add('modal-open');
    if (window.lenis) window.lenis.stop();
    fondo.forEach(function(n){ n.inert = true; });
    Botanico.orla(plantas, id, true);
    if (CARD_DATA[id].lam) Laminas.acomoda(true);
    navega(); sigue(); ultima = medida();
    panel.focus({ preventScroll: true });                     // así las flechas y la barra espaciadora desplazan el texto
    // el botón atrás del navegador (o del teléfono) cierra la lámina en vez de salir de la página;
    // el desplazamiento queda en manos de la página, para no saltar si entretanto se giró el teléfono
    if (!abierta && conAdelante !== true) try { history.scrollRestoration = 'manual'; history.pushState({ lamina: id }, ''); } catch(e){}
  }
  function closeModal(desdeAtras){
    if (!overlay.classList.contains('is-open')) return;
    overlay.classList.remove('is-open'); overlay.inert = true;
    doc.classList.remove('modal-open');
    fondo.forEach(function(n){ n.inert = false; });
    vuelve(currentId);
    if (window.lenis) window.lenis.start();
    currentId = null; lastRendered = null;
    mEmbed.innerHTML = '';
    limpia = setTimeout(function(){ plantas.textContent = mFig.textContent = ''; }, 450);   // sin plantas moviéndose detrás de la página
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    if (desdeAtras !== true && history.state && history.state.lamina) { volviendo++; history.back(); }
  }
  window.addEventListener('popstate', function(e){
    var va = e.state && e.state.lamina;
    if (volviendo) volviendo--;
    else if (va && CARD_DATA[va]) { openModal(va, true); return; }   // botón adelante
    else closeModal(true);
    try { history.scrollRestoration = 'auto'; } catch(x){}
  });
  if (history.state && history.state.lamina) history.replaceState(null, '');
  document.addEventListener('click', function(e){
    var t = e.target.closest('[data-open]');
    if (t) { e.preventDefault(); openModal(t.getAttribute('data-open'), false, t); }
  });
  mClose.addEventListener('click', closeModal);
  overlay.addEventListener('click', function(e){ if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function(e){
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') { closeModal(); return; }
    if (!nav.hidden && !carousel.hidden && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { goTo(slide + (e.key === 'ArrowRight' ? 1 : -1)); return; }
    if (e.key === 'Tab') {
      var f = Array.prototype.slice.call(hoja.querySelectorAll('a[href], button, iframe')).filter(function(el){ return el.offsetParent !== null; });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1], ahora = document.activeElement;
      if (e.shiftKey && (ahora === first || ahora === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && ahora === last) { e.preventDefault(); first.focus(); }
    }
  });
  // al girar el teléfono o cambiar el ancho se vuelve a acomodar; si solo aparece o desaparece la barra del navegador, no
  function medida(){ return window.innerWidth + '|' + getComputedStyle(hoja).maxHeight; }
  var rm; window.addEventListener('resize', function(){
    if (!currentId) return;
    if (window.innerWidth !== partida.ancho) partida.cambio = true;
    clearTimeout(rm); rm = setTimeout(function(){
      if (!currentId || medida() === ultima) return;
      ultima = medida();
      if (CARD_DATA[currentId].lam) Laminas.acomoda();
      Botanico.orla(plantas, currentId); navega(); sigue();
    }, 180);
  });

  /* ---------- inline expanders (extended abstract, thesis details) ---------- */
  document.querySelectorAll('[data-toggle]').forEach(function(btn){
    btn.addEventListener('click', function(){
      var panel = document.getElementById(btn.getAttribute('data-toggle'));
      var open = panel.hidden;
      panel.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (window.ScrollTrigger) setTimeout(function(){ ScrollTrigger.refresh(); }, 60);
    });
  });

  /* ---------- initial render ---------- */
  if (isEn) { langToggle.classList.add('is-en'); langToggle.setAttribute('aria-pressed', 'true'); }
  applyLang(isEn ? 'en' : 'es');
  doc.classList.remove('i18n-wait');

  /* ---------- header state + progress ---------- */
  var bar = document.getElementById('bar');
  var progress = document.getElementById('barProgress');
  function onScroll(){
    var y = window.scrollY || doc.scrollTop;
    bar.classList.add('is-stuck');
    var max = doc.scrollHeight - window.innerHeight;
    progress.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, y / max) : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();


  /* ---------- motion: smooth scroll + botanical curtains ---------- */
  if (hasGsap && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    if (typeof Lenis !== 'undefined' && matchMedia('(hover: hover) and (pointer: fine)').matches) {
      var lenis = new Lenis({ lerp: 0.12, wheelMultiplier: 0.9 });
      window.lenis = lenis;
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add(function(t){ lenis.raf(t * 1000); });
      gsap.ticker.lagSmoothing(0);
      document.querySelectorAll('a[href^="#"]').forEach(function(a){
        a.addEventListener('click', function(e){
          var id = a.getAttribute('href');
          var target = id.length > 1 ? document.querySelector(id) : null;
          if (id === '#top') { e.preventDefault(); lenis.scrollTo(0); }
          else if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: id === '#contacto' ? 0 : -60 }); history.replaceState(null, '', id); }
        });
      });
    }
  } else {
    document.querySelectorAll('a[href^="#"]').forEach(function(a){
      a.addEventListener('click', function(e){
        var id = a.getAttribute('href'), target = id.length > 1 ? document.querySelector(id) : null;
        if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'auto' }); }
      });
    });
  }
  if (window.Botanico) Botanico.init();
})();
