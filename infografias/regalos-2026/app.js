/* Guía interactiva «Regalos tecnológicos: cuáles valen la pena y cuáles no». Navegación por #ancla:
   #los-10, #por-presupuesto, #arma-tu-lista, #ojo-con-el-vendedor, #antes-de-comprar y #letra-menuda.
   Usa los estilos de drones (dr-*), de eléctricos (ev-*) y los suyos (rg-*). Datos en datos.js. */
(() => {
  const raiz = document.getElementById("rg-app");
  if (!raiz || !window.RG) return;
  const R = window.RG;
  const num = (n) => Number(Math.round(n)).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
  const pesos = (n) => "$" + num(n);
  const vez = (a, b) => (a / b).toFixed(1).replace(".", ",");

  /* Ilustraciones propias, sin marcas. */
  const V = "#00875A", T = "#111";
  const ICO = {
    botones: `<circle cx="17" cy="20" r="7" fill="${T}"/><rect x="14" y="24" width="6" height="14" rx="3" fill="${T}"/><circle cx="35" cy="20" r="7" fill="${V}"/><rect x="32" y="24" width="6" height="14" rx="3" fill="${V}"/>`,
    diadema: `<path d="M10 30 a16 16 0 0 1 32 0" fill="none" stroke="${T}" stroke-width="4"/><rect x="6" y="26" width="10" height="16" rx="4" fill="${V}"/><rect x="36" y="26" width="10" height="16" rx="4" fill="${V}"/>`,
    bateria: `<rect x="14" y="8" width="24" height="36" rx="5" fill="${T}"/><rect x="18" y="14" width="16" height="24" rx="2" fill="${V}"/><path d="M27 18 l-5 9 h5 l-2 7 l7 -10 h-5 l2 -6z" fill="#fff"/>`,
    reloj: `<rect x="19" y="4" width="14" height="10" rx="2" fill="${T}"/><rect x="19" y="38" width="14" height="10" rx="2" fill="${T}"/><rect x="13" y="12" width="26" height="28" rx="7" fill="${T}"/><rect x="17" y="16" width="18" height="20" rx="4" fill="${V}"/><path d="M26 20 v7 h5" stroke="#fff" stroke-width="2.5" fill="none" stroke-linecap="round"/>`,
    parlante: `<rect x="8" y="14" width="36" height="24" rx="12" fill="${T}"/><circle cx="19" cy="26" r="6" fill="${V}"/><circle cx="33" cy="26" r="6" fill="${V}"/>`,
    camara: `<rect x="8" y="12" width="36" height="30" rx="6" fill="${V}"/><circle cx="26" cy="28" r="9" fill="${T}"/><circle cx="26" cy="28" r="4" fill="#fff" opacity=".6"/><rect x="12" y="16" width="7" height="4" rx="1" fill="#fff"/>`,
    tablet: `<rect x="8" y="10" width="36" height="32" rx="5" fill="${T}"/><rect x="12" y="14" width="28" height="24" rx="2" fill="${V}"/>`,
    lector: `<rect x="12" y="6" width="28" height="40" rx="5" fill="${T}"/><rect x="16" y="10" width="20" height="28" rx="1" fill="#F4F4F1"/><path d="M19 16 h14 M19 21 h14 M19 26 h10 M19 31 h12" stroke="#9a9a94" stroke-width="2"/>`,
    consola: `<rect x="4" y="16" width="44" height="20" rx="10" fill="${T}"/><path d="M14 22 v8 M10 26 h8" stroke="#fff" stroke-width="3"/><circle cx="35" cy="23" r="3" fill="${V}"/><circle cx="40" cy="29" r="3" fill="${V}"/>`
  };
  Object.assign(ICO, {
    rastreador: `<circle cx="28" cy="28" r="17" fill="${T}"/><circle cx="28" cy="28" r="12" fill="#fff"/><path d="M28 36 c-5 -6 -7 -8 -7 -11 a7 7 0 0 1 14 0 c0 3 -2 5 -7 11z" fill="${V}"/><circle cx="10" cy="11" r="6" fill="none" stroke="${T}" stroke-width="3"/>`,
    mando: `<rect x="3" y="14" width="11" height="26" rx="5" fill="${T}"/><rect x="38" y="14" width="11" height="26" rx="5" fill="${T}"/><rect x="13" y="16" width="26" height="20" rx="2" fill="${V}"/><circle cx="8.5" cy="22" r="2.6" fill="#fff"/><circle cx="43.5" cy="22" r="2.6" fill="#fff"/>`,
    tele: `<rect x="5" y="8" width="42" height="26" rx="3" fill="${T}"/><path d="M22 14 l11 7 l-11 7z" fill="${V}"/><rect x="14" y="39" width="24" height="7" rx="3" fill="${V}"/>`,
    dron: `<path d="M12 14 L40 36 M40 14 L12 36" stroke="${T}" stroke-width="4"/><rect x="17" y="18" width="18" height="14" rx="6" fill="${T}"/><circle cx="26" cy="25" r="4" fill="${V}"/><g fill="none" stroke="${V}" stroke-width="3"><ellipse cx="11" cy="13" rx="8" ry="4"/><ellipse cx="41" cy="13" rx="8" ry="4"/><ellipse cx="11" cy="37" rx="8" ry="4"/><ellipse cx="41" cy="37" rx="8" ry="4"/></g>`,
    bolsillo: `<rect x="19" y="20" width="14" height="28" rx="4" fill="${T}"/><rect x="21.5" y="24" width="9" height="13" rx="1.5" fill="${V}"/><rect x="17" y="4" width="18" height="14" rx="5" fill="${T}"/><circle cx="25" cy="11" r="4" fill="${V}"/>`
  });
  const ico = (c, w = 40) => `<svg viewBox="0 0 52 52" width="${w}" height="${w}" aria-hidden="true">${ICO[R.cats[c].ico]}</svg>`;

  /* El sello Tecnocríticos: la recomendación de la dirección. */
  const PIEDRAS = [["#C8553D", "#E3B23C", "#8E1B2C"], ["#1E9E5A", "#2F5DBA", "#E9EEF2"], ["#E07B2A", "#9A8878", "#8A4FB5"], ["#6FC3C9", "#2A2A2A", "#A0522D"]];
  const sello = () => `<svg class="rg-sello" viewBox="-190 -190 380 380" role="img" aria-label="Sello Tecnocríticos: recomendado"><path d="${Array.from({ length: 48 }, (_, i) => { const a = i / 48 * 2 * Math.PI, r = i % 2 ? 165 : 180; return `${i ? "L" : "M"}${(Math.cos(a) * r).toFixed(1)} ${(Math.sin(a) * r).toFixed(1)}`; }).join("")}Z" fill="${V}" stroke="${V}" stroke-width="8" stroke-linejoin="round"/><circle r="152" fill="none" stroke="#fff" stroke-width="4"/><circle r="98" fill="#fff"/>
    <path id="rg-arco-a" d="M-117 0 A117 117 0 0 1 117 0" fill="none"/><path id="rg-arco-b" d="M-135 0 A135 135 0 0 0 135 0" fill="none"/><text font-family="Inter Tight" font-weight="900" font-size="31" letter-spacing="1.5" fill="#fff"><textPath href="#rg-arco-a" startOffset="50%" text-anchor="middle">SELLO TECNOCRÍTICOS</textPath></text><text font-family="Inter Tight" font-weight="800" font-size="24" letter-spacing="3" fill="#fff"><textPath href="#rg-arco-b" startOffset="50%" text-anchor="middle">RECOMENDADO</textPath></text>
    <rect x="-49" y="-62" width="98" height="124" rx="24" fill="none" stroke="${V}" stroke-width="7"/>${PIEDRAS.map((f, y) => f.map((k, x) => `<circle cx="${-25 + x * 25}" cy="${-38 + y * 25}" r="8.7" fill="${k}" stroke="#C9A227" stroke-width="2.5"/>`).join("")).join("")}</svg>`;

  const TODOS = [...R.diez, ...R.regalos];
  const lista = new Set();
  const enRango = (rg, r) => rg.p >= r.min && rg.p < r.max;

  /* ---------- Por presupuesto ---------- */
  const tarjeta = (g, i) => { const c = R.cats[g.cat]; return `<article class="rg-card${g.sello ? " rg-card--sello" : ""}" style="--d:${i * 0.05}s">${g.sello ? sello() : ""}
      <div class="rg-card__cab"><span class="rg-card__ico">${ico(g.cat)}</span><div><span class="rg-k">${c.n}</span><h4>${g.n}<small>${g.marca}</small></h4></div></div>
      <div><div class="rg-precio">${pesos(g.p)}${g.a ? ` <s>${pesos(g.a)}</s>` : ""}</div>${g.t ? `<a class="rg-tienda" href="${g.u}" target="_blank" rel="noopener nofollow">${g.t} ↗</a>` : ""}<div class="rg-vend ${g.f ? "" : "rg-vend--ext"}">Vende: ${g.v}</div></div>
      <div><p class="rg-si"><b>Vale la pena</b> · ${g.vale}</p><p class="rg-ojo"><b>Ojo</b> · ${g.ojo}</p></div>
      <button type="button" class="rg-add" data-add="${g.id}" aria-pressed="${lista.has(g.id)}">${lista.has(g.id) ? "✓ En tu lista" : "+ A mi lista"}</button>
    </article>`; };
  const losDiez = () => `<section class="dr-vista" data-vista="los-10">
    <div class="dr-bloque"><h3><span>01</span> Los 10 del video</h3><p class="dr-sub">Escogidos por la dirección de Tecnocríticos, del más barato al más caro, con la tienda donde los encontramos. Precios del ${R.revisadoDiez}.</p>
      <p class="rg-video"><a href="${R.video}">▶ Mira el video: 10 regalos en minuto y medio</a></p>
      <div class="rg-grilla">${R.diez.map(tarjeta).join("")}</div>
      <p class="dr-nota">El precio tachado es el anterior que muestra la tienda. ⚠ = lo vende un vendedor externo, no la tienda: revisa quién responde por la garantía. El sello Tecnocríticos es nuestra recomendación. Nadie pagó por aparecer aquí y los enlaces no nos dejan comisión.</p></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Antes de pagar, mira quién vende: si es un vendedor externo, pregunta por la garantía. Y si compras en línea, tienes cinco días hábiles para arrepentirte.</p></div>
  </section>`;
  const presupuesto = () => `<section class="dr-vista" data-vista="por-presupuesto">
    <div class="dr-bloque"><h3><span>01</span> ¿Cuánto quieres gastar?</h3><p class="dr-sub">Más opciones, todas en una sola tienda. Elige un rango. Cada tarjeta dice para quién vale la pena y qué revisar antes de comprar. Precios de falabella.com.co al ${R.revisado}.</p>
      <div class="rg-rangos" role="group" aria-label="Presupuesto">${R.rangos.map((r, i) => `<button type="button" data-rango="${r.id}" aria-pressed="${i === 0}">${r.t}</button>`).join("")}</div>
      <div class="rg-grilla" data-grilla></div>
      <p class="dr-nota">⚠ = lo vende un vendedor externo, no la tienda: revisa quién responde por la garantía. Son ejemplos, no las únicas opciones.</p></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>El mejor regalo tecnológico no es el más caro: es el que se usa todos los días y funciona con lo que la persona ya tiene.</p></div>
  </section>`;
  const pintaGrilla = (id) => {
    const r = R.rangos.find((x) => x.id === id);
    raiz.querySelectorAll("[data-rango]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.rango === id));
    raiz.querySelector("[data-grilla]").innerHTML = R.regalos.filter((g) => enRango(g, r)).map(tarjeta).join("");
  };

  /* ---------- Arma tu lista ---------- */
  const armar = () => `<section class="dr-vista" data-vista="arma-tu-lista">
    <div class="dr-bloque"><h3><span>01</span> Arma tu lista de regalos</h3><p class="dr-sub">Marca lo que quieres regalar y pon tu presupuesto total. La barra te dice si te alcanza.</p>
      <div class="ev-km"><label for="rg-tope">Mi presupuesto: <b data-v="tope">$1.000.000</b></label><input id="rg-tope" type="range" min="100000" max="10000000" step="50000" value="1000000" data-tope></div>
      <div class="rg-lista">${[...TODOS].sort((a, b) => a.p - b.p).map((g) => `<label class="rg-item"><input type="checkbox" data-chk="${g.id}"><span>${R.cats[g.cat].n}: ${g.n}<small>${g.marca} · ${g.t && g.t !== g.v ? g.t + ", vende " : "vende "}${g.v}${g.sello ? " · ★ sello Tecnocríticos" : ""}</small></span><b>${pesos(g.p)}</b></label>`).join("")}</div>
      <div class="rg-total" data-total></div>
      <p class="dr-nota">Suma de precios de referencia, sin envíos ni descuentos. Los precios cambian a diario.</p></div>
  </section>`;
  const pintaTotal = () => {
    const tope = +raiz.querySelector("[data-tope]").value;
    raiz.querySelector('[data-v="tope"]').textContent = pesos(tope);
    raiz.querySelectorAll("[data-chk]").forEach((c) => { c.checked = lista.has(c.dataset.chk); });
    const sel = TODOS.filter((g) => lista.has(g.id)), tot = sel.reduce((s, g) => s + g.p, 0), pasa = tot > tope;
    const el = raiz.querySelector("[data-total]");
    el.className = "rg-total" + (pasa ? " rg-total--pasa" : "");
    el.innerHTML = `<div class="rg-total__fila"><b>${pesos(tot)}</b><span>${sel.length} ${sel.length === 1 ? "regalo" : "regalos"} en tu lista</span></div>
      <div class="rg-total__barra"><i style="--v:${Math.min(100, tot / tope * 100).toFixed(1)}%"></i></div>
      <span>${!sel.length ? "Marca regalos de la lista o agrégalos desde las otras pestañas." : pasa ? `Te pasas por ${pesos(tot - tope)}. Prueba con una opción de un rango más bajo.` : `Te sobran ${pesos(tope - tot)}.`}</span>`;
    raiz.querySelectorAll("[data-add]").forEach((b) => { const on = lista.has(b.dataset.add); b.setAttribute("aria-pressed", on); b.textContent = on ? "✓ En tu lista" : "+ A mi lista"; });
  };

  /* ---------- Ojo con el vendedor ---------- */
  const vendedor = () => `<section class="dr-vista" data-vista="ojo-con-el-vendedor">
    <div class="dr-bloque"><h3><span>01</span> Mismo producto, otro precio</h3><p class="dr-sub">En las grandes tiendas en línea venden también terceros, y cada uno pone su precio. Estos son productos con el mismo nombre, en la misma tienda, el mismo día.</p>
      <div class="rg-vs">${R.vendedores.map((x, i) => `<div class="rg-vs__f" style="--d:${i * 0.08}s"><div class="rg-vs__t">${x.n}<em>+${pesos(x.max - x.min)} (${vez(x.max, x.min)} veces)</em></div>
        <div class="rg-vs__b"><div><i style="--v:${(x.min / x.max * 100).toFixed(1)}%;background:${V}"></i><b>${pesos(x.min)}</b><small>${x.vmin}</small></div>
        <div><i style="--v:100%;background:#C0392B;--d:${i * 0.08 + 0.1}s"></i><b>${pesos(x.max)}</b><small>${x.vmax}</small></div></div></div>`).join("")}</div>
      <p class="dr-nota">Precios en falabella.com.co el ${R.revisado}. Comparamos por el nombre del producto: revisa siempre la versión, la capacidad y lo que incluye la caja.</p></div>
    <div class="dr-bloque"><h4>Cómo saber quién vende</h4><p class="dr-txt">Debajo del nombre del producto aparece «Por» y el nombre del vendedor. Si no es la tienda, la garantía la responde ese vendedor: pregunta cómo funciona antes de pagar.</p></div>
  </section>`;

  /* ---------- Antes de comprar ---------- */
  const antes = () => `<section class="dr-vista" data-vista="antes-de-comprar">
    <div class="dr-bloque"><h3><span>01</span> Lo que no vale la pena</h3>
      <div class="rg-no">${R.noVale.map((n, i) => `<div style="--d:${i * 0.07}s"><h4>${n.t}</h4><p>${n.txt}</p></div>`).join("")}</div></div>
    <div class="dr-bloque"><h3><span>02</span> Tus derechos si algo sale mal</h3><p class="dr-sub">Lo dice el Estatuto del Consumidor, la Ley 1480 de 2011.</p>
      <div class="ge-ley">${R.derechos.map((d, i) => `<div class="ge-ley__c" style="--d:${i * 0.08}s"><b>${d.ico}</b><h4>${d.t}</h4><p>${d.txt}</p></div>`).join("")}</div></div>
    <div class="dr-bloque"><h3><span>03</span> Antes de pagar, revisa</h3>
      <ul class="rg-check">${R.checklist.map((t, i) => `<li><label><input type="checkbox" data-paso="${i}"><span>${t}</span></label></li>`).join("")}</ul>
      <p class="rg-check__ok" data-ok aria-live="polite"></p></div>
  </section>`;

  /* ---------- Letra menuda ---------- */
  const menuda = () => `<section class="dr-vista" data-vista="letra-menuda">
    <div class="dr-bloque"><h3><span>01</span> Cómo hicimos esta guía</h3>
      <p class="dr-txt"><b>Los 10 del video:</b> los escogió la dirección de Tecnocríticos. Revisamos cada precio en la página del producto en Falabella, Alkosto, Mac Center e iShop el ${R.revisadoDiez}. El sello Tecnocríticos es la recomendación de la dirección.</p>
      <p class="dr-txt"><b>Las opciones por presupuesto:</b> las consultamos en falabella.com.co el ${R.revisado}, con el vendedor que aparecía en ese momento. En esta parte usamos una sola tienda para comparar en igualdad; en otras el precio puede ser distinto. Los precios cambian a diario.</p>
      <p class="dr-txt"><b>Selección:</b> escogimos opciones de marcas conocidas en cada rango y preferimos las que vende la tienda directamente. Son ejemplos para orientar, no un ranking: nadie pagó por aparecer aquí.</p>
      <p class="dr-txt"><b>«Vale la pena» y «Ojo»:</b> son la opinión de Tecnocríticos a partir de las características del producto, no pruebas de laboratorio.</p>
      <p class="dr-txt"><b>Derechos:</b> resumen de los artículos 7, 8, 47 y 51 de la Ley 1480 de 2011. Para un caso concreto, consulta a la Superintendencia de Industria y Comercio.</p></div>
    <div class="dr-bloque"><h4>Fuentes</h4><ul class="st-fuentes">${R.fuentes.map(([n, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${n}</a></li>`).join("")}</ul></div>
  </section>`;

  /* ---------- Armado y navegación (las páginas usan <base href="/">) ---------- */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la guía"><div class="dr-nav__carril">
      <a href="#los-10" data-ir="los-10"><span class="dr-nav__ico">10</span>Los 10 del video</a>
      <a href="#por-presupuesto" data-ir="por-presupuesto"><span class="dr-nav__ico">$</span>Por presupuesto</a>
      <a href="#arma-tu-lista" data-ir="arma-tu-lista"><span class="dr-nav__ico">+</span>Arma tu lista</a>
      <a href="#ojo-con-el-vendedor" data-ir="ojo-con-el-vendedor"><span class="dr-nav__ico">≠</span>Ojo con el vendedor</a>
      <a href="#antes-de-comprar" data-ir="antes-de-comprar"><span class="dr-nav__ico">§</span>Antes de comprar</a>
      <a href="#letra-menuda" data-ir="letra-menuda"><span class="dr-nav__ico">i</span>Letra menuda</a>
    </div></nav>
    <div class="dr-vistas">${losDiez()}${presupuesto()}${armar()}${vendedor()}${antes()}${menuda()}</div>`).replace(/<a href="#/g, `<a href="${aqui}#`);

  raiz.addEventListener("click", (e) => {
    const r = e.target.closest("[data-rango]"); if (r) { pintaGrilla(r.dataset.rango); pintaTotal(); return; }
    const a = e.target.closest("[data-add]"); if (a) { const id = a.dataset.add; lista.has(id) ? lista.delete(id) : lista.add(id); pintaTotal(); }
  });
  raiz.addEventListener("change", (e) => {
    const c = e.target.closest("[data-chk]"); if (c) { c.checked ? lista.add(c.dataset.chk) : lista.delete(c.dataset.chk); pintaTotal(); }
    if (e.target.closest("[data-paso]")) { const n = raiz.querySelectorAll("[data-paso]:checked").length, t = R.checklist.length;
      raiz.querySelector("[data-ok]").textContent = n === t ? "✓ Listo: puedes comprar con más tranquilidad." : n ? `${n} de ${t} revisados.` : ""; }
  });
  raiz.querySelector("[data-tope]").addEventListener("input", pintaTotal);
  pintaGrilla(R.rangos[0].id); pintaTotal();

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "los-10";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`);
    vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "los-10", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
