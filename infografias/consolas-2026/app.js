/* Infografía interactiva «Nintendo, PlayStation y Xbox». Navegación por #ancla: #historia, #ventas, #negocio, #controles, #nube, #vida, #fallas.
   Usa los estilos de drones (dr-*), eléctricos (ev-*) y los suyos (con-*). Datos en datos.js. */
(() => {
  const raiz = document.getElementById("con-app");
  if (!raiz || !window.CON) return;
  const D = window.CON, M = D.marcas, ORDEN = ["nintendo", "playstation", "xbox"];
  const num = (n, d = 1) => Number(n).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const cifra = (u) => num(u, 2).replace(/,00$/, "").replace(/(,\d)0$/, "$1");
  const chip = (m, txt) => `<span class="con-chip" style="--c:${M[m].c}">${txt || M[m].n}</span>`;
  const filtro = (grupo) => `<div class="ev-btns con-filtro" data-grupo="${grupo}"><button type="button" aria-pressed="true" data-f="todas">Las tres</button>${ORDEN.map((m) => `<button type="button" aria-pressed="false" data-f="${m}" style="--c:${M[m].c}">${M[m].n}</button>`).join("")}</div>`;

  /* ---------- Historia ---------- */
  const historia = () => `<section class="dr-vista" data-vista="historia">
    <div class="dr-bloque"><h3><span>01</span> Tres nacimientos</h3>
      <div class="con-nac">${ORDEN.map((m) => `<div style="--c:${M[m].c}"><b>${M[m].nace}</b><h4>${M[m].n}</h4><p>${M[m].primera} · ${M[m].pais}</p></div>`).join("")}</div></div>
    <div class="dr-bloque"><h3><span>02</span> Grandes hitos y éxitos</h3><p class="dr-sub">Filtra por marca. El color indica la empresa.</p>${filtro("hitos")}
      <ol class="cel-tl con-lista" data-lista="hitos">${D.hitos.map((h, i) => `<li data-m="${h.m}" style="--c:${M[h.m].c};--d:${i * 0.04}s"><b>${h.a}</b><div><h4>${h.t}</h4><p>${h.d}</p></div></li>`).join("")}</ol></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Ganar una generación nunca aseguró la siguiente: a la Wii, la PS2 y la Xbox 360 les siguieron la Wii U, la PS3 y la Xbox One.</p></div>
  </section>`;

  /* ---------- Ventas ---------- */
  const C = D.consolas;
  const maxU = Math.max(...C.filter((c) => c.u).map((c) => c.u));
  const barras = () => `<div class="con-ventas">${[...C].sort((a, b) => (b.u || 0) - (a.u || 0)).map((c, i) => `<div class="con-vb" data-m="${c.m}" style="--d:${i * 0.04}s">
      <span class="con-vb__n"><b>${c.n}</b><small>${M[c.m].n} · ${c.ini}</small></span>
      <span class="con-vb__p">${c.u ? `<i style="--v:${(c.u / maxU * 100).toFixed(1)}%;background:${M[c.m].c}${c.ofi ? "" : ";opacity:.45"}"></i>` : `<em>Sin cifra oficial</em>`}</span>
      <b class="con-vb__v">${c.u ? `${c.mas ? "+" : ""}${cifra(c.u)} M` : "—"}${c.ofi ? "" : "<sup>*</sup>"}</b></div>`).join("")}</div>`;
  const gens = () => { const G = {};
    C.forEach((c) => { if (c.u) (G[c.gen] = G[c.gen] || []).push(c); });
    return `<div class="con-gens">${Object.keys(G).filter((g) => g >= 5).map((g) => { const L = G[g], tot = L.reduce((a, c) => a + c.u, 0);
      return `<div class="con-gen"><span class="con-gen__t"><b>${g}.ª generación</b><small>${L.map((c) => c.n).join(", ")}</small></span>
        <span class="con-gen__b">${L.sort((a, b) => b.u - a.u).map((c) => `<i style="flex:${c.u} 1 0;background:${M[c.m].c}${c.ofi ? "" : ";opacity:.55"}" title="${c.n}: ${num(c.u / tot * 100, 1)} %">${c.u / tot >= 0.12 ? `<em>${c.n} ${num(c.u / tot * 100, 0)} %</em>` : ""}</i>`).join("")}</span></div>`; }).join("")}</div>`; };
  const ventas = () => `<section class="dr-vista" data-vista="ventas">
    <div class="dr-bloque"><h3><span>01</span> Cuánto vendió cada consola</h3><p class="dr-sub">Millones de unidades en el mundo según cada empresa. Filtra por marca.</p>${filtro("ventas")}${barras()}
      <p class="dr-nota">${D.fechasVentas} El «+» indica que Sony da la cifra como «más de». * Xbox One: no oficial, de una presentación de Microsoft en Brasil reportada por GamingBolt. Microsoft no publica las ventas de Xbox Series X|S. Fuentes: Sony, Nintendo y Microsoft.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Cuota de cada generación</h3><p class="dr-sub">Qué parte de las consolas vendidas en cada generación fue de cada marca. Es un cálculo de Tecnocríticos con las cifras de arriba; solo incluye las tres marcas.</p>${gens()}
      <p class="dr-nota">La Switch se cuenta en la 8.ª generación. En la 9.ª no aparece Xbox porque Microsoft no publica las ventas de Series X|S; las barras más claras usan cifras no oficiales. Las generaciones 5.ª y 6.ª no incluyen a Sega.</p></div>
  </section>`;

  /* ---------- Negocio ---------- */
  const negocio = () => `<section class="dr-vista" data-vista="negocio">
    <div class="dr-bloque"><h3><span>01</span> Cómo gana dinero cada una</h3>
      <div class="con-neg">${ORDEN.map((m) => { const N = D.negocio[m]; return `<article style="--c:${M[m].c}">${chip(m)}
        <h4>Modelo</h4><p>${N.modelo}</p><h4>Su ventaja</h4><p>${N.ventaja}</p><h4>Qué la diferencia</h4><p>${N.diferencia}</p><h4>Hoy</h4><p>${N.hoy}</p></article>`; }).join("")}</div></div>
    <div class="dr-bloque dr-bloque--clave"><h4>El panorama actual</h4><p>Sony domina la sobremesa con más de 100 millones de PS5, Nintendo vende menos Switch 2 tras subir su precio y Xbox vende cada vez menos consolas mientras lleva sus juegos a la competencia. Los aranceles y el alza de la memoria subieron los precios de las tres.</p></div>
  </section>`;

  /* ---------- Controles ---------- */
  const controles = () => `<section class="dr-vista" data-vista="controles">
    <div class="dr-bloque"><h3><span>01</span> La evolución de los controles</h3><p class="dr-sub">Cada fila es una innovación. Filtra por marca.</p>${filtro("controles")}
      <div class="con-ctrl" data-lista="controles">${D.controles.map((c, i) => `<article data-m="${c.m}" style="--c:${M[c.m].c};--d:${i * 0.03}s"><b>${c.a}</b><div>${chip(c.m)}<h4>${c.t}</h4><p>${c.d}</p></div></article>`).join("")}</div></div>
  </section>`;

  /* ---------- Nube ---------- */
  const nube = () => `<section class="dr-vista" data-vista="nube">
    <div class="dr-bloque"><h3><span>01</span> Jugar sin consola: la nube y las suscripciones</h3>
      <div class="con-neg">${D.nube.map((n) => `<article style="--c:${M[n.m].c}">${chip(n.m)}<h4 class="con-nube__t">${n.t}</h4><span class="con-nube__a">desde ${n.a}</span><p>${n.d}</p><h4>Lo fuerte</h4><p>${n.fuerte}</p><h4>Lo débil</h4><p>${n.debil}</p></article>`).join("")}</div>
      <p class="dr-nota">Fuentes: Microsoft, Sony y Nintendo, recopiladas por Wikipedia (Xbox Cloud Gaming, PlayStation Now, Nintendo Switch Online y Xbox Game Pass).</p></div>
  </section>`;

  /* ---------- Vida útil ---------- */
  const A0 = 1983, A1 = 2027;
  const vida = () => `<section class="dr-vista" data-vista="vida">
    <div class="dr-bloque"><h3><span>01</span> Cuánto duró cada consola</h3><p class="dr-sub">Desde su lanzamiento hasta que dejó de fabricarse. Las que siguen a la venta llegan hasta hoy.</p>${filtro("vida")}
      <div class="con-vida" data-lista="vida"><div class="con-vida__eje">${[1985, 1995, 2005, 2015, 2025].map((a) => `<span style="left:${(a - A0) / (A1 - A0) * 100}%">${a}</span>`).join("")}</div>
      ${C.map((c, i) => { const fin = c.fin || 2026.9, l = (c.ini - A0) / (A1 - A0) * 100, w = (fin - c.ini) / (A1 - A0) * 100;
        return `<div class="con-vida__f" data-m="${c.m}"><span class="con-vida__n">${c.n}</span><span class="con-vida__p"><i style="left:${l}%;width:${w}%;background:${M[c.m].c};--d:${i * 0.04}s" class="${c.fin ? "" : "con-vigente"}"></i></span><b>${c.fin ? `${c.fin - c.ini} años` : "sigue"}</b></div>`; }).join("")}</div>
      <p class="dr-nota">Años según el último gran mercado donde se dejó de fabricar: NES y Super Nintendo en Norteamérica; PS4 en Japón. La Switch se dejará de vender en Europa en febrero de 2027.</p></div>
  </section>`;

  /* ---------- Fallas ---------- */
  const fallas = () => `<section class="dr-vista" data-vista="fallas">
    <div class="dr-bloque"><h3><span>01</span> Fallas y errores, uno por uno</h3><p class="dr-sub">Qué pasó, cuánto costó y qué dejó. Filtra por marca y abre cada caso.</p>${filtro("fallas")}
      <div class="con-fallas" data-lista="fallas">${D.fallas.map((f, i) => `<details data-m="${f.m}" style="--c:${M[f.m].c};--d:${i * 0.03}s"${i < 1 ? " open" : ""}>
        <summary><b>${f.a}</b><span>${chip(f.m)}<strong>${f.t}</strong></span></summary>
        <dl><div><dt>Qué pasó</dt><dd>${f.que}</dd></div><div><dt>Cuánto costó</dt><dd>${f.costo}</dd></div><div><dt>Qué dejó</dt><dd>${f.leccion}</dd></div></dl>
        <a href="${f.u}" target="_blank" rel="noopener">Fuente</a></details>`).join("")}</div>
      <div class="con-cuenta">${ORDEN.map((m) => `<div style="--c:${M[m].c}"><b>${D.fallas.filter((f) => f.m === m).length}</b><span>casos de ${M[m].n}</span></div>`).join("")}</div></div>
  </section>`;

  /* ---------- Armado y navegación ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#historia" data-ir="historia"><span class="dr-nav__ico">▦</span>Historia</a>
      <a href="#ventas" data-ir="ventas"><span class="dr-nav__ico">▤</span>Ventas</a>
      <a href="#negocio" data-ir="negocio"><span class="dr-nav__ico">$</span>Negocio y hoy</a>
      <a href="#controles" data-ir="controles"><span class="dr-nav__ico">✚</span>Controles</a>
      <a href="#nube" data-ir="nube"><span class="dr-nav__ico">☁</span>Nube</a>
      <a href="#vida" data-ir="vida"><span class="dr-nav__ico">⟷</span>Vida útil</a>
      <a href="#fallas" data-ir="fallas"><span class="dr-nav__ico">!</span>Fallas y errores</a>
    </div></nav>
    <div class="dr-vistas">${historia()}${ventas()}${negocio()}${controles()}${nube()}${vida()}${fallas()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  raiz.addEventListener("click", (ev) => { const b = ev.target.closest(".con-filtro [data-f]"); if (!b) return;
    const caja = b.closest("[data-grupo]"), f = b.dataset.f;
    caja.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    caja.closest(".dr-bloque").querySelectorAll("[data-m]").forEach((el) => { if (el.closest(".con-filtro")) return; el.hidden = f !== "todas" && el.dataset.m !== f; }); });

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "historia";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`); vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "historia", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
