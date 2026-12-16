/* Datos de la infografía «El empleo que viene, 2027-2032».
   Fuente única: Foro Económico Mundial, Future of Jobs Report 2027 (publicado el 3 de diciembre de 2026),
   con su encuesta a más de 1.500 empleadores (mayo a septiembre de 2026). Entre corchetes, la página del informe.
   Los valores con aprox: true se leyeron del gráfico del informe (no vienen escritos en el texto). */
window.FE = {
  revisado: "16 de diciembre de 2026",
  /* [p. 6 y 27] */
  balance: { cubiertos: 1480, creados: 217, desplazados: 128, neto: 89, netoPct: 6, rotacion: 23, cobertura: 48 },
  /* Fig. 2.5 [p. 28]: millones de empleos creados y desplazados por cada grupo de tendencias */
  tendencias: [
    { t: "Transformación tecnológica", c: 75, d: 52, n: 23, col: "#8A3FB5", ej: "IA generativa y agéntica, robótica, infraestructura digital" },
    { t: "Demografía y oferta laboral", c: 33, d: 11, n: 22, col: "#C0392B", ej: "Envejecimiento y poblaciones jóvenes que crecen" },
    { t: "Geopolítica y geoeconomía", c: 21, d: 5, n: 16, col: "#E07B2A", ej: "Aranceles, tensiones y política industrial" },
    { t: "Clima y energía", c: 11, d: 0.994, n: 10, col: "#00875A", ej: "Energías nuevas y adaptación al clima" },
    { t: "Economía y mercados", c: 10, d: 11, n: -1, col: "#2F7FC1", ej: "Intereses altos, bajo crecimiento, costo de vida" }
  ],
  /* Fig. 2.1 [p. 22-24]: crecimiento neto en % de la fuerza laboral actual de cada oficio, 2027-2032 */
  rapidos: [
    ["Especialistas en gestión de seguridad", 44], ["Especialistas en automatización de procesos", 43],
    ["Especialistas en IA y aprendizaje automático", 38], ["Especialistas en internet de las cosas", 35],
    ["Especialistas en almacenes de datos", 35], ["Analistas de seguridad de la información", 34],
    ["Matemáticos, actuarios y estadísticos", 33], ["Enfermeros", 33], ["Ingenieros full stack", 32],
    ["Especialistas en big data", 31], ["Técnicos de radio y televisión", 29],
    ["Especialistas en vehículos autónomos y eléctricos", 28, true], ["Ingenieros de energía solar", 26, true],
    ["Analistas y científicos de datos", 25], ["Ingenieros ambientales", 25, true]
  ],
  caen: [
    ["Trabajadores de correo", -30], ["Digitadores", -26], ["Auxiliares de bodega e inventario", -25],
    ["Desarrolladores web", -22], ["Asistentes administrativos", -22], ["Auxiliares de contabilidad y nómina", -21],
    ["Cajeros de banco", -20, true], ["Secretarias jurídicas", -17, true], ["Probadores de software", -16],
    ["Trabajadores de servicio al cliente", -16], ["Cajeros", -16], ["Artesanos", -15, true],
    ["Operadores de telemercadeo", -14], ["Vendedores puerta a puerta y ambulantes", -14, true], ["Asistentes ejecutivos", -13, true]
  ],
  /* Fig. 2.3 [p. 25-26]: millones de empleos netos */
  masEmpleos: [
    ["Trabajadores agrícolas", 12], ["Obreros de la construcción (oficios)", 10], ["Enfermeros", 8],
    ["Jardineros y viveristas", 8], ["Meseros y personal de comidas", 7], ["Conductores de camión y bus", 5, true],
    ["Trabajo social y consejería", 5], ["Técnicos de salud", 4], ["Procesamiento de alimentos", 4],
    ["Cuidadores personales", 4], ["Pescadores y cazadores", 3], ["Aseo de edificios", 3, true],
    ["Ayudantes de construcción", 2.5, true], ["Repartidores y conductores livianos", 2.5, true], ["Maestros de primaria y preescolar", 2]
  ],
  menosEmpleos: [
    ["Cajeros", -11], ["Auxiliares de bodega e inventario", -5], ["Asistentes administrativos", -5],
    ["Servicio al cliente", -2.6, true], ["Auxiliares de contabilidad y nómina", -2, true], ["Vendedores de tienda", -1.7, true],
    ["Contadores y auditores", -1.2, true]
  ],
  sumaTop: { suben: 81, bajan: 31 },
  /* Fig. 3.1 [p. 35]: % de las habilidades centrales que cambiarán en cinco años, según el año de la encuesta */
  disrupcion: [[2016, 35], [2018, 42], [2020, 57], [2023, 44], [2025, 39], [2027, 40]],
  /* Fig. 3.3 [p. 37]: % de empleadores que consideran central cada habilidad hoy. tipo: t tecnología, h humana, n negocio, e energía, m manual */
  centrales: [
    ["Alfabetización en IA", 53, "t"], ["IA, automatización y uso de datos", 52, "t"], ["Agilidad, flexibilidad y resiliencia", 46, "h"],
    ["Pensamiento analítico y sistémico", 45, "h"], ["Pensamiento creativo", 42, "h"], ["Liderazgo e influencia social", 39, "h"],
    ["Curiosidad y aprendizaje continuo", 39, "h"], ["Colaboración", 39, "h"], ["Alfabetización tecnológica (sin IA)", 33, "t"],
    ["Servicio al cliente", 31, "n"], ["Motivación y autoconocimiento", 30, "h"], ["Escucha activa y empatía", 30, "h"],
    ["Programación", 13, "t"], ["Asistencia y cuidado", 9, "h"], ["Construir e instalar", 6, "m"]
  ],
  /* Fig. 3.6 [p. 43]: aumento neto (% que dice que sube menos % que dice que baja) hacia 2032 */
  suben: [
    ["Alfabetización en IA", 77, "t"], ["IA, automatización y uso de datos", 75, "t"], ["Ciberseguridad y redes", 63, "t"],
    ["Alfabetización tecnológica (sin IA)", 58, "t"], ["Agilidad, flexibilidad y resiliencia", 57, "h"], ["Pensamiento creativo", 55, "h"],
    ["Pensamiento analítico y sistémico", 53, "h"], ["Curiosidad y aprendizaje continuo", 50, "h"], ["Liderazgo e influencia social", 49, "h"],
    ["Colaboración", 44, "h"], ["Programación", 12, "t"], ["Construir e instalar", 0, "m"]
  ],
  tipos: { t: ["Tecnología", "#8A3FB5"], h: ["Humanas", "#1F3D7A"], n: ["Negocio", "#2F7FC1"], e: ["Energía", "#00875A"], m: ["Manuales", "#E07B2A"] },
  /* [p. 7]: si la fuerza laboral del mundo fueran 100 personas, hacia 2032. Colombia: perfil [p. 136] */
  cien: {
    mundo: { sin: 36, puesto: 31, reubicado: 19, fuera: 14 },
    colombia: { sin: 36, puesto: 33, reubicado: 19, fuera: 12 },
    antes: { necesitan2025: 59, fuera2025: 11 }
  },
  /* La IA [p. 6-8 y 91-95] */
  ia: {
    impacto: 60, netoIA: 0.4, despliegue: 79,
    modelos: [
      { t: "Poco o ningún uso", v: 21, col: "#D9D9D4", d: "Sin despliegue previsto o sin una visión clara a 2032." },
      { t: "Ayuda en tareas", v: 15, col: "#7FD1B0", d: "La IA como herramienta para tareas puntuales; el trabajo se organiza igual. Ej.: trabajo social, procesamiento de alimentos." },
      { t: "Ayuda en flujos completos", v: 25, col: "#2FAE7E", d: "Procesos (semi)automáticos bajo supervisión humana. Ej.: vendedores, ingenieros industriales." },
      { t: "Automatización con supervisión", v: 22, col: "#00704B", d: "Sistemas de punta a punta con agentes o robots; la gente supervisa y se dedica al diseño y las relaciones." },
      { t: "Automatización casi total", v: 16, col: "#111111", d: "La persona solo interviene para excepciones y problemas." }
    ],
    productividad: { empresas: 71, empleados: 51, cincoMas: 53, baja: 7 },
    tareas: [
      { t: "Explotar", v: 44, d: "Interpretar lo que analiza la IA y decidir; crear productos y anticipar escenarios." },
      { t: "Operar", v: 30, d: "Dirigir agentes de IA y equipos mixtos de personas y máquinas." },
      { t: "Moldear", v: 28, d: "Construir, entrenar y alimentar herramientas de IA; rediseñar cómo se trabaja." },
      { t: "Asegurar", v: 28, d: "Verificar y corregir lo que produce la IA; auditar y gobernar su uso." }
    ],
    riesgos: [
      { t: "Mal uso de la IA por parte de empleados", ven: null, actuan: 47 },
      { t: "Resultados poco fiables de la IA", ven: null, actuan: 43 },
      { t: "Pérdida de habilidades de la gente", ven: 53, actuan: 29 }
    ]
  },
  /* Estrategias de las empresas [p. 7-8] */
  empresas: [
    ["59 %", "planea rediseñar cargos y pasar a la gente a tareas nuevas"],
    ["50 %", "planea mover personal de oficios que caen a oficios que crecen"],
    ["44 %", "cree que formar a la gente es la mejor vía para sacarle productividad a la IA"],
    ["26 %", "ve en rediseñar cómo se organiza el trabajo la mayor oportunidad con la IA"],
    ["12 %", "cree que le alcanzarán las fuentes tradicionales de talento"],
    ["49 %", "dice que los recién egresados ganan importancia; 35 %, la gente formada fuera de la universidad"],
    ["23 %", "usa el título universitario para evaluar habilidades: la mitad que en 2023"],
    ["14 %", "espera recuperar en tres meses lo que invierte en formar"]
  ],
  /* Perfil de Colombia [p. 135-136]; entre paréntesis, el dato global */
  colombia: {
    disrupcion: [45, 40], rotacion: [21, 23], iaPrimero: [63, 52], crecer: [48, 49], talento: [74, 71],
    tendencias: [["IA generativa y agéntica", 61], ["Ciberseguridad y confianza digital", 48]],
    oficios: [
      ["Especialistas en IA y aprendizaje automático", 41, 38], ["Abogados", -4, 1],
      ["Auxiliares de contabilidad y nómina", -16, -21], ["Digitadores", -19, -25],
      ["Asistentes administrativos", -20, -22], ["Servicio al cliente", -24, -16]
    ],
    suben: ["IA, automatización y uso de datos", "alfabetización en IA", "ciberseguridad y redes", "pensamiento creativo", "alfabetización tecnológica"],
    practica: 56
  },
  fuentes: [
    ["Foro Económico Mundial: Future of Jobs Report 2027 (informe completo)", "https://www.weforum.org/publications/the-future-of-jobs-report-2027/"],
    ["Foro Económico Mundial: comunicado del 3 de diciembre de 2026", "https://www.weforum.org/media/future-of-jobs-report-2027-89-million-net-new-jobs-2032"]
  ]
};
