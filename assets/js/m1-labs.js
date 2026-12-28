/* =========================================================================
   CFIS — Módulo M1 • Laboratório Interativo (3 Bancadas Hero) & Baralhos
   1. Montador LEGO Dimensional (Explorar / Desafio / Presets / Sobre)
   2. Balança Dimensional (8 equações / Diagnóstico / Sobre)
   3. Pêndulo Simples Animado (Presets planetários / Pausa / Sobre)
   + EXDES_M1 (4 tópicos × 5 pares = 20 pares Exemplo / Desafio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'lego';
  var rafId = null, lastTs = null, eqRaf = null;
  var state = {
    lego: { a: 1, b: 1, c: -2, mode: 'explorar', chal: null, acertos: 0, tentativas: 0, resolvido: false },
    eq:   { idx: 0, mode: 'explorar', acertos: 0, tentativas: 0, resolvido: false, tiltCur: 0, tiltTarget: 0 },
    pend: { running: true, ghost3x: false, mode: 'explorar', chal: null, acertos: 0, tentativas: 0, resolvido: false, L: 1.5, m: 2.0, g: 9.8, t: 0 }
  };

  var GRANDEZAS = {
    '0,0,0':  { nome: 'Adimensional', si: '1 (número puro)' },
    '0,1,0':  { nome: 'Comprimento / Posição', si: 'm' },
    '0,2,0':  { nome: 'Área', si: 'm²' },
    '0,3,0':  { nome: 'Volume', si: 'm³' },
    '1,0,0':  { nome: 'Massa', si: 'kg' },
    '0,0,1':  { nome: 'Tempo', si: 's' },
    '0,0,-1': { nome: 'Frequência', si: 'Hz (s⁻¹)' },
    '0,1,-1': { nome: 'Velocidade', si: 'm/s' },
    '0,1,-2': { nome: 'Aceleração', si: 'm/s²' },
    '1,1,-2': { nome: 'Força (Newton)', si: 'N (kg·m/s²)' },
    '1,2,-2': { nome: 'Energia / Trabalho (Joule)', si: 'J (kg·m²/s²)' },
    '1,2,-3': { nome: 'Potência (Watt)', si: 'W (kg·m²/s³)' },
    '1,-1,-2':{ nome: 'Pressão (Pascal)', si: 'Pa (N/m²)' },
    '1,-3,0': { nome: 'Densidade / Massa específica', si: 'kg/m³' },
    '1,1,-1': { nome: 'Momento Linear / Impulso', si: 'kg·m/s (N·s)' }
  };

  var LEGO_CHALLENGES = [
    { a: 1, b: 1, c: -2, nome: 'Força (Newton)', dica: 'F = m · a → massa × aceleração.' },
    { a: 1, b: 2, c: -2, nome: 'Energia / Trabalho (Joule)', dica: 'W = F · d → multiplique a dimensão de força por [L].' },
    { a: 1, b: 2, c: -3, nome: 'Potência (Watt)', dica: 'P = E / t → divida energia por tempo [T].' },
    { a: 1, b: -1, c: -2, nome: 'Pressão (Pascal)', dica: 'p = F / A → divida força por área [L²].' },
    { a: 1, b: -3, c: 0, nome: 'Densidade (ρ)', dica: 'ρ = m / V → massa dividida por volume [L³].' },
    { a: 1, b: 1, c: -1, nome: 'Impulso / Momento Linear', dica: 'Q = m · v → massa vezes velocidade.' },
    { a: 0, b: 1, c: -2, nome: 'Aceleração', dica: 'a = Δv / Δt → variação de velocidade por tempo.' }
  ];

  var EQUACOES = [
    { expr: 's = s₀ + v·t + ½·a·t²', lhs: [0,1,0], rhs: [0,1,0], termos: 's [L]  |  s₀ [L]  |  v·t [L]  |  ½·a·t² [L]', nota: 'Todos os termos têm dimensão [ L ].' },
    { expr: 'v = v₀ + a·t²', lhs: [0,1,-1], rhs: [0,1,0], termos: 'v [L·T⁻¹]  |  v₀ [L·T⁻¹]  |  a·t² [L]  ✕', nota: '[v] = L·T⁻¹, mas [a·t²] = (L·T⁻²)·T² = L.' },
    { expr: 'F = m·a', lhs: [1,1,-2], rhs: [1,1,-2], termos: 'F [M·L·T⁻²]  |  m [M] · a [L·T⁻²]', nota: '[F] = M·L·T⁻² (Newton).' },
    { expr: 'E = ½·m·v²', lhs: [1,2,-2], rhs: [1,2,-2], termos: 'E [M·L²·T⁻²]  |  m [M] · v² [L²·T⁻²]', nota: '[E] = M·(L·T⁻¹)² = M·L²·T⁻² (Joule).' },
    { expr: 'P = m·v² / t', lhs: [1,2,-3], rhs: [1,2,-3], termos: 'P [M·L²·T⁻³]  |  m·v² [M·L²·T⁻²] ÷ t [T]', nota: 'Energia por tempo: [M·L²·T⁻³] (Watt).' },
    { expr: 'v² = v₀² + 2·a·Δs', lhs: [0,2,-2], rhs: [0,2,-2], termos: 'v² [L²·T⁻²]  |  v₀² [L²·T⁻²]  |  a·Δs [L²·T⁻²]', nota: 'Todos os termos têm dimensão [ L²·T⁻² ].' },
    { expr: 'p = m·v / A', lhs: [1,-1,-2], rhs: [1,-1,-1], termos: 'p [M·L⁻¹·T⁻²]  |  m·v/A [M·L⁻¹·T⁻¹]  ✕', nota: '[p] = M·L⁻¹·T⁻², mas [m·v/A] = M·L⁻¹·T⁻¹ (falta dividir por t!).' },
    { expr: 'T = 2π·√(L / g)', lhs: [0,0,1], rhs: [0,0,1], termos: 'T [T]  |  √(L [L] ÷ g [L·T⁻²]) = √(T²) = [T]', nota: '√(L / (L·T⁻²)) = √(T²) = T.' }
  ];

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 2)); }
  var _SUPER = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','−':'⁻','+':'⁺' };
  function pSuper(s) {
    return (window.CFIS && window.CFIS.paraSuper)
      ? window.CFIS.paraSuper(s)
      : String(s).replace(/[0-9\-−+]/g, function (ch) { return _SUPER[ch] || ch; });
  }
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
  function fmtDim(a, b, c) {
    var p = [];
    if (a !== 0) p.push('M' + (a === 1 ? '' : pSuper(a)));
    if (b !== 0) p.push('L' + (b === 1 ? '' : pSuper(b)));
    if (c !== 0) p.push('T' + (c === 1 ? '' : pSuper(c)));
    return p.length ? '[ ' + p.join(' · ') + ' ]' : '[ Adimensional (1) ]';
  }
  function fmtSI(a, b, c) {
    var p = [];
    if (a !== 0) p.push('kg' + (a === 1 ? '' : pSuper(a)));
    if (b !== 0) p.push('m' + (b === 1 ? '' : pSuper(b)));
    if (c !== 0) p.push('s' + (c === 1 ? '' : pSuper(c)));
    return p.length ? p.join('·') : '1 (adim.)';
  }
  function fmtMinus(n) { return n < 0 ? '−' + Math.abs(n) : String(n); }

  /* 1. MONTADOR LEGO DIMENSIONAL */
  function drawLego() {
    var sc = setupCanvas('canvas-m1-lego', 960, 380); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.lego;
    var key = s.a + ',' + s.b + ',' + s.c;
    var info = GRANDEZAS[key] || { nome: 'Grandeza composta personalizada', si: fmtSI(s.a, s.b, s.c) };
    var dimStr = fmtDim(s.a, s.b, s.c);
    var isDes = s.mode === 'desafio' && !s.resolvido;

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Momento LEGO Dimensional — Combine blocos [M], [L] e [T]', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(
      isDes && s.chal ? ('Modo Desafio: ajuste os expoentes a, b, c para montar ' + s.chal.nome + '.') : 'Clique na metade superior (+1) ou inferior (−1) de qualquer bloco, ou use os sliders.',
      28, 56
    );

    var blocos = [
      { sym: 'M', exp: s.a, cor: '#00526B', soft: '#EBF5F8', nome: 'Massa (kg)' },
      { sym: 'L', exp: s.b, cor: '#D97706', soft: '#FFFBEB', nome: 'Comprimento (m)' },
      { sym: 'T', exp: s.c, cor: '#15803D', soft: '#F0FDF4', nome: 'Tempo (s)' }
    ];

    blocos.forEach(function (bl, i) {
      var bx = 92 + i * 268, by = 96, bw = 240, bh = 132;
      // Pinos LEGO
      ctx.fillStyle = bl.exp === 0 ? '#CBD5E1' : bl.cor;
      ctx.beginPath(); ctx.roundRect(bx + 36, by - 12, 54, 14, 4); ctx.fill();
      ctx.beginPath(); ctx.roundRect(bx + bw - 90, by - 12, 54, 14, 4); ctx.fill();
      // Corpo
      ctx.fillStyle = bl.exp === 0 ? '#F1F5F9' : bl.soft;
      ctx.strokeStyle = bl.exp === 0 ? '#94A3B8' : bl.cor;
      ctx.lineWidth = 3;
      ctx.beginPath(); ctx.roundRect(bx, by, bw, bh, 14); ctx.fill(); ctx.stroke();

      ctx.fillStyle = bl.exp === 0 ? '#64748B' : bl.cor;
      ctx.font = '900 50px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(bl.sym, bx + bw / 2 - 16, by + 76);
      ctx.font = '800 28px ui-monospace, monospace';
      ctx.fillText(fmtMinus(bl.exp), bx + bw / 2 + 28, by + 54);
      ctx.font = '700 12.5px -apple-system, sans-serif';
      ctx.fillText(bl.exp === 0 ? bl.nome + ' (ausente)' : bl.nome, bx + bw / 2, by + 110);
      // Mini indicadores + / − clicáveis nos cantos
      ctx.fillStyle = bl.cor; ctx.globalAlpha = 0.55;
      ctx.font = '800 13px ui-monospace, monospace';
      ctx.fillText('▲ +1', bx + 30, by + 22);
      ctx.fillText('▼ −1', bx + 30, by + bh - 12);
      ctx.globalAlpha = 1;

      if (i < 2) {
        ctx.fillStyle = '#64748B'; ctx.font = '900 28px ui-monospace, monospace';
        ctx.fillText('×', bx + bw + 14, by + 72);
      }
    });

    // Painel resultado
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = isDes ? '#FDE68A' : '#00526B'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(92, 256, 776, 94, 14); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = isDes ? '#92400E' : '#00526B';
    ctx.font = '800 20px -apple-system, sans-serif';
    ctx.fillText(isDes ? 'Monte a grandeza e clique em "Verificar montagem"' : info.nome, w / 2, 294);
    ctx.fillStyle = '#475569'; ctx.font = '700 14.5px ui-monospace, monospace';
    ctx.fillText('Equação dimensional: ' + dimStr + '   •   Unidade SI: ' + (isDes ? '???' : info.si), w / 2, 326);

    byId('val-lego-a').textContent = fmtMinus(s.a);
    byId('val-lego-b').textContent = fmtMinus(s.b);
    byId('val-lego-c').textContent = fmtMinus(s.c);
    byId('tel-lego-nome').textContent = isDes ? '???' : info.nome;
    byId('tel-lego-dim').textContent = dimStr;
    byId('tel-lego-si').textContent = isDes ? '???' : info.si;
    byId('tel-lego-exp').textContent = '(' + fmtMinus(s.a) + ', ' + fmtMinus(s.b) + ', ' + fmtMinus(s.c) + ')';
    wm(ctx, w, h);
  }

  function setLegoMode(mode) {
    state.lego.mode = mode;
    document.querySelectorAll('[data-lego-mode]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-lego-mode') === mode);
    });
    byId('lego-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    if (mode === 'desafio') novoDesafioLego();
    else { state.lego.resolvido = false; drawLego(); }
  }

  function novoDesafioLego() {
    var ch = LEGO_CHALLENGES[Math.floor(Math.random() * LEGO_CHALLENGES.length)];
    state.lego.chal = ch;
    state.lego.resolvido = false;
    state.lego.a = 0; state.lego.b = 0; state.lego.c = 0;
    byId('lego-a').value = '0'; byId('lego-b').value = '0'; byId('lego-c').value = '0';
    byId('lego-chal-enunciado').textContent = 'Monte os blocos [M], [L] e [T] para obter: ' + ch.nome + '.';
    byId('lego-feedback').style.display = 'none';
    drawLego();
  }

  function verificarDesafioLego() {
    var ch = state.lego.chal; if (!ch) return;
    var fb = byId('lego-feedback');
    state.lego.tentativas++;
    if (state.lego.a === ch.a && state.lego.b === ch.b && state.lego.c === ch.c) {
      state.lego.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "lego", true);
      state.lego.resolvido = true;
      fb.className = 'lab-feedback ok';
      fb.textContent = 'Correto! ' + ch.nome + ' = ' + fmtDim(ch.a, ch.b, ch.c) + '.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "desafio", false);
      fb.textContent = 'Ainda não! Confira sua montagem ' + fmtDim(state.lego.a, state.lego.b, state.lego.c) + ' e tente novamente.';
    }
    fb.style.display = 'block';
    byId('lego-score').textContent = 'Acertos: ' + state.lego.acertos + ' / ' + state.lego.tentativas;
    drawLego();
  }

  /* 2. BALANÇA DIMENSIONAL */
  function drawEq() {
    var sc = setupCanvas('canvas-m1-eq', 960, 380); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var eq = EQUACOES[state.eq.idx];
    var ok = eq.lhs[0] === eq.rhs[0] && eq.lhs[1] === eq.rhs[1] && eq.lhs[2] === eq.rhs[2];
    var isDes = state.eq.mode === 'desafio' && !state.eq.resolvido;
    var lhsStr = fmtDim(eq.lhs[0], eq.lhs[1], eq.lhs[2]);
    var rhsStr = fmtDim(eq.rhs[0], eq.rhs[1], eq.rhs[2]);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Balança Dimensional — Princípio da Homogeneidade', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(isDes ? 'Modo Desafio: decida se a equação é homogênea ou inconsistente.' : 'Os pratos só ficam nivelados quando [LHS] = [RHS].', 28, 56);

    // Expressão em destaque
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(140, 74, 680, 56, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#1E293B'; ctx.font = '900 26px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(eq.expr, w / 2, 111);

    // Pratos da balança (com inclinação animada suave)
    var targetTilt = (isDes || ok) ? 0 : 22;
    state.eq.tiltTarget = targetTilt;
    var tilt = state.eq.tiltCur;
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(w / 2, 162); ctx.lineTo(w / 2, 260); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(w / 2 - 64, 260); ctx.lineTo(w / 2 + 64, 260); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(190, 178 - tilt); ctx.lineTo(770, 178 + tilt); ctx.stroke();
    ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(w / 2, 178, 8, 0, Math.PI * 2); ctx.fill();

    // Caixa LHS
    ctx.fillStyle = '#EBF5F8'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(120, 188 - tilt, 250, 62, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748B'; ctx.font = '800 10.5px -apple-system, sans-serif';
    ctx.fillText('LADO ESQUERDO [LHS]', 245, 208 - tilt);
    ctx.fillStyle = '#00526B'; ctx.font = '800 17px ui-monospace, monospace';
    ctx.fillText(isDes ? '[ ? ]' : lhsStr, 245, 235 - tilt);

    // Caixa RHS
    ctx.fillStyle = isDes ? '#F1F5F9' : (ok ? '#F0FDF4' : '#FEF2F2');
    ctx.strokeStyle = isDes ? '#64748B' : (ok ? '#15803D' : '#B91C1C');
    ctx.beginPath(); ctx.roundRect(590, 188 + tilt, 250, 62, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748B'; ctx.font = '800 10.5px -apple-system, sans-serif';
    ctx.fillText('LADO DIREITO [RHS]', 715, 208 + tilt);
    ctx.fillStyle = isDes ? '#475569' : (ok ? '#15803D' : '#B91C1C');
    ctx.font = '800 17px ui-monospace, monospace';
    ctx.fillText(isDes ? '[ ? ]' : rhsStr, 715, 235 + tilt);

    // Decomposição termo a termo
    if (!isDes && eq.termos) {
      ctx.fillStyle = '#475569'; ctx.font = '700 12.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Termos: ' + eq.termos, w / 2, 282);
    }

    // Veredito inferior
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = isDes ? '#FDE68A' : (ok ? '#86EFAC' : '#FECACA');
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(120, 296, 720, 54, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = isDes ? '#92400E' : (ok ? '#15803D' : '#B91C1C');
    ctx.font = '800 15px -apple-system, sans-serif';
    ctx.fillText(
      isDes ? 'Veredito oculto — escolha "Homogênea" ou "Inconsistente" abaixo.' : ((ok ? '✓ HOMOGÊNEA — ' : '✕ INCONSISTENTE — ') + eq.nota),
      w / 2, 329
    );

    byId('tel-eq-lhs').textContent = isDes ? '[ ? ]' : lhsStr;
    byId('tel-eq-rhs').textContent = isDes ? '[ ? ]' : rhsStr;
    byId('tel-eq-status').textContent = isDes ? 'Em teste' : (ok ? 'Homogênea' : 'Inconsistente');
    byId('tel-eq-sub').textContent = isDes ? 'responda abaixo' : (ok ? '[LHS] = [RHS]' : '[LHS] ≠ [RHS]');
    byId('tel-eq-idx').textContent = (state.eq.idx + 1) + ' / ' + EQUACOES.length;
    wm(ctx, w, h);
  }

  function animateEqTilt() {
    var diff = state.eq.tiltTarget - state.eq.tiltCur;
    if (Math.abs(diff) < 0.25) {
      state.eq.tiltCur = state.eq.tiltTarget;
      eqRaf = null;
      drawEq();
      return;
    }
    state.eq.tiltCur += diff * 0.2;
    drawEq();
    eqRaf = requestAnimationFrame(animateEqTilt);
  }
  function triggerEqTilt() {
    var eq = EQUACOES[state.eq.idx];
    var ok = eq.lhs[0] === eq.rhs[0] && eq.lhs[1] === eq.rhs[1] && eq.lhs[2] === eq.rhs[2];
    var isDes = state.eq.mode === 'desafio' && !state.eq.resolvido;
    state.eq.tiltTarget = (isDes || ok) ? 0 : 22;
    if (!eqRaf) eqRaf = requestAnimationFrame(animateEqTilt);
  }

  function setEqMode(mode) {
    state.eq.mode = mode;
    state.eq.resolvido = false;
    document.querySelectorAll('[data-eq-mode]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-eq-mode') === mode);
    });
    byId('eq-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    byId('eq-feedback').style.display = 'none';
    triggerEqTilt();
  }

  function verificarEq(chuteOk) {
    var eq = EQUACOES[state.eq.idx];
    var realOk = eq.lhs[0] === eq.rhs[0] && eq.lhs[1] === eq.rhs[1] && eq.lhs[2] === eq.rhs[2];
    var fb = byId('eq-feedback');
    state.eq.tentativas++;
    state.eq.resolvido = true;
    if (chuteOk === realOk) {
      state.eq.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "eq", true);
      fb.className = 'lab-feedback ok';
      fb.textContent = 'Correto! ' + eq.nota;
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "desafio", false);
      fb.textContent = 'Incorreto. ' + eq.nota;
    }
    fb.style.display = 'block';
    byId('eq-score').textContent = 'Acertos: ' + state.eq.acertos + ' / ' + state.eq.tentativas;
    triggerEqTilt();
  }

  /* 3. PÊNDULO SIMPLES ANIMADO */
  var PEND_CHALS = [
    { L: 1.0, m: 2.0, g: 9.8, txt: 'Pêndulo de L = 1,00 m na Terra (g = 9,8 m/s²). Qual é o período T?' },
    { L: 4.0, m: 1.0, g: 9.8, txt: 'Quadruplicamos L para 4,00 m na Terra (g = 9,8 m/s²). Qual é o novo período T?' },
    { L: 1.0, m: 5.0, g: 1.6, txt: 'Na Lua (g = 1,6 m/s²) com L = 1,00 m e m = 5,0 kg. Calcule T.' },
    { L: 1.5, m: 3.0, g: 3.7, txt: 'Em Marte (g = 3,7 m/s²) com L = 1,50 m. Qual o período T?' },
    { L: 2.0, m: 4.5, g: 24.8, txt: 'Em Júpiter (g = 24,8 m/s²) com L = 2,00 m. Calcule T.' }
  ];

  function drawPend() {
    var sc = setupCanvas('canvas-m1-pend', 960, 380); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.pend;
    var isDes = s.mode === 'desafio' && !s.resolvido;
    var T = 2 * Math.PI * Math.sqrt(s.L / s.g);
    var freq = 1 / T;
    var omega = (2 * Math.PI) / T;
    var theta0 = 0.48;
    var theta = theta0 * Math.cos(omega * s.t);

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Pêndulo Simples — Independência da Massa [M]', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(
      isDes ? 'Modo Desafio: calcule o período T usando L e g exibidos (a massa m não importa!).'
            : (s.ghost3x ? 'Comparação ativa: o pêndulo azul (massa 3m) oscila exatamente em fase com o âmbar!' : 'Altere a massa m ou ative "Comparar Massa 3×" para ver que T não muda.'),
      28, 56
    );

    var px = s.ghost3x ? 245 : 300, py = 84;
    var pxLen = 58 + s.L * 46;
    var bx = px + Math.sin(theta) * pxLen;
    var by = py + Math.cos(theta) * pxLen;
    var rMass = 12 + s.m * 2.3;

    // Suporte e vertical
    ctx.fillStyle = '#334155'; ctx.fillRect(px - 90, py - 10, s.ghost3x ? 305 : 180, 12);
    ctx.setLineDash([4, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, py + pxLen + 20); ctx.stroke();
    ctx.beginPath(); ctx.arc(px, py, pxLen, Math.PI / 2 - theta0, Math.PI / 2 + theta0); ctx.stroke();
    ctx.setLineDash([]);

    // Fio e esfera principal
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(bx, by, rMass, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.6; ctx.stroke();
    ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(fmt(s.m, 1) + 'kg', bx, by + 4);

    // Pêndulo fantasma 3× massa (em fase)
    if (s.ghost3x) {
      var px2 = px + 145;
      var bx2 = px2 + Math.sin(theta) * pxLen;
      var by2 = py + Math.cos(theta) * pxLen;
      var rG = Math.min(34, rMass * 1.48);
      ctx.save(); ctx.globalAlpha = 0.72;
      ctx.setLineDash([4, 4]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(px2, py); ctx.lineTo(px2, py + pxLen + 20); ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = '#0284C7'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(px2, py); ctx.lineTo(bx2, by2); ctx.stroke();
      ctx.fillStyle = '#0284C7'; ctx.beginPath(); ctx.arc(bx2, by2, rG, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2.4; ctx.stroke();
      ctx.fillStyle = '#FFFFFF'; ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.fillText(fmt(s.m * 3, 1) + 'kg', bx2, by2 + 4);
      ctx.restore();
      ctx.fillStyle = '#0284C7'; ctx.font = '800 11px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('3× massa • mesmo T!', px2, py + pxLen + 36);
    }

    // Painel lateral comparativo
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = isDes ? '#FDE68A' : '#B8DCE6'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(560, 84, 360, 250, 14); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left'; ctx.fillStyle = '#00526B'; ctx.font = '800 15px -apple-system, sans-serif';
    ctx.fillText('Previsão por Análise Dimensional', 586, 118);

    var linhas = [
      ['Lei deduzida', 'T = k · m⁰ · L¹/² · g⁻¹/²', '#00526B'],
      ['Forma final', 'T = 2π √(L / g)', '#1E293B'],
      ['Período atual', isDes ? '??? s' : (fmt(T, 2) + ' s'), '#D97706'],
      ['Frequência f', isDes ? '??? Hz' : (fmt(freq, 2) + ' Hz'), '#15803D'],
      ['Efeito da massa', 'Nulo! (m = ' + fmt(s.m, 1) + ' kg)', '#15803D']
    ];
    linhas.forEach(function (ln, idx) {
      var ry = 152 + idx * 36;
      ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(582, ry - 18, 316, 29, 7); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.font = '600 12px -apple-system, sans-serif'; ctx.fillText(ln[0], 594, ry + 1);
      ctx.fillStyle = ln[2]; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'right';
      ctx.fillText(ln[1], 886, ry + 1); ctx.textAlign = 'left';
    });

    byId('val-pend-l').textContent = fmt(s.L, 2) + ' m';
    byId('val-pend-m').textContent = fmt(s.m, 1) + ' kg';
    byId('val-pend-g').textContent = fmt(s.g, 1) + ' m/s²';
    byId('tel-pend-T').textContent = isDes ? '??? s' : (fmt(T, 2) + ' s');
    byId('tel-pend-f').textContent = isDes ? '??? Hz' : (fmt(freq, 2) + ' Hz');
    byId('tel-pend-lg').textContent = fmt(s.L / s.g, 3) + ' s²';
    byId('tel-pend-m').textContent = 'Nula (m⁰)';
    wm(ctx, w, h);
  }

  function setPendMode(mode) {
    state.pend.mode = mode;
    document.querySelectorAll('[data-pend-mode]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-pend-mode') === mode);
    });
    byId('pend-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    if (mode === 'desafio') novoDesafioPend();
    else { state.pend.resolvido = false; drawPend(); }
  }

  function novoDesafioPend() {
    var ch = PEND_CHALS[Math.floor(Math.random() * PEND_CHALS.length)];
    state.pend.chal = ch;
    state.pend.L = ch.L; state.pend.m = ch.m; state.pend.g = ch.g;
    state.pend.resolvido = false;
    byId('pend-l').value = String(ch.L);
    byId('pend-m').value = String(ch.m);
    byId('pend-g').value = String(ch.g);
    byId('pend-chal-enunciado').textContent = ch.txt;
    byId('pend-ans').value = '';
    byId('pend-feedback').style.display = 'none';
    drawPend();
  }

  function verificarDesafioPend() {
    var raw = String(byId('pend-ans').value || '').trim().replace(',', '.');
    var val = Number(raw);
    var fb = byId('pend-feedback');
    if (!isFinite(val) || val <= 0) {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "desafio", false); fb.textContent = 'Digite um valor numérico positivo em segundos (ex.: 2,01).'; fb.style.display = 'block'; return;
    }
    var esperado = 2 * Math.PI * Math.sqrt(state.pend.L / state.pend.g);
    state.pend.tentativas++;
    if (Math.abs(val - esperado) <= Math.max(0.08, esperado * 0.04)) {
      state.pend.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "pend", true);
      state.pend.resolvido = true;
      fb.className = 'lab-feedback ok';
      fb.textContent = 'Correto! T = 2π√(' + fmt(state.pend.L, 2) + '/' + fmt(state.pend.g, 1) + ') = ' + fmt(esperado, 2) + ' s.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m1", "desafio", false);
      fb.textContent = 'Ainda não. Lembre-se: T = 2π√(L/g) e a massa m não entra na conta!';
    }
    fb.style.display = 'block';
    byId('pend-score').textContent = 'Acertos: ' + state.pend.acertos + ' / ' + state.pend.tentativas;
    drawPend();
  }

  function tick(ts) {
    var _lp = document.querySelector('.tab-panel[data-panel="lab"]');
    if (document.hidden || (_lp && !_lp.classList.contains('ativo'))) { lastTs = ts; rafId = requestAnimationFrame(tick); return; }
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000);
    lastTs = ts;
    if (activeLab === 'pendulo' && state.pend.running) {
      state.pend.t += dt;
      drawPend();
      rafId = requestAnimationFrame(tick);
    } else {
      rafId = null; lastTs = null;
    }
  }

  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id);
    });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) {
      p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none';
    });
    if (id === 'lego') drawLego();
    else if (id === 'eq') drawEq();
    else { drawPend(); if (!rafId && state.pend.running) rafId = requestAnimationFrame(tick); }
  }

  /* -----------------------------------------------------------------------
     BARALHOS EXEMPLO RESOLVIDO / DESAFIO (4 tópicos × 5 pares = 20 pares)
     ----------------------------------------------------------------------- */
  var EXDES_M1 = {
    'm1-t1': [
      {
        ex: 'Na Mecânica, toda grandeza é montada com $[M]$ (massa), $[L]$ (comprimento) e $[T]$ (tempo). Ex.: velocidade é $v = \\Delta s / \\Delta t \\implies [v] = L\\,T^{-1}$.',
        ch: 'Escreva a equação dimensional da aceleração $a = \\Delta v / \\Delta t$ em função de $M, L, T$.',
        re: '$[a] = \\frac{L\\,T^{-1}}{T} = \\mathbf{L\\,T^{-2}}$ (unidade SI: $\\text{m/s}^2$).'
      },
      {
        ex: 'Um ângulo em radianos é $\\theta = s/R$. Como $[s]=L$ e $[R]=L$, temos $[\\theta] = L/L = 1$ (<strong>adimensional</strong>).',
        ch: 'Qual é a dimensão da grandeza física “deformação específica” $\\varepsilon = \\Delta L / L_0$?',
        re: '$[\\varepsilon] = L/L = \\mathbf{1}$ (adimensional — número puro ou porcentagem).'
      },
      {
        ex: 'Frequência é o inverso do período: $f = 1/T \\implies [f] = T^{-1}$ (no SI, $1\\,\\text{Hz} = 1\\,\\text{s}^{-1}$).',
        ch: 'Determine a equação dimensional da velocidade angular $\\omega = 2\\pi f$.',
        re: 'Como $2\\pi$ é adimensional: $[\\omega] = [f] = \\mathbf{T^{-1}}$ ($\\text{rad/s}$).'
      },
      {
        ex: 'O volume de um bloco é $V = a\\cdot b\\cdot c$. Logo $[V] = L \\cdot L \\cdot L = L^3$, e a área tem $[A] = L^2$.',
        ch: 'Escreva a equação dimensional da densidade $\\rho = m / V$.',
        re: '$[\\rho] = \\frac{M}{L^3} = \\mathbf{M\\,L^{-3}}$ (no SI: $\\text{kg/m}^3$).'
      },
      {
        ex: 'Para uma constante numérica qualquer ($2$, $\\pi$, $e$, $1/2$), sua equação dimensional é sempre $[k] = M^0 L^0 T^0 = 1$.',
        ch: 'Na fórmula $E_c = \\tfrac{1}{2}mv^2$, o fator $\\tfrac{1}{2}$ altera a dimensão de $E_c$?',
        re: '<strong>Não!</strong> Frações puras são adimensionais, então $[E_c] = [m][v]^2 = M\\,L^2\\,T^{-2}$.'
      }
    ],
    'm1-t2': [
      {
        ex: 'Conferindo $s = s_0 + v_0 t + \\tfrac{1}{2}at^2$: $[s] = L$, $[s_0] = L$, $[v_0 t] = (LT^{-1})T = L$ e $[\\tfrac{1}{2}at^2] = (LT^{-2})T^2 = L$. <strong>Homogênea!</strong>',
        ch: 'Verifique se a expressão $v = v_0 + a\\,t^2$ é dimensionalmente consistente.',
        re: '<strong>Inconsistente!</strong> $[v] = L\\,T^{-1}$, mas $[a\\,t^2] = (L\\,T^{-2})T^2 = L \\ne L\\,T^{-1}$.'
      },
      {
        ex: 'Na equação de Torricelli $v^2 = v_0^2 + 2a\\Delta s$: $[v^2] = L^2 T^{-2}$ e $[a\\Delta s] = (LT^{-2})L = L^2 T^{-2}$. Todos os termos batem!',
        ch: 'Uma equação proposta é $x = \\alpha t + \\beta t^3$, onde $x$ é posição (m) e $t$ é tempo (s). Quais as dimensões de $\\alpha$ e $\\beta$?',
        re: 'Como $[\\alpha t] = L \\implies [\\alpha] = \\mathbf{L\\,T^{-1}}$; e $[\\beta t^3] = L \\implies [\\beta] = \\mathbf{L\\,T^{-3}}$.'
      },
      {
        ex: 'Argumentos de funções transcendentais ($\\sin$, $\\cos$, $\\ln$, $e^u$) devem ser sempre <strong>adimensionais</strong>.',
        ch: 'Em $x(t) = A\\cos(\\omega t)$, sendo $x$ em metros e $t$ em segundos, quais as dimensões de $A$ e $\\omega$?',
        re: '$\\omega t$ é adimensional $\\implies [\\omega] = \\mathbf{T^{-1}}$; como $\\cos$ é adimensional, $[A] = [x] = \\mathbf{L}$.'
      },
      {
        ex: 'Na lei de Hooke $F = k\\,x$, a constante elástica tem $[k] = [F]/[x] = (MLT^{-2})/L = M\\,T^{-2}$ (no SI: $\\text{N/m}$).',
        ch: 'Na força de arrasto $F_a = c\\,v^2$, qual deve ser a unidade SI de $c$?',
        re: '$[c] = [F]/[v^2] = \\frac{MLT^{-2}}{L^2T^{-2}} = \\mathbf{M\\,L^{-1}}$ ($\\text{kg/m}$).'
      },
      {
        ex: 'A homogeneidade é condição <em>necessária</em>, mas não <em>suficiente</em>: $E = m v^2$ é homogênea, mas falta o fator numérico $1/2$ da Física.',
        ch: 'Se um aluno escreve $d = 5\\,v\\,t$ para MRU, a análise dimensional detecta o erro no fator $5$?',
        re: '<strong>Não!</strong> Como $5$ é adimensional, $[d] = [v\\,t] = L$. Ela valida dimensões, não constantes puras.'
      }
    ],
    'm1-t3': [
      {
        ex: 'Força pela 2ª Lei de Newton: $F = m\\,a \\implies [F] = M\\,L\\,T^{-2}$. Logo $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$.',
        ch: 'Expresse o Joule ($\\text{J}$), unidade de trabalho $W = F\\,d$, em unidades fundamentais do SI.',
        re: '$[W] = [F][d] = M\\,L^2\\,T^{-2} \\implies 1\\,\\text{J} = \\mathbf{1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^2}$.'
      },
      {
        ex: 'Potência é taxa de energia: $P = E / t \\implies [P] = M\\,L^2\\,T^{-3}$, ou seja, $1\\,\\text{W} = 1\\,\\text{J/s} = 1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$.',
        ch: 'Prove que $P = F\\cdot v$ possui exatamente a mesma dimensão de $P = E/t$.',
        re: '$[F\\cdot v] = (MLT^{-2})(LT^{-1}) = \\mathbf{M\\,L^2\\,T^{-3}} = [E/t]$.'
      },
      {
        ex: 'Pressão é força por área: $p = F / A \\implies [p] = \\frac{MLT^{-2}}{L^2} = M\\,L^{-1}\\,T^{-2}$ ($1\\,\\text{Pa} = 1\\,\\text{N/m}^2$).',
        ch: 'Mostre que o produto pressão × volume ($p\\cdot V$) tem dimensão de energia.',
        re: '$[p\\cdot V] = (ML^{-1}T^{-2})(L^3) = \\mathbf{M\\,L^2\\,T^{-2}} = [E]$.'
      },
      {
        ex: 'O impulso de uma força é $I = F\\cdot\\Delta t \\implies [I] = (MLT^{-2})T = M\\,L\\,T^{-1}$ ($\\text{N}\\cdot\\text{s}$).',
        ch: 'Qual é a dimensão da quantidade de movimento $Q = m\\cdot v$? Compare com o impulso.',
        re: '$[Q] = M(LT^{-1}) = \\mathbf{M\\,L\\,T^{-1}}$ — idêntica ao impulso! ($\\text{kg}\\cdot\\text{m/s} = \\text{N}\\cdot\\text{s}$).'
      },
      {
        ex: 'Na hidrostática, a pressão de uma coluna de fluido vale $p = \\rho\\,g\\,h$: $(ML^{-3})(LT^{-2})L = ML^{-1}T^{-2}$.',
        ch: 'Qual é a dimensão da razão $p / \\rho$?',
        re: '$[p/\\rho] = \\frac{ML^{-1}T^{-2}}{ML^{-3}} = \\mathbf{L^2\\,T^{-2}}$ (mesma dimensão de $v^2$!).'
      }
    ],
    'm1-t4': [
      {
        ex: 'Para um pêndulo de $L = 1{,}0\\,\\text{m}$ na Terra ($g = 9{,}8\\,\\text{m/s}^2$): $T = 2\\pi\\sqrt{1{,}0/9{,}8} \\approx \\mathbf{2{,}01\\,\\text{s}}$.',
        ch: 'Se quadruplicarmos o comprimento $L$ do pêndulo, o que acontece com o período $T$?',
        re: 'Como $T \\propto \\sqrt{L}$, multiplicar $L$ por $4$ multiplica $T$ por $\\sqrt{4} = \\mathbf{2}$ (dobra o período!).'
      },
      {
        ex: 'Igualando expoentes em $T = k\\,m^a L^b g^c$: $T^1 = M^a L^{b+c} T^{-2c} \\implies a = 0,\\; c = -1/2,\\; b = 1/2$.',
        ch: 'Dobrar a massa pendurada de $1\\,\\text{kg}$ para $2\\,\\text{kg}$ altera o período $T$?',
        re: '<strong>Não!</strong> Como $a = 0$, a massa desaparece da fórmula ideal do pêndulo simples.'
      },
      {
        ex: 'Na Lua, $g_L \\approx g_T / 6$. Assim $T_L = T_T\\sqrt{6} \\approx 2{,}45\\,T_T$: o pêndulo oscila bem mais devagar.',
        ch: 'Em Júpiter ($g \\approx 24{,}8\\,\\text{m/s}^2$), um pêndulo de $1{,}0\\,\\text{m}$ tem período maior ou menor que na Terra?',
        re: '<strong>Menor!</strong> $T = 2\\pi\\sqrt{1{,}0/24{,}8} \\approx \\mathbf{1{,}26\\,\\text{s}}$ (oscila mais rápido).'
      },
      {
        ex: 'Por análise dimensional, o tempo de queda livre $t = k\\,h^a g^b$ resulta em $t \\propto \\sqrt{h/g}$ (exato: $t = \\sqrt{2h/g}$).',
        ch: 'Uma onda em corda tem velocidade $v = k\\,T^a \\mu^b$ (tração $T$ em N e densidade linear $\\mu$ em kg/m). Ache $a$ e $b$.',
        re: '$LT^{-1} = (MLT^{-2})^a(ML^{-1})^b \\implies -2a = -1 \\Rightarrow a = \\mathbf{1/2}$ e $b = \\mathbf{-1/2}$ ($v = \\sqrt{T/\\mu}$).'
      },
      {
        ex: 'Elevando $T = 2\\pi\\sqrt{L/g}$ ao quadrado, obtemos $T^2 = \\frac{4\\pi^2}{g}L$ — uma reta passando pela origem!',
        ch: 'No gráfico experimental de $T^2 \\times L$, o que representa o coeficiente angular $m$ da reta?',
        re: '$m = \\frac{4\\pi^2}{g}$, permitindo calcular a gravidade local por $g = \\frac{4\\pi^2}{m}$.'
      }
    ]
  };

  /* -----------------------------------------------------------------------
     GUIAS DIDÁTICOS DAS BANCADAS ("ⓘ Sobre")
     ----------------------------------------------------------------------- */
  var GUIAS_M1 = {
    lego: {
      titulo: 'Montador LEGO Dimensional',
      subtitulo: 'Composição de grandezas derivadas via $[G] = M^a \\cdot L^b \\cdot T^c$',
      conceitos: [
        '<strong>Base fundamental da Mecânica:</strong> toda grandeza mecânica deriva de massa $[M]$ ($\\text{kg}$), comprimento $[L]$ ($\\text{m}$) e tempo $[T]$ ($\\text{s}$).',
        '<strong>Combinação por expoentes:</strong> ex.: força $[F] = M^1 L^1 T^{-2}$ ($\\text{N}$), energia $[E] = M^1 L^2 T^{-2}$ ($\\text{J}$) e potência $[P] = M^1 L^2 T^{-3}$ ($\\text{W}$).',
        '<strong>Expoente zero:</strong> quando um expoente é $0$, aquela dimensão não participa da grandeza (ex.: velocidade tem $M^0$).'
      ],
      passos: [
        { titulo: 'Carregue grandezas nos <strong>Presets</strong>', subitens: ['Use os botões superiores para carregar Força, Energia, Potência, Pressão, Densidade e Velocidade com um clique.'] },
        { titulo: 'Monte a fórmula dimensional pelos blocos ou sliders', subitens: ['Ajuste os expoentes <strong>$[M]^a$</strong>, <strong>$[L]^b$</strong> e <strong>$[T]^c$</strong> pelos sliders ou clicando direto nas metades superior ($+1$) e inferior ($-1$) dos blocos no canvas.', 'Acompanhe a atualização imediata da equação dimensional e da unidade composta no SI.'] },
        { titulo: 'Teste sua intuição no <strong>Desafio LEGO</strong>', subitens: ['Para cada grandeza sorteada, defina os expoentes $a, b, c$ corretos e verifique o placar.'] }
      ],
      interacoes: [
        { nome: 'Clique direto nos blocos', desc: 'Clique na metade superior (+1) ou inferior (−1) dos blocos [M], [L] e [T] no canvas.' },
        { nome: 'Presets rápidos', desc: 'Carrega Força, Energia, Potência, Pressão, Densidade e Velocidade com um clique.' },
        { nome: 'Sliders a, b, c', desc: 'Varia os expoentes inteiros de $[M]$, $[L]$ e $[T]$ em tempo real.' },
        { nome: 'Modo Explorar / Desafio', desc: 'Alterna entre descoberta livre e desafio guiado com placar e dica.' }
      ],
      dica: 'Cuidado para não confundir <strong>Energia</strong> ($M L^2 T^{-2}$, Joule) com <strong>Potência</strong> ($M L^2 T^{-3}$, Watt): a diferença é exatamente uma divisão por tempo $[T]$!'
    },
    eq: {
      titulo: 'Balança Dimensional',
      subtitulo: 'Teste visual do Princípio da Homogeneidade ($[\\text{LHS}] = [\\text{RHS}]$)',
      conceitos: [
        '<strong>Princípio da Homogeneidade:</strong> em qualquer equação física válida, ambos os lados (e cada parcela somada) precisam ter a mesma dimensão.',
        '<strong>Números puros:</strong> constantes como $2$, $\\frac{1}{2}$ e $\\pi$ são adimensionais e não alteram a balança.',
        '<strong>Limitação importante:</strong> ser homogênea é obrigatório, mas não garante que o coeficiente numérico esteja certo.'
      ],
      passos: [
        { titulo: 'Escolha uma equação no menu suspenso', subitens: ['Navegue pelas <strong>8 equações</strong> disponíveis — há fórmulas clássicas da Física e armadilhas propositais.'] },
        { titulo: 'Analise no modo <strong>Explorar</strong>', subitens: ['Verifique se a balança permanece nivelada (homogênea) ou inclinada (inconsistente).', 'Leia o diagnóstico inferior comparando os expoentes de $[M]$, $[L]$ e $[T]$ nos dois membros.'] },
        { titulo: 'Avalie no <strong>Desafio de Diagnóstico</strong>', subitens: ['Os pratos ficam neutros até você classificar a equação como <em>Homogênea</em> ou <em>Inconsistente</em>.'] }
      ],
      interacoes: [
        { nome: 'Catálogo de 8 equações', desc: 'Inclui MRU, MUV, Newton, Energia, Potência, Torricelli, Pêndulo e armadilhas.' },
        { nome: 'Balança animada', desc: 'Inclina visualmente quando $[\\text{LHS}] \\ne [\\text{RHS}]$ e nivela quando coincidem.' },
        { nome: 'Modo Desafio', desc: 'Oculta o veredito e as dimensões para treinar sua verificação rápida.' }
      ],
      dica: 'Em provas de Engenharia, verifique as dimensões da sua resposta final antes de entregar: se o problema pediu velocidade e sua expressão deu $\\text{m/s}^2$, há um erro algébrico escondido!'
    },
    pendulo: {
      titulo: 'Pêndulo Simples & Escalonamento',
      subtitulo: 'Previsão dimensional $T = 2\\pi\\sqrt{L/g}$ e independência da massa',
      conceitos: [
        '<strong>Dedução dimensional:</strong> supondo $T = k\\,m^a L^b g^c$, obtemos $a = 0$, $b = 1/2$ e $c = -1/2$, logo $T = 2\\pi\\sqrt{L/g}$.',
        '<strong>Independência da massa:</strong> o período depende apenas de $L$ e $g$ (para pequenas oscilações).',
        '<strong>Frequência:</strong> $f = 1/T$ (em $\\text{Hz} = \\text{s}^{-1}$).'
      ],
      passos: [
        { titulo: 'Verifique a independência da massa', subitens: ['Altere a <strong>massa $m$</strong> e observe que o período $T$ permanece rigorosamente constante.'] },
        { titulo: 'Investigue a lei $T \\propto \\sqrt{L}$', subitens: ['Mude o <strong>comprimento $L$</strong> (por exemplo, de $0{,}5\\,\\text{m}$ para $2{,}0\\,\\text{m}$ — $4\\times$ maior) e confirme que $T$ dobra.'] },
        { titulo: 'Compare diferentes gravidades', subitens: ['Use os presets de <strong>Lua, Marte, Terra e Júpiter</strong> e observe a mudança na velocidade de oscilação.'] }
      ],
      interacoes: [
        { nome: 'Presets planetários', desc: 'Alterna a gravidade entre Lua ($1{,}6$), Marte ($3{,}7$), Terra ($9{,}8$) e Júpiter ($24{,}8\\,\\text{m/s}^2$).' },
        { nome: 'Comparar Massa 3×', desc: 'Exibe um pêndulo azul com o triplo da massa oscilando exatamente em fase.' },
        { nome: 'Sliders L, m e g', desc: 'Ajuste contínuo do comprimento, massa e aceleração gravitacional.' },
        { nome: 'Modo Desafio + Dica', desc: 'Sorteia cenários planetários e pede para você calcular o período $T$.' }
      ],
      dica: 'Para dobrar o período de um pêndulo, não basta dobrar o comprimento: como $T \\propto \\sqrt{L}$, é preciso <strong>quadruplicar</strong> $L$!'
    }
  };

  /* -----------------------------------------------------------------------
     FIGURAS CLICÁVEIS DE CONCEITO & SÍNTESE (M1 — 4 figuras com LaTeX)
     ----------------------------------------------------------------------- */
  function initConceitoM1() {
    var st = { blocos: 0, bal: 0, tab: 0, pend: 0 };
    function rMath(el) { if (el && window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(el); }

    function stepBlocos() {
      var lista = [
        { e: [1, 1, 1], t: 'Tijolos fundamentais da Mecânica', l: '$[M],\\; [L],\\; [T]$ — base universal', i: 'Base (1/4)' },
        { e: [1, 1, -2], t: 'Força — Newton (N)', l: '$[F] = M\\cdot L\\cdot T^{-2}$', i: 'Força (2/4)' },
        { e: [1, 2, -2], t: 'Energia / Trabalho — Joule (J)', l: '$[E] = M\\cdot L^2\\cdot T^{-2}$', i: 'Energia (3/4)' },
        { e: [1, 2, -3], t: 'Potência — Watt (W)', l: '$[P] = M\\cdot L^2\\cdot T^{-3}$', i: 'Potência (4/4)' }
      ];
      st.blocos = (st.blocos + 1) % lista.length;
      var d = lista[st.blocos];
      byId('m1-fig-eM').textContent = fmtMinus(d.e[0]);
      byId('m1-fig-eL').textContent = fmtMinus(d.e[1]);
      byId('m1-fig-eT').textContent = fmtMinus(d.e[2]);
      byId('m1-fig-bLbl').textContent = d.t;
      byId('ltx-m1-blocos').innerHTML = d.l;
      byId('ind-m1-blocos').textContent = d.i;
      rMath(byId('ltx-m1-blocos'));
    }

    function stepBal() {
      st.bal = (st.bal + 1) % 2;
      var beam = byId('m1-fig-beam'), box = byId('m1-fig-rhs-box');
      if (st.bal === 0) {
        beam.style.transform = 'rotate(0deg)';
        byId('m1-fig-lhs').textContent = '[ L ]';
        byId('m1-fig-rhs').textContent = '[ L ]';
        byId('m1-fig-rhs').setAttribute('fill', '#15803D');
        box.setAttribute('fill', '#F0FDF4'); box.setAttribute('stroke', '#15803D');
        byId('ltx-m1-balanca').innerHTML = '✓ $s = s_0 + v_0 t + \\tfrac{1}{2}at^2 \\implies [L] = [L]$';
        byId('ind-m1-balanca').textContent = 'Homogênea (1/2)';
      } else {
        beam.style.transform = 'rotate(7deg)';
        byId('m1-fig-lhs').textContent = '[ L·T⁻¹ ]';
        byId('m1-fig-rhs').textContent = '[ L ]';
        byId('m1-fig-rhs').setAttribute('fill', '#B91C1C');
        box.setAttribute('fill', '#FEF2F2'); box.setAttribute('stroke', '#B91C1C');
        byId('ltx-m1-balanca').innerHTML = '✕ $v = v_0 + a t^2 \\implies [L\\,T^{-1}] \\ne [L]$';
        byId('ind-m1-balanca').textContent = 'Inconsistente (2/2)';
      }
      rMath(byId('ltx-m1-balanca'));
    }

    function stepTab() {
      var lista = [
        { l: '$1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m}\\cdot\\text{s}^{-2}$', i: 'Força (1/4)' },
        { l: '$1\\,\\text{J} = 1\\,\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-2}$', i: 'Energia (2/4)' },
        { l: '$1\\,\\text{W} = 1\\,\\text{kg}\\cdot\\text{m}^2\\cdot\\text{s}^{-3}$', i: 'Potência (3/4)' },
        { l: '$1\\,\\text{Pa} = 1\\,\\text{kg}\\cdot\\text{m}^{-1}\\cdot\\text{s}^{-2}$', i: 'Pressão (4/4)' }
      ];
      st.tab = (st.tab + 1) % 4;
      var fig = document.querySelector('.conceito-ilustra[data-anim="m1-tabela"]');
      if (fig) {
        fig.querySelectorAll('.svg-step').forEach(function (el) {
          var s = parseInt(el.getAttribute('data-step'), 10);
          el.classList.toggle('on', s === st.tab);
          el.classList.toggle('dim', s !== st.tab);
        });
      }
      byId('ltx-m1-tabela').innerHTML = lista[st.tab].l;
      byId('ind-m1-tabela').textContent = lista[st.tab].i;
      rMath(byId('ltx-m1-tabela'));
    }

    function stepPend() {
      var lista = [
        { rot: '-24deg', y2: 88, r: 11, s: 'Caso base: fio curto, massa 1 kg', l: '$L=1\\,\\text{m},\\; m=1\\,\\text{kg} \\implies T = 2{,}01\\,\\text{s}$', i: 'Base (1/3)' },
        { rot: '20deg',  y2: 122, r: 11, s: 'Fio 4× maior → período DOBRA!', l: '$L=4\\,\\text{m},\\; m=1\\,\\text{kg} \\implies T = 4{,}02\\,\\text{s}$', i: '4× L (2/3)' },
        { rot: '-24deg', y2: 88, r: 17, s: 'Massa 3× maior → período IDÊNTICO!', l: '$L=1\\,\\text{m},\\; m=3\\,\\text{kg} \\implies T = 2{,}01\\,\\text{s}$', i: '3× m (3/3)' }
      ];
      st.pend = (st.pend + 1) % 3;
      var d = lista[st.pend];
      byId('m1-fig-pend').style.transform = 'rotate(' + d.rot + ')';
      byId('m1-fig-fio').setAttribute('y2', String(d.y2));
      byId('m1-fig-bob').setAttribute('cy', String(d.y2));
      byId('m1-fig-bob').setAttribute('r', String(d.r));
      byId('m1-fig-pstat').textContent = d.s;
      byId('ltx-m1-pendulo').innerHTML = d.l;
      byId('ind-m1-pendulo').textContent = d.i;
      rMath(byId('ltx-m1-pendulo'));
    }

    var map = { 'm1-blocos': stepBlocos, 'm1-balanca': stepBal, 'm1-tabela': stepTab, 'm1-pendulo': stepPend };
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

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoM1();
    if (window.CFIS && typeof window.CFIS.iniciarExemploDesafio === 'function') {
      window.CFIS.iniciarExemploDesafio(EXDES_M1);
    }
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M1[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M1[id]);
        }
      });
    });
    if (!byId('canvas-m1-lego')) return;

    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) {
      b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); });
    });

    // Bancada 1: LEGO (com clique direto nos blocos)
    byId('lego-a').addEventListener('input', function () { state.lego.a = +this.value; drawLego(); });
    byId('lego-b').addEventListener('input', function () { state.lego.b = +this.value; drawLego(); });
    byId('lego-c').addEventListener('input', function () { state.lego.c = +this.value; drawLego(); });
    byId('canvas-m1-lego').addEventListener('click', function (ev) {
      var r = this.getBoundingClientRect();
      var x = (ev.clientX - r.left) * (960 / r.width);
      var y = (ev.clientY - r.top) * (380 / r.height);
      if (y < 96 || y > 228) return;
      var delta = y < 162 ? 1 : -1;
      if (x >= 92 && x <= 332) {
        state.lego.a = Math.max(-2, Math.min(2, state.lego.a + delta));
        byId('lego-a').value = String(state.lego.a);
      } else if (x >= 360 && x <= 600) {
        state.lego.b = Math.max(-3, Math.min(3, state.lego.b + delta));
        byId('lego-b').value = String(state.lego.b);
      } else if (x >= 628 && x <= 868) {
        state.lego.c = Math.max(-3, Math.min(2, state.lego.c + delta));
        byId('lego-c').value = String(state.lego.c);
      } else return;
      drawLego();
    });
    document.querySelectorAll('[data-lego-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setLegoMode(b.getAttribute('data-lego-mode')); });
    });
    document.querySelectorAll('[data-lego-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-lego-preset').split(',').map(Number);
        state.lego.a = p[0]; state.lego.b = p[1]; state.lego.c = p[2];
        byId('lego-a').value = String(p[0]);
        byId('lego-b').value = String(p[1]);
        byId('lego-c').value = String(p[2]);
        document.querySelectorAll('[data-lego-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawLego();
      });
    });
    byId('btn-lego-check').addEventListener('click', verificarDesafioLego);
    byId('btn-lego-new').addEventListener('click', novoDesafioLego);
    byId('btn-lego-hint').addEventListener('click', function () {
      if (!state.lego.chal) return;
      var fb = byId('lego-feedback');
      fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: ' + state.lego.chal.dica;
      fb.style.display = 'block';
    });

    // Bancada 2: Balança Dimensional
    byId('eq-select').addEventListener('change', function () {
      state.eq.idx = +this.value;
      state.eq.resolvido = false;
      byId('eq-feedback').style.display = 'none';
      triggerEqTilt();
    });
    document.querySelectorAll('[data-eq-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setEqMode(b.getAttribute('data-eq-mode')); });
    });
    byId('btn-eq-ok').addEventListener('click', function () { verificarEq(true); });
    byId('btn-eq-bad').addEventListener('click', function () { verificarEq(false); });
    byId('btn-eq-next').addEventListener('click', function () {
      state.eq.idx = (state.eq.idx + 1) % EQUACOES.length;
      state.eq.resolvido = false;
      byId('eq-select').value = String(state.eq.idx);
      byId('eq-feedback').style.display = 'none';
      triggerEqTilt();
    });

    // Bancada 3: Pêndulo
    byId('pend-l').addEventListener('input', function () { state.pend.L = +this.value; drawPend(); });
    byId('pend-m').addEventListener('input', function () { state.pend.m = +this.value; drawPend(); });
    byId('pend-g').addEventListener('input', function () { state.pend.g = +this.value; drawPend(); });
    document.querySelectorAll('[data-pend-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setPendMode(b.getAttribute('data-pend-mode')); });
    });
    byId('btn-pend-ghost').addEventListener('click', function () {
      state.pend.ghost3x = !state.pend.ghost3x;
      this.classList.toggle('ativo', state.pend.ghost3x);
      this.textContent = 'Comparar Massa 3×: ' + (state.pend.ghost3x ? 'ON' : 'OFF');
      drawPend();
    });
    byId('btn-pend-check').addEventListener('click', verificarDesafioPend);
    byId('pend-ans').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') verificarDesafioPend(); });
    byId('btn-pend-new').addEventListener('click', novoDesafioPend);
    byId('btn-pend-hint').addEventListener('click', function () {
      var fb = byId('pend-feedback');
      fb.className = 'lab-feedback info';
      fb.textContent = 'Dica: calcule √(L/g) = √(' + fmt(state.pend.L, 2) + '/' + fmt(state.pend.g, 1) + ') e multiplique por 2π ≈ 6,28.';
      fb.style.display = 'block';
    });
    document.querySelectorAll('[data-pend-g]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.pend.g = +b.getAttribute('data-pend-g');
        byId('pend-g').value = String(state.pend.g);
        document.querySelectorAll('[data-pend-g]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawPend();
      });
    });
    byId('btn-pend-toggle').addEventListener('click', function () {
      state.pend.running = !state.pend.running;
      this.textContent = state.pend.running ? 'Pausar' : 'Continuar';
      if (state.pend.running && !rafId) rafId = requestAnimationFrame(tick);
    });
    byId('btn-pend-reset').addEventListener('click', function () {
      state.pend.t = 0; state.pend.L = 1.5; state.pend.m = 2.0; state.pend.g = 9.8;
      byId('pend-l').value = '1.5'; byId('pend-m').value = '2.0'; byId('pend-g').value = '9.8';
      drawPend();
    });

    document.addEventListener('cfis:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') selectLab(activeLab);
    });
    selectLab('lego');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
