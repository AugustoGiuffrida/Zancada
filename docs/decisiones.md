# Decisiones

Este documento registra qué se decidió durante TIF2, qué se descartó y por qué. Sirve para no volver a discutir lo ya resuelto y para saber qué habría que revisar si cambian las condiciones.

## El tema

- **Decisión:** análisis de la marcha.
- **Motivo:** de las ideas presentadas en el primer pitch, fue la única que la cátedra aprobó.

## El modelo de pose

### Usar un modelo validado, no un algoritmo propio

- **Fecha:** antes del 2026-10-08.
- **Motivo:** lo pidió la cátedra.
- **Descartado:** la idea original, con marcadores físicos sobre el paciente y detección por contraste.

### MediaPipe

- **Motivo:** corre en el celular en tiempo real, estima 33 puntos (incluidos el talón y la punta del pie) y tiene estudios publicados que lo evalúan en la marcha.
- **Descartado:**
  - **OpenPose:** tiene más validación, pero no corre en tiempo real en un celular.
  - **MoveNet:** corre en el celular y tiene validación (Washabaugh et al., 2022), pero estima 17 puntos, sin el talón ni la punta del pie, que hacen falta para detectar los eventos del ciclo.
  - **DeepLabCut:** hay que entrenarlo con datos propios.

### Variantes: Full en vivo y Heavy en diferido

- **Motivo:** son las variantes que usaron los estudios que respaldan cada medición (Russo con Full, Hii con Heavy).
- **Descartado:** la variante Lite, porque ningún estudio leído la valida.

## El alcance

### Solo rodilla y parámetros temporales

- **Motivo:** son las mediciones con validación publicada de MediaPipe.
- **Descartado:** cadera, tobillo y parámetros espaciales. Ver [evidencia.md](evidencia.md).
- **Qué habría que revisar:** si aparece una validación de la cadera con MediaPipe. La búsqueda del 2026-11-26 no fue exhaustiva.

### Sin investigación propia

- **Fecha:** noviembre de 2026.
- **Motivo:** el trabajo es de Ingeniería en Informática; el aporte es la herramienta.
- **Consecuencia:** la comparación con el IBio es una verificación de la implementación, no una validación clínica.

### El tiempo real «quedaba muy simple»

- **Problema:** mostrar solo un número del ángulo de rodilla en vivo parecía poco.
- **Descartado:** sumar ángulos de cadera y tobillo, porque no tienen validación.
- **Decisión (2026-11-26):** enriquecer el tiempo real con lo que sí está validado: el esqueleto, la curva del ángulo de rodilla y su rango de movimiento.

## La arquitectura

### Todo en el celular, sin computadora

- **Historia:**
  1. Primer pitch: todo en el celular.
  2. Noviembre de 2026: se propuso dividir en dos aplicaciones. El celular hacía el tiempo real y una aplicación de escritorio en Python hacía el diferido. La idea surgió porque en el IBio tienen cámaras de acción y sugirieron aprovecharlas.
  3. 2026-11-26: se volvió a todo en el celular.
- **Motivo:** el requisito de la cátedra es el seguimiento con el celular, y no se quería depender de la computadora.
- **Consecuencia:** la computadora no se menciona en el pitch ni en el anteproyecto, ni como parte del sistema ni como equipo de desarrollo.
- **Riesgo asumido:** la variante Heavy puede ser lenta en el celular. Si la medición lo confirma, procesar la grabación en otro equipo queda como alternativa.

### Dos modalidades de análisis

- **Motivo:** los tiempos del ciclo necesitan todos los cuadros y la variante Heavy; en vivo el modelo descarta cuadros.
- **Presentación:** se muestran como dos alternativas de análisis sobre el mismo video, no como dos dispositivos.

### Revisión profesional antes de guardar

- **Fecha:** 2026-11-28.
- **Decisión:** el profesional ajusta los eventos detectados, descarta ciclos mal identificados y confirma la sesión.
- **Límite:** no puede editar a mano los valores del ángulo.
- **Nombre:** «Revisión profesional». Se descartó «Validación», porque se confunde con la validación del modelo, y «Evaluación».

### Sin servidores ni nube

- **Motivo:** los videos de pacientes no salen del dispositivo del profesional.

### La escalabilidad no es requisito

- La frase «evaluada en términos de rendimiento y escalabilidad» salió de una sugerencia de ChatGPT, no de la cátedra. Se quitó.

## El plan

### Cuatro meses, solo TIF3

- **Fecha:** 2026-11-28.
- **Antes:** nueve meses, entre TIF3 y TIF4.
- **Motivo:** solo se cuenta con TIF3 para desarrollar.

## El pitch

- **Estructura:** la del ejemplo de la cátedra, más una slide de magnitud del problema.
- **Competidores:** se comparan por fortalezas y limitaciones, no con cruces y tildes. La evaluación visual se quitó del cuadro: es una alternativa, no un competidor.
- **Cifra de 1 mm de los laboratorios:** quedó solo en las notas del orador, porque es la precisión del equipo y no la de las mediciones clínicas.
- **«Sin costos de licenciamiento»** en lugar de «sin licencias»: que algo sea gratuito no significa que no tenga licencia.
- **«Limitación»** en lugar de «Debilidad».
- **No se dice «validado solo en personas sanas»** en las slides; se aclara si lo preguntan.

El detalle slide por slide está en [../pitch-deck-marcha/modelo-v3.md](../pitch-deck-marcha/modelo-v3.md).

## El anteproyecto

- **Sin sección de plan de labor.** Las secciones van de la 1 a la 5; la bibliografía es la 5.
- **Límite de palabras:** la aproximación metodológica tiene un máximo de 200 palabras, y la presentación del problema, de 500.
- **Barreras de adopción:** se citan Hulleck et al. (2022) y no Hong et al. (2025), porque las barreras de Hong salen de un solo sistema y cinco kinesiólogos.
- **Cita de la inteligencia artificial:** Claude figura en las referencias y se cita en el texto como «mejora de redacción asistida por Claude; Anthropic, 2026».

## Regla de redacción

Vale para el anteproyecto, el pitch y esta documentación:

- Primero la idea en palabras simples; después los términos técnicos, los estudios y las cifras que la respaldan.
- Tono objetivo y explicativo, no argumentativo.
- Sin términos rebuscados o ambiguos.

## El nombre

- **Zancada**, con el lema «La marcha, medida en la consulta».
- En el anteproyecto hubo un comentario «Buscar mejor nombre», que quedó resuelto sin cambiar el nombre.
