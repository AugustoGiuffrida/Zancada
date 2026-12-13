// ---------------------------------------------------------------------------
// Arte del pitch deck: el gráfico de flexión de rodilla (figura para el deck)
// y las marcas candidatas para la identidad del proyecto.
//
//   node arte-portada.js      escribe los SVG en assets-svg/
//   (después rasterizar con build/rasterizar.html, escala 3)
// ---------------------------------------------------------------------------
const fs = require('fs'), path = require('path');
const W = 427, H = 534;

// figura caminando: misma geometría que el ícono ic_node3_mar (lienzo 48), escalada
const E = 8.4, OX = 213.5 - 23.5 * E, OY = 46 - 4.7 * E;
const p = (x, y) => [OX + x * E, OY + y * E];
const f = ([x, y]) => x.toFixed(1) + ' ' + y.toFixed(1);
const tramo = pts => 'M' + pts.map(q => f(p(...q))).join(' L');

// flexión de rodilla en un ciclo (suma de gaussianas, como mini_mar)
function rodilla(t) {
  let v = 0;
  for (let k = -1; k <= 1; k++) {
    const u = t - Math.floor(t) + k;
    v += 0.32 * Math.exp(-Math.pow((u - 0.13) / 0.085, 2));
    v += 1.00 * Math.exp(-Math.pow((u - 0.72) / 0.135, 2));
  }
  return v;
}

const OUT = path.join(__dirname, 'assets-svg');

// ---------------------------------------------------------------------------
// C · gráfico de flexión de rodilla a lo largo de un ciclo de marcha, como figura
// de tesis: grilla, área bajo la curva, línea de despegue y pico. Los textos
// (ejes, fases, título) los pone pitch.js con las fuentes del deck.
// Área del gráfico dentro de la tarjeta: x 56..391, y 150..430.
// ---------------------------------------------------------------------------
function grafico() {
  const X0 = 56, X1 = 391, Y0 = 150, Y1 = 430, MAXG = 70;
  const deg = t => rodilla(t) * 60;                         // 60° de pico en el balanceo
  const X = t => X0 + t * (X1 - X0), Y = g => Y1 - g / MAXG * (Y1 - Y0);
  let d = '', area = `M${X(0)} ${Y1}`;
  for (let i = 0; i <= 400; i++) {
    const t = i / 400, pt_ = `${X(t).toFixed(2)} ${Y(deg(t)).toFixed(2)}`;
    d += (i ? ' L' : 'M') + pt_; area += ' L' + pt_;
  }
  area += ` L${X(1)} ${Y1} Z`;
  const grid = [0, 20, 40, 60].map(g => `<line x1="${X0}" y1="${Y(g)}" x2="${X1}" y2="${Y(g)}" stroke="#D9D6CF" stroke-width="1"/>`).join('');
  const ticks = [0, 0.2, 0.4, 0.6, 0.8, 1].map(t => `<line x1="${X(t)}" y1="${Y1}" x2="${X(t)}" y2="${Y1 + 6}" stroke="#8A8E97" stroke-width="1"/>`).join('');
  const tDesp = 0.6, tPico = 0.72;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">` +
    `<rect x="${X(tDesp)}" y="${Y0}" width="${X(1) - X(tDesp)}" height="${Y1 - Y0}" fill="#F2F0E9"/>` +   // fase de balanceo
    grid +
    `<path d="${area}" fill="#E4572E" fill-opacity="0.10"/>` +
    `<line x1="${X(tDesp)}" y1="${Y0}" x2="${X(tDesp)}" y2="${Y1}" stroke="#8A8E97" stroke-width="1" stroke-dasharray="3 4"/>` +
    `<line x1="${X0}" y1="${Y1}" x2="${X1}" y2="${Y1}" stroke="#4B4F58" stroke-width="1.2"/>` + ticks +
    `<path d="${d}" fill="none" stroke="#E4572E" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<circle cx="${X(tPico)}" cy="${Y(deg(tPico))}" r="6" fill="#FBFAF7" stroke="#E4572E" stroke-width="3"/>` +
    `</svg>`;
}
fs.writeFileSync(path.join(OUT, 'grafico_rodilla.svg'), grafico());

// ---------------------------------------------------------------------------
// MARCAS · tres candidatas, lienzo 240 x 240, trazo geométrico, sin figura humana.
// Se dibujan en crema para ir sobre el naranja de la portada.
// ---------------------------------------------------------------------------
const M = 240, cc = 120;
const marca = cuerpo => `<svg xmlns="http://www.w3.org/2000/svg" width="${M}" height="${M}" viewBox="0 0 ${M} ${M}">${cuerpo}</svg>`;
const CR = 'F7F5F0', NA = 'E4572E';

// 1 · ángulo articular: dos segmentos desde un vértice y el arco que mide el ángulo
function marcaAngulo() {
  const v = [101, 162], a = Math.PI * 1.32, b = Math.PI * 1.88, L = 96, r = 44;
  const p1 = [v[0] + L * Math.cos(a), v[1] + L * Math.sin(a)], p2 = [v[0] + L * Math.cos(b), v[1] + L * Math.sin(b)];
  const q1 = [v[0] + r * Math.cos(a), v[1] + r * Math.sin(a)], q2 = [v[0] + r * Math.cos(b), v[1] + r * Math.sin(b)];
  return marca(
    `<path d="M${p1} L${v} L${p2}" fill="none" stroke="#${CR}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M${q1} A${r} ${r} 0 0 1 ${q2}" fill="none" stroke="#${CR}" stroke-width="7" stroke-linecap="round"/>` +
    `<circle cx="${v[0]}" cy="${v[1]}" r="13" fill="#${NA}" stroke="#${CR}" stroke-width="7"/>`);
}

// 2 · zancada: dos pisadas como trazos inclinados y desfasados, con la curva del paso
function marcaZancada() {
  const paso = (x, y) => `<path d="M${x} ${y} l34 -14" stroke="#${CR}" stroke-width="16" stroke-linecap="round"/>`;
  return marca(
    `<path d="M48 158 C 78 60, 150 60, 192 110" fill="none" stroke="#${CR}" stroke-width="9" stroke-linecap="round" stroke-dasharray="1 18"/>` +
    paso(40, 176) + paso(166, 124) +
    `<circle cx="192" cy="110" r="11" fill="#${NA}" stroke="#${CR}" stroke-width="7"/>`);
}

// 3 · monograma Z: la letra construida con dos apoyos y la diagonal del paso
function marcaZ() {
  return marca(
    `<g fill="none" stroke="#${CR}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round">` +
      `<path d="M62 64 H178 L62 176 H178"/>` +
    `</g>` +
    `<circle cx="120" cy="120" r="12" fill="#${NA}" stroke="#${CR}" stroke-width="7"/>`);
}

fs.writeFileSync(path.join(OUT, 'marca_angulo.svg'), marcaAngulo());
fs.writeFileSync(path.join(OUT, 'marca_zancada.svg'), marcaZancada());
fs.writeFileSync(path.join(OUT, 'marca_z.svg'), marcaZ());
