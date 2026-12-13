# Zancada

Aplicación Android que mide la marcha con el celular: ángulo de flexión de rodilla en tiempo real y parámetros temporales en diferido, usando MediaPipe. Es el Trabajo Final Integrador de Augusto (Ingeniería en Informática, Universidad de Mendoza).

- **TIF2** (anteproyecto y pitch): aprobado en diciembre de 2026.
- **TIF3** (desarrollo): empieza en marzo de 2027, cuatro meses. Todavía no hay código de la aplicación.

## Antes de proponer algo, leer

| Tema | Archivo |
|---|---|
| Qué se mide y qué no | `docs/alcance-y-requisitos.md` |
| Estudios y cifras | `docs/evidencia.md` |
| Diseño del sistema | `docs/arquitectura.md` |
| MediaPipe en Android | `docs/mediapipe-android.md` |
| Fases y riesgos abiertos | `docs/plan-tif3.md` |
| Qué se descartó y por qué | `docs/decisiones.md` |

## Restricciones que no se negocian

- **Modelo validado.** La detección de articulaciones la hace MediaPipe. No se desarrolla ni se entrena un modelo propio (requisito de la cátedra).
- **Tiempo real en el celular** (requisito de la cátedra).
- **Solo mediciones con validación publicada de MediaPipe:** ángulo de rodilla (Russo et al., 2026, variante Full) y parámetros temporales (Hii et al., 2023, variante Heavy). No proponer cadera, tobillo, longitud de paso ni velocidad.
- **Sin investigación propia.** La comparación con el IBio verifica la implementación; no genera evidencia clínica.
- **Todo en el celular.** Sin servidores, sin nube y sin computadora como parte del sistema. No mencionar la computadora en entregables.
- **Solo TIF3 para desarrollar.** No planificar desarrollo en TIF4.
- **Kotlin**, aplicación Android nativa.

## Riesgos abiertos

Están en `docs/plan-tif3.md`. Los principales: cuánto tarda la variante Heavy en el celular, si se puede grabar y analizar en vivo a la vez, y a cuántos cuadros por segundo hay que grabar.

## Cómo trabajar con Augusto

- Responder en español rioplatense, en forma concisa.
- Mostrar una opción concreta y ajustarla; no listar muchas alternativas.
- Proponer el texto en el chat antes de cambiar un entregable, salvo que diga «cargalo».
- Usar su redacción tal cual; corregir solo errores de tipeo.
- Hacer solo los cambios pedidos y avisar si se agrega algo.
- No volver sobre objeciones ya planteadas ni sobre decisiones ya tomadas.

## Redacción

- Primero la idea en palabras simples; después los términos técnicos, los estudios y las cifras.
- Tono objetivo y explicativo, no argumentativo.

## Fuentes

- Cada cifra citada tiene que estar verificada contra el resumen o el texto del estudio. En `docs/evidencia.md` figura qué se verificó y cuándo.
- Si algo no se pudo verificar, decirlo. No completar con suposiciones.
- No generalizar un resultado más allá de lo que midió el estudio (por ejemplo, la precisión de un equipo no es la precisión de una medición clínica).

## Privacidad

El repositorio es público. No incluir nombres de los profesionales consultados, material de la cátedra ni trabajos de otros alumnos. Los videos de personas no se suben al repositorio.

## Pitch deck

El generador está en `deck-generator/` (Node y pptxgenjs). El contenido del pitch está en `pitch-v3-contenido.js` y el diseño en `pitch-v3.js`. Ver `deck-generator/README.md`.
