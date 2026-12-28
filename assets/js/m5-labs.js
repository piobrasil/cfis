/* =========================================================================
   CFIS — Módulo M5 • Queda Livre, Lançamento Vertical e Horizontal
   3 Bancadas 960px (Explorar + Desafio + Sobre + Marca d'água)
   + 4 Figuras Clicáveis em Conceito & Síntese (LaTeX via KaTeX)
   + EXDES_M5 (4 tópicos × 5 pares = 20 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'queda';
  var rafId = null, lastTs = null;
  var state = {
    q:   { h0: 20, v0: 0, g: 10, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    hz:  { h: 80, v0: 20, t: 0, running: false, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null },
    reg: { fase: 'idle', waitMs: 0, tDrop: 0, dCm: 0, tReac: 0, mode: 'explorar', resolvido: false, acertos: 0, tentativas: 0, chal: null, timerId: null }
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
  function drawAxesArrows(ctx, x, y, w, h, yZero) {
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + h); ctx.stroke();
    var yx = yZero != null ? yZero : (y + h);
    ctx.beginPath(); ctx.moveTo(x, yx); ctx.lineTo(x + w, yx); ctx.stroke();
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.moveTo(x, y - 5); ctx.lineTo(x - 3.5, y + 2); ctx.lineTo(x + 3.5, y + 2); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x + w + 5, yx); ctx.lineTo(x + w - 2, yx - 3.5); ctx.lineTo(x + w - 2, yx + 3.5); ctx.closePath(); ctx.fill();
  }
  function tempoSolo(h0, v0, g) { return (v0 + Math.sqrt(v0 * v0 + 2 * g * h0)) / g; }

  /* 1. QUEDA LIVRE E LANÇAMENTO VERTICAL */
  function drawQ() {
    var sc = setupCanvas('canvas-m5-q', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.q;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var tS = tempoSolo(s.h0, s.v0, s.g);
    var tCur = Math.min(s.t, tS);
    var hMax = Math.max(25, s.h0 + (s.v0 * s.v0) / (2 * s.g) + 8);
    var yCur = Math.max(0, s.h0 + s.v0 * tCur - 0.5 * s.g * tCur * tCur);
    var vyCur = s.v0 - s.g * tCur;

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Queda Livre & Lançamento Vertical — Simetria e Gráfico y(t)', 28, 32);

    // Torre à esquerda
    var groundY = 362, topY = 74, Hpx = groundY - topY;
    function mY(y) { return groundY - (y / hMax) * Hpx; }
    ctx.fillStyle = '#94A3B8'; ctx.fillRect(34, groundY, 260, 14);
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(72, mY(s.h0), 54, groundY - mY(s.h0));
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.6; ctx.strokeRect(72, mY(s.h0), 54, groundY - mY(s.h0));
    // Bola e vetor v
    var bx = 178, by = mY(yCur);
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
    if (Math.abs(vyCur) > 0.5) {
      var len = Math.max(-62, Math.min(62, -vyCur * 1.8));
      var dirV = len < 0 ? -1 : 1;
      if (Math.abs(len) < 14) len = dirV * 14;
      drawArrow(ctx, bx, by, bx, by + len, { cor: '#00526B', largura: 3, cabeca: 10, rotulo: 'v', offX: 14, offY: dirV * 2 });
    }
    ctx.fillStyle = '#334155'; ctx.font = '700 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('h₀ = ' + s.h0 + ' m', 99, Math.max(88, mY(s.h0) - 8));

    // Gráfico y x t à direita
    var gx = 370, gy = 78, gw = 536, gh = 278;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 38, gy - 16, gw + 58, gh + 58, 12); ctx.fill(); ctx.stroke();
    var tWin = Math.max(tS * 1.05, 2);
    function mT(tv) { return gx + (tv / tWin) * gw; }
    ctx.strokeStyle = '#E2E8F0'; ctx.lineWidth = 1;
    for (var i = 0; i <= 4; i++) {
      var yv = (i / 4) * hMax;
      ctx.beginPath(); ctx.moveTo(gx, mY(yv)); ctx.lineTo(gx + gw, mY(yv)); ctx.stroke();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(fmt(yv, 0), gx - 6, mY(yv) + 3.5);
    }
    drawAxesArrows(ctx, gx, gy, gw, gh, groundY);
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('t (s)', gx + gw / 2, gy + gh + 28); ctx.textAlign = 'left'; ctx.fillText('y (m)', gx + 8, gy + 10);

    if (!isDes) {
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3; ctx.beginPath();
      for (var k = 0; k <= 60; k++) {
        var tk = (k / 60) * tS, yk = Math.max(0, s.h0 + s.v0 * tk - 0.5 * s.g * tk * tk);
        if (k === 0) ctx.moveTo(mT(tk), mY(yk)); else ctx.lineTo(mT(tk), mY(yk));
      }
      ctx.stroke();
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(tCur), mY(yCur), 6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(fmt(tS, 2) + 's', mT(tS), groundY + 14);
    } else {
      ctx.fillStyle = '#92400E'; ctx.font = '800 14px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Curva oculta no Desafio!', gx + gw / 2, gy + gh / 2);
      ctx.fillStyle = '#64748B'; ctx.font = '600 12px sans-serif';
      ctx.fillText('Use y(t) = h₀ + v₀t − ½gt² = 0.', gx + gw / 2, gy + gh / 2 + 22);
    }

    byId('val-q-h0').textContent = s.h0 + ' m'; byId('val-q-v0').textContent = s.v0 + ' m/s'; byId('val-q-g').textContent = fmt(s.g, 1) + ' m/s²';
    byId('tel-q-t').textContent = fmt(tCur, 2) + ' s'; byId('tel-q-y').textContent = fmt(yCur, 1) + ' m';
    byId('tel-q-vy').textContent = fmt(vyCur, 1) + ' m/s'; byId('tel-q-ts').textContent = isDes ? '??? s' : (fmt(tS, 2) + ' s');
    wm(ctx, w, h);
  }

  /* 2. LANÇAMENTO HORIZONTAL */
  function drawHz() {
    var sc = setupCanvas('canvas-m5-hz', 960, 420); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.hz, g = 10;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var tVoo = Math.sqrt((2 * s.h) / g);
    var A = s.v0 * tVoo;
    var tCur = Math.min(s.t, tVoo);
    var xCur = s.v0 * tCur, yCur = s.h - 0.5 * g * tCur * tCur;
    var vyImp = g * tVoo, vImp = Math.hypot(s.v0, vyImp);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Lançamento Horizontal — Independência de x (MRU) e y (Queda Livre)', 28, 32);

    var gx = 84, gy = 68, gw = 812, gh = 286;
    var xMax = Math.max(120, Math.ceil(A * 1.15 / 20) * 20), yMax = Math.max(100, s.h * 1.15);
    function mX(xv) { return gx + (xv / xMax) * gw; }
    function mY(yv) { return gy + gh - (yv / yMax) * gh; }
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(gx - 42, gy - 12, gw + 62, gh + 54, 12); ctx.fill(); ctx.stroke();
    drawAxesArrows(ctx, gx, gy, gw, gh, gy + gh);
    ctx.fillStyle = '#1E293B'; ctx.font = '800 10.5px sans-serif'; ctx.textAlign = 'center';
    ctx.fillText('x (m)', gx + gw / 2, gy + gh + 28); ctx.textAlign = 'left'; ctx.fillText('y (m)', gx + 8, gy + 10);

    // Plataforma
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(gx - 28, mY(s.h), 28, gy + gh - mY(s.h));
    if (!isDes) {
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.8; ctx.setLineDash([6, 4]); ctx.beginPath();
      for (var i = 0; i <= 50; i++) {
        var ti = (i / 50) * tVoo;
        if (i === 0) ctx.moveTo(mX(s.v0 * ti), mY(s.h - 0.5 * g * ti * ti));
        else ctx.lineTo(mX(s.v0 * ti), mY(s.h - 0.5 * g * ti * ti));
      }
      ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = '#15803D'; ctx.beginPath(); ctx.arc(mX(A), mY(0), 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Alvo: ' + fmt(A, 1) + ' m', mX(A), gy + gh + 15);
    }
    var bx = mX(xCur), by = mY(Math.max(0, yCur));
    var vxLen = Math.max(22, Math.min(72, s.v0 * 1.6));
    var vyLen = tCur > 0.05 ? Math.min(60, g * tCur * 1.3) : 0;
    if (vyLen >= 10) {
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(bx + vxLen, by); ctx.lineTo(bx + vxLen, by + vyLen); ctx.lineTo(bx, by + vyLen); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(bx, by, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.stroke();
    // Vetores vₓ, vᵧ e resultante v
    drawArrow(ctx, bx, by, bx + vxLen, by, { cor: '#00526B', largura: 2.8, cabeca: 9, rotulo: 'vₓ', offX: 11, offY: -10 });
    if (vyLen >= 10) {
      drawArrow(ctx, bx, by, bx, by + vyLen, { cor: '#B91C1C', largura: 2.8, cabeca: 9, rotulo: 'vᵧ', offX: -14, offY: 6 });
      drawArrow(ctx, bx, by, bx + vxLen, by + vyLen, { cor: '#D97706', largura: 2.8, cabeca: 9.5, rotulo: 'v', offX: 12, offY: 10 });
    }

    byId('val-hz-h').textContent = s.h + ' m'; byId('val-hz-v0').textContent = s.v0 + ' m/s';
    byId('tel-hz-t').textContent = isDes ? '??? s' : (fmt(tVoo, 2) + ' s');
    byId('tel-hz-a').textContent = isDes ? '??? m' : (fmt(A, 1) + ' m');
    byId('tel-hz-vy').textContent = isDes ? '???' : (fmt(vyImp, 1) + ' m/s');
    byId('tel-hz-v').textContent = isDes ? '???' : (fmt(vImp, 1) + ' m/s');
    wm(ctx, w, h);
  }

  /* 3. TESTE DA RÉGUA (TEMPO DE REAÇÃO) */
  function drawReg() {
    var sc = setupCanvas('canvas-m5-reg', 960, 400); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h, s = state.reg;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Teste da Régua — Medida Direta do Tempo de Reação Humano', 28, 32);

    var fallPx = isDes ? (s.dCm * 5) : (s.fase === 'falling' ? (0.5 * 980 * s.tDrop * s.tDrop) * 5 : s.dCm * 5);
    var rX = 430, rY = Math.min(340, 38 + fallPx);
    // Régua
    ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(rX, rY, 64, 240, 5); ctx.fill(); ctx.stroke();
    for (var cm = 0; cm <= 40; cm += 5) {
      var ty = rY + 225 - cm * 5;
      ctx.strokeStyle = '#92400E'; ctx.lineWidth = cm % 10 === 0 ? 2 : 1;
      ctx.beginPath(); ctx.moveTo(rX, ty); ctx.lineTo(rX + (cm % 10 === 0 ? 22 : 12), ty); ctx.stroke();
      if (cm % 10 === 0) { ctx.fillStyle = '#78350F'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.fillText(cm + 'cm', rX + 26, ty + 3); }
    }
    // Linha de pega
    var handY = 263;
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 3; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(280, handY); ctx.lineTo(640, handY); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#15803D'; ctx.font = '800 12px sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Ponto de pega (0 cm)', 652, handY + 4);

    // Mensagem de status
    var msg = isDes ? ('Desafio: a régua caiu d = ' + fmt(s.dCm, 1) + ' cm. Calcule t = √(2d/g)!')
      : (s.fase === 'idle' ? 'Clique em "Iniciar Queda", aguarde o sinal verde e aperte SEGURAR! (ou Barra de Espaço).'
      : (s.fase === 'wait' ? 'Aguarde... prepare-se!'
      : (s.fase === 'falling' ? 'AGORA! SEGURE A RÉGUA!'
      : ('Você segurou em d = ' + fmt(s.dCm, 1) + ' cm → tempo de reação = ' + fmt(s.tReac, 3) + ' s!'))));
    ctx.font = '800 13.5px sans-serif'; ctx.textAlign = 'center';
    var msgW = Math.min(w - 40, ctx.measureText(msg).width + 26);
    ctx.fillStyle = 'rgba(255,255,255,0.94)'; ctx.strokeStyle = 'rgba(0,82,107,0.22)'; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(w / 2 - msgW / 2, 355, msgW, 28, 8) : ctx.rect(w / 2 - msgW / 2, 355, msgW, 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = s.fase === 'falling' ? '#B91C1C' : '#00526B';
    ctx.fillText(msg, w / 2, 374);

    byId('tel-reg-d').textContent = s.dCm > 0 ? (fmt(s.dCm, 1) + ' cm') : '— cm';
    byId('tel-reg-t').textContent = isDes ? '??? s' : (s.tReac > 0 ? (fmt(s.tReac, 3) + ' s') : '— s');
    byId('tel-reg-v').textContent = isDes ? '???' : (s.tReac > 0 ? (fmt(9.8 * s.tReac, 2) + ' m/s') : '— m/s');
    byId('tel-reg-cls').textContent = isDes ? 'Em teste' : (s.tReac === 0 ? 'Pronto' : (s.tReac < 0.18 ? 'Excelente!' : (s.tReac < 0.26 ? 'Ótimo' : 'Treine +1x')));
    wm(ctx, w, h);
  }

  function redraw() { if (activeLab === 'queda') drawQ(); else if (activeLab === 'horiz') drawHz(); else drawReg(); }
  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var any = false;
    if (activeLab === 'queda' && state.q.running) {
      state.q.t += dt; var tS = tempoSolo(state.q.h0, state.q.v0, state.q.g);
      if (state.q.t >= tS) { state.q.t = tS; state.q.running = false; } else any = true; drawQ();
    } else if (activeLab === 'horiz' && state.hz.running) {
      state.hz.t += dt; var tV = Math.sqrt((2 * state.hz.h) / 10);
      if (state.hz.t >= tV) { state.hz.t = tV; state.hz.running = false; } else any = true; drawHz();
    } else if (activeLab === 'regua' && state.reg.fase === 'falling') {
      state.reg.tDrop += dt;
      if (state.reg.tDrop > 0.35) { state.reg.fase = 'done'; state.reg.dCm = 45; state.reg.tReac = Math.sqrt(0.9 / 9.8); byId('btn-reg-catch').disabled = true; }
      else any = true;
      drawReg();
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

  /* FIGURAS CLICÁVEIS (4 figuras com LaTeX) */
  function initConceitoM5() {
    var st = { q: 0, v: 0, h: 0, r: 0 };
    function rM(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }
    function stepG(k, idx, cum) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.querySelectorAll('.svg-step').forEach(function (el) { var s = +el.getAttribute('data-step'); el.classList.toggle('on', cum ? s <= idx : s === idx); el.classList.toggle('dim', cum ? s > idx : s !== idx); });
    }
    var map = {
      'm5-queda': function () {
        var l = ['$t=0$: $v=0$, início da queda ($g=10\\,\\text{m/s}^2$)', '$t=1\\,\\text{s}$: $y = \\tfrac{1}{2}(10)(1^2) = 5\\,\\text{m}$', '$t=2\\,\\text{s}$: $y = 20\\,\\text{m}$ ($+15\\,\\text{m}$ = $3d$)', '$t=3\\,\\text{s}$: $y = 45\\,\\text{m}$ ($+25\\,\\text{m}$ = $5d$)'];
        st.q = (st.q + 1) % 4; stepG('m5-queda', st.q, true);
        byId('ltx-m5-queda').innerHTML = l[st.q]; byId('ind-m5-queda').textContent = 't = ' + st.q + ' s (' + (st.q + 1) + '/4)'; rM(byId('ltx-m5-queda'));
      },
      'm5-vert': function () {
        var l = [
          { x: 48, y: 134, c: '#15803D', t: 'Subida (v > 0)', op: '0', ltx: 'Subida: $v > 0,\\; a = -g$ (retardado)', i: 'Subida (1/3)' },
          { x: 180, y: 64, c: '#B91C1C', t: 'Ápice: v = 0, a = −g!', op: '1', ltx: 'Ápice ($H_{\\max}$): $v = 0$, mas $a = -g \\ne 0$!', i: 'Ápice (2/3)' },
          { x: 312, y: 134, c: '#D97706', t: 'Descida (v = −v₀)', op: '0', ltx: 'Descida: retorna ao solo com $-v_0$ ($t = 2t_{\\text{sub}}$)', i: 'Descida (3/3)' }
        ];
        st.v = (st.v + 1) % 3; var d = l[st.v];
        byId('m5-vert-dot').setAttribute('cx', String(d.x)); byId('m5-vert-dot').setAttribute('cy', String(d.y)); byId('m5-vert-dot').setAttribute('fill', d.c);
        byId('m5-vert-tan').style.opacity = d.op; byId('m5-vert-lbl').textContent = d.t;
        byId('m5-vert-lbl').setAttribute('x', String(Math.max(96, Math.min(246, d.x)))); byId('m5-vert-lbl').setAttribute('y', String(d.y - 12)); byId('m5-vert-lbl').setAttribute('fill', d.c);
        byId('ltx-m5-vert').innerHTML = d.ltx; byId('ind-m5-vert').textContent = d.i; rM(byId('ltx-m5-vert'));
      },
      'm5-horiz': function () {
        var l = [
          { x: 48, y: 44, dy: 0, t: 'Saída: vₓ = v₀, vᵧ = 0', ltx: '$t=0$: $v_x = v_0$, $v_y = 0$', i: 'Saída (1/3)' },
          { x: 180, y: 67.5, dy: 26, t: 'Meio: vₓ constante, vᵧ cresce!', ltx: 'Meio: $x = v_0 t$, $y = \\tfrac{1}{2}gt^2$', i: 'Meio (2/3)' },
          { x: 312, y: 138, dy: 46, t: 'Solo: |v| = √(vₓ² + vᵧ²)', ltx: 'Solo: $v_y = g\\,t_{\\text{voo}}$ e $A = v_0\\sqrt{2h/g}$', i: 'Solo (3/3)' }
        ];
        st.h = (st.h + 1) % 3; var d = l[st.h];
        byId('m5-hz-b').setAttribute('cx', String(d.x)); byId('m5-hz-b').setAttribute('cy', String(d.y));
        byId('m5-hz-vx').setAttribute('x1', String(d.x)); byId('m5-hz-vx').setAttribute('y1', String(d.y)); byId('m5-hz-vx').setAttribute('x2', String(d.x + 38)); byId('m5-hz-vx').setAttribute('y2', String(d.y));
        byId('m5-hz-vy').setAttribute('x1', String(d.x)); byId('m5-hz-vy').setAttribute('y1', String(d.y)); byId('m5-hz-vy').setAttribute('x2', String(d.x)); byId('m5-hz-vy').setAttribute('y2', String(Math.min(156, d.y + d.dy)));
        byId('m5-hz-vy').setAttribute('marker-end', d.dy > 0 ? 'url(#m5-arr-red)' : 'none');
        byId('m5-hz-lbl').textContent = d.t;
        byId('ltx-m5-horiz').innerHTML = d.ltx; byId('ind-m5-horiz').textContent = d.i; rM(byId('ltx-m5-horiz'));
      },
      'm5-reacao': function () {
        var l = [
          { y: 54, c: '#15803D', t: 'd = 12 cm → 0,16 s', ltx: 'Atento: $d = 0{,}12\\,\\text{m} \\implies t_r = 0{,}16\\,\\text{s}$', i: 'Atento (1/3)' },
          { y: 78, c: '#D97706', t: 'd = 20 cm → 0,20 s', ltx: 'Média humana: $d = 0{,}20\\,\\text{m} \\implies t_r = 0{,}20\\,\\text{s}$', i: 'Média (2/3)' },
          { y: 112, c: '#B91C1C', t: 'd = 45 cm → 0,30 s', ltx: 'Distraído: $d = 0{,}45\\,\\text{m} \\implies t_r = 0{,}30\\,\\text{s}$', i: 'Lento (3/3)' }
        ];
        st.r = (st.r + 1) % 3; var d = l[st.r];
        byId('m5-rc-mark').setAttribute('y1', String(d.y)); byId('m5-rc-mark').setAttribute('y2', String(d.y)); byId('m5-rc-mark').setAttribute('stroke', d.c);
        byId('m5-rc-d').setAttribute('y', String(d.y + 4)); byId('m5-rc-d').setAttribute('fill', d.c); byId('m5-rc-d').textContent = d.t;
        byId('ltx-m5-reacao').innerHTML = d.ltx; byId('ind-m5-reacao').textContent = d.i; rM(byId('ltx-m5-reacao'));
      }
    };
    Object.keys(map).forEach(function (k) {
      var f = document.querySelector('.conceito-ilustra[data-anim="' + k + '"]'); if (!f) return;
      f.addEventListener('click', function (ev) { if (ev.target && ev.target.closest && ev.target.closest('.btn-ilustra')) return; map[k](); });
      var b = f.querySelector('[data-anim-step="' + k + '"]'); if (b) b.addEventListener('click', function (ev) { ev.stopPropagation(); map[k](); });
    });
  }

  /* BARALHOS EXEMPLO / DESAFIO (4 × 5 = 20 pares) */
  var EXDES_M5 = {
    'm5-t1': [
      { ex: 'Pedra abandonada do alto de um edifício por $2\\,\\text{s}$ ($g=10$): $h = \\tfrac{1}{2}(10)(4) = \\mathbf{20\\,\\text{m}}$ e $v = \\mathbf{20\\,\\text{m/s}}$.', ch: 'Se cair por $3\\,\\text{s}$ a partir do repouso ($g=10$), quais são $h$ e $v$?', re: '$h = 5\\cdot 9 = \\mathbf{45\\,\\text{m}}$ e $v = \\mathbf{30\\,\\text{m/s}}$.' },
      { ex: 'No vácuo, uma pena e um martelo soltos juntos da mesma altura chegam juntos ao solo.', ch: 'Dobrar a massa do objeto dobra o tempo de queda livre?', re: '<strong>Não!</strong> A massa se cancela em $mg = ma \\implies a = g$.' },
      { ex: 'Sem o tempo, usamos $v^2 = 2gh$: de $h = 20\\,\\text{m}$, $v = \\sqrt{400} = \\mathbf{20\\,\\text{m/s}}$.', ch: 'Uma plataforma cai $45\\,\\text{m}$ antes de frear ($g=10$). Com que velocidade entra na frenagem?', re: '$v = \\sqrt{2\\cdot 10\\cdot 45} = \\sqrt{900} = \\mathbf{30\\,\\text{m/s}}$.' },
      { ex: 'Na Lua ($g \\approx 1{,}6\\,\\text{m/s}^2$), uma queda de $8\\,\\text{m}$ leva $t = \\sqrt{16/1{,}6} \\approx 3{,}16\\,\\text{s}$.', ch: 'O mesmo objeto na Terra cai de $8\\,\\text{m}$ em quanto tempo ($g=10$)?', re: '$t = \\sqrt{16/10} \\approx \\mathbf{1{,}26\\,\\text{s}}$ (bem mais rápido!).' },
      { ex: 'No 1º segundo cai $5\\,\\text{m}$; no 2º cai $+15\\,\\text{m}$; no 3º cai $+25\\,\\text{m}$ ($1:3:5$).', ch: 'Quanto cai somente durante o 4º segundo ($t=3$ a $4\\,\\text{s}$)?', re: '$7 \\times 5 = \\mathbf{35\\,\\text{m}}$ ($80 - 45 = 35\\,\\text{m}$).' }
    ],
    'm5-t2': [
      { ex: 'Lançado para cima com $v_0 = 20\\,\\text{m/s}$ ($g=10$): $t_{\\text{sub}} = 2\\,\\text{s}$ e $H_{\\max} = 400/20 = \\mathbf{20\\,\\text{m}}$.', ch: 'Qual é o tempo total de voo (ida e volta ao mesmo nível)?', re: '$t_{\\text{total}} = 2 \\times 2 = \\mathbf{4\\,\\text{s}}$.' },
      { ex: 'No ponto mais alto, $v_y = 0$, mas $a = -g = -10\\,\\text{m/s}^2$.', ch: 'A aceleração no topo da trajetória se anula?', re: '<strong>Nunca!</strong> A gravidade atua continuamente em todo o voo.' },
      { ex: 'Se $v_0$ dobra, a altura máxima $H_{\\max} = v_0^2/(2g)$ <strong>quadruplica</strong>.', ch: 'Para atingir $4\\times$ mais altura, por quanto devo multiplicar $v_0$?', re: 'Por $\\mathbf{2}$ (dobrar a velocidade inicial).' },
      { ex: 'Um atleta pula de $6{,}5\\,\\text{m}$ subindo mais $0{,}7\\,\\text{m}$ ($h_{\\text{tot}}=7{,}2\\,\\text{m}$): $v = \\sqrt{2\\cdot 10\\cdot 7{,}2} = \\mathbf{12\\,\\text{m/s}}$.', ch: 'Qual é a altura máxima para $v_0 = 30\\,\\text{m/s}$ ($g=10$)?', re: '$H_{\\max} = 900/20 = \\mathbf{45\\,\\text{m}}$.' },
      { ex: 'Por simetria, na descida o corpo cruza cada altura com a mesma rapidez da subida (sinal oposto).', ch: 'Se foi lançado a $+25\\,\\text{m/s}$, com que velocidade retorna à mão?', re: '$v = \\mathbf{-25\\,\\text{m/s}}$ (mesmo módulo, sentido oposto).' }
    ],
    'm5-t3': [
      { ex: 'Balão a $80\\,\\text{m}$ com $v_0 = 6\\,\\text{m/s}$ ($g=10$): $t = \\sqrt{160/10} = \\mathbf{4\\,\\text{s}}$ e $A = 6\\times 4 = \\mathbf{24\\,\\text{m}}$.', ch: 'Se o balão voasse a $10\\,\\text{m/s}$ na mesma altura, mudaria o tempo de queda?', re: '<strong>Não!</strong> Continua $4\\,\\text{s}$; apenas o alcance aumenta para $\\mathbf{40\\,\\text{m}}$.' },
      { ex: 'Avião a $500\\,\\text{m}$ e $144\\,\\text{km/h}$ ($40\\,\\text{m/s}$): $t = \\sqrt{1000/10} = 10\\,\\text{s} \\implies A = \\mathbf{400\\,\\text{m}}$.', ch: 'A velocidade horizontal precisa ser convertida de $\\text{km/h}$ para $\\text{m/s}$?', re: '<strong>Sim!</strong> $144/3{,}6 = 40\\,\\text{m/s}$ para usar o SI.' },
      { ex: 'Uma esteira despeja minério a $8\\,\\text{m/s}$ e ele cai por $0{,}6\\,\\text{s}$: $x = 4{,}8\\,\\text{m}$, $y = 1{,}8\\,\\text{m}$ e $v_y = 6\\,\\text{m/s}$.', ch: 'Qual é o módulo da velocidade resultante ao chegar no vagão?', re: '$v = \\sqrt{8^2 + 6^2} = \\mathbf{10\\,\\text{m/s}}$.' },
      { ex: 'Reduzir a altura $h$ pela metade diminui $t_{\\text{voo}}$ pelo fator $1/\\sqrt{2}$ (não pela metade!).', ch: 'Para manter o mesmo alcance $A$ com metade da altura, devemos dobrar $v_0$?', re: '<strong>Não!</strong> Basta multiplicar $v_0$ por $\\sqrt{2} \\approx 1{,}41$.' },
      { ex: 'Duas esferas (uma solta em queda livre, outra lançada horizontalmente) da mesma altura tocam o solo <strong>juntas</strong>.', ch: 'Qual das duas chega com maior módulo de velocidade?', re: 'A lançada horizontalmente, pois tem $v = \\sqrt{v_0^2 + v_y^2} > v_y$.' }
    ],
    'm5-t4': [
      { ex: 'Na régua, $d = 20\\,\\text{cm} = 0{,}20\\,\\text{m}$ ($g=10$): $t_r = \\sqrt{0{,}40/10} = \\mathbf{0{,}20\\,\\text{s}}$.', ch: 'Se a régua cair $45\\,\\text{cm}$ ($0{,}45\\,\\text{m}$), qual é o tempo de reação ($g=10$)?', re: '$t_r = \\sqrt{0{,}90/10} = \\mathbf{0{,}30\\,\\text{s}}$.' },
      { ex: 'No trânsito a $72\\,\\text{km/h}$ ($20\\,\\text{m/s}$), em $0{,}8\\,\\text{s}$ de reação o carro já anda $16\\,\\text{m}$ antes mesmo de frear!', ch: 'A $108\\,\\text{km/h}$ ($30\\,\\text{m/s}$), quanto anda no mesmo tempo de reação de $0{,}8\\,\\text{s}$?', re: '$d = 30 \\times 0{,}8 = \\mathbf{24\\,\\text{m}}$.' },
      { ex: 'No TBL Espirro, gotículas saem de $h \\approx 1{,}6\\,\\text{m}$: sem arrasto levariam $t = \\sqrt{3{,}2/10} \\approx 0{,}57\\,\\text{s}$ até o solo.', ch: 'A $5\\,\\text{m/s}$ horizontal, qual seria o alcance balístico ideal dessas gotículas?', re: '$A = 5 \\times 0{,}57 \\approx \\mathbf{2{,}8\\,\\text{m}}$ (justificando o distanciamento!).' },
      { ex: 'Na prática real, gotículas muito finas (aerossóis) ficam suspensas no ar porque a resistência do ar equilibra o peso.', ch: 'Por que usar máscara reduz drasticamente o alcance horizontal do espirro?', re: 'Porque bloqueia e desacelera $v_0$ logo na saída!' },
      { ex: 'Para aumentar a precisão no experimento da régua, repetimos a queda várias vezes e usamos a média $\\bar{d}$.', ch: 'Por que $d$ deve ser convertido de $\\text{cm}$ para $\\text{m}$ antes de usar $g = 9{,}8\\,\\text{m/s}^2$?', re: 'Para manter coerência dimensional no SI ($\\text{m}$ com $\\text{m/s}^2$).' }
    ]
  };

  /* GUIAS (3 bancadas) */
  var GUIAS_M5 = {
    queda: {
      titulo: 'Queda Livre & Lançamento Vertical',
      subtitulo: '$y(t) = h_0 + v_0 t - \\tfrac{1}{2}gt^2$',
      conceitos: ['<strong>Queda livre:</strong> $v_0 = 0$, $h = \\tfrac{1}{2}gt^2$.', '<strong>Vertical:</strong> $v_y = 0$ no ápice, mas $a = -g$.'],
      passos: [
        { titulo: 'Defina condições iniciais', subitens: ['Escolha um preset ou ajuste $h_0$, $v_0$ e gravidade $g$.'] },
        { titulo: 'Execute o movimento', subitens: ['Clique em <strong>Soltar / Lançar</strong> acompanhando posição, velocidade e tempo de voo.'] },
        { titulo: 'Preveja o impacto no <strong>Desafio</strong>', subitens: ['Resolva a equação quadrática para $t_{\\text{solo}}$ e valide.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Queda 20 m, Vertical e Lua.' }, { nome: 'Gráfico y × t', desc: 'Mostra simetria e instante de impacto.' }, { nome: 'Modo Desafio', desc: 'Oculta a curva até validar seu cálculo.' }],
      dica: 'No ápice de um lançamento vertical, $v = 0$ mas a gravidade continua atuando!'
    },
    horiz: {
      titulo: 'Lançamento Horizontal (2D)',
      subtitulo: '$x = v_0 t$ e $y = \\tfrac{1}{2}gt^2$',
      conceitos: ['<strong>Independência de movimentos:</strong> o tempo de voo depende só de $h$.', '<strong>Alcance:</strong> $A = v_0\\sqrt{2h/g}$.'],
      passos: [
        { titulo: 'Ajuste altura e velocidade inicial', subitens: ['Defina a altura $h$ e o módulo de $v_0$ pelos sliders.'] },
        { titulo: 'Observe a independência dos eixos', subitens: ['Clique em <strong>Lançar</strong> e note $\\vec{v}_x$ constante enquanto $\\vec{v}_y$ cresce linearmente.'] },
        { titulo: 'Calcule o alcance no <strong>Desafio</strong>', subitens: ['Use $t_q = \\sqrt{2h/g}$ e $A = v_0 t_q$ para responder antes de conferir.'] }
      ],
      interacoes: [{ nome: 'Cenários', desc: 'Lançadeira 80 m, Balão e Esteira.' }, { nome: 'Vetores vₓ e vᵧ', desc: 'Decomposição vetorial em tempo real.' }, { nome: 'Modo Desafio', desc: 'Valida o alcance horizontal.' }],
      dica: 'Sempre converta $\\text{km/h} \\to \\text{m/s}$ antes de multiplicar pelo tempo de queda!'
    },
    regua: {
      titulo: 'Teste da Régua (Tempo de Reação)',
      subtitulo: '$t_r = \\sqrt{2d/g}$',
      conceitos: ['<strong>Medida indireta:</strong> a queda livre da régua converte seu reflexo em distância $d$.', '<strong>Fórmula:</strong> $t_r = \\sqrt{2d/g}$ (com $d$ em metros).'],
      passos: [
        { titulo: 'Meça seu tempo de reação no modo <strong>Explorar</strong>', subitens: ['Clique em <em>Iniciar Queda</em>, aguarde o disparo inesperado da régua e pressione <em>SEGURAR!</em> (ou Barra de Espaço).', 'Veja a conversão automática da distância percorrida $d$ em tempo $t_r$.'] },
        { titulo: 'Calcule no modo <strong>Desafio</strong>', subitens: ['Aplique $t_r = \\sqrt{2d/g}$ para a distância sorteada e confira.'] }
      ],
      interacoes: [{ nome: 'Teste real com teclado', desc: 'Suporta clique ou Barra de Espaço para reação rápida.' }, { nome: 'Desafio de cálculo', desc: 'Converte $\\text{cm} \\to \\text{m}$ e valida $t_r$.' }],
      dica: 'A média humana costuma ficar entre $0{,}18\\,\\text{s}$ e $0{,}25\\,\\text{s}$!'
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
    initConceitoM5();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M5);
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && window.CFIS.abrirGuiaBancada && GUIAS_M5[id]) window.CFIS.abrirGuiaBancada(GUIAS_M5[id]);
      });
    });
    if (!byId('canvas-m5-q')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });

    // Bancada 1: Queda
    byId('q-h0').addEventListener('input', function () { state.q.h0 = +this.value; state.q.t = 0; drawQ(); });
    byId('q-v0').addEventListener('input', function () { state.q.v0 = +this.value; state.q.t = 0; drawQ(); });
    byId('q-g').addEventListener('input', function () { state.q.g = +this.value; state.q.t = 0; drawQ(); });
    byId('btn-q-play').addEventListener('click', function () { if (state.q.t >= tempoSolo(state.q.h0, state.q.v0, state.q.g)) state.q.t = 0; state.q.running = true; startLoop(); });
    byId('btn-q-reset').addEventListener('click', function () { state.q.running = false; state.q.t = 0; drawQ(); });
    document.querySelectorAll('[data-q-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-q-preset').split(',').map(Number);
        state.q.h0 = p[0]; state.q.v0 = p[1]; state.q.g = p[2]; state.q.t = 0; state.q.running = false;
        byId('q-h0').value = String(p[0]); byId('q-v0').value = String(p[1]); byId('q-g').value = String(p[2]);
        document.querySelectorAll('[data-q-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawQ();
      });
    });
    setupDesafio('q', [{ h0: 20, v0: 0, g: 10 }, { h0: 45, v0: 0, g: 10 }, { h0: 0, v0: 20, g: 10 }, { h0: 80, v0: 0, g: 10 }], function (ch) {
      state.q.h0 = ch.h0; state.q.v0 = ch.v0; state.q.g = ch.g; state.q.t = 0;
      byId('q-h0').value = String(ch.h0); byId('q-v0').value = String(ch.v0); byId('q-g').value = String(ch.g);
      byId('q-chal-enunciado').textContent = 'Para h₀ = ' + ch.h0 + ' m, v₀ = ' + ch.v0 + ' m/s e g = ' + ch.g + ' m/s², qual é t até o solo?';
    });
    byId('btn-q-check').addEventListener('click', function () {
      var v = parseBrNum('q-ans'), fb = byId('q-feedback'), esp = tempoSolo(state.q.h0, state.q.v0, state.q.g);
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Digite o tempo em segundos.'; fb.style.display = 'block'; return; }
      state.q.tentativas++;
      if (Math.abs(v - esp) <= 0.12) { state.q.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "q", true); state.q.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! t = ' + fmt(esp, 2) + ' s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Ainda não. Use h = ½gt² (ou t = 2v₀/g se h₀ = 0).'; }
      fb.style.display = 'block'; byId('q-score').textContent = 'Acertos: ' + state.q.acertos + ' / ' + state.q.tentativas; drawQ();
    });
    byId('btn-q-hint').addEventListener('click', function () {
      var fb = byId('q-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = state.q.v0 === 0 ? ('Dica: t = √(2×' + state.q.h0 + '/' + state.q.g + ').') : ('Dica: t = 2×' + state.q.v0 + '/' + state.q.g + '.'); fb.style.display = 'block';
    });

    // Bancada 2: Horizontal
    byId('hz-h').addEventListener('input', function () { state.hz.h = +this.value; state.hz.t = 0; drawHz(); });
    byId('hz-v0').addEventListener('input', function () { state.hz.v0 = +this.value; state.hz.t = 0; drawHz(); });
    byId('btn-hz-play').addEventListener('click', function () { if (state.hz.t >= Math.sqrt(2 * state.hz.h / 10)) state.hz.t = 0; state.hz.running = true; startLoop(); });
    byId('btn-hz-reset').addEventListener('click', function () { state.hz.running = false; state.hz.t = 0; drawHz(); });
    document.querySelectorAll('[data-hz-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-hz-preset').split(',').map(Number);
        state.hz.h = p[0]; state.hz.v0 = p[1]; state.hz.t = 0; state.hz.running = false;
        byId('hz-h').value = String(p[0]); byId('hz-v0').value = String(p[1]);
        document.querySelectorAll('[data-hz-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawHz();
      });
    });
    setupDesafio('hz', [{ h: 80, v0: 20 }, { h: 45, v0: 10 }, { h: 20, v0: 30 }, { h: 125, v0: 16 }], function (ch) {
      state.hz.h = ch.h; state.hz.v0 = ch.v0; state.hz.t = 0;
      byId('hz-h').value = String(ch.h); byId('hz-v0').value = String(ch.v0);
      byId('hz-chal-enunciado').textContent = 'Altura h = ' + ch.h + ' m e v₀ = ' + ch.v0 + ' m/s (g = 10 m/s²). Calcule o alcance A (m).';
    });
    byId('btn-hz-check').addEventListener('click', function () {
      var v = parseBrNum('hz-ans'), fb = byId('hz-feedback'), esp = state.hz.v0 * Math.sqrt((2 * state.hz.h) / 10);
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Digite o alcance em metros.'; fb.style.display = 'block'; return; }
      state.hz.tentativas++;
      if (Math.abs(v - esp) <= Math.max(1, esp * 0.03)) { state.hz.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "hz", true); state.hz.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! A = ' + fmt(esp, 1) + ' m.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Ainda não. Calcule t = √(2h/10) e multiplique por v₀.'; }
      fb.style.display = 'block'; byId('hz-score').textContent = 'Acertos: ' + state.hz.acertos + ' / ' + state.hz.tentativas; drawHz();
    });
    byId('btn-hz-hint').addEventListener('click', function () {
      var fb = byId('hz-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: t = ' + fmt(Math.sqrt(2 * state.hz.h / 10), 2) + ' s. Agora multiplique por v₀ = ' + state.hz.v0 + ' m/s.'; fb.style.display = 'block';
    });

    // Bancada 3: Régua
    function catchReg() {
      if (state.reg.fase !== 'falling') return;
      state.reg.fase = 'done';
      state.reg.tReac = state.reg.tDrop;
      state.reg.dCm = 0.5 * 980 * state.reg.tDrop * state.reg.tDrop;
      byId('btn-reg-catch').disabled = true;
      drawReg();
    }
    byId('btn-reg-start').addEventListener('click', function () {
      if (state.reg.timerId) clearTimeout(state.reg.timerId);
      state.reg.fase = 'wait'; state.reg.tDrop = 0; state.reg.dCm = 0; state.reg.tReac = 0;
      byId('btn-reg-catch').disabled = true; drawReg();
      state.reg.timerId = setTimeout(function () {
        state.reg.fase = 'falling'; state.reg.tDrop = 0; byId('btn-reg-catch').disabled = false; startLoop();
      }, 1200 + Math.random() * 1800);
    });
    byId('btn-reg-catch').addEventListener('click', catchReg);
    document.addEventListener('keydown', function (ev) { if (ev.code === 'Space' && activeLab === 'regua' && state.reg.fase === 'falling') { ev.preventDefault(); catchReg(); } });
    setupDesafio('reg', [{ dCm: 12 }, { dCm: 20 }, { dCm: 32 }, { dCm: 45 }], function (ch) {
      state.reg.dCm = ch.dCm; state.reg.tReac = Math.sqrt(2 * (ch.dCm / 100) / 10); state.reg.fase = 'done';
      byId('reg-chal-enunciado').textContent = 'A régua caiu d = ' + ch.dCm + ' cm (g = 10 m/s²). Calcule o tempo de reação (s).';
    });
    byId('btn-reg-check').addEventListener('click', function () {
      var v = parseBrNum('reg-ans'), fb = byId('reg-feedback'), esp = Math.sqrt(2 * (state.reg.dCm / 100) / 10);
      if (!isFinite(v)) { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Digite o tempo em segundos (ex.: 0,20).'; fb.style.display = 'block'; return; }
      state.reg.tentativas++;
      if (Math.abs(v - esp) <= 0.02) { state.reg.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "reg", true); state.reg.resolvido = true; fb.className = 'lab-feedback ok'; fb.textContent = 'Correto! t = ' + fmt(esp, 2) + ' s.'; }
      else { fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m5", "desafio", false); fb.textContent = 'Ainda não. Converta cm → m e use t = √(2d/10).'; }
      fb.style.display = 'block'; byId('reg-score').textContent = 'Acertos: ' + state.reg.acertos + ' / ' + state.reg.tentativas; drawReg();
    });
    byId('btn-reg-hint').addEventListener('click', function () {
      var fb = byId('reg-feedback'); fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: d = ' + fmt(state.reg.dCm / 100, 2) + ' m → t = √(' + fmt(2 * state.reg.dCm / 1000, 3) + ').'; fb.style.display = 'block';
    });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') redraw(); });
    selectLab('queda');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
