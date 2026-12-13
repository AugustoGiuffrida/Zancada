// ---------------------------------------------------------------------------
// Texto del pitch deck v3 de Zancada (lo usa pitch-v3.js).
// Estructura del ejemplo Celita de la cátedra + slide de magnitud.
// Contenido alineado con el anteproyecto (2026-11-15). Modelo:
// ../pitch-deck-marcha/modelo-v3.md
// ---------------------------------------------------------------------------
const { TEMAS, AUTOR } = require('./contenido');
const mar = TEMAS.find(t => t.k === 'mar');

module.exports = {
  autor: AUTOR,
  nombre: 'Zancada',
  // filas ACV y caídas: mismas cifras verificadas del deck anterior (contenido.js),
  // con las fuentes citadas como en el anteproyecto (ajuste del 2026-11-23)
  magnitud: {
    filas: [
      {
        rotulo: 'ACV',
        pasos: [
          ['50.000+', 'personas sufren un ACV por año en Argentina.', 'Ministerio de Salud, 2026'],
          ['2 de cada 3', 'o más quedan con secuelas que afectan su independencia y requieren rehabilitación.', 'Sánchez, 2023'],
        ],
        meta: ['Recuperar la marcha', 'La movilidad, el equilibrio y la marcha independiente forman parte de los objetivos de la rehabilitación post-ACV.', 'Sánchez, 2023'],
      },
      {
        rotulo: 'Caídas',
        pasos: [
          ['35 %', 'de los mayores de 60 en Argentina refiere haberse caído en el último año.', 'Cruz Roja Argentina, 2024'],
          ['26 %', 'de esas caídas tuvo como consecuencia fracturas o lesiones graves.', 'Cruz Roja Argentina, 2024'],
        ],
        meta: ['Evaluar la marcha', 'Las guías internacionales recomiendan evaluar la marcha al valorar el riesgo de caídas y usar pruebas funcionales para seguir la evolución.', 'Montero-Odasso et al., 2022'],
      },
    ],
  },

  portada: {
    eyebrow: 'TRABAJO FINAL INTEGRADOR 2',
    lema: 'La marcha, medida en la consulta',
    autor: AUTOR,
    carrera: 'Ingeniería en Informática · Universidad de Mendoza',
    profesor: 'Tutor especialista: Mg. Ing. Diego Navarro',
    asistencia: 'Presentación asistida por Claude (Anthropic)',
  },

  resumen: {
    // lista de dos afirmaciones numeradas (texto de Augusto, 2026-11-23); '**' marca el tramo en naranja
    items: [
      'Zancada permitirá obtener **mediciones cuantitativas de la marcha** durante las consultas y registrar los resultados de cada sesión, para apoyar a los profesionales en la evaluación y el seguimiento de sus pacientes.',
      'Utilizaremos **un celular convencional** y un modelo de estimación de pose para analizar el movimiento en tiempo real, sin colocar marcadores sobre el paciente ni recurrir a equipamiento de laboratorio.',
    ],
  },

  problema: {
    // [título, texto, fuente]
    items: [
      ['Evaluación visual', 'El análisis de la marcha se apoya principalmente en la observación del profesional y en escalas cualitativas.', 'Hulleck et al., 2022'],
      ['Dependencia del observador', 'Al estimar ángulos a simple vista, la concordancia entre profesionales fue limitada (ICC 0,04–0,59).', 'Matsuzaka et al., 2025'],
      ['Seguimiento sin medidas', 'Sin mediciones obtenidas de forma sistemática, resulta difícil cuantificar la evolución de la marcha entre sesiones.', 'Profesionales consultados'],
      ['Medición limitada al laboratorio', 'Los sistemas instrumentados para el análisis de la marcha requieren equipamiento costoso y procedimientos complejos, lo que dificulta su uso en consultas habituales.', 'Hulleck et al., 2022'],
    ],
    notas: 'Cerrar con el problema del anteproyecto: la necesidad de contar con una herramienta que permita obtener mediciones de la marcha durante las consultas, registrar los resultados y compararlos entre distintas sesiones.',
  },

  valor: {
        // [dibujo, título, texto]
    items: [
      ['pz_rodilla', 'Análisis cuantitativo', 'Medición del ángulo de rodilla y de los tiempos del ciclo de marcha.'],
      ['pz_envivo', 'Mediciones en tiempo real', 'Esqueleto, curva del ángulo de rodilla y rango de movimiento durante la captura.'],
      ['pz_tripode', 'Sin marcadores ni laboratorio', 'Un celular convencional en un trípode.'],
      ['pz_evolucion', 'Seguimiento del paciente', 'Registro y comparación de las mediciones obtenidas en distintas sesiones.'],
      ['pz_validado', 'Modelo validado', 'Modelo de estimación de pose evaluado en estudios de análisis de la marcha.'],
      ['pz_local', 'Procesamiento local', 'Los videos se procesan en los dispositivos de los profesionales.'],
    ],
    notas: [
      'La precisión viene de un modelo ya validado:',
      '• Ángulo de rodilla con un celular: error medio de 3,15° a 4,10° frente a sensores inerciales (Russo et al., 2026).',
      '• Parámetros temporales: buena concordancia frente a un sistema con marcadores (Hii et al., 2023).',
      '• Todo funciona en forma local: los videos no salen de los equipos del profesional.',
    ].join('\n'),
  },

  arquitectura: {
    // Todo ocurre en el celular, con dos modalidades de análisis (texto aprobado por Augusto, 2026-11-26).
    // [título, texto]
    celular: ['Celular en trípode', 'Graba al paciente caminando, en vista lateral.'],
    modelo: ['Modelo de pose', 'MediaPipe detecta las articulaciones del cuerpo.'],
    modos: [
      ['Análisis en tiempo real', 'Procesamiento durante la captura.'],
      ['Análisis diferido', 'Procesamiento de la grabación completa.'],
    ],
    revision: ['Revisión profesional', 'Ajuste de los eventos detectados.'],
    historial: ['Historial del paciente', 'Registro de las mediciones y comparación entre sesiones.'],
    notas: 'Las dos modalidades corren en el celular. En tiempo real se usa la variante Full de MediaPipe y se muestran la flexión máxima, la extensión máxima y el rango de movimiento de cada rodilla, que son las mediciones validadas con un celular (Russo et al., 2026); en diferido, la variante Heavy sobre todos los cuadros de la grabación, que es la configuración validada para los tiempos (Hii et al., 2023). Para la cadera y el tobillo la concordancia publicada es baja (Menychtas et al., 2023): por eso el alcance se limita a la rodilla y a los parámetros temporales. Antes de guardar, el profesional revisa el resultado: puede ajustar los eventos de contacto y despegue del pie, descartar ciclos mal detectados y confirmar la sesión.',
  },

  competencia: {
    // textos de Augusto (2026-11-28); «Limitación» en lugar de «Debilidad»
    columnas: ['OPCIÓN', 'FORTALEZA', 'LIMITACIÓN'],
    filas: [
      ['Laboratorios de marcha', 'Sistemas de referencia para el análisis cuantitativo del movimiento.', 'Equipamiento costoso y procedimientos complejos.'],
      ['Kinovea', 'Gratuito. Permite medir ángulos, distancias y tiempos sobre video.', 'Identificación manual de puntos y seguimiento semiautomático.'],
      ['OpenCap', 'Análisis tridimensional automatizado, sin marcadores y gratuito para investigación.', 'Procesamiento en la nube y captura mediante dispositivos iOS.'],
    ],
    propia: ['Análisis en tiempo real desde el celular, procesamiento local e historial por paciente.', 'Alcance limitado al ángulo de flexión de rodilla y los parámetros temporales de la marcha.'],
    notas: [
      'Fuentes (verificadas el 2026-11-15):',
      '• Laboratorios de marcha, por si preguntan por la precisión: en pruebas sobre los sistemas de captura, ningún sistema optoelectrónico actual tuvo un error máximo mayor a 1,0 mm al medir la distancia entre marcadores (Topley y Richards, 2020, J Biomech 106:109820). Es la precisión del equipo, no la de las mediciones clínicas; en los ángulos, la mayoría de los estudios informa errores menores a 5° (McGinley et al., 2009, Gait Posture 29:360-369). Verificado el 2026-11-28 en los resúmenes.',
      '• Todavía hay que evaluar el desempeño de nuestra propia implementación: es la fase de evaluación del cronograma.',
      '• Kinovea: kinovea.org (features; versión 2025.2). No detecta el esqueleto: importa archivos .trc de Sports2D.',
      '• OpenCap: la versión estándar usa dos o más celulares; OpenCap Monocular (un solo iPhone o iPad) es un preprint de 2026 (Gilon, Miller y Uhlrich, arXiv:2603.24733).',
    ].join('\n'),
  },

  cuanto: {
    // Un solo cuatrimestre de desarrollo, fases con su duración y recursos por rubro, como en los decks
    // de referencia. Textos de Augusto (2026-11-28).
    resumen: 'Desarrollo estimado: 4 meses',
    // [fase, detalle, mes inicial (índice), meses]
    fases: [
      ['Captura y análisis en tiempo real', 'Grabación, integración de MediaPipe y cálculo del ángulo de rodilla.', 0, 1],
      ['Análisis diferido', 'Procesamiento de video y cálculo de parámetros temporales.', 1, 1],
      ['Revisión e historial', 'Corrección de eventos y comparación entre sesiones.', 2, 1],
      ['Evaluación y ajustes', 'Pruebas de rendimiento y consistencia de las mediciones.', 3, 1],
    ],
    // [rubro, detalle]
    recursos: [
      ['Equipamiento', 'Celular Android y trípode.'],
      ['Software', 'MediaPipe y Android SDK, sin costos de licenciamiento.'],
      ['Datos de prueba', 'Videos con eventos de marcha y ángulos anotados manualmente.'],
      ['Infraestructura', 'Sin servidores ni servicios en la nube.'],
      ['Costos', 'Limitados al equipamiento que sea necesario adquirir.'],
    ],
    notas: 'Las duraciones son aproximadas y las fases pueden solaparse. Las pruebas se hacen durante todo el desarrollo, no solo en el último mes. MediaPipe se integra: no se desarrolla un modelo propio. Este plan cubre solo el desarrollo: el informe final no está incluido.',
  },
};
