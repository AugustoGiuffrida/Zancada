# Pitch deck · Zancada · modelo v3

**Estructura:** la del ejemplo Celita de la cátedra (portada → resumen ejecutivo →
problema → valor → arquitectura → competidores → ¿cuánto?), más una slide de magnitud,
porque en TIF2 el foco está en el problema.

**Contenido:** el del anteproyecto, tal como quedó el 2026-11-15.

**Reglas:**
- Títulos simples, solo el nombre de la sección, como en Celita («Resumen ejecutivo», «El problema», «El valor», «Arquitectura», «Competidores», «¿Cuánto?»). No se inventan frases (pedido de Augusto, 2026-11-21). Estilo (2026-11-28): mayúsculas espaciadas, como los rótulos del deck anterior, al tamaño grande y en el color oscuro de siempre (probó el gris y pidió volver al oscuro); el punto naranja va centrado con el texto.
- El resumen ejecutivo es una lista de dos afirmaciones numeradas, con el texto que redactó Augusto (2026-11-23).
- Pocas palabras por slide.
- Beneficios antes que características.
- Imagen antes que texto.

**Formato de cada slide:**
- **Pantalla:** lo que se ve.
- **Visual:** la imagen.
- **Se dice:** lo que se cuenta en voz alta.

Lo marcado como [A DEFINIR] o [VERIFICAR] está pendiente.

---

## 1 · Portada
- **Pantalla:**
  - Zancada
  - Lema: «La marcha, medida en la consulta» (confirmado por Augusto el 2026-11-28; la portada queda como está).
  - Augusto José Giuffrida Rey · TIF2 · Ingeniería en Informática · Universidad de Mendoza
  - Tutor especialista: Mg. Ing. Diego Navarro (agregado el 2026-11-28 como «Profesor»; cambiado el 2026-12-01 para coincidir con el anteproyecto).
  - «Presentación asistida por Claude (Anthropic)» (aclaración pedida por Augusto, 2026-11-28).
- **Visual:** la marca de Zancada.
- **Nota:** en el anteproyecto hay un comentario abierto, «Buscar mejor nombre». Si el nombre cambia, cambian la portada y la marca.

## 2 · Resumen ejecutivo
- **Pantalla (lista de dos afirmaciones numeradas; texto de Augusto, 2026-11-23):**
  1. Zancada permitirá obtener **mediciones cuantitativas de la marcha** durante las consultas y registrar los resultados de cada sesión, para apoyar a los profesionales en la evaluación y el seguimiento de sus pacientes.
  2. Utilizaremos **un celular convencional** y un modelo de estimación de pose para analizar el movimiento en tiempo real, sin colocar marcadores sobre el paciente ni recurrir a equipamiento de laboratorio.
- **Visual (elegido por Augusto, 2026-11-28):** la lista a la izquierda, con números en círculos naranjas y lo central de cada frase en naranja; a la derecha, una ilustración en un marco rosa redondeado: el cuadro de video con el paciente, las articulaciones detectadas, el ángulo de rodilla y su curva. Pidió sumar una imagen porque la lista sola quedaba plana al lado de «El valor» y «Arquitectura».
- **Descartado:** texto con celular a la derecha, panel naranja, dos tarjetas (apiladas o lado a lado: «muy repetitivo»), fondo oscuro tipo Celita, titular grande con rótulo chico, números grandes con curva al pie, círculo naranja con la rodilla, gráfico abstracto de trazos y foto con fichas de datos.

## 3 · El problema
- **Pantalla (cuatro puntos en grilla de 2 × 2; títulos del deck anterior, pedido de Augusto, 2026-11-23):**
  - **01 · Evaluación visual:** el análisis de la marcha se apoya principalmente en la observación del profesional y en escalas cualitativas (Hulleck et al., 2022).
  - **02 · Dependencia del observador:** al estimar ángulos a simple vista, la concordancia entre profesionales fue limitada, con ICC de 0,04 a 0,59 (Matsuzaka et al., 2025).
  - **03 · Seguimiento sin medidas:** sin mediciones obtenidas de forma sistemática, resulta difícil cuantificar la evolución de la marcha entre sesiones (profesionales consultados, igual que en el deck anterior).
  - **04 · Medición limitada al laboratorio:** los sistemas instrumentados para el análisis de la marcha requieren equipamiento costoso y procedimientos complejos, lo que dificulta su uso en consultas habituales (Hulleck et al., 2022).
- **Se dice:** cerrar con el problema del anteproyecto: falta una herramienta que permita medir durante la consulta, registrar los resultados y compararlos entre sesiones.

## 4 · Magnitud
- **Pantalla (dos filas: dos cifras y una tarjeta que las conecta con la marcha; fuentes citadas como en el anteproyecto, 2026-11-23):**
  - **ACV:**
    - 50.000+ personas sufren un ACV por año en Argentina (Ministerio de Salud, 2026).
    - 2 de cada 3 o más quedan con secuelas que afectan su independencia y requieren rehabilitación (Sánchez, 2023).
    - Tarjeta «Recuperar la marcha»: la movilidad, el equilibrio y la marcha independiente forman parte de los objetivos de la rehabilitación post-ACV (Sánchez, 2023).
  - **Caídas:**
    - 35 % de los mayores de 60 en Argentina refiere haberse caído en el último año (Cruz Roja Argentina, 2024).
    - 26 % de esas caídas tuvo como consecuencia fracturas o lesiones graves (Cruz Roja Argentina, 2024).
    - Tarjeta «Evaluar la marcha»: las guías internacionales recomiendan evaluar la marcha al valorar el riesgo de caídas y usar pruebas funcionales para seguir la evolución (Montero-Odasso et al., 2022).
- **Visual:** fondo naranja, cifras grandes y la conclusión de cada fila en un recuadro claro. El 2026-11-28 se probaron el recuadro en naranja y sin recuadro; Augusto pidió volver al diseño original.

## 5 · El valor
- **Pantalla (6 valores, título y una línea cada uno; textos de Augusto, 2026-11-25):**
  - **Análisis cuantitativo:** medición del ángulo de rodilla y de los tiempos del ciclo de marcha.
  - **Mediciones en tiempo real:** esqueleto, curva del ángulo de rodilla y rango de movimiento durante la captura. (Redacción de Claude, 2026-11-28, para alinearla con el tiempo real definido en Arquitectura.)
  - **Sin marcadores ni laboratorio:** un celular convencional en un trípode.
  - **Seguimiento del paciente:** registro y comparación de las mediciones obtenidas en distintas sesiones.
  - **Modelo validado:** modelo de estimación de pose evaluado en estudios de análisis de la marcha.
  - **Procesamiento local:** los videos se procesan en los dispositivos de los profesionales.
- **Visual:** seis tarjetas con dibujo, en dos filas de tres; las bandas alternan tres tonos del naranja (fuerte, medio y rosa). Diseño elegido por Augusto el 2026-11-26.
- **Se dice:**
  - La precisión viene de un modelo ya validado: en el ángulo de rodilla, el error frente a sensores fue de 3 a 4° (Russo et al., 2026), y los parámetros temporales concordaron con un sistema con marcadores (Hii et al., 2023).
  - Todo funciona en forma local: los videos no salen de los equipos del profesional.

## 6 · Arquitectura
- **Pantalla:** todo ocurre en el celular, con dos modalidades de análisis (texto aprobado por Augusto, 2026-11-26). No se organiza por dispositivo y la computadora no aparece.
  - **Celular en trípode:** graba al paciente caminando, en vista lateral.
  - **Modelo de pose:** MediaPipe detecta las articulaciones del cuerpo.
  - **Análisis en tiempo real:** procesamiento durante la captura. (Texto de Augusto, 2026-11-28.)
  - **Análisis diferido:** procesamiento de la grabación completa. (Texto de Augusto, 2026-11-28.)
  - **Revisión profesional:** ajuste de los eventos detectados. (Va entre el análisis y el historial.)
  - **Historial del paciente:** registro de las mediciones y comparación entre sesiones.
- Sin línea de tecnologías ni recuadro de fondo (pedido de Augusto, 2026-11-28).
- **Visual (elegido por Augusto, 2026-11-28):** cinco columnas del mismo alto unidas con flechas, con la del medio partida en las dos modalidades. Cada tarjeta va en un tono del naranja (fuerte en el celular, medio en modelo y revisión, rosa en las modalidades y el historial) y lleva su dibujo en una zona algo más oscura del mismo color. Sin recuadro de fondo.
- **Se dice:**
  - En tiempo real se muestran la flexión máxima, la extensión máxima y el rango de movimiento de cada rodilla, que es lo que valida Russo et al. (2026). Cadera y tobillo quedan afuera: no hay validación con MediaPipe (búsqueda del 2026-11-26, no exhaustiva).
  - Las dos modalidades corren en el celular: Full en tiempo real y Heavy en diferido, sobre todos los cuadros, que es la configuración validada para los tiempos (Hii et al., 2023).
  - El alcance es solo la rodilla y los parámetros temporales, porque para la cadera y el tobillo la concordancia publicada es baja (Menychtas et al., 2023).
- **Pendiente:** medir cuánto tarda la variante Heavy en un celular; ajustar el anteproyecto, que todavía habla de dos aplicaciones.

## 7 · Competidores
- **Pantalla:** cuadro de fortalezas y debilidades.

  | Opción | Fortaleza | Limitación |
  |---|---|---|
  | Laboratorios de marcha | Sistemas de referencia para el análisis cuantitativo del movimiento. | Equipamiento costoso y procedimientos complejos. |
  | Kinovea | Gratuito. Permite medir ángulos, distancias y tiempos sobre video. | Identificación manual de puntos y seguimiento semiautomático. |
  | OpenCap | Análisis tridimensional automatizado, sin marcadores y gratuito para investigación. | Procesamiento en la nube y captura mediante dispositivos iOS. |
  | **Zancada** | Análisis en tiempo real desde el celular, procesamiento local e historial por paciente. | Alcance limitado al ángulo de flexión de rodilla y los parámetros temporales de la marcha. |

  Textos de Augusto (2026-11-28). Criterios que fijó: comparar por fortalezas y limitaciones, no con cruces y tildes; no generalizar la cifra de 1 mm de Topley y Richards (es de pruebas sobre los equipos, queda solo en las notas); no decir «validado solo en personas sanas»; no sumar más competidores; mantener el recuadro naranja de Zancada.

  Fuentes, verificadas el 2026-11-15:
  - Laboratorios de la marcha (verificado el 2026-11-28, solo resúmenes): Topley y Richards (2020), J Biomech 106:109820, ningún sistema optoelectrónico tuvo un error máximo mayor a 1,0 mm al medir la distancia entre marcadores; McGinley et al. (2009), Gait Posture 29:360-369, la mayoría de los estudios informa errores menores a 5° en los ángulos. «Evaluación visual» salió del cuadro: Augusto la considera una alternativa, no un competidor (2026-11-28).
  - Kinovea: kinovea.org (features y notas de la versión 2025.2). No trae detección de esqueleto propia: importa archivos .trc generados por Sports2D.
  - OpenCap: Gilon, Miller y Uhlrich (2026), arXiv:2603.24733 (OpenCap Monocular). La versión estándar usa «two or more smartphone videos».

- **Se dice:** mostrar también nuestras debilidades le da credibilidad al cuadro.

## 8 · ¿Cuánto?
- **Resumen (bajo el título):** «Desarrollo estimado: 4 meses». Augusto aclaró (2026-11-28) que solo tiene TIF3 para desarrollar; pidió no escribir «durante TIF3» en la slide.
- **Pantalla (fases, con duración en meses desde el inicio; textos de Augusto, 2026-11-28):**

  | Fase | Descripción | Duración |
  |---|---|---|
  | 1. Captura y análisis en tiempo real | Grabación, integración de MediaPipe y cálculo del ángulo de rodilla. | 1 mes |
  | 2. Análisis diferido | Procesamiento de video y cálculo de parámetros temporales. | 1 mes |
  | 3. Revisión e historial | Corrección de eventos y comparación entre sesiones. | 1 mes |
  | 4. Evaluación y ajustes | Pruebas de rendimiento y consistencia de las mediciones. | 1 mes |

- **Pantalla (recursos, por rubro):**
  - **Equipamiento:** celular Android y trípode. Sin computadora: Augusto pidió sacarla dos veces (2026-11-28), también como equipo de desarrollo.
  - **Software:** MediaPipe y Android SDK, sin costos de licenciamiento (no «sin licencias»: gratuito no significa sin licencia).
  - **Datos de prueba:** videos con eventos de marcha y ángulos anotados manualmente.
  - **Infraestructura:** sin servidores ni servicios en la nube.
  - **Costos:** limitados al equipamiento que sea necesario adquirir.
- **Se dice:** las duraciones son aproximadas; las pruebas se hacen durante todo el desarrollo, no solo en el último mes.
- **Visual:** como los decks de referencia: lista de fases con una barra por fase sobre cuatro meses y, a la derecha, un panel rosa con los recursos.
- **Pendiente:** confirmar si la documentación va dentro de estos cuatro meses; las duraciones de un mes por fase son una estimación de Claude.

---

## Cambios respecto del deck anterior (TIF2-Pitch-Marcha.pptx)
- **Salen:**
  - «Producto»: el flujo de pantallas.
  - «Diferencial»: se suma a «El valor».
  - «Plan de validación»: la verificación pasa a ser la fase 4 de «¿Cuánto?».
- **Entra:** «¿Cuánto?», que está en Celita.
- **Se corrige respecto del anteproyecto:**
  - Ya no dice «todo en el celular»: son dos aplicaciones.
  - Se sacan la variante Lite y las «distancias».
  - Se saca la evaluación en pacientes contra el IBio como evidencia nueva.
  - Se saca el término «registros cualitativos».

## Pendientes para decidir
- «¿Cuánto?»: confirmar si la documentación entra en los cuatro meses.
- Medir cuánto tarda la variante Heavy de MediaPipe en un celular.
- Anteproyecto: alinearlo con la arquitectura nueva (todo en el celular, revisión profesional) y con el plazo de cuatro meses.
- Nombre: en el anteproyecto sigue abierto el comentario «Buscar mejor nombre».
