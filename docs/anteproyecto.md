# Anteproyecto

Copia del texto final del anteproyecto, tal como quedó en diciembre de 2026. El original es un documento de Google con el formato de la cátedra: cada sección en un recuadro, Calibri 12 e interlineado 1,5.

**Zancada: análisis y seguimiento cuantitativo de la marcha**

Augusto José Giuffrida Rey · Anteproyecto de tesis · Facultad de Ingeniería · Ingeniería en Informática · Universidad de Mendoza

## Límites de la plantilla de la cátedra

| Sección | Límite | Texto actual |
|---|---|---|
| 1. Presentación del problema | 500 palabras | 413 |
| 2. Objetivos | 4 objetivos | 3 |
| 3. Breve marco teórico y estado del arte | 400 palabras | 311 |
| 4. Aproximación metodológica | 200 palabras | 177 |
| 5. Bibliografía | Mínimo 5, en español e inglés; normas APA | 14 referencias y 2 obras consultadas |

## 1. Presentación del problema

La capacidad de caminar es fundamental para la autonomía de las personas. Distintas enfermedades o lesiones pueden afectarla y limitar sus actividades cotidianas. En Argentina, más de 50.000 personas sufren un accidente cerebrovascular (ACV) por año (Ministerio de Salud de la Nación, 2026), y al menos dos de cada tres presentan secuelas que afectan su independencia y requieren rehabilitación. Entre los objetivos de este proceso se encuentran recuperar la movilidad, el equilibrio y la capacidad de caminar de manera independiente (Sánchez, 2023).

La evaluación de la marcha también es relevante para valorar el riesgo de caídas. Según un informe de Cruz Roja Argentina (2024), el 35 % de las personas mayores de 60 años encuestadas había sufrido alguna caída durante el último año y, entre quienes se cayeron, el 26 % presentó fracturas o lesiones graves. Las guías internacionales recomiendan evaluar la marcha y el equilibrio para valorar este riesgo y utilizar pruebas funcionales para seguir la evolución de los pacientes (Montero-Odasso et al., 2022).

Uno de los métodos habituales para evaluar la marcha es la observación directa del profesional (Hulleck et al., 2022). Este procedimiento permite describir características del movimiento, pero no proporciona por sí mismo mediciones numéricas para determinar la magnitud de los cambios entre sesiones. Además, la estimación visual de parámetros como los ángulos articulares puede variar entre profesionales. Matsuzaka et al. (2025) reportaron coeficientes de correlación intraclase (ICC) de entre 0,04 y 0,59 en estas estimaciones, lo que indica una concordancia limitada entre evaluadores.

Para obtener mediciones detalladas de la marcha existen sistemas especializados, como los utilizados en los laboratorios de análisis del movimiento. Aunque estos métodos están disponibles desde hace décadas, su uso sigue asociado principalmente a instituciones de investigación. Esto se debe, en parte, al costo del equipamiento y a la complejidad de los procedimientos y del análisis de datos (Hulleck et al., 2022).

Otra alternativa es analizar videos de una persona mientras camina. A partir de las imágenes, es posible seguir el movimiento de distintas partes del cuerpo y obtener mediciones de la marcha. Para realizar este análisis se utilizan modelos de estimación de pose, que identifican puntos anatómicos en las imágenes sin necesidad de colocar marcadores sobre el paciente.

El problema que aborda este trabajo es la necesidad de contar con una herramienta que permita obtener mediciones de la marcha durante las consultas, registrar los resultados y compararlos entre distintas sesiones para apoyar a los profesionales en la evaluación y el seguimiento de sus pacientes.

## 2. Objetivos

- Desarrollar una herramienta que obtenga mediciones cuantitativas de la marcha a partir de video, para asistir al profesional en la evaluación y el seguimiento de pacientes.
- Implementar el análisis de la marcha mediante un modelo preentrenado de estimación de pose, permitiendo obtener mediciones tanto en tiempo real como a partir de la grabación completa.
- Desarrollar funcionalidades para registrar, visualizar y comparar las mediciones obtenidas entre distintas sesiones, permitiendo el seguimiento de la evolución de cada paciente.

## 3. Breve marco teórico y estado del arte

Para estudiar la marcha de una persona, se utiliza como referencia el ciclo de marcha, que comprende el movimiento desde el contacto de un pie con el suelo hasta su siguiente contacto. Este ciclo se divide en una fase de apoyo, que ocupa aproximadamente el 60 % de su duración, y una fase de balanceo, que representa el 40 % restante. Durante parte del apoyo, ambos pies permanecen en contacto con el suelo, lo que se denomina doble apoyo (Perry y Burnfield, 2010). A partir de estos eventos se calculan parámetros temporales, mientras que el movimiento de las articulaciones puede describirse mediante ángulos, como la flexión de rodilla.

Para obtener estas mediciones a partir de un video, los modelos de estimación de pose ubican puntos del cuerpo, como la rodilla o el tobillo, en cada imagen. Al seguir esos puntos a lo largo del video, es posible calcular ángulos y detectar los eventos de la marcha sin colocar marcadores. Entre los modelos evaluados para analizar la marcha con una sola cámara se encuentran OpenPose (Stenum et al., 2021), MoveNet (Washabaugh et al., 2022) y MediaPipe. Este último estima 33 puntos, incluidos el talón y la punta del pie, y fue diseñado para ejecutarse en tiempo real en dispositivos móviles (Bazarevsky et al., 2020).

Hii et al. (2023) utilizaron MediaPipe para obtener parámetros temporales con buena concordancia frente a un sistema con marcadores. Por su parte, Russo et al. (2026) estimaron el ángulo de flexión de rodilla a partir de videos grabados con un celular en 27 voluntarios sanos, con errores medios de entre 3,15° y 4,10° respecto de sensores inerciales. Sin embargo, Menychtas et al. (2023) reportaron una concordancia baja para la cadera y el tobillo con el mismo modelo. Estos antecedentes permiten delimitar el alcance del presente trabajo a las mediciones de rodilla y los parámetros temporales de la marcha.

## 4. Aproximación metodológica

El desarrollo será incremental, con una versión funcional en cada iteración. La solución es una aplicación para Android que se ejecuta en el celular, sin servidores.

El celular, ubicado en un trípode, graba al paciente caminando en vista lateral, y MediaPipe detecta los puntos anatómicos en cada imagen. En tiempo real, la aplicación muestra el esqueleto, la curva del ángulo de rodilla y su rango de movimiento (Russo et al., 2026), y verifica el encuadre y la cantidad de pasos. En diferido, procesa la grabación completa con la variante más precisa y más lenta del modelo, para detectar los eventos del ciclo y calcular los parámetros temporales (Hii et al., 2023).

Antes de guardar la sesión, el profesional puede ajustar los eventos detectados y descartar ciclos mal identificados (Menychtas et al., 2023). Las mediciones confirmadas se registran en el historial del paciente para compararlas entre sesiones.

La evaluación medirá el rendimiento (cuadros por segundo, latencia y tiempo de procesamiento) y verificará las mediciones con eventos y ángulos marcados manualmente (mejora de redacción asistida por Claude; Anthropic, 2026).

## 5. Bibliografía y referencias bibliográficas

### 5.1 Referencias bibliográficas

Anthropic. (2026). *Claude* (Claude Opus 5.5) [Large language model]. <https://claude.ai>

Bazarevsky, V., Grishchenko, I., Raveendran, K., Zhu, T., Zhang, F., & Grundmann, M. (2020). *BlazePose: On-device real-time body pose tracking*. arXiv. <https://doi.org/10.48550/arXiv.2006.10204>

Cruz Roja Argentina. (2024). *Calidad de vida de personas adultas mayores en Argentina 2024* [Informe]. Observatorio Humanitario. <https://cruzroja.org.ar/observatorio-humanitario/wp-content/uploads/2024/12/INFORME-CALIDAD-VIDA-PERSONAS-ADULTAS-MAYORES-2.pdf>

Hii, C. S. T., Gan, K. B., Zainal, N., Mohamed Ibrahim, N., Azmin, S., Mat Desa, S. H., van de Warrenburg, B., & You, H. W. (2023). Automated gait analysis based on a marker-free pose estimation model. *Sensors, 23*(14), 6489. <https://doi.org/10.3390/s23146489>

Hulleck, A. A., Menoth Mohan, D., Abdallah, N., El Rich, M., & Khalaf, K. (2022). Present and future of gait assessment in clinical practice: Towards the application of novel trends and technologies. *Frontiers in Medical Technology, 4*, 901331. <https://doi.org/10.3389/fmedt.2022.901331>

Matsuzaka, D., Wagatsuma, K., Shimada, T., Ikushima, K., & Fujisawa, H. (2025). Reliability and validity of observational gait analysis by physical therapists: Possibility of verifying accuracy and improving technology in visual measurement of joint angles. *Physical Therapy Research, 28*(2), 129-136. <https://doi.org/10.1298/ptr.E10342>

Menychtas, D., Petrou, N., Kansizoglou, I., Giannakou, E., Grekidis, A., Gasteratos, A., Gourgoulis, V., Douda, E., Smilios, I., Michalopoulou, M., Sirakoulis, G. C., & Aggelousis, N. (2023). Gait analysis comparison between manual marking, 2D pose estimation algorithms, and 3D marker-based system. *Frontiers in Rehabilitation Sciences, 4*, 1238134. <https://doi.org/10.3389/fresc.2023.1238134>

Ministerio de Salud de la Nación. (2026, 26 de mayo). *Salud crea el Programa Nacional para el Diagnóstico y Tratamiento del ACV*. Argentina.gob.ar. <https://www.argentina.gob.ar/noticias/salud-crea-el-programa-nacional-para-el-diagnostico-y-tratamiento-del-acv>

Montero-Odasso, M., van der Velde, N., Martin, F. C., Petrovic, M., Tan, M. P., Ryg, J., Aguilar-Navarro, S., Alexander, N. B., Becker, C., Blain, H., Bourke, R., Cameron, I. D., Camicioli, R., Clemson, L., Close, J., Delbaere, K., Duan, L., Duque, G., Dyer, S. M., … Masud, T. (2022). World guidelines for falls prevention and management for older adults: A global initiative. *Age and Ageing, 51*(9), afac205. <https://doi.org/10.1093/ageing/afac205>

Perry, J., & Burnfield, J. M. (2010). *Gait analysis: Normal and pathological function* (2.ª ed.). SLACK Incorporated.

Russo, M., Ricciardi, C., Romano, M., Santoriello, V., Ponsiglione, A. M., Amato, F., & Spadea, M. F. (2026). Estimation of the knee joint with single-camera smartphone. *Sensors, 26*(7), 2148. <https://doi.org/10.3390/s26072148>

Sánchez, H. (2023). Rehabilitación post-ACV. *Revista de la Sociedad Argentina de Diabetes, 57*(3Sup), 24-25. <https://doi.org/10.47196/diab.v57i3Sup.684>

Stenum, J., Rossi, C., & Roemmich, R. T. (2021). Two-dimensional video-based analysis of human gait using pose estimation. *PLOS Computational Biology, 17*(4), e1008935. <https://doi.org/10.1371/journal.pcbi.1008935>

Washabaugh, E. P., Shanmugam, T. A., Ranganathan, R., & Krishnan, C. (2022). Comparing the accuracy of open-source pose estimation methods for measuring gait kinematics. *Gait & Posture, 97*, 188-195. <https://doi.org/10.1016/j.gaitpost.2022.08.008>

### 5.2 Bibliografía

Hong, S., Choi, H., & Kweon, H. (2025). AI-based gait analysis system for rehabilitation: Usability evaluation of human-technology interaction. *JMIR Rehabilitation and Assistive Technologies, 12*, e80748. <https://doi.org/10.2196/80748>

Wade, L., Needham, L., McGuigan, P., & Bilzon, J. (2022). Applications and limitations of current markerless motion capture methods for clinical gait biomechanics. *PeerJ, 10*, e12995. <https://doi.org/10.7717/peerj.12995>
