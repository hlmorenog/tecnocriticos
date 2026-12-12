// Capa gráfica 16:9 con fondo transparente (Hype-ómetro en video).
// Uso: node cuadros-16x9.js archivo.html carpeta_salida [t1,t2,...]
//   Sin tiempos: todos los cuadros (30 cps, o los que diga la variable CPS) en carpeta_salida/c00000.png… y persona.json.
//   DESDE y HASTA (índices de cuadro) permiten repartir el trabajo entre varios procesos.
//   Con tiempos: solo esas muestras (carpeta_salida/mNN.png y persona.json).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [archivo, salida, muestras] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto('file://' + path.resolve(archivo)); await p.waitForTimeout(2500);
  const dur = await p.evaluate(() => window.DURACION);
  fs.mkdirSync(salida, { recursive: true });
  const CPS = Number(process.env.CPS || 30), N = Math.ceil(dur * CPS);
  const desde = Number(process.env.DESDE || 0), hasta = Math.min(N, Number(process.env.HASTA || N));
  const ts = muestras ? muestras.split(',').map(Number) : Array.from({ length: hasta - desde }, (_, i) => (desde + i) / CPS);
  const pers = [];
  for (const [i, t] of ts.entries()) {
    pers.push(await p.evaluate((t) => { window.render(t); return window.persona(t); }, t));
    await p.screenshot({ path: path.join(salida, muestras ? `m${String(i).padStart(2, '0')}.png` : `c${String(desde + i).padStart(5, '0')}.png`), omitBackground: true });
  }
  if (muestras || desde === 0) fs.writeFileSync(path.join(salida, 'persona.json'), JSON.stringify(pers));
  console.log('duración', dur, 'cuadros', ts.length, 'errores', err); await b.close();
})();
