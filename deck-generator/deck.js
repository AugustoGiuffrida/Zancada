// ---------------------------------------------------------------------------
// GENERADOR DEL PITCH DECK — TIF2
//
//   node deck.js            genera TIF2-Pitch-Deck.pptx y build/qa.html
//
// El contenido vive en contenido.js. Este archivo sólo define el diseño.
// Coordenadas en píxeles sobre un lienzo de 1280 × 720 (13.333 × 7.5 in).
// ---------------------------------------------------------------------------

const fs = require('fs');
const path = require('path');
const PptxGenJS = require('pptxgenjs');
const { PORTADA, TEMAS, FUENTES = {} } = require('./contenido');

const DIR = __dirname;
const ASSETS = path.join(DIR, 'assets');
const BUILD = path.join(DIR, 'build');
// SALIDA=ruta node deck.js  → escribe en otro lado (para previsualizar sin pisar el deck)
const SALIDA = process.env.SALIDA || path.join(DIR, '..', 'TIF2-Pitch-Deck.pptx');

const W = 1280, H = 720;
const px = v => v / 96;              // píxeles → pulgadas
const pt = v => v * 4 / 3;           // puntos → píxeles

// --- paleta -----------------------------------------------------------------
const C = {
  noche:  '15171C',   // fondo oscuro (portada y tarjetas de las portadas de capítulo)
  crema:  'FBFAF7',   // fondo de las slides de contenido
  tinta:  '15171C',   // texto principal
  cuerpo: '4B4F58',   // texto de cuerpo
  gris:   '4B4F58',   // texto secundario
  gris2:  '8A8E97',   // pie de página
  linea:  'D9D6CF',   // separadores
  tinte:  'F2F0E9',   // fondo de tarjetas sobre crema
  blanco: 'FFFFFF',
  claro:  'A3A7B0',   // texto secundario sobre fondo oscuro
  claro2: 'F7F5F0',   // texto principal sobre fondo oscuro o sobre violeta
  humo:   'A3A7B0',
  pie:    '8A8E97',
};

// --- acentos por tema -------------------------------------------------------
const ACC = { mar: 'E4572E', son: '6C5CE7', doc: 'F2B134', log: '2EC4B6' };
// texto que va encima de cada acento, y tono del pie en las portadas de capítulo
const SOBRE = { mar: C.claro2, son: C.claro2, doc: C.noche, log: C.noche };
const PIE_ACC = { mar: 'FBD9CE', son: 'E3DFFB', doc: '3A2A0A', log: '0A2E2A' };
// tinte claro de cada acento, para las pastillas sobre crema
const TINTE = { mar: 'FDE3DA', son: 'E6E2FB', doc: 'FCEFCF', log: 'D5F3F0' };

const HEAD = 'Space Grotesk';
const BODY = 'DM Sans';

// ---------------------------------------------------------------------------
// MEDICIÓN DE TEXTO
//
// build/measure.json guarda alturas reales medidas en el navegador. Para el
// texto que ya está en el deck la altura es exacta; para texto nuevo se
// estima y conviene revisar la slide en build/qa.html.
// ---------------------------------------------------------------------------
let MEAS = {}, ANCHOS = {};
try { MEAS = JSON.parse(fs.readFileSync(path.join(BUILD, 'measure.json'), 'utf8')); } catch (e) {}
try { ANCHOS = JSON.parse(fs.readFileSync(path.join(BUILD, 'anchos.json'), 'utf8')); } catch (e) {}
const nuevas = [];

const mkey = (texto, w, sz, font) => [font, sz, Math.round(w), texto].join('|');

// ancho medio de carácter como fracción del tamaño en píxeles
const RATIO = { [BODY]: 0.535, [HEAD]: 0.545, [HEAD + '|bold']: 0.560 };

// ancho de una pastilla (texto en una línea + 36 px de aire)
function anchoPastilla(texto, sz, font) {
  const k = [font, sz, texto].join('|');
  if (ANCHOS[k] !== undefined) return ANCHOS[k];
  nuevas.push('ancho · ' + k);
  return Math.round(texto.length * pt(sz) * RATIO[font] + 36);
}

function estimarLineas(texto, w, sz, font, bold) {
  const anchoChar = pt(sz) * (RATIO[font + (bold ? '|bold' : '')] || RATIO[font] || 0.5);
  let lineas = 1, actual = 0;
  for (const palabra of String(texto).split(/\s+/)) {
    const ancho = (palabra.length + 1) * anchoChar;
    if (actual + ancho > w && actual > 0) { lineas++; actual = ancho; }
    else actual += ancho;
  }
  return lineas;
}

function alturaTexto(texto, w, sz, font, lh, bold) {
  const k = mkey(texto, w, sz, font);
  if (MEAS[k] !== undefined) return MEAS[k];
  nuevas.push(k);
  return Math.ceil(estimarLineas(texto, w, sz, font, bold) * pt(sz) * lh) + 6;
}

// ---------------------------------------------------------------------------
// PRIMITIVAS DE DIBUJO
// Cada una registra la forma en `vista` para poder dibujar build/qa.html.
// ---------------------------------------------------------------------------
let vista = [];

function caja(s, x, y, w, h, o = {}) {
  const opts = { x: px(x), y: px(y), w: px(w), h: px(h) };
  if (o.fill) opts.fill = { color: o.fill };
  else opts.fill = { color: 'FFFFFF', transparency: 100 };
  if (o.line) opts.line = { color: o.line, width: o.lineW || 1 };
  if (o.radio !== undefined) { opts.rectRadius = px(o.radio); }
  s.addShape(o.radio !== undefined ? 'roundRect' : 'rect', opts);
  vista.push({ t: 'rect', x, y, w, h, ...o });
}

function elipse(s, x, y, d, o = {}) {
  const opts = { x: px(x), y: px(y), w: px(d), h: px(d) };
  opts.fill = { color: o.fill || 'FFFFFF' };
  if (o.line) opts.line = { color: o.line, width: o.lineW || 1.5 };
  s.addShape('ellipse', opts);
  vista.push({ t: 'ellipse', x, y, w: d, h: d, ...o });
}

function linea(s, x, y, w, h, color = C.linea, ancho = 1) {
  s.addShape('line', { x: px(x), y: px(y), w: px(w), h: px(h), line: { color, width: ancho } });
  vista.push({ t: 'line', x, y, w, h, color, lineW: ancho });
}

// `texto` puede ser un string o un array de tramos {t, c, b}
function txt(s, texto, x, y, w, h, o = {}) {
  const tramos = Array.isArray(texto) ? texto : [{ t: texto }];
  const runs = tramos.map(r => ({
    text: r.t,
    options: {
      fontFace: o.font || BODY,
      fontSize: o.sz || 12,
      color: r.c || o.color || C.tinta,
      bold: r.b !== undefined ? r.b : !!o.bold,
      italic: !!o.italic,
      ...(r.url ? { hyperlink: { url: r.url } } : {}),
    },
  }));
  s.addText(runs, {
    x: px(x), y: px(y), w: px(w), h: px(h),
    align: o.align || 'left',
    valign: o.valign || 'top',
    margin: 0,
    lineSpacingMultiple: o.lh,
    charSpacing: o.tracking,
  });
  vista.push({ t: 'text', x, y, w, h, tramos, ...o });
}

function img(s, nombre, x, y, w, h) {
  const p = path.join(ASSETS, nombre + '.png');
  if (!fs.existsSync(p)) { console.warn('  falta el asset:', nombre); return; }
  s.addImage({ path: p, x: px(x), y: px(y), w: px(w), h: px(h) });
  vista.push({ t: 'img', x, y, w, h, archivo: p, src: '../assets/' + nombre + '.png' });
}

// '**texto**' → tramos con el color de acento
function marcar(s, acc, claroPorDefecto) {
  return String(s).split(/\*\*(.+?)\*\*/g).map((t, i) =>
    ({ t, c: i % 2 ? acc : claroPorDefecto })).filter(r => r.t);
}

// ---------------------------------------------------------------------------
// ELEMENTOS COMUNES
// ---------------------------------------------------------------------------
function encabezado(s, T, titulo) {
  txt(s, [
    { t: T.n + '  ', c: ACC[T.k] },
    { t: '·  ' + T.nombre.toUpperCase(), c: C.gris },
  ], 80, 50, 1000, 20, { font: HEAD, sz: 9.75, bold: true, tracking: 1.2 });
  txt(s, titulo, 78, 76, 1000, 58, { font: HEAD, sz: 30, bold: true, color: C.tinta });
}

// `xNum` corre el folio a la izquierda cuando la derecha es panel oscuro
function pie(s, n, xNum = 1140) {
  txt(s, 'TIF2 · ' + PORTADA.autor, 80, 659, 500, 18, { sz: 9, color: C.gris2 });
  if (n) txt(s, String(n), xNum, 659, 60, 18, { sz: 9, color: C.gris2, align: 'right' });
}

// ---------------------------------------------------------------------------
// SLIDE 1 · PORTADA
// ---------------------------------------------------------------------------
function portada(pres) {
  const s = pres.addSlide();
  s.background = { color: C.noche };

  // columna izquierda
  txt(s, PORTADA.universidad, 85, 85, 620, 20, { font: HEAD, sz: 12, bold: true, color: C.claro2, tracking: 2 });
  txt(s, PORTADA.facultad, 85, 108, 640, 20, { sz: 12, color: C.claro });

  const palabras = PORTADA.titulo.split(' ');                 // Trabajo / Final / Integrador 2
  const titulo = palabras.slice(0, -1).join('\n') + ' ' + palabras[palabras.length - 1];
  txt(s, titulo, 83, 200, 660, 280, { font: HEAD, sz: 70, bold: true, color: C.claro2, lh: 0.95 });
  if (PORTADA.subtitulo) txt(s, PORTADA.subtitulo, 85, 508, 640, 32, { sz: 18, color: C.claro });

  txt(s, PORTADA.autor, 85, 585, 640, 24, { sz: 14, bold: true, color: C.claro2 });
  txt(s, PORTADA.datos, 85, 611, 640, 20, { sz: 12, color: C.claro });
  txt(s, PORTADA.pie, 85, 633, 640, 20, { sz: 12, color: C.claro });

  // columna derecha: un bloque de color por tema
  const x0 = 747, w = 1280 - x0, h = 720 / TEMAS.length;
  TEMAS.forEach((T, i) => {
    const y = i * h;
    caja(s, x0, y, w, h, { fill: ACC[T.k] });
    // número y nombre apilados sobre el borde inferior del bloque, siempre con el mismo aire entre ellos
    const hN = alturaTexto(T.nombre, w - 96, 17, BODY, 1.2, true);
    txt(s, T.nombre, x0 + 48, y + h - 43 - hN, w - 96, hN, { sz: 17, bold: true, color: SOBRE[T.k], lh: 1.2 });
    txt(s, T.n, x0 + 48, y + h - 43 - hN - 10 - 48, w - 96, 48, { font: HEAD, sz: 36, bold: true, color: SOBRE[T.k], valign: 'bottom' });
  });
}

// ---------------------------------------------------------------------------
// PORTADA DE CAPÍTULO
// El bloque título + bajada queda centrado verticalmente en y = 364.
// ---------------------------------------------------------------------------
function capitulo(pres, T) {
  const s = pres.addSlide();
  const acc = ACC[T.k], sobre = SOBRE[T.k];
  s.background = { color: acc };

  // tarjeta oscura con la ilustración del tema
  const cw = 427, ch = 534, cx = 1280 - 85 - cw, cy = (720 - ch) / 2;
  caja(s, cx, cy, cw, ch, { fill: C.noche, radio: 19 });
  img(s, 'cap_' + T.k, cx + 27, cy + 27, cw - 54, ch - 54);

  // bloque de texto centrado verticalmente
  const titulo = T.tituloPortada || T.nombre;
  const wT = cx - 64 - 85;
  const hE = 30;
  const hT = alturaTexto(titulo, wT, 60, HEAD, 0.98, true);
  const hB = T.bajada ? alturaTexto(T.bajada, Math.min(wT, 573), 17, BODY, 1.4) : 0;
  const total = hE + 27 + hT + (T.bajada ? 27 + hB : 0);
  let y = Math.floor(360 - total / 2);

  txt(s, 'PROBLEMÁTICA ' + T.n, 85, y, wT, hE, { font: HEAD, sz: 18, bold: true, color: sobre, tracking: 1.3 });
  y += hE + 27;
  txt(s, titulo, 83, y, wT, hT, { font: HEAD, sz: 60, bold: true, color: sobre, lh: 0.98 });
  y += hT + 27;
  if (T.bajada) txt(s, T.bajada, 85, y, Math.min(wT, 573), hB, { sz: 17, color: sobre, lh: 1.4 });

  txt(s, 'TIF2 · ' + PORTADA.autor, 85, 659, 500, 18, { sz: 12, color: PIE_ACC[T.k] });
}

// ---------------------------------------------------------------------------
// PROBLEMA Y OBJETIVOS
// Izquierda: cadena numerada. Derecha: panel oscuro con los objetivos.
// ---------------------------------------------------------------------------
function problema(pres, T, n) {
  const s = pres.addSlide();
  const acc = ACC[T.k], sobre = SOBRE[T.k];
  s.background = { color: C.crema };
  const xCol = 907;                                  // columna de color a la derecha
  caja(s, xCol, 0, 1280 - xCol, 720, { fill: acc });
  encabezado(s, T, 'El problema');
  if (T.problemaBajada) txt(s, T.problemaBajada, 80, 134, xCol - 64 - 80, 24, { sz: 13.5, color: C.gris });
  const y0 = T.problemaBajada ? 190 : 150;              // arranque de la cadena

  // --- izquierda: cadena numerada (círculos unidos por una línea)
  const xT = 150, wT = xCol - 64 - xT;
  const tit = T.problemasTitulos, hTit = tit ? 30 : 0;     // título corto opcional sobre cada problema
  const alturas = T.problemas.map(p => alturaTexto(p, wT, 12.75, BODY, 1.5) + hTit);
  const usado = alturas.reduce((a, b) => a + b, 0);
  const n0 = T.problemas.length;
  const hueco = Math.floor(Math.min(58, Math.max(20, (620 - y0 - usado) / (n0 - 1))));
  let y = y0;
  T.problemas.forEach((p, i) => {
    const h = alturas[i];
    if (i < n0 - 1) linea(s, 105, y + 40, 0, h + hueco - 40, C.linea, 1.5);
    elipse(s, 85, y, 40, { fill: C.crema, line: acc, lineW: 1.5 });
    txt(s, String(i + 1), 85, y, 40, 40, { font: HEAD, sz: 12, bold: true, color: acc, align: 'center', valign: 'middle' });
    if (tit) txt(s, tit[i], xT, y + 8, wT, 24, { font: HEAD, sz: 14.25, bold: true, color: C.tinta });
    txt(s, p, xT, y + 3 + hTit, wT, h - hTit, { sz: 12.75, color: tit ? C.cuerpo : C.tinta, lh: 1.5 });   // +3: el interlineado 1,5 reparte aire arriba de la primera línea
    y += h + hueco;
  });

  // --- derecha: objetivos sobre el color del tema, centrados en la columna
  const xo = xCol + 37, wo = 1280 - 37 - xo;
  const unico = T.objetivos.length === 1;
  const yNum = 720 - 43 - 112;                              // techo del número grande
  const items = T.objetivos.map(o => {
    const texto = o.replace(/\*\*/g, '');
    const wTxt = unico ? wo : wo - 38;
    return { o, wTxt, h: alturaTexto(texto, wTxt, 12, BODY, 1.5) };
  });
  const sep = 28;                                           // aire entre objetivos
  const total = 20 + 28 + items.reduce((a, it) => a + it.h, 0) + sep * (items.length - 1);
  // centrado en la columna; si no entra, se corre hacia arriba para no pisar el número
  let yo = Math.min(Math.round(360 - total / 2), yNum - 24 - total);
  txt(s, unico ? 'OBJETIVO' : 'OBJETIVOS', xo, yo, wo, 20, { font: HEAD, sz: 12, bold: true, color: sobre, tracking: 2 });
  yo += 20 + 28;
  items.forEach((it, i) => {
    const xTxt = unico ? xo : xo + 38;
    if (!unico) txt(s, String(i + 1), xo, yo, 27, it.h, { font: HEAD, sz: 16, bold: true, color: sobre, lh: 1.5 });
    // el tramo marcado va en negrita, porque sobre el color del tema no hay un segundo acento
    const tramos = String(it.o).split(/\*\*(.+?)\*\*/g).map((t, k) => ({ t, c: sobre, b: k % 2 === 1 })).filter(r => r.t);
    txt(s, tramos, xTxt, yo, it.wTxt, it.h, { sz: 12, lh: 1.5 });
    yo += it.h + sep;
  });
  // número grande del tema, al pie de la columna
  txt(s, T.n, xo, 720 - 43 - 112, wo, 112, { font: HEAD, sz: 80, bold: true, color: sobre, lh: 0.9, valign: 'bottom' });

  pie(s, n, xCol - 64 - 60);
}

// ---------------------------------------------------------------------------
// ARQUITECTURA DE LA SOLUCIÓN
// ---------------------------------------------------------------------------
function arquitectura(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k];
  encabezado(s, T, T.arq.titulo || 'Arquitectura de la solución');
  if (T.arq.kicker) txt(s, T.arq.kicker.toUpperCase(), 700, 96, 500, 20, { font: HEAD, sz: 9.75, bold: true, color: C.gris, tracking: 1.2, align: 'right' });

  const nodos = T.arq.nodos;
  // con salidas por paso, la fila sube para dejar lugar a las etiquetas y al cierre
  const conSalida = nodos.some(nd => nd[3]);
  const sinTags = !(T.arq.tags && T.arq.tags.length);
  const alLado = T.arq.bajadaAlLado;
  let dy = conSalida && T.arq.cierre ? (T.arq.bajada && !alLado ? -16 : -56) : 0;
  if (sinTags) dy += alLado ? 48 : 24;                // sin pastillas abajo, la fila baja
  if (T.arq.bajada && alLado) {
    const hB = alturaTexto(T.arq.bajada, 520, 13.5, BODY, 1.5);
    txt(s, T.arq.bajada, 680, 84, 520, hB, { sz: 13.5, color: C.gris, lh: 1.5 });
  } else if (T.arq.bajada) txt(s, T.arq.bajada, 80, 134, 1120, 24, { sz: 13.5, color: C.gris });
  const N = nodos.length;
  const colW = (1120 - (N - 1) * 22) / N;
  const szT = N > 5 ? 13.13 : 14.25;
  const szD = N > 5 ? 10.13 : 10.88;

  const hDs = nodos.map(nd => alturaTexto(nd[2], colW, szD, BODY, 1.5));
  const hTs = nodos.map(nd => alturaTexto(nd[1], colW, szT, HEAD, 1.2, true));
  const hMax = Math.max(...hTs.map((h, i) => h + 6 + hDs[i]));
  // sin cierre ni pastillas abajo, la fila se centra en el espacio bajo el título
  // sin cierre ni pastillas abajo, la fila (y la franja de validación, si hay) se centra bajo el título
  if (sinTags && !T.arq.cierre) {
    const alto = (404 + hMax + 12 + (conSalida ? 24 : 0)) - 220 + (T.arq.validacion ? 26 + 52 : 0);
    dy = Math.round((156 + 640) / 2 - (220 + alto / 2));
  }
  const ySal = 404 + dy + hMax + 12;
  img(s, 'onda_' + T.k, 80, 264 + dy, 1120, 60);

  nodos.forEach(([icono, titulo, desc, salida], i) => {
    const x = 80 + i * (colW + 22);
    const cx = x + 64;
    const dest = T.arq.destacado === i + 1;
    elipse(s, cx - 74, 220 + dy, 148, { fill: C.crema });
    elipse(s, cx - 64, 230 + dy, 128, dest ? { fill: acc } : { fill: C.crema, line: C.linea, lineW: 1.5 });
    img(s, 'ic_' + icono + '_' + T.k, cx - 24, 270 + dy, 48, 48);

    txt(s, String(i + 1).padStart(2, '0'), x, 384 + dy, colW, 16, { font: HEAD, sz: 9, bold: true, color: acc, tracking: 1 });
    const hT = hTs[i];
    txt(s, titulo, x, 404 + dy, colW, hT, { font: HEAD, sz: szT, bold: true, color: C.tinta, lh: 1.2 });
    const hD = hDs[i];
    txt(s, desc, x, 404 + dy + hT + 6, colW, hD, { sz: szD, color: C.gris, lh: 1.5 });
    // qué produce el paso, alineado entre columnas
    if (salida) {
      const wS = Math.round(salida.length * pt(8.25) * 0.74 + 28);   // margen para fuentes de reemplazo
      caja(s, x, ySal, wS, 24, { fill: TINTE[T.k], radio: 12 });
      txt(s, salida, x, ySal, wS, 24, { font: HEAD, sz: 8.25, bold: true, color: acc, tracking: 1, align: 'center', valign: 'middle' });
    }
  });

  // --- franja de validación
  let yTags = sinTags ? 652 : 612;
  if (T.arq.entradaSalida) {
    const yE = ySal + 52;
    txt(s, 'ENTRADA', 80, yE - 8, 90, 16, { font: HEAD, sz: 9, bold: true, color: acc, tracking: 1 });
    linea(s, 170, yE, 940, 0, C.linea, 1);
    txt(s, 'SALIDA', 1110, yE - 8, 90, 16, { font: HEAD, sz: 9, bold: true, color: acc, tracking: 1, align: 'right' });
  }
  if (T.arq.cierre) {
    const plano = T.arq.cierre.replace(/\*\*/g, '');
    const hC = alturaTexto(plano, 1120 - 56, 12, BODY, 1.45);
    const hCaja = hC + 28;
    const yC = yTags - 18 - hCaja;
    caja(s, 80, yC, 1120, hCaja, { fill: T.arq.cierreNeutro ? C.tinte : TINTE[T.k], radio: 12 });
    if (!T.arq.cierreNeutro && !T.arq.cierreSinFilete) caja(s, 80, yC, 5, hCaja, { fill: acc });
    const tramos = String(T.arq.cierre).split(/\*\*(.+?)\*\*/g).map((t, k) => ({ t, c: C.tinta, b: k % 2 === 1 })).filter(r => r.t);
    txt(s, tramos, 108, yC + 14, 1120 - 56, hC, { sz: 12, lh: 1.45 });
  }
  if (T.arq.validacion) {
    // la franja va debajo de las salidas de cada paso, nunca encima
    const yv = sinTags && !T.arq.cierre ? ySal + (conSalida ? 24 : 0) + 26 : (N > 5 ? 556 : 546);
    caja(s, 80, yv, 1120, 52, { fill: C.tinte, radio: 12 });
    img(s, 'ic_check_' + T.k, 102, yv + 14, 24, 24);
    txt(s, 'VALIDACIÓN', 140, yv, 130, 52, { font: HEAD, sz: 9.75, bold: true, color: acc, tracking: 1.2, valign: 'middle' });
    txt(s, T.arq.validacion, 272, yv, 910, 52, { sz: 10.88, color: C.tinta, lh: 1.4, valign: 'middle' });
    yTags = yv + 68;
  }

  // --- líneas de investigación
  if (!sinTags) {
  txt(s, 'Líneas de investigación', 80, yTags, 170, 34, { sz: 9.75, color: C.gris, valign: 'middle' });
  let x = 256;
  T.arq.tags.forEach(tag => {
    const w = anchoPastilla(tag, 9.75, BODY);
    caja(s, x, yTags, w, 34, { fill: TINTE[T.k], radio: 17 });
    txt(s, tag, x, yTags, w, 34, { sz: 9.75, color: C.tinta, align: 'center', valign: 'middle' });
    x += w + 10;
  });

  }
  pie(s, n);
}

// ---------------------------------------------------------------------------
// LA PROPUESTA — qué obtiene el profesional
// Espejo de la slide de problema: el color del tema va a la izquierda con el
// nombre y la descripción; a la derecha, lo que ofrece y su alcance.
// ---------------------------------------------------------------------------
function propuesta(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], sobre = SOBRE[T.k], P = T.propuesta;

  // --- izquierda: columna de color
  const xPan = 448;
  caja(s, 0, 0, xPan, 720, { fill: acc });
  const xi = 80, wi = xPan - 80 - 48;
  const hNom = alturaTexto(P.nombre, wi, 24, HEAD, 1.08, true);
  const hDes = alturaTexto(P.descripcion, wi, 13.5, BODY, 1.5);
  let y = Math.round(345 - (20 + 18 + hNom + 28 + hDes) / 2);
  txt(s, 'LA PROPUESTA', xi, y, wi, 20, { font: HEAD, sz: 12, bold: true, color: sobre, tracking: 2 });
  y += 20 + 18;
  txt(s, P.nombre, xi - 2, y, wi, hNom, { font: HEAD, sz: 24, bold: true, color: sobre, lh: 1.08 });
  y += hNom + 28;
  txt(s, P.descripcion, xi, y, wi, hDes, { sz: 13.5, color: sobre, lh: 1.5 });
  txt(s, 'TIF2 · ' + PORTADA.autor, xi, 659, 340, 18, { sz: 9, color: PIE_ACC[T.k] });

  // --- derecha: qué obtiene el profesional
  const xd = xPan + 64, wd = 1200 - xd;
  txt(s, [
    { t: T.n + '  ', c: acc },
    { t: '·  ' + T.nombre.toUpperCase(), c: C.gris },
  ], xd, 50, wd, 20, { font: HEAD, sz: 9.75, bold: true, tracking: 1.2 });
  txt(s, 'Qué obtiene el profesional', xd - 2, 76, wd, 58, { font: HEAD, sz: 30, bold: true, color: C.tinta });

  const xTd = xd + 44, wTd = 1200 - xTd;
  const filas = P.items.map(([t, d]) => ({ t, d, hD: alturaTexto(d, wTd, 12, BODY, 1.5) }));
  const plano = P.aclaracion.replace(/\*\*/g, '');
  const hC = alturaTexto(plano, wd - 48, 12, BODY, 1.45);
  const hCaja = hC + 28;
  const hLista = filas.reduce((a, f) => a + 18 + 26 + f.hD + 14, 0);
  let yd = Math.max(152, Math.round(392 - (hLista + 32 + hCaja) / 2));
  filas.forEach((f, i) => {
    linea(s, xd, yd, wd, 0, C.linea, 1);
    yd += 18;
    txt(s, String(i + 1).padStart(2, '0'), xd, yd + 2, 40, 22, { font: HEAD, sz: 11.25, bold: true, color: acc, tracking: 1 });
    txt(s, f.t, xTd, yd, wTd, 24, { font: HEAD, sz: 14.25, bold: true, color: C.tinta });
    txt(s, f.d, xTd, yd + 26, wTd, f.hD, { sz: 12, color: C.cuerpo, lh: 1.5 });
    yd += 26 + f.hD + 14;
  });
  linea(s, xd, yd, wd, 0, C.linea, 1);

  // alcance: complementa, no reemplaza
  const yC = yd + 32;
  caja(s, xd, yC, wd, hCaja, { fill: TINTE[T.k], radio: 12 });
  caja(s, xd, yC, 5, hCaja, { fill: acc });
  const tramos = String(P.aclaracion).split(/\*\*(.+?)\*\*/g).map((t, k) => ({ t, c: C.tinta, b: k % 2 === 1 })).filter(r => r.t);
  txt(s, tramos, xd + 28, yC + 14, wd - 48, hC, { sz: 12, lh: 1.45 });

  txt(s, String(n), 1140, 659, 60, 18, { sz: 9, color: C.gris2, align: 'right' });
}

// ---------------------------------------------------------------------------
// VALIDACIÓN DE LAS MEDICIONES — cómo se comprueba que sirven
// Dos tarjetas (qué se evalúa, cómo y con qué medida) y el remate que las
// conecta con el problema.
// ---------------------------------------------------------------------------
function validacionMedicion(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], V = T.validacionMedicion;
  encabezado(s, T, V.titulo);

  const N = V.items.length, gap = 22;
  const wC = (1120 - gap * (N - 1)) / N;
  const hDs = V.items.map(it => alturaTexto(it[1], wC - 72, 12.75, BODY, 1.5));
  const hCard = 36 + 40 + 24 + 34 + 16 + Math.max(...hDs) + 40;
  const plano = V.cierre.replace(/\*\*/g, '');
  const hC = alturaTexto(plano, 1120 - 56, 12.75, BODY, 1.45);
  const hCaja = hC + 32;
  const yCard = Math.max(170, Math.round(400 - (hCard + 28 + hCaja) / 2));
  V.items.forEach(([titulo, desc, metodo], i) => {
    const x = 80 + i * (wC + gap);
    caja(s, x, yCard, wC, hCard, { fill: C.tinte, radio: 14 });
    let y = yCard + 36;
    elipse(s, x + 36, y, 40, { fill: C.tinte, line: acc, lineW: 1.5 });
    txt(s, String(i + 1), x + 36, y, 40, 40, { font: HEAD, sz: 12, bold: true, color: acc, align: 'center', valign: 'middle' });
    // método como pastilla a la derecha
    const wM = anchoPastilla(metodo, 9.75, HEAD);
    caja(s, x + wC - 36 - wM, y + 4, wM, 32, { fill: TINTE[T.k], radio: 16 });
    txt(s, metodo, x + wC - 36 - wM, y + 4, wM, 32, { font: HEAD, sz: 9.75, bold: true, color: acc, align: 'center', valign: 'middle', tracking: 1 });
    y += 40 + 24;
    txt(s, titulo, x + 36, y, wC - 72, 30, { font: HEAD, sz: 18, bold: true, color: C.tinta });
    y += 34 + 16;
    txt(s, desc, x + 36, y, wC - 72, hDs[i], { sz: 12.75, color: C.cuerpo, lh: 1.5 });
  });

  // remate: por qué importa conocer el error
  const yC = yCard + hCard + 28;
  caja(s, 80, yC, 1120, hCaja, { fill: TINTE[T.k], radio: 12 });
  caja(s, 80, yC, 5, hCaja, { fill: acc });
  const tramos = String(V.cierre).split(/\*\*(.+?)\*\*/g).map((t, k) => ({ t, c: C.tinta, b: k % 2 === 1 })).filter(r => r.t);
  txt(s, tramos, 108, yC + 16, 1120 - 56, hC, { sz: 12.75, lh: 1.45 });

  pie(s, n);
}

// ---------------------------------------------------------------------------
// PROBLEMA EN GRILLA — cuatro hechos con título, frase y fuente
// ---------------------------------------------------------------------------
// texto de una fuente en mayúsculas, con enlace si figura en FUENTES
const fuente = texto => [{ t: String(texto).toUpperCase(), url: FUENTES[texto] }];

const tramosMarcados = (texto, base, acento) =>
  String(texto).split(/\*\*(.+?)\*\*/g).map((t, k) => ({ t, c: k % 2 ? acento : base, b: k % 2 === 1 })).filter(r => r.t);

function problemaGrilla(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], P = T.problemaGrilla;
  encabezado(s, T, P.titulo);
  if (P.bajada) {
    const largo = P.titulo.length > 27;                    // el título ocupa más de media slide
    const wB = largo ? 390 : 560;
    const hB = alturaTexto(P.bajada, wB, 13.5, BODY, 1.35);
    txt(s, P.bajada, 1200 - wB, 126 - hB, wB, hB, { sz: 13.5, color: C.gris, italic: true, align: 'right', lh: 1.35 });
  }
  linea(s, 80, 156, 1120, 0, C.linea, 1);

  const wC = 530, gapX = 60, xT = 44;
  // la fuente va separada del texto, con margen para fuentes de reemplazo (ocupan más)
  const celdas = P.items.map(([t, d, f]) => {
    const hD = alturaTexto(d, wC - xT, 14.25, BODY, 1.45);
    return { t, d, f, hD, hDm: hD + Math.round(hD * 0.18) + 14 };
  });
  const alto = c => 22 + 36 + c.hDm + (c.f ? 18 : 0);
  const fila1 = Math.max(...celdas.slice(0, 2).map(alto));
  const fila2 = Math.max(...celdas.slice(2, 4).map(alto));
  const gapY = 44;
  let y0 = Math.max(172, Math.round(156 + (640 - 156 - (fila1 + gapY + fila2)) / 2));
  celdas.forEach((c, i) => {
    const x = 80 + (i % 2) * (wC + gapX);
    const y = i < 2 ? y0 : y0 + fila1 + gapY;
    linea(s, x, y, wC, 0, acc, 2);
    txt(s, String(i + 1).padStart(2, '0'), x, y + 27, 40, 22, { font: HEAD, sz: 12, bold: true, color: acc, tracking: 1 });
    txt(s, c.t, x + xT, y + 20, wC - xT, 34, { font: HEAD, sz: 21, bold: true, color: C.tinta });
    txt(s, c.d, x + xT, y + 22 + 36, wC - xT, c.hD, { sz: 14.25, color: C.cuerpo, lh: 1.45 });
    if (c.f) txt(s, fuente(c.f), x + xT, y + 22 + 36 + c.hDm, wC - xT, 18, { font: HEAD, sz: 9, bold: true, color: C.gris2, tracking: 1 });
  });
  pie(s, n);
}

// ---------------------------------------------------------------------------
// PROBLEMA EN CADENA — los problemas como oraciones numeradas, a todo el ancho
// ---------------------------------------------------------------------------
function problemaCadena(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k];
  encabezado(s, T, 'El problema');

  const xT = 150, wT = 960;
  // alto medido + margen: con fuentes de reemplazo el texto ocupa más
  const hs = T.problemas.map(p => { const h = alturaTexto(p, wT, 15, BODY, 1.5); return { h, hm: h + Math.round(h * 0.15) }; });
  const usado = hs.reduce((a, x) => a + x.hm, 0);
  const n0 = T.problemas.length;
  const hueco = Math.floor(Math.min(56, Math.max(24, (630 - 176 - usado) / (n0 - 1))));
  let y = Math.round(176 + (630 - 176 - usado - hueco * (n0 - 1)) / 2);
  T.problemas.forEach((p, i) => {
    const { h, hm } = hs[i];
    if (i < n0 - 1) linea(s, 105, y + 40, 0, hm + hueco - 40, C.linea, 1.5);
    elipse(s, 85, y, 40, { fill: C.crema, line: acc, lineW: 1.5 });
    txt(s, String(i + 1), 85, y, 40, 40, { font: HEAD, sz: 12, bold: true, color: acc, align: 'center', valign: 'middle' });
    txt(s, p, xT, y + 4, wT, h, { sz: 15, color: C.tinta, lh: 1.5 });
    y += hm + hueco;
  });
  pie(s, n);
}

// ---------------------------------------------------------------------------
// MAGNITUD — cifras grandes sobre el color del tema
// ---------------------------------------------------------------------------
function magnitud(pres, T, n) {
  const s = pres.addSlide();
  const acc = ACC[T.k], sobre = SOBRE[T.k], suave = PIE_ACC[T.k], M = T.magnitud;
  s.background = { color: acc };
  txt(s, [{ t: T.n + '  ·  ' + T.nombre.toUpperCase() }], 80, 50, 1000, 20, { font: HEAD, sz: 9.75, bold: true, tracking: 1.2, color: suave });
  txt(s, M.titulo, 78, 76, 1000, 58, { font: HEAD, sz: 30, bold: true, color: sobre });
  linea(s, 80, 156, 1120, 0, suave, 1);

  if (M.columnas) { magnitudColumnas(s, T, M, sobre, suave); }
  else if (M.escala) { magnitudEscala(s, T, M, sobre, suave); }
  else if (M.filas) { magnitudFilas(s, T, M, sobre, suave); }
  else {
  // tres cifras en columnas, todas medidas y el bloque centrado en vertical.
  // Una cifra puede llevar rótulo + detalle, o solo una frase (rótulo vacío).
  const N = M.cifras.length, wC = 1120 / N, wT = wC - 72;
  const lineaS = Math.ceil(pt(13.5) * 1.45);            // margen de una línea para fuentes de reemplazo
  const items = M.cifras.map(([num, rot, sub, fte]) => {
    const hR = rot ? alturaTexto(rot, wT, 16.5, HEAD, 1.2, true) : 0;
    const hS = alturaTexto(sub, wT, 13.5, BODY, 1.45);
    const hC = (rot ? hR + 10 : 0) + hS + lineaS;        // alto del texto de la columna
    return { num, rot, sub, fte, hR, hS, hC };
  });
  const hCmax = Math.max(...items.map(it => it.hC));
  const alto = 86 + 22 + hCmax + 10 + 16;
  const yMax = M.cierre ? 520 : 640;                      // con cierre, el bloque deja lugar abajo
  const y0 = Math.round(156 + (yMax - 156 - alto) / 2);
  items.forEach((it, i) => {
    const x = 80 + i * wC, xi = i ? x + 40 : x;
    if (i) linea(s, x, y0, 0, alto, suave, 1);
    txt(s, it.num, xi - 4, y0, wC - 30, 86, { font: HEAD, sz: 52, bold: true, color: sobre, lh: 1 });
    let y = y0 + 86 + 22;
    if (it.rot) {
      txt(s, it.rot, xi, y, wT, it.hR, { font: HEAD, sz: 16.5, bold: true, color: sobre, lh: 1.2 });
      y += it.hR + 10;
    }
    txt(s, it.sub, xi, y, wT, it.hS, { sz: 13.5, color: sobre, lh: 1.45 });
    // las fuentes quedan alineadas entre columnas
    if (it.fte) txt(s, fuente(it.fte), xi, y0 + 86 + 22 + hCmax + 10, wT, 16, { font: HEAD, sz: 8.25, bold: true, color: suave, tracking: 1 });
  });
  if (M.cierre) {
    linea(s, 80, 540, 1120, 0, suave, 1);
    const hCi = alturaTexto(M.cierre, 1120, 18, HEAD, 1.25, true);
    txt(s, M.cierre, 80, 560, 1120, hCi, { font: HEAD, sz: 18, bold: true, color: sobre, lh: 1.25 });
  }
  }
  txt(s, 'TIF2 · ' + PORTADA.autor, 80, 659, 500, 18, { sz: 9, color: suave });
  txt(s, String(n), 1140, 659, 60, 18, { sz: 9, color: suave, align: 'right' });
}

// dos columnas con rótulo (p. ej. a quiénes afecta / cuánto les llega), cifras apiladas
function magnitudColumnas(s, T, M, sobre, suave) {
  const N = M.columnas.length, gap = 80;
  const wC = (1120 - gap * (N - 1)) / N;
  const yTop = 188, yFin = 632;
  // alto de cada cifra (número + texto con margen + fuente)
  const cols = M.columnas.map(col => col.cifras.map(([num, texto, fte]) => {
    const hT = alturaTexto(texto, wC, 13.5, BODY, 1.4);
    const hTm = hT + Math.round(hT * 0.2);
    return { num, texto, fte, hT, hTm, h: 66 + hTm + 8 + 16 };
  }));
  // las filas se alinean entre columnas: cada fila mide lo que su cifra más alta
  const nFilas = Math.max(...cols.map(c => c.length));
  const altos = [...Array(nFilas)].map((_, r) => Math.max(...cols.map(c => (c[r] ? c[r].h : 0))));
  const hueco = 56, total = altos.reduce((a, b) => a + b, 0) + hueco * (nFilas - 1);
  const y0 = Math.round(yTop + 44 + (yFin - (yTop + 44) - total) / 2);
  M.columnas.forEach((col, i) => {
    const x = 80 + i * (wC + gap);
    if (i) linea(s, x - gap / 2, yTop, 0, yFin - yTop, suave, 1);
    txt(s, col.rotulo.toUpperCase(), x, yTop, wC, 20, { font: HEAD, sz: 12, bold: true, color: suave, tracking: 2 });
    let y = y0;
    cols[i].forEach((it, r) => {
      txt(s, it.num, x - 3, y, wC, 64, { font: HEAD, sz: 46, bold: true, color: sobre, lh: 1 });
      txt(s, it.texto, x, y + 66, wC, it.hT, { sz: 13.5, color: sobre, lh: 1.4 });
      txt(s, fuente(it.fte), x, y + 66 + it.hTm + 8, wC, 16, { font: HEAD, sz: 8.25, bold: true, color: suave, tracking: 1 });
      y += altos[r] + hueco;
    });
  });
}

// escala: de lo global a lo local en círculos que se achican, y abajo lo que implica
function magnitudEscala(s, T, M, sobre, suave) {
  const acc = ACC[T.k];
  const colW = 1120 / M.escala.length;
  const diam = [168, 140, 120], szN = [30, 25, 19.5];
  const yBase = 174 + diam[0];                         // los círculos apoyan en la misma línea
  let yFin = 0;
  M.escala.forEach(([num, rot, texto, fte], i) => {
    const cx = 80 + colW * i + colW / 2, d = diam[i] || 124;
    elipse(s, cx - d / 2, yBase - d, d, { fill: C.claro2 });
    txt(s, num, cx - d / 2, yBase - d, d, d, { font: HEAD, sz: szN[i] || 25, bold: true, color: acc, align: 'center', valign: 'middle' });
    if (i < M.escala.length - 1) txt(s, '→', 80 + colW * (i + 1) - 18, yBase - 62, 36, 40, { font: HEAD, sz: 24, bold: true, color: suave, align: 'center' });
    const w = colW - 50, x = cx - w / 2;
    txt(s, rot.toUpperCase(), x, yBase + 14, w, 20, { font: HEAD, sz: 10.5, bold: true, color: sobre, tracking: 1.5, align: 'center' });
    const hT = alturaTexto(texto, w, 12, BODY, 1.4);
    const hTm = hT + Math.round(hT * 0.25);
    txt(s, texto, x, yBase + 38, w, hT, { sz: 12, color: sobre, lh: 1.4, align: 'center' });
    yFin = Math.max(yFin, yBase + 38 + hTm + 6 + 16);
    txt(s, fuente(fte), x, yBase + 38 + hTm + 6, w, 16, { font: HEAD, sz: 8.25, bold: true, color: suave, tracking: 1, align: 'center' });
  });
  // notas: qué implica en la práctica
  const gap = 24, wN = (1120 - gap * (M.notas.length - 1)) / M.notas.length;
  const hTs = M.notas.map(([, t]) => alturaTexto(t, wN - 48, 12, BODY, 1.4));
  const hN = 22 + 24 + Math.max(...hTs.map(h => h + Math.round(h * 0.25))) + 8 + 16 + 20;
  const yN = Math.max(640 - hN, yFin + 22);
  M.notas.forEach(([tit, texto, fte], i) => {
    const x = 80 + i * (wN + gap);
    caja(s, x, yN, wN, hN, { fill: C.claro2, radio: 12 });
    txt(s, tit, x + 24, yN + 20, wN - 48, 24, { font: HEAD, sz: 14.25, bold: true, color: acc });
    txt(s, texto, x + 24, yN + 48, wN - 48, hTs[i], { sz: 12, color: C.tinta, lh: 1.4 });
    txt(s, fuente(fte), x + 24, yN + hN - 20 - 16, wN - 48, 16, { font: HEAD, sz: 8.25, bold: true, color: C.gris2, tracking: 1 });
  });
}

// cada fila es una cadena: cifra → consecuencia → por qué hay que evaluar la marcha
function magnitudFilas(s, T, M, sobre, suave) {
  const acc = ACC[T.k];
  const gapF = 36;
  const xC = [206, 562], wC = 286;                 // dos cifras
  const xM = 904, wM = 296;                        // tarjeta de la meta
  const xFl = [(206 + 286 + 562) / 2, (562 + 286 + 904) / 2];   // centro de cada flecha
  // margen de una línea extra: con fuentes de reemplazo (Quick Look) el texto
  // puede ocupar una línea más y no debe pisar la fuente
  const alto = (t, w) => alturaTexto(t, w, 12, BODY, 1.4) + Math.ceil(pt(12) * 1.4);
  // cada fila mide lo que ocupa su contenido más alto (cifras o tarjeta)
  const filas = M.filas.map(f => {
    const hTs = f.pasos.map(([, t]) => alto(t, wC));
    const hD = alto(f.meta[1], wM - 44);
    const hTm = alturaTexto(f.meta[0], wM - 44, 17.25, HEAD, 1.15, true);
    const hCard = 18 + hTm + 10 + hD + 8 + 16 + 22;
    const h = Math.max(...hTs.map(hT => 62 + hT + 8 + 16), hCard - 8);
    return { f, hTs, hD, hTm, hCard, h };
  });
  const total = filas.reduce((a, r) => a + r.h, 0) + gapF * (filas.length - 1);
  let y = M.cierre ? 180 : Math.max(180, Math.round(156 + (640 - 156 - total) / 2) + 8);
  filas.forEach(({ f, hTs, hD, hTm, hCard, h }, k) => {
    if (k) linea(s, 80, y - gapF / 2, 1120, 0, suave, 1);
    txt(s, f.rotulo.toUpperCase(), 80, y + 14, 120, 18, { font: HEAD, sz: 10.5, bold: true, color: suave, tracking: 1.5 });
    f.pasos.forEach(([num, texto, fte], i) => {
      const x = xC[i];
      txt(s, num, x, y, wC, 56, { font: HEAD, sz: 36, bold: true, color: sobre, lh: 1 });
      txt(s, texto, x, y + 62, wC, hTs[i], { sz: 12, color: sobre, lh: 1.4 });
      txt(s, fuente(fte), x, y + 62 + hTs[i] + 8, wC, 16, { font: HEAD, sz: 8.25, bold: true, color: suave, tracking: 1 });
      txt(s, '→', xFl[i] - 18, y + 6, 36, 40, { font: HEAD, sz: 24, bold: true, color: suave, align: 'center' });
    });
    const [tm, dm, fm] = f.meta;
    caja(s, xM, y - 8, wM, hCard, { fill: C.claro2, radio: 12 });
    txt(s, tm, xM + 22, y + 10, wM - 44, hTm, { font: HEAD, sz: 17.25, bold: true, color: acc, lh: 1.15 });
    const yDm = y + 10 + hTm + 10;
    txt(s, dm, xM + 22, yDm, wM - 44, hD, { sz: 12, color: C.tinta, lh: 1.4 });
    txt(s, fuente(fm), xM + 22, yDm + hD + 8, wM - 44, 16, { font: HEAD, sz: 8.25, bold: true, color: C.gris2, tracking: 1 });
    y += h + gapF;
  });
  if (M.cierre) txt(s, M.cierre, 80, 604, 1120, 34, { font: HEAD, sz: 18, bold: true, color: sobre });
}

// ---------------------------------------------------------------------------
// OBJETIVO — una frase y los atributos de lo que se obtiene
// ---------------------------------------------------------------------------
function objetivo(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], O = T.objetivo;
  encabezado(s, T, O.titulo);
  linea(s, 80, 156, 1120, 0, C.linea, 1);

  const plano = O.frase.replace(/\*\*/g, '');
  const hF = alturaTexto(plano, 1080, 24, BODY, 1.35);
  const hAt = Math.max(...O.atributos.map(([, d]) => alturaTexto(d, 1120 / O.atributos.length - 44, 13.5, BODY, 1.5)));
  const yF = Math.round(156 + (640 - 156 - (hF + 48 + 40 + 104 + hAt)) / 2);
  caja(s, 80, yF, 5, hF, { fill: acc });
  txt(s, tramosMarcados(O.frase, C.tinta, acc), 108, yF, 1080, hF, { sz: 24, lh: 1.35 });
  const yL = yF + hF + 48;
  linea(s, 80, yL, 1120, 0, C.linea, 1);

  const N = O.atributos.length, wC = 1120 / N;
  O.atributos.forEach(([t, d], i) => {
    const x = 80 + i * wC, xi = i ? x + 28 : x;
    if (i) linea(s, x, yL + 36, 0, 104 + hAt, C.linea, 1);
    txt(s, String(i + 1).padStart(2, '0'), xi, yL + 40, 60, 18, { font: HEAD, sz: 10.5, bold: true, color: acc, tracking: 1 });
    txt(s, t, xi, yL + 66, wC - 44, 36, { font: HEAD, sz: 22.5, bold: true, color: C.tinta });
    const hD = alturaTexto(d, wC - 44, 13.5, BODY, 1.5);
    txt(s, d, xi, yL + 110, wC - 44, hD, { sz: 13.5, color: C.cuerpo, lh: 1.5 });
  });
  pie(s, n);
}

// ---------------------------------------------------------------------------
// PROPUESTA EN LISTA — qué es, qué hace y su alcance
// ---------------------------------------------------------------------------
function propuestaLista(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], P = T.propuestaLista;
  encabezado(s, T, P.titulo);
  const hF = alturaTexto(P.frase, 700, 13.5, BODY, 1.5);
  txt(s, P.frase, 500, 84, 700, hF, { sz: 13.5, color: C.cuerpo, lh: 1.5 });
  const yL0 = Math.max(156, 84 + hF + 24);
  linea(s, 80, yL0, 1120, 0, C.linea, 1);

  const hFila = 76;
  const hCaja = 68;
  const total = P.items.length * hFila + 40 + hCaja;
  let y = Math.round(yL0 + (640 - yL0 - total) / 2);
  P.items.forEach((it, i) => {
    txt(s, String(i + 1).padStart(2, '0'), 80, y, 60, hFila, { font: HEAD, sz: 9.75, bold: true, color: acc, tracking: 1, valign: 'middle' });
    txt(s, tramosMarcados(it, C.tinta, acc), 150, y, 1050, hFila, { sz: 18, valign: 'middle' });
    y += hFila;
    linea(s, 80, y, 1120, 0, C.linea, 1);
  });
  y += 40;
  caja(s, 80, y, 1120, hCaja, { fill: C.noche });
  caja(s, 80, y, 5, hCaja, { fill: acc });
  txt(s, tramosMarcados(P.aclaracion, C.claro2, acc), 112, y, 1060, hCaja, { sz: 15, valign: 'middle' });
  pie(s, n);
}

// ---------------------------------------------------------------------------
// PROBLEMA CON FUENTES — cadena numerada (título, frase, fuente) y, en la
// columna de color, la idea que resume el problema
// ---------------------------------------------------------------------------
function problemaFuentes(pres, T, n) {
  const s = pres.addSlide();
  const acc = ACC[T.k], sobre = SOBRE[T.k], P = T.problemaGrilla;
  s.background = { color: C.crema };
  const xCol = 907;
  caja(s, xCol, 0, 1280 - xCol, 720, { fill: acc });
  encabezado(s, T, P.titulo);

  const xT = 150, wT = xCol - 64 - xT;
  const items = P.items.map(([t, d, f]) => ({ t, d, f, hD: alturaTexto(d, wT, 13.5, BODY, 1.45) }));
  const alto = it => 36 + it.hD + 6 + 16;
  const usado = items.reduce((a, it) => a + alto(it), 0);
  const hueco = Math.floor(Math.min(40, Math.max(18, (630 - 160 - usado) / (items.length - 1))));
  let y = Math.round(160 + (630 - 160 - usado - hueco * (items.length - 1)) / 2);
  items.forEach((it, i) => {
    const h = alto(it);
    if (i < items.length - 1) linea(s, 105, y + 40, 0, h + hueco - 40, C.linea, 1.5);
    elipse(s, 85, y, 40, { fill: C.crema, line: acc, lineW: 1.5 });
    txt(s, String(i + 1), 85, y, 40, 40, { font: HEAD, sz: 12, bold: true, color: acc, align: 'center', valign: 'middle' });
    txt(s, it.t, xT, y + 6, wT, 28, { font: HEAD, sz: 16.5, bold: true, color: C.tinta });
    txt(s, it.d, xT, y + 36, wT, it.hD, { sz: 13.5, color: C.cuerpo, lh: 1.45 });
    if (it.f) txt(s, it.f.toUpperCase(), xT, y + 36 + it.hD + 6, wT, 16, { font: HEAD, sz: 8.25, bold: true, color: C.gris2, tracking: 1 });
    y += h + hueco;
  });

  // columna de color: la idea que resume el problema y el número del tema
  const xo = xCol + 37, wo = 1280 - 37 - xo;
  const hB = alturaTexto(P.bajada, wo, 24, HEAD, 1.15, true);
  const yB = Math.round(330 - hB / 2);
  txt(s, 'EN SÍNTESIS', xo, yB - 44, wo, 20, { font: HEAD, sz: 12, bold: true, color: sobre, tracking: 2 });
  txt(s, P.bajada, xo, yB, wo, hB, { font: HEAD, sz: 24, bold: true, color: sobre, lh: 1.15 });
  txt(s, T.n, xo, 720 - 43 - 112, wo, 112, { font: HEAD, sz: 80, bold: true, color: sobre, lh: 0.9, valign: 'bottom' });
  pie(s, n, xCol - 64 - 60);
}

// ---------------------------------------------------------------------------
// OBJETIVO EN TARJETAS — la frase y los atributos como tarjetas numeradas
// ---------------------------------------------------------------------------
function objetivoTarjetas(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k], sobre = SOBRE[T.k], O = T.objetivo;
  encabezado(s, T, O.titulo);

  const plano = O.frase.replace(/\*\*/g, '');
  const hF = alturaTexto(plano, 1060, 21, BODY, 1.4);
  // margen extra bajo la frase: con fuentes de reemplazo (Quick Look) ocupa más líneas
  const margen = Math.round(hF * 0.25);
  const hRot = O.rotuloAtributos ? 34 : 0;
  const N = O.atributos.length, gap = 24, wC = (1120 - gap * (N - 1)) / N;
  const hDs = O.atributos.map(([, d]) => alturaTexto(d, wC - 56, 12.75, BODY, 1.5));
  const hCard = 28 + 36 + 22 + 32 + Math.max(...hDs) + 28;
  const yF = Math.round(160 + (640 - 160 - (hF + margen + 36 + hRot + hCard)) / 2);
  txt(s, tramosMarcados(O.frase, C.tinta, acc), 80, yF, 1060, hF + margen, { sz: 21, lh: 1.4 });

  let yC = yF + hF + margen + 36;
  if (O.rotuloAtributos) {
    txt(s, O.rotuloAtributos.toUpperCase(), 80, yC, 600, 20, { font: HEAD, sz: 10.5, bold: true, color: C.gris, tracking: 2 });
    yC += hRot;
  }
  O.atributos.forEach(([t, d], i) => {
    const x = 80 + i * (wC + gap);
    caja(s, x, yC, wC, hCard, { fill: C.tinte, radio: 16 });
    elipse(s, x + 28, yC + 28, 36, { fill: acc });
    txt(s, String(i + 1), x + 28, yC + 28, 36, 36, { font: HEAD, sz: 12, bold: true, color: sobre, align: 'center', valign: 'middle' });
    txt(s, t, x + 28, yC + 28 + 36 + 22, wC - 56, 30, { font: HEAD, sz: 18, bold: true, color: C.tinta });
    txt(s, d, x + 28, yC + 28 + 36 + 22 + 32, wC - 56, hDs[i], { sz: 12.75, color: C.cuerpo, lh: 1.5 });
  });
  pie(s, n);
}

// ---------------------------------------------------------------------------
// MATRIZ VISTA
// ---------------------------------------------------------------------------
function matrizVista(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k];
  encabezado(s, T, 'Matriz VISTA');

  // cada fila mide lo que ocupa su texto, con un mínimo de 88 px, y sus tres
  // elementos quedan centrados verticalmente dentro de ella
  let y = 172;
  T.vista.forEach(([letra, rotulo, cuerpo]) => {
    linea(s, 80, y, 1120, 0, C.linea, 1);
    const h = alturaTexto(cuerpo, 770, 12, BODY, 1.5);
    const fila = Math.max(88, h + 22);
    txt(s, letra, 80, y + (fila - 76) / 2, 90, 76, { font: HEAD, sz: 42, bold: true, color: acc, align: 'center', valign: 'middle' });
    txt(s, rotulo, 176, y + (fila - 24) / 2, 240, 24, { font: HEAD, sz: 12.75, bold: true, color: C.tinta, valign: 'middle' });
    txt(s, cuerpo, 430, y + (fila - h) / 2 + 1, 770, h, { sz: 12, color: C.tinta, lh: 1.5 });
    y += fila;
  });
  linea(s, 80, y, 1120, 0, C.linea, 1);

  pie(s, n);
}

// ---------------------------------------------------------------------------
// TABLA DE VALIDACIÓN — cuatro tarjetas
// ---------------------------------------------------------------------------
function tablaValidacion(pres, T, n) {
  const s = pres.addSlide();
  s.background = { color: C.crema };
  const acc = ACC[T.k];
  encabezado(s, T, 'Tabla de validación');

  // sobre ámbar el texto en blanco no contrasta: pastilla con texto oscuro
  const oscura = SOBRE[T.k] === C.noche;
  const tilde = oscura ? 'tilde_noche' : 'tilde_blanco';
  const colorPastilla = SOBRE[T.k];

  T.validacion.forEach(([pregunta, resp, cuerpo], i) => {
    const col = i % 2, fil = Math.floor(i / 2);
    const x = 80 + col * 571;
    const y = 188 + fil * 218;

    caja(s, x, y, 549, 196, { fill: C.tinte, radio: 14 });
    txt(s, pregunta, x + 32, y + 28, 395, 29, { font: HEAD, sz: 14.25, bold: true, color: C.tinta });

    caja(s, x + 459, y + 26, 62, 32, { fill: acc, radio: 16 });
    img(s, tilde, x + 470, y + 34, 16, 16);
    txt(s, resp, x + 489, y + 26, 28, 32, { font: HEAD, sz: 10.5, bold: true, color: colorPastilla, valign: 'middle' });

    const h = alturaTexto(cuerpo, 485, 12, BODY, 1.5);
    txt(s, cuerpo, x + 32, y + 67, 485, h, { sz: 12, color: C.cuerpo, lh: 1.5 });
  });

  pie(s, n);
}

// ---------------------------------------------------------------------------
// build/qa.html — previsualización y detector de desbordes
// ---------------------------------------------------------------------------
function qa(slides) {
  const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const bloques = slides.map((sl, i) => {
    const formas = sl.formas.map(f => {
      const base = `left:${f.x}px;top:${f.y}px;width:${f.w}px;height:${f.h}px`;
      if (f.t === 'rect') return `<div class="f" style="${base};background:${f.fill ? '#' + f.fill : 'transparent'};${f.line ? 'border:1px solid #' + f.line + ';' : ''}${f.radio ? 'border-radius:' + f.radio + 'px' : ''}"></div>`;
      if (f.t === 'ellipse') return `<div class="f" style="${base};border-radius:50%;background:#${f.fill || 'fff'};${f.line ? 'border:1.5px solid #' + f.line : ''}"></div>`;
      if (f.t === 'line') return `<div class="f" style="${base};background:#${f.color};min-width:1px;min-height:1px"></div>`;
      if (f.t === 'img') return `<img class="f" src="${f.src}" style="${base}">`;
      const html = f.tramos.map(r => `<span ${r.url ? 'title="' + r.url + '"' : ''} style="color:#${r.c || f.color || C.tinta};${r.b || f.bold ? 'font-weight:700' : ''}">${esc(r.t)}</span>`).join('');
      // sin lineSpacingMultiple PowerPoint interlinea ~1.2; el QA debe imitarlo
      const clave = mkey(f.tramos.map(r => r.t).join(''), f.w, f.sz || 12, f.font || BODY).replace(/&/g,'&amp;').replace(/"/g,'&quot;');
      return `<div class="f t" data-k="${clave}" data-w="${f.w}" data-h="${f.h}" style="${base};font-family:'${f.font || BODY}',sans-serif;font-size:${pt(f.sz || 12)}px;line-height:${f.lh || 1.2};text-align:${f.align || 'left'};${f.bold ? 'font-weight:700;' : ''}${f.italic ? 'font-style:italic;' : ''}${f.tracking ? 'letter-spacing:' + f.tracking / 2 + 'px;' : ''}${f.valign === 'middle' ? 'display:flex;align-items:center;justify-content:' + ({ center: 'center', right: 'flex-end' }[f.align] || 'flex-start') + ';' : ''}">${html}</div>`;
    }).join('');
    return `<section><h2>${i + 1} · ${esc(sl.titulo)}</h2><div class="s" style="background:#${sl.bg || C.crema}">${formas}</div></section>`;
  }).join('\n');

  return `<!doctype html><meta charset="utf-8"><title>QA · Pitch Deck TIF2</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;700&family=Space+Grotesk:wght@400;500;700&display=swap">
<style>
 body{margin:0;background:#EEF1F6;font-family:system-ui;padding:24px}
 section{margin:0 auto 28px;width:${W}px}
 h2{font:600 13px system-ui;color:#5B6472;margin:0 0 6px}
 .s{position:relative;width:${W}px;height:${H}px;overflow:hidden;box-shadow:0 2px 14px rgba(10,22,40,.14)}
 .f{position:absolute;box-sizing:border-box}
 .t{white-space:pre-wrap;overflow-wrap:break-word}
 .desborde{outline:2px solid #E5484D;background:rgba(229,72,77,.12)}
 #r{position:fixed;right:16px;top:16px;background:#0A1628;color:#fff;padding:12px 16px;border-radius:10px;font:12px system-ui;z-index:9;max-width:320px}
</style>
${bloques}
<div id="r">midiendo…</div>
<script>
 document.fonts.ready.then(()=>{
  let mal=0, det=[];
  document.querySelectorAll('.t').forEach(el=>{
    const dec = el.scrollHeight - (+el.dataset.h);
    if(dec > 12){ mal++; el.classList.add('desborde');
      det.push(el.closest('section').querySelector('h2').textContent + ' +' + dec + 'px'); }
  });
  document.getElementById('r').innerHTML = mal ? '<b>'+mal+' desborde(s)</b><br>'+det.join('<br>') : 'Sin desbordes (tolerancia 12px)';
 });
</script>`;
}

// ---------------------------------------------------------------------------
// MAIN
// ---------------------------------------------------------------------------
function main() {
  const pres = new PptxGenJS();
  pres.defineLayout({ name: 'TIF', width: px(W), height: px(H) });
  pres.layout = 'TIF';
  pres.author = PORTADA.autor;
  pres.title = 'TIF2 · Presentación de problemáticas';

  const slides = [];
  const cerrar = (titulo, bg) => { slides.push({ titulo, bg, formas: vista }); vista = []; };

  portada(pres);                              cerrar('Portada', C.noche);

  let n = 2;
  for (const T of TEMAS) {
    capitulo(pres, T);                        cerrar(T.n + ' Capítulo', ACC[T.k]); n++;
    if (T.problemaGrilla || T.problemaCadena) {
      if (T.problemaCadena) problemaCadena(pres, T, n);
      else problemaGrilla(pres, T, n);
      cerrar(T.n + ' El problema'); n++;
      if (T.magnitud) { magnitud(pres, T, n); cerrar(T.n + ' Magnitud', ACC[T.k]); n++; }
      objetivoTarjetas(pres, T, n);           cerrar(T.n + ' Objetivo'); n++;
      if (T.propuesta) { propuesta(pres, T, n); cerrar(T.n + ' La propuesta'); n++; }
    } else {
      problema(pres, T, n);                   cerrar(T.n + ' El problema'); n++;
      if (T.propuesta) { propuesta(pres, T, n); cerrar(T.n + ' La propuesta'); n++; }
    }
    arquitectura(pres, T, n);                 cerrar(T.n + ' Arquitectura'); n++;
    if (T.validacionMedicion) { validacionMedicion(pres, T, n); cerrar(T.n + ' Validación de mediciones'); n++; }
    matrizVista(pres, T, n);                  cerrar(T.n + ' Matriz VISTA'); n++;
    tablaValidacion(pres, T, n);              cerrar(T.n + ' Tabla de validación'); n++;
  }

  fs.mkdirSync(BUILD, { recursive: true });
  fs.writeFileSync(path.join(BUILD, 'qa.html'), qa(slides));

  return pres.writeFile({ fileName: SALIDA }).then(() => {
    console.log('pptx   ', SALIDA, '(' + slides.length + ' slides)');
    console.log('qa     ', path.join(BUILD, 'qa.html'));
    if (nuevas.length) {
      console.log('\ntexto sin medición exacta (' + nuevas.length + ') — revisar en qa.html:');
      nuevas.forEach(k => console.log('  ·', k.split('|').slice(3).join('|').slice(0, 80)));
    }
  });
}

// node deck.js genera el deck de problemáticas; require('./deck') expone el diseño
// para otros decks (pitch.js) sin generar nada.
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });

const tomarVista = () => { const v = vista; vista = []; return v; };
module.exports = {
  W, H, px, pt, C, ACC, SOBRE, PIE_ACC, TINTE, HEAD, BODY, FUENTES, nuevas, BUILD,
  alturaTexto, anchoPastilla, caja, elipse, linea, txt, img, encabezado, pie,
  fuente, tramosMarcados, problemaGrilla, magnitud, validacionMedicion, qa, tomarVista,
};
