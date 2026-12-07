/* Infografía interactiva «Celular o DAC: los 2 mundos del sonido». Navegación por #ancla: #mundos, #cuello, #dac, #potencia, #veredicto.
   Usa los estilos de drones (dr-*), eléctricos (ev-*) y los suyos (dac-*). Ilustraciones en ilustraciones.js, datos en datos.js. */
(() => {
  const raiz = document.getElementById("dac-app");
  if (!raiz || !window.DACI || !window.DACD) return;
  const D = DACD, I = DACI;
  const V = "#00875A", M = "#7FD1B0", R = "#C0392B", N = "#E67E22", AZ = "#2F6FED";
  const num = (x, d = 0) => x.toLocaleString("es-CO", { minimumFractionDigits: d, maximumFractionDigits: d });
  const cl = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const lerp = (a, b, k) => a + (b - a) * k;
  const quieto = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s) => raiz.querySelector(s), $$ = (s) => [...raiz.querySelectorAll(s)];
  const marcar = (sel, el, attr = "aria-selected") => $$(sel).forEach((b) => b.setAttribute(attr, String(b === el)));

  /* =================== 1. Los 2 mundos =================== */
  const st = { fuente: "cd", codec: "sbc", foco: null, verDac: false };
  const F = () => D.fuentes.find((f) => f.k === st.fuente), C = () => D.codecs.find((c) => c.k === st.codec);
  // Cuánta información llega en el mundo 1 (0 a 1) y si sigue sin pérdida.
  const mundo1 = () => { const f = F(), c = C();
    const sinPerdida = !f.perdida && c.sinPerdida && f.kbps <= 1411;
    const r = sinPerdida ? 1 : Math.min(1, c.kbps / f.kbps);
    return { r, sinPerdida, kbps: Math.round(Math.min(f.kbps, c.kbps)) }; };
  const ancho = (k) => 4 + 40 * Math.sqrt(k / 9216);

  const ESTACIONES = [
    [{ n: "La música", ico: "nube" }, { n: "Celular", ico: "celular" }, { n: "Bluetooth", ico: "aire" }, { n: "Audífono", ico: "boton" }, { n: "Tu oído", ico: "oreja" }],
    [{ n: "La música", ico: "nube" }, { n: "Celular", ico: "celular" }, { n: "Cable USB", ico: "usb" }, { n: "DAC + amplificador", ico: "dac" }, { n: "Audífonos con cable", ico: "diadema" }],
  ];
  const sublabel = (m, i) => { const f = F(), c = C(), w1 = mundo1();
    if (i === 0) return f.t;
    if (m === 0) return ["", w1.sinPerdida ? "empaqueta sin pérdida" : "vuelve a comprimir", `${c.t} · ${num(c.kbps)} kbps`, "DAC + amplificador mini", `${num(w1.kbps)} de ${num(f.kbps)} kbps`][i];
    return ["", "entrega los bits tal cual", "hasta 480.000 kbps", "convierte y da fuerza", `${num(f.kbps)} de ${num(f.kbps)} kbps`][i];
  };
  const textoFoco = (m, i) => { const f = F(), c = C(), w1 = mundo1();
    if (i === 0) return [`La música · ${f.t} (${f.d})`, f.nota];
    const t = m === 0 ? [
      null,
      ["Celular: vuelve a comprimir", w1.sinPerdida ? "Con aptX Lossless y música en calidad CD, el celular empaqueta los bits sin perder nada, siempre que la señal alcance. Es la excepción." : `La app abre la canción y, como el Bluetooth no da abasto, el celular la vuelve a comprimir con el códec que acuerda con los audífonos: ${c.t}.${f.perdida ? " La música de Spotify ya venía comprimida: aquí se comprime por segunda vez." : " Spotify y Apple lo dicen en sus páginas: el Bluetooth no tiene ancho de banda para el audio sin pérdida."}`],
      [`Bluetooth: ${c.t}`, c.d],
      ["El DAC del mundo 1 está aquí", "Un chip diminuto dentro del audífono convierte los bits en señal eléctrica, y un amplificador alimentado por la batería mueve el parlante. Por eso, si usas Bluetooth, un DAC externo no cambia nada: ni participa."],
      ["Lo que llega a tu oído", `Llegan ${num(w1.kbps)} kbps de información de los ${num(f.kbps)} que traía la música${w1.r < 1 ? ` (el ${num(w1.r * 100)} %), y comprimidos con pérdida.` : w1.sinPerdida ? ", sin pérdida." : ", aunque comprimidos otra vez."}`],
    ] : [
      null,
      ["Celular: entrega los bits tal cual", "Por cable, el celular no tiene que volver a comprimir: los bits viajan completos hasta el DAC externo, que hace la conversión fuera del teléfono."],
      ["Cable USB: no hay cuello de botella", "Un USB 2.0 mueve hasta 480 megabits por segundo: unas 50 veces lo que pide el Hi-Res más pesado (9,2 megabits)."],
      ["El DAC del mundo 2 está aquí", "El DAC convierte los números en una onda eléctrica continua y el amplificador le da el voltaje que piden los audífonos. Al estar fuera del celular, puede tener más espacio, más energía y un amplificador más fuerte."],
      ["Audífonos con cable: solo parlantes", `No tienen batería ni chip. Llegan los ${num(f.kbps)} kbps completos y lo que oyes depende del DAC, del amplificador y de los propios audífonos.`],
    ];
    return t[i];
  };

  const mundos = () => `<section class="dr-vista" data-vista="mundos">
    <div class="dr-bloque"><h3><span>01</span> Sigue la canción hasta tu oído</h3>
      <p class="dr-sub">Arriba, el mundo de casi todos: el celular con audífonos Bluetooth. Abajo, el mundo del DAC: el celular conectado por cable a un convertidor y a unos audífonos con cable. Cada cuadrito es información; <b class="dac-v">verde</b> si viene sin pérdida, <b class="dac-n">naranja</b> si ya está comprimida. Elige la música y el Bluetooth, y toca cada paso.</p>
      <div class="dac-ctrl"><span>La música</span><div class="ev-btns">${D.fuentes.map((f) => `<button type="button" data-fuente="${f.k}" aria-selected="${f.k === st.fuente}">${f.t}<small>${f.d}</small></button>`).join("")}</div></div>
      <div class="dac-ctrl"><span>El Bluetooth (mundo 1)</span><div class="ev-btns">${D.codecs.map((c) => `<button type="button" data-codec="${c.k}" aria-selected="${c.k === st.codec}">${c.t}<small>${num(c.kbps)} kbps</small></button>`).join("")}</div></div>
      <div class="dac-escena" data-escena><svg class="dac-cadena" data-cadena role="img" aria-label="Animación: la canción viaja por los dos mundos"></svg></div>
      <div class="dac-pie"><button type="button" class="dac-donde" data-donde aria-pressed="false">◎ ¿Dónde está el DAC en cada mundo?</button>
        <div class="dac-medir"><div><span>Mundo 1 · Bluetooth</span><div class="dac-medir__b"><i data-m1></i></div><b data-m1t></b></div>
          <div><span>Mundo 2 · DAC con cable</span><div class="dac-medir__b"><i data-m2></i></div><b data-m2t></b></div></div></div>
      <div class="dac-foco" data-foco></div>
      <p class="dr-nota">Animación de Tecnocríticos: la cantidad de cuadritos y el grosor de los tubos siguen las tasas de datos (en kilobits por segundo, kbps) de Spotify, Apple y los códecs Bluetooth. Para la música sin pérdida usamos la tasa sin comprimir (2 canales × muestras × bits); el formato FLAC la empaqueta en menos espacio sin perder nada.</p></div>
  </section>`;

  const capaMundos = { svg: null, horizontal: true, t0: performance.now() };
  function geometria() {
    const h = capaMundos.horizontal;
    const W = h ? 1000 : 420, H = h ? 590 : 1160;
    const pos = (m, i) => h ? [90 + i * 205, m ? 445 : 165] : [m ? 312 : 108, 150 + i * 225];
    return { W, H, pos, esc: h ? 0.5 : 0.42 };
  }
  const icono = (ico, x, y, s, m) => {
    if (ico === "nube") return I.nube(x, y, s * 1.1);
    if (ico === "celular") return I.celular(x, y, s * 0.82);
    if (ico === "aire") return I.aire(x, y, s * 1.2);
    if (ico === "boton") return I.boton(x, y - 14 * s, s * 1.55, { rayos: true });
    if (ico === "oreja") return I.oreja(x, y, s * 1.2);
    if (ico === "usb") return I.usb(x, y - 6, s * 1.4);
    if (ico === "dac") return I.dac(x, y, s * 0.85);
    if (ico === "diadema") return I.diadema(x, y + 6, s * 0.75);
    return "";
  };
  function dibujarEstatico() {
    const { W, H, pos, esc } = geometria(), h = capaMundos.horizontal, svg = capaMundos.svg;
    svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
    let s = `<defs><filter id="dac-sombra" x="-40%" y="-40%" width="180%" height="180%"><feDropShadow dx="0" dy="6" stdDeviation="7" flood-opacity=".14"/></filter></defs>`;
    const cab = (m) => { const [x, y] = pos(m, 0), t = m ? "MUNDO 2 · DAC Y CABLE" : "MUNDO 1 · CELULAR Y BLUETOOTH", c = m ? V : AZ;
      return h ? `<text x="${x - 50}" y="${y - 112}" class="dac-cab" fill="${c}">${t}</text>`
        : `<text x="${x}" y="44" text-anchor="middle" class="dac-cab" fill="${c}">${m ? "MUNDO 2" : "MUNDO 1"}</text><text x="${x}" y="70" text-anchor="middle" class="dac-cab2">${m ? "DAC y cable" : "Celular y Bluetooth"}</text>`; };
    s += `<g data-tubos></g>` + cab(0) + cab(1);
    if (!h) s += `<line x1="210" y1="30" x2="210" y2="${H - 30}" stroke="#E4E4E0" stroke-width="2" stroke-dasharray="6 8"/>`;
    else s += `<line x1="30" y1="305" x2="${W - 30}" y2="305" stroke="#E4E4E0" stroke-width="2" stroke-dasharray="6 8"/>`;
    s += `<g data-mov></g>`;
    [0, 1].forEach((m) => ESTACIONES[m].forEach((e, i) => { const [x, y] = pos(m, i);
      s += `<g class="dac-est" data-est="${m}-${i}" tabindex="0" role="button" aria-label="${e.n}">
        <circle class="dac-est__f" cx="${x}" cy="${y}" r="${h ? 66 : 62}"/>
        <circle class="dac-est__aqui" cx="${x}" cy="${y}" r="${h ? 74 : 70}"/>
        <g filter="url(#dac-sombra)">${icono(e.ico, x, y, esc / 0.5 * 0.5, m)}</g>
        <text x="${x}" y="${y + (h ? 92 : 86)}" text-anchor="middle" class="dac-est__n">${e.n}</text>
        <text x="${x}" y="${y + (h ? 112 : 104)}" text-anchor="middle" class="dac-est__s" data-sub="${m}-${i}"></text></g>`; }));
    svg.innerHTML = s;
    svg.querySelectorAll(".dac-est").forEach((g) => { const ir = () => { const [m, i] = g.dataset.est.split("-").map(Number); enfocar(m, i); };
      g.addEventListener("click", ir); g.addEventListener("keydown", (ev) => { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ir(); } }); });
    actualizarMundos();
  }
  function actualizarMundos() {
    const svg = capaMundos.svg; if (!svg) return;
    const { pos } = geometria(), f = F(), c = C(), w1 = mundo1();
    // Tubos: grosor según los kbps de cada tramo.
    let t = "";
    [0, 1].forEach((m) => { for (let i = 0; i < 3; i++) { const [x1, y1] = pos(m, i), [x2, y2] = pos(m, i + 1);
      const k = i === 0 ? f.kbps : m === 0 ? c.kbps : f.kbps, w = ancho(Math.min(k, 9216));
      const color = m === 0 && i > 0 ? AZ : V;
      t += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-opacity=".13" stroke-width="${w + 10}" stroke-linecap="round"/>
        <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-opacity=".22" stroke-width="${w}" stroke-linecap="round"/>`; } });
    svg.querySelector("[data-tubos]").innerHTML = t;
    [0, 1].forEach((m) => ESTACIONES[m].forEach((e, i) => { const el = svg.querySelector(`[data-sub="${m}-${i}"]`); if (el) el.textContent = sublabel(m, i); }));
    svg.querySelector('[data-sub="0-1"]').style.fill = w1.sinPerdida ? V : R;
    svg.classList.toggle("dac-verdac", st.verDac);
    svg.querySelectorAll(".dac-est").forEach((g) => g.classList.toggle("on", g.dataset.est === st.foco));
    const p1 = w1.kbps / f.kbps;
    $("[data-m1]").style.width = `${p1 * 100}%`; $("[data-m1]").style.background = w1.sinPerdida ? V : N;
    $("[data-m1t]").textContent = `${num(w1.kbps)} de ${num(f.kbps)} kbps · ${w1.sinPerdida ? "sin pérdida" : "comprimido"}`;
    $("[data-m2]").style.width = "100%"; $("[data-m2]").style.background = f.perdida ? N : V;
    $("[data-m2t]").textContent = `${num(f.kbps)} de ${num(f.kbps)} kbps · ${f.perdida ? "tal como viene" : "sin pérdida"}`;
    if (!st.foco) enfocar(0, 1, true); else { const [m, i] = st.foco.split("-").map(Number); enfocar(m, i, true); }
  }
  function enfocar(m, i, silencio) {
    st.foco = `${m}-${i}`;
    capaMundos.svg.querySelectorAll(".dac-est").forEach((g) => g.classList.toggle("on", g.dataset.est === st.foco));
    const [ti, tx] = textoFoco(m, i), foco = $("[data-foco]");
    foco.style.setProperty("--c", m ? V : AZ);
    foco.innerHTML = `<span class="dac-foco__m">${m ? "Mundo 2 · DAC y cable" : "Mundo 1 · Celular y Bluetooth"} · paso ${i + 1} de 5</span><b>${ti}</b><p>${tx}</p>`;
    if (!silencio) { foco.classList.remove("dac-entra"); void foco.offsetWidth; foco.classList.add("dac-entra"); }
  }
  // Animación continua: cuadritos de información y la onda final.
  const hash = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  function animarMundos(ahora) {
    const svg = capaMundos.svg;
    if (svg && svg.isConnected && !svg.closest("[hidden]")) {
      const t = quieto ? 2.2 : Math.max(0, (ahora - capaMundos.t0) / 1000), { pos } = geometria(), f = F(), w1 = mundo1();
      const h = capaMundos.horizontal, tam = h ? 9 : 8;
      let s = "";
      [0, 1].forEach((m) => {
        const P = [0, 1, 2, 3, 4].map((i) => pos(m, i));
        const n = Math.round(10 + 46 * Math.sqrt(f.kbps / 9216));
        const r = m === 0 ? w1.r : 1;
        const colorIni = f.perdida ? N : V, colorFin = m === 0 ? (w1.sinPerdida ? V : N) : colorIni;
        for (let j = 0; j < n; j++) {
          const u = Math.min(2.999, (((t * 0.16 + j / n) % 1 + 1) % 1) * 3); // 0..3 = de la música al DAC
          const seg = Math.floor(u), k = u - seg, a = P[seg], b = P[seg + 1];
          const off = (hash(j + m * 99) - 0.5) * (seg === 0 ? ancho(f.kbps) : m === 0 ? ancho(C().kbps) : ancho(f.kbps)) * 0.7;
          let x = lerp(a[0], b[0], k), y = lerp(a[1], b[1], k);
          if (h) y += off; else x += off;
          const pasa = hash(j * 7.3 + 1) < r;
          if (u > 1 && !pasa) { // se cae del tubo: información descartada al comprimir
            const d = u - 1; if (d > 0.45) continue;
            const [cx, cy] = P[1];
            s += `<rect x="${cx + (h ? 82 + d * 40 : 46 + d * 30) - tam / 2}" y="${cy + (h ? 16 + d * d * 500 : 118 + d * d * 300) - tam / 2}" width="${tam}" height="${tam}" rx="2" fill="${R}" opacity="${(1 - d / 0.45) * 0.85}"/>`;
            continue;
          }
          const fade = cl(Math.min(u * 6, (3 - u) * 5));
          const col = u > 1 ? colorFin : colorIni;
          s += `<rect x="${x - tam / 2}" y="${y - tam / 2}" width="${tam}" height="${tam}" rx="2" fill="${col}" opacity="${fade}"/>`;
        }
        // La onda: del DAC al oído (señal analógica).
        const [x1, y1] = P[3], [x2, y2] = P[4], L = Math.hypot(x2 - x1, y2 - y1), aspero = m === 0 ? (1 - (w1.sinPerdida ? 1 : w1.r * 0.9)) : (f.perdida ? 0.35 : 0);
        let d = "";
        for (let q = 0; q <= 60; q++) { const kq = q / 60, base = Math.sin(kq * 16 - t * 6) * 10 + Math.sin(kq * 37 - t * 9) * 4,
          ruido = aspero * (Math.sin(kq * 131 + t * 23) * 5 + Math.sin(kq * 211 - t * 31) * 3), env = Math.sin(kq * Math.PI);
          const a2 = (base + ruido) * env, px = lerp(x1, x2, kq), py = lerp(y1, y2, kq);
          const X = h ? px : px + a2, Y = h ? py + a2 : py;
          if (h ? (kq < 0.18 || kq > 0.82) : (kq < 0.5 || kq > 0.86)) continue;
          d += `${d ? "L" : "M"}${X.toFixed(1)} ${Y.toFixed(1)}`; }
        s += `<path d="${d}" fill="none" stroke="${m ? V : AZ}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>`;
        void L;
      });
      svg.querySelector("[data-mov]").innerHTML = s;
    }
    requestAnimationFrame(animarMundos);
  }

  /* =================== 2. El cuello de botella =================== */
  const cu = { bits: 16, khz: 44.1 };
  const cuello = () => `<section class="dr-vista" data-vista="cuello">
    <div class="dr-bloque"><h3><span>01</span> ¿Cuántos datos tiene tu música?</h3>
      <p class="dr-sub">El audio digital es una lista de números: miles de muestras por segundo (los kilohercios) y cada muestra con cierta precisión (los bits). Combínalos y mira cuánto pesa un segundo de música en estéreo.</p>
      <div class="dac-calc">
        <div class="dac-ctrl"><span>Bits por muestra</span><div class="ev-btns">${[16, 24].map((b) => `<button type="button" data-bits="${b}" aria-selected="${b === cu.bits}">${b} bits</button>`).join("")}</div></div>
        <div class="dac-ctrl"><span>Muestras por segundo</span><div class="ev-btns">${[44.1, 48, 96, 192].map((k) => `<button type="button" data-khz="${k}" aria-selected="${k === cu.khz}">${num(k, k % 1 ? 1 : 0)} kHz</button>`).join("")}</div></div>
      </div>
      <div class="dac-res"><div><b data-kbps>1.411</b><span>kilobits por segundo</span></div><p data-formula></p><p data-mb></p></div></div>
    <div class="dr-bloque"><h3><span>02</span> ¿Cabe por el Bluetooth?</h3>
      <p class="dr-sub">Cada barra es el tubo de un códec Bluetooth (en azul) o lo que trae Spotify con pérdida (en naranja). La línea roja es tu música sin comprimir. Lo que queda a la derecha de cada tubo no cabe: el celular tiene que recortarlo comprimiendo.</p>
      <div class="dac-tubos" data-tubos-cb></div>
      <p class="dr-nota">Fuentes: Wikipedia (SBC, aptX, LDAC y CD), Spotify (calidades de audio), SoundGuys y Android Authority (ubican el AAC por Bluetooth entre 250 y 256 kbps; Apple no publica la cifra). aptX Lossless varía según la música y la señal. La comparación es de tasas: los códecs con pérdida descartan sobre todo lo que el oído percibe menos.</p></div>
  </section>`;
  function actualizarCuello(anim = true) {
    const kbps = 2 * cu.khz * 1000 * cu.bits / 1000;
    const caja = $("[data-kbps]"), desde = +(caja.dataset.v || 0); caja.dataset.v = kbps;
    const t0 = performance.now(), dur = anim && !quieto ? 700 : 0;
    const paso = (ahora) => { const k = dur ? cl((ahora - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3); caja.textContent = num(Math.round(lerp(desde, kbps, e))); if (k < 1) requestAnimationFrame(paso); };
    requestAnimationFrame(paso);
    $("[data-formula]").innerHTML = `2 canales × ${num(cu.khz * 1000)} muestras × ${cu.bits} bits = <b>${num(kbps * 1000)}</b> bits por segundo`;
    $("[data-mb]").innerHTML = `Un minuto sin comprimir: <b>${num(kbps * 60 / 8 / 1000, 1)} MB</b>${cu.bits === 16 && cu.khz === 44.1 ? " · es la calidad del CD" : cu.khz > 48 ? " · es audio de alta resolución" : ""}`;
    const max = Math.max(kbps, 1500) * 1.08;
    $("[data-tubos-cb]").innerHTML = D.tubos.map((x) => { const cabe = x.kbps >= kbps;
      return `<div class="dac-tubo dac-tubo--${x.tipo}"><span class="dac-tubo__n">${x.t}</span>
        <div class="dac-tubo__p"><i style="width:${x.kbps / max * 100}%"></i><em style="left:${kbps / max * 100}%"></em></div>
        <b class="${x.tipo === "bt" ? (cabe ? "si" : "no") : ""}">${num(x.kbps)}${x.tipo === "bt" ? (cabe ? " ✓" : " ✗") : ""}</b></div>`; }).join("")
      + `<div class="dac-tubo dac-tubo--tu"><span class="dac-tubo__n">Tu música sin comprimir</span><div class="dac-tubo__p"><i style="width:${kbps / max * 100}%"></i></div><b>${num(kbps)}</b></div>`
      + `<div class="dac-tubo dac-tubo--usb"><span class="dac-tubo__n">Cable USB 2.0</span><div class="dac-tubo__p"><i style="width:100%"></i><small>480.000 kbps: no cabe en la gráfica</small></div><b>480.000 ✓</b></div>`;
  }

  /* =================== 3. ¿Qué hace un DAC? =================== */
  const dq = { muestras: 16, bits: 3, dac: 0, objetivo: 0 };
  const dac = () => `<section class="dr-vista" data-vista="dac">
    <div class="dr-bloque"><h3><span>01</span> De números a onda</h3>
      <p class="dr-sub">La línea gris es el sonido real. El audio digital solo guarda puntos: toma muestras (más kilohercios, más puntos) y redondea cada una a un escalón (más bits, más escalones). Lo rojo es el error del redondeo. Después, enciende el DAC: convierte esos números otra vez en una onda continua.</p>
      <div class="dac-ondas">
        <svg viewBox="0 0 900 320" data-onda role="img" aria-label="Onda de sonido, sus muestras y su reconstrucción"></svg>
        <div class="dac-ondas__ctrl">
          <label><span>Muestras <b data-mu></b></span><input type="range" min="6" max="60" value="${dq.muestras}" data-muestras aria-label="Muestras"></label>
          <label><span>Bits <b data-bi></b></span><input type="range" min="2" max="8" value="${dq.bits}" data-bitsq aria-label="Bits"></label>
          <button type="button" class="dac-encender" data-encender aria-pressed="false"><i></i><span>Encender el DAC</span></button>
          <div class="dac-err"><span>Error de redondeo</span><div class="dac-medir__b"><i data-err></i></div></div>
        </div></div>
      <div class="dac-esc" data-esc></div>
      <p class="dr-nota">Ilustración de Tecnocríticos con pocos bits para que se vean los escalones: con 16 bits hay 65.536 escalones y con 24, más de 16,7 millones. Según el teorema de muestreo, con 44.100 muestras por segundo se puede reconstruir cualquier sonido de hasta 22.050 hercios.</p></div>
    <div class="dr-bloque"><h3><span>02</span> Escúchalo tú mismo</h3>
      <p class="dr-sub">La misma melodía, fabricada aquí mismo en tu navegador con menos bits o menos muestras. <b>Baja el volumen antes de tocar.</b> Se oye mejor con audífonos.</p>
      <div class="dac-oir">
        <div><h4>Menos bits: aparece el ruido</h4><div class="ev-btns">${[[4, "4 bits"], [8, "8 bits"], [16, "16 bits (CD)"]].map(([b, t]) => `<button type="button" data-oir-bits="${b}">▶ ${t}</button>`).join("")}</div>
          <p>Con pocos escalones, el redondeo se oye como un siseo áspero. Con 16 bits ya no se distingue.</p></div>
        <div><h4>Menos muestras: se apagan los agudos</h4><div class="ev-btns">${[[8, "8 kHz (teléfono)"], [22, "22 kHz"], [44.1, "44,1 kHz (CD)"]].map(([k, t]) => `<button type="button" data-oir-khz="${k}">▶ ${t}</button>`).join("")}</div>
          <p>Con 8.000 muestras por segundo solo caben sonidos de hasta 4.000 hercios: suena opaco, como una llamada.</p></div>
        <div><h4>¿Hasta dónde oyes?</h4><div class="ev-btns">${[1, 8, 12, 15, 17, 19].map((k) => `<button type="button" data-oir-tono="${k}">▶ ${num(k)} kHz</button>`).join("")}</div>
          <p>El oído humano llega, en teoría, hasta 20.000 hercios, y con los años pierde los agudos. Lo que no oyes, ningún formato te lo devuelve.</p></div>
      </div>
      <p class="dr-nota">Simulación de Tecnocríticos con Web Audio: redondeamos la señal a los bits elegidos y filtramos los sonidos por encima de la mitad de la frecuencia de muestreo. Tu tarjeta de sonido y tus audífonos también influyen. Rango auditivo: Wikipedia («Hearing range»).</p></div>
    <div class="dr-bloque"><h3><span>03</span> Todos los mundos tienen un DAC</h3>
      <div class="dac-donde3">
        <div><svg viewBox="-110 -110 220 200">${I.celular(0, -10, 0.62)}${I.boton(62, 40, 0.8, { rayos: true })}</svg><b>Con Bluetooth</b><p>El DAC está dentro del audífono, junto a la batería y al amplificador.</p></div>
        <div><svg viewBox="-110 -110 220 200">${I.celular(-40, -10, 0.62)}<path d="M-40 62 C-40 90 30 90 40 60" fill="none" stroke="#242424" stroke-width="5"/>${I.usb(40, 40, 0.8)}</svg><b>Con adaptador USB-C</b><p>Muchos adaptadores de USB-C a 3,5 mm llevan un DAC escondido adentro: son un DAC pequeño.</p></div>
        <div><svg viewBox="-110 -110 220 200">${I.dac(0, -20, 0.95)}<path d="M40 30 C40 60 10 70 0 86" fill="none" stroke="#242424" stroke-width="5"/></svg><b>Con un DAC externo</b><p>La conversión sale del celular a una caja con su propio convertidor y amplificador.</p></div>
      </div></div>
  </section>`;
  const onda = (x) => 0.62 * Math.sin(x * 2 * Math.PI * 1.5) + 0.28 * Math.sin(x * 2 * Math.PI * 4.2 + 0.7);
  function dibujarOnda() {
    const svg = $("[data-onda]"); if (!svg) return;
    const W = 900, H = 320, Y = (v) => H / 2 - v * (H / 2 - 24), X = (x) => 20 + x * (W - 40);
    const niveles = Math.pow(2, dq.bits), paso = 2 / (niveles - 1), q = (v) => Math.round((v + 1) / paso) * paso - 1;
    const n = dq.muestras, pts = []; for (let i = 0; i <= n; i++) { const x = i / n; pts.push([x, q(onda(x))]); }
    let s = "";
    // Rejilla de escalones (solo si son pocos).
    if (niveles <= 64) for (let l = 0; l < niveles; l++) { const v = -1 + l * paso; s += `<line x1="20" x2="${W - 20}" y1="${Y(v)}" y2="${Y(v)}" stroke="#EFEFEA" stroke-width="1"/>`; }
    let real = ""; for (let i = 0; i <= 300; i++) { const x = i / 300; real += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(onda(x)).toFixed(1)}`; }
    // Escalera (lo que guarda el archivo) y reconstrucción (lo que entrega el DAC).
    const esc = (x) => { const i = Math.min(n, Math.floor(x * n + 1e-9)); return pts[i][1]; };
    const rec = (x) => { // interpolación suave (Catmull-Rom) entre las muestras redondeadas
      const f = x * n, i = Math.min(n - 1, Math.floor(f)), u = f - i, p = (j) => pts[Math.max(0, Math.min(n, j))][1];
      const p0 = p(i - 1), p1 = p(i), p2 = p(i + 1), p3 = p(i + 2);
      return 0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u * u + (-p0 + 3 * p1 - 3 * p2 + p3) * u * u * u); };
    let err = "", lin = "", e2 = 0; const k = dq.dac;
    for (let i = 0; i <= 600; i++) { const x = i / 600, v = lerp(esc(x), rec(x), k); lin += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(v).toFixed(1)}`; e2 += Math.pow(v - onda(x), 2); }
    for (let i = 0; i <= 600; i++) { const x = i / 600; err += `${i ? "L" : "M"}${X(x).toFixed(1)} ${Y(onda(x)).toFixed(1)}`; }
    for (let i = 600; i >= 0; i--) { const x = i / 600; err += `L${X(x).toFixed(1)} ${Y(lerp(esc(x), rec(x), k)).toFixed(1)}`; }
    s += `<path d="${err}Z" fill="${R}" opacity=".16"/>`;
    s += `<path d="${real}" fill="none" stroke="#9a9a94" stroke-width="3" stroke-dasharray="2 0"/>`;
    s += `<path d="${lin}" fill="none" stroke="${V}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>`;
    pts.forEach(([x, v]) => { s += `<line x1="${X(x)}" x2="${X(x)}" y1="${Y(0)}" y2="${Y(v)}" stroke="${V}" stroke-opacity="${0.25 * (1 - k)}" stroke-width="2"/><circle cx="${X(x)}" cy="${Y(v)}" r="6" fill="#fff" stroke="${V}" stroke-width="3" opacity="${1 - 0.6 * k}"/>`; });
    svg.innerHTML = s;
    $("[data-mu]").textContent = `${n} en este tramo`;
    $("[data-bi]").textContent = `${dq.bits} = ${num(niveles)} escalones`;
    const rms = Math.sqrt(e2 / 601);
    $("[data-err]").style.width = `${cl(rms / 0.25) * 100}%`;
    $("[data-esc]").innerHTML = `<div><b>${num(niveles)}</b><span>escalones con ${dq.bits} bits</span></div><div><b>65.536</b><span>escalones con 16 bits</span></div><div><b>16.777.216</b><span>escalones con 24 bits</span></div>`;
  }
  function animarDac() {
    const k = dq.dac, obj = dq.objetivo;
    if (Math.abs(k - obj) < 0.01) { dq.dac = obj; dibujarOnda(); return; }
    dq.dac = quieto ? obj : k + (obj - k) * 0.12; dibujarOnda(); requestAnimationFrame(animarDac);
  }
  // Audio: melodía sintética, redondeada a N bits o limitada en frecuencia.
  let ctx = null, sonando = null;
  function tocar(opc) {
    try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
    if (ctx.state === "suspended") ctx.resume();
    if (sonando) { try { sonando.stop(); } catch (e) {} }
    const sr = ctx.sampleRate, dur = opc.tono ? 1.6 : 3.2, buf = ctx.createBuffer(1, Math.floor(sr * dur), sr), d = buf.getChannelData(0);
    if (opc.tono) { const f = opc.tono * 1000; for (let i = 0; i < d.length; i++) { const t = i / sr, env = Math.min(1, t * 20, (dur - t) * 20); d[i] = 0.08 * env * Math.sin(2 * Math.PI * f * t); } }
    else {
      const notas = [261.63, 329.63, 392.0, 493.88, 523.25, 493.88, 392.0, 329.63], paso = 0.36;
      for (let i = 0; i < d.length; i++) { const t = i / sr; let v = 0;
        notas.forEach((f, j) => { const t0 = j * paso; if (t < t0) return; const tt = t - t0, env = Math.exp(-tt * 2.6);
          for (let h = 1; h <= 12; h++) { const fh = f * h; if (fh > sr / 2 - 500) break; v += env * Math.sin(2 * Math.PI * fh * tt) / (h * 1.4); } });
        // Platillo suave: ruido de alta frecuencia en cada tiempo.
        const tb = t % (paso * 2); v += (Math.random() * 2 - 1) * 0.18 * Math.exp(-tb * 30);
        d[i] = v * 0.16; }
      if (opc.bits) { const L = Math.pow(2, opc.bits - 1); for (let i = 0; i < d.length; i++) d[i] = Math.round(d[i] * L) / L; }
    }
    const src = ctx.createBufferSource(); src.buffer = buf; let nodo = src;
    if (opc.khz && opc.khz < 44) { const corte = opc.khz * 1000 / 2; for (let j = 0; j < 4; j++) { const fl = ctx.createBiquadFilter(); fl.type = "lowpass"; fl.frequency.value = corte; fl.Q.value = 0.7; nodo.connect(fl); nodo = fl; } }
    const vol = ctx.createGain(); vol.gain.value = 0.55; nodo.connect(vol); vol.connect(ctx.destination);
    src.start(); sonando = src;
  }

  /* =================== 4. Potencia =================== */
  const po = { aud: "cons", sal: "cel", ohm: 32, sens: 102, v: 1 };
  const potencia = () => `<section class="dr-vista" data-vista="potencia">
    <div class="dr-bloque"><h3><span>01</span> ¿Tu celular alcanza a mover tus audífonos?</h3>
      <p class="dr-sub">El DAC convierte; el amplificador empuja. Unos audífonos piden más fuerza que otros según su impedancia (en ohmios) y su sensibilidad. Elige tus audífonos y tu salida, o mueve los valores con los de tu ficha técnica.</p>
      <div class="dac-pot">
        <div class="dac-pot__ctrl">
          <div class="dac-ctrl"><span>Tus audífonos (ejemplos)</span><div class="ev-btns">${D.audifonos.map((a) => `<button type="button" data-aud="${a.k}" aria-selected="${a.k === po.aud}">${a.t}</button>`).join("")}</div></div>
          <label class="dac-rango"><span>Impedancia <b data-ohm></b></span><input type="range" min="8" max="600" step="1" value="${po.ohm}" data-r-ohm aria-label="Impedancia en ohmios"></label>
          <label class="dac-rango"><span>Sensibilidad <b data-sens></b></span><input type="range" min="80" max="115" step="1" value="${po.sens}" data-r-sens aria-label="Sensibilidad en decibeles por milivatio"></label>
          <div class="dac-ctrl"><span>Lo que los alimenta (ejemplos)</span><div class="ev-btns">${D.salidas.map((a) => `<button type="button" data-sal="${a.k}" aria-selected="${a.k === po.sal}">${a.t}</button>`).join("")}</div></div>
          <label class="dac-rango"><span>Voltaje de salida <b data-volt></b></span><input type="range" min="0.3" max="8" step="0.1" value="${po.v}" data-r-volt aria-label="Voltaje de salida"></label>
        </div>
        <div class="dac-pot__vis">
          <svg viewBox="0 0 360 420" data-pot role="img" aria-label="Medidor de volumen máximo"></svg>
          <div class="dac-pot__res"><b data-spl></b><span data-mw></span><p data-veredicto></p></div>
        </div>
      </div>
      <p class="dr-nota">Cálculo de Tecnocríticos: potencia = voltaje² ÷ impedancia; volumen máximo = sensibilidad (en decibeles con 1 milivatio) + 10 × log10(potencia en milivatios). Suponemos escuchar a 80 dB, el nivel que la OMS considera seguro hasta 40 horas a la semana, con picos de la música unos 20 dB más altos: hacen falta unos 100 dB de techo. Los audífonos y voltajes son ejemplos orientativos; revisa la ficha de tus equipos.</p></div>
  </section>`;
  function actualizarPotencia() {
    const mw = po.v * po.v / po.ohm * 1000, spl = po.sens + 10 * Math.log10(mw);
    $("[data-ohm]").textContent = `${num(po.ohm)} Ω`; $("[data-sens]").textContent = `${po.sens} dB/mW`; $("[data-volt]").textContent = `${num(po.v, 1)} V`;
    $("[data-spl]").textContent = `${num(spl)} dB`;
    $("[data-mw]").textContent = `máximo · ${mw >= 10 ? num(mw) : num(mw, 1)} milivatios`;
    const estado = spl >= 100 ? "ok" : spl >= 92 ? "justo" : "corto";
    $("[data-veredicto]").innerHTML = spl > 125 ? "<b>Sobra fuerza.</b> Llega de sobra; cuida el volumen." : estado === "ok" ? "<b>Alcanza.</b> Hay techo para los pasajes fuertes sin forzar." : estado === "justo" ? "<b>Justo.</b> Suena, pero en los pasajes fuertes se queda sin aire o tendrás el volumen al tope." : "<b>Se queda corto.</b> Necesitas más voltaje: aquí un DAC con amplificador sí hace diferencia.";
    capaPot.spl = spl; capaPot.estado = estado;
  }
  const capaPot = { spl: 100, mostrado: 60, estado: "ok", t0: performance.now() };
  function animarPot(ahora) {
    const svg = $("[data-pot]");
    if (svg && !svg.closest("[hidden]")) {
      const t = (ahora - capaPot.t0) / 1000; capaPot.mostrado += (capaPot.spl - capaPot.mostrado) * (quieto ? 1 : 0.08);
      const v = capaPot.mostrado, Y = (db) => 380 - (cl(db, 60, 130) - 60) / 70 * 340, col = capaPot.estado === "ok" ? V : capaPot.estado === "justo" ? N : R;
      const amp = cl((v - 70) / 50) * 14, vib = quieto ? 0 : Math.sin(t * 22) * amp * 0.5 + Math.sin(t * 9) * amp * 0.5;
      let s = `<rect x="40" y="40" width="54" height="340" rx="27" fill="#F1F1EE"/><rect x="40" y="${Y(v)}" width="54" height="${380 - Y(v)}" rx="27" fill="${col}"/>`;
      [[80, "80 dB · seguro (OMS)"], [100, "100 dB · techo"], [120, "120 dB"]].forEach(([db, tx]) => { s += `<line x1="30" x2="104" y1="${Y(db)}" y2="${Y(db)}" stroke="#111" stroke-width="2" stroke-dasharray="${db === 100 ? "0" : "5 5"}"/><text x="112" y="${Y(db) + 5}" class="dac-pot__l">${tx}</text>`; });
      // Parlante que vibra según el volumen que alcanza.
      s += `<g transform="translate(252 360) scale(.66)"><rect x="-58" y="-70" width="116" height="140" rx="20" fill="#262626"/>
        <circle r="${46 + vib * 0.3}" fill="#3a3a3a"/><circle r="${30 + vib * 0.5}" fill="${col}" opacity=".85"/><circle r="10" fill="#111"/>
        ${[1, 2, 3].map((j) => `<path d="M${70 + j * 16} ${-26 - j * 6} q${12 + j * 3} ${26 + j * 6} 0 ${52 + j * 12}" fill="none" stroke="${col}" stroke-width="5" stroke-linecap="round" opacity="${cl(amp / 14 * (1.2 - j * 0.25)) * (0.4 + 0.6 * Math.abs(Math.sin(t * 4 + j)))}"/>`).join("")}</g>`;
      svg.innerHTML = s;
    }
    requestAnimationFrame(animarPot);
  }

  /* =================== 5. ¿Vale la pena? =================== */
  const veredicto = () => `<section class="dr-vista" data-vista="veredicto">
    <div class="dr-bloque"><h3><span>01</span> ¿Mito o verdad?</h3>
      <p class="dr-sub">Toca cada tarjeta para voltearla.</p>
      <div class="dac-mitos">${D.mitos.map((m, i) => `<button type="button" class="dac-mito" data-mito="${i}" aria-pressed="false"><span class="dac-mito__a"><i>?</i>${m.f}</span>
        <span class="dac-mito__b dac-mito--${m.v}"><em>${{ falso: "Falso", verdad: "Verdad", exagerado: "Exagerado" }[m.v]}</em>${m.r}</span></button>`).join("")}</div></div>
    <div class="dr-bloque"><h3><span>02</span> ¿Qué mundo es para ti?</h3>
      <div class="dac-usos">${D.usos.map((u, i) => `<button type="button" data-uso="${u.k}" aria-pressed="${i === 0}"><span>${u.ico}</span>${u.t}</button>`).join("")}</div>
      <div class="dac-reco" data-reco></div></div>
    <div class="dr-bloque"><h3><span>03</span> Lo que más cambia lo que oyes</h3>
      <p class="dr-sub">Antes de comprar un DAC, revisa en este orden. Escala orientativa de Tecnocríticos.</p>
      <ol class="dac-orden">
        <li><b>Tus audífonos y cómo ajustan.</b> Un in-ear mal puesto pierde los bajos; ningún aparato lo arregla.</li>
        <li><b>La calidad de la música.</b> Sin pérdida, la música trae casi 9 veces más información que a 160 kbps.</li>
        <li><b>El ruido del lugar.</b> El ruido de afuera tapa los detalles finos, uses cable o no.</li>
        <li><b>Bluetooth o cable.</b> El cable evita la recompresión: cuenta si lo anterior ya está resuelto.</li>
        <li><b>La potencia.</b> Decisiva con audífonos exigentes; irrelevante con unos in-ear sensibles.</li>
        <li><b>Hi-Res frente a CD.</b> La diferencia existe, pero es pequeña y difícil de notar.</li>
      </ol></div>
    <div class="dr-bloque dr-bloque--clave"><h4>La mirada crítica</h4><p>Un DAC no hace milagros: con Bluetooth ni siquiera participa. Primero cuentan tus audífonos y la calidad de la música; después, el cable.</p></div>
    <div class="dr-bloque"><h3><span>·</span> Fuentes</h3><ul class="dac-fuentes">${D.fuentesInfo.map((f) => `<li><a href="${f.url}" target="_blank" rel="noopener">${f.nombre}</a></li>`).join("")}</ul></div>
  </section>`;
  const reco = (k) => { const u = D.usos.find((x) => x.k === k), m = u.m;
    const t = m === 1 ? "Mundo 1 · Celular y Bluetooth" : m === 2 ? "Mundo 2 · DAC y cable" : "Los dos mundos sirven";
    const dib = m === 1 ? `${I.celular(-50, 0, 0.55)}${I.aire(20, -20, 0.6)}${I.boton(70, 10, 0.75)}` : m === 2 ? `${I.celular(-70, 0, 0.5)}${I.dac(10, 20, 0.55)}${I.diadema(80, -10, 0.45)}` : `${I.boton(-50, 0, 0.8)}<text x="0" y="10" text-anchor="middle" font-family="Inter Tight" font-weight="900" font-size="30" fill="#111">+</text>${I.diadema(60, -6, 0.5)}`;
    return `<div class="dac-reco__c" style="--c:${m === 1 ? AZ : V}"><svg viewBox="-130 -80 260 160" aria-hidden="true">${dib}</svg><div><span>${u.t}</span><b>${t}</b><p>${u.por}</p></div></div>`; };

  /* =================== Armado y navegación =================== */
  const aqui = location.pathname;
  raiz.innerHTML = (`<nav class="dr-nav" aria-label="Navegación de la infografía"><div class="dr-nav__carril">
      <a href="#mundos" data-ir="mundos"><span class="dr-nav__ico">⇄</span>Los 2 mundos</a>
      <a href="#cuello" data-ir="cuello"><span class="dr-nav__ico">⧖</span>El cuello de botella</a>
      <a href="#dac" data-ir="dac"><span class="dr-nav__ico">∿</span>¿Qué hace un DAC?</a>
      <a href="#potencia" data-ir="potencia"><span class="dr-nav__ico">Ω</span>Potencia</a>
      <a href="#veredicto" data-ir="veredicto"><span class="dr-nav__ico">✓</span>¿Vale la pena?</a>
    </div></nav>
    <div class="dr-vistas">${mundos()}${cuello()}${dac()}${potencia()}${veredicto()}</div>`).replace(/href="#/g, `href="${aqui}#`);

  // Mundos
  capaMundos.svg = $("[data-cadena]");
  const elegirOrientacion = () => { const h = capaMundos.svg.parentElement.clientWidth >= 640 || !capaMundos.svg.parentElement.clientWidth;
    if (h !== capaMundos.horizontal || !capaMundos.svg.innerHTML) { capaMundos.horizontal = h; dibujarEstatico(); } };
  capaMundos.horizontal = !(raiz.clientWidth && raiz.clientWidth < 640); dibujarEstatico();
  window.addEventListener("resize", elegirOrientacion);
  $$("[data-fuente]").forEach((b) => b.addEventListener("click", () => { marcar("[data-fuente]", b); st.fuente = b.dataset.fuente; actualizarMundos(); }));
  $$("[data-codec]").forEach((b) => b.addEventListener("click", () => { marcar("[data-codec]", b); st.codec = b.dataset.codec; st.foco = "0-2"; actualizarMundos(); enfocar(0, 2); }));
  $("[data-donde]").addEventListener("click", (ev) => { st.verDac = !st.verDac; ev.currentTarget.setAttribute("aria-pressed", String(st.verDac)); actualizarMundos(); if (st.verDac) enfocar(0, 3); });
  requestAnimationFrame(animarMundos);

  // Cuello
  $$("[data-bits]").forEach((b) => b.addEventListener("click", () => { marcar("[data-bits]", b); cu.bits = +b.dataset.bits; actualizarCuello(); }));
  $$("[data-khz]").forEach((b) => b.addEventListener("click", () => { marcar("[data-khz]", b); cu.khz = +b.dataset.khz; actualizarCuello(); }));
  actualizarCuello(false);

  // DAC
  $("[data-muestras]").addEventListener("input", (e) => { dq.muestras = +e.target.value; dibujarOnda(); });
  $("[data-bitsq]").addEventListener("input", (e) => { dq.bits = +e.target.value; dibujarOnda(); });
  $("[data-encender]").addEventListener("click", (e) => { const on = dq.objetivo === 0; dq.objetivo = on ? 1 : 0; e.currentTarget.setAttribute("aria-pressed", String(on));
    e.currentTarget.querySelector("span").textContent = on ? "Apagar el DAC" : "Encender el DAC"; animarDac(); });
  dibujarOnda();
  $$("[data-oir-bits]").forEach((b) => b.addEventListener("click", () => tocar({ bits: +b.dataset.oirBits })));
  $$("[data-oir-khz]").forEach((b) => b.addEventListener("click", () => tocar({ khz: +b.dataset.oirKhz })));
  $$("[data-oir-tono]").forEach((b) => b.addEventListener("click", () => tocar({ tono: +b.dataset.oirTono })));

  // Potencia
  const sinc = () => { $("[data-r-ohm]").value = po.ohm; $("[data-r-sens]").value = po.sens; $("[data-r-volt]").value = po.v; actualizarPotencia(); };
  $$("[data-aud]").forEach((b) => b.addEventListener("click", () => { marcar("[data-aud]", b); const a = D.audifonos.find((x) => x.k === b.dataset.aud); po.ohm = a.ohm; po.sens = a.sens; sinc(); }));
  $$("[data-sal]").forEach((b) => b.addEventListener("click", () => { marcar("[data-sal]", b); po.v = D.salidas.find((x) => x.k === b.dataset.sal).v; sinc(); }));
  $("[data-r-ohm]").addEventListener("input", (e) => { po.ohm = +e.target.value; marcar("[data-aud]", null); actualizarPotencia(); });
  $("[data-r-sens]").addEventListener("input", (e) => { po.sens = +e.target.value; marcar("[data-aud]", null); actualizarPotencia(); });
  $("[data-r-volt]").addEventListener("input", (e) => { po.v = +e.target.value; marcar("[data-sal]", null); actualizarPotencia(); });
  sinc(); requestAnimationFrame(animarPot);

  // Veredicto
  $$("[data-mito]").forEach((b) => b.addEventListener("click", () => b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))));
  const verUso = (k) => { const r = $("[data-reco]"); r.innerHTML = reco(k); r.classList.remove("dac-entra"); void r.offsetWidth; r.classList.add("dac-entra"); };
  $$("[data-uso]").forEach((b) => b.addEventListener("click", () => { marcar("[data-uso]", b, "aria-pressed"); verUso(b.dataset.uso); }));
  verUso(D.usos[0].k);

  const ir = (id, desplazar) => {
    if (!raiz.querySelector(`[data-vista="${id}"]`)) id = "mundos";
    raiz.querySelectorAll("[data-vista]").forEach((v) => { v.hidden = v.dataset.vista !== id; });
    raiz.querySelectorAll("[data-ir]").forEach((a) => { if (a.dataset.ir === id) { a.setAttribute("aria-current", "page");
      const car = a.parentElement; car.scrollTo({ left: a.offsetLeft - (car.clientWidth - a.offsetWidth) / 2, behavior: "smooth" }); } else a.removeAttribute("aria-current"); });
    const vista = raiz.querySelector(`[data-vista="${id}"]`); vista.classList.remove("ve"); void vista.offsetWidth; vista.classList.add("ve");
    if (id === "mundos") elegirOrientacion();
    if (id === "cuello") actualizarCuello(true);
    if (desplazar) raiz.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const desdeAncla = (desplazar) => ir(decodeURIComponent(location.hash.slice(1)) || "mundos", desplazar);
  window.addEventListener("hashchange", () => desdeAncla(true));
  desdeAncla(false);
})();
