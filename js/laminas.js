/* Diagramas de las láminas interiores: ejemplares del Atlas de Claudio Gay con sus partes rotuladas.
   El contenido está en data.js (campo lam de cada ficha); aquí solo se dibuja y se acomoda.
   lam.planta  ejemplar, lam.modo  'lado' (rótulos a la izquierda) | 'ambos' (a los dos lados) | 'arriba' (sobre las flores)
   lam.a       por rótulo: [x, y] de la parte que señala, en fracción de la imagen, y opcional [xm, ym] para teléfono
   lam.largo   alto máximo de la planta en teléfono, en veces el ancho; lam.base  dónde empieza el rótulo de la base en modo 'arriba' */
(function(){
'use strict';
var NS = 'http://www.w3.org/2000/svg', zonas = [];
function f1(v){ return v.toFixed(1); }
var letra = function(t){ return t; };
function el(t, c, txt){ var e = document.createElement(t); if (c) e.className = c; if (txt) e.textContent = letra(txt); return e; }
function lamina(id){ return 'assets/lam/' + id + '-l.webp'; }

function ejemplar(fig, lam, q){
  var P = Botanico.planta(lam.planta), z = el('div', 'fig-z'), im = new Image(), dl = el('dl', 'fig-n'), s = document.createElementNS(NS, 'svg');
  im.className = 'fig-p'; im.alt = q.alt; im.decoding = 'async'; im.draggable = false; im.src = lamina(lam.planta);
  s.setAttribute('class', 'guias'); s.setAttribute('aria-hidden', 'true');
  var notas = q.n.map(function(n, i){
    var d = el('div', 'nota'); d.appendChild(el('dt', '', n[0])); if (n[1]) d.appendChild(el('dd', '', n[1])); if (n[2]) d.lastChild.appendChild(el('span', 'unidad', n[2]));
    dl.appendChild(d); return { el: d, dt: d.firstChild, a: lam.a[i] };
  });
  z.appendChild(im); z.appendChild(dl); z.appendChild(s); fig.appendChild(z);
  zonas.push({ z: z, im: im, s: s, notas: notas, modo: lam.modo, asp: P[1] / P[2], lam: lam });
}

/* reparte rótulos en una columna, cada uno a la altura de la parte que señala, sin que se pisen */
function columna(ns, H, aire){
  ns.sort(function(a, b){ return a.y - b.y; });
  var y = 0;
  ns.forEach(function(n){ n.top = Math.max(n.y, y); y = n.top + n.h + aire; });
  var fin = y - aire, exceso = fin - H;
  for (var i = ns.length - 1; i >= 0 && exceso > 0; i--) {     // si no caben hacia abajo, se corren hacia arriba
    var tope = i ? ns[i - 1].top + ns[i - 1].h + aire : 0, sube = Math.min(exceso, ns[i].top - tope);
    for (var k = i; k < ns.length; k++) ns[k].top -= sube;
    exceso -= sube;
  }
  return ns.length ? ns[ns.length - 1].top + ns[ns.length - 1].h : 0;
}

/* ancho real de un rótulo una vez partido en líneas */
function justo(n){
  var e = n.el.getBoundingClientRect(), k = e.width / n.el.offsetWidth || 1, w = 0;
  [].forEach.call(n.el.children, function(p){ var g = document.createRange(); g.selectNodeContents(p); [].forEach.call(g.getClientRects(), function(r){ w = Math.max(w, r.right - e.left); }); });
  if (w) { n.el.style.maxWidth = 'none'; n.el.style.width = Math.ceil(w / k) + 1 + 'px'; }    // una palabra larga puede pasar el ancho máximo
}

/* alto que queda en la cartela bajo el título del diagrama */
function libre(z){
  var p = z.closest('.modal-panel'), hoja = z.closest('.hoja'), h = getComputedStyle(hoja), q = getComputedStyle(p), y = 0;
  for (var e = z; e && e !== p; e = e.offsetParent) y += e.offsetTop;
  // si la lámina sigue más abajo, el diagrama termina antes del difuminado
  var sigue = [].some.call(p.children, function(k){ return !k.hidden && /modal-carousel|modal-embed/.test(k.className); });
  return parseFloat(h.maxHeight) - parseFloat(h.paddingTop) - parseFloat(h.paddingBottom) - 16 - y - (sigue ? 52 : parseFloat(q.paddingBottom));
}

function coloca(o){
  var W = o.z.clientWidth; if (!W) return;
  var chico = W < 440, modo = o.modo === 'arriba' ? 'arriba' : chico ? 'orla' : (o.modo === 'ambos' && W < 500 ? 'lado' : o.modo);
  var Hp = Math.max(360, Math.min(620, libre(o.z))), wp = Hp * o.asp, xp, yp = 0, H, notas = o.notas, d = '';
  notas.forEach(function(n){ n.el.style.cssText = ''; n.arriba = n.abajo = false; var a = chico && n.a[2] !== undefined ? [n.a[2], n.a[3]] : n.a; n.ax = a[0]; n.ay = a[1]; });

  o.z.classList.toggle('sobre', modo === 'arriba');
  if (modo === 'arriba') {
    // rótulos sobre las flores, cada uno a plomo de la suya; el último, junto a la base
    var base = notas[notas.length - 1], arr = notas.slice(0, -1), sep = chico ? 7 : 22, an = Math.min((W - sep * (arr.length - 1)) / arr.length * (arr[0].el.children[1] ? 1 : 1.2), 206);
    // si juntos no caben a lo ancho, se parten en más líneas hasta que quepan
    for (var v = 0, total = Infinity; v < 8 && total > W; v++, an *= 0.9) {
      total = sep * (arr.length - 1);
      arr.forEach(function(n){ n.el.style.cssText = 'width:max-content;max-width:' + f1(an) + 'px'; justo(n); total += n.el.offsetWidth; });
    }
    var hr = Math.max.apply(null, arr.map(function(n){ return n.el.offsetHeight; })); yp = hr + (chico ? 30 : 40);
    Hp = chico ? 460 : Math.max(330, Hp - yp); wp = Hp * o.asp; if (wp > W * (chico ? 0.9 : 0.8)) { wp = W * (chico ? 0.9 : 0.8); Hp = wp / o.asp; }
    xp = Math.max(0, (W - wp) / 2); H = yp + Hp;
    var x = -sep;
    arr.forEach(function(n){ n.w = n.el.offsetWidth; n.x = Math.max(xp + wp * n.ax - 14, x + sep); x = n.x + n.w; n.arriba = true; });
    for (var i = arr.length - 1, tope = W; i >= 0; i--) { arr[i].x = Math.max(0, Math.min(arr[i].x, tope - arr[i].w)); tope = arr[i].x - sep; }
    arr.forEach(function(n){ n.top = 0; });
    var bx = xp + wp * (o.lam.base || 0.62), abajo = chico || W - bx < 118;                       // si no cabe al lado de la base, va debajo
    base.el.style.cssText = 'width:max-content;max-width:' + f1(abajo ? W * 0.72 : Math.min(230, W - bx)) + 'px';
    if (abajo) { base.x = Math.max(0, Math.min(xp + wp * base.ax - 14, W - base.el.offsetWidth)); base.top = H + 12; base.abajo = true; H += 12 + base.el.offsetHeight; }
    else { base.x = bx; base.top = Math.max(H - base.el.offsetHeight - 4, yp + Hp * 0.875); H = Math.max(H, base.top + base.el.offsetHeight); }
  } else if (modo === 'orla') {
    var vis = W * (notas.length > 6 ? 0.36 : 0.43), x0 = Math.round(vis + 18), aire = notas.length > 6 ? 15 : 22; xp = 0;
    notas.forEach(function(n){ n.el.style.width = (W - x0) + 'px'; n.h = n.el.offsetHeight; n.x = x0; });
    var suma = notas.reduce(function(t, n){ return t + n.h + aire; }, -aire);
    Hp = Math.max(Math.min(suma * 0.95, W * (o.lam.largo || 1.75)), 340); wp = Hp * o.asp;
    if (wp > vis + 12) xp = vis + 12 - wp;                    // las plantas anchas entran desde el borde, como en el telón
    // la planta sube o baja hasta quedar frente a sus rótulos, para que las guías sean cortas y no la crucen
    var pila = 0, dif = 0;
    H = Math.max(suma, Hp);
    notas.slice().sort(function(p, q){ return p.ay - q.ay; }).forEach(function(n){ dif += pila + 14 - n.ay * Hp; pila += n.h + aire; });
    yp = Math.max(0, Math.min(H - Hp, dif / notas.length));
    notas.forEach(function(n){ n.y = yp + n.ay * Hp - 14; });
    H = Math.max(columna(notas.slice(), H, aire), H);
  } else {
    var ambos = modo === 'ambos', hueco = ambos ? (W < 720 ? 24 : 46) : W < 560 ? 44 : 60, col = ambos ? (W - wp) / 2 - hueco : Math.min(W - wp - hueco, 440), min = ambos ? Math.min(190, W * 0.28) : Math.min(244, W * 0.42);
    if (col < min) { col = min; wp = ambos ? W - 2 * (col + hueco) : W - col - hueco; Hp = wp / o.asp; }
    xp = ambos ? (W - wp) / 2 : W - wp;
    var lados = [[], []];
    notas.forEach(function(n){ n.el.style.width = Math.min(col, 330) + 'px'; n.h = n.el.offsetHeight; n.der = ambos && n.ax > 0.5; if (ambos && n.a[4]) n.der = n.a[4] === 'd'; n.y = n.ay * Hp - (ambos ? 14 : 46); lados[n.der ? 1 : 0].push(n); });
    H = Math.max(Hp, columna(lados[0], Hp, 24), columna(lados[1], Hp, 24)); yp = (H - Hp) / 2;
    notas.forEach(function(n){ n.x = n.der ? xp + wp + hueco : ambos ? xp - hueco - n.el.offsetWidth : 0; });
  }
  o.z.style.height = Math.ceil(H) + 'px';
  o.im.style.cssText = 'width:' + f1(wp) + 'px;height:' + f1(Hp) + 'px;left:' + f1(xp) + 'px;top:' + f1(yp) + 'px';
  notas.forEach(function(n){ n.el.style.left = f1(n.x) + 'px'; n.el.style.top = f1(n.top) + 'px'; });

  // guías: del borde del rótulo a la parte que nombra
  var q = o.z.getBoundingClientRect(), esc = q.width / W || 1;
  notas.forEach(function(n){
    var g = document.createRange(); g.selectNodeContents(n.dt);
    var b = n.dt.getBoundingClientRect(), l = (b.left - q.left) / esc, r = ((g.getClientRects()[0] || b).right - q.left) / esc, t = (b.top - q.top) / esc, h = b.height / esc;
    var ax = xp + wp * n.ax, ay = yp + Hp * n.ay, x, y, m;
    if (n.abajo) { x = Math.max(l + 10, Math.min(b.right - q.left - 10, ax)); y = n.top - 3; m = 'V' + f1(y - (y - ay) * 0.3); }
    else if (n.arriba) { r = (b.right - q.left) / esc; x = Math.max(l + 10, Math.min(r - 10, ax)); y = n.top + n.el.offsetHeight + 7; m = 'V' + f1(y + (ay - y) * 0.36); }
    else {
      var der = l > ax; x = der ? l - 9 : r + 9; y = t + Math.min(h / 2, 15);
      var c = x + (ax - x) * (modo === 'orla' ? 0.4 : 0.6); c = der ? Math.max(ax + 8, Math.min(c, n.x - 7)) : Math.min(ax - 8, Math.max(c, n.x + n.el.offsetWidth + 7)); m = 'H' + f1(c);
    }
    d += '<path pathLength="1" d="M' + f1(x) + ' ' + f1(y) + m + 'L' + f1(ax) + ' ' + f1(ay) + '"/><circle cx="' + f1(ax) + '" cy="' + f1(ay) + '" r="3.5"/>';
  });
  o.s.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.ceil(H)); o.s.innerHTML = d;
}

/* la temporada de olas de calor: cada barra es una ola y su largo, los días que dura; una columna por temporada (julio a junio).
   bits: un bit por día, temporada por temporada; ini y fin: tendencia lineal del primer y el último día de calor de cada año */
var MESES = { es: { 38: 'sep', 99: 'nov', 160: 'ene', 219: 'mar', 280: 'may' }, en: { 38: 'Sep', 99: 'Nov', 160: 'Jan', 219: 'Mar', 280: 'May' } };
function serie(fig, D, q, lang){
  var z = el('div', 'serie'), s = document.createElementNS(NS, 'svg'), b = atob(D.bits), cortas = [], largas = [];
  z.setAttribute('role', 'img'); z.setAttribute('aria-label', q.alt); s.setAttribute('aria-hidden', 'true');
  for (var a = 0; a < D.temporadas; a++) for (var d = 0, r = 0; d <= D.dias; d++) {
    var k = a * D.dias + d;
    if (d < D.dias && b.charCodeAt(k >> 3) >> (k & 7) & 1) r++;
    else if (r) { (r < 10 ? cortas : largas).push([a, d - r, r]); r = 0; }
  }
  var notas = q.n.map(function(n, i){ var e = el('div', 'nota' + (i ? ' nota--der' : '')); e.appendChild(el('dt', '', n[0])); e.appendChild(el('dd', '', n[1])); z.appendChild(e); return e; });
  z.appendChild(s); fig.appendChild(z);
  zonas.push({ z: z, coloca: function(){
    var W = z.clientWidth, chico = W < 560, ml = chico ? 35 : 46, mr = chico ? 3 : 8, dx = (W - ml - mr) / D.temporadas, k = chico ? 0.86 : 1.02, cota = 2080 - D.desde;
    var X = function(a){ return ml + dx * (a + 0.5); }, borde = function(p, a){ return p[0] + (p[1] - p[0]) * a / (D.temporadas - 1); };
    var izq = chico ? 0 : ml - 6, der = chico ? W : X(cota) + 6, an = f1((der - izq) / 2 - 8);
    notas[0].style.cssText = 'left:' + izq + 'px;top:0;max-width:' + an + 'px';
    notas[1].style.cssText = 'right:' + f1(W - der) + 'px;top:0;max-width:' + an + 'px';
    var y0 = Math.max(notas[0].offsetHeight, notas[1].offsetHeight) + 10, Y = function(d){ return y0 + d * k; }, yf = Y(D.dias), H = yf + 26;
    z.style.height = Math.ceil(H) + 'px'; s.setAttribute('viewBox', '0 0 ' + W + ' ' + Math.ceil(H));
    // como en un grabado, cada ola se achura con líneas finas: tantas como quepan en el ancho del año
    var nl = Math.max(1, Math.floor(dx / 2.6)), paso = dx / (nl + 0.6), w = f1(nl > 1 ? 1.25 : dx * 0.5), o = '', hoy = new Date().getFullYear() - D.desde;
    var trazo = function(ls, nl){ return ls.map(function(e){ for (var i = 0, r = ''; i < nl; i++) r += 'M' + f1(X(e[0]) + (i - (nl - 1) / 2) * paso) + ' ' + f1(Y(e[1])) + 'v' + f1(e[2] * k - 0.3); return r; }).join(''); };
    var lado = function(p){ return 'M' + f1(X(0)) + ' ' + f1(Y(borde(p, 0))) + 'L' + f1(X(D.temporadas - 1)) + ' ' + f1(Y(borde(p, D.temporadas - 1))); };
    o += '<path class="s-eje" d="M' + ml + ' ' + f1(yf) + 'H' + W + '"/><path class="s-hoy" d="M' + f1(X(hoy)) + ' ' + f1(y0) + 'V' + f1(yf + 5) + '"/>'
      + '<g class="s-olas" stroke-width="' + w + '"><path class="s-corta" d="' + trazo(cortas, nl) + '"/><path class="s-larga" d="' + trazo(largas, nl) + '"/></g>'
      + '<path class="s-borde" d="' + lado(D.ini) + lado(D.fin) + '"/>';
    [[0, notas[0]], [cota, notas[1]]].forEach(function(c){
      var x = X(c[0]) - (c[0] ? 0 : 5), a = Y(borde(D.ini, c[0])), b = Y(borde(D.fin, c[0]));
      o += '<path class="s-halo" d="M' + f1(x) + ' ' + f1(a) + 'V' + f1(b) + '"/><path class="s-cota" d="M' + f1(x) + ' ' + f1(c[1].offsetHeight + 5) + 'V' + f1(b) + '"/><circle cx="' + f1(x) + '" cy="' + f1(a) + '" r="3.5"/><circle cx="' + f1(x) + '" cy="' + f1(b) + '" r="3.5"/>';
    });
    Object.keys(MESES[lang]).forEach(function(d){ o += '<text x="' + (ml - (chico ? 9 : 12)) + '" y="' + f1(Y(+d) + 4) + '" text-anchor="end">' + MESES[lang][d] + '</text>'; });
    (chico ? [1980, 2060, 2100] : [1980, 2000, 2040, 2060, 2080, 2100]).forEach(function(y){ var a = Math.min(y - D.desde, D.temporadas - 1); o += '<text x="' + f1(X(a)) + '" y="' + f1(yf + 19) + '" text-anchor="' + (y === 2100 ? 'end' : a ? 'middle' : 'start') + '">' + y + '</text>'; });
    s.innerHTML = o + '<text class="s-t-hoy" x="' + f1(X(hoy)) + '" y="' + f1(yf + 19) + '" text-anchor="middle">' + letra(q.hoy) + '</text>';
  } });
}

window.Laminas = {
  pinta: function(caja, lam, lang, imprenta){
    letra = imprenta || letra;
    var q = lam[lang], fig = el('figure', 'fig'); zonas = [];
    if (q.t) fig.appendChild(el('h3', 'fig-t', q.t));
    if (q.b) fig.appendChild(el('p', 'fig-b', q.b));
    if (lam.planta) ejemplar(fig, lam, q); else serie(fig, lam.serie, q, lang);
    if (q.f) fig.appendChild(el('p', 'fig-f', q.f));
    caja.appendChild(fig);
    if (caja.clientWidth) Laminas.acomoda();
  },
  acomoda: function(animar){
    zonas.forEach(function(o){ o.coloca ? o.coloca() : coloca(o); });
    zonas.forEach(function(o){ o.z.classList.toggle('crece', !!animar); });
  }
};
if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ Laminas.acomoda(); });
})();
