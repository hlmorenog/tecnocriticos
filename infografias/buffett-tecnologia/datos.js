/* Datos de la infografía «Warren Buffett y la tecnología» (2 de diciembre de 2026).
   Cada hito tiene un tipo: apuesta (invirtió), duda (escepticismo), error (lo que reconoció como error) o vida (contexto y legado).
   Todo está contado en estilo indirecto; las fuentes están en la ficha de la infografía. */
window.BUF = {
  tipos: {
    apuesta: { n: "Apuestas", c: "#00875A" },
    duda: { n: "Escepticismo", c: "#E0662B" },
    error: { n: "Errores que admitió", c: "#6A4CE2" },
    vida: { n: "Vida y legado", c: "#8a8a85" }
  },

  hitos: [
    { a: "1930", t: "vida", h: "Nace en Omaha", d: "Warren Buffett nace el 30 de agosto en Omaha, Nebraska, la ciudad donde vivió toda su vida y desde la que dirigió Berkshire Hathaway." },
    { a: "1965", t: "vida", h: "Toma el control de Berkshire Hathaway", d: "Compra una textilera en declive y la convierte, con los años, en un conglomerado de seguros, ferrocarriles, energía e inversiones." },
    { a: "1999", t: "duda", h: "Advierte contra la euforia de internet", d: "En plena burbuja puntocom, en una charla en Sun Valley, sostiene que las acciones no podrán cumplir lo que el público espera y recuerda que el auto y la aviación cambiaron el mundo, pero pocos inversionistas se hicieron ricos con ellos. No compra empresas de internet." },
    { a: "2001", t: "duda", h: "Se burla de la «nueva economía»", d: "En su carta a los accionistas sobre el año 2000, tras el estallido de la burbuja, ironiza con que Berkshire entró al siglo XXI con industrias de punta como ladrillos, alfombras, aislantes y pintura." },
    { a: "2006", t: "vida", h: "Su fortuna se une a la de Bill Gates", d: "Anuncia que donará la mayor parte de sus acciones de Berkshire, y que la porción más grande irá a la fundación de Bill y Melinda Gates, su amigo y compañero de bridge." },
    { a: "2008", t: "apuesta", h: "Compra el 10 % de BYD", d: "En plena crisis financiera, Berkshire paga unos 230 millones de dólares por el 10 % del fabricante chino de baterías y carros eléctricos. Fue una de sus pocas apuestas en tecnología fuera de EE. UU." },
    { a: "2011", t: "apuesta", h: "Su primera gran apuesta tecnológica: IBM", d: "Revela que compró cerca de 11.000 millones de dólares en acciones de IBM, alrededor del 5,5 % de la empresa. Sorprende porque por años dijo que no invertía en tecnología porque no la entendía." },
    { a: "2013", t: "vida", h: "Un celular de tapa y un solo correo", d: "Se reporta que usa un viejo celular Nokia de tapa y que en toda su vida envió un solo correo electrónico." },
    { a: "2016", t: "apuesta", h: "Berkshire empieza a comprar Apple", d: "Revela una compra de 9,8 millones de acciones de Apple, hecha por uno de sus gestores. Con los años, Apple se convierte en la mayor inversión en bolsa de Berkshire." },
    { a: "2017", t: "error", h: "Admite que se equivocó con Google y Amazon", d: "Reconoce que no compró Google aunque GEICO, su aseguradora, le pagaba entre 10 y 11 dólares por clic, y dice que fue un tonto por no ver el ascenso de Amazon. Ese año también empieza a vender IBM." },
    { a: "2018", t: "duda", h: "El bitcoin, «veneno para ratas al cuadrado»", d: "Califica así al bitcoin y anticipa que la fiebre de las criptomonedas terminará mal. Ese año se conoce que Berkshire vendió casi todo IBM: redujo la posición en 94 % en el cuarto trimestre de 2017." },
    { a: "2019", t: "apuesta", h: "Berkshire compra Amazon", d: "Uno de sus gestores compra acciones de Amazon por unos 860 millones de dólares. Buffett aclara que la decisión no fue suya." },
    { a: "2020", t: "vida", h: "Cambia el celular de tapa por un iPhone", d: "A los 89 años cuenta que dejó su teléfono de tapa por un iPhone 11." },
    { a: "2022", t: "duda", h: "No pagaría 25 dólares por todo el bitcoin del mundo", d: "Explica que el bitcoin no produce nada: a diferencia de una finca o de un edificio, no genera ingresos, y para sacarle valor habría que vendérselo a otro." },
    { a: "2023", t: "duda", h: "Compara la inteligencia artificial con la bomba atómica", d: "En la asamblea de Berkshire dice que la IA podrá hacer cosas asombrosas, pero que no se puede «desinventar», y la compara con el arma nuclear." },
    { a: "2024", t: "duda", h: "Ve un deepfake de sí mismo", d: "Cuenta que vio un video falso hecho con IA de él mismo, tan creíble que habría podido engañarlo, y advierte que las estafas con IA serán una industria de enorme crecimiento." },
    { a: "2024", t: "apuesta", h: "Empieza a vender Apple", d: "Berkshire comienza a reducir su posición en Apple: entre finales de 2023 y el tercer trimestre de 2025 pasa de 906 a 238 millones de acciones. Aun así, Apple sigue siendo su mayor inversión en bolsa." },
    { a: "2025", t: "apuesta", h: "Sale de BYD y entra a Alphabet", d: "Berkshire confirma que vendió todo BYD, tras 17 años y una ganancia de más de 20 veces. En noviembre revela una participación de unos 4.340 millones de dólares en Alphabet, la matriz de Google: la empresa que él mismo lamentó no haber comprado." },
    { a: "2025", t: "vida", h: "Anuncia su retiro", d: "En mayo pide a la junta nombrar a Greg Abel como director ejecutivo de Berkshire desde el 1 de enero de 2026. En septiembre de 2026 deja también la presidencia de la junta." },
    { a: "2026", t: "vida", h: "Muere a los 96 años", d: "Berkshire Hathaway confirma su muerte el 1 de diciembre. Apple le dedica su página de inicio, y Tim Cook, exdirector ejecutivo de la empresa, recuerda que Buffett creyó en Apple cuando otros no lo hacían." }
  ],

  apuestas: [
    { n: "BYD", s: "Carros eléctricos y baterías", e: "2008", sal: "2025", txt: "Unos 230 millones de dólares por el 10 %. Lo vendió todo tras multiplicar su valor más de 20 veces.", ok: true },
    { n: "IBM", s: "Servicios y computación", e: "2011", sal: "2017-2018", txt: "Cerca de 11.000 millones de dólares. Él mismo lo reconoció como un error y vendió casi todo.", ok: false },
    { n: "Apple", s: "Celulares y servicios", e: "2016", sal: "Aún la conserva", txt: "Empezó con 9,8 millones de acciones y llegó a ser su mayor inversión en bolsa. Desde 2024 vendió cerca de tres cuartas partes.", ok: true },
    { n: "Amazon", s: "Comercio electrónico y nube", e: "2019", sal: "—", txt: "Unos 860 millones de dólares, comprados por uno de sus gestores, dos años después de decir que fue un tonto por no haberla comprado.", ok: null },
    { n: "Alphabet", s: "Google", e: "2025", sal: "—", txt: "Unos 4.340 millones de dólares, ocho años después de admitir que se equivocó al no comprar Google.", ok: null }
  ],


  /* Juego «¿Apostó o desconfió?»: r es la respuesta correcta (apuesta o duda). */
  juego: [
    { q: "Las acciones de internet, en plena burbuja de 1999", r: "duda", ex: "Desconfió. Dijo que las acciones no podrían cumplir lo que el público esperaba y no compró empresas de internet." },
    { q: "Un fabricante chino de carros eléctricos, en 2008", r: "apuesta", ex: "Apostó. Compró el 10 % de BYD por unos 230 millones de dólares y lo vendió todo en 2025, tras multiplicar su valor más de 20 veces." },
    { q: "IBM, en 2011", r: "apuesta", ex: "Apostó cerca de 11.000 millones de dólares. Años después lo reconoció como un error y vendió casi todo." },
    { q: "El bitcoin", r: "duda", ex: "Desconfió. Lo llamó veneno para ratas al cuadrado y dijo que no pagaría 25 dólares por todo el bitcoin del mundo." },
    { q: "Apple, en 2016", r: "apuesta", ex: "Apostó. Berkshire empezó a comprar y Apple llegó a ser su mayor inversión en bolsa." },
    { q: "La inteligencia artificial", r: "duda", ex: "Desconfió. La comparó con la bomba atómica y advirtió que disparará las estafas." }
  ],

  /* Cuánto tiempo mantuvo cada inversión. h: año de salida; null = la mantenía según los últimos registros consultados; "?" = sin dato de venta confirmado. */
  tenencias: [
    { n: "BYD", d: 2008, h: 2025, ok: true, nota: "Lo vendió todo tras multiplicar su valor más de 20 veces." },
    { n: "IBM", d: 2011, h: 2018, ok: false, nota: "Vendió casi todo entre 2017 y 2018 y lo reconoció como error." },
    { n: "Apple", d: 2016, h: null, ok: true, nota: "Sigue siendo la mayor inversión en bolsa de Berkshire, aunque vendió cerca de tres cuartas partes." },
    { n: "Amazon", d: 2019, h: "?", ok: null, nota: "La compró uno de sus gestores. No encontramos un dato confirmado de venta total." },
    { n: "Alphabet", d: 2025, h: null, ok: null, nota: "La mantenía en los registros de fin de 2025." }
  ],

  cifras: [
    { b: "96", s: "años" },
    { b: "2011", s: "primera apuesta tech" },
    { b: "25 USD", s: "no los pagaría por todo el bitcoin del mundo" }
  ]
};
