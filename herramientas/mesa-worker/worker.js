/* La Mesa — contador público de votos de Tecnocríticos.
   Corre en Cloudflare Workers (tecnocriticos.workers.dev) con un Durable Object por debate,
   que suma los votos de forma atómica. No guarda IP: solo un hash con sal para limitar abusos.

   GET  /mesa/<debate>                  -> { debate, abierto, cierra, votos: [[sí, no, tal vez], ...] }
   POST /mesa/<debate>  {p: 0, o: 0-2}   -> lo mismo, con el voto ya sumado

   Cada semana se agrega el debate nuevo en DEBATES y se vuelve a desplegar (desplegar.py). */

const DEBATES = {
  "2026-s49": { preguntas: 1, cierra: "2026-12-07T04:59:59Z" }, // domingo 6 de diciembre, 11:59 p. m. (Colombia)
  "2026-s50": { preguntas: 1, cierra: "2026-12-14T04:59:59Z" }, // domingo 13 de diciembre, 11:59 p. m. (Colombia)
  "2026-s51": { preguntas: 1, cierra: "2026-12-21T04:59:59Z" }, // domingo 20 de diciembre, 11:59 p. m. (Colombia)
  "2026-s52": { preguntas: 1, cierra: "2026-12-28T04:59:59Z" }, // domingo 27 de diciembre, 11:59 p. m. (Colombia)
};
const ORIGENES = ["https://tecnocriticos.com", "https://www.tecnocriticos.com", "https://hlmorenog.github.io"];
const OPCIONES = 3;            // sí, no, tal vez
const MAX_POR_CONEXION = 8;    // votos por pregunta desde una misma conexión (redes de oficina, universidad o datos móviles comparten IP)

function cors(origen) {
  const ok = ORIGENES.includes(origen) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origen || "");
  return {
    "Access-Control-Allow-Origin": ok ? origen : ORIGENES[0],
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  };
}
const json = (datos, estado, h) =>
  new Response(JSON.stringify(datos), { status: estado, headers: { ...h, "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store" } });

export default {
  async fetch(req, env) {
    const h = cors(req.headers.get("Origin"));
    if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: h });
    const m = new URL(req.url).pathname.match(/^\/mesa\/([a-z0-9-]{1,20})$/);
    if (!m || !DEBATES[m[1]]) return json({ error: "debate no encontrado" }, 404, h);
    if (req.method !== "GET" && req.method !== "POST") return json({ error: "método no permitido" }, 405, h);
    const id = m[1], conf = DEBATES[id];
    const abierto = Date.now() < Date.parse(conf.cierra);
    let voto = null;
    if (req.method === "POST") {
      if (!abierto) return json({ error: "el debate ya cerró" }, 403, h);
      let cuerpo = {};
      try { cuerpo = await req.json(); } catch (e) {}
      const p = Number(cuerpo.p), o = Number(cuerpo.o);
      if (!Number.isInteger(p) || !Number.isInteger(o) || p < 0 || p >= conf.preguntas || o < 0 || o >= OPCIONES)
        return json({ error: "voto inválido" }, 400, h);
      const ip = req.headers.get("CF-Connecting-IP") || "";
      const bytes = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(id + "|" + ip + "|" + env.SAL));
      const huella = [...new Uint8Array(bytes)].slice(0, 12).map((b) => b.toString(16).padStart(2, "0")).join("");
      voto = { p, o, huella };
    }
    const stub = env.MESA.get(env.MESA.idFromName(id));
    const r = await stub.fetch("https://mesa/", { method: "POST", body: JSON.stringify({ preguntas: conf.preguntas, voto }) });
    const datos = await r.json();
    return json({ debate: id, abierto, cierra: conf.cierra, ...datos }, datos.error ? 429 : 200, h);
  },
};

export class Mesa {
  constructor(state) { this.st = state.storage; }
  async fetch(req) {
    const { preguntas, voto } = await req.json();
    let votos = ((await this.st.get("votos")) || []).slice(0, preguntas);
    for (let i = 0; i < preguntas; i++) votos[i] = votos[i] || Array(OPCIONES).fill(0);
    if (voto) {
      const k = `c:${voto.p}:${voto.huella}`;
      const n = (await this.st.get(k)) || 0;
      if (n >= MAX_POR_CONEXION) return Response.json({ votos, error: "límite de votos desde esta conexión" });
      votos[voto.p][voto.o] += 1;
      await this.st.put({ votos, [k]: n + 1 });
    }
    return Response.json({ votos });
  }
}
