/* Infografía interactiva «ChatGPT, Gemini y Claude». Navegación por #ancla: #frente, #edad, #crecimiento, #modelos, #para-que, #precios, #datos.
   Usa los estilos de drones (dr-*), eléctricos (ev-*) y los suyos (ia-*). Datos en datos.js. Las figuras de marca son propias (círculo, rombo y cuadro), no los logos. */
(() => {
  const raiz = document.getElementById("ia-app");
  if (!raiz || !window.IA) return;
  const D = window.IA, M = D.marcas, ORDEN = ["chatgpt", "gemini", "claude"];
  const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const MES3 = ["ene.", "feb.", "mar.", "abr.", "may.", "jun.", "jul.", "ago.", "sep.", "oct.", "nov.", "dic."];
  const num = (n, d = 0) => Number(n).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const usd = (p) => p === null || p === undefined ? "—" : p === 0 ? "Gratis" : `US$${num(p, p % 1 ? 2 : 0)}`;
  const fechaD = (iso) => { const [a, m, d] = iso.split("-").map(Number); return new Date(a, (m || 1) - 1, d || 1); };
  const fechaT = (iso) => { const [a, m, d] = iso.split("-").map(Number); return d ? `${d} de ${MESES[m - 1]} de ${a}` : m ? `${MESES[m - 1]} de ${a}` : `${a}`; };
  const fechaC = (iso) => { const [a, m, d] = iso.split("-").map(Number); return d ? `${d} ${MES3[m - 1]} ${a}` : `${MES3[m - 1]} ${a}`; };
  const DIA = 864e5;
  const edad = (iso, hasta = new Date()) => { const n = fechaD(iso); let a = hasta.getFullYear() - n.getFullYear(), m = hasta.getMonth() - n.getMonth(), d = hasta.getDate() - n.getDate();
    if (d < 0) { m--; d += new Date(hasta.getFullYear(), hasta.getMonth(), 0).getDate(); } if (m < 0) { a--; m += 12; } return { a, m, d }; };
  const edadT = (e) => `${e.a} ${e.a === 1 ? "año" : "años"}, ${e.m} ${e.m === 1 ? "mes" : "meses"} y ${e.d} ${e.d === 1 ? "día" : "días"}`;
  const FORMA = { chatgpt: '<circle cx="10" cy="10" r="8"/>', gemini: '<path d="M10 1.5 18.5 10 10 18.5 1.5 10Z"/>', claude: '<rect x="2.5" y="2.5" width="15" height="15" rx="4"/>' };
  const forma = (m, t = 16) => `<svg class="ia-forma" viewBox="0 0 20 20" width="${t}" height="${t}" aria-hidden="true" style="fill:${M[m].c}">${FORMA[m]}</svg>`;
  const chip = (m, txt) => `<span class="ia-chip">${forma(m, 13)}${txt || M[m].n}</span>`;
  const filtro = (grupo, L = ORDEN) => `<div class="ev-btns ia-filtro" data-grupo="${grupo}"><button type="button" aria-pressed="true" data-f="todas">${L.length === 3 ? "Las tres" : "Las dos"}</button>${L.map((m) => `<button type="button" aria-pressed="false" data-f="${m}" style="--c:${M[m].c}">${forma(m, 12)} ${M[m].n}</button>`).join("")}</div>`;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const contar = (el, hasta, dec = 0, ms = 1100) => { if (quieto) { el.textContent = num(hasta, dec); return; } const t0 = performance.now();
    const paso = (t) => { const k = Math.min(1, (t - t0) / ms), v = hasta * (1 - Math.pow(1 - k, 3)); el.textContent = num(v, dec); if (k < 1) requestAnimationFrame(paso); }; requestAnimationFrame(paso); };
  const EMPRESA = { chatgpt: { n: "OpenAI", a: "2015-12-08" }, gemini: { n: "Google", a: "1998-09-04" }, claude: { n: "Anthropic", a: "2021-01" } };
  const ultimo = (m) => D.usuarios[m] ? D.usuarios[m].p[D.usuarios[m].p.length - 1] : null;

  /* ---------- 1. Frente a frente ---------- */
  const filaDuelo = (k, t) => `<div class="ia-duelo__f" data-fila="${k}"><span class="ia-duelo__t">${t}</span><div class="ia-duelo__l"></div><div class="ia-duelo__r"></div></div>`;
  const sel = (lado, def) => `<label class="ia-duelo__sel"><span>${lado === "a" ? "Esquina 1" : "Esquina 2"}</span><select data-duelo="${lado}">${ORDEN.map((m) => `<option value="${m}"${m === def ? " selected" : ""}>${M[m].n}</option>`).join("")}</select></label>`;
  const frente = () => `<section class="dr-vista" data-vista="frente">
    <div class="dr-bloque"><h3><span>01</span> Las 3 en una mirada</h3><p class="dr-sub">El reloj de cada tarjeta cuenta, en vivo, cuánto tiempo lleva abierta al público cada una.</p>
      <div class="ia-cartas">${ORDEN.map((m, i) => { const x = M[m]; return `<article class="ia-carta" style="--c:${x.c};--claro:${x.claro};--d:${i * 0.12}s">
        <div class="ia-carta__cab">${forma(m, 34)}<div><h4>${x.n}</h4><span>de ${x.emp}</span></div></div>
        <div class="ia-reloj"><small>Edad</small><b data-vivo="${x.nace}">${edadT(edad(x.nace))}</b><span class="ia-reloj__s"><i data-seg="${x.nace}">0</i> segundos desde que llegó</span></div>
        <dl><div><dt>Llegó</dt><dd>${x.naceT}</dd></div>
          <div><dt>Usuarios</dt><dd><strong>${x.usuarios}</strong> ${x.usuariosD}</dd></div>
          <div><dt>Modelo más nuevo</dt><dd><strong>${x.modelo}</strong>. ${x.modeloD}</dd></div>
          <div><dt>Plan estándar</dt><dd><strong>${x.precio}</strong> ${x.precioD}</dd></div>
          <div><dt>Versión gratis</dt><dd>${x.gratis ? "Sí, con límites" : "No"}</dd></div></dl>
        <p class="ia-carta__f">Usuarios: ${x.usuariosF}.</p></article>`; }).join("")}</div></div>
    <div class="dr-bloque"><h3><span>02</span> El duelo: escoge dos</h3><p class="dr-sub">Pon a dos de ellas, una contra la otra. Las barras comparan lo que se puede medir.</p>
      <div class="ia-duelo"><div class="ia-duelo__sels">${sel("a", "chatgpt")}<b class="ia-duelo__vs">VS</b>${sel("b", "claude")}</div>
        <div class="ia-duelo__cab"><span></span><div data-cab="a"></div><div data-cab="b"></div></div>
        ${filaDuelo("edad", "Días abierta al público")}${filaDuelo("empresa", "Edad de la empresa")}${filaDuelo("usuarios", "Usuarios (millones)")}${filaDuelo("entrada", "Plan pago más barato al mes")}</div>
      <p class="dr-nota">ChatGPT cuenta usuarios a la semana y Gemini, usuarios en total, según cada empresa: no se miden igual. Anthropic no publica la cifra de Claude. Google existe desde 1998; Google DeepMind, el laboratorio que hace Gemini, desde 2023. Precios en dólares de Estados Unidos.</p></div>
  </section>`;
  const datoDuelo = (m) => { const u = ultimo(m), hoy = new Date(), planes = D.planes[m].filter((p) => p.p);
    return { edad: Math.floor((hoy - fechaD(M[m].nace)) / DIA), empresa: edad(EMPRESA[m].a).a, usuarios: u ? u.v : null,
      entrada: Math.min(...planes.map((p) => p.p)) }; };
  const pintarDuelo = () => { const a = raiz.querySelector('[data-duelo="a"]').value, b = raiz.querySelector('[data-duelo="b"]').value, A = datoDuelo(a), B = datoDuelo(b);
    raiz.querySelector('[data-cab="a"]').innerHTML = chip(a); raiz.querySelector('[data-cab="b"]').innerHTML = chip(b);
    const txt = { edad: (v) => `${num(v)} días`, empresa: (v, m) => `${v} años (${EMPRESA[m].n})`, usuarios: (v, m) => v === null ? "Sin cifra pública" : `${num(v)} M ${D.usuarios[m].tipo === "a la semana" ? "a la semana" : ""}`.trim(),
      entrada: (v) => usd(v) };
    Object.keys(txt).forEach((k) => { const f = raiz.querySelector(`[data-fila="${k}"]`), mx = Math.max(A[k] || 0, B[k] || 0) || 1;
      [[a, A[k], ".ia-duelo__l"], [b, B[k], ".ia-duelo__r"]].forEach(([m, v, c]) => { const caja = f.querySelector(c);
        caja.innerHTML = `<span class="ia-duelo__b"><i style="background:${M[m].c}"></i></span><b>${txt[k](v, m)}</b>`;
        const i = caja.querySelector("i"); i.style.width = "0"; requestAnimationFrame(() => requestAnimationFrame(() => { i.style.width = `${v === null ? 0 : Math.max(3, v / mx * 100)}%`; })); }); }); };

  /* ---------- 2. Edad ---------- */
  const T0 = fechaD("2015-06-01"), T1 = fechaD("2027-01-31"), pos = (iso) => ((fechaD(iso) - T0) / (T1 - T0) * 100).toFixed(2);
  const FIN = Math.round((fechaD("2026-12-12") - T0) / DIA);
  const edades = () => { const filas = []; ORDEN.forEach((m) => { filas.push({ m, t: EMPRESA[m].n, s: "la empresa", a: EMPRESA[m].a }); filas.push({ m, t: M[m].n, s: "el asistente", a: M[m].nace }); });
    const mx = Math.max(...filas.map((f) => (new Date() - fechaD(f.a)) / DIA / 365.25));
    return `<div class="ia-edades">${filas.map((f, i) => { const v = (new Date() - fechaD(f.a)) / DIA / 365.25;
      return `<div class="ia-edad${f.s === "la empresa" ? " ia-edad--emp" : ""}" style="--d:${i * 0.07}s"><span class="ia-edad__n">${forma(f.m, 12)}<b>${f.t}</b><small>${f.s} · desde ${fechaT(f.a)}</small></span>
        <span class="ia-edad__p"><i style="--v:${(v / mx * 100).toFixed(1)}%;background:${M[f.m].c}"></i></span><b class="ia-edad__v">${num(v, 1)} años</b></div>`; }).join("")}</div>`; };
  const edadV = () => `<section class="dr-vista" data-vista="edad">
    <div class="dr-bloque"><h3><span>01</span> Viaja en el tiempo</h3><p class="dr-sub">Mueve la barra o dale a reproducir: verás qué existía en cada momento y qué edad tenía cada una.</p>
      <div class="ia-viaje"><div class="ia-viaje__pista">${[2016, 2018, 2020, 2022, 2024, 2026].map((a) => `<span class="ia-viaje__eje" style="left:${pos(`${a}-01-01`)}%">${a}</span>`).join("")}
        ${ORDEN.map((m) => `<div class="ia-viaje__carril"><span class="ia-viaje__nom">${forma(m, 11)} ${M[m].n}</span>${D.hitos.filter((h) => h.m === m).map((h) => `<i class="ia-viaje__p" data-a="${h.a}" style="left:${pos(h.a)}%;--c:${M[m].c}" title="${fechaT(h.a)}: ${h.t}"></i>`).join("")}</div>`).join("")}
        <div class="ia-viaje__cursor"></div></div>
        <div class="ia-viaje__ctrl"><button type="button" class="ia-play" data-viaje-play>▶ Reproducir</button><input type="range" min="0" max="${FIN}" value="${FIN}" step="1" data-viaje aria-label="Fecha de la línea de tiempo"><b class="ia-viaje__f" data-viaje-f></b></div>
        <div class="ia-viaje__lect" data-viaje-lect aria-live="polite"></div></div></div>
    <div class="dr-bloque"><h3><span>02</span> Cuántos años tiene cada una</h3><p class="dr-sub">La empresa y su asistente, hasta hoy. La más joven de las empresas es la que hace Claude; el asistente más viejo es ChatGPT.</p>${edades()}</div>
    <div class="dr-bloque"><h3><span>03</span> Los hitos, uno por uno</h3><p class="dr-sub">Filtra por marca.</p>${filtro("hitos")}
      <ol class="ia-hitos">${D.hitos.map((h, i) => `<li data-m="${h.m}" style="--c:${M[h.m].c};--d:${i * 0.04}s"><b>${fechaC(h.a)}</b><div>${chip(h.m)}<h4>${h.t}</h4><p>${h.d}</p></div></li>`).join("")}</ol></div>
  </section>`;
  const pintarViaje = (dias) => { const f = new Date(T0.getTime() + dias * DIA), iso = (d) => d.toISOString().slice(0, 10);
    raiz.querySelector(".ia-viaje__cursor").style.left = `${((f - T0) / (T1 - T0) * 100).toFixed(2)}%`;
    raiz.querySelector("[data-viaje-f]").textContent = `${MES3[f.getMonth()]} ${f.getFullYear()}`;
    raiz.querySelectorAll(".ia-viaje__p").forEach((p) => p.classList.toggle("ia-on", fechaD(p.dataset.a) <= f));
    const pasados = D.hitos.filter((h) => fechaD(h.a) <= f), ult = pasados[pasados.length - 1];
    raiz.querySelector("[data-viaje-lect]").innerHTML = `<div class="ia-viaje__h">${ult ? `${chip(ult.m)}<b>${fechaT(ult.a)}</b><h4>${ult.t}</h4><p>${ult.d}</p>` : "<h4>Todavía no existe ninguna de las tres empresas de IA.</h4><p>Google ya existe desde 1998.</p>"}</div>
      <div class="ia-viaje__e">${ORDEN.map((m) => { const n = fechaD(M[m].nace); return `<div style="--c:${M[m].c}">${forma(m, 14)}<span>${M[m].n}</span><b>${n <= f ? edadT(edad(M[m].nace, f)) : "aún no existe"}</b></div>`; }).join("")}</div>`;
    void iso; };

  /* ---------- 3. Crecimiento ---------- */
  const ANGOSTO = raiz.clientWidth < 600, G = ANGOSTO ? { w: 360, h: 330, l: 40, r: 14, t: 34, b: 30 } : { w: 720, h: 330, l: 52, r: 120, t: 18, b: 34 }, G0 = fechaD("2023-07-01"), G1 = fechaD("2026-12-31"), YMAX = 1300;
  const gx = (iso) => G.l + (fechaD(iso) - G0) / (G1 - G0) * (G.w - G.l - G.r), gy = (v) => G.t + (1 - v / YMAX) * (G.h - G.t - G.b);
  const lineas = () => ORDEN.filter((m) => D.usuarios[m]).map((m) => { const P = D.usuarios[m].p; let s = "";
    for (let i = 1; i < P.length; i++) { const hueco = (fechaD(P[i].a) - fechaD(P[i - 1].a)) / DIA > 300;
      s += `<path class="ia-g__l${hueco ? " ia-g__l--hueco" : ""}" data-m="${m}" d="M${gx(P[i - 1].a).toFixed(1)} ${gy(P[i - 1].v).toFixed(1)}L${gx(P[i].a).toFixed(1)} ${gy(P[i].v).toFixed(1)}" stroke="${M[m].c}" style="--i:${i}"/>`; }
    s += P.map((p, i) => `<g class="ia-g__p" data-m="${m}" data-punto="${m}|${i}" tabindex="0" role="button" aria-label="${M[m].n}, ${fechaT(p.a)}: ${num(p.v)} millones ${D.usuarios[m].tipo === "a la semana" ? "a la semana" : "de usuarios"}" style="--i:${i}"><circle r="14" fill="transparent" cx="${gx(p.a).toFixed(1)}" cy="${gy(p.v).toFixed(1)}"/><circle class="ia-g__dot" r="5.5" cx="${gx(p.a).toFixed(1)}" cy="${gy(p.v).toFixed(1)}" fill="${M[m].c}"/></g>`).join("");
    const u = P[P.length - 1]; s += ANGOSTO ? `<text class="ia-g__nom" data-m="${m}" text-anchor="end" x="${(gx(u.a) - 10).toFixed(1)}" y="${(gy(u.v) + (m === "gemini" ? 22 : -12)).toFixed(1)}">${M[m].n} · ${num(u.v)} M</text>`
      : `<text class="ia-g__nom" data-m="${m}" x="${(gx(u.a) + 12).toFixed(1)}" y="${(gy(u.v) + (m === "gemini" ? 14 : -4)).toFixed(1)}">${M[m].n} · ${num(u.v)} M</text>`; return s; }).join("");
  const grafica = () => `<svg class="ia-g" viewBox="0 0 ${G.w} ${G.h}" role="img" aria-label="Usuarios de ChatGPT y Gemini, en millones, de 2023 a 2026, según OpenAI y Google">
    ${[0, 250, 500, 750, 1000, 1250].map((v) => `<line class="ia-g__grid" x1="${G.l}" x2="${G.w - G.r + 10}" y1="${gy(v)}" y2="${gy(v)}"/><text class="ia-g__y" x="${G.l - 8}" y="${gy(v) + 4}">${num(v)}</text>`).join("")}
    ${[2024, 2025, 2026].map((a) => `<text class="ia-g__x" x="${gx(`${a}-01-01`)}" y="${G.h - 8}">${a}</text><line class="ia-g__grid" x1="${gx(`${a}-01-01`)}" x2="${gx(`${a}-01-01`)}" y1="${G.t}" y2="${G.h - G.b}"/>`).join("")}
    ${lineas()}</svg>`;
  const crec = (m) => { const P = D.usuarios[m].p, a = P.find((p) => p.a.startsWith("2025-10")), b = P[P.length - 1]; return { a, b, pct: (b.v / a.v - 1) * 100 }; };
  const crecimiento = () => `<section class="dr-vista" data-vista="crecimiento">
    <div class="dr-bloque"><h3><span>01</span> Cuánta gente las usa</h3><p class="dr-sub">Millones de usuarios según cada empresa. Toca un punto para ver la cifra y su fuente, o dale a reproducir.</p>
      <div class="ia-g__ctrl"><button type="button" class="ia-play" data-g-play>▶ Reproducir</button>${filtro("grafica", ["chatgpt", "gemini"])}</div>
      <div class="ia-g__caja">${grafica()}<div class="ia-g__tip" data-g-tip hidden></div></div>
      <div class="ia-g__ley"><span>${forma("chatgpt", 12)}<em>ChatGPT: usuarios <b>a la semana</b> (OpenAI)</em></span><span>${forma("gemini", 12)}<em>Gemini: usuarios <b>en total</b> (Google)</em></span><span><i class="ia-g__guion"></i><em>tramo de más de 10 meses sin cifras</em></span></div>
      <p class="dr-nota">Las líneas solo unen las cifras que publicó cada empresa; entre un punto y otro no hay datos. Contar usuarios a la semana es más exigente que contarlos al mes, así que las dos curvas no se comparan de forma directa.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Cuánto crecieron en un año</h3><p class="dr-sub">De octubre de 2025 a la cifra más reciente.</p>
      <div class="ia-crec">${["chatgpt", "gemini"].map((m) => { const c = crec(m); return `<div style="--c:${M[m].c}"><span>${chip(m)}</span><b class="ia-crec__n">+<i data-cuenta="${c.pct.toFixed(0)}">0</i> %</b>
        <p>De <strong>${num(c.a.v)}</strong> a <strong>${num(c.b.v)}</strong> millones ${D.usuarios[m].tipo === "a la semana" ? "a la semana" : "de usuarios"}</p><small>${fechaT(c.a.a)} → ${fechaT(c.b.a)}</small></div>`; }).join("")}
        <div class="ia-crec--sin" style="--c:${M.claude.c}"><span>${chip("claude")}</span><b class="ia-crec__n">?</b><p>Anthropic <strong>no publica</strong> cuántos usuarios tiene Claude.</p><small>Su señal de crecimiento: el 19 de noviembre salió a bolsa y recaudó más de 107.000 millones de dólares, la mayor salida a bolsa de la historia, según NPR.</small></div></div>
      <p class="dr-nota">Porcentajes calculados por Tecnocríticos con las cifras de cada empresa.</p></div>
  </section>`;

  /* ---------- 4. Modelos ---------- */
  const R0 = fechaD("2026-09-15"), R1 = fechaD("2026-12-20"), rx = (iso) => ((fechaD(iso) - R0) / (R1 - R0) * 100).toFixed(2);
  const todosMod = ORDEN.flatMap((m) => D.modelos[m].map((x, i) => ({ ...x, m, k: `${m}-${i}` }))).sort((a, b) => fechaD(a.a) - fechaD(b.a));
  const diasCarrera = Math.round((fechaD(todosMod[todosMod.length - 1].a) - fechaD(todosMod[0].a)) / DIA);
  const modelos = () => `<section class="dr-vista" data-vista="modelos">
    <div class="dr-bloque"><h3><span>01</span> La carrera de los modelos</h3><p class="dr-sub">El modelo es el «cerebro» detrás de cada asistente. Entre el ${fechaT(todosMod[0].a)} y el ${fechaT(todosMod[todosMod.length - 1].a)} salieron <b>al menos ${todosMod.length} modelos en ${diasCarrera} días</b>. Toca cada punto.</p>
      <div class="ia-carrera"><div class="ia-carrera__in">${["2026-10-01", "2026-11-01", "2026-12-01"].map((a) => `<span class="ia-carrera__eje" style="left:${rx(a)}%">${MES3[fechaD(a).getMonth()]}</span>`).join("")}
        ${ORDEN.map((m) => `<div class="ia-carrera__c"><span class="ia-carrera__nom">${forma(m, 11)} ${M[m].n}</span>${D.modelos[m].map((x, i) => `<button type="button" class="ia-carrera__p${x.top ? " ia-top" : ""}" data-mod="${m}-${i}" style="left:${rx(x.a)}%;--c:${M[m].c};--i:${todosMod.findIndex((t) => t.k === `${m}-${i}`)}" aria-label="${x.n}, ${fechaT(x.a)}"></button>`).join("")}</div>`).join("")}</div></div>
      <div class="ia-mod__det" data-mod-det aria-live="polite"></div></div>
    <div class="dr-bloque"><h3><span>02</span> Las familias de hoy</h3><p class="dr-sub">La estrella marca el modelo más avanzado de cada empresa. La descripción es la que da cada una.</p>
      <div class="ia-fam">${ORDEN.map((m) => `<div style="--c:${M[m].c};--claro:${M[m].claro}"><h4>${forma(m, 16)} ${M[m].n}</h4>${D.modelos[m].map((x, i) => `<button type="button" class="ia-fam__m" data-mod="${m}-${i}"><b>${x.top ? "★ " : ""}${x.n}</b><small>${fechaT(x.a)}</small></button>`).join("")}</div>`).join("")}</div></div>
  </section>`;
  const pintarMod = (k) => { const x = todosMod.find((t) => t.k === k); if (!x) return;
    raiz.querySelectorAll("[data-mod]").forEach((b) => b.classList.toggle("ia-sel", b.dataset.mod === k));
    const det = raiz.querySelector("[data-mod-det]"); det.style.setProperty("--c", M[x.m].c);
    det.innerHTML = `<div class="ia-entra">${chip(x.m, `${M[x.m].n} · ${M[x.m].emp}`)}<h4>${x.top ? "★ " : ""}${x.n}</h4><b>${fechaT(x.a)}</b><p>${x.u}</p></div>`; };

  /* ---------- 5. ¿Para qué? ---------- */
  const paraQue = () => `<section class="dr-vista" data-vista="para-que">
    <div class="dr-bloque"><h3><span>01</span> ¿Qué quieres hacer?</h3><p class="dr-sub">Escoge una tarea y mira qué ofrece cada una. Es lo que anuncia cada empresa, no una prueba de Tecnocríticos.</p>
      <div class="ia-tareas" role="tablist">${D.tareas.map((t, i) => `<button type="button" role="tab" data-tarea="${t.k}" aria-selected="${i === 0}"><span>${t.ico}</span>${t.t}</button>`).join("")}</div>
      <div class="ia-tarea" data-tarea-caja aria-live="polite"></div></div>
    <div class="dr-bloque"><h3><span>02</span> Tu combinación</h3><p class="dr-sub">Marca todo lo que haces con frecuencia y te decimos cuál probar primero, según lo que más destaca cada empresa.</p>
      <div class="ia-quiz">${D.tareas.map((t) => `<label><input type="checkbox" value="${t.k}"><span>${t.ico} ${t.t}</span></label>`).join("")}</div>
      <div class="ia-quiz__r" data-quiz aria-live="polite"></div></div>
  </section>`;
  const pintarTarea = (k) => { const t = D.tareas.find((x) => x.k === k);
    raiz.querySelectorAll("[data-tarea]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.tarea === k)));
    raiz.querySelector("[data-tarea-caja]").innerHTML = `<div class="ia-tarea__cols">${ORDEN.map((m, i) => `<article class="${t.destaca === m ? "ia-dest" : ""}" style="--c:${M[m].c};--claro:${M[m].claro};--d:${i * 0.1}s">
      ${t.destaca === m ? '<span class="ia-dest__b">La que más lo destaca</span>' : ""}<h4>${forma(m, 18)} ${M[m].n}</h4><p>${t[m]}</p></article>`).join("")}</div>
      <p class="ia-tarea__por"><b>${t.destaca ? `¿Por qué ${M[t.destaca].n}?` : "Empate"}</b> ${t.por}</p>`; };
  const pintarQuiz = () => { const k = [...raiz.querySelectorAll(".ia-quiz input:checked")].map((i) => i.value), caja = raiz.querySelector("[data-quiz]");
    if (!k.length) { caja.innerHTML = "<p>Marca al menos una tarea.</p>"; return; }
    const cuenta = { chatgpt: 0, gemini: 0, claude: 0 }; k.forEach((x) => { const t = D.tareas.find((y) => y.k === x); if (t.destaca) cuenta[t.destaca]++; });
    const mx = Math.max(...Object.values(cuenta)), top = ORDEN.filter((m) => cuenta[m] === mx && mx > 0);
    caja.innerHTML = `<div class="ia-quiz__barras">${ORDEN.map((m) => `<div><span>${chip(m)}</span><span class="ia-quiz__p"><i style="width:${k.length ? cuenta[m] / k.length * 100 : 0}%;background:${M[m].c}"></i></span><b>${cuenta[m]}</b></div>`).join("")}</div>
      <p class="ia-quiz__txt">${top.length ? `Para lo que marcaste, prueba primero <strong>${top.map((m) => M[m].n).join(" y ")}</strong>.` : "Para lo que marcaste, ninguna se destaca sola."} Las 3 tienen versión gratis: compáralas con tus propias tareas antes de pagar.</p>`; };

  /* ---------- 6. Precios ---------- */
  const PMAX = 200, px = (p) => (p / PMAX * 100).toFixed(2);
  const precios = () => `<section class="dr-vista" data-vista="precios">
    <div class="dr-bloque"><h3><span>01</span> La escalera de precios</h3><p class="dr-sub">Planes al mes en dólares de Estados Unidos, de gratis a US$200. Pasa el dedo o el cursor por cada punto.</p>
      <div class="ia-esc">${ORDEN.map((m) => `<div class="ia-esc__f"><span class="ia-esc__nom">${forma(m, 13)} ${M[m].n}</span><div class="ia-esc__r">${D.planes[m].filter((p) => p.p !== null).map((p, i, L) => `<span class="ia-esc__p${i && p.p - L[i - 1].p < 12 ? " ia-arriba" : ""}" style="left:${px(p.p)}%;--c:${M[m].c};--i:${i}" tabindex="0"><i></i><em>${p.n}<b>${usd(p.p)}</b></em></span>`).join("")}</div></div>`).join("")}
        <div class="ia-esc__eje">${[0, 50, 100, 150, 200].map((v) => `<span style="left:${px(v)}%">US$${v}</span>`).join("")}</div></div>
      <div class="ia-planes">${ORDEN.map((m) => `<div style="--c:${M[m].c}"><h4>${forma(m, 14)} ${M[m].n}</h4><ul>${D.planes[m].map((p) => `<li><span>${p.n}</span><b>${p.p === null ? "precio no confirmado" : usd(p.p)}</b>${p.d ? `<small>${p.d}</small>` : ""}</li>`).join("")}</ul></div>`).join("")}</div>
      <p class="dr-nota">Precios publicados por cada empresa para Estados Unidos, revisados el ${D.revisado}. En Colombia el cobro llega en pesos y el valor final depende del banco y los impuestos. Los precios de ChatGPT Go y Pro no se pudieron confirmar en una fuente oficial.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Calcula cuánto pagarías</h3><p class="dr-sub">Escoge un plan de cada una y los meses. Si escribes el precio del dólar del día, te lo damos en pesos.</p>
      <div class="ia-calc"><div class="ia-calc__ctrl">${ORDEN.map((m) => `<label>${chip(m)}<select data-calc="${m}">${D.planes[m].filter((p) => p.p !== null).map((p) => `<option value="${p.p}"${p.n === { chatgpt: "Plus", gemini: "AI Pro", claude: "Pro" }[m] ? " selected" : ""}>${p.n} · ${usd(p.p)}</option>`).join("")}</select></label>`).join("")}
        <label class="ia-calc__meses"><span>Meses: <b data-calc-m>12</b></span><input type="range" min="1" max="24" value="12" data-calc-meses></label>
        <label class="ia-calc__trm"><span>Dólar en pesos (opcional)</span><input type="number" min="0" step="1" inputmode="numeric" placeholder="Ej.: el del día" data-calc-trm></label>
        <label class="ia-calc__anual"><input type="checkbox" data-calc-anual> Claude Pro pagado por año (US$17 al mes)</label></div>
        <div class="ia-calc__res" data-calc-res></div></div></div>
  </section>`;
  const pintarCalc = () => { const meses = +raiz.querySelector("[data-calc-meses]").value, trm = +raiz.querySelector("[data-calc-trm]").value || 0, anual = raiz.querySelector("[data-calc-anual]").checked;
    raiz.querySelector("[data-calc-m]").textContent = meses;
    const tot = ORDEN.map((m) => { let p = +raiz.querySelector(`[data-calc="${m}"]`).value; if (m === "claude" && p === 20 && anual) p = 17; return { m, p, t: p * meses }; }), mx = Math.max(...tot.map((x) => x.t), 1);
    raiz.querySelector("[data-calc-res]").innerHTML = tot.map((x) => `<div class="ia-calc__f"><span>${chip(x.m)}</span><span class="ia-calc__b"><i style="width:${Math.max(x.t ? 2 : 0, x.t / mx * 100)}%;background:${M[x.m].c}"></i></span><b>${x.t ? `US$${num(x.t, x.t % 1 ? 2 : 0)}` : "US$0"}${trm && x.t ? `<small>≈ $${num(x.t * trm)} pesos</small>` : ""}</b></div>`).join("")
      + `<p class="ia-calc__tot">Las 3 juntas: <b>US$${num(tot.reduce((a, x) => a + x.t, 0), 2)}</b>${trm ? ` · ≈ $${num(tot.reduce((a, x) => a + x.t, 0) * trm)} pesos` : ""} en ${meses} ${meses === 1 ? "mes" : "meses"}.</p>`; };

  /* ---------- 7. Datos útiles y mirada ---------- */
  const datos = () => `<section class="dr-vista" data-vista="datos">
    <div class="dr-bloque"><h3><span>01</span> ${D.utiles.length} datos útiles</h3><p class="dr-sub">Toca cada tarjeta para darle la vuelta.</p>
      <div class="ia-utiles">${D.utiles.map((u, i) => `<button type="button" class="ia-util" style="--d:${i * 0.08}s" aria-pressed="false"><span class="ia-util__a"><b>${i + 1}</b>${u.t}</span><span class="ia-util__b">${u.d}</span></button>`).join("")}</div></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Sus planes estándar cuestan lo mismo. No hay una mejor para todo: elige por lo que haces y dónde trabajas, no por la marca.</p></div>
    <div class="dr-bloque ia-transp"><p><b>Nota de transparencia:</b> Tecnocríticos usa herramientas de Anthropic, la empresa que hace Claude, en su trabajo editorial. Por eso esta comparación se apoya en lo que publica cada empresa, atribuye cada afirmación y no declara un ganador.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Fuentes</h3><ul class="ia-fuentes">${D.fuentes.map((f) => `<li><a href="${f.u}" target="_blank" rel="noopener">${f.n}</a></li>`).join("")}</ul>
      <p class="dr-nota">Datos revisados el ${D.revisado}. Las cifras de usuarios de 2023 y 2025 vienen de anuncios anteriores de OpenAI y Alphabet.</p></div>
  </section>`;

  /* ---------- Armado y navegación ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#frente" data-ir="frente"><span class="dr-nav__ico">⚔</span>Frente a frente</a>
      <a href="#edad" data-ir="edad"><span class="dr-nav__ico">⏳</span>Edad</a>
      <a href="#crecimiento" data-ir="crecimiento"><span class="dr-nav__ico">↗</span>Crecimiento</a>
      <a href="#modelos" data-ir="modelos"><span class="dr-nav__ico">◈</span>Modelos</a>
      <a href="#para-que" data-ir="para-que"><span class="dr-nav__ico">✦</span>¿Para qué?</a>
      <a href="#precios" data-ir="precios"><span class="dr-nav__ico">$</span>Precios</a>
      <a href="#datos" data-ir="datos"><span class="dr-nav__ico">i</span>Datos útiles</a>
    </div></nav>
    <div class="dr-vistas">${frente()}${edadV()}${crecimiento()}${modelos()}${paraQue()}${precios()}${datos()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  /* Relojes en vivo */
  const tic = () => { const hoy = new Date();
    raiz.querySelectorAll("[data-vivo]").forEach((el) => { el.textContent = edadT(edad(el.dataset.vivo, hoy)); });
    raiz.querySelectorAll("[data-seg]").forEach((el) => { el.textContent = num(Math.floor((hoy - fechaD(el.dataset.seg)) / 1000)); }); };
  tic(); setInterval(tic, 1000);

  /* Viaje en el tiempo */
  const rango = raiz.querySelector("[data-viaje]"), bViaje = raiz.querySelector("[data-viaje-play]"); let anim = null;
  const pararViaje = () => { cancelAnimationFrame(anim); anim = null; bViaje.textContent = "▶ Reproducir"; };
  rango.addEventListener("input", () => { if (anim) pararViaje(); pintarViaje(+rango.value); });
  bViaje.addEventListener("click", () => { if (anim) { pararViaje(); return; } bViaje.textContent = "❚❚ Pausa"; let v = +rango.value >= FIN ? 0 : +rango.value, t0 = null;
    const paso = (t) => { if (t0 === null) t0 = t; v = Math.min(FIN, v + (t - t0) * FIN / 9000); t0 = t; rango.value = v; pintarViaje(Math.round(v)); if (v < FIN) anim = requestAnimationFrame(paso); else pararViaje(); };
    anim = requestAnimationFrame(paso); });
  pintarViaje(FIN);

  /* Gráfica: reproducir y puntos */
  const svg = raiz.querySelector(".ia-g"), tip = raiz.querySelector("[data-g-tip]");
  const reproducirG = () => { svg.classList.remove("ia-g--anda"); void svg.getBBox(); svg.classList.add("ia-g--anda"); tip.hidden = true; };
  raiz.querySelector("[data-g-play]").addEventListener("click", reproducirG);
  const verPunto = (g) => { const [m, i] = g.dataset.punto.split("|"), p = D.usuarios[m].p[+i], c = g.querySelector(".ia-g__dot"), caja = svg.getBoundingClientRect(), k = caja.width / G.w;
    tip.innerHTML = `${chip(m)}<b>${num(p.v)} millones</b><span>${D.usuarios[m].tipo === "a la semana" ? "a la semana" : "de usuarios"} · ${fechaT(p.a)}</span><small>${p.f}</small>`;
    tip.hidden = false; const x = +c.getAttribute("cx") * k, y = +c.getAttribute("cy") * k;
    tip.style.left = `${Math.min(Math.max(x, 90), caja.width - 90)}px`; tip.style.top = `${y}px`; tip.classList.toggle("ia-g__tip--abajo", y < 110); };
  svg.addEventListener("click", (e) => { const g = e.target.closest("[data-punto]"); if (g) verPunto(g); else tip.hidden = true; });
  svg.addEventListener("mouseover", (e) => { const g = e.target.closest("[data-punto]"); if (g) verPunto(g); });
  svg.addEventListener("keydown", (e) => { const g = e.target.closest("[data-punto]"); if (g && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); verPunto(g); } });
  svg.addEventListener("focusin", (e) => { const g = e.target.closest("[data-punto]"); if (g) verPunto(g); });

  /* Filtros de marca (hitos y gráfica) */
  raiz.addEventListener("click", (ev) => { const b = ev.target.closest(".ia-filtro [data-f]"); if (!b) return;
    const caja = b.closest("[data-grupo]"), f = b.dataset.f;
    caja.querySelectorAll("[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    if (caja.dataset.grupo === "grafica") { svg.querySelectorAll("[data-m]").forEach((el) => el.classList.toggle("ia-apaga", f !== "todas" && el.dataset.m !== f)); tip.hidden = true; return; }
    caja.closest(".dr-bloque").querySelectorAll("li[data-m]").forEach((el) => { el.hidden = f !== "todas" && el.dataset.m !== f; }); });

  /* Duelo, modelos, tareas, quiz, calculadora, tarjetas */
  raiz.querySelectorAll("[data-duelo]").forEach((s) => s.addEventListener("change", (e) => {
    const otro = raiz.querySelector(`[data-duelo="${e.target.dataset.duelo === "a" ? "b" : "a"}"]`);
    if (otro.value === e.target.value) otro.value = ORDEN.find((m) => m !== e.target.value && m !== otro.dataset.prev) || ORDEN.find((m) => m !== e.target.value);
    raiz.querySelectorAll("[data-duelo]").forEach((x) => { x.dataset.prev = x.value; }); pintarDuelo(); }));
  raiz.querySelectorAll("[data-duelo]").forEach((x) => { x.dataset.prev = x.value; });
  raiz.addEventListener("click", (ev) => {
    const mo = ev.target.closest("[data-mod]"); if (mo) pintarMod(mo.dataset.mod);
    const ta = ev.target.closest("[data-tarea]"); if (ta) pintarTarea(ta.dataset.tarea);
    const ut = ev.target.closest(".ia-util"); if (ut) ut.setAttribute("aria-pressed", String(ut.getAttribute("aria-pressed") !== "true")); });
  raiz.querySelectorAll(".ia-quiz input").forEach((i) => i.addEventListener("change", pintarQuiz));
  raiz.querySelectorAll("[data-calc],[data-calc-meses],[data-calc-trm],[data-calc-anual]").forEach((i) => i.addEventListener("input", pintarCalc));
  pintarMod(todosMod.find((t) => t.top && t.m === "chatgpt").k); pintarTarea(D.tareas[0].k); pintarQuiz(); pintarCalc();

  const alEntrar = { frente: pintarDuelo, crecimiento: () => { reproducirG(); raiz.querySelectorAll("[data-cuenta]").forEach((el) => contar(el, +el.dataset.cuenta)); } };
  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "frente";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`); vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (alEntrar[id]) alEntrar[id]();
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "frente", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
