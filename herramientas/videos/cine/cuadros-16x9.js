// Capa gráfica 16:9 con fondo transparente (Hype-ómetro en video).
// Uso: node cuadros-16x9.js archivo.html carpeta_salida [t1,t2,...]
//   Sin tiempos: todos los cuadros a 30 cps en carpeta_salida/c00000.png… y persona.json (posición del director por cuadro).
//   Con tiempos: solo esas muestras (carpeta_salida/mNN.png y persona.json).
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [archivo, salida, muestras] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1920, height: 1080 } });
  const err = []; p.on('pageerror', (e) => err.push(e.message));
  await p.goto('file://' + path.resolve(archivo)); await p.waitForTimeout(2500);
  const dur = await p.evaluate(() => window.DURACION);
  fs.mkdirSync(salida, { recursive: true });
  const ts = muestras ? muestras.split(',').map(Number) : Array.from({ length: Math.ceil(dur * 30) }, (_, i) => i / 30);
  const pers = [];
  for (const [i, t] of ts.entries()) {
    pers.push(await p.evaluate((t) => { window.render(t); return window.persona(t); }, t));
    await p.screenshot({ path: path.join(salida, muestras ? `m${String(i).padStart(2, '0')}.png` : `c${String(i).padStart(5, '0')}.png`), omitBackground: true });
  }
  fs.writeFileSync(path.join(salida, 'persona.json'), JSON.stringify(pers));
  console.log('duración', dur, 'cuadros', ts.length, 'errores', err); await b.close();
})();
