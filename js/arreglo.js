/* Acomoda plantas dentro de un marco, como quien compone una lámina: primero las protagonistas y después las demás, que se asoman por detrás
   en los huecos que quedan. Cada una prueba muchas posiciones e inclinaciones y se queda con la que llena más papel sin tapar flores ajenas ni esconder las suyas.
   Trabaja sobre una grilla con las siluetas de plantas.js; no toca la página. */
(function(){
'use strict';
var ABC = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/', siluetas = {};

/* puntos ocupados de una planta, medidos desde la base del tallo en veces su lado mayor: [x, y, 1 hoja | 2 flor, ...] */
function silueta(p){
  if (siluetas[p[0]]) return siluetas[p[0]];
  var cw = p[8], ch = p[9], m = p[10], lado = Math.max(p[1], p[2]), sx = p[1] / lado, sy = p[2] / lado, v = [];
  for (var i = 0, n = cw * ch; i < n; i++) {
    var c = ABC.indexOf(m[i / 3 | 0]), k = i % 3 === 0 ? c / 9 | 0 : i % 3 === 1 ? (c / 3 | 0) % 3 : c % 3;
    if (k) v.push((((i % cw) + 0.5) / cw - p[3]) * sx, (((i / cw | 0) + 0.5) / ch - p[4]) * sy, k);
  }
  return siluetas[p[0]] = v;
}

/* recorrido del marco: punto y ángulo de la normal hacia adentro (0 = hacia arriba) */
function borde(t, W, H){
  var P = 2 * (W + H); t = ((t % P) + P) % P;
  if (t < W) return [t, 0, 180];
  t -= W; if (t < H) return [W, t, 270];
  t -= H; if (t < W) return [W - t, H, 0];
  return [0, H - (t - W), 90];
}

/* o: W y H del marco, cart {x0,y0,x1,y1} zona que tapará la cartela (o nada), plantas en orden de preferencia, R azar,
   tandas [[cuántas, largo, acento(x, y), dentro, plantas], ...]: el acento, si va, dice en qué zonas pesan más las de esa tanda, y dentro, qué tan adentro del marco nacen
   (fracción del lado menor; quedan detrás de las primeras); con plantas propias, esa tanda usa solo esas, raices {id: 1} plantas con la raíz dibujada, que se ven raras colgando,
   hondo [fracciones del tallo que pueden quedar fuera del marco], giro inclinación máxima respecto del marco, roce castigo por encimar hojas,
   minimo aporte para entrar, luce cuánto vale una flor a la vista, fuera castigo por salirse del marco, repite si se puede usar dos veces una planta,
   porPasos devuelve una función que pone una planta cada vez, para repartir el trabajo en varios cuadros */
window.Arreglo = function(o){
  var W = o.W, H = o.H, g = Math.max(6, Math.sqrt(W * H / 6500)), nx = Math.ceil(W / g), ny = Math.ceil(H / g), oc = new Uint8Array(nx * ny), pz = new Float32Array(nx * ny);
  var c = o.cart, R = o.R, roce = o.roce === undefined ? 0.5 : o.roce, hondo = o.hondo || [0.05], minimo = o.minimo || 0.3, luce = o.luce, giroMax = o.giro || 73.5, raices = o.raices || {}, dentro = 0, fuera = o.fuera || 0, uno = null, P = 2 * (W + H), sale = [], quedan = (o.plantas || []).slice();
  for (var j = 0; j < ny; j++) for (var i = 0; i < nx; i++) {
    var x = (i + 0.5) * g, y = (j + 0.5) * g;
    pz[j * nx + i] = c && x > c.x0 && x < c.x1 && y > c.y0 && y < c.y1 ? -1 : 1;
  }
  function puntaje(v, L, X, Y, a, f, salto){
    var cs = Math.cos(a) * L, sn = Math.sin(a) * L, s = 0, n = 0;
    for (var k = 0; k < v.length; k += salto) {
      var px = v[k] * f, py = v[k + 1], qx = X + px * cs - py * sn, qy = Y + px * sn + py * cs, flor = v[k + 2] === 2;
      if (qx < 0 || qy < 0 || qx >= W || qy >= H) { if (flor) { s -= 2.4; n++; } else if (fuera) { s -= fuera; n++; } continue; }
      var z = (qy / g | 0) * nx + (qx / g | 0), w = pz[z];
      if (w < 0 && luce && !flor) continue;                                                     // en las ventanas el tallo puede perderse detrás de la cartela
      n++;
      if (w < 0) s -= flor ? (luce ? 3.4 : 2.6) : 0.12;
      else if (!oc[z]) s += (flor ? luce || 2.6 : 1) * (uno ? uno[z] : 1);
      else s -= flor ? 3 : roce * (oc[z] === 2 ? 1.6 : 1);
    }
    return [s, n];
  }
  function ocupa(v, L, X, Y, a, f){
    var cs = Math.cos(a) * L, sn = Math.sin(a) * L, d = L / 72;
    for (var k = 0; k < v.length; k += 3) for (var e = 0; e < 9; e++) {
      var px = v[k] * f, py = v[k + 1], qx = X + px * cs - py * sn + (e % 3 - 1) * d, qy = Y + px * sn + py * cs + ((e / 3 | 0) - 1) * d;
      if (qx < 0 || qy < 0 || qx >= W || qy >= H) continue;
      var z = (qy / g | 0) * nx + (qx / g | 0); if (oc[z] < v[k + 2]) oc[z] = v[k + 2];
    }
  }
  /* primero una pasada gruesa por todo el marco, mirando un punto de cada tres; después se afina alrededor de la mejor */
  function prueba(p, L){
    var v = silueta(p), mejor = null, n = Math.max(12, Math.round(P / Math.max(36, L * 0.34))), t0 = R();
    var iguales = sale.filter(function(b){ return b.p === p; }), lejos = (W + H) * 0.3;            // la misma planta, si se repite, va lejos de la otra
    function mira(t, gr, h, f, salto){
      var e = borde(t, W - 2 * dentro, H - 2 * dentro), a = gr * Math.PI / 180, ux = Math.sin(a), uy = -Math.cos(a), X = e[0] + dentro - ux * L * h, Y = e[1] + dentro - uy * L * h;
      for (var i = 0; i < iguales.length; i++) if (Math.hypot(iguales[i].X - X, iguales[i].Y - Y) < lejos) return;
      var r = puntaje(v, L, X, Y, a, f, salto), s = r[0] - (raices[p[0]] ? 0.55 : 0.07) * r[1] * uy;
      if (!mejor || s > mejor.s) mejor = { s: s, m: r[0] / Math.max(r[1], 1), X: X, Y: Y, gr: gr, f: f, t: t, L: L, p: p };
    }
    for (var i = 0; i < n; i++) {
      var t = (i + t0) * P / n, giro = borde(t, W - 2 * dentro, H - 2 * dentro)[2];
      for (var q = -3.5; q <= 3.5; q++) for (var h = 0; h < hondo.length; h += 2) {
        var gr = giro + (q * 21 + (R() - 0.5) * 12) * giroMax / 73.5;
        mira(t, gr, hondo[h], -1, 9); mira(t, gr, hondo[h], 1, 9);
      }
    }
    if (!mejor) return null;
    var b = mejor, d = P / n / 3; mejor = null;
    for (var u = -1; u <= 1; u++) for (var w = -2; w <= 2; w++) for (var k = 0; k < hondo.length; k++) mira(b.t + u * d, b.gr + w * 6, hondo[k], b.f, 3);
    return mejor || b;
  }
  function pon(b){ ocupa(silueta(b.p), b.L, b.X, b.Y, b.gr * Math.PI / 180, b.f); sale.push(b); }

  var nt = 0, van = 0, lista = o.plantas;
  /* intenta poner una planta; devuelve la que puso, nada si esta vez no hubo dónde, o false cuando terminó */
  function paso(){
    for (;;) {
      if (nt >= o.tandas.length) return false;
      var td = o.tandas[nt];
      if (!van) {
        uno = null; dentro = (td[3] || 0) * Math.min(W, H);
        if (td[4]) { lista = td[4]; quedan = lista.slice(); }
        if (td[2]) { uno = new Float32Array(nx * ny); for (var z = 0; z < uno.length; z++) uno[z] = td[2]((z % nx + 0.5) * g / W, ((z / nx | 0) + 0.5) * g / H); }
      }
      if (van >= td[0] || (!quedan.length && !o.repite)) { nt++; van = 0; continue; }
      if (!quedan.length) quedan = lista.slice();
      van++;
      var mejor = null, k = Math.min(nt ? 4 : 2, quedan.length);
      for (var j = 0; j < k; j++) { var b = prueba(quedan[j], td[1] * (0.92 + R() * 0.16)); if (b && (!mejor || (luce ? b.s > mejor.s : b.m > mejor.m))) { mejor = b; mejor.j = j; } }
      if (!mejor || mejor.m < minimo) { quedan.push(quedan.shift()); return null; }
      quedan.splice(mejor.j, 1); pon(mejor);
      return mejor;
    }
  }
  if (o.porPasos) return paso;
  while (paso() !== false);
  return sale;
};
})();
