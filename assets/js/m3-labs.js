/* =========================================================================
   CFIS — Módulo M3 • Laboratório Interativo (4 Bancadas 960px + Desafio)
   1. Anatomia MUV (Pista + s×t, v×t, a×t + Desafio)
   2. Inversão de Sentido v=0 (Acelerado vs Retardado + Desafio)
   3. Torricelli / Radar (Frenagem crítica + Desafio)
   4. Rebocadores A × H (Área sob v×t + Desafio)
   + 5 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M3 (5 tópicos × 5 pares = 25 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'anatomia';
  var rafId = null, lastTs = null;
  var state = {
    ana: { s0: 0, v0: 4, a: 2, t: 0, tmax: 8, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    inv: { v0: 15, a: -3, t: 0, tmax: 10, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    fre: { v0: 30, a: -5, dist: 50, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null, radarStamped: false, radarFlash: 0 },
    reb: { t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null }
  };

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 1)); }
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
  function drawCar(ctx, x, y, color, dir) {
    ctx.save(); ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15,23,42,0.16)'; ctx.beginPath(); ctx.ellipse(0, 11, 22, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(-22, -4, 44, 14, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-12, -13, 24, 11, 4); ctx.fill();
    ctx.fillStyle = '#E0F2FE'; ctx.fillRect(-8, -10, 16, 6);
    ctx.fillStyle = '#FDE047'; ctx.fillRect(dir < 0 ? -22 : 19, 1, 3, 4.5);
    [-13, 13].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, 10, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, 10, 2, 0, Math.PI * 2); ctx.fill();
    });
    ctx.restore();
  }
  function drawVec(ctx, x1, y, x2, color, lbl) {
    var len = Math.abs(x2 - x1);
    if (len < 6) return;
    var dir = x2 > x1 ? 1 : -1;
    var lw = 3;
    var hs = Math.min(len * 0.65, 9.5);
    var hw = Math.max(hs * 0.52, lw * 1.15);
    var shaftEnd = Math.max(0, len - hs * 0.85);
    ctx.save(); ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'butt';
    if (shaftEnd > 0.5) {
      ctx.beginPath(); ctx.moveTo(x1, y); ctx.lineTo(x1 + dir * shaftEnd, y); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(x2, y); ctx.lineTo(x2 - dir * hs, y - hw); ctx.lineTo(x2 - dir * hs, y + hw); ctx.closePath(); ctx.fill();
    if (lbl) { ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center'; ctx.fillText(lbl, (x1 + x2) / 2, y - 7); }
    ctx.restore();
  }
  function parseBrNum(id) {
    var s = String(byId(id).value || '').trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }

  /* 1. ANATOMIA DO MUV (960×440) */
  function drawAna() {
    var sc = setupCanvas('canvas-m3-ana', 960, 440); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.ana;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var vCur = s.v0 + s.a * s.t;
    var sCur = s.s0 + s.v0 * s.t + 0.5 * s.a * s.t * s.t;
    var prod = vCur * s.a;
    var regime = Math.abs(s.a) < 1e-6 ? 'MRU' : (Math.abs(vCur) < 0.15 ? 'Inversão' : (prod > 0 ? 'Acelerado' : 'Retardado'));

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Anatomia do MUV — Pista e Gráficos s(t), v(t) e a(t)', 28, 32);

    var px0 = 60, pw = w - 120, ry = 86;
    function mapR(m) { return px0 + ((Math.max(-40, Math.min(180, m)) + 40) / 220) * pw; }
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px0 - 16, ry - 12, pw + 32, 30, 8); ctx.fill();
    for (var m = -20; m <= 160; m += 45) {
      var mx = mapR(m);
      ctx.fillStyle = '#475569'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(m + 'm', mx, ry + 34);
    }
    var carX = mapR(sCur);
    drawCar(ctx, carX, ry - 2, prod > 0 ? '#15803D' : (prod < 0 ? '#B91C1C' : '#00526B'), vCur >= 0 ? 1 : -1);
    drawVec(ctx, carX, ry - 24, carX + vCur * 2.2, '#00526B', 'v');
    if (!isDes && Math.abs(s.a) > 0) drawVec(ctx, carX, ry - 40, carX + s.a * 10, '#D97706', 'a');

    var gW = 266, gH = 198, gY = 178, gap = 36, gx0 = 45;
    function frame(gx, title, yMin, yMax, ticks, unit) {
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(gx, gY - 26, gW, gH + 58, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(title, gx + 14, gY - 8);
      var iX = gx + 44, iW = gW - 60, iY = gY + 6, iH = gH - 12;
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
      ticks.forEach(function (tk) {
        var yy = iY + iH - ((tk - yMin) / (yMax - yMin)) * iH;
        ctx.beginPath(); ctx.moveTo(iX, yy); ctx.lineTo(iX + iW, yy); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
        ctx.fillText(String(tk), iX - 5, yy + 3);
      });
      var yZ = (yMin <= 0 && yMax >= 0) ? (iY + iH - ((0 - yMin) / (yMax - yMin)) * iH) : (iY + iH);
      drawAxesArrows(ctx, iX, iY, iW, iH, yZ);
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      [0, 4, 8].forEach(function (tx) { ctx.fillText(tx + 's', iX + (tx / s.tmax) * iW, iY + iH + 13); });
      ctx.fillStyle = '#1E293B'; ctx.font = '800 9.5px sans-serif';
      ctx.fillText('t (s)', iX + iW / 2, iY + iH + 25);
      ctx.textAlign = 'left'; ctx.fillText(unit, iX + 5, iY + 9);
      return {
        t: function (tv) { return iX + (tv / s.tmax) * iW; },
        y: function (yv) { return iY + iH - ((yv - yMin) / (yMax - yMin)) * iH; },
        iX: iX, iY: iY, iW: iW, iH: iH
      };
    }

    var gs = frame(gx0, 'Posição × Tempo (s × t)', -40, 180, [-40, 0, 80, 160], 's (m)');
    ctx.save(); ctx.beginPath(); ctx.rect(gs.iX, gs.iY, gs.iW, gs.iH); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3; ctx.beginPath();
    for (var i = 0; i <= 40; i++) {
      var ti = (i / 40) * s.tmax, si = s.s0 + s.v0 * ti + 0.5 * s.a * ti * ti;
      if (i === 0) ctx.moveTo(gs.t(ti), gs.y(si)); else ctx.lineTo(gs.t(ti), gs.y(si));
    }
    ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(gs.t(s.t), gs.y(sCur), 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    var gv = frame(gx0 + gW + gap, 'Velocidade × Tempo (v × t)', -25, 35, [-20, 0, 20], 'v (m/s)');
    ctx.save(); ctx.beginPath(); ctx.rect(gv.iX, gv.iY, gv.iW, gv.iH); ctx.clip();
    ctx.fillStyle = 'rgba(217,119,6,0.16)';
    ctx.beginPath(); ctx.moveTo(gv.t(0), gv.y(0)); ctx.lineTo(gv.t(0), gv.y(s.v0));
    ctx.lineTo(gv.t(s.t), gv.y(vCur)); ctx.lineTo(gv.t(s.t), gv.y(0)); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gv.t(0), gv.y(s.v0)); ctx.lineTo(gv.t(s.tmax), gv.y(s.v0 + s.a * s.tmax)); ctx.stroke();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(gv.t(s.t), gv.y(vCur), 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    var ga = frame(gx0 + (gW + gap) * 2, 'Aceleração × Tempo (a × t)', -6, 6, [-4, 0, 4], 'a (m/s²)');
    if (isDes) {
      ctx.fillStyle = '#92400E'; ctx.font = '800 12.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Oculto no Desafio!', ga.iX + ga.iW / 2, ga.iY + ga.iH / 2);
      ctx.fillStyle = '#64748B'; ctx.font = '600 10.5px sans-serif';
      ctx.fillText('Leia a inclinação de v × t.', ga.iX + ga.iW / 2, ga.iY + ga.iH / 2 + 18);
    } else {
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(ga.t(0), ga.y(s.a)); ctx.lineTo(ga.t(s.tmax), ga.y(s.a)); ctx.stroke();
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(ga.t(s.t), ga.y(s.a), 5.5, 0, Math.PI * 2); ctx.fill();
    }

    byId('val-m3-s0').textContent = s.s0 + ' m';
    byId('val-m3-v0').textContent = s.v0 + ' m/s';
    byId('val-m3-a').textContent = isDes ? '???' : (fmt(s.a, 1) + ' m/s²');
    byId('tel-m3-t').textContent = fmt(s.t, 1) + ' s';
    byId('tel-m3-s').textContent = fmt(sCur, 1) + ' m';
    byId('tel-m3-v').textContent = fmt(vCur, 1) + ' m/s';
    byId('tel-m3-tipo').textContent = isDes ? '???' : regime;
    wm(ctx, w, h);
  }

  /* 2. INVERSÃO DE SENTIDO (960×420) */
  function drawInv() {
    var sc = setupCanvas('canvas-m3-inv', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.inv;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var vCur = s.v0 + s.a * s.t;
    var sCur = s.v0 * s.t + 0.5 * s.a * s.t * s.t;
    var tInv = Math.abs(s.a) > 1e-6 ? (-s.v0 / s.a) : null;
    var prod = vCur * s.a;
    var reg = Math.abs(s.a) < 1e-6 ? 'MRU' : (Math.abs(vCur) < 0.2 ? 'v = 0!' : (prod > 0 ? 'Acelerado' : 'Retardado'));

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Inversão de Sentido (v = 0) — Acelerado vs. Retardado', 28, 32);

    // Pista superior
    var px0 = 70, pw = w - 140, ry = 92;
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px0 - 16, ry - 12, pw + 32, 30, 8); ctx.fill();
    var carX = px0 + ((Math.max(-60, Math.min(80, sCur)) + 60) / 140) * pw;
    drawCar(ctx, carX, ry - 2, prod > 0 ? '#15803D' : '#B91C1C', vCur >= 0 ? 1 : -1);
    drawVec(ctx, carX, ry - 24, carX + vCur * 3.2, '#00526B', 'v');
    drawVec(ctx, carX, ry - 42, carX + s.a * 12, '#D97706', 'a');

    // Gráfico v x t
    var gx = 78, gy = 160, gw = 810, gh = 210;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(gx - 42, gy - 22, gw + 64, gh + 60, 12); ctx.fill(); ctx.stroke();
    function mT(tv) { return gx + (tv / s.tmax) * gw; }
    function mV(vv) { return gy + gh - ((vv + 25) / 50) * gh; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    [-20, -10, 0, 10, 20].forEach(function (vv) {
      ctx.beginPath(); ctx.moveTo(gx, mV(vv)); ctx.lineTo(gx + gw, mV(vv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(String(vv), gx - 6, mV(vv) + 3.5);
    });
    drawAxesArrows(ctx, gx, gy, gw, gh, mV(0));
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [0, 2, 4, 6, 8, 10].forEach(function (tv) { ctx.fillText(tv + 's', mT(tv), gy + gh + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('t (s)', gx + gw / 2, gy + gh + 28);
    ctx.textAlign = 'left'; ctx.fillText('v (m/s)', gx + 8, gy + 10);

    ctx.save(); ctx.beginPath(); ctx.rect(gx, gy, gw, gh); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(s.v0)); ctx.lineTo(mT(10), mV(s.v0 + s.a * 10)); ctx.stroke();
    if (!isDes && tInv !== null && tInv >= 0 && tInv <= 10) {
      ctx.setLineDash([4, 3]); ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(mT(tInv), gy); ctx.lineTo(mT(tInv), gy + gh); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#B91C1C'; ctx.beginPath(); ctx.arc(mT(tInv), mV(0), 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Inversão: ' + fmt(tInv, 2) + ' s', mT(tInv), mV(0) - 12);
    }
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(s.t), mV(vCur), 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    byId('val-inv-v0').textContent = s.v0 + ' m/s';
    byId('val-inv-a').textContent = fmt(s.a, 1) + ' m/s²';
    byId('tel-inv-t').textContent = isDes ? '??? s' : (tInv !== null && tInv >= 0 ? fmt(tInv, 2) + ' s' : 'Nunca');
    byId('tel-inv-s').textContent = fmt(sCur, 1) + ' m';
    byId('tel-inv-reg').textContent = reg;
    wm(ctx, w, h);
  }

  /* 3. TORRICELLI / RADAR (960×400) */
  function drawFre() {
    var sc = setupCanvas('canvas-m3-fre', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.fre;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var aAbs = Math.abs(s.a);
    var dStop = (s.v0 * s.v0) / (2 * aAbs);
    var tStop = s.v0 / aAbs;
    var tCur = Math.min(s.t, tStop);
    var xCur = s.v0 * tCur - 0.5 * aAbs * tCur * tCur;
    var vCur = Math.max(0, s.v0 - aAbs * tCur);
    var v2Rad = s.v0 * s.v0 - 2 * aAbs * s.dist;
    var vRad = v2Rad > 0 ? Math.sqrt(v2Rad) : 0;
    var cruzou = xCur >= s.dist - 0.05 && dStop > s.dist;
    if (cruzou && !s.radarStamped) { s.radarStamped = true; s.radarFlash = 1.0; }

    var maxM = Math.max(150, dStop + 16, s.dist + 16);
    var px0 = 64, pw = w - 128;
    function mX(m) { return px0 + (m / maxM) * pw; }

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Equação de Torricelli — Frenagem Crítica & Radar', 28, 32);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px ui-monospace, monospace';
    ctx.fillText(isDes ? ('Modo Desafio: v₀ = ' + s.v0 + ' m/s  •  |a| = ' + fmt(aAbs, 1) + ' m/s²  •  d parada = ??? m')
                       : ('v₀ = ' + s.v0 + ' m/s (' + fmt(s.v0 * 3.6, 0) + ' km/h)  •  |a| = ' + fmt(aAbs, 1) + ' m/s²  •  d parada = ' + fmt(dStop, 1) + ' m'), 28, 54);

    // Pista
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px0 - 16, 188, pw + 32, 58, 10); ctx.fill();
    ctx.strokeStyle = '#94A3B8'; ctx.setLineDash([12, 8]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px0, 217); ctx.lineTo(px0 + pw, 217); ctx.stroke(); ctx.setLineDash([]);
    // Marcas de pneu (intensidade de frenagem)
    ctx.fillStyle = 'rgba(30,41,59,0.24)';
    ctx.fillRect(mX(0), 205, Math.max(0, mX(xCur) - mX(0)), 4);
    ctx.fillRect(mX(0), 225, Math.max(0, mX(xCur) - mX(0)), 4);

    // Pórtico do Radar
    var rx = mX(s.dist);
    // Feixe / flash do radar ao cruzar
    if (s.radarFlash > 0.04) {
      ctx.save();
      ctx.fillStyle = 'rgba(253, 224, 71, ' + (s.radarFlash * 0.45).toFixed(2) + ')';
      ctx.beginPath();
      ctx.moveTo(rx, 132);
      ctx.lineTo(rx - 44, 246);
      ctx.lineTo(rx + 44, 246);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = '#B91C1C';
    ctx.fillRect(rx - 3, 128, 6, 118);
    // Câmera do radar no topo
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.roundRect(rx - 14, 122, 28, 14, 4); ctx.fill();
    ctx.fillStyle = s.radarStamped && !isDes ? '#FDE047' : '#EF4444';
    ctx.beginPath(); ctx.arc(rx - 6, 129, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#38BDF8';
    ctx.beginPath(); ctx.arc(rx + 6, 129, 3, 0, Math.PI * 2); ctx.fill();

    // Rótulo do Radar
    ctx.fillStyle = '#B91C1C'; ctx.font = '800 11.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('RADAR (' + s.dist + ' m)', rx, 114);

    // Valor marcado sobre o radar ao passar (permanece visível enquanto freia!)
    if (s.radarStamped && cruzou) {
      var radTxt = isDes ? '📸 ??? km/h' : ('📸 ' + fmt(vRad, 1) + ' m/s (' + fmt(vRad * 3.6, 0) + ' km/h)');
      ctx.font = '800 12px ui-monospace, monospace';
      var rbw = ctx.measureText(radTxt).width + 18;
      var rbx = Math.max(20, Math.min(w - rbw - 20, rx - rbw / 2));
      var rby = 76;
      ctx.fillStyle = '#FEF2F2';
      ctx.strokeStyle = '#DC2626';
      ctx.lineWidth = 2;
      ctx.beginPath(); ctx.roundRect(rbx, rby, rbw, 26, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#991B1B';
      ctx.textAlign = 'center';
      ctx.fillText(radTxt, rbx + rbw / 2, rby + 17);
    } else if (!isDes && tCur >= tStop - 0.01 && dStop <= s.dist) {
      var okTxt = '✓ Parou antes!';
      ctx.font = '800 11.5px sans-serif';
      var obw = ctx.measureText(okTxt).width + 16;
      var obx = Math.max(20, Math.min(w - obw - 20, rx - obw / 2));
      ctx.fillStyle = '#F0FDF4'; ctx.strokeStyle = '#16A34A'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.roundRect(obx, 76, obw, 24, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#15803D'; ctx.fillText(okTxt, obx + obw / 2, 92);
    }

    // Régua de parada
    if (!isDes) {
      var yReg = 294;
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(mX(0), yReg); ctx.lineTo(mX(dStop), yReg); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(mX(0), yReg - 6); ctx.lineTo(mX(0), yReg + 6); ctx.moveTo(mX(dStop), yReg - 6); ctx.lineTo(mX(dStop), yReg + 6); ctx.stroke();
      ctx.fillStyle = '#B45309'; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('d parada = ' + fmt(dStop, 1) + ' m', (mX(0) + mX(dStop)) / 2, yReg + 20);
      // Marcador de parada na pista
      ctx.strokeStyle = '#D97706'; ctx.setLineDash([4, 3]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(mX(dStop), 188); ctx.lineTo(mX(dStop), yReg - 6); ctx.stroke(); ctx.setLineDash([]);
    }

    // Escala de metros
    for (var m = 0; m <= maxM; m += 25) {
      ctx.fillStyle = '#475569'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(m + 'm', mX(m), 264);
    }

    // Carro e velocidade instantânea sobre o carrinho
    var carX = mX(xCur);
    drawCar(ctx, carX, 211, vCur < 0.05 ? '#15803D' : '#00526B', 1);
    // Luz de freio vermelha enquanto freia
    if (vCur > 0.05) {
      ctx.fillStyle = '#EF4444';
      ctx.fillRect(carX - 24, 211, 4, 6);
    }
    // Vetor velocidade sobre o carro
    if (vCur > 0.3) {
      drawVec(ctx, carX, 188, carX + Math.min(82, vCur * 2.1), '#00526B', '');
    }
    // Badge v = ... acima do carrinho (sempre visível e acompanha o carro!)
    var vBadgeTxt = vCur < 0.05 ? 'v = 0,0 m/s (Parado)' : ('v = ' + fmt(vCur, 1) + ' m/s (' + fmt(vCur * 3.6, 0) + ' km/h)');
    ctx.font = '800 11.5px ui-monospace, monospace';
    var vbw = ctx.measureText(vBadgeTxt).width + 14;
    var vbx = Math.max(12, Math.min(w - vbw - 12, carX - vbw / 2));
    var vby = 152;
    // Pequeno ponteiro/conector vertical entre badge e carro
    ctx.strokeStyle = vCur < 0.05 ? '#16A34A' : '#00526B';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(carX, vby + 22); ctx.lineTo(carX, 186); ctx.stroke();
    ctx.fillStyle = vCur < 0.05 ? '#F0FDF4' : '#FFFFFF';
    ctx.strokeStyle = vCur < 0.05 ? '#16A34A' : '#00526B';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(vbx, vby, vbw, 22, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = vCur < 0.05 ? '#15803D' : '#00526B';
    ctx.textAlign = 'center';
    ctx.fillText(vBadgeTxt, vbx + vbw / 2, vby + 15);

    // Barra inferior informativa
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect(px0 - 16, 332, pw + 32, 34, 8); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#334155'; ctx.font = '700 11.5px ui-monospace, monospace';
    ctx.fillText('t = ' + fmt(tCur, 2) + ' s  •  x = ' + fmt(xCur, 1) + ' m  •  v² = v₀² − 2|a|x', px0, 353);
    ctx.textAlign = 'right';
    ctx.fillStyle = s.radarStamped ? '#B91C1C' : '#64748B';
    ctx.fillText(s.radarStamped && !isDes ? ('Registro do radar: ' + fmt(vRad, 1) + ' m/s (' + fmt(vRad * 3.6, 0) + ' km/h)') : 'Aguardando passagem no radar', px0 + pw, 353);

    byId('val-fre-v0').textContent = s.v0 + ' m/s';
    byId('val-fre-a').textContent = fmt(aAbs, 1) + ' m/s²';
    byId('val-fre-d').textContent = s.dist + ' m';
    byId('tel-fre-dp').textContent = isDes ? '??? m' : (fmt(dStop, 1) + ' m');
    byId('tel-fre-tp').textContent = isDes ? '??? s' : (fmt(tStop, 2) + ' s');
    byId('tel-fre-vf').textContent = isDes ? '???' : (fmt(vRad * 3.6, 1) + ' km/h');
    byId('tel-fre-st').textContent = isDes ? 'Em teste' : (dStop <= s.dist ? 'Para antes!' : 'Cruza rápido');
    wm(ctx, w, h);
  }

  /* 4. REBOCADORES A × H (960×420) */
  function drawReb() {
    var sc = setupCanvas('canvas-m3-reb', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.reb;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    function vA(tv) { return tv <= 5 ? 2 * tv : 10; }
    function vH(tv) { return 0.4 * tv; }
    function areaA(tv) { return tv <= 5 ? tv * tv : 25 + 10 * (tv - 5); }
    function areaH(tv) { return 0.5 * tv * vH(tv); }

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Rebocadores A × H — Velocidade, Área sob v(t) e Corrida Paralela', 28, 28);

    // Painel superior: Gráfico v(t)
    var gx = 72, gy = 52, gw = 824, gh = 194;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 12, gw + 58, gh + 44, 12); ctx.fill(); ctx.stroke();
    function mT(tv) { return gx + (tv / 30) * gw; }
    function mV(vv) { return gy + gh - (vv / 14) * gh; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    [0, 4, 8, 10, 12].forEach(function (vv) {
      ctx.beginPath(); ctx.moveTo(gx, mV(vv)); ctx.lineTo(gx + gw, mV(vv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(String(vv), gx - 6, mV(vv) + 3.5);
    });
    drawAxesArrows(ctx, gx, gy, gw, gh, mV(0));
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [0, 5, 10, 15, 20, 25, 30].forEach(function (tv) { ctx.fillText(tv + 's', mT(tv), gy + gh + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('t (s)', gx + gw / 2, gy + gh + 26);
    ctx.textAlign = 'left'; ctx.fillText('v (m/s)', gx + 8, gy + 10);

    var tLim = Math.min(30, s.t);
    var curVA = vA(tLim), curVH = vH(tLim);
    var aA = areaA(tLim), aH = areaH(tLim);

    // Áreas preenchidas até tLim
    ctx.fillStyle = 'rgba(0,82,107,0.16)';
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0));
    for (var i = 0; i <= 60; i++) { var ti = (i / 60) * tLim; ctx.lineTo(mT(ti), mV(vA(ti))); }
    ctx.lineTo(mT(tLim), mV(0)); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(217,119,6,0.20)';
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(tLim), mV(curVH)); ctx.lineTo(mT(tLim), mV(0)); ctx.closePath(); ctx.fill();

    // Curvas completas (fundo tracejado suave) + trecho percorrido (forte)
    ctx.strokeStyle = 'rgba(0,82,107,0.32)'; ctx.lineWidth = 2.2; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(5), mV(10)); ctx.lineTo(mT(30), mV(10)); ctx.stroke();
    ctx.strokeStyle = 'rgba(217,119,6,0.36)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(30), mV(12)); ctx.stroke();
    ctx.setLineDash([]);

    // Trechos percorridos até tLim
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0));
    if (tLim <= 5) ctx.lineTo(mT(tLim), mV(curVA));
    else { ctx.lineTo(mT(5), mV(10)); ctx.lineTo(mT(tLim), mV(10)); }
    ctx.stroke();

    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(tLim), mV(curVH)); ctx.stroke();

    // Marcação do ponto de cruzamento de velocidades (t = 25 s, v = 10 m/s)
    ctx.save();
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(mT(25), mV(10)); ctx.lineTo(mT(25), mV(0)); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#475569'; ctx.beginPath(); ctx.arc(mT(25), mV(10), 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('vA=vH (25s)', mT(25), mV(10) - 10);
    ctx.restore();

    // Linha vertical de varredura do tempo t
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(mT(tLim), gy); ctx.lineTo(mT(tLim), mV(0)); ctx.stroke();
    ctx.setLineDash([]);

    // Partícula AZUL (Rebocador A) evoluindo sobre a curva
    var pAx = mT(tLim), pAy = mV(curVA);
    ctx.fillStyle = 'rgba(0,82,107,0.22)';
    ctx.beginPath(); ctx.arc(pAx, pAy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00526B'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(pAx, pAy, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Partícula LARANJA (Rebocador H) evoluindo sobre a curva
    var pHx = mT(tLim), pHy = mV(curVH);
    ctx.fillStyle = 'rgba(217,119,6,0.24)';
    ctx.beginPath(); ctx.arc(pHx, pHy, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(pHx, pHy, 6.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Rótulos dinâmicos ao lado das partículas (evitando sobreposição)
    ctx.font = '800 10.5px ui-monospace, monospace';
    var lblAlign = tLim > 23 ? 'right' : 'left';
    var dxL = tLim > 23 ? -12 : 12;
    var sep = Math.abs(pAy - pHy) < 18 ? 1 : 0;
    ctx.textAlign = lblAlign;
    ctx.fillStyle = '#00526B';
    ctx.fillText('A: ' + fmt(curVA, 1) + ' m/s', pAx + dxL, pAy - (sep ? (pAy <= pHy ? 8 : -10) : 2));
    ctx.fillStyle = '#B45309';
    ctx.fillText('H: ' + fmt(curVH, 1) + ' m/s', pHx + dxL, pHy + (sep ? (pHy >= pAy ? 12 : -8) : 4));

    // Etiquetas de regime
    ctx.font = '700 10px sans-serif'; ctx.textAlign = 'left';
    ctx.fillStyle = '#00526B';
    ctx.fillText(tLim <= 5 ? 'MUV (arranque)' : 'MRU (10 m/s cte)', mT(5.3), mV(10) - 9);
    ctx.fillStyle = '#B45309';
    ctx.fillText('MUV (a = 0,4 m/s²)', mT(13.5), mV(vH(13.5)) + 16);

    // Painel inferior: Canal paralelo (Deslocamento real = Área acumulada!)
    var cx0 = 72, cw = 824, cy0 = 300, ch = 92;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(cx0 - 38, cy0 - 12, cw + 58, ch + 18, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 11px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Posição real no canal (Δs = área acumulada sob a curva v × t)', cx0, cy0 + 4);
    ctx.textAlign = 'right'; ctx.fillStyle = '#475569'; ctx.font = '700 10.5px ui-monospace, monospace';
    ctx.fillText('t = ' + fmt(tLim, 1) + ' / 30,0 s', cx0 + cw, cy0 + 4);

    function mS(sv) { return cx0 + (sv / 300) * cw; }
    // Grade de metros no canal
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    [0, 50, 100, 150, 200, 250, 300].forEach(function (sv) {
      ctx.beginPath(); ctx.moveTo(mS(sv), cy0 + 16); ctx.lineTo(mS(sv), cy0 + 78); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(sv + 'm', mS(sv), cy0 + 91);
    });

    function drawBoat(x, y, color, label) {
      ctx.save(); ctx.translate(x, y);
      // Casco estilizado de rebocador
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.moveTo(-14, 5); ctx.lineTo(10, 5); ctx.lineTo(18, -2); ctx.lineTo(10, -7); ctx.lineTo(-14, -7);
      ctx.closePath(); ctx.fill();
      // Cabine
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath(); ctx.roundRect(-8, -13, 12, 7, 2); ctx.fill();
      ctx.strokeStyle = color; ctx.lineWidth = 1.4; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 9px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(label, -2, 2);
      ctx.restore();
    }

    // Raia Azul (A)
    var yA = cy0 + 30;
    ctx.fillStyle = 'rgba(0,82,107,0.10)';
    ctx.beginPath(); ctx.roundRect(cx0, yA - 11, cw, 22, 6); ctx.fill();
    ctx.fillStyle = 'rgba(0,82,107,0.28)';
    ctx.beginPath(); ctx.roundRect(cx0, yA - 11, Math.max(0, mS(aA) - cx0), 22, 6); ctx.fill();
    drawBoat(Math.max(cx0 + 14, Math.min(cx0 + cw - 14, mS(aA))), yA + 1, '#00526B', 'A');
    ctx.fillStyle = '#00526B'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    if (!isDes) ctx.fillText(fmt(aA, 0) + ' m', Math.min(cx0 + cw - 48, mS(aA) + 22), yA + 4);

    // Raia Laranja (H)
    var yH = cy0 + 62;
    ctx.fillStyle = 'rgba(217,119,6,0.10)';
    ctx.beginPath(); ctx.roundRect(cx0, yH - 11, cw, 22, 6); ctx.fill();
    ctx.fillStyle = 'rgba(217,119,6,0.30)';
    ctx.beginPath(); ctx.roundRect(cx0, yH - 11, Math.max(0, mS(aH) - cx0), 22, 6); ctx.fill();
    drawBoat(Math.max(cx0 + 14, Math.min(cx0 + cw - 14, mS(aH))), yH + 1, '#D97706', 'H');
    ctx.fillStyle = '#B45309'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    if (!isDes) ctx.fillText(fmt(aH, 0) + ' m', Math.min(cx0 + cw - 48, mS(aH) + 22), yH + 4);

    byId('tel-reb-t').textContent = fmt(tLim, 1) + ' s';
    byId('tel-reb-a').textContent = isDes ? '??? m' : (fmt(aA, 1) + ' m');
    byId('tel-reb-h').textContent = isDes ? '??? m' : (fmt(aH, 1) + ' m');
    byId('tel-reb-dif').textContent = isDes ? '??? m' : (fmt(aA - aH, 1) + ' m');
    wm(ctx, w, h);
  }

  function redraw() {
    if (activeLab === 'anatomia') drawAna();
    else if (activeLab === 'inversao') drawInv();
    else if (activeLab === 'frenagem') drawFre();
    else drawReb();
  }
  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var any = false;
    if (activeLab === 'anatomia' && state.ana.running) {
      state.ana.t += dt; if (state.ana.t >= state.ana.tmax) { state.ana.t = state.ana.tmax; state.ana.running = false; } else any = true; drawAna();
    } else if (activeLab === 'inversao' && state.inv.running) {
      state.inv.t += dt; if (state.inv.t >= state.inv.tmax) { state.inv.t = state.inv.tmax; state.inv.running = false; } else any = true; drawInv();
    } else if (activeLab === 'frenagem' && (state.fre.running || state.fre.radarFlash > 0.01)) {
      if (state.fre.running) {
        state.fre.t += dt; var tS = state.fre.v0 / Math.abs(state.fre.a);
        if (state.fre.t >= tS) { state.fre.t = tS; state.fre.running = false; } else any = true;
      }
      if (state.fre.radarFlash > 0) {
        state.fre.radarFlash = Math.max(0, state.fre.radarFlash - dt * 1.6);
        if (state.fre.radarFlash > 0.01) any = true;
      }
      drawFre();
    } else if (activeLab === 'rebocadores' && state.reb.running) {
      state.reb.t += dt * 4; if (state.reb.t >= 30) { state.reb.t = 30; state.reb.running = false; } else any = true; drawReb();
    }
    if (any) rafId = requestAnimationFrame(tick); else { rafId = null; lastTs = null; }
  }
  function startLoop() { if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } }
  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none'; });
    redraw();
  }

  /* FIGURAS CLICÁVEIS (5 figuras com LaTeX) */
  function initConceitoM3() {
    var st = { vt: 0, sig: 0, gal: 0, tor: 0, ar: 0 };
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
      'm3-vt': function () {
        var list = [
          { y1: 108, y2: 43, tri: '104,93 224,93 224,63', l: '$a > 0$: reta crescente, inclinação $a = \\dfrac{\\Delta v}{\\Delta t}$', i: 'a > 0 (1/3)' },
          { y1: 76, y2: 76, tri: '0,0 0,0 0,0', l: '$a = 0$: reta horizontal (MRU, velocidade constante)', i: 'a = 0 (2/3)' },
          { y1: 43, y2: 108, tri: '104,58 224,58 224,88', l: '$a < 0$: reta decrescente, inclinação negativa', i: 'a < 0 (3/3)' }
        ];
        st.vt = (st.vt + 1) % 3; var d = list[st.vt];
        byId('m3-fig-vtline').setAttribute('y1', String(d.y1)); byId('m3-fig-vtline').setAttribute('y2', String(d.y2));
        byId('m3-fig-v0').setAttribute('y', String(d.y1 + 4));
        byId('m3-fig-vttri').setAttribute('points', d.tri);
        byId('m3-fig-vttri').style.opacity = st.vt === 1 ? '0' : '1';
        byId('m3-fig-vtlbl').style.opacity = st.vt === 1 ? '0' : '1';
        byId('m3-fig-vtdv').style.opacity = st.vt === 1 ? '0' : '1';
        byId('ltx-m3-vt').innerHTML = d.l; byId('ind-m3-vt').textContent = d.i; rM(byId('ltx-m3-vt'));
      },
      'm3-sinais': function () {
        var list = [
          { vx: [180,256], vh: '262,62 251,56 251,68', vt: 'v > 0', ax: [180,246], ah: '252,36 241,30 241,42', at: 'a > 0', r: 'Progressivo ACELERADO (|v| aumenta)', c: '#15803D', l: '$v > 0,\\; a > 0 \\implies v\\cdot a > 0$ (Acelerado)' },
          { vx: [180,256], vh: '262,62 251,56 251,68', vt: 'v > 0', ax: [180,114], ah: '108,36 119,30 119,42', at: 'a < 0', r: 'Progressivo RETARDADO (freando)', c: '#B91C1C', l: '$v > 0,\\; a < 0 \\implies v\\cdot a < 0$ (Retardado)' },
          { vx: [180,104], vh: '98,62 109,56 109,68', vt: 'v < 0', ax: [180,114], ah: '108,36 119,30 119,42', at: 'a < 0', r: 'Retrógrado ACELERADO (|v| aumenta!)', c: '#15803D', l: '$v < 0,\\; a < 0 \\implies v\\cdot a > 0$ (Acelerado!)' },
          { vx: [180,104], vh: '98,62 109,56 109,68', vt: 'v < 0', ax: [180,246], ah: '252,36 241,30 241,42', at: 'a > 0', r: 'Retrógrado RETARDADO (freando)', c: '#B91C1C', l: '$v < 0,\\; a > 0 \\implies v\\cdot a < 0$ (Retardado)' }
        ];
        st.sig = (st.sig + 1) % 4; var d = list[st.sig];
        byId('m3-sig-v').setAttribute('x1', String(d.vx[0])); byId('m3-sig-v').setAttribute('x2', String(d.vx[1]));
        byId('m3-sig-vh').setAttribute('points', d.vh); byId('m3-sig-vt').textContent = d.vt;
        byId('m3-sig-vt').setAttribute('x', String((d.vx[0] + d.vx[1]) / 2));
        byId('m3-sig-a').setAttribute('x1', String(d.ax[0])); byId('m3-sig-a').setAttribute('x2', String(d.ax[1]));
        byId('m3-sig-ah').setAttribute('points', d.ah); byId('m3-sig-at').textContent = d.at;
        byId('m3-sig-at').setAttribute('x', String((d.ax[0] + d.ax[1]) / 2));
        byId('m3-sig-res').textContent = d.r; byId('m3-sig-res').setAttribute('fill', d.c);
        byId('ltx-m3-sinais').innerHTML = d.l; byId('ind-m3-sinais').textContent = 'Caso ' + (st.sig + 1) + '/4'; rM(byId('ltx-m3-sinais'));
      },
      'm3-galileu': function () {
        var list = [
          { l: 'De $0$ a $1\\,\\text{s}$: $\\Delta s_1 = 1\\,d$ ($d = \\tfrac{1}{2}a$)', i: '1º s (1/3)' },
          { l: 'De $1$ a $2\\,\\text{s}$: $\\Delta s_2 = 3\\,d$ (total $4\\,d$)', i: '2º s (2/3)' },
          { l: 'De $2$ a $3\\,\\text{s}$: $\\Delta s_3 = 5\\,d$ (razão $1:3:5$!)', i: '3º s (3/3)' }
        ];
        st.gal = (st.gal + 1) % 3; stepG('m3-galileu', st.gal, true);
        byId('ltx-m3-galileu').innerHTML = list[st.gal].l; byId('ind-m3-galileu').textContent = list[st.gal].i; rM(byId('ltx-m3-galileu'));
      },
      'm3-torricelli': function () {
        var list = [
          { w: 80, tx: 0, t: 'Caso base: v₀ = 15 m/s → d = 22,5 m', l: '$d = \\dfrac{v_0^2}{2|a|} = \\dfrac{15^2}{10} = 22{,}5\\,\\text{m}$', i: 'Base (1/3)' },
          { w: 230, tx: 150, t: 'Dobrou v₀ = 30 m/s → distância QUADRUPLICA (90 m)!', l: '$d = \\dfrac{30^2}{10} = 90\\,\\text{m}$ ($4\\times$ maior!)', i: '2× v₀ (2/3)' },
          { w: 115, tx: 35, t: 'Dobrou frenagem |a| = 10 m/s² → cai pela metade!', l: '$d = \\dfrac{30^2}{20} = 45\\,\\text{m}$ ($\\frac{1}{2}$)', i: '2× |a| (3/3)' }
        ];
        st.tor = (st.tor + 1) % 3; var d = list[st.tor];
        byId('m3-tor-bar').setAttribute('width', String(d.w));
        byId('m3-tor-stop').style.transform = 'translateX(' + d.tx + 'px)';
        byId('m3-tor-lbl').textContent = d.t;
        byId('ltx-m3-torricelli').innerHTML = d.l; byId('ind-m3-torricelli').textContent = d.i; rM(byId('ltx-m3-torricelli'));
      },
      'm3-areas': function () {
        var list = [
          { l: 'Área($v\\times t$) = $\\dfrac{(v_0 + v_f)\\,\\Delta t}{2} = \\Delta s$', i: 'Área v×t (1/2)' },
          { l: 'Área($a\\times t$) = $a\\cdot\\Delta t = \\Delta v$', i: 'Área a×t (2/2)' }
        ];
        st.ar = (st.ar + 1) % 2; stepG('m3-areas', st.ar, false);
        byId('ltx-m3-areas').innerHTML = list[st.ar].l; byId('ind-m3-areas').textContent = list[st.ar].i; rM(byId('ltx-m3-areas'));
      }
    };
    Object.keys(map).forEach(function (k) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return; map[k](); });
      var b = f.querySelector('[data-anim-step="' + k + '"]'); if (b) b.addEventListener('click', function (ev) { ev.stopPropagation(); map[k](); });
    });
  }

  /* BARALHOS EXEMPLO / DESAFIO (5 × 5 = 25 pares) */
  var EXDES_M3 = {
    'm3-t1': [
      { ex: 'Arranque de $0$ a $108\\,\\text{km/h}$ ($30\\,\\text{m/s}$) em $5\\,\\text{s}$: $a_m = 30/5 = \\mathbf{6\\,\\text{m/s}^2}$.', ch: 'Um carro freia de $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$) até parar em $4\\,\\text{s}$. Qual é $a_m$?', re: '$a_m = \\frac{0 - 20}{4} = \\mathbf{-5\\,\\text{m/s}^2}$.' },
      { ex: 'Para $v(t) = 6 + 3t$ (SI), temos $v_0 = 6\\,\\text{m/s}$ e $a = +3\\,\\text{m/s}^2$.', ch: 'Em $t = 4\\,\\text{s}$, qual a velocidade do móvel $v(t) = 6 + 3t$?', re: '$v(4) = 6 + 12 = \\mathbf{18\\,\\text{m/s}}$.' },
      { ex: 'Em $v(t) = 20 - 4t$, a velocidade anula-se em $t = 20/4 = \\mathbf{5\\,\\text{s}}$.', ch: 'Em que instante o móvel $v(t) = -12 + 3t$ passa pelo repouso instantâneo?', re: '$0 = -12 + 3t \\implies t = \\mathbf{4\\,\\text{s}}$.' },
      { ex: 'Um avião precisa de $a = 2{,}5\\,\\text{m/s}^2$ por $32\\,\\text{s}$ a partir do repouso: $v = 2{,}5\\times 32 = \\mathbf{80\\,\\text{m/s}}$ ($288\\,\\text{km/h}$).', ch: 'Com aceleração constante de $4\\,\\text{m/s}^2$, quanto tempo leva para ir de $10$ a $30\\,\\text{m/s}$?', re: '$\\Delta t = \\frac{30-10}{4} = \\mathbf{5\\,\\text{s}}$.' },
      { ex: 'No gráfico $v\\times t$, a inclinação $\\Delta v/\\Delta t$ é exatamente a aceleração escalar $a$.', ch: 'Se uma reta em $v\\times t$ sobe de $5$ para $29\\,\\text{m/s}$ em $6\\,\\text{s}$, quanto vale $a$?', re: '$a = \\frac{29-5}{6} = \\mathbf{4\\,\\text{m/s}^2}$.' }
    ],
    'm3-t2': [
      { ex: 'Em $v(t) = 20 - 5t$ no instante $t = 3\\,\\text{s}$: $v = +5$, $a = -5 \\implies v\\cdot a < 0$ (<strong>retardado</strong>).', ch: 'Classifique $v(t) = 20 - 5t$ em $t = 6\\,\\text{s}$.', re: '$v(6) = -10\\,\\text{m/s}$ e $a = -5\\,\\text{m/s}^2 \\implies v\\cdot a > 0$: retrógrado <strong>acelerado</strong>!' },
      { ex: 'Na subida de um lançamento vertical ($v > 0$, $a = -g < 0$), o movimento é retardado.', ch: 'Na descida do mesmo objeto ($v < 0$, $a = -g < 0$), o movimento é acelerado ou retardado?', re: '<strong>Acelerado!</strong> O módulo da velocidade cresce a cada segundo.' },
      { ex: 'Quando $v$ e $a$ têm sinais opostos, a rapidez $|v|$ está diminuindo.', ch: 'Um carro em marcha à ré ($v = -6\\,\\text{m/s}$) pisa no freio até parar. Qual é o sinal de $a$?', re: '<strong>Positivo ($a > 0$)</strong>, pois precisa se opor ao sentido negativo de $v$.' },
      { ex: 'No vértice de uma parábola $s\\times t$, a velocidade instantânea é $v = 0$, mas $a \\ne 0$!', ch: 'No ponto mais alto de uma bola lançada para cima, sua aceleração é zero?', re: '<strong>Não!</strong> A aceleração da gravidade continua $g \\approx 9{,}8\\,\\text{m/s}^2$ para baixo.' },
      { ex: 'Sempre que um corpo freia, $v$ e $a$ apontam em sentidos opostos — nunca dependa só do sinal de $a$.', ch: 'Para $v = -10\\,\\text{m/s}$ e $a = +2\\,\\text{m/s}^2$, o módulo da velocidade aumenta ou diminui?', re: '<strong>Diminui!</strong> Como $v\\cdot a < 0$, é retardado.' }
    ],
    'm3-t3': [
      { ex: 'Do repouso com $a = 2\\,\\text{m/s}^2$: em $1, 2, 3\\,\\text{s}$ anda $1\\,\\text{m}$, $+3\\,\\text{m}$, $+5\\,\\text{m}$ (razão $1:3:5$).', ch: 'Do repouso, se um corpo percorre $4\\,\\text{m}$ no 1º segundo, quanto percorre no 3º segundo?', re: '$5 \\times 4 = \\mathbf{20\\,\\text{m}}$ (razão $1:3:5$).' },
      { ex: 'Em $s(t) = 10 + 4t + 3t^2$: comparando com $s_0 + v_0t + \\tfrac{1}{2}at^2$, temos $a = \\mathbf{6\\,\\text{m/s}^2}$ (não $3$!).', ch: 'Para $s(t) = 5 - 8t + 2t^2$, identifique $s_0$, $v_0$ e $a$.', re: '$s_0 = 5\\,\\text{m}$, $v_0 = -8\\,\\text{m/s}$ e $a = \\mathbf{+4\\,\\text{m/s}^2}$.' },
      { ex: 'Se $a > 0$, a parábola $s\\times t$ tem concavidade voltada para <strong>cima</strong>.', ch: 'Uma parábola $s\\times t$ com concavidade para baixo indica qual sinal para $a$?', re: '<strong>Negativo ($a < 0$).</strong>' },
      { ex: 'Usando $s = s_0 + v_0t + \\tfrac{1}{2}at^2$ com $s_0 = 0, v_0 = 10, a = 2, t = 5$: $s = 50 + 25 = \\mathbf{75\\,\\text{m}}$.', ch: 'Partindo do repouso com $a = 4\\,\\text{m/s}^2$, qual a distância percorrida em $6\\,\\text{s}$?', re: '$\\Delta s = \\tfrac{1}{2}(4)(6^2) = \\mathbf{72\\,\\text{m}}$.' },
      { ex: 'Um móvel com $v_0 = 12\\,\\text{m/s}$ e $a = -4\\,\\text{m/s}^2$ atinge posição máxima em $t = 3\\,\\text{s}$ ($s_{\\max} = 18\\,\\text{m}$).', ch: 'Quando esse móvel retorna exatamente à posição inicial $s = 0$?', re: 'Por simetria da parábola: $t = 2 \\times 3 = \\mathbf{6\\,\\text{s}}$.' }
    ],
    'm3-t4': [
      { ex: 'Frenagem de $20\\,\\text{m/s}$ com $-5\\,\\text{m/s}^2$: $0 = 400 - 10\\Delta s \\implies \\Delta s = \\mathbf{40\\,\\text{m}}$.', ch: 'Se o carro estivesse a $40\\,\\text{m/s}$ (o dobro!), qual seria a distância de parada?', re: '$\\Delta s = 40^2 / 10 = \\mathbf{160\\,\\text{m}}$ (quadruplica!).' },
      { ex: 'Torricelli $v^2 = v_0^2 + 2a\\Delta s$ é ideal quando o problema não informa o tempo $t$.', ch: 'Um avião acelera do repouso com $a = 4\\,\\text{m/s}^2$ por $200\\,\\text{m}$. Qual velocidade atinge?', re: '$v^2 = 0 + 2(4)(200) = 1600 \\implies v = \\mathbf{40\\,\\text{m/s}}$.' },
      { ex: 'Se o tempo de reação for desprezado, $d_{\\text{parada}} = \\frac{v_0^2}{2|a|}$.', ch: 'Em pista molhada, $|a|$ cai pela metade. O que ocorre com a distância de frenagem?', re: '<strong>Dobra!</strong> Pois $d$ é inversamente proporcional a $|a|$.' },
      { ex: 'Ao passar a $108\\,\\text{km/h}$ ($30\\,\\text{m/s}$) e frear com $-5\\,\\text{m/s}^2$ por $50\\,\\text{m}$: $v^2 = 900 - 500 = 400 \\implies v = \\mathbf{20\\,\\text{m/s}}$.', ch: 'Quanto vale essa velocidade em $\\text{km/h}$?', re: '$20 \\times 3{,}6 = \\mathbf{72\\,\\text{km/h}}$.' },
      { ex: 'Cuidado com sinais: em frenagem no sentido positivo, $a$ é negativo ($-2|a|\\Delta s$).', ch: 'Um foguete sobe com $v_0 = 50\\,\\text{m/s}$ e $a = -10\\,\\text{m/s}^2$ até parar. Qual altura ganha?', re: '$\\Delta s = 50^2 / (2\\cdot 10) = \\mathbf{125\\,\\text{m}}$.' }
    ],
    'm3-t5': [
      { ex: 'No MUV, a área sob $v\\times t$ é um trapézio: $\\Delta s = \\frac{(v_0 + v_f)\\Delta t}{2}$.', ch: 'Um móvel acelera de $4$ a $16\\,\\text{m/s}$ em $5\\,\\text{s}$ com $a$ constante. Qual $\\Delta s$?', re: '$\\Delta s = \\frac{(4+16)\\cdot 5}{2} = \\mathbf{50\\,\\text{m}}$.' },
      { ex: 'A área sob o gráfico $a\\times t$ fornece a variação de velocidade $\\Delta v = a\\cdot\\Delta t$.', ch: 'Se $a = 3\\,\\text{m/s}^2$ atua por $8\\,\\text{s}$ sobre um móvel a $5\\,\\text{m/s}$, qual é $v_f$?', re: '$\\Delta v = 3\\times 8 = 24 \\implies v_f = 5 + 24 = \\mathbf{29\\,\\text{m/s}}$.' },
      { ex: 'A média aritmética $v_m = (v_0 + v_f)/2$ só vale quando a aceleração é <strong>constante (MUV)</strong>.', ch: 'Se um carro vai de $10$ a $30\\,\\text{m/s}$ em MUV, qual é sua velocidade média?', re: '$v_m = (10 + 30)/2 = \\mathbf{20\\,\\text{m/s}}$.' },
      { ex: 'Áreas abaixo do eixo $t$ em $v\\times t$ representam recuo ($-\\Delta s$).', ch: 'Um móvel tem área $+40\\,\\text{m}$ acima do eixo e $-15\\,\\text{m}$ abaixo. Qual $\\Delta s$ e qual distância $d$?', re: '$\\Delta s = \\mathbf{+25\\,\\text{m}}$ e $d = 40 + 15 = \\mathbf{55\\,\\text{m}}$.' },
      { ex: 'Nos rebocadores, o modelo A atinge $10\\,\\text{m/s}$ em $5\\,\\text{s}$ e mantém: em $30\\,\\text{s}$ anda $25 + 250 = \\mathbf{275\\,\\text{m}}$.', ch: 'Quanto anda em $30\\,\\text{s}$ o rebocador H, que sobe linearmente de $0$ a $12\\,\\text{m/s}$?', re: 'Triângulo: $\\Delta s_H = \\frac{30\\times 12}{2} = \\mathbf{180\\,\\text{m}}$.' }
    ]
  };

  /* GUIAS DIDÁTICOS (4 bancadas) */
  var GUIAS_M3 = {
    anatomia: {
      titulo: 'Anatomia do MUV (s, v e a)',
      subtitulo: 'Relações entre $s(t) = s_0 + v_0t + \\tfrac{1}{2}at^2$, $v(t) = v_0 + at$ e $a = \\text{cte}$',
      conceitos: [
        '<strong>Equações do MUV:</strong> $v(t) = v_0 + at$ e $s(t) = s_0 + v_0t + \\tfrac{1}{2}at^2$.',
        '<strong>Regime:</strong> $v\\cdot a > 0$ (acelerado) e $v\\cdot a < 0$ (retardado).'
      ],
      passos: [
        { titulo: 'Configure o movimento inicial', subitens: ['Escolha um perfil pronto ou ajuste $s_0$, $v_0$ e $a$ pelos sliders.'] },
        { titulo: 'Execute e leia os 3 gráficos sincronizados', subitens: ['Clique em <strong>Iniciar</strong> para acompanhar juntos $s(t)$ (parábola), $v(t)$ (reta) e $a(t)$ (patamar).'] },
        { titulo: 'Descubra $a$ no modo <strong>Desafio</strong>', subitens: ['Com o valor de $a$ oculto, meça a inclinação $\\Delta v/\\Delta t$ do gráfico $v\\times t$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Perfis prontos', desc: 'Acelerado, Frenagem e Retrógrado Acelerado.' },
        { nome: '3 gráficos sincronizados', desc: '$s\\times t$, $v\\times t$ e $a\\times t$ com eixos e unidades.' },
        { nome: 'Modo Desafio', desc: 'Pede para calcular $a$ a partir da reta $v\\times t$.' }
      ],
      dica: 'No gráfico $s\\times t$, a concavidade depende do sinal de $a$ (para cima se $a>0$; para baixo se $a<0$).'
    },
    inversao: {
      titulo: 'Inversão de Sentido (v = 0)',
      subtitulo: 'Instante crítico $t_{\\text{inv}} = -v_0/a$',
      conceitos: [
        '<strong>Inversão:</strong> ocorre no exato instante em que $v(t)$ cruza o eixo zero ($v = 0$).',
        '<strong>Antes vs. depois:</strong> de retardado passa a acelerado no sentido oposto.'
      ],
      passos: [
        { titulo: 'Configure aceleração opositora', subitens: ['Ajuste $v_0$ e $a$ com sinais opostos para garantir a parada momentânea.'] },
        { titulo: 'Observe a inversão em tempo real', subitens: ['Pressione <strong>Simular</strong> e acompanhe o vetor $\\vec{v}$ encolher até zero e inverter o sentido.'] },
        { titulo: 'Calcule o instante crítico no <strong>Desafio</strong>', subitens: ['Resolva $t_{\\text{inv}} = -v_0/a$ e confirme se coincide com o ponto de retorno.'] }
      ],
      interacoes: [
        { nome: 'Presets', desc: 'Subida, Recuo e Inversão Rápida.' },
        { nome: 'Vetores v e a', desc: 'Mostram visualmente quando os sinais coincidem ou se opõem.' },
        { nome: 'Modo Desafio', desc: 'Oculta a linha tracejada de inversão até acertar.' }
      ],
      dica: 'Mesmo no instante em que $v = 0$, a aceleração $a$ continua diferente de zero!'
    },
    frenagem: {
      titulo: 'Equação de Torricelli / Radar',
      subtitulo: 'Frenagem crítica: $v^2 = v_0^2 + 2a\\Delta s$',
      conceitos: [
        '<strong>Distância de parada:</strong> $d_{\\text{parada}} = \\frac{v_0^2}{2|a|}$.',
        '<strong>Efeito quadrático:</strong> dobrar $v_0$ quadruplica $d_{\\text{parada}}$.'
      ],
      passos: [
        { titulo: 'Monte o cenário viário', subitens: ['Varie $v_0$, $|a|$ e a posição do radar $d$ na pista.'] },
        { titulo: 'Execute o teste de parada', subitens: ['Clique em <strong>Executar Frenagem</strong> para ver se o veículo para antes ou ultrapassa o radar.'] },
        { titulo: 'Aplique Torricelli no modo <strong>Desafio</strong>', subitens: ['Calcule $d_{\\text{parada}} = v_0^2/(2|a|)$ em metros (com $v_0$ no SI) e verifique.'] }
      ],
      interacoes: [
        { nome: 'Presets', desc: 'Urbano, Rodovia e ABS Seco.' },
        { nome: 'Radar posicionável', desc: 'Mostra a velocidade instantânea ao cruzar o ponto $d$.' },
        { nome: 'Modo Desafio', desc: 'Valida o cálculo de $d_{\\text{parada}}$.' }
      ],
      dica: 'Não esqueça de converter $\\text{km/h}$ para $\\text{m/s}$ ($\\div 3{,}6$) antes de usar Torricelli!'
    },
    rebocadores: {
      titulo: 'Rebocadores A × H (Área sob v × t)',
      subtitulo: 'Comparação entre deslocamentos acumulados via área',
      conceitos: [
        '<strong>Rebocador A:</strong> acelera de $0$ a $10\\,\\text{m/s}$ em $5\\,\\text{s}$ e mantém constante (trapézio).',
        '<strong>Rebocador H:</strong> sobe linearmente de $0$ a $12\\,\\text{m/s}$ em $30\\,\\text{s}$ (triângulo).'
      ],
      passos: [
        { titulo: 'Acompanhe a acumulação de área', subitens: ['Clique em <strong>Reproduzir</strong> e compare o preenchimento das áreas hachuradas em $v\\times t$.'] },
        { titulo: 'Resolva o modo <strong>Desafio</strong>', subitens: ['Calcule geometricamente a área exata até o instante sorteado (retângulo + triângulo) e confira.'] }
      ],
      interacoes: [
        { nome: 'Animação de área', desc: 'Preenche simultaneamente trapézio (A) e triângulo (H).' },
        { nome: 'Modo Desafio', desc: 'Testa leitura geométrica direta em $v\\times t$.' }
      ],
      dica: 'Mesmo terminando mais rápido ($12 > 10\\,\\text{m/s}$), o rebocador H anda bem menos no total ($180\\,\\text{m}$ vs. $275\\,\\text{m}$).'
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
      state[key].chal = ch; state[key].resolvido = false;
      apply(ch);
      byId(key + '-ans').value = ''; byId(key + '-feedback').style.display = 'none';
      redraw();
    }
    document.querySelectorAll('[data-' + key + '-mode]').forEach(function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-' + key + '-mode')); }); });
    byId('btn-' + key + '-new').addEventListener('click', novo);
  }

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM3();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M3);
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && window.CFIS.abrirGuiaBancada && GUIAS_M3[id]) window.CFIS.abrirGuiaBancada(GUIAS_M3[id]);
      });
    });
    if (!byId('canvas-m3-ana')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });

    // Anatomia
    byId('m3-s0').addEventListener('input', function () { state.ana.s0 = +this.value; drawAna(); });
    byId('m3-v0').addEventListener('input', function () { state.ana.v0 = +this.value; drawAna(); });
    byId('m3-a').addEventListener('input', function () { state.ana.a = +this.value; drawAna(); });
    byId('btn-m3-ana-play').addEventListener('click', function () { if (state.ana.t >= state.ana.tmax) state.ana.t = 0; state.ana.running = !state.ana.running; if (state.ana.running) startLoop(); });
    byId('btn-m3-ana-reset').addEventListener('click', function () { state.ana.running = false; state.ana.t = 0; drawAna(); });
    document.querySelectorAll('[data-m3-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-m3-preset').split(',').map(Number);
        state.ana.s0 = p[0]; state.ana.v0 = p[1]; state.ana.a = p[2]; state.ana.t = 0; state.ana.running = false;
        byId('m3-s0').value = String(p[0]); byId('m3-v0').value = String(p[1]); byId('m3-a').value = String(p[2]);
        document.querySelectorAll('[data-m3-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawAna();
      });
    });
    setupDesafio('ana', [{ s0: 0, v0: 4, a: 2.5 }, { s0: 20, v0: 18, a: -3 }, { s0: 0, v0: -4, a: -2 }, { s0: 10, v0: 0, a: 4 }], function (ch) {
      state.ana.s0 = ch.s0; state.ana.v0 = ch.v0; state.ana.a = ch.a; state.ana.t = 0;
      byId('ana-chal-enunciado').textContent = 'No gráfico v × t: parte de v₀ = ' + ch.v0 + ' m/s e em t = 8 s vale ' + (ch.v0 + ch.a * 8) + ' m/s. Calcule a (m/s²).';
    });
    byId('btn-ana-check').addEventListener('click', function () {
      var v = parseBrNum('ana-ans'), fb = byId('ana-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Digite um número (ex.: 2,5 ou -3).'; fb.style.display = 'block'; return; }
      state.ana.tentativas++;
      if (Math.abs(v - state.ana.a) <= 0.25) { state.ana.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "ana", true); state.ana.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! a = ' + fmt(state.ana.a, 1) + ' m/s².'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Tente novamente: a = (v(8) − v(0)) ÷ 8.'; }
      fb.style.display = 'block'; byId('ana-score').textContent = 'Acertos: ' + state.ana.acertos + ' / ' + state.ana.tentativas; drawAna();
    });
    byId('btn-ana-hint').addEventListener('click', function () {
      var fb = byId('ana-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: Δv = ' + fmt(state.ana.a * 8, 1) + ' m/s em 8 s.'; fb.style.display = 'block';
    });

    // Inversão
    byId('inv-v0').addEventListener('input', function () { state.inv.v0 = +this.value; drawInv(); });
    byId('inv-a').addEventListener('input', function () { state.inv.a = +this.value; drawInv(); });
    byId('btn-inv-play').addEventListener('click', function () { if (state.inv.t >= state.inv.tmax) state.inv.t = 0; state.inv.running = true; startLoop(); });
    byId('btn-inv-reset').addEventListener('click', function () { state.inv.running = false; state.inv.t = 0; drawInv(); });
    document.querySelectorAll('[data-inv-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-inv-preset').split(',').map(Number);
        state.inv.v0 = p[0]; state.inv.a = p[1]; state.inv.t = 0; state.inv.running = false;
        byId('inv-v0').value = String(p[0]); byId('inv-a').value = String(p[1]);
        document.querySelectorAll('[data-inv-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawInv();
      });
    });
    setupDesafio('inv', [{ v0: 15, a: -3 }, { v0: -12, a: 3 }, { v0: 18, a: -4.5 }, { v0: 20, a: -2.5 }], function (ch) {
      state.inv.v0 = ch.v0; state.inv.a = ch.a; state.inv.t = 0;
      byId('inv-v0').value = String(ch.v0); byId('inv-a').value = String(ch.a);
      byId('inv-chal-enunciado').textContent = 'Para v₀ = ' + ch.v0 + ' m/s e a = ' + fmt(ch.a, 1) + ' m/s², em qual instante t (s) ocorre v = 0?';
    });
    byId('btn-inv-check').addEventListener('click', function () {
      var v = parseBrNum('inv-ans'), fb = byId('inv-feedback'), esp = -state.inv.v0 / state.inv.a;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Digite um tempo em segundos.'; fb.style.display = 'block'; return; }
      state.inv.tentativas++;
      if (Math.abs(v - esp) <= 0.25) { state.inv.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "inv", true); state.inv.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! Inversão em t = ' + fmt(esp, 2) + ' s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Ainda não. Resolva v₀ + a·t = 0.'; }
      fb.style.display = 'block'; byId('inv-score').textContent = 'Acertos: ' + state.inv.acertos + ' / ' + state.inv.tentativas; drawInv();
    });
    byId('btn-inv-hint').addEventListener('click', function () {
      var fb = byId('inv-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: t = −(' + state.inv.v0 + ') ÷ (' + fmt(state.inv.a, 1) + ').'; fb.style.display = 'block';
    });

    // Frenagem
    byId('fre-v0').addEventListener('input', function () { state.fre.v0 = +this.value; state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0; drawFre(); });
    byId('fre-a').addEventListener('input', function () { state.fre.a = -Math.abs(+this.value); state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0; drawFre(); });
    byId('fre-d').addEventListener('input', function () { state.fre.dist = +this.value; state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0; drawFre(); });
    byId('btn-fre-play').addEventListener('click', function () { state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0; state.fre.running = true; startLoop(); });
    document.querySelectorAll('[data-fre-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-fre-preset').split(',').map(Number);
        state.fre.v0 = p[0]; state.fre.a = -p[1]; state.fre.dist = p[2]; state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0; state.fre.running = false;
        byId('fre-v0').value = String(p[0]); byId('fre-a').value = String(p[1]); byId('fre-d').value = String(p[2]);
        document.querySelectorAll('[data-fre-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawFre();
      });
    });
    setupDesafio('fre', [{ v0: 20, a: -5, d: 50 }, { v0: 30, a: -5, d: 60 }, { v0: 20, a: -4, d: 55 }, { v0: 30, a: -9, d: 40 }], function (ch) {
      state.fre.v0 = ch.v0; state.fre.a = ch.a; state.fre.dist = ch.d; state.fre.t = 0; state.fre.radarStamped = false; state.fre.radarFlash = 0;
      byId('fre-v0').value = String(ch.v0); byId('fre-a').value = String(Math.abs(ch.a)); byId('fre-d').value = String(ch.d);
      byId('fre-chal-enunciado').textContent = 'Para v₀ = ' + ch.v0 + ' m/s e |a| = ' + fmt(Math.abs(ch.a), 1) + ' m/s², qual a distância de parada (m)?';
    });
    byId('btn-fre-check').addEventListener('click', function () {
      var v = parseBrNum('fre-ans'), fb = byId('fre-feedback');
      var esp = (state.fre.v0 * state.fre.v0) / (2 * Math.abs(state.fre.a));
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Digite uma distância em metros.'; fb.style.display = 'block'; return; }
      state.fre.tentativas++;
      if (Math.abs(v - esp) <= Math.max(1, esp * 0.03)) { state.fre.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "fre", true); state.fre.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! d = ' + fmt(esp, 1) + ' m.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Ainda não. Use Torricelli: d = v₀² ÷ (2|a|).'; }
      fb.style.display = 'block'; byId('fre-score').textContent = 'Acertos: ' + state.fre.acertos + ' / ' + state.fre.tentativas; drawFre();
    });
    byId('btn-fre-hint').addEventListener('click', function () {
      var fb = byId('fre-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: ' + state.fre.v0 + '² = ' + (state.fre.v0 * state.fre.v0) + '; divida por ' + fmt(2 * Math.abs(state.fre.a), 1) + '.'; fb.style.display = 'block';
    });

    // Rebocadores
    byId('btn-reb-play').addEventListener('click', function () { if (state.reb.t >= 30) state.reb.t = 0; state.reb.running = true; startLoop(); });
    byId('btn-reb-reset').addEventListener('click', function () { state.reb.running = false; state.reb.t = 0; drawReb(); });
    setupDesafio('reb', [{ who: 'A', t: 30, esp: 275 }, { who: 'H', t: 30, esp: 180 }, { who: 'A', t: 15, esp: 125 }, { who: 'H', t: 20, esp: 80 }], function (ch) {
      state.reb.t = ch.t; state.reb.running = false;
      byId('reb-chal-enunciado').textContent = 'Calcule o deslocamento (área em m) do Rebocador ' + ch.who + ' entre 0 e ' + ch.t + ' s.';
    });
    byId('btn-reb-check').addEventListener('click', function () {
      var ch = state.reb.chal; if (!ch) return;
      var v = parseBrNum('reb-ans'), fb = byId('reb-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Digite a área em metros.'; fb.style.display = 'block'; return; }
      state.reb.tentativas++;
      if (Math.abs(v - ch.esp) <= Math.max(2, ch.esp * 0.03)) { state.reb.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "reb", true); state.reb.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! Δs = ' + ch.esp + ' m.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m3", "desafio", false); fb.textContent = 'Ainda não. Calcule a área sob a curva do rebocador ' + ch.who + '.'; }
      fb.style.display = 'block'; byId('reb-score').textContent = 'Acertos: ' + state.reb.acertos + ' / ' + state.reb.tentativas; drawReb();
    });
    byId('btn-reb-hint').addEventListener('click', function () {
      var ch = state.reb.chal; if (!ch) return;
      var fb = byId('reb-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = ch.who === 'A' ? 'Dica: triângulo de 0 a 5 s (base 5 × alt 10 / 2 = 25 m) + retângulo de 5 s até ' + ch.t + ' s.' : 'Dica: área do triângulo = (base × altura) ÷ 2, com v(' + ch.t + ') = ' + fmt(0.4 * ch.t, 1) + ' m/s.';
      fb.style.display = 'block';
    });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') redraw(); });
    selectLab('anatomia');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
