/* Ilustraciones propias de Tecnocríticos para «Celular o DAC» (SVG, sin marcas). Las usan la infografía, la imagen y el video.
   Cada función devuelve un <g> centrado en (x, y) y escalado por s. */
window.DACI = (() => {
  const g = (x, y, s, rot, cuerpo) => `<g transform="translate(${x} ${y}) rotate(${rot || 0}) scale(${s})">${cuerpo}</g>`;
  return {
    // Celular con una app de música en pantalla. Alto 230 × ancho 120.
    celular: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <rect x="-60" y="-115" width="120" height="230" rx="22" fill="#1b1b1b" stroke="${o.borde || "#3d3d3d"}" stroke-width="3"/>
      <rect x="-52" y="-106" width="104" height="212" rx="16" fill="#10251c"/>
      <rect x="-14" y="-100" width="28" height="7" rx="3.5" fill="#000"/>
      <rect x="-36" y="-80" width="72" height="72" rx="10" fill="#00875A"/>
      <path d="M-6 -60 v26 a7 7 0 1 1 -5 -6.7 v-24 l20 -5 v22 a7 7 0 1 1 -5 -6.7 v-11 z" fill="#fff" opacity=".92"/>
      <rect x="-36" y="4" width="60" height="7" rx="3.5" fill="#E6E6E1"/><rect x="-36" y="17" width="40" height="6" rx="3" fill="#7FD1B0" opacity=".7"/>
      <rect x="-36" y="38" width="72" height="4" rx="2" fill="#3a5a4c"/><rect x="-36" y="38" width="${o.avance == null ? 40 : 72 * o.avance}" height="4" rx="2" fill="#7FD1B0"/>
      <circle cx="0" cy="72" r="15" fill="#fff"/><path d="M-4 64 l11 8 l-11 8 z" fill="#111"/>
      <path d="M-28 66 l-8 6 l8 6 z M28 66 l8 6 l-8 6 z" fill="#E6E6E1" opacity=".7"/>`),
    // Audífono inalámbrico de tallo. o.rayos muestra el interior (DAC + amplificador + batería).
    boton: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <rect x="2" y="6" width="18" height="78" rx="9" fill="#ECEBE6" stroke="#c9c8c1" stroke-width="2.5" transform="rotate(-10)"/>
      <ellipse cx="0" cy="0" rx="30" ry="27" fill="#F5F4F0" stroke="#c9c8c1" stroke-width="2.5"/>
      <ellipse cx="-20" cy="2" rx="10" ry="13" fill="#3a3a3a"/>
      ${o.rayos ? `<rect x="-8" y="-12" width="22" height="18" rx="3" fill="#111" stroke="#7FD1B0" stroke-width="2"/><text x="3" y="0" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="7.5" fill="#7FD1B0">DAC</text>
        <rect x="6" y="18" width="10" height="34" rx="4" fill="#E3B23C" transform="rotate(-10)"/>` : ""}`),
    // Audífonos de diadema con cable. o.cable dibuja el cable hacia abajo a la derecha.
    diadema: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <path d="M-74 14 C-78 -112 78 -112 74 14" fill="none" stroke="#242424" stroke-width="13" stroke-linecap="round"/>
      <path d="M-66 -40 C-50 -86 50 -86 66 -40" fill="none" stroke="#3a3a3a" stroke-width="5" stroke-linecap="round"/>
      <rect x="-98" y="-8" width="44" height="86" rx="20" fill="#242424"/><rect x="-62" y="2" width="14" height="66" rx="7" fill="${o.color || "#00875A"}"/>
      <rect x="54" y="-8" width="44" height="86" rx="20" fill="#242424"/><rect x="48" y="2" width="14" height="66" rx="7" fill="${o.color || "#00875A"}"/>
      ${o.cable ? `<path d="M76 78 C80 120 40 130 30 170" fill="none" stroke="#242424" stroke-width="5" stroke-linecap="round"/>` : ""}`),
    // Caja de un DAC con amplificador: luz, perilla y salida de audífonos.
    dac: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <rect x="-80" y="-46" width="160" height="92" rx="16" fill="#262626" stroke="#4a4a4a" stroke-width="3"/>
      <rect x="-80" y="-46" width="160" height="16" rx="8" fill="#303030"/>
      <circle cx="-56" cy="-4" r="6" fill="${o.luz || "#7FD1B0"}"/>
      <text x="-56" y="26" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="15" fill="#fff">DAC</text>
      <circle cx="0" cy="8" r="9" fill="#111" stroke="#5a5a5a" stroke-width="3"/>
      <circle cx="46" cy="4" r="24" fill="#3a3a3a" stroke="#5a5a5a" stroke-width="2"/>
      <g transform="translate(46 4) rotate(${o.perilla == null ? 30 : o.perilla})"><rect x="-3" y="-20" width="6" height="12" rx="3" fill="#7FD1B0"/></g>`),
    // Oreja de perfil (simple), para el final de la cadena.
    oreja: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <path d="M10 -52 C-34 -54 -46 -12 -40 14 C-34 40 -20 40 -14 58 C-8 76 18 74 22 56 C26 40 36 30 38 8 C42 -26 36 -50 10 -52 Z" fill="${o.piel || "#E9C7A8"}" stroke="#b98d6c" stroke-width="3"/>
      <path d="M8 -34 C-16 -34 -24 -10 -18 8 C-14 22 -2 18 0 8 C4 -6 18 -6 20 8" fill="none" stroke="#b98d6c" stroke-width="4" stroke-linecap="round"/>
      <circle cx="4" cy="16" r="7" fill="#8a5e44"/>`),
    // Nube de radio (Bluetooth) entre celular y audífono.
    aire: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <path d="M-14 -30 l28 22 l-14 12 v-60 l14 12 l-28 22" fill="none" stroke="${o.color || "#2F6FED"}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 26)"/>
      <path d="M-36 -26 a44 44 0 0 0 0 52 M36 -26 a44 44 0 0 1 0 52" fill="none" stroke="${o.color || "#2F6FED"}" stroke-width="5" stroke-linecap="round" opacity=".55"/>`),
    // Conector USB-C (en el cable del mundo 2).
    usb: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <rect x="-26" y="-14" width="52" height="28" rx="12" fill="#262626"/><rect x="-14" y="-5" width="28" height="10" rx="5" fill="#9a9a94"/>
      <text x="0" y="34" text-anchor="middle" font-family="JetBrains Mono, monospace" font-weight="700" font-size="13" fill="${o.texto || "#737373"}">USB</text>`),
    // Archivo de música (nube + nota) como fuente.
    nube: (x, y, s = 1, o = {}) => g(x, y, s, o.rot, `
      <path d="M-58 22 a26 26 0 0 1 4 -52 a36 36 0 0 1 68 -6 a30 30 0 0 1 44 28 a30 30 0 0 1 -12 30 z" fill="${o.fondo || "#F4F4F1"}" stroke="${o.trazo || "#cfcfc8"}" stroke-width="3"/>
      <path d="M-4 -16 v24 a7 7 0 1 1 -5 -6.7 v-22 l20 -5 v20 a7 7 0 1 1 -5 -6.7 v-9 z" fill="#00875A"/>`),
  };
})();
