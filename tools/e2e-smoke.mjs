/* =========================================================================
   CFIS — Smoke Test E2E (Playwright opcional)
   Uso: node tools/e2e-smoke.mjs [http://127.0.0.1:8765/]
   Instalação opcional: npm install --no-save playwright
   ========================================================================= */
const baseUrl = (process.argv[2] || 'http://127.0.0.1:8765/').replace(/\/?$/, '/');

async function main() {
  let playwright;
  try {
    playwright = await import('playwright');
  } catch (e) {
    console.log('Playwright não instalado (opcional). Rode: npm install --no-save playwright');
    process.exit(0);
  }

  const browser = await playwright.chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1280, height: 800 } });
  const errors = [];
  page.on('pageerror', (err) => errors.push(err.message));
  page.on('response', (res) => { if (res.status() >= 400) errors.push(`HTTP ${res.status()} ${res.url()}`); });

  // 1. index + lupa visível + dark mode
  await page.goto(baseUrl + 'index.html', { waitUntil: 'networkidle' });
  const icoBox = await page.locator('.topbar-btn-busca svg.busca-ico').boundingBox();
  if (!icoBox || icoBox.width < 12 || icoBox.height < 12) throw new Error('Ícone da lupa não está visível!');
  await page.click('#btn-tema-topo');
  const tema = await page.evaluate(() => document.documentElement.getAttribute('data-theme'));
  if (tema !== 'dark') throw new Error('Dark mode não ativou!');
  await page.click('#btn-tema-topo');

  // 2. Busca Ctrl+K
  await page.click('.topbar-btn-busca');
  await page.fill('#busca-global-input', 'pitch');
  const hitCount = await page.locator('#busca-global-lista .busca-item').count();
  if (hitCount < 1) throw new Error('Busca não encontrou pitch.html!');
  await page.keyboard.press('Escape');

  // 3. Novas páginas
  for (const pag of ['formulas.html', 'listas.html', 'simulado.html', 'pitch.html']) {
    await page.goto(baseUrl + pag, { waitUntil: 'networkidle' });
  }

  await browser.close();
  if (errors.length) {
    console.error('Erros E2E:', errors);
    process.exit(1);
  }
  console.log('E2E smoke test OK!');
}

main().catch((err) => { console.error(err); process.exit(1); });
