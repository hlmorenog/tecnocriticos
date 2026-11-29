/* Datos de la infografía «30 años de celulares» (noviembre de 2026).
   Dos medidas distintas que no se mezclan:
   - USO: cuota de uso en la web de StatCounter (páginas vistas desde celulares). Mide los equipos que se usan, no los que se venden.
   - VENTAS: cuota de ventas o envíos de Gartner, IDC y Canalys en un periodo concreto.
   Cifras en porcentaje. */
window.CEL = {
  /* Colores fijos por sistema (validados para daltonismo en pares contiguos). */
  so: {
    android: { n: "Android", c: "#00a86b", de: "Google", desde: "2008" },
    ios: { n: "iOS", c: "#257de0", de: "Apple", desde: "2007" },
    symbian: { n: "Symbian", c: "#f47230", de: "Nokia y Symbian Ltd.", desde: "1997" },
    blackberry: { n: "BlackBerry OS", c: "#6a4ce2", de: "RIM (BlackBerry)", desde: "1999" },
    s40: { n: "Series 40", c: "#f2a600", de: "Nokia", desde: "1999" },
    windows: { n: "Windows", c: "#ee7fac", de: "Microsoft", desde: "2000" },
    palm: { n: "Palm OS", c: "#8d6e4f", de: "Palm", desde: "1996" },
    otros: { n: "Otros", c: "#c9c9c3", de: "", desde: "" }
  },

  /* StatCounter, cuota de uso mundial en celulares, promedio anual. 2026: enero a noviembre. */
  uso: {
    fuente: "StatCounter Global Stats, cuota de uso de sistemas operativos en celulares, mundial, promedio anual (2026: hasta noviembre)",
    series: ["android", "ios", "symbian", "blackberry", "s40", "windows"],
    anios: [
      [2009, 2.66, 37.55, 39.18, 9.01, 0, 1.91],
      [2010, 9.42, 27.23, 34.51, 17.64, 0, 0.47],
      [2011, 20.11, 23.6, 33.53, 12.32, 0, 0.58],
      [2012, 28.75, 25.21, 19.03, 5.34, 11.16, 1],
      [2013, 40.97, 25.11, 7.12, 3.74, 14.07, 1.66],
      [2014, 55.43, 24.75, 2.79, 1.88, 8.11, 2.43],
      [2015, 66.29, 20.86, 1.22, 1.23, 4.06, 2.37],
      [2016, 71.58, 19.98, 0.53, 0.78, 1.81, 1.81],
      [2017, 75.45, 20.41, 0.21, 0.31, 0.67, 0.92],
      [2018, 76.94, 20.87, 0.11, 0.11, 0.3, 0.48],
      [2019, 75.69, 22.77, 0.03, 0.04, 0.11, 0.21],
      [2020, 73.16, 26.31, 0.01, 0.01, 0.02, 0.06],
      [2021, 71.98, 27.38, 0, 0.01, 0.02, 0.02],
      [2022, 71.56, 27.88, 0, 0, 0.01, 0.02],
      [2023, 70.37, 29.06, 0.01, 0, 0.01, 0.02],
      [2024, 71.66, 27.85, 0, 0, 0, 0.02],
      [2025, 72.77, 26.94, 0, 0, 0, 0.01],
      [2026, 69.2, 30.7, 0, 0, 0, 0.01]
    ]
  },

  /* Ventas o envíos: fotos de momentos concretos, de distintas consultoras. */
  ventas: [
    { p: "2000", t: "Agendas electrónicas (PDA), no celulares", f: "IDC, vía The Register", u: "https://www.theregister.com/2000/11/29/pocketpc_takes_marketshare_from_palm/",
      d: [["palm", 74], ["windows", 18], ["otros", 8]], nota: "Windows: Pocket PC. Así era el mercado antes del smartphone: Palm dominaba los aparatos de bolsillo." },
    { p: "2006", t: "Smartphones vendidos en el año: 64 millones", f: "Canalys, vía All About Symbian", u: "https://allaboutsymbian.com/news/item/4887_Symbian_worldwide_smartphone_s.php",
      d: [["symbian", 67], ["otros", 33]], nota: "Nokia sola tenía el 50 % del mercado de smartphones." },
    { p: "3T 2007", t: "Smartphones vendidos en el trimestre", f: "Gartner, vía Hexus", u: "https://hexus.net/business/items/economic-indicators/16515-gartner-says-worldwide-smartphone-sales-reached-its-lowest-growth-rate-with-115-per-cent-increase-third-quarter-2008/",
      d: [["symbian", 63.1], ["windows", 12.8], ["blackberry", 9.7], ["ios", 3.4], ["otros", 11]], nota: "El iPhone acababa de salir, en junio de 2007. Windows: Windows Mobile." },
    { p: "3T 2008", t: "Smartphones vendidos en el trimestre", f: "Gartner, vía Hexus", u: "https://hexus.net/business/items/economic-indicators/16515-gartner-says-worldwide-smartphone-sales-reached-its-lowest-growth-rate-with-115-per-cent-increase-third-quarter-2008/",
      d: [["symbian", 49.8], ["blackberry", 15.9], ["ios", 12.9], ["windows", 11.1], ["otros", 10.3]], nota: "En un año, Symbian perdió 13 puntos y el iPhone ganó casi 10." },
    { p: "2010", t: "Smartphones vendidos en el año: 297 millones", f: "Gartner, vía Music Ally", u: "https://musically.com/2011/02/10/gartner-breaks-down-2010-smartphone-sales-by-os/",
      d: [["symbian", 37.6], ["android", 22.7], ["blackberry", 16], ["ios", 15.7], ["windows", 4.2], ["otros", 3.8]], nota: "Último año en que Symbian fue el más vendido. Android ya era segundo." },
    { p: "2013", t: "Smartphones vendidos en el año: 968 millones", f: "Gartner, vía Silicon UK", u: "https://www.silicon.co.uk/workspace/gartner-smartphones-android-ios-139065",
      d: [["android", 78.4], ["ios", 15.6], ["windows", 3.2], ["otros", 2.8]], nota: "En cinco años Android pasó de no existir a 3 de cada 4 ventas." },
    { p: "4T 2016", t: "Smartphones vendidos en el trimestre", f: "Gartner, vía GSMArena", u: "https://www.gsmarena.com/gartner_apple_topped_smartphone_market_in_q4_2016_blackberry_os_market_share_reduced_to_00-news-23446.php",
      d: [["android", 81.7], ["ios", 17.9], ["windows", 0.3], ["otros", 0.1]], nota: "BlackBerry OS: 0,0 %. Windows: 0,3 %. Quedaban dos." }
  ],

  /* Línea de tiempo. */
  hitos: [
    { a: 1996, so: "palm", t: "Nace Palm OS", d: "Palm lanza el sistema de su agenda electrónica Pilot. En 2000 Palm tenía el 74 % de esos aparatos, según IDC." },
    { a: 1997, so: "symbian", t: "Nace EPOC32, el futuro Symbian", d: "De Psion. En 1998 pasa a Symbian Ltd., con Nokia como socio principal." },
    { a: 1999, so: "blackberry", t: "Nace BlackBerry OS", d: "Llega en el BlackBerry 850, un buscapersonas con correo. El teclado y el correo empresarial la harán famosa." },
    { a: 2000, so: "windows", t: "Microsoft entra con Pocket PC", d: "Su versión para celulares será Windows Mobile." },
    { a: 2006, so: "symbian", t: "Symbian, el rey: 67 %", d: "De los 64 millones de smartphones vendidos ese año, dos de cada tres usaban Symbian (Canalys)." },
    { a: 2007, so: "ios", t: "Llega el iPhone", d: "Pantalla táctil sin teclado y, desde 2008, la App Store." },
    { a: 2008, so: "android", t: "Llega Android", d: "El primer celular Android sale en 2008. Google lo da gratis a los fabricantes." },
    { a: 2009, so: "palm", t: "Palm abandona Palm OS", d: "La marca apuesta por webOS, que tampoco sobrevive." },
    { a: 2010, so: "windows", t: "Nace Windows Phone", d: "El 21 de octubre. Microsoft reemplaza a Windows Mobile y se alía con Nokia." },
    { a: 2012, so: "android", t: "Android, primero", d: "En el uso en la web, Android pasa a Symbian y a iOS en 2012 y no vuelve a soltar el primer puesto (StatCounter)." },
    { a: 2013, so: "blackberry", t: "Llega BlackBerry 10", d: "Reemplaza a BlackBerry OS. Ese año Android ya es el 78 % de las ventas (Gartner)." },
    { a: 2017, so: "windows", t: "Microsoft entierra Windows Phone", d: "Deja de desarrollarlo el 11 de julio de 2017. El soporte de Windows 10 Mobile termina en enero de 2020." },
    { a: 2019, so: "otros", t: "Nace HarmonyOS", d: "Huawei lo presenta el 9 de agosto, tras las sanciones de Estados Unidos que le cortaron los servicios de Google." },
    { a: 2022, so: "blackberry", t: "Se apaga BlackBerry", d: "El 4 de enero de 2022 terminan los servicios de BlackBerry OS y BlackBerry 10." },
    { a: 2024, so: "otros", t: "HarmonyOS se separa de Android", d: "Hasta la versión 4 usaba código de Android; HarmonyOS NEXT ya no ejecuta apps de Android." },
    { a: 2026, so: "ios", t: "Dos sistemas, casi todo el mercado", d: "Android e iOS suman el 99,9 % del uso en la web en celulares (StatCounter)." }
  ],

  /* StatCounter, cuota de uso por marca (vendedor), mundial, promedio anual. */
  marcas: {
    fuente: "StatCounter Global Stats, cuota de uso por fabricante en celulares, mundial, promedio anual (2026: hasta noviembre)",
    lista: [
      { id: "samsung", n: "Samsung", c: "#257de0", so: "Android (antes, también Bada y Windows Phone)" },
      { id: "apple", n: "Apple", c: "#3d3d3a", so: "iOS" },
      { id: "nokia", n: "Nokia", c: "#f47230", so: "Symbian, Series 40, Windows Phone; luego Android" },
      { id: "rim", n: "BlackBerry (RIM)", c: "#6a4ce2", so: "BlackBerry OS y 10; al final, Android" },
      { id: "xiaomi", n: "Xiaomi", c: "#f2a600", so: "Android con MIUI, hoy HyperOS" },
      { id: "huawei", n: "Huawei", c: "#ec4647", so: "Android y, desde 2019, HarmonyOS" },
      { id: "oppo", n: "Oppo", c: "#00a86b", so: "Android con ColorOS" },
      { id: "vivo", n: "Vivo", c: "#ee7fac", so: "Android con OriginOS o Funtouch OS" },
      { id: "motorola", n: "Motorola", c: "#00b8c4", so: "Android" }
    ],
    /* año, samsung, apple, nokia, rim, xiaomi, huawei, oppo, vivo, motorola, desconocido */
    anios: [
      [2010, 4.57, 28.77, 36.87, 19.93, 0, 0, 0, 0, 0.68, 0],
      [2011, 11, 27.51, 38.44, 14.38, 0, 0, 0, 0, 0.98, 0],
      [2012, 18.96, 24.39, 29.27, 5.22, 0.01, 0.52, 0, 0, 1.61, 9.25],
      [2013, 25.47, 24.01, 21.4, 3.65, 0.04, 0.81, 0, 0, 1.34, 11.89],
      [2014, 32.26, 23.93, 13.33, 1.9, 0.19, 1.25, 0.1, 0, 1.87, 10.14],
      [2015, 31.94, 20.2, 9.19, 1.25, 0.72, 1.97, 0.44, 0, 2.2, 12.18],
      [2016, 32.38, 19.29, 5.48, 0.8, 1.18, 3.39, 0.7, 0, 2.19, 14.67],
      [2017, 32.99, 19.65, 2.54, 0.32, 3.31, 4.47, 2.8, 0, 2.24, 7.72],
      [2018, 30.77, 20.47, 1.5, 0.12, 6.57, 6.54, 4.01, 0, 2.74, 6.44],
      [2019, 31.6, 22.71, 1.08, 0.04, 7.8, 9.13, 4.4, 0.04, 2.6, 4.01],
      [2020, 30.59, 26.28, 0.74, 0.02, 8.68, 10.54, 4.6, 0.38, 2.36, 1.89],
      [2021, 27.79, 27.34, 0.61, 0.01, 10.87, 8.48, 5.38, 4.17, 2.22, 2.45],
      [2022, 28.06, 27.85, 0.49, 0.01, 12.5, 5.97, 5.54, 4.31, 2.46, 2.38],
      [2023, 25.43, 29.02, 0.42, 0, 11.6, 4.06, 6.16, 5.16, 2.21, 5.25],
      [2024, 23.53, 27.81, 0.32, 0, 11.59, 3.21, 5.83, 5.49, 2.42, 6.89],
      [2025, 21.8, 26.91, 0.21, 0, 11.03, 2.51, 5.84, 6.09, 3.11, 8.85],
      [2026, 20.49, 30.69, 0.14, 0, 9.96, 1.65, 6.07, 6.09, 3.4, 8.94]
    ]
  },

  /* IDC, envíos del tercer trimestre de 2026 (preliminar). */
  idc: {
    fuente: "IDC, Worldwide Quarterly Mobile Phone Tracker, datos preliminares, 14 de octubre de 2026",
    u: "https://www.idc.com/resource-center/press-releases/smartphone-shipments-decline-3q26/",
    total: 255.3, caida: -22.0,
    filas: [
      ["Samsung", 57.8, 22.6, -5.8, "#257de0", "Android"],
      ["Apple", 57.3, 22.4, -4.0, "#3d3d3a", "iOS"],
      ["Xiaomi", 30.7, 12.0, -29.2, "#f2a600", "Android (HyperOS)"],
      ["OPPO", 25.6, 10.0, -34.5, "#00a86b", "Android (ColorOS)"],
      ["vivo", 19.1, 7.5, -31.5, "#ee7fac", "Android"],
      ["Otros", 64.8, 25.4, null, "#c9c9c3", ""]
    ]
  },

  /* StatCounter Colombia, 2025. */
  colombia: { so: [["Android", 76.32], ["iOS", 23.53]], marcas: [["Samsung", 23.87], ["Apple", 23.53], ["Xiaomi", 20.65], ["Motorola", 10.75]] },

  /* Tiendas: Sensor Tower, cuarto trimestre de 2025 (iOS y Google Play; en China solo iOS; sin tiendas Android de terceros). */
  tiendas: {
    fuente: "Sensor Tower, Digital Market Index, cuarto trimestre de 2025",
    descargas: { ios: 9.0, ivar: 1.5, gp: 28.1, gvar: -0.7, total: 37.1 },
    gasto: { ios: 29.1, ivar: 6.8, gp: 14.3, gvar: 15.2, total: 43.4 },
    gastoJuegos: { ios: 12.87, gp: 7.74 }, gastoApps: { ios: 16.21, gp: 6.55 },
    trimestres: [["4T 2024", 39.6, 37.1], ["1T 2025", 39.8, 37.8], ["2T 2025", 41.3, 36.8], ["3T 2025", 42.9, 37.5], ["4T 2025", 43.4, 37.1]],
    seguridad: {
      apple: [
        ["2.200 M US$", "en transacciones potencialmente fraudulentas frenadas en 2025; 11.200 millones en seis años"],
        ["9,1 M", "solicitudes de apps revisadas; más de 2 millones rechazadas"],
        ["193.000", "cuentas de desarrolladores cerradas por fraude"],
        ["1.100 M", "cuentas de clientes fraudulentas bloqueadas al crearse"]
      ],
      google: [
        ["1,75 M", "apps que violaban las políticas frenadas antes de publicarse en 2025"],
        ["80.000", "cuentas de desarrolladores maliciosas vetadas"],
        ["350.000 M", "apps de Android revisadas cada día por Play Protect"],
        ["27 M", "apps maliciosas nuevas detectadas fuera de Google Play"]
      ]
    }
  }
};
