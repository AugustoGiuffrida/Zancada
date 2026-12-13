# Zancada

Herramienta para medir la marcha durante la consulta, usando un celular.

El profesional apoya el celular en un trípode y graba al paciente caminando de costado. Un modelo de estimación de pose (MediaPipe) detecta las articulaciones en el video, y la aplicación calcula el ángulo de flexión de la rodilla y los tiempos del ciclo de marcha. Cada sesión queda guardada para comparar la evolución del paciente.

Es el Trabajo Final Integrador de Augusto José Giuffrida Rey, Ingeniería en Informática, Universidad de Mendoza.

## Estado

| Etapa | Estado |
|---|---|
| TIF2: anteproyecto y pitch | Aprobados en diciembre de 2026 |
| TIF3: desarrollo de la aplicación | Empieza en marzo de 2027; plan de 4 meses |

Todavía no hay código de la aplicación. Este repositorio guarda lo que se investigó y se decidió durante TIF2, para arrancar el desarrollo sin perderlo.

## Qué mide y qué no

- **Mide:** el ángulo de flexión de la rodilla y los parámetros temporales de la marcha (duración del ciclo, apoyo, balanceo, doble apoyo).
- **No mide:** la cadera, el tobillo ni los parámetros espaciales (longitud de paso, velocidad). Para esas mediciones no hay validación publicada con MediaPipe.

El motivo está en [docs/alcance-y-requisitos.md](docs/alcance-y-requisitos.md).

## Documentación

| Archivo | Qué contiene |
|---|---|
| [docs/alcance-y-requisitos.md](docs/alcance-y-requisitos.md) | Requisitos de la cátedra, qué se mide, qué queda afuera y por qué |
| [docs/evidencia.md](docs/evidencia.md) | Estudios leídos, con sus cifras, y las búsquedas hechas |
| [docs/arquitectura.md](docs/arquitectura.md) | Las dos modalidades de análisis, la revisión profesional y el historial |
| [docs/mediapipe-android.md](docs/mediapipe-android.md) | Cómo se usa MediaPipe en una app Android |
| [docs/plan-tif3.md](docs/plan-tif3.md) | Fases, riesgos abiertos y lo primero que hay que medir |
| [docs/decisiones.md](docs/decisiones.md) | Qué se decidió, qué se descartó y por qué |
| [docs/competidores.md](docs/competidores.md) | Laboratorios de marcha, Kinovea y OpenCap |
| [docs/defensa.md](docs/defensa.md) | Resultado de la defensa y recomendaciones del tribunal |
| [docs/anteproyecto.md](docs/anteproyecto.md) | Texto final del anteproyecto, con la bibliografía |

## Estructura del repositorio

| Carpeta o archivo | Qué es |
|---|---|
| `docs/` | La documentación de arriba |
| `pitch-deck-marcha/` | Modelo del pitch slide por slide y guion de la exposición oral |
| `deck-generator/` | Código que genera el pitch deck (Node y pptxgenjs) |
| `TIF2-Pitch-Marcha-v3.pptx` | El pitch deck presentado |
| `CLAUDE.md` | Contexto para sesiones de Claude Code |

## Uso de inteligencia artificial

La redacción del anteproyecto, el pitch deck y esta documentación fueron asistidos por Claude (Anthropic). Las fuentes citadas se verificaron contra los resúmenes o el texto completo de cada estudio; cada documento indica qué se verificó y cuándo.
