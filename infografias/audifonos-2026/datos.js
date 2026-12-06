/* Datos de la infografía «¿Qué audífonos son para ti?». Sin marcas: solo tipos.
   Fuentes: Wikipedia («Headphones» y «Bone conduction») y OMS (preguntas y respuestas sobre escucha segura). */
window.AUDD = {
  fichas: {
    over: {
      donde: "Rodean toda la oreja con almohadillas ovaladas o circulares.",
      como: "La copa encierra la oreja y puede sellar contra la cabeza para frenar el ruido de afuera.",
      bien: ["Si son cerrados, aíslan el ruido y dan bajos más fuertes", "Si son abiertos, suenan más naturales, como unos parlantes"],
      mal: ["Por su tamaño pueden ser pesados", "Necesitan una buena diadema y buenas almohadillas para no incomodar", "Los abiertos dejan escapar el sonido: los oyen quienes están cerca"],
      para: "Escuchar en casa o en la oficina durante horas; viajar, si traen cancelación de ruido.",
      aisla: 3, entorno: 1, tamano: 4, canal: false,
    },
    on: {
      donde: "Se apoyan sobre la oreja, sin rodearla.",
      como: "Las almohadillas presionan la oreja; una diadema las sostiene.",
      bien: ["Más pequeños y livianos que los over-ear", "Más fáciles de llevar en el bolso"],
      mal: ["Aíslan menos el ruido de afuera que los over-ear", "La presión sobre la oreja puede incomodar en sesiones largas"],
      para: "Uso diario en movimiento cuando no se quiere cargar unos audífonos grandes.",
      aisla: 2, entorno: 2, tamano: 3, canal: false,
    },
    in: {
      donde: "Entran en el canal del oído, con puntas de silicona, elastómero o espuma.",
      como: "La punta sella el canal como un tapón: el aislamiento es pasivo, no necesita batería.",
      bien: ["Son los que más aíslan sin electrónica: de 10 a 15 decibeles", "Pequeños y fáciles de llevar", "Los monitores in-ear los usan músicos e ingenieros de sonido", "Algunos tienen micrófonos para dejar pasar el sonido de afuera cuando hace falta"],
      mal: ["Se pueden salir del oído", "En la calle casi no dejan oír el tráfico, un riesgo al caminar o montar en bici"],
      para: "Transporte público, gimnasio, tocar en vivo, y concentrarse en lugares ruidosos.",
      aisla: 4, entorno: 0, tamano: 1, canal: true,
    },
    boton: {
      donde: "Se quedan a la entrada del oído, frente al canal, sin entrar en él.",
      como: "Descansan en la oreja externa y dejan pasar el sonido del ambiente.",
      bien: ["Pequeños y prácticos", "Dejan oír lo que pasa alrededor"],
      mal: ["Casi no aíslan el ruido", "En lugares ruidosos tientan a subir el volumen, y eso aumenta el riesgo de perder audición", "A muchas personas les resultan incómodos"],
      para: "Llamadas, podcasts y música en lugares tranquilos, cuando se quiere seguir oyendo el entorno.",
      aisla: 1, entorno: 3, tamano: 1, canal: false,
    },
    osea: {
      donde: "Rodean la parte de atrás de la cabeza y se apoyan delante de la oreja.",
      como: "Vibran sobre los huesos del cráneo, que llevan el sonido al oído interno sin pasar por el canal.",
      bien: ["Dejan el canal auditivo libre: oyes la calle mientras escuchas", "No meten nada en el oído"],
      mal: ["No aíslan nada del ruido de afuera", "El hueso transmite mejor los sonidos graves que los agudos"],
      para: "Correr, caminar o montar en bici sin dejar de oír el tráfico.",
      aisla: 0, entorno: 4, tamano: 2, canal: false,
    },
  },
  usos: [
    { k: "calle", t: "Correr o montar en bici en la calle", ico: "🚲", r: ["osea", "boton"], por: "Necesitas oír el tráfico: los de conducción ósea dejan el canal libre y los de botón casi no aíslan. Los in-ear tapan el canal y no te dejan oír lo que pasa." },
    { k: "viaje", t: "Viajar en avión, bus o metro", ico: "✈", r: ["over", "in"], por: "Hay ruido constante de motor. Los over-ear cerrados y los in-ear aíslan más, y la cancelación activa funciona mejor con ese tipo de ruido constante y grave." },
    { k: "oficina", t: "Concentrarte en la oficina o al estudiar", ico: "✎", r: ["over", "in"], por: "Buscas bloquear voces y ruido. Los cerrados y los in-ear dan el mayor aislamiento pasivo; la cancelación activa ayuda menos con las voces." },
    { k: "casa", t: "Escuchar música con detalle en casa", ico: "♪", r: ["over"], por: "Los over-ear abiertos dan un sonido más natural, como de parlantes. A cambio, se escuchan afuera y dejan entrar el ruido, así que funcionan mejor en un lugar tranquilo." },
    { k: "escena", t: "Tocar en un escenario", ico: "★", r: ["in"], por: "Músicos e ingenieros de sonido usan monitores in-ear: entran en el canal y son los que más aíslan sin electrónica, algo clave con el volumen de un escenario." },
    { k: "llamadas", t: "Llamadas y podcasts en un lugar tranquilo", ico: "☎", r: ["boton", "on"], por: "En silencio no hace falta aislar: los de botón y los on-ear son livianos y te dejan oír a quien está contigo." },
  ],
  oms: { db: 80, horas: 40, db2: 90, horas2: 4, volumen: 60 },
  fuentes: [
    { nombre: "Wikipedia: Headphones (tipos, aislamiento y cancelación de ruido)", url: "https://en.wikipedia.org/wiki/Headphones" },
    { nombre: "Wikipedia: Bone conduction", url: "https://en.wikipedia.org/wiki/Bone_conduction" },
    { nombre: "OMS: Sordera y pérdida de audición, escucha segura (preguntas y respuestas)", url: "https://www.who.int/news-room/questions-and-answers/item/deafness-and-hearing-loss-safe-listening" },
  ],
};
