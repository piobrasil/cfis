/* =========================================================================
   CFIS — Módulo M4 • Laboratório Interativo (3 Bancadas 960px + Desafio)
   1. Secante → Tangente (Limite Δt → 0 + Desafio)
   2. Polinômio Cinemático (s, v, a + Pontos Críticos + Desafio)
   3. Otimizador Energético (Consumo mínimo C(v) + Tangente + Desafio)
   + 4 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M4 (4 tópicos × 5 pares = 20 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'tangente';
  var state = {
    tan:  { t0: 2.0, dt: 2.0, k: 0.5, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    poli: { c1: 6, c2: -3, c3: 0.4, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    otm:  { v: 60, alpha: 1600, beta: 0.002, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null }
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
  function drawAxesArrows(ctx, x, y, w, h, yZero) {
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke();
    var yx = yZero != null ? yZero : (y + h);
    ctx.beginPath(); ctx.moveTo(x, yx); ctx.lineTo(x + w, yx); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x - 3.5, y + 2); ctx.lineTo(x + 3.5, y + 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w + 5, yx); ctx.lineTo(x + w - 2, yx - 3.5); ctx.lineTo(x + w - 2, yx + 3.5); ctx.closePath(); ctx.fill();
  }
  function parseBrNum(id) {
    var s = String(byId(id).value || '').trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }

  /* 1. SECANTE -> TANGENTE (960×400) */
  function drawTan() {
    var sc = setupCanvas('canvas-m4-tan', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.tan;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function f(t) { return s.k * t * t; }
    function df(t) { return 2 * s.k * t; }
    var t1 = s.t0, t2 = s.t0 + s.dt;
    var sec = (f(t2) - f(t1)) / s.dt;
    var inst = df(t1);
    var sMax = Math.max(20, Math.ceil(f(6) / 5) * 5);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Secante → Tangente — Velocidade Instantânea como Limite (Δt → 0)', 28, 32);

    var gx = 72, gy = 62, gw = 824, gh = 278;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 12, gw + 58, gh + 54, 12); ctx.fill(); ctx.stroke();
    function mT(tv) { return gx + (tv / 6) * gw; }
    function mS(sv) { return gy + gh - (sv / sMax) * gh; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    for (var sv = 0; sv <= sMax; sv += Math.max(5, Math.round(sMax / 4))) {
      ctx.beginPath(); ctx.moveTo(gx, mS(sv)); ctx.lineTo(gx + gw, mS(sv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(String(sv), gx - 6, mS(sv) + 3.5);
    }
    drawAxesArrows(ctx, gx, gy, gw, gh, mS(0));
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [0, 1, 2, 3, 4, 5, 6].forEach(function (tv) { ctx.fillText(tv + 's', mT(tv), gy + gh + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('t (s)', gx + gw / 2, gy + gh + 28);
    ctx.textAlign = 'left'; ctx.fillText('s (m)', gx + 8, gy + 10);

    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.2; ctx.beginPath();
    for (var i = 0; i <= 80; i++) { var ti = (i / 80) * 6; if (i === 0) ctx.moveTo(mT(ti), mS(f(ti))); else ctx.lineTo(mT(ti), mS(f(ti))); }
    ctx.stroke();

    if (!isDes) {
      // Tangente exata (verde)
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.6;
      ctx.beginPath(); ctx.moveTo(mT(t1 - 1.2), mS(f(t1) - inst * 1.2)); ctx.lineTo(mT(t1 + 1.2), mS(f(t1) + inst * 1.2)); ctx.stroke();
      // Secante (âmbar tracejada)
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.moveTo(mT(t1), mS(f(t1))); ctx.lineTo(mT(t2), mS(f(t2))); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(t2), mS(f(t2)), 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px sans-serif'; ctx.textAlign = 'left';
      ctx.fillText('Q (t₀ + Δt)', mT(t2) + 8, mS(f(t2)) - 6);
    }
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mT(t1), mS(f(t1)), 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.font = '800 11px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('P (t₀ = ' + fmt(t1, 1) + ' s)', mT(t1) - 10, mS(f(t1)) - 8);
    ctx.restore();

    ctx.font = '800 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#15803D'; ctx.fillText('— Tangente exata: v(t₀) = ds/dt', 76, 376);
    ctx.fillStyle = '#B45309'; ctx.fillText('-- Secante: vₘ = Δs / Δt', 320, 376);

    byId('val-tan-t0').textContent = fmt(s.t0, 1) + ' s';
    byId('val-tan-dt').textContent = fmt(s.dt, 2) + ' s';
    byId('tel-tan-sec').textContent = isDes ? '???' : (fmt(sec, 2) + ' m/s');
    byId('tel-tan-inst').textContent = isDes ? '???' : (fmt(inst, 2) + ' m/s');
    byId('tel-tan-err').textContent = isDes ? '???' : (fmt(Math.abs(sec - inst), 2) + ' m/s');
    byId('tel-tan-fn').innerHTML = 's(t) = ' + fmt(s.k, 1) + 't²';
    wm(ctx, w, h);
  }

  /* 2. POLINÔMIO CINEMÁTICO (960×420) */
  function drawPoli() {
    var sc = setupCanvas('canvas-m4-poli', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.poli;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function fnS(t) { return s.c1 * t + s.c2 * t * t + s.c3 * t * t * t; }
    function fnV(t) { return s.c1 + 2 * s.c2 * t + 3 * s.c3 * t * t; }
    function fnA(t) { return 2 * s.c2 + 6 * s.c3 * t; }

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Polinômio Cinemático — s(t), v(t) = s′(t) e a(t) = s″(t)', 28, 32);

    var gW = 266, gH = 266, gY = 82, gap = 36, gx0 = 45;
    function plot(gx, title, fn, color, unit) {
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(gx, gY - 26, gW, gH + 58, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(title, gx + 14, gY - 8);
      var iX = gx + 42, iW = gW - 56, iY = gY + 8, iH = gH - 16;
      var yMin = Infinity, yMax = -Infinity;
      for (var i = 0; i <= 60; i++) { var yv = fn((i / 60) * 6); if (yv < yMin) yMin = yv; if (yv > yMax) yMax = yv; }
      if (yMin > -1) yMin = -1; if (yMax < 1) yMax = 1;
      var pad = (yMax - yMin) * 0.12; yMin -= pad; yMax += pad;
      function mT(t) { return iX + (t / 6) * iW; }
      function mY(y) { return iY + iH - ((y - yMin) / (yMax - yMin)) * iH; }
      drawAxesArrows(ctx, iX, iY, iW, iH, mY(0));
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(fmt(yMax, 0), iX - 5, iY + 8); ctx.fillText(fmt(yMin, 0), iX - 5, iY + iH);
      ctx.textAlign = 'center'; [0, 3, 6].forEach(function (tx) { ctx.fillText(tx + 's', mT(tx), iY + iH + 14); });
      ctx.fillStyle = '#1E293B'; ctx.font = '800 9.5px sans-serif';
      ctx.fillText('t (s)', iX + iW / 2, iY + iH + 26); ctx.textAlign = 'left'; ctx.fillText(unit, iX + 5, iY + 9);
      ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
      for (var j = 0; j <= 80; j++) { var tj = (j / 80) * 6; if (j === 0) ctx.moveTo(mT(tj), mY(fn(tj))); else ctx.lineTo(mT(tj), mY(fn(tj))); }
      ctx.stroke();
      return { mT: mT, mY: mY };
    }

    var ps = plot(gx0, 'Posição s(t)', fnS, '#00526B', 's (m)');
    var pv = plot(gx0 + gW + gap, 'Velocidade v(t)', fnV, '#D97706', 'v (m/s)');
    plot(gx0 + (gW + gap) * 2, 'Aceleração a(t)', fnA, '#15803D', 'a (m/s²)');

    // Raiz crítica t* em [0, 6]
    var roots = [];
    if (Math.abs(s.c3) < 1e-6) {
      if (Math.abs(s.c2) > 1e-6) { var r0 = -s.c1 / (2 * s.c2); if (r0 > 0.05 && r0 < 5.95) roots.push(r0); }
    } else {
      var A = 3 * s.c3, B = 2 * s.c2, C = s.c1, disc = B * B - 4 * A * C;
      if (disc >= 0) {
        [(-B - Math.sqrt(disc)) / (2 * A), (-B + Math.sqrt(disc)) / (2 * A)].forEach(function (rr) {
          if (rr > 0.05 && rr < 5.95) roots.push(rr);
        });
      }
    }
    if (!isDes) {
      roots.forEach(function (rr) {
        ctx.fillStyle = '#B91C1C';
        ctx.beginPath(); ctx.arc(ps.mT(rr), ps.mY(fnS(rr)), 5.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(pv.mT(rr), pv.mY(0), 5.5, 0, Math.PI * 2); ctx.fill();
      });
    }

    byId('val-poli-c1').textContent = fmt(s.c1, 1);
    byId('val-poli-c2').textContent = fmt(s.c2, 1);
    byId('val-poli-c3').textContent = fmt(s.c3, 1);
    byId('tel-poli-s').innerHTML = fmt(s.c1, 0) + 't + ' + fmt(s.c2, 1) + 't² + ' + fmt(s.c3, 1) + 't³';
    byId('tel-poli-v').innerHTML = fmt(s.c1, 0) + ' + ' + fmt(2 * s.c2, 1) + 't + ' + fmt(3 * s.c3, 1) + 't²';
    byId('tel-poli-a').innerHTML = fmt(2 * s.c2, 1) + ' + ' + fmt(6 * s.c3, 1) + 't';
    byId('tel-poli-crit').textContent = isDes ? 't* = ???' : (roots.length ? ('t* = ' + fmt(roots[0], 2) + ' s') : 'Nenhum em (0,6)');
    wm(ctx, w, h);
  }

  /* 3. OTIMIZADOR ENERGÉTICO (960×400) */
  function drawOtm() {
    var sc = setupCanvas('canvas-m4-otm', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.otm;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function C(v) { return s.alpha / v + s.beta * v * v; }
    function dC(v) { return -s.alpha / (v * v) + 2 * s.beta * v; }
    var vOpt = Math.cbrt(s.alpha / (2 * s.beta));
    var cMin = C(vOpt);
    var cMax = Math.max(C(25), C(135), cMin * 2.2);
    var cLo = Math.max(0, Math.floor(cMin * 0.7));

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Otimização Energética — Consumo C(v) = α/v + βv²', 28, 32);

    var gx = 76, gy = 62, gw = 820, gh = 278;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 42, gy - 12, gw + 62, gh + 54, 12); ctx.fill(); ctx.stroke();
    function mV(vv) { return gx + ((vv - 20) / 120) * gw; }
    function mC(cc) { return gy + gh - ((cc - cLo) / (cMax - cLo)) * gh; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var cv = cLo + (i / 4) * (cMax - cLo);
      ctx.beginPath(); ctx.moveTo(gx, mC(cv)); ctx.lineTo(gx + gw, mC(cv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(fmt(cv, 0), gx - 6, mC(cv) + 3.5);
    }
    drawAxesArrows(ctx, gx, gy, gw, gh, gy + gh);
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [20, 40, 60, 80, 100, 120, 140].forEach(function (vv) { ctx.fillText(String(vv), mV(vv), gy + gh + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('v (km/h)', gx + gw / 2, gy + gh + 28);
    ctx.textAlign = 'left'; ctx.fillText('C (Wh/km)', gx + 8, gy + 10);

    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.2; ctx.beginPath();
    for (var k = 0; k <= 100; k++) { var vv = 22 + (k / 100) * 116; if (k === 0) ctx.moveTo(mV(vv), mC(C(vv))); else ctx.lineTo(mV(vv), mC(C(vv))); }
    ctx.stroke();

    if (!isDes && vOpt >= 20 && vOpt <= 140) {
      ctx.setLineDash([4, 3]); ctx.strokeStyle = '#15803D'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(mV(vOpt), gy); ctx.lineTo(mV(vOpt), gy + gh); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mV(vOpt), mC(cMin), 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      var optTxt = 'Ótimo: ' + fmt(vOpt, 1) + ' km/h';
      var optW = ctx.measureText(optTxt).width + 12;
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.fillRect(mV(vOpt) - optW / 2, mC(cMin) - 29, optW, 17);
      ctx.fillStyle = '#15803D';
      ctx.fillText(optTxt, mV(vOpt), mC(cMin) - 16);
    }
    // Ponto atual e tangente
    var cc = C(s.v), sl = dC(s.v);
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(mV(s.v - 14), mC(cc - sl * 14)); ctx.lineTo(mV(s.v + 14), mC(cc + sl * 14)); ctx.stroke();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mV(s.v), mC(cc), 6.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.stroke();
    ctx.restore();

    byId('val-otm-v').textContent = s.v + ' km/h';
    byId('tel-otm-c').textContent = fmt(cc, 1) + ' Wh/km';
    byId('tel-otm-dc').textContent = fmt(sl, 3);
    byId('tel-otm-opt').textContent = isDes ? '??? km/h' : (fmt(vOpt, 1) + ' km/h');
    byId('tel-otm-st').textContent = Math.abs(s.v - vOpt) < 2.5 ? 'No ponto ótimo!' : (s.v < vOpt ? 'Abaixo do ótimo' : 'Acima (arrasto)');
    wm(ctx, w, h);
  }

  function redraw() {
    if (activeLab === 'tangente') drawTan();
    else if (activeLab === 'poli') drawPoli();
    else drawOtm();
  }
  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none'; });
    redraw();
  }

  /* FIGURAS CLICÁVEIS (4 figuras com LaTeX) */
  function initConceitoM4() {
    var st = { sec: 0, cad: 0, crit: 0, otm: 0 };
    function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
    function stepG(k, idx, cum) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.querySelectorAll('.svg-step').forEach(function (el) {
        var s = parseInt(el.getAttribute('data-step'), 10);
        el.classList.toggle('on', cum ? s <= idx : s === idx);
        el.classList.toggle('dim', cum ? s > idx : s !== idx);
      });
    }
    var map = {
      'm4-sec': function () {
        var list = [
          { x1: 174, y1: 107, x2: 291, y2: 36.5, qx: 291, qy: 36.5, qVis: '1', dash: '5,3', cor: '#D97706', l: 'Secante larga ($\\Delta t$ grande): $v_m \\ne v(t_0)$', i: 'Secante (1/3)' },
          { x1: 174, y1: 107, x2: 231.2, y2: 78.0, qx: 231.2, qy: 78.0, qVis: '1', dash: '4,2', cor: '#D97706', l: 'Reduzindo $\\Delta t$: secante aproxima a tangente!', i: 'Perto (2/3)' },
          { x1: 84, y1: 144.4, x2: 264, y2: 69.6, qx: 174, qy: 107, qVis: '0', dash: 'none', cor: '#15803D', l: '$\\Delta t \\to 0$: reta <strong>tangente</strong> = $v(t_0) = \\dfrac{ds}{dt}$', i: 'Tangente (3/3)' }
        ];
        st.sec = (st.sec + 1) % 3; var d = list[st.sec];
        var ln = byId('m4-fig-line');
        ln.setAttribute('x1', String(d.x1)); ln.setAttribute('y1', String(d.y1)); ln.setAttribute('x2', String(d.x2)); ln.setAttribute('y2', String(d.y2));
        ln.setAttribute('stroke', d.cor); ln.setAttribute('stroke-dasharray', d.dash);
        byId('m4-fig-q').setAttribute('cx', String(d.qx)); byId('m4-fig-q').setAttribute('cy', String(d.qy));
        byId('m4-fig-q').style.opacity = d.qVis; byId('m4-fig-qt').style.opacity = d.qVis;
        byId('m4-fig-qt').setAttribute('x', String(d.qx + 8)); byId('m4-fig-qt').setAttribute('y', String(d.qy + 4));
        byId('ltx-m4-sec').innerHTML = d.l; byId('ind-m4-sec').textContent = d.i; rM(byId('ltx-m4-sec'));
      },
      'm4-cadeia': function () {
        var list = [
          { l: '$s(t) = 2t^3 - 6t^2 + 10$', i: 's(t) (1/3)' },
          { l: '$v(t) = \\dfrac{ds}{dt} = 6t^2 - 12t$', i: 'v(t) (2/3)' },
          { l: '$a(t) = \\dfrac{dv}{dt} = 12t - 12$', i: 'a(t) (3/3)' }
        ];
        st.cad = (st.cad + 1) % 3; stepG('m4-cadeia', st.cad, true);
        byId('ltx-m4-cadeia').innerHTML = list[st.cad].l; byId('ind-m4-cadeia').textContent = list[st.cad].i; rM(byId('ltx-m4-cadeia'));
      },
      'm4-crit': function () {
        var list = [
          { l: 'Máximo local: $v = 0$ e $a = d^2s/dt^2 &lt; 0$', i: 'Máximo (1/2)' },
          { l: 'Mínimo local: $v = 0$ e $a = d^2s/dt^2 &gt; 0$', i: 'Mínimo (2/2)' }
        ];
        st.crit = (st.crit + 1) % 2; stepG('m4-crit', st.crit, false);
        byId('ltx-m4-crit').innerHTML = list[st.crit].l; byId('ind-m4-crit').textContent = list[st.crit].i; rM(byId('ltx-m4-crit'));
      },
      'm4-otm': function () {
        var list = [
          { cx: 188, cy: 112, t: [150,112,226,112], cor: '#15803D', lbl: 'Mínimo ótimo (v*)', l: '$v^* = 73{,}7\\,\\text{km/h} \\implies C\'(v^*) = 0$ (mínimo)', i: 'Ótimo (1/3)' },
          { cx: 94.3, cy: 87.4, t: [74,71,114,104], cor: '#D97706', lbl: 'Baixa veloc. (perdas fixas)', l: '$v = 40\\,\\text{km/h}$: $C\'(v) &lt; 0$ (desce se acelerar)', i: 'Baixa v (2/3)' },
          { cx: 294.8, cy: 77.2, t: [276,94,314,60], cor: '#B91C1C', lbl: 'Alta veloc. (arrasto v²)', l: '$v = 120\\,\\text{km/h}$: $C\'(v) &gt; 0$ (arrasto domina!)', i: 'Alta v (3/3)' }
        ];
        st.otm = (st.otm + 1) % 3; var d = list[st.otm];
        byId('m4-otm-dot').setAttribute('cx', String(d.cx)); byId('m4-otm-dot').setAttribute('cy', String(d.cy));
        byId('m4-otm-dot').setAttribute('fill', d.cor);
        var tn = byId('m4-otm-tan');
        tn.setAttribute('x1', String(d.t[0])); tn.setAttribute('y1', String(d.t[1])); tn.setAttribute('x2', String(d.t[2])); tn.setAttribute('y2', String(d.t[3]));
        tn.setAttribute('stroke', d.cor);
        byId('m4-otm-lbl').textContent = d.lbl; byId('m4-otm-lbl').setAttribute('x', String(Math.max(88, Math.min(266, d.cx))));
        byId('m4-otm-lbl').setAttribute('y', String(d.cy - 15)); byId('m4-otm-lbl').setAttribute('fill', d.cor);
        byId('ltx-m4-otm').innerHTML = d.l; byId('ind-m4-otm').textContent = d.i; rM(byId('ltx-m4-otm'));
      }
    };
    Object.keys(map).forEach(function (k) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return; map[k](); });
      var b = f.querySelector('[data-anim-step="' + k + '"]'); if (b) b.addEventListener('click', function (ev) { ev.stopPropagation(); map[k](); });
    });
  }

  /* BARALHOS EXEMPLO / DESAFIO (4 × 5 = 20 pares) */
  var EXDES_M4 = {
    'm4-t1': [
      { ex: 'Para $s(t) = 3t^2$, a taxa média entre $1$ e $3\\,\\text{s}$ é $\\frac{27 - 3}{2} = 12\\,\\text{m/s}$, enquanto $v(t) = 6t$ dá $v(1) = \\mathbf{6\\,\\text{m/s}}$.', ch: 'Para $s(t) = t^2 + 4t$, calcule a velocidade instantânea em $t = 3\\,\\text{s}$.', re: '$v(t) = 2t + 4 \\implies v(3) = \\mathbf{10\\,\\text{m/s}}$.' },
      { ex: 'A reta secante liga dois pontos da curva ($t_0$ e $t_0+\\Delta t$); no limite $\\Delta t \\to 0$ ela vira a reta <strong>tangente</strong>.', ch: 'Qual é o significado geométrico da derivada $s\'(t_0)$ no gráfico $s\\times t$?', re: 'A <strong>inclinação (coeficiente angular)</strong> da reta tangente no ponto $t_0$.' },
      { ex: 'Se $s(t) = 8$ (constante), a variação $\\Delta s$ é sempre nula: logo $v(t) = \\frac{d}{dt}(8) = \\mathbf{0}$.', ch: 'Qual a derivada de $s(t) = 5t - 12$?', re: '$v(t) = \\mathbf{5\\,\\text{m/s}}$ (velocidade constante = MRU!).' },
      { ex: 'Para $s(t) = 0{,}5t^2$, em $t_0 = 2\\,\\text{s}$: $v(2) = 2\\,\\text{m/s}$ e com $\\Delta t = 2\\,\\text{s}$ a secante dá $3\\,\\text{m/s}$ (erro de $1\\,\\text{m/s}$).', ch: 'Com $\\Delta t = 0{,}2\\,\\text{s}$, qual o valor da secante para $s(t)=0{,}5t^2$ em $t_0 = 2\\,\\text{s}$?', re: '$v_m = \\frac{0{,}5(2{,}2^2 - 2^2)}{0{,}2} = \\mathbf{2{,}1\\,\\text{m/s}}$ (muito perto de $2{,}0$!).' },
      { ex: 'A derivada de uma soma é a soma das derivadas: $(f + g)\' = f\' + g\'$.', ch: 'Derive $s(t) = 4t^2 + 3t + 7$.', re: '$v(t) = \\mathbf{8t + 3}$.' }
    ],
    'm4-t2': [
      { ex: 'Para $s(t) = 2t^3 - 6t^2 + 10$: $v(t) = 6t^2 - 12t$ e $a(t) = \\mathbf{12t - 12}$.', ch: 'Para essa mesma função, qual é a aceleração em $t = 3\\,\\text{s}$?', re: '$a(3) = 12(3) - 12 = \\mathbf{24\\,\\text{m/s}^2}$.' },
      { ex: 'Regra da potência: $\\frac{d}{dt}(c\\,t^n) = c\\,n\\,t^{n-1}$. Ex.: $\\frac{d}{dt}(5t^4) = 20t^3$.', ch: 'Calcule a derivada de $f(t) = 3t^5 - 2t^2$.', re: '$f\'(t) = \\mathbf{15t^4 - 4t}$.' },
      { ex: 'A aceleração é a segunda derivada da posição: $a = \\frac{d^2s}{dt^2}$.', ch: 'Se $s(t) = s_0 + v_0 t + \\tfrac{1}{2}at^2$, derive duas vezes para confirmar $a(t)$.', re: '$s\'(t) = v_0 + at \\implies s\'\'(t) = \\mathbf{a}$ (constante!).' },
      { ex: 'Potência negativa: $\\frac{d}{dt}(\\alpha/v) = \\frac{d}{dt}(\\alpha v^{-1}) = -\\alpha v^{-2} = -\\frac{\\alpha}{v^2}$.', ch: 'Qual é a derivada de $f(x) = \\frac{100}{x}$?', re: '$f\'(x) = \\mathbf{-\\dfrac{100}{x^2}}$.' },
      { ex: 'Quando $s(t)$ é cúbica em $t$, a aceleração $a(t)$ varia linearmente com o tempo (não é mais MUV!).', ch: 'Se $s(t) = t^3$, a aceleração é constante?', re: '<strong>Não!</strong> $a(t) = 6t$ cresce continuamente com $t$.' }
    ],
    'm4-t3': [
      { ex: 'Para $s(t) = 12t - 3t^2$: $v(t) = 12 - 6t = 0 \\implies t^* = \\mathbf{2\\,\\text{s}}$ e $a = -6 < 0$ (máximo!).', ch: 'Qual é a posição máxima atingida por $s(t) = 12t - 3t^2$?', re: '$s(2) = 24 - 12 = \\mathbf{12\\,\\text{m}}$.' },
      { ex: 'Teste da 2ª derivada: $f\'(x^*)=0$ e $f\'\'(x^*)>0$ garante <strong>mínimo local</strong> (concavidade para cima).', ch: 'Para $C(x) = x^2 - 8x + 20$, encontre o mínimo e confirme pela 2ª derivada.', re: '$C\'(x) = 2x - 8 = 0 \\implies x^* = \\mathbf{4}$; $C\'\'(4) = 2 > 0$ (mínimo!).' },
      { ex: 'Nos pontos críticos de $s(t)$, a reta tangente é <strong>horizontal</strong> (inclinação nula).', ch: 'No gráfico $s\\times t$, se uma curva passa por um mínimo local, o móvel inverte o sentido?', re: '<strong>Sim!</strong> $v$ passa de negativa (recuando) para positiva (avançando).' },
      { ex: 'Uma cúbica pode ter até <strong>dois</strong> pontos críticos, pois $s\'(t)$ é uma função quadrática.', ch: 'Quantos pontos críticos possui $s(t) = t^3 - 3t$?', re: '$v(t) = 3t^2 - 3 = 0 \\implies t = -1$ e $t = +1$ (<strong>2 pontos críticos</strong>).' },
      { ex: 'Em $s(t) = 10t - 5t^2$, $t^* = 1\\,\\text{s}$ é o instante de altura máxima ($5\\,\\text{m}$).', ch: 'Qual o valor de $a(t)$ nesse instante de altura máxima?', re: '$a(t) = \\mathbf{-10\\,\\text{m/s}^2}$ (diferente de zero!).' }
    ],
    'm4-t4': [
      { ex: 'Com $C(v) = \\frac{1600}{v} + 0{,}002v^2$: $C\'(v) = -\\frac{1600}{v^2} + 0{,}004v = 0 \\implies v^* = \\sqrt[3]{400.000} \\approx \\mathbf{73{,}7\\,\\text{km/h}}$.', ch: 'Para a fórmula geral $C(v) = \\frac{\\alpha}{v} + \\beta v^2$, isole $v^*$.', re: '$\\frac{\\alpha}{v^2} = 2\\beta v \\implies v^* = \\mathbf{\\sqrt[3]{\\dfrac{\\alpha}{2\\beta}}}$.' },
      { ex: 'Abaixo de $v^*$, $C\'(v) < 0$: as perdas fixas do sistema ainda dominam o consumo por km.', ch: 'Acima de $v^*$, qual é o sinal de $C\'(v)$ e por quê?', re: '<strong>Positivo ($C\' > 0$)</strong>: o arrasto aerodinâmico ($\propto v^2$) faz o consumo subir!' },
      { ex: 'Em veículos com maior arrasto ou massa ($\beta$ maior), a velocidade ótima $v^*$ diminui.', ch: 'Se $\\beta$ dobra mantendo $\\alpha$ fixo, $v^*$ aumenta ou diminui?', re: '<strong>Diminui</strong> pelo fator $1/\\sqrt[3]{2} \\approx 0{,}79$.' },
      { ex: 'Para um veículo aerodinâmico ($\\alpha = 1000, \\beta = 0{,}001$): $v^* = \\sqrt[3]{500.000} \\approx \\mathbf{79{,}4\\,\\text{km/h}}$.', ch: 'Calcule $v^*$ para um SUV com $\\alpha = 2000$ e $\\beta = 0{,}004$.', re: '$v^* = \\sqrt[3]{2000/0{,}008} = \\sqrt[3]{250.000} \\approx \\mathbf{63{,}0\\,\\text{km/h}}$.' },
      { ex: 'Otimizar consumo energético reduz tanto o custo operacional quanto as emissões.', ch: 'A derivada de segunda ordem $C\'\'(v^*) = \\frac{2\\alpha}{(v^*)^3} + 2\\beta$ é positiva ou negativa?', re: '<strong>Sempre positiva</strong> (para $\\alpha,\\beta,v>0$), provando que $v^*$ é um <em>mínimo global</em>!' }
    ]
  };

  /* GUIAS DIDÁTICOS (3 bancadas) */
  var GUIAS_M4 = {
    tangente: {
      titulo: 'Secante → Tangente (Limite Δt → 0)',
      subtitulo: '$v(t_0) = \\lim_{\\Delta t\\to 0}\\frac{s(t_0+\\Delta t)-s(t_0)}{\\Delta t}$',
      conceitos: ['<strong>Velocidade média (secante):</strong> razão $\\Delta s/\\Delta t$ entre dois instantes distintos.', '<strong>Velocidade instantânea (tangente):</strong> limite quando $\\Delta t \\to 0$.'],
      passos: [
        { titulo: 'Aproxime $\\Delta t$ de zero pelos presets', subitens: ['Alterne entre $\\Delta t = 2{,}0$, $0{,}5$ e $0{,}05\\,\\text{s}$ para observar o limite.'] },
        { titulo: 'Compare secante e tangente', subitens: ['Veja no gráfico a reta secante tracejada girar até sobrepor a reta tangente verde no ponto $t_0$.'] },
        { titulo: 'Derive no modo <strong>Desafio</strong>', subitens: ['Para $s(t) = kt^2$, calcule $v(t_0) = 2kt_0$ e valide sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Presets de Δt', desc: 'Reduz o intervalo em saltos até o limite.' },
        { nome: 'Sliders t₀ e Δt', desc: 'Move o ponto de tangência e aproxima Q de P.' },
        { nome: 'Modo Desafio', desc: 'Testa o cálculo exato de $v(t_0)$.' }
      ],
      dica: 'Para $s(t) = k\\,t^2$, a derivada é sempre $v(t) = 2k\\,t$.'
    },
    poli: {
      titulo: 'Polinômio Cinemático (s, v e a)',
      subtitulo: 'Relações $v = s\'(t)$, $a = s\'\'(t)$ e pontos críticos ($v = 0$)',
      conceitos: ['<strong>Regra da potência:</strong> $\\frac{d}{dt}(c\\,t^n) = c\\,n\\,t^{n-1}$.', '<strong>Pontos críticos:</strong> valores $t^*$ onde $v(t^*) = 0$ (máximos/mínimos de $s$).'],
      passos: [
        { titulo: 'Explore perfis de curva', subitens: ['Teste os perfis prontos ou ajuste $c_1$, $c_2$ e $c_3$ nos controles.'] },
        { titulo: 'Correlacione pontos críticos', subitens: ['Observe os pontos vermelhos nos máximos/mínimos de $s(t)$ alinhados exatamente às raízes $v(t)=0$.'] },
        { titulo: 'Ache o instante crítico no <strong>Desafio</strong>', subitens: ['Derive $s(t)$, resolva $v(t^*) = 0$ e confira no gráfico.'] }
      ],
      interacoes: [
        { nome: 'Perfis prontos', desc: 'Cúbico, Parábola e Inversão Dupla.' },
        { nome: '3 gráficos com eixos', desc: '$s(t)$, $v(t)$ e $a(t)$ atualizados instantaneamente.' },
        { nome: 'Modo Desafio', desc: 'Oculta o marcador crítico até você acertar.' }
      ],
      dica: 'Onde $v(t)$ cruza o eixo zero, $s(t)$ apresenta tangente horizontal!'
    },
    otm: {
      titulo: 'Otimizador Energético',
      subtitulo: 'Minimização de $C(v) = \\alpha/v + \\beta v^2$',
      conceitos: ['<strong>Velocidade ótima:</strong> $C\'(v^*) = 0 \\implies v^* = \\sqrt[3]{\\alpha/(2\\beta)}$.', '<strong>Significado físico:</strong> equilíbrio entre perdas fixas e arrasto aerodinâmico ($\\propto v^2$).'],
      passos: [
        { titulo: 'Selecione um perfil de veículo', subitens: ['Carregue um dos veículos disponíveis para alterar os parâmetros $\\alpha$ e $\\beta$ da curva.'] },
        { titulo: 'Encontre o mínimo graficamente', subitens: ['Arraste $v$ até a reta tangente ficar perfeitamente horizontal ($C\'(v) = 0$).'] },
        { titulo: 'Otimize analiticamente no <strong>Desafio</strong>', subitens: ['Derive $C(v) = \\alpha/v + \\beta v^2$, iguale a zero e calcule a velocidade ótima $v^*$.'] }
      ],
      interacoes: [
        { nome: 'Perfis de veículos', desc: 'Compacto EV, SUV Pesado e Aerodinâmico.' },
        { nome: 'Tangente móvel', desc: 'Mostra visualmente o sinal de $C\'(v)$.' },
        { nome: 'Modo Desafio', desc: 'Oculta a linha ótima até validar seu resultado.' }
      ],
      dica: 'Como o arrasto cresce com $v^2$, dirigir muito acima de $v^*$ dispara o consumo por km!'
    }
  };

  function setupDesafio(key, list, apply) {
    function setMode(mode) {
      state[key].mode = mode;
      document.querySelectorAll('[data-' + key + '-mode]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-' + key + '-mode') === mode); });
      byId(key + '-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
      if (mode === 'desafio') novo(); else { state[key].resolvido = false; redraw(); }
    }
    function novo() {
      var ch = list[Math.floor(Math.random() * list.length)];
      state[key].chal = ch; state[key].resolvido = false; apply(ch);
      byId(key + '-ans').value = ''; byId(key + '-feedback').style.display = 'none'; redraw();
    }
    document.querySelectorAll('[data-' + key + '-mode]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-' + key + '-mode')); }); });
    byId('btn-' + key + '-new').addEventListener('click', novo);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM4();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M4);
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && window.CFIS.abrirGuiaBancada && GUIAS_M4[id]) window.CFIS.abrirGuiaBancada(GUIAS_M4[id]);
      });
    });
    if (!byId('canvas-m4-tan')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });

    // Tangente
    byId('tan-t0').addEventListener('input', function () { state.tan.t0 = +this.value; drawTan(); });
    byId('tan-dt').addEventListener('input', function () { state.tan.dt = +this.value; drawTan(); });
    document.querySelectorAll('[data-tan-dt]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tan.dt = +b.getAttribute('data-tan-dt'); byId('tan-dt').value = String(state.tan.dt);
        document.querySelectorAll('[data-tan-dt]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawTan();
      });
    });
    setupDesafio('tan', [{ k: 0.5, t0: 3.0 }, { k: 1.0, t0: 2.5 }, { k: 1.5, t0: 2.0 }, { k: 2.0, t0: 1.5 }], function (ch) {
      state.tan.k = ch.k; state.tan.t0 = ch.t0; byId('tan-t0').value = String(ch.t0);
      byId('tan-chal-enunciado').textContent = 'Para s(t) = ' + fmt(ch.k, 1) + '·t², calcule a velocidade instantânea v(' + fmt(ch.t0, 1) + ').';
    });
    byId('btn-tan-check').addEventListener('click', function () {
      var v = parseBrNum('tan-ans'), fb = byId('tan-feedback'), esp = 2 * state.tan.k * state.tan.t0;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; fb.textContent = 'Digite um valor em m/s.'; fb.style.display = 'block'; return; }
      state.tan.tentativas++;
      if (Math.abs(v - esp) <= 0.15) { state.tan.acertos++; state.tan.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! v(t₀) = 2·' + fmt(state.tan.k, 1) + '·' + fmt(state.tan.t0, 1) + ' = ' + fmt(esp, 2) + ' m/s.'; }
      else { fb.className = 'lab-feedback erro'; fb.textContent = 'Ainda não. Derive s(t) = k·t² → v(t) = 2k·t.'; }
      fb.style.display = 'block'; byId('tan-score').textContent = 'Acertos: ' + state.tan.acertos + ' / ' + state.tan.tentativas; drawTan();
    });
    byId('btn-tan-hint').addEventListener('click', function () {
      var fb = byId('tan-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: v(t) = ' + fmt(2 * state.tan.k, 1) + '·t. Substitua t = ' + fmt(state.tan.t0, 1) + '.'; fb.style.display = 'block';
    });

    // Polinômio
    byId('poli-c1').addEventListener('input', function () { state.poli.c1 = +this.value; drawPoli(); });
    byId('poli-c2').addEventListener('input', function () { state.poli.c2 = +this.value; drawPoli(); });
    byId('poli-c3').addEventListener('input', function () { state.poli.c3 = +this.value; drawPoli(); });
    document.querySelectorAll('[data-poli-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-poli-preset').split(',').map(Number);
        state.poli.c1 = p[0]; state.poli.c2 = p[1]; state.poli.c3 = p[2];
        byId('poli-c1').value = String(p[0]); byId('poli-c2').value = String(p[1]); byId('poli-c3').value = String(p[2]);
        document.querySelectorAll('[data-poli-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawPoli();
      });
    });
    setupDesafio('poli', [{ c1: 12, c2: -3, c3: 0, esp: 2 }, { c1: 15, c2: -2.5, c3: 0, esp: 3 }, { c1: 0, c2: 6, c3: -1, esp: 4 }, { c1: 12, c2: -1.5, c3: 0, esp: 4 }], function (ch) {
      state.poli.c1 = ch.c1; state.poli.c2 = ch.c2; state.poli.c3 = ch.c3;
      byId('poli-c1').value = String(ch.c1); byId('poli-c2').value = String(ch.c2); byId('poli-c3').value = String(ch.c3);
      byId('poli-chal-enunciado').textContent = 'Ache o instante t* > 0 em que v(t*) = 0 para o polinômio exibido.';
    });
    byId('btn-poli-check').addEventListener('click', function () {
      var ch = state.poli.chal; if (!ch) return;
      var v = parseBrNum('poli-ans'), fb = byId('poli-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; fb.textContent = 'Digite um instante em segundos.'; fb.style.display = 'block'; return; }
      state.poli.tentativas++;
      if (Math.abs(v - ch.esp) <= 0.15) { state.poli.acertos++; state.poli.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! Ponto crítico em t* = ' + fmt(ch.esp, 2) + ' s.'; }
      else { fb.className = 'lab-feedback erro'; fb.textContent = 'Ainda não. Derive s(t) e resolva v(t*) = 0.'; }
      fb.style.display = 'block'; byId('poli-score').textContent = 'Acertos: ' + state.poli.acertos + ' / ' + state.poli.tentativas; drawPoli();
    });
    byId('btn-poli-hint').addEventListener('click', function () {
      var fb = byId('poli-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: v(t) = ' + fmt(state.poli.c1, 0) + ' + ' + fmt(2 * state.poli.c2, 1) + 't + ' + fmt(3 * state.poli.c3, 1) + 't² = 0.'; fb.style.display = 'block';
    });

    // Otimizador
    byId('otm-v').addEventListener('input', function () { state.otm.v = +this.value; drawOtm(); });
    document.querySelectorAll('[data-otm-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-otm-preset').split(',').map(Number);
        state.otm.alpha = p[0]; state.otm.beta = p[1];
        document.querySelectorAll('[data-otm-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawOtm();
      });
    });
    setupDesafio('otm', [{ alpha: 1600, beta: 0.002 }, { alpha: 2000, beta: 0.004 }, { alpha: 1000, beta: 0.001 }], function (ch) {
      state.otm.alpha = ch.alpha; state.otm.beta = ch.beta;
      byId('otm-chal-enunciado').textContent = 'Para α = ' + ch.alpha + ' e β = ' + fmt(ch.beta, 3) + ', calcule v* (km/h) que minimiza C(v).';
    });
    byId('btn-otm-check').addEventListener('click', function () {
      var v = parseBrNum('otm-ans'), fb = byId('otm-feedback'), esp = Math.cbrt(state.otm.alpha / (2 * state.otm.beta));
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; fb.textContent = 'Digite uma velocidade em km/h.'; fb.style.display = 'block'; return; }
      state.otm.tentativas++;
      if (Math.abs(v - esp) <= 1.5) { state.otm.acertos++; state.otm.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! v* = ∛(α/(2β)) = ' + fmt(esp, 1) + ' km/h.'; }
      else { fb.className = 'lab-feedback erro'; fb.textContent = 'Ainda não. Resolva −α/v² + 2βv = 0 → v* = ∛(α / (2β)).'; }
      fb.style.display = 'block'; byId('otm-score').textContent = 'Acertos: ' + state.otm.acertos + ' / ' + state.otm.tentativas; drawOtm();
    });
    byId('btn-otm-hint').addEventListener('click', function () {
      var fb = byId('otm-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: v³ = ' + state.otm.alpha + ' ÷ ' + fmt(2 * state.otm.beta, 3) + ' = ' + fmt(state.otm.alpha / (2 * state.otm.beta), 0) + '. Tire a raiz cúbica!'; fb.style.display = 'block';
    });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') selectLab(activeLab); });
    selectLab('tangente');
  });
})();
