/* Infografía interactiva «30 años de celulares». Navegación por #ancla: #panorama, #sistemas, #marcas, #tiendas, #los-que-se-fueron.
   Usa los estilos de la infografía de drones (dr-*) y los suyos (cel-*). Datos en datos.js. */
(() => {
  const raiz = document.getElementById("cel-app");
  if (!raiz || !window.CEL) return;
  const D = window.CEL, SO = D.so;
  const num = (n, d = 1) => Number(n).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const pc = (n) => `${num(n, n >= 10 || n === 0 ? 1 : 2)} %`;
  const chip = (k, txt) => `<span class="cel-chip" style="--c:${SO[k].c}">${txt || SO[k].n}</span>`;

  /* Ícono de celular propio, sin logos: con teclado (era de Palm, BlackBerry y Nokia) o de pantalla completa. */
  const fono = (tipo, c, w = 54) => tipo === "teclado"
    ? `<svg viewBox="0 0 60 100" width="${w}" aria-hidden="true"><rect x="6" y="4" width="48" height="92" rx="9" fill="${c}"/><rect x="12" y="12" width="36" height="34" rx="3" fill="#e9f1f7"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${13 + (i % 4) * 9}" y="${54 + Math.floor(i / 4) * 11}" width="7" height="7" rx="2" fill="#fff" opacity=".85"/>`).join("")}</svg>`
    : `<svg viewBox="0 0 60 100" width="${w}" aria-hidden="true"><rect x="8" y="2" width="44" height="96" rx="10" fill="${c}"/><rect x="12" y="8" width="36" height="84" rx="6" fill="#e9f1f7"/><rect x="24" y="11" width="12" height="3" rx="1.5" fill="${c}"/>${Array.from({ length: 12 }, (_, i) => `<rect x="${16 + (i % 3) * 10}" y="${22 + Math.floor(i / 3) * 12}" width="7" height="7" rx="2" fill="${c}" opacity=".55"/>`).join("")}</svg>`;

  /* ---------- Panorama: línea de tiempo ---------- */
  const panorama = () => `<section class="dr-vista" data-vista="panorama">
    <div class="dr-bloque"><h3><span>01</span> Tres décadas en una línea</h3><p class="dr-sub">Cada punto es un momento clave. El color indica el sistema operativo protagonista.</p>
      <ol class="cel-tl">${D.hitos.map((h, i) => `<li style="--c:${SO[h.so].c};--d:${i * 0.05}s"><b>${h.a}</b><div><h4>${h.t}</h4><p>${h.d}</p></div></li>`).join("")}</ol></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>En 30 años el celular pasó de varios sistemas a dos, y quien controla el sistema controla la tienda, sus reglas y su cobro.</p></div>
  </section>`;

  /* ---------- Sistemas: área apilada de uso + barras de ventas ---------- */
  const W = 900, H = 340, M = { l: 40, r: 14, t: 12, b: 30 };
  const area = () => {
    const A = D.uso.anios, ser = D.uso.series, n = A.length;
    const x = (i) => M.l + i * (W - M.l - M.r) / (n - 1), y = (v) => M.t + (100 - v) * (H - M.t - M.b) / 100;
    const capas = [...ser, "otros"], acum = A.map(() => 0);
    const paths = capas.map((k, j) => {
      const bajo = acum.slice(), alto = A.map((r, i) => (acum[i] = j < ser.length ? acum[i] + r[j + 1] : 100));
      const d = `M${alto.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join("L")}L${bajo.map((v, i) => `${x(n - 1 - i).toFixed(1)},${y(bajo[n - 1 - i]).toFixed(1)}`).join("L")}Z`;
      return `<path d="${d}" fill="${SO[k].c}" stroke="#fff" stroke-width="1.5"/>`;
    }).join("");
    const grid = [0, 25, 50, 75, 100].map((v) => `<line x1="${M.l}" x2="${W - M.r}" y1="${y(v)}" y2="${y(v)}" class="cel-grid"/><text x="${M.l - 6}" y="${y(v) + 4}" class="cel-eje" text-anchor="end">${v}%</text>`).join("");
    const ejeX = A.map((r, i) => ((i % 2 === 0 && i < n - 2) || i === n - 1) ? `<text x="${x(i)}" y="${H - 8}" class="cel-eje" text-anchor="${i === n - 1 ? "end" : "middle"}">${r[0]}</text>` : "").join("");
    const golpes = A.map((r, i) => `<rect x="${x(i) - (W - M.l - M.r) / (n - 1) / 2}" y="${M.t}" width="${(W - M.l - M.r) / (n - 1)}" height="${H - M.t - M.b}" fill="transparent" data-i="${i}"/>`).join("");
    const etq = `<text x="${x(13)}" y="${y(40)}" class="cel-etq">Android</text><text x="${x(13)}" y="${y(86)}" class="cel-etq">iOS</text><text x="${x(0.15)}" y="${y(52)}" class="cel-etq">Symbian</text><text x="${x(0.15)}" y="${y(22)}" class="cel-etq">iOS</text><text x="${x(0.4)}" y="${y(80)}" class="cel-etq cel-etq--s">BlackBerry</text>`;
    return `<div class="cel-graf" data-area><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfico de áreas apiladas: cuota de uso en la web de los sistemas operativos de celulares, de 2009 a 2026. Symbian, iOS y BlackBerry dominaban en 2009; desde 2012 Android es el primero y desde 2017 Android e iOS suman casi todo.">${grid}${paths}${etq}${ejeX}<line class="cel-cruz" x1="0" x2="0" y1="${M.t}" y2="${H - M.b}" hidden/>${golpes}</svg><div class="cel-tip" hidden></div></div>`;
  };
  const leyenda = () => `<div class="cel-ley">${[...D.uso.series, "otros"].map((k) => chip(k)).join("")}</div>`;
  const tablaUso = () => `<details class="cel-tabla"><summary>Ver los datos en una tabla</summary><div class="ev-tabla"><table><thead><tr><th>Año</th>${D.uso.series.map((k) => `<th>${SO[k].n}</th>`).join("")}</tr></thead><tbody>${D.uso.anios.map((r) => `<tr><th>${r[0]}${r[0] === 2026 ? "*" : ""}</th>${r.slice(1).map((v) => `<td>${pc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div><p class="dr-nota">* 2026: enero a noviembre.</p></details>`;
  const ventas = () => `<div class="cel-ventas">${D.ventas.map((v, i) => `<div class="cel-vf" style="--d:${i * 0.08}s"><div class="cel-vf__p"><b>${v.p}</b><small>${v.t}</small></div>
      <div class="cel-vf__b">${v.d.map(([k, p]) => `<i style="--v:${p};background:${SO[k].c}" title="${SO[k].n}: ${pc(p)}">${p >= 9 ? `<em>${SO[k].n.replace(" OS", "")} ${num(p, p % 1 ? 1 : 0)} %</em>` : ""}</i>`).join("")}</div>
      <p class="cel-vf__n">${v.nota} <a href="${v.u}" target="_blank" rel="noopener">${v.f}</a></p></div>`).join("")}</div>`;
  const sistemas = () => `<section class="dr-vista" data-vista="sistemas">
    <div class="dr-bloque"><h3><span>01</span> Quién se usa: 2009 a 2026</h3><p class="dr-sub">Cuota de uso en la web: qué sistema tienen los celulares que navegan, según StatCounter. Pasa el dedo o el ratón por el gráfico para ver cada año.</p>${leyenda()}${area()}${tablaUso()}
      <p class="dr-nota">Fuente: ${D.uso.fuente}. Mide uso, no ventas: un celular viejo que sigue navegando cuenta. «Otros» incluye Samsung Bada, KaiOS, Linux y consolas. StatCounter no publica a HarmonyOS por separado.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Quién se vendía: fotos de cada época</h3><p class="dr-sub">Cuota de ventas de smartphones según la consultora y el periodo de cada barra. Antes de 2009 no hay datos de uso en la web, así que esta es la mejor forma de ver la era de Palm y Symbian.</p>${ventas()}
      <p class="dr-nota">Cada barra viene de una fuente y un periodo distintos; compáralas como fotos, no como una serie continua. «Otros» es lo que falta para el 100 %.</p></div>
  </section>`;

  /* ---------- Marcas ---------- */
  const ML = D.marcas.lista, MA = D.marcas.anios;
  const marcas = () => `<section class="dr-vista" data-vista="marcas">
    <div class="dr-bloque"><h3><span>01</span> Las marcas, año por año</h3><p class="dr-sub">Cuota de uso en la web por fabricante (StatCounter). Mueve la barra o dale play: Nokia y BlackBerry se hunden, Samsung y Apple se reparten la cima, y llegan las chinas.</p>
      <div class="cel-ctrl"><button type="button" data-play aria-label="Reproducir">▶</button><label for="cel-anio">Año <b data-anio-v>2010</b></label><input id="cel-anio" type="range" min="${MA[0][0]}" max="${MA[MA.length - 1][0]}" value="${MA[0][0]}" data-anio></div>
      <div class="cel-mar" data-mar></div>
      <p class="dr-nota">Fuente: ${D.marcas.fuente}. Desde 2012 entre el 2 % y el 15 % del tráfico es de fabricante desconocido, y no aparece aquí. La caída de Huawei coincide con las sanciones de 2019; parte de sus equipos con HarmonyOS puede no estar bien contada.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Quién vende hoy: tercer trimestre de 2026</h3><p class="dr-sub">Envíos de smartphones a las tiendas, según IDC: ${num(D.idc.total)} millones, un ${num(D.idc.caida)} % menos que un año antes, la mayor caída de su historia por la crisis del precio de la memoria.</p>
      <div class="dr-barras">${D.idc.filas.map(([m, u, s, v, c, so]) => `<div class="dr-barra cel-idc"><span class="dr-barra__n"><b>${m}</b> ${so}</span><span class="dr-barra__p"><i style="--v:${s / 25.4 * 100}%;width:${s / 25.4 * 100}%;background:${c}"></i></span><span class="dr-barra__v">${num(s)} %<small>${num(u)} M${v === null ? "" : ` · ${num(v)} %`}</small></span></div>`).join("")}</div>
      <p class="dr-nota">Fuente: <a href="${D.idc.u}" target="_blank" rel="noopener">${D.idc.fuente}</a>. Debajo de la cuota: millones de unidades y cambio frente al tercer trimestre de 2025.</p></div>
    <div class="dr-bloque"><h3><span>03</span> ¿Y en Colombia?</h3><p class="dr-sub">En 2025 (StatCounter, uso en la web), Colombia es más Android que el promedio mundial y Xiaomi pesa casi el doble.</p>
      <div class="cel-col"><div><h4>Sistemas</h4>${D.colombia.so.map(([n, v]) => `<p><b>${num(v)} %</b> ${n}</p>`).join("")}</div><div><h4>Marcas</h4>${D.colombia.marcas.map(([n, v]) => `<p><b>${num(v)} %</b> ${n}</p>`).join("")}</div></div></div>
  </section>`;
  const pintaMar = (anio) => {
    const r = MA.find((f) => f[0] === anio); if (!r) return;
    raiz.querySelector("[data-anio-v]").textContent = anio;
    const L = ML.map((m, i) => ({ ...m, v: r[i + 1] })).sort((a, b) => b.v - a.v);
    const caja = raiz.querySelector("[data-mar]");
    if (!caja.children.length) caja.innerHTML = ML.map((m) => `<div class="cel-mar__f" data-id="${m.id}"><span class="cel-mar__n"><b>${m.n}</b><small>${m.so}</small></span><span class="cel-mar__p"><i style="background:${m.c}"></i></span><b class="cel-mar__v"></b></div>`).join("");
    L.forEach((m, pos) => { const f = caja.querySelector(`[data-id="${m.id}"]`);
      f.style.transform = `translateY(${pos * 72}px)`; f.querySelector("i").style.width = `${m.v / 40 * 100}%`; f.querySelector(".cel-mar__v").textContent = m.v ? pc(m.v) : "—"; f.classList.toggle("cel-mar__f--cero", !m.v); });
    caja.style.height = `${ML.length * 72}px`;
  };

  /* ---------- Tiendas ---------- */
  const T = D.tiendas;
  const duelo = (t, a, b, u, va, vb, nota) => { const tot = a + b;
    return `<div class="cel-duelo"><h4>${t}</h4><div class="cel-duelo__b"><i class="cel-ios" style="--v:${a}"><em>App Store ${num(a / tot * 100, 0)} %</em></i><i class="cel-gp" style="--v:${b}"><em>Google Play ${num(b / tot * 100, 0)} %</em></i></div>
      <div class="cel-duelo__n"><span><b>${num(a * 1000, 0)} ${u}</b> App Store <small>${va > 0 ? "+" : ""}${num(va)} % en un año</small></span><span><b>${num(b * 1000, 0)} ${u}</b> Google Play <small>${vb > 0 ? "+" : ""}${num(vb)} % en un año</small></span></div>${nota ? `<p class="dr-nota">${nota}</p>` : ""}</div>`; };
  const seg = (nom, cls, L, src, u) => `<div class="cel-seg ${cls}"><h4>${nom}</h4>${L.map(([b, t]) => `<div><b>${b}</b><p>${t}</p></div>`).join("")}<p class="dr-nota">Cifras de la propia empresa: <a href="${u}" target="_blank" rel="noopener">${src}</a>.</p></div>`;
  const tiendas = () => `<section class="dr-vista" data-vista="tiendas">
    <div class="dr-bloque"><h3><span>01</span> Descargas contra dinero</h3><p class="dr-sub">Cuarto trimestre de 2025, según Sensor Tower. Google Play pone las descargas; la App Store de Apple, la plata.</p>
      ${duelo("Descargas", T.descargas.ios, T.descargas.gp, "millones", T.descargas.ivar, T.descargas.gvar)}
      ${duelo("Gasto dentro de las apps", T.gasto.ios, T.gasto.gp, "M US$", T.gasto.ivar, T.gasto.gvar, "Gasto bruto en compras y suscripciones dentro de las apps, incluida la comisión que cobran las tiendas.")}
      <div class="ev-cuenta cel-cuenta"><b>24 % → 67 %</b><p>La App Store tiene una de cada cuatro descargas, pero dos de cada tres dólares. Por cada dólar que se gasta en Google Play, en la App Store se gastan dos.</p></div>
      <p class="dr-nota">Fuente: ${T.fuente}. Suma App Store y Google Play; en China solo cuenta iOS y deja por fuera las tiendas Android de terceros, que allí son las principales.</p></div>
    <div class="dr-bloque"><h3><span>02</span> El año completo</h3><p class="dr-sub">Las consultoras no miden igual, así que sus cifras no se mezclan. Las dos coinciden en lo importante: se descargan menos apps y se gasta más dinero en ellas.</p>
      <div class="dr-reglas cel-reglas"><div><b>167.000 M US$</b><p>gasto en apps en 2025, un 10 % más que en 2024. Por primera vez las apps superaron a los juegos (Sensor Tower).</p></div>
        <div><b>155.800 M US$</b><p>gasto en apps en 2025 según Appfigures, un 21,6 % más.</p></div>
        <div><b>106.900 M</b><p>descargas en 2025, un 2,7 % menos que en 2024. El pico fue en 2020, con 135.000 millones (Appfigures).</p></div>
        <div><b>3.º</b><p>puesto de ChatGPT entre las apps que más facturaron en 2025, detrás de TikTok y Google One (Sensor Tower).</p></div></div></div>
    <div class="dr-bloque"><h3><span>03</span> Seguridad: lo que cada una dice que frenó en 2025</h3><p class="dr-sub">No hay un auditor independiente que compare las dos tiendas: estas cifras las publica cada empresa sobre sí misma y miden cosas distintas.</p>
      <div class="ev-dos">${seg("App Store (Apple)", "cel-seg--ios", T.seguridad.apple, "Apple Newsroom, 20 de mayo de 2026", "https://www.apple.com/newsroom/2026/05/the-app-store-stopped-over-2-point-2-billion-usd-in-fraudulent-transactions-in-2025/")}
        ${seg("Google Play (Google)", "cel-seg--gp", T.seguridad.google, "blog de Google", "https://blog.google/security/keeping-google-play-android-app-ecosystem-safe-2025/")}</div>
      <div class="dr-afuera">La diferencia de fondo: el iPhone solo instala apps de la App Store, salvo donde la ley obliga a Apple a aceptar tiendas alternativas, como en la Unión Europea. Android permite instalar apps de cualquier parte; por eso Google revisa también las de afuera, donde detectó <b>27 millones</b> de apps maliciosas nuevas en 2025.</div></div>
  </section>`;

  /* ---------- Los que se fueron (y los nuevos) ---------- */
  const IDOS = [
    { k: "palm", tipo: "teclado", vida: "1996 – 2009", pico: "74 % de las agendas electrónicas en 2000 (IDC)", fin: "Palm lo cambió por webOS en 2009; HP compró Palm en 2010 y abandonó webOS en celulares un año después." },
    { k: "blackberry", tipo: "teclado", vida: "1999 – 2022", pico: "17,6 % del uso en la web en 2010 (StatCounter); 16 % de las ventas en 2010 (Gartner)", fin: "Perdió terreno frente a las pantallas táctiles. Sus servicios se apagaron el 4 de enero de 2022." },
    { k: "symbian", tipo: "teclado", vida: "1997 – 2013", pico: "67 % de los smartphones vendidos en 2006 (Canalys)", fin: "Nokia lo cambió por Windows Phone en 2011. Su último celular con Symbian salió en 2012." },
    { k: "windows", tipo: "tactil", vida: "2010 – 2017", pico: "4,2 % de las ventas en 2010 (Gartner, con Windows Mobile); 2,4 % del uso en la web en 2014", fin: "Llegó tarde y con pocas apps. Microsoft dejó de desarrollarlo en 2017." }
  ];
  const NUEVOS = [
    { t: "HarmonyOS", d: "De Huawei, desde 2019. Su versión NEXT, de 2024, ya no usa código de Android ni ejecuta sus apps. Va en la versión 7, de septiembre de 2026, y se usa casi solo en China." },
    { t: "HyperOS", d: "De Xiaomi, desde 2023. Reemplaza a MIUI, pero por dentro sigue siendo Android, con su propia capa." },
    { t: "KaiOS", d: "Para celulares de teclado baratos, con apps como WhatsApp. En StatCounter llegó a 0,7 % del uso en 2019 y hoy ronda el 0,01 %." }
  ];
  const idos = () => `<section class="dr-vista" data-vista="los-que-se-fueron">
    <div class="dr-bloque"><h3><span>01</span> Los que se fueron</h3><p class="dr-sub">Cuatro sistemas que marcaron una época y ya no existen.</p>
      <div class="cel-idos">${IDOS.map((s, i) => `<article class="cel-ido" style="--c:${SO[s.k].c};--d:${i * 0.08}s">${fono(s.tipo, SO[s.k].c)}<div><span class="cel-ido__v">${s.vida}</span><h4>${s.k === "windows" ? "Windows Phone" : SO[s.k].n}</h4><p class="cel-ido__d">${SO[s.k].de}</p><p><b>Su mejor momento:</b> ${s.pico}.</p><p><b>Qué pasó:</b> ${s.fin}</p></div></article>`).join("")}</div></div>
    <div class="dr-bloque"><h3><span>02</span> Los nuevos</h3><p class="dr-sub">Ninguno amenaza todavía a Android e iOS fuera de su mercado de origen.</p>
      <dl class="dr-conceptos">${NUEVOS.map((n) => `<div><dt>${n.t}</dt><dd>${n.d}</dd></div>`).join("")}</dl></div>
  </section>`;

  /* ---------- Armado y navegación (las páginas usan <base href="/">) ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#panorama" data-ir="panorama"><span class="dr-nav__ico">▦</span>30 años</a>
      <a href="#sistemas" data-ir="sistemas"><span class="dr-nav__ico">◢</span>Sistemas</a>
      <a href="#marcas" data-ir="marcas"><span class="dr-nav__ico">▤</span>Marcas</a>
      <a href="#tiendas" data-ir="tiendas"><span class="dr-nav__ico">⬇</span>Tiendas de apps</a>
      <a href="#los-que-se-fueron" data-ir="los-que-se-fueron"><span class="dr-nav__ico">†</span>Los que se fueron</a>
    </div></nav>
    <div class="dr-vistas">${panorama()}${sistemas()}${marcas()}${tiendas()}${idos()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  /* Hover del área apilada */
  const g = raiz.querySelector("[data-area]"), svg = g.querySelector("svg"), tip = g.querySelector(".cel-tip"), cruz = g.querySelector(".cel-cruz");
  const muestra = (i) => { const r = D.uso.anios[i], n = D.uso.anios.length, xx = M.l + i * (W - M.l - M.r) / (n - 1);
    cruz.setAttribute("x1", xx); cruz.setAttribute("x2", xx); cruz.hidden = false;
    const otros = Math.max(0, 100 - r.slice(1).reduce((a, b) => a + b, 0));
    tip.innerHTML = `<b>${r[0]}${r[0] === 2026 ? " (hasta nov.)" : ""}</b>${D.uso.series.map((k, j) => ({ k, v: r[j + 1] })).concat([{ k: "otros", v: otros }]).filter((s) => s.v >= 0.05).sort((a, b) => b.v - a.v).map((s) => `<span><i style="background:${SO[s.k].c}"></i>${SO[s.k].n}<em>${pc(s.v)}</em></span>`).join("")}`;
    tip.hidden = false; const pct = xx / W; tip.style.left = pct > 0.6 ? "auto" : `calc(${pct * 100}% + 12px)`; tip.style.right = pct > 0.6 ? `calc(${(1 - pct) * 100}% + 12px)` : "auto"; };
  svg.addEventListener("pointermove", (e) => { const t = e.target.closest("[data-i]"); if (t) muestra(+t.dataset.i); });
  svg.addEventListener("pointerleave", () => { tip.hidden = true; cruz.hidden = true; });

  /* Marcas: barra de años y reproducción */
  const rango = raiz.querySelector("[data-anio]"), play = raiz.querySelector("[data-play]"); let reloj = null;
  const para = () => { clearInterval(reloj); reloj = null; play.textContent = "▶"; play.setAttribute("aria-label", "Reproducir"); };
  rango.addEventListener("input", () => { para(); pintaMar(+rango.value); });
  play.addEventListener("click", () => { if (reloj) return para();
    if (+rango.value >= +rango.max) rango.value = rango.min; pintaMar(+rango.value);
    play.textContent = "❚❚"; play.setAttribute("aria-label", "Pausar");
    reloj = setInterval(() => { if (+rango.value >= +rango.max) return para(); rango.value = +rango.value + 1; pintaMar(+rango.value); }, 900); });
  pintaMar(+rango.value);

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "panorama";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`);
    vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (id === "marcas" && !reloj && +rango.value === +rango.min) setTimeout(() => play.click(), 500);
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "panorama", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
