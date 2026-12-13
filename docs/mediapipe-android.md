# MediaPipe en Android

## En pocas palabras

MediaPipe es una biblioteca oficial de Google. Se agrega al proyecto Android con una línea en Gradle, junto con el archivo del modelo, que queda empaquetado dentro de la aplicación. Todo corre en el celular: no hace falta servidor, ni Python, ni conexión a internet.

MediaPipe devuelve el esqueleto ya detectado, con 33 puntos del cuerpo por cuadro. Lo que desarrollamos nosotros es todo lo que se hace con ese esqueleto.

Los datos de este documento se verificaron en la documentación oficial el 2026-12-13:

- Guía de Android: <https://developers.google.com/edge/mediapipe/solutions/vision/pose_landmarker/android>
- Referencia de `PoseLandmarkerResult`: <https://developers.google.com/edge/api/mediapipe/java/com/google/mediapipe/tasks/vision/poselandmarker/PoseLandmarkerResult>

## Instalación

Dependencia en Gradle (Kotlin):

```kotlin
implementation("com.google.mediapipe:tasks-vision:latest.release")
```

La documentación usa `latest.release`. Conviene **fijar una versión** para que los resultados no cambien entre compilaciones. Como referencia, Russo et al. (2026) usaron MediaPipe 0.10.14.

## Variantes del modelo

Son tres archivos, que se descargan aparte y se incluyen en la aplicación:

| Variante | Archivo | Uso en Zancada |
|---|---|---|
| Lite | `pose_landmarker_lite.task` | No se usa: ningún estudio leído la valida |
| Full | `pose_landmarker_full.task` | Tiempo real (Russo et al., 2026) |
| Heavy | `pose_landmarker_heavy.task` | Diferido (Hii et al., 2023) |

Los ejemplos de la documentación cargan la variante Lite. Hay que cambiarla a propósito.

## Modos de ejecución

| Modo | Llamada | Comportamiento |
|---|---|---|
| `IMAGE` | `detect(mpImage)` | Una imagen suelta |
| `VIDEO` | `detectForVideo(mpImage, frameTimestampMs)` | Procesa todos los cuadros en orden y no descarta ninguno. Las marcas de tiempo tienen que ser crecientes |
| `LIVE_STREAM` | `detectAsync`, con un `resultListener` | Asíncrono. Descarta cuadros cuando está ocupado, para mantener baja la latencia |

En Zancada, el tiempo real usa `LIVE_STREAM` y el diferido usa `VIDEO`. Por eso los tiempos del ciclo se calculan en diferido: necesitan todos los cuadros.

La imagen de entrada se arma a partir de un `Bitmap`, con `BitmapImageBuilder(bitmap).build()`, que devuelve un `MPImage`.

## Qué devuelve

Devuelve un **objeto en memoria**, `PoseLandmarkerResult`, con estos métodos:

| Método | Contenido |
|---|---|
| `landmarks()` | Los 33 puntos de cada pose, en coordenadas normalizadas de la imagen |
| `worldLandmarks()` | Los 33 puntos en metros, con origen en el punto medio de las caderas |
| `segmentationMasks()` | Máscara de segmentación, solo si se activa |
| `timestampMs()` | La marca de tiempo del resultado |

Cada punto tiene `x`, `y`, `z`, `visibility` y `presence`:

- En `landmarks()`, `x` e `y` van de 0 a 1: están normalizados por el ancho y el alto de la imagen.
- `z` es la profundidad relativa al punto medio de las caderas.
- `visibility` y `presence` son probabilidades de 0 a 1.

### No devuelve un XML

En la defensa se mencionó que MediaPipe devuelve un XML con las posiciones. **No es así:** ni la guía de Android ni la referencia de la API mencionan XML, JSON ni ninguna exportación a archivo. El resultado es un objeto en memoria.

La idea de fondo sí sirve: **guardar los puntos de cada cuadro en un archivo propio** y calcular los eventos y los ángulos a partir de ese archivo, sin volver a procesar el video. El formato lo elegimos nosotros (por ejemplo JSON, CSV o binario). Ya está previsto en [arquitectura.md](arquitectura.md).

Es posible que la confusión venga de otros programas, que sí escriben archivos con los puntos. Kinovea, por ejemplo, importa archivos `.trc` generados por Sports2D.

## Puntos que usa Zancada

Los índices son los de la topología de BlazePose (33 puntos). Conviene confirmarlos contra la documentación al implementar.

| Punto | Izquierda | Derecha |
|---|---|---|
| Cadera | 23 | 24 |
| Rodilla | 25 | 26 |
| Tobillo | 27 | 28 |
| Talón | 29 | 30 |
| Punta del pie | 31 | 32 |

## Cálculos

- **Ángulo de rodilla (Russo et al., 2026):** arcocoseno entre el vector cadera→rodilla y el vector rodilla→tobillo.
- **Eventos del ciclo (Hii et al., 2023):** distancia horizontal entre la cadera y la punta del pie. El máximo marca el contacto y el mínimo, el despegue. Hii suaviza la señal con spline y filtro Butterworth.

### Cuidado con las coordenadas normalizadas

`x` e `y` están normalizados por separado: uno por el ancho y el otro por el alto. Si la imagen no es cuadrada, un ángulo calculado directamente con esos valores sale deformado. Antes de calcular hay que pasar a píxeles, multiplicando `x` por el ancho e `y` por el alto, o usar `worldLandmarks()`.

Falta decidir cuál de las dos opciones se usa. Russo trabajó sobre la imagen, con la cámara calibrada.

## Qué desarrollamos nosotros

MediaPipe se integra; no se desarrolla un modelo propio. El trabajo propio es:

- tomar los cuadros de la cámara y grabar el video;
- calcular el ángulo de rodilla;
- detectar los eventos y calcular los parámetros temporales;
- las pantallas de captura, revisión e historial;
- el almacenamiento de las sesiones.

## Lo que falta verificar

- Cuánto tarda la variante Heavy en procesar una grabación en un celular.
- Si la variante Full mantiene una tasa de cuadros útil en vivo en el celular de prueba.
- Cómo grabar el video y analizar en vivo al mismo tiempo con la cámara de Android (CameraX). Depende del dispositivo.
- Los nombres exactos de los métodos de `NormalizedLandmark` y `Landmark`: no se revisaron sus páginas de referencia.
