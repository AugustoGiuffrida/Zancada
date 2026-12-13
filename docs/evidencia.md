# Evidencia

Este documento reúne los estudios leídos durante TIF2, con sus cifras, y deja anotado qué se buscó y qué no se encontró.

## Cómo leer este documento

- Todos los estudios son en **personas sanas**, salvo que se indique otra cosa.
- Cada bloque dice **qué se verificó** (resumen o texto completo) y **cuándo**. Antes de citar una cifra en un documento nuevo, conviene volver a la fuente.
- Las búsquedas se hicieron en Europe PMC y no fueron exhaustivas.

## Los tres estudios que definen el alcance

### Russo et al., 2026: ángulo de rodilla con un celular

Russo, M., et al. (2026). Estimation of the knee joint with single-camera smartphone. *Sensors, 26*(7), 2148. <https://doi.org/10.3390/s26072148>

- **Qué hicieron:** grabaron a 27 voluntarios sanos con un celular en un trípode y estimaron el ángulo de rodilla con MediaPipe.
- **Referencia:** sensores inerciales (APDM OPAL), no un sistema óptico.
- **Resultados (derecha / izquierda):**
  - Flexión: error medio absoluto de 4,10° / 3,15°; correlación de 0,916 / 0,845.
  - Extensión: error medio absoluto de 2,30° / 3,12°.
  - Tobillo: mala concordancia.
- **Variante del modelo:** Full, con MediaPipe 0.10.14.
- **Método (texto completo, PMC13075125):**
  - Celular en trípode, a 0,9 m y 3 m, 30 cuadros por segundo. Falta confirmar en el texto cuál de las dos medidas es la altura y cuál la distancia.
  - Calibración de la cámara con un tablero.
  - Ángulo de rodilla: arcocoseno entre los vectores cadera→rodilla y rodilla→tobillo.
  - Informan solo máximo, mínimo y rango de movimiento. No detectan eventos ni calculan parámetros temporales.
- **Importante:** el video se pasó a una computadora para procesarlo. No corrieron el modelo en el celular.

### Hii et al., 2023: parámetros temporales

Hii, C. S. T., et al. (2023). Automated gait analysis based on a marker-free pose estimation model. *Sensors, 23*(14), 6489. <https://doi.org/10.3390/s23146489>

- **Qué hicieron:** compararon MediaPipe con un sistema de marcadores (Vicon), solo en parámetros temporales.
- **Resultados:** coeficiente de correlación intraclase (ICC) mayor a 0,75 en casi todos los parámetros.
- **Variante del modelo:** BlazePose GHUM Heavy, a 9 cuadros por segundo en CPU.
- **Método (texto completo, PMC10384445):**
  - Procesamiento fuera de línea, en una laptop.
  - Eventos por la distancia horizontal entre la cadera y la punta del pie: el máximo es el contacto y el mínimo es el despegue.
  - Suavizado con spline y filtro Butterworth.
- **Importante:** señalan que 25 cuadros por segundo no alcanzan para medir bien el doble apoyo. Hay que definir a qué velocidad graba el celular.

### Menychtas et al., 2023: cadera y tobillo

Menychtas, D., et al. (2023). Gait analysis comparison between manual marking, 2D pose estimation algorithms, and 3D marker-based system. *Frontiers in Rehabilitation Sciences, 4*, 1238134. <https://doi.org/10.3389/fresc.2023.1238134>

- **Qué hicieron:** compararon OpenPose y MediaPipe con Vicon en 17 adultos mayores caminando en cinta, con una cámara sagital a 100 Hz.
- **Resultados con MediaPipe:**
  - Cadera y tobillo: mala concordancia.
  - Rodilla: concuerda en la flexión, pero confunde la pierna izquierda con la derecha durante el apoyo (el esqueleto «parpadea»).
- **Por qué importa:**
  - Es la única validación directa de la cadera con MediaPipe que se encontró, y es negativa.
  - En la discusión proponen una herramienta donde el usuario corrige los errores del modelo. Es el respaldo de la etapa de revisión profesional.

## Lo que ningún estudio hace

Ninguno de los estudios leídos:

- corre el modelo en tiempo real en el celular;
- junta en una misma herramienta los tiempos y los ángulos;
- guarda un historial por paciente;
- trabaja con pacientes.

Eso es lo que aporta Zancada como desarrollo. También es el riesgo principal: hay que comprobar que la implementación en el celular reproduce lo publicado (ver [plan-tif3.md](plan-tif3.md)).

## Otros modelos de pose

Verificados en resúmenes o texto de Europe PMC, octubre de 2026.

| Estudio | Modelo | Resultado |
|---|---|---|
| Stenum et al., 2021, *PLoS Comput Biol*, [10.1371/journal.pcbi.1008935](https://doi.org/10.1371/journal.pcbi.1008935) | OpenPose BODY_25, una cámara sagital, 32 sanos | Error medio: cadera 4,0°, rodilla 5,6°, tobillo 7,4°. Publicaron un cuaderno de Colab |
| Washabaugh et al., 2022, *Gait Posture*, [10.1016/j.gaitpost.2022.08.008](https://doi.org/10.1016/j.gaitpost.2022.08.008) | OpenPose, MoveNet y DeepLabCut, 32 sanos | Cadera: OpenPose 3,7°, MoveNet Thunder 4,6°. Rodilla: OpenPose 5,1° |
| Matsuda et al., 2024, *Sensors*, [10.3390/s24082516](https://doi.org/10.3390/s24082516) | OpenPose 2D frente a Vicon | ICC mayor a 0,769 salvo en algunos ángulos; cadera débil |
| Park et al., 2026, *Medicina*, [10.3390/medicina62020418](https://doi.org/10.3390/medicina62020418) | Una cámara (app de celular), 16 sanos | Cadera y rodilla comparables en el plano sagital; tobillo peor. No especifica que el modelo sea MediaPipe |
| DeepLabCut, 2025, *J Biomech*, [10.1016/j.jbiomech.2025.112708](https://doi.org/10.1016/j.jbiomech.2025.112708) | DeepLabCut | Hay que entrenarlo con datos propios |
| Scataglini et al., 2024, *Sensors*, [10.3390/s24113686](https://doi.org/10.3390/s24113686) | Metaanálisis de sistemas 3D sin marcadores, con varias cámaras | Tobillo pobre |

Por qué se eligió MediaPipe y no los otros: ver [decisiones.md](decisiones.md).

## El modelo: BlazePose

Bazarevsky, V., et al. (2020). BlazePose: On-device real-time body pose tracking. arXiv. <https://doi.org/10.48550/arXiv.2006.10204>

- Estima 33 puntos del cuerpo, incluidos el talón y la punta del pie.
- Fue diseñado para correr en tiempo real en el celular: más de 30 cuadros por segundo en un Pixel 2.

## El problema: evaluación visual y laboratorios

### Hulleck et al., 2022

Hulleck, A. A., et al. (2022). Present and future of gait assessment in clinical practice. *Frontiers in Medical Technology, 4*, 901331. <https://doi.org/10.3389/fmedt.2022.901331>

Revisión de alcance. Citas verificadas en el texto (PMC9800936) el 2026-11-23; solo se leyó hasta la sección 3.3.

- La observación predomina en la clínica: «Observational gait and qualitative scales continue to be predominantly used in clinics».
- Es subjetiva y depende del observador.
- El análisis instrumentado se usa poco por el costo, el equipamiento, la complejidad de los protocolos y del análisis de datos, el tiempo de preparación, el espacio y el personal capacitado.
- **Cuidado:** no dice en forma literal que la observación impida comparar entre sesiones. Esa frase es una descripción propia del anteproyecto.

### Matsuzaka et al., 2025

Matsuzaka, D., et al. (2025). Reliability and validity of observational gait analysis by physical therapists. *Physical Therapy Research, 28*(2), 129-136. <https://doi.org/10.1298/ptr.E10342>

- Al estimar ángulos articulares a simple vista, la concordancia entre profesionales fue limitada: ICC de 0,04 a 0,59.

### Otras fuentes sobre adopción clínica

| Estudio | Qué aporta |
|---|---|
| Sharma et al., 2024, *Gait Posture* 108:228-242, [10.1016/j.gaitpost.2023.12.003](https://doi.org/10.1016/j.gaitpost.2023.12.003) | Revisión de alcance. La barrera principal es la dificultad para interpretar los datos. Los profesionales valoran reportes, valores normativos y gráficos, no datos crudos. No incluye modelos de pose sobre video |
| Hong et al., 2025, *JMIR Rehabil Assist Technol* 12:e80748, [10.2196/80748](https://doi.org/10.2196/80748) | Usabilidad de un sistema en tablet con 5 kinesiólogos: puntaje SUS de 57. Barreras: calibración manual, reportes con poco detalle clínico, falta de integración con la historia clínica |
| Wade et al., 2022, *PeerJ* 10:e12995, [10.7717/peerj.12995](https://doi.org/10.7717/peerj.12995) | Los ángulos sin marcadores todavía no alcanzaban precisión clínica (es anterior a Russo, 2026) |
| Avogaro et al., 2023, *Front Comput Sci*, [10.3389/fcomp.2023.1153160](https://doi.org/10.3389/fcomp.2023.1153160) | El uso de la estimación de pose en aplicaciones biomédicas sigue en investigación |
| Puig-Diví et al., 2026, *Front Bioeng Biotechnol*, [10.3389/fbioe.2026.1815411](https://doi.org/10.3389/fbioe.2026.1815411) | Celular y Kinovea manual, 84 sanos, 4 evaluadores. Confiabilidad alta en velocidad y cadencia; rodilla 0,65 a 0,85; fases temporales pobres (0,31 a 0,43) |

Las lecciones de Sharma y Hong sirven para diseñar las pantallas: mostrar gráficos y comparaciones, no datos crudos, y evitar la calibración manual si se puede.

## Magnitud del problema

| Dato | Fuente |
|---|---|
| Más de 50.000 personas sufren un ACV por año en Argentina | Ministerio de Salud de la Nación, 2026 |
| Dos de cada tres o más quedan con secuelas que requieren rehabilitación; recuperar la marcha es uno de los objetivos | Sánchez, 2023, [10.47196/diab.v57i3Sup.684](https://doi.org/10.47196/diab.v57i3Sup.684) |
| El 35 % de los mayores de 60 refiere una caída en el último año; el 26 % de esas caídas terminó en fractura o lesión grave | Cruz Roja Argentina, 2024 |
| Las guías recomiendan evaluar la marcha al valorar el riesgo de caídas | Montero-Odasso et al., 2022, [10.1093/ageing/afac205](https://doi.org/10.1093/ageing/afac205) |

Las referencias completas están en [anteproyecto.md](anteproyecto.md).

## Precisión de los laboratorios de marcha

Verificado en resúmenes de Europe PMC el 2026-11-28.

| Estudio | Resultado |
|---|---|
| Topley y Richards, 2020, *J Biomech* 106:109820, [10.1016/j.jbiomech.2020.109820](https://doi.org/10.1016/j.jbiomech.2020.109820) | Ningún sistema optoelectrónico tuvo un error máximo mayor a 1,0 mm al medir la distancia entre marcadores |
| Merriaux et al., 2017, *Sensors* 17(7):1591, [10.3390/s17071591](https://doi.org/10.3390/s17071591) | Vicon: error absoluto medio estático de 0,15 mm |
| McGinley et al., 2009, *Gait Posture* 29(3):360-369, [10.1016/j.gaitpost.2008.09.003](https://doi.org/10.1016/j.gaitpost.2008.09.003) | En la cinemática 3D, la mayoría de los estudios informa errores menores a 5°, salvo en las rotaciones de cadera y rodilla |

**Cuidado con la cifra de 1 mm:** es la precisión del equipo de captura en pruebas técnicas, no la de las mediciones clínicas. Para comparar con nuestros 3 a 4° de error en la rodilla, la cifra que corresponde es la de McGinley (menos de 5° en los ángulos).

## Búsquedas hechas y huecos

### Cadera y tobillo con MediaPipe (2026-11-26)

- **Consulta:** Europe PMC, `(MediaPipe OR BlazePose) AND gait AND (hip OR ankle)` más términos de validación, de 2023 a 2026.
- **Resultado:** 198 resultados; se leyeron los 100 más recientes. Ninguno informa la cadera al caminar con MediaPipe, y el tobillo sigue mal.
- **Sin revisar:** los 100 resultados más antiguos y el preprint de Research Square rs-3239200 (BlazePose en cadera, rodilla y tobillo frente a 3D).

### Parámetros espaciales con MediaPipe (2026-11)

- No se encontró validación de la longitud de paso ni de la velocidad con MediaPipe sin un modelo adicional. Hii valida solo tiempos.

### Marcha patológica

- No se encontró un conjunto de datos público de marcha patológica en adultos con video y 3D sincronizados.
