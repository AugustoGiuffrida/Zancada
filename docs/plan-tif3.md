# Plan para TIF3

## En pocas palabras

El desarrollo se hace en TIF3, que empieza en marzo de 2027, y está estimado en cuatro meses. Solo se cuenta con TIF3 para desarrollar: no se puede planificar desarrollo en TIF4.

## Decisiones ya tomadas

- **Plataforma:** aplicación Android nativa.
- **Lenguaje:** Kotlin, por su integración con MediaPipe.
- **Modelo:** MediaPipe Pose Landmarker (ver [mediapipe-android.md](mediapipe-android.md)).
- **Sin servidores ni nube.**
- **Equipo:** desarrollo individual.

## Fases

| Fase | Qué incluye | Duración |
|---|---|---|
| 1. Captura y análisis en tiempo real | Grabación, integración de MediaPipe y cálculo del ángulo de rodilla | 1 mes |
| 2. Análisis diferido | Procesamiento de video y cálculo de parámetros temporales | 1 mes |
| 3. Revisión e historial | Corrección de eventos y comparación entre sesiones | 1 mes |
| 4. Evaluación y ajustes | Pruebas de rendimiento y consistencia de las mediciones | 1 mes |

- Las duraciones son aproximadas y las fases pueden solaparse. La división en un mes por fase es una estimación hecha durante TIF2, sin datos de desarrollo.
- Las pruebas se hacen durante todo el desarrollo, no solo en el último mes.
- El desarrollo es incremental: cada iteración termina con una versión que funciona.
- Este plan cubre solo el desarrollo. El informe final no está incluido.

## Recursos

| Rubro | Detalle |
|---|---|
| Equipamiento | Celular Android y trípode |
| Software | MediaPipe y Android SDK, sin costos de licenciamiento |
| Datos de prueba | Videos con eventos de marcha y ángulos anotados manualmente |
| Infraestructura | Sin servidores ni servicios en la nube |
| Costos | Limitados al equipamiento que sea necesario adquirir |

## Riesgos abiertos: lo primero que hay que medir

Conviene resolverlos en las primeras semanas, porque pueden cambiar el diseño.

| Riesgo | Por qué importa | Cómo se resuelve |
|---|---|---|
| Velocidad de la variante Heavy en el celular | Si procesar una grabación tarda demasiado, el análisis diferido no sirve en la consulta. Hii la corrió a 9 cuadros por segundo en la CPU de una laptop | Medir el tiempo de procesamiento de un video de prueba en el celular |
| Grabar y analizar en vivo al mismo tiempo | El tiempo real muestra el ángulo mientras se graba el video que usa el diferido. No todos los celulares lo permiten | Prototipo con la cámara de Android (CameraX) en el celular de prueba |
| Velocidad de grabación | Hii señala que 25 cuadros por segundo no alcanzan para el doble apoyo | Definir a cuántos cuadros por segundo se graba y comprobar que el celular lo sostiene |
| Tasa de cuadros de la variante Full en vivo | Si descarta demasiados cuadros, la curva en vivo pierde los máximos y mínimos | Medir cuadros por segundo y latencia en el celular |
| Calibración de la cámara | Russo calibró con un tablero; pedirle eso al kinesiólogo es una barrera de uso | Decidir si se calibra, y comparar el ángulo con y sin calibración |
| Confusión entre pierna izquierda y derecha | Menychtas la observó con MediaPipe durante el apoyo | La revisión profesional permite descartar ciclos; evaluar si hace falta además una detección automática |

## Evaluación

La evaluación tiene dos partes:

1. **Rendimiento:** cuadros por segundo y latencia durante la captura, y tiempo de procesamiento de la grabación completa.
2. **Mediciones:** comparar los resultados de la aplicación con eventos y ángulos marcados a mano sobre videos de prueba.

El objetivo es **verificar que la implementación reproduce lo publicado**, no generar evidencia clínica nueva (ver [alcance-y-requisitos.md](alcance-y-requisitos.md)). Las referencias son 3 a 4° de error en la rodilla (Russo et al., 2026) y buena concordancia en los tiempos (Hii et al., 2023).

Los validadores son los profesionales del Instituto de Bioingeniería (IBio). Los usuarios finales son kinesiólogos.

## Recomendaciones del tribunal para evaluar

- **Cola de procesamiento** para el análisis diferido. Ver [arquitectura.md](arquitectura.md).
- **Guardar los puntos del esqueleto en un archivo** y procesar ese archivo en lugar del video. Ver [mediapipe-android.md](mediapipe-android.md).

## Pendientes sin definir

- Qué celular se usa para las pruebas.
- Si la documentación del proyecto entra en los cuatro meses.
- Quién anota a mano los videos de prueba y con qué herramienta.
- Con qué equipo del IBio se compara y qué mide ese equipo.
- Los temas técnicos sin resolver que figuran en [arquitectura.md](arquitectura.md) y [mediapipe-android.md](mediapipe-android.md).
