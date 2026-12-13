# Alcance y requisitos

## En pocas palabras

Zancada mide dos cosas: el ángulo de flexión de la rodilla y los tiempos del ciclo de marcha. Se limita a eso porque son las únicas mediciones que tienen validación publicada con el modelo que usamos (MediaPipe).

## Requisitos de la cátedra

La cátedra los indicó durante la presentación del primer pitch (antes del 2026-10-08):

1. **Modelo validado.** No se puede usar un algoritmo propio para detectar las articulaciones. Hay que usar un modelo de estimación de pose con validación científica.
2. **Tiempo real con el celular.** El seguimiento tiene que hacerse en tiempo real, mediante el celular.

Estos dos requisitos cambiaron la idea original, que usaba marcadores físicos sobre el paciente y detección por contraste.

La lista de verificación de la cátedra también pide que el producto mínimo viable se pueda desarrollar en un semestre (TIF3) y que haya acceso a un experto en el dominio del problema.

## Restricción propia: sin investigación nueva

El trabajo es de Ingeniería en Informática. El aporte es la herramienta, no evidencia clínica nueva.

Por eso, cada medición que ofrezca Zancada tiene que estar respaldada por un estudio publicado que haya evaluado el mismo modelo en condiciones comparables. No alcanza con «lo validamos nosotros».

La comparación con el Instituto de Bioingeniería (IBio) se plantea como **verificación**: comprobar que nuestra implementación reproduce lo que ya está publicado. No es una validación clínica.

## Qué se mide

| Medición | Modalidad | Respaldo | Variante del modelo |
|---|---|---|---|
| Ángulo de flexión de rodilla: flexión máxima, extensión máxima y rango de movimiento | Tiempo real | Russo et al., 2026 | Full |
| Parámetros temporales: duración del ciclo, apoyo, balanceo, doble apoyo | Diferido | Hii et al., 2023 | Heavy |

Todo se mide en el plano sagital, es decir, con el paciente visto de costado.

## Qué queda afuera

| Medición | Motivo |
|---|---|
| Cadera | La única validación directa con MediaPipe encontrada es negativa (Menychtas et al., 2023) |
| Tobillo | Mala concordancia en todos los estudios leídos, incluido Russo et al., 2026 |
| Parámetros espaciales (longitud de paso, velocidad) | No se encontró validación con MediaPipe sin un modelo adicional |
| Variante Lite del modelo | Ningún estudio del conjunto la valida |
| Pruebas en pacientes | Todos los estudios son en personas sanas; queda como trabajo futuro |

Las cifras y las búsquedas están en [evidencia.md](evidencia.md).

## Quién lo usa y quién lo valida

- **Usuarios finales:** kinesiólogos.
- **Validadores:** profesionales del Instituto de Bioingeniería (IBio).

La herramienta apoya la evaluación del profesional; no la reemplaza. Por eso hay una etapa de revisión antes de guardar cada sesión (ver [arquitectura.md](arquitectura.md)).

## Condiciones de uso

- Celular Android en un trípode.
- Paciente caminando de costado respecto de la cámara.
- Buena iluminación y el paciente completo en el encuadre.
- Sin marcadores sobre el paciente.
- Sin servidores ni servicios en la nube: los videos se procesan en el dispositivo del profesional.

## Lo que no es requisito

- **La escalabilidad.** Apareció en un borrador («evaluada en términos de rendimiento y escalabilidad»), pero salió de una sugerencia de ChatGPT, no de la cátedra ni del tutor.
- **La computadora.** No forma parte del sistema. Ver [decisiones.md](decisiones.md).
