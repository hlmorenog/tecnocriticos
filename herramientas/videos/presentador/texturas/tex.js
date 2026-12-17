const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 4100, height: 2200 } }); const d = __dirname + '/'; require('fs').mkdirSync(d + 'tex', { recursive: true });
  await p.goto('file://' + d + 'tex.html'); await p.waitForTimeout(2500);
  await (await p.$('#p')).screenshot({ path: d + 'tex/pantalla.png' }); await (await p.$('#l')).screenshot({ path: d + 'tex/logo.png' });
  for (const g of ['g1', 'g2', 'g3', 'g4', 'g5']) await (await p.$('#' + g)).screenshot({ path: d + 'tex/' + g + '.png' });  // pantallas del set de noticias
  // El logo oficial (logo.svg, palabra en blanco) en 8320 × 1400 px y fondo transparente, para el tablero del set.
  const svg = require('fs').readFileSync(d + '../../../../logo.svg', 'utf8').replace('fill="#111111"', 'fill="#ffffff"').replace('<svg ', '<svg width="8320" height="1400" ');
  await p.setViewportSize({ width: 8320, height: 1400 }); await p.setContent('<html><head><link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@900&display=swap" rel="stylesheet"><style>body{margin:0}</style></head><body>' + svg + '</body></html>');
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(1500); await p.screenshot({ path: d + 'tex/logo_oficial.png', omitBackground: true }); await b.close(); })();
