/* Datos de la guía «Regalos tecnológicos: cuáles valen la pena y cuáles no» (diciembre de 2026).
   Precios de referencia consultados en falabella.com.co el 20 de diciembre de 2026, con el vendedor que aparece en la
   tienda (Falabella o un vendedor externo del marketplace). Pueden cambiar en cualquier momento. */
window.RG = {
  revisado: "20 de diciembre de 2026",

  rangos: [
    { id: "r1", t: "Hasta $150.000", min: 0, max: 150000 },
    { id: "r2", t: "De $150.000 a $400.000", min: 150000, max: 400000 },
    { id: "r3", t: "De $400.000 a $1 millón", min: 400000, max: 1000000 },
    { id: "r4", t: "Más de $1 millón", min: 1000000, max: Infinity }
  ],

  /* Categorías con su ilustración (ico) y para quién sirven. */
  cats: {
    botones: { n: "Audífonos de botón", ico: "botones", para: "Quien escucha música o podcasts en el bus o en la calle." },
    diadema: { n: "Audífonos de diadema", ico: "diadema", para: "Quien trabaja o estudia con ruido alrededor." },
    bateria: { n: "Batería portátil", ico: "bateria", para: "Quien siempre se queda sin carga en la calle." },
    pulsera: { n: "Pulsera o reloj", ico: "reloj", para: "Quien quiere contar pasos, sueño y ejercicio." },
    parlante: { n: "Parlante", ico: "parlante", para: "Quien pone la música en paseos y reuniones." },
    camara: { n: "Cámara instantánea", ico: "camara", para: "Quien quiere fotos impresas en el momento." },
    tablet: { n: "Tableta", ico: "tablet", para: "Niños, estudiantes o quien ve series en la cama." },
    lector: { n: "Lector de libros", ico: "lector", para: "Quien lee mucho y quiere cuidar la vista." },
    consola: { n: "Consola", ico: "consola", para: "Quien juega, sola o en familia." },
    rastreador: { n: "Rastreador", ico: "rastreador", para: "Quien pierde las llaves o viaja con maleta." },
    mando: { n: "Control para celular", ico: "mando", para: "Quien juega en el celular." },
    tele: { n: "Reproductor para el televisor", ico: "tele", para: "Quien quiere ver series en un televisor que ya tiene." },
    dron: { n: "Dron", ico: "dron", para: "Quien quiere empezar a volar y grabar." },
    bolsillo: { n: "Cámara de bolsillo", ico: "bolsillo", para: "Quien graba videos de viajes o para redes." }
  },

  /* Los 10 del video, escogidos por la dirección y ordenados por precio (tiendas revisadas el 21 de diciembre de 2026).
     t = tienda; v = vendedor externo, si lo hay; a = precio anterior que muestra la tienda; sello = recomendado de Tecnocríticos. */
  revisadoDiez: "21 de diciembre de 2026",
  video: "m/2026-12-21-10-regalos-tecnologicos-y-donde-conseguirlos.html",
  diez: [
    { id: "airtag-2", cat: "rastreador", marca: "Apple", n: "AirTag (2.ª generación)", p: 99000, a: 149000, t: "iShop", v: "iShop", f: true, u: "https://co.tiendasishop.com/products/airtag-mfe94am-a",
      vale: "Para no perder las llaves ni la maleta.", ojo: "Funciona solo con iPhone y otros equipos de Apple." },
    { id: "control-q101", cat: "mando", marca: "Genérico", n: "Control Q101 Bluetooth", p: 134900, a: 179900, t: "Falabella", v: "Cd Market As (vendedor externo)", f: false, u: "https://www.falabella.com.co/falabella-co/product/160929111/control-q101-bluetooth-para-celular-extensible/160929112",
      vale: "Convierte el celular en una consola portátil.", ojo: "Lo vende un tercero: confirma que el celular quepa y que los juegos acepten control." },
    { id: "roku-express", cat: "tele", marca: "Roku", n: "Roku Express", p: 211990, t: "Falabella", v: "Insanto Tec (vendedor externo)", f: false, u: "https://www.falabella.com.co/falabella-co/product/120383425/Roku-Express-Estandar-Full-Hd-Negro-Con-512gb-De-Memoria-Ram/120383427",
      vale: "Vuelve inteligente un televisor viejo.", ojo: "Es Full HD, no 4K, y el televisor necesita entrada HDMI." },
    { id: "huawei-watch-fit-4", cat: "pulsera", marca: "Huawei", n: "Watch Fit 4", p: 499900, a: 899900, t: "Falabella", v: "Cubitt Colombia (vendedor externo)", f: false, u: "https://www.falabella.com.co/falabella-co/product/73306355/Smartwatch-HUAWEI-Watch-Fit4/73306355",
      vale: "Reloj completo por poco más de la mitad de su precio anterior.", ojo: "Lo vende un tercero: revisa la garantía antes de pagar." },
    { id: "sony-xm6-alkosto", cat: "diadema", marca: "Sony", n: "WH-1000XM6", p: 1299900, a: 2499900, t: "Alkosto", v: "Alkosto", f: true, sello: true, u: "https://www.alkosto.com/audifonos-diadema-sony-inalambricos-bluetooth-over-ear-wh/p/027242930698",
      vale: "Cancelación de ruido para viajar, estudiar o trabajar.", ojo: "Solo se justifican si los va a usar todos los días." },
    { id: "apple-tv-4k", cat: "tele", marca: "Apple", n: "Apple TV 4K (4.ª generación)", p: 1419000, t: "Mac Center", v: "Mac Center", f: true, u: "https://mac-center.com/products/apple-tv-4k-4-generaci-n-mlff4lz-a",
      vale: "Para quien ya vive entre equipos de Apple.", ojo: "En iShop está agotado. Un Roku básico cuesta mucho menos." },
    { id: "idea-tab-plus", cat: "tablet", marca: "Lenovo", n: "Idea Tab Plus (12,1 pulgadas, 256 GB)", p: 1599070, a: 2299000, t: "Alkosto", v: "Alkosto", f: true, u: "https://www.alkosto.com/tablet-lenovo-121-pulgadas-idea-tab-plus-256gb-wifi--gris/p/199271877722",
      vale: "Pantalla grande para estudiar y ver series.", ojo: "Funciona con wifi, sin plan de datos." },
    { id: "bose-soundlink-max", cat: "parlante", marca: "Bose", n: "SoundLink Max", p: 1859000, t: "Mac Center", v: "Mac Center", f: true, u: "https://mac-center.com/products/parlante-bose-portatil-soundlink-max-bt",
      vale: "Parlante grande con asa para reuniones y paseos.", ojo: "Hay parlantes portátiles de marca por menos de $300.000." },
    { id: "dji-neo-2", cat: "dron", marca: "DJI", n: "Neo 2 Fly More Combo", p: 2049900, a: 2149900, t: "Falabella", v: "Triatech (vendedor externo)", f: false, u: "https://www.falabella.com.co/falabella-co/product/150815061/dji-neo-2-fly-more-combo-rc-n3-control-sin-pantalla-3-baterias-hub-de-carga/150815062",
      vale: "Trae control y tres baterías: no hay que comprar nada más.", ojo: "El control no tiene pantalla: usa la del celular." },
    { id: "dji-pocket-3", cat: "bolsillo", marca: "DJI", n: "Pocket 3, combo creadores", p: 2079900, a: 2449900, t: "Alkosto", v: "Alkosto", f: true, u: "https://www.alkosto.com/camara-dji-pocket-3-combo-creadores/p/6941565969903",
      vale: "Para quien graba videos seguido y quiere imagen estable.", ojo: "Si graba de vez en cuando, con el celular le basta." }
  ],

  /* Más opciones de referencia. v = vendedor; f = true si lo vende Falabella directamente. */
  regalos: [
    { id: "redmi-buds-6-play", cat: "botones", marca: "Xiaomi", n: "Redmi Buds 6 Play", p: 59900, v: "Falabella", f: true,
      vale: "Para empezar: inalámbricos y baratos.", ojo: "Sin cancelación de ruido; el sonido es básico." },
    { id: "galaxy-buds-core", cat: "botones", marca: "Samsung", n: "Galaxy Buds Core", p: 99900, v: "Falabella", f: true,
      vale: "Buena opción de entrada con una marca con servicio técnico en el país.", ojo: "Algunas funciones son solo para celulares Samsung." },
    { id: "sony-wh-ch520", cat: "diadema", marca: "Sony", n: "WH-CH520", p: 99900, v: "Falabella", f: true,
      vale: "Diadema inalámbrica de marca a precio de audífonos básicos.", ojo: "No aíslan el ruido." },
    { id: "anker-zolo-10k", cat: "bateria", marca: "Anker", n: "Zolo 10K", p: 99900, v: "Falabella", f: true,
      vale: "Un regalo que se usa todos los días.", ojo: "10.000 mAh: alcanza para una o dos cargas de un celular." },
    { id: "redmi-watch-6-active", cat: "pulsera", marca: "Xiaomi", n: "Redmi Watch 6 Active", p: 149900, v: "River Technology (vendedor externo)", f: false,
      vale: "Reloj con pantalla grande por poco dinero.", ojo: "Lo vende un tercero: revisa la garantía antes de pagar." },

    { id: "jbl-grip", cat: "parlante", marca: "JBL", n: "Grip", p: 189900, v: "Falabella", f: true,
      vale: "Parlante pequeño de marca para llevar a todas partes.", ojo: "Pequeño: no es para llenar un salón." },
    { id: "xiaomi-smart-band-10", cat: "pulsera", marca: "Xiaomi", n: "Smart Band 10", p: 239900, v: "Falabella", f: true,
      vale: "Pulsera para contar pasos, sueño y ejercicio, con batería que dura días.", ojo: "Es pulsera, no reloj: no reemplaza al celular." },
    { id: "sony-ult-field-1", cat: "parlante", marca: "Sony", n: "ULT Field 1", p: 279900, v: "Falabella", f: true,
      vale: "Resiste agua y polvo: sirve para paseos.", ojo: "Mira si quieres pagar más por más potencia." },
    { id: "sony-wf-c710n", cat: "botones", marca: "Sony", n: "WF-C710N", p: 299900, v: "Falabella", f: true,
      vale: "Cancelación de ruido en audífonos de botón por menos de $300.000.", ojo: "La cancelación no es la de los modelos de un millón." },
    { id: "instax-mini-13", cat: "camara", marca: "Fujifilm", n: "Instax Mini 13", p: 349900, v: "Falabella", f: true,
      vale: "Regalo para compartir: fotos impresas al instante.", ojo: "Cada foto cuesta: la película se compra aparte." },

    { id: "galaxy-tab-a11", cat: "tablet", marca: "Samsung", n: "Galaxy Tab A11 (8 GB, 128 GB)", p: 509900, v: "Marketplace Ten (vendedor externo)", f: false,
      vale: "Tableta pequeña (8,7 pulgadas) para series, lectura y tareas.", ojo: "Lo vende un tercero: revisa la garantía antes de pagar." },
    { id: "airpods-5", cat: "botones", marca: "Apple", n: "AirPods 5", p: 569900, v: "Falabella", f: true,
      vale: "Si quien lo recibe tiene iPhone.", ojo: "Con Android funcionan, pero sin varias de sus funciones." },
    { id: "redmi-pad", cat: "tablet", marca: "Xiaomi", n: "Redmi Pad (128 GB)", p: 599900, v: "Falabella", f: true,
      vale: "Pantalla de 9,7 pulgadas a buen precio.", ojo: "Para estudiar con teclado, súmale uno aparte." },
    { id: "kindle-11", cat: "lector", marca: "Amazon", n: "Kindle (11.ª generación, 16 GB)", p: 619900, v: "Technology Hub (vendedor externo)", f: false,
      vale: "Pantalla de tinta electrónica: se lee como papel y la batería dura semanas.", ojo: "En esta tienda lo venden otros vendedores, no Falabella; el precio cambia según quién." },

    { id: "sony-wh-1000xm6", cat: "diadema", marca: "Sony", n: "WH-1000XM6 (color rosa)", p: 1199900, v: "Falabella", f: true,
      vale: "Para quien viaja o trabaja con ruido y los usará todos los días.", ojo: "A este precio solo vimos el color rosa; en los demás cuesta $1.299.900." },
    { id: "switch-2", cat: "consola", marca: "Nintendo", n: "Switch 2", p: 2255900, v: "Falabella", f: true,
      vale: "Se juega en el televisor o en la mano; buena para familias.", ojo: "Sin juego no hay regalo: súmale uno (desde unos $300.000)." },
    { id: "switch-2-mario-kart", cat: "consola", marca: "Nintendo", n: "Switch 2 + Mario Kart World", p: 2499900, v: "Falabella", f: true,
      vale: "El paquete con juego cuesta $244.000 más que la consola sola.", ojo: "Revisa el precio del juego por separado antes de decidir." },
    { id: "ps5-slim-digital", cat: "consola", marca: "Sony", n: "PS5 Slim Digital + Fortnite", p: 3599900, v: "Rxggames (vendedor externo)", f: false,
      vale: "Para quien quiere jugar GTA VI (el juego cuesta $369.900).", ojo: "En esta tienda solo la venden terceros, a precios muy distintos entre sí." }
  ],

  /* El mismo producto (por su nombre en la tienda), distintos vendedores, en la misma tienda (20 de diciembre de 2026). */
  vendedores: [
    { n: "Fire TV Stick 4K Max", min: 319900, max: 606900, vmin: "Comercializadora Electrotecno", vmax: "Tecnoimportaciones" },
    { n: "PS5 Pro Digital 2 TB", min: 6650000, max: 7999999, vmin: "Enter Tecnología", vmax: "Idagizi" },
    { n: "Kindle (11.ª generación)", min: 619900, max: 699900, vmin: "Technology Hub", vmax: "Homecenter" },
    { n: "Xbox Series S 512 GB", min: 2899999, max: 3099900, vmin: "Idagizi", vmax: "Rxggames" }
  ],

  /* Derechos del comprador en Colombia (Ley 1480 de 2011, Estatuto del Consumidor). */
  derechos: [
    { ico: "1 año", t: "Garantía legal", txt: "Si el producto nuevo no dice cuánto dura su garantía, la ley la fija en un año desde la entrega. Responden el productor y el vendedor (artículos 7 y 8)." },
    { ico: "5 días", t: "Retracto en compras a distancia", txt: "Si compras por internet o por teléfono, tienes cinco días hábiles desde que te llega para arrepentirte y pedir la devolución del dinero. El envío de regreso lo pagas tú (artículo 47)." },
    { ico: "5 días", t: "Reversión del pago", txt: "Si pagaste con tarjeta o PSE y el producto no llegó, llegó defectuoso o no es lo que pediste, tienes cinco días hábiles para reclamarle al vendedor y avisarle al banco para que te devuelvan la plata (artículo 51)." }
  ],

  /* Lo que no vale la pena (criterios, no marcas). */
  noVale: [
    { t: "Pagar de más por el mismo producto", txt: "En la misma tienda, el mismo aparato puede costar casi el doble según quién lo venda. Compara vendedores antes de pagar." },
    { t: "La consola sin juego", txt: "Una consola sin juegos no sirve de mucho. GTA VI cuesta $369.900 para PS5; Mario Kart World sube el paquete de Switch 2 en $244.000." },
    { t: "Lo que no funciona con su celular", txt: "Los AirPods y varios relojes y audífonos rinden mejor con un celular de su misma marca. Pregunta antes si quien lo recibe tiene iPhone o Android." },
    { t: "Lo que no va a usar", txt: "Un regalo caro que se queda en el cajón es plata perdida. Mejor algo sencillo que sirva todos los días, como una batería o unos audífonos." }
  ],

  /* Antes de pagar */
  checklist: [
    "¿Quién lo vende: la tienda o un tercero? Mira el nombre debajo del producto.",
    "¿Cuánto dura la garantía y quién la responde en Colombia?",
    "¿Funciona con el celular de quien lo recibe (iPhone o Android)?",
    "¿Necesita algo más para usarse: juegos, papel de fotos, un cargador?",
    "¿Llega antes del 24? Revisa la fecha de entrega, no solo el precio.",
    "Guarda la factura: la necesitas para la garantía y para un cambio."
  ],

  fuentes: [
    ["Falabella Colombia: precios y vendedores, 20 y 21 de diciembre de 2026", "https://www.falabella.com.co/falabella-co"],
    ["Alkosto: precios del 21 de diciembre de 2026", "https://www.alkosto.com/"],
    ["Mac Center: precios del 21 de diciembre de 2026", "https://mac-center.com/"],
    ["iShop Colombia: precios del 21 de diciembre de 2026", "https://co.tiendasishop.com/"],
    ["Ley 1480 de 2011, Estatuto del Consumidor (Secretaría del Senado)", "http://www.secretariasenado.gov.co/senado/basedoc/ley_1480_2011.html"]
  ]
};
