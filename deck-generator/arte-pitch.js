// ---------------------------------------------------------------------------
// Arte del pitch (marca Zancada y dibujos de las slides), rasterizado con
// Chrome headless sobre fondo transparente:
//
//   node arte-pitch.js            escribe assets/pz_*.png
//
// Los dibujos salen de las slides diseñadas en Claude Design
// (pitch-deck-marcha/diseno). El texto de las slides va nativo en el pptx;
// acá solo queda lo que no se puede dibujar con formas de PowerPoint.
// ---------------------------------------------------------------------------
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
const ASSETS = path.join(__dirname, 'assets');
const TMP = path.join(__dirname, 'build', 'arte-pitch');
const ESCALA = 3;
const N = '#15171C', CR = '#F7F5F0', OR = '#E4572E', LI = '#D9D6CF', G2 = '#8A8E97';

// logotipo 1B: z entera y el punto detectado en la última a
const logo = (ink, punto, trazo, r) => `<svg width="100%" height="100%" viewBox="0 0 578 100" style="display:block;overflow:visible"><g fill="none" stroke="${ink}" stroke-width="${trazo}" stroke-linecap="round" stroke-linejoin="round"><path d="M7 35 H57 L7 93 H57"/><circle cx="116" cy="64" r="29"/><circle cx="366" cy="64" r="29"/><circle cx="454" cy="64" r="29"/><circle cx="542" cy="64" r="29"/><path d="M145 35 V93 M395 35 V93 M571 35 V93 M483 7 V93"/><path d="M175 35 V93 M175 64 A29 29 0 0 1 233 64 V93"/><path d="M314.2 45.4 A29 29 0 1 0 314.2 82.6"/></g><circle cx="542" cy="64" r="${r}" fill="${punto}"/></svg>`;

// celular en trípode
const tripode = (tinta, trazo, rLente) => `<svg width="100%" height="100%" viewBox="0 0 200 150" fill="none" stroke="${tinta}" stroke-width="${trazo}" stroke-linecap="round" stroke-linejoin="round">
<rect x="58" y="22" width="84" height="50" rx="9"/><circle cx="128" cy="47" r="${rLente}" fill="${OR}" stroke="none"/>
<path d="M100 72 V92 M100 92 L68 138 M100 92 L132 138 M100 92 V138"/></svg>`;

// esqueleto de perfil como lo dibuja el modelo de pose; la rodilla adelantada lleva el acento
function esqueleto(acento, tinta = CR) {
  const P = { hom: [100, 72], cad: [98, 150], codo1: [114, 110], mun1: [120, 142], codo2: [86, 110], mun2: [78, 140], rod1: [120, 204], tob1: [110, 262], rod2: [86, 208], tob2: [62, 254] };
  const seg = [['hom', 'cad'], ['hom', 'codo1'], ['codo1', 'mun1'], ['hom', 'codo2'], ['codo2', 'mun2'], ['cad', 'rod1'], ['rod1', 'tob1'], ['cad', 'rod2'], ['rod2', 'tob2']];
  return `<g stroke="${tinta}" stroke-width="4" stroke-linecap="round" fill="none">${seg.map(([a, z]) => `<path d="M${P[a]} L${P[z]}"/>`).join('')}<circle cx="100" cy="40" r="14"/></g>
${Object.entries(P).map(([k, [x, y]]) => `<circle cx="${x}" cy="${y}" r="${k === 'rod1' ? 8 : 5}" fill="${k === 'rod1' ? acento : tinta}"/>`).join('')}`;
}
const telefono = (fondo, pantalla) => `<div style="width:210px;height:400px;border-radius:32px;background:${N};padding:10px;box-sizing:border-box">
<div style="width:100%;height:100%;border-radius:25px;background:${fondo};overflow:hidden;position:relative">${pantalla}</div></div>`;

const ARTE = {
  pz_logo_portada: [944, 164, logo(CR, N, 14, 10)],
  pz_logo_noche: [578, 100, logo(N, OR, 16, 11)],
  pz_logo_crema: [578, 100, logo(CR, N, 16, 11)],
  pz_tripode: [200, 150, tripode(N, 6, 7)],
  pz_registro: [80, 64, tripode(CR, 9, 8)],
  pz_rodilla: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M78 16 L104 76 L84 136" stroke="${N}" stroke-width="6"/>
<path d="M95.7 56.7 A21 21 0 0 0 97.4 95.9" stroke="${OR}" stroke-width="4"/>
<circle cx="78" cy="16" r="9" fill="${N}"/><circle cx="84" cy="136" r="9" fill="${N}"/><circle cx="104" cy="76" r="12" fill="${OR}"/>
<text x="74" y="84" text-anchor="end" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${OR}" stroke="none">138°</text></svg>`],
  pz_evolucion: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M24 20 V128 H184" stroke="${LI}" stroke-width="4"/>
<path d="M50 104 L92 88 L134 66 L170 38" stroke="${N}" stroke-width="6"/>
<circle cx="50" cy="104" r="9" fill="${N}"/><circle cx="92" cy="88" r="9" fill="${N}"/><circle cx="134" cy="66" r="9" fill="${N}"/><circle cx="170" cy="38" r="12" fill="${OR}"/></svg>`],
  // revisión de eventos: marcas sobre la línea de tiempo, una corrida por el profesional
  pz_revision: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M20 100 H180" stroke="${LI}" stroke-width="4"/>
<path d="M44 74 V126 M88 74 V126 M164 74 V126" stroke="${N}" stroke-width="6"/>
<path d="M112 74 V126" stroke="${G2}" stroke-width="4" stroke-dasharray="4 9"/>
<path d="M134 68 V132" stroke="${OR}" stroke-width="6"/><circle cx="134" cy="62" r="10" fill="${OR}"/>
<path d="M104 40 H124 M117 33 L124 40 L117 47" stroke="${OR}" stroke-width="4"/></svg>`],
  // medición durante la consulta: la curva del ángulo en la pantalla del celular
  pz_envivo: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="34" y="28" width="132" height="94" rx="13" stroke="${N}" stroke-width="6"/>
<path d="M52 92 C62 92 66 56 78 56 C90 56 92 96 104 96 C116 96 120 62 132 60" stroke="${OR}" stroke-width="5"/>
<circle cx="136" cy="60" r="10" fill="${OR}"/></svg>`],
  // modelo validado: un estudio publicado con una marca de verificación (el aro del sello usa el color del panel)
  pz_validado: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="52" y="14" width="88" height="122" rx="10" stroke="${N}" stroke-width="6"/>
<path d="M72 44 H120 M72 66 H120 M72 88 H100" stroke="${N}" stroke-width="6"/>
<circle cx="138" cy="112" r="26" fill="${OR}" stroke="#F2F0E9" stroke-width="6"/><path d="M126 113 L135 122 L151 104" stroke="${CR}" stroke-width="6"/></svg>`],
  // procesamiento local: la computadora del profesional con un candado
  pz_local: [200, 150, `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">
<rect x="46" y="24" width="108" height="76" rx="9" stroke="${N}" stroke-width="6"/><path d="M24 122 H176" stroke="${N}" stroke-width="6"/>
<path d="M90 60 V52 A10 10 0 0 1 110 52 V60" stroke="${OR}" stroke-width="5"/><rect x="83" y="58" width="34" height="26" rx="5" fill="${OR}"/></svg>`],
  // fondo del resumen (como la foto oscurecida de Celita): esqueleto grande y tenue, rodilla en naranja
  pz_fondo_resumen: [420, 640, `<svg width="420" height="640" viewBox="40 20 120 260"><g opacity=".22">${esqueleto(CR)}</g><circle cx="120" cy="204" r="8" fill="${OR}"/></svg>`],
  pz_flecha_crema: [28, 16, `<svg width="28" height="16" viewBox="0 0 28 16"><path d="M2 8 H24 M17 2 L24 8 L17 14" fill="none" stroke="${CR}" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`],
  pz_flecha_gris: [18, 14, `<svg width="18" height="14" viewBox="0 0 18 14"><path d="M1 7 H15 M10 2 L15 7 L10 12" fill="none" stroke="${G2}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`],
  pz_tel_grabar: [210, 400, telefono('#22252C', `<div style="position:absolute;left:0;right:0;top:22px;text-align:center;font:700 12px 'Space Grotesk';letter-spacing:1.5px;color:${CR}">● 00:08</div>
<svg style="position:absolute;left:5px;top:52px" width="180" height="252" viewBox="0 0 200 280">
<path d="M20 20 V40 M20 20 H40 M180 20 V40 M180 20 H160 M20 270 V250 M20 270 H40 M180 270 V250 M180 270 H160" stroke="${CR}" stroke-width="3" opacity=".6" fill="none" stroke-linecap="round"/>
<g opacity=".9">${esqueleto(CR)}</g></svg>
<div style="position:absolute;left:50%;bottom:16px;margin-left:-24px;width:48px;height:48px;border-radius:50%;border:4px solid ${CR};box-sizing:border-box;display:flex;align-items:center;justify-content:center"><div style="width:30px;height:30px;border-radius:50%;background:${OR}"></div></div>`)],
  pz_tel_vivo: [210, 400, telefono('#22252C', `<div style="position:absolute;left:16px;top:20px;padding:8px 12px;border-radius:12px;background:rgba(21,23,28,.85)">
<div style="font:700 10px 'Space Grotesk';letter-spacing:1.5px;color:${G2}">RODILLA</div><div style="font:700 30px/1 'Space Grotesk';color:${OR}">42°</div></div>
<svg style="position:absolute;left:5px;top:46px" width="180" height="252" viewBox="0 0 200 280">${esqueleto(OR)}</svg>
<svg style="position:absolute;left:10px;bottom:12px" width="170" height="52" viewBox="0 0 184 56"><rect width="184" height="56" rx="10" fill="rgba(21,23,28,.85)"/>
<path d="M10 40 C24 40 30 14 44 14 C58 14 62 44 76 44 C92 44 98 16 112 16 C126 16 130 42 144 42 C156 42 162 22 172 20" fill="none" stroke="${OR}" stroke-width="3" stroke-linecap="round"/></svg>`)],
  pz_tel_sesiones: [210, 400, telefono('#FBFAF7', `<div style="position:absolute;left:18px;right:18px;top:24px;font-family:'DM Sans';color:${N}">
<div style="font:700 10px 'Space Grotesk';letter-spacing:1.5px;color:${G2}">PACIENTE 0142</div>
<div style="font:700 18px 'Space Grotesk';margin-top:4px">Flexión de rodilla</div>
<svg width="154" height="95" viewBox="0 0 178 110" style="margin-top:10px;display:block"><path d="M8 8 V100 H172" stroke="${LI}" stroke-width="2" fill="none"/>
<path d="M28 82 L68 70 L108 50 L150 28" stroke="${N}" stroke-width="3" fill="none"/>
<circle cx="28" cy="82" r="5" fill="${N}"/><circle cx="68" cy="70" r="5" fill="${N}"/><circle cx="108" cy="50" r="5" fill="${N}"/><circle cx="150" cy="28" r="7" fill="${OR}"/></svg>
${[['Sesión 4', '52°', true], ['Sesión 3', '47°'], ['Sesión 2', '41°'], ['Sesión 1', '38°']].map(([s, v, h]) => `<div style="display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid ${LI};font-size:12.5px"><span>${s}</span><span style="font-family:'Space Grotesk';font-weight:700;color:${h ? OR : N}">${v}</span></div>`).join('')}
</div>`)],
};

// Dibujos de «El valor» para bandas de color: t tinta, a acento, e eje tenue, f fondo de la banda, c marca del sello
const SVG = c => `<svg width="200" height="150" viewBox="0 0 200 150" fill="none" stroke-linecap="round" stroke-linejoin="round">${c}</svg>`;
const VALOR = {
  pz_rodilla: ({ t, a }) => SVG(`<path d="M78 16 L104 76 L84 136" stroke="${t}" stroke-width="6"/>
<path d="M95.7 56.7 A21 21 0 0 0 97.4 95.9" stroke="${a}" stroke-width="4"/>
<circle cx="78" cy="16" r="9" fill="${t}"/><circle cx="84" cy="136" r="9" fill="${t}"/><circle cx="104" cy="76" r="12" fill="${a}"/>
<text x="74" y="84" text-anchor="end" font-family="Space Grotesk" font-weight="700" font-size="24" fill="${a}" stroke="none">138°</text>`),
  pz_envivo: ({ t, a }) => SVG(`<rect x="34" y="28" width="132" height="94" rx="13" stroke="${t}" stroke-width="6"/>
<path d="M52 92 C62 92 66 56 78 56 C90 56 92 96 104 96 C116 96 120 62 132 60" stroke="${a}" stroke-width="5"/>
<circle cx="136" cy="60" r="10" fill="${a}"/>`),
  pz_tripode: ({ t, a }) => SVG(`<g stroke="${t}" stroke-width="6"><rect x="58" y="22" width="84" height="50" rx="9"/>
<path d="M100 72 V92 M100 92 L68 138 M100 92 L132 138 M100 92 V138"/></g><circle cx="128" cy="47" r="7" fill="${a}"/>`),
  pz_evolucion: ({ t, a, e }) => SVG(`<path d="M24 20 V128 H184" stroke="${e}" stroke-width="4"/>
<path d="M50 104 L92 88 L134 66 L170 38" stroke="${t}" stroke-width="6"/>
<circle cx="50" cy="104" r="9" fill="${t}"/><circle cx="92" cy="88" r="9" fill="${t}"/><circle cx="134" cy="66" r="9" fill="${t}"/><circle cx="170" cy="38" r="12" fill="${a}"/>`),
  pz_validado: ({ t, a, f, c }) => SVG(`<rect x="52" y="14" width="88" height="122" rx="10" stroke="${t}" stroke-width="6"/>
<path d="M72 44 H120 M72 66 H120 M72 88 H100" stroke="${t}" stroke-width="6"/>
<circle cx="138" cy="112" r="26" fill="${a}" stroke="${f}" stroke-width="6"/><path d="M126 113 L135 122 L151 104" stroke="${c}" stroke-width="6"/>`),
  // modelo de pose: tronco y piernas con las articulaciones detectadas como puntos
  pz_pose: ({ t, a }) => SVG(`<path d="M100 16 L96 62 M96 62 L116 98 L106 134 L128 138 M96 62 L82 100 L62 128 L82 138" stroke="${t}" stroke-width="5"/>
${[[100, 16], [96, 62], [116, 98], [106, 134], [82, 100], [62, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8" fill="${a}"/>`).join('')}`),
  // almacenamiento: una base de datos (cilindro) con la última capa en acento
  pz_datos: ({ t, a }) => SVG(`<path d="M56 40 V110 C56 124 144 124 144 110 V40" stroke="${t}" stroke-width="6"/>
<path d="M56 75 C56 89 144 89 144 75" stroke="${t}" stroke-width="6"/>
<ellipse cx="100" cy="40" rx="44" ry="14" fill="${a}" stroke="${t}" stroke-width="6"/>`),
  // revisión del profesional: marcas de eventos sobre la línea de tiempo y una que se ajusta a mano
  pz_ajuste: ({ t, a, e }) => SVG(`<path d="M20 100 H180" stroke="${e}" stroke-width="4"/>
<path d="M44 74 V126 M88 74 V126 M164 74 V126" stroke="${t}" stroke-width="6"/>
<path d="M112 74 V126" stroke="${t}" stroke-width="4" stroke-dasharray="4 9" opacity=".45"/>
<path d="M134 68 V132" stroke="${a}" stroke-width="6"/><circle cx="134" cy="62" r="10" fill="${a}"/>
<path d="M104 40 H124 M117 33 L124 40 L117 47" stroke="${a}" stroke-width="4"/>`),
  // análisis diferido: la grabación (un video con su botón de reproducir y la barra de avance)
  pz_grabacion: ({ t, a, e }) => SVG(`<rect x="42" y="18" width="116" height="78" rx="12" stroke="${t}" stroke-width="6"/>
<path d="M90 42 V72 L116 57 Z" fill="${a}" stroke="${a}" stroke-width="5"/>
<path d="M42 124 H158" stroke="${e}" stroke-width="6"/><path d="M42 124 H108" stroke="${t}" stroke-width="6"/><circle cx="108" cy="124" r="10" fill="${a}"/>`),
  // revisión profesional: una lupa con una marca de verificación (elegida por Augusto, 2026-11-28)
  pz_revisor: ({ t, a }) => SVG(`<circle cx="88" cy="64" r="42" stroke="${t}" stroke-width="6"/><path d="M120 96 L154 130" stroke="${t}" stroke-width="9"/>
<path d="M69 65 L83 79 L108 51" stroke="${a}" stroke-width="7"/>`),
  pz_local: ({ t, a }) => SVG(`<rect x="46" y="24" width="108" height="76" rx="9" stroke="${t}" stroke-width="6"/><path d="M24 122 H176" stroke="${t}" stroke-width="6"/>
<path d="M90 60 V52 A10 10 0 0 1 110 52 V60" stroke="${a}" stroke-width="5"/><rect x="83" y="58" width="34" height="26" rx="5" fill="${a}"/>`),
};
const TONOS = {
  _or: { t: N, a: CR, e: '#F19F86', f: OR, c: N },               // sobre banda naranja
  _rosa: { t: N, a: OR, e: '#F3C4B6', f: '#FDE3DA', c: CR },     // sobre banda rosa
  _medio: { t: N, a: CR, e: '#F7C4B4', f: '#F19F86', c: N },      // sobre banda naranja medio
};
for (const [suf, tono] of Object.entries(TONOS)) for (const [n, fn] of Object.entries(VALOR)) ARTE[n + suf] = [200, 150, fn(tono)];
// versión base (tinta oscura y acento naranja, para fondo blanco) de los dibujos que solo existían por tono
for (const n of ['pz_pose', 'pz_ajuste', 'pz_datos']) ARTE[n + '_base'] = [200, 150, VALOR[n]({ t: N, a: OR, e: LI, f: '#FFFFFF', c: CR })];
ARTE.pz_tiempos_base = [200, 150, SVG(`<path d="M22 104 H178" stroke="${LI}" stroke-width="4"/><path d="M44 80 V128 M84 80 V128 M136 80 V128 M166 80 V128" stroke="${N}" stroke-width="6"/><path d="M84 52 H136 M84 42 V62 M136 42 V62" stroke="${OR}" stroke-width="5"/>`)];

// tiempos del ciclo: marcas de los eventos sobre la línea de tiempo y la duración entre dos de ellas
ARTE.pz_tiempos_rosa = [200, 150, SVG(`<path d="M22 104 H178" stroke="#F3C4B6" stroke-width="4"/>
<path d="M44 80 V128 M84 80 V128 M136 80 V128 M166 80 V128" stroke="${N}" stroke-width="6"/>
<path d="M84 52 H136 M84 42 V62 M136 42 V62" stroke="${OR}" stroke-width="5"/>`)];

// Arquitectura: una «captura» de lo que hay en cada etapa (el mismo cuadro, cada vez con más información)
{
  const T = ([x, y]) => [+((x - 92) * 0.66 + 136).toFixed(1), +((y - 26) * 0.66 + 18).toFixed(1)];
  const J = { hom: [100, 72], cad: [98, 150], codo1: [114, 110], mun1: [120, 142], codo2: [86, 110], mun2: [78, 140], rod1: [120, 204], tob1: [110, 262], rod2: [86, 208], tob2: [62, 254] };
  const SEG = [['hom', 'cad'], ['hom', 'codo1'], ['codo1', 'mun1'], ['hom', 'codo2'], ['codo2', 'mun2'], ['cad', 'rod1'], ['rod1', 'tob1'], ['cad', 'rod2'], ['rod2', 'tob2']];
  const cab = T([100, 40]);
  const silueta = c => `<g stroke="${c}" stroke-width="15" stroke-linecap="round" fill="none">${SEG.map(([a, z]) => `<path d="M${T(J[a])} L${T(J[z])}"/>`).join('')}</g><circle cx="${cab[0]}" cy="${cab[1]}" r="12" fill="${c}"/>`;
  const esq = `<g stroke="${N}" stroke-width="3" stroke-linecap="round" fill="none">${SEG.map(([a, z]) => `<path d="M${T(J[a])} L${T(J[z])}"/>`).join('')}</g>${Object.entries(J).map(([k, p]) => `<circle cx="${T(p)[0]}" cy="${T(p)[1]}" r="${k === 'rod1' ? 6.5 : 4.5}" fill="${OR}"/>`).join('')}<circle cx="${cab[0]}" cy="${cab[1]}" r="4.5" fill="${OR}"/>`;
  const marco = `<path d="M16 34 V16 H34 M238 16 H256 V34 M256 166 V184 H238 M34 184 H16 V166" stroke="${N}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const piso = `<path d="M40 180 H232" stroke="#D3CFC4" stroke-width="3" stroke-linecap="round"/>`;
  const svg = c => `<svg width="272" height="200" viewBox="0 0 272 200" fill="none">${c}</svg>`;
  ARTE.pz_paso_captura = [272, 200, svg(`${piso}${silueta('#B4AFA3')}${marco}<circle cx="34" cy="36" r="5" fill="${OR}"/><text x="45" y="41" font-family="Space Grotesk" font-weight="700" font-size="13" fill="${N}">00:08</text>`)];
  ARTE.pz_paso_pose = [272, 200, svg(`${piso.replace('#D3CFC4', '#F3C4B6')}${silueta('#F5CDC0')}${esq}`)];
  ARTE.pz_paso_calculo = [272, 200, svg(`<path d="M28 22 V170 H248" stroke="#D3CFC4" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M84 34 V170 M196 34 V170" stroke="${G2}" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
<path d="M84 46 H196 M84 38 V54 M196 38 V54" stroke="${OR}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M34 142 C52 142 58 118 74 118 C90 118 96 146 114 146 C136 146 142 66 164 66 C186 66 190 146 214 146 C226 146 232 136 242 132" stroke="${N}" stroke-width="4.5" stroke-linecap="round"/>
<circle cx="164" cy="66" r="8" fill="${OR}"/>`)];
  // tiempo real: la curva del ángulo de rodilla con su máximo y su rango
  ARTE.pz_paso_curva = [272, 200, svg(`<path d="M28 22 V170 H248" stroke="#F3C4B6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M40 66 H240 M40 146 H240" stroke="${G2}" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
<path d="M34 142 C52 142 58 118 74 118 C90 118 96 146 114 146 C136 146 142 66 164 66 C186 66 190 146 214 146 C226 146 232 136 242 132" stroke="${N}" stroke-width="4.5" stroke-linecap="round"/>
<circle cx="164" cy="66" r="8" fill="${OR}"/>`)];
  // diferido: apoyos de cada pie sobre la línea de tiempo y la duración de un ciclo
  ARTE.pz_paso_tiempos = [272, 200, svg(`<path d="M28 170 H248" stroke="#F3C4B6" stroke-width="3" stroke-linecap="round"/>
<path d="M52 40 H172 M52 30 V50 M172 30 V50" stroke="${OR}" stroke-width="3.5" stroke-linecap="round"/>
<path d="M52 60 V170 M172 60 V170" stroke="${G2}" stroke-width="2.5" stroke-dasharray="3 8" stroke-linecap="round"/>
<g stroke-width="16" stroke-linecap="round"><path d="M52 92 H124 M172 92 H238" stroke="${N}"/><path d="M34 132 H64 M112 132 H184 M232 132 H240" stroke="#B4AFA3"/></g>`)];
  ARTE.pz_paso_datos = [272, 200, svg([['Sesión 1', 78], ['Sesión 2', 104], ['Sesión 3', 132]].map(([t, w, ], i) => `<path d="M28 ${40 + i * 52 + 34} H244" stroke="#D3CFC4" stroke-width="2"/>
<text x="28" y="${40 + i * 52 + 12}" font-family="DM Sans" font-weight="500" font-size="17" fill="${N}">${t}</text>
<rect x="112" y="${40 + i * 52 - 2}" width="${w}" height="16" rx="8" fill="${i === 2 ? OR : N}"/>`).join(''))];
}

// rayado diagonal para celdas vacías de una tabla
ARTE.pz_rayado = [432, 86, `<svg width="432" height="86"><defs><pattern id="r" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="1.4" height="10" fill="#DAD6CC"/></pattern></defs><rect width="432" height="86" fill="url(#r)"/></svg>`];


// ilustración del resumen: el cuadro de video con el paciente, las articulaciones detectadas, el ángulo de rodilla y su curva
{
  const T = ([x, y]) => [+((x - 92) * 1.22 + 196).toFixed(1), +((y - 26) * 1.22 + 64).toFixed(1)];
  const J = { hom: [100, 72], cad: [98, 150], codo1: [114, 110], mun1: [120, 142], codo2: [86, 110], mun2: [78, 140], rod1: [120, 204], tob1: [110, 262], rod2: [86, 208], tob2: [62, 254] };
  const SEG = [['hom', 'cad'], ['hom', 'codo1'], ['codo1', 'mun1'], ['hom', 'codo2'], ['codo2', 'mun2'], ['cad', 'rod1'], ['rod1', 'tob1'], ['cad', 'rod2'], ['rod2', 'tob2']];
  const cab = T([100, 40]), rod = T(J.rod1), tr = p => T(p).join(' ');
  ARTE.pz_escena = [384, 470, `<svg width="384" height="470" viewBox="0 0 384 470" fill="none" stroke-linecap="round" stroke-linejoin="round">
<path d="M26 54 V26 H54 M330 26 H358 V54 M358 340 V368 H330 M54 368 H26 V340" stroke="${N}" stroke-width="3.5"/>
<circle cx="46" cy="48" r="5.5" fill="${OR}"/><text x="58" y="53" font-family="Space Grotesk" font-weight="700" font-size="14" fill="${N}">00:08</text>
<path d="M56 362 H328" stroke="#F0B6A4" stroke-width="4"/>
<g stroke="#F4BBA9" stroke-width="27">${SEG.map(([a, z]) => `<path d="M${tr(J[a])} L${tr(J[z])}"/>`).join('')}</g><circle cx="${cab[0]}" cy="${cab[1]}" r="21" fill="#F4BBA9"/>
<g stroke="${N}" stroke-width="4">${SEG.map(([a, z]) => `<path d="M${tr(J[a])} L${tr(J[z])}"/>`).join('')}</g>
${Object.entries(J).map(([k, p]) => `<circle cx="${T(p)[0]}" cy="${T(p)[1]}" r="${k === 'rod1' ? 10 : 6.5}" fill="${OR}"/>`).join('')}<circle cx="${cab[0]}" cy="${cab[1]}" r="6.5" fill="${OR}"/>
<rect x="${rod[0] + 22}" y="${rod[1] - 19}" width="76" height="38" rx="12" fill="#FAD0C2"/><text x="${rod[0] + 60}" y="${rod[1] + 8}" text-anchor="middle" font-family="Space Grotesk" font-weight="700" font-size="22" fill="${OR}">138°</text>
<rect x="26" y="392" width="332" height="56" rx="14" fill="#FAD0C2"/>
<path d="M44 428 C58 428 62 414 76 414 C90 414 94 430 108 430 C128 430 132 404 152 404 C172 404 176 430 196 430 C210 430 214 414 228 414 C242 414 246 430 260 430 C280 430 284 404 304 404 C318 404 324 420 338 424" stroke="${OR}" stroke-width="3.5"/></svg>`];
}

const fuentes = `<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700&family=DM+Sans:wght@400;500;700&display=swap">`;
fs.mkdirSync(TMP, { recursive: true });
const solo = process.argv.slice(2);
for (const [nombre, [w, h, html]] of Object.entries(ARTE)) {
  if (solo.length && !solo.includes(nombre)) continue;
  const pagina = path.join(TMP, nombre + '.html');
  fs.writeFileSync(pagina, `<!doctype html><meta charset="utf-8">${fuentes}<style>html,body{margin:0;background:transparent}</style><div style="width:${w}px;height:${h}px;position:relative">${html}</div>`);
  const crudo = path.join(TMP, nombre + '.png');
  // ventana amplia y recorte después: Chrome headless no achica la ventana por debajo de cierto ancho
  execFileSync(CHROME, ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--default-background-color=00000000',
    `--force-device-scale-factor=${ESCALA}`, '--virtual-time-budget=5000', `--window-size=${Math.max(w, 600)},${Math.max(h, 400)}`,
    `--screenshot=${crudo}`, 'file://' + pagina], { stdio: 'ignore' });
  execFileSync('python3', ['-c', `from PIL import Image; Image.open(${JSON.stringify(crudo)}).crop((0,0,${w * ESCALA},${h * ESCALA})).save(${JSON.stringify(path.join(ASSETS, nombre + '.png'))})`]);
  console.log('arte', nombre, `${w}x${h}`);
}
