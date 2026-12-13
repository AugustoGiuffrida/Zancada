# Generador de los decks — TIF2

Esta carpeta genera dos presentaciones:

- **El pitch de Zancada** (`pitch-v3.js`), que es el que se presentó en la defensa. Se explica acá abajo.
- **El primer deck, con las ideas de proyecto** (`deck.js`). Se explica en la segunda parte.

## Pitch de Zancada

Genera `../pitch-deck-marcha/TIF2-Pitch-Marcha-v3.pptx` (8 slides) y una vista de control en `build/pitch-v3.html`.

```bash
npm install          # solo la primera vez
node pitch-v3.js
```

| Archivo | Para qué |
|---|---|
| `pitch-v3-contenido.js` | Todo el texto del pitch y las notas del orador |
| `pitch-v3.js` | El diseño: posiciones, tipografías, colores y armado de cada slide |
| `arte-pitch.js` | Los dibujos, hechos por código y rasterizados a `assets/*.png` con Chrome sin ventana |
| `build/measure.json` | Alturas de texto medidas |
| `build/medir-headless.js` | Mide las alturas reales del texto |

Después de cambiar texto, conviene medir de nuevo y regenerar:

```bash
node build/medir-headless.js pitch-v3.html
node pitch-v3.js
```

Para rehacer un dibujo:

```bash
node arte-pitch.js <nombre>
```

Cosas a tener en cuenta:

- **Tipografías:** el deck usa DM Sans y Space Grotesk. Si la computadora no las tiene instaladas, la vista previa local las sustituye y el texto ocupa más. Google Slides sí las tiene.
- **Google Slides:** al subir el `.pptx`, los enlaces de las fuentes citadas se importan en azul y subrayados; hay que corregirlos a mano. La copia de Slides no se actualiza sola.
- **Modelo del pitch:** el contenido slide por slide, con lo que se descartó, está en `../pitch-deck-marcha/modelo-v3.md`.

---

# Primer deck — ideas de proyecto

Genera `../TIF2-Pitch-Deck.pptx` (16 slides) y una vista de control en
`build/qa.html`.

```bash
cd deck-generator
npm install          # sólo la primera vez
node deck.js
```

## Qué toca cada archivo

| Archivo | Para qué |
|---|---|
| `contenido.js` | **Todo el texto.** Problemas, objetivos, arquitectura, VISTA y tabla de validación de cada tema. Es lo único que hay que editar para cambiar contenido. |
| `deck.js` | El diseño: posiciones, tipografías, colores y cómo se arma cada tipo de slide. |
| `arte.js` | Genera por código los SVG de las ondas y de algunos íconos. |
| `assets/` | Las 30 imágenes en PNG 3×: portadas de capítulo, íconos de cada etapa, ondas y tildes. |
| `assets-svg/` | Los SVG de origen de las imágenes que se pueden volver a generar. |
| `build/measure.json` | Alturas de texto medidas. |
| `build/anchos.json` | Anchos de las pastillas de líneas de investigación. |
| `build/qa.html` | Las 16 slides en el navegador, con detector de desbordes. |

## Cómo se edita el contenido

Todo está en `contenido.js`, un objeto por tema (`mar`, `son`, `doc`).

Para resaltar un tramo de un objetivo en el color del tema, va entre `**`:

```js
objetivos: [
  'Obtener de forma sistemática **mediciones cuantitativas** a partir de...',
]
```

Cada tema tiene un campo `bajada` para la segunda línea de la portada de
capítulo. Hoy está vacío en los tres; al completarlo, el bloque título +
bajada se recentra solo.

## Medición de texto

Las cajas se dimensionan según lo que ocupa el texto. Las alturas de todo el
texto actual están medidas y guardadas en `build/measure.json`, así que salen
exactas. Cuando se escribe texto nuevo no hay medición y `deck.js` la estima;
al terminar avisa por consola qué textos quedaron estimados:

```
texto sin medición exacta (1) — revisar en qa.html:
  · Análisis cuantitativo de la marcha en la evaluación y el seguimiento
```

Esos casos conviene mirarlos en `build/qa.html`, que marca en rojo lo que se
desborda de su caja. La tolerancia es de 12 px porque el navegador y
PowerPoint miden con un 4 % de diferencia.

Para volver a medir con precisión después de cambiar mucho texto: abrir
`build/qa.html`, y para cada caja marcada leer su `scrollHeight` real y
cargarlo a mano en `build/measure.json` con la clave
`Fuente|tamaño|ancho|texto`.

## Cómo se cambia una imagen

Las imágenes del deck son PNG a 3× (un ícono de 48 px se guarda en 144 px).
Las que se dibujan por código están en `arte.js`; el resto son PNG sueltos.

Para rehacer una de `arte.js`:

```bash
node arte.js                      # escribe assets-svg/*.svg
python3 servidor.py               # en otra terminal, deja el puerto 8799
```

Después abrir `http://127.0.0.1:8799/build/rasterizar.html` y en la consola
del navegador:

```js
await rasterizarYGuardar([['mini_mar', 346, 70, 3]])   // nombre, ancho, alto, escala
```

El navegador rasteriza el SVG y lo manda al servidor, que lo guarda en
`assets/`. Hace falta pasar por el navegador porque es el que tiene el
antialiasing bueno. Al final, `node deck.js`.

Estilo de los íconos, para que lo nuevo no desentone: lienzo de 48 × 48,
`fill="none"`, `stroke-width="1.6"`, puntas y uniones redondeadas, en el color
de acento del tema — salvo el nodo destacado de la arquitectura, que va en
blanco porque su círculo está pintado.

## De dónde salió esto

El generador original se perdió al limpiarse un directorio temporal. Esta
versión se reconstruyó a partir del `.pptx` generado y del exportado de Drive:
de ahí salieron la geometría exacta, las imágenes y las medidas de texto.
Comparado forma por forma contra el deck de Drive: coinciden 390 de 391.

La única diferencia es una caja de texto vacía en la portada de Drive, resto
de cuando se borró "04 · Trayectorias en almacenes". Este generador no la
produce.

## Volver a Drive

`node deck.js` escribe `../TIF2-Pitch-Deck.pptx`. Ese archivo se sube a Google
Slides. Ojo: **las ediciones hechas en Drive no vuelven solas acá** — si se
cambia algo en Drive, hay que replicarlo en `contenido.js` o se pierde en la
próxima generación.
