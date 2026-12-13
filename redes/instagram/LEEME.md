# Instagram de Tecnocríticos

Kit para abrir la cuenta y publicar los carruseles. Todo lo genera
`python3 herramientas/instagram/generar_instagram.py` a partir de `herramientas/instagram/carruseles.json`.

## 1. Datos de la cuenta

| Campo | Valor |
|---|---|
| Usuario | `@tecnocriticos.co` (creado el 12 de diciembre de 2026; @tecnocriticos estaba ocupado) |
| Nombre (se usa en la búsqueda) | `Tecnocríticos \| Tecnología sin fanatismo` (40 caracteres) |
| Tipo de cuenta | Profesional → **Empresa** (permite programar en Meta Business Suite y ver estadísticas) |
| Categoría | **Sitio web de noticias y medios de comunicación** |
| Foto de perfil | `perfil/foto-perfil-tinta.png` (chip sobre tinta). Alternativa: `perfil/foto-perfil-blanco.png` |
| Biografía (143 de 150 caracteres) | ver abajo |
| Enlaces (hasta 5) | ver abajo |

**Biografía** (copiar tal cual, con los saltos de línea):

```
La tecnología, sin fanatismo.
Noticias, infografías y videos de tecnología desde Colombia, con mirada crítica.
👇 Todo, gratis, en nuestro sitio
```

**Enlaces** (Editar perfil → Enlaces → Agregar enlace externo), en este orden:

1. Sitio: `https://tecnocriticos.com/?utm_source=instagram&utm_medium=social&utm_campaign=bio` — título «Tecnocríticos»
2. Infografías: `https://tecnocriticos.com/infografias.html?utm_source=instagram&utm_medium=social&utm_campaign=bio` — título «Infografías interactivas»
3. Videos: `https://tecnocriticos.com/multimedia.html?utm_source=instagram&utm_medium=social&utm_campaign=bio` — título «Videos»
4. YouTube: `https://www.youtube.com/@tecnocriticos` — título «YouTube»
5. Canal de WhatsApp (falta el enlace) — título «Canal de WhatsApp»

Los `utm_…` solo sirven para saber en las estadísticas cuántas visitas llegan desde Instagram; no cambian nada en el sitio.

## 2. Historias destacadas

Crear cinco, con estas portadas (`perfil/destacada-*.png`, 1080 × 1920; Instagram muestra el círculo del centro):
Noticias, Infografías, Videos, Hype-ómetro y La Mesa.

## 3. Carruseles

Cada carpeta `redes/instagram/<id>/` trae las láminas en orden (`01.jpg`, `02.jpg`…, 1080 × 1350, formato 4:5)
y `publicacion.txt` con el texto de la publicación, los hashtags y el texto alternativo de cada lámina.

Cómo publicar uno:

1. Botón **+** → Publicación → seleccionar varias → elegir las láminas **en orden** (01, 02…).
2. No aplicar filtros ni recortes: ya vienen en 4:5.
3. Pegar el texto de `publicacion.txt` (solo la primera parte, hasta los hashtags).
4. Configuración avanzada → Accesibilidad → **Escribir texto alternativo**: pegar el de cada lámina.
5. Publicar. Opcional: compartirlo en historias con un sticker de enlace a la infografía.

Estructura fija de cada carrusel: portada oscura con el gancho → una cifra por lámina, con frase corta y su fuente →
la mirada crítica → lámina verde con el enlace al sitio. **Siempre se direcciona al sitio** (lámina final, texto y enlace en la bio).

## 4. Reglas

- Solo cifras que ya están verificadas en la infografía o la noticia publicada, con su fuente en la lámina o el texto.
- Frases cortas: una idea por lámina.
- Logo nuevo, colores y tipografías de la marca (Inter Tight, Inter y JetBrains Mono para etiquetas).
- Nunca imágenes generadas por IA, capturas de videojuegos ni fotos sin licencia libre.
- Nada se publica sin orden de la dirección.
