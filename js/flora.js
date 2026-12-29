/* Telón botánico: láminas de flora chilena que nacen desde el marco, se abren como un telón al bajar y se cierran en el contacto.
   Cada lámina es de un solo autor. Las plantas están en plantas.js y arreglo.js decide dónde va cada una. */
(function(){
'use strict';
var PLANTS = window.PLANTAS, POR = {}; PLANTS.forEach(function(p){ POR[p[0]] = p; });
function lista(s){ return s.split(' ').map(function(id){ return POR[id]; }); }
/* plantas de cada autor, las de flor más vistosa primero y al final las de puro follaje, que rellenan */
var FLORA = {
  G: lista('f40 f42 f16 f13 f01 f15 f34 f45 f18 f23 f00 f22 f25 f19 f28 f24 f17 f37 f26 f20 f33 f14 f29 f31 f46 f47 f41 f12 f44 f21 f11 f30 f43 f48 f02 f03 f05 f07 f06 f08 f04 f09'),
  P: lista('p035 p027 p004 p053 p013 p006 p037 p046 p031 p033 p038 p029 p005 p052 p002 p028 p015 p054 p055 p049 p048 p016 p041 p017 p051 p045 p014 p026 p047 p050 p019 p034 p030 p025 p044 p020 p023')
};
var RAICES = {}; 'p004 p005 p006 p038 p046 p047 p049 p050 p052 p053 p054 p055 p025 f01 f05 f13 f21 f30 f33 f35 f41 f42 h101 h111 h113 h115 h117b h120 h150 h085 h121 p026 p033 p034 p048 p051 p044'.split(' ').forEach(function(id){ RAICES[id] = 1; });
var DETRAS = lista('f05 f19 f43 f21 f47 f20 f33 f02 f06 f48 f30 f32 f49');   // livianas: para el follaje que espera detrás de la cartela
/* las mismas, por lo vistosas que son: 0 de flor grande y colorida, 1 de flor sencilla, 2 helechos y puras hojas */
var GALA = {
  G: ['f12 f40 f42 f16 f13 f01 f15 f34 f45 f18 f23 f41 f00', 'f22 f25 f19 f24 f17 f37 f26 f20 f33 f14 f29 f31 f28 f21 f11 f43 f44 f46 f47 f30', 'f02 f03 f04 f05 f06 f07 f08 f09 f49 f35 f32'],
  P: ['p035 p027 p004 p053 p013 p006 p037 p031 p038 p029 p046 p005', 'p052 p028 p015 p054 p055 p033 p048 p002 p049 p047 p051 p016', 'p041 p017 p045 p014 p026 p025 p030 p019 p050 p020 p034 p044 p023'],
  H: ['h086 h117 h087 h109 h117b h116 h094', 'h085 h113 h120 h096 h101 h099 h115 h111', 'h150 h149 h124 h123 h149b h124b h087b h123b h103 h095 h088']
};
Object.keys(GALA).forEach(function(a){ GALA[a] = GALA[a].map(lista); });
var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
var lowEnd = !fine || (navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 4;
// resolución de las láminas: hasta 2x en escritorio y 1x en táctil; la versión grande pesa el doble y en un teléfono no se nota
var dprCap = Math.min(window.devicePixelRatio || 1, fine ? 2 : 1);
var doc = document.documentElement;
var curtains = [], tip = null, bajadas = {}, segunda = false;

function rng(seed){ return function(){ seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function wrap180(a){ return ((a + 180) % 360 + 360) % 360 - 180; }
function origin(p){ return (p[3] * 100).toFixed(2) + '% ' + (p[4] * 100).toFixed(2) + '%'; }   // base del tallo

function setup(el){
  var c = { el: el, plate: el.querySelector('.plate'), box: el.querySelector('.plants'), mode: el.getAttribute('data-curtain'),
            tl: null, items: [], groups: [], visible: el.getAttribute('data-curtain') === 'open' };
  for (var g = 0; g < 3; g++) { var d = document.createElement('div'); d.className = 'pg pg' + g; c.box.appendChild(d); c.groups.push(d); }
  if (fine && !reduce) {
    c.qx = c.groups.map(function(g){ return gsap.quickTo(g, 'x', { duration: 1.4, ease: 'power3.out' }); });
    c.qy = c.groups.map(function(g){ return gsap.quickTo(g, 'y', { duration: 1.4, ease: 'power3.out' }); });
  }
  escucha(c.box);
  return c;
}
function escucha(box){
  box.addEventListener('pointerover', function(e){ var it = e.target._it; if (!it) return; wiggle(it.gr); showTip(it.p, e); });
  box.addEventListener('pointermove', moveTip, { passive: true });
  box.addEventListener('pointerout', function(e){ if (e.target._it) hideTip(); });
}

/* una planta puesta en su lugar; las primeras del arreglo quedan delante */
function planta(b, k, total){
  var p = b.p, pl = document.createElement('div'), gr = document.createElement('div'), im = new Image(), esc = b.L / Math.max(p[1], p[2]);
  pl.className = 'pl'; gr.className = 'gr'; im.alt = ''; im.decoding = 'async'; im.draggable = false;
  im.style.width = (p[1] * esc).toFixed(1) + 'px';
  im.style.transformOrigin = gr.style.transformOrigin = origin(p);
  pl.style.zIndex = total - k;
  gr.appendChild(im); pl.appendChild(gr);
  var it = { p: p, pl: pl, gr: gr, im: im, L: b.L }; im._it = it;
  return it;
}
/* cada planta brota cuando su lámina terminó de bajar, y de a una: con una red lenta van saliendo a medida que llegan, sin huecos que aparecen de golpe */
var turno = 0;
function brota(it, sube, dura){
  if (reduce) return;
  gsap.set(it.gr, { autoAlpha: 0 });
  var nace = function(){
    if (!it.gr.isConnected) return;
    var ya = performance.now(); turno = Math.max(ya, turno + 16);
    gsap.fromTo(it.gr, { yPercent: sube, scale: 0.55, autoAlpha: 0 }, { yPercent: 0, scale: 1, autoAlpha: 1, duration: dura, delay: (turno - ya) / 1000, ease: 'expo.out', clearProps: 'transform,opacity,visibility' });
  };
  it.im.decode ? it.im.decode().then(nace, nace) : it.im.complete ? nace() : (it.im.onload = it.im.onerror = nace);
}
function pose(b){ var p = b.p, esc = b.L / Math.max(p[1], p[2]); return { x: b.X - p[3] * p[1] * esc, y: b.Y - p[4] * p[2] * esc, rotation: b.gr, scaleX: b.f, transformOrigin: origin(p) }; }

function load(c){
  c.items.forEach(function(it){
    if (it.atras && !segunda) return;                               // lo que espera tras la cartela se baja después de lo que está a la vista
    var big = it.nitida ? '-l' : bajadas[it.p[0]] || '-s';
    if (it.src === big) return;
    if (it.src === '-l') return;      // nunca bajar de resolución
    it.src = big; it.im.src = 'assets/lam/' + it.p[0] + big + '.webp'; if (bajadas[it.p[0]] !== '-l') bajadas[it.p[0]] = big;
  });
}

function wiggle(el){
  if (reduce || el._w) return;
  var s = Math.random() < 0.5 ? -1 : 1;
  el._w = gsap.timeline({ onComplete: function(){ el._w = null; } })
    .to(el, { rotation: s * 3.2, duration: 0.2, ease: 'sine.out' })
    .to(el, { rotation: 0, duration: 1.2, ease: 'elastic.out(1.1, 0.32)' });
}

/* leyenda de lámina que sigue al puntero */
function showTip(p, e){
  if (!fine) return;
  if (!tip) { tip = document.createElement('div'); tip.className = 'lam-tip'; tip.setAttribute('aria-hidden', 'true'); document.body.appendChild(tip); }
  var en = doc.lang === 'en', pl = (en ? 'pl. ' : 'lám. ') + p[5];
  tip.innerHTML = p[7] ? '<em>' + p[7] + '</em><span>' + (p[6] === 'P' ? 'Eduard Poeppig, ' : 'Joseph D. Hooker, ') + pl + '</span>'
    : '<em>' + (p[6] === 'C' ? (en ? 'Cryptogamia' : 'Criptogamia') : (en ? 'Phanerogamia' : 'Fanerogamia')) + ', ' + pl + '</em><span>Claudio Gay</span>';
  tip.classList.add('is-on'); moveTip(e);
}
function moveTip(e){ if (tip && tip.classList.contains('is-on')) tip.style.transform = 'translate3d(' + (e.clientX + 16) + 'px,' + (e.clientY + 18) + 'px,0)'; }
function hideTip(){ if (tip) tip.classList.remove('is-on'); }

function panelTargets(c){ return c.el.querySelectorAll('.panel, .panel .cart, .panel li, .foot-h, .foot-p, .foot-mail, .foot-small'); }

/* las mismas plantas con el telón abierto: cada una retrocede hacia el borde de donde venía hasta esconder el tallo tras el marco, y se inclina hacia la esquina
   más cercana. Se reparten a lo largo del marco para que el borde quede parejo. */
function recogidas(bs, W, H, m, z, R){
  var P = 2 * (W + H), n = bs.length, ts = bs.map(function(b, i){
    var a = b.gr * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), k = Infinity;
    if (ux > 1e-3) k = Math.min(k, b.X / ux); else if (ux < -1e-3) k = Math.min(k, (b.X - W) / ux);
    if (uy > 1e-3) k = Math.min(k, b.Y / uy); else if (uy < -1e-3) k = Math.min(k, (b.Y - H) / uy);
    k = Math.max(0, k);
    var x = Math.max(0, Math.min(W, b.X - ux * k)), y = Math.max(0, Math.min(H, b.Y - uy * k)), l = [y, W - x, H - y, x], s = l.indexOf(Math.min.apply(null, l));
    return { i: i, t: s === 0 ? x : s === 1 ? W + y : s === 2 ? W + H + W - x : 2 * W + H + H - y };
  }).sort(function(p, q){ return p.t - q.t; });
  // papel libre entre el marco y la cartela en cada lado (arriba, derecha, abajo, izquierda): donde hay poco van pocas plantas
  var libre = [z.y0, W - z.x1, H - z.y1, z.x0], lados = [W, H, W, H], pesa = libre.map(function(a){ return Math.max(0.1, Math.min(1.2, a / (m * 0.22))); }), Q = lados.reduce(function(s, l, i){ return s + l * pesa[i]; }, 0);
  function aPeso(t){ for (var i = 0, s = 0; i < 3 && t > lados[i]; i++) { t -= lados[i]; s += lados[i] * pesa[i]; } return s + t * pesa[i]; }
  function aMarco(q){ q = (q % Q + Q) % Q; for (var i = 0, s = 0; i < 3 && q > lados[i] * pesa[i]; i++) { q -= lados[i] * pesa[i]; s += lados[i]; } return s + q / pesa[i]; }
  // cada una toma del marco un tramo proporcional a su ancho: las delgadas se juntan y las anchas se separan
  var suma = 0, anchos = ts.map(function(q){ var b = bs[q.i], a = Math.max(b.L, m * 0.5) * Math.min(1, b.p[1] / b.p[2]) + m * 0.05, medio = suma + a / 2; suma += a; return medio; });
  var corre = ts.reduce(function(s, q, i){ return s + aPeso(q.t) - anchos[i] * Q / suma; }, 0) / n, sale = [];
  ts.forEach(function(q, i){
    var b = bs[q.i], fina = b.p[1] / b.p[2] < 0.62, crece = Math.max(1, Math.min(fina ? 1.9 : 1.45, m * (fina && !b.atras ? 0.8 : 0.6) / b.L)), L = b.L * crece, t = aMarco(aPeso(q.t) * 0.1 + (anchos[i] * Q / suma + corre) * 0.9), x, y, nx = 0, ny = 0, o;
    if (t < W) { x = t; y = 0; ny = 1; } else if (t < W + H) { x = W; y = t - W; nx = -1; } else if (t < 2 * W + H) { x = 2 * W + H - t; y = H; ny = -1; } else { x = 0; y = P - t; nx = 1; }
    o = nx ? (y - H / 2) / (H / 2) : (x - W / 2) / (W / 2);                                    // de -1 a 1 a lo largo del lado
    var d = Math.hypot(W / 2 - x, H / 2 - y) || 1, vx = nx * 0.55 + (W / 2 - x) / d * 0.45, vy = ny * 0.55 + (H / 2 - y) / d * 0.45, v = Math.hypot(vx, vy); vx /= v; vy /= v;
    var ax = nx ? 0 : o, ay = nx ? o : 0, franja = libre[nx ? (nx > 0 ? 3 : 1) : (ny > 0 ? 0 : 2)];
    // lo que asoma se mide desde la punta: así ninguna queda escondida, tampoco en las esquinas
    var asoma = Math.min(Math.max(m * 0.17, Math.min(m * 0.36, franja * 0.9)), L * 0.72) * (0.82 + R() * 0.32), gr = Math.atan2(vx + ax * 0.45, -(vy + ay * 0.45)) * 180 / Math.PI + (R() - 0.5) * 12, a = gr * Math.PI / 180;
    sale[q.i] = { p: b.p, L: b.L, crece: crece, f: b.f, o: o, X: x + vx * asoma - Math.sin(a) * L, Y: y + vy * asoma + Math.cos(a) * L, gr: gr };
  });
  return sale;
}
/* zona que ocupa una cartela dentro del marco, con aire alrededor */
function zona(c, sel, aire){
  var e = c.el.querySelector(sel), w = e.offsetWidth, h = e.offsetHeight, x = 0, y = 0, b = c.box.getBoundingClientRect(), s = c.el.getBoundingClientRect(), n = e;
  for (; n && n !== c.el; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  x -= b.left - s.left; y -= b.top - s.top;
  return { x0: x - aire, y0: y - aire, x1: x + w + aire, y1: y + h + aire };
}
var SUELTAS = ['f41', 'f12', 'f44'];   // ya cruzan el borde de la cartela del nombre: no se repiten en la apertura
function build(c){
  if (c.tl) { c.tl.scrollTrigger && c.tl.scrollTrigger.kill(true); c.tl.kill(); c.tl = null; }
  gsap.set(panelTargets(c), { clearProps: 'all' });
  gsap.set(c.groups, { clearProps: 'scale' });
  if (!reduce) c.el.classList.add('is-live');

  var W = c.box.clientWidth, H = c.box.clientHeight, opening = c.mode === 'open';
  var small = Math.min(innerWidth, innerHeight * 1.2) < 700, m = Math.sqrt(W * H) * 0.72;
  c.groups.forEach(function(g){ g.textContent = ''; }); c.items = [];

  /* cerrado. En la apertura, el follaje a la vista se compone alrededor de la cartela del nombre, y detrás de ella espera el resto, que llena el centro:
     aparece cuando la cartela se va, justo antes de que el telón se abra. El cierre llena toda la lámina. */
  var gay = FLORA.G.filter(function(p){ return SUELTAS.indexOf(p[0]) < 0; }), cerrado, atras = [];
  if (opening) {
    var z = zona(c, '#c-name .cart', -6);
    cerrado = Arreglo({ W: W, H: H, R: rng(8), cart: z, plantas: gay, hondo: [0.04, 0.16], roce: 0.42, minimo: 0.27,
      tandas: small ? [[4, m * 0.66], [5, m * 0.5], [5, m * 0.36]] : [[7, m * 0.55], [10, m * 0.42], [14, m * 0.31]] });
    if (!reduce) {
      var usadas = cerrado.map(function(b){ return b.p; }), libres = function(p){ return usadas.indexOf(p) < 0; }, w = z.x1 - z.x0 - 10, h = z.y1 - z.y0 - 10;
      var otras = (small ? DETRAS : gay).filter(libres); otras = otras.concat((small ? gay : DETRAS).filter(function(p){ return libres(p) && otras.indexOf(p) < 0; }));      // ninguna se repite en la lámina
      atras = Arreglo({ W: w, H: h, R: rng(3), plantas: otras, fuera: 2, hondo: [0], giro: 66, roce: 0.12, minimo: 0.12,
        tandas: small ? [[5, m * 0.52], [5, m * 0.4]] : [[8, m * 0.46], [10, m * 0.36]] });
      atras.forEach(function(b){ b.X += z.x0 + 5; b.Y += z.y0 + 5; b.atras = true; });
    }
  } else cerrado = Arreglo({ W: W, H: H, R: rng(29), plantas: c.el.getAttribute('data-autor') === 'P' ? FLORA.P : gay, raices: RAICES, hondo: [0.06, 0.16], giro: 60, roce: 0.16, minimo: 0.1,
    tandas: small ? [[6, m * 0.8], [6, m * 0.62], [7, m * 0.52, null, 0.22], [5, m * 0.44]] : [[9, m * 0.74], [9, m * 0.58], [10, m * 0.52, null, 0.24], [9, m * 0.46, null, 0.36], [12, m * 0.4]] });

  var R = rng(17), total = cerrado.length, todas = cerrado.concat(atras), abiertas = recogidas(todas, W, H, m, zona(c, opening ? '#c-key .cart' : '#c-contact .cart', 0), R);
  todas.forEach(function(b, k){
    var it = planta(b, b.atras ? total : k, total), cls = b.atras ? 0 : k < total * 0.3 ? 2 : k < total * 0.65 ? 1 : 0, a = abiertas[k], pa = pose(a);
    if (!lowEnd) { it.im.style.setProperty('--sd', (5 + R() * 4).toFixed(2) + 's'); it.im.style.setProperty('--sdl', (-R() * 8).toFixed(2) + 's'); }
    c.groups[cls].appendChild(it.pl); c.items.push(it); it.cls = cls; it.atras = b.atras; it.o = Math.abs(a.o);
    gsap.set(it.pl, pose(b));
    it.nitida = !b.atras && (opening ? b.L * dprCap > 560 : b.L * a.crece * dprCap > 1050);   // la versión grande pesa más del doble: solo donde se nota
    it.to = { x: pa.x, y: pa.y, rotation: b.gr + wrap180(a.gr - b.gr), scaleX: b.f * a.crece, scaleY: a.crece };
  });

  if (c.visible || reduce) load(c);
  if (reduce) { c.items.forEach(function(it){ gsap.set(it.pl, it.to); }); return; }

  /* cada lámina se fija y el follaje se abre a lo largo de todo el tramo fijado, dejando ver la cartela */
  var vh = innerHeight, sc = small ? 0.35 : 0.7;
  var tl = gsap.timeline({ defaults: { ease: 'power2.inOut' }, scrollTrigger: {
    trigger: c.el, start: 'top top', end: '+=' + Math.round((small ? 0.95 : 1.15) * vh),
    pin: true, scrub: sc, anticipatePin: 1, refreshPriority: opening ? 10 : -1 } });

  c.items.forEach(function(it){
    tl.to(it.pl, Object.assign({ duration: 0.62 }, it.to), 0.02 + it.o * 0.22 + it.cls * 0.04);
  });
  // leve empuje de cámara: el follaje del frente se acerca más que el del fondo
  var zoom = [1.03, 1.06, 1.1];
  c.groups.forEach(function(g, k){ tl.fromTo(g, { scale: 1 }, { scale: zoom[k], duration: 0.9, ease: 'power1.inOut' }, 0.02); });

  var q = function(s){ return c.el.querySelectorAll(s); };
  if (opening) {
    tl.to('#c-name', { autoAlpha: 0, y: -26, scale: 0.985, duration: 0.12, ease: 'power1.in' }, 0);
    tl.fromTo('#c-key', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: 'none' }, 0.3);
    tl.fromTo('#c-key .cart', { y: 26, scale: 0.97 }, { y: 0, scale: 1, duration: 0.2, ease: 'power2.out' }, 0.3);
    tl.fromTo(q('#c-key li'), { y: 16, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.14, stagger: 0.04, ease: 'power2.out' }, 0.34);
  } else {
    tl.fromTo('#c-contact', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.1, ease: 'none' }, 0.26);
    tl.fromTo('#c-contact .cart', { y: 30, scale: 0.96 }, { y: 0, scale: 1, duration: 0.2, ease: 'power2.out' }, 0.26);
    tl.fromTo(q('.foot-h, .foot-p, .foot-mail, .foot-links li, .foot-small'), { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.12, stagger: 0.03, ease: 'power2.out' }, 0.31);
  }
  tl.set({}, {}, 1);
  c.tl = tl;
}

/* entrada al cargar: las láminas brotan desde el marco; la cartela con el nombre y la propuesta se ve desde el primer instante */
function intro(c){
  var cart = document.querySelector('#c-name .cart');
  var tl = gsap.timeline({ delay: 0.1 });
  c.items.forEach(function(it){ if (!it.atras) brota(it, 62, 1.6); });
  tl.from(cart.querySelector('.hint'), { autoAlpha: 0, y: 10, duration: 0.8, ease: 'power2.out' }, 0.85);
  tl.add(function(){ var o = cart.querySelector('.orn'); if (o) o.classList.add('is-in'); }, 0.95);
  tl.add(function(){ cart.classList.add('is-grown'); }, 1.05);
}

function splitName(){
  var h = document.querySelector('.hero-name'); if (!h || h.querySelector('.w')) return;
  var txt = h.textContent.trim();
  h.setAttribute('aria-label', txt);
  h.innerHTML = txt.split(' ').map(function(w){ return '<span class="w" aria-hidden="true"><span>' + w + '</span></span>'; }).join(' ');
}

var rt, lastW = 0, lastH = 0;
function all(){ curtains.forEach(build); lastW = innerWidth; lastH = innerHeight; ScrollTrigger.refresh(); }

/* follaje de una ventana: una guirnalda pareja que nace del marco, siempre la misma para cada una. Es de un solo autor, y lo que cambia
   entre ventanas es dónde se juntan las flores grandes (acento, con x e y de 0 a 1) y cuáles son. */
function cerca(x, y, a, b, r){ return Math.max(0, 1 - Math.hypot(x - a, y - b) / r); }
var ACENTO = [
  function(x, y){ return cerca(x, y, 0, 0, 0.7) + cerca(x, y, 1, 1, 0.7); },                   // diagonal
  function(x, y){ return y; },                                                                 // abajo
  function(x, y){ return cerca(x, y, 1, 0, 0.7) + cerca(x, y, 0, 1, 0.7); },                   // la otra diagonal
  function(x){ return 1 - x; },                                                                // izquierda
  function(x, y){ return Math.max(cerca(x, y, 0, 0, 0.45), cerca(x, y, 1, 0, 0.45), cerca(x, y, 0, 1, 0.45), cerca(x, y, 1, 1, 0.45)); },   // cuatro esquinas
  function(x, y){ return 1 - y; },                                                             // arriba
  function(x){ return x; },                                                                    // derecha
  function(x){ return Math.abs(x - 0.5) * 2; }                                                 // dos columnas
];
var VENTANAS = Object.keys(CARD_DATA);
function autor(id){ return (RELEVANCIA[id] || [3, 'G'])[1]; }
/* qué plantas lleva una ventana según la relevancia del logro (a: ancho de la franja que queda entre el marco y la cartela) */
function ramo(id, a, acento){
  var n = VENTANAS.indexOf(id), nivel = (RELEVANCIA[id] || [3])[0], l = CARD_DATA[id].lam;
  var t = GALA[autor(id)].map(function(ps, k){ return ps.map(function(_, i){ return ps[(i + n * 5) % ps.length]; }).filter(function(p){ return !l || p[0] !== l.planta; }); });     // rotan de una ventana a otra
  var mezcla = function(x, y){ var s = []; for (var i = 0; i < Math.max(x.length, y.length); i++) { if (x[i]) s.push(x[i]); if (y[i]) s.push(y[i]); } return s; };
  return nivel === 5 ? [[9, a * 3.3, acento, 0, t[0]], [16, a * 2.5, null, 0, t[0].slice(4).concat(t[1], t[0].slice(0, 4))], [16, a * 1.8, null, 0, t[1]]]
    : nivel === 4 ? [[7, a * 3.1, acento, 0, t[0]], [16, a * 2.4, null, 0, mezcla(t[1], t[0].slice(5))], [18, a * 1.8, null, 0, mezcla(t[2], t[1])]]
    : nivel === 3 ? [[5, a * 3, acento, 0, t[0]], [15, a * 2.5, null, 0, mezcla(t[1], t[2])], [18, a * 1.8, null, 0, mezcla(t[2], t[1])]]
    : nivel === 2 ? [[4, a * 2.7, acento, 0, t[1]], [14, a * 2.7, null, 0, t[2]], [18, a * 1.9, null, 0, t[2]]]
    : [[8, a * 3.1, acento, 0, t[2]], [14, a * 2.4, null, 0, t[2]], [16, a * 1.7, null, 0, t[2]]];
}
function semilla(s){ var h = 7; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) | 0; return h; }
var arreglos = {}, abierta = 0;
/* El contenido va primero: la cartela se abre de inmediato, las láminas empiezan a bajar cuando ya está la foto que se ve, y el follaje se arma
   de a poco, unos milisegundos por cuadro, para que abrir la ventana no se trabe en un teléfono. */
function orla(box, id, animar){
  if (!box._oye) { box._oye = true; escucha(box); }
  box.textContent = '';
  var W = box.clientWidth, H = box.clientHeight, yo = ++abierta; if (!W || !H) return;
  var hoja = box.closest('.hoja'), cart = hoja.querySelector('.m-cart').getBoundingClientRect(), b = box.getBoundingClientRect(), esc = b.width / W || 1;
  var z = { x0: (cart.left - b.left) / esc, y0: (cart.top - b.top) / esc, x1: (cart.right - b.left) / esc, y1: (cart.bottom - b.top) / esc };
  var clave = [id, W, H, Math.round(z.x0), Math.round(z.y0), Math.round(z.y1)].join(), listo = arreglos[clave], nuevas = [], k = 0, g = document.createElement('div');
  var aire = Math.max(34, (z.x0 + Math.min(z.y0, H - z.y1)) / 2), f = ACENTO[VENTANAS.indexOf(id) % ACENTO.length];
  g.className = 'pg'; box.appendChild(g);
  var sigue = function(){ return yo === abierta && g.isConnected && document.documentElement.classList.contains('modal-open'); };
  var paso = listo ? function(){ return k < listo.length ? listo[k] : false; }
    : Arreglo({ W: W, H: H, R: rng(semilla(id)), cart: z, repite: true, raices: RAICES, luce: 3, hondo: [0.12, 0.3, 0.45], giro: 44, roce: 0.3, minimo: 0.2, porPasos: true,
        tandas: ramo(id, aire, function(x, y){ return 0.25 + f(x, y); }) });
  // la foto a la vista, si hay, baja antes que las flores (y si tarda demasiado, no las retiene)
  var foto = hoja.querySelector('.modal-carousel:not([hidden]) img, .fig-p'), puede = !foto || foto.complete, pila = [];
  function suelta(){ if (puede) return; puede = true; pila.forEach(function(p){ p(); }); pila = []; }
  if (!puede) { foto.addEventListener('load', suelta); foto.addEventListener('error', suelta); setTimeout(suelta, 6000); }
  function pone(b){
    var it = planta(b, k++, 99), va = function(){
      if (!sigue()) return;
      it.im.fetchPriority = 'low';
      it.im.src = 'assets/lam/' + b.p[0] + (bajadas[b.p[0]] || (b.L * dprCap > 640 ? '-l' : '-s')) + '.webp';
      if (animar) brota(it, 58, 0.9);
    };
    if (animar && !reduce) gsap.set(it.gr, { autoAlpha: 0 });
    g.appendChild(it.pl); gsap.set(it.pl, pose(b)); nuevas.push(b);
    puede ? va() : pila.push(va);
  }
  function cuadro(){
    if (!sigue()) return;
    for (var t = performance.now(), b; performance.now() - t < 5;) {
      b = paso();
      if (b === false) { arreglos[clave] = nuevas; return; }
      if (b) pone(b);
    }
    requestAnimationFrame(cuadro);
  }
  requestAnimationFrame(function(){ requestAnimationFrame(cuadro); });        // primero se pinta la cartela
}

window.Botanico = {
  orla: orla,
  autor: autor,
  planta: function(id){ return POR[id]; },
  init: function(){
    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });
    if (fine && !lowEnd && !reduce) doc.classList.add('sway');
    splitName();
    curtains = Array.prototype.map.call(document.querySelectorAll('[data-curtain]'), setup);
    all();
    var cart = document.querySelector('#c-name .cart');
    if (!reduce && scrollY < 40) intro(curtains[0]);
    else if (cart) { cart.classList.add('is-grown'); if (cart.querySelector('.orn')) cart.querySelector('.orn').classList.add('is-in'); }

    // solo se pintan (y se descargan) los telones cercanos a la pantalla
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function(es){ es.forEach(function(e){
        var c = e.target._c; c.visible = e.isIntersecting;
        c.el.classList.toggle('is-off', !e.isIntersecting);
        if (e.isIntersecting) load(c);
      }); }, { rootMargin: '100% 0px 100% 0px' });
      curtains.forEach(function(c){ c.el._c = c; io.observe(c.el); });
    } else curtains.forEach(load);

    var resto = function(){ if (segunda) return; segunda = true; curtains.forEach(function(c){ if (c.visible) load(c); }); };
    if (scrollY > 40) resto(); else { addEventListener('scroll', resto, { once: true, passive: true }); addEventListener('load', function(){ setTimeout(resto, 600); }); }

    if (c0qx()) addEventListener('pointermove', function(e){
      var nx = e.clientX / innerWidth - 0.5, ny = e.clientY / innerHeight - 0.5;
      curtains.forEach(function(c){ if (!c.visible) return;
        c.qx.forEach(function(q, k){ q(-nx * [8, 16, 30][k]); });
        c.qy.forEach(function(q, k){ q(-ny * [6, 12, 22][k]); });
      });
    }, { passive: true });

    addEventListener('resize', function(){ clearTimeout(rt); rt = setTimeout(function(){
      if (innerWidth !== lastW || Math.abs(innerHeight - lastH) > 140) all();
    }, 240); });
    addEventListener('load', function(){ ScrollTrigger.refresh(); });
    if ('ResizeObserver' in window) {
      var hs = new Map(), rq;
      var ro = new ResizeObserver(function(es){
        var changed = false;
        es.forEach(function(e){ var h = Math.round(e.contentRect.height); if (hs.get(e.target) !== h) { if (hs.has(e.target)) changed = true; hs.set(e.target, h); } });
        if (changed) { clearTimeout(rq); rq = setTimeout(function(){ ScrollTrigger.refresh(); }, 180); }
      });
      document.querySelectorAll('main > .sec, main > .orn').forEach(function(s){ ro.observe(s); });
    }
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function(){ ScrollTrigger.refresh(); });

    specimens();
    ornaments();
  }
};
function c0qx(){ return curtains.length && curtains[0].qx; }

/* láminas sueltas junto a los títulos de sección */
function specimens(){
  document.querySelectorAll('.spec').forEach(function(f){
    var gr = f.querySelector('.gr');
    f.addEventListener('pointerenter', function(){ wiggle(gr); });
    if (reduce) return;
    gsap.from(gr, { scale: 0.8, rotation: -8, autoAlpha: 0, duration: 1.7, ease: 'expo.out',
      scrollTrigger: { trigger: f, start: 'top 88%', once: true } });
    if (fine) gsap.fromTo(f, { y: 30 }, { y: -40, ease: 'none',
      scrollTrigger: { trigger: f.closest('.sec'), start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ornamentos entre secciones: el tallo se dibuja y las hojas brotan una vez */
function ornaments(){
  var els = document.querySelectorAll('.orn:not(.orn--s), .spec figcaption');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function(o){ o.classList.add('is-in'); }); return; }
  var io = new IntersectionObserver(function(es){ es.forEach(function(e){
    if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); }
  }); }, { rootMargin: '0px 0px -12% 0px' });
  els.forEach(function(o){ io.observe(o); });
}
})();
