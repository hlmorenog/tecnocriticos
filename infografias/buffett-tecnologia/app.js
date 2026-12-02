/* Infografía interactiva «Warren Buffett y la tecnología».
   01 Recorrido: escena grande con reproducción automática, riel de años, flechas del teclado y filtros por tipo.
   02 Juego: «¿Apostó o desconfió?», con marcador.
   03 Barras animadas: cuánto tiempo mantuvo cada inversión tecnológica.
   Datos en datos.js. Respeta prefers-reduced-motion (sin reproducción automática). */
(() => {
  const raiz = document.getElementById("bf-app");
  if (!raiz || !window.BUF) return;
  const D = window.BUF, T = D.tipos;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  const quieto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PASO = 4200;

  const cif = document.getElementById("bf-cifras");
  if (cif) cif.innerHTML = D.cifras.map((c) => `<div><b>${esc(c.b)}</b><span>${esc(c.s)}</span></div>`).join("");

  const filtros = [["todo", "Todo", "#111"], ...Object.entries(T).map(([k, v]) => [k, v.n, v.c])];
  const colorRes = (ok) => ok === true ? T.apuesta.c : ok === false ? T.error.c : T.duda.c;

  /* Eje de las barras: de 2007 a 2027 */
  const A0 = 2007, A1 = 2027, pos = (a) => ((a - A0) / (A1 - A0)) * 100;
  const fin = (t) => t.h === null || t.h === "?" ? 2026.92 : t.h;
  const rotulo = (t) => `${t.d} → ${t.h === null ? "hoy" : t.h === "?" ? "?" : t.h}`;

  raiz.innerHTML = `<div class="bf-cuerpo">
    <div class="dr-bloque"><h3><span>01</span> 96 años, momento a momento</h3>
      <p class="dr-sub">Dale a reproducir o toca cualquier año del riel. También puedes usar las flechas del teclado y filtrar por tipo de momento.</p>
      <div class="bf-escena" aria-live="polite"><div class="bf-escena__top"><span class="bf-tag"></span><span class="bf-cont"></span></div>
        <div class="bf-anio"></div><h4></h4><p></p><div class="bf-progreso"></div></div>
      <div class="bf-mandos">
        <button type="button" class="bf-btn" data-ir="-1" aria-label="Momento anterior">←</button>
        <button type="button" class="bf-btn bf-btn--play" data-play>▶ Reproducir</button>
        <button type="button" class="bf-btn" data-ir="1" aria-label="Momento siguiente">→</button>
        <div class="bf-filtros" role="group" aria-label="Filtrar momentos">${filtros.map(([k, n, c]) => `<button type="button" data-f="${k}" style="--c:${c}" aria-pressed="${k === "todo"}"><i></i>${esc(n)}</button>`).join("")}</div>
      </div>
      <div class="bf-riel"><ol>${D.hitos.map((h, i) => `<li><button type="button" class="bf-punto" data-i="${i}" style="--c:${T[h.t].c}" aria-label="${h.a}: ${esc(h.h)}"><i></i><span>${h.a}</span></button></li>`).join("")}</ol></div>
    </div>

    <div class="dr-bloque"><h3><span>02</span> ¿Apostó o desconfió?</h3>
      <p class="dr-sub">Pon a prueba tu olfato de inversionista: ¿qué hizo Buffett con cada una de estas tecnologías?</p>
      <div class="bf-juego">${D.juego.map((q, i) => `<div class="bf-q" data-q="${i}"><span class="bf-q__res">Pregunta ${i + 1} de ${D.juego.length}</span><h5>${esc(q.q)}</h5>
        <div class="bf-q__ops"><button type="button" class="bf-op" data-r="apuesta">Apostó</button><button type="button" class="bf-op" data-r="duda">Desconfió</button></div><p class="bf-q__ex">${esc(q.ex)}</p></div>`).join("")}</div>
      <div class="bf-marcador" hidden><b data-pts></b><span data-msg></span><button type="button" class="bf-btn" data-otra>Jugar otra vez</button></div>
    </div>

    <div class="dr-bloque"><h3><span>03</span> Cuánto aguantó cada apuesta</h3>
      <p class="dr-sub">Desde que entró hasta que salió. Toca una barra para ver cómo le fue.</p>
      <div class="bf-gantt"><div class="bf-eje">${[2008, 2012, 2016, 2020, 2024].map((a) => `<span style="left:${pos(a)}%">${a}</span>`).join("")}</div>
        ${D.tenencias.map((t, i) => `<button type="button" class="bf-fila" aria-expanded="false"><b>${esc(t.n)}</b>
          <span class="bf-pista"><span class="bf-barra${t.h === "?" || t.h === null ? " abierta" : ""}${fin(t) - t.d < 4 ? " corta" : ""}" style="--c:${colorRes(t.ok)};left:${pos(t.d)}%;width:${pos(fin(t)) - pos(t.d)}%;transition-delay:${i * 0.12}s"><span>${rotulo(t)}</span></span></span>
          <span class="bf-detalle">${esc(t.nota)}</span></button>`).join("")}
      </div>
      <div class="bf-ley"><span><i style="background:${T.apuesta.c}"></i>Le salió bien</span><span><i style="background:${T.error.c}"></i>Lo reconoció como error</span><span><i style="background:${T.duda.c}"></i>Llegó tarde</span><span><i style="background:linear-gradient(90deg,#999,transparent)"></i>La mantenía o sin dato de venta</span></div>
    </div>

    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Buffett no le tuvo miedo a la tecnología: desconfió de lo que no producía caja y compró cuando vio clientes cautivos. Por eso llegó tarde a casi todo, aunque dos de sus apuestas, Apple y BYD, le salieron muy bien.</p></div>
  </div>`;

  /* ---------- 01 Recorrido ---------- */
  const escena = raiz.querySelector(".bf-escena"), puntos = [...raiz.querySelectorAll(".bf-punto")], riel = raiz.querySelector(".bf-riel");
  const bPlay = raiz.querySelector("[data-play]");
  let actual = 0, filtro = "todo", reloj = null;
  const visibles = () => D.hitos.map((h, i) => i).filter((i) => filtro === "todo" || D.hitos[i].t === filtro);
  const mostrar = (i) => {
    actual = i; const h = D.hitos[i], t = T[h.t], vis = visibles();
    escena.style.setProperty("--c", t.c);
    escena.querySelector(".bf-tag").textContent = t.n;
    escena.querySelector(".bf-cont").textContent = `${vis.indexOf(i) + 1} / ${vis.length}`;
    escena.querySelector(".bf-anio").textContent = h.a;
    escena.querySelector("h4").textContent = h.h;
    escena.querySelector("p").textContent = h.d;
    escena.classList.remove("entra"); void escena.offsetWidth; escena.classList.add("entra");
    puntos.forEach((p) => p.setAttribute("aria-current", String(+p.dataset.i === i)));
    const p = puntos[i]; riel.scrollTo({ left: p.offsetLeft - riel.clientWidth / 2 + p.offsetWidth / 2, behavior: quieto ? "auto" : "smooth" });
    if (reloj) { escena.classList.remove("corre"); void escena.offsetWidth; escena.classList.add("corre"); }
  };
  const mover = (d) => { const v = visibles(); let k = v.indexOf(actual); k = k < 0 ? 0 : (k + d + v.length) % v.length; mostrar(v[k]); };
  const parar = () => { clearInterval(reloj); reloj = null; escena.classList.remove("corre"); bPlay.textContent = "▶ Reproducir"; };
  const arrancar = () => { escena.style.setProperty("--t", PASO + "ms"); reloj = setInterval(() => mover(1), PASO); bPlay.textContent = "❚❚ Pausa"; escena.classList.add("corre"); mostrar(actual); };
  bPlay.addEventListener("click", () => (reloj ? parar() : arrancar()));
  raiz.querySelectorAll("[data-ir]").forEach((b) => b.addEventListener("click", () => { parar(); mover(+b.dataset.ir); }));
  puntos.forEach((p) => p.addEventListener("click", () => { parar(); mostrar(+p.dataset.i); }));
  raiz.querySelector(".bf-filtros").addEventListener("click", (e) => {
    const b = e.target.closest("button[data-f]"); if (!b) return;
    filtro = b.dataset.f;
    raiz.querySelectorAll(".bf-filtros button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    puntos.forEach((p) => p.classList.toggle("apagado", filtro !== "todo" && D.hitos[+p.dataset.i].t !== filtro));
    const v = visibles(); mostrar(v.includes(actual) ? actual : v[0]);
  });
  raiz.querySelector(".bf-escena").parentElement.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") { if (e.target.closest(".bf-filtros")) return; e.preventDefault(); parar(); mover(e.key === "ArrowRight" ? 1 : -1); }
  });
  mostrar(0);

  /* ---------- 02 Juego ---------- */
  const marcador = raiz.querySelector(".bf-marcador"); let respondidas = 0, aciertos = 0;
  const msg = (n, t) => n === t ? "Pensaste como Buffett." : n >= t - 2 ? "Casi: el Oráculo te sorprendió un par de veces." : "Buffett era más impredecible de lo que parece.";
  raiz.querySelector(".bf-juego").addEventListener("click", (e) => {
    const b = e.target.closest(".bf-op"); if (!b || b.disabled) return;
    const q = b.closest(".bf-q"), dato = D.juego[+q.dataset.q], ok = b.dataset.r === dato.r;
    q.querySelectorAll(".bf-op").forEach((o) => { o.disabled = true; if (o.dataset.r === dato.r) o.classList.add("es"); else if (o === b) o.classList.add("mal"); });
    q.classList.add("hecha", ok ? "bien" : "fallo");
    q.querySelector(".bf-q__res").textContent = ok ? "¡Acertaste!" : "No era así";
    respondidas++; if (ok) aciertos++;
    if (respondidas === D.juego.length) {
      marcador.hidden = false; marcador.querySelector("[data-pts]").textContent = `${aciertos}/${D.juego.length}`;
      marcador.querySelector("[data-msg]").textContent = msg(aciertos, D.juego.length);
    }
  });
  marcador.querySelector("[data-otra]").addEventListener("click", () => {
    respondidas = aciertos = 0; marcador.hidden = true;
    raiz.querySelectorAll(".bf-q").forEach((q, i) => { q.className = "bf-q"; q.querySelector(".bf-q__res").textContent = `Pregunta ${i + 1} de ${D.juego.length}`; q.querySelectorAll(".bf-op").forEach((o) => { o.disabled = false; o.className = "bf-op"; }); });
  });

  /* ---------- 03 Barras ---------- */
  const gantt = raiz.querySelector(".bf-gantt");
  if ("IntersectionObserver" in window && !quieto) {
    const io = new IntersectionObserver((es) => es.forEach((x) => { if (x.isIntersecting) { gantt.classList.add("ve"); io.disconnect(); } }), { threshold: 0.3 });
    io.observe(gantt);
  } else gantt.classList.add("ve");
  gantt.addEventListener("click", (e) => {
    const f = e.target.closest(".bf-fila"); if (!f) return;
    f.setAttribute("aria-expanded", String(f.getAttribute("aria-expanded") !== "true"));
  });
})();
