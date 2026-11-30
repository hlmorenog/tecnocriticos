/* Datos de la infografía «Nintendo, PlayStation y Xbox: de su nacimiento a hoy» (noviembre de 2026).
   Ventas: unidades acumuladas en el mundo (sell-in) según cada empresa. Microsoft no publica las de Xbox Series X|S
   y la cifra de Xbox One no es oficial. */
window.CON = {
  marcas: {
    nintendo: { n: "Nintendo", c: "#e4002b", nace: 1983, primera: "Famicom / NES", pais: "Japón" },
    playstation: { n: "PlayStation", c: "#257de0", nace: 1994, primera: "PlayStation", pais: "Japón (Sony)" },
    xbox: { n: "Xbox", c: "#0e7a0d", nace: 2001, primera: "Xbox", pais: "Estados Unidos (Microsoft)" }
  },

  /* Consolas de sobremesa e híbridas. u = millones de unidades; ofi = cifra oficial de la empresa;
     ini/fin = años en el mercado (fin null = sigue a la venta). gen = generación. */
  consolas: [
    { m: "nintendo", n: "NES / Famicom", ini: 1983, fin: 1995, finNota: "fin en Norteamérica y Europa", u: 61.91, ofi: true, gen: 3 },
    { m: "nintendo", n: "Super Nintendo", ini: 1990, fin: 1999, finNota: "fin en Norteamérica", u: 49.10, ofi: true, gen: 4 },
    { m: "playstation", n: "PlayStation", ini: 1994, fin: 2006, u: 102.4, ofi: true, mas: true, gen: 5 },
    { m: "nintendo", n: "Nintendo 64", ini: 1996, fin: 2002, u: 32.93, ofi: true, gen: 5 },
    { m: "playstation", n: "PlayStation 2", ini: 2000, fin: 2013, u: 160, ofi: true, mas: true, gen: 6 },
    { m: "nintendo", n: "GameCube", ini: 2001, fin: 2007, u: 21.74, ofi: true, gen: 6 },
    { m: "xbox", n: "Xbox", ini: 2001, fin: 2006, u: 24, ofi: true, gen: 6 },
    { m: "xbox", n: "Xbox 360", ini: 2005, fin: 2016, u: 84, ofi: true, gen: 7 },
    { m: "playstation", n: "PlayStation 3", ini: 2006, fin: 2017, u: 87.4, ofi: true, mas: true, gen: 7 },
    { m: "nintendo", n: "Wii", ini: 2006, fin: 2013, u: 101.63, ofi: true, gen: 7 },
    { m: "nintendo", n: "Wii U", ini: 2012, fin: 2017, u: 13.56, ofi: true, gen: 8 },
    { m: "playstation", n: "PlayStation 4", ini: 2013, fin: 2024, finNota: "fin en Japón", u: 117.2, ofi: true, gen: 8 },
    { m: "xbox", n: "Xbox One", ini: 2013, fin: 2020, u: 58, ofi: false, gen: 8, nota: "No oficial: cifra de una presentación de Microsoft en Brasil, reportada por GamingBolt." },
    { m: "nintendo", n: "Nintendo Switch", ini: 2017, fin: null, u: 157.20, ofi: true, gen: 8 },
    { m: "playstation", n: "PlayStation 5", ini: 2020, fin: null, u: 100, ofi: true, mas: true, gen: 9 },
    { m: "xbox", n: "Xbox Series X|S", ini: 2020, fin: null, u: null, ofi: false, gen: 9, nota: "Microsoft no publica las ventas." },
    { m: "nintendo", n: "Nintendo Switch 2", ini: 2025, fin: null, u: 26.35, ofi: true, gen: 9 }
  ],
  fechasVentas: "Nintendo: al 30 de septiembre de 2026. PS5: al 10 de noviembre de 2026; PS4: al 30 de junio de 2022; PS3: al 31 de marzo de 2017; PS2 y PlayStation: al 31 de marzo de 2012. Xbox: 2006; Xbox 360: 2014.",

  /* Hitos y éxitos */
  hitos: [
    { a: 1983, m: "nintendo", t: "Nace la Famicom", d: "En Japón, el 15 de julio. En Occidente se llamará NES y ayudará a revivir la industria tras la crisis de los videojuegos de 1983." },
    { a: 1990, m: "nintendo", t: "Super Nintendo", d: "La era de los 16 bits. Vendió 49,1 millones de consolas." },
    { a: 1994, m: "playstation", t: "Nace PlayStation", d: "Sony entra con CD en vez de cartuchos, después de que fracasara su proyecto conjunto con Nintendo. Supera los 100 millones." },
    { a: 1996, m: "nintendo", t: "Nintendo 64 y el stick analógico", d: "Primer control de una gran consola con palanca analógica de serie." },
    { a: 2000, m: "playstation", t: "PlayStation 2, la más vendida de la historia", d: "Más de 160 millones de unidades, también por su lector de DVD." },
    { a: 2001, m: "xbox", t: "Nace Xbox, con Halo", d: "Microsoft entra al mercado. Al año siguiente lanza Xbox Live, el servicio en línea que marcó a la industria." },
    { a: 2005, m: "xbox", t: "Xbox 360", d: "84 millones de consolas: el mejor momento de Microsoft en ventas." },
    { a: 2006, m: "nintendo", t: "Wii conquista a quien no jugaba", d: "Con el control de movimiento, 101,6 millones de consolas." },
    { a: 2013, m: "playstation", t: "PlayStation 4 gana la generación", d: "Más de 117 millones, frente a la Xbox One." },
    { a: 2017, m: "nintendo", t: "Switch, la consola híbrida", d: "157,2 millones: la consola más vendida de Nintendo y la segunda de la historia." },
    { a: 2017, m: "xbox", t: "Llega Game Pass", d: "Una suscripción con catálogo de juegos, el centro del modelo de Xbox desde entonces." },
    { a: 2020, m: "playstation", t: "PlayStation 5", d: "Superó los 100 millones el 10 de noviembre de 2026." },
    { a: 2023, m: "xbox", t: "Microsoft compra Activision Blizzard", d: "Por 68.700 millones de dólares: Call of Duty, Warcraft y Candy Crush pasan a Microsoft." },
    { a: 2025, m: "nintendo", t: "Switch 2, la de venta más rápida de Nintendo", d: "Más de 3,5 millones en cuatro días; 26,35 millones al 30 de septiembre de 2026." }
  ],

  /* Modelo de negocio, ventajas y diferencias */
  negocio: {
    nintendo: { modelo: "Gana con sus consolas y, sobre todo, con sus propios juegos: Mario, Zelda, Pokémon.", ventaja: "Juegos propios que solo están en sus consolas y un diseño pensado para jugar en cualquier parte.", diferencia: "No compite por potencia: apuesta por la forma de jugar (portátil, movimiento, híbrida).", hoy: "Switch 2 vendió 6,49 millones entre abril y septiembre de 2026, 37,4 % menos que un año antes, y Nintendo espera 16,5 millones en su año fiscal. Calcula un golpe de unos 100.000 millones de yenes por el alza de la memoria y los aranceles." },
    playstation: { modelo: "Consola más tienda digital, más la suscripción PlayStation Plus. Los exclusivos llegan después también a PC.", ventaja: "Juegos exclusivos de prestigio y una base de 127 millones de usuarios activos al mes.", diferencia: "Tiene la consola más vendida de la historia, la PS2, y compite por potencia y grandes producciones.", hoy: "Más de 100 millones de PS5 y 127 millones de usuarios activos al mes en septiembre de 2026. Subió el precio de la PS5 en abril de 2026: 50 dólares la Digital y 150 la Pro en EE. UU." },
    xbox: { modelo: "Pasó de vender consolas a vender un servicio: Game Pass, la nube y sus juegos también en PlayStation, Switch y PC.", ventaja: "Game Pass y los estudios que compró, de Bethesda a Activision Blizzard.", diferencia: "Ya no depende de vender consolas: sus juegos salen en las plataformas de la competencia.", hoy: "Los ingresos por consolas Xbox cayeron 33 % entre enero y marzo de 2026. Game Pass Ultimate cuesta 30 dólares al mes desde octubre de 2025." }
  },

  /* Controles */
  controles: [
    { a: 1983, m: "nintendo", t: "Cruceta", d: "El control de la Famicom populariza la cruceta para moverse." },
    { a: 1990, m: "nintendo", t: "Botones L y R", d: "Super Nintendo suma los gatillos de hombro." },
    { a: 1994, m: "playstation", t: "Triángulo, círculo, equis, cuadrado", d: "Los símbolos que identifican a PlayStation hasta hoy." },
    { a: 1996, m: "nintendo", t: "Stick analógico", d: "El control en forma de M de la Nintendo 64 es el primero de una gran consola con palanca analógica de serie." },
    { a: 1997, m: "playstation", t: "DualShock", d: "Dos palancas y vibración: el diseño que copiaría toda la industria." },
    { a: 2001, m: "xbox", t: "«Duke»", d: "El primer control de Xbox fue criticado por su tamaño; un año después llegó el Controller S, más pequeño." },
    { a: 2005, m: "xbox", t: "Control de Xbox 360", d: "Inalámbrico, considerado uno de los mejores diseños de su época." },
    { a: 2006, m: "nintendo", t: "Wii Remote", d: "Se apunta y se mueve: el control de movimiento llega al gran público." },
    { a: 2006, m: "playstation", t: "Sixaxis", d: "Sensor de movimiento, pero sin vibración; el DualShock 3 la recuperó en 2007." },
    { a: 2012, m: "nintendo", t: "Wii U GamePad", d: "Un control con pantalla táctil propia." },
    { a: 2013, m: "playstation", t: "DualShock 4", d: "Panel táctil, barra de luz y botón de compartir." },
    { a: 2015, m: "xbox", t: "Control Elite", d: "Piezas intercambiables y palancas traseras para jugadores exigentes." },
    { a: 2017, m: "nintendo", t: "Joy-Con", d: "Dos mitades separables. Su punto débil: el drift de las palancas." },
    { a: 2018, m: "xbox", t: "Adaptive Controller", d: "Diseñado para jugadores con discapacidad: una referencia en accesibilidad." },
    { a: 2020, m: "playstation", t: "DualSense", d: "Gatillos adaptativos con resistencia y vibración háptica precisa." },
    { a: 2025, m: "nintendo", t: "Joy-Con 2", d: "Se pegan con imanes y funcionan como mouse." }
  ],

  /* Nube y suscripciones */
  nube: [
    { m: "playstation", t: "PlayStation Now → PlayStation Plus Premium", a: "2014", d: "Sony fue pionera en jugar por streaming: lanzó PlayStation Now en 2014. En junio de 2022 lo fusionó con PlayStation Plus, cuyo nivel Premium incluye juegos en la nube.", fuerte: "Experiencia acumulada y catálogo clásico.", debil: "El streaming es un extra de la suscripción más cara, no el centro del negocio." },
    { m: "xbox", t: "Xbox Cloud Gaming", a: "2020", d: "Se lanzó el 15 de septiembre de 2020 dentro de Game Pass Ultimate, primero en celulares Android. Permite jugar sin consola en celulares, PC y televisores.", fuerte: "Es la apuesta más ambiciosa: el juego en la nube es parte central del plan de Xbox.", debil: "Depende de una buena conexión y está ligada a una suscripción que ya cuesta 30 dólares al mes." },
    { m: "nintendo", t: "Nintendo Switch Online", a: "2018", d: "Juego en línea, partidas guardadas en la nube y un catálogo de clásicos. Algunos juegos pesados llegan a Switch en versión «cloud», que se juega por streaming.", fuerte: "Barato y con clásicos de Nintendo.", debil: "No tiene un servicio de juego en la nube propio y amplio; fue criticado por su lanzamiento limitado y el precio de su paquete de expansión." }
  ],

  /* Fallas y errores: el detalle */
  fallas: [
    { m: "nintendo", a: "1991", t: "Le dio la espalda a Sony… y creó a su rival", que: "Nintendo trabajaba con Sony en un lector de CD para la Super Nintendo, el proyecto conocido como «Nintendo PlayStation». En 1991 lo abandonó y anunció un acuerdo con Philips.", costo: "Sony siguió por su cuenta y lanzó PlayStation en 1994, que vendió más de 100 millones de consolas. Philips obtuvo licencias de personajes de Nintendo para su CD-i, con juegos muy mal recibidos.", leccion: "El error estratégico más caro de la historia de Nintendo: le dio a Sony la entrada al negocio.", u: "https://en.wikipedia.org/wiki/Super_NES_CD-ROM" },
    { m: "nintendo", a: "1995", t: "Virtual Boy", que: "Una consola de realidad virtual monocromática en rojo, que causaba molestias a la vista y había que usar sobre una mesa.", costo: "Solo 770.000 unidades. Se dejó de vender en Japón en diciembre de 1995, meses después de su lanzamiento, y en Norteamérica en agosto de 1996, sin anuncio.", leccion: "La consola menos vendida de Nintendo. La tecnología 3D volvió años después con la Nintendo 3DS.", u: "https://en.wikipedia.org/wiki/Virtual_Boy" },
    { m: "nintendo", a: "2001", t: "GameCube se quedó atrás", que: "Llegó en mini discos propios, que no reproducían DVD, a pelear contra la PlayStation 2.", costo: "21,74 millones de unidades frente a más de 160 millones de la PS2.", leccion: "Nintendo dejó de competir por potencia y apostó por otra forma de jugar con la Wii.", u: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html" },
    { m: "nintendo", a: "2012", t: "Wii U, el fracaso más grande en sobremesa", que: "Su propuesta, una consola con un control con pantalla, no logró atraer al público que había comprado la Wii.", costo: "13,56 millones de unidades en poco más de cuatro años; dejó de fabricarse el 31 de enero de 2017.", leccion: "Muchos de sus juegos y la idea de una pantalla para jugar fuera del televisor renacieron en la Switch.", u: "https://www.nintendo.co.jp/ir/en/finance/hard_soft/index.html" },
    { m: "nintendo", a: "2019", t: "El drift de los Joy-Con", que: "Las palancas de los controles de la Switch registran movimientos sin que nadie las toque, por polvo y desgaste.", costo: "Demandas colectivas en EE. UU. en julio y septiembre de 2019 y otras dos en 2020. Tres días después de la primera, un memorando interno filtrado ordenaba reparar gratis los Joy-Con con drift. Organizaciones de consumidores europeas abrieron una investigación en 2020.", leccion: "Un defecto de diseño en el control más vendido de la década dañó la confianza en la marca.", u: "https://en.wikipedia.org/wiki/Joy-Con" },
    { m: "nintendo", a: "2026", t: "Switch 2, más cara y vendiendo menos", que: "El 9 de mayo de 2026 Nintendo anunció que subía el precio por la escasez mundial de memoria: en Estados Unidos pasó de 449,99 a 499,99 dólares y en Japón quedó en 59.980 yenes desde el 25 de mayo.", costo: "En Japón, las ventas cayeron 87 % en una semana tras el alza, según VGC. Entre abril y septiembre de 2026 vendió 6,49 millones, 37,4 % menos que un año antes, y Nintendo calcula un impacto de unos 100.000 millones de yenes por componentes y aranceles.", leccion: "La consola que más rápido vendió en su lanzamiento enfrenta ahora un mercado más caro.", u: "https://www.nintendo.co.jp/ir/pdf/2026/261105_3e.pdf" },
    { m: "playstation", a: "2006", t: "PlayStation 3: 599 dólares", que: "Llegó con un precio de 599 dólares por el modelo de 60 GB y 499 por el de 20 GB, con un procesador Cell difícil de programar y pocos juegos de lanzamiento.", costo: "Era tan costosa de fabricar que Sony la vendió con pérdidas importantes durante varios años.", leccion: "Se recuperó al final con 87,4 millones, pero Sony aprendió a diseñar la PS4 pensando en los desarrolladores y en el precio.", u: "https://en.wikipedia.org/wiki/PlayStation_3" },
    { m: "playstation", a: "2010", t: "Quitó Linux de la PS3", que: "La PS3 permitía instalar otro sistema operativo, como Linux. Sony eliminó esa función con una actualización.", costo: "Demandas colectivas en Estados Unidos por retirar una función anunciada.", leccion: "Quitar algo que el comprador ya pagó tiene consecuencias legales.", u: "https://en.wikipedia.org/wiki/PlayStation_3" },
    { m: "playstation", a: "2011", t: "El hackeo de la PlayStation Network", que: "Una intrusión externa en la red de PlayStation comprometió datos personales de unos 77 millones de cuentas.", costo: "El servicio estuvo caído 23 días: los jugadores de PS3 y PSP no pudieron jugar en línea ni comprar.", leccion: "Uno de los mayores robos de datos de la industria; obligó a Sony a reconstruir su seguridad.", u: "https://en.wikipedia.org/wiki/2011_PlayStation_Network_outage" },
    { m: "playstation", a: "2011", t: "PS Vita", que: "Una portátil potente con tarjetas de memoria propias y caras, que Sony dejó de apoyar con juegos.", costo: "Sony nunca publicó sus ventas. Se dejó de fabricar el 1 de marzo de 2019.", leccion: "Fue la última consola portátil de Sony.", u: "https://en.wikipedia.org/wiki/PlayStation_Vita" },
    { m: "playstation", a: "2023", t: "PlayStation VR2", que: "Un visor de realidad virtual de 549,99 dólares que no era compatible con los juegos del primer PS VR.", costo: "Su precio y la falta de compatibilidad con el visor anterior recibieron críticas.", leccion: "La realidad virtual sigue siendo un nicho caro.", u: "https://en.wikipedia.org/wiki/PlayStation_VR2" },
    { m: "playstation", a: "2024", t: "Concord, el fracaso de dos semanas", que: "Un juego de disparos por equipos que estuvo unos ocho años en desarrollo y se lanzó el 23 de agosto de 2024 para PS5 y PC.", costo: "Se cerró el 6 de septiembre, dos semanas después, con reembolso para todos los compradores. El 29 de octubre Sony cerró su estudio, Firewalk.", leccion: "Considerado uno de los mayores fracasos comerciales de la industria y el símbolo de la burbuja de los juegos como servicio.", u: "https://en.wikipedia.org/wiki/Concord_(video_game)" },
    { m: "xbox", a: "2005", t: "El anillo rojo de la muerte", que: "Una proporción inusualmente alta de Xbox 360 dejaba de funcionar y mostraba tres luces rojas alrededor del botón de encendido.", costo: "En julio de 2007 Microsoft anunció un cargo de 1.050 a 1.150 millones de dólares y amplió a tres años la garantía. La aseguradora SquareTrade estimó en 23,7 % la tasa de fallas.", leccion: "El defecto de hardware más caro de la industria. Aun así, la Xbox 360 vendió 84 millones.", u: "https://news.microsoft.com/2007/07/05/microsoft-expands-xbox-360-warranty-coverage/" },
    { m: "xbox", a: "2013", t: "El anuncio de la Xbox One", que: "Microsoft presentó una consola que debía conectarse a internet cada 24 horas, con límites a los juegos usados y con Kinect obligatorio, a 499 dólares, 100 más que la PS4.", costo: "Ante las críticas, dio marcha atrás con esas restricciones el 19 de junio de 2013. En junio de 2014 lanzó la versión sin Kinect a 399 dólares.", leccion: "La PS4 ganó la generación desde el primer día: más de 117 millones frente a unos 58 millones de Xbox One.", u: "https://en.wikipedia.org/wiki/Xbox_One" },
    { m: "xbox", a: "2017", t: "Kinect", que: "La cámara de movimiento que Microsoft hizo obligatoria en la Xbox One.", costo: "Pasó de pieza central a accesorio opcional en 2014, y luego Microsoft dejó de fabricarla.", leccion: "Encareció la consola sin juegos que la justificaran.", u: "https://en.wikipedia.org/wiki/Kinect" },
    { m: "xbox", a: "2024", t: "Despidos y cierres de estudios", que: "Tras comprar Activision Blizzard, Microsoft despidió a 1.900 personas de su división de juegos en enero de 2024. El 7 de mayo cerró Arkane Austin, Tango Gameworks y Alpha Dog.", costo: "En julio de 2025 llegaron otros recortes: cerca de 2.000 personas de juegos entre 9.000 despidos de Microsoft, y se cancelaron el reinicio de Perfect Dark, que llevó al cierre de The Initiative, y Everwild.", leccion: "Tango Gameworks había lanzado Hi-Fi Rush, uno de los juegos mejor recibidos de Xbox. Los recortes golpearon su imagen ante jugadores y desarrolladores.", u: "https://en.wikipedia.org/wiki/Xbox_(division)" },
    { m: "xbox", a: "2025", t: "Todo más caro", que: "Microsoft subió varias veces el precio de sus consolas: en EE. UU., la Series X pasó de 499,99 a 649,99 dólares y la Series S de 299,99 a 399,99. Game Pass Ultimate subió a 30 dólares al mes en octubre de 2025.", costo: "Los ingresos por consolas cayeron 29 %, 32 % y 33 % en tres trimestres seguidos de su año fiscal 2026, por menos consolas vendidas.", leccion: "Según Bloomberg, las alzas responden a la exigencia de un margen de ganancia del 30 % para la división tras la compra de Activision Blizzard.", u: "https://www.microsoft.com/en-us/investor/earnings/fy-2026-q3/more-personal-computing-performance" }
  ]
};
