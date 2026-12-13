// ---------------------------------------------------------------------------
// ARTE — genera los SVG de los assets que se dibujan por código
//
//   node arte.js          escribe assets-svg/*.svg
//
// Después hay que rasterizarlos a PNG 3× (ver rasterizar.html).
// ---------------------------------------------------------------------------

const fs = require('fs');
const path = require('path');

const ACC = { mar: 'FF6B4A', son: '8B7CF6', doc: 'F2B138', log: '2EC4B6' };
const SVG = path.join(__dirname, 'assets-svg');

const envolver = (w, h, cuerpo) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${cuerpo}</svg>`;

// ---------------------------------------------------------------------------
// mini_mar · flexión de rodilla a lo largo del ciclo de marcha
//
// Reemplaza a la onda de audio bajo los objetivos, que era idéntica a la de
// sonificación. La curva es una suma de gaussianas (lisa en todos sus puntos,
// sin quiebres): la onda chica de la respuesta de carga y el pico de la
// oscilación. Tres ciclos centrados, que se desvanecen hacia los extremos, y
// un marcador en cada pico: es una señal medida, no un adorno.
// ---------------------------------------------------------------------------
function rodilla(t) {
  let v = 0;
  for (let k = -1; k <= 1; k++) {                    // periódica
    const u = t - Math.floor(t) + k;
    v += 0.32 * Math.exp(-Math.pow((u - 0.13) / 0.085, 2));
    v += 1.00 * Math.exp(-Math.pow((u - 0.72) / 0.135, 2));
  }
  return v;
}

function miniMarcha(color, fondo) {
  const w = 346, h = 70, ciclos = 3, ancho = w / ciclos;
  const base = 60, alto = 48, fase = 0.72 - 0.5;      // pico al centro de cada ciclo
  const y = x => base - rodilla(x / ancho + fase) * alto;

  let d = '';
  for (let x = 0; x <= w; x += 0.5) d += (x ? 'L' : 'M') + x.toFixed(1) + ' ' + y(x).toFixed(2);

  const picos = [0, 1, 2].map(c => (c + 0.5) * ancho);
  const marcas = picos.map(x =>
    `<circle cx="${x.toFixed(1)}" cy="${y(x).toFixed(1)}" r="3.4" fill="#${fondo}" stroke="#${color}" stroke-width="1.8"/>`).join('');

  return envolver(w, h,
    `<defs><linearGradient id="f" gradientUnits="userSpaceOnUse" x1="0" x2="${w}">` +
      `<stop offset="0" stop-color="#${color}" stop-opacity="0"/>` +
      `<stop offset=".16" stop-color="#${color}" stop-opacity="1"/>` +
      `<stop offset=".84" stop-color="#${color}" stop-opacity="1"/>` +
      `<stop offset="1" stop-color="#${color}" stop-opacity="0"/></linearGradient></defs>` +
    `<path d="${d}" fill="none" stroke="url(#f)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>` +
    marcas);
}

// ---------------------------------------------------------------------------
// ic_node3_mar · figura caminando con marcadores
//
// El ícono anterior se leía como un compás. Éste es una persona caminando en
// plano sagital, con cadera, rodilla y tobillo de la pierna analizada marcados
// como puntos: los marcadores que sigue el sistema.
// ---------------------------------------------------------------------------
function iconoPierna(color) {
  const cadera = [23, 25.5], rodilla = [29.5, 32.5], tobillo = [27.5, 41];
  const punto = p => `<circle cx="${p[0]}" cy="${p[1]}" r="2.1" fill="#${color}"/>`;
  return envolver(48, 48,
    `<g fill="none" stroke="#${color}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">` +
      `<circle cx="25.5" cy="8" r="3.3"/>` +                                   // cabeza
      `<path d="M24.6 13.6L23 25.5"/>` +                                       // tronco
      `<path d="M24.3 16.2l6 4.6 3.2 5.2"/>` +                                 // brazo adelante
      `<path d="M24.3 16.2l-5.6 4.4-1.2 6"/>` +                                // brazo atrás
      `<path d="M23 25.5l6.5 7-2 8.5h4.6"/>` +                                 // pierna adelante + pie
      `<path d="M23 25.5l-3 8.6-6.4 5.6 2.4 2.6"/>` +                          // pierna atrás + pie
    `</g>` + punto(cadera) + punto(rodilla) + punto(tobillo));
}

// ---------------------------------------------------------------------------
function main() {
  fs.mkdirSync(SVG, { recursive: true });
  const escribir = (n, s) => { fs.writeFileSync(path.join(SVG, n + '.svg'), s); console.log('  ', n); };

  console.log('marcha:');
  escribir('mini_mar', miniMarcha(ACC.mar, '0A1628'));
  escribir('ic_node3_mar', iconoPierna('FFFFFF'));   // nodo destacado: va en blanco
  // onda_mar NO se genera acá: es el conector original (assets-svg/onda_mar_original.svg)
}

main();
