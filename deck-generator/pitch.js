// ---------------------------------------------------------------------------
// PITCH DECK · Zancada (análisis de la marcha)
//
//   node arte-pitch.js   rasteriza el logotipo y los dibujos (assets/pz_*.png)
//   node pitch.js        escribe ../TIF2-Pitch-Marcha.pptx y build/pitch.html
//
// El diseño sale de las slides aprobadas en Claude Design
// (pitch-deck-marcha/diseno): medidas en píxeles de un lienzo de 1280 × 720.
// Usa las primitivas de deck.js (formas, texto medido y QA). El texto está en
// pitch-contenido.js.
// ---------------------------------------------------------------------------

const fs = require('fs');
const path = require('path');
const PptxGenJS = require('pptxgenjs');
const D = require('./deck');
const P = require('./pitch-contenido');

const { C, HEAD, BODY, caja, elipse, linea, txt, img, alturaTexto, fuente } = D;

const SALIDA = process.env.SALIDA || path.join(__dirname, '..', 'TIF2-Pitch-Marcha.pptx');
const TOTAL = 10;
const f = v => v * 0.75;                       // tamaño del diseño (px) → puntos

const N = C.noche, CR = C.claro2, OR = 'E4572E', ROSA = 'FDE3DA', TINTE = 'F2F0E9';
const LI = C.linea, GR = C.gris, G2 = C.gris2, BLANCO = 'FFFFFF';
const SUAVE = 'FBD9CE';                         // texto secundario sobre naranja
const FILETE = 'F19F86';                        // filete sobre naranja (crema al 55 %)

// '**texto**' → tramos con el color de acento (y negrita si se pide)
const marcar = (s, acc, negrita) => String(s).split(/\*\*(.+?)\*\*/g)
  .map((t, i) => (i % 2 ? { t, c: acc, ...(negrita ? { b: true } : {}) } : { t })).filter(r => r.t);

// rótulo en mayúsculas con espaciado, como las volantas del diseño
// una línea de margen antes de las fuentes: las fuentes de reemplazo ocupan más y el texto puede crecer una línea
const unaLinea = (sz, lh) => Math.ceil(sz * 4 / 3 * lh);

const rotulo = (s, texto, x, y, w, color, sz = 9) =>
  txt(s, texto, x, y, w, 16, { font: HEAD, sz, bold: true, color, tracking: 1.6 });

// ---------------------------------------------------------------------------
// Marco común: volanta con el punto, título, logotipo chico y número de slide
// ---------------------------------------------------------------------------
function marco(pres, n, { volanta, titulo, naranja, tituloW = 1088 }) {
  const s = pres.addSlide();
  const tinta = naranja ? CR : N, suave = naranja ? SUAVE : G2;
  s.background = { color: naranja ? OR : C.crema };
  elipse(s, 96, 63.5, 9, { fill: naranja ? N : OR });
  rotulo(s, volanta, 115, 59, 900, suave, f(13));
  let hT = 0;
  if (titulo) {
    hT = alturaTexto(titulo, tituloW, f(40), HEAD, 1.1, true);
    txt(s, titulo, 96, 88, tituloW, hT, { font: HEAD, sz: f(40), bold: true, color: tinta, lh: 1.1 });
  }
  img(s, naranja ? 'pz_logo_crema' : 'pz_logo_noche', 96, 667, 76, 13.15);
  txt(s, String(n).padStart(2, '0') + ' / ' + TOTAL, 1084, 666, 100, 16,
    { font: HEAD, sz: f(12), bold: true, color: suave, tracking: 1.1, align: 'right' });
  return { s, hT };
}

// ---------------------------------------------------------------------------
// 1 · PORTADA — el logotipo es la portada
// ---------------------------------------------------------------------------
function portada(pres) {
  const s = pres.addSlide();
  s.background = { color: OR };
  txt(s, P.portada.eyebrow, 96, 72, 700, 20, { font: HEAD, sz: f(15), bold: true, color: CR, tracking: 1.9 });
  img(s, 'pz_logo_portada', 96, 222, 944, 164);
  txt(s, P.portada.lema, 96, 458, 1000, 40, { font: HEAD, sz: f(30), bold: true, color: CR });
  const pie = 'F8C6B6';                         // FBD9CE al 85 % sobre el naranja
  txt(s, P.portada.autor, 96, 650, 500, 18, { sz: f(13), color: pie });
  txt(s, P.portada.carrera, 684, 650, 500, 18, { sz: f(13), color: pie, align: 'right' });
}

// ---------------------------------------------------------------------------
// 2 · RESUMEN — una afirmación grande y tres datos que la sostienen
// ---------------------------------------------------------------------------
function resumen(pres, n) {
  const { s } = marco(pres, n, { volanta: 'RESUMEN EJECUTIVO' });
  const R = P.resumen;
  const hF = alturaTexto(R.frase.replace(/\*\*/g, ''), 1040, f(56), HEAD, 1.1, true);
  txt(s, marcar(R.frase, OR), 96, 176, 1040, hF, { font: HEAD, sz: f(56), bold: true, color: N, lh: 1.1 });
  linea(s, 96, 372, 1088, 0, LI, 0.75);
  const wC = (1088 - 96) / 3;
  R.datos.forEach(([rot, tit, texto], i) => {
    const x = 96 + i * (wC + 48);
    let y = 406;
    rotulo(s, rot, x, y, wC, OR);
    y += 15 + 10;
    const hTi = alturaTexto(tit, wC, f(22), HEAD, 1.2, true);
    txt(s, tit, x, y, wC, hTi, { font: HEAD, sz: f(22), bold: true, color: N, lh: 1.2 });
    y += hTi + 10;
    txt(s, texto, x, y, wC, alturaTexto(texto, wC, f(16), BODY, 1.5), { sz: f(16), color: GR, lh: 1.5 });
  });
}

// ---------------------------------------------------------------------------
// 3 · PROBLEMA — título y bajada a la izquierda, cuatro puntos en grilla
// ---------------------------------------------------------------------------
function problema(pres, n) {
  const { s } = marco(pres, n, { volanta: 'EL PROBLEMA' });
  const Pr = P.problema;
  const hT = alturaTexto(Pr.titulo, 330, f(40), HEAD, 1.1, true);
  txt(s, Pr.titulo, 96, 88, 330, hT, { font: HEAD, sz: f(40), bold: true, color: N, lh: 1.1 });
  const hB = alturaTexto(P.problemaBajada.replace(/\*\*/g, ''), 330, f(22), HEAD, 1.3);
  txt(s, marcar(P.problemaBajada, OR, true), 96, 88 + hT + 22, 330, hB, { font: HEAD, sz: f(22), color: GR, lh: 1.3 });

  const wC = 325, x0 = 490;
  const alto = Pr.items.map(([t, d]) => ({
    hT: alturaTexto(t, wC, f(21), HEAD, 1.2, true),
    hD: alturaTexto(d, wC, f(15.5), BODY, 1.5),
  }));
  const mD = unaLinea(f(15.5), 1.5);
  const altoItem = a => 18 + 16 + 10 + a.hT + 10 + a.hD + mD + 14;
  const yFila = [96, 96 + Math.max(altoItem(alto[0]), altoItem(alto[1])) + 46];
  Pr.items.forEach(([t, d, fte], i) => {
    const x = x0 + (i % 2) * (wC + 44), a = alto[i];
    let y = yFila[Math.floor(i / 2)];
    linea(s, x, y, wC, 0, i ? LI : OR, 1.5);
    y += 18;
    txt(s, '0' + (i + 1), x, y, 60, 16, { font: HEAD, sz: f(13), bold: true, color: OR, tracking: 1.1 });
    y += 16 + 10;
    txt(s, t, x, y, wC, a.hT, { font: HEAD, sz: f(21), bold: true, color: N, lh: 1.2 });
    y += a.hT + 10;
    txt(s, d, x, y, wC, a.hD, { sz: f(15.5), color: GR, lh: 1.5 });
    y += a.hD + mD;
    txt(s, fuente(fte), x, y, wC, 14, { font: HEAD, sz: f(10.5), bold: true, color: G2, tracking: 0.9 });
  });
}

// ---------------------------------------------------------------------------
// 4 · MAGNITUD — fondo naranja, de la cifra a la necesidad de evaluar la marcha
// ---------------------------------------------------------------------------
function magnitud(pres, n) {
  const { s } = marco(pres, n, { volanta: 'EL PROBLEMA EN NÚMEROS', titulo: P.magnitud.titulo, naranja: true });
  // columnas: rótulo 96 · cifra · flecha 28 · cifra · flecha 28 · tarjeta 330, con 20 de separación
  const xC = [212, 533], wC = 253, xF = [485, 806], xT = 854, wT = 330, wTi = wT - 40;
  let y = 184;
  P.magnitud.filas.forEach(fila => {
    const [c1, c2] = fila.pasos, [mT, mD, mF] = fila.meta;
    const cifras = [c1, c2].map(([num, texto, fte]) => ({ num, texto, fte, h: alturaTexto(texto, wC, f(15), BODY, 1.45) }));
    const hMD = alturaTexto(mD, wTi, f(14), BODY, 1.45);
    const mC = unaLinea(f(15), 1.45), mTj = unaLinea(f(14), 1.45);
    const hTarj = 18 + 23 + 8 + hMD + mTj + 13 + 18;
    const hCol = Math.max(...cifras.map(c => 46 + 8 + c.h + mC + 14));
    const alto = 26 + Math.max(hCol, hTarj) + 26;

    linea(s, 96, y, 1088, 0, FILETE, 0.75);
    const yc = y + 26;
    rotulo(s, fila.rotulo.toUpperCase(), 96, yc + 14, 96, SUAVE);
    cifras.forEach((c, k) => {
      // la caja de la cifra llega hasta la flecha: sin el espaciado negativo del diseño necesita más ancho
      txt(s, c.num, xC[k], yc, wC + 20, 50, { font: HEAD, sz: f(46), bold: true, color: CR, lh: 1 });
      txt(s, c.texto, xC[k], yc + 46 + 8, wC, c.h, { sz: f(15), color: CR, lh: 1.45 });
      txt(s, fuente(c.fte), xC[k], yc + 46 + 8 + c.h + mC, wC + 20, 14, { font: HEAD, sz: f(10.5), bold: true, color: SUAVE, tracking: 0.9 });
      img(s, 'pz_flecha_crema', xF[k], yc + 22, 28, 16);
    });
    caja(s, xT, yc, wT, hTarj, { fill: CR, radio: 14 });
    txt(s, mT, xT + 20, yc + 18, wTi, 23, { font: HEAD, sz: f(19), bold: true, color: OR });
    txt(s, mD, xT + 20, yc + 18 + 23 + 8, wTi, hMD, { sz: f(14), color: N, lh: 1.45 });
    txt(s, fuente(mF), xT + 20, yc + 18 + 23 + 8 + hMD + mTj, wTi, 14, { font: HEAD, sz: f(10.5), bold: true, color: G2, tracking: 0.9 });
    y += alto;
  });
}

// ---------------------------------------------------------------------------
// 5 · SOLUCIÓN — tres tarjetas con un dibujo de línea en el trazo del logotipo
// ---------------------------------------------------------------------------
function solucion(pres, n) {
  const { s } = marco(pres, n, { volanta: 'LA SOLUCIÓN', titulo: P.solucion.titulo });
  const w = (1088 - 56) / 3, y = 196, hDib = 220, wTx = w - 52;
  const items = P.solucion.items.map(([d, t, x]) => ({ d, t, x, h: alturaTexto(x, wTx, f(15.5), BODY, 1.5) }));
  const alto = hDib + 24 + 26 + 10 + Math.max(...items.map(it => it.h)) + 28;
  items.forEach((it, i) => {
    const x = 96 + i * (w + 28), fondo = i === 1 ? ROSA : TINTE;
    caja(s, x, y, w, alto, { fill: BLANCO, radio: 18 });
    caja(s, x, y, w, hDib, { fill: fondo, radio: 18 });
    caja(s, x, y + hDib - 20, w, 20, { fill: fondo });          // esquinas de abajo rectas
    caja(s, x, y, w, alto, { line: LI, lineW: 0.75, radio: 18 });
    img(s, it.d, x + (w - 200) / 2, y + 35, 200, 150);
    txt(s, it.t, x + 26, y + hDib + 24, wTx, 26, { font: HEAD, sz: f(21), bold: true, color: N });
    txt(s, it.x, x + 26, y + hDib + 24 + 26 + 10, wTx, it.h, { sz: f(15.5), color: GR, lh: 1.5 });
  });
}

// ---------------------------------------------------------------------------
// 6 · PRODUCTO — tres pantallas del celular (maqueta)
// ---------------------------------------------------------------------------
function producto(pres, n) {
  const { s } = marco(pres, n, { volanta: 'EL PRODUCTO', titulo: P.producto.titulo });
  const wC = 1088 / 3;
  P.producto.items.forEach(([pantalla, t, d], i) => {
    const cx = 96 + wC * (i + 0.5);
    img(s, pantalla, cx - 105, 156, 210, 400);
    txt(s, [{ t: '0' + (i + 1) + '   ', c: OR }, { t }], cx - wC / 2, 572, wC, 24, { font: HEAD, sz: f(19), bold: true, color: N, align: 'center' });
    txt(s, d, cx - wC / 2, 602, wC, 20, { sz: f(14.5), color: GR, align: 'center' });
  });
  s.addNotes(P.producto.notas);
}

// ---------------------------------------------------------------------------
// 7 · CÓMO FUNCIONA — el registro alimenta dos modalidades, en vivo y diferida
// ---------------------------------------------------------------------------
function funcionamiento(pres, n) {
  const { s } = marco(pres, n, { volanta: 'CÓMO FUNCIONA', titulo: P.funcionamiento.titulo });
  const F = P.funcionamiento;
  const x0 = 340, wP = (844 - 3 * 26) / 4, wTx = wP - 36;
  const altoPaso = pasos => Math.max(116, ...pasos.map(([, d]) => 16 + 24 + 6 + alturaTexto(d, wTx, f(14.5), BODY, 1.4) + 16));

  let y = 184;
  F.carriles.forEach(([rot, pasos], c) => {
    if (c) y += 40;
    rotulo(s, rot, x0, y, 844, OR);
    y += 15 + 12;
    const h = altoPaso(pasos);
    pasos.forEach(([t, d, dest], i) => {
      const x = x0 + i * (wP + 26);
      caja(s, x, y, wP, h, { fill: dest ? ROSA : BLANCO, line: dest ? OR : LI, lineW: 1.1, radio: 14 });
      txt(s, t, x + 18, y + 16, wTx, 24, { font: HEAD, sz: f(17.5), bold: true, color: N });
      txt(s, d, x + 18, y + 16 + 24 + 6, wTx, alturaTexto(d, wTx, f(14.5), BODY, 1.4), { sz: f(14.5), color: GR, lh: 1.4 });
      if (i < pasos.length - 1) img(s, 'pz_flecha_gris', x + wP + 4, y + 40, 18, 14);
    });
    y += h;
  });

  // tarjeta del registro: acompaña el alto de los dos carriles
  caja(s, 96, 184, 200, y - 184, { fill: N, radio: 18 });
  img(s, 'pz_registro', 118, 206, 80, 64);
  const [rT, rD] = F.registro;
  txt(s, rT, 118, 282, 156, 26, { font: HEAD, sz: f(20), bold: true, color: CR });
  txt(s, rD, 118, 320, 156, alturaTexto(rD, 156, f(14), BODY, 1.45), { sz: f(14), color: 'C9CCD2', lh: 1.45 });

  elipse(s, 96, 566, 10, { fill: OR });
  txt(s, marcar(F.nota, N, true), 118, 557, 1000, 26, { sz: f(17), color: N });
}

// ---------------------------------------------------------------------------
// 8 · COMPETENCIA — tabla, con la fila de Zancada resaltada
// ---------------------------------------------------------------------------
function competencia(pres, n) {
  const { s } = marco(pres, n, { volanta: 'COMPETENCIA', titulo: P.competencia.titulo });
  const K = P.competencia;
  const xs = [120, 392, 792], ws = [240, 368, 368];
  K.columnas.forEach((c, i) => rotulo(s, c, xs[i], 176, ws[i], G2));
  let y = 176 + 15 + 12;
  K.filas.forEach(([o, q, c]) => {
    const hs = [alturaTexto(o, ws[0], f(18), HEAD, 1.2, true), alturaTexto(q, ws[1], f(15.5), BODY, 1.4), alturaTexto(c, ws[2], f(15.5), BODY, 1.4)];
    const alto = 34 + Math.max(...hs);
    linea(s, 96, y, 1088, 0, LI, 0.75);
    txt(s, o, xs[0], y + (alto - hs[0]) / 2, ws[0], hs[0], { font: HEAD, sz: f(18), bold: true, color: N, lh: 1.2 });
    [q, c].forEach((t, k) => txt(s, t, xs[k + 1], y + (alto - hs[k + 1]) / 2, ws[k + 1], hs[k + 1], { sz: f(15.5), color: GR, lh: 1.4 }));
    y += alto;
  });
  y += 6;
  const [q, c] = K.propia;
  const hs = [alturaTexto(q, ws[1], f(16), BODY, 1.4, true), alturaTexto(c, ws[2], f(16), BODY, 1.4, true)];
  const alto = 40 + Math.max(22, ...hs);
  caja(s, 96, y, 1088, alto, { fill: ROSA, line: OR, lineW: 1.1, radio: 14 });
  img(s, 'pz_logo_noche', xs[0], y + (alto - 22.1) / 2, 128, 22.15);
  [q, c].forEach((t, k) => txt(s, t, xs[k + 1], y + (alto - hs[k]) / 2, ws[k + 1], hs[k], { sz: f(16), bold: true, color: N, lh: 1.4 }));
}

// ---------------------------------------------------------------------------
// 9 · DIFERENCIAL — fondo naranja, tres columnas con el número grande
// ---------------------------------------------------------------------------
function diferencial(pres, n) {
  const { s } = marco(pres, n, { volanta: 'DIFERENCIAL', titulo: P.diferencial.titulo, naranja: true });
  linea(s, 96, 166, 1088, 0, FILETE, 0.75);
  const wC = 1088 / 3, y0 = 262;
  P.diferencial.items.forEach(([t, d], i) => {
    const x = 96 + i * wC + (i ? 36 : 0), w = wC - (i ? 72 : 36);
    if (i) linea(s, 96 + i * wC, y0, 0, 270, FILETE, 0.75);
    txt(s, '0' + (i + 1), x, y0, w, 72, { font: HEAD, sz: f(72), bold: true, color: CR, lh: 1 });
    let y = y0 + 72 + 26;
    const hT = alturaTexto(t, w, f(28), HEAD, 1.15, true);
    txt(s, t, x, y, w, hT, { font: HEAD, sz: f(28), bold: true, color: CR, lh: 1.15 });
    y += hT + 16;
    txt(s, d, x, y, w, alturaTexto(d, w, f(17), BODY, 1.5), { sz: f(17), color: CR, lh: 1.5 });
  });
  s.addNotes(P.diferencial.notas);
}

// ---------------------------------------------------------------------------
// 10 · PLAN DE VALIDACIÓN — dos estudios y el alcance del MVP
// ---------------------------------------------------------------------------
function validacion(pres, n) {
  const { s } = marco(pres, n, { volanta: 'VALIDACIÓN', titulo: P.validacion.titulo });
  const V = P.validacion, w = (1088 - 28) / 2, wTx = w - 64, y = 184;
  const hDs = V.items.map(([, d]) => alturaTexto(d, wTx, f(16.5), BODY, 1.5));
  const alto = 30 + 18 + 14 + 34 + 14 + Math.max(...hDs) + 30;
  V.items.forEach(([t, d, m], i) => {
    const x = 96 + i * (w + 28);
    caja(s, x, y, w, alto, { fill: BLANCO, line: LI, lineW: 0.75, radio: 18 });
    txt(s, '0' + (i + 1), x + 32, y + 30, 60, 18, { font: HEAD, sz: f(13), bold: true, color: OR, tracking: 1.1 });
    const wPa = Math.round(m.length * 8.2 + 26);         // ancho holgado: con espaciado no entra en la medida de anchoPastilla
    caja(s, x + w - 32 - wPa, y + 27, wPa, 24, { fill: ROSA, radio: 12 });
    txt(s, m, x + w - 32 - wPa, y + 27, wPa, 24, { font: HEAD, sz: f(11.5), bold: true, color: OR, tracking: 1.1, align: 'center', valign: 'middle' });
    txt(s, t, x + 32, y + 62, wTx, 34, { font: HEAD, sz: f(28), bold: true, color: N });
    txt(s, d, x + 32, y + 62 + 34 + 14, wTx, hDs[i], { sz: f(16.5), color: GR, lh: 1.5 });
  });
  const [aR, aT] = V.alcance, yA = 478;
  const hA = alturaTexto(aT, 1060, f(24), HEAD, 1.3, true);
  caja(s, 96, yA, 4, 6 + 15 + 8 + hA + 6, { fill: OR });
  rotulo(s, aR, 124, yA + 6, 600, G2);
  txt(s, aT, 124, yA + 6 + 15 + 8, 1060, hA, { font: HEAD, sz: f(24), bold: true, color: N, lh: 1.3 });
}

// ---------------------------------------------------------------------------
function main() {
  const pres = new PptxGenJS();
  pres.defineLayout({ name: 'TIF', width: D.px(D.W), height: D.px(D.H) });
  pres.layout = 'TIF';
  pres.author = P.autor;
  pres.title = 'Pitch deck · ' + P.nombre;

  const slides = [];
  const cerrar = (titulo, bg) => slides.push({ titulo, bg, formas: D.tomarVista() });

  portada(pres);              cerrar('P01 Portada', OR);
  resumen(pres, 2);           cerrar('P02 Resumen');
  problema(pres, 3);          cerrar('P03 Problema');
  magnitud(pres, 4);          cerrar('P04 Magnitud', OR);
  solucion(pres, 5);          cerrar('P05 Solución');
  producto(pres, 6);          cerrar('P06 Producto');
  funcionamiento(pres, 7);    cerrar('P07 Cómo funciona');
  competencia(pres, 8);       cerrar('P08 Competencia');
  diferencial(pres, 9);       cerrar('P09 Diferencial', OR);
  validacion(pres, 10);       cerrar('P10 Plan de validación');

  fs.mkdirSync(D.BUILD, { recursive: true });
  fs.writeFileSync(path.join(D.BUILD, 'pitch.html'), D.qa(slides));
  return pres.writeFile({ fileName: SALIDA }).then(() => {
    console.log('pptx   ', SALIDA, '(' + slides.length + ' slides)');
    if (D.nuevas.length) console.log('texto sin medición exacta:', D.nuevas.length);
  });
}

main().catch(e => { console.error(e); process.exit(1); });
