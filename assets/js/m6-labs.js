/* =========================================================================
   CFIS — Módulo M6 • Vetores & Lançamento Oblíquo
   3 Bancadas 960px (Explorar + Desafio + Sobre + Marca d'água)
   + 4 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M6 (4 tópicos × 5 pares = 20 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'vetores', rafId = null, lastTs = null;
  var state = {
    vet: { v0: 25, ang: 37, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    can: { v0: 20, ang: 45, t: 0, running: false, apexHold: 0, apexShown: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    obs: { v0: 20, ang: 60, xv: 15, hv: 6, t: 0, running: false, showGhost: true, impact: null, splash: 0, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null }
  };

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 2)); }
  function wm(ctx, w, h) { if (window.CFIS && window.CFIS.desenharMarcaDagua) window.CFIS.desenharMarcaDagua(ctx, w, h); }
  function drawArrow(ctx, x1, y1, x2, y2, opts) { if (window.CFIS && window.CFIS.desenharSeta) window.CFIS.desenharSeta(ctx, x1, y1, x2, y2, opts); }
  function setupCanvas(id, lw, lh) {
    var c = byId(id); if (!c) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = lw * dpr; c.height = lh * dpr;
    var ctx = c.getContext('2d'); ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (window.CFIS && window.CFIS.aplicarTemaCanvasAuto) window.CFIS.aplicarTemaCanvasAuto(ctx);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, lw, lh);
    return { ctx: ctx, w: lw, h: lh };
  }
  function parseBrNum(id) { var s = String(byId(id).value || '').trim().replace(',', '.'); return s === '' ? NaN : Number(s); }
  function drawAxesArrows(ctx, x, y, w, h) {
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.lineTo(x + w, y + h); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x - 3.5, y + 2); ctx.lineTo(x + 3.5, y + 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w + 5, y + h); ctx.lineTo(x + w - 2, y + h - 3.5); ctx.lineTo(x + w - 2, y + h + 3.5); ctx.closePath(); ctx.fill();
  }
  function rad(d) { return (d * Math.PI) / 180; }

  /* 1. DECOMPOSIÇÃO VETORIAL */
  function drawVet() {
    var sc = setupCanvas('canvas-m6-vet', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.vet;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var cosA = Math.cos(rad(s.ang)), sinA = Math.sin(rad(s.ang));
    var vx = s.v0 * cosA, vy = s.v0 * sinA;

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Decomposição Vetorial — Componentes v₀ₓ e v₀ᵧ', 28, 32);

    var ox = 140, oy = 326, scPx = 5.4;
    drawAxesArrows(ctx, ox, 66, 380, oy - 66);
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif';
    ctx.fillText('vᵧ (m/s)', ox + 8, 76); ctx.fillText('vₓ (m/s)', ox + 350, oy + 20);

    var ex = ox + vx * scPx, ey = oy - vy * scPx;
    ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ex, oy); ctx.lineTo(ex, ey); ctx.lineTo(ox, ey); ctx.stroke(); ctx.setLineDash([]);
    drawArrow(ctx, ox, oy, ex, oy, { cor: '#00526B', largura: 3.6, cabeca: 11, minLen: 8, rotulo: 'v₀ₓ', offX: -8, offY: 16 });
    drawArrow(ctx, ox, oy, ox, ey, { cor: '#B91C1C', largura: 3.6, cabeca: 11, minLen: 8, rotulo: 'v₀ᵧ', offX: -20, offY: 4 });
    drawArrow(ctx, ox, oy, ex, ey, { cor: '#D97706', largura: 3.8, cabeca: 12, minLen: 8, rotulo: 'v₀', offX: 14, offY: -10 });
    // Arco do ângulo
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.arc(ox, oy, 42, -rad(s.ang), 0); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 12px ui-monospace, monospace'; ctx.fillText(s.ang + '°', ox + 48, oy - 12);

    // Painel lateral
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(580, 76, 336, 250, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 14.5px sans-serif'; ctx.fillText('Relações Trigonométricas', 606, 110);
    var rows = [
      ['Módulo v₀', s.v0 + ' m/s', '#D97706'],
      ['Ângulo θ', s.ang + '°', '#00526B'],
      ['v₀ₓ = v₀ cos θ', isDes ? '??? m/s' : (fmt(vx, 1) + ' m/s'), '#00526B'],
      ['v₀ᵧ = v₀ sin θ', isDes ? '??? m/s' : (fmt(vy, 1) + ' m/s'), '#B91C1C']
    ];
    rows.forEach(function (r, idx) {
      var ry = 148 + idx * 42;
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(602, ry - 20, 292, 32, 8); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.font = '600 12px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(r[0], 614, ry + 1);
      ctx.fillStyle = r[2]; ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(r[1], 882, ry + 1);
    });

    byId('val-vet-v0').textContent = s.v0 + ' m/s'; byId('val-vet-ang').textContent = s.ang + '°';
    byId('tel-vet-vx').textContent = isDes ? '??? m/s' : (fmt(vx, 1) + ' m/s');
    byId('tel-vet-vy').textContent = isDes ? '??? m/s' : (fmt(vy, 1) + ' m/s');
    byId('tel-vet-cos').textContent = fmt(cosA, 2); byId('tel-vet-sin').textContent = fmt(sinA, 2);
    wm(ctx, w, h);
  }

  /* 2. ALVO BALÍSTICO */
  function drawCan() {
    var sc = setupCanvas('canvas-m6-can', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.can, g = 10;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var vx = s.v0 * Math.cos(rad(s.ang)), vy0 = s.v0 * Math.sin(rad(s.ang));
    var tTot = (2 * vy0) / g, A = (s.v0 * s.v0 * Math.sin(2 * rad(s.ang))) / g, H = (vy0 * vy0) / (2 * g);
    var tCur = Math.min(s.t, tTot);
    var xCur = vx * tCur, yCur = Math.max(0, vy0 * tCur - 0.5 * g * tCur * tCur);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Lançamento Oblíquo — Alcance, Altura Máxima e Vetores', 28, 32);

    var gx = 72, gy = 66, gw = 824, gh = 290;
    var xMax = Math.max(60, Math.ceil((s.v0 * s.v0 / g) * 1.08 / 10) * 10);
    var yMax = Math.max(25, Math.ceil((s.v0 * s.v0 / (2 * g)) * 1.15 / 5) * 5);
    function mX(x) { return gx + (x / xMax) * gw; }
    function mY(y) { return gy + gh - (y / yMax) * gh; }
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 12, gw + 58, gh + 54, 12); ctx.fill(); ctx.stroke();
    drawAxesArrows(ctx, gx, gy, gw, gh);
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('x (m)', gx + gw / 2, gy + gh + 28); ctx.textAlign = 'left'; ctx.fillText('y (m)', gx + 8, gy + 10);

    if (!isDes) {
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.8; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (var i = 0; i <= 60; i++) { var ti = (i / 60) * tTot; var xi = vx * ti, yi = vy0 * ti - 0.5 * g * ti * ti; if (i === 0) ctx.moveTo(mX(xi), mY(yi)); else ctx.lineTo(mX(xi), mY(yi)); }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mX(A), mY(0), 6, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('A = ' + fmt(A, 1) + ' m', mX(A), gy + gh + 15);
    } else {
      ctx.fillStyle = '#92400E'; ctx.font = '800 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Trajetória oculta — calcule A = v₀²·sin(2θ) / g', gx + gw / 2, gy + gh / 2);
    }
    var bx = mX(xCur), by = mY(yCur);
    var vyCur = vy0 - g * tCur;
    var tApex = vy0 / g;
    var noApice = Math.abs(tCur - tApex) <= 0.025 || Math.abs(vyCur) <= 0.25;
    var scV = 1.85;
    var vxLen = Math.min(76, vx * scV);
    var vyLen = Math.max(-72, Math.min(72, -vyCur * scV));

    // Marca o ponto de ápice na trajetória
    if (!isDes) {
      ctx.save();
      ctx.strokeStyle = 'rgba(217,119,6,0.35)'; ctx.lineWidth = 1.4; ctx.setLineDash([3, 3]);
      ctx.beginPath(); ctx.moveTo(mX(A / 2), mY(H)); ctx.lineTo(mX(A / 2), gy + gh); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = noApice ? '#D97706' : 'rgba(217,119,6,0.5)';
      ctx.beginPath(); ctx.arc(mX(A / 2), mY(H), noApice ? 4.5 : 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // Guia retangular somente quando vy e v estão visíveis (fora do ápice)
    if (!noApice && Math.abs(vyLen) >= 4) {
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.moveTo(bx + vxLen, by); ctx.lineTo(bx + vxLen, by + vyLen); ctx.lineTo(bx, by + vyLen); ctx.stroke();
      ctx.restore();
    }

    // Halo dourado sutil exatamente no ápice
    if (noApice) {
      ctx.save();
      ctx.fillStyle = 'rgba(217, 119, 6, 0.22)';
      ctx.beginPath(); ctx.arc(bx, by, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(bx - 52, by - 36, 104, 20, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B45309'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Ápice: vᵧ = 0!', bx, by - 22.5);
      ctx.restore();
    }

    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(bx, by, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();

    // Vetores: EXATAMENTE no ponto de máximo, vy e v somem e vx fica laranja;
    // fora do ponto de máximo, vx = azul, vy = verde/vermelho, v = laranja (todos visíveis!)
    if (noApice) {
      drawArrow(ctx, bx, by, bx + vxLen, by, {
        cor: '#D97706', largura: 3.4, cabeca: 10.5, minLen: 2,
        rotulo: 'v = vₓ', offX: 16, offY: 14
      });
    } else {
      var corVy = vyCur >= 0 ? '#15803D' : '#B91C1C';
      drawArrow(ctx, bx, by, bx + vxLen, by, {
        cor: '#00526B', largura: 2.8, cabeca: 9.5, minLen: 2,
        rotulo: 'vₓ', offX: 12, offY: vyCur >= 0 ? 14 : -13
      });
      drawArrow(ctx, bx, by, bx, by + vyLen, {
        cor: corVy, largura: 2.8, cabeca: 9.5, minLen: 1.5,
        rotulo: 'vᵧ', offX: -14, offY: vyLen < 0 ? Math.min(-4, vyLen * 0.1) : Math.max(4, vyLen * 0.1)
      });
      drawArrow(ctx, bx, by, bx + vxLen, by + vyLen, {
        cor: '#D97706', largura: 3.0, cabeca: 10, minLen: 2,
        rotulo: 'v', offX: 12, offY: vyLen < 0 ? -9 : 11
      });
    }

    // Atualizar slider de tempo
    var slT = byId('can-t');
    if (slT) { slT.max = String(tTot.toFixed(2)); slT.value = String(tCur.toFixed(2)); }
    if (byId('val-can-t')) byId('val-can-t').textContent = fmt(tCur, 2) + ' s';

    byId('val-can-v0').textContent = s.v0 + ' m/s'; byId('val-can-ang').textContent = s.ang + '°';
    byId('tel-can-a').textContent = isDes ? '??? m' : (fmt(A, 1) + ' m');
    byId('tel-can-h').textContent = isDes ? '??? m' : (fmt(H, 1) + ' m');
    byId('tel-can-t').textContent = isDes ? '??? s' : (fmt(tTot, 2) + ' s');
    byId('tel-can-ap').textContent = fmt(vx, 1) + ' m/s';
    wm(ctx, w, h);
  }

  /* 3. FOLGA SOBRE VIGA (SP1) — Simulador Industrial Completo (960×420) */
  function drawObs() {
    var sc = setupCanvas('canvas-m6-obs', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.obs, v0 = s.v0, g = 10, xV = s.xv;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var th = rad(s.ang), tanT = Math.tan(th), cosT = Math.cos(th), sinT = Math.sin(th);
    var vx = v0 * cosT, vy0 = v0 * sinT;
    var tTot = (2 * vy0) / g;
    var A = (v0 * v0 * Math.sin(2 * th)) / g;
    var H = (vy0 * vy0) / (2 * g);
    var yV = xV * tanT - (g * xV * xV) / (2 * v0 * v0 * cosT * cosT);
    var folga = yV - s.hv;
    var colide = yV < s.hv && xV < A && xV > 0;
    var tViga = xV / vx;
    var tMaxAnim = colide ? tViga : tTot;
    var tCur = Math.min(s.t, tMaxAnim);

    // Fundo com leve gradiente industrial/céu
    var sky = ctx.createLinearGradient(0, 0, 0, h);
    sky.addColorStop(0, '#F0F9FF');
    sky.addColorStop(1, '#F8FAFC');
    ctx.fillStyle = sky; ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('SP1 Mineração — Lançamento sobre Viga & Bacia de Coleta', 28, 28);
    ctx.fillStyle = '#475569'; ctx.font = '600 11.5px ui-monospace, monospace';
    ctx.fillText('y(x) = x·tan θ − g·x² / (2v₀²·cos²θ)   •   v₀ = ' + v0 + ' m/s   •   θ = ' + s.ang + '°   •   Viga em x = ' + xV + ' m', 28, 46);

    var gx = 68, gy = 64, gw = 836, gh = 292;
    var xMax = Math.max(46, Math.ceil(Math.max(A, 42, xV + 10) / 5) * 5);
    var yMax = Math.max(22, Math.ceil(Math.max(H, s.hv + 4, 20) * 1.12 / 4) * 4);
    function mX(x) { return gx + (x / xMax) * gw; }
    function mY(y) { return gy + gh - (y / yMax) * gh; }

    // Cartão do gráfico
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 8, gw + 56, gh + 50, 12); ctx.fill(); ctx.stroke();

    // Grade sutil e escalas numéricas
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    var stepX = xMax > 60 ? 10 : 5;
    for (var xv = 0; xv <= xMax; xv += stepX) {
      ctx.beginPath(); ctx.moveTo(mX(xv), gy); ctx.lineTo(mX(xv), gy + gh); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(xv + 'm', mX(xv), gy + gh + 14);
    }
    var stepY = yMax > 28 ? 8 : 4;
    for (var yv = 0; yv <= yMax; yv += stepY) {
      ctx.beginPath(); ctx.moveTo(gx, mY(yv)); ctx.lineTo(gx + gw, mY(yv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 9.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(yv + '', gx - 6, mY(yv) + 3.5);
    }
    // Solo industrial hachurado
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(gx, mY(0), gw, 5);
    drawAxesArrows(ctx, gx, gy, gw, gh);
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('x (m)', gx + gw / 2, gy + gh + 28); ctx.textAlign = 'left'; ctx.fillText('y (m)', gx + 6, gy + 10);

    // Bacia de coleta em 34,6 m (faixa alvo 32,0 – 37,2 m)
    var bX1 = mX(32.0), bX2 = mX(37.2), bY = mY(0);
    var acertaBacia = !colide && A >= 32.0 && A <= 37.2;
    ctx.save();
    ctx.fillStyle = acertaBacia ? 'rgba(21,128,61,0.20)' : 'rgba(2,132,199,0.16)';
    ctx.fillRect(bX1, bY - 12, bX2 - bX1, 12);
    ctx.strokeStyle = acertaBacia ? '#15803D' : '#0284C7'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(bX1, bY - 14); ctx.lineTo(bX1, bY); ctx.lineTo(bX2, bY); ctx.lineTo(bX2, bY - 14); ctx.stroke();
    ctx.fillStyle = acertaBacia ? '#15803D' : '#00526B'; ctx.font = '800 10px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('Bacia (34,6 m)', (bX1 + bX2) / 2, bY + 26);
    ctx.restore();

    // Splash na bacia ao acertar!
    if (s.splash > 0.05 && !colide && !isDes) {
      ctx.save();
      var sx = mX(A), sy = mY(0);
      ctx.strokeStyle = acertaBacia ? ('rgba(21,128,61,' + s.splash.toFixed(2) + ')') : ('rgba(100,116,139,' + s.splash.toFixed(2) + ')');
      ctx.lineWidth = 2.2;
      for (var sp = -2; sp <= 2; sp++) {
        var angSp = -Math.PI / 2 + sp * 0.35;
        var radSp = (1 - s.splash) * 34 + 6;
        ctx.beginPath();
        ctx.moveTo(sx + Math.cos(angSp) * 6, sy + Math.sin(angSp) * 4);
        ctx.lineTo(sx + Math.cos(angSp) * radSp, sy + Math.sin(angSp) * radSp * 0.75);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Viga I-Beam industrial com base listrada
    var vxPx = mX(xV), vTopPx = mY(s.hv), vBotPx = mY(0), vW = 22;
    ctx.save();
    // Corpo principal (haste)
    ctx.fillStyle = colide && !isDes ? '#B91C1C' : '#475569';
    ctx.fillRect(vxPx - vW / 2, vTopPx, vW, vBotPx - vTopPx);
    // Faixa central metálica
    ctx.fillStyle = colide && !isDes ? '#FCA5A5' : '#94A3B8';
    ctx.fillRect(vxPx - 4, vTopPx + 4, 8, Math.max(0, vBotPx - vTopPx - 8));
    // Flanges superior/inferior da viga I
    ctx.fillStyle = colide && !isDes ? '#991B1B' : '#1E293B';
    ctx.fillRect(vxPx - vW / 2 - 4, vTopPx, vW + 8, 6);
    ctx.fillRect(vxPx - vW / 2 - 4, vBotPx - 6, vW + 8, 6);
    // Etiqueta da viga
    ctx.fillStyle = '#B91C1C'; ctx.font = '800 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('h=' + fmt(s.hv, 1) + 'm', vxPx, vBotPx + 26);
    ctx.restore();

    // Curva complementar (90° − θ) fantasma para comparação
    if (!isDes && s.showGhost) {
      var thC = rad(90 - s.ang), tanC = Math.tan(thC), cosC = Math.cos(thC);
      ctx.save();
      ctx.strokeStyle = 'rgba(100,116,139,0.42)'; ctx.lineWidth = 2; ctx.setLineDash([6, 5]);
      ctx.beginPath();
      for (var ig = 0; ig <= 80; ig++) {
        var xgi = (ig / 80) * A;
        var ygi = xgi * tanC - (g * xgi * xgi) / (2 * v0 * v0 * cosC * cosC);
        if (ig === 0) ctx.moveTo(mX(xgi), mY(Math.max(0, ygi))); else ctx.lineTo(mX(xgi), mY(Math.max(0, ygi)));
      }
      ctx.stroke();
      ctx.setLineDash([]);
      var yVg = xV * tanC - (g * xV * xV) / (2 * v0 * v0 * cosC * cosC);
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText('Comp. ' + (90 - s.ang) + '°', Math.min(gx + gw - 70, mX(A * 0.5) + 8), Math.max(gy + 16, mY(Math.max(0, (v0 * v0 * Math.pow(Math.sin(thC), 2)) / (2 * g))) - 6));
      if (yVg >= 0 && xV < A) {
        ctx.fillStyle = yVg >= s.hv ? 'rgba(21,128,61,0.5)' : 'rgba(185,28,28,0.55)';
        ctx.beginPath(); ctx.arc(mX(xV), mY(yVg), 4, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }

    // Trajetória principal
    if (!isDes) {
      ctx.save();
      ctx.strokeStyle = colide ? '#DC2626' : '#15803D'; ctx.lineWidth = 3.2; ctx.beginPath();
      var xLimDraw = colide ? xV : A;
      for (var i = 0; i <= 90; i++) {
        var xi = (i / 90) * xLimDraw;
        var yi = xi * tanT - (g * xi * xi) / (2 * v0 * v0 * cosT * cosT);
        if (i === 0) ctx.moveTo(mX(xi), mY(Math.max(0, yi))); else ctx.lineTo(mX(xi), mY(Math.max(0, yi)));
      }
      ctx.stroke();
      // Resto da parábola hipotética após a colisão (tracejado fraco)
      if (colide) {
        ctx.strokeStyle = 'rgba(220,38,38,0.28)'; ctx.lineWidth = 2; ctx.setLineDash([4, 4]); ctx.beginPath();
        for (var i2 = 0; i2 <= 50; i2++) {
          var xi2 = xV + (i2 / 50) * (A - xV);
          var yi2 = xi2 * tanT - (g * xi2 * xi2) / (2 * v0 * v0 * cosT * cosT);
          if (i2 === 0) ctx.moveTo(mX(xi2), mY(Math.max(0, yi2))); else ctx.lineTo(mX(xi2), mY(Math.max(0, yi2)));
        }
        ctx.stroke(); ctx.setLineDash([]);
      }
      ctx.restore();

      // Paquímetro vertical de Folga / Déficit sobre a viga
      if (xV > 0 && xV < A) {
        var yPxV = mY(Math.max(0, yV));
        ctx.save();
        ctx.strokeStyle = folga >= 0 ? '#15803D' : '#DC2626';
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(vxPx + 22, vTopPx); ctx.lineTo(vxPx + 22, yPxV); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(vxPx + 17, vTopPx); ctx.lineTo(vxPx + 27, vTopPx);
        ctx.moveTo(vxPx + 17, yPxV); ctx.lineTo(vxPx + 27, yPxV);
        ctx.stroke();
        var fTxt = (folga >= 0 ? 'Folga +' : 'Colide ') + fmt(folga, 1) + ' m';
        ctx.font = '800 10.5px ui-monospace, monospace';
        var ftw = ctx.measureText(fTxt).width + 12;
        var fbx = Math.min(gx + gw - ftw - 4, vxPx + 30);
        var fby = Math.max(gy + 10, (vTopPx + yPxV) / 2 - 9);
        ctx.fillStyle = folga >= 0 ? '#F0FDF4' : '#FEF2F2';
        ctx.strokeStyle = folga >= 0 ? '#16A34A' : '#DC2626'; ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.roundRect(fbx, fby, ftw, 18, 5); ctx.fill(); ctx.stroke();
        ctx.fillStyle = folga >= 0 ? '#15803D' : '#B91C1C'; ctx.textAlign = 'left';
        ctx.fillText(fTxt, fbx + 6, fby + 12.5);
        ctx.restore();

        // Ponto na posição da viga
        ctx.fillStyle = folga >= 0 ? '#15803D' : '#DC2626';
        ctx.beginPath(); ctx.arc(vxPx, yPxV, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
      }
    } else {
      ctx.fillStyle = '#92400E'; ctx.font = '800 13.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Trajetória oculta — calcule y(' + xV + ') pela equação cartesiana!', gx + gw / 2, gy + gh / 2);
    }

    // Lançador (calha/canhão rotativo em (0, 0))
    ctx.save();
    ctx.translate(mX(0), mY(0));
    ctx.rotate(-th);
    ctx.fillStyle = '#1E293B';
    ctx.beginPath(); ctx.roundRect(-8, -7, 38, 14, 4); ctx.fill();
    ctx.fillStyle = '#D97706';
    ctx.fillRect(24, -5, 6, 10);
    ctx.restore();
    ctx.fillStyle = '#00526B';
    ctx.beginPath(); ctx.arc(mX(0), mY(0), 8, 0, Math.PI * 2); ctx.fill();

    // Projétil animado ao longo da curva + vetor velocidade
    var xp = vx * tCur, yp = Math.max(0, vy0 * tCur - 0.5 * g * tCur * tCur);
    var vyp = vy0 - g * tCur;
    if (s.t > 0.01 && !isDes) {
      var ppx = mX(xp), ppy = mY(yp);
      ctx.fillStyle = colide && tCur >= tViga - 0.01 ? '#DC2626' : '#D97706';
      ctx.beginPath(); ctx.arc(ppx, ppy, 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      // Vetor velocidade instantânea
      if (!(colide && tCur >= tViga - 0.01) && tCur < tTot - 0.02) {
        drawArrow(ctx, ppx, ppy, ppx + vx * 1.9, ppy - vyp * 1.9, { cor: '#00526B', largura: 2.6, cabeca: 8.5, minLen: 3, rotulo: 'v', offX: 10, offY: -8 });
      }
      // Faíscas de colisão!
      if (colide && tCur >= tViga - 0.01 && s.impact) {
        ctx.save();
        for (var sk = 0; sk < 8; sk++) {
          var aSk = Math.PI + (sk - 3.5) * 0.35;
          var dSk = 8 + (1 - s.impact.alpha) * 28;
          ctx.strokeStyle = 'rgba(245,158,11,' + s.impact.alpha.toFixed(2) + ')';
          ctx.lineWidth = 2.4;
          ctx.beginPath(); ctx.moveTo(ppx, ppy); ctx.lineTo(ppx + Math.cos(aSk) * dSk, ppy + Math.sin(aSk) * dSk); ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Mini HUD no canto superior direito do gráfico
    if (!isDes) {
      var hx = gx + gw - 196, hy = gy + 10;
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.roundRect(hx, hy, 186, 62, 8); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left'; ctx.font = '700 10.5px ui-monospace, monospace';
      ctx.fillStyle = folga >= 0 ? '#15803D' : '#B91C1C';
      ctx.fillText(folga >= 0 ? '✓ Viga: PASSA LIVRE' : '✗ Viga: COLIDE!', hx + 10, hy + 18);
      ctx.fillStyle = acertaBacia ? '#15803D' : '#B45309';
      ctx.fillText(acertaBacia ? '✓ Bacia: ACERTOU!' : ('Alcance: ' + fmt(A, 1) + ' m'), hx + 10, hy + 36);
      ctx.fillStyle = '#475569';
      ctx.fillText('Hmax = ' + fmt(H, 1) + ' m  •  t = ' + fmt(tTot, 2) + ' s', hx + 10, hy + 53);
    }

    if (byId('val-obs-v0')) byId('val-obs-v0').textContent = s.v0 + ' m/s';
    byId('val-obs-ang').textContent = s.ang + '°';
    if (byId('val-obs-xv')) byId('val-obs-xv').textContent = s.xv + ' m';
    byId('val-obs-hv').textContent = fmt(s.hv, 1) + ' m';
    byId('tel-obs-y').textContent = isDes ? '??? m' : (fmt(yV, 1) + ' m');
    byId('tel-obs-folga').textContent = isDes ? '??? m' : ((folga >= 0 ? '+' : '') + fmt(folga, 1) + ' m');
    byId('tel-obs-a').textContent = fmt(A, 1) + ' m';
    byId('tel-obs-st').textContent = isDes ? 'Em teste' : (colide ? 'Colide na viga!' : (acertaBacia ? 'Passa & acerta!' : 'Passa livre!'));
    wm(ctx, w, h);
  }

  function redraw() { if (activeLab === 'vetores') drawVet(); else if (activeLab === 'canhao') drawCan(); else drawObs(); }
  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts; var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var keep = false;
    if (activeLab === 'canhao' && state.can.running) {
      keep = true;
      var s = state.can, g = 10, vy0 = s.v0 * Math.sin(rad(s.ang));
      var tTot = (2 * vy0) / g, tApex = vy0 / g;
      if (s.apexHold > 0) {
        s.apexHold -= dt;
        s.t = tApex;
      } else {
        var prevT = s.t;
        s.t += dt;
        if (!s.apexShown && prevT < tApex && s.t >= tApex) {
          s.t = tApex; s.apexHold = 0.45; s.apexShown = true;
        } else if (s.t >= tTot) {
          s.t = tTot; s.running = false; keep = false;
        }
      }
      drawCan();
    } else if (activeLab === 'obstaculo' && (state.obs.running || state.obs.splash > 0.02 || (state.obs.impact && state.obs.impact.alpha > 0.02))) {
      var o = state.obs, go = 10, tho = rad(o.ang), vxo = o.v0 * Math.cos(tho), vyo = o.v0 * Math.sin(tho);
      var tToto = (2 * vyo) / go;
      var Ao = (o.v0 * o.v0 * Math.sin(2 * tho)) / go;
      var yVo = o.xv * Math.tan(tho) - (go * o.xv * o.xv) / (2 * o.v0 * o.v0 * Math.cos(tho) * Math.cos(tho));
      var colideo = yVo < o.hv && o.xv < Ao && o.xv > 0;
      var tVigao = o.xv / vxo;
      var tLim = colideo ? tVigao : tToto;
      if (o.running) {
        o.t += dt;
        if (o.t >= tLim) {
          o.t = tLim; o.running = false;
          if (colideo) o.impact = { alpha: 1.0 };
          else o.splash = 1.0;
        } else keep = true;
      }
      if (o.splash > 0.02) { o.splash = Math.max(0, o.splash - dt * 1.4); if (o.splash > 0.02) keep = true; }
      if (o.impact && o.impact.alpha > 0.02) { o.impact.alpha = Math.max(0, o.impact.alpha - dt * 1.3); if (o.impact.alpha > 0.02) keep = true; }
      drawObs();
    }
    if (keep) rafId = requestAnimationFrame(tick); else { rafId = null; lastTs = null; }
  }
  function startLoop() { if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } }
  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none'; });
    redraw();
  }

  function initConceitoM6() {
    var st = { v: 0, t: 0, a: 0, e: 0 };
    function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
    var map = {
      'm6-vet': function () {
        var l = [
          { ex: 158, ey: 72, lbl: 'θ = 30° • vₓ > vᵧ', ltx: '$\\theta = 30^\\circ$: $v_x = 0{,}87\\,v_0$, $v_y = 0{,}50\\,v_0$', i: '30° (1/3)' },
          { ex: 139, ey: 47, lbl: 'θ = 45° • vₓ = vᵧ', ltx: '$\\theta = 45^\\circ$: $v_x = v_y = 0{,}71\\,v_0$', i: '45° (2/3)' },
          { ex: 114, ey: 28, lbl: 'θ = 60° • vᵧ > vₓ', ltx: '$\\theta = 60^\\circ$: $v_x = 0{,}50\\,v_0$, $v_y = 0{,}87\\,v_0$', i: '60° (3/3)' }
        ];
        st.v = (st.v + 1) % 3; var d = l[st.v];
        byId('m6-v-v0').setAttribute('x2', String(d.ex)); byId('m6-v-v0').setAttribute('y2', String(d.ey));
        byId('m6-v-vx').setAttribute('x2', String(d.ex)); byId('m6-v-vy').setAttribute('y2', String(d.ey));
        byId('m6-v-dashx').setAttribute('x1', String(d.ex)); byId('m6-v-dashx').setAttribute('x2', String(d.ex)); byId('m6-v-dashx').setAttribute('y2', String(d.ey));
        byId('m6-v-dashy').setAttribute('y1', String(d.ey)); byId('m6-v-dashy').setAttribute('y2', String(d.ey)); byId('m6-v-dashy').setAttribute('x2', String(d.ex));
        byId('m6-v-lbl').textContent = d.lbl; byId('ltx-m6-vet').innerHTML = d.ltx; byId('ind-m6-vet').textContent = d.i; rM(byId('ltx-m6-vet'));
      },
      'm6-traj': function () {
        var l = [
          { x: 114, y: 81.5, vy: -30, c: '#15803D', t: 'Subida: vᵧ > 0', ltx: 'Subida: $v_x = v_{0x}$ (cte), $v_y > 0$ diminuindo', i: 'Subida (1/3)' },
          { x: 180, y: 64, vy: 0, c: '#00526B', t: 'Ápice: vᵧ = 0, v = v₀ₓ ≠ 0!', ltx: 'Ápice: $v_y = 0$, mas $v = v_{0x} \\ne 0$!', i: 'Ápice (2/3)' },
          { x: 246, y: 81.5, vy: 30, c: '#B91C1C', t: 'Descida: vᵧ < 0', ltx: 'Descida: $v_x$ constante e $v_y < 0$ crescendo em módulo', i: 'Descida (3/3)' }
        ];
        st.t = (st.t + 1) % 3; var d = l[st.t];
        byId('m6-tr-b').setAttribute('cx', String(d.x)); byId('m6-tr-b').setAttribute('cy', String(d.y));
        byId('m6-tr-vx').setAttribute('x1', String(d.x)); byId('m6-tr-vx').setAttribute('y1', String(d.y)); byId('m6-tr-vx').setAttribute('x2', String(d.x + 38)); byId('m6-tr-vx').setAttribute('y2', String(d.y));
        byId('m6-tr-vy').setAttribute('x1', String(d.x)); byId('m6-tr-vy').setAttribute('y1', String(d.y)); byId('m6-tr-vy').setAttribute('x2', String(d.x)); byId('m6-tr-vy').setAttribute('y2', String(d.y + d.vy)); byId('m6-tr-vy').setAttribute('stroke', d.c);
        byId('m6-tr-vy').setAttribute('marker-end', d.vy < 0 ? 'url(#m6-tr-arr-green)' : (d.vy > 0 ? 'url(#m6-tr-arr-red)' : 'none'));
        byId('m6-tr-lbl').textContent = d.t; byId('m6-tr-lbl').setAttribute('fill', d.c);
        byId('ltx-m6-traj').innerHTML = d.ltx; byId('ind-m6-traj').textContent = d.i; rM(byId('ltx-m6-traj'));
      },
      'm6-alc': function () {
        var l = ['$\\theta = 30^\\circ$: trajetória rasa ($\\sin 60^\\circ = 0{,}87$)', '$\\theta = 45^\\circ$: alcance MÁXIMO ($\\sin 90^\\circ = 1$)', '$\\theta = 60^\\circ$: mais alta, mesmo alcance de $30^\\circ$!'];
        st.a = (st.a + 1) % 3;
        document.querySelectorAll('.conceito-ilustra[data-anim="m6-alc"] .svg-step').forEach(function (el) { var s = +el.getAttribute('data-step'); el.classList.toggle('on', s === st.a); el.classList.toggle('dim', s !== st.a); });
        byId('ltx-m6-alc').innerHTML = l[st.a]; byId('ind-m6-alc').textContent = [30, 45, 60][st.a] + '° (' + (st.a + 1) + '/3)'; rM(byId('ltx-m6-alc'));
      },
      'm6-eq': function () {
        st.e = (st.e + 1) % 2;
        if (st.e === 0) {
          byId('m6-eq-p').setAttribute('d', 'M42 134 Q170 -8 298 134'); byId('m6-eq-p').setAttribute('stroke', '#15803D');
          byId('m6-eq-lbl').textContent = 'θ = 60°: passa com folga!'; byId('m6-eq-lbl').setAttribute('fill', '#15803D');
          byId('ltx-m6-eq').innerHTML = '$\\theta = 60^\\circ$: em $x = 15\\,\\text{m}$, $y \\approx 14{,}7\\,\\text{m} > 6\\,\\text{m}$'; byId('ind-m6-eq').textContent = '60° (1/2)';
        } else {
          byId('m6-eq-p').setAttribute('d', 'M42 134 Q170 64 298 134'); byId('m6-eq-p').setAttribute('stroke', '#B91C1C');
          byId('m6-eq-lbl').textContent = 'θ = 30°: COLIDE na viga!'; byId('m6-eq-lbl').setAttribute('fill', '#B91C1C');
          byId('ltx-m6-eq').innerHTML = '$\\theta = 30^\\circ$: em $x = 15\\,\\text{m}$, $y \\approx 4{,}9\\,\\text{m} < 6\\,\\text{m}$'; byId('ind-m6-eq').textContent = '30° (2/2)';
        }
        rM(byId('ltx-m6-eq'));
      }
    };
    Object.keys(map).forEach(function (k) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return; map[k](); });
      var b = f.querySelector('[data-anim-step="' + k + '"]'); if (b) b.addEventListener('click', function (ev) { ev.stopPropagation(); map[k](); });
    });
  }

  var EXDES_M6 = {
    'm6-t1': [
      { ex: 'Para $v_0 = 25\\,\\text{m/s}$ a $37^\\circ$ ($\\cos=0{,}8,\\;\\sin=0{,}6$): $v_{0x} = \\mathbf{20\\,\\text{m/s}}$ e $v_{0y} = \\mathbf{15\\,\\text{m/s}}$.', ch: 'Para $v_0 = 40\\,\\text{m/s}$ a $60^\\circ$ ($\\cos=0{,}5,\\;\\sin=0{,}87$), ache $v_{0x}$ e $v_{0y}$.', re: '$v_{0x} = \\mathbf{20\\,\\text{m/s}}$ e $v_{0y} \\approx \\mathbf{34{,}6\\,\\text{m/s}}$.' },
      { ex: 'O módulo é recuperado por Pitágoras: $\\sqrt{20^2 + 15^2} = \\mathbf{25\\,\\text{m/s}}$.', ch: 'Se $v_x = 12\\,\\text{m/s}$ e $v_y = 5\\,\\text{m/s}$, qual o módulo de $\\vec{v}$?', re: '$v = \\sqrt{144 + 25} = \\mathbf{13\\,\\text{m/s}}$.' },
      { ex: 'Em $\\theta = 45^\\circ$, $\\sin 45^\\circ = \\cos 45^\\circ \\approx 0{,}71$, portanto $v_{0x} = v_{0y}$.', ch: 'Se $\\theta = 30^\\circ$, qual componente é maior: $v_{0x}$ ou $v_{0y}$?', re: '<strong>$v_{0x}$</strong>, pois $\\cos 30^\\circ \\approx 0{,}87 > \\sin 30^\\circ = 0{,}50$.' },
      { ex: 'Em $\\theta = 90^\\circ$ (lançamento vertical puro), $v_{0x} = 0$ e $v_{0y} = v_0$.', ch: 'Qual é o ângulo quando $v_{0y} = 0$ e $v_{0x} = v_0$?', re: '$\\theta = \\mathbf{0^\\circ}$ (lançamento horizontal).' },
      { ex: 'A direção do vetor é obtida por $\\tan\\theta = v_y/v_x$.', ch: 'Se $v_x = v_y > 0$, qual é o ângulo $\\theta$?', re: '$\\tan\\theta = 1 \\implies \\theta = \\mathbf{45^\\circ}$.' }
    ],
    'm6-t2': [
      { ex: 'No ápice de um lançamento com $v_0 = 20\\,\\text{m/s}$ a $60^\\circ$: $v_y = 0$, mas $v = v_{0x} = \\mathbf{10\\,\\text{m/s}}$.', ch: 'A velocidade no ponto mais alto de um lançamento oblíquo é zero?', re: '<strong>Não!</strong> Resta sempre a componente horizontal $v_{0x}$.' },
      { ex: 'A aceleração durante todo o voo oblíquo é exclusivamente $\\vec{g}$ (vertical para baixo).', ch: 'Quanto vale $a_x$ desprezando a resistência do ar?', re: '$a_x = \\mathbf{0}$ (MRU na direção horizontal).' },
      { ex: 'Tempo total para $v_0 = 20\\,\\text{m/s}$ e $\\theta = 30^\\circ$ ($g=10$): $v_{0y}=10 \\implies t = 2(10)/10 = \\mathbf{2\\,\\text{s}}$.', ch: 'Qual a altura máxima atingida nesse mesmo lançamento?', re: '$H = 10^2/20 = \\mathbf{5\\,\\text{m}}$.' },
      { ex: 'Na subida $v_y > 0$; no ápice $v_y = 0$; na descida $v_y < 0$.', ch: 'Em que ponto da trajetória o módulo da velocidade é mínimo?', re: 'No <strong>ponto mais alto (ápice)</strong>, onde $v = v_{0x}$.' },
      { ex: 'Por simetria, o projétil retorna ao nível do solo com o mesmo módulo $v_0$ e ângulo $-\\theta$.', ch: 'Um chute sai a $25\\,\\text{m/s}$ e $37^\\circ$. Qual é o módulo de $v$ ao retornar ao gramado?', re: '$v = \\mathbf{25\\,\\text{m/s}}$ (sem arrasto).' }
    ],
    'm6-t3': [
      { ex: 'Para $v_0 = 20\\,\\text{m/s}$ e $g=10$: alcance máximo em $45^\\circ$ é $A_{\\max} = 400/10 = \\mathbf{40\\,\\text{m}}$.', ch: 'Qual o alcance em $30^\\circ$ e em $60^\\circ$ com essa mesma velocidade?', re: '$A = 40\\sin 60^\\circ = \\mathbf{34{,}6\\,\\text{m}}$ (iguais!).' },
      { ex: 'Ângulos complementares somam $90^\\circ$: ex. $20^\\circ$ e $70^\\circ$ têm o mesmo alcance $A$.', ch: 'Qual é o ângulo complementar de $28^\\circ$?', re: '$90^\\circ - 28^\\circ = \\mathbf{62^\\circ}$.' },
      { ex: 'Como $A \\propto v_0^2$, dobrar $v_0$ quadruplica o alcance horizontal!', ch: 'Para dobrar o alcance mantendo $\\theta = 45^\\circ$, por quanto devo multiplicar $v_0$?', re: 'Por $\\sqrt{2} \\approx \\mathbf{1{,}41}$.' },
      { ex: 'Entre $30^\\circ$ e $60^\\circ$, o tempo de voo é maior em $60^\\circ$ (pois $\\sin 60^\\circ > \\sin 30^\\circ$).', ch: 'Em qual dos dois ($30^\\circ$ ou $60^\\circ$) o projétil chega mais rápido ao alvo?', re: 'Em $\\mathbf{30^\\circ}$ (trajetória mais baixa e curta).' },
      { ex: 'Se $A = 4H_{\\max}$, então $\\tan\\theta = 1 \\implies \\theta = 45^\\circ$.', ch: 'Para $\\theta = 45^\\circ$ e $A_{\\max} = 80\\,\\text{m}$, qual é $H_{\\max}$?', re: '$H_{\\max} = 80/4 = \\mathbf{20\\,\\text{m}}$.' }
    ],
    'm6-t4': [
      { ex: 'Na equação $y(x) = x\\tan\\theta - \\frac{gx^2}{2v_0^2\\cos^2\\theta}$, para $x = 15\\,\\text{m}$, $v_0=20$ e $\\theta=60^\\circ$: $y \\approx \\mathbf{14{,}7\\,\\text{m}}$.', ch: 'Passa acima de uma viga de $6\\,\\text{m}$ de altura?', re: '<strong>Sim!</strong> Folga de $+8{,}7\\,\\text{m}$.' },
      { ex: 'Para $\\theta = 30^\\circ$ com os mesmos dados ($x=15, v_0=20$): $y \\approx \\mathbf{4{,}9\\,\\text{m}}$.', ch: 'O que acontece com a viga de $6\\,\\text{m}$ nesse caso?', re: '<strong>Colide!</strong> Falta $1{,}1\\,\\text{m}$ de altura.' },
      { ex: 'A equação $y(x)$ é quadrática em $x$, provando que a trajetória é uma <strong>parábola</strong>.', ch: 'Onde $y(x) = 0$ além da origem $x = 0$?', re: 'Exatamente no alcance horizontal $x = A$!' },
      { ex: 'Em irrigação agrícola ou combate a incêndio, a altura de árvores/muros impõe o ângulo mínimo seguro.', ch: 'Qual a vantagem de usar o ângulo maior ($60^\\circ$) ao passar sobre obstáculos?', re: 'Garante maior altura livre acima da estrutura.' },
      { ex: 'Na prática real, o arrasto do ar faz o ângulo de alcance máximo ficar ligeiramente abaixo de $45^\\circ$ (ex.: $38^\\circ$–$42^\\circ$).', ch: 'Por que atletas de lançamento de peso usam cerca de $40^\\circ$–$42^\\circ$ em vez de $45^\\circ$?', re: 'Porque soltam o peso acima do nível do solo (altura inicial $h_0 > 0$) e há arrasto do ar.' }
    ]
  };

  var GUIAS_M6 = {
    vetores: {
      titulo: 'Decomposição Vetorial',
      subtitulo: '$v_{0x} = v_0\\cos\\theta$ e $v_{0y} = v_0\\sin\\theta$',
      conceitos: ['<strong>Projeções ortogonais:</strong> separam o movimento em MRU ($x$) e MUV ($y$).', '<strong>Módulo:</strong> $v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}$.'],
      passos: [
        { titulo: 'Teste ângulos notáveis', subitens: ['Clique em $30^\\circ$, $37^\\circ$, $45^\\circ$ e $60^\\circ$ comparando o tamanho das componentes $v_{0x}$ e $v_{0y}$.', 'Note a simetria entre ângulos complementares (ex.: $30^\\circ$ e $60^\\circ$).'] },
        { titulo: 'Pratique projeções no <strong>Desafio</strong>', subitens: ['Calcule $v_{0x} = v_0\\cos\\theta$ e valide sua resposta.'] }
      ],
      interacoes: [{ nome: 'Presets trigonométricos', desc: 'Inclui triângulo 3-4-5 ($37^\\circ$).'}, { nome: 'Modo Desafio', desc: 'Oculta $v_{0x}$ e $v_{0y}$ para treino direto.' }],
      dica: 'Use sempre $\\cos\\theta$ no cateto adjacente ao ângulo $\\theta$!'
    },
    canhao: {
      titulo: 'Alvo Balístico',
      subtitulo: '$A = \\frac{v_0^2\\sin(2\\theta)}{g}$ e $H_{\\max} = \\frac{v_{0y}^2}{2g}$',
      conceitos: ['<strong>Alcance máximo:</strong> em $\\theta = 45^\\circ$.', '<strong>Complementares:</strong> $30^\\circ$ e $60^\\circ$ atingem o mesmo alcance.'],
      passos: [
        { titulo: 'Configure o disparo', subitens: ['Ajuste velocidade inicial $v_0$ e ângulo $\\theta$, depois clique em <strong>Disparar</strong>.'] },
        { titulo: 'Estime o alcance no <strong>Desafio</strong>', subitens: ['Calcule $A = v_0^2\\sin(2\\theta)/g$ antes do disparo e confira o pouso real.'] }
      ],
      interacoes: [{ nome: 'Ângulos rápidos', desc: '$30^\\circ$, $45^\\circ$ e $60^\\circ$.' }, { nome: 'Animação real', desc: 'Mostra $v_{\\text{ápice}} = v_{0x} \\ne 0$.' }, { nome: 'Modo Desafio', desc: 'Valida o cálculo de alcance.' }],
      dica: 'Dica rápida: em $\\theta = 45^\\circ$, $\\sin(90^\\circ)=1$ e $A_{\\max} = 4H_{\\max}$!'
    },
    obstaculo: {
      titulo: 'Folga sobre Viga (SP1)',
      subtitulo: '$y(x) = x\\tan\\theta - \\frac{gx^2}{2v_0^2\\cos^2\\theta}$',
      conceitos: ['<strong>Escolha de ângulo:</strong> $30^\\circ$ e $60^\\circ$ alcançam a mesma bacia ($34{,}6\\,\\text{m}$), mas só $60^\\circ$ supera a viga de $6\\,\\text{m}$ em $x = 15\\,\\text{m}$.'],
      passos: [
        { titulo: 'Compare trajetórias sobre o obstáculo', subitens: ['Alterne entre $30^\\circ$ e $60^\\circ$ e varie a altura da viga para testar se o projétil passa por cima ou colide.'] },
        { titulo: 'Avalie a equação da trajetória no <strong>Desafio</strong>', subitens: ['Substitua $x = 15\\,\\text{m}$ em $y(x) = x\\tan\\theta - \\frac{gx^2}{2v_0^2\\cos^2\\theta}$ e valide.'] }
      ],
      interacoes: [{ nome: 'Botões 30° / 60°', desc: 'Comparação direta de colisão vs. folga.' }, { nome: 'Modo Desafio', desc: 'Testa o uso da equação cartesiana $y(x)$.' }],
      dica: 'Antes de aprovar o ângulo de uma correia lançadora, sempre confira os obstáculos ao longo de $y(x)$!'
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
    initConceitoM6();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M6);
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && window.CFIS.abrirGuiaBancada && GUIAS_M6[id]) window.CFIS.abrirGuiaBancada(GUIAS_M6[id]);
      });
    });
    if (!byId('canvas-m6-vet')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });

    // Vetores
    byId('vet-v0').addEventListener('input', function () { state.vet.v0 = +this.value; drawVet(); });
    byId('vet-ang').addEventListener('input', function () { state.vet.ang = +this.value; drawVet(); });
    document.querySelectorAll('[data-vet-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-vet-preset').split(',').map(Number);
        state.vet.v0 = p[0]; state.vet.ang = p[1]; byId('vet-v0').value = String(p[0]); byId('vet-ang').value = String(p[1]);
        document.querySelectorAll('[data-vet-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); }); drawVet();
      });
    });
    setupDesafio('vet', [{ v0: 25, ang: 37 }, { v0: 40, ang: 60 }, { v0: 20, ang: 30 }, { v0: 30, ang: 60 }], function (ch) {
      state.vet.v0 = ch.v0; state.vet.ang = ch.ang; byId('vet-v0').value = String(ch.v0); byId('vet-ang').value = String(ch.ang);
      byId('vet-chal-enunciado').textContent = 'Para v₀ = ' + ch.v0 + ' m/s e θ = ' + ch.ang + '°, calcule v₀ₓ (m/s).';
    });
    byId('btn-vet-check').addEventListener('click', function () {
      var v = parseBrNum('vet-ans'), fb = byId('vet-feedback'), esp = state.vet.v0 * Math.cos(rad(state.vet.ang));
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Digite um valor em m/s.'; fb.style.display = 'block'; return; }
      state.vet.tentativas++;
      if (Math.abs(v - esp) <= 0.4) { state.vet.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "vet", true); state.vet.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! v₀ₓ = ' + fmt(esp, 1) + ' m/s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Ainda não. Use v₀ₓ = v₀ · cos θ.'; }
      fb.style.display = 'block'; byId('vet-score').textContent = 'Acertos: ' + state.vet.acertos + ' / ' + state.vet.tentativas; drawVet();
    });
    byId('btn-vet-hint').addEventListener('click', function () { var fb = byId('vet-feedback'); fb.className = 'lab-feedback info'; fb.textContent = 'Dica: cos ' + state.vet.ang + '° ≈ ' + fmt(Math.cos(rad(state.vet.ang)), 2) + '.'; fb.style.display = 'block'; });

    // Canhão
    byId('can-v0').addEventListener('input', function () { state.can.v0 = +this.value; state.can.t = 0; state.can.apexShown = false; state.can.apexHold = 0; drawCan(); });
    byId('can-ang').addEventListener('input', function () { state.can.ang = +this.value; state.can.t = 0; state.can.apexShown = false; state.can.apexHold = 0; drawCan(); });
    if (byId('can-t')) byId('can-t').addEventListener('input', function () { state.can.t = +this.value; state.can.running = false; state.can.apexHold = 0; drawCan(); });
    document.querySelectorAll('[data-can-ang]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.can.ang = +b.getAttribute('data-can-ang'); state.can.t = 0; state.can.apexShown = false; state.can.apexHold = 0; byId('can-ang').value = String(state.can.ang);
        document.querySelectorAll('[data-can-ang]').forEach(function (x) { x.classList.toggle('ativo', x === b); }); drawCan();
      });
    });
    byId('btn-can-play').addEventListener('click', function () { state.can.t = 0; state.can.apexShown = false; state.can.apexHold = 0; state.can.running = true; startLoop(); });
    if (byId('btn-can-apex')) byId('btn-can-apex').addEventListener('click', function () {
      state.can.running = false; state.can.apexHold = 0;
      state.can.t = (state.can.v0 * Math.sin(rad(state.can.ang))) / 10;
      drawCan();
    });
    byId('btn-can-reset').addEventListener('click', function () { state.can.t = 0; state.can.apexShown = false; state.can.apexHold = 0; state.can.running = false; drawCan(); });
    setupDesafio('can', [{ v0: 20, ang: 45 }, { v0: 20, ang: 30 }, { v0: 30, ang: 45 }, { v0: 20, ang: 60 }], function (ch) {
      state.can.v0 = ch.v0; state.can.ang = ch.ang; state.can.t = 0; byId('can-v0').value = String(ch.v0); byId('can-ang').value = String(ch.ang);
      byId('can-chal-enunciado').textContent = 'v₀ = ' + ch.v0 + ' m/s e θ = ' + ch.ang + '° (g = 10 m/s²). Qual o alcance A (m)?';
    });
    byId('btn-can-check').addEventListener('click', function () {
      var v = parseBrNum('can-ans'), fb = byId('can-feedback'), esp = (state.can.v0 * state.can.v0 * Math.sin(2 * rad(state.can.ang))) / 10;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Digite o alcance em metros.'; fb.style.display = 'block'; return; }
      state.can.tentativas++;
      if (Math.abs(v - esp) <= Math.max(0.8, esp * 0.03)) { state.can.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "can", true); state.can.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! A = ' + fmt(esp, 1) + ' m.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Ainda não. Use A = v₀² · sin(2θ) ÷ 10.'; }
      fb.style.display = 'block'; byId('can-score').textContent = 'Acertos: ' + state.can.acertos + ' / ' + state.can.tentativas; drawCan();
    });
    byId('btn-can-hint').addEventListener('click', function () { var fb = byId('can-feedback'); fb.className = 'lab-feedback info'; fb.textContent = 'Dica: sin(' + (2 * state.can.ang) + '°) ≈ ' + fmt(Math.sin(2 * rad(state.can.ang)), 3) + '.'; fb.style.display = 'block'; });

    // Obstáculo
    if (byId('obs-v0')) byId('obs-v0').addEventListener('input', function () { state.obs.v0 = +this.value; state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0; drawObs(); });
    byId('obs-ang').addEventListener('input', function () { state.obs.ang = +this.value; state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0; drawObs(); });
    if (byId('obs-xv')) byId('obs-xv').addEventListener('input', function () { state.obs.xv = +this.value; state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0; drawObs(); });
    byId('obs-hv').addEventListener('input', function () { state.obs.hv = +this.value; state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0; drawObs(); });
    document.querySelectorAll('[data-obs-ang]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.obs.ang = +b.getAttribute('data-obs-ang'); state.obs.v0 = 20; state.obs.xv = 15; state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0;
        byId('obs-ang').value = String(state.obs.ang); if (byId('obs-v0')) byId('obs-v0').value = '20'; if (byId('obs-xv')) byId('obs-xv').value = '15';
        document.querySelectorAll('[data-obs-ang]').forEach(function (x) { x.classList.toggle('ativo', x === b); }); drawObs();
      });
    });
    if (byId('btn-obs-play')) byId('btn-obs-play').addEventListener('click', function () {
      state.obs.t = 0; state.obs.impact = null; state.obs.splash = 0; state.obs.running = true; startLoop();
    });
    if (byId('btn-obs-ghost')) byId('btn-obs-ghost').addEventListener('click', function () {
      state.obs.showGhost = !state.obs.showGhost;
      this.classList.toggle('ativo', state.obs.showGhost);
      drawObs();
    });
    if (byId('btn-obs-reset')) byId('btn-obs-reset').addEventListener('click', function () {
      state.obs.t = 0; state.obs.running = false; state.obs.impact = null; state.obs.splash = 0; drawObs();
    });
    setupDesafio('obs', [{ ang: 60, hv: 6 }, { ang: 30, hv: 6 }, { ang: 45, hv: 6 }], function (ch) {
      state.obs.v0 = 20; state.obs.xv = 15; state.obs.ang = ch.ang; state.obs.hv = ch.hv; state.obs.t = 0; state.obs.running = false;
      if (byId('obs-v0')) byId('obs-v0').value = '20'; if (byId('obs-xv')) byId('obs-xv').value = '15';
      byId('obs-ang').value = String(ch.ang); byId('obs-hv').value = String(ch.hv);
      byId('obs-chal-enunciado').textContent = 'Com v₀ = 20 m/s e θ = ' + ch.ang + '°, qual é a altura y em x = 15 m?';
    });
    byId('btn-obs-check').addEventListener('click', function () {
      var th = rad(state.obs.ang), esp = 15 * Math.tan(th) - (10 * 225) / (2 * 400 * Math.cos(th) * Math.cos(th));
      var v = parseBrNum('obs-ans'), fb = byId('obs-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Digite a altura em metros.'; fb.style.display = 'block'; return; }
      state.obs.tentativas++;
      if (Math.abs(v - esp) <= 0.6) { state.obs.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "obs", true); state.obs.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! y(15) = ' + fmt(esp, 1) + ' m.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m6", "desafio", false); fb.textContent = 'Ainda não. Use y(x) = x·tanθ − gx²/(2v₀²cos²θ).'; }
      fb.style.display = 'block'; byId('obs-score').textContent = 'Acertos: ' + state.obs.acertos + ' / ' + state.obs.tentativas; drawObs();
    });
    byId('btn-obs-hint').addEventListener('click', function () {
      var th = rad(state.obs.ang), fb = byId('obs-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: 15·tan(' + state.obs.ang + '°) = ' + fmt(15 * Math.tan(th), 1) + ' m. Subtraia 2,81 / cos²θ.'; fb.style.display = 'block';
    });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') redraw(); });
    selectLab('vetores');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
