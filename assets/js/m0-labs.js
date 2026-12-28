/* =========================================================================
   CFIS — Módulo M0 • Laboratório Interativo & Figuras Animadas
   1. Paquímetro Virtual ★ (arraste direto, lupa 3×, 4 peças, Explorar/Desafio)
   2. Escala Logarítmica de Ordem de Grandeza
   3. Cubo de Conversão (1 m³ = 10⁶ cm³ = 1.000 L)
   4. Precisão vs. Exatidão (Alvo Estatístico)
   + Animações interativas dos 5 slides de Conceito & Síntese
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'paquimetro';
  var state = {
    paq: {
      instrument: 'paquimetro', // 'paquimetro' | 'micrometro'
      medida: 23.45,
      mode: 'explorar',      // 'explorar' | 'desafio'
      piece: 'cilindro',     // 'cilindro' | 'porca' | 'bloco' | 'eixo'
      lupa: true,
      target: 23.45,
      hintShown: false,
      acertos: 0,
      tentativas: 0,
      resolvido: false,
      dragging: false,
      dragOffsetPx: 0
    },
    og:  {
      coef: 6.37,
      exp: 6,
      ctx: 'Raio médio da Terra (m)',
      mode: 'explorar',
      dragging: false,
      hintShown: false,
      acertos: 0,
      tentativas: 0,
      resolvido: false
    },
    cub: {
      aresta: 1.0,
      fill: 100,
      dim: '3d', // '3d' | '2d'
      mode: 'explorar',
      chal: null,
      acertos: 0,
      tentativas: 0,
      resolvido: false
    },
    alv: {
      mode: 'explorar', // 'explorar' | 'tiro' | 'desafio'
      precisao: 1,
      exatidao: 1,
      seed: 7,
      shots: [],
      acertos: 0,
      tentativas: 0,
      resolvido: false
    }
  };

  var PAQ_GEO = {
    lw: 960,
    lh: 440,
    x0: 112,
    barY: 162,
    barH: 66,
    scaleX: 11.2, // px por mm (0..50 mm = 560 px)
    maxMm: 50
  };

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 2)); }
  var _SUPER = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','-':'⁻','−':'⁻','+':'⁺','k':'ᵏ','n':'ⁿ','x':'ˣ' };
  function _pSuper(s) { return String(s).replace(/[0-9\-−+knx]/g, function (ch) { return _SUPER[ch] || ch; }); }
  function pot10Txt(exp) {
    return (window.CFIS && window.CFIS.pot10Texto) ? window.CFIS.pot10Texto(exp) : ('10' + _pSuper(exp));
  }
  function pot10Html(exp) {
    return (window.CFIS && window.CFIS.pot10HTML) ? window.CFIS.pot10HTML(exp) : ('10<sup>' + exp + '</sup>');
  }
  function sciTxt(val, c) {
    if (window.CFIS && window.CFIS.notacaoCientificaTexto) return window.CFIS.notacaoCientificaTexto(val, c);
    var n = Number(val); if (!isFinite(n)) return '—'; if (n === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(n)));
    return fmt(n / Math.pow(10, e), c == null ? 2 : c) + ' × ' + pot10Txt(e);
  }
  function sciHtml(val, c) {
    if (window.CFIS && window.CFIS.notacaoCientificaHTML) return window.CFIS.notacaoCientificaHTML(val, c);
    var n = Number(val); if (!isFinite(n)) return '—'; if (n === 0) return '0';
    var e = Math.floor(Math.log10(Math.abs(n)));
    return fmt(n / Math.pow(10, e), c == null ? 2 : c) + ' × ' + pot10Html(e);
  }
  function wm(ctx, w, h) {
    if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
      window.CFIS.desenharMarcaDagua(ctx, w, h);
    }
  }
  function setupCanvas(id, lw, lh) {
    var c = byId(id);
    if (!c) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = lw * dpr;
    c.height = lh * dpr;
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (window.CFIS && window.CFIS.aplicarTemaCanvasAuto) window.CFIS.aplicarTemaCanvasAuto(ctx);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, lw, lh);
    return { ctx: ctx, w: lw, h: lh, canvas: c };
  }

  /* -----------------------------------------------------------------------
     DESENHO DO PAQUÍMETRO VIRTUAL (PADRÃO-OURO)
     ----------------------------------------------------------------------- */
  function snapMm(v) {
    if (state.paq.instrument === 'micrometro') {
      var clampedM = Math.max(0, Math.min(25, v));
      return Math.round(clampedM * 100) / 100;
    }
    var clamped = Math.max(0, Math.min(PAQ_GEO.maxMm, v));
    return Math.round(clamped * 20) / 20;
  }

  function drawInstrument() {
    if (state.paq.instrument === 'micrometro') drawMicrometro();
    else drawPaq();
  }

  /* -----------------------------------------------------------------------
     MICRÔMETRO EXTERNO VIRTUAL (0–25 mm • Resolução 0,01 mm)
     ----------------------------------------------------------------------- */
  function drawMicrometroLoupe(ctx, mm, sleeveHalfMm, drumIdx, hideSpoiler) {
    var lx = 768;
    var ly = 112;
    var lr = 80;
    var datumY = ly + 4;
    var sleeveRight = lx + 4;

    ctx.save();
    // Conector até a borda do tambor
    ctx.strokeStyle = 'rgba(0, 82, 107, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(575, 224);
    ctx.lineTo(lx - lr * 0.72, ly + lr * 0.48);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill();
    ctx.shadowColor = 'transparent';

    ctx.save();
    ctx.beginPath(); ctx.arc(lx, ly, lr - 2, 0, Math.PI * 2); ctx.clip();

    // Bainha ampliada (esquerda)
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(lx - lr, ly - lr, lr + 4, lr * 2);
    // Tambor ampliado (direita)
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(sleeveRight, ly - lr, lr, lr * 2);

    // Linha de referência horizontal (datum line)
    ctx.strokeStyle = '#0F172A';
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(lx - lr, datumY); ctx.lineTo(sleeveRight, datumY); ctx.stroke();

    // Borda chanfrada do tambor
    ctx.strokeStyle = '#00526B';
    ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(sleeveRight, ly - lr); ctx.lineTo(sleeveRight, ly + lr); ctx.stroke();

    // Traços da bainha em zoom (mostra ~3 mm à esquerda da borda do tambor)
    var pxPerMm = 26;
    var maxHalf = Math.floor(mm * 2);
    for (var h = Math.max(0, maxHalf - 6); h <= maxHalf; h++) {
      var val = h * 0.5;
      var x = sleeveRight - (mm - val) * pxPerMm;
      if (x < lx - lr - 8) continue;
      var isInt = (h % 2 === 0);
      var isLast = (!hideSpoiler && h === maxHalf);
      ctx.strokeStyle = isLast ? '#B91C1C' : '#0F172A';
      ctx.lineWidth = isLast ? 2.6 : 1.7;
      if (isInt) {
        ctx.beginPath(); ctx.moveTo(x, datumY); ctx.lineTo(x, datumY - 26); ctx.stroke();
        if (Math.round(val) % 5 === 0 || h >= maxHalf - 4) {
          ctx.fillStyle = isLast ? '#B91C1C' : '#0F172A';
          ctx.font = '800 11px ui-monospace, monospace';
          ctx.textAlign = 'center';
          ctx.fillText(String(Math.round(val)), x, datumY - 32);
        }
      } else {
        ctx.beginPath(); ctx.moveTo(x, datumY); ctx.lineTo(x, datumY + 22); ctx.stroke();
      }
    }

    // Traços do tambor ampliado (50 divisões em torno de drumIdx)
    var pxPerDiv = 10.5;
    for (var off = -7; off <= 7; off++) {
      var d = (drumIdx + off + 50) % 50;
      var yd = datumY - off * pxPerDiv;
      var isCoinc = (off === 0);
      var showRed = (!hideSpoiler && isCoinc);
      ctx.strokeStyle = showRed ? '#B91C1C' : '#00526B';
      ctx.lineWidth = showRed ? 2.8 : (d % 5 === 0 ? 2.0 : 1.3);
      var len = (d % 5 === 0) ? 24 : 14;
      ctx.beginPath(); ctx.moveTo(sleeveRight, yd); ctx.lineTo(sleeveRight + len, yd); ctx.stroke();
      if (d % 5 === 0 || (!hideSpoiler && isCoinc)) {
        ctx.fillStyle = showRed ? '#B91C1C' : '#00526B';
        ctx.font = '800 11.5px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(String(d).padStart(2, '0'), sleeveRight + len + 6, yd + 4);
      }
    }

    // Reflexo sutil de vidro
    var gl = ctx.createRadialGradient(lx - 26, ly - 32, 6, lx, ly, lr);
    gl.addColorStop(0, 'rgba(255,255,255,0.40)');
    gl.addColorStop(0.6, 'rgba(255,255,255,0.03)');
    gl.addColorStop(1, 'rgba(0,82,107,0.10)');
    ctx.fillStyle = gl;
    ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);

    ctx.restore();

    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#BAE6FD'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(lx, ly, lr - 4, 0, Math.PI * 2); ctx.stroke();

    ctx.fillStyle = '#00526B';
    ctx.font = '800 10.5px -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(hideSpoiler ? 'LUPA 3× • Leia bainha + tambor' : 'LUPA 3× • Bainha ' + fmt(sleeveHalfMm, 1) + ' + Tambor ' + String(drumIdx).padStart(2, '0'), lx, ly + lr + 16);
    ctx.restore();
  }

  function drawMicrometro() {
    var sc = setupCanvas('canvas-m0-paq', PAQ_GEO.lw, PAQ_GEO.lh);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var mm = snapMm(state.paq.medida);
    var totalHundredths = Math.round(mm * 100);
    var halfSteps = Math.floor(totalHundredths / 50); // quantos 0,5 mm passaram
    var sleeveHalfMm = halfSteps * 0.5;
    var drumIdx = totalHundredths % 50; // 0..49
    var hideSpoiler = (state.paq.mode === 'desafio' && !state.paq.resolvido);

    // Fundo técnico
    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0, 82, 107, 0.055)'; ctx.lineWidth = 1;
    for (var gx = 0; gx < w; gx += 24) { ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke(); }
    for (var gy = 0; gy < h; gy += 24) { ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke(); }

    // Cabeçalho
    ctx.fillStyle = '#00526B';
    ctx.font = '800 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Micrômetro Externo (0–25 mm) — Resolução 0,01 mm', 26, 36);
    ctx.fillStyle = '#475569';
    ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(hideSpoiler
      ? 'Modo Desafio: use a lupa para somar a bainha (0,5 mm) com o tambor (0,01 mm).'
      : 'Arraste o tambor (azul) na horizontal ou use os botões de ajuste fino abaixo.', 26, 58);

    if (hideSpoiler && state.paq.hintShown) {
      ctx.fillStyle = '#FFFBEB'; ctx.strokeStyle = '#F59E0B'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(26, 72, 430, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400E'; ctx.font = '700 12px ui-monospace, monospace';
      ctx.fillText('Dica: a bainha mostra ' + fmt(sleeveHalfMm, 1) + ' mm antes do tambor.', 40, 92);
    } else if (!hideSpoiler) {
      ctx.fillStyle = '#EBF5F8'; ctx.strokeStyle = '#B8DCE6'; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(26, 72, 470, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#00526B'; ctx.font = '700 12px ui-monospace, monospace';
      ctx.fillText('Leitura = ' + fmt(sleeveHalfMm, 1) + ' mm (bainha) + ' + fmt(drumIdx * 0.01, 2) + ' mm (tambor) = ' + fmt(mm, 2) + ' mm', 40, 92);
    }

    var axisY = 224;
    var anvilX = 112;
    var sX = 7.4; // px por mm no vão de medição
    var spindleX = anvilX + mm * sX;
    var sleeveX0 = 365;
    var sleevePxPerMm = 7.2;
    var sleeveW = 25 * sleevePxPerMm + 20;
    var drumX = sleeveX0 + mm * sleevePxPerMm;

    // Arco em U (corpo pintado em teal escuro)
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.16)';
    ctx.shadowBlur = 16; ctx.shadowOffsetY = 8;
    ctx.strokeStyle = '#00526B';
    ctx.lineWidth = 34;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(anvilX - 18, axisY);
    ctx.bezierCurveTo(60, axisY, 72, 392, 235, 392);
    ctx.bezierCurveTo(380, 392, 395, 290, 365, axisY);
    ctx.stroke();
    ctx.restore();
    // Brilho sutil no arco
    ctx.strokeStyle = 'rgba(186, 230, 253, 0.25)';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(anvilX - 18, axisY + 4);
    ctx.bezierCurveTo(70, axisY + 4, 80, 384, 235, 384);
    ctx.stroke();

    // Bigorna fixa (metal)
    var metGrad = ctx.createLinearGradient(0, axisY - 16, 0, axisY + 16);
    metGrad.addColorStop(0, '#475569'); metGrad.addColorStop(0.45, '#E2E8F0'); metGrad.addColorStop(1, '#334155');
    ctx.fillStyle = metGrad;
    ctx.fillRect(anvilX - 24, axisY - 16, 24, 32);
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1.4;
    ctx.strokeRect(anvilX - 24, axisY - 16, 24, 32);

    // Peça medida entre bigorna e fuso
    drawPiece(ctx, state.paq.piece, anvilX + 1, axisY - 34, Math.max(0, mm * sX - 2), 68);

    // Fuso móvel
    ctx.fillStyle = metGrad;
    ctx.fillRect(spindleX, axisY - 14, sleeveX0 - spindleX, 28);
    ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 1.4;
    ctx.strokeRect(spindleX, axisY - 14, sleeveX0 - spindleX, 28);

    // Bainha graduada (sleeve)
    var slGrad = ctx.createLinearGradient(0, axisY - 36, 0, axisY + 36);
    slGrad.addColorStop(0, '#94A3B8'); slGrad.addColorStop(0.3, '#F8FAFC'); slGrad.addColorStop(0.7, '#E2E8F0'); slGrad.addColorStop(1, '#64748B');
    ctx.fillStyle = slGrad;
    ctx.fillRect(sleeveX0, axisY - 34, sleeveW, 68);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8;
    ctx.strokeRect(sleeveX0, axisY - 34, sleeveW, 68);

    // Linha de referência (datum)
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(sleeveX0 + 2, axisY); ctx.lineTo(sleeveX0 + sleeveW, axisY); ctx.stroke();

    // Escalas da bainha (inteiros acima, meios abaixo)
    for (var h = 0; h <= 50; h++) {
      var xh = sleeveX0 + (h * 0.5) * sleevePxPerMm;
      if (xh > drumX) break;
      var isInt = (h % 2 === 0);
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = (h % 10 === 0) ? 1.8 : 1.0;
      if (isInt) {
        ctx.beginPath(); ctx.moveTo(xh, axisY); ctx.lineTo(xh, axisY - (h % 10 === 0 ? 18 : 12)); ctx.stroke();
        if (h % 10 === 0) {
          ctx.fillStyle = '#0F172A'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
          ctx.fillText(String(h / 2), xh, axisY - 22);
        }
      } else {
        ctx.beginPath(); ctx.moveTo(xh, axisY); ctx.lineTo(xh, axisY + 14); ctx.stroke();
      }
    }

    // Tambor móvel (thimble)
    var drumGrad = ctx.createLinearGradient(0, axisY - 48, 0, axisY + 48);
    drumGrad.addColorStop(0, '#003D50'); drumGrad.addColorStop(0.32, '#0284C7'); drumGrad.addColorStop(0.55, '#E0F2FE'); drumGrad.addColorStop(0.85, '#00526B'); drumGrad.addColorStop(1, '#002F3E');
    ctx.save();
    ctx.shadowColor = 'rgba(0, 82, 107, 0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 5;
    ctx.fillStyle = drumGrad;
    ctx.beginPath();
    ctx.moveTo(drumX, axisY - 34);
    ctx.lineTo(drumX + 26, axisY - 46);
    ctx.lineTo(drumX + 128, axisY - 46);
    ctx.lineTo(drumX + 128, axisY + 46);
    ctx.lineTo(drumX + 26, axisY + 46);
    ctx.lineTo(drumX, axisY + 34);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#002F3E'; ctx.lineWidth = 1.8; ctx.stroke();

    // Traços visíveis no chanfro do tambor
    for (var off = -5; off <= 5; off++) {
      var d = (drumIdx + off + 50) % 50;
      var yd = axisY - off * 6.5;
      var showRed = (!hideSpoiler && off === 0);
      ctx.strokeStyle = showRed ? '#DC2626' : '#FFFFFF';
      ctx.lineWidth = showRed ? 2.4 : (d % 5 === 0 ? 1.5 : 0.9);
      var tlen = (d % 5 === 0) ? 16 : 9;
      ctx.beginPath(); ctx.moveTo(drumX + 2, yd); ctx.lineTo(drumX + 2 + tlen, yd); ctx.stroke();
      if (d % 5 === 0) {
        ctx.fillStyle = showRed ? '#FEE2E2' : '#FFFFFF';
        ctx.font = '800 9px ui-monospace, monospace';
        ctx.textAlign = 'left';
        ctx.fillText(String(d).padStart(2, '0'), drumX + 20, yd + 3);
      }
    }

    // Catraca (ratchet knob) na ponta direita
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(drumX + 128, axisY - 22, 34, 44, 6); ctx.fill();
    ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 1.4; ctx.stroke();

    // Rótulo de faixa no arco
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 11px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.fillText('0–25 mm', 235, 396);
    ctx.fillText('0,01 mm', 235, 376);

    // Lupa óptica 3×
    if (state.paq.lupa) {
      drawMicrometroLoupe(ctx, mm, sleeveHalfMm, drumIdx, hideSpoiler);
    }

    // Atualiza KPIs
    var elFix = byId('tel-paq-fix');
    var elNon = byId('tel-paq-non');
    var elDiv = byId('tel-paq-div');
    var elTot = byId('tel-paq-tot');
    var elSi  = byId('tel-paq-si');
    if (hideSpoiler) {
      if (elFix) elFix.textContent = state.paq.hintShown ? fmt(sleeveHalfMm, 1) + ' mm' : '? mm';
      if (elNon) elNon.textContent = '? mm';
      if (elDiv) elDiv.textContent = 'leia o traço alinhado no tambor';
      if (elTot) elTot.textContent = '? mm';
      if (elSi)  elSi.textContent  = '—';
    } else {
      if (elFix) elFix.textContent = fmt(sleeveHalfMm, 1) + ' mm';
      if (elNon) elNon.textContent = fmt(drumIdx * 0.01, 2) + ' mm';
      if (elDiv) elDiv.textContent = drumIdx + 'ª divisão × 0,01';
      if (elTot) elTot.textContent = fmt(mm, 2) + ' mm';
      if (elSi)  elSi.textContent  = formatSciMeters(mm);
    }

    var slider = byId('paq-med');
    if (slider) slider.value = String(mm);
    wm(ctx, w, h);
  }

  function setInstrument(inst) {
    state.paq.instrument = inst;
    document.querySelectorAll('[data-paq-inst]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-paq-inst') === inst);
    });
    var slider = byId('paq-med');
    var lblFix = byId('lbl-paq-fix');
    var subFix = byId('sub-paq-fix');
    var lblNon = byId('lbl-paq-non');
    var subRes = byId('sub-paq-res');
    var nudges = document.querySelectorAll('[data-paq-nudge]');
    if (inst === 'micrometro') {
      if (slider) { slider.min = '0'; slider.max = '25'; slider.step = '0.01'; }
      state.paq.medida = Math.min(25, Math.round(state.paq.medida * 100) / 100);
      if (lblFix) lblFix.textContent = 'Bainha (0,5 mm)';
      if (subFix) subFix.textContent = 'último traço visível';
      if (lblNon) lblNon.textContent = 'Tambor (0,01 mm)';
      if (subRes) subRes.textContent = '± 0,01 mm (resolução)';
      if (nudges.length === 4) {
        nudges[0].setAttribute('data-paq-nudge', '-0.1'); nudges[0].textContent = '-0,1';
        nudges[1].setAttribute('data-paq-nudge', '-0.01'); nudges[1].textContent = '-0,01';
        nudges[2].setAttribute('data-paq-nudge', '0.01'); nudges[2].textContent = '+0,01';
        nudges[3].setAttribute('data-paq-nudge', '0.1'); nudges[3].textContent = '+0,1';
      }
    } else {
      if (slider) { slider.min = '0'; slider.max = '50'; slider.step = '0.05'; }
      state.paq.medida = Math.round(state.paq.medida * 20) / 20;
      if (lblFix) lblFix.textContent = 'Escala Fixa';
      if (subFix) subFix.textContent = 'antes do 0 do nônio';
      if (lblNon) lblNon.textContent = 'Nônio (Vernier)';
      if (subRes) subRes.textContent = '± 0,05 mm (resolução)';
      if (nudges.length === 4) {
        nudges[0].setAttribute('data-paq-nudge', '-0.5'); nudges[0].textContent = '-0,5';
        nudges[1].setAttribute('data-paq-nudge', '-0.05'); nudges[1].textContent = '-0,05';
        nudges[2].setAttribute('data-paq-nudge', '0.05'); nudges[2].textContent = '+0,05';
        nudges[3].setAttribute('data-paq-nudge', '0.5'); nudges[3].textContent = '+0,5';
      }
    }
    if (state.paq.mode === 'desafio') novaPecaDesafio();
    else drawInstrument();
  }

  function formatSciMeters(mm) {
    var m = mm / 1000;
    if (m === 0) return '0 m';
    var exp = Math.floor(Math.log10(Math.abs(m)));
    var mant = m / Math.pow(10, exp);
    var sup = String(exp).replace('-', '⁻')
      .replace(/0/g, '⁰').replace(/1/g, '¹').replace(/2/g, '²').replace(/3/g, '³')
      .replace(/4/g, '⁴').replace(/5/g, '⁵').replace(/6/g, '⁶').replace(/7/g, '⁷')
      .replace(/8/g, '⁸').replace(/9/g, '⁹');
    return fmt(mant, 3) + '×10' + sup + ' m';
  }

  function drawPiece(ctx, piece, x0, yTop, widthPx, heightPx) {
    if (widthPx < 2) return;
    ctx.save();
    if (piece === 'cilindro') {
      var grad = ctx.createLinearGradient(0, yTop, 0, yTop + heightPx);
      grad.addColorStop(0, '#92400E');
      grad.addColorStop(0.28, '#F59E0B');
      grad.addColorStop(0.55, '#FDE68A');
      grad.addColorStop(0.82, '#D97706');
      grad.addColorStop(1, '#78350F');
      ctx.fillStyle = grad;
      ctx.strokeStyle = '#78350F';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x0, yTop, widthPx, heightPx, 4);
      ctx.fill();
      ctx.stroke();
      // Linha de centro
      ctx.setLineDash([6, 4]);
      ctx.strokeStyle = 'rgba(120,53,15,0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x0, yTop + heightPx / 2);
      ctx.lineTo(x0 + widthPx, yTop + heightPx / 2);
      ctx.stroke();
      ctx.setLineDash([]);
    } else if (piece === 'porca') {
      var gradP = ctx.createLinearGradient(x0, yTop, x0 + widthPx, yTop + heightPx);
      gradP.addColorStop(0, '#64748B');
      gradP.addColorStop(0.45, '#CBD5E1');
      gradP.addColorStop(1, '#475569');
      ctx.fillStyle = gradP;
      ctx.strokeStyle = '#334155';
      ctx.lineWidth = 1.6;
      var cy = yTop + heightPx / 2;
      var r = Math.min(heightPx * 0.56, Math.max(widthPx * 0.5, 16));
      var ch = Math.min(10, widthPx * 0.16);
      ctx.beginPath();
      ctx.moveTo(x0 + ch, yTop);
      ctx.lineTo(x0 + widthPx - ch, yTop);
      ctx.lineTo(x0 + widthPx, yTop + heightPx * 0.25);
      ctx.lineTo(x0 + widthPx, yTop + heightPx * 0.75);
      ctx.lineTo(x0 + widthPx - ch, yTop + heightPx);
      ctx.lineTo(x0 + ch, yTop + heightPx);
      ctx.lineTo(x0, yTop + heightPx * 0.75);
      ctx.lineTo(x0, yTop + heightPx * 0.25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Roscas laterais sutis
      if (widthPx > 20) {
        ctx.fillStyle = 'rgba(15,23,42,0.16)';
        ctx.fillRect(x0 + widthPx * 0.22, yTop + 4, 2, heightPx - 8);
        ctx.fillRect(x0 + widthPx * 0.78, yTop + 4, 2, heightPx - 8);
      }
      if (widthPx > 46) {
        ctx.beginPath();
        ctx.arc(x0 + widthPx / 2, cy, Math.min(r * 0.34, widthPx * 0.22), 0, Math.PI * 2);
        ctx.fillStyle = '#F1F5F9';
        ctx.fill();
        ctx.strokeStyle = '#334155';
        ctx.stroke();
      }
    } else if (piece === 'eixo') {
      var gradE = ctx.createLinearGradient(0, yTop, 0, yTop + heightPx);
      gradE.addColorStop(0, '#003D50');
      gradE.addColorStop(0.32, '#0284C7');
      gradE.addColorStop(0.54, '#BAE6FD');
      gradE.addColorStop(1, '#00526B');
      ctx.fillStyle = gradE;
      ctx.strokeStyle = '#003D50';
      ctx.lineWidth = 1.6;
      var hMid = heightPx * 0.56;
      var yMid = yTop + (heightPx - hMid) / 2;
      ctx.fillRect(x0, yMid, widthPx, hMid);
      ctx.strokeRect(x0, yMid, widthPx, hMid);
      // Colarinho central
      if (widthPx > 22) {
        ctx.fillRect(x0 + widthPx * 0.2, yTop + 4, widthPx * 0.6, heightPx - 8);
        ctx.strokeRect(x0 + widthPx * 0.2, yTop + 4, widthPx * 0.6, heightPx - 8);
      }
    } else {
      // Bloco padrão de calibração
      var gradB = ctx.createLinearGradient(0, yTop, 0, yTop + heightPx);
      gradB.addColorStop(0, '#0F766E');
      gradB.addColorStop(0.5, '#2DD4BF');
      gradB.addColorStop(1, '#115E59');
      ctx.fillStyle = gradB;
      ctx.strokeStyle = '#134E4A';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.roundRect(x0, yTop, widthPx, heightPx, 3);
      ctx.fill();
      ctx.stroke();
      // Hachura diagonal suave
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(x0, yTop, widthPx, heightPx, 3);
      ctx.clip();
      ctx.strokeStyle = 'rgba(255,255,255,0.20)';
      ctx.lineWidth = 1.2;
      for (var d = -heightPx; d < widthPx + heightPx; d += 12) {
        ctx.beginPath();
        ctx.moveTo(x0 + d, yTop + heightPx);
        ctx.lineTo(x0 + d + heightPx * 0.8, yTop);
        ctx.stroke();
      }
      ctx.restore();
    }
    ctx.restore();
  }

  function drawLoupe(ctx, mm, inteiro, fracIdx, hideSpoiler) {
    var x0 = PAQ_GEO.x0;
    var barY = PAQ_GEO.barY;
    var barH = PAQ_GEO.barH;
    var sX = PAQ_GEO.scaleX;

    // Centro do ponto coincidente no instrumento
    var worldX = x0 + (mm + fracIdx * 0.95) * sX;
    var worldY = barY + barH;

    // Posição da lupa no topo direito (limpa e sem sobrepor o texto)
    var lx = 735;
    var ly = 96;
    var lr = 76;
    var zoom = 2.85;

    // Linha conectora fina até a região ampliada
    ctx.save();
    ctx.strokeStyle = 'rgba(0, 82, 107, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(Math.max(x0, Math.min(880, worldX)), worldY - 6);
    ctx.lineTo(lx - lr * 0.62, ly + lr * 0.62);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sombra suave da lupa
    ctx.shadowColor = 'rgba(15, 23, 42, 0.22)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Clipping circular da lente
    ctx.save();
    ctx.beginPath();
    ctx.arc(lx, ly, lr - 2, 0, Math.PI * 2);
    ctx.clip();

    // Fundo da régua ampliada
    ctx.fillStyle = '#E2E8F0';
    ctx.fillRect(lx - lr, ly - lr, lr * 2, lr);
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(lx - lr, ly, lr * 2, lr);

    // Linha de contato entre escala fixa e nônio
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(lx - lr, ly);
    ctx.lineTo(lx + lr, ly);
    ctx.stroke();

    // Traços ampliados da escala fixa (em torno do ponto coincidente)
    var centerMm = mm + fracIdx * 0.95;
    for (var m = Math.floor(centerMm - 6); m <= Math.ceil(centerMm + 6); m++) {
      if (m < 0 || m > 70) continue;
      var dx = (m - centerMm) * sX * zoom;
      if (Math.abs(dx) > lr + 10) continue;
      var isExact = (!hideSpoiler && m === inteiro + fracIdx);
      ctx.strokeStyle = isExact ? '#B91C1C' : '#0F172A';
      ctx.lineWidth = isExact ? 3.2 : (m % 10 === 0 ? 2.4 : (m % 5 === 0 ? 1.8 : 1.3));
      var th = (m % 10 === 0) ? 38 : (m % 5 === 0 ? 28 : 19);
      ctx.beginPath();
      ctx.moveTo(lx + dx, ly);
      ctx.lineTo(lx + dx, ly - th);
      ctx.stroke();
      if (m % 5 === 0) {
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 12px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(m), lx + dx, ly - th - 6);
      }
    }

    // Traços ampliados do nônio
    for (var i = 0; i <= 20; i++) {
      var nmPos = mm + i * 0.95;
      var dxn = (nmPos - centerMm) * sX * zoom;
      if (Math.abs(dxn) > lr + 10) continue;
      var coincide = (i === fracIdx);
      ctx.strokeStyle = (!hideSpoiler && coincide) ? '#B91C1C' : '#00526B';
      ctx.lineWidth = (!hideSpoiler && coincide) ? 3.2 : (i % 2 === 0 ? 2.2 : 1.4);
      var nth = (i % 2 === 0) ? 32 : 20;
      ctx.beginPath();
      ctx.moveTo(lx + dxn, ly);
      ctx.lineTo(lx + dxn, ly + nth);
      ctx.stroke();
      if (i % 2 === 0) {
        ctx.fillStyle = (!hideSpoiler && coincide) ? '#B91C1C' : '#00526B';
        ctx.font = '800 11.5px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(i / 2), lx + dxn, ly + nth + 14);
      }
    }

    // Reflexo sutil de vidro na lupa
    var gl = ctx.createRadialGradient(lx - 26, ly - 32, 6, lx, ly, lr);
    gl.addColorStop(0, 'rgba(255,255,255,0.42)');
    gl.addColorStop(0.55, 'rgba(255,255,255,0.03)');
    gl.addColorStop(1, 'rgba(0,82,107,0.10)');
    ctx.fillStyle = gl;
    ctx.fillRect(lx - lr, ly - lr, lr * 2, lr * 2);

    ctx.restore();

    // Aro metálico da lupa
    ctx.strokeStyle = '#00526B';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(lx, ly, lr, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#BAE6FD';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(lx, ly, lr - 4, 0, Math.PI * 2);
    ctx.stroke();

    // Etiqueta limpa acima/à esquerda da lupa (sem cobrir os números da escala fixa)
    var lblTxt = hideSpoiler ? 'LUPA 3× • Ache o traço coincidente' : 'LUPA 3× • Coincidência no ' + fmt(fracIdx * 0.05, 2) + ' mm';
    ctx.font = '800 10.5px -apple-system, sans-serif';
    var tw = ctx.measureText(lblTxt).width + 14;
    var bx = lx - lr - tw - 10, by = ly - 10;
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.strokeStyle = 'rgba(0,82,107,0.28)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.roundRect ? ctx.roundRect(bx, by - 11, tw, 20, 6) : ctx.rect(bx, by - 11, tw, 20); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B';
    ctx.textAlign = 'center';
    ctx.fillText(lblTxt, bx + tw / 2, by + 3);
    ctx.restore();
  }

  function drawPaq() {
    var sc = setupCanvas('canvas-m0-paq', PAQ_GEO.lw, PAQ_GEO.lh);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var mm = snapMm(state.paq.medida);
    var inteiro = Math.floor(mm + 1e-9);
    var fracIdx = Math.round((mm - inteiro) * 20); // 0..19
    if (fracIdx === 20) { inteiro += 1; fracIdx = 0; }
    var hideSpoiler = (state.paq.mode === 'desafio' && !state.paq.resolvido);

    var x0 = PAQ_GEO.x0;
    var barY = PAQ_GEO.barY;
    var barH = PAQ_GEO.barH;
    var sX = PAQ_GEO.scaleX;
    var nx = x0 + mm * sX;

    // Fundo de bancada técnica clara com papel milimetrado bem sutil
    ctx.fillStyle = '#F8FAFC';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(0, 82, 107, 0.055)';
    ctx.lineWidth = 1;
    for (var gx = 0; gx < w; gx += 24) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
    }
    for (var gy = 0; gy < h; gy += 24) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
    }

    // Cabeçalho superior esquerdo
    ctx.fillStyle = '#00526B';
    ctx.font = '800 15px -apple-system, BlinkMacSystemFont, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Paquímetro Universal (Aço Inox) — Resolução 0,05 mm', 26, 36);
    ctx.fillStyle = '#475569';
    ctx.font = '600 12.5px -apple-system, sans-serif';
    var subMsg = hideSpoiler
      ? 'Modo Desafio: use a lupa (e o nônio) para ler a medida exata da peça.'
      : 'Arraste o bico móvel (azul) direto na tela ou use os botões de ajuste fino abaixo.';
    ctx.fillText(subMsg, 26, 58);

    // Dica no modo desafio
    if (hideSpoiler && state.paq.hintShown) {
      ctx.fillStyle = '#FFFBEB';
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(26, 72, 430, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#92400E';
      ctx.font = '700 12px ui-monospace, monospace';
      ctx.fillText('Dica: o zero do nônio passou de ' + inteiro + ' mm. Veja qual traço alinha.', 40, 92);
    } else if (!hideSpoiler) {
      ctx.fillStyle = '#EBF5F8';
      ctx.strokeStyle = '#B8DCE6';
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.roundRect(26, 72, 456, 32, 8); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#00526B';
      ctx.font = '700 12px ui-monospace, monospace';
      ctx.fillText('Leitura = ' + inteiro + ' mm (fixa) + ' + fracIdx + ' × 0,05 = ' + fmt(mm, 2) + ' mm', 40, 92);
    }

    // Gradiente metálico da régua fixa
    var steelMain = ctx.createLinearGradient(0, barY, 0, barY + barH);
    steelMain.addColorStop(0, '#CBD5E1');
    steelMain.addColorStop(0.22, '#F1F5F9');
    steelMain.addColorStop(0.68, '#E2E8F0');
    steelMain.addColorStop(1, '#94A3B8');

    // Sombra sutil sob a régua
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.14)';
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 6;
    ctx.fillStyle = steelMain;
    ctx.fillRect(x0 - 28, barY, 825, barH);
    ctx.restore();

    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1.8;
    ctx.strokeRect(x0 - 28, barY, 825, barH);

    // Orelha superior fixa (medição interna)
    var jawGrad = ctx.createLinearGradient(x0 - 30, barY - 38, x0, barY);
    jawGrad.addColorStop(0, '#475569');
    jawGrad.addColorStop(1, '#94A3B8');
    ctx.fillStyle = jawGrad;
    ctx.beginPath();
    ctx.moveTo(x0, barY);
    ctx.lineTo(x0 - 24, barY);
    ctx.lineTo(x0 - 24, barY - 22);
    ctx.lineTo(x0 - 4, barY - 46);
    ctx.lineTo(x0, barY - 46);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Bico inferior fixo
    var bicoFixoGrad = ctx.createLinearGradient(x0 - 36, barY + barH, x0, barY + barH + 148);
    bicoFixoGrad.addColorStop(0, '#475569');
    bicoFixoGrad.addColorStop(0.45, '#64748B');
    bicoFixoGrad.addColorStop(1, '#334155');
    ctx.fillStyle = bicoFixoGrad;
    ctx.beginPath();
    ctx.moveTo(x0, barY + barH);
    ctx.lineTo(x0 - 34, barY + barH);
    ctx.lineTo(x0 - 34, barY + barH + 58);
    ctx.lineTo(x0 - 11, barY + barH + 150);
    ctx.lineTo(x0, barY + barH + 150);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Peça sendo medida entre os bicos
    drawPiece(ctx, state.paq.piece, x0 + 1, barY + barH + 62, Math.max(0, mm * sX - 2), 68);

    // Traços da escala principal fixa (0 a 70 mm)
    for (var m = 0; m <= 70; m++) {
      var xm = x0 + m * sX;
      if (xm > x0 + 786) break;
      var isCm = (m % 10 === 0);
      var isHalf = (m % 5 === 0);
      var th = isCm ? 26 : (isHalf ? 18 : 11);
      var isCoincMain = (!hideSpoiler && m === inteiro + fracIdx);
      ctx.strokeStyle = isCoincMain ? '#B91C1C' : '#0F172A';
      ctx.lineWidth = isCoincMain ? 2.8 : (isCm ? 1.9 : (isHalf ? 1.35 : 0.95));
      ctx.beginPath();
      ctx.moveTo(xm, barY + barH);
      ctx.lineTo(xm, barY + barH - th);
      ctx.stroke();
      if (isCm) {
        ctx.fillStyle = '#0F172A';
        ctx.font = '800 13px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(m / 10), xm, barY + 26);
      }
    }
    ctx.fillStyle = '#64748B';
    ctx.font = '700 10.5px ui-monospace, monospace';
    ctx.textAlign = 'right';
    ctx.fillText('cm (escala fixa)', x0 + 782, barY + 24);

    // Cursor móvel / Nônio (Vernier 20 divisões = 19 mm -> 0,95 mm/div)
    var carrW = Math.round(20 * 0.95 * sX + 42);
    ctx.save();
    ctx.shadowColor = 'rgba(0, 82, 107, 0.20)';
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    var carrGrad = ctx.createLinearGradient(0, barY + barH, 0, barY + barH + 54);
    carrGrad.addColorStop(0, '#EBF5F8');
    carrGrad.addColorStop(0.5, '#CFE7EF');
    carrGrad.addColorStop(1, '#9CC6D4');
    ctx.fillStyle = carrGrad;
    ctx.fillRect(nx - 10, barY + barH, carrW, 50);
    ctx.restore();
    ctx.strokeStyle = '#00526B';
    ctx.lineWidth = 2;
    ctx.strokeRect(nx - 10, barY + barH, carrW, 50);

    // Parafuso de trava superior no cursor
    ctx.fillStyle = '#00526B';
    ctx.fillRect(nx + 42, barY - 12, 16, 12);
    ctx.fillStyle = '#334155';
    ctx.beginPath(); ctx.roundRect(nx + 36, barY - 20, 28, 9, 3); ctx.fill();

    // Orelha superior móvel
    ctx.fillStyle = '#00526B';
    ctx.beginPath();
    ctx.moveTo(nx, barY);
    ctx.lineTo(nx + 24, barY);
    ctx.lineTo(nx + 24, barY - 22);
    ctx.lineTo(nx + 4, barY - 46);
    ctx.lineTo(nx, barY - 46);
    ctx.closePath();
    ctx.fill();

    // Bico inferior móvel (handle interativo de arraste)
    var bicoMovGrad = ctx.createLinearGradient(nx, barY + barH, nx + 34, barY + barH + 150);
    bicoMovGrad.addColorStop(0, '#00526B');
    bicoMovGrad.addColorStop(0.55, '#026A88');
    bicoMovGrad.addColorStop(1, '#003D50');
    ctx.fillStyle = bicoMovGrad;
    ctx.beginPath();
    ctx.moveTo(nx, barY + barH);
    ctx.lineTo(nx + 34, barY + barH);
    ctx.lineTo(nx + 34, barY + barH + 58);
    ctx.lineTo(nx + 11, barY + barH + 150);
    ctx.lineTo(nx, barY + barH + 150);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#002F3E';
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Ranhura de pega (grip) no bico móvel para indicar arraste
    ctx.strokeStyle = 'rgba(255,255,255,0.45)';
    ctx.lineWidth = 1.6;
    for (var gi = 0; gi < 3; gi++) {
      ctx.beginPath();
      ctx.moveTo(nx + 10 + gi * 6, barY + barH + 18);
      ctx.lineTo(nx + 10 + gi * 6, barY + barH + 40);
      ctx.stroke();
    }

    // Roda recartilhada de polegar (thumb roller)
    ctx.fillStyle = '#0F172A';
    ctx.beginPath(); ctx.roundRect(nx + carrW - 44, barY + barH + 50, 26, 12, 3); ctx.fill();
    ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1;
    for (var tr = 0; tr < 6; tr++) {
      ctx.beginPath(); ctx.moveTo(nx + carrW - 41 + tr * 4, barY + barH + 51); ctx.lineTo(nx + carrW - 41 + tr * 4, barY + barH + 61); ctx.stroke();
    }

    // Traços do nônio (0..10 em passos de 0,5)
    for (var i = 0; i <= 20; i++) {
      var xi = nx + i * (sX * 0.95);
      var coincide = (i === fracIdx);
      var showRed = (!hideSpoiler && coincide);
      ctx.strokeStyle = showRed ? '#B91C1C' : '#00526B';
      ctx.lineWidth = showRed ? 2.8 : (i % 2 === 0 ? 1.5 : 1.0);
      var nth = (i % 2 === 0) ? 20 : 12;
      ctx.beginPath();
      ctx.moveTo(xi, barY + barH);
      ctx.lineTo(xi, barY + barH + nth);
      ctx.stroke();
      if (showRed) {
        ctx.beginPath();
        ctx.moveTo(xi, barY + barH - 30);
        ctx.lineTo(xi, barY + barH + 26);
        ctx.stroke();
      }
      if (i % 2 === 0) {
        ctx.fillStyle = showRed ? '#B91C1C' : '#00526B';
        ctx.font = '800 10px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.fillText(String(i / 2), xi, barY + barH + 34);
      }
    }

    // Cota da peça medida abaixo dos bicos
    if (mm > 1.5) {
      var yCota = barY + barH + 170;
      ctx.strokeStyle = hideSpoiler ? '#64748B' : '#B45309';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x0, yCota); ctx.lineTo(nx, yCota);
      ctx.moveTo(x0, yCota - 7); ctx.lineTo(x0, yCota + 7);
      ctx.moveTo(nx, yCota - 7); ctx.lineTo(nx, yCota + 7);
      ctx.stroke();
      ctx.fillStyle = hideSpoiler ? '#475569' : '#B45309';
      ctx.font = '800 13px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText(hideSpoiler ? '? mm' : fmt(mm, 2) + ' mm', (x0 + nx) / 2, yCota + 20);
    }

    // Lupa óptica integrada
    if (state.paq.lupa) {
      drawLoupe(ctx, mm, inteiro, fracIdx, hideSpoiler);
    }

    // Atualiza KPIs
    var elFix = byId('tel-paq-fix');
    var elNon = byId('tel-paq-non');
    var elDiv = byId('tel-paq-div');
    var elTot = byId('tel-paq-tot');
    var elSi  = byId('tel-paq-si');
    if (hideSpoiler) {
      if (elFix) elFix.textContent = state.paq.hintShown ? inteiro + ' mm' : '? mm';
      if (elNon) elNon.textContent = '? mm';
      if (elDiv) elDiv.textContent = 'procure o traço alinhado';
      if (elTot) elTot.textContent = '? mm';
      if (elSi)  elSi.textContent  = '—';
    } else {
      if (elFix) elFix.textContent = inteiro + ' mm';
      if (elNon) elNon.textContent = fmt(fracIdx * 0.05, 2) + ' mm';
      if (elDiv) elDiv.textContent = fracIdx + 'ª divisão × 0,05';
      if (elTot) elTot.textContent = fmt(mm, 2) + ' mm';
      if (elSi)  elSi.textContent  = formatSciMeters(mm);
    }

    var slider = byId('paq-med');
    if (slider) slider.value = String(mm);
    wm(ctx, w, h);
  }

  function setPaqMode(mode) {
    state.paq.mode = mode;
    document.querySelectorAll('[data-paq-mode]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-paq-mode') === mode);
    });
    var chBox = byId('paq-challenge-box');
    var slBar = byId('paq-slider-bar');
    if (mode === 'desafio') {
      if (chBox) chBox.style.display = 'flex';
      if (slBar) slBar.style.display = 'none';
      novaPecaDesafio();
    } else {
      if (chBox) chBox.style.display = 'none';
      if (slBar) slBar.style.display = 'grid';
      state.paq.resolvido = false;
      state.paq.hintShown = false;
      drawInstrument();
    }
  }

  function novaPecaDesafio() {
    var pecas = ['cilindro', 'porca', 'bloco', 'eixo'];
    state.paq.piece = pecas[Math.floor(Math.random() * pecas.length)];
    document.querySelectorAll('[data-paq-piece]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-paq-piece') === state.paq.piece);
    });
    if (state.paq.instrument === 'micrometro') {
      var pMic = 150 + Math.floor(Math.random() * 2150); // 1,50 a 23,00 mm
      state.paq.target = snapMm(pMic * 0.01);
    } else {
      var passos = 81 + Math.floor(Math.random() * 838); // 4,05 a 45,95 mm
      state.paq.target = snapMm(passos * 0.05);
    }
    state.paq.medida = state.paq.target;
    state.paq.resolvido = false;
    state.paq.hintShown = false;
    var ans = byId('paq-ans');
    var fb  = byId('paq-feedback');
    if (ans) { ans.value = ''; ans.focus(); }
    if (fb)  fb.style.display = 'none';
    drawInstrument();
  }

  function verificarDesafioPaq() {
    var ans = byId('paq-ans');
    var fb  = byId('paq-feedback');
    if (!ans || !fb) return;
    var raw = String(ans.value || '').trim().replace(',', '.').replace(/mm/gi, '');
    var val = parseFloat(raw);
    var isMic = (state.paq.instrument === 'micrometro');
    if (!isFinite(val)) {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = isMic
        ? 'Digite um número válido em milímetros (ex.: 12,37).'
        : 'Digite um número válido em milímetros (ex.: 17,35).';
      fb.style.display = 'block';
      return;
    }
    var diff = Math.abs(val - state.paq.target);
    var tol = isMic ? 0.006 : 0.026;
    state.paq.tentativas += 1;
    if (diff < tol) {
      state.paq.acertos += 1;
      state.paq.resolvido = true;
      fb.className = 'lab-feedback ok';
      if (isMic) {
        var half = Math.floor(Math.round(state.paq.target * 100) / 50) * 0.5;
        var dr = Math.round((state.paq.target - half) * 100);
        fb.textContent = 'Exato! A medida é ' + fmt(state.paq.target, 2) + ' mm (bainha ' + fmt(half, 1) + ' mm + tambor ' + fmt(dr * 0.01, 2) + ' mm).';
      } else {
        fb.textContent = 'Exato! A medida é ' + fmt(state.paq.target, 2) + ' mm (escala fixa ' + Math.floor(state.paq.target) + ' mm + nônio ' + fmt(state.paq.target - Math.floor(state.paq.target), 2) + ' mm).';
      }
    } else if (diff <= (isMic ? 0.05 : 0.12)) {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = 'Muito perto! Erro de ' + fmt(diff, 2) + ' mm. Confira na lupa 3× o traço exatamente alinhado.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = isMic
        ? 'Ainda não. Você leu ' + fmt(val, 2) + ' mm. Confira se apareceu o traço de 0,5 mm na parte de baixo da bainha!'
        : 'Ainda não. Você leu ' + fmt(val, 2) + ' mm. Dica: observe primeiro quantos mm inteiros estão à esquerda do zero do nônio.';
    }
    fb.style.display = 'block';
    var sc = byId('paq-score');
    if (sc) sc.textContent = 'Acertos: ' + state.paq.acertos + ' / ' + state.paq.tentativas;
    drawInstrument();
  }

  function bindPaqDrag() {
    var c = byId('canvas-m0-paq');
    if (!c) return;
    c.classList.add('lab-drag-x');
    var touchStartX = null;
    var touchDragged = false;
    function getLogicalX(ev) {
      var rect = c.getBoundingClientRect();
      var clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
      return ((clientX - rect.left) / rect.width) * PAQ_GEO.lw;
    }
    function start(ev) {
      if (state.paq.mode === 'desafio') return;
      if (ev.isPrimary === false) { end(); return; }
      var isTouch = ev.pointerType === 'touch';
      var lx = getLogicalX(ev);
      touchStartX = isTouch ? ev.clientX : null;
      touchDragged = !isTouch;
      if (state.paq.instrument === 'micrometro') {
        var drumX = 365 + state.paq.medida * 7.2;
        state.paq.dragging = true;
        state.paq.dragOffsetPx = (lx >= drumX && lx <= drumX + 160) ? (lx - drumX) : 0;
        if (state.paq.dragOffsetPx === 0 && !isTouch) {
          state.paq.medida = snapMm((lx - 365) / 7.2);
          drawInstrument();
        }
        c.classList.add('dragging');
        return;
      }
      var nx = PAQ_GEO.x0 + state.paq.medida * PAQ_GEO.scaleX;
      if (lx >= nx - 28 && lx <= nx + 240) {
        state.paq.dragging = true;
        state.paq.dragOffsetPx = lx - nx;
        c.classList.add('dragging');
      } else {
        state.paq.dragging = true;
        state.paq.dragOffsetPx = 0;
        if (!isTouch) {
          state.paq.medida = snapMm((lx - PAQ_GEO.x0) / PAQ_GEO.scaleX);
          drawInstrument();
        }
        c.classList.add('dragging');
      }
    }
    function move(ev) {
      if (!state.paq.dragging) return;
      if (ev.isPrimary === false) { end(); return; }
      if (ev.pointerType === 'touch' && touchStartX !== null && !touchDragged) {
        if (Math.abs(ev.clientX - touchStartX) < 6) return;
        touchDragged = true;
      }
      if (ev.cancelable) ev.preventDefault();
      var lx = getLogicalX(ev) - state.paq.dragOffsetPx;
      if (state.paq.instrument === 'micrometro') {
        state.paq.medida = snapMm((lx - 365) / 7.2);
      } else {
        state.paq.medida = snapMm((lx - PAQ_GEO.x0) / PAQ_GEO.scaleX);
      }
      drawInstrument();
    }
    function end() {
      if (!state.paq.dragging) return;
      state.paq.dragging = false;
      touchStartX = null;
      touchDragged = false;
      c.classList.remove('dragging');
    }
    c.addEventListener('pointerdown', start);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', end);
    window.addEventListener('pointercancel', end);
  }

  /* -----------------------------------------------------------------------
     ANIMAÇÕES INTERATIVAS DE CONCEITO & SÍNTESE (M0)
     ----------------------------------------------------------------------- */
  function initConceitoAnimations() {
    var steps = {
      ciclo: 0,
      prefixo: 0,
      og: 0,
      cubo: 0
    };

    function applyStepGroup(figKey, activeIdx, mode) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + figKey + '"]');
      if (!fig) return;
      fig.querySelectorAll('.svg-step').forEach(function (el) {
        var st = parseInt(el.getAttribute('data-step'), 10);
        if (mode === 'cumulativo') {
          el.classList.toggle('on', st <= activeIdx);
          el.classList.toggle('dim', st > activeIdx);
        } else {
          el.classList.toggle('on', st === activeIdx);
          el.classList.toggle('dim', st !== activeIdx);
        }
      });
    }

    function stepCiclo() {
      steps.ciclo = (steps.ciclo + 1) % 3;
      applyStepGroup('m0-ciclo', steps.ciclo, 'cumulativo');
      var ind = byId('ind-m0-ciclo');
      if (ind) ind.textContent = (steps.ciclo + 1) + '/3';
    }

    function stepPrefixo() {
      var labels = ['Ex: GHz / MPa', 'Ex: kN / cm', 'Ex: mm / μm'];
      steps.prefixo = (steps.prefixo + 1) % 3;
      applyStepGroup('m0-prefixo', steps.prefixo, 'unico');
      var ind = byId('ind-m0-prefixo');
      if (ind) ind.textContent = labels[steps.prefixo];
    }

    function stepOg() {
      var estados = [
        { a: '1,8', tx: 0,   cor: '#00526B', txt: 'a = 1,8 → 10ⁿ' },
        { a: '3,16', tx: 78, cor: '#B91C1C', txt: 'a = 3,16 (corte √10)' },
        { a: '6,4', tx: 156, cor: '#D97706', txt: 'a = 6,4 → 10ⁿ⁺¹' }
      ];
      steps.og = (steps.og + 1) % estados.length;
      var st = estados[steps.og];
      var grp = byId('m0-og-marker');
      var lbl = byId('m0-og-label');
      var ind = byId('ind-m0-og');
      if (grp) {
        grp.style.transform = 'translateX(' + st.tx + 'px)';
        var dot = grp.querySelector('circle');
        if (dot) dot.setAttribute('fill', st.cor);
      }
      if (lbl) { lbl.textContent = 'a = ' + st.a; lbl.setAttribute('fill', st.cor); }
      if (ind) ind.textContent = st.txt;
    }

    function stepCubo() {
      var labels = ['1D', '2D', '3D'];
      steps.cubo = (steps.cubo + 1) % 3;
      applyStepGroup('m0-cubo', steps.cubo, 'cumulativo');
      var ind = byId('ind-m0-cubo');
      if (ind) ind.textContent = labels[steps.cubo];
    }

    function stepAlvo() {
      function populate(groupId, cx, cy, espalh, seedOffset) {
        var g = byId(groupId);
        if (!g) return;
        g.innerHTML = '';
        for (var i = 0; i < 5; i++) {
          var ang = Math.random() * Math.PI * 2;
          var rad = Math.random() * espalh;
          var x = (cx + Math.cos(ang) * rad).toFixed(1);
          var y = (cy + Math.sin(ang) * rad).toFixed(1);
          var c = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
          c.setAttribute('cx', x);
          c.setAttribute('cy', y);
          c.setAttribute('r', '4');
          c.setAttribute('fill', '#D97706');
          c.setAttribute('stroke', '#FFFFFF');
          c.setAttribute('stroke-width', '1');
          c.setAttribute('class', 'svg-dot-pop');
          c.style.animationDelay = (i * 0.08 + seedOffset) + 's';
          g.appendChild(c);
        }
      }
      populate('m0-alvo-l', 96, 76, 10, 0);
      populate('m0-alvo-r', 288, 56, 10, 0.12);
    }

    var handlers = {
      'm0-ciclo': stepCiclo,
      'm0-prefixo': stepPrefixo,
      'm0-og': stepOg,
      'm0-cubo': stepCubo,
      'm0-alvo': stepAlvo
    };

    Object.keys(handlers).forEach(function (key) {
      var fig = document.querySelector('.conceito-ilustra[data-anim="' + key + '"]');
      var btn = document.querySelector('[data-anim-step="' + key + '"]');
      if (btn) btn.addEventListener('click', function (ev) { ev.stopPropagation(); handlers[key](); });
      if (fig) fig.addEventListener('click', function () { handlers[key](); });
    });

    // Estado inicial limpo (mostra apenas o passo 0 destacado)
    applyStepGroup('m0-ciclo', 0, 'cumulativo');
    applyStepGroup('m0-prefixo', 0, 'unico');
    applyStepGroup('m0-cubo', 0, 'cumulativo');
  }

  /* -----------------------------------------------------------------------
     2. ORDEM DE GRANDEZA — ESCALAS LINEAR E LOGARÍTMICA (ARRASTE + DESAFIO)
     ----------------------------------------------------------------------- */
  var OG_GEO = { lw: 960, lh: 420, padX: 72, barW: 816, linY: 138, logY: 274 };
  var OG_CHALLENGES = [
    { coef: 6.37, exp: 6, ctx: 'Raio médio da Terra (m)' },
    { coef: 2.8,  exp: 4, ctx: 'Débito cardíaco diário (L)' },
    { coef: 3.84, exp: 5, ctx: 'Distância média Terra–Lua (km)' },
    { coef: 1.5,  exp: 11, ctx: 'Distância Terra–Sol (m)' },
    { coef: 5.98, exp: 24, ctx: 'Massa da Terra (kg)' },
    { coef: 1.67, exp: -27, ctx: 'Massa do átomo de hidrogênio (kg)' },
    { coef: 9.46, exp: 15, ctx: 'Valor de 1 ano-luz (m)' },
    { coef: 2.1,  exp: 8, ctx: 'Distância média em rodovia (mm)' },
    { coef: 4.5,  exp: -4, ctx: 'Espessura de folha de aço (m)' },
    { coef: 3.15, exp: 9, ctx: 'Segundos em 1 século (s)' },
    { coef: 6.4,  exp: 2, ctx: 'Carga de 8 pessoas (kg)' },
    { coef: 1.07, exp: 5, ctx: 'Velocidade orbital da Terra (km/h)' }
  ];

  function drawOg() {
    var sc = setupCanvas('canvas-m0-og', OG_GEO.lw, OG_GEO.lh);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.og;
    var c = Math.max(1, Math.min(9.99, s.coef));
    var e = s.exp;
    var corte = Math.sqrt(10);
    var sobe = c >= corte;
    var ogExp = sobe ? e + 1 : e;
    var isDes = (s.mode === 'desafio' && !s.resolvido);

    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#F8FAFC'); bg.addColorStop(1, '#EEF5F8');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    // Cabeçalho
    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Ordem de Grandeza — Por que o corte é √10 ≈ 3,16 e não 5?', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(isDes ? 'Modo Desafio: determine o expoente k de 10ᵏ para o número indicado.' : 'Arraste o marcador diretamente em qualquer uma das duas réguas para comparar.', 28, 56);

    var padX = OG_GEO.padX, barW = OG_GEO.barW, linY = OG_GEO.linY, logY = OG_GEO.logY;
    var xLin = padX + ((c - 1) / 9) * barW;
    var xLog = padX + Math.log10(c) * barW;
    var xCorteLin = padX + ((corte - 1) / 9) * barW;
    var xCorteLog = padX + Math.log10(corte) * barW;

    // --- RÉGUA SUPERIOR: ESCALA LINEAR (1 a 10) ---
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.roundRect(padX - 24, linY - 50, barW + 48, 96, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#64748B'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('ESCALA LINEAR (1 → 10)  •  meio aritmético = 5,5', padX - 8, linY - 30);

    ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(padX, linY); ctx.lineTo(padX + barW, linY); ctx.stroke();

    // Meio aritmético (5,5)
    var xMeioArit = padX + ((5.5 - 1) / 9) * barW;
    ctx.setLineDash([4, 3]); ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(xMeioArit, linY - 18); ctx.lineTo(xMeioArit, linY + 22); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = '#64748B'; ctx.font = '700 10px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('5,5 (aritm.)', xMeioArit, linY + 34);

    for (var k = 1; k <= 10; k++) {
      var xk = padX + ((k - 1) / 9) * barW;
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(xk, linY - 8); ctx.lineTo(xk, linY + 8); ctx.stroke();
      ctx.fillStyle = '#334155'; ctx.font = '700 11px ui-monospace, monospace';
      ctx.fillText(String(k), xk, linY + 22);
    }

    // Faixa conectora entre o ponto linear e o ponto log
    ctx.save();
    ctx.strokeStyle = isDes ? 'rgba(100,116,139,0.4)' : (sobe ? 'rgba(217,119,6,0.45)' : 'rgba(0,82,107,0.45)');
    ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
    ctx.beginPath(); ctx.moveTo(xLin, linY + 12); ctx.lineTo(xLog, logY - 16); ctx.stroke();
    ctx.restore();

    // --- RÉGUA INFERIOR: ESCALA LOGARÍTMICA ---
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#B8DCE6'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(padX - 24, logY - 54, barW + 48, 128, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('ESCALA LOGARÍTMICA (log₁₀ a)  •  meio geométrico exato = √10 ≈ 3,16', padX - 8, logY - 34);

    if (!isDes) {
      ctx.fillStyle = 'rgba(0, 82, 107, 0.14)';
      ctx.beginPath(); ctx.roundRect(padX, logY - 22, xCorteLog - padX, 44, [6, 0, 0, 6]); ctx.fill();
      ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
      ctx.beginPath(); ctx.roundRect(xCorteLog, logY - 22, padX + barW - xCorteLog, 44, [0, 6, 6, 0]); ctx.fill();
    } else {
      ctx.fillStyle = 'rgba(100, 116, 139, 0.08)';
      ctx.beginPath(); ctx.roundRect(padX, logY - 22, barW, 44, 6); ctx.fill();
    }

    ctx.strokeStyle = '#334155'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(padX, logY); ctx.lineTo(padX + barW, logY); ctx.stroke();

    for (var j = 1; j <= 10; j++) {
      var xj = padX + Math.log10(j) * barW;
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = (j === 1 || j === 10) ? 2.6 : 1.6;
      ctx.beginPath(); ctx.moveTo(xj, logY - 10); ctx.lineTo(xj, logY + 10); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = '700 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText(j + '×' + pot10Txt(e), xj, logY + 34);
    }

    // Linha de corte √10
    if (!isDes || s.hintShown) {
      ctx.save();
      ctx.setLineDash([5, 3]); ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(xCorteLin, linY - 16); ctx.lineTo(xCorteLin, linY + 16); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(xCorteLog, logY - 28); ctx.lineTo(xCorteLog, logY + 26); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = '#B91C1C'; ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('√10 ≈ 3,16', xCorteLog, logY + 58);
    }

    if (!isDes) {
      ctx.fillStyle = '#00526B'; ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('← Mantém ' + pot10Txt(e) + ' (mais perto de 1×' + pot10Txt(e) + ')', (padX + xCorteLog) / 2, logY + 58);
      ctx.fillStyle = '#B45309';
      ctx.fillText('Arredonda p/ ' + pot10Txt(e + 1) + ' (mais perto de 10×' + pot10Txt(e) + ') →', (xCorteLog + padX + barW) / 2, logY + 58);
    }

    // Marcadores arrastáveis
    var corM = isDes ? '#475569' : (sobe ? '#D97706' : '#00526B');
    [ { x: xLin, y: linY }, { x: xLog, y: logY } ].forEach(function (pt) {
      ctx.beginPath(); ctx.arc(pt.x, pt.y, 12, 0, Math.PI * 2);
      ctx.fillStyle = corM; ctx.fill();
      ctx.lineWidth = 3; ctx.strokeStyle = '#FFFFFF'; ctx.stroke();
    });
    ctx.fillStyle = corM; ctx.font = '800 12.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText(fmt(c, 2), xLin, linY - 18);
    ctx.fillText(fmt(c, 2) + ' × ' + pot10Txt(e), xLog, logY - 18);

    // Banner inferior
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = isDes ? '#FDE68A' : corM; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(padX - 24, 362, barW + 48, 38, 10); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'center'; ctx.font = '800 13.5px ui-monospace, monospace';
    ctx.fillStyle = isDes ? '#92400E' : corM;
    ctx.fillText(
      isDes
        ? ('Grandeza: ' + s.ctx + '  •  N = ' + fmt(c, 2) + ' × ' + pot10Txt(e) + '  •  OG = 10ᵏ (k = ?)')
        : (s.ctx + '  •  N = ' + fmt(c, 2) + ' × ' + pot10Txt(e) + '   →   OG = ' + pot10Txt(ogExp) + (sobe ? '  (sobe: mantissa ≥ 3,16)' : '  (mantém: mantissa < 3,16)')),
      w / 2, 386
    );

    // Atualiza KPIs
    byId('val-og-coef').textContent = fmt(c, 2);
    byId('val-og-exp').textContent = String(e);
    byId('og-coef').value = String(c);
    byId('og-exp').value = String(e);
    byId('tel-og-num').innerHTML = fmt(c, 2) + '×' + pot10Html(e);
    byId('tel-og-ctx').textContent = s.ctx;
    byId('tel-og-base').innerHTML = pot10Html(e);
    byId('tel-og-regra').textContent = isDes ? (s.hintShown ? (fmt(c, 2) + (sobe ? ' ≥ 3,16' : ' < 3,16')) : 'Compare c/ 3,16') : (fmt(c, 2) + (sobe ? ' ≥ 3,16' : ' < 3,16'));
    byId('tel-og-res').innerHTML = isDes ? '10<sup>?</sup>' : pot10Html(ogExp);
    byId('tel-og-acao').textContent = isDes ? 'responda abaixo' : (sobe ? 'sobe 1 potência' : 'mantém expoente');
    wm(ctx, w, h);
  }

  function bindOgDrag() {
    var canvas = byId('canvas-m0-og');
    if (!canvas) return;
    canvas.classList.add('lab-drag-x');
    function getPos(ev) {
      var r = canvas.getBoundingClientRect();
      var pt = ev.touches ? ev.touches[0] : ev;
      return { x: (pt.clientX - r.left) * (OG_GEO.lw / r.width), y: (pt.clientY - r.top) * (OG_GEO.lh / r.height) };
    }
    function applyAt(p) {
      var frac = Math.max(0, Math.min(1, (p.x - OG_GEO.padX) / OG_GEO.barW));
      var val = (p.y < 210) ? (1 + frac * 9) : Math.pow(10, frac);
      state.og.coef = Math.round(Math.max(1, Math.min(9.95, val)) * 20) / 20;
      state.og.ctx = 'Valor personalizado';
      drawOg();
    }
    var touchStart = null;
    var touchDragged = false;
    canvas.addEventListener('pointerdown', function (ev) {
      if (state.og.mode === 'desafio' && !state.og.resolvido) return;
      if (ev.isPrimary === false) { state.og.dragging = false; touchStart = null; return; }
      state.og.dragging = true;
      touchDragged = false;
      if (ev.pointerType === 'touch') {
        touchStart = getPos(ev);
        return;
      }
      touchStart = null;
      canvas.setPointerCapture && canvas.setPointerCapture(ev.pointerId);
      applyAt(getPos(ev));
    });
    canvas.addEventListener('pointermove', function (ev) {
      if (!state.og.dragging) return;
      if (ev.isPrimary === false) { state.og.dragging = false; touchStart = null; return; }
      var p = getPos(ev);
      if (ev.pointerType === 'touch' && touchStart && !touchDragged) {
        if (Math.abs(p.x - touchStart.x) < 6) return;
        touchDragged = true;
      }
      applyAt(p);
    });
    canvas.addEventListener('pointerup', function (ev) {
      if (state.og.dragging && ev.pointerType === 'touch' && touchStart && !touchDragged) {
        applyAt(touchStart);
      }
      state.og.dragging = false;
      touchStart = null;
      touchDragged = false;
    });
    canvas.addEventListener('pointercancel', function () {
      state.og.dragging = false;
      touchStart = null;
      touchDragged = false;
    });
  }

  function setOgMode(mode) {
    state.og.mode = mode;
    document.querySelectorAll('[data-og-mode]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-og-mode') === mode); });
    byId('og-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    byId('og-slider-bar').style.display = mode === 'desafio' ? 'none' : 'flex';
    if (mode === 'desafio') novoDesafioOg();
    else { state.og.resolvido = false; drawOg(); }
  }

  function novoDesafioOg() {
    var item = OG_CHALLENGES[Math.floor(Math.random() * OG_CHALLENGES.length)];
    state.og.coef = item.coef;
    state.og.exp = item.exp;
    state.og.ctx = item.ctx;
    state.og.hintShown = false;
    state.og.resolvido = false;
    byId('og-ans').value = '';
    byId('og-feedback').style.display = 'none';
    byId('og-chal-enunciado').innerHTML = item.ctx + ': ' + fmt(item.coef, 2) + ' × ' + pot10Html(item.exp) + '. Informe o expoente <em>k</em> da OG.';
    drawOg();
  }

  function verificarDesafioOg() {
    var raw = String(byId('og-ans').value || '').trim().replace(/\s+/g, '');
    var kUser = parseInt(raw, 10);
    var fb = byId('og-feedback');
    if (isNaN(kUser)) {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false); fb.textContent = 'Digite um número inteiro para o expoente k (ex.: 7 ou -27).'; fb.style.display = 'block';
      return;
    }
    var esperado = state.og.coef >= Math.sqrt(10) ? state.og.exp + 1 : state.og.exp;
    state.og.tentativas++;
    if (kUser === esperado) {
      state.og.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "og", true);
      state.og.resolvido = true;
      fb.className = 'lab-feedback ok';
      fb.innerHTML = 'Correto! ' + fmt(state.og.coef, 2) + (state.og.coef >= Math.sqrt(10) ? ' ≥ 3,16 → sobe para ' : ' < 3,16 → mantém ') + pot10Html(esperado) + '.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = 'Ainda não. Compare a mantissa ' + fmt(state.og.coef, 2) + ' com √10 ≈ 3,16 e tente novamente!';
    }
    fb.style.display = 'block';
    byId('og-score').textContent = 'Acertos: ' + state.og.acertos + ' / ' + state.og.tentativas;
    drawOg();
  }

  /* -----------------------------------------------------------------------
     3. CUBO DE CONVERSÃO (3D VOLUME ↔ L ↔ cm³  |  2D ÁREA ↔ cm² ↔ mm²)
     ----------------------------------------------------------------------- */
  var CUB_CHALLENGES = [
    { dim: '3d', L: 1.0, ask: 'L', mult: 1000, txt: 'Quantos litros cabem em um cubo cheio de 1,0 m de aresta?' },
    { dim: '3d', L: 0.5, ask: 'L', mult: 1000, txt: 'Um reservatório cúbico tem 0,5 m de aresta. Qual seu volume em litros?' },
    { dim: '3d', L: 2.0, ask: 'L', mult: 1000, txt: 'Converta o volume de um cubo de 2,0 m de aresta para litros.' },
    { dim: '3d', L: 0.1, ask: 'cm³', mult: 1e6, txt: 'Um cubo de 10 cm (0,1 m) de aresta equivale a quantos cm³?' },
    { dim: '2d', L: 1.0, ask: 'cm²', mult: 1e4, txt: 'Uma placa quadrada de 1,0 m de lado possui qual área em cm²?' },
    { dim: '2d', L: 2.0, ask: 'cm²', mult: 1e4, txt: 'Uma laje quadrada de 2,0 m de lado possui qual área em cm²?' }
  ];

  function drawCubo() {
    var sc = setupCanvas('canvas-m0-cub', 960, 420);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.cub;
    var L = s.aresta;
    var fill = s.fill / 100;
    var cm = L * 100;
    var isDes = (s.mode === 'desafio' && !s.resolvido);

    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#F8FAFC'); bg.addColorStop(1, '#EEF5F8');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(s.dim === '3d' ? 'Conversão Cúbica (3D) — Cada aresta multiplica por 10² → Volume por 10⁶!' : 'Conversão Quadrática (2D) — Cada lado multiplica por 10² → Área por 10⁴!', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(s.dim === '3d' ? '1 m³ = 1.000 dm³ (litros) = 1.000.000 cm³  •  Ajuste o nível para ver o preenchimento.' : '1 m² = 100 dm² = 10.000 cm² = 1.000.000 mm²  •  Grade 10 × 10 = 100 subdivisões.', 28, 56);

    if (s.dim === '3d') {
      // Cubo isométrico grande com grade 10×10 nas 3 faces visíveis + cubinho 3D unitário
      var sz = 104 + Math.min(2, L) * 44;
      var ox = 128 + (192 - sz) * 0.35;
      var oy = 160 + (192 - sz) * 0.45;
      var dx = sz * 0.40, dy = -sz * 0.28;

      function iso(u, v, w) {
        return {
          x: ox + u * sz + w * dx,
          y: oy + (1 - v) * sz + w * dy
        };
      }

      // Face traseira suave (profundidade)
      ctx.fillStyle = 'rgba(0, 82, 107, 0.04)';
      ctx.strokeStyle = 'rgba(0, 82, 107, 0.24)'; ctx.lineWidth = 1.1;
      ctx.fillRect(ox + dx, oy + dy, sz, sz);
      ctx.strokeRect(ox + dx, oy + dy, sz, sz);

      // Arestas internas traseiras (pontilhadas)
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(0, 82, 107, 0.22)'; ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ox, oy + sz); ctx.lineTo(ox + dx, oy + sz + dy);
      ctx.stroke();
      ctx.restore();

      // Líquido interno proporcional a fill
      if (fill > 0) {
        var fh = sz * fill;
        var fyTop = oy + sz - fh;
        // Frente do líquido
        ctx.fillStyle = 'rgba(2, 132, 199, 0.34)';
        ctx.fillRect(ox, fyTop, sz, fh);
        // Lateral direita do líquido
        ctx.fillStyle = 'rgba(3, 105, 161, 0.44)';
        ctx.beginPath();
        ctx.moveTo(ox + sz, fyTop); ctx.lineTo(ox + sz + dx, fyTop + dy);
        ctx.lineTo(ox + sz + dx, oy + sz + dy); ctx.lineTo(ox + sz, oy + sz);
        ctx.closePath(); ctx.fill();
        // Topo do líquido
        ctx.fillStyle = 'rgba(56, 189, 248, 0.48)';
        ctx.beginPath();
        ctx.moveTo(ox, fyTop); ctx.lineTo(ox + dx, fyTop + dy);
        ctx.lineTo(ox + sz + dx, fyTop + dy); ctx.lineTo(ox + sz, fyTop);
        ctx.closePath(); ctx.fill();
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.85)'; ctx.lineWidth = 1.4; ctx.stroke();
      }

      // Grade 10×10 nas 3 faces visíveis (frontal, superior e lateral direita)
      ctx.strokeStyle = 'rgba(0, 82, 107, 0.20)';
      ctx.lineWidth = 0.8;
      for (var g = 1; g < 10; g++) {
        var t = g / 10;
        var p1, p2;
        // Face frontal (w = 0)
        p1 = iso(t, 0, 0); p2 = iso(t, 1, 0);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        p1 = iso(0, t, 0); p2 = iso(1, t, 0);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        // Face superior (v = 1)
        p1 = iso(t, 1, 0); p2 = iso(t, 1, 1);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        p1 = iso(0, 1, t); p2 = iso(1, 1, t);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        // Face lateral direita (u = 1)
        p1 = iso(1, 0, t); p2 = iso(1, 1, t);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
        p1 = iso(1, t, 0); p2 = iso(1, t, 1);
        ctx.beginPath(); ctx.moveTo(p1.x, p1.y); ctx.lineTo(p2.x, p2.y); ctx.stroke();
      }

      // Cubinho 3D unitário destacado (1/1.000 do cubo total) no canto frontal-superior-direito
      // (todas as 3 faces visíveis ficam no exterior do cubo, sem ocultação pelo líquido)
      var c0 = iso(0.9, 0.9, 0.0);
      var c1 = iso(1.0, 0.9, 0.0);
      var c2 = iso(1.0, 1.0, 0.0);
      var c3 = iso(0.9, 1.0, 0.0);
      var c4 = iso(0.9, 1.0, 0.1);
      var c5 = iso(1.0, 1.0, 0.1);
      var c6 = iso(1.0, 0.9, 0.1);

      // Face frontal do cubinho
      ctx.fillStyle = 'rgba(245, 158, 11, 0.92)';
      ctx.beginPath();
      ctx.moveTo(c0.x, c0.y); ctx.lineTo(c1.x, c1.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c3.x, c3.y);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.2; ctx.stroke();

      // Face superior do cubinho
      ctx.fillStyle = 'rgba(251, 191, 36, 0.96)';
      ctx.beginPath();
      ctx.moveTo(c3.x, c3.y); ctx.lineTo(c2.x, c2.y); ctx.lineTo(c5.x, c5.y); ctx.lineTo(c4.x, c4.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Face lateral direita do cubinho
      ctx.fillStyle = 'rgba(180, 83, 9, 0.94)';
      ctx.beginPath();
      ctx.moveTo(c1.x, c1.y); ctx.lineTo(c6.x, c6.y); ctx.lineTo(c5.x, c5.y); ctx.lineTo(c2.x, c2.y);
      ctx.closePath(); ctx.fill(); ctx.stroke();

      // Chamada sutil apontando para o cubinho 1/1.000
      ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(c5.x + 2, c5.y - 2);
      ctx.lineTo(c5.x + 18, c5.y - 16);
      ctx.stroke();
      ctx.fillStyle = '#92400E'; ctx.font = '800 10.5px ui-monospace, monospace'; ctx.textAlign = 'left';
      ctx.fillText('1/1.000', c5.x + 22, c5.y - 13);

      // Arestas externas do cubo grande
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.4;
      ctx.strokeRect(ox, oy, sz, sz);
      ctx.beginPath();
      ctx.moveTo(ox, oy); ctx.lineTo(ox + dx, oy + dy);
      ctx.lineTo(ox + sz + dx, oy + dy); ctx.lineTo(ox + sz, oy);
      ctx.moveTo(ox + sz + dx, oy + dy); ctx.lineTo(ox + sz + dx, oy + sz + dy);
      ctx.lineTo(ox + sz, oy + sz);
      ctx.stroke();

      // Cota da aresta e descrição dinâmica exata do cubinho laranja
      var subCm = (L / 10) * 100;
      var subL = L * L * L; // (L/10)^3 m³ * 1000 L/m³ = L^3 L = L^3 dm³
      var subCm3 = subL * 1000;
      var subLabel;
      if (Math.abs(L - 1.0) < 0.005) {
        subLabel = 'Cubinho laranja (1/1.000) = 1 dm³ (1 L) • aresta 10 cm';
      } else if (subL < 0.1) {
        subLabel = 'Cubinho laranja (1/1.000) = ' + fmt(subCm3, subCm3 >= 10 ? 1 : 2) + ' cm³ (mL) • aresta ' + fmt(subCm, 1) + ' cm';
      } else {
        subLabel = 'Cubinho laranja (1/1.000) = ' + fmt(subL, subL >= 10 ? 1 : 2) + ' dm³ (' + fmt(subL, subL >= 10 ? 1 : 2) + ' L) • aresta ' + fmt(subCm, 0) + ' cm';
      }

      ctx.fillStyle = '#00526B'; ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('L = ' + fmt(L, 2) + ' m (' + fmt(cm, 0) + ' cm)  •  10 × 10 × 10 = 1.000 cubinhos', ox + sz / 2 + dx * 0.25, oy + sz + 26);
      ctx.fillStyle = '#B45309'; ctx.font = '700 11px -apple-system, sans-serif';
      ctx.fillText(subLabel, ox + sz / 2 + dx * 0.25, oy + sz + 45);
    } else {
      // Quadrado 2D com grade 10 × 10
      var qs = 148 + Math.min(2, L) * 46;
      var qx0 = 152, qy0 = 100 + (246 - qs) / 2;
      ctx.fillStyle = 'rgba(0, 82, 107, 0.14)';
      ctx.fillRect(qx0, qy0, qs, qs);
      ctx.strokeStyle = 'rgba(0, 82, 107, 0.25)'; ctx.lineWidth = 1;
      for (var k = 1; k < 10; k++) {
        ctx.beginPath(); ctx.moveTo(qx0 + (k / 10) * qs, qy0); ctx.lineTo(qx0 + (k / 10) * qs, qy0 + qs); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(qx0, qy0 + (k / 10) * qs); ctx.lineTo(qx0 + qs, qy0 + (k / 10) * qs); ctx.stroke();
      }
      ctx.fillStyle = 'rgba(245, 158, 11, 0.88)';
      ctx.fillRect(qx0, qy0 + qs - qs / 10, qs / 10, qs / 10);
      ctx.strokeStyle = '#78350F'; ctx.lineWidth = 1.2;
      ctx.strokeRect(qx0, qy0 + qs - qs / 10, qs / 10, qs / 10);
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.6;
      ctx.strokeRect(qx0, qy0, qs, qs);

      var subCm2d = (L / 10) * 100;
      var subDm2 = L * L; // (L/10)^2 m² * 100 dm²/m² = L^2 dm²
      var subLabel2d;
      if (Math.abs(L - 1.0) < 0.005) {
        subLabel2d = 'Quadradinho laranja (1/100) = 1 dm² (100 cm²) • lado 10 cm';
      } else if (subDm2 < 0.1) {
        subLabel2d = 'Quadradinho laranja (1/100) = ' + fmt(subDm2 * 100, 1) + ' cm² • lado ' + fmt(subCm2d, 1) + ' cm';
      } else {
        subLabel2d = 'Quadradinho laranja (1/100) = ' + fmt(subDm2, 2) + ' dm² • lado ' + fmt(subCm2d, 0) + ' cm';
      }

      ctx.fillStyle = '#00526B'; ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('L = ' + fmt(L, 2) + ' m = ' + fmt(cm, 0) + ' cm  •  10 × 10 = 100 quadradinhos', qx0 + qs / 2, qy0 + qs + 24);
      ctx.fillStyle = '#B45309'; ctx.font = '700 11px -apple-system, sans-serif';
      ctx.fillText(subLabel2d, qx0 + qs / 2, qy0 + qs + 43);
    }

    // Painel comparativo à direita
    var px = 505, pw = 420;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#B8DCE6'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.roundRect(px, 92, pw, 272, 14); ctx.fill(); ctx.stroke();
    ctx.textAlign = 'left';
    ctx.fillStyle = '#00526B'; ctx.font = '800 14px -apple-system, sans-serif';
    ctx.fillText(s.dim === '3d' ? 'Tabela de Equivalências de Volume' : 'Tabela de Equivalências de Área', px + 24, 126);

    if (s.dim === '3d') {
      var m3 = L * L * L * fill;
      var litros = m3 * 1000;
      var cm3 = m3 * 1e6;
      var rows3 = [
        ['Metros cúbicos (SI)', isDes ? '???' : (fmt(m3, 3) + ' m³'), '#00526B'],
        ['Decímetros cúbicos (L)', isDes ? '???' : (fmt(litros, 1) + ' L'), '#0284C7'],
        ['Centímetros cúbicos', isDes ? '???' : (sciTxt(cm3, 2) + ' cm³'), '#15803D'],
        ['Nível preenchido', s.fill + '% da capacidade', '#B45309']
      ];
      rows3.forEach(function (r, idx) {
        var ry = 166 + idx * 46;
        ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(px + 20, ry - 20, pw - 40, 36, 8); ctx.fill();
        ctx.fillStyle = '#475569'; ctx.font = '600 12px -apple-system, sans-serif'; ctx.fillText(r[0], px + 34, ry + 2);
        ctx.fillStyle = r[2]; ctx.font = '800 13.5px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(r[1], px + pw - 34, ry + 2); ctx.textAlign = 'left';
      });
      byId('lbl-cub-k2').textContent = 'Volume (m³)';
      byId('lbl-cub-k3').textContent = 'Em Litros (L)';
      byId('lbl-cub-k4').textContent = 'Em cm³ (mL)';
      byId('sub-cub-k3').textContent = '1 m³ = 1.000 dm³';
      byId('sub-cub-k4').textContent = '10² × 10² × 10²';
      byId('tel-cub-m3').textContent = isDes ? '???' : (fmt(m3, 3) + ' m³');
      byId('tel-cub-l').textContent = isDes ? '???' : (fmt(litros, 1) + ' L');
      byId('tel-cub-cm3').innerHTML = isDes ? '???' : sciHtml(cm3, 2);
    } else {
      var m2 = L * L;
      var cm2 = m2 * 1e4;
      var mm2 = m2 * 1e6;
      var rows2 = [
        ['Metros quadrados (SI)', isDes ? '???' : (fmt(m2, 3) + ' m²'), '#00526B'],
        ['Centímetros quadrados', isDes ? '???' : (fmt(cm2, 0) + ' cm²'), '#0284C7'],
        ['Milímetros quadrados', isDes ? '???' : (sciTxt(mm2, 2) + ' mm²'), '#15803D'],
        ['Fator por dimensão', '× 100 em largura × 100 em altura', '#B45309']
      ];
      rows2.forEach(function (r, idx) {
        var ry = 166 + idx * 46;
        ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(px + 20, ry - 20, pw - 40, 36, 8); ctx.fill();
        ctx.fillStyle = '#475569'; ctx.font = '600 12px -apple-system, sans-serif'; ctx.fillText(r[0], px + 34, ry + 2);
        ctx.fillStyle = r[2]; ctx.font = '800 13px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.fillText(r[1], px + pw - 34, ry + 2); ctx.textAlign = 'left';
      });
      byId('lbl-cub-k2').textContent = 'Área (m²)';
      byId('lbl-cub-k3').textContent = 'Em cm²';
      byId('lbl-cub-k4').textContent = 'Em mm²';
      byId('sub-cub-k3').textContent = '1 m² = 10⁴ cm²';
      byId('sub-cub-k4').textContent = '10³ × 10³';
      byId('tel-cub-m3').textContent = isDes ? '???' : (fmt(m2, 3) + ' m²');
      byId('tel-cub-l').textContent = isDes ? '???' : (fmt(cm2, 0) + ' cm²');
      byId('tel-cub-cm3').innerHTML = isDes ? '???' : sciHtml(mm2, 2);
    }

    byId('val-cub-a').textContent = fmt(L, 2) + ' m';
    byId('val-cub-fill').textContent = s.fill + '%';
    byId('tel-cub-l-lin').textContent = fmt(L, 2) + ' m';
    byId('tel-cub-cm-lin').textContent = fmt(cm, 0) + ' cm';
    byId('lbl-cub-fill').style.display = s.dim === '3d' ? 'inline' : 'none';
    byId('cub-fill').style.display = s.dim === '3d' ? 'block' : 'none';
    byId('val-cub-fill').style.display = s.dim === '3d' ? 'inline' : 'none';
    wm(ctx, w, h);
  }

  function setCubMode(mode) {
    state.cub.mode = mode;
    document.querySelectorAll('[data-cub-mode]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-cub-mode') === mode); });
    byId('cub-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    byId('cub-slider-bar').style.display = mode === 'desafio' ? 'none' : 'flex';
    if (mode === 'desafio') novoDesafioCub();
    else { state.cub.resolvido = false; drawCubo(); }
  }

  function novoDesafioCub() {
    var ch = CUB_CHALLENGES[Math.floor(Math.random() * CUB_CHALLENGES.length)];
    state.cub.chal = ch;
    state.cub.dim = ch.dim;
    state.cub.aresta = ch.L;
    state.cub.fill = 100;
    state.cub.resolvido = false;
    document.querySelectorAll('[data-cub-dim]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-cub-dim') === ch.dim); });
    byId('cub-chal-enunciado').textContent = ch.txt;
    byId('cub-ans-unit').textContent = ch.ask;
    byId('cub-ans').value = '';
    byId('cub-feedback').style.display = 'none';
    drawCubo();
  }

  function verificarDesafioCub() {
    var ch = state.cub.chal;
    if (!ch) return;
    var raw = String(byId('cub-ans').value || '').trim().toLowerCase().replace(/\s+/g, '').replace(',', '.');
    var num = NaN;
    if (/^10\^(-?\d+)$/.test(raw)) num = Math.pow(10, parseInt(raw.split('^')[1], 10));
    else num = Number(raw);
    var fb = byId('cub-feedback');
    if (!isFinite(num)) {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false); fb.textContent = 'Digite um número válido (ex.: 1000 ou 250000).'; fb.style.display = 'block'; return;
    }
    var base = ch.dim === '3d' ? Math.pow(ch.L, 3) : Math.pow(ch.L, 2);
    var esperado = base * ch.mult;
    state.cub.tentativas++;
    if (Math.abs(num - esperado) <= Math.max(0.5, esperado * 0.02)) {
      state.cub.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "cub", true);
      state.cub.resolvido = true;
      fb.className = 'lab-feedback ok';
      fb.textContent = 'Correto! Resultado exato: ' + esperado.toLocaleString('pt-BR') + ' ' + ch.ask + '.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = 'Quase! Confira a potência do fator de conversão (' + (ch.dim === '3d' ? '1 m³ = 1.000 L = 10⁶ cm³' : '1 m² = 10⁴ cm²') + ').';
    }
    fb.style.display = 'block';
    byId('cub-score').textContent = 'Acertos: ' + state.cub.acertos + ' / ' + state.cub.tentativas;
    drawCubo();
  }

  /* -----------------------------------------------------------------------
     4. PRECISÃO VS. EXATIDÃO — ALVO INTERATIVO + HISTOGRAMA + DESAFIO
     ----------------------------------------------------------------------- */
  var ALV_GEO = { lw: 960, lh: 420, cx: 245, cy: 222, rMax: 152 };

  function pseudoRand(s) {
    var x = Math.sin(s * 12.9898 + 78.233) * 43758.5453;
    return x - Math.floor(x);
  }

  function gerarLoteAlvo() {
    var s = state.alv;
    var espalh = s.precisao ? 18 : 66;
    var vx = s.exatidao ? 0 : 62;
    var vy = s.exatidao ? 0 : -46;
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var ang = pseudoRand(s.seed + i * 3.17) * Math.PI * 2;
      var rad = Math.sqrt(pseudoRand(s.seed + i * 7.73)) * espalh;
      pts.push({ dx: vx + Math.cos(ang) * rad, dy: vy + Math.sin(ang) * rad });
    }
    return pts;
  }

  function drawAlvo() {
    var sc = setupCanvas('canvas-m0-alv', ALV_GEO.lw, ALV_GEO.lh);
    if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.alv;
    var cx = ALV_GEO.cx, cy = ALV_GEO.cy;
    var isDes = (s.mode === 'desafio' && !s.resolvido);

    var bg = ctx.createLinearGradient(0, 0, 0, h);
    bg.addColorStop(0, '#F8FAFC'); bg.addColorStop(1, '#EEF5F8');
    ctx.fillStyle = bg; ctx.fillRect(0, 0, w, h);

    ctx.fillStyle = '#00526B'; ctx.font = '800 16px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Metrologia — Precisão (dispersão s) × Exatidão (viés da média x̄)', 28, 34);
    ctx.fillStyle = '#475569'; ctx.font = '600 12.5px -apple-system, sans-serif';
    ctx.fillText(
      s.mode === 'tiro' ? 'Clique diretamente no alvo para registrar suas próprias medições ao vivo!'
        : (isDes ? 'Modo Desafio: analise a posição média e a dispersão dos pontos para diagnosticar o sistema.' : 'Cruz verde = média (x̄)  •  Círculo tracejado = dispersão (± s)  •  Centro vermelho = valor verdadeiro.'),
      28, 56
    );

    // Alvo circular
    [152, 118, 84, 50, 18].forEach(function (r, i) {
      ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = i % 2 === 0 ? '#FFFFFF' : '#EBF5F8'; ctx.fill();
      ctx.strokeStyle = i === 4 ? '#B91C1C' : '#00526B';
      ctx.lineWidth = i === 4 ? 2.6 : 1.3; ctx.stroke();
    });
    // Eixos de mira
    ctx.strokeStyle = 'rgba(0, 82, 107, 0.22)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(cx - 162, cy); ctx.lineTo(cx + 162, cy); ctx.moveTo(cx, cy - 162); ctx.lineTo(cx, cy + 162); ctx.stroke();

    var pts = (s.mode === 'tiro') ? s.shots : gerarLoteAlvo();
    var n = pts.length;
    var mx = 0, my = 0, vies = 0, disp = 0, inc = 0;

    if (n > 0) {
      mx = pts.reduce(function (a, p) { return a + p.dx; }, 0) / n;
      my = pts.reduce(function (a, p) { return a + p.dy; }, 0) / n;
      vies = Math.hypot(mx, my);
      if (n > 1) {
        disp = Math.sqrt(pts.reduce(function (a, p) { return a + (p.dx - mx) * (p.dx - mx) + (p.dy - my) * (p.dy - my); }, 0) / (n - 1));
        inc = disp / Math.sqrt(n);
      }

      // Círculo tracejado de dispersão ±s
      if (disp > 2) {
        ctx.save(); ctx.setLineDash([6, 4]); ctx.strokeStyle = 'rgba(21,128,61,0.7)'; ctx.lineWidth = 1.8;
        ctx.beginPath(); ctx.arc(cx + mx, cy + my, disp, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }

      // Vetor viés (centro -> média)
      if (vies > 6 && window.CFIS && window.CFIS.desenharSeta) {
        window.CFIS.desenharSeta(ctx, cx, cy, cx + mx, cy + my, { cor: '#B91C1C', largura: 2.4, cabeca: 9, minLen: 6 });
      } else if (vies > 4) {
        ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx + mx, cy + my); ctx.stroke();
      }

      // Pontos medidos
      pts.forEach(function (p) {
        ctx.fillStyle = '#D97706';
        ctx.beginPath(); ctx.arc(cx + p.dx, cy + p.dy, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 1.8; ctx.stroke();
      });

      // Cruz da média x̄
      ctx.strokeStyle = '#15803D'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(cx + mx - 11, cy + my); ctx.lineTo(cx + mx + 11, cy + my);
      ctx.moveTo(cx + mx, cy + my - 11); ctx.lineTo(cx + mx, cy + my + 11); ctx.stroke();
    } else {
      ctx.fillStyle = '#64748B'; ctx.font = '700 13px -apple-system, sans-serif'; ctx.textAlign = 'center';
      ctx.fillText('Clique aqui para disparar!', cx, cy + 48);
    }

    // Painel direito: Histograma das coordenadas X (em relação ao valor verdadeiro 0)
    var hx = 472, hy = 98, hw = 452, hh = 220;
    ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.roundRect(hx, hy - 14, hw, hh + 90, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('Distribuição no Eixo X (valor real = 0)', hx + 20, hy + 12);

    var bins = 12;
    var counts = new Array(bins).fill(0);
    var range = 160;
    pts.forEach(function (p) {
      var idx = Math.floor(((p.dx + range) / (2 * range)) * bins);
      idx = Math.max(0, Math.min(bins - 1, idx));
      counts[idx]++;
    });
    var maxC = Math.max.apply(null, counts.concat([3]));
    var bx0 = hx + 24, bwTot = hw - 48, byBase = hy + hh - 8, barMaxH = 148;
    var bw = bwTot / bins;

    for (var b = 0; b < bins; b++) {
      var bh = (counts[b] / maxC) * barMaxH;
      ctx.fillStyle = counts[b] > 0 ? 'rgba(0, 82, 107, 0.78)' : '#F1F5F9';
      ctx.fillRect(bx0 + b * bw + 2, byBase - bh, bw - 4, Math.max(2, bh));
    }

    // Linha vertical valor real (x = 0)
    var xReal = bx0 + bwTot / 2;
    ctx.strokeStyle = '#B91C1C'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(xReal, byBase - barMaxH - 12); ctx.lineTo(xReal, byBase + 8); ctx.stroke();
    ctx.fillStyle = '#B91C1C'; ctx.font = '700 10.5px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Real (0)', xReal, byBase + 22);

    // Linha da média x̄ no histograma
    if (n > 0) {
      var xMean = bx0 + ((Math.max(-range, Math.min(range, mx)) + range) / (2 * range)) * bwTot;
      ctx.save(); ctx.setLineDash([4, 3]); ctx.strokeStyle = '#15803D'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(xMean, byBase - barMaxH - 12); ctx.lineTo(xMean, byBase + 8); ctx.stroke(); ctx.restore();
      ctx.fillStyle = '#15803D'; ctx.fillText('x̄', xMean, byBase - barMaxH - 16);
    }

    // Diagnóstico na base do painel direito
    var diagTxt = isDes ? 'Diagnóstico oculto — classifique no box abaixo!'
      : (n < 2 ? 'Adicione pelo menos 2 medições para calcular dispersão.'
        : (s.mode === 'tiro'
          ? (disp < 32 && vies < 32 ? 'Excelente! Alta Precisão e Alta Exatidão.' : (disp < 32 ? 'Boa precisão (agrupado), mas há viés sistemático.' : (vies < 32 ? 'Boa exatidão média, mas alta dispersão aleatória.' : 'Baixa precisão e baixa exatidão — recalibre!')))
          : ((s.precisao && s.exatidao) ? '✓ Ideal: Alta Precisão & Alta Exatidão'
            : (s.precisao && !s.exatidao) ? '⚠ Erro Sistemático: Alta Precisão, Baixa Exatidão'
            : (!s.precisao && s.exatidao) ? '⚠ Erro Aleatório: Baixa Precisão, Alta Exatidão'
            : '✕ Ambos: Baixa Precisão & Baixa Exatidão')));
    ctx.fillStyle = isDes ? '#92400E' : '#1E293B';
    ctx.font = '800 12px -apple-system, sans-serif'; ctx.textAlign = 'center';
    ctx.fillText(diagTxt, hx + hw / 2, hy + hh + 52);

    // KPIs (conversão visual: 10 px ≈ 1 mm)
    byId('tel-alv-n').textContent = String(n);
    byId('tel-alv-sub').textContent = s.mode === 'tiro' ? 'cliques manuais' : 'lote automático';
    byId('tel-alv-erro').textContent = fmt(vies / 10, 2) + ' mm';
    byId('tel-alv-disp').textContent = fmt(disp / 10, 2) + ' mm';
    byId('tel-alv-inc').textContent = fmt(inc / 10, 2) + ' mm';
    wm(ctx, w, h);
  }

  function bindAlvClick() {
    var canvas = byId('canvas-m0-alv');
    if (!canvas) return;
    canvas.addEventListener('pointerdown', function (ev) {
      if (state.alv.mode !== 'tiro') return;
      var r = canvas.getBoundingClientRect();
      var lx = (ev.clientX - r.left) * (ALV_GEO.lw / r.width);
      var ly = (ev.clientY - r.top) * (ALV_GEO.lh / r.height);
      var dx = lx - ALV_GEO.cx, dy = ly - ALV_GEO.cy;
      if (Math.hypot(dx, dy) <= ALV_GEO.rMax + 8) {
        state.alv.shots.push({ dx: dx, dy: dy });
        drawAlvo();
      }
    });
  }

  function setAlvMode(mode) {
    state.alv.mode = mode;
    document.querySelectorAll('[data-alv-mode]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-alv-mode') === mode); });
    byId('alv-presets-group').style.display = mode === 'explorar' ? 'flex' : 'none';
    byId('btn-alv-novo').style.display = mode === 'explorar' ? 'inline-flex' : 'none';
    byId('btn-alv-limpar').style.display = mode === 'tiro' ? 'inline-flex' : 'none';
    byId('alv-challenge-box').style.display = mode === 'desafio' ? 'flex' : 'none';
    if (mode === 'desafio') novoDesafioAlv();
    else { state.alv.resolvido = false; drawAlvo(); }
  }

  function novoDesafioAlv() {
    var combos = [[1, 1], [1, 0], [0, 1], [0, 0]];
    var pick = combos[Math.floor(Math.random() * combos.length)];
    state.alv.precisao = pick[0];
    state.alv.exatidao = pick[1];
    state.alv.seed += 17;
    state.alv.resolvido = false;
    byId('alv-feedback').style.display = 'none';
    drawAlvo();
  }

  function verificarDesafioAlv(guessStr) {
    var parts = guessStr.split(',').map(Number);
    var fb = byId('alv-feedback');
    state.alv.tentativas++;
    if (parts[0] === state.alv.precisao && parts[1] === state.alv.exatidao) {
      state.alv.acertos++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "alv", true);
      state.alv.resolvido = true;
      fb.className = 'lab-feedback ok';
      fb.textContent = 'Excelente diagnóstico! Observe como o histograma e a cruz verde confirmam a classificação.';
    } else {
      fb.className = 'lab-feedback erro'; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m0", "desafio", false);
      fb.textContent = 'Tente novamente! Dica: olhe se os pontos estão agrupados entre si (precisão) e se a cruz verde está no centro vermelho (exatidão).';
    }
    fb.style.display = 'block';
    byId('alv-score').textContent = 'Acertos: ' + state.alv.acertos + ' / ' + state.alv.tentativas;
    drawAlvo();
  }

  function redraw() {
    if (activeLab === 'paquimetro') drawInstrument();
    else if (activeLab === 'og') drawOg();
    else if (activeLab === 'cubo') drawCubo();
    else drawAlvo();
  }

  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id);
    });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) {
      p.style.display = p.getAttribute('data-lab-pane') === id ? 'flex' : 'none';
    });
    redraw();
  }

  /* -----------------------------------------------------------------------
     BOX INTERATIVO EXEMPLO / DESAFIO (5 pares embaralhados por tópico)
     Substituição limpa do texto: Exemplo → Desafio → Resolução + botão ↻
     ----------------------------------------------------------------------- */
  var EXDES_DATA = {
    'm0-t1': [
      {
        ex: 'Um cabo suporta tração máxima de <strong>250 N</strong>. Note que há valor (250) e unidade (N), evitando ambiguidade entre kgf e N.',
        ch: 'Um técnico anotou apenas “pressão = 30” na ficha de um pneu. Por que esse registro é incompleto na Engenharia?',
        re: 'Falta a unidade! 30 psi (≈ 207 kPa) é um pneu calibrado; 30 kPa é quase murcho; 30 bar estouraria o pneu.'
      },
      {
        ex: 'Na sonda <em>Mars Climate Orbiter</em>, um módulo usou lbf·s e outro N·s (fator 4,45). O erro acumulou até a perda da missão.',
        ch: 'Um projeto pede distância de 10 m, mas o fornecedor corta peças de 10 ft (1 ft = 0,305 m). Qual o erro por peça?',
        re: '10 ft = 3,05 m. O erro é 10 − 3,05 = <strong>6,95 m</strong> a menos em cada peça (quase 70% menor!).'
      },
      {
        ex: 'Ciclo científico: medir a queda de uma bola (Observar) → usar h = ½gt² (Modelar) → comparar com o cronômetro (Validar).',
        ch: 'Se um modelo matemático prevê 2,0 s, mas o experimento mede 2,8 s em várias repetições, o que você deve fazer?',
        re: 'Revisar o modelo ou hipóteses (ex.: resistência do ar) e verificar calibração dos sensores antes de aprovar o projeto.'
      },
      {
        ex: 'Velocidade de 90 km/h em m/s: dividindo por 3,6 obtemos <strong>25 m/s</strong> — unidade padrão do SI para cálculos dinâmicos.',
        ch: 'Uma esteira industrial avança a 1,5 m/s. Qual é sua velocidade em km/h?',
        re: 'Multiplicando por 3,6: 1,5 × 3,6 = <strong>5,4 km/h</strong>.'
      },
      {
        ex: 'Uma mola segue F = k·x. Se F = 40 N estica a mola em 0,20 m, então k = 40/0,20 = <strong>200 N/m</strong>.',
        ch: 'Qual deve ser a unidade no SI da constante de uma fórmula P = c·v³, sabendo que P é potência (W) e v é velocidade (m/s)?',
        re: '[c] = W / (m/s)³ = <strong>W·s³/m³</strong> (ou kg/m, lembrando que W = kg·m²/s³).'
      }
    ],
    'm0-t2': [
      {
        ex: 'Uma torre gera <strong>5 MW</strong>. Como M (mega) = 10⁶, isso equivale a 5 × 10⁶ W = 5.000 kW.',
        ch: 'Um resistor comercial tem resistência de 4,7 kΩ. Escreva esse valor em Ω e em MΩ.',
        re: '4,7 kΩ = <strong>4.700 Ω</strong> = <strong>4,7 × 10⁻³ MΩ</strong> (0,0047 MΩ).'
      },
      {
        ex: 'A espessura de uma folha de papel é 0,1 mm = 0,1 × 10⁻³ m = <strong>100 μm</strong> (micrômetros).',
        ch: 'Um fio de cabelo mede cerca de 75 μm. Converta essa medida para milímetros (mm) e metros (m).',
        re: '75 μm = <strong>0,075 mm</strong> = <strong>7,5 × 10⁻⁵ m</strong>.'
      },
      {
        ex: 'Um processador opera em 3,2 GHz. Como G (giga) = 10⁹, são <strong>3,2 × 10⁹</strong> ciclos por segundo.',
        ch: 'Um sinal leva 25 ns (nanossegundos) para cruzar um circuito. Converta para segundos.',
        re: 'Como n = 10⁻⁹: 25 ns = 25 × 10⁻⁹ s = <strong>2,5 × 10⁻⁸ s</strong>.'
      },
      {
        ex: 'Uma ponte suporta carga de 120 kN. Em newtons: 120 × 10³ N = <strong>1,2 × 10⁵ N</strong>.',
        ch: 'Converta uma força de 350 mN (milinewtons) para newtons (N).',
        re: '350 mN = 350 × 10⁻³ N = <strong>0,35 N</strong>.'
      },
      {
        ex: 'Um tubo tem diâmetro interno de 2,5 cm = 2,5 × 10⁻² m = <strong>25 mm</strong>.',
        ch: 'A pressão atmosférica ao nível do mar é 101.300 Pa. Expresse esse valor em kPa e em MPa.',
        re: '101.300 Pa = <strong>101,3 kPa</strong> = <strong>0,1013 MPa</strong>.'
      }
    ],
    'm0-t3': [
      {
        ex: 'Raio da Terra: R = 6,37 × 10⁶ m. Como 6,37 ≥ 3,16, a ordem de grandeza sobe para <strong>10⁷ m</strong>.',
        ch: 'A distância Terra–Lua é ≈ 3,84 × 10⁸ m. Qual é a sua ordem de grandeza?',
        re: 'Como 3,84 ≥ √10 (3,16), sobe uma potência: <strong>10⁹ m</strong>.'
      },
      {
        ex: 'Velocidade do som no ar: 340 m/s = 3,4 × 10² m/s. Como 3,4 ≥ 3,16, OG = <strong>10³ m/s</strong>.',
        ch: 'Um atleta corre 100 m em 9,58 s (v ≈ 10,4 m/s). Qual é a OG da velocidade em m/s?',
        re: '10,4 = 1,04 × 10¹ m/s. Como 1,04 < 3,16, mantém: <strong>10¹ m/s</strong>.'
      },
      {
        ex: 'Massa de um próton: 1,67 × 10⁻²⁷ kg. Como 1,67 < 3,16, a OG permanece <strong>10⁻²⁷ kg</strong>.',
        ch: 'A carga elementar vale e = 1,6 × 10⁻¹⁹ C. Qual é sua ordem de grandeza?',
        re: 'Como 1,6 < 3,16, mantém o expoente: <strong>10⁻¹⁹ C</strong>.'
      },
      {
        ex: 'Número de segundos em um dia: 86.400 s = 8,64 × 10⁴ s → como 8,64 ≥ 3,16, OG = <strong>10⁵ s</strong>.',
        ch: 'Estime a ordem de grandeza do número de segundos em uma hora (3.600 s).',
        re: '3.600 s = 3,6 × 10³ s. Como 3,6 ≥ 3,16, sobe para <strong>10⁴ s</strong>.'
      },
      {
        ex: 'Diâmetro de um átomo: ~1,0 × 10⁻¹⁰ m → como 1,0 < 3,16, OG = <strong>10⁻¹⁰ m</strong> (1 angstrom).',
        ch: 'Se um número vale 3,0 × 10⁵, por que sua OG é 10⁵ e não 10⁶?',
        re: 'Porque na escala logarítmica o corte é √10 ≈ 3,16, e 3,0 < 3,16 (está mais perto de 10⁵ do que de 10⁶).'
      }
    ],
    'm0-t4': [
      {
        ex: 'Área de uma sala: 5 m² = 5 × (10² cm)² = <strong>5 × 10⁴ cm²</strong> (50.000 cm²).',
        ch: 'Um painel solar tem área de 2,0 m². Quanto vale essa área em cm²?',
        re: '2,0 × 10⁴ cm² = <strong>20.000 cm²</strong>.'
      },
      {
        ex: 'Caixa d’água de 1,5 m³: multiplicando por 1.000, comporta <strong>1.500 L</strong>.',
        ch: 'Uma piscina tem volume de 24.000 L. Qual é seu volume em m³ e em cm³?',
        re: '24.000 L = <strong>24 m³</strong> = <strong>2,4 × 10⁷ cm³</strong>.'
      },
      {
        ex: 'Uma cidade ocupa 12 km². Como 1 km² = 10⁶ m², são <strong>1,2 × 10⁷ m²</strong>.',
        ch: 'Um reservatório ambiental tem área de 0,4 km². Quantos metros quadrados (m²) são?',
        re: '0,4 × 10⁶ m² = <strong>4 × 10⁵ m²</strong> (400.000 m²).'
      },
      {
        ex: 'Um teste durou 2 h 30 min = 2,5 × 3.600 s = <strong>9.000 s</strong>.',
        ch: 'Converta 1 h 15 min totalmente para segundos (SI).',
        re: '3.600 + 15 × 60 = 3.600 + 900 = <strong>4.500 s</strong>.'
      },
      {
        ex: 'Um frasco de 500 mL equivale a 500 cm³ = 500 × 10⁻⁶ m³ = <strong>5,0 × 10⁻⁴ m³</strong>.',
        ch: 'Uma lata de refrigerante contém 350 mL. Expresse esse volume em metros cúbicos (m³).',
        re: '350 cm³ = 350 × 10⁻⁶ m³ = <strong>3,5 × 10⁻⁴ m³</strong>.'
      }
    ],
    'm0-t5': [
      {
        ex: 'Medidas (mm): 10,0; 10,2; 9,8. A média é <strong>x̄ = 10,0 mm</strong> (soma 30,0 dividida por 3).',
        ch: 'Em 4 medidas obteve-se 2,0; 2,2; 1,8 e 2,0 s. Qual é a média aritmética?',
        re: 'Soma = 8,0 s. Média x̄ = 8,0 / 4 = <strong>2,0 s</strong>.'
      },
      {
        ex: 'Se s = 0,20 mm para n = 4 leituras, então σₓ̄ = 0,20 / √4 = <strong>0,10 mm</strong>.',
        ch: 'Se você aumentar de n = 4 para n = 16 medições com o mesmo s = 0,20 mm, qual será a nova incerteza da média?',
        re: 'σₓ̄ = 0,20 / √16 = 0,20 / 4 = <strong>0,05 mm</strong> (caiu pela metade!).'
      },
      {
        ex: 'Resultado x = 23,456 ± 0,048 mm: arredonde a incerteza para 1 algarismo (0,05) e alinhe: <strong>(23,46 ± 0,05) mm</strong>.',
        ch: 'Como escrever corretamente uma medida bruta de L = 12,381 ± 0,12 m?',
        re: 'Incerteza arredondada: 0,1 m. Medida alinhada: <strong>(12,4 ± 0,1) m</strong>.'
      },
      {
        ex: 'Um paquímetro que marca +0,10 mm fechado gera <strong>erro sistemático</strong> (preciso, porém sem exatidão).',
        ch: 'Se um aluno faz 10 leituras muito espalhadas, mas cuja média bate com o valor real, como classificamos essas medidas?',
        re: '<strong>Baixa precisão e alta exatidão</strong> (predomínio de erro aleatório).'
      },
      {
        ex: '0,00450 s tem <strong>3 algarismos significativos</strong> (4, 5 e o zero final; zeros à esquerda não contam).',
        ch: 'Quantos algarismos significativos possui a medida 0,0208 m?',
        re: 'Possui <strong>3 algarismos significativos</strong>: 2, 0 e 8 (o zero entre algarismos conta!).'
      }
    ]
  };

  function shuffleArr(arr) {
    var out = arr.slice();
    for (var i = out.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = out[i]; out[i] = out[j]; out[j] = tmp;
    }
    return out;
  }

  function initExemploDesafio() {
    var iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>';

    document.querySelectorAll('.exdes-box[data-exdes]').forEach(function (box) {
      var key = box.getAttribute('data-exdes');
      var raw = EXDES_DATA[key];
      if (!raw || !raw.length) return;

      var deck = shuffleArr(raw);
      var idx = 0;
      var stage = 0; // 0 = fechado (apenas no 1º par), 1 = exemplo, 2 = desafio, 3 = resposta

      function render() {
        var item = deck[idx];
        var num = idx + 1;
        var stageName, tagTxt, bodyHtml, hintTxt;
        if (stage === 0) {
          stageName = 'fechado';
          tagTxt = 'Exemplo resolvido ' + num;
          bodyHtml = '';
          hintTxt = 'Clique para revelar o exemplo →';
        } else if (stage === 1) {
          stageName = 'exemplo';
          tagTxt = 'Exemplo resolvido ' + num;
          bodyHtml = item.ex;
          hintTxt = 'Clique para ver o desafio →';
        } else if (stage === 2) {
          stageName = 'desafio';
          tagTxt = 'Desafio ' + num;
          bodyHtml = item.ch;
          hintTxt = 'Clique para ver a resposta →';
        } else {
          stageName = 'resposta';
          tagTxt = 'Resolução do desafio ' + num;
          bodyHtml = item.re;
          hintTxt = idx === 0 ? 'Clique para ocultar' : 'Clique para voltar ao exemplo';
        }

        box.setAttribute('data-stage', stageName);
        box.setAttribute('aria-expanded', stage === 0 ? 'false' : 'true');
        box.innerHTML =
          '<div class="exdes-topo">' +
            '<span class="exdes-tag">' + tagTxt + '</span>' +
            '<div class="exdes-actions">' +
              '<span class="exdes-num">' + num + '/' + deck.length + '</span>' +
              '<button type="button" class="exdes-cycle" title="Próximo par Exemplo / Desafio" aria-label="Trocar exemplo e desafio">' + iconSvg + '</button>' +
            '</div>' +
          '</div>' +
          (bodyHtml ? '<div class="exdes-texto">' + bodyHtml + '</div>' : '') +
          '<div class="exdes-hint">' + hintTxt + '</div>';

        if (bodyHtml && window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
          window.CFIS.renderizarMath(box);
        }

        var cyc = box.querySelector('.exdes-cycle');
        if (cyc) {
          cyc.addEventListener('click', function (ev) {
            ev.stopPropagation();
            idx = (idx + 1) % deck.length;
            stage = idx === 0 ? 0 : 1; // 1º exemplo começa fechado; do 2º em diante já abre com o enunciado
            cyc.classList.add('spin');
            setTimeout(render, 180);
          });
        }
      }

      box.addEventListener('click', function () {
        if (idx === 0) {
          stage = (stage + 1) % 4;
        } else {
          stage = stage === 1 ? 2 : (stage === 2 ? 3 : 1);
        }
        render();
      });

      render();
    });
  }

  /* -----------------------------------------------------------------------
     GUIAS DIDÁTICOS DAS BANCADAS ("ⓘ Sobre")
     ----------------------------------------------------------------------- */
  var GUIAS_M0 = {
    paquimetro: {
      titulo: 'Paquímetro (0,05 mm) & Micrômetro (0,01 mm)',
      subtitulo: 'Leitura de instrumentos de precisão, nônio/vernier e resolução instrumental',
      conceitos: [
        '<strong>Paquímetro (resolução $0{,}05\\,\\text{mm}$):</strong> some o último traço inteiro da escala fixa antes do zero do nônio com $N \\times 0{,}05\\,\\text{mm}$, onde $N$ é o traço do nônio mais alinhado à escala fixa.',
        '<strong>Micrômetro (resolução $0{,}01\\,\\text{mm}$):</strong> some a leitura da bainha (mm inteiros e meios milímetros $0{,}5\\,\\text{mm}$) com a divisão do tambor ($0{,}01\\,\\text{mm}$ por divisão).',
        '<strong>Incerteza instrumental:</strong> toda leitura deve vir acompanhada de sua resolução, como $L = (23{,}45 \\pm 0{,}05)\\,\\text{mm}$, e pode ser expressa no SI em metros ($2{,}345 \\times 10^{-2}\\,\\text{m}$).'
      ],
      passos: [
        { titulo: 'Selecione o instrumento de medida', subitens: ['Alterne entre <strong>Paquímetro</strong> ($0{,}05\\,\\text{mm}$) e <strong>Micrômetro</strong> ($0{,}01\\,\\text{mm}$) na barra superior.'] },
        { titulo: 'Posicione a peça no modo <strong>Explorar</strong>', subitens: ['Arraste o bico móvel (ou o tambor) diretamente no desenho ou use o controle deslizante.', 'Use os botões de ajuste fino para alinhar com precisão os traços da escala.'] },
        { titulo: 'Faça a leitura ampliada e confira o SI', subitens: ['Observe na <strong>Lupa 3×</strong> qual traço coincide exatamente com a escala principal.', 'Compare a soma (parte principal + fração) com o painel de leituras logo abaixo, incluindo incerteza instrumental.'] },
        { titulo: 'Pratique no modo <strong>Desafio de Leitura</strong>', subitens: ['Leia as peças sorteadas sem consultar o valor pronto, envie sua medida e acompanhe o placar de acertos.', 'Use <strong>Salvar PNG 2×</strong> quando quiser registrar uma leitura comentada.'] }
      ],
      interacoes: [
        { nome: 'Seletor de Instrumento', desc: 'Alterna instantaneamente entre Paquímetro (0,05 mm) e Micrômetro (0,01 mm).' },
        { nome: 'Arraste direto no Canvas', desc: 'Clique e arraste o cursor/bico móvel na peça para variar a abertura continuamente.' },
        { nome: 'Ajuste fino (−/+)', desc: 'Botões de passo fino para alinhar traços com precisão milimétrica.' },
        { nome: 'Peças de referência', desc: 'Troca o objeto medido entre Cilindro, Porca Hex, Bloco e Eixo.' },
        { nome: 'Lupa 3× ON/OFF', desc: 'Ativa ou oculta a lente de aumento sobre a região de leitura do nônio/tambor.' },
        { nome: 'Modo Desafio + Dica', desc: 'Esconde o resultado, sorteia uma peça nova, aceita resposta em mm e oferece dica guiada.' }
      ],
      dica: 'Nunca ignore o zero à esquerda nem os dois dígitos após a vírgula quando a resolução for $0{,}05\\,\\text{mm}$ ou $0{,}01\\,\\text{mm}$: escrever $23{,}4\\,\\text{mm}$ em vez de $23{,}40\\,\\text{mm}$ esconde o último algarismo significativo!'
    },
    og: {
      titulo: 'Ordem de Grandeza (Escala Linear × Logarítmica)',
      subtitulo: 'Notação científica $N = a \\times 10^n$ e critério geométrico $\\sqrt{10} \\approx 3{,}16$',
      conceitos: [
        '<strong>Notação científica:</strong> $N = a \\times 10^n$, com $1 \\le |a| < 10$ e $n \\in \\mathbb{Z}$.',
        '<strong>Por que o corte é $\\sqrt{10} \\approx 3{,}16$?</strong> Na escala logarítmica, o ponto médio entre $10^n$ e $10^{n+1}$ está em $n + 0{,}5$, que corresponde a $10^{0{,}5} = \\sqrt{10} \\approx 3{,}16$ — e não em $5$.',
        '<strong>Regra prática:</strong> se $|a| < 3{,}16$, a ordem de grandeza é $10^n$; se $|a| \\ge 3{,}16$, sobe uma potência para $10^{n+1}$.'
      ],
      passos: [
        { titulo: 'Carregue grandezas nos botões de <strong>Escalas Reais</strong>', subitens: ['Teste <em>Átomo</em>, <em>Hemácia</em>, <em>Estádio</em>, <em>Raio Terra</em>, <em>Terra–Sol</em> e <em>Ano-luz</em> para percorrer dezenas de ordens de grandeza.'] },
        { titulo: 'Compare as réguas linear e logarítmica', subitens: ['Arraste o marcador diretamente em <strong>qualquer uma das duas réguas</strong> (linear acima, logarítmica abaixo).', 'Observe o deslocamento entre o meio aritmético ($5{,}5$) e o ponto crítico geométrico ($\\sqrt{10} \\approx 3{,}16$).'] },
        { titulo: 'Investigue casos-limite pelos sliders', subitens: ['Ajuste mantissa ($a$) e expoente ($n$) perto de $3{,}16$ para conferir quando o expoente arredonda para $n$ ou $n+1$.'] },
        { titulo: 'Teste no modo <strong>Desafio de OG</strong>', subitens: ['Determine o expoente $k$ de $10^k$ para cada grandeza sorteada e confira seu acerto.'] }
      ],
      interacoes: [
        { nome: 'Escalas Reais', desc: 'Presets prontos que vão do raio atômico ($10^{-11}\\,\\text{m}$) até o ano-luz ($10^{15}\\,\\text{m}$).' },
        { nome: 'Arraste nas duas réguas', desc: 'Move o marcador tanto na régua linear quanto na logarítmica, atualizando ambas em sincronia.' },
        { nome: 'Sliders a e n', desc: 'Ajuste independente da mantissa ($1{,}00$ a $9{,}95$) e do expoente inteiro ($-15$ a $24$).' },
        { nome: 'Linha de corte √10', desc: 'Destaca visualmente a região que mantém $10^n$ (azul) e a que sobe para $10^{n+1}$ (âmbar).' },
        { nome: 'Modo Desafio + Dica', desc: 'Sorteia grandezas reais, pede o expoente $k$ e revela a linha de corte ao clicar em Ver dica.' }
      ],
      dica: 'Erro clássico em prova: arredondar $4{,}0 \\times 10^6$ para $10^6$ pensando em “menor que 5”. Como $4{,}0 \\ge 3{,}16$, em razão multiplicativa $4$ está mais perto de $10$ ($10/4 = 2{,}5$) do que de $1$ ($4/1 = 4{,}0$): logo a OG é $10^7$!'
    },
    cubo: {
      titulo: 'Cubo de Conversão (Volume 3D & Área 2D)',
      subtitulo: 'Conversão dimensional de áreas ($\\text{m}^2$) e volumes ($\\text{m}^3 \\leftrightarrow \\text{L} \\leftrightarrow \\text{cm}^3$)',
      conceitos: [
        '<strong>Conversão em 2D (área):</strong> o fator linear é elevado ao quadrado: $1\\,\\text{m}^2 = (10^2\\,\\text{cm})^2 = 10^4\\,\\text{cm}^2 = 10^6\\,\\text{mm}^2$.',
        '<strong>Conversão em 3D (volume):</strong> o fator linear é elevado ao cubo: $1\\,\\text{m}^3 = (10^2\\,\\text{cm})^3 = 10^6\\,\\text{cm}^3$.',
        '<strong>Capacidade em litros:</strong> $1\\,\\text{L} = 1\\,\\text{dm}^3 = 10^3\\,\\text{cm}^3 = 10^3\\,\\text{mL}$, portanto $1\\,\\text{m}^3 = 1.000\\,\\text{L}$.'
      ],
      passos: [
        { titulo: 'Escolha a visualização geométrica', subitens: ['Alterne entre <strong>Volume 3D</strong> (cubo isométrico) e <strong>Área 2D</strong> (malha $10 \\times 10$).'] },
        { titulo: 'Varie a aresta $L$ e compare unidades', subitens: ['Clique nos presets ($1\\,\\text{dm}$, $1{,}0\\,\\text{m}$, $1{,}5\\,\\text{m}$, $2{,}0\\,\\text{m}$) ou use o controle deslizante.', 'Veja o efeito cúbico ($L^3$) no volume e quadrático ($L^2$) na área.'] },
        { titulo: 'Explore o enchimento no modo 3D', subitens: ['Ajuste o <strong>nível de líquido</strong> de $0\\%$ a $100\\%$ e compare os valores simultâneos em $\\text{m}^3$, $\\text{L}$ e $\\text{cm}^3$ na tabela lateral.'] },
        { titulo: 'Pratique conversões no modo <strong>Desafio</strong>', subitens: ['Resolva as conversões diretas sem olhar a tabela e confira em seguida.'] }
      ],
      interacoes: [
        { nome: 'Alternador 3D / 2D', desc: 'Troca entre o cubo volumétrico isométrico e a placa quadrada dividida em 100 células.' },
        { nome: 'Presets de aresta', desc: 'Carrega rapidamente $L = 0{,}1\\,\\text{m}$ ($1\\,\\text{L}$), $1{,}0\\,\\text{m}$, $1{,}5\\,\\text{m}$ e $2{,}0\\,\\text{m}$.' },
        { nome: 'Slider Aresta L', desc: 'Redimensiona proporcionalmente a peça e recalcula todas as equivalências em tempo real.' },
        { nome: 'Slider Nível (3D)', desc: 'Preenche o cubo com líquido para associar frações de volume a litros e centímetros cúbicos.' },
        { nome: 'Modo Desafio + Dica', desc: 'Oculta os valores da tabela e verifica sua conversão com tolerância de 2%.' }
      ],
      dica: 'Nunca multiplique uma área por $100$ ou um volume por $100$ ao passar de $\\text{m}$ para $\\text{cm}$! O fator de escala vale para <em>cada</em> dimensão: $(10^2)^2 = 10^4$ em área e $(10^2)^3 = 10^6$ em volume.'
    },
    alvo: {
      titulo: 'Precisão vs. Exatidão (Alvo Estatístico)',
      subtitulo: 'Erro sistemático (viés), erro aleatório (dispersão) e incerteza da média $s/\\sqrt{n}$',
      conceitos: [
        '<strong>Exatidão:</strong> proximidade da média $\\bar{x}$ ao valor verdadeiro (centro do alvo). Desvios constantes indicam <em>erro sistemático</em> (viés ou calibração).',
        '<strong>Precisão:</strong> repetibilidade das medidas entre si, quantificada pelo desvio padrão $s = \\sqrt{\\frac{\\sum (x_i - \\bar{x})^2}{n-1}}$. Grande espalhamento indica <em>erro aleatório</em>.',
        '<strong>Incerteza da média:</strong> $\\sigma_{\\bar{x}} = s/\\sqrt{n}$ diminui à medida que aumentamos o número de medições $n$ (reduz o efeito aleatório, mas <strong>não</strong> corrige viés!).'
      ],
      passos: [
        { titulo: 'Compare perfis estatísticos no modo <strong>Explorar</strong>', subitens: ['Teste <em>Ideal</em>, <em>Sistemático</em>, <em>Aleatório</em> e <em>Ambos</em> para separar erro de média (viés) e dispersão.', 'Clique em <strong>Novo Lote</strong> para observar a flutuação amostral a cada nova coleta.'] },
        { titulo: 'Interprete alvo e histograma', subitens: ['Localize a cruz da média $\\bar{x}$ e o círculo tracejado de raio $s$ sobre o alvo.', 'Relacione a largura da nuvem de pontos ao formato do <strong>histograma horizontal</strong> à direita.'] },
        { titulo: 'Produza seus próprios dados', subitens: ['Alterne para <strong>Clique no Alvo</strong> e dispare com mouse ou toque acompanhando $\\bar{x}$, $s$ e $s/\\sqrt{n}$ ao vivo.'] },
        { titulo: 'Diagnostique padrões no modo <strong>Desafio</strong>', subitens: ['Analise alvo e histograma juntos para classificar corretamente o tipo de erro do lote sorteado.'] }
      ],
      interacoes: [
        { nome: '4 Perfis Clássicos', desc: 'Alterna entre alta/baixa precisão e alta/baixa exatidão para comparação direta.' },
        { nome: 'Novo Lote', desc: 'Gera uma nova amostra aleatória mantendo o mesmo perfil selecionado.' },
        { nome: 'Clique no Alvo', desc: 'Modo manual onde cada clique adiciona uma medição real e recalcula viés, $s$ e $s/\\sqrt{n}$.' },
        { nome: 'Botão Limpar', desc: 'Zera os disparos no modo Clique no Alvo para iniciar uma nova série.' },
        { nome: 'Histograma ao vivo', desc: 'Mostra a distribuição das coordenadas horizontais em torno da média $\\bar{x}$.' },
        { nome: 'Desafio de Diagnóstico', desc: 'Sorteia um conjunto misterioso e pede a classificação correta entre os 4 quadrantes.' }
      ],
      dica: 'Aumentar $n$ (repetir a medida 100 vezes) reduz a barra de erro $s/\\sqrt{n}$, deixando o resultado mais preciso — porém, se o instrumento estiver descalibrado (erro sistemático), a média continuará longe do valor verdadeiro!'
    }
  };

  document.addEventListener('DOMContentLoaded', function () {
    initConceitoAnimations();
    initExemploDesafio();
    document.querySelectorAll('[data-lab-guia]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-lab-guia');
        if (window.CFIS && typeof window.CFIS.abrirGuiaBancada === 'function' && GUIAS_M0[id]) {
          window.CFIS.abrirGuiaBancada(GUIAS_M0[id]);
        }
      });
    });
    if (!byId('canvas-m0-paq')) return;

    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) {
      b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); });
    });

    // Paquímetro & Micrômetro
    bindPaqDrag();
    byId('paq-med').addEventListener('input', function () { state.paq.medida = snapMm(+this.value); drawInstrument(); });
    document.querySelectorAll('[data-paq-inst]').forEach(function (b) {
      b.addEventListener('click', function () { setInstrument(b.getAttribute('data-paq-inst')); });
    });
    document.querySelectorAll('[data-paq-nudge]').forEach(function (b) {
      b.addEventListener('click', function () {
        var delta = parseFloat(b.getAttribute('data-paq-nudge'));
        state.paq.medida = snapMm(state.paq.medida + delta);
        drawInstrument();
      });
    });
    document.querySelectorAll('[data-paq-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setPaqMode(b.getAttribute('data-paq-mode')); });
    });
    document.querySelectorAll('[data-paq-piece]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.paq.piece = b.getAttribute('data-paq-piece');
        document.querySelectorAll('[data-paq-piece]').forEach(function (x) {
          x.classList.toggle('ativo', x === b);
        });
        drawInstrument();
      });
    });
    var btnLupa = byId('btn-paq-lupa');
    if (btnLupa) {
      btnLupa.addEventListener('click', function () {
        state.paq.lupa = !state.paq.lupa;
        btnLupa.classList.toggle('ativo', state.paq.lupa);
        btnLupa.textContent = 'Lupa 3×: ' + (state.paq.lupa ? 'ON' : 'OFF');
        drawInstrument();
      });
    }
    var btnCheck = byId('btn-paq-check');
    if (btnCheck) btnCheck.addEventListener('click', verificarDesafioPaq);
    var ansInput = byId('paq-ans');
    if (ansInput) ansInput.addEventListener('keydown', function (ev) { if (ev.key === 'Enter') verificarDesafioPaq(); });
    var btnNew = byId('btn-paq-new');
    if (btnNew) btnNew.addEventListener('click', novaPecaDesafio);
    var btnHint = byId('btn-paq-hint');
    if (btnHint) btnHint.addEventListener('click', function () { state.paq.hintShown = true; drawInstrument(); });

    // Bancada 2: Ordem de Grandeza
    bindOgDrag();
    byId('og-coef').addEventListener('input', function () { state.og.coef = +this.value; state.og.ctx = 'Valor personalizado'; drawOg(); });
    byId('og-exp').addEventListener('input', function () { state.og.exp = +this.value; state.og.ctx = 'Valor personalizado'; drawOg(); });
    document.querySelectorAll('[data-og-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setOgMode(b.getAttribute('data-og-mode')); });
    });
    document.querySelectorAll('[data-og-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var parts = b.getAttribute('data-og-preset').split(',').map(Number);
        state.og.coef = parts[0]; state.og.exp = parts[1]; state.og.ctx = b.textContent;
        document.querySelectorAll('[data-og-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        if (state.og.mode === 'desafio') setOgMode('explorar'); else drawOg();
      });
    });
    byId('btn-og-check').addEventListener('click', verificarDesafioOg);
    byId('og-ans').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') verificarDesafioOg(); });
    byId('btn-og-new').addEventListener('click', novoDesafioOg);
    byId('btn-og-hint').addEventListener('click', function () { state.og.hintShown = true; drawOg(); });

    // Bancada 3: Cubo de Conversão
    byId('cub-a').addEventListener('input', function () { state.cub.aresta = +this.value; drawCubo(); });
    byId('cub-fill').addEventListener('input', function () { state.cub.fill = +this.value; drawCubo(); });
    document.querySelectorAll('[data-cub-dim]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cub.dim = b.getAttribute('data-cub-dim');
        document.querySelectorAll('[data-cub-dim]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawCubo();
      });
    });
    document.querySelectorAll('[data-cub-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setCubMode(b.getAttribute('data-cub-mode')); });
    });
    document.querySelectorAll('[data-cub-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        state.cub.aresta = +b.getAttribute('data-cub-preset');
        state.cub.fill = 100;
        byId('cub-a').value = String(state.cub.aresta);
        byId('cub-fill').value = '100';
        document.querySelectorAll('[data-cub-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawCubo();
      });
    });
    byId('btn-cub-check').addEventListener('click', verificarDesafioCub);
    byId('cub-ans').addEventListener('keydown', function (ev) { if (ev.key === 'Enter') verificarDesafioCub(); });
    byId('btn-cub-new').addEventListener('click', novoDesafioCub);
    byId('btn-cub-hint').addEventListener('click', function () {
      var fb = byId('cub-feedback');
      fb.className = 'lab-feedback info';
      fb.textContent = state.cub.dim === '3d' ? 'Dica: calcule L³ em m³ e multiplique por 1.000 (para L) ou por 10⁶ (para cm³).' : 'Dica: calcule L² em m² e multiplique por 10⁴ (para cm²).';
      fb.style.display = 'block';
    });

    // Bancada 4: Precisão vs. Exatidão
    bindAlvClick();
    document.querySelectorAll('[data-alv-mode]').forEach(function (b) {
      b.addEventListener('click', function () { setAlvMode(b.getAttribute('data-alv-mode')); });
    });
    document.querySelectorAll('[data-alv-preset]').forEach(function (b) {
      b.addEventListener('click', function () {
        var p = b.getAttribute('data-alv-preset').split(',').map(Number);
        state.alv.precisao = p[0]; state.alv.exatidao = p[1];
        document.querySelectorAll('[data-alv-preset]').forEach(function (x) { x.classList.toggle('ativo', x === b); });
        drawAlvo();
      });
    });
    byId('btn-alv-novo').addEventListener('click', function () { state.alv.seed += 13; drawAlvo(); });
    byId('btn-alv-limpar').addEventListener('click', function () { state.alv.shots = []; drawAlvo(); });
    document.querySelectorAll('[data-alv-guess]').forEach(function (b) {
      b.addEventListener('click', function () { verificarDesafioAlv(b.getAttribute('data-alv-guess')); });
    });
    byId('btn-alv-chal-new').addEventListener('click', novoDesafioAlv);

    document.addEventListener('cfis:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') redraw();
    });
    selectLab('paquimetro');
    if (window.CFIS && window.CFIS.aoMudarTema) window.CFIS.aoMudarTema(function () { selectLab(activeLab); });
  });
})();
