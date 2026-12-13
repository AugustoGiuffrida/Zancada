# Defensa de TIF2

## Resultado

La defensa del pitch y del anteproyecto se aprobó en diciembre de 2026.

## Material presentado

- **Pitch deck:** [TIF2-Pitch-Marcha-v3.pptx](../pitch-deck-marcha/TIF2-Pitch-Marcha-v3.pptx), ocho slides. Se presentó desde Google Slides.
- **Guion de la exposición:** [../pitch-deck-marcha/guion-exposicion.md](../pitch-deck-marcha/guion-exposicion.md). Incluye el discurso por slide, una versión de 30 a 40 segundos sin slides y las preguntas probables con sus respuestas.
- **Modelo del pitch, slide por slide:** [../pitch-deck-marcha/modelo-v3.md](../pitch-deck-marcha/modelo-v3.md).
- **Anteproyecto:** [anteproyecto.md](anteproyecto.md).

## Recomendaciones del tribunal

### 1. Una cola para el análisis diferido

- **Qué dijeron:** el análisis diferido podría tener una cola que reciba videos y los vaya procesando.
- **Evaluación:** es compatible con la arquitectura y mejora el uso en la consulta. El profesional podría grabar a varios pacientes seguidos y revisar los resultados después, sin esperar frente al celular.
- **Estado:** para evaluar al diseñar la fase 2. Ver [arquitectura.md](arquitectura.md).

### 2. Procesar un archivo con las posiciones en lugar del video

- **Qué dijeron:** MediaPipe devuelve un XML con las posiciones, y sería más fácil procesar eso.
- **Verificación (2026-12-13, documentación oficial):** MediaPipe **no devuelve un XML**. Devuelve un objeto en memoria, `PoseLandmarkerResult`, con los 33 puntos de cada cuadro. La documentación no menciona XML, JSON ni exportación a archivo.
- **Lo que sí sirve de la recomendación:** guardar nosotros los puntos de cada cuadro en un archivo y calcular los eventos y los ángulos a partir de él. Así no hace falta volver a correr el modelo para revisar una sesión o recalcular una medición.
- **Estado:** incorporado al diseño. Ver [mediapipe-android.md](mediapipe-android.md).

## Quién valida y quién usa

Quedó definido así:

- **Validadores:** profesionales del Instituto de Bioingeniería (IBio).
- **Usuarios finales:** kinesiólogos.

## Lo que sigue

TIF3 empieza en marzo de 2027. El plan está en [plan-tif3.md](plan-tif3.md).
