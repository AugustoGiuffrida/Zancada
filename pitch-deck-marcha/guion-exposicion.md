# Guion de la exposición oral · Zancada

Duración estimada: unos 5 minutos a ritmo tranquilo (unas 650 palabras). Es un supuesto: si la cátedra fija otro tiempo, hay que ajustarlo.

Criterio de la cátedra para el Elevator Pitch: argumentos verbales, postura, tono y forma. Regla de redacción: primero la idea en palabras simples y después el dato o el estudio que la respalda.

---

## 1 · Portada · 10 s

Buenos días. Soy Augusto Giuffrida Rey y les voy a presentar Zancada: una herramienta para medir la marcha durante la consulta, usando un celular.

## 2 · Resumen ejecutivo · 35 s

La idea se resume en dos puntos.

Primero, Zancada permite obtener mediciones cuantitativas de la marcha durante las consultas y guardar los resultados de cada sesión, para que el profesional pueda evaluar y seguir la evolución de sus pacientes con números.

Segundo, lo hacemos con un celular común en un trípode y un modelo de estimación de pose, que detecta las articulaciones del cuerpo en el video. No hace falta poner marcadores en el paciente ni ir a un laboratorio.

## 3 · El problema · 50 s

Hoy, en la mayoría de las consultas, la marcha se evalúa mirando: el profesional observa al paciente caminar y usa escalas cualitativas.

Eso tiene un límite, porque depende de quién mira. Cuando distintos profesionales estimaron ángulos a simple vista, la concordancia entre ellos fue limitada.

Además, sin mediciones sistemáticas es difícil decir cuánto cambió la marcha de una sesión a otra. Eso nos lo marcaron los profesionales que consultamos.

Las mediciones precisas existen, pero están en los laboratorios de marcha, que necesitan equipamiento costoso y procedimientos complejos, y por eso no se usan en una consulta habitual.

## 4 · Magnitud · 40 s

Para dimensionar el problema, tomamos dos ejemplos.

En Argentina, más de 50.000 personas sufren un ACV por año, y dos de cada tres o más quedan con secuelas que requieren rehabilitación. Recuperar la marcha es uno de los objetivos de esa rehabilitación.

El segundo son las caídas: el 35 % de los mayores de 60 dice haberse caído en el último año, y una de cada cuatro de esas caídas terminó en una fractura o una lesión grave. Por eso las guías internacionales recomiendan evaluar la marcha al valorar el riesgo de caídas.

## 5 · El valor · 45 s

¿Qué aporta Zancada?

Números: el ángulo de flexión de la rodilla y los tiempos del ciclo de marcha.

Mediciones en el momento: mientras el paciente camina, la pantalla muestra el esqueleto, la curva del ángulo de rodilla y su rango de movimiento.

Sin laboratorio: alcanza con un celular en un trípode.

Seguimiento: cada sesión queda registrada y se puede comparar con las anteriores.

Y dos cosas más: usamos un modelo que ya fue evaluado en estudios de marcha, y los videos se procesan en el dispositivo del profesional, sin subirlos a ningún servidor.

## 6 · Arquitectura · 60 s

Así funciona.

El celular, en un trípode, graba al paciente de costado. MediaPipe, el modelo de estimación de pose, detecta las articulaciones en cada cuadro.

A partir de ahí hay dos modalidades. En tiempo real, durante la captura, se calcula y se muestra el ángulo de la rodilla. En diferido, al terminar, se procesa la grabación completa y se calculan los tiempos del ciclo de marcha, como el contacto y el despegue del pie.

Después, el profesional revisa el resultado, puede ajustar los eventos detectados y confirma la sesión, que pasa al historial del paciente. La herramienta apoya su evaluación; no la reemplaza.

Elegimos esta configuración porque es la que tiene validación publicada. Con un celular, el ángulo de rodilla tuvo un error de 3 a 4 grados frente a sensores (Russo, 2026), y los tiempos del ciclo concordaron bien con un sistema de marcadores (Hii, 2023). Por eso medimos solo la rodilla y los tiempos: para la cadera y el tobillo, la concordancia publicada es baja.

## 7 · Competidores · 40 s

Hoy hay tres formas de medir la marcha.

Los laboratorios de marcha son la referencia, pero son costosos y complejos.

Kinovea es gratuito y mide sobre video, pero los puntos se marcan a mano y el seguimiento es semiautomático.

OpenCap es automático y sin marcadores, pero procesa en la nube y necesita dispositivos iOS.

Zancada ofrece análisis en tiempo real desde el celular, procesamiento local e historial por paciente. Y también tiene un límite claro: mide solo la flexión de rodilla y los parámetros temporales de la marcha.

## 8 · ¿Cuánto? · 30 s

El desarrollo lleva unos cuatro meses: un mes para la captura y el análisis en tiempo real, uno para el análisis diferido, uno para la revisión y el historial, y uno para evaluar y ajustar. Las pruebas se hacen durante todo el desarrollo, no solo al final.

Los recursos son mínimos: un celular Android, un trípode y software sin costos de licenciamiento, sin servidores. El único costo es el equipamiento que haga falta adquirir.

## Cierre · 15 s

Zancada busca llevar mediciones de la marcha a la consulta, con un celular, para que el seguimiento de cada paciente se apoye en números. Muchas gracias; quedo atento a sus preguntas.

---

## Elevator pitch sin slides · 30 a 40 s

Por si piden la idea en pocas palabras:

Hoy la marcha se evalúa mirando, y lo que se ve depende de quién mira. Los laboratorios miden con precisión, pero no están en la consulta. Zancada usa un celular en un trípode y un modelo de estimación de pose ya validado para medir el ángulo de rodilla y los tiempos del ciclo de marcha durante la consulta, y guarda cada sesión para comparar la evolución del paciente. Sin marcadores, sin laboratorio y sin subir videos a la nube.

---

## Preguntas probables y respuestas cortas

**¿Por qué MediaPipe y no un modelo propio?**
La cátedra pidió usar un modelo validado, no un algoritmo propio. MediaPipe corre en el celular en tiempo real y tiene estudios publicados que lo evalúan en marcha.

**¿Cómo se usa MediaPipe en la app Android?**
Es una biblioteca oficial de Google que se agrega al proyecto con una línea en Gradle (`com.google.mediapipe:tasks-vision`), junto con el archivo del modelo, que se descarga aparte y queda empaquetado dentro de la app. Todo corre en el celular: no hace falta servidor, ni Python, ni conexión a internet. MediaPipe devuelve el esqueleto ya detectado, con 33 puntos del cuerpo por cuadro; lo que desarrollamos nosotros es todo lo que se hace con ese esqueleto: tomar los cuadros de la cámara y grabar el video, calcular el ángulo de rodilla y detectar los eventos, y las pantallas de revisión e historial.

**¿Cómo se implementan las dos modalidades con MediaPipe?**
La misma biblioteca tiene dos modos. Para el tiempo real usamos el modo de transmisión en vivo (`LIVE_STREAM`), que recibe los cuadros de la cámara y, si está ocupado, descarta algunos para no atrasarse. Para el diferido usamos el modo video (`VIDEO`), que procesa todos los cuadros de la grabación, en orden. Por eso los tiempos del ciclo se calculan en diferido: necesitan todos los cuadros.

**¿Por qué solo la rodilla?**
Porque es lo que tiene validación publicada con MediaPipe. Para la cadera y el tobillo, los estudios encontraron concordancia baja (Menychtas, 2023; en el tobillo también Russo, 2026).

**¿Qué precisión tiene?**
En la flexión de rodilla con un solo celular, el error medio fue de 3,15° a 4,10° frente a sensores inerciales, en 27 personas sanas (Russo, 2026). En los parámetros temporales, la concordancia con un sistema de marcadores fue buena (Hii, 2023).

**¿Está validado en pacientes?**
Los estudios son en personas sanas. El proyecto no genera evidencia clínica nueva: vamos a verificar que nuestra implementación reproduzca lo publicado, comparándola con videos anotados a mano. Probarlo en pacientes queda como trabajo futuro.

**¿Por qué dos modalidades?**
Para el ángulo en vivo alcanza la variante Full del modelo, que es la que se validó con celular. Los tiempos del ciclo necesitan todos los cuadros del video y la variante Heavy, que es la validada para eso y no llega a correr en vivo; en modo en vivo, además, el modelo descarta cuadros cuando no llega a procesarlos.

**¿Cuánto tarda el análisis diferido en el celular?**
Todavía no está medido; es un riesgo que vamos a medir en el primer mes. *(Si lo preguntan, decidí vos si mencionás como alternativa procesar la grabación en otro equipo.)*

**¿Qué pasa con la privacidad?**
Todo se procesa en el dispositivo del profesional. Los videos no se suben a ningún servidor ni a la nube.

**¿Qué ajusta el profesional en la revisión?**
Los eventos de contacto y despegue del pie, y puede descartar ciclos mal detectados, por ejemplo cuando el modelo confunde la pierna izquierda con la derecha. Después confirma la sesión. No edita a mano los valores del ángulo.

**¿Alcanzan cuatro meses?**
El alcance está acotado a la rodilla y a los parámetros temporales, las fases pueden solaparse y las pruebas se hacen durante todo el desarrollo.

**¿Qué condiciones necesita la grabación?**
El celular en un trípode, el paciente de costado y buena iluminación.

---

## Consejos para la exposición

- No leer las slides: decir la idea y dejar que la slide muestre el dato.
- Decir los números despacio y hacer una pausa después de cada uno (50.000, dos de cada tres, 35 %).
- Hacer una pausa breve en cada cambio de slide.
- Ensayar con cronómetro al menos dos veces y ajustar si pasa de 5 minutos.
