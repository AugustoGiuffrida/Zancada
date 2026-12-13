# Arquitectura

## En pocas palabras

Todo ocurre en el celular. El celular graba al paciente, el modelo de pose detecta las articulaciones y la aplicación analiza el movimiento de dos maneras: una durante la grabación y otra al terminar. Después el profesional revisa el resultado y la sesión se guarda en el historial del paciente.

```
Celular en trípode → Modelo de pose → Análisis en tiempo real ─┐
                                    → Análisis diferido ───────┴→ Revisión profesional → Historial del paciente
```

## Las etapas

| Etapa | Qué hace |
|---|---|
| Celular en trípode | Graba al paciente caminando, en vista lateral |
| Modelo de pose | MediaPipe detecta las articulaciones del cuerpo en cada cuadro |
| Análisis en tiempo real | Procesamiento durante la captura |
| Análisis diferido | Procesamiento de la grabación completa |
| Revisión profesional | Ajuste de los eventos detectados |
| Historial del paciente | Registro de las mediciones y comparación entre sesiones |

## Las dos modalidades

Las dos corren en el celular y usan el mismo modelo, pero en variantes y modos distintos.

| | Tiempo real | Diferido |
|---|---|---|
| Cuándo | Mientras el paciente camina | Al terminar la grabación |
| Qué muestra o calcula | Esqueleto, curva del ángulo de rodilla, flexión máxima, extensión máxima y rango de movimiento | Eventos del ciclo (contacto y despegue del pie) y parámetros temporales |
| Variante del modelo | Full | Heavy |
| Modo de MediaPipe | `LIVE_STREAM`: descarta cuadros si está ocupado | `VIDEO`: procesa todos los cuadros, en orden |
| Respaldo | Russo et al., 2026 | Hii et al., 2023 |

### Por qué son dos

- Para el ángulo en vivo alcanza la variante Full, que es la que se validó con un celular.
- Los tiempos del ciclo necesitan **todos los cuadros** de la grabación y la variante Heavy, que es la validada para eso. En vivo el modelo descarta cuadros cuando no llega a procesarlos, y con cuadros faltantes no se pueden ubicar bien el contacto y el despegue.
- La variante Heavy es más lenta. Todavía no se midió cuánto tarda en un celular (ver [plan-tif3.md](plan-tif3.md)).

Durante la captura, la aplicación también verifica que el paciente esté completo en el encuadre y que se registren suficientes pasos.

## Revisión profesional

Antes de guardar la sesión, el profesional revisa el resultado. Puede:

- ajustar los eventos de contacto y despegue del pie;
- descartar ciclos mal detectados, por ejemplo cuando el modelo confunde la pierna izquierda con la derecha;
- confirmar la sesión.

No puede editar a mano los valores del ángulo.

La etapa se presenta como que el profesional valida el resultado, no como que corrige errores del modelo. El respaldo es Menychtas et al. (2023), que proponen esa forma de trabajo en su discusión.

## Historial: registro y comparación

Esta parte es una **propuesta de diseño**; todavía no está implementada ni decidida en detalle.

### Registro

- **Dónde:** en una base de datos local dentro del celular (SQLite, con la biblioteca Room de Android). No se sube nada a la nube.
- **Qué se guarda, en tres niveles:**
  - **Paciente:** identificador y datos básicos.
  - **Sesión:** fecha, video y mediciones ya confirmadas en la revisión.
  - **Mediciones:** por cada rodilla, flexión máxima, extensión máxima y rango de movimiento; además, los parámetros temporales.
- **Video y puntos del esqueleto:** se guardan como archivos en el almacenamiento de la aplicación. Así una sesión se puede volver a revisar sin procesar el video de nuevo.

### Comparación

- **Tabla por sesión**, con la diferencia respecto de la sesión anterior.
- **Gráfico de evolución** de cada medición a lo largo de las sesiones.
- **Curvas superpuestas:** el ángulo de rodilla se normaliza al ciclo de marcha, de 0 a 100 %. Así se pueden superponer dos sesiones aunque el paciente haya caminado a distinta velocidad.

### Condiciones para que la comparación sea válida

- **Mismas condiciones de grabación:** vista lateral, distancia parecida y el mismo lado del paciente hacia la cámara.
- **Error del método:** una diferencia menor que el error publicado (3 a 4° en la rodilla, según Russo et al., 2026) no debería leerse como un cambio real del paciente.

## Cola de procesamiento (recomendación del tribunal)

En la defensa recomendaron que el análisis diferido use una cola: los videos se encolan y se procesan uno tras otro. Así el profesional puede grabar a varios pacientes seguidos y revisar los resultados después.

Queda para evaluar al diseñar el análisis diferido. En Android, la herramienta habitual para trabajo en segundo plano que debe sobrevivir al cierre de la aplicación es WorkManager; falta confirmar en su documentación que sirve para tareas largas como esta.

## Lo que la arquitectura no incluye

- **Servidores o nube.** Todo es local.
- **Computadora.** Se evaluó y se descartó (ver [decisiones.md](decisiones.md)).
- **Cadera, tobillo y parámetros espaciales.** Ver [alcance-y-requisitos.md](alcance-y-requisitos.md).

## Temas sin resolver

- A cuántos cuadros por segundo graba el celular. Hii et al. señalan que 25 no alcanzan para el doble apoyo.
- Si hace falta calibrar la cámara. Russo et al. usaron un tablero de calibración; Hong et al. encontraron que la calibración manual es una barrera de uso.
- Si se puede grabar el video y analizar en vivo al mismo tiempo en cualquier celular. Depende del dispositivo.
