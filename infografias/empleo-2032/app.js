/* Infografía interactiva «El empleo que viene, 2027-2032», con datos del Future of Jobs Report 2027 del Foro Económico Mundial.
   Navegación por #ancla: #el-balance, #los-oficios, #habilidades, #la-ia, #cien-personas, #colombia, #las-empresas y #letra-menuda.
   Usa los estilos de drones (dr-*), de eléctricos (ev-*) y los suyos (fe-*). Datos en datos.js. */
(() => {
  const raiz = document.getElementById("fe-app");
  if (!raiz || !window.FE) return;
  const F = window.FE;
  const num = (n, d = 0) => Number(n).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const firma = (v, d = 0) => (v > 0 ? "+" : v < 0 ? "−" : "") + num(Math.abs(v), d);
  const aprox = (a) => (a ? "≈" : "");
  const cuenta = (v, suf = "", pre = "") => `<b data-cuenta="${v}" data-suf="${suf}" data-pre="${pre}">${pre}0${suf}</b>`;
  const B = F.balance;

  /* ---------- 1. El balance ---------- */
  const balance = () => {
    const maxT = 80;
    return `<section class="dr-vista" data-vista="el-balance">
      <div class="dr-bloque"><h3><span>01</span> Se crean más empleos de los que se pierden</h3>
        <p class="dr-sub">Entre 2027 y 2032, las empresas encuestadas esperan que sus cambios creen y eliminen empleos al mismo tiempo. Este es el saldo para los ${num(B.cubiertos)} millones de trabajadores que cubre el informe.</p>
        <div class="fe-tres">
          <div class="fe-cifra fe-cifra--c">${cuenta(B.creados, " M", "+")}<span>millones de empleos nuevos (15 % del empleo de hoy)</span></div>
          <div class="fe-cifra fe-cifra--d" style="--d:.1s">${cuenta(B.desplazados, " M", "−")}<span>millones de empleos que desaparecen (9 %)</span></div>
          <div class="fe-cifra fe-cifra--n" style="--d:.2s">${cuenta(B.neto, " M", "+")}<span>millones de empleos netos: ${B.netoPct} % más que hoy</span></div>
        </div>
        <div class="fe-play"><button class="fe-btn" type="button" data-waffle-play>▶ Ver cómo cambia</button><span class="fe-estado" data-waffle-estado></span></div>
        <div class="fe-waffle" data-waffle></div>
        <div class="fe-ley"><span><i style="background:#9DB8E8"></i>Empleos que siguen</span><span><i style="background:#F2B8AE"></i>Empleos que desaparecen</span><span><i style="background:var(--dr-verde)"></i>Empleos nuevos</span><span>Cada cuadro = 10 millones</span></div>
        <p class="dr-nota">Entre lo que se crea y lo que se pierde se mueve el ${B.rotacion} % del empleo cubierto. El informe cubre ${num(B.cubiertos)} millones de trabajadores, el ${B.cobertura} % del empleo del mundo según la OIT, sobre todo en empresas grandes y formales.</p></div>
      <div class="dr-bloque"><h3><span>02</span> Qué fuerza crea y cuál destruye</h3>
        <p class="dr-sub">Millones de empleos que las empresas atribuyen a cada grupo de tendencias. La tecnología es la que más mueve: crea mucho y elimina mucho. Toca cada fila para ver ejemplos.</p>
        <div class="fe-tend__cab"><span>Tendencia</span><span>Elimina</span><span>Crea</span><span>Neto</span></div>
        <div class="fe-tend">${F.tendencias.map((t, i) => `<div class="fe-tend__f" role="button" tabindex="0" aria-expanded="false" style="--d:${i * 0.1}s">
          <span class="fe-tend__t">${t.t}<small>${t.ej}</small></span>
          <span class="fe-tend__izq"><em>−${t.d < 1 ? "0,99" : num(t.d)} M</em><i style="--v:${(t.d / maxT * 100).toFixed(1)}%;background:${t.col}"></i></span>
          <span class="fe-tend__der"><i style="--v:${(t.c / maxT * 100).toFixed(1)}%;background:${t.col}"></i><em>+${num(t.c)} M</em></span>
          <b class="fe-tend__n" style="color:${t.n < 0 ? "#C0392B" : t.col}">${firma(t.n)} M</b></div>`).join("")}</div>
        <p class="dr-nota">Otros 67 millones de empleos creados y 48 millones eliminados no se pudieron atribuir a una tendencia. Solo la IA, por sí sola, deja un saldo casi neutro: +0,4 millones. Fuente: figura 2.5 del informe.</p></div>
      <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Es lo que esperan 1.500 grandes empresas, no un pronóstico: cubre la mitad del empleo del mundo, el formal. La informalidad queda por fuera.</p></div>
    </section>`;
  };
  const armaWaffle = () => {
    const w = raiz.querySelector("[data-waffle]"), base = Math.round(B.cubiertos / 10), d = Math.round(B.desplazados / 10), c = Math.round(B.creados / 10);
    const quita = new Set(Array.from({ length: d }, (_, i) => Math.floor((i + 0.5) * base / d)));
    let h = "";
    for (let i = 0; i < base; i++) h += `<i class="${quita.has(i) ? "d" : ""}" style="--d:${(i * 0.006).toFixed(3)}s;--d2:${([...quita].indexOf(i) * 0.05).toFixed(2)}s"></i>`;
    for (let i = 0; i < c; i++) h += `<i class="c" style="--d3:${(i * 0.06).toFixed(2)}s"></i>`;
    w.innerHTML = h;
  };
  let reloj = [];
  const juegaWaffle = () => {
    const w = raiz.querySelector("[data-waffle]"), e = raiz.querySelector("[data-waffle-estado]");
    reloj.forEach(clearTimeout); reloj = [];
    w.classList.remove("fase2", "fase3"); armaWaffle();
    e.textContent = `Hoy: ${num(B.cubiertos)} millones de empleos`;
    reloj.push(setTimeout(() => { w.classList.add("fase2"); e.textContent = `−${B.desplazados} millones que desaparecen…`; }, 1700));
    reloj.push(setTimeout(() => { w.classList.add("fase3"); e.textContent = `+${B.creados} millones nuevos…`; }, 3300));
    reloj.push(setTimeout(() => { e.textContent = `2032: ${num(B.cubiertos - B.desplazados + B.creados)} millones (+${B.neto} millones, +${B.netoPct} %)`; }, 5000));
  };

  /* ---------- 2. Los oficios ---------- */
  const filas = (lista, max, suf, d = 1) => lista.map(([t, v, a], i) => `<div class="fe-of__f ${v >= 0 ? "s" : "b"}" style="--d:${i * 0.05}s"><span class="fe-of__t">${t}</span><b class="fe-of__v">${aprox(a)}${firma(v, d && v % 1 ? 1 : 0)}${suf}</b><span class="fe-of__p"><i style="--v:${(Math.abs(v) / max * 100).toFixed(1)}%"></i></span></div>`).join("");
  const todos = (() => {
    const m = new Map();
    [...F.rapidos, ...F.caen, ["Abogados", 1]].forEach(([t, v, a]) => { if (!m.has(t)) m.set(t, { t, v, a }); });
    return [...m.values()].sort((x, y) => x.t.localeCompare(y.t, "es"));
  })();
  const oficios = () => `<section class="dr-vista" data-vista="los-oficios">
    <div class="dr-bloque"><h3><span>01</span> Los que suben y los que bajan</h3>
      <p class="dr-sub">Hay dos formas de medir: qué oficios crecen más rápido (en % de la gente que hoy trabaja en ellos) y cuáles suman o restan más puestos (en millones). Cambia la vista.</p>
      <div class="fe-tog" role="group" aria-label="Medida"><button type="button" data-of="pct" aria-pressed="true">Más rápido (%)</button><button type="button" data-of="mill" aria-pressed="false">Más empleos (millones)</button></div>
      <div data-of-lista></div>
      <p class="dr-nota" data-of-nota></p></div>
    <div class="dr-bloque"><h3><span>02</span> Busca tu oficio</h3>
      <p class="dr-sub">Elige un oficio y mira cuánto esperan las empresas que crezca o se reduzca su número de trabajadores entre 2027 y 2032.</p>
      <div class="fe-busca">
        <div><label class="fe-k" for="fe-oficio">Oficio</label>
          <select id="fe-oficio" data-oficio>${todos.map((o) => `<option value="${o.t}">${o.t}</option>`).join("")}</select>
          <div class="fe-chips">${["Desarrolladores web", "Enfermeros", "Cajeros", "Especialistas en IA y aprendizaje automático", "Abogados", "Digitadores"].map((t) => `<button type="button" data-chip="${t}">${t}</button>`).join("")}</div></div>
        <div class="fe-medidor">
          <svg viewBox="0 0 300 170" aria-hidden="true"><defs><linearGradient id="fe-grad" x1="0" x2="1"><stop offset="0" stop-color="#C0392B"/><stop offset=".44" stop-color="#E4E4E0"/><stop offset="1" stop-color="#00875A"/></linearGradient></defs>
            <path d="M30 150 A120 120 0 0 1 270 150" fill="none" stroke="url(#fe-grad)" stroke-width="22" stroke-linecap="round"/>
            <text x="22" y="168" font-size="11" font-family="monospace" fill="#737373">−40 %</text><text x="246" y="168" font-size="11" font-family="monospace" fill="#737373">+50 %</text>
            <g class="aguja" data-aguja><line x1="150" y1="150" x2="150" y2="44" stroke="#111" stroke-width="5" stroke-linecap="round"/></g><circle cx="150" cy="150" r="11" fill="#111"/></svg>
          <b data-of-v>0 %</b><p data-of-txt></p></div>
      </div>
      <p class="dr-nota">Crecimiento neto: empleos que se crean menos los que se eliminan en cada oficio, como % de quienes trabajan hoy en él. ≈: valor leído del gráfico del informe. Abogados: dato global del perfil de Colombia.</p></div>
    <div class="dr-bloque dr-bloque--clave"><h4>Lo que dicen los números</h4><p>Los oficios digitales crecen más rápido, pero los que más puestos suman son el campo, la construcción y el cuidado. Y la IA también golpea a oficios técnicos: desarrolladores web (−22 %) y probadores de software (−16 %).</p></div>
  </section>`;
  const pintaOficios = (modo) => {
    raiz.querySelectorAll("[data-of]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.of === modo));
    const caja = raiz.querySelector("[data-of-lista]");
    if (modo === "pct") {
      caja.innerHTML = `<div class="fe-dos"><div><h4 class="s">Crecen más rápido</h4><div class="fe-of">${filas(F.rapidos, 45, " %")}</div></div><div><h4 class="b">Caen más rápido</h4><div class="fe-of">${filas(F.caen, 45, " %")}</div></div></div>`;
      raiz.querySelector("[data-of-nota]").textContent = "Diez de los 15 oficios que más rápido crecen son digitales o de datos. En los que caen, la causa principal que señalan las empresas es la IA generativa y agéntica. ≈: valor leído del gráfico (figura 2.1).";
    } else {
      caja.innerHTML = `<div class="fe-dos"><div><h4 class="s">Suman más puestos</h4><div class="fe-of">${filas(F.masEmpleos, 12, " M")}</div></div><div><h4 class="b">Pierden más puestos</h4><div class="fe-of">${filas(F.menosEmpleos, 12, " M")}</div></div></div>`;
      raiz.querySelector("[data-of-nota]").textContent = `Los 15 oficios que más crecen suman ${F.sumaTop.suben} millones de empleos netos; los 15 que más caen restan ${F.sumaTop.bajan} millones. Solo los cajeros pierden 11 millones. ≈: valor leído del gráfico (figura 2.3).`;
    }
  };
  const pintaMedidor = (t) => {
    const o = todos.find((x) => x.t === t) || todos[0];
    raiz.querySelector("[data-oficio]").value = o.t;
    const ang = (Math.max(-40, Math.min(50, o.v)) + 40) / 90 * 180 - 90;
    raiz.querySelector("[data-aguja]").style.transform = `rotate(${ang}deg)`;
    const v = raiz.querySelector("[data-of-v]");
    v.textContent = `${aprox(o.a)}${firma(o.v)} %`; v.style.color = o.v >= 0 ? "var(--dr-verde)" : "#C0392B";
    raiz.querySelector("[data-of-txt]").textContent = o.v >= 20 ? "Crece rápido: de los que más se expanden." : o.v >= 0 ? "Crece, pero poco." : o.v > -15 ? "Se reduce." : "Cae fuerte: de los que más se reducen.";
  };

  /* ---------- 3. Habilidades ---------- */
  const habilidades = () => {
    const maxD = 60;
    return `<section class="dr-vista" data-vista="habilidades">
      <div class="dr-bloque"><h3><span>01</span> 4 de cada 10 habilidades cambiarán</h3>
        <p class="dr-sub">Las empresas calculan que el ${F.disrupcion.at(-1)[1]} % de las habilidades centrales de sus trabajadores cambiará en cinco años. Así ha variado esa cifra en cada edición del informe.</p>
        <div class="fe-cols">${F.disrupcion.map(([a, v], i) => `<div><b>${v} %</b><i style="--v:${(v / maxD * 100).toFixed(1)}%;--d:${i * 0.12}s"></i></div>`).join("")}</div>
        <div class="fe-cols-a">${F.disrupcion.map(([a]) => `<span>${a}</span>`).join("")}</div>
        <p class="dr-nota">2020 fue el pico, por la pandemia. Las empresas que planean formar y reubicar a su gente esperan menos cambio que las demás (figuras 3.1 y 3.2).</p></div>
      <div class="dr-bloque"><h3><span>02</span> Qué habilidades piden</h3>
        <p class="dr-sub">La IA llegó a la cima, pero 7 de las 10 habilidades más pedidas siguen siendo humanas. Compara las que pesan hoy con las que más van a crecer hacia 2032.</p>
        <div class="fe-tog" role="group" aria-label="Habilidades"><button type="button" data-hab="hoy" aria-pressed="true">Las centrales hoy</button><button type="button" data-hab="suben" aria-pressed="false">Las que más suben a 2032</button></div>
        <div class="fe-ley" style="margin:0 0 14px">${Object.values(F.tipos).filter((x, i) => i !== 3).map(([t, c]) => `<span><i style="background:${c}"></i>${t}</span>`).join("")}</div>
        <div class="fe-hab" data-hab-lista></div>
        <p class="dr-nota" data-hab-nota></p></div>
      <div class="dr-bloque dr-bloque--clave"><h4>Lo que dicen los números</h4><p>Programar pierde peso: lo eligió el 13 % de las empresas como habilidad central (17 % en la edición anterior), y el 24 % espera que se use menos.</p></div>
    </section>`;
  };
  const pintaHab = (modo) => {
    raiz.querySelectorAll("[data-hab]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.hab === modo));
    const L = modo === "hoy" ? F.centrales : F.suben, max = modo === "hoy" ? 60 : 80;
    raiz.querySelector("[data-hab-lista]").innerHTML = L.map(([t, v, k], i) => `<div class="fe-hab__f" style="--d:${i * 0.04}s"><span class="fe-hab__t">${t}</span><span class="fe-hab__p"><i style="--v:${(v / max * 100).toFixed(1)}%;background:${F.tipos[k][1]}"></i></span><b>${modo === "hoy" ? "" : "+"}${v}${modo === "hoy" ? " %" : ""}</b></div>`).join("");
    raiz.querySelector("[data-hab-nota]").textContent = modo === "hoy"
      ? "Porcentaje de empresas que consideran central cada habilidad para su gente en 2027 (selección de la figura 3.3, que evalúa 34 habilidades)."
      : "Aumento neto: porcentaje de empresas que esperan que se use más menos el que espera que se use menos, en puntos (selección de la figura 3.6). El 82 % espera más uso de la alfabetización en IA.";
  };

  /* ---------- 4. La IA ---------- */
  const anillo = (v, col, t, p) => `<div class="fe-anillo"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50" fill="none" stroke="#F1F1EE" stroke-width="14"/><circle class="v" cx="60" cy="60" r="50" fill="none" stroke="${col}" stroke-width="14" stroke-linecap="round" stroke-dasharray="314.16" stroke-dashoffset="314.16" data-anillo="${v}" transform="rotate(-90 60 60)"/><text x="60" y="68" text-anchor="middle" font-size="26" font-weight="900" font-family="Inter Tight, sans-serif">${v} %</text></svg><div><h5>${t}</h5><p>${p}</p></div></div>`;
  const ia = () => {
    const I = F.ia;
    return `<section class="dr-vista" data-vista="la-ia">
      <div class="dr-bloque"><h3><span>01</span> La IA, la fuerza que más pesa</h3>
        <div class="fe-tres">
          <div class="fe-cifra fe-cifra--c">${cuenta(I.impacto, " %")}<span>de las empresas espera que la IA cambie su negocio hacia 2032</span></div>
          <div class="fe-cifra" style="--d:.1s">${cuenta(I.despliegue, " %")}<span>de los cargos tendrá alguna forma de IA en el trabajo en 2032</span></div>
          <div class="fe-cifra fe-cifra--n" style="--d:.2s"><b>+0,4 M</b><span>saldo de empleos de la IA: la que más crea y más elimina, y casi se compensa</span></div>
        </div></div>
      <div class="dr-bloque"><h3><span>02</span> Cómo va a entrar la IA en los cargos</h3>
        <p class="dr-sub">Las empresas dijeron cómo esperan usar la IA en cada grupo de cargos en 2032. Toca cada franja.</p>
        <div class="fe-apila__eje"><span>Más ayuda humana</span><span>Más autonomía de la máquina</span></div>
        <div class="fe-apila">${I.modelos.map((m, i) => `<button type="button" data-mod="${i}" aria-pressed="${i === 2}" class="${i < 2 ? "claro" : ""}" style="--v:${m.v}%;background:${m.col};--d:${i * 0.12}s" aria-label="${m.t}: ${m.v} %">${m.v}%</button>`).join("")}</div>
        <div class="fe-apila__info" data-mod-info></div>
        <p class="dr-nota">4 de cada 10 cargos usarán la IA como ayuda bajo control humano (15 % + 25 %) y el 38 %, en formas más autónomas (22 % + 16 %). Tabla 5.2 y figura 5.11.</p></div>
      <div class="dr-bloque"><h3><span>03</span> ¿Más productivos? Depende de a quién le preguntes</h3>
        <div class="fe-cara">${anillo(I.productividad.empresas, "#00875A", "Las empresas", "esperan que la IA suba la productividad de los cargos que reportaron.")}${anillo(I.productividad.empleados, "#2F7FC1", "Los empleados", "esperan que la IA suba su propia productividad (encuesta de ADP).")}</div>
        <p class="dr-nota">Para el ${I.productividad.cincoMas} % de los cargos, las empresas esperan una mejora de al menos 5 %; para el ${I.productividad.baja} %, una caída. Recuadro 5.3 y figura 5.10.</p></div>
      <div class="dr-bloque"><h3><span>04</span> Las tareas nuevas que trae la IA</h3>
        <p class="dr-sub">Porcentaje de respuestas de las empresas que describen cada tipo de tarea nueva (una respuesta puede tener varias).</p>
        <div class="fe-tareas">${I.tareas.map((t, i) => `<div class="fe-tarea" style="--d:${i * 0.1}s">${cuenta(t.v, " %")}<h5>${t.t}</h5><p>${t.d}</p></div>`).join("")}</div></div>
      <div class="dr-bloque"><h3><span>05</span> Ven el riesgo, pero no siempre actúan</h3>
        <div class="fe-riesgo">${I.riesgos.map((r, i) => `<div class="fe-riesgo__f"><span>${r.t}</span><div class="fe-riesgo__b">${r.ven ? `<div><i style="--v:${r.ven}%;background:#F2B8AE;--d:${i * 0.1}s"></i><span>${r.ven} % lo observa</span></div>` : ""}<div><i style="--v:${r.actuan}%;background:var(--dr-verde);--d:${i * 0.1 + 0.1}s"></i><span>${r.actuan} % actúa</span></div></div></div>`).join("")}</div>
        <p class="dr-nota">Más de la mitad de las empresas ve que su gente puede perder habilidades al delegar en la IA, pero solo el 29 % hace algo para evitarlo.</p></div>
      <div class="dr-bloque dr-bloque--clave"><h4>Lo que dicen los números</h4><p>La IA no deja un hueco neto de empleos según las empresas, pero sí reordena casi todo: qué cargos existen, cómo se trabaja y qué hay que saber.</p></div>
    </section>`;
  };
  const pintaMod = (i) => {
    const m = F.ia.modelos[i];
    raiz.querySelectorAll("[data-mod]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.mod === i));
    raiz.querySelector("[data-mod-info]").innerHTML = `<h5>${m.v} % · ${m.t}</h5><p>${m.d}</p>`;
  };

  /* ---------- 5. Si fueran 100 personas ---------- */
  const GR = [["sin", "No necesita formación", "#9DB8E8"], ["puesto", "Se forma en su mismo puesto", "#00875A"], ["reubicado", "Se forma y cambia de cargo", "#1F3D7A"], ["fuera", "Probablemente no recibirá formación", "#C0392B"]];
  const persona = `<svg viewBox="0 0 24 34" aria-hidden="true"><circle cx="12" cy="7" r="6"/><path d="M2 33 v-9 a10 10 0 0 1 20 0 v9z"/></svg>`;
  const cien = () => `<section class="dr-vista" data-vista="cien-personas">
    <div class="dr-bloque"><h3><span>01</span> Si los trabajadores del mundo fueran 100</h3>
      <p class="dr-sub">Hacia 2032, 64 de cada 100 necesitarán formarse (en 2025 eran 59). Las empresas esperan formar a 50, pero 14 se quedarían sin formación: 1 de cada 7. Toca cada grupo y compara con Colombia.</p>
      <div class="fe-tog" role="group" aria-label="Lugar"><button type="button" data-cien="mundo" aria-pressed="true">Mundo</button><button type="button" data-cien="colombia" aria-pressed="false">Colombia</button></div>
      <div class="fe-cien__lado"><div class="fe-cien" data-cien-grid></div><div class="fe-grupos" data-cien-grupos></div></div>
      <p class="dr-nota">En 2025, el grupo sin formación era de 11 de cada 100; ahora es de 14. Solo el 14 % de las empresas espera recuperar en tres meses lo que invierte en formación. Página 7 del informe y perfil de Colombia.</p></div>
  </section>`;
  let cienModo = "mundo", cienFoco = null;
  const pintaCien = (anima) => {
    const d = F.cien[cienModo], col = [];
    GR.forEach(([k, , c]) => { for (let i = 0; i < d[k]; i++) col.push([k, c]); });
    const g = raiz.querySelector("[data-cien-grid]");
    if (anima || !g.children.length) g.innerHTML = col.map(([k, c], i) => persona.replace("<svg", `<svg data-g="${k}" style="--d:${(i * 0.012).toFixed(3)}s;fill:${c}"`)).join("");
    else [...g.children].forEach((s, i) => { s.dataset.g = col[i][0]; s.style.fill = col[i][1]; });
    g.classList.toggle("foco", !!cienFoco);
    [...g.children].forEach((s) => s.classList.toggle("on", s.dataset.g === cienFoco));
    raiz.querySelectorAll("[data-cien]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.cien === cienModo));
    raiz.querySelector("[data-cien-grupos]").innerHTML = GR.map(([k, t, c]) => `<button type="button" data-foco="${k}" aria-pressed="${cienFoco === k}"><i style="background:${c}"></i><span>${t}</span><b>${d[k]}</b></button>`).join("");
  };

  /* ---------- 6. Colombia ---------- */
  const vs = (t, [co, gl], i, suf = " %") => `<div class="fe-vs__c" style="--d:${i * 0.08}s"><h5>${t}</h5>
    <div class="fe-vs__b"><span><span class="fe-bandera"><i></i><i></i><i></i></span>Col.</span><i style="--v:${co}%;background:var(--dr-verde);--d:${i * 0.08 + 0.1}s"></i><b>${co}${suf}</b></div>
    <div class="fe-vs__b"><span>Mundo</span><i style="--v:${gl}%;background:#9DB8E8;--d:${i * 0.08 + 0.2}s"></i><b>${gl}${suf}</b></div></div>`;
  const pos = (v) => 40 + v / 60 * 60; /* eje de −40 a +60: el cero queda en el 40 % */
  const colombia = () => {
    const C = F.colombia;
    return `<section class="dr-vista" data-vista="colombia">
      <div class="dr-bloque"><h3><span>01</span> <span class="fe-bandera"><i></i><i></i><i></i></span>Colombia frente al mundo</h3>
        <p class="dr-sub">El informe trae un perfil de cada país con lo que respondieron las empresas que operan allí. En Colombia se espera más cambio en las habilidades que en el promedio mundial.</p>
        <div class="fe-vs">${vs("Habilidades centrales que cambiarán a 2032", C.disrupcion, 0)}${vs("Empresas que ponen la IA y los datos como habilidad n.º 1 hoy", C.iaPrimero, 1)}${vs("Empleos que cambiarán de forma estructural (rotación)", C.rotacion, 2)}${vs("Empresas que esperan tener más empleados", C.crecer, 3)}${vs("Empresas que ven la falta de talento como un problema alto o muy alto", C.talento, 4)}</div></div>
      <div class="dr-bloque"><h3><span>02</span> Lo que más mueve a las empresas en Colombia</h3>
        <div class="fe-tres" style="grid-template-columns:1fr 1fr">${C.tendencias.map(([t, v], i) => `<div class="fe-cifra fe-cifra--c" style="--d:${i * 0.1}s">${cuenta(v, " %")}<span>señala «${t}» como la tendencia que más transformará su negocio</span></div>`).join("")}</div>
        <p class="dr-txt">Las habilidades que más crecerán en Colombia: ${C.suben.join(", ")}. Para tener más talento, la práctica que más eligen (${C.practica} %) es mejorar los ascensos y la carrera dentro de la empresa.</p></div>
      <div class="dr-bloque"><h3><span>03</span> Los oficios clave en Colombia</h3>
        <p class="dr-sub">Crecimiento neto esperado de los oficios que más mencionaron las empresas en Colombia. El rombo marca el dato mundial.</p>
        <div class="fe-dif">${C.oficios.map(([t, co, gl], i) => { const a = pos(Math.min(0, co)), b = pos(Math.max(0, co)); return `<div class="fe-dif__f" style="--d:${i * 0.08}s"><span class="fe-dif__t">${t}</span><span class="fe-dif__eje"><i style="left:${a}%;width:${b - a}%;background:${co >= 0 ? "var(--dr-verde)" : "#C0392B"};--o:${co >= 0 ? "left" : "right"};--d:${i * 0.08}s"></i><u style="left:${pos(gl)}%"></u></span><b class="fe-dif__v" style="color:${co >= 0 ? "var(--dr-verde)" : "#C0392B"}">${firma(co)} %<small>mundo ${firma(gl)} %</small></b></div>`; }).join("")}</div>
        <p class="dr-nota">El servicio al cliente cae más en Colombia (−24 %) que en el mundo (−16 %). Fuente: perfil de Colombia del informe (páginas 135 y 136).</p></div>
      <div class="dr-bloque dr-bloque--clave"><h4>Lo que dicen los números</h4><p>Colombia espera más cambio en las habilidades que el promedio mundial (45 % contra 40 %) y apuesta más por la IA como habilidad central.</p></div>
    </section>`;
  };

  /* ---------- 7. Las empresas ---------- */
  const empresas = () => `<section class="dr-vista" data-vista="las-empresas">
    <div class="dr-bloque"><h3><span>01</span> Qué piensan hacer las empresas</h3>
      <p class="dr-sub">Más que contratar o despedir, la mayoría planea transformar lo que ya tiene: rediseñar cargos y mover gente.</p>
      <div class="fe-emp">${F.empresas.map(([v, t], i) => `<div style="--d:${i * 0.06}s">${cuenta(parseInt(v), " %")}<span>${t}</span></div>`).join("")}</div></div>
    <div class="dr-bloque dr-bloque--clave"><h4>Lo que dicen los números</h4><p>El título pesa menos: solo el 23 % de las empresas lo usa para medir habilidades, la mitad que en 2023. Las prácticas en la empresa vuelven a ganar fuerza.</p></div>
  </section>`;

  /* ---------- 8. Letra menuda ---------- */
  const menuda = () => `<section class="dr-vista" data-vista="letra-menuda">
    <div class="dr-bloque"><h3><span>01</span> De dónde salen estos números</h3><ul class="fe-lista">
      <li>Es la sexta edición del Future of Jobs Report del Foro Económico Mundial, publicada el 3 de diciembre de 2026.</li>
      <li>Se basa en una encuesta, entre mayo y septiembre de 2026, a más de 1.500 grandes empresas de 28 industrias y 55 economías, que suman más de 24 millones de trabajadores.</li>
      <li>Son <b>expectativas de las empresas</b>, no un pronóstico. Para pasar de porcentajes a millones de empleos, el Foro cruzó las respuestas con datos de empleo de la Organización Internacional del Trabajo (OIT).</li>
      <li>Esos cálculos cubren 1.480 millones de trabajadores, el 48 % del empleo del mundo. El propio informe advierte que no se deben extender a todo el empleo: reflejan sobre todo a empresas grandes y formales.</li>
      <li>Los valores marcados con ≈ los leímos del gráfico del informe porque no vienen escritos en el texto. Los nombres de los oficios y de las habilidades son traducción de Tecnocríticos.</li>
    </ul></div>
    <div class="dr-bloque"><h4>Fuentes</h4><ul class="st-fuentes">${F.fuentes.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul><p class="dr-nota">Revisado el ${F.revisado}.</p></div>
  </section>`;

  /* ---------- Armado y navegación (las páginas usan <base href="/">) ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#el-balance" data-ir="el-balance"><span class="dr-nav__ico">±</span>El balance</a>
      <a href="#los-oficios" data-ir="los-oficios"><span class="dr-nav__ico">↕</span>Los oficios</a>
      <a href="#habilidades" data-ir="habilidades"><span class="dr-nav__ico">✦</span>Habilidades</a>
      <a href="#la-ia" data-ir="la-ia"><span class="dr-nav__ico">◉</span>La IA</a>
      <a href="#cien-personas" data-ir="cien-personas"><span class="dr-nav__ico">☺</span>Si fueran 100</a>
      <a href="#colombia" data-ir="colombia"><span class="dr-nav__ico">⌖</span>Colombia</a>
      <a href="#las-empresas" data-ir="las-empresas"><span class="dr-nav__ico">▦</span>Las empresas</a>
      <a href="#letra-menuda" data-ir="letra-menuda"><span class="dr-nav__ico">i</span>Letra menuda</a>
    </div></nav>
    <div class="dr-vistas">${balance()}${oficios()}${habilidades()}${ia()}${cien()}${colombia()}${empresas()}${menuda()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  /* Eventos */
  raiz.addEventListener("click", (e) => {
    const b = e.target.closest("button, [role=button]"); if (!b) return;
    if (b.dataset.of) pintaOficios(b.dataset.of);
    else if (b.dataset.chip) pintaMedidor(b.dataset.chip);
    else if (b.dataset.hab) pintaHab(b.dataset.hab);
    else if (b.dataset.mod) pintaMod(+b.dataset.mod);
    else if (b.dataset.cien) { cienModo = b.dataset.cien; pintaCien(false); }
    else if (b.dataset.foco) { cienFoco = cienFoco === b.dataset.foco ? null : b.dataset.foco; pintaCien(false); }
    else if (b.hasAttribute("data-waffle-play")) juegaWaffle();
    else if (b.classList.contains("fe-tend__f")) b.setAttribute("aria-expanded", b.getAttribute("aria-expanded") !== "true");
  });
  raiz.addEventListener("keydown", (e) => { if ((e.key === "Enter" || e.key === " ") && e.target.classList.contains("fe-tend__f")) { e.preventDefault(); e.target.click(); } });
  raiz.querySelector("[data-oficio]").addEventListener("change", (e) => pintaMedidor(e.target.value));
  pintaOficios("pct"); pintaHab("hoy"); pintaMod(2); pintaCien(true); armaWaffle();

  /* Animaciones al abrir cada pestaña: contadores, anillos y la cuadrícula */
  const anima = (vista) => {
    vista.querySelectorAll("[data-cuenta]").forEach((el) => {
      const fin = +el.dataset.cuenta, t0 = performance.now(), dur = 1100;
      const paso = (t) => { const p = Math.min(1, (t - t0) / dur), v = fin * (1 - Math.pow(1 - p, 3)); el.textContent = el.dataset.pre + num(Math.round(v)) + el.dataset.suf; if (p < 1) requestAnimationFrame(paso); };
      requestAnimationFrame(paso);
    });
    vista.querySelectorAll("[data-anillo]").forEach((c) => { c.style.strokeDashoffset = 314.16; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.strokeDashoffset = 314.16 * (1 - c.dataset.anillo / 100); })); });
    if (vista.dataset.vista === "el-balance") juegaWaffle();
    if (vista.dataset.vista === "los-oficios") { const a = raiz.querySelector("[data-aguja]"); a.style.transform = "rotate(-90deg)"; setTimeout(() => pintaMedidor(raiz.querySelector("[data-oficio]").value || "Desarrolladores web"), 250); }
    if (vista.dataset.vista === "cien-personas") pintaCien(true);
  };
  raiz.querySelector("[data-oficio]").value = "Desarrolladores web";

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "el-balance";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`);
    vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    /* Reinicia las animaciones CSS de la pestaña */
    vista.querySelectorAll("*").forEach((el) => { if (getComputedStyle(el).animationName !== "none") { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; } });
    anima(vista);
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "el-balance", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
