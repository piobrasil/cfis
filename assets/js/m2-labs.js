/* =========================================================================
   CFIS — Módulo M2 • Laboratório Interativo (5 Bancadas 960px + Desafio)
   1. Referencial (Trem vs. Estação — paralaxe, vetores, Desafio)
   2. Δs vs d & Velocidade Média (barras de tempo, Harmônica vs Aritmética, Desafio)
   3. Corpo Extenso (Trem locomotiva + vagões, túnel translúcido, Desafio)
   4. Anatomia do MRU (Pista + s×t, v×t, a×t + inclinação/área, Desafio)
   5. Encontros (Pista 2 faixas + s×t e v×t com mira, Desafio)
   + 6 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M2 (6 tópicos × 5 pares = 30 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'referencial';
  var rafId = null, lastTs = null;
  var state = {
    ref: { modo: 'estacao', vtrem: 20, h: 4.9, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    vm:  { d1: 60, v1: 20, d2: 60, v2: 10, retorno: false, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    ext: { ltrem: 120, ltunel: 400, v: 20, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    ana: { s0: 10, v: 8, t: 0, tmax: 10, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    mru: { s0a: 0, va: 12, s0b: 60, vb: 4, t: 0, tmax: 10, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null }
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
  function drawArrow(ctx, x1, y1, x2, y2, color, width, label) {
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    if (len < 6) return;
    var lw = width || 2.8;
    var ux = dx / len, uy = dy / len;
    var head = Math.min(len * 0.65, Math.max(9.5, lw * 3.1));
    var halfW = Math.max(head * 0.52, Math.min(head * 0.65, lw * 1.15));
    var shaftEnd = Math.max(0, len - head * 0.85);
    ctx.save();
    ctx.strokeStyle = color; ctx.fillStyle = color; ctx.lineWidth = lw; ctx.lineCap = 'butt';
    if (shaftEnd > 0.5) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + ux * shaftEnd, y1 + uy * shaftEnd); ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * head - uy * halfW, y2 - uy * head + ux * halfW);
    ctx.lineTo(x2 - ux * head + uy * halfW, y2 - uy * head - ux * halfW);
    ctx.closePath(); ctx.fill();
    if (label) {
      ctx.font = '800 12px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(label, (x1 + x2) / 2, Math.min(y1, y2) - 8);
    }
    ctx.restore();
  }
  function drawCar(ctx, x, y, color, label, dir) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = 'rgba(15,23,42,0.18)';
    ctx.beginPath(); ctx.ellipse(0, 12, 24, 4.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = color;
    ctx.beginPath(); ctx.roundRect(-24, -4, 48, 15, 5); ctx.fill();
    ctx.beginPath(); ctx.roundRect(-14, -14, 28, 12, 5); ctx.fill();
    ctx.fillStyle = '#E0F2FE';
    ctx.beginPath(); ctx.roundRect(-10, -11, 10, 7, 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(2, -11, 9, 7, 2); ctx.fill();
    var fx = dir < 0 ? -24 : 21;
    ctx.fillStyle = '#FDE047'; ctx.fillRect(fx, 1, 3.5, 5);
    [-14, 14].forEach(function (wx) {
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(wx, 11, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#CBD5E1'; ctx.beginPath(); ctx.arc(wx, 11, 2.2, 0, Math.PI * 2); ctx.fill();
    });
    if (label) {
      ctx.fillStyle = '#FFFFFF'; ctx.font = '900 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(label, 0, 7);
    }
    ctx.restore();
  }
  function drawSky(ctx, w, gy) {
    var grad = ctx.createLinearGradient(0, 0, 0, gy);
    grad.addColorStop(0, '#E0F2FE'); grad.addColorStop(1, '#F8FAFC');
    ctx.fillStyle = grad; ctx.fillRect(0, 0, w, gy);
    ctx.fillStyle = 'rgba(255,255,255,0.88)';
    [[140, 62, 22], [460, 52, 20], [780, 68, 24]].forEach(function (cl) {
      ctx.beginPath();
      ctx.arc(cl[0], cl[1], cl[2], 0, Math.PI * 2);
      ctx.arc(cl[0] + cl[2] * 0.9, cl[1] - 4, cl[2] * 0.78, 0, Math.PI * 2);
      ctx.arc(cl[0] - cl[2] * 0.85, cl[1] + 2, cl[2] * 0.65, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  function drawTrack(ctx, w, y, offsetPx) {
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(0, y, w, 12);
    ctx.fillStyle = '#94A3B8'; ctx.fillRect(0, y + 12, w, 36);
    var off = ((offsetPx || 0) % 28 + 28) % 28;
    ctx.fillStyle = '#475569';
    for (var tx = -28 + off; tx < w + 28; tx += 28) ctx.fillRect(tx, y + 2, 13, 8);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
  }

  /* =======================================================================
     BANCADA 1 — REFERENCIAL (960×420, paralaxe, vetores, Desafio)
     ======================================================================= */
  function drawRef() {
    var sc = setupCanvas('canvas-m2-ref', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.ref, g = 9.8;
    var tQ = Math.sqrt((2 * s.h) / g);
    var tCur = Math.min(s.t, tQ);
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var groundY = 338;
    drawSky(ctx, w, groundY);

    // Poste/estação de referência no fundo (paralaxe quando no trem!)
    var bgOff = s.modo === 'trem' ? -(s.vtrem * tCur * 14) : 0;
    var pxEst = 110 + bgOff;
    while (pxEst < -80) pxEst += 960;
    ctx.fillStyle = '#64748B'; ctx.fillRect(pxEst, groundY - 96, 6, 96);
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(pxEst - 30, groundY - 114, 66, 22, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 9.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('ESTAÇÃO', pxEst + 3, groundY - 99);

    drawTrack(ctx, w, groundY, s.modo === 'trem' ? -(s.vtrem * tCur * 16) : 0);

    // Escala vertical do vagão
    var ceilY = 122, floorY = groundY - 34;
    var dropPx = floorY - ceilY;
    var trainW = 248;
    var trainX = s.modo === 'trem' ? 356 : 120 + (tCur / Math.max(tQ, 0.2)) * 500;

    // Rastro estroboscópico
    var steps = 12;
    for (var i = 0; i <= steps; i++) {
      var ti = (i / steps) * tCur;
      var fracY = (0.5 * g * ti * ti) / s.h;
      var bx = s.modo === 'trem'
        ? trainX + trainW / 2
        : 120 + (ti / Math.max(tQ, 0.2)) * 500 + trainW / 2;
      var by = ceilY + 12 + fracY * (dropPx - 22);
      ctx.fillStyle = 'rgba(217,119,6,0.38)';
      ctx.beginPath(); ctx.arc(bx, by, 4, 0, Math.PI * 2); ctx.fill();
    }
    // Linha guia teórica (oculta se desafio não resolvido)
    if (!isDes) {
      ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = 'rgba(217,119,6,0.65)'; ctx.lineWidth = 2.4;
      ctx.beginPath();
      for (var j = 0; j <= 32; j++) {
        var tj = (j / 32) * tQ;
        var fxj = s.modo === 'trem' ? trainX + trainW / 2 : 120 + (tj / Math.max(tQ, 0.2)) * 500 + trainW / 2;
        var fyj = ceilY + 12 + ((0.5 * g * tj * tj) / s.h) * (dropPx - 22);
        if (j === 0) ctx.moveTo(fxj, fyj); else ctx.lineTo(fxj, fyj);
      }
      ctx.stroke(); ctx.restore();
    }

    // Corpo do vagão (corte translúcido)
    ctx.fillStyle = 'rgba(0,82,107,0.12)'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(trainX, ceilY, trainW, floorY - ceilY, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.fillRect(trainX, ceilY, trainW, 12);
    ctx.fillRect(trainX, floorY - 10, trainW, 12);
    // Janelas
    [22, 168].forEach(function (jw) {
      ctx.fillStyle = 'rgba(255,255,255,0.65)'; ctx.strokeStyle = '#7DD3FC'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(trainX + jw, ceilY + 34, 58, 56, 6); ctx.fill(); ctx.stroke();
    });
    // Rodas
    [trainX + 48, trainX + trainW - 48].forEach(function (wx) {
      ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(wx, groundY - 12, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#94A3B8'; ctx.beginPath(); ctx.arc(wx, groundY - 12, 5, 0, Math.PI * 2); ctx.fill();
    });
    // Passageiro observador
    var obsX = trainX + 48, obsY = floorY - 26;
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(obsX, obsY - 18, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillRect(obsX - 5, obsY - 10, 10, 22);

    // Esfera e vetores de velocidade
    var ballX = trainX + trainW / 2;
    var ballY = ceilY + 12 + ((0.5 * g * tCur * tCur) / s.h) * (dropPx - 22);
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(ballX, ballY, 10.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4; ctx.stroke();

    var vyCur = g * tCur;
    if (vyCur > 0.3) drawArrow(ctx, ballX, ballY, ballX, ballY + Math.min(54, vyCur * 4.5), '#15803D', 2.8, 'vᵧ');
    if (s.modo === 'estacao') drawArrow(ctx, ballX, ballY, ballX + Math.min(64, s.vtrem * 1.9), ballY, '#00526B', 2.8, 'vₓ');

    // Cabeçalho
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(22, 18, w - 44, 52, 10); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#00526B'; ctx.font = '800 15px -apple-system, sans-serif';
    ctx.fillText(
      s.modo === 'trem'
        ? 'Referencial: Passageiro no Trem → Queda vertical retilínea (vₓ = 0)'
        : 'Referencial: Estação (solo) → Trajetória parabólica (vₓ = ' + s.vtrem + ' m/s constante)',
      38, 42
    );
    ctx.fillStyle = '#475569'; ctx.font = '600 12px ui-monospace, monospace';
    ctx.fillText(
      isDes
        ? ('Modo Desafio: h = ' + fmt(s.h, 1) + ' m  •  v (trem) = ' + s.vtrem + ' m/s  •  Alcance horizontal x = ??? m')
        : ('Tempo de queda: t = √(2h/g) = ' + fmt(tQ, 2) + ' s  •  Alcance visto da estação: x = ' + fmt(s.vtrem * tQ, 1) + ' m'),
      38, 60
    );

    byId('val-ref-v').textContent = s.vtrem + ' m/s (' + fmt(s.vtrem * 3.6, 0) + ' km/h)';
    byId('val-ref-h').textContent = fmt(s.h, 1) + ' m';
    byId('tel-ref-t').textContent = fmt(tCur, 2) + ' s';
    byId('tel-ref-x').textContent = isDes ? '??? m' : (fmt(s.modo === 'trem' ? 0 : s.vtrem * tCur, 1) + ' m');
    byId('tel-ref-y').textContent = fmt(0.5 * g * tCur * tCur, 2) + ' m';
    byId('tel-ref-traj').textContent = s.modo === 'trem' ? 'Reta vertical' : 'Parábola';
    byId('btn-ref-trem').className = 'btn btn-sm ' + (s.modo === 'trem' ? 'btn-primary' : 'btn-outline');
    byId('btn-ref-est').className = 'btn btn-sm ' + (s.modo === 'estacao' ? 'btn-amber' : 'btn-outline');
    wm(ctx, w, h);
  }

  /* =======================================================================
     BANCADA 2 — Δs vs d & VELOCIDADE MÉDIA (960×420, barras de tempo, Desafio)
     ======================================================================= */
  function drawVm() {
    var sc = setupCanvas('canvas-m2-vm', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.vm;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var t1 = s.d1 / s.v1, t2 = s.d2 / s.v2, tTot = t1 + t2;
    var tCur = Math.min(s.t, tTot);
    var dir2 = s.retorno ? -1 : 1;
    var dTotal = s.d1 + s.d2;
    var dsTotal = s.d1 + dir2 * s.d2;
    var vmReal = dTotal / tTot;
    var vmArit = (s.v1 + s.v2) / 2;

    var minM = Math.min(0, dsTotal) - 10;
    var maxM = Math.max(s.d1, dsTotal, 80) + 10;
    var span = Math.max(20, maxM - minM);
    var padX = 76, pistaW = w - 152, roadY = 148;
    function mapPos(m) { return padX + ((m - minM) / span) * pistaW; }

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Deslocamento (Δs) vs. Distância (d) & Média Harmônica', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(isDes ? 'Modo Desafio: calcule a rapidez média d / Δt (m/s) para os dois trechos.' : 'Compare o tempo gasto em cada trecho com o erro da média aritmética.', 28, 56);

    // Pista
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(padX - 18, roadY - 12, pistaW + 36, 36, 8); ctx.fill();
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.moveTo(padX, roadY + 6); ctx.lineTo(padX + pistaW, roadY + 6); ctx.stroke(); ctx.setLineDash([]);

    // Vetores trecho 1 e trecho 2
    drawArrow(ctx, mapPos(0), roadY - 40, mapPos(s.d1), roadY - 40, '#00526B', 4, 'Trecho 1: +' + s.d1 + ' m (' + s.v1 + ' m/s)');
    drawArrow(ctx, mapPos(s.d1), roadY - 68, mapPos(dsTotal), roadY - 68, '#D97706', 4, 'Trecho 2: ' + (dir2 > 0 ? '+' : '−') + s.d2 + ' m (' + s.v2 + ' m/s)');

    // Marcas numéricas
    [0, s.d1, dsTotal].forEach(function (m) {
      var mx = mapPos(m);
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(mx, roadY + 6, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '700 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(fmt(m, 0) + 'm', mx, roadY + 42);
    });

    // Carro animado
    var posCur = tCur <= t1 ? s.v1 * tCur : s.d1 + dir2 * s.v2 * (tCur - t1);
    drawCar(ctx, mapPos(posCur), roadY + 2, tCur <= t1 ? '#00526B' : '#D97706', '', tCur <= t1 ? 1 : dir2);

    // Painéis inferiores: Barra de Tempo + Comparação de Médias
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(42, 224, 420, 152, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 13.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Tempo gasto em cada trecho (Total = ' + fmt(tTot, 2) + ' s)', 62, 252);
    var bW = 376, w1 = (t1 / tTot) * bW, w2 = (t2 / tTot) * bW;
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.roundRect(62, 274, w1, 38, [6, 0, 0, 6]); ctx.fill();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.roundRect(62 + w1, 274, w2, 38, [0, 6, 6, 0]); ctx.fill();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    if (w1 > 56) ctx.fillText(fmt(t1, 1) + 's', 62 + w1 / 2, 297);
    if (w2 > 56) ctx.fillText(fmt(t2, 1) + 's', 62 + w1 + w2 / 2, 297);
    ctx.fillStyle = '#475569'; ctx.font = '600 11.5px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('• Trecho lento ocupa a maior fração do tempo total!', 62, 342);
    ctx.fillText('• Por isso a média real se aproxima da menor velocidade.', 62, 360);

    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = isDes ? '#FDE68A' : '#B8DCE6'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(492, 224, 426, 152, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 13.5px -apple-system, sans-serif';
    ctx.fillText('Comparação: Real vs. Média Aritmética', 512, 252);
    var vMaxBar = Math.max(vmArit, vmReal, 40);
    var bars = [
      { lbl: 'Rapidez Real (d / Δt)', val: vmReal, cor: '#15803D', y: 274, hide: isDes },
      { lbl: 'Média Aritmética (armadilha!)', val: vmArit, cor: '#B91C1C', y: 320, hide: false }
    ];
    bars.forEach(function (b) {
      ctx.fillStyle = '#F1F5F9'; ctx.beginPath(); ctx.roundRect(512, b.y + 14, 300, 18, 5); ctx.fill();
      if (!b.hide) {
        ctx.fillStyle = b.cor; ctx.beginPath(); ctx.roundRect(512, b.y + 14, (b.val / vMaxBar) * 300, 18, 5); ctx.fill();
      }
      ctx.fillStyle = '#334155'; ctx.font = '700 11.5px sans-serif'; ctx.textAlign = 'left'; ctx.fillText(b.lbl, 512, b.y + 9);
      ctx.fillStyle = b.cor; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(b.hide ? '??? m/s' : (fmt(b.val, 2) + ' m/s'), 898, b.y + 28);
    });

    byId('val-vm-d1').textContent = s.d1 + ' m'; byId('val-vm-v1').textContent = s.v1 + ' m/s';
    byId('val-vm-d2').textContent = s.d2 + ' m'; byId('val-vm-v2').textContent = s.v2 + ' m/s';
    byId('tel-vm-ds').textContent = fmt(dsTotal, 0) + ' m';
    byId('tel-vm-d').textContent = fmt(dTotal, 0) + ' m';
    byId('tel-vm-dt').textContent = fmt(tTot, 2) + ' s';
    byId('tel-vm-real').textContent = isDes ? '??? m/s' : (fmt(vmReal, 2) + ' m/s');
    wm(ctx, w, h);
  }

  /* =======================================================================
     BANCADA 3 — CORPO EXTENSO (960×400, locomotiva + vagões, túnel translúcido)
     ======================================================================= */
  function drawExt() {
    var sc = setupCanvas('canvas-m2-ext', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.ext;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var dsTot = s.ltrem + s.ltunel;
    var tTot = dsTot / s.v;
    var tCur = Math.min(s.t, tTot);
    var groundY = 266;
    drawSky(ctx, w, groundY);
    drawTrack(ctx, w, groundY, 0);

    var mTotal = s.ltrem * 2 + s.ltunel + 100;
    var padX = 72;
    var pxPerM = (w - 144) / mTotal;
    var tunX = padX + (s.ltrem + 50) * pxPerM;
    var tunW = s.ltunel * pxPerM;
    var trainW = s.ltrem * pxPerM;
    var noseX = tunX + (s.v * tCur) * pxPerM;
    var tailX = noseX - trainW;

    // Trem (locomotiva + vagões)
    var nVag = Math.max(2, Math.round(s.ltrem / 55));
    var vagW = (trainW - (nVag - 1) * 4) / nVag;
    for (var i = 0; i < nVag; i++) {
      var vx = tailX + i * (vagW + 4);
      var isLoco = i === nVag - 1;
      ctx.fillStyle = isLoco ? '#00526B' : '#0284C7';
      ctx.beginPath(); ctx.roundRect(vx, groundY - 48, vagW, 38, isLoco ? [4, 12, 3, 3] : 4); ctx.fill();
      if (isLoco) {
        ctx.fillStyle = '#FDE047'; ctx.fillRect(vx + vagW - 6, groundY - 26, 6, 8);
      }
      ctx.fillStyle = '#E0F2FE';
      ctx.fillRect(vx + 5, groundY - 39, Math.max(4, vagW - 14), 13);
      ctx.fillStyle = '#0F172A';
      ctx.beginPath(); ctx.arc(vx + 8, groundY - 7, 6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(vx + vagW - 8, groundY - 7, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Marcadores de dianteira e cauda
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.4; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(noseX, groundY - 74); ctx.lineTo(noseX, groundY + 12); ctx.stroke();
    ctx.strokeStyle = '#15803D';
    ctx.beginPath(); ctx.moveTo(tailX, groundY - 74); ctx.lineTo(tailX, groundY + 12); ctx.stroke();
    ctx.setLineDash([]);
    ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillStyle = '#B45309'; ctx.fillText('dianteira', noseX - 18, groundY - 82);
    ctx.fillStyle = '#15803D'; ctx.fillText('cauda', tailX + 10, groundY - 82);

    // Túnel translúcido por cima do trem
    ctx.fillStyle = 'rgba(30,41,59,0.22)'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(tunX, groundY - 96, tunW, 96, [14, 14, 0, 0]); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Túnel: ' + s.ltunel + ' m', tunX + tunW / 2, groundY - 106);

    // Régua inferior Δs = L_trem + L_túnel
    var rY = 328;
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(tunX, rY); ctx.lineTo(tunX + tunW + trainW, rY); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tunX, rY - 8); ctx.lineTo(tunX, rY + 8); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(tunX + tunW + trainW, rY - 8); ctx.lineTo(tunX + tunW + trainW, rY + 8); ctx.stroke();
    ctx.fillStyle = '#15803D'; ctx.font = '800 13px ui-monospace, monospace';
    ctx.fillText('Δs total = ' + s.ltrem + ' + ' + s.ltunel + ' = ' + dsTot + ' m', tunX + (tunW + trainW) / 2, rY + 24);

    // Banner
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Corpo Extenso — Travessia Completa de Trem em Túnel', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px ui-monospace, monospace';
    ctx.fillText(isDes ? ('Modo Desafio: Trem = ' + s.ltrem + ' m  •  Túnel = ' + s.ltunel + ' m  •  v = ' + s.v + ' m/s  •  Δt = ??? s')
                       : ('v = ' + s.v + ' m/s  •  Δt total = ' + fmt(tTot, 2) + ' s  •  t atual = ' + fmt(tCur, 2) + ' s'), 28, 56);

    byId('val-ext-ltrem').textContent = s.ltrem + ' m';
    byId('val-ext-ltun').textContent = s.ltunel + ' m';
    byId('val-ext-v').textContent = s.v + ' m/s';
    byId('tel-ext-ds').textContent = isDes ? '??? m' : (dsTot + ' m');
    byId('tel-ext-ttot').textContent = isDes ? '??? s' : (fmt(tTot, 2) + ' s');
    byId('tel-ext-t').textContent = fmt(tCur, 2) + ' s';
    wm(ctx, w, h);
  }

  /* =======================================================================
     BANCADA 4 — ANATOMIA DO MRU (960×440, pista + 3 gráficos + Desafio)
     ======================================================================= */
  function drawAna() {
    var sc = setupCanvas('canvas-m2-ana', 960, 440); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.ana;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var sMin = -80, sMax = 180;
    var sCur = s.s0 + s.v * s.t;
    var dsCur = s.v * s.t;
    var tipo = s.v > 0 ? 'Progressivo' : (s.v < 0 ? 'Retrógrado' : 'Repouso');

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Anatomia do MRU — Pista e Gráficos s(t), v(t) e a(t) em Sincronia', 28, 32);

    // Pista superior
    var px0 = 60, pw = w - 120, ry = 88;
    function mapR(m) { return px0 + ((Math.max(sMin, Math.min(sMax, m)) - sMin) / (sMax - sMin)) * pw; }
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px0 - 16, ry - 12, pw + 32, 30, 8); ctx.fill();
    for (var m = -50; m <= 150; m += 50) {
      var mx = mapR(m);
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(mx, ry + 18); ctx.lineTo(mx, ry + 26); ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(m + ' m', mx, ry + 40);
    }
    drawCar(ctx, mapR(sCur), ry - 2, s.v >= 0 ? '#00526B' : '#B91C1C', '', s.v >= 0 ? 1 : -1);
    if (!isDes && Math.abs(s.v) > 0) drawArrow(ctx, mapR(sCur), ry - 24, mapR(sCur) + s.v * 4.5, ry - 24, '#D97706', 3, 'v = ' + s.v + ' m/s');

    // 3 gráficos lado a lado
    var gW = 266, gH = 198, gY = 176, gap = 36, gx0 = 45;
    function frame(gx, title, yMin, yMax, ticks, unit) {
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.roundRect(gx, gY - 26, gW, gH + 58, 12); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = '800 12.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
      ctx.fillText(title, gx + 14, gY - 8);
      var iX = gx + 42, iW = gW - 58, iY = gY + 6, iH = gH - 12;
      ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
      ticks.forEach(function (tk) {
        var yy = iY + iH - ((tk - yMin) / (yMax - yMin)) * iH;
        ctx.beginPath(); ctx.moveTo(iX, yy); ctx.lineTo(iX + iW, yy); ctx.stroke();
        ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right';
        ctx.fillText(String(tk), iX - 5, yy + 3.5);
      });
      // Eixo y=0
      if (yMin <= 0 && yMax >= 0) {
        var y0 = iY + iH - ((0 - yMin) / (yMax - yMin)) * iH;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(iX, y0); ctx.lineTo(iX + iW, y0); ctx.stroke();
      }
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(iX, iY); ctx.lineTo(iX, iY + iH); ctx.stroke();
      // Setas nos eixos
      ctx.fillStyle = '#334155';
      ctx.beginPath(); ctx.moveTo(iX, iY - 5); ctx.lineTo(iX - 3.5, iY + 2); ctx.lineTo(iX + 3.5, iY + 2); ctx.closePath(); ctx.fill();
      var yArrow = (yMin <= 0 && yMax >= 0) ? (iY + iH - ((0 - yMin) / (yMax - yMin)) * iH) : (iY + iH);
      ctx.beginPath(); ctx.moveTo(iX + iW + 5, yArrow); ctx.lineTo(iX + iW - 2, yArrow - 3.5); ctx.lineTo(iX + iW - 2, yArrow + 3.5); ctx.closePath(); ctx.fill();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      [0, 5, 10].forEach(function (tx) { ctx.fillText(tx + 's', iX + (tx / s.tmax) * iW, iY + iH + 14); });
      ctx.fillStyle = '#1E293B'; ctx.font = '800 10px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('t (s)', iX + iW / 2, iY + iH + 26);
      ctx.textAlign = 'left'; ctx.fillText(unit, iX + 6, iY + 3);
      return {
        mapT: function (tv) { return iX + (tv / s.tmax) * iW; },
        mapY: function (yv) { return iY + iH - ((yv - yMin) / (yMax - yMin)) * iH; }
      };
    }

    // s x t
    var gs = frame(gx0, 'Posição × Tempo (s × t)', -100, 200, [-100, 0, 100, 200], 's (m)');
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(gs.mapT(0), gs.mapY(s.s0)); ctx.lineTo(gs.mapT(10), gs.mapY(s.s0 + s.v * 10)); ctx.stroke();
    // Triângulo de inclinação
    ctx.fillStyle = 'rgba(0,82,107,0.12)'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 1.2; ctx.setLineDash([4, 3]);
    ctx.beginPath(); ctx.moveTo(gs.mapT(2), gs.mapY(s.s0 + s.v * 2));
    ctx.lineTo(gs.mapT(6), gs.mapY(s.s0 + s.v * 2));
    ctx.lineTo(gs.mapT(6), gs.mapY(s.s0 + s.v * 6)); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(gs.mapT(s.t), gs.mapY(sCur), 6, 0, Math.PI * 2); ctx.fill();

    // v x t
    var gv = frame(gx0 + gW + gap, 'Velocidade × Tempo (v × t)', -20, 20, [-20, -10, 0, 10, 20], 'v (m/s)');
    if (isDes) {
      ctx.fillStyle = '#92400E'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Oculto no Desafio!', gx0 + gW + gap + gW / 2, gY + gH / 2);
      ctx.fillStyle = '#64748B'; ctx.font = '600 11.5px sans-serif';
      ctx.fillText('Leia a inclinação de s×t ao lado.', gx0 + gW + gap + gW / 2, gY + gH / 2 + 20);
    } else {
      var vy0 = gv.mapY(0), vyv = gv.mapY(s.v);
      ctx.fillStyle = s.v >= 0 ? 'rgba(21,128,61,0.22)' : 'rgba(185,28,28,0.2)';
      ctx.fillRect(gv.mapT(0), Math.min(vy0, vyv), gv.mapT(s.t) - gv.mapT(0), Math.abs(vy0 - vyv));
      ctx.strokeStyle = s.v >= 0 ? '#15803D' : '#B91C1C'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gv.mapT(0), vyv); ctx.lineTo(gv.mapT(10), vyv); ctx.stroke();
      ctx.fillStyle = s.v >= 0 ? '#15803D' : '#B91C1C';
      ctx.beginPath(); ctx.arc(gv.mapT(s.t), vyv, 6, 0, Math.PI * 2); ctx.fill();
    }

    // a x t
    var ga = frame(gx0 + (gW + gap) * 2, 'Aceleração × Tempo (a × t)', -5, 5, [-4, 0, 4], 'a (m/s²)');
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(ga.mapT(0), ga.mapY(0)); ctx.lineTo(ga.mapT(10), ga.mapY(0)); ctx.stroke();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(ga.mapT(s.t), ga.mapY(0), 6, 0, Math.PI * 2); ctx.fill();

    byId('val-ana-s0').textContent = s.s0 + ' m';
    byId('val-ana-v').textContent = isDes ? '???' : (s.v + ' m/s');
    byId('tel-ana-t').textContent = fmt(s.t, 1) + ' s';
    byId('tel-ana-s').textContent = fmt(sCur, 1) + ' m';
    byId('tel-ana-ds').textContent = isDes ? '??? m' : (fmt(dsCur, 1) + ' m');
    byId('tel-ana-tipo').textContent = isDes ? '???' : tipo;
    wm(ctx, w, h);
  }

  /* =======================================================================
     BANCADA 5 — ENCONTROS (960×440, 2 faixas + s×t e v×t + mira + Desafio)
     ======================================================================= */
  function drawMru() {
    var sc = setupCanvas('canvas-m2-mru', 960, 440); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.mru;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var sA = s.s0a + s.va * s.t, sB = s.s0b + s.vb * s.t;
    var hasEnc = Math.abs(s.va - s.vb) > 1e-6;
    var te = hasEnc ? (s.s0b - s.s0a) / (s.va - s.vb) : null;
    var se = hasEnc ? s.s0a + s.va * te : null;

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Encontro de Móveis em MRU — Pista Dupla, s(t) e v(t)', 28, 32);

    // Pista dupla
    var px0 = 60, pw = w - 120;
    function mapP(m) { return px0 + (Math.max(-5, Math.min(125, m)) / 120) * pw; }
    ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.roundRect(px0 - 16, 56, pw + 32, 62, 10); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.setLineDash([10, 8]); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(px0, 87); ctx.lineTo(px0 + pw, 87); ctx.stroke(); ctx.setLineDash([]);
    for (var m = 0; m <= 120; m += 20) {
      ctx.fillStyle = '#475569'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(m + 'm', mapP(m), 132);
    }
    drawCar(ctx, mapP(sA), 71, '#00526B', 'A', s.va >= 0 ? 1 : -1);
    drawCar(ctx, mapP(sB), 103, '#D97706', 'B', s.vb >= 0 ? 1 : -1);

    // Gráfico s x t
    var gx1 = 68, gy1 = 166, gw1 = 410, gh1 = 228;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx1 - 36, gy1 - 24, gw1 + 56, gh1 + 56, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Gráfico Posição × Tempo (s × t)', gx1, gy1 - 6);
    function mT1(vt) { return gx1 + (vt / s.tmax) * gw1; }
    function mS1(vs) { return gy1 + gh1 - (vs / 120) * gh1; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    [0, 30, 60, 90, 120].forEach(function (sv) {
      ctx.beginPath(); ctx.moveTo(gx1, mS1(sv)); ctx.lineTo(gx1 + gw1, mS1(sv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(String(sv), gx1 - 6, mS1(sv) + 3.5);
    });
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(gx1, gy1); ctx.lineTo(gx1, gy1 + gh1); ctx.lineTo(gx1 + gw1, gy1 + gh1); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(gx1, gy1 - 5); ctx.lineTo(gx1 - 3.5, gy1 + 2); ctx.lineTo(gx1 + 3.5, gy1 + 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(gx1 + gw1 + 5, gy1 + gh1); ctx.lineTo(gx1 + gw1 - 2, gy1 + gh1 - 3.5); ctx.lineTo(gx1 + gw1 - 2, gy1 + gh1 + 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('s (m)', gx1 + 6, gy1 + 9);
    ctx.textAlign = 'center'; ctx.fillText('t (s)', gx1 + gw1 / 2, gy1 + gh1 + 27);
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace';
    [0, 2, 4, 6, 8, 10].forEach(function (tv) { ctx.fillText(tv + 's', mT1(tv), gy1 + gh1 + 14); });
    // Legenda A / B
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(gx1 + gw1 - 74, gy1 - 10, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00526B'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'left'; ctx.fillText('Móvel A', gx1 + gw1 - 66, gy1 - 6);
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(gx1 + gw1 - 18, gy1 - 10, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#B45309'; ctx.fillText('B', gx1 + gw1 - 10, gy1 - 6);

    // Retas A e B
    ctx.save(); ctx.beginPath(); ctx.rect(gx1, gy1, gw1, gh1); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT1(0), mS1(s.s0a)); ctx.lineTo(mT1(10), mS1(s.s0a + s.va * 10)); ctx.stroke();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT1(0), mS1(s.s0b)); ctx.lineTo(mT1(10), mS1(s.s0b + s.vb * 10)); ctx.stroke();
    // Pontos animados em s × t
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(mT1(s.t), mS1(sA), 5.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT1(s.t), mS1(sB), 5.5, 0, Math.PI * 2); ctx.fill();
    if (!isDes && hasEnc && te >= 0 && te <= 10 && se >= 0 && se <= 120) {
      ctx.setLineDash([4, 3]); ctx.strokeStyle = '#15803D'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(mT1(te), mS1(se)); ctx.lineTo(mT1(te), gy1 + gh1); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(gx1, mS1(se)); ctx.lineTo(mT1(te), mS1(se)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mT1(te), mS1(se), 7, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
      var encTxt = '(' + fmt(te, 1) + 's, ' + fmt(se, 0) + 'm)';
      ctx.font = '800 11px ui-monospace, monospace';
      var encW = ctx.measureText(encTxt).width + 10;
      var encX = Math.min(mT1(te) + 10, gx1 + gw1 - encW - 2);
      var encY = Math.max(mS1(se) - 22, gy1 + 14);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillRect(encX - 5, encY - 12, encW, 17);
      ctx.fillStyle = '#15803D'; ctx.textAlign = 'left';
      ctx.fillText(encTxt, encX, encY);
    }
    ctx.restore();

    // Gráfico v x t
    var gx2 = 548, gy2 = 166, gw2 = 364, gh2 = 228;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx2 - 36, gy2 - 24, gw2 + 54, gh2 + 56, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Velocidade × Tempo (v × t)', gx2, gy2 - 6);
    var vMin = -20, vMax = 30;
    function mT2(vt) { return gx2 + (vt / s.tmax) * gw2; }
    function mV2(vv) { return gy2 + gh2 - ((vv - vMin) / (vMax - vMin)) * gh2; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    [-20, 0, 15, 30].forEach(function (vv) {
      ctx.beginPath(); ctx.moveTo(gx2, mV2(vv)); ctx.lineTo(gx2 + gw2, mV2(vv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(String(vv), gx2 - 6, mV2(vv) + 3.5);
    });
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(gx2, gy2); ctx.lineTo(gx2, gy2 + gh2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(gx2, mV2(0)); ctx.lineTo(gx2 + gw2, mV2(0)); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(gx2, gy2 - 5); ctx.lineTo(gx2 - 3.5, gy2 + 2); ctx.lineTo(gx2 + 3.5, gy2 + 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(gx2 + gw2 + 5, mV2(0)); ctx.lineTo(gx2 + gw2 - 2, mV2(0) - 3.5); ctx.lineTo(gx2 + gw2 - 2, mV2(0) + 3.5); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('v (m/s)', gx2 + 6, gy2 + 9);
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    [0, 2, 4, 6, 8, 10].forEach(function (tv) { ctx.fillText(tv + 's', mT2(tv), gy2 + gh2 + 14); });
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10px sans-serif';
    ctx.fillText('t (s)', gx2 + gw2 / 2, gy2 + gh2 + 27);
    ctx.fillStyle = 'rgba(0,82,107,0.16)';
    ctx.fillRect(mT2(0), Math.min(mV2(0), mV2(s.va)), mT2(s.t) - mT2(0), Math.abs(mV2(0) - mV2(s.va)));
    ctx.fillStyle = 'rgba(217,119,6,0.16)';
    ctx.fillRect(mT2(0), Math.min(mV2(0), mV2(s.vb)), mT2(s.t) - mT2(0), Math.abs(mV2(0) - mV2(s.vb)));
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT2(0), mV2(s.va)); ctx.lineTo(mT2(10), mV2(s.va)); ctx.stroke();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT2(0), mV2(s.vb)); ctx.lineTo(mT2(10), mV2(s.vb)); ctx.stroke();
    // Pontos animados em v × t
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(mT2(s.t), mV2(s.va), 5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT2(s.t), mV2(s.vb), 5, 0, Math.PI * 2); ctx.fill();

    byId('val-s0a').textContent = s.s0a + ' m'; byId('val-va').textContent = s.va + ' m/s';
    byId('val-s0b').textContent = s.s0b + ' m'; byId('val-vb').textContent = s.vb + ' m/s';
    byId('tel-mru-t').textContent = fmt(s.t, 1) + ' s';
    byId('tel-mru-sa').textContent = fmt(sA, 1) + ' m';
    byId('tel-mru-sb').textContent = fmt(sB, 1) + ' m';

    var box = byId('mru-encontro-box');
    if (isDes) {
      box.innerHTML = '<strong>Encontro oculto.</strong> Calcule tₑ abaixo!';
    } else if (!hasEnc) {
      box.innerHTML = Math.abs(s.s0a - s.s0b) < 1e-6 ? '<strong>Movimentos idênticos.</strong>' : '<strong>Sem encontro:</strong> retas paralelas.';
    } else if (te >= 0) {
      box.innerHTML = '<strong>Encontro:</strong> t = ' + fmt(te, 2) + ' s em s = ' + fmt(se, 1) + ' m.';
    } else {
      box.innerHTML = '<strong>Sem encontro futuro</strong> (t = ' + fmt(te, 2) + ' s).';
    }
    wm(ctx, w, h);
  }

  function redrawActive() {
    if (activeLab === 'referencial') drawRef();
    else if (activeLab === 'vm') drawVm();
    else if (activeLab === 'extenso') drawExt();
    else if (activeLab === 'anatomia') drawAna();
    else drawMru();
  }

  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    var anyRunning = false;
    if (activeLab === 'referencial' && state.ref.running) {
      state.ref.t += dt * 0.7;
      var tQ = Math.sqrt((2 * state.ref.h) / 9.8);
      if (state.ref.t >= tQ) { state.ref.t = tQ; state.ref.running = false; } else anyRunning = true;
      drawRef();
    } else if (activeLab === 'vm' && state.vm.running) {
      state.vm.t += dt * 1.4;
      var tV = state.vm.d1 / state.vm.v1 + state.vm.d2 / state.vm.v2;
      if (state.vm.t >= tV) { state.vm.t = tV; state.vm.running = false; } else anyRunning = true;
      drawVm();
    } else if (activeLab === 'extenso' && state.ext.running) {
      state.ext.t += dt * 4;
      var tE = (state.ext.ltrem + state.ext.ltunel) / state.ext.v;
      if (state.ext.t >= tE) { state.ext.t = tE; state.ext.running = false; } else anyRunning = true;
      drawExt();
    } else if (activeLab === 'anatomia' && state.ana.running) {
      state.ana.t += dt * 1.4;
      if (state.ana.t >= state.ana.tmax) { state.ana.t = state.ana.tmax; state.ana.running = false; byId('btn-ana-play').textContent = 'Reiniciar'; } else anyRunning = true;
      drawAna();
    } else if (activeLab === 'mru' && state.mru.running) {
      state.mru.t += dt * 1.3;
      if (state.mru.t >= state.mru.tmax) { state.mru.t = state.mru.tmax; state.mru.running = false; byId('btn-mru-play').textContent = 'Reiniciar'; } else anyRunning = true;
      drawMru();
    }
    if (anyRunning) rafId = requestAnimationFrame(tick);
    else { rafId = null; lastTs = null; }
  }
  function startLoop() { if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } }

  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id);
    });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) {
      p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none';
    });
    redrawActive();
  }

  /* -----------------------------------------------------------------------
     DESAFIOS DAS 5 BANCADAS DO M2
     ----------------------------------------------------------------------- */
  var REF_CHALS = [
    { vtrem: 20, h: 4.9 }, { vtrem: 15, h: 4.9 }, { vtrem: 10, h: 19.6 / 2 }, { vtrem: 25, h: 8.0 }, { vtrem: 30, h: 4.9 }
  ];
  var VM_CHALS = [
    { d1: 60, v1: 20, d2: 60, v2: 10, ret: false }, { d1: 60, v1: 30, d2: 60, v2: 15, ret: true },
    { d1: 80, v1: 20, d2: 40, v2: 10, ret: false }, { d1: 100, v1: 25, d2: 100, v2: 20, ret: true }
  ];
  var EXT_CHALS = [
    { ltrem: 120, ltunel: 400, v: 20 }, { ltrem: 180, ltunel: 420, v: 30 },
    { ltrem: 200, ltunel: 550, v: 25 }, { ltrem: 100, ltunel: 350, v: 15 }
  ];
  var ANA_CHALS = [
    { s0: 10, v: 12 }, { s0: 140, v: -10 }, { s0: 40, v: 0 }, { s0: -20, v: 14 }, { s0: 90, v: -6 }
  ];
  var MRU_CHALS = [
    { s0a: 0, va: 15, s0b: 60, vb: 5 }, { s0a: 0, va: 12, s0b: 100, vb: -8 },
    { s0a: 10, va: 20, s0b: 50, vb: 10 }, { s0a: 0, va: 18, s0b: 90, vb: -12 }
  ];

  function parseBrNum(id) {
    var s = String(byId(id).value || '').trim().replace(',', '.');
    return s === '' ? NaN : Number(s);
  }

  function setupDesafio(key, list, onApply) {
    function setMode(mode) {
      state[key].mode = mode;
      document.querySelectorAll('[data-' + key + '-mode]').forEach(function (b) {
        b.classList.toggle('ativo', b.getAttribute('data-' + key + '-mode') === mode);
      });
      byId(key + '-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
      var sb = byId(key + '-slider-bar');
      if (sb) sb.style.display = (mode === 'desafio' && key === 'ana') ? 'none' : 'flex';
      if (mode === 'desafio') novo();
      else { state[key].resolvido = false; redrawActive(); }
    }
    function novo() {
      var ch = list[Math.floor(Math.random() * list.length)];
      state[key].chal = ch;
      state[key].resolvido = false;
      onApply(ch);
      byId(key + '-ans').value = '';
      byId(key + '-feedback').style.display = 'none';
      redrawActive();
    }
    document.querySelectorAll('[data-' + key + '-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setMode(b.getAttribute('data-' + key + '-mode')); });
    });
    byId('btn-' + key + '-new').addEventListener('click', novo);
    return { novo: novo };
  }

  /* -----------------------------------------------------------------------
     FIGURAS CLICÁVEIS DE CONCEITO & SÍNTESE (M2 — 6 figuras com LaTeX)
     ----------------------------------------------------------------------- */
  function initConceitoM2() {
    var st = { ref: 0, ds: 0, vm: 0, ext: 0, enc: 0, graf: 0 };
    function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
    function stepGroup(key, idx, mode) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + key + '"]');
      if (!fig) return;
      fig.querySelectorAll('.svg-step').forEach(function (el) {
        var s = parseInt(el.getAttribute('data-step'), 10);
        if (mode === 'cum') { el.classList.toggle('on', s <= idx); el.classList.toggle('dim', s > idx); }
        else { el.classList.toggle('on', s === idx); el.classList.toggle('dim', s !== idx); }
      });
    }

    var map = {
      'm2-ref': function () {
        var list = [
          { y: 58, x2: 226, l: '$t = 0$: no trem $v_x = 0$; na estação $v_x = v_{\\text{trem}}$', i: 't = 0 (1/3)' },
          { y: 81.5, x2: 283, l: '$t = t_q/2$: mesma altura $y = \\tfrac{1}{2}gt^2$ nos dois referenciais', i: 'Metade (2/3)' },
          { y: 152, x2: 340, l: '$t = t_q$: mesmo instante de chegada; $x = v_{\\text{trem}}\\,t_q$', i: 'Chão (3/3)' }
        ];
        st.ref = (st.ref + 1) % 3; var d = list[st.ref];
        byId('m2-fig-b1').setAttribute('cy', String(d.y));
        byId('m2-fig-b2').setAttribute('cx', String(d.x2));
        byId('m2-fig-b2').setAttribute('cy', String(d.y));
        byId('ltx-m2-ref').innerHTML = d.l; byId('ind-m2-ref').textContent = d.i; rM(byId('ltx-m2-ref'));
      },
      'm2-ds': function () {
        var list = [
          { l: 'Ida: $\\Delta s_1 = +50\\,\\text{m}$', i: 'Ida (1/3)' },
          { l: 'Retorno: $\\Delta s_2 = -20\\,\\text{m}$', i: 'Retorno (2/3)' },
          { l: 'Final: $\\Delta s = +30\\,\\text{m}$ &nbsp;|&nbsp; $d = 50 + 20 = 70\\,\\text{m}$', i: 'Comparação (3/3)' }
        ];
        st.ds = (st.ds + 1) % 3; stepGroup('m2-ds', st.ds, 'cum');
        byId('ltx-m2-ds').innerHTML = list[st.ds].l; byId('ind-m2-ds').textContent = list[st.ds].i; rM(byId('ltx-m2-ds'));
      },
      'm2-vm': function () {
        var list = [
          { l: '$72\\,\\text{km/h} \\div 3{,}6 = 20\\,\\text{m/s}$', i: 'Conversão (1/3)' },
          { l: 'Mesma distância $\\implies t_2 = 2\\,t_1$ no trecho lento', i: 'Tempos (2/3)' },
          { l: '$v_m = \\dfrac{2\\cdot 60\\cdot 30}{60+30} = 40\\,\\text{km/h}$', i: 'Harmônica (3/3)' }
        ];
        st.vm = (st.vm + 1) % 3; stepGroup('m2-vm', st.vm, 'cum');
        byId('ltx-m2-vm').innerHTML = list[st.vm].l; byId('ind-m2-vm').textContent = list[st.vm].i; rM(byId('ltx-m2-vm'));
      },
      'm2-ext': function () {
        var list = [
          { tx: 0, l: 'Entrada ($t = 0$): dianteira toca o túnel', i: 'Entrada (1/3)' },
          { tx: 100, l: 'Meio: trem dentro do túnel ($\\Delta s_{\\text{parcial}}$)', i: 'Meio (2/3)' },
          { tx: 206, l: 'Saída completa: $\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}}$', i: 'Saída (3/3)' }
        ];
        st.ext = (st.ext + 1) % 3; var d = list[st.ext];
        byId('m2-fig-trem').style.transform = 'translateX(' + d.tx + 'px)';
        byId('ltx-m2-ext').innerHTML = d.l; byId('ind-m2-ext').textContent = d.i; rM(byId('ltx-m2-ext'));
      },
      'm2-enc': function () {
        var list = [
          { l: '1. Móvel A: $s_A(t) = s_{0A} + v_A t$', i: 'Reta A (1/3)' },
          { l: '2. Móvel B: $s_B(t) = s_{0B} + v_B t$', i: 'Reta B (2/3)' },
          { l: '3. Encontro: $t_e = \\dfrac{s_{0B}-s_{0A}}{v_A-v_B}$', i: 'Encontro (3/3)' }
        ];
        st.enc = (st.enc + 1) % 3; stepGroup('m2-enc', st.enc, 'cum');
        byId('ltx-m2-enc').innerHTML = list[st.enc].l; byId('ind-m2-enc').textContent = list[st.enc].i; rM(byId('ltx-m2-enc'));
      },
      'm2-graf': function () {
        var list = [
          { l: 'Em $s\\times t$: $v = \\dfrac{\\Delta s}{\\Delta t} = \\tan\\theta$', i: 'Inclinação (1/3)' },
          { l: 'Área acima do eixo $t$: $+\\Delta s$ (avanço)', i: 'Área + (2/3)' },
          { l: 'Área abaixo do eixo $t$: $-\\Delta s$ (recuo)', i: 'Área − (3/3)' }
        ];
        st.graf = (st.graf + 1) % 3; stepGroup('m2-graf', st.graf, 'unico');
        byId('ltx-m2-graf').innerHTML = list[st.graf].l; byId('ind-m2-graf').textContent = list[st.graf].i; rM(byId('ltx-m2-graf'));
      }
    };

    Object.keys(map).forEach(function (key) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + key + '"]');
      if (!fig) return;
      fig.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return;
        map[key]();
      });
      var btn = fig.querySelector('[data-anim-step="' + key + '"]');
      if (btn) btn.addEventListener('click', function (ev) { ev.stopPropagation(); map[key](); });
    });
  }

  var EXDES_M2 = {
    'm2-t1': [
      {
        ex: 'Um passageiro sentado em um trem a $80\\,\\text{km/h}$ está em <strong>repouso</strong> em relação ao banco, mas em <strong>movimento</strong> em relação à estação.',
        ch: 'Um objeto cai do teto dentro de um vagão em MRU. Qual é a trajetória vista por quem está na estação?',
        re: 'Um <strong>arco de parábola</strong>, pois para a estação o objeto combina queda vertical ($v_y = gt$) com movimento horizontal ($v_x = v_{\\text{trem}}$).'
      },
      {
        ex: 'A Terra percorre sua órbita a cerca de $30\\,\\text{km/s}$ em relação ao Sol, mas consideramos uma mesa da sala em repouso em relação ao piso.',
        ch: 'Faz sentido afirmar que um corpo está em “repouso absoluto” sem indicar o referencial?',
        re: '<strong>Não!</strong> Repouso e movimento são sempre relativos ao referencial adotado.'
      },
      {
        ex: 'Um carro de $4\\,\\text{m}$ viajando de São Paulo ao Rio ($430\\,\\text{km}$) pode ser modelado como <strong>ponto material</strong>.',
        ch: 'O mesmo carro de $4\\,\\text{m}$ estacionando em uma vaga de $5\\,\\text{m}$ é ponto material ou corpo extenso?',
        re: '<strong>Corpo extenso</strong>, pois seu comprimento é comparável ao tamanho da vaga.'
      },
      {
        ex: 'Uma bicicleta solta um parafuso da roda em movimento. Para o ciclista, o ponto de contato realiza movimento circular; para o solo, uma <em>cicloide</em>.',
        ch: 'Por que duas pessoas podem descrever trajetórias diferentes para a mesma partícula?',
        re: 'Porque a trajetória é o lugar geométrico das posições medidas em um <strong>referencial específico</strong>.'
      },
      {
        ex: 'Dois carros correm lado a lado a $100\\,\\text{km/h}$ na mesma faixa e sentido: a velocidade relativa entre eles é $0\\,\\text{km/h}$.',
        ch: 'Qual é a velocidade relativa se os dois carros aproximam-se em sentidos opostos, ambos a $80\\,\\text{km/h}$?',
        re: '$v_{\\text{rel}} = 80 - (-80) = \\mathbf{160\\,\\text{km/h}}$ (as velocidades somam-se em módulo!).'
      }
    ],
    'm2-t2': [
      {
        ex: 'Ida de $50\\,\\text{m}$ e retorno de $20\\,\\text{m}$: $\\Delta s = (+50) + (-20) = \\mathbf{+30\\,\\text{m}}$, enquanto $d = 50 + 20 = \\mathbf{70\\,\\text{m}}$.',
        ch: 'Um nadador completa 4 voltas (ida e volta) em uma piscina de $50\\,\\text{m}$. Qual o deslocamento $\\Delta s$ e a distância $d$?',
        re: 'Como retorna ao ponto de partida: $\\Delta s = \\mathbf{0\\,\\text{m}}$ e $d = 4 \\times 100 = \\mathbf{400\\,\\text{m}}$.'
      },
      {
        ex: 'Uma pessoa sai do marco $s_0 = 120\\,\\text{m}$ e chega ao marco $s_f = 40\\,\\text{m}$: $\\Delta s = 40 - 120 = \\mathbf{-80\\,\\text{m}}$ (sentido negativo).',
        ch: 'O sinal negativo em $\\Delta s = -80\\,\\text{m}$ significa que a distância percorrida é negativa?',
        re: '<strong>Não!</strong> Indica apenas movimento no sentido contrário ao eixo orientado; a distância é sempre positiva ($d \\ge 80\\,\\text{m}$).'
      },
      {
        ex: 'Em uma pista circular de raio $R$, meia volta equivale a $d = \\pi R$ (arco) e $|\\Delta s| = 2R$ (diâmetro).',
        ch: 'Se um atleta completa exatamente 1 volta inteira na pista circular de $400\\,\\text{m}$, qual é sua velocidade escalar média vetorial?',
        re: 'Como $\\Delta s = 0$, a velocidade vetorial média é <strong>nula ($0\\,\\text{m/s}$)</strong>.'
      },
      {
        ex: 'Quando o móvel não inverte o sentido da trajetória retilínea, temos sempre $d = |\\Delta s|$.',
        ch: 'É possível ter $|\\Delta s| > d$ em algum movimento real?',
        re: '<strong>Nunca!</strong> A menor distância entre dois pontos é a linha reta, portanto sempre $|\\Delta s| \\le d$.'
      },
      {
        ex: 'Um robô anda $3\\,\\text{m}$ para leste e $4\\,\\text{m}$ para norte: $d = 7\\,\\text{m}$, mas $|\\Delta s| = \\sqrt{3^2 + 4^2} = \\mathbf{5\\,\\text{m}}$.',
        ch: 'Um drone voa $6\\,\\text{m}$ para oeste e $8\\,\\text{m}$ para sul. Calcule $d$ e $|\\Delta s|$.',
        re: '$d = 6 + 8 = \\mathbf{14\\,\\text{m}}$ e $|\\Delta s| = \\sqrt{6^2 + 8^2} = \\mathbf{10\\,\\text{m}}$.'
      }
    ],
    'm2-t3': [
      {
        ex: 'Ida a $60\\,\\text{km/h}$ e volta a $30\\,\\text{km/h}$ (mesma distância): $v_m = \\frac{2\\cdot 60\\cdot 30}{60+30} = \\mathbf{40\\,\\text{km/h}}$.',
        ch: 'Um carro percorre a primeira metade de uma viagem a $80\\,\\text{km/h}$ e a segunda a $120\\,\\text{km/h}$. Calcule $v_m$.',
        re: 'Média harmônica: $v_m = \\frac{2\\cdot 80\\cdot 120}{80+120} = \\frac{19.200}{200} = \\mathbf{96\\,\\text{km/h}}$.'
      },
      {
        ex: 'Conversão rápida: $72\\,\\text{km/h} \\div 3{,}6 = \\mathbf{20\\,\\text{m/s}}$ e $15\\,\\text{m/s} \\times 3{,}6 = \\mathbf{54\\,\\text{km/h}}$.',
        ch: 'Um trem-bala viaja a $324\\,\\text{km/h}$. Qual é sua velocidade em $\\text{m/s}$?',
        re: '$324 / 3{,}6 = \\mathbf{90\\,\\text{m/s}}$.'
      },
      {
        ex: 'Se um móvel viaja durante <strong>tempos iguais</strong> a $60\\,\\text{km/h}$ e $30\\,\\text{km/h}$, aí sim usamos a média aritmética: $v_m = (60+30)/2 = 45\\,\\text{km/h}$.',
        ch: 'Um ciclista pedala 1 hora a $20\\,\\text{km/h}$ e 1 hora a $30\\,\\text{km/h}$. Qual é sua velocidade média?',
        re: '$d = 20 + 30 = 50\\,\\text{km}$ em $2\\,\\text{h} \\implies v_m = \\mathbf{25\\,\\text{km/h}}$ (tempos iguais = aritmética!).'
      },
      {
        ex: 'Para trechos diferentes, volte sempre à definição: $v_m = \\frac{d_1 + d_2}{t_1 + t_2} = \\frac{d_1 + d_2}{d_1/v_1 + d_2/v_2}$.',
        ch: 'Um veículo faz $100\\,\\text{m}$ em $5\\,\\text{s}$ e depois $140\\,\\text{m}$ em $7\\,\\text{s}$. Qual é $v_m$?',
        re: '$v_m = \\frac{100 + 140}{5 + 7} = \\frac{240}{12} = \\mathbf{20\\,\\text{m/s}}$.'
      },
      {
        ex: 'Na ida e volta pelo mesmo caminho, a <strong>velocidade vetorial média</strong> é zero ($\\Delta s = 0$), mas a <strong>rapidez média</strong> ($d/\\Delta t$) é positiva.',
        ch: 'Por que a média harmônica nunca fica maior que a média aritmética entre duas velocidades distintas?',
        re: 'Porque o móvel gasta <strong>mais tempo</strong> no trecho mais lento, puxando a média para baixo.'
      }
    ],
    'm2-t4': [
      {
        ex: 'Trem de $100\\,\\text{m}$ em túnel de $500\\,\\text{m}$ a $20\\,\\text{m/s}$: $\\Delta s = 600\\,\\text{m} \\implies \\Delta t = \\mathbf{30\\,\\text{s}}$.',
        ch: 'Um trem de $180\\,\\text{m}$ atravessa uma ponte de $420\\,\\text{m}$ em $20\\,\\text{s}$. Qual é sua velocidade em $\\text{km/h}$?',
        re: '$\\Delta s = 600\\,\\text{m}$, $v = 600/20 = 30\\,\\text{m/s} \\implies 30 \\times 3{,}6 = \\mathbf{108\\,\\text{km/h}}$.'
      },
      {
        ex: 'Um poste tem largura desprezível ($L_{\\text{poste}} \\approx 0$): para o trem passar pelo poste, basta percorrer $\\Delta s = L_{\\text{trem}}$.',
        ch: 'Um vagão de $120\\,\\text{m}$ leva $6\\,\\text{s}$ para passar completamente por um semáforo. Qual é sua velocidade?',
        re: '$v = 120 / 6 = \\mathbf{20\\,\\text{m/s}}$ ($72\\,\\text{km/h}$).'
      },
      {
        ex: 'Para permanecer <strong>inteiramente dentro</strong> do túnel (quando $L_{\\text{túnel}} > L_{\\text{trem}}$), a distância é a diferença: $\\Delta s = L_{\\text{túnel}} - L_{\\text{trem}}$.',
        ch: 'Um trem de $100\\,\\text{m}$ em túnel de $500\\,\\text{m}$ a $20\\,\\text{m/s}$ fica totalmente oculto por quanto tempo?',
        re: '$\\Delta s = 500 - 100 = 400\\,\\text{m} \\implies \\Delta t = 400/20 = \\mathbf{20\\,\\text{s}}$.'
      },
      {
        ex: 'Ultrapassagem de dois trens de comprimentos $L_1$ e $L_2$: no mesmo sentido $\\Delta t = \\frac{L_1+L_2}{|v_1-v_2|}$; em sentidos opostos $\\Delta t = \\frac{L_1+L_2}{v_1+v_2}$.',
        ch: 'Dois trens de $150\\,\\text{m}$ cada se cruzam em sentidos opostos, ambos a $15\\,\\text{m/s}$. Quanto dura o cruzamento?',
        re: '$\\Delta t = \\frac{150 + 150}{15 + 15} = \\frac{300}{30} = \\mathbf{10\\,\\text{s}}$.'
      },
      {
        ex: 'Uma esteira rolante de $30\\,\\text{m}$ a $1{,}0\\,\\text{m/s}$ com passageiro caminhando a $1{,}5\\,\\text{m/s}$ a favor resulta em $v = 2{,}5\\,\\text{m/s}$ ($\\Delta t = 12\\,\\text{s}$).',
        ch: 'Se o mesmo passageiro caminhar no sentido contrário ao da esteira, qual será sua velocidade em relação ao solo?',
        re: '$v = 1{,}5 - 1{,}0 = \\mathbf{0{,}5\\,\\text{m/s}}$ no sentido da caminhada (ou $-0{,}5$ no sentido da esteira).'
      }
    ],
    'm2-t5': [
      {
        ex: 'Para $s_A = 10 + 20t$ e $s_B = 70 - 10t$: $10 + 20t_e = 70 - 10t_e \\implies t_e = \\mathbf{2\\,\\text{s}}$ e $s_e = \\mathbf{50\\,\\text{m}}$.',
        ch: 'Ache o instante e a posição do encontro entre $s_A = 20 + 8t$ e $s_B = 68 + 2t$ (SI).',
        re: '$20 + 8t_e = 68 + 2t_e \\implies 6t_e = 48 \\implies t_e = \\mathbf{8\\,\\text{s}}$ e $s_e = \\mathbf{84\\,\\text{m}}$.'
      },
      {
        ex: 'Passagem pela origem ($s = 0$): se $s(t) = 40 - 8t$, então $0 = 40 - 8t \\implies t = \\mathbf{5\\,\\text{s}}$.',
        ch: 'Qual é o instante em que o móvel $s(t) = -30 + 6t$ (SI) cruza a origem?',
        re: '$0 = -30 + 6t \\implies t = \\mathbf{5\\,\\text{s}}$.'
      },
      {
        ex: 'Duas funções $s_A = 5 + 12t$ e $s_B = 35 + 12t$ têm o mesmo coeficiente angular ($v_A = v_B = 12$): as retas são paralelas e <strong>nunca se encontram</strong>.',
        ch: 'Se o cálculo de $s_A(t_e) = s_B(t_e)$ resultar em $t_e = -3\\,\\text{s}$, o que isso significa?',
        re: 'Não há encontro futuro ($t \\ge 0$): os móveis estariam se afastando após um cruzamento hipotético $3\\,\\text{s}$ antes do cronômetro iniciar.'
      },
      {
        ex: 'Móvel A sai da origem com $v_A = 15\\,\\text{m/s}$; móvel B sai $2\\,\\text{s}$ depois com $v_B = 25\\,\\text{m/s}$. Equação de B: $s_B = 25(t - 2)$ para $t \\ge 2$.',
        ch: 'Em que instante B alcança A?',
        re: '$15t = 25(t - 2) \\implies 15t = 25t - 50 \\implies 10t = 50 \\implies t = \\mathbf{5\\,\\text{s}}$ (em $s = 75\\,\\text{m}$).'
      },
      {
        ex: 'Na forma $s(t) = s_0 + vt$, $s_0$ é a posição em $t = 0$ (onde a reta corta o eixo vertical) e $v$ é a taxa de variação constante.',
        ch: 'Um móvel passa por $s = 12\\,\\text{m}$ em $t = 2\\,\\text{s}$ e por $s = 36\\,\\text{m}$ em $t = 6\\,\\text{s}$. Escreva $s(t)$.',
        re: '$v = \\frac{36-12}{6-2} = 6\\,\\text{m/s}$; como $12 = s_0 + 6(2) \\implies s_0 = 0$. Logo $s(t) = \\mathbf{6t}$.'
      }
    ],
    'm2-t6': [
      {
        ex: 'No gráfico $s \\times t$, se a reta sobe $40\\,\\text{m}$ em $5\\,\\text{s}$, sua inclinação é $v = 40/5 = \\mathbf{+8\\,\\text{m/s}}$ (progressivo).',
        ch: 'Se a reta em $s \\times t$ for horizontal, qual é o valor da velocidade e o estado do móvel?',
        re: 'Inclinação nula $\\implies v = \\mathbf{0}$ (o móvel está em <strong>repouso</strong>).'
      },
      {
        ex: 'No gráfico $v \\times t$, um retângulo de base $6\\,\\text{s}$ e altura $+12\\,\\text{m/s}$ indica $\\Delta s = 6 \\times 12 = \\mathbf{+72\\,\\text{m}}$.',
        ch: 'Em seguida, o gráfico vai para $v = -5\\,\\text{m/s}$ por $4\\,\\text{s}$. Qual o deslocamento total $\\Delta s$ e a distância $d$?',
        re: '$\\Delta s = +72 + (-20) = \\mathbf{+52\\,\\text{m}}$; já a distância soma módulos: $d = 72 + 20 = \\mathbf{92\\,\\text{m}}$.'
      },
      {
        ex: 'No MRU, a velocidade é constante, portanto o gráfico $a \\times t$ é sempre uma reta horizontal sobre o eixo ($a = 0$).',
        ch: 'Em um gráfico $s \\times t$, duas retas se cruzam no ponto $(4\\,\\text{s},\\, 50\\,\\text{m})$. O que representa esse ponto?',
        re: 'O <strong>encontro físico</strong> dos dois móveis: ambos ocupam a posição $50\\,\\text{m}$ no instante $4\\,\\text{s}$.'
      },
      {
        ex: 'Em um gráfico $v \\times t$, o cruzamento de duas linhas significa que os móveis têm a <em>mesma velocidade</em> naquele instante — não necessariamente a mesma posição!',
        ch: 'Por que a inclinação de $s \\times t$ tem unidade $\\text{m/s}$?',
        re: 'Porque é a razão $\\frac{\\Delta s\\,(\\text{m})}{\\Delta t\\,(\\text{s})}$, exatamente a definição de velocidade.'
      },
      {
        ex: 'Numa pista, comparar duas retas em $s \\times t$: a mais inclinada (maior $|\\tan\\theta|$) representa o móvel mais rápido.',
        ch: 'Uma reta com $v = -15\\,\\text{m/s}$ é mais ou menos inclinada que uma com $v = +5\\,\\text{m/s}$?',
        re: '<strong>Mais inclinada</strong> (em módulo, $15 > 5$), apenas decrescente (descendo para a direita).'
      }
    ]
  };

  /* -----------------------------------------------------------------------
     GUIAS DIDÁTICOS DAS BANCADAS ("ⓘ Sobre")
     ----------------------------------------------------------------------- */
  

  /* -----------------------------------------------------------------------
     GUIAS DIDÁTICOS DAS BANCADAS ("ⓘ Sobre")
     ----------------------------------------------------------------------- */
  var GUIAS_M2 = {
    referencial: {
      titulo: 'Referencial & Relatividade da Trajetória',
      subtitulo: 'Comparação visual entre o observador no trem e o observador na estação',
      conceitos: [
        '<strong>Repouso e movimento são relativos:</strong> a mesma partícula cai em reta vertical no trem e em <em>arco de parábola</em> vista da estação.',
        '<strong>Composição:</strong> $x(t) = v_{\\text{trem}}\\,t$ e $y(t) = \\tfrac{1}{2}gt^2$.',
        '<strong>Tempo de queda:</strong> $t_q = \\sqrt{2h/g}$ é idêntico nos dois referenciais!'
      ],
      passos: [
        { titulo: 'Compare os dois referenciais', subitens: ['Alterne entre <strong>No Trem</strong> e <strong>Na Estação</strong> para enxergar a diferença entre trajetória retilínea e parabólica.', 'Observe os vetores $\\vec{v}_x$ e $\\vec{v}_y$ em cada observador.'] },
        { titulo: 'Configure e execute o lançamento', subitens: ['Ajuste $v_{\\text{trem}}$ e a altura $h$, depois clique em <strong>Soltar Objeto</strong>.'] },
        { titulo: 'Resolva o modo <strong>Desafio</strong>', subitens: ['Calcule o tempo de queda e o alcance horizontal $x = v_{\\text{trem}}\\,t_q$ visto da estação e valide.'] }
      ],
      interacoes: [
        { nome: 'No Trem / Na Estação', desc: 'Alterna o referencial com paralaxe de fundo.' },
        { nome: 'Sliders v e h', desc: 'Varia velocidade do trem e altura de queda.' },
        { nome: 'Soltar Objeto / Reset', desc: 'Animação com rastro estroboscópico e vetores.' },
        { nome: 'Modo Desafio + Dica', desc: 'Pede para calcular $x$ a partir de $h$ e $v_{\\text{trem}}$.' }
      ],
      dica: 'Apesar de as trajetórias terem formas diferentes (reta vs. parábola), o objeto leva <strong>exatamente o mesmo tempo</strong> para atingir o chão em ambos os referenciais!'
    },
    vm: {
      titulo: 'Deslocamento vs. Distância & Velocidade Média',
      subtitulo: 'Média harmônica ($v_m = \\frac{2v_1v_2}{v_1+v_2}$), tempos e retorno',
      conceitos: [
        '<strong>Deslocamento vs. distância:</strong> $\\Delta s = s_f - s_0$, enquanto $d = |d_1| + |d_2|$.',
        '<strong>Definição geral:</strong> $v_m = \\frac{d_1 + d_2}{t_1 + t_2}$ com $t_i = d_i/v_i$.',
        '<strong>Média harmônica:</strong> quando $d_1 = d_2$, vale $\\frac{2v_1v_2}{v_1+v_2} < \\frac{v_1+v_2}{2}$.'
      ],
      passos: [
        { titulo: 'Analise a ponderação pelo tempo', subitens: ['Compare as barras de <strong>Tempo gasto em cada trecho</strong> com o gráfico <em>Real vs. Aritmética</em>.', 'Note por que o trecho mais lento pesa mais na média real.'] },
        { titulo: 'Separe deslocamento e distância', subitens: ['Marque a opção <strong>Retorno</strong> para observar $\\Delta s$ e $d$ assumirem valores distintos.'] },
        { titulo: 'Pratique no modo <strong>Desafio</strong>', subitens: ['Calcule a rapidez média $d/\\Delta t$ do percurso sorteado e confira o resultado.'] }
      ],
      interacoes: [
        { nome: 'Presets rápidos', desc: 'Trechos Iguais, Ida & Volta e Com Retorno.' },
        { nome: 'Sliders d₁, v₁, d₂, v₂', desc: 'Recalcula barras de tempo e comparação de médias.' },
        { nome: 'Caixa Retorno', desc: 'Inverte o sentido do trecho 2.' },
        { nome: 'Modo Desafio + Dica', desc: 'Oculta a barra verde até você calcular $d/\\Delta t$.' }
      ],
      dica: 'Nunca use média aritmética simples para distâncias iguais! O veículo gasta mais tempo no trecho lento, puxando a média real para baixo.'
    },
    extenso: {
      titulo: 'Corpo Extenso — Trem no Túnel',
      subtitulo: 'Travessia completa: $\\Delta s_{\\text{total}} = L_{\\text{trem}} + L_{\\text{túnel}}$',
      conceitos: [
        '<strong>Travessia completa:</strong> do toque da dianteira até a saída da cauda, $\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}}$.',
        '<strong>Tempo total:</strong> $\\Delta t = \\frac{L_{\\text{trem}} + L_{\\text{túnel}}}{v}$.'
      ],
      passos: [
        { titulo: 'Prepare e anime a travessia', subitens: ['Escolha um preset ou ajuste comprimento do trem, do túnel e velocidade.', 'Clique em <strong>Atravessar</strong> acompanhando os marcadores luminosos da dianteira e da cauda.'] },
        { titulo: 'Confirme o modelo no modo <strong>Desafio</strong>', subitens: ['Some $\\Delta s_{\\text{total}} = L_{\\text{trem}} + L_{\\text{túnel}}$, calcule $\\Delta t$ em segundos e confirme com a animação.'] }
      ],
      interacoes: [
        { nome: 'Presets de composição', desc: 'Trem Urbano, Cargueiro e Ponte Curta.' },
        { nome: 'Túnel translúcido', desc: 'Permite ver locomotiva e vagões atravessando com régua dinâmica.' },
        { nome: 'Modo Desafio + Dica', desc: 'Sorteia comprimentos e velocidade e valida seu cálculo.' }
      ],
      dica: 'Para travessia completa, <strong>some</strong> os comprimentos; para permanecer totalmente oculto no túnel, <strong>subtraia</strong>!'
    },
    anatomia: {
      titulo: 'Anatomia do MRU (Gráficos s, v e a)',
      subtitulo: 'Leitura simultânea de $s(t) = s_0 + vt$, $v(t) = \\text{cte}$ e $a(t) = 0$',
      conceitos: [
        '<strong>Inclinação em $s \\times t$:</strong> igual à velocidade $v$ (positiva, zero ou negativa).',
        '<strong>Área em $v \\times t$:</strong> fornece o deslocamento $\\Delta s$ com sinal.',
        '<strong>Aceleração nula:</strong> $a(t) = 0$ sempre no MRU.'
      ],
      passos: [
        { titulo: 'Compare regimes de movimento', subitens: ['Use os presets (<em>Progressivo</em>, <em>Repouso</em>, <em>Retrógrado</em>) ou os sliders para alterar sinal e módulo da velocidade.'] },
        { titulo: 'Extraia $v$ pela inclinação no <strong>Desafio</strong>', subitens: ['No modo <strong>Desafio</strong>, sliders e gráfico $v\\times t$ ficam ocultos: leia $\\Delta s/\\Delta t$ direto na reta de $s\\times t$ e valide.'] }
      ],
      interacoes: [
        { nome: 'Presets de regime', desc: 'Alterna entre $v>0$, $v=0$ e $v<0$.' },
        { nome: 'Triângulo de inclinação', desc: 'Destaca geometricamente $\\Delta s/\\Delta t$ em $s\\times t$.' },
        { nome: 'Modo Desafio', desc: 'Oculta $v$ e pede leitura direta com sinal.' }
      ],
      dica: 'Reta descendente em $s \\times t$ ($v < 0$) indica movimento retrógrado com velocidade constante — não desaceleração!'
    },
    mru: {
      titulo: 'Encontro de Móveis em MRU',
      subtitulo: 'Interseção de $s_A(t)$ e $s_B(t)$ e áreas em $v \\times t$',
      conceitos: [
        '<strong>Condição de encontro:</strong> $s_A(t_e) = s_B(t_e) \\implies t_e = \\frac{s_{0B} - s_{0A}}{v_A - v_B}$.',
        '<strong>Retas paralelas ($v_A = v_B$):</strong> nunca se encontram se $s_{0A} \\ne s_{0B}$.'
      ],
      passos: [
        { titulo: 'Selecione um cenário cinemático', subitens: ['Escolha <em>Ultrapassagem</em>, <em>Opostos</em> ou <em>Paralelos</em> e pressione <strong>Iniciar</strong>.', 'Acompanhe simultaneamente a pista, a interseção em $s(t)$ e as áreas sob $v(t)$.'] },
        { titulo: 'Preveja o encontro no modo <strong>Desafio</strong>', subitens: ['Iguale $s_A(t_e) = s_B(t_e)$ no papel e informe $t_e$ para revelar o ponto de encontro no gráfico.'] }
      ],
      interacoes: [
        { nome: 'Cenários prontos', desc: 'Ultrapassagem, Sentidos Opostos e Paralelos.' },
        { nome: '4 Sliders independentes', desc: 'Ajuste $s_{0A}, v_A, s_{0B}, v_B$ livremente.' },
        { nome: 'Modo Desafio + Mira', desc: 'Esconde $(t_e, s_e)$ e revela o ponto na validação.' }
      ],
      dica: 'No gráfico $s \\times t$, cruzamento = <strong>encontro</strong>. Em $v \\times t$, cruzamento = apenas mesma velocidade!'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM2();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M2);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M2[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M2[id]);
        }
      });
    });
    if (!byId('canvas-m2-ref')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (btn) {
      btn.addEventListener('click', function () { selectLab(btn.getAttribute('data-lab-id')); });
    });

    // Referencial
    byId('ref-v').addEventListener('input', function () { state.ref.vtrem = +this.value; state.ref.t = 0; drawRef(); });
    byId('ref-h').addEventListener('input', function () { state.ref.h = +this.value; state.ref.t = 0; drawRef(); });
    byId('btn-ref-trem').addEventListener('click', function () { state.ref.modo = 'trem'; drawRef(); });
    byId('btn-ref-est').addEventListener('click', function () { state.ref.modo = 'estacao'; drawRef(); });
    byId('btn-ref-play').addEventListener('click', function () {
      var tQ = Math.sqrt((2 * state.ref.h) / 9.8);
      if (state.ref.t >= tQ) state.ref.t = 0;
      state.ref.running = true; startLoop();
    });
    byId('btn-ref-reset').addEventListener('click', function () { state.ref.running = false; state.ref.t = 0; drawRef(); });
    setupDesafio('ref', REF_CHALS, function (ch) {
      state.ref.vtrem = ch.vtrem; state.ref.h = ch.h; state.ref.t = 0; state.ref.modo = 'estacao';
      byId('ref-v').value = String(ch.vtrem); byId('ref-h').value = String(ch.h);
      byId('ref-chal-enunciado').textContent = 'Para h = ' + fmt(ch.h, 1) + ' m e v = ' + ch.vtrem + ' m/s (g = 9,8 m/s²), qual o alcance horizontal x visto da estação?';
    });
    byId('btn-ref-check').addEventListener('click', function () {
      var v = parseBrNum('ref-ans'), fb = byId('ref-feedback');
      var tQ = Math.sqrt((2 * state.ref.h) / 9.8), esp = state.ref.vtrem * tQ;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Digite um número em metros (ex.: 20,0).'; fb.style.display = 'block'; return; }
      state.ref.tentativas++;
      if (Math.abs(v - esp) <= Math.max(0.6, esp * 0.04)) {
        state.ref.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "ref", true); state.ref.resolvido = true; fb.className = 'lab-feedback ok';
        fb.innerHTML = 'Correto! t<sub>q</sub> = ' + fmt(tQ, 2) + ' s → x = ' + fmt(esp, 1) + ' m.';
      } else {
        fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.innerHTML = 'Ainda não. Calcule t<sub>q</sub> = √(2h/g) e multiplique por v<sub>trem</sub>.';
      }
      fb.style.display = 'block'; byId('ref-score').textContent = 'Acertos: ' + state.ref.acertos + ' / ' + state.ref.tentativas; drawRef();
    });
    byId('btn-ref-hint').addEventListener('click', function () {
      var fb = byId('ref-feedback'); fb.className = 'lab-feedback info';
      fb.innerHTML = 'Dica: t<sub>q</sub> = √(2 × ' + fmt(state.ref.h, 1) + ' / 9,8) = ' + fmt(Math.sqrt(2 * state.ref.h / 9.8), 2) + ' s. Agora multiplique por v.';
      fb.style.display = 'block';
    });
    byId('ref-ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') byId('btn-ref-check').click(); });

    // vm
    byId('vm-d1').addEventListener('input', function () { state.vm.d1 = +this.value; state.vm.t = 0; drawVm(); });
    byId('vm-v1').addEventListener('input', function () { state.vm.v1 = +this.value; state.vm.t = 0; drawVm(); });
    byId('vm-d2').addEventListener('input', function () { state.vm.d2 = +this.value; state.vm.t = 0; drawVm(); });
    byId('vm-v2').addEventListener('input', function () { state.vm.v2 = +this.value; state.vm.t = 0; drawVm(); });
    byId('vm-retorno').addEventListener('change', function () { state.vm.retorno = this.checked; state.vm.t = 0; drawVm(); });
    byId('btn-vm-play').addEventListener('click', function () {
      var tV = state.vm.d1 / state.vm.v1 + state.vm.d2 / state.vm.v2;
      if (state.vm.t >= tV) state.vm.t = 0;
      state.vm.running = true; startLoop();
    });
    byId('btn-vm-reset').addEventListener('click', function () { state.vm.running = false; state.vm.t = 0; drawVm(); });
    document.querySelectorAll('[data-vm-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-vm-preset').split(',').map(Number);
        state.vm.d1 = p[0]; state.vm.v1 = p[1]; state.vm.d2 = p[2]; state.vm.v2 = p[3]; state.vm.retorno = !!p[4]; state.vm.t = 0; state.vm.running = false;
        byId('vm-d1').value = String(p[0]); byId('vm-v1').value = String(p[1]); byId('vm-d2').value = String(p[2]); byId('vm-v2').value = String(p[3]); byId('vm-retorno').checked = !!p[4];
        document.querySelectorAll('[data-vm-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawVm();
      });
    });
    setupDesafio('vm', VM_CHALS, function (ch) {
      state.vm.d1 = ch.d1; state.vm.v1 = ch.v1; state.vm.d2 = ch.d2; state.vm.v2 = ch.v2; state.vm.retorno = ch.ret; state.vm.t = 0;
      byId('vm-d1').value = String(ch.d1); byId('vm-v1').value = String(ch.v1); byId('vm-d2').value = String(ch.d2); byId('vm-v2').value = String(ch.v2); byId('vm-retorno').checked = ch.ret;
      byId('vm-chal-enunciado').textContent = 'Trecho 1: ' + ch.d1 + ' m a ' + ch.v1 + ' m/s; Trecho 2: ' + ch.d2 + ' m a ' + ch.v2 + ' m/s. Calcule d / Δt.';
    });
    byId('btn-vm-check').addEventListener('click', function () {
      var v = parseBrNum('vm-ans'), fb = byId('vm-feedback');
      var t1 = state.vm.d1 / state.vm.v1, t2 = state.vm.d2 / state.vm.v2;
      var esp = (state.vm.d1 + state.vm.d2) / (t1 + t2);
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Digite a rapidez média em m/s (ex.: 13,33).'; fb.style.display = 'block'; return; }
      state.vm.tentativas++;
      if (Math.abs(v - esp) <= Math.max(0.35, esp * 0.03)) {
        state.vm.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "vm", true); state.vm.resolvido = true; fb.className = 'lab-feedback ok';
        fb.textContent = 'Correto! Rapidez média = ' + fmt(esp, 2) + ' m/s (menor que a média aritmética!).';
      } else {
        fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Ainda não. Some as distâncias e divida pela soma dos tempos (d₁/v₁ + d₂/v₂).';
      }
      fb.style.display = 'block'; byId('vm-score').textContent = 'Acertos: ' + state.vm.acertos + ' / ' + state.vm.tentativas; drawVm();
    });
    byId('btn-vm-hint').addEventListener('click', function () {
      var fb = byId('vm-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: t₁ = ' + fmt(state.vm.d1 / state.vm.v1, 2) + ' s e t₂ = ' + fmt(state.vm.d2 / state.vm.v2, 2) + ' s.';
      fb.style.display = 'block';
    });
    byId('vm-ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') byId('btn-vm-check').click(); });

    // Corpo Extenso
    byId('ext-ltrem').addEventListener('input', function () { state.ext.ltrem = +this.value; state.ext.t = 0; drawExt(); });
    byId('ext-ltun').addEventListener('input', function () { state.ext.ltunel = +this.value; state.ext.t = 0; drawExt(); });
    byId('ext-v').addEventListener('input', function () { state.ext.v = +this.value; state.ext.t = 0; drawExt(); });
    byId('btn-ext-play').addEventListener('click', function () {
      var tE = (state.ext.ltrem + state.ext.ltunel) / state.ext.v;
      if (state.ext.t >= tE) state.ext.t = 0;
      state.ext.running = true; startLoop();
    });
    byId('btn-ext-reset').addEventListener('click', function () { state.ext.running = false; state.ext.t = 0; drawExt(); });
    document.querySelectorAll('[data-ext-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-ext-preset').split(',').map(Number);
        state.ext.ltrem = p[0]; state.ext.ltunel = p[1]; state.ext.v = p[2]; state.ext.t = 0; state.ext.running = false;
        byId('ext-ltrem').value = String(p[0]); byId('ext-ltun').value = String(p[1]); byId('ext-v').value = String(p[2]);
        document.querySelectorAll('[data-ext-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawExt();
      });
    });
    setupDesafio('ext', EXT_CHALS, function (ch) {
      state.ext.ltrem = ch.ltrem; state.ext.ltunel = ch.ltunel; state.ext.v = ch.v; state.ext.t = 0;
      byId('ext-ltrem').value = String(ch.ltrem); byId('ext-ltun').value = String(ch.ltunel); byId('ext-v').value = String(ch.v);
      byId('ext-chal-enunciado').textContent = 'Trem de ' + ch.ltrem + ' m em túnel de ' + ch.ltunel + ' m a ' + ch.v + ' m/s. Qual o Δt total?';
    });
    byId('btn-ext-check').addEventListener('click', function () {
      var v = parseBrNum('ext-ans'), fb = byId('ext-feedback');
      var esp = (state.ext.ltrem + state.ext.ltunel) / state.ext.v;
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Digite um tempo em segundos (ex.: 26,0).'; fb.style.display = 'block'; return; }
      state.ext.tentativas++;
      if (Math.abs(v - esp) <= Math.max(0.4, esp * 0.03)) {
        state.ext.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "ext", true); state.ext.resolvido = true; fb.className = 'lab-feedback ok';
        fb.textContent = 'Correto! Δs = ' + (state.ext.ltrem + state.ext.ltunel) + ' m → Δt = ' + fmt(esp, 2) + ' s.';
      } else {
        fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.innerHTML = 'Ainda não. Lembre-se de somar L<sub>trem</sub> + L<sub>túnel</sub> antes de dividir por v.';
      }
      fb.style.display = 'block'; byId('ext-score').textContent = 'Acertos: ' + state.ext.acertos + ' / ' + state.ext.tentativas; drawExt();
    });
    byId('btn-ext-hint').addEventListener('click', function () {
      var fb = byId('ext-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: some ' + state.ext.ltrem + ' + ' + state.ext.ltunel + ' = ' + (state.ext.ltrem + state.ext.ltunel) + ' m e divida por ' + state.ext.v + ' m/s.';
      fb.style.display = 'block';
    });
    byId('ext-ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') byId('btn-ext-check').click(); });

    // Anatomia MRU
    byId('ana-s0').addEventListener('input', function () { state.ana.s0 = +this.value; drawAna(); });
    byId('ana-v').addEventListener('input', function () { state.ana.v = +this.value; drawAna(); });
    byId('btn-ana-play').addEventListener('click', function () {
      if (state.ana.t >= state.ana.tmax) state.ana.t = 0;
      state.ana.running = !state.ana.running;
      this.textContent = state.ana.running ? 'Pausar' : 'Continuar';
      if (state.ana.running) startLoop();
    });
    byId('btn-ana-reset').addEventListener('click', function () {
      state.ana.running = false; state.ana.t = 0; byId('btn-ana-play').textContent = 'Iniciar'; drawAna();
    });
    document.querySelectorAll('[data-ana-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-ana-preset').split(',').map(Number);
        state.ana.s0 = p[0]; state.ana.v = p[1]; state.ana.t = 0; state.ana.running = false;
        byId('ana-s0').value = String(p[0]); byId('ana-v').value = String(p[1]); byId('btn-ana-play').textContent = 'Iniciar';
        document.querySelectorAll('[data-ana-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawAna();
      });
    });
    setupDesafio('ana', ANA_CHALS, function (ch) {
      state.ana.s0 = ch.s0; state.ana.v = ch.v; state.ana.t = 0; state.ana.running = false;
      byId('ana-chal-enunciado').textContent = 'No gráfico s × t: parte de s₀ = ' + ch.s0 + ' m e chega em s(10) = ' + (ch.s0 + ch.v * 10) + ' m. Qual é v (m/s)?';
    });
    byId('btn-ana-check').addEventListener('click', function () {
      var v = parseBrNum('ana-ans'), fb = byId('ana-feedback');
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Digite a velocidade com sinal (ex.: -10 ou 12).'; fb.style.display = 'block'; return; }
      state.ana.tentativas++;
      if (Math.abs(v - state.ana.v) <= 0.5) {
        state.ana.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "ana", true); state.ana.resolvido = true; fb.className = 'lab-feedback ok';
        fb.textContent = 'Correto! Inclinação v = Δs/Δt = ' + state.ana.v + ' m/s.';
      } else {
        fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Ainda não. Calcule (s(10) − s(0)) ÷ 10 e confira o sinal!';
      }
      fb.style.display = 'block'; byId('ana-score').textContent = 'Acertos: ' + state.ana.acertos + ' / ' + state.ana.tentativas; drawAna();
    });
    byId('btn-ana-hint').addEventListener('click', function () {
      var fb = byId('ana-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: Δs = (' + (state.ana.s0 + state.ana.v * 10) + ') − (' + state.ana.s0 + ') = ' + (state.ana.v * 10) + ' m em 10 s.';
      fb.style.display = 'block';
    });
    byId('ana-ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') byId('btn-ana-check').click(); });

    // Encontros MRU
    byId('mru-s0a').addEventListener('input', function () { state.mru.s0a = +this.value; drawMru(); });
    byId('mru-va').addEventListener('input', function () { state.mru.va = +this.value; drawMru(); });
    byId('mru-s0b').addEventListener('input', function () { state.mru.s0b = +this.value; drawMru(); });
    byId('mru-vb').addEventListener('input', function () { state.mru.vb = +this.value; drawMru(); });
    byId('btn-mru-play').addEventListener('click', function () {
      if (state.mru.t >= state.mru.tmax) state.mru.t = 0;
      state.mru.running = !state.mru.running;
      this.textContent = state.mru.running ? 'Pausar' : 'Continuar';
      if (state.mru.running) startLoop();
    });
    byId('btn-mru-reset').addEventListener('click', function () {
      state.mru.running = false; state.mru.t = 0; byId('btn-mru-play').textContent = 'Iniciar'; drawMru();
    });
    document.querySelectorAll('[data-mru-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-mru-preset').split(',').map(Number);
        state.mru.s0a = p[0]; state.mru.va = p[1]; state.mru.s0b = p[2]; state.mru.vb = p[3]; state.mru.t = 0; state.mru.running = false;
        byId('mru-s0a').value = String(p[0]); byId('mru-va').value = String(p[1]); byId('mru-s0b').value = String(p[2]); byId('mru-vb').value = String(p[3]);
        byId('btn-mru-play').textContent = 'Iniciar';
        document.querySelectorAll('[data-mru-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawMru();
      });
    });
    setupDesafio('mru', MRU_CHALS, function (ch) {
      state.mru.s0a = ch.s0a; state.mru.va = ch.va; state.mru.s0b = ch.s0b; state.mru.vb = ch.vb; state.mru.t = 0; state.mru.running = false;
      byId('mru-s0a').value = String(ch.s0a); byId('mru-va').value = String(ch.va); byId('mru-s0b').value = String(ch.s0b); byId('mru-vb').value = String(ch.vb);
      byId('mru-chal-enunciado').textContent = 'A: s₀=' + ch.s0a + ' m, v=' + ch.va + ' m/s  |  B: s₀=' + ch.s0b + ' m, v=' + ch.vb + ' m/s. Calcule tₑ (s).';
    });
    byId('btn-mru-check').addEventListener('click', function () {
      var v = parseBrNum('mru-ans'), fb = byId('mru-feedback');
      var esp = (state.mru.s0b - state.mru.s0a) / (state.mru.va - state.mru.vb);
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.textContent = 'Digite o instante em segundos (ex.: 4,0).'; fb.style.display = 'block'; return; }
      state.mru.tentativas++;
      if (Math.abs(v - esp) <= Math.max(0.25, esp * 0.04)) {
        state.mru.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "mru", true); state.mru.resolvido = true; fb.className = 'lab-feedback ok';
        fb.textContent = 'Correto! Encontro em tₑ = ' + fmt(esp, 2) + ' s (s = ' + fmt(state.mru.s0a + state.mru.va * esp, 1) + ' m).';
      } else {
        fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m2", "desafio", false); fb.innerHTML = 'Ainda não. Iguale s<sub>A</sub>(t) = s<sub>B</sub>(t) e isole t<sub>e</sub>!';
      }
      fb.style.display = 'block'; byId('mru-score').textContent = 'Acertos: ' + state.mru.acertos + ' / ' + state.mru.tentativas; drawMru();
    });
    byId('btn-mru-hint').addEventListener('click', function () {
      var fb = byId('mru-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: tₑ = (' + state.mru.s0b + ' − ' + state.mru.s0a + ') ÷ (' + state.mru.va + ' − (' + state.mru.vb + ')).';
      fb.style.display = 'block';
    });
    byId('mru-ans').addEventListener('keydown', function (e) { if (e.key === 'Enter') byId('btn-mru-check').click(); });

    document.addEventListener('cfis:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') redrawActive();
    });
    selectLab('referencial');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
