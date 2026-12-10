const { chromium } = require('playwright');
(async () => { const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1700, height: 2200 } }); const d = __dirname + '/'; require('fs').mkdirSync(d + 'tex', { recursive: true });
  await p.goto('file://' + d + 'tex.html'); await p.waitForTimeout(2500);
  await (await p.$('#p')).screenshot({ path: d + 'tex/pantalla.png' }); await (await p.$('#l')).screenshot({ path: d + 'tex/logo.png' }); await b.close(); })();
