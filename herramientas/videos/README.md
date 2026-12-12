# Estilo de los videos de Tecnocríticos

Reglas de la dirección (26 de noviembre de 2026):
- **Se conserva la línea de diseño de los videos anteriores** (tipografías, colores, cabecera, etiqueta + título, chips, escenas claras y oscuras, cierre verde).
- **Se cambia la forma de animar**: animación continua tipo «cine», con cámara, luz y subtítulos palabra por palabra, tomando como referencia el ritmo de los explicadores animados de Instagram. Se toma el estilo, nunca el contenido ni los gráficos de otros.

La duración y el audio siguen `herramientas/audio/README.md` (ideal 1 minuto, máximo 1:30; voz con la cadena aprobada).

## Hype-ómetro en video (regla de la dirección, 9 de diciembre de 2026)
- Es la excepción a la duración anterior: **formato horizontal 16:9 (1920×1080) y unos 2:30**, con **un solo tema por episodio**.
- El director habla a cámara (iPhone horizontal con gimbal, frente a una pared blanca); Claude reemplaza el fondo por el estudio 3D propio
  (`presentador/estudio3d.py`, render con Blender/Cycles, resplandor con `presentador/brillo.py`) y anima encima tarjetas, puntajes y la barra de distancia.
- **Grabación en HD (1920×1080) a 60 cps** y video final también a 60 cps (regla de la dirección, 12 de diciembre de 2026: «me interesa más la fluidez»).
  HDR apagado. El estudio va en 4K, con **todo el set enfocado**, y lleva el **logo grande sobre un tablero negro** encima del presentador,
  alineado en cámara con los entrepaños de las estanterías (borde de arriba con el tope; el de abajo con el primer entrepaño).
- Califica con los 5 criterios del Hype-ómetro (`hype/hype.json`), como escala orientativa de Tecnocríticos. **En video, cada criterio va de 0 a 10 y la nota final de realidad es el promedio** (regla del 10 de diciembre de 2026: «es más entendible para la gente»). La página `hype.html` usa la misma escala desde ese día.
- Guiones en `guiones/`, con la guía de grabación de cámara y del Hollyland.
- **Edición del director a cámara** (reclamo de la dirección, 10 de diciembre de 2026: «cortes y planos mal, saltos y escalas de tamaño, edición barata»):
  - Nada de cambios de tamaño del director entre cortes ni acercamientos alternados para disimular saltos.
  - Cada bloque va en **una toma limpia y completa**; no se recortan las pausas dentro de la frase. Los cortes van solo entre bloques
    y se cubren con la transición de la tarjeta, nunca a la vista sobre la cara.
  - Antes de entregar, se escucha y se mira cada toma: ninguna con trabas, palabras de más o de menos. Si no hay una toma limpia, se pide repetir ese bloque.
  - Se graba mirando al lente: con teleprompter en el iPhone (cámara frontal, texto pegado al lente) o mirando al lente entre frases. La dirección no quiere el video si no mira a la cámara.
- **Tono de la sección** (regla de la dirección, 10 de diciembre de 2026): cercano, relajado y original, nada acartonado. El director cuenta las cosas
  a la cámara con su sello; **el guion es la base, no un texto para leer**. Por eso, en la edición:
  - Los subtítulos y los tiempos de las tarjetas salen de **lo que de verdad dice** (transcripción revisada a mano), no del guion.
  - Las tarjetas se ajustan a lo que cuenta. Si agrega un dato, una cifra o una afirmación que no está en el guion, se verifica con su fuente antes de publicar
    y se le avisa en las dudas; si no se puede verificar, se le propone cortarlo o matizarlo.
- **Publicación en el sitio** (pedido de la dirección, 11 de diciembre de 2026: «diseñemos esta sección de manera súper especial»):
  - Cada episodio va en `multimedia/piezas.json` con `"formato": "programa"`, `"serie": "hype-ometro"`, `episodio`, `hype` (id de la ficha en `hype/hype.json`),
    `capitulos` (segundo de inicio y título de cada bloque), `momentos` (segundo en que se dice cada nota), `transcripcion`, `mirada` y `video` (con `segundos`, `ancho` y `alto`).
  - El episodio tiene **su propia página** (`m/<id>.html`, función `pagina_episodio`): escena oscura con el reproductor 16:9, línea de capítulos que avanza con el video,
    medidor de la nota, las 5 preguntas con su salto al momento del video, la mirada crítica, transcripción, fuentes y el ranking. Los enlaces `#t=95` abren el video en ese segundo.
  - La ficha del tema entra en `hype/hype.json` con las mismas notas del video y `"video": "<id del episodio>"`. Los episodios salen en una franja propia en `hype.html`,
    en Videos (fila «Hype-ómetro en video», antes de los verticales) y en el bloque del Hype-ómetro de la portada. No entran en «Explicado en imágenes» (es para videos verticales).
  - Video web en `media/<id>.mp4` (H.264 a 60 cps, menos de 100 MB, unos 3,5 Mbps en dos pasadas) y portada 16:9 de 1600×900 con el director, el título y la nota.

## La línea de diseño que no cambia
- Inter Tight 900 para títulos, Inter para texto, JetBrains Mono en mayúsculas para etiquetas.
- Verde #00875A, menta #7FD1B0, tinta #111111 y blanco. Rojo #C0392B para problemas o alertas.
- Cabecera: **logo nuevo** (chip de piedras + «tecnocríticos» en Inter Tight 900 a −0,02em, con las mismas proporciones del sitio) arriba a la izquierda y etiqueta del tema arriba a la derecha. En la escena verde, el borde del chip va en blanco para que se vea (regla de la dirección, 6 de diciembre de 2026: los videos para redes y para la web llevan el logo nuevo).
- Cada escena tiene etiqueta (kick, JetBrains Mono) y título grande; la portada usa el título gigante con la segunda parte en menta.
- Escenas oscuras (#111) y claras (#fff), y cierre verde con la mirada crítica.
- Cuando hay protagonistas, cada uno conserva su chip y su color en todo el video (por ejemplo, iPhone Duo en plata #E8E8E4 y Galaxy Z Fold 8 en azul #2F6FED), con las ilustraciones propias de Tecnocríticos.
- Barra de progreso verde abajo.

## La nueva forma de animar
1. Nada queda quieto: cámara con acercamientos suaves y objetos que flotan levemente.
2. Todo se construye a la vista: líneas que se dibujan, cifras que cuentan hasta su valor, objetos que se transforman en otros en vez de cortar.
3. Partículas que viajan por las líneas para mostrar relación o flujo.
4. En escenas oscuras, un halo suave detrás de los protagonistas; en las claras, sombras suaves.
5. **Subtítulos palabra por palabra**, sincronizados con la voz: centrados, Inter Tight 800, unas 6–7 palabras por frase; la palabra aparece cuando se dice y las claves (marcas, cifras, conceptos) van en verde. El texto es el del guion, aunque la transcripción automática se equivoque. En la portada, el título grande reemplaza los subtítulos.
6. Metáforas visuales para cada idea (una balanza para el peso, un pulso en la muñeca para el cansancio, el arco del pulgar para el alcance). **Deben ser físicamente lógicas**: en una balanza, el lado que más pesa baja.

## Nitidez (ajuste de la dirección: «los videos se ven desenfocados»)
- El brillo va **detrás** del trazo y es tenue; trazos, textos y cifras siempre nítidos. Nunca se desenfoca un texto.
- Grano de película muy suave (3 %) o ninguno.
- Cuadros en PNG y codificación H.264 con `-crf 15 -preset slow -tune animation`.

## Flujo de trabajo
1. Guion con cifras en números → grabación de la dirección → corte de tomas y mezcla (ver `herramientas/audio`).
2. Transcripción de la mezcla final con tiempos por palabra; se corrigen las palabras mal reconocidas.
3. Animación en HTML/SVG controlada por tiempo (`window.render(t)`), escena por escena, amarrada a los tiempos de las palabras.
4. Revisión de cuadros de muestra; después, render a 1080×1920 y 30 cuadros por segundo, con el audio en AAC a 192 kbps.

## Archivos
- `cine/ejemplo-plegables.html`: primera pieza con el estilo aprobado (iPhone Duo vs. Galaxy Z Fold 8): escenas, cámara, partículas, cifras que cuentan, balanza y subtítulos palabra por palabra. Usa `cine/telefonos.js` (ilustraciones propias).
- `cine/cuadros.js`: render con Playwright (`node cuadros.js archivo.html salida [t1,t2,…]` para muestras).
