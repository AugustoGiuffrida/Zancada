// ---------------------------------------------------------------------------
// Texto del pitch deck de Zancada (lo usa pitch.js).
// El problema y la magnitud se toman del deck de problemáticas (contenido.js).
// El diseño de cada slide sale de Claude Design (pitch-deck-marcha/diseno).
// ---------------------------------------------------------------------------
const { TEMAS, AUTOR } = require('./contenido');
const mar = TEMAS.find(t => t.k === 'mar');

const NOMBRE = 'Zancada';

module.exports = {
  autor: AUTOR,
  nombre: NOMBRE,
  problema: mar.problemaGrilla,                       // título, bajada y cuatro puntos con fuente
  magnitud: mar.magnitud,                             // filas ACV y caídas

  portada: {
    eyebrow: 'TRABAJO FINAL INTEGRADOR 2',
    lema: 'La marcha, medida desde el celular',
    autor: AUTOR,
    carrera: 'Ingeniería en Informática · Universidad de Mendoza',
  },

  resumen: {
    frase: 'Una app de celular que **mide la marcha del paciente en la consulta.**',
    // [rótulo, título, texto]
    datos: [
      ['EN VIVO', 'El ángulo de rodilla', 'Se ve en pantalla mientras el paciente camina.'],
      ['AL TERMINAR LA PASADA', 'Los parámetros de marcha', 'Tiempos, distancias y ángulos de cada pasada.'],
      ['SIN LABORATORIO', 'Un celular en trípode', 'Sin marcadores, con un modelo de estimación de pose validado científicamente.'],
    ],
  },

  problemaBajada: 'Se ve que la marcha cambió, pero **no cuánto**.',

  solucion: {
    titulo: 'Medir la marcha en la consulta, con un celular',
    // [dibujo, título, texto]
    items: [
      ['pz_tripode', 'Medir en la consulta', 'Con un celular en trípode, sin laboratorio ni marcadores.'],
      ['pz_rodilla', 'Ver la rodilla en vivo', 'El ángulo se muestra mientras el paciente camina.'],
      ['pz_evolucion', 'Seguir la evolución', 'Cada sesión queda registrada y se compara con las anteriores.'],
    ],
  },

  producto: {
    titulo: 'Tres pantallas, una pasada',
    // [pantalla, título, texto]
    items: [
      ['pz_tel_grabar', 'Grabar', 'Una pasada lateral del paciente.'],
      ['pz_tel_vivo', 'Ver en vivo', 'Puntos detectados y ángulo de rodilla.'],
      ['pz_tel_sesiones', 'Comparar sesiones', 'La evolución en el historial.'],
    ],
    notas: 'Las pantallas son una maqueta: el paciente y los valores (42°, sesiones de 38° a 52°) son de ejemplo, no mediciones reales.',
  },

  funcionamiento: {
    titulo: 'Dos modalidades a partir del mismo registro',
    registro: ['Registro', 'Celular en trípode, vista lateral, escala calibrada.'],
    // [rótulo, pasos: [título, texto, destacado]]
    carriles: [
      ['EN VIVO · DURANTE LA PASADA', [
        ['MediaPipe', 'Variante liviana, a 30 cuadros por segundo', true],
        ['Ángulo de rodilla', 'En cada cuadro'],
        ['Visualización', 'Puntos y curva en pantalla'],
      ]],
      ['DIFERIDA · AL TERMINAR LA PASADA', [
        ['MediaPipe', 'Variante validada: full o heavy', true],
        ['Eventos del paso', 'Contacto y despegue'],
        ['Parámetros', 'Tiempos, distancias y ángulos'],
        ['Historial', 'Comparación entre sesiones'],
      ]],
    ],
    nota: 'Todo se procesa en el celular: **el video no sale del teléfono.**',
  },

  competencia: {
    titulo: 'Qué hay hoy para medir la marcha',
    columnas: ['OPCIÓN', 'QUÉ NECESITA', 'CÓMO MIDE'],
    filas: [
      ['Evaluación visual', 'Nada', 'A simple vista: depende del observador'],
      ['Laboratorio 3D', 'Cámaras infrarrojas y marcadores; tres laboratorios en el país', 'Automático y preciso, fuera de la consulta'],
      ['Kinovea', 'Video grabado y una PC con Windows', 'Medición manual o seguimiento semiautomático, después de grabar'],
      ['OpenCap', 'Dos o más celulares', 'Automático, procesado en la nube'],
    ],
    propia: ['Un celular', 'Automático, en el celular y en vivo'],
  },

  diferencial: {
    titulo: 'Qué nos diferencia',
    items: [
      ['Tiempo real en el celular', 'Con un modelo de estimación de pose validado científicamente.'],
      ['Seguimiento por paciente', 'Mediciones comparables entre sesiones, bajo un mismo protocolo.'],
      ['Evaluación en pacientes', 'Contra el sistema instrumentado del IBio: lo que la literatura todavía no tiene.'],
    ],
    // respaldo por si preguntan qué tan validado está el modelo (la slide de evidencia se sacó)
    notas: [
      'Respaldo, por si preguntan por la validación del modelo:',
      '• MediaPipe con un solo celular: 3–4° de error en la flexión de rodilla (Russo et al., 2026, https://doi.org/10.3390/s26072148).',
      '• Parámetros temporales: concordancia ICC 0,96 con Vicon, el sistema de referencia (Hii et al., 2023, https://doi.org/10.3390/s23146489).',
      '• Todas esas validaciones se hicieron en personas sanas: ninguna evalúa la marcha de pacientes. Eso es lo que aporta el punto 03.',
      '• Hoy hay tres laboratorios especializados en análisis de la marcha en Argentina, con equipos de unos 250.000 euros (La Nación, 2022).',
    ].join('\n'),
  },

  validacion: {
    titulo: 'Plan de validación',
    // [título, texto, método]
    items: [
      ['Reproducibilidad', 'Registros repetidos del mismo paciente bajo las mismas condiciones, para analizar la consistencia de las mediciones.', 'ICC'],
      ['Concordancia', 'Comparación de las mediciones con el sistema instrumentado del Grupo de Biomecánica del IBio.', 'BLAND-ALTMAN'],
    ],
    alcance: ['ALCANCE DEL MVP', 'Ángulo de rodilla y parámetros espacio-temporales, en el plano sagital.'],
  },
};
