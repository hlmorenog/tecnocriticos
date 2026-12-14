/* Infografía interactiva «Gasolina o eléctrico: cuánto cuesta rodar». Navegación por #ancla: #la-cuenta, #calculadora, #ciudades, #la-ley y #letra-menuda.
   Usa los estilos de drones (dr-*), de eléctricos (ev-*) y los suyos (ge-*). Datos en datos.js; los cálculos son de Tecnocríticos. */
(() => {
  const raiz = document.getElementById("ge-app");
  if (!raiz || !window.GE) return;
  const G = window.GE, Cg = G.carros.gasolina, Ce = G.carros.electrico;
  const num = (n, d = 0) => Number(n).toFixed(d).replace(".", ",").replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const pesos = (n) => "$" + num(Math.round(n));
  const gas = (km, rinde, precio) => km / rinde * precio;
  const luz = (km, kwh100, tarifa) => km / 100 * kwh100 * tarifa;
  const DIF = Ce.precio - Cg.precio;

  /* Ilustraciones propias: surtidor y enchufe. */
  const surtidor = (w = 70) => `<svg viewBox="0 0 80 100" width="${w}" aria-hidden="true"><rect x="10" y="14" width="40" height="76" rx="6" fill="${Cg.color}"/><rect x="17" y="22" width="26" height="18" rx="3" fill="#fff" opacity=".9"/><rect x="6" y="86" width="48" height="8" rx="3" fill="#111"/><path d="M50 32 h10 a6 6 0 0 1 6 6 v34 a5 5 0 0 0 10 0 v-30 l-8 -10" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/><path d="M30 52 q-7 10 0 16 q7 -6 0 -16z" fill="#fff"/></svg>`;
  const enchufe = (w = 70) => `<svg viewBox="0 0 80 100" width="${w}" aria-hidden="true"><rect x="12" y="14" width="40" height="76" rx="6" fill="${Ce.color}"/><rect x="19" y="22" width="26" height="18" rx="3" fill="#fff" opacity=".9"/><rect x="8" y="86" width="48" height="8" rx="3" fill="#111"/><path d="M52 40 q18 0 18 22 v14" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/><rect x="63" y="74" width="14" height="14" rx="3" fill="#111"/><path d="M33 48 l-8 14 h7 l-4 12 l12 -16 h-7 l4 -10z" fill="#fff"/></svg>`;

  /* ---------- La cuenta: 1.000 km al mes ---------- */
  const KM = 1000;
  const fila = (t, v, max, color, i, extra = "") => `<div class="ge-barra" style="--d:${i * 0.08}s"><span class="ge-barra__t">${t}${extra}</span><span class="ge-barra__p"><i style="--v:${(v / max * 100).toFixed(1)}%;background:${color}"></i></span><b>${pesos(v)}</b></div>`;
  const cuenta = () => {
    const g = gas(KM, Cg.rinde, G.gasolina.promedio), op = G.carga.map((c) => ({ ...c, v: luz(KM, Ce.rinde, c.kwh) })), max = g;
    const casa = op[0].v, ahorro = g - casa, anos = DIF / (ahorro * 12);
    return `<section class="dr-vista" data-vista="la-cuenta">
      <div class="dr-bloque"><h3><span>01</span> El mismo carro, dos motores</h3><p class="dr-sub">Para comparar en igualdad, tomamos el mismo modelo de Renault en sus dos versiones y le pusimos 1.000 km al mes.</p>
        <div class="ge-duelo">
          <div class="ge-lado ge-lado--g">${surtidor()}<div><span class="ge-k">Gasolina</span><h4>${Cg.nombre}</h4><p>${Cg.precioTxt} · ${Cg.rindeTxt}</p><b>${pesos(g)}<small> al mes</small></b><em>${num(KM / Cg.rinde, 1)} galones a ${pesos(G.gasolina.promedio)}, el promedio de 13 ciudades</em></div></div>
          <div class="ge-vs">vs.</div>
          <div class="ge-lado ge-lado--e">${enchufe()}<div><span class="ge-k">Eléctrico</span><h4>${Ce.nombre}</h4><p>${Ce.precioTxt} · ${Ce.rindeTxt}</p><b>${pesos(casa)}<small> al mes</small></b><em>${num(KM / 100 * Ce.rinde)} kWh cargados en casa en Bogotá, a ${pesos(G.carga[0].kwh)} el kWh</em></div></div>
        </div>
        <div class="ge-cifras"><div><b>${pesos(ahorro)}</b><span>ahorra al mes el eléctrico cargado en casa (${num((1 - casa / g) * 100)} % menos)</span></div><div><b>${pesos(ahorro * 12)}</b><span>ahorra en un año</span></div><div><b>${num(anos)} años</b><span>tardaría en pagar con ese ahorro los ${pesos(DIF)} de diferencia en el precio</span></div></div></div>
      <div class="dr-bloque"><h3><span>02</span> Depende de dónde cargues</h3><p class="dr-sub">Lo que cuesta rodar 1.000 km al mes. En casa sale mucho más barato; en un cargador rápido, la ventaja casi desaparece.</p>
        <div class="ge-barras">${fila("Gasolina (promedio de 13 ciudades)", g, max, Cg.color, 0)}${op.map((c, i) => fila(c.t, c.v, max, Ce.color, i + 1)).join("")}</div>
        <p class="dr-nota">Cálculos de Tecnocríticos: kilómetros ÷ rendimiento × precio. Consumos medidos por El Carro Colombiano; precios de diciembre (gasolina) y noviembre de 2026 (energía).</p></div>
      <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>El eléctrico ahorra en cada kilómetro solo si se carga en casa. Con la diferencia de precio, el ahorro en energía tarda años en pagar el carro.</p></div>
    </section>`;
  };

  /* ---------- Calculadora ---------- */
  const calculadora = () => `<section class="dr-vista" data-vista="calculadora">
    <div class="dr-bloque"><h3><span>01</span> Haz tu cuenta</h3><p class="dr-sub">Mueve las barras y elige tu ciudad y dónde cargarías. Los consumos se pueden ajustar a tu forma de manejar.</p>
      <div class="ge-ctrl">
        <div class="ev-km"><label for="ge-km">Manejo <b data-v="km">1.000</b> km al mes</label><input id="ge-km" type="range" min="200" max="3000" step="100" value="1000" data-c="km"></div>
        <div class="ge-sel"><label for="ge-ciudad">Gasolina en</label><select id="ge-ciudad" data-c="ciudad"><option value="${G.gasolina.promedio}">Promedio de 13 ciudades (${pesos(G.gasolina.promedio)})</option>${G.gasolina.ciudades.map(([c, p]) => `<option value="${p}">${c} (${pesos(p)})</option>`).join("")}</select></div>
        <div class="ge-sel"><label for="ge-carga">Cargarías en</label><select id="ge-carga" data-c="carga">${G.carga.map((c) => `<option value="${c.id}">${c.t} (${pesos(c.kwh)} el kWh)</option>`).join("")}</select></div>
        <details class="ge-avanzado"><summary>Ajustar los consumos</summary>
          <div class="ev-km"><label for="ge-rg">Gasolina: <b data-v="rg">63</b> km por galón</label><input id="ge-rg" type="range" min="35" max="80" step="1" value="63" data-c="rg"></div>
          <div class="ev-km"><label for="ge-re">Eléctrico: <b data-v="re">14,2</b> kWh cada 100 km</label><input id="ge-re" type="range" min="9" max="20" step="0.1" value="14.2" data-c="re"></div>
        </details>
      </div>
      <div class="ge-res" data-res></div>
      <p class="dr-nota" data-res-nota></p></div>
  </section>`;
  const pintaCalc = () => {
    const v = (k) => raiz.querySelector(`[data-c="${k}"]`).value;
    const km = +v("km"), precio = +v("ciudad"), c = G.carga.find((x) => x.id === v("carga")), rg = +v("rg"), re = +v("re");
    raiz.querySelector('[data-v="km"]').textContent = num(km); raiz.querySelector('[data-v="rg"]').textContent = num(rg); raiz.querySelector('[data-v="re"]').textContent = num(re, 1);
    const g = gas(km, rg, precio), e = luz(km, re, c.kwh), ah = g - e, max = Math.max(g, e);
    const anos = ah > 0 ? DIF / (ah * 12) : null;
    raiz.querySelector("[data-res]").innerHTML = `
      <div class="ge-res__b"><span>${surtidor(40)}<em>Gasolina</em></span><i style="--v:${(g / max * 100).toFixed(1)}%;background:${Cg.color}"></i><b>${pesos(g)}</b><small>${num(km / rg, 1)} galones al mes</small></div>
      <div class="ge-res__b"><span>${enchufe(40)}<em>Eléctrico</em></span><i style="--v:${(e / max * 100).toFixed(1)}%;background:${Ce.color}"></i><b>${pesos(e)}</b><small>${num(km / 100 * re)} kWh al mes</small></div>
      <div class="ge-res__total ${ah > 0 ? "" : "ge-res__total--no"}">${ah > 0
        ? `<b>${pesos(ah)}</b><span>ahorras al mes con el eléctrico · <strong>${pesos(ah * 12)}</strong> al año</span><p>Con ese ahorro, pagarías los ${pesos(DIF)} de diferencia en el precio de compra en <strong>${num(anos, anos < 10 ? 1 : 0)} años</strong>.</p>`
        : `<b>${pesos(-ah)}</b><span>más al mes te costaría el eléctrico con esa forma de cargar</span><p>Con esta combinación, el eléctrico no ahorra en energía: la diferencia de precio no se recupera por esta vía.</p>`}</div>`;
    raiz.querySelector("[data-res-nota]").textContent = c.nota + " Solo energía: no incluye mantenimiento, seguro, impuestos ni la instalación de un cargador.";
  };

  /* ---------- Ciudades ---------- */
  const ciudades = () => {
    const L = [...G.gasolina.ciudades].sort((a, b) => b[1] - a[1]), max = L[0][1], min = L[L.length - 1][1];
    return `<section class="dr-vista" data-vista="ciudades">
      <div class="dr-bloque"><h3><span>01</span> El galón no cuesta lo mismo en todas partes</h3><p class="dr-sub">Precio de referencia de la gasolina corriente en diciembre de 2026, congelado del 1 al 31 de diciembre, y lo que costaría mover el Kwid a gasolina 1.000 km al mes en cada ciudad.</p>
        <div class="ge-barras">${L.map(([c, p], i) => `<div class="ge-barra" style="--d:${i * 0.05}s"><span class="ge-barra__t">${c}<small>${pesos(p)} el galón</small></span><span class="ge-barra__p"><i style="--v:${((p - 12000) / (max - 12000) * 100).toFixed(1)}%;background:${Cg.color}"></i></span><b>${pesos(gas(KM, Cg.rinde, p))}</b></div>`).join("")}</div>
        <p class="dr-nota">Entre Villavicencio y Pasto hay ${pesos(max - min)} de diferencia por galón. Las barras arrancan en $12.000 para que se vean las diferencias. Fuentes: Ministerio de Minas y Energía, citado por Infobae y Radio Hoy.</p></div>
      <div class="dr-bloque"><h4>¿Y la luz?</h4><p class="dr-txt">Las tarifas de energía también cambian por ciudad, empresa y estrato. Usamos las de Enel en Bogotá y las de los cargadores de EPM en Medellín porque son las que encontramos publicadas para noviembre de 2026. Revisa el precio del kWh en tu factura.</p></div>
    </section>`;
  };

  /* ---------- La ley ---------- */
  const ley = () => `<section class="dr-vista" data-vista="la-ley">
    <div class="dr-bloque"><h3><span>01</span> Lo que la ley les da a los eléctricos</h3><p class="dr-sub">La Ley 1964 de 2019 creó beneficios para los carros eléctricos que no entran en la cuenta de energía, pero también pesan en el bolsillo.</p>
      <div class="ge-ley">${G.ley.map((l, i) => `<div class="ge-ley__c" style="--d:${i * 0.08}s"><b>${l.ico}</b><h4>${l.t}</h4><p>${l.txt}</p></div>`).join("")}</div>
      <p class="dr-nota">El impuesto se calcula sobre el valor del carro: como el eléctrico es más caro, el ahorro depende de la ciudad y de sus descuentos.</p></div>
  </section>`;

  /* ---------- Letra menuda ---------- */
  const menuda = () => `<section class="dr-vista" data-vista="letra-menuda">
    <div class="dr-bloque"><h3><span>01</span> Lo que la cuenta no incluye</h3><ul class="ge-lista">${G.fuera.map((t) => `<li>${t}</li>`).join("")}</ul></div>
    <div class="dr-bloque"><h3><span>02</span> Cómo hicimos la cuenta</h3>
      <p class="dr-txt"><b>Gasolina:</b> ${Cg.rindeNota} ${G.gasolina.promedioNota}</p>
      <p class="dr-txt"><b>Eléctrico:</b> ${Ce.rindeNota} En esa prueba se midió la energía cargada, así que incluye parte de las pérdidas.</p>
      <p class="dr-txt"><b>Kilómetros:</b> no encontramos una cifra oficial de cuánto maneja al año un colombiano. Usamos 1.000 km al mes, la referencia que usa Enel para sus cálculos; en la calculadora puedes poner los tuyos.</p>
      <p class="dr-txt"><b>Precios de los carros:</b> precio sugerido por Renault Colombia, revisado el ${G.revisado}.</p></div>
    <div class="dr-bloque"><h4>Fuentes</h4><ul class="st-fuentes">${G.fuentes.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul></div>
  </section>`;

  /* ---------- Armado y navegación (las páginas usan <base href="/">) ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#la-cuenta" data-ir="la-cuenta"><span class="dr-nav__ico">$</span>La cuenta</a>
      <a href="#calculadora" data-ir="calculadora"><span class="dr-nav__ico">⟳</span>Tu calculadora</a>
      <a href="#ciudades" data-ir="ciudades"><span class="dr-nav__ico">⌖</span>Por ciudad</a>
      <a href="#la-ley" data-ir="la-ley"><span class="dr-nav__ico">§</span>Lo que da la ley</a>
      <a href="#letra-menuda" data-ir="letra-menuda"><span class="dr-nav__ico">i</span>Letra menuda</a>
    </div></nav>
    <div class="dr-vistas">${cuenta()}${calculadora()}${ciudades()}${ley()}${menuda()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  raiz.querySelectorAll("[data-c]").forEach((el) => el.addEventListener("input", pintaCalc));
  pintaCalc();

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "la-cuenta";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`);
    vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "la-cuenta", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
