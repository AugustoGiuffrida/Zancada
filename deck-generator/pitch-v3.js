// ---------------------------------------------------------------------------
// PITCH DECK v3 · Zancada — estructura Celita (portada, resumen, problema,
// valor, arquitectura, competidores, ¿cuánto?) + magnitud.
//
//   node pitch-v3.js     escribe ../pitch-deck-marcha/TIF2-Pitch-Marcha-v3.pptx y build/pitch-v3.html
//
// Mismo diseño que pitch.js (deck anterior). Texto en pitch-v3-contenido.js.
// ---------------------------------------------------------------------------

const fs = require('fs');
const path = require('path');
const PptxGenJS = require('pptxgenjs');
const D = require('./deck');
const P = require('./pitch-v3-contenido');

const { C, HEAD, BODY, caja, elipse, linea, txt, img, alturaTexto, fuente } = D;

const SALIDA = process.env.SALIDA || path.join(__dirname, '..', 'pitch-deck-marcha', 'TIF2-Pitch-Marcha-v3.pptx');
const TOTAL = 8;
const f = v => v * 0.75;

const N = C.noche, CR = C.claro2, OR = 'E4572E', ROSA = 'FDE3DA', TINTE = 'F2F0E9';
const LI = C.linea, GR = C.gris, G2 = C.gris2, BLANCO = 'FFFFFF';
const SUAVE = 'FBD9CE', FILETE = 'F19F86';

const marcar = (s, acc, negrita) => String(s).split(/\*\*(.+?)\*\*/g)
  .map((t, i) => (i % 2 ? { t, c: acc, ...(negrita ? { b: true } : {}) } : { t })).filter(r => r.t);
const unaLinea = (sz, lh) => Math.ceil(sz * 4 / 3 * lh);
const rotulo = (s, texto, x, y, w, color, sz = 9) =>
  txt(s, texto, x, y, w, 16, { font: HEAD, sz, bold: true, color, tracking: 1.6 });

function marco(pres, n, { titulo, naranja }) {
  // títulos simples, como Celita: solo el nombre de la sección. Mayúsculas espaciadas, como los rótulos del
  // deck anterior, pero al tamaño grande y con el color oscuro de siempre (pedidos de Augusto, 2026-11-28).
  // El texto va centrado en vertical dentro de su caja y el punto se centra en esa misma caja,
  // para que queden alineados en cualquier visor.
  const s = pres.addSlide();
  const tinta = naranja ? CR : N, suave = naranja ? SUAVE : G2;
  s.background = { color: naranja ? OR : C.crema };
  const yT = 62, hT = 50, dP = 20;
  elipse(s, 96, yT + (hT - dP) / 2, dP, { fill: naranja ? N : OR });
  txt(s, titulo.toUpperCase(), 96 + dP + 16, yT, 1040, hT, { font: HEAD, sz: f(40), bold: true, color: tinta, tracking: 4.8, valign: 'middle' });
  img(s, naranja ? 'pz_logo_crema' : 'pz_logo_noche', 96, 667, 76, 13.15);
  txt(s, String(n).padStart(2, '0') + ' / ' + TOTAL, 1084, 666, 100, 16,
    { font: HEAD, sz: f(12), bold: true, color: suave, tracking: 1.1, align: 'right' });
  return s;
}

// 1 · PORTADA
function portada(pres) {
  const s = pres.addSlide();
  s.background = { color: OR };
  txt(s, P.portada.eyebrow, 96, 72, 700, 20, { font: HEAD, sz: f(15), bold: true, color: CR, tracking: 1.9 });
  img(s, 'pz_logo_portada', 96, 222, 944, 164);
  txt(s, P.portada.lema, 96, 458, 1000, 40, { font: HEAD, sz: f(30), bold: true, color: CR });
  const pie = 'F8C6B6';
  // pie en dos renglones: autor y profesor a la izquierda; carrera y aclaración de asistencia a la derecha
  txt(s, P.portada.autor, 96, 628, 500, 18, { sz: f(13), color: pie });
  txt(s, P.portada.profesor, 96, 650, 500, 18, { sz: f(13), color: pie });
  txt(s, P.portada.carrera, 684, 628, 500, 18, { sz: f(13), color: pie, align: 'right' });
  txt(s, P.portada.asistencia, 684, 650, 500, 18, { sz: f(13), color: pie, align: 'right' });
}

// 2 · RESUMEN EJECUTIVO — lista de dos afirmaciones numeradas
function resumen(pres, n) {
  // la lista de dos afirmaciones numeradas a la izquierda y, a la derecha, una ilustración en un marco
  // redondeado: el cuadro de video con el paciente, las articulaciones detectadas, el ángulo de rodilla
  // y su curva (elegido por Augusto, 2026-11-28)
  const s = marco(pres, n, { titulo: 'Resumen ejecutivo' });
  const its = P.resumen.items, xI = 812, wI = 372, hI = wI * 470 / 384, yI = 150;
  caja(s, xI, yI, wI, hI, { fill: ROSA, radio: 26 });
  img(s, 'pz_escena', xI, yI, wI, hI);
  // Cada ítem reserva una línea de más: si el visor no tiene DM Sans y usa una fuente más ancha,
  // el texto ocupa un renglón extra y no debe tocar el filete que separa los dos ítems.
  const x = 172, w = 600, sz = f(21), lh = 1.45, gap = 24, extra = Math.ceil(21 * lh * 1.6);
  const hs = its.map(t => alturaTexto(t.replace(/\*\*/g, ''), w, sz, BODY, lh) + extra);
  let y = yI + Math.max(0, (hI - hs.reduce((a, h) => a + h, 0) - gap * 2) / 2);
  its.forEach((t, i) => {
    if (i) { linea(s, 96, y, 676, 0, LI, 0.75); y += gap; }
    elipse(s, 96, y, 52, { fill: OR });
    txt(s, String(i + 1), 96, y, 52, 52, { font: HEAD, sz: f(24), bold: true, color: CR, align: 'center', valign: 'middle' });
    txt(s, marcar(t, OR, true), x, y + 4, w, hs[i], { sz, color: N, lh });
    y += hs[i] + gap;
  });
}

// 3 · PROBLEMA — cuatro puntos en grilla de 2 × 2
function problema(pres, n) {
  const s = marco(pres, n, { titulo: 'El problema' });
  const Pr = P.problema;
  const wC = 522, gap = 44, x0 = 96;
  const alto = Pr.items.map(([t, d]) => ({
    hT: alturaTexto(t, wC, f(21), HEAD, 1.2, true),
    hD: alturaTexto(d, wC, f(16), BODY, 1.5),
  }));
  const mD = unaLinea(f(16), 1.5);
  const altoItem = a => 18 + 26 + a.hT + 10 + a.hD + mD + 14;
  const yFila = [176, 176 + Math.max(altoItem(alto[0]), altoItem(alto[1])) + 30];
  Pr.items.forEach(([t, d, fte], i) => {
    const x = x0 + (i % 2) * (wC + gap), a = alto[i];
    let y = yFila[Math.floor(i / 2)];
    linea(s, x, y, wC, 0, LI, 1.5);
    y += 18;
    txt(s, '0' + (i + 1), x, y, 60, 16, { font: HEAD, sz: f(13), bold: true, color: OR, tracking: 1.1 });
    y += 26;
    txt(s, t, x, y, wC, a.hT, { font: HEAD, sz: f(21), bold: true, color: N, lh: 1.2 });
    y += a.hT + 10;
    txt(s, d, x, y, wC, a.hD, { sz: f(16), color: GR, lh: 1.5 });
    y += a.hD + mD;
    if (fte) txt(s, fuente(fte), x, y, wC, 14, { font: HEAD, sz: f(10.5), bold: true, color: G2, tracking: 0.9 });
  });
  s.addNotes(Pr.notas);
}

// 4 · MAGNITUD (igual que el deck anterior)
function magnitud(pres, n) {
  const s = marco(pres, n, { titulo: 'Magnitud', naranja: true });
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
      txt(s, c.num, xC[k], yc, wC + 20, 50, { font: HEAD, sz: f(46), bold: true, color: CR, lh: 1 });
      txt(s, c.texto, xC[k], yc + 54, wC, c.h, { sz: f(15), color: CR, lh: 1.45 });
      txt(s, fuente(c.fte), xC[k], yc + 54 + c.h + mC, wC + 20, 14, { font: HEAD, sz: f(10.5), bold: true, color: SUAVE, tracking: 0.9 });
      img(s, 'pz_flecha_crema', xF[k], yc + 22, 28, 16);
    });
    caja(s, xT, yc, wT, hTarj, { fill: CR, radio: 14 });
    txt(s, mT, xT + 20, yc + 18, wTi, 23, { font: HEAD, sz: f(19), bold: true, color: OR });
    txt(s, mD, xT + 20, yc + 49, wTi, hMD, { sz: f(14), color: N, lh: 1.45 });
    txt(s, fuente(mF), xT + 20, yc + 49 + hMD + mTj, wTi, 14, { font: HEAD, sz: f(10.5), bold: true, color: G2, tracking: 0.9 });
    y += alto;
  });
}

// 5 · EL VALOR — cuatro tarjetas con dibujo
function valor(pres, n) {
  // seis valores en dos filas de tres: banda de color con el dibujo, título y una línea.
  // Las bandas alternan tres tonos del naranja (fuerte, medio y rosa); cada dibujo tiene su versión por tono.
  const s = marco(pres, n, { titulo: 'El valor' });
  const BANDAS = [[OR, '_or'], [FILETE, '_medio'], [ROSA, '_rosa'], [FILETE, '_medio'], [ROSA, '_rosa'], [OR, '_or']];
  const gap = 24, gapY = 20, w = (1088 - 2 * gap) / 3, y0 = 146, hDib = 126, wTx = w - 44;
  const items = P.valor.items.map(([d, t, x]) => ({ d, t, x, hT: alturaTexto(t, wTx, f(20), HEAD, 1.2, true), h: alturaTexto(x, wTx, f(15), BODY, 1.5) }));
  const hTmax = Math.max(...items.map(it => it.hT));
  const alto = hDib + 15 + hTmax + 5 + Math.max(...items.map(it => it.h)) + 12;
  items.forEach((it, i) => {
    const x = 96 + (i % 3) * (w + gap), y = y0 + Math.floor(i / 3) * (alto + gapY), [fondo, suf] = BANDAS[i];
    caja(s, x, y, w, alto, { fill: BLANCO, radio: 18 });
    caja(s, x, y, w, hDib, { fill: fondo, radio: 18 });
    caja(s, x, y + hDib - 20, w, 20, { fill: fondo });
    caja(s, x, y, w, alto, { line: LI, lineW: 0.75, radio: 18 });
    img(s, it.d + suf, x + (w - 160) / 2, y + 3, 160, 120);
    txt(s, it.t, x + 22, y + hDib + 15, wTx, it.hT, { font: HEAD, sz: f(20), bold: true, color: N, lh: 1.2 });
    txt(s, it.x, x + 22, y + hDib + 15 + hTmax + 5, wTx, it.h, { sz: f(15), color: GR, lh: 1.5 });
  });
  s.addNotes(P.valor.notas);
}

function arquitectura(pres, n) {
  // diagrama de flujo: celular → modelo de pose → dos modalidades de análisis en paralelo → revisión → historial.
  // Todas las columnas tienen el mismo alto. Cada tarjeta va en un tono del naranja y lleva su dibujo en una
  // zona un poco más oscura del mismo color (arriba; a la izquierda en las dos modalidades).
  // Sin recuadro de fondo ni línea de tecnologías (pedidos de Augusto, 2026-11-28).
  const A = P.arquitectura;
  const s = marco(pres, n, { titulo: 'Arquitectura' });
  const y0 = 184, H = 344, gA = 20, gF = 32, wC = 184, wM = 180, wA = 268, wR = 176, wH = 176, yc = y0 + H / 2;
  const xM = 96 + wC + gA, xA = xM + wM + gF, xR = xA + wA + gF, xH = xR + wR + gA;
  // [fondo, título, texto, zona del dibujo]
  const T_OR = [OR, CR, 'FDEDE7', 'D64A22'], T_MED = [FILETE, N, '3D2B26', 'EC8D70'], T_ROSA = [ROSA, N, GR, 'FAD0C2'];
  const unicas = [[A.celular, 96, wC, T_OR, 'pz_tripode_or'], [A.modelo, xM, wM, T_MED, 'pz_pose_medio'],
    [A.revision, xR, wR, T_MED, 'pz_revisor_medio'], [A.historial, xH, wH, T_ROSA, 'pz_evolucion_rosa']];
  const hT = Math.max(...unicas.map(([[t], , w]) => alturaTexto(t, w - 36, f(18), HEAD, 1.2, true)));
  unicas.forEach(([[t, d], x, w, [fondo, cT, cD, zona], dib]) => {
    const wT = w - 36, hZ = 138;
    caja(s, x, y0, w, H, { fill: fondo, radio: 20 });
    caja(s, x, y0, w, hZ, { fill: zona, radio: 20 });
    caja(s, x, y0 + hZ - 22, w, 22, { fill: zona });
    img(s, dib, x + (w - 152) / 2, y0 + (hZ - 114) / 2, 152, 114);
    txt(s, t, x + 18, y0 + hZ + 20, wT, alturaTexto(t, wT, f(18), HEAD, 1.2, true), { font: HEAD, sz: f(18), bold: true, color: cT, lh: 1.2 });
    txt(s, d, x + 18, y0 + hZ + 20 + hT + 8, wT, alturaTexto(d, wT, f(14.5), BODY, 1.45), { sz: f(14.5), color: cD, lh: 1.45 });
  });
  const hA = (H - 16) / 2, yA = [y0, y0 + hA + 16], yAc = yA.map(y => y + hA / 2), wZ = 112;
  A.modos.forEach(([t, d], i) => {
    const wT = wA - wZ - 18 - 16, [fondo, cT, cD, zona] = T_ROSA;
    caja(s, xA, yA[i], wA, hA, { fill: fondo, radio: 20 });
    caja(s, xA, yA[i], wZ, hA, { fill: zona, radio: 20 });
    caja(s, xA + wZ - 22, yA[i], 22, hA, { fill: zona });
    img(s, ['pz_envivo_rosa', 'pz_grabacion_rosa'][i], xA + (wZ - 104) / 2, yA[i] + (hA - 78) / 2, 104, 78);
    const hTi = alturaTexto(t, wT, f(18), HEAD, 1.2, true), hD = alturaTexto(d, wT, f(14.5), BODY, 1.45), yT = yA[i] + (hA - hTi - 6 - hD) / 2;
    txt(s, t, xA + wZ + 16, yT, wT, hTi, { font: HEAD, sz: f(18), bold: true, color: cT, lh: 1.2 });
    txt(s, d, xA + wZ + 16, yT + hTi + 6, wT, hD, { sz: f(14.5), color: cD, lh: 1.45 });
  });
  // conectores: celular → modelo → (dos modalidades) → revisión → historial
  const flecha = (x, y) => img(s, 'pz_flecha_gris', x, y - 7, 18, 14);
  flecha(xM - 19, yc);
  linea(s, xM + wM + 3, yc, 11, 0, G2, 1.5);
  linea(s, xM + wM + 14, yAc[0], 0, yAc[1] - yAc[0], G2, 1.5);
  yAc.forEach(y => { flecha(xA - 19, y); linea(s, xA + wA + 3, y, 11, 0, G2, 1.5); });
  linea(s, xA + wA + 14, yAc[0], 0, yAc[1] - yAc[0], G2, 1.5);
  flecha(xR - 19, yc);
  flecha(xH - 19, yc);
  s.addNotes(A.notas);
}

// 7 · COMPETIDORES — cuadro de fortalezas y debilidades
function competencia(pres, n) {
  const K = P.competencia;
  const s = marco(pres, n, { titulo: 'Competidores' });
  const xs = [120, 360, 776], ws = [220, 392, 392];
  K.columnas.forEach((c, i) => rotulo(s, c, xs[i], 170, ws[i], G2));
  let y = 196;
  K.filas.forEach(([o, q, c]) => {
    const hs = [alturaTexto(o, ws[0], f(18), HEAD, 1.2, true), alturaTexto(q, ws[1], f(15), BODY, 1.4), alturaTexto(c, ws[2], f(15), BODY, 1.4)];
    const alto = 48 + Math.max(...hs);
    linea(s, 96, y, 1088, 0, LI, 0.75);
    txt(s, o, xs[0], y + (alto - hs[0]) / 2, ws[0], hs[0], { font: HEAD, sz: f(18), bold: true, color: N, lh: 1.2 });
    [q, c].forEach((t, k) => txt(s, t, xs[k + 1], y + (alto - hs[k + 1]) / 2, ws[k + 1], hs[k + 1], { sz: f(15), color: GR, lh: 1.4 }));
    y += alto;
  });
  y += 12;
  const [q, c] = K.propia;
  const hs = [alturaTexto(q, ws[1], f(15.5), BODY, 1.4, true), alturaTexto(c, ws[2], f(15.5), BODY, 1.4, true)];
  const alto = 52 + Math.max(22, ...hs);
  caja(s, 96, y, 1088, alto, { fill: ROSA, line: OR, lineW: 1.1, radio: 14 });
  img(s, 'pz_logo_noche', xs[0], y + (alto - 22.1) / 2, 128, 22.15);
  [q, c].forEach((t, k) => txt(s, t, xs[k + 1], y + (alto - hs[k]) / 2, ws[k + 1], hs[k], { sz: f(15.5), bold: true, color: N, lh: 1.4 }));
  s.addNotes(K.notas);
}

// 8 · ¿CUÁNTO? — fases en una línea de tiempo y recursos
function cuanto(pres, n) {
  // fases con su duración (en meses desde el inicio) y recursos por rubro
  const Q = P.cuanto;
  const s = marco(pres, n, { titulo: '¿Cuánto?' });
  const xL = 96, xT = 468, wT = 332, nM = Q.fases.reduce((m, [, , ini, dur]) => Math.max(m, ini + dur), 0), wM = wT / nM, hF = 103;
  txt(s, Q.resumen, 132, 122, 800, 22, { font: HEAD, sz: f(16), bold: true, color: OR });
  let y = 184;
  rotulo(s, 'FASES', xL, y, 200, G2);
  for (let i = 0; i < nM; i++) txt(s, 'MES ' + (i + 1), xT + i * wM, y, wM, 14, { font: HEAD, sz: f(10.5), bold: true, color: G2, tracking: 0.8, align: 'center' });
  y += 28;
  Q.fases.forEach(([t, d, ini, dur], i) => {
    const yf = y + i * hF;
    linea(s, xL, yf, xT + wT - xL, 0, LI, 0.75);
    txt(s, [{ t: '0' + (i + 1) + '  ', c: OR }, { t }], xL, yf + 16, 360, 22, { font: HEAD, sz: f(17), bold: true, color: N });
    txt(s, d, xL + 30, yf + 42, 326, alturaTexto(d, 326, f(15), BODY, 1.4), { sz: f(15), color: GR, lh: 1.4 });
    caja(s, xT, yf + 52, wT, 12, { fill: TINTE, radio: 6 });
    caja(s, xT + ini * wM, yf + 52, dur * wM, 12, { fill: OR, radio: 6 });
    txt(s, String(dur).replace('.', ',') + (dur > 1 ? ' meses' : ' mes'), xT, yf + 18, wT, 20, { font: HEAD, sz: f(14), bold: true, color: N, align: 'right' });
  });
  const yFin = y + Q.fases.length * hF;
  linea(s, xL, yFin, xT + wT - xL, 0, LI, 0.75);
  // recursos
  const xR = 848, wR = 336, yR = 184, hs = Q.recursos.map(([, d]) => alturaTexto(d, wR - 56, f(14.5), BODY, 1.4));
  const hCont = 62 + hs.reduce((a, h) => a + 25 + h + 10, 0) + 8;
  caja(s, xR, yR, wR, Math.max(yFin - yR, hCont), { fill: ROSA, radio: 18 });
  rotulo(s, 'RECURSOS', xR + 28, yR + 26, wR - 56, OR, f(12));
  let yy = yR + 62;
  Q.recursos.forEach(([r, d], i) => {
    txt(s, r, xR + 28, yy, wR - 56, 22, { font: HEAD, sz: f(16.5), bold: true, color: N });
    txt(s, d, xR + 28, yy + 25, wR - 56, hs[i], { sz: f(14.5), color: GR, lh: 1.4 });
    yy += 25 + hs[i] + 10;
  });
  s.addNotes(Q.notas);
}

function main() {
  const pres = new PptxGenJS();
  pres.defineLayout({ name: 'TIF', width: D.px(D.W), height: D.px(D.H) });
  pres.layout = 'TIF';
  pres.author = P.autor;
  pres.title = 'Pitch deck · ' + P.nombre;

  const slides = [];
  const cerrar = (titulo, bg) => slides.push({ titulo, bg, formas: D.tomarVista() });
  portada(pres);          cerrar('P01 Portada', OR);
  resumen(pres, 2);       cerrar('P02 Resumen');
  problema(pres, 3);      cerrar('P03 Problema');
  magnitud(pres, 4);      cerrar('P04 Magnitud', OR);
  valor(pres, 5);         cerrar('P05 Valor');
  arquitectura(pres, 6);  cerrar('P06 Arquitectura');
  competencia(pres, 7);   cerrar('P07 Competidores');
  cuanto(pres, 8);        cerrar('P08 ¿Cuánto?');

  fs.mkdirSync(D.BUILD, { recursive: true });
  fs.writeFileSync(path.join(D.BUILD, 'pitch-v3.html'), D.qa(slides));
  return pres.writeFile({ fileName: SALIDA }).then(() => {
    console.log('pptx   ', SALIDA, '(' + slides.length + ' slides)');
    if (D.nuevas.length) console.log('texto sin medición exacta:', D.nuevas.length);
  });
}

main().catch(e => { console.error(e); process.exit(1); });
