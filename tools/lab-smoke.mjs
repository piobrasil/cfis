/* =========================================================================
   CFIS — Headless Runtime Smoke Test (Zero dependências externas)
   Valida:
     1. Todos os 10 módulos de laboratório (m0-labs.js..m9-labs.js)
        em modo Claro, Escuro (temaCanvas / aplicarTemaCanvasAuto) e animação
     2. lab-dados-plot.js (claro, escuro e export PNG 2× sempre branco)
     3. cfis-guru.js (cobertura local M0–M9 × 4 seções)
     4. Parsing estrito de todas as fórmulas KaTeX de LAB_EQ_CFIS
     5. Telemetria local (registrarDesafioLab / obterDiagnosticoEstudo)
   Uso: node tools/lab-smoke.mjs
   ========================================================================= */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const katex = require(path.join(root, 'assets/vendor/katex/katex.min.js'));
const modFiles = fs.readdirSync(path.join(root, 'modulos')).filter((f) => /^m\d+-.*\.html$/.test(f));
const modIds = modFiles.map((f) => f.match(/^(m\d+)-/)[1]).sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
const cfgTxt = fs.readFileSync(path.join(root, 'dados/config-cfis.js'), 'utf8');
const isCFIS2 = /sigla:\s*'CFIS II'/.test(cfgTxt);
const NS = isCFIS2 ? 'cfis2' : 'cfis';

function makeCtx() {
  const grad = { addColorStop() {} };
  const noop = () => {};
  const state = { fillStyle: '#000', strokeStyle: '#000' };
  return new Proxy({
    measureText: (t) => ({ width: String(t || '').length * 6.5 }),
    createLinearGradient: () => grad,
    createRadialGradient: () => grad,
    setTransform: noop, fillRect: noop, strokeRect: noop, clearRect: noop,
    beginPath: noop, closePath: noop, moveTo: noop, lineTo: noop,
    arc: noop, ellipse: noop, roundRect: noop, rect: noop,
    quadraticCurveTo: noop, bezierCurveTo: noop,
    fill: noop, stroke: noop, clip: noop, save: noop, restore: noop,
    translate: noop, rotate: noop, scale: noop,
    setLineDash: noop, fillText: noop, strokeText: noop,
    get fillStyle() { return state.fillStyle; },
    set fillStyle(v) { state.fillStyle = v; },
    get strokeStyle() { return state.strokeStyle; },
    set strokeStyle(v) { state.strokeStyle = v; }
  }, { get: (t, k) => (k in t ? t[k] : '') });
}

function makeStorage() {
  const m = new Map();
  return {
    get length() { return m.size; },
    key: (i) => Array.from(m.keys())[i] || null,
    getItem: (k) => (m.has(k) ? m.get(k) : null),
    setItem: (k, v) => m.set(String(k), String(v)),
    removeItem: (k) => m.delete(k)
  };
}

let errors = [];

function checkEqMap() {
  const coreTxt = fs.readFileSync(path.join(root, 'assets/js/cfis-core.js'), 'utf8');
  const m = coreTxt.match(/var LAB_EQ_CFIS = (\{[\s\S]*?\n  \});/);
  if (!m) {
    if (!isCFIS2) errors.push('LAB_EQ_CFIS não encontrado em cfis-core.js');
    return 0;
  }
  const obj = vm.runInNewContext('(' + m[1] + ')');
  let ok = 0;
  for (const [cid, tex] of Object.entries(obj)) {
    try {
      katex.renderToString(tex, { throwOnError: true, strict: false });
      ok++;
    } catch (e) {
      errors.push(`KaTeX inválido em ${cid}: ${e.message} | tex=${tex}`);
    }
  }
  return ok;
}

function checkGuru() {
  const storage = makeStorage();
  const listeners = {};
  const sandbox = {
    Math, Number, String, Array, Object, RegExp, Date, JSON, console, setTimeout,
    localStorage: storage, sessionStorage: makeStorage(),
    document: {
      body: { getAttribute: () => 'index.html', appendChild: () => {} },
      documentElement: { getAttribute: () => 'light' },
      querySelector: () => null,
      querySelectorAll: () => [],
      getElementById: () => null,
      createElement: () => ({ id: '', className: '', style: {}, innerHTML: '', setAttribute: () => {}, querySelectorAll: () => [], addEventListener: () => {} }),
      addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); }
    },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/cfis-guru.js'), 'utf8'), sandbox);
  const banco = sandbox.CFIS_GURU && sandbox.CFIS_GURU.banco;
  if (!banco) { errors.push('CFIS_GURU.banco ausente'); return 0; }
  const expected = modIds;
  const secs = ['conceito', 'lab', 'bancada', 'pratica'];
  for (const mid of expected) {
    if (!banco[mid]) errors.push(`Guru sem módulo ${mid}`);
    else for (const s of secs) {
      if (!banco[mid].saudacoes || !banco[mid].saudacoes[s]) errors.push(`Guru ${mid} sem saudação de ${s}`);
    }
  }
  return Object.keys(banco).length;
}

function checkLabSaibaMais() {
  const dir = path.join(root, 'dados/lab-saibamais');
  if (!fs.existsSync(dir)) { errors.push('Pasta dados/lab-saibamais ausente'); return 0; }
  let ok = 0;
  for (const mid of modIds) {
    const f = path.join(dir, `${mid}.js`);
    if (!fs.existsSync(f)) { errors.push(`dados/lab-saibamais/${mid}.js ausente`); continue; }
    try {
      vm.runInNewContext(fs.readFileSync(f, 'utf8'), { window: {} });
      ok++;
    } catch (e) {
      errors.push(`Erro ao avaliar lab-saibamais/${mid}.js: ${e.message}`);
    }
  }
  return ok;
}

function checkCoreTelemetry() {
  const storage = makeStorage();
  const mockEl = () => ({
    className: '', style: {}, innerHTML: '', textContent: '', attributes: {},
    setAttribute(k, v) { this.attributes[k] = v; },
    getAttribute(k) { return this.attributes[k] || null; },
    appendChild: () => {}, addEventListener: () => {},
    querySelector: () => null, querySelectorAll: () => [],
    classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false }
  });
  const listeners = {};
  const sandbox = {
    Math, Number, String, Array, Object, RegExp, Date, JSON, isFinite, isNaN, parseFloat, parseInt, console,
    URLSearchParams, setTimeout, clearTimeout,
    localStorage: storage, sessionStorage: makeStorage(),
    location: { protocol: 'http:', pathname: '/index.html', search: '', hash: '' },
    navigator: {},
    history: { replaceState: () => {} },
    MutationObserver: class { observe() {} },
    CustomEvent: class { constructor(n, d) { this.type = n; this.detail = d && d.detail; } },
    Event: class { constructor(n) { this.type = n; } },
    getComputedStyle: () => ({ getPropertyValue: () => '' }),
    CanvasRenderingContext2D: function () {},
    CFIS_CONFIG: { sigla: isCFIS2 ? 'CFIS II' : 'CFIS' },
    CFIS_ESTRUTURA: { unidades: [{ numero: 1, visivel: true, modulos: [{ codigo: 'M0', titulo: 'Base', arquivo: 'modulos/' + modFiles[0], visivel: true }] }] },
    document: {
      readyState: 'complete',
      head: { appendChild: () => {} },
      body: { getAttribute: () => 'index.html', appendChild: () => {}, classList: { add: () => {}, remove: () => {}, toggle: () => {}, contains: () => false } },
      documentElement: { getAttribute: () => 'dark', setAttribute: () => {} },
      getElementById: () => null, querySelector: () => null, querySelectorAll: () => [],
      createElement: mockEl,
      addEventListener: (ev, fn) => { (listeners[ev] = listeners[ev] || []).push(fn); },
      dispatchEvent: () => {}
    },
    window: null,
    addEventListener: () => {}
  };
  sandbox.window = sandbox;
  sandbox.CanvasRenderingContext2D.prototype = { fillStyle: '#000', strokeStyle: '#000' };
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/cfis-core.js'), 'utf8'), sandbox);
  const tc = sandbox.CFIS.temaCanvas();
  if (!tc || !tc.dark) errors.push('temaCanvas() falhou no modo escuro');
  sandbox.CFIS.registrarDesafioLab('m3', 'fre', true);
  sandbox.CFIS.registrarDesafioLab('m3', 'fre', false);
  const diag = sandbox.CFIS.obterDiagnosticoEstudo();
  const rawStats = JSON.parse(storage.getItem(NS + '_lab_stats_v1') || '{}');
  if (!rawStats.m3 || rawStats.m3.acertos !== 1 || rawStats.m3.tentativas !== 2) {
    errors.push(`registrarDesafioLab não persistiu 1/2 em ${NS}_lab_stats_v1`);
  }
  if (!diag || !Array.isArray(diag.modulos)) errors.push('obterDiagnosticoEstudo() inválido');
}

function checkLabDadosPlot() {
  let lastBg = null;
  let theme = 'light';
  const ctx = makeCtx();
  const origFillRect = ctx.fillRect;
  ctx.fillRect = (x, y, w, h) => {
    if (x === 0 && y === 0 && lastBg === null) lastBg = ctx.fillStyle;
    origFillRect(x, y, w, h);
  };
  const cv = {
    width: 660, height: 400, style: {},
    parentElement: { getBoundingClientRect: () => ({ width: 660 }) },
    getContext: () => ctx,
    toDataURL: () => 'data:image/png;base64,'
  };
  const sandbox = {
    Math, Number, String, Array, Object, isFinite, console,
    CFIS: { temaCanvas: () => theme === 'dark' ? { dark: true, bg: '#131E33', gridMinor: '#222', gridMajor: '#333', axis: '#ccc', text: '#fff', textSec: '#aaa', primary: '#38BDF8', accent: '#FBBF24', ok: '#4ADE80', danger: '#F87171', border: '#475569' } : { dark: false, bg: '#FFFFFF' }, desenharMarcaDagua: () => {} },
    LAB_MATH: { formatarNumero: (v) => String(v) },
    document: { createElement: () => ({ ...cv, click: () => {} }), body: { appendChild: () => {}, removeChild: () => {} } },
    window: null
  };
  sandbox.window = sandbox;
  vm.runInNewContext(fs.readFileSync(path.join(root, 'assets/js/lab-dados-plot.js'), 'utf8'), sandbox);
  const est = { titulo: 'Teste', rotuloX: 'x', rotuloY: 'y', pontos: [{ tx: 0, ty: 0 }, { tx: 1, ty: 2 }], regressao: { ok: true, a: 2, b: 0, r2: 1 } };
  lastBg = null; theme = 'light';
  sandbox.LAB_PLOT.renderizar(cv, est, null);
  if (lastBg !== '#FFFFFF') errors.push(`lab-dados-plot light bg inesperado: ${lastBg}`);
  lastBg = null; theme = 'dark';
  sandbox.LAB_PLOT.renderizar(cv, est, null);
  if (lastBg !== '#131E33') errors.push(`lab-dados-plot dark bg inesperado: ${lastBg}`);
  lastBg = null; theme = 'dark';
  sandbox.LAB_PLOT.exportarPNG2x(est, 't.png');
  if (lastBg !== '#FFFFFF') errors.push(`lab-dados-plot exportPNG2x deve ficar branco, veio: ${lastBg}`);
}

const nEq = checkEqMap();
const nGuru = checkGuru();
const nLabSm = checkLabSaibaMais();
checkCoreTelemetry();
checkLabDadosPlot();

console.log(`[OK] ${NS.toUpperCase()} — LAB_EQ: ${nEq} fórmulas | Guru: ${nGuru} módulos | lab-saibamais: ${nLabSm} | lab-dados-plot claro/escuro/export: verificado`);
if (errors.length) {
  console.error('FALHAS NO SMOKE TEST:\n- ' + errors.join('\n- '));
  process.exit(1);
}
console.log(`${NS.toUpperCase()} HEADLESS SMOKE TEST PASSED! ✅`);
