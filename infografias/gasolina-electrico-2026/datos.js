/* Datos de la infografía «Gasolina o eléctrico: cuánto cuesta rodar en Colombia».
   Revisados el 14 de diciembre de 2026. Cada cifra lleva su fuente. Los cálculos son de Tecnocríticos. */
window.GE = {
  revisado: "14 de diciembre de 2026",

  /* El mismo carro con dos motores: precios sugeridos por Renault Colombia (14 de diciembre de 2026). */
  carros: {
    gasolina: {
      nombre: "Renault Kwid", version: "1.0 a gasolina", precio: 49990000, precioTxt: "$49.990.000",
      rinde: 63, rindeTxt: "63 km por galón",
      rindeNota: "Consumo en ciclo mixto medido por El Carro Colombiano en su prueba (60 en ciudad y 67 en carretera). Autocosmos midió 65 km por galón en 300 km, sobre todo en Bogotá.",
      color: "#C0392B"
    },
    electrico: {
      nombre: "Renault Kwid E-Tech", version: "eléctrico, batería de 26,8 kWh", precio: 72990000, precioTxt: "$72.990.000",
      rinde: 14.2, rindeTxt: "14,2 kWh cada 100 km",
      rindeNota: "Consumo medido por El Carro Colombiano en 268 km por Santander, con montaña y carretera. En ciudad, pruebas en Argentina midieron unos 10 kWh cada 100 km.",
      color: "#00875A"
    }
  },

  /* Gasolina corriente, precio de referencia por galón en diciembre de 2026 (congelado del 1 al 31 de diciembre). */
  gasolina: {
    promedio: 16211,
    promedioNota: "Promedio del precio de venta al público en las 13 principales ciudades, según el Ministerio de Minas y Energía, citado por Infobae.",
    ciudades: [
      ["Villavicencio", 16431], ["Cali", 16339], ["Bogotá", 16331], ["Manizales", 16304], ["Pereira", 16276],
      ["Medellín", 16251], ["Ibagué", 16245], ["Montería", 16171], ["Bucaramanga", 16089], ["Barranquilla", 15964],
      ["Cartagena", 15921], ["Cúcuta", 14281], ["Pasto", 13920]
    ]
  },

  /* Dónde cargas: precio del kWh. */
  carga: [
    { id: "casa", t: "En casa, estratos 1 a 4 (Bogotá)", kwh: 1016.94, corto: "Casa, estratos 1 a 4",
      nota: "Tarifa plena de Enel en Bogotá, noviembre de 2026. En los estratos 1, 2 y 3 el subsidio cubre solo los primeros 130 kWh del mes: lo que gasta el carro por encima de eso se paga a $1.016,94." },
    { id: "casa56", t: "En casa, estratos 5 y 6 (Bogotá)", kwh: 1220.33, corto: "Casa, estratos 5 y 6",
      nota: "Tarifa de Enel en Bogotá para estratos 5 y 6, con la contribución del 20 %, noviembre de 2026." },
    { id: "epm-lenta", t: "Cargador público lento de EPM (Medellín)", kwh: 1364.2, corto: "EPM, carga lenta",
      nota: "Tarifa de EPM para noviembre de 2026, según su información de movilidad eléctrica citada por Portafolio." },
    { id: "enel-rapida", t: "Cargador rápido de Enel (Bogotá)", kwh: 1450, corto: "Enel, carga rápida",
      nota: "Referencia de la red de carga rápida de Enel en Bogotá, citada por Portafolio en noviembre de 2026." },
    { id: "epm-rapida", t: "Cargador rápido de EPM (Medellín)", kwh: 1769.3, corto: "EPM, carga rápida",
      nota: "Tarifa de EPM para noviembre de 2026, según su información de movilidad eléctrica citada por Portafolio." }
  ],

  /* Lo que dice la ley (Ley 1964 de 2019). */
  ley: [
    { ico: "1%", t: "Impuesto vehicular", txt: "La tarifa para un eléctrico no puede pasar del 1 % del valor comercial del carro (artículo 3). Las ciudades pueden dar descuentos adicionales (artículo 5)." },
    { ico: "−10%", t: "SOAT", txt: "Las aseguradoras deben descontar el 10 % de la prima del SOAT a los carros eléctricos (artículo 4)." },
    { ico: "∞", t: "Pico y placa", txt: "Los eléctricos están exentos de pico y placa, día sin carro y restricciones ambientales, salvo las que se fijen por seguridad (artículo 6)." },
    { ico: "P", t: "Parqueaderos", txt: "En las ciudades grandes, entidades públicas y comercios deben reservar al menos el 2 % de sus plazas para eléctricos (artículo 7)." }
  ],

  /* Lo que la cuenta no incluye. */
  fuera: [
    "La diferencia de precio de compra: $23.000.000 entre los dos Kwid.",
    "La instalación de un cargador en casa o un aumento de carga, si hace falta.",
    "Las pérdidas de energía al cargar, que suben un poco el costo del eléctrico.",
    "El mantenimiento, el seguro todo riesgo y el impuesto vehicular, que dependen del carro y de la ciudad.",
    "El precio de la gasolina de 2027: el Gobierno lo revisará en enero."
  ],

  fuentes: [
    ["Renault Colombia: Kwid", "https://www.renault.com.co/vehiculos/kwid.html"],
    ["Renault Colombia: Kwid E-Tech", "https://www.renault.com.co/electricos/kwid-etech.html"],
    ["El Carro Colombiano: prueba del Renault Kwid", "https://www.elcarrocolombiano.com/pruebas/renault-kwid-a-prueba-el-nuevo-carro-popular-de-colombia-al-desnudo-video/"],
    ["Autocosmos: Renault Kwid, eficiente en consumo", "https://noticias.autocosmos.com.co/2019/06/18/renault-kwid-agil-y-eficiente-en-consumo-de-combustible"],
    ["El Carro Colombiano: prueba del Kwid E-Tech", "https://www.elcarrocolombiano.com/pruebas/renault-kwid-e-tech-a-prueba-cumple-con-la-autonomia-prometida-video/"],
    ["Infobae: precios de la gasolina en diciembre de 2026", "https://www.infobae.com/colombia/2026/12/03/gasolina-en-colombia-villavicencio-cali-y-bogota-tienen-los-precios-mas-altos-en-diciembre-de-2026/"],
    ["Radio Hoy: la gasolina por ciudad en diciembre", "https://www.radiohoy.com/2026/12/01/gasolina-y-acpm-congelan-sus-precios-en-diciembre-asi-queda-el-galon-en-las-principales-ciudades-de-colombia/837663/"],
    ["Portafolio: cuánto cuesta cargar un eléctrico", "https://www.portafolio.co/negocios/vehiculo/tiene-carro-electrico-esto-es-lo-que-puede-costar-cargarlo-en-una-estacion-y-en-su-casa-en-colombia-506978"],
    ["Aptologia: el kWh en Bogotá por estrato (datos de Enel)", "https://www.aptologia.com/cuanto-cuesta-la-luz/bogota"],
    ["Ley 1964 de 2019 (Secretaría del Senado)", "http://www.secretariasenado.gov.co/senado/basedoc/ley_1964_2019.html"]
  ]
};
