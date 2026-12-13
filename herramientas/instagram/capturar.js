// Convierte las láminas HTML en imágenes con Playwright. Uso: node capturar.js trabajos.json
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const trabajos = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
  const b = await chromium.launch();
  for (const t of trabajos) {
    const pg = await b.newPage({ viewport: { width: t.w, height: t.h }, deviceScaleFactor: 1 });
    await pg.goto('file://' + t.html, { waitUntil: 'networkidle' });
    await pg.evaluate(() => document.fonts.ready);
    const desborde = await pg.evaluate(() => { const l = document.querySelector('.lam'); return !!l && (l.scrollHeight > l.clientHeight + 1 || l.scrollWidth > l.clientWidth + 1); });
    if (desborde) console.warn('OJO, el contenido se sale de la lámina:', t.jpg || t.png);
    if (t.jpg) await pg.screenshot({ path: t.jpg, type: 'jpeg', quality: 92 });
    else await pg.screenshot({ path: t.png, type: 'png' });
    await pg.close();
  }
  await b.close();
})();
