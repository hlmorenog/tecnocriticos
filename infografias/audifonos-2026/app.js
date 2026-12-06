/* Infografía interactiva «¿Qué audífonos son para ti?». Navegación por #ancla: #tipos, #comparar, #cual, #tecnica, #cuidado.
   Usa los estilos de drones (dr-*), eléctricos (ev-*) y los suyos (aud-*). Ilustraciones en audifonos.js, datos en datos.js. */
(() => {
  const raiz = document.getElementById("aud-app");
  if (!raiz || !window.AUD || !window.AUDD) return;
  const T = AUD.TIPOS, O = AUD.ORDEN, F = AUDD.fichas;
  const chip = (k) => `<span class="aud-chip" style="--c:${T[k].c}">${T[k].n}</span>`;
  const puntos = (v, c) => `<span class="aud-pts" style="--c:${c}" aria-label="${v} de 4">${[1, 2, 3, 4].map((i) => `<i class="${i <= v ? "on" : ""}"></i>`).join("")}</span>`;

  /* ---------- Tipos ---------- */
  const ficha = (k) => { const f = F[k];
    return `<div class="aud-ficha" style="--c:${T[k].c}">
      <figure class="aud-ficha__img">${AUD.svg(k, { canal: true })}<figcaption>${chip(k)}<small>${T[k].es}</small></figcaption></figure>
      <div class="aud-ficha__txt">
        <h4>Dónde van</h4><p class="aud-ficha__donde">${f.donde}</p>
        <h4>Cómo funcionan</h4><p>${f.como}</p>
        <div class="aud-pc"><div><h4>A favor</h4><ul>${f.bien.map((x) => `<li>${x}</li>`).join("")}</ul></div>
          <div><h4>En contra</h4><ul class="aud-contra">${f.mal.map((x) => `<li>${x}</li>`).join("")}</ul></div></div>
        <div class="aud-para"><b>Ideales para</b> ${f.para}</div>
        <div class="aud-medidores">
          <span>Aislamiento ${puntos(f.aisla, T[k].c)}</span><span>Oír el entorno ${puntos(f.entorno, T[k].c)}</span>
          <span>Tamaño ${puntos(f.tamano, T[k].c)}</span><span>Entran al canal <b>${f.canal ? "Sí" : "No"}</b></span></div>
      </div></div>`; };
  const tipos = () => `<section class="dr-vista" data-vista="tipos">
    <div class="dr-bloque"><h3><span>01</span> Los 5 tipos, de afuera hacia adentro</h3>
      <p class="dr-sub">Toca cada tipo para ver dónde va, cómo funciona y para qué sirve. Del más grande, que rodea la oreja, al que ni siquiera usa el oído.</p>
      <div class="aud-sel" role="tablist">${O.map((k, i) => `<button type="button" role="tab" data-tipo="${k}" aria-selected="${i === 0}" style="--c:${T[k].c}">${AUD.svg(k, { ondas: false })}<b>${T[k].n}</b></button>`).join("")}</div>
      <div class="aud-escala" aria-hidden="true"><span>Rodean la oreja</span><i></i><span>Usan el hueso</span></div>
      <div class="aud-panel" data-panel>${ficha(O[0])}</div>
      <p class="dr-nota">Los puntos son una escala orientativa de Tecnocríticos, de 0 a 4, construida con las descripciones de Wikipedia («Headphones» y «Bone conduction»). No miden un modelo concreto: dentro de cada tipo hay grandes diferencias.</p></div>
  </section>`;

  /* ---------- Comparar ---------- */
  const CRIT = [
    { k: "aisla", t: "Aislamiento pasivo", d: "Cuánto ruido bloquean solo por su forma, sin electrónica." },
    { k: "entorno", t: "Oír el entorno", d: "Cuánto te dejan oír lo que pasa alrededor." },
    { k: "tamano", t: "Tamaño", d: "De los más pequeños a los más grandes." },
  ];
  const comparar = () => `<section class="dr-vista" data-vista="comparar">
    <div class="dr-bloque"><h3><span>01</span> Ordénalos según lo que te importa</h3>
      <p class="dr-sub">Elige un criterio y mira cómo cambia el orden. Lo que gana en aislamiento lo pierde en oír el entorno.</p>
      <div class="ev-btns aud-crit">${CRIT.map((c, i) => `<button type="button" data-crit="${c.k}" aria-selected="${i === 0}">${c.t}</button>`).join("")}</div>
      <p class="aud-crit__d" data-crit-d>${CRIT[0].d}</p>
      <div class="aud-rank" data-rank>${O.map((k) => `<div class="aud-rank__f" data-k="${k}" style="--c:${T[k].c}">
        <span class="aud-rank__ico">${AUD.svg(k, { ondas: false })}</span><b>${T[k].n}</b><span class="aud-rank__p"><i></i></span><em></em></div>`).join("")}</div>
      <p class="dr-nota">Escala orientativa de Tecnocríticos (0 a 4). Según Wikipedia, los audífonos cerrados bloquean en general de 8 a 12 decibeles y los in-ear de 10 a 15; los de botón y los abiertos, mucho menos. Los de conducción ósea dejan el canal libre.</p></div>
    <div class="dr-bloque"><h3><span>02</span> El balance en una tabla</h3>
      <div class="aud-tabla" role="table">
        <div class="aud-tabla__f aud-tabla__cab" role="row"><span role="columnheader"></span>${O.map((k) => `<span role="columnheader">${chip(k)}</span>`).join("")}</div>
        ${CRIT.map((c) => `<div class="aud-tabla__f" role="row"><span role="rowheader">${c.t}</span>${O.map((k) => `<span role="cell">${puntos(F[k][c.k], T[k].c)}</span>`).join("")}</div>`).join("")}
        <div class="aud-tabla__f" role="row"><span role="rowheader">Entran al canal</span>${O.map((k) => `<span role="cell"><b>${F[k].canal ? "Sí" : "No"}</b></span>`).join("")}</div>
      </div></div>
  </section>`;

  /* ---------- ¿Cuál te sirve? ---------- */
  const cual = () => `<section class="dr-vista" data-vista="cual">
    <div class="dr-bloque"><h3><span>01</span> ¿Para qué los quieres?</h3>
      <p class="dr-sub">Elige tu uso principal y te decimos qué tipo encaja mejor y por qué.</p>
      <div class="aud-usos">${AUDD.usos.map((u, i) => `<button type="button" data-uso="${u.k}" aria-pressed="${i === 0}"><span>${u.ico}</span>${u.t}</button>`).join("")}</div>
      <div class="aud-reco" data-reco></div>
      <p class="dr-nota">Recomendación de Tecnocríticos a partir de lo que dicen Wikipedia y la OMS sobre aislamiento, entorno y escucha segura. No reemplaza probarlos.</p></div>
  </section>`;
  const reco = (k) => { const u = AUDD.usos.find((x) => x.k === k);
    return `<div class="aud-reco__tipos">${O.map((t) => { const si = u.r.includes(t), pri = u.r[0] === t;
      return `<div class="aud-reco__t${si ? " si" : ""}${pri ? " pri" : ""}" style="--c:${T[t].c}">${AUD.svg(t, { ondas: si })}<b>${T[t].n}</b>${pri ? "<small>Primera opción</small>" : si ? "<small>También sirve</small>" : ""}</div>`; }).join("")}</div>
      <p class="aud-reco__por"><b>${u.t}.</b> ${u.por}</p>`; };

  /* ---------- Por dentro: cerrados, abiertos, cancelación ---------- */
  const RUIDOS = [
    { k: "motor", t: "Motor de avión o bus", v: 4, d: "Es un ruido constante y grave: justo donde la cancelación activa funciona mejor." },
    { k: "voces", t: "Voces en la oficina", v: 1, d: "Las voces cambian todo el tiempo; la cancelación activa las reduce menos. Aquí ayuda más el aislamiento pasivo." },
    { k: "golpes", t: "Golpes y ruidos repentinos", v: 1, d: "Los sonidos bruscos son los que menos cancela; para eso sirve más un buen sello." },
  ];
  const tecnica = () => `<section class="dr-vista" data-vista="tecnica">
    <div class="dr-bloque"><h3><span>01</span> Cerrados o abiertos</h3>
      <p class="dr-sub">Los over-ear y los on-ear pueden tener la copa cerrada o abierta por detrás. Cambia el interruptor y mira qué pasa con el sonido.</p>
      <div class="ev-btns aud-copa"><button type="button" data-copa="cerrado" aria-selected="true">Cerrados</button><button type="button" data-copa="abierto" aria-selected="false">Abiertos</button></div>
      <div class="aud-copa__vis" data-copa-vis="cerrado">
        <svg viewBox="0 0 420 200" aria-hidden="true"><rect x="40" y="30" width="120" height="140" rx="50" fill="#2b2b2b"/><rect x="50" y="40" width="100" height="120" rx="42" fill="#2F6FED"/>
          <g class="aud-rejilla" stroke="#fff" stroke-width="3" opacity=".9"><path d="M70 70 h60 M66 90 h68 M66 110 h68 M70 130 h60"/></g>
          <g class="aud-fuga" stroke="#2F6FED" fill="none" stroke-width="3" stroke-linecap="round"><path d="M30 80 q-12 20 0 40"/><path d="M18 70 q-18 30 0 60"/></g>
                    <text x="190" y="96" class="aud-copa__l1">Hacia afuera</text><text x="190" y="124" class="aud-copa__l2"></text></svg>
        <div class="aud-copa__txt" data-copa-txt></div></div></div>
    <div class="dr-bloque"><h3><span>02</span> La cancelación activa de ruido, ¿cuándo sirve?</h3>
      <p class="dr-sub">Un micrófono capta el ruido y los audífonos emiten la misma onda invertida para anularlo. Puede quitar 20 decibeles o más, pero no todos los ruidos por igual. Elige uno:</p>
      <div class="ev-btns aud-ruido">${RUIDOS.map((r, i) => `<button type="button" data-ruido="${r.k}" aria-selected="${i === 0}">${r.t}</button>`).join("")}</div>
      <div class="aud-anc" data-anc></div>
      <p class="dr-nota">Según Wikipedia, la cancelación activa necesita batería y es eficaz sobre todo con sonidos constantes y de baja frecuencia, menos con voces y sonidos bruscos. La escala es orientativa.</p></div>
    <div class="dr-bloque"><h3><span>03</span> Con cable o inalámbricos</h3>
      <div class="aud-con">
        <div><b>Con cable</b><p>Conexión eléctrica directa con el aparato, por lo general con el conector de audífonos.</p></div>
        <div><b>Inalámbricos</b><p>Reciben el audio por Bluetooth u otra tecnología inalámbrica.</p></div>
        <div><b>True wireless</b><p>Ni siquiera hay cable entre los dos lados: cada audífono es independiente.</p></div></div>
      <p class="dr-nota">El tipo de conexión no cambia la forma: hay over-ear, on-ear, in-ear y de botón con y sin cable.</p></div>
  </section>`;
  const anc = (k) => { const r = RUIDOS.find((x) => x.k === k);
    return `<div class="aud-anc__m"><span>Efecto de la cancelación</span>${puntos(r.v, "#00875A")}</div><p>${r.d}</p>`; };

  /* ---------- Cuida tu oído ---------- */
  const o = AUDD.oms;
  const horas = (db) => o.horas * Math.pow(2, (o.db - db) / 3);
  const fmtH = (h) => h >= 1 ? `${h >= 10 ? Math.round(h) : h.toFixed(1).replace(".", ",").replace(",0", "")} horas` : `${Math.round(h * 60)} minutos`;
  const cuidado = () => `<section class="dr-vista" data-vista="cuidado">
    <div class="dr-bloque"><h3><span>01</span> ¿Cuánto tiempo a la semana?</h3>
      <p class="dr-sub">La OMS dice que a 80 decibeles puedes escuchar con seguridad hasta 40 horas a la semana, y a 90 solo 4. Mueve el nivel y mira cuánto tiempo te queda.</p>
      <div class="aud-oms">
        <label class="aud-oms__ctrl"><span>Nivel de sonido</span><b data-db>80 dB</b>
          <input type="range" min="75" max="100" step="1" value="80" data-slider aria-label="Nivel de sonido en decibeles"></label>
        <div class="aud-oms__res"><span>Tiempo seguro a la semana</span><b data-horas>40 horas</b><div class="aud-oms__barra"><i data-barra></i></div><small data-alerta></small></div>
      </div>
      <p class="dr-nota">Cálculo de Tecnocríticos: unimos los dos puntos que da la OMS (40 horas a 80 dB y 4 horas a 90 dB), lo que equivale a reducir el tiempo a la mitad cada 3 decibeles. Es una guía para adultos, no un diagnóstico.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Lo que recomienda la OMS</h3>
      <div class="aud-tips">
        <div><b>60 %</b><p>No subas el volumen del teléfono por encima del 60 % del máximo.</p></div>
        <div><b>Bien ajustados</b><p>Usa audífonos que ajusten bien o con cancelación de ruido, para no tener que subir el volumen en lugares ruidosos.</p></div>
        <div><b>Pausas</b><p>Descansa los oídos en silencio entre llamadas o sesiones largas.</p></div></div></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>El mejor audífono no es el más caro: es el que no te obliga a subir el volumen.</p></div>
    <div class="dr-bloque"><h3><span>·</span> Fuentes</h3><ul class="aud-fuentes">${AUDD.fuentes.map((f) => `<li><a href="${f.url}" target="_blank" rel="noopener">${f.nombre}</a></li>`).join("")}</ul></div>
  </section>`;

  /* ---------- Armado y navegación ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#tipos" data-ir="tipos"><span class="dr-nav__ico">◉</span>Los 5 tipos</a>
      <a href="#comparar" data-ir="comparar"><span class="dr-nav__ico">▤</span>Comparar</a>
      <a href="#cual" data-ir="cual"><span class="dr-nav__ico">?</span>¿Cuál te sirve?</a>
      <a href="#tecnica" data-ir="tecnica"><span class="dr-nav__ico">≋</span>Cerrados, abiertos y cancelación</a>
      <a href="#cuidado" data-ir="cuidado"><span class="dr-nav__ico">♥</span>Cuida tu oído</a>
    </div></nav>
    <div class="dr-vistas">${tipos()}${comparar()}${cual()}${tecnica()}${cuidado()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  const $ = (s) => raiz.querySelector(s);
  const marcar = (grupo, el, attr = "aria-selected") => grupo.forEach((b) => b.setAttribute(attr, String(b === el)));

  // Tipos
  raiz.querySelectorAll("[data-tipo]").forEach((b) => b.addEventListener("click", () => {
    marcar(raiz.querySelectorAll("[data-tipo]"), b);
    const p = $("[data-panel]"); p.innerHTML = ficha(b.dataset.tipo); p.classList.remove("aud-entra"); void p.offsetWidth; p.classList.add("aud-entra"); }));

  // Comparar: el orden se anima moviendo cada fila a su nueva posición.
  const ordenar = (crit) => { const filas = [...raiz.querySelectorAll(".aud-rank__f")], alto = filas[0].offsetHeight + 8;
    const orden = [...O].sort((a, b) => F[b][crit] - F[a][crit]);
    $("[data-rank]").style.height = `${orden.length * alto}px`;
    filas.forEach((f) => { const k = f.dataset.k, i = orden.indexOf(k), v = F[k][crit];
      f.style.transform = `translateY(${i * alto}px)`; f.querySelector("i").style.width = `${v / 4 * 100}%`;
      f.querySelector("em").textContent = ["Nada", "Poco", "Medio", "Alto", "Muy alto"][v]; }); };
  raiz.querySelectorAll("[data-crit]").forEach((b) => b.addEventListener("click", () => {
    marcar(raiz.querySelectorAll("[data-crit]"), b); $("[data-crit-d]").textContent = CRIT.find((c) => c.k === b.dataset.crit).d; ordenar(b.dataset.crit); }));

  // ¿Cuál te sirve?
  const verUso = (k) => { $("[data-reco]").innerHTML = reco(k); };
  raiz.querySelectorAll("[data-uso]").forEach((b) => b.addEventListener("click", () => { marcar(raiz.querySelectorAll("[data-uso]"), b, "aria-pressed"); verUso(b.dataset.uso); }));
  verUso(AUDD.usos[0].k);

  // Cerrados o abiertos
  const COPA = { cerrado: ["Casi no sale sonido", "Aíslan el ruido y dan bajos más fuertes. Quien está al lado casi no oye tu música."],
    abierto: ["El sonido se escapa", "Suenan más naturales, como unos parlantes, pero dejan entrar el ruido y quien está cerca oye lo que escuchas."] };
  const verCopa = (k) => { const v = $("[data-copa-vis]"); v.dataset.copaVis = k;
    v.querySelector(".aud-copa__l2").textContent = COPA[k][0]; $("[data-copa-txt]").textContent = COPA[k][1]; };
  raiz.querySelectorAll("[data-copa]").forEach((b) => b.addEventListener("click", () => { marcar(raiz.querySelectorAll("[data-copa]"), b); verCopa(b.dataset.copa); }));
  verCopa("cerrado");

  // Cancelación
  raiz.querySelectorAll("[data-ruido]").forEach((b) => b.addEventListener("click", () => { marcar(raiz.querySelectorAll("[data-ruido]"), b); $("[data-anc]").innerHTML = anc(b.dataset.ruido); }));
  $("[data-anc]").innerHTML = anc(RUIDOS[0].k);

  // OMS
  const verDb = () => { const db = +$("[data-slider]").value, h = horas(db);
    $("[data-db]").textContent = `${db} dB`; $("[data-horas]").textContent = fmtH(h);
    const b = $("[data-barra]"); b.style.width = `${Math.min(100, h / 160 * 100)}%`;
    const riesgo = db > 85 ? "alto" : db > 80 ? "medio" : "bajo"; b.dataset.riesgo = riesgo;
    $("[data-alerta]").textContent = db <= 80 ? "Dentro de lo que la OMS considera seguro para 40 horas a la semana o más." : db >= 90 ? "Muy alto: a este nivel el tiempo seguro se cuenta en horas o minutos por semana." : "Por encima del promedio recomendado de 80 dB."; };
  $("[data-slider]").addEventListener("input", verDb); verDb();

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "tipos";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`); vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (id === "comparar") requestAnimationFrame(() => ordenar(raiz.querySelector('[data-crit][aria-selected="true"]').dataset.crit));
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "tipos", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
