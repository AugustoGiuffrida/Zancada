# Pitch deck · Análisis de la marcha — modelo v2

Base: estructura del ejemplo Celita (portada, resumen, problema, valor, arquitectura,
competidores, cuánto) + guía PITCH-DECK-2023 (estructura Airbnb: problema, solución,
validación, mercado, producto, competencia, ventajas, equipo).
Regla de la guía: pocas palabras por slide, beneficios antes que características,
imágenes antes que texto. Cada slide: lo que se ve en pantalla / visual / lo que se dice.

Todas las cifras están verificadas en su fuente (ver memoria del proyecto), salvo las
marcadas [VERIFICAR].

---

## 1 · Portada
- Nombre: [A ELEGIR] — opciones: «Zancada», «Paso a Paso», «MarchaLab».
- Lema (5–7 palabras): [A ELEGIR] — «La marcha, medida desde el celular» /
  «Medí la evolución de cada paso».
- Abajo: Augusto José Giuffrida Rey · TIF2 · Ingeniería en Informática · UM.
- Visual: silueta caminando con los puntos de cadera, rodilla y tobillo.

## 2 · Resumen ejecutivo
- Una app de celular que mide la marcha del paciente en la consulta: ángulo de rodilla
  en vivo y parámetros de marcha al terminar cada pasada.
- Sin marcadores ni laboratorio: un celular en trípode y un modelo de estimación de
  pose validado científicamente (MediaPipe).

## 3 · El problema
- La evaluación de la marcha en la consulta es mayormente visual (Hulleck et al., 2022).
- Depende del observador: al estimar ángulos a simple vista, la concordancia entre
  profesionales no es suficientemente confiable (ICC 0,04–0,59; Matsuzaka et al., 2025).
- «Mejoró el apoyo» dice que hubo un cambio, pero no cuánto: el seguimiento entre
  sesiones no tiene medidas.
- Visual: un profesional mirando caminar a un paciente; un signo de pregunta sobre la rodilla.

## 4 · Magnitud
- 50.000+ personas sufren un ACV por año en Argentina (Ministerio de Salud, 2026);
  2 de cada 3 presenta secuelas que requieren rehabilitación (Sánchez, 2023).
- 35 % de los mayores de 60 en Argentina refiere haberse caído en el último año;
  el 26 % de esas caídas causó fracturas o lesiones graves (Cruz Roja Argentina, 2024).
- Cierre: son pacientes cuya marcha se evalúa y se sigue durante la rehabilitación.

## 5 · La solución (propuesta de valor, 3 beneficios)
- Medir en la consulta, con un celular.
- Ver el ángulo de rodilla mientras el paciente camina.
- Comparar la evolución del paciente entre sesiones.
- Visual: tres íconos grandes, una línea cada uno.

## 6 · El producto (flujo en 3 pasos, estilo Airbnb)
- Grabar → Ver en vivo → Comparar sesiones.
- Visual: tres pantallas de la app (maqueta): cámara con los puntos detectados y la
  curva de rodilla; resultados de la pasada; historial con la evolución.

## 7 · Cómo funciona (arquitectura)
- Registro: celular en trípode, vista lateral, escala calibrada.
- Modalidad en vivo: MediaPipe → ángulo de rodilla por cuadro → visualización.
- Modalidad diferida: MediaPipe (variante validada) → eventos del paso → tiempos,
  distancias y ángulos por ciclo → historial.
- Todo en el celular: el video no sale del teléfono.
- Visual: el diagrama de dos carriles (en vivo / diferida).

## 8 · Evidencia (validación del enfoque)
- Hoy medir exige un laboratorio: Argentina tiene tres laboratorios especializados en
  análisis de la marcha, con equipos de unos 250.000 euros (La Nación, 2022).
- Medir con una cámara funciona: con un celular y MediaPipe, el error en la flexión de
  rodilla es de 3–4° (Russo et al., 2026); los parámetros temporales concuerdan con Vicon
  (ICC hasta 0,96; Hii et al., 2023).
- Lo que falta: todas las validaciones son en personas sanas.

## 9 · Competencia
- Tabla: laboratorio 3D (Vicon) · análisis manual de video (Kinovea) · OpenCap ·
  evaluación visual · nuestra app.
- Columnas: celular / en tiempo real / sin laboratorio / historial por paciente /
  evaluado en pacientes.
- [VERIFICAR] características de Kinovea y OpenCap antes de cerrar la tabla.

## 10 · Diferencial
- Tiempo real en el celular, con un modelo validado.
- Seguimiento por paciente: mediciones comparables entre sesiones.
- Evaluación en pacientes reales contra un sistema instrumentado (IBio): lo que la
  literatura no tiene.

## 11 · Plan de validación
- Reproducibilidad: registros repetidos del mismo paciente.
- Concordancia: comparación con el sistema instrumentado del Grupo de Biomecánica del IBio.
- Alcance del MVP: rodilla y parámetros espacio-temporales en el plano sagital.

---

## Fuera del modelo
- Secciones de la guía que no aplican a un TIF: modelo de negocios, estrategia de
  adopción, prensa/testimonios, finanzas de la ronda.
- Sacadas en v2: equipo, ¿cuánto? (fases y recursos) y cierre.

## Pendientes para decidir
- Nombre y lema.
- Idioma: el ejemplo Celita está en inglés; la guía, en español.
- Diseño: reutilizar la paleta y tipografías del deck anterior (marcha en naranja) o uno nuevo.
- Duración de la exposición → cantidad final de slides.
