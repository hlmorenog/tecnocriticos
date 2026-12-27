#!/usr/bin/env python3
"""Genera las páginas HTML de Tecnocríticos con la misma cabecera, columna derecha y pie.

Uso (desde la raíz del repositorio):  python3 herramientas/generar_paginas.py

Genera TODO el sitio estático: portada, noticias, columna, quiénes somos, la página de cada
noticia (n/<id>.html), sitemap.xml, sitemap-noticias.xml, feed.xml, robots.txt y llms.txt.
Hay que ejecutarlo cada vez que se publica una edición nueva.

Las noticias NO se escriben aquí: se cargan solas desde noticias/AAAA-MM-DD.json.
Aquí se editan los bloques fijos: menú, La Mesa, Hype-ómetro, La Columna, manifiesto y pie.
"""
import re
import html as _html
import json
from pathlib import Path
import hashlib
from datetime import datetime, timezone

def fecha_video(p):
    """Fecha con hora y zona de Colombia, como la pide Google en los datos de video.
    Sin `publicado`, se usa el comienzo del día de `fecha`."""
    return p.get("publicado") or f"{p['fecha']}T00:00:00-05:00"


# Versión de estilos y scripts: cambia cuando cambia el archivo, para que los navegadores
# (sobre todo Safari) no sigan usando una copia vieja.
def _version(nombre):
    return hashlib.sha1((Path(__file__).resolve().parent.parent / nombre).read_bytes()).hexdigest()[:8]
VERSION_CSS = _version("estilos.css")
VERSION_JS = _version("main.js")

RAIZ = Path(__file__).resolve().parent.parent

# ---------------------------------------------------------------- Contenido editable
# La Mesa: la pregunta de la semana sobre un tema (admite más de una), con votos Sí / No / Tal vez y contador público.
# El contador vive en Cloudflare (herramientas/mesa-worker); cada semana se agrega el debate allí y se despliega.
MESA = {
    "id": "2026-s52",
    "tema": "El scroll infinito",
    "intro": "La UE multó a TikTok con 1.910 millones de euros por su diseño adictivo y le exige quitar el scroll infinito. ¿Debería ir más lejos?",
    "noticia": "n/2026-12-17-la-ue-multa-a-tiktok-con-1-910-millones-de-euros-por-su-diseno-adictivo.html",
    "cierra": "2026-12-28T04:59:59Z",   # domingo 27 de diciembre, 11:59 p. m. (Colombia)
    "cierre": "dom. 27 dic.",
    "preguntas": [
        "¿Deberían prohibir el scroll infinito en las redes sociales?",
    ],
}
MESA_API = "https://tecnocriticos-mesa.tecnocriticos.workers.dev/mesa/"
# Mesas anteriores: resultado final congelado (votos [sí, no, tal vez] por pregunta, leídos del contador al cerrar).
# La más reciente primero; se muestran las últimas 5 (regla del 7 de diciembre de 2026).
MESAS_ANTERIORES = [
    {"id": "2026-s51", "tema": "Cuando se cae el internet", "cierre": "20 dic.",
     "noticia": "n/2026-12-16-nueva-caida-de-tigo-y-movistar-la-crc-pide-explicaciones.html",
     "preguntas": [("¿Cambiarías de operador si tu internet se cae dos veces en un mes?", [1, 1, 0])]},
    {"id": "2026-s50", "tema": "YouTube o televisión", "cierre": "13 dic.",
     "noticia": "n/2026-12-07-youtube-supera-a-la-tv-abierta-en-los-cinco-grandes-mercados-de-europa.html",
     "preguntas": [("¿Ves hoy más YouTube que televisión?", [9, 1, 0])]},
    {"id": "2026-s49", "tema": "Ofimática con IA", "cierre": "6 dic.",
     "noticia": "n/2026-11-30-amazon-lanza-quick-docs-sheets-y-slides.html",
     "preguntas": [("¿Usarías la ofimática de una empresa de IA, como la nueva de Amazon, en lugar de Microsoft 365?", [6, 0, 4])]},
]
MESA_OPCIONES = [("si", "Sí"), ("no", "No"), ("tv", "Tal vez")]

# Columnas de opinión, de la más reciente a la más antigua. La primera se publica en columna.html;
# las anteriores quedan en c/<slug>.html. El cuerpo de cada una está en herramientas/columnas/<slug>.html.
COLUMNAS = [
    {"slug": "2026-12-23-tranquilos-la-ia-es-una-moda", "titulo": "Tranquilos, la IA es una moda (como lo fue internet)",
     "resumen": "La noticia no es quién pierde el puesto. Es quién decidió, con toda la calma del mundo, no aprender nada nuevo.",
     "fecha": "2026-12-23", "semana": "Semana 52 · 23 de diciembre"},
    {"slug": "2026-12-17-marvel-raspa-el-fondo-de-la-olla", "titulo": "Marvel raspa el fondo de la olla",
     "resumen": "Después de servir el mejor plato de su historia, Marvel decidió vivir de raspar el fondo de la olla. Y sabe que lo está haciendo.",
     "fecha": "2026-12-17", "semana": "Semana 51 · 17 de diciembre"},
    {"slug": "2026-12-03-iphone-duo-dos-mil-dolares-por-un-acto-de-fe", "titulo": "iPhone Duo: dos mil dólares por un acto de fe",
     "resumen": "El primer plegable de Apple no es un experimento ni un producto terminado. Su mayor logro está en la gente que hizo fila para comprarlo.",
     "fecha": "2026-12-03", "semana": "Semana 49 · 3 de diciembre"},
    {"slug": "2026-11-23-compraste-una-caja-no-un-videojuego", "titulo": "Compraste una caja, no un videojuego",
     "resumen": "GTA VI llegó a las tiendas con caja, carátula y precio de juego físico. Adentro, lo que hay es un código.",
     "fecha": "2026-11-23", "semana": "Semana 48 · 23 de noviembre"},
    {"slug": "2026-11-16-nadie-nos-pidio-permiso-para-el-futuro", "titulo": "Nadie nos pidió permiso para el futuro",
     "resumen": "Cada keynote promete liberarnos. Cada actualización nos ata un poco más.",
     "fecha": "2026-11-16", "semana": "Semana 47 · 16 de noviembre"},
]
COLUMNA = COLUMNAS[0]


def url_columna(c):
    return "columna.html" if c is COLUMNAS[0] else f"c/{c['slug']}.html"
MANIFIESTO = [
    ("No somos fans", "Nos gusta la tecnología lo suficiente como para exigirle más. Ninguna marca es nuestro equipo."),
    ("Contexto antes que prisa", "No competimos por ser los primeros, sino por ser los que mejor explican lo que pasa."),
    ("Criticar no es odiar", "Celebramos lo que funciona y señalamos lo que no. Con argumentos, no con ruido."),
    ("Tú también opinas", "La Mesa es tuya. Un portal crítico necesita lectores críticos, incluso con nosotros."),
]
SEC = [("Colombia", "Colombia"), ("IA y tecnología", "IA%20y%20tecnolog%C3%ADa"), ("Videojuegos y series", "Videojuegos%20y%20series")]

# ---------------------------------------------------------------- Piezas comunes
FUENTES = ('<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>'
           '<link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800;900'
           '&family=Inter:opsz,wght@14..32,400;14..32,500;14..32,600'
           '&family=IBM+Plex+Mono:wght@500;600;700&display=swap" rel="stylesheet">')


SITIO = "https://tecnocriticos.com"


NOMBRE = "Tecnocríticos"
LOGO = f"{SITIO}/img/logo-tecnocriticos.png"

# Símbolo de la marca: el chip del pectoral (12 piedras de Shemot 28:17-20 en engastes de oro, borde verde). Ver el manual de identidad.
# El viewBox se ajusta al borde exterior del chip para que su alto sea exactamente el de las letras (ver .logo__simbolo en estilos.css).
SIMBOLO = ('<svg class="logo__simbolo" viewBox="14.25 5.75 71.5 88.5" aria-hidden="true" focusable="false">'
           '<rect x="16.75" y="8.25" width="66.50" height="83.50" rx="16.25" fill="none" stroke="#00875A" stroke-width="5"/><circle cx="33" cy="24.5" r="5.9" fill="#C8553D" stroke="#C9A227" stroke-width="1.7"/><circle cx="50" cy="24.5" r="5.9" fill="#E3B23C" stroke="#C9A227" stroke-width="1.7"/><circle cx="67" cy="24.5" r="5.9" fill="#8E1B2C" stroke="#C9A227" stroke-width="1.7"/><circle cx="33" cy="41.5" r="5.9" fill="#1E9E5A" stroke="#C9A227" stroke-width="1.7"/><circle cx="50" cy="41.5" r="5.9" fill="#2F5DBA" stroke="#C9A227" stroke-width="1.7"/><circle cx="67" cy="41.5" r="5.9" fill="#E9EEF2" stroke="#C9A227" stroke-width="1.7"/><circle cx="33" cy="58.5" r="5.9" fill="#E07B2A" stroke="#C9A227" stroke-width="1.7"/><circle cx="50" cy="58.5" r="5.9" fill="#9A8878" stroke="#C9A227" stroke-width="1.7"/><circle cx="67" cy="58.5" r="5.9" fill="#8A4FB5" stroke="#C9A227" stroke-width="1.7"/><circle cx="33" cy="75.5" r="5.9" fill="#6FC3C9" stroke="#C9A227" stroke-width="1.7"/><circle cx="50" cy="75.5" r="5.9" fill="#2A2A2A" stroke="#C9A227" stroke-width="1.7"/><circle cx="67" cy="75.5" r="5.9" fill="#A0522D" stroke="#C9A227" stroke-width="1.7"/>'
           '</svg>')
YOUTUBE = "https://www.youtube.com/@tecnocriticos"  # canal de Shorts de Tecnocríticos
X_USUARIO = "TecnocriticosCo"  # cuenta de Tecnocríticos en X
X_URL = f"https://x.com/{X_USUARIO}"
WHATSAPP = "https://whatsapp.com/channel/0029Vb9HpWT4CrfpUXQlLy3W"  # canal de WhatsApp de Tecnocríticos

ORGANIZACION = {
    "@type": "NewsMediaOrganization",
    "@id": f"{SITIO}/#organizacion",
    "name": NOMBRE,
    "url": f"{SITIO}/",
    "logo": {"@type": "ImageObject", "url": LOGO, "width": 512, "height": 512},
    "slogan": "La tecnología, sin fanatismo",
    "sameAs": [YOUTUBE, X_URL, WHATSAPP],
    "description": "Medio de comunicación de periodismo de tecnología potenciado por IA: noticias y análisis diarios del sector, con opiniones editoriales que fijan posición frente a productos, servicios y organizaciones del mundo tech.",
    "foundingLocation": {"@type": "Place", "name": "Colombia"},
    "publishingPrinciples": f"{SITIO}/quienes-somos.html",
    "ethicsPolicy": f"{SITIO}/quienes-somos.html#principios",
    "correctionsPolicy": f"{SITIO}/quienes-somos.html#correcciones",
    "actionableFeedbackPolicy": f"{SITIO}/quienes-somos.html#correcciones",
    "founder": {"@type": "Person", "name": "Helmuhd Moreno", "jobTitle": "Director"},
}
esc = lambda s: _html.escape(str(s or ""), quote=True)


def bloque_jsonld(datos):
    """Datos estructurados (schema.org) para Google y los buscadores con IA."""
    texto = json.dumps({"@context": "https://schema.org", **datos} if isinstance(datos, dict) else
                       {"@context": "https://schema.org", "@graph": datos}, ensure_ascii=False, indent=1)
    return '  <script type="application/ld+json">\n' + texto.replace("</", "<\\/") + "\n  </script>\n"


def cargar_noticias():
    """Todas las noticias publicadas, de la más reciente a la más antigua (respeta el orden de cada edición)."""
    todas = []
    for archivo in sorted((RAIZ / "noticias").glob("*.json"), reverse=True):
        edicion = json.loads(archivo.read_text(encoding="utf-8"))
        for n in edicion.get("noticias", []):
            todas.append({**n, "fecha": edicion.get("fecha", archivo.stem)})
    return todas


def url_noticia(n, absoluta=False):
    return (f"{SITIO}/" if absoluta else "") + f"n/{n['id']}.html"


def cabeza(titulo, descripcion, tipo="website", ruta="", titulo_social=None, imagen=None,
           robots=None, jsonld=None, base=False, extra=""):
    """ruta: dirección de la página dentro del sitio ("" es la portada).
    imagen: (ruta, ancho, alto, texto alternativo) para la vista previa; por defecto, img/compartir.png.
    robots: por ejemplo "noindex, follow" para páginas que no deben aparecer en buscadores.
    jsonld: datos estructurados (dict o lista de dicts). base: True en páginas de subcarpetas (n/)."""
    url = f"{SITIO}/{ruta}"
    titulo_social = titulo_social or titulo
    img, img_w, img_h, img_alt = imagen or ("img/compartir.png", 1200, 630, "Tecnocríticos: la tecnología, sin fanatismo")
    medidas = (f'\n  <meta property="og:image:width" content="{img_w}">\n  <meta property="og:image:height" content="{img_h}">'
               if img_w else "")
    canonical = "" if robots and "noindex" in robots else f'\n  <link rel="canonical" href="{url}">'
    meta_robots = (f'\n  <meta name="robots" content="{robots}">' if robots else
                   '\n  <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1">')
    base_tag = '\n  <base href="/">' if base else ""
    return f"""<!doctype html>
<html lang="es-CO">
<head>
  <meta charset="utf-8">{base_tag}
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{titulo}</title>
  <meta name="description" content="{descripcion}">{canonical}{meta_robots}
  <link rel="alternate" type="application/rss+xml" title="Tecnocríticos: noticias" href="{SITIO}/feed.xml">
  <meta property="og:type" content="{tipo}">
  <meta property="og:site_name" content="Tecnocríticos">
  <meta property="og:locale" content="es_CO">
  <meta property="og:title" content="{titulo_social}">
  <meta property="og:description" content="{descripcion}">
  <meta property="og:url" content="{url}">
  <meta property="og:image" content="{SITIO}/{img}">{medidas}
  <meta property="og:image:alt" content="{img_alt}">{extra}
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:site" content="@{X_USUARIO}">
  <meta name="twitter:title" content="{titulo_social}">
  <meta name="twitter:description" content="{descripcion}">
  <meta name="twitter:image" content="{SITIO}/{img}">
  <meta name="color-scheme" content="light">
  <link rel="icon" href="favicon.ico" sizes="32x32">
  <link rel="icon" href="logo-icono.svg" type="image/svg+xml">
  <link rel="icon" href="img/favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="img/apple-touch-icon.png">
  {FUENTES}
  <link rel="stylesheet" href="estilos.css?v={VERSION_CSS}">
{bloque_jsonld(jsonld) if jsonld else ''}</head>
<body>
"""


DIAS = ["lunes", "martes", "miércoles", "jueves", "viernes", "sábado", "domingo"]
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def fecha_portada():
    """Fecha larga en el encabezado de todas las páginas. main.js la pone al día con la hora de Colombia."""
    from datetime import timedelta
    hoy = datetime.now(timezone.utc) - timedelta(hours=5)
    f = f"{DIAS[hoy.weekday()].capitalize()}, {hoy.day} de {MESES[hoy.month - 1]} de {hoy.year}"
    return f'  <time class="cab__fecha" datetime="{hoy:%Y-%m-%d}" data-fecha>{f}</time>\n'


def cabecera(activo=""):
    def a(href, txt, clave, clase=""):
        clases = " ".join(c for c in (clase, "on" if activo == clave else "") if c)
        return f'<a href="{href}"{f" class=\"{clases}\"" if clases else ""}>{txt}</a>'
    menu = a("index.html", "Hoy", "hoy") + "".join(a(f"noticias.html?seccion={q}", s, s) for s, q in SEC) \
        + a("noticias.html", "Todas las noticias", "noticias") + a("multimedia.html", "▶ Videos", "multimedia", "menu__mm") + a("infografias.html", "▦ Infografías", "infografias", "menu__inf") \
        + a("hype.html", "Hype-ómetro", "hype") + a("index.html#mesa", "La Mesa", "mesa") + a("columna.html", "La Columna", "columna") + a("index.html#manifiesto", "Manifiesto", "manifiesto")
    # Menú desplegable del celular (y de pantallas angostas, donde el menú horizontal no cabe)
    def m(href, txt, clave=""):
        return f'<a href="{href}"{" aria-current=\"page\"" if clave and activo == clave else ""}>{txt}</a>'
    movil = (m("index.html", "Hoy", "hoy") + m("multimedia.html", "▶ Videos", "multimedia") + m("infografias.html", "▦ Infografías", "infografias") + "".join(m(f"noticias.html?seccion={q}", s, s) for s, q in SEC)
             + m("noticias.html", "Todas las noticias", "noticias") + m("archivo.html", "🔎 Archivo y buscador", "archivo") + m("columna.html", "La Columna", "columna"))
    movil2 = (m("hype.html", "⚡ Hype-ómetro") + m("index.html#mesa", "🗳 La Mesa") + m("index.html#manifiesto", "Manifiesto")
              + m("quienes-somos.html", "Quiénes somos") + m("rss.html", "RSS"))
    return f"""<header class="cab"><div class="w">
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu-movil" data-menu-btn><span class="menu-btn__icono" aria-hidden="true"></span><span class="sr-only">Abrir el menú</span></button>
  <a class="logo" href="index.html" aria-label="Tecnocríticos, inicio">{SIMBOLO}tecnocríticos</a>
{fecha_portada()}  <a class="buscar-btn" href="archivo.html" aria-label="Buscar en el archivo"{' aria-current="page"' if activo == "archivo" else ""}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 16l5.5 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></a>
  <a class="cta" href="index.html#boletin"><svg class="cta__icono" aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><rect x="2.5" y="5" width="19" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M3.5 7l8.5 6 8.5-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/></svg><span class="cta__txt">Boletín<span class="cta__extra"> gratis</span></span></a>
</div>
<div class="cab__nav"><div class="w"><nav class="menu" aria-label="Secciones">{menu}</nav></div></div>
<nav class="menu-movil" id="menu-movil" aria-label="Menú" hidden><div class="w">
  <span class="menu-movil__lab">Secciones</span>{movil}
  <span class="menu-movil__lab">Más</span>{movil2}
  <a class="menu-movil__cta" href="index.html#boletin">Suscríbete al Boletín Tecnocríticos</a>
</div></nav></header>
"""


def bloque_minuto():
    return '<section class="esencial"><h3>En 1 minuto <span class="meta" data-minuto-cuenta></span></h3><ol data-minuto><li>Cargando…</li></ol></section>'


def bloque_mesa():
    cerrado = datetime.now(timezone.utc) >= datetime.fromisoformat(MESA["cierra"].replace("Z", "+00:00"))
    preguntas = ""
    for i, q in enumerate(MESA["preguntas"]):
        botones = "".join(f'<button class="mesa__op mesa__op--{c}" type="button" data-o="{k}" aria-pressed="false"{" disabled" if cerrado else ""}>{t}</button>'
                          for k, (c, t) in enumerate(MESA_OPCIONES))
        preguntas += f"""<div class="mesa__q" data-p="{i}">
   <h3>{f"<span>{i + 1}</span>" if len(MESA["preguntas"]) > 1 else ""}{esc(q)}</h3>
   <div class="mesa__ops" role="group" aria-label="Tu respuesta">{botones}</div>
   <div class="mesa__barra" aria-hidden="true"><i class="si"></i><i class="no"></i><i class="tv"></i></div>
   <p class="mesa__res" aria-live="polite"><span>Cargando votos…</span></p>
  </div>"""
    estado = "Debate cerrado: resultado final" if cerrado else f"Vota hasta el {MESA['cierre']}"
    return f"""<section class="mesa{' mesa--una' if len(MESA['preguntas']) == 1 else ''}" id="mesa" data-mesa="{MESA['id']}" data-api="{MESA_API}{MESA['id']}"{' data-cerrado' if cerrado else ''}>
  <div class="mesa__cab"><span class="mesa__tag">🗳 La Mesa</span><span class="mesa__sem">Debate de la semana</span></div>
  <h2>{esc(MESA['tema'])}</h2>
  <p class="mesa__intro">{esc(MESA['intro'])} <a href="{MESA['noticia']}">Lee la noticia →</a></p>
  {preguntas}
  <div class="mesa__pie"><span data-mesa-estado>{estado}</span><span data-mesa-total></span></div>
  <p class="mesa__nota">Resultados en vivo de quienes votan aquí. Es una encuesta abierta, no un sondeo representativo.</p>
  {bloque_mesas_anteriores()}
</section>"""


def bloque_mesas_anteriores():
    """Resultado final de las últimas 5 mesas cerradas, dentro del bloque de La Mesa."""
    if not MESAS_ANTERIORES:
        return ""
    items = ""
    for m in MESAS_ANTERIORES[:5]:
        for q, v in m["preguntas"]:
            t = sum(v)
            pct = [round(x * 100 / t) if t else 0 for x in v]
            barra = "".join(f'<i class="{c}" style="flex-grow:{x if t else 1}"></i>' for (c, _), x in zip(MESA_OPCIONES, v))
            res = "".join(f'<span class="{c}"><b>{p} %</b> {n}</span>' for (c, n), p in zip(MESA_OPCIONES, pct))
            items += f"""<li><a href="{m['noticia']}"><span class="mesa-ant__tema">{esc(m['tema'])}</span><span class="mesa-ant__q">{esc(q)}</span></a>
     <div class="mesa__barra" aria-hidden="true">{barra}</div>
     <p class="mesa__res">{res}<small>{t} {'voto' if t == 1 else 'votos'} · cerró el {m['cierre']}</small></p></li>"""
    titulo = "Mesa anterior" if len(MESAS_ANTERIORES) == 1 else "Mesas anteriores"
    return f"""<div class="mesa-ant"><h4>{titulo} · resultado final</h4><ol>{items}</ol></div>"""


def bloque_columna():
    return f"""<section class="colum" data-quitar="1"><div class="quien"><img class="avatar avatar--foto" src="img/autor/helmuhd-avatar.jpg" alt="Helmuhd Moreno" width="44" height="44" loading="lazy"><div><span class="lab">La Columna</span><div style="font:700 14px var(--f-titular)">Helmuhd Moreno</div></div></div>
  <h4><a href="columna.html">{COLUMNA['titulo']}</a></h4><p>{COLUMNA['resumen']}</p></section>"""


def nota(x):
    """Nota de 0 a 10 con coma decimal y sin ceros sobrantes: 4 → «4», 2.4 → «2,4»."""
    return f"{x:.1f}".rstrip("0").rstrip(".").replace(".", ",")


def cargar_hype():
    """Hype-ómetro: hype/hype.json. Cada uno de los 5 criterios va de 0 a 10 (regla del 10 de diciembre de 2026);
    la nota de realidad es el promedio. La promesa vale 10: entre más baja la nota, más hype."""
    datos = json.loads((RAIZ / "hype" / "hype.json").read_text(encoding="utf-8"))
    for t in datos["temas"]:
        t["nota"] = round(sum(v[0] for v in t["puntos"].values()) / len(t["puntos"]), 1)
        t["pct"] = round(t["nota"] * 10)
    datos["temas"].sort(key=lambda t: t["nota"])
    return datos


def barra_hype(t):
    return (f'<div class="barra"><div class="pista"><i class="promesa" style="width:100%"></i>'
            f'<i class="realidad" style="width:{t["pct"]}%"></i></div><span>{nota(t["nota"])}/10</span></div>')


def bloque_hype():
    datos = cargar_hype()
    filas = "".join(f"""<div class="hyp"><h4><a href="hype.html#{t['id']}">{esc(t['tema'])}</a></h4>{barra_hype(t)}<p>{esc(t['veredicto'])}</p></div>"""
                    for t in datos["temas"][:4])
    eps = episodios_hype()
    video = (f'<a class="hype__video" href="{url_pieza(eps[0])}"><img src="{esc(eps[0]["video"]["poster"])}" alt="" loading="lazy">'
             f'<span><small>▶ Nuevo · en video · {esc(eps[0]["video"].get("duracion", ""))}</small><b>{esc(eps[0]["titulo"])}</b></span></a>') if eps else ""
    return f"""<section class="hype" id="hype" data-quitar="2"><h3>⚡ Hype-ómetro <span class="meta">promesa vs. realidad</span></h3>{video}{filas}
  <div class="hype__ley"><span><i style="background:#D6D6D0"></i>Promesa</span><span><i style="background:var(--acento)"></i>Realidad</span><span>Nota de realidad, de 0 a 10</span></div>
  <a class="hype__mas" href="hype.html">Ver las {len(datos['temas'])} fichas y el método →</a></section>"""


def pagina_hype():
    datos = cargar_hype()
    temas = datos["temas"]
    crit = datos["criterios"]
    noticias = {n["id"]: n for n in cargar_noticias()}
    eps = {e["id"]: e for e in episodios_hype()}
    metodo = "".join(f'<li><b>{esc(c[1])}</b><span>{esc(c[2])}</span></li>' for c in crit)
    ranking = "".join(f"""<a class="hyx-rk" href="#{t['id']}" style="--r:{t['pct']}%"><span class="hyx-rk__n">{i}</span><span class="hyx-rk__t">{esc(t['tema'])}</span>
   <span class="hyx-rk__b"><i></i></span><b>{nota(t['nota'])}/10</b></a>""" for i, t in enumerate(temas, 1))
    fichas = []
    for t in temas:
        filas = "".join(f"""<tr><th>{esc(c[1])}</th><td class="hyx-pt"><b>{nota(t['puntos'][c[0]][0])}</b>/10<span class="hyx-mini"><i style="width:{round(t['puntos'][c[0]][0] * 10)}%"></i></span></td><td>{esc(t['puntos'][c[0]][1])}</td></tr>"""
                        for c in crit)
        rel = [f'<li><a href="{url_noticia(noticias[i])}">{esc(noticias[i]["titular"])}</a></li>' for i in t["noticias"] if i in noticias]
        rel += [f'<li><a href="{esc(e["url"])}">{esc(e["titulo"])}</a></li>' for e in t["enlaces"]]
        rel_html = f'<div class="hyx-rel"><h4>En Tecnocríticos</h4><ul>{"".join(rel)}</ul></div>' if rel else ""
        ep = eps.get(t.get("video"))
        envideo = (f'<a class="hyx-envideo" href="{url_pieza(ep)}"><span class="hyx-envideo__img"><img src="{esc(ep["video"]["poster"])}" alt="" loading="lazy"><i aria-hidden="true"></i></span>'
                   f'<span><small>Hype-ómetro en video · Episodio {ep.get("episodio", "")} · {esc(ep["video"].get("duracion", ""))}</small>'
                   f'<b>Mira esta ficha explicada por el director de Tecnocríticos →</b></span></a>') if ep else ""
        fuentes = "".join(f'<li><a href="{esc(f["url"])}" rel="noopener" target="_blank">{esc(f["nombre"])}</a></li>' for f in t["fuentes"])
        pr = t["promesa"]
        fichas.append(f"""<article class="hyx-ficha" id="{t['id']}">
  <header><span class="hyx-kick">Nota de realidad: {nota(t['nota'])} de 10</span><h2>{esc(t['tema'])}</h2><p class="hyx-ver">{esc(t['veredicto'])}</p></header>
  <div class="hyx-medidor"><div><span>Promesa</span><div class="hyx-pista"><i class="hyx-pro"></i></div><b>10</b></div>
   <div><span>Realidad</span><div class="hyx-pista"><i class="hyx-rea" style="--r:{t['pct']}%"></i></div><b>{nota(t['nota'])}</b></div></div>
  <div class="hyx-dos">
   <div class="hyx-caja hyx-caja--pro"><h4>Lo que se prometió</h4><p>{esc(pr['texto'])}</p><small>{esc(pr['quien'])} · {esc(pr['fecha'])}</small></div>
   <div class="hyx-caja"><h4>Lo que hay</h4><p>{esc(t['realidad'])}</p></div>
  </div>
  {envideo}
  <table class="hyx-tabla"><caption>Cómo llegamos a {nota(t['nota'])} de 10 (promedio de los cinco criterios)</caption>{filas}</table>
  {rel_html}
  <div class="hyx-fuentes"><h4>Fuentes</h4><ul>{fuentes}</ul></div>
 </article>""")
    rev = fecha_larga(datos["revisado"])
    desc = "El Hype-ómetro de Tecnocríticos mide la distancia entre lo que promete la tecnología y lo que de verdad entrega, con un método público y fuentes."
    return (cabeza("Hype-ómetro: promesa vs. realidad — Tecnocríticos", desc, ruta="hype.html")
            + cabecera("hype")
            + f"""<main class="hyx">
 <section class="hyx-heroe"><div class="w">
  <span class="hyx-kick">⚡ Hype-ómetro · Tecnocríticos</span>
  <h1>Cuánto le falta a la promesa <em>para ser realidad</em></h1>
  <p>Cada tecnología llega con una promesa. Aquí la medimos contra lo que de verdad entrega, con cinco criterios, puntajes a la vista y fuentes para comprobarlo. Entre más baja la nota, más hype.</p>
  <p class="hyx-rev">Última revisión: {rev}</p>
 </div></section>
 {banda_programa()}
 <div class="w hyx-cuerpo">
  <section class="hyx-ranking"><h2>El ranking</h2><p class="hyx-sub">De más a menos hype. La barra verde es la nota de realidad; lo que le falta para llegar a 10 es el hype.</p>{ranking}</section>
  <section class="hyx-metodo" id="metodo"><h2>Cómo medimos</h2>
   <p>La promesa vale siempre 10. Cada uno de los cinco criterios se califica de 0 a 10, y la nota de realidad es el promedio de los cinco. Lo que le falta para llegar a 10 es el hype.</p>
   <ol>{metodo}</ol>
   <p class="hyx-nota">Cuando no hay datos públicos para un criterio, vale 5, la mitad, y lo decimos. Los puntajes son una valoración de la redacción con base en las fuentes de cada ficha, y se revisan cuando hay noticias que los mueven.</p></section>
  {"".join(fichas)}
  <p class="hyx-pie">¿Crees que algún puntaje está mal o quieres proponer un tema? Escríbenos: el Hype-ómetro también se corrige.</p>
 </div>
</main>
{boletin()}
""" + pie())


def bloque_podcast():
    return '<section class="pod" data-quitar="3"><div class="pod__play" aria-hidden="true">▶</div><div><span class="lab">Ruido de Fondo · Podcast</span><b>Muy pronto</b><span class="meta">El podcast de Tecnocríticos</span></div></section>'


def bloque_explora():
    items = "".join(f'<li><a href="noticias.html?seccion={q}">Noticias de {s}</a></li>' for s, q in SEC)
    items += ('<li><a href="noticias.html">Todas las noticias</a></li><li><a href="columna.html">La Columna de la semana</a></li>'
              '<li><a href="index.html#mesa">El debate de La Mesa</a></li><li><a href="hype.html">El Hype-ómetro</a></li>'
              '<li><a href="index.html#manifiesto">Nuestro manifiesto</a></li>')
    return f'<section class="explora" data-quitar="4" data-elastico><h3>Explora</h3><ol>{items}</ol></section>'


def manifiesto():
    cols = "".join(f'<div><span class="num">0{i}</span><h4>{t}</h4><p>{d}</p></div>' for i, (t, d) in enumerate(MANIFIESTO, 1))
    return f'<section class="w manifiesto" id="manifiesto"><div class="sech">Nuestro manifiesto <span class="meta">Por qué existimos y cómo trabajamos</span></div><div class="manifiesto__rej">{cols}</div></section>'


# Formulario incrustado de MailerLite (grupo «Boletín Tecnocríticos», con doble confirmación).
# Se usa el marcado que espera su script (webforms.min.js) pero con el diseño del sitio;
# main.js carga ese script y el reCAPTCHA solo cuando el formulario se acerca a la pantalla.
ML_FORM_ID = "48907035"
ML_ACCION = "https://assets.mailerlite.com/jsonp/2817036/forms/204883151428781870/subscribe"


def boletin():
    return f"""<section class="bol" id="boletin"><div class="w"><div>
  <div><span class="lab">Boletín Tecnocríticos</span><h3>Lo esencial de la tecnología en 5 minutos. Cada lunes.</h3><p>Más la columna de la semana. Sin relleno.</p>
   <a class="bol__wa" href="{WHATSAPP}" target="_blank" rel="noopener"><svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"/></svg>Síguenos en nuestro canal de WhatsApp</a></div>
  <div id="mlb2-{ML_FORM_ID}" class="ml-subscribe-form ml-subscribe-form-{ML_FORM_ID} bol__caja" data-boletin="{ML_FORM_ID}">
   <form class="ml-block-form row-form" action="{ML_ACCION}" method="post" target="_blank" novalidate>
    <div class="bol__fila">
     <div class="ml-field-group ml-field-email ml-validate-email ml-validate-required bol__campo"><label class="sr-only" for="correo-boletin">Tu correo electrónico</label><input id="correo-boletin" type="email" name="fields[email]" placeholder="Tu correo electrónico" autocomplete="email" required></div>
     <button type="submit" class="primary">Suscribirme</button>
     <button type="button" class="loading" disabled hidden>Enviando…</button>
    </div>
    <div class="ml-form-recaptcha ml-validate-required bol__captcha"><div class="g-recaptcha" data-sitekey="6Lf1KHQUAAAAAFNKEX1hdSWCS3mRMv4FlFaNslaD"></div></div>
    <p class="bol__legal">Al suscribirte aceptas recibir el Boletín Tecnocríticos y el tratamiento de tus datos según nuestra <a href="privacidad.html">política de privacidad</a>.</p>
    <input type="hidden" name="ml-submit" value="1"><input type="hidden" name="anticsrf" value="true">
   </form>
   <div class="row-success bol__ok" role="status" hidden><b>¡Ya casi!</b> Te enviamos un correo para confirmar tu suscripción al Boletín Tecnocríticos. Revisa tu bandeja de entrada y, si no lo ves, mira en spam o promociones.</div>
  </div>
</div></div></section>"""


PIE_COLOR = "gris"  # verde, negro o gris


def pie():
    secciones = "".join(f'<li><a href="noticias.html?seccion={q}">{s}</a></li>' for s, q in SEC)
    return f"""<footer class="pie pie--{PIE_COLOR}"><div class="w">
 <div class="pie__top">
  <div class="pie__marca"><a class="logo" href="index.html" aria-label="Tecnocríticos, inicio">{SIMBOLO}tecnocríticos</a>
   <p>La tecnología, sin fanatismo. Periodismo de tecnología potenciado por IA, con noticias y análisis cada día.</p></div>
  <nav class="pie__cols" aria-label="Pie de página">
   <div><h4>Noticias</h4><ul><li><a href="index.html">Hoy</a></li>{secciones}<li><a href="noticias.html">Todas las noticias</a></li><li><a href="archivo.html">Archivo y buscador</a></li></ul></div>
   <div><h4>Tecnocríticos</h4><ul><li><a href="quienes-somos.html">Quiénes somos</a></li><li><a href="columna.html">La Columna</a></li><li><a href="index.html#mesa">La Mesa</a></li><li><a href="hype.html">Hype-ómetro</a></li><li><a href="multimedia.html">Videos</a></li><li><a href="infografias.html">Infografías</a></li></ul></div>
   <div><h4>Recíbelo</h4><ul><li><a href="index.html#boletin">Boletín Tecnocríticos</a></li><li><a href="{YOUTUBE}" target="_blank" rel="noopener">YouTube</a></li><li><a href="{WHATSAPP}" target="_blank" rel="noopener">Canal de WhatsApp</a></li><li><a href="{X_URL}" target="_blank" rel="noopener">X (Twitter)</a></li><li><a href="rss.html">RSS</a></li><li><a href="privacidad.html">Privacidad</a></li><li><a href="privacidad.html#cookies" data-cookies>Preferencias de cookies</a></li></ul></div>
  </nav>
 </div>
 <div class="pie__base"><span>© <span data-anio>2026</span> tecnocriticos.com</span><span>Hecho en Colombia</span></div>
</div></footer>
<script src="main.js?v={VERSION_JS}"></script>
<!-- Cloudflare Web Analytics: conteo de visitas sin cookies -->
<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{{"token": "4e70f7ad49a74aa4a60d9463aae782dd"}}'></script>
</body>
</html>
"""


# ---------------------------------------------------------------- Páginas
def gn_hora(iso):
    """«9:24 p. m.» (hora de Colombia) a partir del campo publicado."""
    from datetime import datetime as _dt, timezone as _tz, timedelta as _td
    d = _dt.fromisoformat(iso).astimezone(_tz(_td(hours=-5)))
    return f"{d.hour % 12 or 12}:{d.minute:02d} {'a. m.' if d.hour < 12 else 'p. m.'}"


def item_estatico(n):
    """Versión en HTML de una noticia del listado (la ven los buscadores; el navegador la reemplaza)."""
    return (f'<article class="item"><span class="lab">{esc(n["seccion"])}</span><div><h3><a href="{url_noticia(n)}">'
            f'{esc(n["titular"])}</a></h3><p>{esc(n.get("entradilla"))}</p><span class="meta">{esc(n["fecha"])}{(" · " + esc(gn_hora(n["publicado"]))) if n.get("publicado") else ""}</span></div></article>')


def interactiva_de(url):
    """La infografía interactiva (i/<id>.html) que declara como «relacionada» la pieza o nota con esta url."""
    for i in cargar_infografias():
        if i.get("interactiva") and (i.get("relacionada") or {}).get("url") == url:
            return i
    return None


def bloque_explicado(noticias):
    """Portada: la pieza multimedia propia más reciente (video vertical + infografía) de los últimos 7 días,
    sea de una noticia o un explicador de la sección Multimedia (multimedia/piezas.json)."""
    from datetime import date, timedelta
    limite = (date.fromisoformat(noticias[0]["fecha"]) - timedelta(days=7)).isoformat() if noticias else ""
    candidatos = []
    for p in cargar_piezas():  # los explicadores van primero: ganan si empatan en fecha con una noticia
        if es_programa(p):
            continue  # el Hype-ómetro en video (16:9) tiene su propia franja; este bloque es para videos verticales
        candidatos.append({"fecha": p["fecha"], "titulo": p["titulo"], "url": url_pieza(p),
                           "video": p.get("video") or {}, "infografia": p.get("infografia") or {}, "mas": "Ver la pieza completa"})
    for i in cargar_infografias():
        candidatos.append({"fecha": i["fecha"], "titulo": i["titulo"], "url": url_infografia(i),
                           "video": {}, "infografia": i, "mas": "Ver la infografía completa"})
    for n in noticias:
        mm = n.get("multimedia") or {}
        candidatos.append({"fecha": n["fecha"], "titulo": n["titular"], "url": url_noticia(n),
                           "video": mm.get("video") or {}, "infografia": mm.get("infografia") or {}, "mas": "Leer la nota completa"})
    validos = [c for c in candidatos if c["fecha"] >= limite and (
        (c["video"].get("archivo") and (RAIZ / c["video"]["archivo"]).is_file()) or
        (c["infografia"].get("archivo") and (RAIZ / c["infografia"]["archivo"]).is_file()))]
    if not validos:
        return ""
    c = max(validos, key=lambda x: x["fecha"])  # max conserva el primero en caso de empate
    v, ig = c["video"], c["infografia"]
    piezas = ""
    if v.get("archivo") and (RAIZ / v["archivo"]).is_file():
        poster = f' poster="{esc(v["poster"])}"' if v.get("poster") else ""
        piezas += (f'<figure class="mm__video"><video controls playsinline preload="none"{poster} aria-label="{esc(v.get("titulo") or c["titulo"])}">'
                   f'<source src="{esc(v["archivo"])}" type="video/mp4"></video></figure>')
    inter = interactiva_de(c["url"])
    url_inf = url_infografia(inter) if inter else c["url"]
    txt_inf = "Abrir la infografía interactiva →" if inter or c["mas"] == "Ver la infografía completa" else "Ver la infografía completa ↓"
    if ig.get("archivo") and (RAIZ / ig["archivo"]).is_file():
        piezas += (f'<figure class="mm__info"><a href="{url_inf}"><img src="{esc(ig["archivo"])}" alt="{esc(ig.get("alt") or "Infografía")}" loading="lazy">'
                   f'<span class="mm__vermas">{txt_inf}</span></a></figure>')
    comparte = (f'<div class="compartir" data-compartir-url="{esc(c["url"])}" data-titulo="{esc(c["titulo"])}" data-video="{esc(v["archivo"])}"></div>'
                if v.get("archivo") and (RAIZ / v["archivo"]).is_file() else "")
    return (f'<section class="mm mm--home" aria-label="Explicado en imágenes"><h2 class="videos__tit">Explicado en imágenes</h2>'
            f'<h3 class="mm__tit"><a href="{c["url"]}">{esc(c["titulo"])}</a></h3><div class="mm__rej">{piezas}</div>{comparte}'
            f'<p class="mm__mas"><a href="{c["url"]}">{c["mas"]} →</a>'
            + (f' <a href="{url_inf}">Infografía interactiva →</a>' if inter else "") + '</p></section>')


def cargar_piezas():
    """Piezas multimedia independientes (explicadores), en multimedia/piezas.json."""
    p = RAIZ / "multimedia" / "piezas.json"
    if not p.is_file():
        return []
    return [x for x in json.loads(p.read_text(encoding="utf-8")).get("piezas", []) if x.get("id")]


def url_pieza(p, absoluta=False):
    return (f"{SITIO}/" if absoluta else "") + f"m/{p['id']}.html"


def resolver_enlace(url):
    if url.startswith("columna:"):
        slug = url.split(":", 1)[1]
        c = next((c for c in COLUMNAS if c["slug"] == slug), None)
        return url_columna(c) if c else "columna.html"
    return url


def piezas_multimedia(noticias):
    """Todas las piezas (de noticias y explicadores), de la más reciente a la más antigua.
    Cada una: tipo (video/infografia), archivo, poster, duracion, alt, titulo, seccion, fecha, url (página de destino)."""
    res = []
    for p in cargar_piezas():
        for tipo in ("video", "infografia"):
            x = p.get(tipo) or {}
            if x.get("archivo") and (RAIZ / x["archivo"]).is_file():
                res.append({"tipo": tipo, **x, "titulo": p["titulo"], "seccion": p["seccion"], "fecha": p["fecha"],
                            "url": url_pieza(p), "entradilla": p.get("entradilla", ""), "grupo": p["id"],
                            "descripcion": p.get("descripcion", ""), "programa": es_programa(p)})
    for n in noticias:
        mm = n.get("multimedia") or {}
        for tipo in ("video", "infografia"):
            x = mm.get(tipo) or {}
            if x.get("archivo") and (RAIZ / x["archivo"]).is_file():
                res.append({"tipo": tipo, **x, "titulo": n["titular"], "seccion": n["seccion"], "fecha": n["fecha"],
                            "url": url_noticia(n), "entradilla": n.get("entradilla", ""), "grupo": n["id"]})
    return sorted(res, key=lambda x: x["fecha"], reverse=True)  # orden estable: explicadores antes que noticias del mismo día


def html_video(v):
    poster = f' poster="{esc(v["poster"])}"' if v.get("poster") else ""
    return (f'<figure class="mm__video"><video controls playsinline preload="none"{poster} aria-label="{esc(v.get("titulo") or "Video")}">'
            f'<source src="{esc(v["archivo"])}" type="video/mp4"></video></figure>')


def boton_enviar(p, clase):
    """Botón que envía el archivo de video (no solo el enlace) a WhatsApp, Instagram, etc. desde el celular."""
    if p.get("tipo") not in ("video", "infografia"):
        return ""
    texto = "Enviar el video" if p["tipo"] == "video" else "Enviar la infografía"
    return (f'<button type="button" class="{clase}" data-enviar-video data-src="{esc(p["archivo"])}" '
            f'data-titulo="{esc(p["titulo"])}" data-url="{esc(p["url"])}" hidden>{texto}</button>')


def tarjeta_mmz(p, grande=False):
    """Tarjeta vertical tipo «reel». Al tocarla se abre el reproductor (o la infografía) encima de la página."""
    img = p.get("poster") if p["tipo"] == "video" else p["archivo"]
    dur = f'<span class="mmz__dur">{esc(p["duracion"])}</span>' if p.get("duracion") else ""
    icono = '<span class="mmz__play" aria-hidden="true"></span>' if p["tipo"] == "video" else '<span class="mmz__lupa" aria-hidden="true">+</span>'
    datos = (f'data-mmz-ver data-tipo="{p["tipo"]}" data-src="{esc(p["archivo"])}" data-poster="{esc(p.get("poster") or "")}" '
             f'data-titulo="{esc(p["titulo"])}" data-url="{esc(p["url"])}" data-desc="{esc(p.get("entradilla") or "")}"')
    return (f'<article class="mmz__card mmz__card--{p["tipo"]}{" mmz__card--grande" if grande else ""}">'
            f'<a class="mmz__media" href="{esc(p["url"])}" {datos} aria-label="{"Ver video" if p["tipo"] == "video" else "Ver infografía"}: {esc(p["titulo"])}">'
            f'<img src="{esc(img or "")}" alt="{esc(p.get("alt") or p["titulo"])}" loading="lazy">{icono}{dur}</a>'
            f'<div class="mmz__info"><span class="mmz__sec">{esc(p["seccion"])} · {int(p["fecha"][8:10])}/{p["fecha"][5:7]}</span>'
            f'<h3><a href="{esc(p["url"])}">{esc(p["titulo"])}</a></h3>'
            f'<a class="mmz__desc" href="{esc(p["archivo"])}" download>↓ Descargar</a></div></article>')


def pagina_multimedia():
    piezas = [p for p in piezas_multimedia(cargar_noticias()) if p["tipo"] == "video" and not p.get("programa")]
    videos = piezas
    dest = videos[0] if videos else None
    heroe = ""
    if dest:
        es_pieza = dest["url"].startswith("m/")
        heroe = f"""<div class="mmz__dest">
   <div class="mmz__marco">{html_video(dest) if dest["tipo"] == "video" else f'<img src="{esc(dest["archivo"])}" alt="{esc(dest.get("alt") or dest["titulo"])}">'}</div>
   <div class="mmz__dest-txt">
    <span class="mmz__kick">● Estreno · {esc(dest["seccion"])}</span>
    <h2><a href="{esc(dest["url"])}">{esc(dest["titulo"])}</a></h2>
    <p>{esc(dest.get("entradilla") or "")}</p>
    <div class="mmz__btns"><a class="mmz__btn mmz__btn--si" href="{esc(dest["url"])}">{"Ver la pieza y sus fuentes" if es_pieza else "Leer la nota"}</a><a class="mmz__btn" href="{esc(dest["archivo"])}" download>↓ Descargar</a>{boton_enviar(dest, "mmz__btn")}</div>
    <div class="compartir compartir--oscuro" data-compartir-url="{esc(dest["url"])}" data-titulo="{esc(dest["titulo"])}" data-desc="{esc(dest.get("entradilla") or "")}"{f' data-video="{esc(dest["archivo"])}"' if dest["tipo"] == "video" else ""}></div>
   </div>
  </div>"""
    fila_v = "".join(tarjeta_mmz(p) for p in videos)
    filas = ""
    eps = episodios_hype()
    if eps:  # el Hype-ómetro en video va primero, en su propia fila horizontal
        temas = {t["id"]: t for t in cargar_hype()["temas"]}
        filas += (f'<section class="mmz__fila mmz__fila--prog"><div class="mmz__fila-cab"><h2>⚡ Hype-ómetro en video</h2>'
                  f'<span>{len(eps)} episodio{"s" if len(eps) != 1 else ""} · formato horizontal</span></div>'
                  f'<div class="mmz__carril mmz__carril--prog">{"".join(tarjeta_episodio(e, temas) for e in eps)}</div></section>')
    if fila_v:
        filas += f'<section class="mmz__fila"><div class="mmz__fila-cab"><h2>Videos</h2><span>{len(videos)} piezas · formato vertical</span></div><div class="mmz__carril">{fila_v}</div></section>'
    filas += ('<a class="mmz__ainf" href="infografias.html"><span class="mmz__kick">Sección aparte</span>'
              '<b>¿Prefieres leer? Mira nuestras infografías →</b></a>')
    vacio = '' if piezas else '<p class="mmz__vacio">Muy pronto, nuestros primeros videos.</p>'
    return (cabeza("Videos — Tecnocríticos",
                   "Videos verticales de Tecnocríticos para entender en un minuto la tecnología: explicadores y comparativas con datos verificados.",
                   ruta="multimedia.html")
            + cabecera("multimedia")
            + f"""<main class="mmz">
 <section class="mmz__heroe"><div class="w">
  <div class="mmz__cab"><span class="mmz__kick">Videos · Tecnocríticos</span>
   <h1>Explicado en <em>video</em></h1>
   <p>La tecnología en un minuto: videos verticales con datos verificados y fuentes. Míralos aquí, descárgalos y compártelos citando a Tecnocríticos.</p>
   <a class="mmz__yt" href="{YOUTUBE}" target="_blank" rel="noopener"><span aria-hidden="true">▶</span> Síguenos en YouTube · @tecnocriticos</a></div>
  {heroe}
 </div></section>
 <div class="mmz__cuerpo"><div class="w">{filas}{vacio}</div></div>
</main>
<dialog class="mmz__modal" data-mmz-modal aria-label="Reproductor">
 <button class="mmz__cerrar" type="button" data-mmz-cerrar aria-label="Cerrar">×</button>
 <div class="mmz__modal-media" data-mmz-media></div>
 <div class="mmz__modal-txt"><h3 data-mmz-titulo></h3><p data-mmz-desc></p>
  <div class="mmz__btns"><a class="mmz__btn mmz__btn--si" data-mmz-url href="#">Ver la pieza</a><a class="mmz__btn" data-mmz-bajar href="#" download>↓ Descargar</a><button type="button" class="mmz__btn" data-enviar-video data-mmz-enviar hidden>Enviar el video</button></div>
  <div class="compartir compartir--oscuro" data-mmz-compartir></div></div>
</dialog>
{boletin()}
""" + pie())


# ---------------------------------------------------------------- Hype-ómetro en video (el programa, 16:9)
def es_programa(p):
    """Episodio del Hype-ómetro en video: horizontal (16:9), con el director a cámara. No va con los videos verticales."""
    return p.get("formato") == "programa"


def episodios_hype():
    """Episodios publicados (con su video en media/), del más reciente al más antiguo."""
    return [p for p in cargar_piezas() if es_programa(p) and (p.get("video") or {}).get("archivo")
            and (RAIZ / p["video"]["archivo"]).is_file()]


def mmss(t):
    return f"{int(t) // 60}:{int(t) % 60:02d}"


def medidor_hype(n):
    """Medidor semicircular de 0 a 10 con aguja (la nota de realidad)."""
    import math
    largo = math.pi * 120
    marcas = ""
    for i in range(11):
        a = math.pi * (1 - i / 10)
        r1 = 100 if i % 5 == 0 else 106
        marcas += (f'<line x1="{150 + r1 * math.cos(a):.1f}" y1="{150 - r1 * math.sin(a):.1f}" '
                   f'x2="{150 + 112 * math.cos(a):.1f}" y2="{150 - 112 * math.sin(a):.1f}"/>')
    return (f'<svg class="hyv-med" viewBox="0 0 300 170" role="img" aria-label="Nota de realidad: {nota(n)} de 10">'
            f'<path class="hyv-med__fondo" d="M30 150 A120 120 0 0 1 270 150"/>'
            f'<path class="hyv-med__valor" d="M30 150 A120 120 0 0 1 270 150" style="--l:{largo:.1f};--v:{largo * n / 10:.1f}"/>'
            f'<g class="hyv-med__marcas">{marcas}</g>'
            f'<text x="30" y="168">0</text><text x="150" y="22">5</text><text x="270" y="168">10</text>'
            f'<g class="hyv-med__aguja" style="--a:{-90 + 18 * n:.1f}deg"><path d="M146 150 L150 62 L154 150 Z"/><circle cx="150" cy="150" r="9"/></g></svg>')


def tarjeta_episodio(p, temas, clase="hyv-ep"):
    """Tarjeta horizontal de un episodio (portada 16:9, duración, número y nota)."""
    v = p["video"]
    t = temas.get(p.get("hype"))
    nt = f'<span class="{clase}__nota"><b>{nota(t["nota"])}</b>/10</span>' if t else ""
    return (f'<a class="{clase}" href="{url_pieza(p)}"><span class="{clase}__img"><img src="{esc(v["poster"])}" alt="{esc(p["titulo"])}" loading="lazy">'
            f'<span class="{clase}__play" aria-hidden="true"></span><span class="{clase}__dur">{esc(v.get("duracion", ""))}</span></span>'
            f'<span class="{clase}__txt"><span class="{clase}__num">Episodio {p.get("episodio", "")} · {fecha_larga(p["fecha"])}</span>'
            f'<b>{esc(p["titulo"])}</b>{nt}</span></a>')


def banda_programa(clase_extra=""):
    """Franja oscura «Hype-ómetro en video» con los episodios (para hype.html)."""
    eps = episodios_hype()
    if not eps:
        return ""
    temas = {t["id"]: t for t in cargar_hype()["temas"]}
    tarjetas = "".join(tarjeta_episodio(p, temas) for p in eps)
    n = len(eps)
    return f"""<section class="hyv-banda{clase_extra}" id="en-video"><div class="w">
  <div class="hyv-banda__cab"><span class="hyv-pill"><i></i>Hype-ómetro en video</span>
   <h2>Lo medimos <em>frente a la cámara</em></h2>
   <p>Un tema por episodio: la promesa, lo que de verdad hay, las cinco preguntas y la nota de realidad, con el director de Tecnocríticos en nuestro estudio.</p>
   <span class="hyv-banda__n">{n} episodio{"s" if n != 1 else ""} · formato horizontal</span></div>
  <div class="hyv-banda__eps">{tarjetas}</div>
 </div></section>"""


def pagina_episodio(p):
    """Página especial de un episodio del Hype-ómetro en video: m/<id>.html."""
    v = p["video"]
    datos_h = cargar_hype()
    temas = datos_h["temas"]
    t = next((x for x in temas if x["id"] == p.get("hype")), None)
    crit = datos_h["criterios"]
    dur = v.get("segundos") or 0
    caps = p.get("capitulos") or []
    noticias = {n["id"]: n for n in cargar_noticias()}
    url = url_pieza(p)

    # Línea de tiempo (escritorio) y lista de capítulos (celular)
    linea, lista = "", ""
    for i, c in enumerate(caps):
        fin = caps[i + 1]["t"] if i + 1 < len(caps) else dur
        linea += (f'<button type="button" class="hyv-seg" style="flex:{max(fin - c["t"], 1):.1f}" data-hyv-ir="{c["t"]}" data-hyv-cap>'
                  f'<i></i><span>{esc(c["titulo"])}</span><small>{mmss(c["t"])}</small></button>')
        lista += (f'<li><button type="button" data-hyv-ir="{c["t"]}" data-hyv-cap><i></i><small>{mmss(c["t"])}</small>'
                  f'<span>{esc(c["titulo"])}</span></button></li>')

    # Veredicto, promesa y las 5 preguntas (de hype/hype.json)
    veredicto = preguntas = ""
    if t:
        mom = p.get("momentos") or {}
        filas = ""
        for i, c in enumerate(crit, 1):
            pt, por_que = t["puntos"][c[0]]
            ir = (f'<button type="button" class="hyv-q__ir" data-hyv-ir="{mom[c[0]]}">▶ Verlo en el video · {mmss(mom[c[0]])}</button>'
                  if c[0] in mom else "")
            filas += f"""<li class="hyv-q" style="--r:{round(pt * 10)}%">
    <span class="hyv-q__n">{i}</span>
    <div class="hyv-q__txt"><h3>{esc(c[1])}</h3><p>{esc(por_que)}</p>{ir}</div>
    <div class="hyv-q__pt"><b>{nota(pt)}</b><span>/10</span><span class="hyv-q__barra"><i></i></span></div></li>"""
        pr = t["promesa"]
        veredicto = f"""<section class="hyv-ver">
   <div class="hyv-ver__med">
    <span class="hyv-pill hyv-pill--osc"><i></i>Nota de realidad</span>
    {medidor_hype(t["nota"])}
    <div class="hyv-ver__nota"><b>{nota(t["nota"])}</b><span>/10</span></div>
    <p>{esc(t["veredicto"])}</p>
    <small>La promesa vale 10. Entre más baja la nota, más hype.</small>
   </div>
   <div class="hyv-ver__dos">
    <div class="hyv-caja hyv-caja--pro"><h4>Lo que se prometió</h4><p>{esc(pr["texto"])}</p><small>{esc(pr["quien"])} · {esc(pr["fecha"])}</small></div>
    <div class="hyv-caja"><h4>Lo que hay</h4><p>{esc(t["realidad"])}</p></div>
   </div>
  </section>"""
        preguntas = f"""<section class="hyv-preg"><div class="hyv-tit"><span class="hyx-kick">La calificación</span><h2>Las 5 preguntas del Hype-ómetro</h2>
   <p>Cada una se califica de 0 a 10 y la nota de realidad es el promedio. Escala orientativa de Tecnocríticos.</p></div>
   <ol class="hyv-qs">{filas}</ol>
   <div class="hyv-suma"><span>Promedio de las 5</span><b>{" + ".join(nota(t["puntos"][c[0]][0]) for c in crit)} = {nota(sum(t["puntos"][c[0]][0] for c in crit))} ÷ 5 = {nota(t["nota"])}</b>
    {f'<button type="button" class="hyv-q__ir" data-hyv-ir="{(p.get("momentos") or {})["nota"]}">▶ Oír el veredicto · {mmss((p.get("momentos") or {})["nota"])}</button>' if (p.get("momentos") or {}).get("nota") else ""}</div>
  </section>"""

    mirada = (f'<section class="hyv-mirada"><span class="hyv-pill"><i></i>La mirada crítica</span><p>{esc(p["mirada"])}</p></section>'
              if p.get("mirada") else "")
    trans = "".join(f'<div class="hyv-tr__b"><button type="button" class="hyv-tr__t" data-hyv-ir="{b["t"]}">{mmss(b["t"])}</button>'
                    f'<div><h3>{esc(b["titulo"])}</h3><p>{esc(b["texto"])}</p></div></div>' for b in p.get("transcripcion", []))
    transcripcion = (f'<section class="hyv-tr"><details><summary><span class="hyx-kick">Transcripción</span>'
                     f'<b>Lee todo lo que se dice en el video</b><i aria-hidden="true">+</i></summary>{trans}</details></section>') if trans else ""
    rel = []
    if t:
        rel += [f'<li><a href="{url_noticia(noticias[i])}"><span>Noticia</span>{esc(noticias[i]["titular"])}</a></li>' for i in t["noticias"] if i in noticias]
        rel.append(f'<li><a href="hype.html#{t["id"]}"><span>Ficha</span>{esc(t["tema"])} en el Hype-ómetro</a></li>')
    relacion = f'<section class="hyv-rel"><h2>Para seguir</h2><ul>{"".join(rel)}</ul></section>' if rel else ""
    fuentes = "".join(f'<li><a href="{esc(f["url"])}" target="_blank" rel="noopener">{esc(f.get("nombre") or f["url"])}</a></li>' for f in p.get("fuentes", []))
    ranking = "".join(f"""<a class="hyx-rk{' hyv-aqui' if x is t else ''}" href="hype.html#{x['id']}" style="--r:{x['pct']}%"><span class="hyx-rk__n">{i}</span><span class="hyx-rk__t">{esc(x['tema'])}</span>
   <span class="hyx-rk__b"><i></i></span><b>{nota(x['nota'])}/10</b></a>""" for i, x in enumerate(temas, 1))
    otros = [e for e in episodios_hype() if e["id"] != p["id"]]
    mas_eps = (f'<div class="hyv-banda__eps hyv-otros">{"".join(tarjeta_episodio(e, {x["id"]: x for x in temas}) for e in otros)}</div>' if otros else "")

    datos = {"@type": "VideoObject", "name": p["titulo"], "description": p.get("descripcion") or p.get("entradilla", ""),
             "uploadDate": fecha_video(p), "duration": f"PT{dur // 60}M{dur % 60}S",
             "thumbnailUrl": [f"{SITIO}/{v['poster']}"], "contentUrl": f"{SITIO}/{v['archivo']}", "inLanguage": "es-CO",
             "width": v.get("ancho", 1920), "height": v.get("alto", 1080),
             "hasPart": [{"@type": "Clip", "name": c["titulo"], "startOffset": int(c["t"]),
                          "endOffset": int(caps[i + 1]["t"]) if i + 1 < len(caps) else dur, "url": f"{SITIO}/{url}#t={int(c['t'])}"}
                         for i, c in enumerate(caps)],
             "publisher": {k: x for k, x in ORGANIZACION.items() if k in ("@type", "@id", "name", "url", "logo")}}
    imagen = (v["poster"], 1600, 900, esc(p["titulo"]))
    og_video = (f'\n  <meta property="og:video" content="{SITIO}/{v["archivo"]}">'
                f'\n  <meta property="og:video:secure_url" content="{SITIO}/{v["archivo"]}">'
                f'\n  <meta property="og:video:type" content="video/mp4">'
                f'\n  <meta property="og:video:width" content="{v.get("ancho", 1920)}">\n  <meta property="og:video:height" content="{v.get("alto", 1080)}">')
    titulo_pag = f"Hype-ómetro #{p.get('episodio', '')}: {p['titulo']}"
    return (cabeza(f"{titulo_pag} — Tecnocríticos", p.get("entradilla", ""), "video.other", url, titulo_pag,
                   imagen=imagen, jsonld=datos, base=True, extra=og_video)
            + cabecera("hype")
            + f"""<main class="hyv">
 <section class="hyv-escena"><div class="w">
  <nav class="miga" aria-label="Ruta"><a href="index.html">Hoy</a> / <a href="hype.html">Hype-ómetro</a> / <a href="hype.html#en-video">En video</a></nav>
  <div class="hyv-meta"><span class="hyv-pill"><i></i>Hype-ómetro en video</span><span>Episodio {p.get('episodio', '')}</span><span>{fecha_larga(p['fecha'])}</span><span>{esc(v.get('duracion', ''))}</span></div>
  <h1>{esc(p['titulo'])}</h1>
  <p class="hyv-entra">{esc(p.get('entradilla', ''))}</p>
  <div class="hyv-pantalla"><video data-hyv-video controls playsinline preload="metadata" poster="{esc(v['poster'])}" aria-label="{esc(titulo_pag)}">
   <source src="{esc(v['archivo'])}" type="video/mp4"></video></div>
  <div class="hyv-linea" data-hyv-caps aria-label="Capítulos">{linea}</div>
  <details class="hyv-caps" data-hyv-caps><summary>Capítulos <span>{len(caps)}</span></summary><ol>{lista}</ol></details>
  <div class="hyv-acc">
   <a class="mmz__btn mmz__btn--si" href="{esc(v['archivo'])}" download>↓ Descargar el video</a>{boton_enviar({"tipo": "video", "archivo": v["archivo"], "titulo": p["titulo"], "url": url}, "mmz__btn")}
   <a class="mmz__btn" href="{YOUTUBE}" target="_blank" rel="noopener">▶ YouTube · @tecnocriticos</a>
  </div>
  <div class="compartir compartir--oscuro" data-compartir data-video="{esc(v['archivo'])}"></div>
 </div></section>
 <div class="w hyv-cuerpo">
  {veredicto}
  {preguntas}
  {mirada}
  {transcripcion}
  {relacion}
  <section class="hyv-fuentes"><h2>Fuentes</h2><ul>{fuentes}</ul></section>
  <section class="hyv-rk"><div class="hyv-tit"><span class="hyx-kick">El ranking</span><h2>Dónde queda frente a las otras promesas</h2>
   <p>De más a menos hype. La barra verde es la nota de realidad.</p></div>{ranking}
   <a class="hype__mas" href="hype.html">Ver todas las fichas y el método →</a></section>
  {mas_eps}
 </div>
</main>
{boletin()}
""" + pie())


def pagina_pieza(p):
    """Página propia de un explicador: m/<id>.html (para buscadores y para compartir)."""
    if es_programa(p):
        return pagina_episodio(p)
    v = p.get("video") or {}
    ig = p.get("infografia") or {}
    # Texto largo opcional: lista de párrafos; los que empiezan con «## » son subtítulos.
    cuerpo = "".join(f"<h2>{esc(t[3:])}</h2>" if t.startswith("## ") else f"<p>{esc(t)}</p>"
                     for t in (p.get("texto") or [p.get("descripcion", "")]))
    inter = interactiva_de(url_pieza(p))
    if inter:
        infografia = (f'<figure class="mmx__info"><a href="{url_infografia(inter)}">'
                      f'<img src="{esc(ig["archivo"])}" alt="{esc(ig.get("alt") or p["titulo"])}" ></a>'
                      f'<figcaption>Infografía: {esc(p["titulo"])}. <a href="{url_infografia(inter)}"><b>Ábrela en su versión interactiva y animada →</b></a></figcaption></figure>') if ig.get("archivo") else ""
    else:
        infografia = (f'<figure class="mmx__info"><a href="{esc(ig["archivo"])}" target="_blank" rel="noopener">'
                      f'<img src="{esc(ig["archivo"])}" alt="{esc(ig.get("alt") or p["titulo"])}" ></a>'
                      f'<figcaption>Infografía: {esc(p["titulo"])}. Toca la imagen para verla en tamaño completo.</figcaption></figure>') if ig.get("archivo") else ""
    fuentes = "".join(f'<li><a href="{esc(f["url"])}" target="_blank" rel="noopener">{esc(f.get("nombre") or f["url"])}</a></li>' for f in p.get("fuentes", []))
    rel = p.get("relacionada")
    relacionada = f'<p class="mmx__rel">Relacionado: <a href="{resolver_enlace(rel["url"])}">{esc(rel["titulo"])}</a></p>' if rel else ""
    datos = {"@type": "VideoObject", "name": p["titulo"], "description": p.get("entradilla", ""), "uploadDate": fecha_video(p),
             "thumbnailUrl": [f"{SITIO}/{v.get('poster', '')}"], "contentUrl": f"{SITIO}/{v.get('archivo', '')}", "inLanguage": "es-CO",
             "publisher": {k: x for k, x in ORGANIZACION.items() if k in ("@type", "@id", "name", "url", "logo")}}
    imagen = (v["poster"], 720, 1280, esc(p["titulo"])) if v.get("poster") else None
    og_video = (f'\n  <meta property="og:video" content="{SITIO}/{v["archivo"]}">'
                f'\n  <meta property="og:video:secure_url" content="{SITIO}/{v["archivo"]}">'
                f'\n  <meta property="og:video:type" content="video/mp4">'
                f'\n  <meta property="og:video:width" content="1080">\n  <meta property="og:video:height" content="1920">') if v.get("archivo") else ""
    return (cabeza(f"{p['titulo']} — Videos · Tecnocríticos", p.get("entradilla", ""), "video.other", url_pieza(p), p["titulo"],
                   imagen=imagen, jsonld=datos, base=True, extra=og_video)
            + cabecera("multimedia")
            + f"""<main class="w grid">
 <div class="principal"><article class="art mm mmx__pieza">
  <nav class="miga" aria-label="Ruta"><a href="index.html">Hoy</a> / <a href="multimedia.html">Videos</a></nav>
  <span class="lab">Explicado · {esc(p['seccion'])}</span>
  <h1>{esc(p['titulo'])}</h1>
  <p class="entradilla">{esc(p.get('entradilla', ''))}</p>
  <div class="compartir compartir--arriba" data-compartir{f' data-video="{esc(v["archivo"])}"' if v.get("archivo") else ""}></div>
  <div class="mmx__solo">{html_video({**v, "titulo": p["titulo"]}) if v.get("archivo") else ""}</div>
  <div class="mmx__btns">{f'<a class="mmx__btn" href="{esc(v["archivo"])}" download>↓ Descargar video</a>' if v.get("archivo") else ""}{boton_enviar({"tipo": "video", "archivo": v["archivo"], "titulo": p["titulo"], "url": url_pieza(p)}, "mmx__btn mmx__btn--principal") if v.get("archivo") else ""}{f'<a class="mmx__btn" href="{esc(ig["archivo"])}" download>↓ Descargar infografía</a>' if ig.get("archivo") else ""}<a class="mmx__btn" href="multimedia.html">Más videos</a></div>
  {infografia}<div class="cuerpo">{cuerpo}</div>
  {relacionada}
  <div class="fuentes"><span class="lab" style="color:var(--gris)">Fuentes</span><ul>{fuentes}</ul></div>
  <div class="compartir" data-compartir{f' data-video="{esc(v["archivo"])}"' if v.get("archivo") else ""}></div>
 </article></div>
 <aside class="rail">{bloque_minuto()}{bloque_columna()}{bloque_explora()}</aside>
</main>
{boletin()}
""" + pie())


# ---------------------------------------------------------------- Infografías
MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]


def fecha_larga(f):
    return f"{int(f[8:10])} de {MESES[int(f[5:7]) - 1]} de {f[:4]}"


def cargar_infografias():
    """Infografías propias, sin video: infografias/infografias.json."""
    p = RAIZ / "infografias" / "infografias.json"
    if not p.is_file():
        return []
    return [x for x in json.loads(p.read_text(encoding="utf-8")).get("infografias", [])
            if x.get("id") and (RAIZ / x.get("archivo", "")).is_file()]


def url_infografia(i, absoluta=False):
    return (f"{SITIO}/" if absoluta else "") + f"i/{i['id']}.html"


def todas_infografias(noticias):
    """Infografías propias y las que acompañan un video o una noticia, de la más reciente a la más antigua."""
    res = [{**i, "url": url_infografia(i), "origen": ""} for i in cargar_infografias()]
    for p in cargar_piezas():
        ig = p.get("infografia") or {}
        if ig.get("archivo") and (RAIZ / ig["archivo"]).is_file():
            res.append({**ig, "id": p["id"], "titulo": p["titulo"], "seccion": p["seccion"], "fecha": p["fecha"],
                        "entradilla": p.get("entradilla", ""), "url": url_pieza(p), "origen": "Con video"})
    for n in noticias:
        ig = (n.get("multimedia") or {}).get("infografia") or {}
        if ig.get("archivo") and (RAIZ / ig["archivo"]).is_file():
            res.append({**ig, "id": n["id"], "titulo": n["titular"], "seccion": n["seccion"], "fecha": n["fecha"],
                        "entradilla": n.get("entradilla", ""), "url": url_noticia(n), "origen": "De una noticia"})
    return sorted(res, key=lambda x: x["fecha"], reverse=True)  # orden estable: las propias primero


def tarjeta_inf(i):
    origen = f'<span class="inf__origen">{esc(i["origen"])}</span>' if i.get("origen") else ""
    return (f'<article class="inf__card" data-seccion="{esc(i["seccion"])}">'
            f'<a class="inf__media" href="{esc(i["url"])}" aria-label="Ver la infografía: {esc(i["titulo"])}">'
            f'<img src="{esc(i["archivo"])}" alt="{esc(i.get("alt") or i["titulo"])}" loading="lazy">{origen}</a>'
            f'<span class="inf__sec">{esc(i["seccion"])} · {int(i["fecha"][8:10])}/{i["fecha"][5:7]}</span>'
            f'<h3><a href="{esc(i["url"])}">{esc(i["titulo"])}</a></h3></article>')


def pagina_infografias():
    infos = todas_infografias(cargar_noticias())
    dest = infos[0] if infos else None
    heroe = ""
    if dest:
        ver = "Ver la infografía" if not dest["origen"] else ("Ver la pieza con video" if dest["origen"] == "Con video" else "Leer la noticia")
        heroe = f"""<div class="inf__dest">
   <a class="inf__hoja" href="{esc(dest["url"])}"><img src="{esc(dest["archivo"])}" alt="{esc(dest.get("alt") or dest["titulo"])}"><span>Ver completa ↓</span></a>
   <div class="inf__dest-txt">
    <span class="inf__kick">● La más reciente · {esc(dest["seccion"])}</span>
    <h2><a href="{esc(dest["url"])}">{esc(dest["titulo"])}</a></h2>
    <p>{esc(dest.get("entradilla") or "")}</p>
    <p class="inf__fecha">{fecha_larga(dest["fecha"])}</p>
    <div class="mmx__btns"><a class="mmx__btn mmx__btn--principal" href="{esc(dest["url"])}">{ver}</a><a class="mmx__btn" href="{esc(dest["archivo"])}" download>↓ Descargar</a>{boton_enviar({**dest, "tipo": "infografia"}, "mmx__btn")}</div>
    <div class="compartir" data-compartir-url="{esc(dest["url"])}" data-titulo="{esc(dest["titulo"])}" data-desc="{esc(dest.get("entradilla") or "")}"></div>
   </div>
  </div>"""
    secciones = list(dict.fromkeys(i["seccion"] for i in infos))
    filtros = ""
    if len(secciones) > 1:
        filtros = ('<div class="filtros" data-inf-filtros><button type="button" aria-pressed="true" data-seccion="">Todas</button>'
                   + "".join(f'<button type="button" aria-pressed="false" data-seccion="{esc(s)}">{esc(s)}</button>' for s in secciones) + "</div>")
    rejilla = (f'<section class="inf__archivo"><div class="inf__archivo-cab"><h2>Todas las infografías</h2>'
               f'<span>{len(infos)} {"infografía" if len(infos) == 1 else "infografías"}</span></div>{filtros}'
               f'<div class="inf__rej">{"".join(tarjeta_inf(i) for i in infos)}</div></section>') if infos else \
        '<p class="inf__vacio">Muy pronto, nuestra primera infografía.</p>'
    return (cabeza("Infografías — Tecnocríticos",
                   "Infografías de Tecnocríticos: la tecnología explicada con datos verificados, comparativas y fuentes, para entender de un vistazo y compartir.",
                   ruta="infografias.html")
            + cabecera("infografias")
            + f"""<main class="inf">
 <section class="inf__heroe"><div class="w">
  <div class="inf__cab"><span class="inf__kick">Infografías · Tecnocríticos</span>
   <h1>Datos que se entienden <em>de un vistazo</em></h1>
   <p>Comparativas, cifras y explicaciones en una sola imagen, con datos verificados y sus fuentes. Descárgalas y compártelas citando a Tecnocríticos.</p></div>
  {heroe}
 </div></section>
 <div class="w inf__cuerpo">{rejilla}
  <a class="inf__avid" href="multimedia.html"><span>▶</span> ¿Prefieres verlo en video? Mira nuestros videos de un minuto →</a>
 </div>
</main>
{boletin()}
""" + pie())


def pagina_infografia(i):
    """Página propia de una infografía sin video: i/<id>.html."""
    cuerpo = "".join(f"<h2>{esc(t[3:])}</h2>" if t.startswith("## ") else f"<p>{esc(t)}</p>" for t in (i.get("texto") or []))
    fuentes = "".join(f'<li><a href="{esc(f["url"])}" target="_blank" rel="noopener">{esc(f.get("nombre") or f["url"])}</a></li>' for f in i.get("fuentes", []))
    rel = i.get("relacionada")
    relacionada = f'<p class="mmx__rel">Relacionado: <a href="{resolver_enlace(rel["url"])}">{esc(rel["titulo"])}</a></p>' if rel else ""
    ancho, alto = i.get("ancho", 1080), i.get("alto", 1560)
    datos = {"@type": "ImageObject", "name": i["titulo"], "description": i.get("entradilla", ""), "datePublished": i["fecha"],
             "contentUrl": f"{SITIO}/{i['archivo']}", "url": url_infografia(i, True), "width": ancho, "height": alto, "inLanguage": "es-CO",
             "creditText": "Tecnocríticos", "copyrightNotice": "Tecnocríticos",
             "license": f"{SITIO}/quienes-somos.html", "acquireLicensePage": f"{SITIO}/quienes-somos.html",
             "creator": {"@type": "Organization", "@id": ORGANIZACION["@id"], "name": ORGANIZACION["name"], "url": ORGANIZACION["url"]},
             "publisher": {k: x for k, x in ORGANIZACION.items() if k in ("@type", "@id", "name", "url", "logo")}}
    inter = i.get("interactiva") or {}
    app = ""
    if inter.get("html") and (RAIZ / inter["html"]).is_file():
        def v(r):
            return hashlib.sha256((RAIZ / r).read_bytes()).hexdigest()[:10]
        app = ("".join(f'<link rel="stylesheet" href="{r}?v={v(r)}">' for r in inter.get("css", []))
               + (RAIZ / inter["html"]).read_text(encoding="utf-8")
               + "".join(f'<script src="{r}?v={v(r)}" defer></script>' for r in inter.get("js", [])))
    social = i.get("social") or {}
    imagen = (social["archivo"], 1200, 630, esc(i["titulo"])) if social.get("archivo") else (i["archivo"], ancho, alto, esc(i["titulo"]))
    return (cabeza(f"{i['titulo']} — Infografías · Tecnocríticos", esc(i.get("entradilla", "")), "article", url_infografia(i), esc(i["titulo"]),
                   imagen=imagen, jsonld=datos, base=True)
            + cabecera("infografias")
            + (f"""<main class="w inf__ancha">
 <article class="art inf__pagina">""" if app else """<main class="w grid">
 <div class="principal"><article class="art inf__pagina">""")
            + f"""
  {'<div class="inf__cabeza"><div>' if app else ''}
  <nav class="miga" aria-label="Ruta"><a href="index.html">Hoy</a> / <a href="infografias.html">Infografías</a></nav>
  <span class="lab">Infografía · {esc(i['seccion'])}</span>
  <h1>{esc(i['titulo'])}</h1>
  <p class="entradilla">{esc(i.get('entradilla', ''))}</p>
  <p class="inf__fecha">{fecha_larga(i["fecha"])}</p>
  {f"""</div><aside class="inf__lado"><span class="inf__lado-t">Compártela</span><div class="compartir compartir--lado" data-compartir></div>
   <a class="mmx__btn mmx__btn--principal" href="{esc(i["archivo"])}" download>↓ Descargar la imagen</a></aside></div>""" if app else '<div class="compartir compartir--arriba" data-compartir></div>'}
  {app}{'<h2 class="inf__vimg">La versión en imagen, para descargar y compartir</h2>' if app else ""}
  <figure class="inf__grande{' inf__grande--chica' if app else ''}"><a href="{esc(i["archivo"])}" target="_blank" rel="noopener"><img src="{esc(i["archivo"])}" alt="{esc(i.get("alt") or i["titulo"])}" width="{ancho}" height="{alto}"></a>
   <figcaption>Toca la imagen para verla en tamaño completo.</figcaption></figure>
  <div class="mmx__btns"><a class="mmx__btn mmx__btn--principal" href="{esc(i["archivo"])}" download>↓ Descargar la infografía</a>{boton_enviar({"tipo": "infografia", "archivo": i["archivo"], "titulo": i["titulo"], "url": url_infografia(i)}, "mmx__btn")}<a class="mmx__btn" href="infografias.html">Más infografías</a></div>
  {f'<div class="cuerpo">{cuerpo}</div>' if cuerpo else ""}
  {relacionada}
  <div class="fuentes"><span class="lab" style="color:var(--gris)">Fuentes</span><ul>{fuentes}</ul></div>
  <div class="compartir" data-compartir></div>
 </article>""" + ("" if app else """</div>
 <aside class="rail">""" + bloque_minuto() + bloque_columna() + bloque_explora() + "</aside>") + f"""
</main>
{boletin()}
""" + pie())


def _texto_busqueda(*partes):
    out = []
    for p in partes:
        if isinstance(p, list):
            out.extend(str(x) for x in p)
        elif p:
            out.append(str(p))
    return " ".join(out)


def indice_archivo():
    """Todo lo publicado (noticias, infografías, videos y columnas), para el buscador de archivo.html.
    Campos cortos para que el archivo pese poco: t tipo, ti título, e entradilla, f fecha, s sección, u enlace, i imagen, x texto."""
    noticias = cargar_noticias()
    res = []
    for n in noticias:
        res.append({"t": "noticia", "ti": n["titular"], "e": n.get("entradilla", ""), "f": n["fecha"], "s": n["seccion"],
                    "u": url_noticia(n), "i": (n.get("imagen") or {}).get("archivo", ""),
                    "x": _texto_busqueda(n.get("lead"), n.get("cuerpo"), n.get("mirada"), n.get("titular_corto"),
                                         [f.get("nombre", "") for f in n.get("fuentes", [])])})
    for i in todas_infografias(noticias):
        if i.get("origen") == "De una noticia":
            continue  # ya está como noticia
        res.append({"t": "infografia", "ti": i["titulo"], "e": i.get("entradilla", ""), "f": i["fecha"], "s": i["seccion"],
                    "u": i["url"], "i": i.get("archivo", ""), "x": _texto_busqueda(i.get("alt"), i.get("texto"))})
    for v in piezas_multimedia(noticias):
        if v["tipo"] != "video" or not v["url"].startswith("m/"):
            continue
        res.append({"t": "video", "ti": v["titulo"], "e": v.get("entradilla", ""), "f": v["fecha"], "s": v["seccion"],
                    "u": v["url"], "i": v.get("poster", ""), "x": _texto_busqueda(v.get("alt"), v.get("descripcion"))})
    for c in COLUMNAS:
        res.append({"t": "columna", "ti": c["titulo"], "e": c.get("resumen", ""), "f": c["fecha"], "s": "La Columna",
                    "u": url_columna(c), "i": "", "x": ""})
    # Sin duplicar enlaces (un video y su infografía comparten página)
    vistos, unicos = set(), []
    for r in sorted(res, key=lambda r: r["f"], reverse=True):
        if r["u"] not in vistos:
            vistos.add(r["u"])
            unicos.append(r)
    return unicos


TIPOS_ARCHIVO = [("todo", "Todo"), ("noticia", "Noticias"), ("infografia", "Infografías"), ("video", "Videos"), ("columna", "Columnas")]


INDICE_JSON = ""


def pagina_archivo():
    global INDICE_JSON
    items = indice_archivo()
    INDICE_JSON = json.dumps(items, ensure_ascii=False, separators=(",", ":"))
    VERSION_ARCHIVO = hashlib.sha1(INDICE_JSON.encode("utf-8")).hexdigest()[:8]
    tipos = "".join(f'<button type="button" data-tipo="{k}" aria-pressed="{str(k == "todo").lower()}">{t}</button>' for k, t in TIPOS_ARCHIVO)
    secciones = '<option value="">Todas las secciones</option>' + "".join(f'<option>{s}</option>' for s, _ in SEC) + '<option>La Columna</option>'
    meses = sorted({r["f"][:7] for r in items}, reverse=True)
    opc_meses = '<option value="">Todas las fechas</option>' + "".join(
        f'<option value="{m}">{MESES[int(m[5:7]) - 1].capitalize()} de {m[:4]}</option>' for m in meses)
    nombre = {"noticia": "Noticia", "infografia": "Infografía", "video": "Video", "columna": "Columna"}
    estatico = "".join(f'<li><a href="{esc(r["u"])}">{esc(r["ti"])}</a> <span>{nombre[r["t"]]} · {fecha_larga(r["f"])}</span></li>' for r in items)
    return (cabeza("Archivo y buscador — Tecnocríticos",
                   "Busca todo lo que ha publicado Tecnocríticos: noticias, infografías, videos y columnas sobre tecnología en Colombia, IA y videojuegos.",
                   ruta="archivo.html")
            + cabecera("archivo")
            + f"""<section class="w titulo-pag arc-cab"><span class="lab">Archivo</span><h1>Todo lo que hemos publicado</h1>
  <p>Busca entre {len(items)} noticias, infografías, videos y columnas desde el primer día de Tecnocríticos.</p>
  <form class="arc-buscar" role="search" data-archivo-form>
   <label class="sr-only" for="arc-q">Buscar en el archivo</label>
   <svg aria-hidden="true" width="22" height="22" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M16 16l5.5 5.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>
   <input id="arc-q" name="q" type="search" placeholder="Busca un tema, una marca, una persona…" autocomplete="off" enterkeyhint="search">
   <button type="button" class="arc-limpiar" data-archivo-limpiar hidden aria-label="Borrar la búsqueda">×</button>
  </form>
  <div class="arc-filtros">
   <div class="filtros" role="group" aria-label="Tipo de contenido" data-archivo-tipos>{tipos}</div>
   <div class="arc-selects"><label class="sr-only" for="arc-sec">Sección</label><select id="arc-sec" data-archivo-sec>{secciones}</select>
    <label class="sr-only" for="arc-mes">Mes</label><select id="arc-mes" data-archivo-mes>{opc_meses}</select></div>
  </div></section>
<main class="w arc">
 <p class="arc-cuenta" aria-live="polite" data-archivo-cuenta></p>
 <div data-archivo data-indice="archivo.json?v={VERSION_ARCHIVO}"><ul class="arc-estatico">{estatico}</ul></div>
</main>
{boletin()}
""" + pie())


def portada():
    noticias = cargar_noticias()
    hoy = [n for n in noticias if noticias and n["fecha"] == noticias[0]["fecha"]]
    if hoy:
        p = hoy[0]
        hero = (f'<span class="lab">{esc(p["seccion"])}</span><h1><a href="{url_noticia(p)}">{esc(p["titular"])}</a></h1>'
                f'<p class="bl">{esc(p.get("entradilla"))}</p>')
        feed = "".join(item_estatico(n) for n in hoy[1:])
    else:
        hero, feed = '<p class="vacio">Cargando la edición de hoy…</p>', ""
    datos = [ORGANIZACION, {"@type": "WebSite", "@id": f"{SITIO}/#sitio", "name": NOMBRE, "url": f"{SITIO}/",
                            "inLanguage": "es-CO", "publisher": {"@id": f"{SITIO}/#organizacion"}}]
    return (cabeza("Tecnocríticos — La tecnología, sin fanatismo",
                   "Noticias y análisis crítico sobre tecnología en Colombia, inteligencia artificial, videojuegos y series.",
                   ruta="", jsonld=datos)
            + cabecera("hoy")
            + f"""<main class="w grid">
 <div class="principal">
  <article class="hero" data-hero>{hero}</article>
  {bloque_explicado(noticias)}
  <section class="feed"><h2>Lo que pasó <span class="meta" data-edicion></span></h2><div data-feed>{feed}</div></section>
 </div>
 <aside class="rail">{bloque_minuto()}{bloque_mesa()}{bloque_columna()}{bloque_hype()}{bloque_podcast()}{bloque_explora()}</aside>
</main>
<section class="w" data-mas hidden><div class="sech">Más noticias <span class="meta"><a href="noticias.html">Ver todas →</a></span></div><div class="mas4" data-mas-lista></div></section>
{manifiesto()}
{boletin()}
""" + pie())


def pagina_noticias():
    botones = '<button type="button" data-seccion="Todas" aria-pressed="true">Todas</button>' + "".join(
        f'<button type="button" data-seccion="{s}" aria-pressed="false">{s}</button>' for s, _ in SEC)
    lista = "".join(item_estatico(n) for n in cargar_noticias()) or '<p class="vacio">Cargando noticias…</p>'
    return (cabeza("Noticias — Tecnocríticos", "Noticias diarias de tecnología en Colombia, IA, videojuegos y series, con contexto y mirada crítica.",
                   ruta="noticias.html")
            + cabecera("noticias")
            + f"""<section class="w titulo-pag"><span class="lab">Edición diaria</span><h1>Noticias, sin fanatismo</h1>
  <p>Lo que pasó en tecnología en Colombia, inteligencia artificial, videojuegos y series. Cada nota cita sus fuentes y cierra con nuestra mirada crítica.</p>
  <div class="filtros" data-filtros role="group" aria-label="Filtrar por sección">{botones}</div>
  <a class="arc-aviso" href="archivo.html">🔎 ¿Buscas algo en particular o más antiguo? Busca en el archivo →</a></section>
<main class="w grid">
 <div class="principal"><div class="feed" data-noticias-archivo style="margin-top:0">{lista}</div></div>
 <aside class="rail">{bloque_minuto()}{bloque_mesa()}{bloque_columna()}{bloque_hype()}{bloque_podcast()}{bloque_explora()}</aside>
</main>
{boletin()}
""" + pie())


def pagina_noticia():
    return (cabeza("Noticia — Tecnocríticos", "Noticias de tecnología con contexto y mirada crítica.", "article", "noticia.html",
                   robots="noindex, follow")
            + cabecera()
            + f"""<main class="w grid">
 <div class="principal"><article class="art" data-noticia><p class="vacio">Cargando noticia…</p></article>
  <section class="feed art-cuerpo" data-relacionadas></section></div>
 <aside class="rail">{bloque_minuto()}{bloque_mesa()}{bloque_columna()}{bloque_hype()}{bloque_podcast()}{bloque_explora()}</aside>
</main>
{boletin()}
""" + pie())


# Tarjeta del autor al final de cada columna: retrato con marco verde interior y biografía.
TARJETA_AUTOR = """<section class="autor-tarjeta" aria-label="Sobre el autor">
 <figure class="autor-tarjeta__foto"><img src="img/autor/helmuhd-retrato.jpg" alt="Helmuhd Moreno, director de Tecnocríticos" width="560" height="700" loading="lazy"></figure>
 <div class="autor-tarjeta__texto"><span class="autor-tarjeta__lab">✦ Sobre el autor</span><h3>Helmuhd Moreno</h3><span class="autor-tarjeta__usuario">Director de Tecnocríticos</span>
 <p>Comunicador social y MBA, consultor en comunicación estratégica, transformación digital e inteligencia artificial aplicada.</p></div>
</section>"""


def pagina_columna(col=None):
    col = col or COLUMNA
    ruta = url_columna(col)
    cuerpo = (RAIZ / "herramientas" / "columnas" / f"{col['slug']}.html").read_text(encoding="utf-8")
    archivo = "".join(f'<li><span>{c["semana"]}</span><a href="{url_columna(c)}"><b>{c["titulo"]}</b></a></li>' for c in COLUMNAS)
    datos = {"@type": "OpinionNewsArticle", "headline": col["titulo"], "description": col["resumen"],
             "url": f"{SITIO}/{ruta}", "mainEntityOfPage": f"{SITIO}/{ruta}", "inLanguage": "es-CO",
             "datePublished": col["fecha"], "dateModified": col["fecha"], "image": [f"{SITIO}/img/compartir.png"],
             "author": {"@type": "Person", "name": "Helmuhd Moreno", "jobTitle": "Director de Tecnocríticos",
                        "url": f"{SITIO}/quienes-somos.html#direccion"},
             "publisher": {k: v for k, v in ORGANIZACION.items() if k in ("@type", "@id", "name", "url", "logo")}}
    return (cabeza(f"{col['titulo']} — La Columna · Tecnocríticos", col["resumen"], "article", ruta,
                   f"{col['titulo']} · La Columna de Tecnocríticos", jsonld=datos, base=ruta.startswith("c/"),
                   extra=f'\n  <meta property="article:published_time" content="{col["fecha"]}">\n  <meta property="article:author" content="Helmuhd Moreno">')
            + '<div class="barra-progreso" aria-hidden="true"></div>\n'
            + cabecera("columna")
            + f"""<main class="w grid">
 <div class="principal"><article class="art">{re.sub(r'<div class="firma"><img class="avatar[^>]*><div><strong>Helmuhd Moreno</strong>', TARJETA_AUTOR.replace('\\', '\\\\') + '\n<div class="firma"><div>', cuerpo, count=1)}
  <section class="conversa" id="conversa"><h2>Conversación</h2><p>Los comentarios abren muy pronto. Mientras tanto, vota en <a href="index.html#mesa" style="text-decoration:underline">La Mesa</a> de esta semana.</p></section>
 </article></div>
 <aside class="rail">
  <section class="caja" data-quitar="1"><h3>Archivo de columnas</h3><ul class="archivo-col">{archivo}</ul><p>Cada miércoles, una nueva.</p></section>
  {bloque_mesa()}{bloque_hype()}{bloque_podcast()}{bloque_explora()}
 </aside>
</main>
{boletin()}
""" + pie())


if __name__ == "__main__":
    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import generar_noticias  # páginas de cada noticia, quiénes somos, sitemap, RSS, robots y llms.txt
    for nombre, html in [("index.html", portada()), ("noticias.html", pagina_noticias()),
                         ("noticia.html", pagina_noticia()), ("columna.html", pagina_columna()),
                         ("quienes-somos.html", generar_noticias.pagina_quienes()),
                         ("rss.html", generar_noticias.pagina_rss()),
                         ("privacidad.html", generar_noticias.pagina_privacidad()),
                         ("multimedia.html", pagina_multimedia()), ("infografias.html", pagina_infografias()),
                         ("hype.html", pagina_hype()), ("archivo.html", pagina_archivo())]:
        (RAIZ / nombre).write_text(html, encoding="utf-8")
        print("generado", nombre)
    (RAIZ / "archivo.json").write_text(INDICE_JSON, encoding="utf-8")
    print("generado archivo.json")
    (RAIZ / "c").mkdir(exist_ok=True)
    for c in COLUMNAS[1:]:
        (RAIZ / url_columna(c)).write_text(pagina_columna(c), encoding="utf-8")
        print("generado", url_columna(c))
    (RAIZ / "i").mkdir(exist_ok=True)
    for inf in cargar_infografias():
        (RAIZ / url_infografia(inf)).write_text(pagina_infografia(inf), encoding="utf-8")
        print("generado", url_infografia(inf))
    (RAIZ / "m").mkdir(exist_ok=True)
    for pz in cargar_piezas():
        (RAIZ / url_pieza(pz)).write_text(pagina_pieza(pz), encoding="utf-8")
        print("generado", url_pieza(pz))
    generar_noticias.main()
