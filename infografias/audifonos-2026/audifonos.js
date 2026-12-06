/* Ilustraciones propias de Tecnocríticos: los 5 tipos de audífonos sobre una cabeza de perfil (mira a la derecha).
   Sin marcas. Se usan en la infografía y en el video. window.AUD.svg(tipo, {ondas, canal, fondo}) devuelve el <svg>. */
(() => {
  const TIPOS = {
    over: { n: "Over-ear", es: "Circumaurales", c: "#2F6FED" },
    on: { n: "On-ear", es: "Supraaurales", c: "#8E44AD" },
    in: { n: "In-ear", es: "Intraauriculares", c: "#00875A" },
    boton: { n: "De botón", es: "Earbuds", c: "#E67E22" },
    osea: { n: "Conducción ósea", es: "Bone conduction", c: "#13A3A3" },
  };
  const ORDEN = ["over", "on", "in", "boton", "osea"];

  // Cabeza de perfil, oreja y canal auditivo (la oreja está en 112,120).
  const cabeza = (fondo) => `
    <path d="M70 214 C58 188 46 170 44 138 C40 84 74 40 128 36 C176 32 210 66 212 110 C213 124 220 132 226 142 C229 147 226 151 220 152 L214 153
      C216 162 214 170 208 174 C212 180 210 188 202 190 C200 200 194 206 182 205 C172 204 164 206 160 214 Z" fill="${fondo}" />
    <path d="M100 96 C92 96 88 108 89 122 C90 140 98 152 110 152 C118 152 120 144 116 138 C112 132 120 128 124 120 C130 108 124 94 112 94 Z"
      fill="#E3DED6" stroke="#C9C2B7" stroke-width="2.2" />
    <path d="M104 106 C99 110 99 126 104 134" fill="none" stroke="#C9C2B7" stroke-width="2.2" stroke-linecap="round"/>
    <ellipse cx="114" cy="121" rx="4.2" ry="5.4" fill="#5b544b" />`;

  // Canal auditivo en corte: del orificio (114,121) hacia adentro (a la izquierda) hasta el oído interno.
  const canal = (c) => `<g class="aud-canal">
    <path d="M114 121 C130 121 140 123 150 126" fill="none" stroke="#B9B1A5" stroke-width="7" stroke-linecap="round" opacity=".55"/>
    <path d="M150 126 C156 122 160 116 158 110" fill="none" stroke="${c || "#B9B1A5"}" stroke-width="2.4" stroke-dasharray="3 3" opacity=".8"/></g>`;

  const banda = (c) => `<path d="M106 70 C100 50 106 37 122 32 C132 29 142 30 150 33" fill="none" stroke="#2b2b2b" stroke-width="9" stroke-linecap="round"/>
    <path d="M106 70 C100 50 106 37 122 32 C132 29 142 30 150 33" fill="none" stroke="${c}" stroke-width="3" stroke-linecap="round" opacity=".9"/>`;

  const PIEZA = {
    over: (c) => `${banda(c)}
      <rect x="66" y="66" width="86" height="108" rx="40" fill="#2b2b2b"/>
      <rect x="72" y="72" width="74" height="96" rx="34" fill="${c}"/>
      <rect x="84" y="86" width="50" height="68" rx="24" fill="#1d1d1d" opacity=".25"/>`,
    on: (c) => `${banda(c)}
      <ellipse cx="108" cy="122" rx="30" ry="33" fill="#2b2b2b"/>
      <ellipse cx="108" cy="122" rx="24" ry="27" fill="${c}"/>
      <ellipse cx="108" cy="122" rx="12" ry="14" fill="#1d1d1d" opacity=".25"/>`,
    in: (c) => `<path d="M114 121 L124 121" stroke="#9a9a9a" stroke-width="7" stroke-linecap="round"/>
      <ellipse cx="126" cy="121" rx="6" ry="5" fill="#d8d8d8"/>
      <rect x="92" y="108" width="24" height="26" rx="11" fill="${c}"/>
      <circle cx="102" cy="121" r="5" fill="#fff" opacity=".35"/>`,
    boton: (c) => `<circle cx="110" cy="120" r="15" fill="#2b2b2b"/><circle cx="110" cy="120" r="12" fill="${c}"/>
      <circle cx="113" cy="121" r="5" fill="#1d1d1d" opacity=".35"/>
      <path d="M106 134 C104 160 108 190 116 216" fill="none" stroke="#2b2b2b" stroke-width="3"/>`,
    osea: (c) => `<path d="M150 116 C150 78 120 70 96 78 C70 86 62 112 66 150" fill="none" stroke="#2b2b2b" stroke-width="7" stroke-linecap="round"/>
      <path d="M150 116 C150 78 120 70 96 78 C70 86 62 112 66 150" fill="none" stroke="${c}" stroke-width="2.5" stroke-linecap="round"/>
      <rect x="142" y="108" width="18" height="26" rx="8" fill="${c}"/>
      <rect x="146" y="112" width="10" height="18" rx="5" fill="#fff" opacity=".3"/>`,
  };

  const ONDAS = {
    over: (c) => `<g class="aud-ondas" stroke="${c}" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M128 112 q6 9 0 18"/><path d="M134 106 q10 15 0 30"/></g>`,
    on: (c) => ONDAS.over(c),
    in: (c) => `<g class="aud-ondas" stroke="${c}" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M134 115 q5 6 0 12"/><path d="M140 111 q8 10 0 20"/></g>`,
    boton: (c) => `<g class="aud-ondas" stroke="${c}" fill="none" stroke-width="2.4" stroke-linecap="round">
      <path d="M124 114 q5 7 0 14"/><path d="M130 109 q9 12 0 24"/></g>`,
    osea: (c) => `<g class="aud-ondas" stroke="${c}" fill="none" stroke-width="2.2" stroke-linecap="round">
      <path d="M152 140 q8 6 2 14"/><path d="M146 146 q10 10 0 20"/><path d="M162 126 q-4 -10 -14 -12" /></g>`,
  };

  const svg = (tipo, o = {}) => {
    const t = TIPOS[tipo], c = t.c;
    return `<svg viewBox="0 0 240 240" role="img" aria-label="${t.n}: ilustración" class="aud-svg aud-svg--${tipo}">
      ${o.fondoCirculo ? `<circle cx="120" cy="120" r="116" fill="${o.fondoCirculo}"/>` : ""}
      ${cabeza(o.fondo || "#EFEDE7")}
      ${o.canal ? canal(tipo === "in" ? c : "") : ""}
      ${PIEZA[tipo](c)}
      ${o.ondas !== false ? ONDAS[tipo](c) : ""}
    </svg>`;
  };

  window.AUD = { TIPOS, ORDEN, svg };
})();
