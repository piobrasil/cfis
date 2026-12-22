/* =========================================================================
   CFIS — Módulo M4 • Laboratório Interativo (3 Bancadas Virtuais)
   1. Secante → Tangente (Δt → 0 sobre s(t) = t²)
   2. Polinômio Cinemático Interativo (s, v = ds/dt, a = dv/dt)
   3. Otimizador Energético ODS 7 (C(v) = α/v + β·v² → mínimo onde dC/dv = 0)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'tangente';
  var state = {
    tan:  { t0: 2.0, dt: 2.0 },
    poli: { c1: 6, c2: -3, c3: 0.4 },
    otm:  { v: 60 }
  };

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 2)); }
  function wm(ctx, w, h) {
    if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') window.CFIS.desenharMarcaDagua(ctx, w, h);
  }
  function setupCanvas(id, lw, lh) {
    var c = byId(id); if (!c) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = lw * dpr; c.height = lh * dpr;
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, lw, lh);
    return { ctx: ctx, w: lw, h: lh };
  }

  /* 1. SECANTE → TANGENTE */
  function drawTan() {
    var sc = setupCanvas('canvas-m4-tan', 740, 340); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var t0 = state.tan.t0, dt = state.tan.dt;
    function f(t) { return 0.5 * t * t; }
    function df(t) { return t; }

    var gx = 64, gy = 54, gw = 610, gh = 228;
    ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = 'rgba(0,82,107,0.10)'; ctx.lineWidth = 1;
    for (var tk = 0; tk <= 6; tk++) {
      var xx = gx + (tk / 6) * gw; ctx.beginPath(); ctx.moveTo(xx, gy); ctx.lineTo(xx, gy + gh); ctx.stroke();
    }
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6; ctx.strokeRect(gx, gy, gw, gh);

    function mT(tv) { return gx + (tv / 6) * gw; }
    function mS(sv) { return gy + gh - (sv / 20) * gh; }

    // Curva s(t) = 0.5 t²
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.8;
    ctx.beginPath();
    for (var i = 0; i <= 80; i++) {
      var tt = (i / 80) * 6;
      if (i === 0) ctx.moveTo(mT(tt), mS(f(tt))); else ctx.lineTo(mT(tt), mS(f(tt)));
    }
    ctx.stroke();

    // Reta tangente exata em t0 (verde)
    var vInst = df(t0);
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
    ctx.beginPath();
    ctx.moveTo(mT(Math.max(0, t0 - 2)), mS(f(t0) + vInst * (Math.max(0, t0 - 2) - t0)));
    ctx.lineTo(mT(Math.min(6, t0 + 2)), mS(f(t0) + vInst * (Math.min(6, t0 + 2) - t0)));
    ctx.stroke(); ctx.setLineDash([]);

    // Reta secante entre t0 e t0+dt (âmbar)
    var t1 = Math.min(6, t0 + dt);
    var vSec = dt > 0.01 ? (f(t1) - f(t0)) / (t1 - t0) : vInst;
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(mT(t0), mS(f(t0))); ctx.lineTo(mT(t1), mS(f(t1))); ctx.stroke();

    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(mT(t0), mS(f(t0)), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(t1), mS(f(t1)), 5.5, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#00526B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('s(t) = 0,5·t² — À medida que Δt → 0, a secante (âmbar) tende à tangente (verde)', gx, 30);

    byId('val-tan-t0').textContent = fmt(t0, 1) + ' s';
    byId('val-tan-dt').textContent = fmt(dt, 2) + ' s';
    byId('tel-tan-sec').textContent = fmt(vSec, 2) + ' m/s';
    byId('tel-tan-inst').textContent = fmt(vInst, 2) + ' m/s';
    byId('tel-tan-err').textContent = fmt(Math.abs(vSec - vInst), 2) + ' m/s';
    wm(ctx, w, h);
  }

  /* 2. POLINÔMIO CINEMÁTICO (s, v, a) */
  function drawPoli() {
    var sc = setupCanvas('canvas-m4-poli', 740, 380); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var c1 = state.poli.c1, c2 = state.poli.c2, c3 = state.poli.c3;
    function s(t) { return c1 * t + c2 * t * t + c3 * t * t * t; }
    function v(t) { return c1 + 2 * c2 * t + 3 * c3 * t * t; }
    function a(t) { return 2 * c2 + 6 * c3 * t; }

    var tmax = 8;
    var gY = 66, gH = 250, gW = 200, gap = 24, gXs = [48, 48 + gW + gap, 48 + (gW + gap) * 2];

    function plot(gx, title, fn, color) {
      var minY = Infinity, maxY = -Infinity;
      for (var i = 0; i <= 60; i++) {
        var val = fn((i / 60) * tmax);
        if (val < minY) minY = val; if (val > maxY) maxY = val;
      }
      if (maxY - minY < 1) { maxY += 1; minY -= 1; }
      var pad = (maxY - minY) * 0.1; minY -= pad; maxY += pad;
      ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gY, gW, gH);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.4; ctx.strokeRect(gx, gY, gW, gH);
      if (minY < 0 && maxY > 0) {
        var y0 = gY + gH - ((0 - minY) / (maxY - minY)) * gH;
        ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.1; ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx + gW, y0); ctx.stroke();
      }
      ctx.strokeStyle = color; ctx.lineWidth = 2.6; ctx.beginPath();
      for (var k = 0; k <= 60; k++) {
        var tt = (k / 60) * tmax;
        var px = gx + (tt / tmax) * gW;
        var py = gY + gH - ((fn(tt) - minY) / (maxY - minY)) * gH;
        if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.fillStyle = color; ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText(title, gx, gY - 10);
    }

    plot(gXs[0], 's(t) (m)', s, '#00526B');
    plot(gXs[1], 'v(t) = ds/dt (m/s)', v, '#D97706');
    plot(gXs[2], 'a(t) = dv/dt (m/s²)', a, '#15803D');

    ctx.fillStyle = '#00526B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('s(t) = ' + fmt(c1, 1) + 't + (' + fmt(c2, 1) + ')t² + (' + fmt(c3, 1) + ')t³  →  Derivadas sucessivas', 48, 28);

    byId('val-poli-c1').textContent = fmt(c1, 1);
    byId('val-poli-c2').textContent = fmt(c2, 1);
    byId('val-poli-c3').textContent = fmt(c3, 1);
    wm(ctx, w, h);
  }

  /* 3. OTIMIZADOR ENERGÉTICO (ODS 7) */
  function drawOtm() {
    var sc = setupCanvas('canvas-m4-otm', 740, 340); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    // Custo/consumo por km: C(v) = 1600/v + 0.002 * v² (mínimo em v* = (1600/0.004)^(1/3) ≈ 73.7 km/h)
    function C(v) { return 1600 / v + 0.002 * v * v; }
    var vOpt = Math.pow(1600 / 0.004, 1 / 3);
    var vCur = state.otm.v;

    var gx = 64, gy = 54, gw = 610, gh = 228;
    ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6; ctx.strokeRect(gx, gy, gw, gh);
    function mV(vv) { return gx + ((vv - 20) / 120) * gw; }
    function mC(cc) { return gy + gh - ((cc - 25) / 65) * gh; }

    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3; ctx.beginPath();
    for (var i = 0; i <= 80; i++) {
      var vv = 20 + (i / 80) * 120;
      if (i === 0) ctx.moveTo(mV(vv), mC(C(vv))); else ctx.lineTo(mV(vv), mC(C(vv)));
    }
    ctx.stroke();

    // Ponto ótimo (dC/dv = 0)
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mV(vOpt), mC(C(vOpt)), 7, 0, Math.PI * 2); ctx.fill();
    ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Mínimo: v* ≈ ' + fmt(vOpt, 1) + ' km/h', mV(vOpt), mC(C(vOpt)) - 14);

    // Ponto atual
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mV(vCur), mC(C(vCur)), 7, 0, Math.PI * 2); ctx.fill();

    ctx.fillStyle = '#00526B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('ODS 7 • CONSUMO ENERGÉTICO C(v) = 1600/v + 0,002·v² (mínimo onde dC/dv = 0)', gx, 30);

    var dC = -1600 / (vCur * vCur) + 0.004 * vCur;
    byId('val-otm-v').textContent = vCur + ' km/h';
    byId('tel-otm-c').textContent = fmt(C(vCur), 2) + ' Wh/km';
    byId('tel-otm-dc').textContent = fmt(dC, 3);
    byId('tel-otm-opt').textContent = fmt(vOpt, 1) + ' km/h';
    wm(ctx, w, h);
  }

  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? 'grid' : 'none'; });
    if (id === 'tangente') drawTan();
    else if (id === 'poli') drawPoli();
    else drawOtm();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!byId('canvas-m4-tan')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });
    byId('tan-t0').addEventListener('input', function () { state.tan.t0 = +this.value; drawTan(); });
    byId('tan-dt').addEventListener('input', function () { state.tan.dt = +this.value; drawTan(); });
    byId('poli-c1').addEventListener('input', function () { state.poli.c1 = +this.value; drawPoli(); });
    byId('poli-c2').addEventListener('input', function () { state.poli.c2 = +this.value; drawPoli(); });
    byId('poli-c3').addEventListener('input', function () { state.poli.c3 = +this.value; drawPoli(); });
    byId('otm-v').addEventListener('input', function () { state.otm.v = +this.value; drawOtm(); });
    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') selectLab(activeLab); });
    selectLab('tangente');
  });
})();
