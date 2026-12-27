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

  // 1. index + lupa visível + dark mode + temaCanvas()
  await page.goto(baseUrl + 'index.html', { waitUntil: 'networkidle' });
  const icoBox = await page.locator('.topbar-btn-busca svg.busca-ico').boundingBox();
  if (!icoBox || icoBox.width < 12 || icoBox.height < 12) throw new Error('Ícone da lupa não está visível!');
  await page.click('#btn-tema-topo');
  const darkOk = await page.evaluate(() => {
    const t = document.documentElement.getAttribute('data-theme');
    const c = window.CFIS && window.CFIS.temaCanvas && window.CFIS.temaCanvas();
    return t === 'dark' && c && c.dark === true;
  });
  if (!darkOk) throw new Error('Dark mode / CFIS.temaCanvas() não ativou!');
  await page.click('#btn-tema-topo');

  // 2. Gaveta lateral + Professor unlock + itens esperados
  await page.click('#btn-abrir-indice');
  await page.click('#gaveta-professor-summary');
  await page.fill('#input-senha-prof', 'cfis');
  await page.click('#btn-confirmar-senha');
  const hasForms = await page.locator('#gaveta-professor #btn-gaveta-nova-turma').count();
  if (hasForms < 1) throw new Error('Forms & Votação Rápida não está dentro da gaveta Professor!');
  await page.click('#btn-fechar-indice');

  // 3. Busca Ctrl+K
  await page.click('.topbar-btn-busca');
  await page.fill('#busca-global-input', 'pitch');
  const hitCount = await page.locator('#busca-global-lista .busca-item').count();
  if (hitCount < 1) throw new Error('Busca não encontrou pitch.html!');
  await page.keyboard.press('Escape');

  // 4. Pitch em modo slides (mesma lógica de Conceito & Síntese)
  await page.goto(baseUrl + 'pitch.html', { waitUntil: 'networkidle' });
  await page.click('#btn-projetor');
  const slideBarVis = await page.locator('#cfis-slide-bar').isVisible();
  if (!slideBarVis) throw new Error('Pitch não ativou barra de slides no Modo Projetor!');
  await page.click('#cfis-slide-next');
  const indTxt = await page.locator('#cfis-slide-indicador').textContent();
  if (!indTxt || !indTxt.includes('2 /')) throw new Error(`Slide do Pitch não avançou: ${indTxt}`);
  await page.click('#cfis-slide-exit');

  // 5. Simulado + auto-salvamento + páginas principais
  await page.goto(baseUrl + 'simulado.html', { waitUntil: 'networkidle' });
  await page.click('#btn-simq-iniciar');
  await page.waitForSelector('#simq-raciocinio-txt');
  await page.fill('#simq-raciocinio-txt', 'Teste de auto-salvamento');
  await page.waitForTimeout(500);
  await page.goto(baseUrl + 'simulado.html', { waitUntil: 'networkidle' });
  const retomar = await page.locator('#btn-simq-continuar').count();
  if (retomar < 1) throw new Error('Auto-salvamento do Simulado não ofereceu Continuar!');
  await page.click('#btn-simq-descartar');

  for (const pag of ['formulas.html', 'listas.html', 'como-usar.html', 'lab-dados.html']) {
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
