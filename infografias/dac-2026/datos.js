/* Datos de la infografía «Celular o DAC: los 2 mundos del sonido». Sin marcas de equipos; solo se nombran las plataformas y los códecs.
   Fuentes: Spotify (soporte y anuncio de Lossless), Apple (soporte y anuncio de Lossless), Wikipedia (SBC, aptX, LDAC, CD, rango auditivo,
   audio de alta resolución), SoundGuys y Android Authority (tasa habitual del AAC por Bluetooth). */
window.DACD = {
  // La música que suena. kbps = información que trae; perdida = si ya viene comprimida con pérdida.
  fuentes: [
    { k: "free", t: "Spotify gratis", d: "Calidad alta", kbps: 160, perdida: true, bits: 16, khz: 44.1, nota: "Spotify gratis llega hasta unos 160 kbps en el celular, según su página de soporte." },
    { k: "prem", t: "Spotify Premium", d: "Calidad muy alta", kbps: 320, perdida: true, bits: 16, khz: 44.1, nota: "En «muy alta», Spotify Premium equivale a unos 320 kbps, según su página de soporte." },
    { k: "cd", t: "Sin pérdida", d: "Calidad CD · 16 bits, 44,1 kHz", kbps: 1411, perdida: false, bits: 16, khz: 44.1, nota: "Es la calidad del CD: 2 canales × 44.100 muestras por segundo × 16 bits = 1.411 kbps. Spotify Lossless llega hasta 24 bits y 44,1 kHz (2.117 kbps); Apple Music, hasta 24 bits y 48 kHz sin equipo extra." },
    { k: "hr96", t: "Hi-Res", d: "24 bits, 96 kHz", kbps: 4608, perdida: false, bits: 24, khz: 96, nota: "Audio de alta resolución: más bits y más muestras que un CD. 2 × 96.000 × 24 = 4.608 kbps." },
    { k: "hr192", t: "Hi-Res máximo", d: "24 bits, 192 kHz", kbps: 9216, perdida: false, bits: 24, khz: 192, nota: "Apple Music ofrece Hi-Res Lossless hasta 24 bits y 192 kHz, y avisa que por encima de 48 kHz hace falta un DAC externo." },
  ],
  // Los códecs Bluetooth: el tubo por el que pasa la música en el mundo 1.
  codecs: [
    { k: "aac", t: "AAC", kbps: 250, sinPerdida: false, d: "El que usan los iPhone y los audífonos de Apple. Apple no publica la cifra: SoundGuys y Android Authority lo ubican entre 250 y 256 kbps." },
    { k: "sbc", t: "SBC", kbps: 328, sinPerdida: false, d: "El básico y obligatorio del Bluetooth: todos los audífonos lo tienen. En calidad alta, 328 kbps." },
    { k: "aptx", t: "aptX", kbps: 352, sinPerdida: false, d: "De Qualcomm, común en celulares Android: 352 kbps a 44,1 kHz." },
    { k: "ldac", t: "LDAC", kbps: 990, sinPerdida: false, d: "De Sony: hasta 990 kbps, pero solo con buena señal; si no, baja a 660 o 330. Sigue siendo con pérdida." },
    { k: "aptxl", t: "aptX Lossless", kbps: 1200, sinPerdida: true, d: "Promete calidad CD sin pérdida (16 bits, 44,1 kHz), hasta unos 1.200 kbps, solo si el celular y los audífonos lo soportan." },
  ],
  // Tubos para comparar en «El cuello de botella» (kbps).
  tubos: [
    { t: "Spotify gratis", kbps: 160, tipo: "musica" },
    { t: "AAC por Bluetooth", kbps: 250, tipo: "bt" },
    { t: "Spotify muy alta", kbps: 320, tipo: "musica" },
    { t: "SBC por Bluetooth", kbps: 328, tipo: "bt" },
    { t: "aptX por Bluetooth", kbps: 352, tipo: "bt" },
    { t: "aptX HD por Bluetooth", kbps: 576, tipo: "bt" },
    { t: "LDAC por Bluetooth", kbps: 990, tipo: "bt" },
    { t: "aptX Lossless por Bluetooth", kbps: 1200, tipo: "bt" },
  ],
  // Audífonos de ejemplo para la calculadora de potencia (valores típicos, orientativos).
  audifonos: [
    { k: "in", t: "In-ear sensibles", ohm: 16, sens: 108 },
    { k: "cons", t: "Over-ear de consumo", ohm: 32, sens: 102 },
    { k: "est80", t: "De estudio, 80 Ω", ohm: 80, sens: 96 },
    { k: "est250", t: "De estudio, 250 Ω", ohm: 250, sens: 96 },
    { k: "plan", t: "Planares exigentes", ohm: 50, sens: 88 },
  ],
  salidas: [
    { k: "cel", t: "Salida del celular o adaptador básico", v: 1 },
    { k: "dongle", t: "DAC portátil (tipo llave USB)", v: 2 },
    { k: "mesa", t: "DAC con amplificador de escritorio", v: 6 },
  ],
  mitos: [
    { f: "El Bluetooth lleva la música sin pérdida.", v: "falso", r: "Spotify y Apple lo dicen en sus páginas: el Bluetooth no tiene ancho de banda para el audio sin pérdida y la señal se comprime antes de enviarse. La excepción que se anuncia es aptX Lossless, en calidad CD, si ambos equipos lo soportan." },
    { f: "Un DAC externo mejora mis audífonos Bluetooth.", v: "falso", r: "Con Bluetooth, el DAC externo ni participa: los bits viajan por el aire y se convierten en sonido dentro del propio audífono, con su DAC diminuto." },
    { f: "Si mi celular no tiene conector de audífonos, no tiene DAC.", v: "falso", r: "Todo aparato que suena tiene un DAC. Con Bluetooth está dentro del audífono; con un adaptador de USB-C a 3,5 mm, muchas veces el DAC está escondido en el adaptador." },
    { f: "El Hi-Res de 24 bits y 192 kHz suena muchísimo mejor que un CD.", v: "exagerado", r: "Un análisis de 20 pruebas publicado en 2016 en el Journal of the Audio Engineering Society encontró una diferencia pequeña y difícil de detectar, que mejora con oyentes entrenados." },
    { f: "Para el Hi-Res de Apple Music en el iPhone hace falta un DAC externo.", v: "verdad", r: "Apple lo dice en su soporte: para frecuencias de muestreo por encima de 48 kHz necesitas un convertidor digital-analógico externo." },
    { f: "Los audífonos de alta impedancia piden más voltaje.", v: "verdad", r: "Es física: la potencia es el voltaje al cuadrado dividido entre la impedancia. Con 250 ohmios, el mismo voltaje entrega casi 8 veces menos potencia que con 32." },
  ],
  usos: [
    { k: "calle", t: "En la calle, el bus o el gimnasio", ico: "🚌", m: 1, por: "Comodidad gana: el ruido de afuera tapa los detalles que daría un cable. Lo que más ayuda es un audífono que ajuste bien o con cancelación de ruido." },
    { k: "gratis", t: "Escucho Spotify gratis", ico: "♪", m: 1, por: "Con 160 kbps, el cuello de botella está en la música, no en el aparato. Antes de un DAC, sube la calidad del servicio." },
    { k: "flac", t: "Tengo música sin pérdida y audífonos con cable", ico: "◎", m: 2, por: "Aquí el cable sí suma: los bits llegan intactos al DAC y el Bluetooth no vuelve a comprimir nada." },
    { k: "estudio", t: "Uso audífonos de estudio de 250 Ω", ico: "Ω", m: 2, por: "Piden voltaje. La salida de un celular se puede quedar corta; un DAC con buen amplificador les da el volumen que necesitan." },
    { k: "produccion", t: "Grabo, edito o mezclo música", ico: "🎚", m: 2, por: "Necesitas oír lo que de verdad hay en el archivo, sin recompresión ni retraso del Bluetooth. El cable es la herramienta de trabajo." },
    { k: "casa", t: "Escucho tranquilo en casa", ico: "⌂", m: 0, por: "Los dos mundos sirven. Si ya tienes buenos audífonos con cable y música sin pérdida, el cable te dará algo más de detalle; si no, el Bluetooth está bien." },
  ],
  fuentesInfo: [
    { nombre: "Spotify: calidad de audio (soporte)", url: "https://support.spotify.com/us/article/audio-quality/" },
    { nombre: "Spotify: llega Lossless a Premium (10 de septiembre de 2025)", url: "https://newsroom.spotify.com/2025-09-10/lossless-listening-arrives-on-spotify-premium-with-a-richer-more-detailed-listening-experience/" },
    { nombre: "Apple: audio sin pérdida en Apple Music (soporte)", url: "https://support.apple.com/en-us/118295" },
    { nombre: "Apple: Apple Music anuncia audio espacial y sin pérdida (2021)", url: "https://www.apple.com/newsroom/2021/05/apple-music-announces-spatial-audio-and-lossless-audio/" },
    { nombre: "Wikipedia: SBC (codec)", url: "https://en.wikipedia.org/wiki/SBC_(codec)" },
    { nombre: "Wikipedia: aptX", url: "https://en.wikipedia.org/wiki/AptX" },
    { nombre: "Wikipedia: LDAC (codec)", url: "https://en.wikipedia.org/wiki/LDAC_(codec)" },
    { nombre: "Wikipedia: Compact Disc Digital Audio", url: "https://en.wikipedia.org/wiki/Compact_Disc_Digital_Audio" },
    { nombre: "Wikipedia: Hearing range", url: "https://en.wikipedia.org/wiki/Hearing_range" },
    { nombre: "Wikipedia: High-resolution audio (incluye el metaanálisis de Joshua Reiss, JAES, 2016)", url: "https://en.wikipedia.org/wiki/High-resolution_audio" },
    { nombre: "Wikipedia: USB (velocidad de USB 2.0)", url: "https://en.wikipedia.org/wiki/USB" },
    { nombre: "SoundGuys: guía de códecs Bluetooth (AAC)", url: "https://www.soundguys.com/bluetooth-codecs-ultimate-guide-15352/" },
    { nombre: "Android Authority: códecs de audio Bluetooth", url: "https://www.androidauthority.com/bluetooth-audio-codecs-997074/" },
  ],
};
