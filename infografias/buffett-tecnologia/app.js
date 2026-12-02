/* Infografía interactiva «Warren Buffett y la tecnología». Línea de tiempo filtrable por tipo (#filtro=apuesta|duda|error|vida)
   y tarjetas con sus apuestas tecnológicas. Datos en datos.js. */
(() => {
  const raiz = document.getElementById("bf-app");
  if (!raiz || !window.BUF) return;
  const D = window.BUF, T = D.tipos;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  const cif = document.getElementById("bf-cifras");
  if (cif) cif.innerHTML = D.cifras.map((c) => `<div><b>${esc(c.b)}</b><span>${esc(c.s)}</span></div>`).join("");

  const filtros = [["todo", "Todo", "#111"], ...Object.entries(T).map(([k, v]) => [k, v.n, v.c])];
  const resultado = (ok) => ok === true ? ["Le salió bien", T.apuesta.c] : ok === false ? ["Lo reconoció como error", T.error.c] : ["Llegó tarde", T.duda.c];

  raiz.innerHTML = `<div class="bf-cuerpo">
    <div class="dr-bloque"><h3><span>01</span> 96 años, en una línea</h3>
      <p class="dr-sub">Los momentos en que Buffett se cruzó con la tecnología: lo que compró, lo que criticó y lo que reconoció como error.</p>
      <div class="bf-filtros" role="group" aria-label="Filtrar la línea de tiempo">${filtros.map(([k, n, c]) => `<button type="button" data-f="${k}" style="--c:${c}" aria-pressed="${k === "todo"}"><i></i>${esc(n)}</button>`).join("")}</div>
      <ol class="bf-tl" aria-live="polite">${D.hitos.map((h, i) => `<li data-t="${h.t}" style="--c:${T[h.t].c};--d:${(i * 0.03).toFixed(2)}s"><b>${h.a}</b><div><h4>${esc(h.h)}<small>${esc(T[h.t].n)}</small></h4><p>${esc(h.d)}</p></div></li>`).join("")}</ol>
    </div>
    <div class="dr-bloque"><h3><span>02</span> Sus cinco apuestas tecnológicas</h3>
      <p class="dr-sub">Entró a la tecnología tarde y con pocas fichas. Así le fue con cada una.</p>
      <div class="bf-apuestas">${D.apuestas.map((a) => { const [r, c] = resultado(a.ok); return `<article class="bf-ap" style="--c:${c}"><h5>${esc(a.n)}</h5><small>${esc(a.s)}</small><div class="bf-fechas"><span>Entró: ${esc(a.e)}</span><span>Salió: ${esc(a.sal)}</span></div><p>${esc(a.txt)}</p><span class="bf-res">${r}</span></article>`; }).join("")}</div>
    </div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Buffett no le tuvo miedo a la tecnología: desconfió de lo que no producía caja y compró cuando vio clientes cautivos. Por eso llegó tarde a casi todo, aunque dos de sus apuestas, Apple y BYD, le salieron muy bien.</p></div>
  </div>`;

  const lis = [...raiz.querySelectorAll(".bf-tl li")], bots = [...raiz.querySelectorAll(".bf-filtros button")];
  const aplicar = (f) => {
    if (!filtros.some(([k]) => k === f)) f = "todo";
    bots.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.f === f)));
    lis.forEach((li) => { li.hidden = f !== "todo" && li.dataset.t !== f; });
  };
  raiz.querySelector(".bf-filtros").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    aplicar(b.dataset.f);
    try { history.replaceState(null, "", b.dataset.f === "todo" ? location.pathname + location.search : `#filtro=${b.dataset.f}`); } catch (_) {}
  });
  const m = location.hash.match(/filtro=(\w+)/); aplicar(m ? m[1] : "todo");
})();
