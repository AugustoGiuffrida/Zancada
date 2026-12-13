// ---------------------------------------------------------------------------
// CONTENIDO — fuente única de verdad del Pitch Deck TIF2
//
// Cada tema tiene: problemas, objetivos, arquitectura, VISTA y tabla de
// validación. Para marcar en color dentro de un objetivo, envolver el tramo
// entre ** **:  'Obtener **mediciones cuantitativas** a partir de...'
// ---------------------------------------------------------------------------

const AUTOR = 'Augusto José Giuffrida Rey';

const PORTADA = {
  universidad: 'UNIVERSIDAD DE MENDOZA',
  facultad: 'Facultad de Ingeniería · Ingeniería en Informática · Ciclo 2026',
  titulo: 'Trabajo Final Integrador 2',
  subtitulo: '',
  autor: AUTOR,
  datos: 'Año que cursa: 2026 · Sede: Mendoza',
  pie: 'Presentación asistida con Claude (Anthropic)',
};

const TEMAS = [
  // =========================================================== 01 · MARCHA ==
  {
    k: 'mar',
    n: '01',
    nombre: 'Análisis de la marcha',
    nombreCorto: 'Análisis de la marcha',
    // Portada de capítulo: título propio y segunda línea. El nombre del tema
    // sigue en la volanta de cada slide y en la portada del deck.
    tituloPortada: 'Análisis de\nla marcha',
    bajada: 'Mediciones cuantitativas para evaluar\ncambios y realizar el seguimiento',

    // línea bajo el título de la slide de problema (opcional)
    problemaBajada: 'La observación permite describir cambios, pero no cuantificarlos.',
    problemas: [
      'El análisis de la marcha en la consulta se basa principalmente en la observación del profesional y en registros cualitativos sobre el apoyo, la estabilidad o la simetría.',
      'Una apreciación como «mejoró el apoyo» indica que hubo un cambio, pero no cuánto cambió.',
      'Sin medidas concretas, es difícil comparar registros de distintas sesiones y sostener una referencia objetiva durante el seguimiento.',
      'Los profesionales consultados no disponen de una herramienta que obtenga medidas cuantitativas para complementar la evaluación.',
    ],

    objetivos: [
      'Obtener de forma sistemática **mediciones cuantitativas de la marcha** para apoyar la evaluación y el seguimiento de pacientes.',
      'Evaluar **la reproducibilidad** de las mediciones obtenidas bajo condiciones de registro definidas.',
    ],

    // --- versión con la estructura de VocalDX: problema → objetivo → propuesta → cómo funciona
    problemaGrilla: {
      titulo: 'Evaluación a simple vista',
      bajada: 'Se ve que la marcha cambió, pero no cuánto',
      // [título, frase, fuente]
      items: [
        ['Evaluación visual', 'El análisis de la marcha se apoya principalmente en la observación del profesional y en registros cualitativos.', 'Hulleck et al., 2022'],
        ['Dependencia del observador', 'La estimación visual de parámetros de la marcha puede variar entre profesionales. Al estimar ángulos articulares, la concordancia no alcanzó niveles suficientemente confiables (ICC 0,04–0,59).', 'Matsuzaka et al., 2025'],
        ['Cambios sin magnitud', '«Mejoró el apoyo» indica que hubo un cambio, pero no permite determinar cuánto cambió.', 'Profesionales consultados'],
        ['Seguimiento sin medidas', 'Sin mediciones obtenidas de forma sistemática, resulta difícil cuantificar la evolución de la marcha entre sesiones.', 'Profesionales consultados'],
      ],
    },

    magnitud: {
      titulo: 'Magnitud del problema',
      // cada fila: de la cifra a la necesidad de evaluar la marcha
      // pasos: [cifra, texto, fuente]; meta: [título, texto, fuente]
      filas: [
        {
          rotulo: 'ACV',
          pasos: [
            ['50.000+', 'personas sufren un ACV por año en Argentina.', 'Ministerio de Salud, 2026'],
            ['2 de cada 3', 'como mínimo, presenta secuelas que afectarán su independencia y requerirán rehabilitación.', 'Sánchez, Rev. Soc. Arg. Diabetes, 2023'],
          ],
          meta: ['Recuperar la marcha', 'La movilidad, el equilibrio y la marcha independiente forman parte de los objetivos de la rehabilitación post-ACV.', 'Sánchez, 2023'],
        },
        {
          rotulo: 'Caídas',
          pasos: [
            ['35 %', 'de los mayores de 60 en Argentina refiere haberse caído en el último año.', 'Cruz Roja Argentina, 2024'],
            ['26 %', 'de esas caídas tuvo como consecuencia fracturas o lesiones graves.', 'Cruz Roja Argentina, 2024'],
          ],
          meta: ['Evaluar la marcha', 'Recomendación fuerte al valorar el riesgo de caídas. Sus pruebas también sirven para monitorear el progreso.', 'World Falls Guidelines, 2022'],
        },
      ],
    },

    objetivo: {
      titulo: 'Objetivo',
      frase: 'Desarrollar una herramienta que obtenga **mediciones cuantitativas de la marcha** a partir de video, para asistir al profesional en la evaluación y el seguimiento de pacientes.',
      rotuloAtributos: 'Mediciones',
      atributos: [
        ['Objetivas', 'Ángulos y parámetros en lugar de apreciaciones.'],
        ['Comparables', 'Mismo protocolo de registro en cada sesión.'],
        ['Reproducibles', 'Evaluadas con registros repetidos y un sistema de referencia.'],
      ],
    },

    arq: {
      titulo: 'Arquitectura de la solución',
      // [ícono, título, qué pasa, qué produce]
      nodos: [
        ['node1', 'Registro', 'Video lateral con marcadores y referencia de medida', 'VIDEO'],
        ['node2', 'Seguimiento', 'Posición de cada marcador en cada cuadro', 'TRAYECTORIAS'],
        ['node3', 'Medición', 'Ángulos articulares y eventos del paso', 'ÁNGULOS Y PARÁMETROS'],
        ['node4', 'Historial', 'Mediciones por paciente y sesión', 'SESIONES'],
        ['node5', 'Informe', 'Evolución entre sesiones para el profesional', 'INFORME'],
      ],
      destacado: 3, // nodo con el círculo en color de acento
      validacion: null,
      // alcance, en un recuadro neutro para no saturar la slide
      cierre: 'La herramienta **asiste al profesional**: **no reemplaza su evaluación** ni emite un diagnóstico.',
      cierreSinFilete: true,
      // sin líneas de investigación: ya aparecen en la Matriz VISTA
      tags: [],
    },

    vista: [
      ['V', 'Valor y volumen', 'Pacientes cuya marcha requiere ser evaluada (post-ACV, con lesiones o luego de cirugías de miembro inferior) y profesionales que necesitan contar con mediciones cuantitativas para evaluar su marcha y seguir su evolución.'],
      ['I', 'Impacto e innovación', 'Incorporación de mediciones cuantitativas de la marcha a partir de video, como apoyo a la evaluación y al seguimiento entre sesiones.'],
      ['S', 'Solución y alcance', 'MVP acotado a la obtención de ángulos articulares y parámetros espacio-temporales del miembro inferior en el plano sagital.'],
      ['T', 'Teoría y tesis', 'Biomecánica de la marcha, visión por computadora, procesamiento digital de señales y métodos de validación de mediciones (Bland-Altman, ICC).'],
      ['A', 'Acceso a expertos', 'Grupo de Biomecánica del IBio, con acceso a un sistema instrumentado como referencia, junto con profesionales de kinesiología.'],
    ],

    validacion: [
      ['¿Viabilidad del MVP en un semestre?', 'Sí', 'Alcance acotado a ángulos articulares y parámetros espacio-temporales del miembro inferior en el plano sagital.'],
      ['¿Justificación y novedad?', 'Sí', 'Responde a una necesidad expresada por los profesionales consultados: cuantificar parámetros de la marcha en su práctica cotidiana.'],
      ['¿Acceso al conocimiento?', 'Sí', 'Grupo de Biomecánica del IBio, que aporta el sistema instrumentado.'],
      ['¿Proyección académica (TIF4)?', 'Sí', 'El problema permite profundizar en biomecánica de la marcha, visión por computadora y métodos de validación de mediciones.'],
    ],
  },

  // ====================================================== 02 · SONIFICACIÓN ==
  {
    k: 'son',
    n: '02',
    nombre: 'Sonificación de imágenes',
    nombreCorto: 'Sonificación de imágenes',
    tituloPortada: 'Sonificación\nde imágenes',
    bajada: 'Ubicación y distribución de sus\nelementos mediante sonido',

    problemas: [
      'La ciencia y la educación utilizan imágenes, gráficos y otras representaciones visuales para analizar y comunicar información.',
      'Sin una representación alternativa, una persona con discapacidad visual depende de terceros para acceder a la información contenida en esas imágenes.',
      'Las herramientas de sonificación de imágenes astronómicas relevadas recorren la imagen en un orden fijo y reducen cada fila o columna a un único valor.',
      'Esta reducción dificulta identificar mediante el sonido dónde se encuentran los elementos y cómo se distribuyen dentro de la imagen.',
    ],
    // los problemas van como cadena numerada, sin títulos ni fuentes
    problemaCadena: true,

    objetivos: [
      'Representar mediante propiedades del sonido **la ubicación y la distribución de los elementos** de una imagen astronómica.',
      'Evaluar si la representación sonora permite identificar **la información espacial** de los elementos de la imagen.',
    ],

    // --- misma estructura que la marcha: problema → magnitud → objetivo → arquitectura
    magnitud: {
      titulo: 'Magnitud del problema',
      // [cifra, rótulo, detalle, fuente]
      cifras: [
        // sin rótulo: la frase se lee de corrido desde el número
        ['2.200 M', '', 'personas presentan deterioro de la visión cercana o lejana en el mundo.', 'OMS, 2026'],
        ['80.838', '', 'personas en Argentina tienen certificado de discapacidad por deficiencia visual.', 'ANDIS, 2023'],
        ['3.667', 'Adolescentes y jóvenes con discapacidad visual', 'De 12 a 18 años, en edad de nivel medio.', 'ANDIS, Res. 47/2023'],
      ],
      cierre: 'Sin apoyos para acceder de forma autónoma a la información, se dificulta la continuidad educativa y el acceso a la educación superior.',
    },

    objetivo: {
      titulo: 'Objetivo',
      frase: 'Desarrollar una herramienta que represente mediante sonido **la ubicación y la distribución de los elementos** de una imagen, aplicada inicialmente a imágenes astronómicas, para facilitar el acceso autónomo de personas con discapacidad visual a esa información.',
      rotuloAtributos: 'Sonificación',
      atributos: [
        ['Representación', 'Asociar la posición de cada elemento a propiedades del sonido.'],
        ['Autonomía', 'Explorar la información sin depender de la descripción de otra persona.'],
        ['Reconocimiento', 'Identificar a partir del sonido dónde están los elementos y cómo se distribuyen.'],
      ],
    },

    arq: {
      titulo: 'Arquitectura de la solución',
      // [ícono, título, qué pasa, qué produce]
      nodos: [
        ['node1', 'Entrada', 'Imagen astronómica en escala de grises de una clase definida', 'IMAGEN'],
        ['node2', 'Procesamiento de imagen', 'Detección de elementos y de su posición en el plano', 'ELEMENTOS'],
        ['node3', 'Representación sonora', 'Ubicación y distribución asociadas a parámetros sonoros', 'PARÁMETROS SONOROS'],
        ['node4', 'Reproducción', 'Generación y reproducción del audio', 'AUDIO'],
      ],
      destacado: 3,
      validacion: null,
      // sin líneas de investigación: ya aparecen en la Matriz VISTA
      tags: [],
    },

    vista: [
      ['V', 'Valor y volumen', 'Personas con discapacidad visual que necesitan acceder a información que se encuentra representada mediante imágenes, junto con instituciones científicas y de divulgación que trabajan con ese contenido.'],
      ['I', 'Impacto e innovación', 'Incorporación de la ubicación y distribución de los elementos de la imagen a su representación sonora.'],
      ['S', 'Solución y alcance', 'MVP acotado a imágenes astronómicas en escala de grises de una clase definida.'],
      ['T', 'Teoría y tesis', 'Sonificación, procesamiento de imágenes y visión por computadora. Antecedente: tesis doctoral de Johanna Casado (Facultad de Ingeniería, UM).'],
      ['A', 'Acceso a expertos', 'Grupo sonoUno del IBio, con Johanna Casado, autora de la tesis doctoral. Contacto establecido y bibliografía de base provista.'],
    ],

    validacion: [
      ['¿Viabilidad del MVP en un semestre?', 'Sí', 'El alcance está acotado a una clase definida de imágenes, se parte de un algoritmo antecedente disponible y la evaluación se realiza con un grupo reducido de participantes.'],
      ['¿Justificación y novedad?', 'Sí', 'La propuesta introduce una forma de representar mediante sonido la posición de los elementos, aspecto no contemplado en el algoritmo antecedente.'],
      ['¿Acceso al conocimiento?', 'Sí', 'Se cuenta con acceso al grupo sonoUno, a la autora de la tesis y a bibliografía específica sobre sonificación de imágenes astronómicas.'],
      ['¿Proyección académica (TIF4)?', 'Sí', 'Permite investigar y comparar estrategias de sonificación de la ubicación y la distribución de los elementos, y su extensión a otros tipos de imágenes.'],
    ],
  },

  // ======================================================== 03 · REQUISITOS ==
  {
    k: 'doc',
    n: '03',
    nombre: 'Requisitos documentales de clientes',
    nombreCorto: 'Requisitos documentales',
    tituloPortada: 'Requisitos\ndocumentales\nde clientes',
    bajada: 'Requisitos que cada cliente exige para\naceptar la documentación de sus servicios',

    problemas: [
      'Los clientes establecen requisitos propios para la presentación y aceptación de la documentación que respalda los servicios realizados.',
      'Estos requisitos se comunican mediante distintas fuentes, como instructivos, portales, correos electrónicos y respuestas de rechazo. Algunos requisitos o cambios en ellos se evidencian recién a partir de esos rechazos.',
      'La incorporación de estos requisitos al proceso administrativo requiere desarrollos y reglas específicas para cada cliente.',
      'Los rechazos originados por requisitos no incorporados o desactualizados obligan a corregir y reenviar la documentación, retrasando su aceptación y la cobranza asociada.',
    ],

    objetivos: [
      'Obtener los requisitos de aceptación de la documentación de cada cliente a partir de las fuentes en que se comunican, y representarlos como **reglas verificables y trazables a su origen**.',
      'Verificar, **antes del envío**, si la documentación de cada servicio cumple los requisitos del cliente, identificando los requisitos incumplidos y la fuente de la que surge cada uno.',
    ],

    arq: {
      nodos: [
        ['node1', 'Fuentes del cliente', 'Instructivos, portales, correos electrónicos y respuestas de rechazo.'],
        ['node2', 'Obtención de requisitos', 'Extracción desde las fuentes y decision mining sobre rechazos históricos. Revisión humana.'],
        ['node3', 'Reglas trazables', 'Condición verificable, con su fuente y versión.'],
        ['node4', 'Documentación del servicio', 'Datos extraídos de la documentación a presentar.'],
        ['node5', 'Verificación', 'Motor de reglas determinístico.'],
        ['node6', 'Resultado', 'Cumple, incumple o requiere revisión, indicando los requisitos involucrados y su origen.'],
      ],
      destacado: 2,
      validacion: 'Reglas obtenidas comparadas con las implementadas en las integraciones existentes. Verificación evaluada sobre documentación aceptada y rechazada de un período posterior al usado para obtenerlas.',
      tags: ['Procesamiento de lenguaje natural', 'Extracción de información', 'Decision mining', 'Sistemas basados en reglas'],
    },

    vista: [
      ['V', 'Valor y volumen', 'Áreas de facturación y cobranza de empresas de transporte que presentan la documentación de sus servicios a clientes con requisitos propios de aceptación.'],
      ['I', 'Impacto e innovación', 'Obtención de requisitos de aceptación desde las fuentes de cada cliente y los rechazos recibidos, representados como reglas trazables y aplicados a la verificación de la documentación antes del envío.'],
      ['S', 'Solución y alcance', 'MVP acotado a dos clientes con requisitos propios, sobre documentación histórica de sus servicios y los rechazos recibidos.'],
      ['T', 'Teoría y tesis', 'Procesamiento de lenguaje natural, extracción de información, decision mining sobre casos históricos y sistemas basados en reglas.'],
      ['A', 'Acceso a expertos', 'Área de facturación de la empresa, con acceso a las integraciones existentes como referencia y al historial de rechazos de los clientes.'],
    ],

    validacion: [
      ['¿Viabilidad del MVP en un semestre?', 'Sí', 'Los documentos, los rechazos y las reglas de referencia ya están disponibles en los sistemas de la empresa, sin necesidad de capturar datos nuevos ni de integrarse con los clientes.'],
      ['¿Justificación y novedad?', 'Sí', 'La propuesta utiliza las fuentes del cliente y sus rechazos para obtener reglas trazables de aceptación, en lugar de depender únicamente de reglas definidas manualmente.'],
      ['¿Acceso al conocimiento?', 'Sí', 'Se cuenta con acceso al personal de facturación, a las fuentes documentales de los clientes y a las reglas implementadas actualmente como referencia para validar las obtenidas.'],
      ['¿Proyección académica (TIF4)?', 'Sí', 'Permite estudiar la detección de cambios en los requisitos de aceptación y la generalización del método a nuevos clientes no considerados durante su desarrollo.'],
    ],
  },
];

// Enlace de cada fuente citada en las slides (la clave es el texto tal como aparece)
const FUENTES = {
  'Hulleck et al., 2022': 'https://doi.org/10.3389/fmedt.2022.901331',
  'Matsuzaka et al., 2025': 'https://doi.org/10.1298/ptr.E10342',
  'Ministerio de Salud, 2026': 'https://www.argentina.gob.ar/noticias/salud-crea-el-programa-nacional-para-el-diagnostico-y-tratamiento-del-acv',
  'Sánchez, Rev. Soc. Arg. Diabetes, 2023': 'https://revistasad.com/index.php/diabetes/article/view/684',
  'Sánchez, 2023': 'https://revistasad.com/index.php/diabetes/article/view/684',
  'Cruz Roja Argentina, 2024': 'https://cruzroja.org.ar/observatorio-humanitario/wp-content/uploads/2024/12/INFORME-CALIDAD-VIDA-PERSONAS-ADULTAS-MAYORES-2.pdf',
  'World Falls Guidelines, 2022': 'https://doi.org/10.1093/ageing/afac205',
  'Montero-Odasso et al., 2022': 'https://doi.org/10.1093/ageing/afac205',
  'Zanella et al., 2022': 'https://doi.org/10.1038/s41550-022-01721-z',
  'Casado y García, 2024': 'https://arxiv.org/abs/2402.00952',
  'OMS, 2026': 'https://www.who.int/news-room/fact-sheets/detail/blindness-and-visual-impairment',
  'Vision Loss Expert Group, 2025': 'https://doi.org/10.1080/09286586.2025.2464168',
  'Vision Loss Expert Group, 2021': 'https://doi.org/10.1016/S2214-109X(20)30425-3',
  'Kumar y Wang, 2024': 'https://arxiv.org/abs/2410.03022',
  'ANDIS, 2023': 'https://www.argentina.gob.ar/sites/default/files/informe_ejecutivo_de_noviembre_2023-datos_estadisticos.pdf',
  'ANDIS, Res. 47/2023': 'https://www.boletinoficial.gob.ar/detalleAviso/primera/279894/20230118',
};

module.exports = { AUTOR, PORTADA, TEMAS, FUENTES };
