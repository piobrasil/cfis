/* =========================================================================
   CFIS — Módulo M4 • Laboratório Interativo (3 Bancadas 960px + Desafio)
   1. Secante → Tangente (Limite Δt → 0 + Autoplay + Lupa + Desafio)
   2. Polinômio Cinemático (Animação parcelada s→v e v→a + Pontos Críticos + Desafio)
   3. Otimizador Energético (Decomposição α/v + βv² + Autoplay + Carro/Vento + Desafio)
   + 4 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M4 (4 tópicos × 5 pares = 20 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'tangente';
  var rafId = null, lastTs = null;
  var state = {
    tan:  { t0: 2.0, dt: 2.0, k: 0.5, playing: false, dir: -1, hold: 0, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    poli: { c1: 6, c2: -3, c3: 0.4, t: 0, phase: 1, playing: false, pulsePhase: 0, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    otm:  { v: 60, alpha: 1600, beta: 0.002, playing: false, road: 0, wind: 0, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null }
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
    if (window.CFIS && window.CFIS.aplicarTemaCanvasAuto) window.CFIS.aplicarTemaCanvasAuto(ctx);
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
  function polyRoots(s) {
    var roots = [];
    if (Math.abs(s.c3) < 1e-6) {
      if (Math.abs(s.c2) > 1e-6) {
        var r0 = -s.c1 / (2 * s.c2);
        if (r0 > 0.05 && r0 < 5.95) roots.push(r0);
      }
    } else {
      var A = 3 * s.c3, B = 2 * s.c2, C = s.c1, disc = B * B - 4 * A * C;
      if (disc >= 0) {
        [(-B - Math.sqrt(disc)) / (2 * A), (-B + Math.sqrt(disc)) / (2 * A)].forEach(function (rr) {
          if (rr > 0.05 && rr < 5.95) roots.push(rr);
        });
      }
    }
    roots.sort(function (a, b) { return a - b; });
    return roots;
  }
  function accelRoot(s) {
    if (Math.abs(s.c3) < 1e-6) return null;
    var r = -s.c2 / (3 * s.c3);
    return (r > 0.05 && r < 5.95) ? r : null;
  }

  /* =====================================================================
     1. SECANTE -> TANGENTE (960×400) — Autoplay + Triângulo Δs/Δt + Lupa
     ===================================================================== */
  function drawTan() {
    var sc = setupCanvas('canvas-m4-tan', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.tan;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function f(t) { return s.k * t * t; }
    function df(t) { return 2 * s.k * t; }
    var t1 = s.t0, t2 = Math.min(6, s.t0 + s.dt);
    var dtEff = Math.max(0.01, t2 - t1);
    var ds = f(t2) - f(t1);
    var sec = ds / dtEff;
    var inst = df(t1);
    var err = Math.abs(sec - inst);
    var sMax = Math.max(20, Math.ceil(f(6) / 5) * 5);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Secante → Tangente — Velocidade Instantânea como Limite (Δt → 0)', 28, 30);

    // Painel do gráfico principal (esquerda)
    var gx = 68, gy = 54, gw = 590, gh = 266;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 12, gw + 56, gh + 54, 12); ctx.fill(); ctx.stroke();
    function mT(tv) { return gx + (tv / 6) * gw; }
    function mS(sv) { return gy + gh - (sv / sMax) * gh; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    var stepS = Math.max(5, Math.round(sMax / 4));
    for (var sv = 0; sv <= sMax; sv += stepS) {
      ctx.beginPath(); ctx.moveTo(gx, mS(sv)); ctx.lineTo(gx + gw, mS(sv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(String(sv), gx - 6, mS(sv) + 3.5);
    }
    [1, 2, 3, 4, 5, 6].forEach(function (tv) {
      ctx.beginPath(); ctx.moveTo(mT(tv), gy); ctx.lineTo(mT(tv), gy + gh); ctx.stroke();
    });
    drawAxesArrows(ctx, gx, gy, gw, gh, mS(0));
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [0, 1, 2, 3, 4, 5, 6].forEach(function (tv) { ctx.fillText(tv + 's', mT(tv), gy + gh + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('t (s)', gx + gw / 2, gy + gh + 28);
    ctx.textAlign = 'left'; ctx.fillText('s (m)', gx + 8, gy + 10);

    ctx.save(); ctx.beginPath(); ctx.rect(gx - 2, gy - 2, gw + 4, gh + 4); ctx.clip();
    // Curva s(t)
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.2; ctx.beginPath();
    for (var i = 0; i <= 90; i++) {
      var ti = (i / 90) * 6;
      if (i === 0) ctx.moveTo(mT(ti), mS(f(ti))); else ctx.lineTo(mT(ti), mS(f(ti)));
    }
    ctx.stroke();

    if (!isDes) {
      // Triângulo Δt / Δs sombreado
      if (dtEff > 0.08) {
        ctx.fillStyle = 'rgba(217,119,6,0.12)';
        ctx.beginPath();
        ctx.moveTo(mT(t1), mS(f(t1)));
        ctx.lineTo(mT(t2), mS(f(t1)));
        ctx.lineTo(mT(t2), mS(f(t2)));
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(217,119,6,0.65)'; ctx.lineWidth = 1.6; ctx.setLineDash([3, 3]);
        ctx.beginPath();
        ctx.moveTo(mT(t1), mS(f(t1)));
        ctx.lineTo(mT(t2), mS(f(t1)));
        ctx.lineTo(mT(t2), mS(f(t2)));
        ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#B45309'; ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
        ctx.fillText('Δt=' + fmt(dtEff, 2) + 's', (mT(t1) + mT(t2)) / 2, Math.min(gy + gh - 6, mS(f(t1)) + 13));
        ctx.textAlign = 'left';
        ctx.fillText('Δs=' + fmt(ds, 1) + 'm', Math.min(gx + gw - 58, mT(t2) + 6), (mS(f(t1)) + mS(f(t2))) / 2 + 3);
      }

      // Tangente exata (verde) estendida
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(mT(t1 - 1.6), mS(f(t1) - inst * 1.6));
      ctx.lineTo(mT(t1 + 1.8), mS(f(t1) + inst * 1.8));
      ctx.stroke();

      // Secante (âmbar tracejada) estendida para mostrar alinhamento angular
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.5;
      ctx.setLineDash(dtEff <= 0.12 ? [] : [6, 4]);
      ctx.beginPath();
      ctx.moveTo(mT(t1 - 0.9), mS(f(t1) - sec * 0.9));
      ctx.lineTo(mT(t2 + 0.6), mS(f(t2) + sec * 0.6));
      ctx.stroke(); ctx.setLineDash([]);

      // Halo de convergência quando Δt está no limite!
      if (dtEff <= 0.15) {
        ctx.fillStyle = 'rgba(21,128,61,0.22)';
        ctx.beginPath(); ctx.arc(mT(t1), mS(f(t1)), 18, 0, Math.PI * 2); ctx.fill();
      }
      // Ponto Q
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(t2), mS(f(t2)), 6, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.6; ctx.stroke();
      if (dtEff > 0.28) {
        ctx.fillStyle = '#B45309'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'left';
        ctx.fillText('Q', mT(t2) + 8, mS(f(t2)) - 8);
      }
    }
    // Ponto P
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mT(t1), mS(f(t1)), 6.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.fillStyle = '#15803D'; ctx.font = '800 11px sans-serif'; ctx.textAlign = 'right';
    ctx.fillText('P (t₀=' + fmt(t1, 1) + 's)', Math.max(gx + 68, mT(t1) - 10), Math.max(gy + 16, mS(f(t1)) - 10));
    ctx.restore();

    // Painel direito: Lupa de Zoom Local + Barra de Convergência!
    var lx = 690, ly = 42, lw = 244, lh = 316;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(lx, ly, lw, lh, 12); ctx.fill(); ctx.stroke();

    ctx.fillStyle = '#00526B'; ctx.font = '800 12.5px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('🔍 Lupa em torno de P', lx + 14, ly + 22);
    ctx.fillStyle = '#64748B'; ctx.font = '600 10px sans-serif';
    ctx.fillText(dtEff <= 0.15 ? 'No limite, a curva parece RETA!' : 'Aproxime Q de P (Δt → 0)', lx + 14, ly + 36);

    // Janela circular da lupa
    var zcx = lx + lw / 2, zcy = ly + 114, zr = 66;
    ctx.save();
    ctx.beginPath(); ctx.arc(zcx, zcy, zr, 0, Math.PI * 2); ctx.fillStyle = '#F8FAFC'; ctx.fill(); ctx.clip();
    var spanT = Math.max(0.25, Math.min(1.6, dtEff * 1.15 + 0.18));
    var spanS = Math.max(1.2, Math.abs(inst) * spanT * 1.35);
    function zX(tv) { return zcx + ((tv - t1) / spanT) * zr * 0.85; }
    function zY(sv) { return zcy - ((sv - f(t1)) / spanS) * zr * 0.85; }
    // Grade fina na lupa
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 0.8;
    ctx.beginPath(); ctx.moveTo(zcx - zr, zcy); ctx.lineTo(zcx + zr, zcy); ctx.moveTo(zcx, zcy - zr); ctx.lineTo(zcx, zcy + zr); ctx.stroke();
    // Curva na lupa
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.6; ctx.beginPath();
    for (var j = 0; j <= 40; j++) {
      var tj = t1 - spanT * 1.2 + (j / 40) * spanT * 2.4;
      if (j === 0) ctx.moveTo(zX(tj), zY(f(tj))); else ctx.lineTo(zX(tj), zY(f(tj)));
    }
    ctx.stroke();
    if (!isDes) {
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(zX(t1 - spanT), zY(f(t1) - inst * spanT)); ctx.lineTo(zX(t1 + spanT), zY(f(t1) + inst * spanT)); ctx.stroke();
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2; ctx.setLineDash(dtEff <= 0.12 ? [] : [4, 3]);
      ctx.beginPath(); ctx.moveTo(zX(t1 - spanT * 0.8), zY(f(t1) - sec * spanT * 0.8)); ctx.lineTo(zX(t2 + spanT * 0.4), zY(f(t2) + sec * spanT * 0.4)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(zX(t2), zY(f(t2)), 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(zcx, zcy, 5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = dtEff <= 0.15 ? '#15803D' : '#00526B'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(zcx, zcy, zr, 0, Math.PI * 2); ctx.stroke();

    // Cartão de inclinações e erro de aproximação
    var cyM = ly + 202;
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(lx + 14, cyM, lw - 28, 100, 8); ctx.fill();
    ctx.textAlign = 'left'; ctx.font = '700 10.5px ui-monospace, monospace';
    ctx.fillStyle = '#B45309'; ctx.fillText('Secante vₘ : ' + (isDes ? '???' : fmt(sec, 2) + ' m/s'), lx + 22, cyM + 20);
    ctx.fillStyle = '#15803D'; ctx.fillText('Tangente v : ' + (isDes ? '???' : fmt(inst, 2) + ' m/s'), lx + 22, cyM + 38);
    ctx.fillStyle = '#334155'; ctx.fillText('Erro |Δv|  : ' + (isDes ? '???' : fmt(err, 2) + ' m/s'), lx + 22, cyM + 56);
    // Barra de convergência
    var convPct = isDes ? 0 : Math.max(0, Math.min(1, 1 - err / Math.max(0.5, 3 * s.k)));
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(lx + 22, cyM + 68, lw - 44, 10, 5); ctx.fill();
    ctx.fillStyle = convPct > 0.9 ? '#15803D' : (convPct > 0.5 ? '#D97706' : '#00526B');
    ctx.beginPath(); ctx.roundRect(lx + 22, cyM + 68, Math.max(4, (lw - 44) * convPct), 10, 5); ctx.fill();
    ctx.fillStyle = '#475569'; ctx.font = '700 9.5px sans-serif';
    ctx.fillText(isDes ? 'Resolva o desafio!' : ('Convergência ao limite: ' + Math.round(convPct * 100) + '%'), lx + 22, cyM + 91);

    // Legenda inferior limpa
    ctx.font = '800 11.5px sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#15803D'; ctx.fillText('— Tangente exata: v(t₀) = ds/dt', 38, 382);
    ctx.fillStyle = '#B45309'; ctx.fillText('-- Secante: vₘ = Δs / Δt', 265, 382);
    ctx.fillStyle = '#00526B'; ctx.fillText('s(t) = ' + fmt(s.k, 1) + 't²', 445, 382);

    byId('val-tan-t0').textContent = fmt(s.t0, 1) + ' s';
    byId('val-tan-dt').textContent = fmt(s.dt, 2) + ' s';
    byId('tel-tan-sec').textContent = isDes ? '???' : (fmt(sec, 2) + ' m/s');
    byId('tel-tan-inst').textContent = isDes ? '???' : (fmt(inst, 2) + ' m/s');
    byId('tel-tan-err').textContent = isDes ? '???' : (fmt(err, 2) + ' m/s');
    byId('tel-tan-fn').innerHTML = 's(t) = ' + fmt(s.k, 1) + 't²';
    wm(ctx, w, h);
  }

  /* =====================================================================
     2. POLINÔMIO CINEMÁTICO (960×440) — Animação parcelada s→v e v→a
     ===================================================================== */
  function drawPoli() {
    var sc = setupCanvas('canvas-m4-poli', 960, 440); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.poli;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function fnS(t) { return s.c1 * t + s.c2 * t * t + s.c3 * t * t * t; }
    function fnV(t) { return s.c1 + 2 * s.c2 * t + 3 * s.c3 * t * t; }
    function fnA(t) { return 2 * s.c2 + 6 * s.c3 * t; }

    var roots = polyRoots(s);
    var rA = accelRoot(s);
    var tCur = Math.max(0, Math.min(6, s.t));
    var nearCritV = !isDes && roots.some(function (rr) { return Math.abs(tCur - rr) < 0.24; });
    var nearCritA = !isDes && rA !== null && Math.abs(tCur - rA) < 0.24;
    var pulse = 0.5 + 0.5 * Math.sin(s.pulsePhase * 8);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Polinômio Cinemático — s(t), v(t) = s′(t) e a(t) = v′(t) = s″(t)', 28, 28);

    // Banner de fase da animação parcelada
    var bx = 28, by = 38, bw = w - 56, bh = 28;
    var p1Col = s.phase === 1 ? '#00526B' : '#CBD5E1';
    var p2Col = s.phase === 2 ? '#B45309' : '#CBD5E1';
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 8); ctx.fill(); ctx.stroke();

    // Progresso da fase 1 e fase 2
    ctx.fillStyle = s.phase === 1 ? 'rgba(0,82,107,0.12)' : '#F1F5F9';
    ctx.beginPath(); ctx.roundRect(bx + 2, by + 2, bw / 2 - 4, bh - 4, 6); ctx.fill();
    ctx.fillStyle = s.phase === 2 ? 'rgba(217,119,6,0.14)' : '#F1F5F9';
    ctx.beginPath(); ctx.roundRect(bx + bw / 2 + 2, by + 2, bw / 2 - 4, bh - 4, 6); ctx.fill();

    ctx.font = '800 11.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = s.phase === 1 ? '#00526B' : '#64748B';
    ctx.fillText('Fase 1: Tangente em s(t) → coef. angular = v(t)', bx + bw * 0.25, by + 18);
    ctx.fillStyle = s.phase === 2 ? '#B45309' : '#64748B';
    ctx.fillText('Fase 2: Tangente em v(t) → coef. angular = a(t)', bx + bw * 0.75, by + 18);
    // Borda ativa
    ctx.strokeStyle = s.phase === 1 ? p1Col : p2Col; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(s.phase === 1 ? bx + 2 : bx + bw / 2 + 2, by + 2, bw / 2 - 4, bh - 4, 6); ctx.stroke();

    var gW = 282, gH = 264, gY = 104, gap = 22, gx0 = 35;
    function plot(gx, title, fn, color, unit, isActivePanel) {
      ctx.fillStyle = '#FFFFFF';
      ctx.strokeStyle = isActivePanel ? color : '#CBD5E1';
      ctx.lineWidth = isActivePanel ? 2.4 : 1.4;
      ctx.beginPath(); ctx.roundRect(gx, gY - 26, gW, gH + 58, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = isActivePanel ? color : '#1E293B'; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(title, gx + 14, gY - 8);
      var iX = gx + 42, iW = gW - 56, iY = gY + 8, iH = gH - 16;
      var yMin = Infinity, yMax = -Infinity;
      for (var i = 0; i <= 60; i++) { var yv = fn((i / 60) * 6); if (yv < yMin) yMin = yv; if (yv > yMax) yMax = yv; }
      if (yMin > -1) yMin = -1; if (yMax < 1) yMax = 1;
      var pad = (yMax - yMin) * 0.14; yMin -= pad; yMax += pad;
      function mT(t) { return iX + (t / 6) * iW; }
      function mY(y) { return iY + iH - ((y - yMin) / (yMax - yMin)) * iH; }
      drawAxesArrows(ctx, iX, iY, iW, iH, mY(0));
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(fmt(yMax, 0), iX - 5, iY + 8); ctx.fillText(fmt(yMin, 0), iX - 5, iY + iH);
      ctx.textAlign = 'center'; [0, 3, 6].forEach(function (tx) { ctx.fillText(tx + 's', mT(tx), iY + iH + 14); });
      ctx.fillStyle = '#1E293B'; ctx.font = '800 9.5px sans-serif';
      ctx.fillText('t (s)', iX + iW / 2, iY + iH + 26); ctx.textAlign = 'left'; ctx.fillText(unit, iX + 5, iY + 9);
      ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
      for (var j = 0; j <= 90; j++) { var tj = (j / 90) * 6; if (j === 0) ctx.moveTo(mT(tj), mY(fn(tj))); else ctx.lineTo(mT(tj), mY(fn(tj))); }
      ctx.stroke();
      return { mT: mT, mY: mY, iX: iX, iY: iY, iW: iW, iH: iH, fn: fn };
    }

    var ps = plot(gx0, 'Posição s(t)', fnS, '#00526B', 's (m)', s.phase === 1);
    var pv = plot(gx0 + gW + gap, 'Velocidade v(t)', fnV, '#D97706', 'v (m/s)', true);
    var pa = plot(gx0 + (gW + gap) * 2, 'Aceleração a(t)', fnA, '#15803D', 'a (m/s²)', s.phase === 2);

    function drawTangentOn(panel, t, slope, col, label) {
      var x0 = panel.mT(t), y0 = panel.mY(panel.fn(t));
      var span = 1.05;
      ctx.save();
      ctx.beginPath(); ctx.rect(panel.iX - 4, panel.iY - 4, panel.iW + 8, panel.iH + 8); ctx.clip();
      ctx.strokeStyle = col; ctx.lineWidth = 2.8;
      ctx.beginPath();
      ctx.moveTo(panel.mT(t - span), panel.mY(panel.fn(t) - slope * span));
      ctx.lineTo(panel.mT(t + span), panel.mY(panel.fn(t) + slope * span));
      ctx.stroke();
      ctx.restore();

      // Guia vertical
      ctx.save();
      ctx.strokeStyle = col; ctx.globalAlpha = 0.28; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x0, panel.iY); ctx.lineTo(x0, panel.iY + panel.iH); ctx.stroke();
      ctx.restore();

      // Ponto de tangência
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0, y0, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();

      // Pill com o coeficiente angular (m = ...)
      if (label) {
        ctx.font = '800 10.5px ui-monospace, monospace';
        var tw = ctx.measureText(label).width + 12;
        var tx = Math.max(panel.iX, Math.min(panel.iX + panel.iW - tw, x0 - tw / 2));
        var ty = y0 > panel.iY + 34 ? y0 - 28 : y0 + 12;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(tx, ty, tw, 18, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.textAlign = 'center';
        ctx.fillText(label, tx + tw / 2, ty + 12.5);
      }
    }

    function drawSyncedDot(panel, t, col, label) {
      var x0 = panel.mT(t), y0 = panel.mY(panel.fn(t));
      ctx.save();
      ctx.strokeStyle = col; ctx.globalAlpha = 0.3; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(x0, panel.iY); ctx.lineTo(x0, panel.iY + panel.iH); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = col; ctx.globalAlpha = 0.22;
      ctx.beginPath(); ctx.arc(x0, y0, 12, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x0, y0, 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      if (label) {
        ctx.font = '800 10.5px ui-monospace, monospace';
        var tw = ctx.measureText(label).width + 12;
        var tx = Math.max(panel.iX, Math.min(panel.iX + panel.iW - tw, x0 - tw / 2));
        var ty = y0 > panel.iY + 34 ? y0 - 28 : y0 + 12;
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = col; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.roundRect(tx, ty, tw, 18, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = col; ctx.textAlign = 'center';
        ctx.fillText(label, tx + tw / 2, ty + 12.5);
      }
    }

    function drawGlowPoint(px, py, isGlowing, lbl) {
      if (isGlowing) {
        ctx.save();
        var rOuter = 16 + pulse * 10;
        var grad = ctx.createRadialGradient(px, py, 4, px, py, rOuter);
        grad.addColorStop(0, 'rgba(251, 191, 36, 0.95)');
        grad.addColorStop(0.5, 'rgba(220, 38, 38, 0.55)');
        grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath(); ctx.arc(px, py, rOuter, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 2.4;
        ctx.beginPath(); ctx.arc(px, py, 10 + pulse * 5, 0, Math.PI * 2); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = isGlowing ? '#EF4444' : '#B91C1C';
      ctx.beginPath(); ctx.arc(px, py, isGlowing ? 7.2 : 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
      if (isGlowing && lbl) {
        ctx.font = '800 10.5px ui-monospace, monospace';
        var lw = ctx.measureText(lbl).width + 10;
        ctx.fillStyle = '#FEF2F2'; ctx.strokeStyle = '#DC2626'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.roundRect(px - lw / 2, py + 12, lw, 17, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#B91C1C'; ctx.textAlign = 'center';
        ctx.fillText(lbl, px, py + 24);
      }
    }

    // Pontos críticos vermelhos (v = 0)
    if (!isDes) {
      roots.forEach(function (rr) {
        var glow = s.phase === 1 && Math.abs(tCur - rr) < 0.24;
        drawGlowPoint(ps.mT(rr), ps.mY(fnS(rr)), glow, 's′=0!');
        drawGlowPoint(pv.mT(rr), pv.mY(0), glow, 'v=0!');
      });
      if (rA !== null) {
        var glowA = s.phase === 2 && Math.abs(tCur - rA) < 0.24;
        if (glowA) {
          drawGlowPoint(pv.mT(rA), pv.mY(fnV(rA)), true, 'v′=0!');
          drawGlowPoint(pa.mT(rA), pa.mY(0), true, 'a=0!');
        } else {
          ctx.fillStyle = 'rgba(21,128,61,0.55)';
          ctx.beginPath(); ctx.arc(pv.mT(rA), pv.mY(fnV(rA)), 4.2, 0, Math.PI * 2); ctx.fill();
          ctx.beginPath(); ctx.arc(pa.mT(rA), pa.mY(0), 4.2, 0, Math.PI * 2); ctx.fill();
        }
      }
    }

    // Elementos animados da Fase 1 vs Fase 2
    var curV = fnV(tCur), curA = fnA(tCur);
    if (s.phase === 1) {
      var col1 = nearCritV ? '#DC2626' : '#00526B';
      drawTangentOn(ps, tCur, curV, col1, 'm = ' + fmt(curV, 1));
      drawSyncedDot(pv, tCur, nearCritV ? '#DC2626' : '#D97706', 'v = ' + fmt(curV, 1));
    } else {
      var col2 = nearCritA ? '#15803D' : '#D97706';
      drawTangentOn(pv, tCur, curA, col2, 'm = ' + fmt(curA, 1));
      drawSyncedDot(pa, tCur, '#15803D', 'a = ' + fmt(curA, 1));
    }

    // Rodapé informativo ao vivo
    ctx.fillStyle = '#334155'; ctx.font = '700 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    var footTxt = s.phase === 1
      ? ('t = ' + fmt(tCur, 2) + ' s  •  Inclinação da tangente em s(t) = ' + fmt(curV, 2) + ' m/s  (= valor em v(t))' + (nearCritV ? '  ★ DERIVADA ZERO!' : ''))
      : ('t = ' + fmt(tCur, 2) + ' s  •  Inclinação da tangente em v(t) = ' + fmt(curA, 2) + ' m/s²  (= valor em a(t))' + (nearCritA ? '  ★ INFLEXÃO (a = 0)!' : ''));
    ctx.fillStyle = (nearCritV || nearCritA) ? '#B91C1C' : '#334155';
    ctx.fillText(footTxt, w / 2, 420);

    byId('val-poli-c1').textContent = fmt(s.c1, 1);
    byId('val-poli-c2').textContent = fmt(s.c2, 1);
    byId('val-poli-c3').textContent = fmt(s.c3, 1);
    if (byId('val-poli-t')) byId('val-poli-t').textContent = fmt(tCur, 2) + ' s';
    if (byId('poli-t')) byId('poli-t').value = String(tCur);
    byId('tel-poli-s').innerHTML = fmt(s.c1, 0) + 't + ' + fmt(s.c2, 1) + 't² + ' + fmt(s.c3, 1) + 't³';
    byId('tel-poli-v').innerHTML = fmt(s.c1, 0) + ' + ' + fmt(2 * s.c2, 1) + 't + ' + fmt(3 * s.c3, 1) + 't²';
    byId('tel-poli-a').innerHTML = fmt(2 * s.c2, 1) + ' + ' + fmt(6 * s.c3, 1) + 't';
    byId('tel-poli-crit').textContent = isDes ? 't* = ???' : (roots.length ? ('t* = ' + roots.map(function (r) { return fmt(r, 2); }).join('; ') + ' s') : 'Nenhum em (0,6)');
    wm(ctx, w, h);
  }

  /* =====================================================================
     3. OTIMIZADOR ENERGÉTICO (960×440) — Decomposição α/v + βv² + Veículo
     ===================================================================== */
  function drawOtm() {
    var sc = setupCanvas('canvas-m4-otm', 960, 440); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.otm;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function cFix(v) { return s.alpha / v; }
    function cAir(v) { return s.beta * v * v; }
    function C(v) { return cFix(v) + cAir(v); }
    function dC(v) { return -s.alpha / (v * v) + 2 * s.beta * v; }
    var vOpt = Math.cbrt(s.alpha / (2 * s.beta));
    var cMin = C(vOpt);
    var cMax = Math.max(C(25), C(135), cMin * 2.35);
    var cLo = 0;

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Otimização Energética — Consumo C(v) = α/v + βv²', 28, 28);

    // Faixa superior: Animação do carro + fluxo aerodinâmico (∝ v²)
    var rx = 28, ry = 40, rw = 904, rh = 68;
    ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(rx, ry, rw, rh, 12); ctx.fill(); ctx.stroke();
    // Pista
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(rx + 2, ry + rh - 20, rw - 4, 18, [0, 0, 10, 10]); ctx.fill();
    ctx.fillStyle = '#FDE047';
    var dashOff = ((s.road % 48) + 48) % 48;
    for (var dx = -dashOff; dx < rw - 20; dx += 48) {
      if (rx + dx >= rx + 6) ctx.fillRect(rx + dx, ry + rh - 12, 22, 3);
    }

    // Carro estilizado + linhas de vento (arrasto)
    var carX = rx + 250, carY = ry + rh - 22;
    var airFrac = Math.min(1, cAir(s.v) / Math.max(1, cAir(135)));
    ctx.save();
    ctx.strokeStyle = 'rgba(220,38,38,' + (0.2 + airFrac * 0.65).toFixed(2) + ')';
    ctx.lineWidth = 1.5 + airFrac * 2;
    var nLines = 2 + Math.round(airFrac * 5);
    for (var wl = 0; wl < nLines; wl++) {
      var wy = ry + 14 + wl * (34 / Math.max(1, nLines - 1));
      var wxStart = carX + 42 - ((s.wind * 1.4 + wl * 29) % 100);
      ctx.beginPath(); ctx.moveTo(wxStart + 28, wy); ctx.lineTo(wxStart - 10 - airFrac * 26, wy); ctx.stroke();
    }
    // Carroceria
    ctx.translate(carX, carY);
    var isOpt = !isDes && Math.abs(s.v - vOpt) < 2.5;
    ctx.fillStyle = isOpt ? '#15803D' : (s.v > vOpt ? '#B91C1C' : '#00526B');
    ctx.beginPath(); ctx.roundRect(-34, -15, 68, 13, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-18, -26, 36, 13, 6); ctx.fill();
    ctx.fillStyle = '#BAE6FD';
    ctx.beginPath(); ctx.roundRect(-13, -23, 12, 8, 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(2, -23, 12, 8, 2); ctx.fill();
    [-20, 20].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, -1, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, -1, 2.5, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();

    // HUD na faixa do carro: decomposição das perdas + autonomia
    var cc = C(s.v), cf = cFix(s.v), ca = cAir(s.v), sl = dC(s.v);
    var pctFix = (cf / cc) * 100, pctAir = (ca / cc) * 100;
    var hudX = rx + 420, hudY = ry + 11, hudW = 468;
    ctx.textAlign = 'left'; ctx.font = '800 11px sans-serif'; ctx.fillStyle = '#1E293B';
    ctx.fillText('Decomposição das perdas em ' + s.v + ' km/h  •  Autonomia (60 kWh): ' + fmt(60000 / cc, 0) + ' km', hudX, hudY + 8);
    // Barra empilhada
    var barW = hudW - 10, barH = 16;
    ctx.fillStyle = '#2563EB';
    ctx.beginPath(); ctx.roundRect(hudX, hudY + 16, barW * (pctFix / 100), barH, [4, 0, 0, 4]); ctx.fill();
    ctx.fillStyle = '#DC2626';
    ctx.beginPath(); ctx.roundRect(hudX + barW * (pctFix / 100), hudY + 16, barW * (pctAir / 100), barH, [0, 4, 4, 0]); ctx.fill();
    ctx.font = '700 10px ui-monospace, monospace';
    ctx.fillStyle = '#1D4ED8'; ctx.fillText('Fixas (α/v): ' + fmt(pctFix, 0) + '%', hudX, hudY + 44);
    ctx.fillStyle = '#B91C1C'; ctx.textAlign = 'right'; ctx.fillText('Arrasto (βv²): ' + fmt(pctAir, 0) + '%', hudX + barW, hudY + 44);

    // Gráfico principal com as 3 curvas (α/v, βv², Total)
    var gx = 72, gy = 132, gw = 824, gh = 248;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 42, gy - 12, gw + 62, gh + 52, 12); ctx.fill(); ctx.stroke();
    function mV(vv) { return gx + ((vv - 20) / 120) * gw; }
    function mC(ccVal) { return gy + gh - ((ccVal - cLo) / (cMax - cLo)) * gh; }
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
    ctx.fillText('v (km/h)', gx + gw / 2, gy + gh + 27);
    ctx.textAlign = 'left'; ctx.fillText('C (Wh/km)', gx + 8, gy + 10);

    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    // Curva α/v (azul tracejada)
    ctx.strokeStyle = 'rgba(37,99,235,0.65)'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]); ctx.beginPath();
    for (var k1 = 0; k1 <= 100; k1++) { var v1 = 22 + (k1 / 100) * 116; if (k1 === 0) ctx.moveTo(mV(v1), mC(cFix(v1))); else ctx.lineTo(mV(v1), mC(cFix(v1))); }
    ctx.stroke();
    // Curva βv² (vermelha tracejada)
    ctx.strokeStyle = 'rgba(220,38,38,0.65)'; ctx.lineWidth = 2; ctx.beginPath();
    for (var k2 = 0; k2 <= 100; k2++) { var v2 = 22 + (k2 / 100) * 116; if (k2 === 0) ctx.moveTo(mV(v2), mC(cAir(v2))); else ctx.lineTo(mV(v2), mC(cAir(v2))); }
    ctx.stroke(); ctx.setLineDash([]);

    // Curva Total C(v)
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.4; ctx.beginPath();
    for (var k = 0; k <= 100; k++) { var vv = 22 + (k / 100) * 116; if (k === 0) ctx.moveTo(mV(vv), mC(C(vv))); else ctx.lineTo(mV(vv), mC(C(vv))); }
    ctx.stroke();

    // Linha do ótimo
    if (!isDes && vOpt >= 20 && vOpt <= 140) {
      ctx.setLineDash([4, 3]); ctx.strokeStyle = '#15803D'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(mV(vOpt), gy); ctx.lineTo(mV(vOpt), gy + gh); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mV(vOpt), mC(cMin), isOpt ? 9 : 6.2, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      var optTxt = 'Ótimo: ' + fmt(vOpt, 1) + ' km/h (' + fmt(cMin, 1) + ' Wh/km)';
      var optW = ctx.measureText(optTxt).width + 12;
      ctx.fillStyle = 'rgba(240,253,244,0.95)';
      ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.roundRect(mV(vOpt) - optW / 2, mC(cMin) - 31, optW, 19, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#15803D';
      ctx.fillText(optTxt, mV(vOpt), mC(cMin) - 18);
    }

    // Ponto atual e tangente colorida pelo sinal de C'(v)
    var tanCol = isOpt ? '#15803D' : (sl < 0 ? '#D97706' : '#DC2626');
    if (isOpt) {
      ctx.fillStyle = 'rgba(21,128,61,0.22)';
      ctx.beginPath(); ctx.arc(mV(s.v), mC(cc), 16, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = tanCol; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(mV(s.v - 16), mC(cc - sl * 16)); ctx.lineTo(mV(s.v + 16), mC(cc + sl * 16)); ctx.stroke();
    ctx.fillStyle = tanCol; ctx.beginPath(); ctx.arc(mV(s.v), mC(cc), 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
    ctx.restore();

    // Legenda inferior
    ctx.font = '800 11px sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#00526B'; ctx.fillText('— Total C(v)', 72, 424);
    ctx.fillStyle = '#2563EB'; ctx.fillText('-- Fixas α/v', 180, 424);
    ctx.fillStyle = '#DC2626'; ctx.fillText('-- Arrasto βv²', 284, 424);
    ctx.fillStyle = tanCol; ctx.textAlign = 'right';
    ctx.fillText(isOpt ? '★ Tangente horizontal: C′(v*) = 0 (mínimo!)' : (sl < 0 ? 'C′(v) < 0: acelerar ainda reduz o consumo' : 'C′(v) > 0: arrasto domina, consumo sobe!'), 896, 424);

    byId('val-otm-v').textContent = Math.round(s.v) + ' km/h';
    byId('tel-otm-c').textContent = fmt(cc, 1) + ' Wh/km';
    byId('tel-otm-dc').textContent = fmt(sl, 3);
    byId('tel-otm-opt').textContent = isDes ? '??? km/h' : (fmt(vOpt, 1) + ' km/h');
    byId('tel-otm-st').textContent = isOpt ? 'No ponto ótimo!' : (s.v < vOpt ? 'Abaixo do ótimo' : 'Acima (arrasto)');
    wm(ctx, w, h);
  }

  function redraw() {
    if (activeLab === 'tangente') drawTan();
    else if (activeLab === 'poli') drawPoli();
    else drawOtm();
  }

  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var keep = false;

    if (activeLab === 'tangente' && state.tan.playing) {
      keep = true;
      if (state.tan.hold > 0) {
        state.tan.hold -= dt;
        if (state.tan.hold <= 0) { state.tan.dt = 2.8; }
      } else {
        // Redução exponencial suave: dá tempo de ver tanto secante larga quanto o limite!
        state.tan.dt = state.tan.dt * Math.pow(0.45, dt) - 0.02 * dt;
        if (state.tan.dt <= 0.05) {
          state.tan.dt = 0.05;
          state.tan.playing = false;
          if (byId('btn-tan-play')) byId('btn-tan-play').textContent = '▶ Animar Δt → 0';
          keep = false;
        }
      }
      byId('tan-dt').value = String(state.tan.dt.toFixed(2));
      drawTan();
    } else if (activeLab === 'poli' && state.poli.playing) {
      keep = true;
      state.poli.pulsePhase += dt;
      var roots = polyRoots(state.poli);
      var rA = accelRoot(state.poli);
      var nearRoot = (state.poli.phase === 1 && roots.some(function (r) { return Math.abs(state.poli.t - r) < 0.22; })) ||
                     (state.poli.phase === 2 && rA !== null && Math.abs(state.poli.t - rA) < 0.22);
      var spd = nearRoot ? 0.38 : 1.05;
      state.poli.t += dt * spd;
      if (state.poli.t >= 6) {
        if (state.poli.phase === 1) {
          state.poli.phase = 2;
          state.poli.t = 0;
        } else {
          state.poli.t = 6;
          state.poli.playing = false;
          if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '▶ Animar';
          keep = false;
        }
      }
      drawPoli();
    } else if (activeLab === 'otm') {
      // Carro sempre rola suavemente se playing; vento/estrada só animam em autoplay para poupar CPU
      if (state.otm.playing) {
        keep = true;
        var vOpt = Math.cbrt(state.otm.alpha / (2 * state.otm.beta));
        var nearOpt = Math.abs(state.otm.v - vOpt) < 5;
        state.otm.v += dt * (nearOpt ? 9 : 22);
        if (state.otm.v >= 135) {
          state.otm.v = 135;
          state.otm.playing = false;
          if (byId('btn-otm-play')) byId('btn-otm-play').textContent = '▶ Varrer Velocidades';
          keep = false;
        }
        state.otm.road += state.otm.v * dt * 1.4;
        state.otm.wind += state.otm.v * dt * 1.8;
        byId('otm-v').value = String(Math.round(state.otm.v));
        drawOtm();
      }
    }

    if (keep) rafId = requestAnimationFrame(tick);
    else { rafId = null; lastTs = null; }
  }

  function startLoop() { if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } }
  function stopAllAnims() {
    state.tan.playing = false; state.poli.playing = false; state.otm.playing = false;
    if (byId('btn-tan-play')) byId('btn-tan-play').textContent = '▶ Animar Δt → 0';
    if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '▶ Animar';
    if (byId('btn-otm-play')) byId('btn-otm-play').textContent = '▶ Varrer Velocidades';
  }
  function selectLab(id) {
    activeLab = id;
    stopAllAnims();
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
          { l: 'Máximo local: $v = 0$ e $a = d^2s/dt^2 < 0$', i: 'Máximo (1/2)' },
          { l: 'Mínimo local: $v = 0$ e $a = d^2s/dt^2 > 0$', i: 'Mínimo (2/2)' }
        ];
        st.crit = (st.crit + 1) % 2; stepG('m4-crit', st.crit, false);
        byId('ltx-m4-crit').innerHTML = list[st.crit].l; byId('ind-m4-crit').textContent = list[st.crit].i; rM(byId('ltx-m4-crit'));
      },
      'm4-otm': function () {
        var list = [
          { cx: 188, cy: 112, t: [150,112,226,112], cor: '#15803D', lbl: 'Mínimo ótimo (v*)', l: '$v^* = 73{,}7\\,\\text{km/h} \\implies C\'(v^*) = 0$ (mínimo)', i: 'Ótimo (1/3)' },
          { cx: 94.3, cy: 87.4, t: [74,71,114,104], cor: '#D97706', lbl: 'Baixa veloc. (perdas fixas)', l: '$v = 40\\,\\text{km/h}$: $C\'(v) < 0$ (desce se acelerar)', i: 'Baixa v (2/3)' },
          { cx: 294.8, cy: 77.2, t: [276,94,314,60], cor: '#B91C1C', lbl: 'Alta veloc. (arrasto v²)', l: '$v = 120\\,\\text{km/h}$: $C\'(v) > 0$ (arrasto domina!)', i: 'Alta v (3/3)' }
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
      { ex: 'Abaixo de $v^*$, $C\'(v) < 0$: as perdas fixas do sistema ainda dominam o consumo por km.', ch: 'Acima de $v^*$, qual é o sinal de $C\'(v)$ e por quê?', re: '<strong>Positivo ($C\' > 0$)</strong>: o arrasto aerodinâmico ($\\propto v^2$) faz o consumo subir!' },
      { ex: 'Em veículos com maior arrasto ou massa ($\\beta$ maior), a velocidade ótima $v^*$ diminui.', ch: 'Se $\\beta$ dobra mantendo $\\alpha$ fixo, $v^*$ aumenta ou diminui?', re: '<strong>Diminui</strong> pelo fator $1/\\sqrt[3]{2} \\approx 0{,}79$.' },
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
        { titulo: 'Anime o limite $\\Delta t \\to 0$', subitens: ['Clique em <strong>Animar Δt → 0</strong> ou use os presets ($2{,}0$, $0{,}5$, $0{,}05\\,\\text{s}$).'] },
        { titulo: 'Observe a Lupa em torno de P', subitens: ['Veja o erro cair para zero e a curva parecer uma reta localmente.'] },
        { titulo: 'Derive no modo <strong>Desafio</strong>', subitens: ['Para $s(t) = kt^2$, calcule $v(t_0) = 2kt_0$ e valide sua resposta.'] }
      ],
      interacoes: [
        { nome: 'Autoplay Δt → 0', desc: 'Aproxima Q de P suavemente até o limite.' },
        { nome: 'Lupa de zoom local', desc: 'Mostra a linearidade local no ponto de tangência.' },
        { nome: 'Modo Desafio', desc: 'Testa o cálculo exato de $v(t_0)$.' }
      ],
      dica: 'Para $s(t) = k\\,t^2$, a derivada é sempre $v(t) = 2k\\,t$.'
    },
    poli: {
      titulo: 'Polinômio Cinemático (s, v e a)',
      subtitulo: 'Animação parcelada: $v = s\'(t)$ e $a = v\'(t)$ com pontos críticos',
      conceitos: ['<strong>Fase 1 ($s \\to v$):</strong> a inclinação da tangente em $s(t)$ desenha o valor de $v(t)$.', '<strong>Fase 2 ($v \\to a$):</strong> a inclinação da tangente em $v(t)$ desenha o valor de $a(t)$.'],
      passos: [
        { titulo: 'Execute a animação parcelada', subitens: ['Clique em <strong>Animar</strong> para percorrer automaticamente Fase 1 e Fase 2.'] },
        { titulo: 'Observe os pontos vermelhos brilhando', subitens: ['Quando $v = 0$, a tangente em $s(t)$ fica horizontal e ambos os pontos pulsam em destaque.'] },
        { titulo: 'Ache o instante crítico no <strong>Desafio</strong>', subitens: ['Derive $s(t)$, resolva $v(t^*) = 0$ e confira no gráfico.'] }
      ],
      interacoes: [
        { nome: 'Fases 1 e 2', desc: 'Botões rápidos para rever s→v ou v→a separadamente.' },
        { nome: 'Slider de tempo t', desc: 'Permite pausar e inspecionar qualquer ponto.' },
        { nome: 'Modo Desafio', desc: 'Oculta o marcador crítico até você acertar.' }
      ],
      dica: 'Onde $v(t)$ cruza o eixo zero, $s(t)$ apresenta tangente horizontal!'
    },
    otm: {
      titulo: 'Otimizador Energético',
      subtitulo: 'Minimização de $C(v) = \\alpha/v + \\beta v^2$',
      conceitos: ['<strong>Velocidade ótima:</strong> $C\'(v^*) = 0 \\implies v^* = \\sqrt[3]{\\alpha/(2\\beta)}$.', '<strong>Por que existe um mínimo?</strong> $\\alpha/v$ cai com $v$, mas o arrasto $\\beta v^2$ dispara em alta velocidade!'],
      passos: [
        { titulo: 'Varra as velocidades', subitens: ['Clique em <strong>Varrer Velocidades</strong> e observe o vento, a barra de perdas e a autonomia.'] },
        { titulo: 'Encontre o mínimo graficamente', subitens: ['Pare quando a reta tangente ficar horizontal e verde ($C\'(v) = 0$).'] },
        { titulo: 'Otimize analiticamente no <strong>Desafio</strong>', subitens: ['Derive $C(v) = \\alpha/v + \\beta v^2$, iguale a zero e calcule $v^*$.'] }
      ],
      interacoes: [
        { nome: 'Decomposição visual', desc: 'Mostra α/v (azul), βv² (vermelho) e o total C(v).' },
        { nome: 'Carro e arrasto', desc: 'Linhas de vento crescem com v².' },
        { nome: 'Modo Desafio', desc: 'Oculta a linha ótima até validar seu resultado.' }
      ],
      dica: 'Como o arrasto cresce com $v^2$, dirigir muito acima de $v^*$ dispara o consumo por km!'
    }
  };

  function setupDesafio(key, list, apply) {
    function setMode(mode) {
      state[key].mode = mode;
      stopAllAnims();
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
    byId('tan-dt').addEventListener('input', function () { state.tan.dt = +this.value; state.tan.playing = false; if (byId('btn-tan-play')) byId('btn-tan-play').textContent = '▶ Animar Δt → 0'; drawTan(); });
    document.querySelectorAll('[data-tan-dt]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.tan.playing = false; if (byId('btn-tan-play')) byId('btn-tan-play').textContent = '▶ Animar Δt → 0';
        state.tan.dt = +b.getAttribute('data-tan-dt'); byId('tan-dt').value = String(state.tan.dt);
        document.querySelectorAll('[data-tan-dt]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawTan();
      });
    });
    if (byId('btn-tan-play')) byId('btn-tan-play').addEventListener('click', function () {
      if (state.tan.playing) { state.tan.playing = false; this.textContent = '▶ Animar Δt → 0'; }
      else {
        if (state.tan.dt <= 0.12) state.tan.dt = 2.8;
        state.tan.playing = true; this.textContent = '⏸ Pausar'; startLoop();
      }
    });
    if (byId('btn-tan-reset')) byId('btn-tan-reset').addEventListener('click', function () {
      state.tan.playing = false; state.tan.dt = 2.0; state.tan.t0 = 2.0;
      byId('tan-dt').value = '2.0'; byId('tan-t0').value = '2.0';
      if (byId('btn-tan-play')) byId('btn-tan-play').textContent = '▶ Animar Δt → 0';
      drawTan();
    });
    setupDesafio('tan', [{ k: 0.5, t0: 3.0 }, { k: 1.0, t0: 2.5 }, { k: 1.5, t0: 2.0 }, { k: 2.0, t0: 1.5 }], function (ch) {
      state.tan.k = ch.k; state.tan.t0 = ch.t0; byId('tan-t0').value = String(ch.t0);
      byId('tan-chal-enunciado').textContent = 'Para s(t) = ' + fmt(ch.k, 1) + '·t², calcule a velocidade instantânea v(' + fmt(ch.t0, 1) + ').';
    });
    byId('btn-tan-check').addEventListener('click', function () {
      var v = parseBrNum('tan-ans'), fb = byId('tan-feedback'), esp = 2 * state.tan.k * state.tan.t0;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Digite um valor em m/s.'; fb.style.display = 'block'; return; }
      state.tan.tentativas++;
      if (Math.abs(v - esp) <= 0.15) { state.tan.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "tan", true); state.tan.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! v(t₀) = 2·' + fmt(state.tan.k, 1) + '·' + fmt(state.tan.t0, 1) + ' = ' + fmt(esp, 2) + ' m/s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Ainda não. Derive s(t) = k·t² → v(t) = 2k·t.'; }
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
    if (byId('poli-t')) byId('poli-t').addEventListener('input', function () {
      state.poli.t = +this.value; state.poli.playing = false;
      if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '▶ Animar';
      drawPoli();
    });
    if (byId('btn-poli-play')) byId('btn-poli-play').addEventListener('click', function () {
      if (state.poli.playing) { state.poli.playing = false; this.textContent = '▶ Animar'; }
      else {
        if (state.poli.phase === 2 && state.poli.t >= 5.95) { state.poli.phase = 1; state.poli.t = 0; }
        state.poli.playing = true; this.textContent = '⏸ Pausar'; startLoop();
      }
    });
    if (byId('btn-poli-f1')) byId('btn-poli-f1').addEventListener('click', function () {
      state.poli.phase = 1; state.poli.t = 0; state.poli.playing = true;
      if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '⏸ Pausar'; startLoop();
    });
    if (byId('btn-poli-f2')) byId('btn-poli-f2').addEventListener('click', function () {
      state.poli.phase = 2; state.poli.t = 0; state.poli.playing = true;
      if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '⏸ Pausar'; startLoop();
    });
    if (byId('btn-poli-reset')) byId('btn-poli-reset').addEventListener('click', function () {
      state.poli.phase = 1; state.poli.t = 0; state.poli.playing = false;
      if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '▶ Animar'; drawPoli();
    });
    document.querySelectorAll('[data-poli-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-poli-preset').split(',').map(Number);
        state.poli.c1 = p[0]; state.poli.c2 = p[1]; state.poli.c3 = p[2]; state.poli.phase = 1; state.poli.t = 0; state.poli.playing = false;
        if (byId('btn-poli-play')) byId('btn-poli-play').textContent = '▶ Animar';
        byId('poli-c1').value = String(p[0]); byId('poli-c2').value = String(p[1]); byId('poli-c3').value = String(p[2]);
        document.querySelectorAll('[data-poli-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawPoli();
      });
    });
    setupDesafio('poli', [{ c1: 12, c2: -3, c3: 0, esp: 2 }, { c1: 15, c2: -2.5, c3: 0, esp: 3 }, { c1: 0, c2: 6, c3: -1, esp: 4 }, { c1: 12, c2: -1.5, c3: 0, esp: 4 }], function (ch) {
      state.poli.c1 = ch.c1; state.poli.c2 = ch.c2; state.poli.c3 = ch.c3; state.poli.phase = 1; state.poli.t = 0;
      byId('poli-c1').value = String(ch.c1); byId('poli-c2').value = String(ch.c2); byId('poli-c3').value = String(ch.c3);
      byId('poli-chal-enunciado').textContent = 'Ache o instante t* > 0 em que v(t*) = 0 para o polinômio exibido.';
    });
    byId('btn-poli-check').addEventListener('click', function () {
      var ch = state.poli.chal; if (!ch) return;
      var v = parseBrNum('poli-ans'), fb = byId('poli-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Digite um instante em segundos.'; fb.style.display = 'block'; return; }
      state.poli.tentativas++;
      if (Math.abs(v - ch.esp) <= 0.15) { state.poli.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "poli", true); state.poli.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! Ponto crítico em t* = ' + fmt(ch.esp, 2) + ' s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Ainda não. Derive s(t) e resolva v(t*) = 0.'; }
      fb.style.display = 'block'; byId('poli-score').textContent = 'Acertos: ' + state.poli.acertos + ' / ' + state.poli.tentativas; drawPoli();
    });
    byId('btn-poli-hint').addEventListener('click', function () {
      var fb = byId('poli-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: v(t) = ' + fmt(state.poli.c1, 0) + ' + ' + fmt(2 * state.poli.c2, 1) + 't + ' + fmt(3 * state.poli.c3, 1) + 't² = 0.'; fb.style.display = 'block';
    });

    // Otimizador
    byId('otm-v').addEventListener('input', function () {
      state.otm.v = +this.value; state.otm.playing = false;
      if (byId('btn-otm-play')) byId('btn-otm-play').textContent = '▶ Varrer Velocidades';
      drawOtm();
    });
    if (byId('btn-otm-play')) byId('btn-otm-play').addEventListener('click', function () {
      if (state.otm.playing) { state.otm.playing = false; this.textContent = '▶ Varrer Velocidades'; }
      else {
        if (state.otm.v >= 134) state.otm.v = 25;
        state.otm.playing = true; this.textContent = '⏸ Pausar'; startLoop();
      }
    });
    if (byId('btn-otm-opt')) byId('btn-otm-opt').addEventListener('click', function () {
      state.otm.playing = false; if (byId('btn-otm-play')) byId('btn-otm-play').textContent = '▶ Varrer Velocidades';
      state.otm.v = Math.round(Math.cbrt(state.otm.alpha / (2 * state.otm.beta)));
      byId('otm-v').value = String(state.otm.v);
      drawOtm();
    });
    if (byId('btn-otm-reset')) byId('btn-otm-reset').addEventListener('click', function () {
      state.otm.playing = false; state.otm.v = 25; byId('otm-v').value = '25';
      if (byId('btn-otm-play')) byId('btn-otm-play').textContent = '▶ Varrer Velocidades';
      drawOtm();
    });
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
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Digite uma velocidade em km/h.'; fb.style.display = 'block'; return; }
      state.otm.tentativas++;
      if (Math.abs(v - esp) <= 1.5) { state.otm.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "otm", true); state.otm.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! v* = ∛(α/(2β)) = ' + fmt(esp, 1) + ' km/h.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m4", "desafio", false); fb.textContent = 'Ainda não. Resolva −α/v² + 2βv = 0 → v* = ∛(α / (2β)).'; }
      fb.style.display = 'block'; byId('otm-score').textContent = 'Acertos: ' + state.otm.acertos + ' / ' + state.otm.tentativas; drawOtm();
    });
    byId('btn-otm-hint').addEventListener('click', function () {
      var fb = byId('otm-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: v³ = ' + state.otm.alpha + ' ÷ ' + fmt(2 * state.otm.beta, 3) + ' = ' + fmt(state.otm.alpha / (2 * state.otm.beta), 0) + '. Tire a raiz cúbica!'; fb.style.display = 'block';
    });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') selectLab(activeLab); });
    selectLab('tangente');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
