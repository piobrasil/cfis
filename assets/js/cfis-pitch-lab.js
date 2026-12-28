/* =========================================================================
   CFIS / CFIS II — Pitch Exclusivo do Laboratório de Dados
   Motor compartilhado usando window.LAB_MATH e window.LAB_PLOT reais.
   • CFIS:   MRUV (Plano Inclinado) + Pêndulo Simples
   • CFIS 2: Teorema de Stevin + Dilatação Linear (Alumínio)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function byId(id) { return document.getElementById(id); }

  function isCFIS2() {
    var cfg = window.CFIS_CONFIG || {};
    return /II|2/.test(String(cfg.sigla || ''));
  }

  function siglaCurso() {
    return isCFIS2() ? 'CFIS II' : 'CFIS';
  }

  function getSlides() {
    return Array.from(document.querySelectorAll('.pitch-deck .conceito-slide'));
  }

  function getSlideIndexAtual() {
    var slides = getSlides();
    var idx = slides.findIndex(function (s) { return s.classList.contains('slide-atual'); });
    return idx >= 0 ? idx : 0;
  }

  function irParaSlide(idx) {
    var slides = getSlides();
    if (idx < 0 || idx >= slides.length) return;
    if (document.body.classList.contains('modo-projetor')) {
      var dot = document.querySelector('#cfis-slide-bar [data-slide-goto="' + idx + '"]');
      if (dot) dot.click();
    } else {
      slides[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    syncCapaClass();
  }

  /* -----------------------------------------------------------------------
     0) CONTROLE DISCRETO DE TELA CHEIA (igual ao pitch.html)
     ----------------------------------------------------------------------- */
  var cornerCtrl = null;
  var cornerInd = null;
  var cornerPrev = null;
  var cornerNext = null;

  function construirCornerCtrl() {
    if (cornerCtrl) return;
    cornerCtrl = document.createElement('div');
    cornerCtrl.id = 'pitch-corner-ctrl';
    cornerCtrl.className = 'pitch-corner-ctrl';
    cornerCtrl.setAttribute('aria-label', 'Navegação discreta de slides');
    cornerCtrl.innerHTML =
      '<button type="button" id="pitch-corner-prev" title="Anterior (←)" aria-label="Slide anterior">‹</button>' +
      '<span class="pitch-corner-ind" id="pitch-corner-ind">1/10</span>' +
      '<button type="button" id="pitch-corner-next" title="Próximo (→)" aria-label="Próximo slide">›</button>' +
      '<button type="button" id="pitch-corner-exit" title="Sair da tela cheia (Esc)" aria-label="Sair da tela cheia">×</button>';
    document.body.appendChild(cornerCtrl);
    cornerInd = byId('pitch-corner-ind');
    cornerPrev = byId('pitch-corner-prev');
    cornerNext = byId('pitch-corner-next');

    cornerPrev.addEventListener('click', function () { irParaSlide(getSlideIndexAtual() - 1); });
    cornerNext.addEventListener('click', function () { irParaSlide(getSlideIndexAtual() + 1); });
    byId('pitch-corner-exit').addEventListener('click', function () {
      if (window.CFIS && window.CFIS.alternarModoProjetor) window.CFIS.alternarModoProjetor(false);
    });
  }

  function syncCapaClass() {
    var emProj = document.body.classList.contains('modo-projetor');
    var idx = getSlideIndexAtual();
    var total = getSlides().length || 1;
    document.body.classList.toggle('pitch-na-capa', emProj && idx === 0);
    if (cornerInd) cornerInd.textContent = (idx + 1) + '/' + total;
    if (cornerPrev) cornerPrev.disabled = (idx <= 0);
    if (cornerNext) cornerNext.disabled = (idx >= total - 1);
  }

  /* -----------------------------------------------------------------------
     1) UTILITÁRIOS DE CÁLCULO COM LAB_MATH REAL
     ----------------------------------------------------------------------- */
  function calcularDataset(cfg) {
    var M = window.LAB_MATH;
    if (!M) return null;
    var pontos = [];
    var erros = [];

    (cfg.linhas || []).forEach(function (l, i) {
      var rx = M.parseNumeroBr(l.x);
      var ry = M.parseNumeroBr(l.y);
      var rdy = M.parseNumeroBr(l.dy);
      if (!isFinite(rx) || !isFinite(ry)) {
        erros.push('Linha ' + (i + 1) + ': valor inválido.');
        return;
      }
      var tx = M.transformar(rx, cfg.transX);
      var ty = M.transformar(ry, cfg.transY);
      if (!tx.ok) { erros.push('Linha ' + (i + 1) + ' (X): ' + tx.erro); return; }
      if (!ty.ok) { erros.push('Linha ' + (i + 1) + ' (Y): ' + ty.erro); return; }
      var tdy = NaN;
      if (isFinite(rdy) && rdy > 0) {
        if (cfg.transY === 'x2') tdy = Math.abs(2 * ry * rdy);
        else if (cfg.transY === 'sqrt' && ry > 0) tdy = Math.abs(rdy / (2 * Math.sqrt(ry)));
        else if (cfg.transY === 'inv' && ry !== 0) tdy = Math.abs(rdy / (ry * ry));
        else if (cfg.transY === 'ln' && ry > 0) tdy = Math.abs(rdy / ry);
        else tdy = rdy;
      }
      pontos.push({ linha: i + 1, x: rx, y: ry, dy: rdy, tx: tx.valor, ty: ty.valor, tdy: tdy });
    });

    var reg = M.regressaoLinear(pontos, !!cfg.forcarOrigem);
    return {
      titulo: cfg.titulo,
      pontos: pontos,
      regressao: reg,
      erros: erros,
      rotuloX: M.rotuloTransformado(cfg.nomeX, cfg.unidadeX, cfg.transX),
      rotuloY: M.rotuloTransformado(cfg.nomeY, cfg.unidadeY, cfg.transY),
      forcarOrigem: !!cfg.forcarOrigem,
      mostrarBarras: cfg.mostrarBarras !== false
    };
  }

  function gerarTextoResumo(estado) {
    var M = window.LAB_MATH;
    var reg = estado && estado.regressao;
    if (!M || !reg || !reg.ok) return 'Ajuste inválido.';
    var sinal = reg.b >= 0 ? ' + ' : ' - ';
    var eq = estado.forcarOrigem
      ? ('y = ' + M.formatarNumero(reg.a, 4) + ' * x')
      : ('y = ' + M.formatarNumero(reg.a, 4) + ' * x' + sinal + M.formatarNumero(Math.abs(reg.b), 4));

    return [
      siglaCurso() + ' — Laboratório de Dados (Resumo Técnico)',
      'Experimento: ' + estado.titulo,
      'Eixo X: ' + estado.rotuloX,
      'Eixo Y: ' + estado.rotuloY,
      'Pontos válidos (n): ' + reg.n,
      'Ajuste linear: ' + eq,
      'Coef. angular (a): ' + M.formatarNumero(reg.a, 4) + ' ± ' + M.formatarNumero(reg.sigmaA, 4),
      'Coef. linear (b): ' + (estado.forcarOrigem ? '0 (forçado na origem)' : (M.formatarNumero(reg.b, 4) + ' ± ' + M.formatarNumero(reg.sigmaB, 4))),
      'R²: ' + M.formatarNumero(reg.r2, 4),
      'Desvio residual (σy): ' + M.formatarNumero(reg.syRes, 4),
      'Autor: Prof. Dr. Pedro Ivo Brasil'
    ].join('\n');
  }

  function anexarTooltipCanvas(canvas, tipEl, getEstado, setHover) {
    if (!canvas || !tipEl) return;
    canvas.addEventListener('mousemove', function (ev) {
      var hit = window.LAB_PLOT && window.LAB_PLOT.detectarPonto(canvas, ev.clientX, ev.clientY);
      var est = getEstado();
      if (hit && est) {
        setHover(hit.idx);
        var M = window.LAB_MATH;
        var reg = est.regressao;
        var resLine = '';
        if (reg && reg.ok) {
          var yHat = reg.a * hit.ponto.tx + reg.b;
          var resid = hit.ponto.ty - yHat;
          resLine = '<br>ŷ = ' + M.formatarNumero(yHat, 4) + '<br>resíduo = ' + M.formatarNumero(resid, 4);
        }
        tipEl.innerHTML =
          '<strong>Ponto #' + hit.ponto.linha + '</strong><br>' +
          'X = ' + M.formatarNumero(hit.ponto.tx, 4) + '<br>' +
          'Y = ' + M.formatarNumero(hit.ponto.ty, 4) +
          resLine;
        tipEl.style.display = 'block';
        tipEl.style.left = Math.min(Math.max(8, canvas.clientWidth - 172), hit.px + 12) + 'px';
        tipEl.style.top = Math.max(8, hit.py - 14) + 'px';
      } else {
        tipEl.style.display = 'none';
        setHover(null);
      }
    });
    canvas.addEventListener('mouseleave', function () {
      tipEl.style.display = 'none';
      setHover(null);
    });
  }

  /* -----------------------------------------------------------------------
     2) ATALHOS DE NAVEGAÇÃO E SUB-ABAS
     ----------------------------------------------------------------------- */
  function iniciarAtalhos() {
    document.querySelectorAll('[data-pitch-goto]').forEach(function (el) {
      el.addEventListener('click', function () {
        var idx = parseInt(el.getAttribute('data-pitch-goto'), 10);
        if (!isNaN(idx)) irParaSlide(idx);
      });
    });

    document.addEventListener('keydown', function (ev) {
      if (!document.body.classList.contains('modo-projetor')) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select') return;
      if (ev.key === 'ArrowRight' || ev.key === 'PageDown') {
        syncCapaClass();
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        syncCapaClass();
      }
    });
  }

  /* -----------------------------------------------------------------------
     3) SLIDE 3 — PLAYGROUND DAS 3 ENTRADAS (Tabela | Lote | Repetidas)
     ----------------------------------------------------------------------- */
  function iniciarPlaygroundEntrada() {
    var btns = Array.from(document.querySelectorAll('[data-plab-in-tab]'));
    var panels = Array.from(document.querySelectorAll('[data-plab-in-panel]'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-plab-in-tab');
        btns.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        panels.forEach(function (p) { p.classList.toggle('ativo', p.getAttribute('data-plab-in-panel') === k); });
      });
    });

    var btnLote = byId('plab-demo-lote-btn');
    var txtLote = byId('plab-demo-lote-txt');
    var outLote = byId('plab-demo-lote-out');
    if (btnLote && txtLote && outLote) {
      var rodarLote = function () {
        var M = window.LAB_MATH;
        var linhas = String(txtLote.value || '').trim().split(/\r?\n/);
        var parsed = [];
        var ignoradas = 0;
        linhas.forEach(function (ln) {
          var l = ln.trim();
          if (!l) return;
          var partes = l.split(/\t|;|\s{2,}/).map(function (s) { return s.trim(); });
          if (partes.length < 2 || !isFinite(M.parseNumeroBr(partes[0])) || !isFinite(M.parseNumeroBr(partes[1]))) {
            ignoradas++;
            return;
          }
          parsed.push({
            x: partes[0],
            y: partes[1],
            dy: partes[2] && isFinite(M.parseNumeroBr(partes[2])) ? partes[2] : '—'
          });
        });
        if (!parsed.length) {
          outLote.innerHTML = '<div class="callout callout-amber" style="margin-top:0.5rem;font-size:0.8rem;">Nenhum par numérico válido encontrado.</div>';
          return;
        }
        var rows = parsed.map(function (p, i) {
          return '<tr><td>#' + (i + 1) + '</td><td>' + p.x + '</td><td>' + p.y + '</td><td>' + p.dy + '</td></tr>';
        }).join('');
        outLote.innerHTML =
          '<p class="text-sec" style="font-size:0.78rem;margin:0.45rem 0 0.35rem;"><strong>' + parsed.length + ' pontos lidos</strong>' + (ignoradas ? ' (' + ignoradas + ' cabeçalho/linha ignorada)' : '') + ':</p>' +
          '<div class="plab-mini-table-wrap"><table class="plab-mini-table"><thead><tr><th>#</th><th>X</th><th>Y</th><th>± Δy</th></tr></thead><tbody>' + rows + '</tbody></table></div>';
      };
      btnLote.addEventListener('click', rodarLote);
      rodarLote();
    }

    var btnRep = byId('plab-demo-rep-btn');
    var txtRep = byId('plab-demo-rep-txt');
    var outRep = byId('plab-demo-rep-out');
    if (btnRep && txtRep && outRep) {
      var rodarRep = function () {
        var M = window.LAB_MATH;
        var tokens = String(txtRep.value || '').split(/[\s;\n]+/).filter(Boolean);
        var vals = tokens.map(M.parseNumeroBr).filter(isFinite);
        var res = M.estatisticaRepetidas(vals);
        if (!res.ok) {
          outRep.innerHTML = '<div class="callout callout-amber" style="margin-top:0.5rem;font-size:0.8rem;">' + res.erro + '</div>';
          return;
        }
        outRep.innerHTML =
          '<div class="plab-stats-4" style="margin-top:0.55rem;">' +
            '<div class="plab-stat"><small>Leituras (n)</small><strong>' + res.n + '</strong></div>' +
            '<div class="plab-stat"><small>Média (x̄)</small><strong>' + M.formatarNumero(res.media, 4) + '</strong></div>' +
            '<div class="plab-stat"><small>Desvio Padrão (s)</small><strong>' + M.formatarNumero(res.desvioPadrao, 4) + '</strong></div>' +
            '<div class="plab-stat r2-verde"><small>Incerteza (s/√n)</small><strong>± ' + M.formatarNumero(res.incertezaMedia, 4) + '</strong></div>' +
          '</div>';
      };
      btnRep.addEventListener('click', rodarRep);
      rodarRep();
    }
  }

  /* -----------------------------------------------------------------------
     4) SLIDE 4 — EXPLORADOR INTERATIVO DAS 5 LINEARIZAÇÕES
     ----------------------------------------------------------------------- */
  var TRANS_INFO = {
    orig: {
      nome: 'Original (x ou y)',
      formula: 'u = v',
      dominio: 'Qualquer número real',
      propY: 'Δu = Δy (inalterada)',
      uso: isCFIS2() ? 'Stevin (p × h), Lei de Hooke (F × Δx), Dilatação (ΔL × ΔT) e Calorimetria (Q × ΔT).' : 'MRU (s × t) e Lei de Hooke (F × Δx).',
      testeOk: 2.5,
      testeRuim: null,
      exemploRuim: 'Sem restrição numérica.'
    },
    x2: {
      nome: 'Quadrado (x² ou y²)',
      formula: 'u = v²',
      dominio: 'Qualquer número real',
      propY: 'Δ(y²) ≈ |2·y·Δy|',
      uso: isCFIS2() ? 'Energia cinética (E<sub>c</sub> × v²) e 3ª Lei de Kepler (T² × a³).' : 'MRUV (Δs × t²) e Queda Livre (h × t²).',
      testeOk: 0.80,
      testeRuim: null,
      exemploRuim: 'Sem restrição numérica (mas atenção: negativo vira positivo!).'
    },
    sqrt: {
      nome: 'Raiz quadrada (√x ou √y)',
      formula: 'u = √v',
      dominio: 'Exige v ≥ 0',
      propY: 'Δ(√y) ≈ Δy / (2·√y)',
      uso: isCFIS2() ? 'Jato de Torricelli (v × √h) e velocidade de escape.' : 'Pêndulo Simples (T × √L) e tempo de queda (t × √h).',
      testeOk: 0.64,
      testeRuim: -0.5,
      exemploRuim: 'v = −0,5 → alerta vermelho: exige valor ≥ 0!'
    },
    inv: {
      nome: 'Inverso (1/x ou 1/y)',
      formula: 'u = 1 / v',
      dominio: 'Exige v ≠ 0',
      propY: 'Δ(1/y) ≈ Δy / y²',
      uso: isCFIS2() ? 'Lei de Boyle (p × 1/V) e campo gravitacional (g × 1/r²).' : 'Relações inversas (t × 1/v em distância fixa).',
      testeOk: 2.0,
      testeRuim: 0,
      exemploRuim: 'v = 0 → alerta vermelho: divisão por zero!'
    },
    ln: {
      nome: 'Logaritmo natural ln(x ou y)',
      formula: 'u = ln(v)',
      dominio: 'Exige v > 0',
      propY: 'Δ(ln y) ≈ Δy / y',
      uso: isCFIS2() ? 'Resfriamento de Newton e leis de potência (Kepler ln–ln).' : 'Arrasto exponencial e leis de potência (descobrir expoente n).',
      testeOk: 2.718,
      testeRuim: 0,
      exemploRuim: 'v = 0 ou −1 → alerta vermelho: exige valor > 0!'
    }
  };

  function iniciarExploradorLinearizacao() {
    var btns = Array.from(document.querySelectorAll('[data-plab-trans]'));
    var box = byId('plab-trans-detalhe');
    if (!btns.length || !box || !window.LAB_MATH) return;

    function mostrar(tipo) {
      var M = window.LAB_MATH;
      var info = TRANS_INFO[tipo];
      if (!info) return;
      btns.forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-plab-trans') === tipo); });
      var okRes = M.transformar(info.testeOk, tipo);
      var badRes = info.testeRuim !== null ? M.transformar(info.testeRuim, tipo) : null;
      box.innerHTML =
        '<div class="plab-split-eq" style="margin-top:0;">' +
          '<div class="plab-wire-box" style="margin:0;">' +
            '<strong>' + info.nome + ' — <code>' + info.formula + '</code></strong>' +
            '<div>Domínio: <strong>' + info.dominio + '</strong></div>' +
            '<div>Propagação automática em Y: <code>' + info.propY + '</code></div>' +
            '<div style="margin-top:0.25rem;">Quando usar: ' + info.uso + '</div>' +
          '</div>' +
          '<div class="plab-wire-box green" style="margin:0;">' +
            '<strong>Teste real no motor LAB_MATH</strong>' +
            '<div>Entrada válida <code>' + M.formatarNumero(info.testeOk, 3) + '</code> → <code>' + M.formatarNumero(okRes.valor, 4) + '</code> <span class="plab-badge-ok">OK</span></div>' +
            (badRes
              ? '<div style="margin-top:0.3rem;">Entrada inválida <code>' + M.formatarNumero(info.testeRuim, 2) + '</code> → <span class="plab-badge-err">' + badRes.erro + '</span></div>'
              : '<div style="margin-top:0.3rem;color:var(--text-sec);">' + info.exemploRuim + '</div>') +
          '</div>' +
        '</div>';
    }

    btns.forEach(function (b) {
      b.addEventListener('click', function () { mostrar(b.getAttribute('data-plab-trans')); });
    });
    mostrar('orig');
  }

  /* -----------------------------------------------------------------------
     5) SLIDE 5 — R² ENGANOSO VS. LINEARIZADO (LAB_PLOT REAL)
     ----------------------------------------------------------------------- */
  var r2Demo = { linearizado: false, estado: null, hoverIdx: null };

  function configR2Demo() {
    return {
      titulo: r2Demo.linearizado ? 'Ajuste Correto — Δs × t² (Linearizado)' : 'Armadilha do R² — Δs × t (Parábola!)',
      nomeX: 't',
      unidadeX: 's',
      nomeY: 'Δs',
      unidadeY: 'm',
      transX: r2Demo.linearizado ? 'x2' : 'orig',
      transY: 'orig',
      forcarOrigem: r2Demo.linearizado,
      mostrarBarras: true,
      linhas: [
        { x: '0,40', y: '0,10', dy: '0,01' },
        { x: '0,58', y: '0,20', dy: '0,01' },
        { x: '0,71', y: '0,30', dy: '0,01' },
        { x: '0,81', y: '0,40', dy: '0,02' },
        { x: '0,92', y: '0,50', dy: '0,02' },
        { x: '1,00', y: '0,60', dy: '0,02' },
        { x: '1,09', y: '0,70', dy: '0,02' }
      ]
    };
  }

  function renderR2Demo() {
    var canvas = byId('plab-r2-canvas');
    var stats = byId('plab-r2-stats');
    var msg = byId('plab-r2-msg');
    if (!canvas || !window.LAB_MATH || !window.LAB_PLOT) return;
    var M = window.LAB_MATH;
    var cfg = configR2Demo();
    var est = calcularDataset(cfg);
    r2Demo.estado = est;
    window.LAB_PLOT.renderizar(canvas, est, r2Demo.hoverIdx);
    if (!r2Demo._temaBound && window.CFIS && typeof window.CFIS.aoMudarTema === 'function') {
      r2Demo._temaBound = true;
      window.CFIS.aoMudarTema(function () {
        if (typeof renderizarR2 === 'function') renderizarR2();
        Object.keys(estadosEx).forEach(function (sl) {
          var cv = byId('plab-ex' + sl + '-canvas');
          if (cv && estadosEx[sl] && estadosEx[sl].ultimo) window.LAB_PLOT.renderizar(cv, estadosEx[sl].ultimo, estadosEx[sl].hoverIdx);
        });
      });
    }

    var reg = est.regressao;
    if (stats && reg && reg.ok) {
      stats.innerHTML =
        '<div class="plab-stat ' + reg.qualidade.classe + '"><small>R²</small><strong>' + M.formatarNumero(reg.r2, 4) + '</strong><span>' + (r2Demo.linearizado ? 'Reta verdadeira' : 'Verde, mas enganoso!') + '</span></div>' +
        '<div class="plab-stat"><small>Desvio Residual (σy)</small><strong>' + M.formatarNumero(reg.syRes, 4) + ' m</strong><span>' + (r2Demo.linearizado ? '5× menor!' : '5× maior (curva)') + '</span></div>';
    }
    if (msg && reg && reg.ok) {
      if (r2Demo.linearizado) {
        msg.className = 'plab-phys-box';
        msg.innerHTML = '<strong>Agora sim:</strong> ao linearizar em <code>t²</code>, os pontos caem ao acaso em cima da reta, o desvio residual <code>σy</code> cai ~5× e o ajuste é fisicamente coerente. Passe o mouse sobre cada ponto para conferir o resíduo!';
      } else {
        msg.className = 'plab-phys-box warn';
        msg.innerHTML = '<strong>Olhe o perigo:</strong> mesmo com <code>R² = ' + M.formatarNumero(reg.r2, 4) + '</code> (selo verde!), os pontos formam um “U” claro (pontas acima da reta, meio abaixo) e o intercepto dá <code>b = ' + M.formatarNumero(reg.b, 3) + ' m</code>. <em>Nunca olhe só o R²!</em>';
      }
    }
  }

  function iniciarR2Demo() {
    var bBruto = byId('plab-r2-bruto');
    var bLin = byId('plab-r2-lin');
    var canvas = byId('plab-r2-canvas');
    var tip = byId('plab-r2-tip');
    if (!canvas) return;
    if (bBruto) bBruto.addEventListener('click', function () {
      r2Demo.linearizado = false;
      bBruto.classList.add('ativo');
      if (bLin) bLin.classList.remove('ativo');
      renderR2Demo();
    });
    if (bLin) bLin.addEventListener('click', function () {
      r2Demo.linearizado = true;
      bLin.classList.add('ativo');
      if (bBruto) bBruto.classList.remove('ativo');
      renderR2Demo();
    });
    anexarTooltipCanvas(canvas, tip, function () { return r2Demo.estado; }, function (idx) {
      if (r2Demo.hoverIdx !== idx) {
        r2Demo.hoverIdx = idx;
        window.LAB_PLOT.renderizar(canvas, r2Demo.estado, idx);
      }
    });
    renderR2Demo();
  }

  /* -----------------------------------------------------------------------
     6 & 7) OS 2 EXEMPLOS COMPLETOS REAIS (personalizados por CFIS / CFIS II)
     ----------------------------------------------------------------------- */
  var EXEMPLOS = isCFIS2() ? [
    {
      slot: 1,
      id: 'stevin',
      preset: 'stevin',
      titulo: 'Teorema de Stevin — Pressão × Profundidade (Água)',
      nomeX: 'h', unidadeX: 'm',
      nomeY: 'p', unidadeY: 'kPa',
      transPadrao: 'orig',
      transAlt: null,
      forcarOrigemPadrao: false,
      linhas: [
        { x: '0,10', y: '102,2', dy: '0,3' },
        { x: '0,25', y: '103,7', dy: '0,3' },
        { x: '0,40', y: '105,2', dy: '0,3' },
        { x: '0,60', y: '107,1', dy: '0,4' },
        { x: '0,80', y: '109,2', dy: '0,4' },
        { x: '1,00', y: '111,0', dy: '0,4' }
      ],
      avaliarFisica: function (est, cfg) {
        var M = window.LAB_MATH;
        var reg = est.regressao;
        if (!reg || !reg.ok) return { warn: true, html: 'Ajuste inválido.' };
        var rho = (reg.a * 1000) / 9.81;
        var sRho = (reg.sigmaA * 1000) / 9.81;
        var errPct = ((rho - 1000) / 1000) * 100;
        if (cfg.forcarOrigem) {
          return {
            warn: true,
            html: '<strong>ERRO FÍSICO!</strong> Ao forçar a reta na origem você ignora a pressão atmosférica <code>p₀ ≈ 101,3 kPa</code>! A densidade salta para <strong>' + M.formatarNumero(rho, 0) + ' kg/m³</strong> (erro de ' + M.formatarNumero(errPct, 0) + '%) e <code>R²</code> despenca para <strong>' + M.formatarNumero(reg.r2, 3) + '</strong>. Desmarque “Forçar origem”!'
          };
        }
        return {
          warn: false,
          html: '<strong>Resultado físico:</strong> como <code>p = p₀ + ρ·g·h</code>, obtemos <code>p₀ = b = ' + M.formatarNumero(reg.b, 2) + ' ± ' + M.formatarNumero(reg.sigmaB, 2) + ' kPa</code> e <code>ρ = a·1000/g = </code><strong>' + M.formatarNumero(rho, 1) + ' ± ' + M.formatarNumero(sRho, 1) + ' kg/m³</strong> (água ref. 1000 kg/m³ → erro de <strong>' + M.formatarNumero(Math.abs(errPct), 2) + '%</strong>).'
        };
      }
    },
    {
      slot: 2,
      id: 'dilatacao',
      preset: 'dilatacao',
      titulo: 'Dilatação Linear — ΔL × ΔT (Alumínio, L₀ = 1,00 m)',
      nomeX: 'ΔT', unidadeX: '°C',
      nomeY: 'ΔL', unidadeY: 'mm',
      transPadrao: 'orig',
      transAlt: null,
      forcarOrigemPadrao: true,
      linhas: [
        { x: '10', y: '0,23', dy: '0,03' },
        { x: '20', y: '0,45', dy: '0,03' },
        { x: '30', y: '0,68', dy: '0,04' },
        { x: '40', y: '0,92', dy: '0,04' },
        { x: '50', y: '1,13', dy: '0,04' },
        { x: '60', y: '1,36', dy: '0,05' }
      ],
      avaliarFisica: function (est, cfg) {
        var M = window.LAB_MATH;
        var reg = est.regressao;
        if (!reg || !reg.ok) return { warn: true, html: 'Ajuste inválido.' };
        var alpha = (reg.a / 1000) * 1e6;
        var sAlpha = (reg.sigmaA / 1000) * 1e6;
        var errPct = ((alpha - 23.0) / 23.0) * 100;
        var bTxt = cfg.forcarOrigem
          ? 'Origem fixada (<code>ΔL = 0</code> quando <code>ΔT = 0</code>).'
          : 'Diagnóstico do zero do comparador: <code>b = ' + M.formatarNumero(reg.b, 3) + ' ± ' + M.formatarNumero(reg.sigmaB, 3) + ' mm</code> (estatisticamente compatível com zero!).';
        return {
          warn: false,
          html: '<strong>Resultado físico (L₀ = 1000 mm):</strong> <code>α = a / L₀ = </code><strong>(' + M.formatarNumero(alpha, 2) + ' ± ' + M.formatarNumero(sAlpha, 2) + ') × 10⁻⁶ °C⁻¹</strong> (Alumínio ref. 23,0 × 10⁻⁶ °C⁻¹ → erro de <strong>' + M.formatarNumero(Math.abs(errPct), 2) + '%</strong>). ' + bTxt
        };
      }
    }
  ] : [
    {
      slot: 1,
      id: 'mruv',
      preset: 'mruv',
      titulo: 'MRUV — Plano Inclinado (θ = 10°, esfera maciça)',
      nomeX: 't', unidadeX: 's',
      nomeY: 'Δs', unidadeY: 'm',
      transPadrao: 'x2',
      transAlt: 'orig',
      rotuloTransPadrao: 't² (linearizado)',
      rotuloTransAlt: 't (bruto)',
      forcarOrigemPadrao: true,
      linhas: [
        { x: '0,40', y: '0,10', dy: '0,01' },
        { x: '0,58', y: '0,20', dy: '0,01' },
        { x: '0,71', y: '0,30', dy: '0,01' },
        { x: '0,81', y: '0,40', dy: '0,02' },
        { x: '0,92', y: '0,50', dy: '0,02' },
        { x: '1,00', y: '0,60', dy: '0,02' },
        { x: '1,09', y: '0,70', dy: '0,02' }
      ],
      avaliarFisica: function (est, cfg) {
        var M = window.LAB_MATH;
        var reg = est.regressao;
        if (!reg || !reg.ok) return { warn: true, html: 'Ajuste inválido.' };
        if (cfg.transX !== 'x2') {
          return {
            warn: true,
            html: '<strong>Curva detectada!</strong> No eixo <code>t</code> bruto a relação é parabólica (<code>Δs = ½·a·t²</code>). Mesmo com <code>R² = ' + M.formatarNumero(reg.r2, 4) + '</code>, a inclinação <em>não</em> é <code>a/2</code> e <code>b = ' + M.formatarNumero(reg.b, 3) + ' m</code> não faz sentido. Troque para <strong>t² (linearizado)</strong>!'
          };
        }
        var aMruv = 2 * reg.a;
        var sA = 2 * reg.sigmaA;
        var refRol = 9.81 * (5 / 7) * Math.sin(10 * Math.PI / 180);
        var errPct = ((aMruv - refRol) / refRol) * 100;
        return {
          warn: false,
          html: '<strong>Resultado físico:</strong> como <code>Δs = (a/2)·t²</code>, <code>a = 2·(inclinação) = </code><strong>' + M.formatarNumero(aMruv, 3) + ' ± ' + M.formatarNumero(sA, 3) + ' m/s²</strong>. Comparando com esfera maciça rolando sem deslizar (<code>⁵⁄₇·g·sen 10° = ' + M.formatarNumero(refRol, 3) + ' m/s²</code>), a diferença é de apenas <strong>' + M.formatarNumero(Math.abs(errPct), 1) + '%</strong> (pequenas perdas por atrito).'
        };
      }
    },
    {
      slot: 2,
      id: 'pendulo',
      preset: 'pendulo',
      titulo: 'Pêndulo Simples — Período × Comprimento (10T/10)',
      nomeX: 'L', unidadeX: 'm',
      nomeY: 'T', unidadeY: 's',
      transPadrao: 'sqrt',
      transAlt: 'orig',
      rotuloTransPadrao: '√L (linearizado)',
      rotuloTransAlt: 'L (bruto)',
      forcarOrigemPadrao: true,
      linhas: [
        { x: '0,20', y: '0,90', dy: '0,02' },
        { x: '0,35', y: '1,19', dy: '0,02' },
        { x: '0,50', y: '1,43', dy: '0,02' },
        { x: '0,65', y: '1,62', dy: '0,02' },
        { x: '0,80', y: '1,79', dy: '0,02' },
        { x: '1,00', y: '2,02', dy: '0,02' },
        { x: '1,20', y: '2,21', dy: '0,02' }
      ],
      avaliarFisica: function (est, cfg) {
        var M = window.LAB_MATH;
        var reg = est.regressao;
        if (!reg || !reg.ok) return { warn: true, html: 'Ajuste inválido.' };
        if (cfg.transX !== 'sqrt') {
          return {
            warn: true,
            html: '<strong>Atenção à curva!</strong> A relação <code>T ∝ √L</code> não é reta em <code>L</code> bruto: observe <code>b = ' + M.formatarNumero(reg.b, 3) + ' s</code> (um pêndulo de comprimento zero teria período de quase ¾ s!). Clique em <strong>√L (linearizado)</strong>.'
          };
        }
        var g = (4 * Math.PI * Math.PI) / (reg.a * reg.a);
        var sg = g * 2 * (reg.sigmaA / reg.a);
        var errPct = ((g - 9.81) / 9.81) * 100;
        return {
          warn: false,
          html: '<strong>Resultado físico:</strong> como <code>T = (2π/√g)·√L</code>, isolamos <code>g = 4π²/a² = </code><strong>' + M.formatarNumero(g, 2) + ' ± ' + M.formatarNumero(sg, 2) + ' m/s²</strong> (ref. 9,81 m/s² → erro de <strong>' + M.formatarNumero(Math.abs(errPct), 2) + '%</strong>). Alternativa equivalente: plotar <code>T² × L</code>!'
        };
      }
    }
  ];

  var estadosEx = {};

  function renderExemplo(ex) {
    var st = estadosEx[ex.slot];
    var canvas = byId('plab-ex' + ex.slot + '-canvas');
    var eqBox = byId('plab-ex' + ex.slot + '-eq');
    var stats = byId('plab-ex' + ex.slot + '-stats');
    var phys = byId('plab-ex' + ex.slot + '-phys');
    if (!canvas || !st || !window.LAB_MATH || !window.LAB_PLOT) return;

    var M = window.LAB_MATH;
    var est = calcularDataset({
      titulo: ex.titulo,
      nomeX: ex.nomeX,
      unidadeX: ex.unidadeX,
      nomeY: ex.nomeY,
      unidadeY: ex.unidadeY,
      transX: st.transX,
      transY: 'orig',
      forcarOrigem: st.forcarOrigem,
      mostrarBarras: st.mostrarBarras,
      linhas: ex.linhas
    });
    st.ultimo = est;
    window.LAB_PLOT.renderizar(canvas, est, st.hoverIdx);

    var reg = est.regressao;
    if (eqBox && reg && reg.ok) {
      var sinal = reg.b >= 0 ? ' + ' : ' − ';
      var eq = st.forcarOrigem
        ? ('y = (' + M.formatarNumero(reg.a, 4) + ') · x')
        : ('y = (' + M.formatarNumero(reg.a, 4) + ') · x' + sinal + M.formatarNumero(Math.abs(reg.b), 4));
      var bClass = reg.r2 >= 0.98 ? 'plab-badge-ok' : (reg.r2 >= 0.90 ? 'plab-badge-warn' : 'plab-badge-err');
      eqBox.innerHTML = '<span>' + eq + '</span><span class="' + bClass + '">R² = ' + M.formatarNumero(reg.r2, 4) + '</span>';
    }
    if (stats && reg && reg.ok) {
      stats.innerHTML =
        '<div class="plab-stat"><small>Coef. Angular (a)</small><strong>' + M.formatarNumero(reg.a, 4) + '</strong><span>± σa = ' + M.formatarNumero(reg.sigmaA, 4) + '</span></div>' +
        '<div class="plab-stat"><small>Coef. Linear (b)</small><strong>' + (st.forcarOrigem ? '0 (fixo)' : M.formatarNumero(reg.b, 4)) + '</strong><span>' + (st.forcarOrigem ? 'Na origem' : '± σb = ' + M.formatarNumero(reg.sigmaB, 4)) + '</span></div>' +
        '<div class="plab-stat ' + reg.qualidade.classe + '"><small>Determinação (R²)</small><strong>' + M.formatarNumero(reg.r2, 4) + '</strong><span>n = ' + reg.n + ' pontos</span></div>' +
        '<div class="plab-stat"><small>Desvio Residual (σy)</small><strong>' + M.formatarNumero(reg.syRes, 4) + '</strong><span>' + est.rotuloY + '</span></div>';
    }
    if (phys) {
      var av = ex.avaliarFisica(est, st);
      phys.className = 'plab-phys-box' + (av.warn ? ' warn' : '');
      phys.innerHTML = av.html;
    }
    atualizarResumoSlide();
  }

  function iniciarExemplos() {
    EXEMPLOS.forEach(function (ex) {
      estadosEx[ex.slot] = {
        transX: ex.transPadrao,
        forcarOrigem: ex.forcarOrigemPadrao,
        mostrarBarras: true,
        hoverIdx: null,
        ultimo: null
      };

      var canvas = byId('plab-ex' + ex.slot + '-canvas');
      var tip = byId('plab-ex' + ex.slot + '-tip');
      var tbody = byId('plab-ex' + ex.slot + '-tbody');

      if (tbody) {
        tbody.innerHTML = ex.linhas.map(function (l, i) {
          return '<tr><td>#' + (i + 1) + '</td><td>' + l.x + '</td><td>' + l.y + '</td><td>± ' + l.dy + '</td></tr>';
        }).join('');
      }

      var bTrans = byId('plab-ex' + ex.slot + '-trans');
      if (bTrans && ex.transAlt) {
        bTrans.addEventListener('click', function () {
          var st = estadosEx[ex.slot];
          st.transX = st.transX === ex.transPadrao ? ex.transAlt : ex.transPadrao;
          bTrans.classList.toggle('ativo', st.transX === ex.transPadrao);
          bTrans.textContent = st.transX === ex.transPadrao ? ('Eixo: ' + ex.rotuloTransPadrao) : ('Eixo: ' + ex.rotuloTransAlt);
          renderExemplo(ex);
        });
      }

      var bOrig = byId('plab-ex' + ex.slot + '-origem');
      if (bOrig) {
        bOrig.addEventListener('click', function () {
          var st = estadosEx[ex.slot];
          st.forcarOrigem = !st.forcarOrigem;
          bOrig.classList.toggle('ativo', st.forcarOrigem);
          bOrig.textContent = st.forcarOrigem ? 'Reta na origem: SIM' : 'Reta na origem: NÃO';
          renderExemplo(ex);
        });
      }

      var bBarras = byId('plab-ex' + ex.slot + '-barras');
      if (bBarras) {
        bBarras.addEventListener('click', function () {
          var st = estadosEx[ex.slot];
          st.mostrarBarras = !st.mostrarBarras;
          bBarras.classList.toggle('ativo', st.mostrarBarras);
          bBarras.textContent = st.mostrarBarras ? 'Barras ± Δy: ON' : 'Barras ± Δy: OFF';
          renderExemplo(ex);
        });
      }

      var bPng = byId('plab-ex' + ex.slot + '-png');
      if (bPng) {
        bPng.addEventListener('click', function () {
          var st = estadosEx[ex.slot];
          if (st && st.ultimo && window.LAB_PLOT) {
            window.LAB_PLOT.exportarPNG2x(st.ultimo, siglaCurso().toLowerCase().replace(/\s+/g, '') + '-' + ex.id + '.png');
            if (window.CFIS) window.CFIS.mostrarAviso('Gráfico PNG 2x baixado com marca d\'água!');
          }
        });
      }

      anexarTooltipCanvas(canvas, tip, function () { return estadosEx[ex.slot].ultimo; }, function (idx) {
        var st = estadosEx[ex.slot];
        if (st.hoverIdx !== idx) {
          st.hoverIdx = idx;
          window.LAB_PLOT.renderizar(canvas, st.ultimo, idx);
        }
      });

      renderExemplo(ex);
    });
  }

  /* -----------------------------------------------------------------------
     8) SLIDE 8 — PRÉVIA DO RESUMO TÉCNICO & CÓPIA
     ----------------------------------------------------------------------- */
  var resumoSlotAtivo = 1;

  function atualizarResumoSlide() {
    var pre = byId('plab-resumo-pre');
    if (!pre) return;
    var st = estadosEx[resumoSlotAtivo];
    if (!st || !st.ultimo) return;
    pre.textContent = gerarTextoResumo(st.ultimo);
  }

  function iniciarResumoSlide() {
    var btns = Array.from(document.querySelectorAll('[data-plab-resumo-slot]'));
    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        resumoSlotAtivo = parseInt(btn.getAttribute('data-plab-resumo-slot'), 10) || 1;
        btns.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        atualizarResumoSlide();
      });
    });

    var btnCopy = byId('plab-btn-copiar-resumo');
    if (btnCopy) {
      btnCopy.addEventListener('click', function () {
        var st = estadosEx[resumoSlotAtivo];
        if (!st || !st.ultimo) return;
        var txt = gerarTextoResumo(st.ultimo);
        if (window.CFIS && window.CFIS.copiarTexto) {
          window.CFIS.copiarTexto(txt, 'Resumo técnico copiado!');
        }
      });
    }

    var btnPng = byId('plab-btn-baixar-resumo-png');
    if (btnPng) {
      btnPng.addEventListener('click', function () {
        var st = estadosEx[resumoSlotAtivo];
        var ex = EXEMPLOS.find(function (e) { return e.slot === resumoSlotAtivo; });
        if (st && st.ultimo && window.LAB_PLOT) {
          window.LAB_PLOT.exportarPNG2x(st.ultimo, siglaCurso().toLowerCase().replace(/\s+/g, '') + '-' + (ex ? ex.id : 'grafico') + '.png');
          if (window.CFIS) window.CFIS.mostrarAviso('Gráfico PNG 2x baixado com marca d\'água!');
        }
      });
    }

    atualizarResumoSlide();
  }

  /* -----------------------------------------------------------------------
     9) SLIDE 9 — CHECKLIST INTERATIVO PRÉ-ENTREGA
     ----------------------------------------------------------------------- */
  function iniciarChecklist() {
    var items = Array.from(document.querySelectorAll('[data-plab-check]'));
    var badge = byId('plab-check-prog');
    if (!items.length) return;
    function sync() {
      var ok = 0;
      items.forEach(function (lbl) {
        var cb = lbl.querySelector('input[type="checkbox"]');
        var marcado = !!(cb && cb.checked);
        lbl.classList.toggle('ok', marcado);
        if (marcado) ok++;
      });
      if (badge) badge.textContent = ok + ' / ' + items.length + ' itens verificados';
    }
    items.forEach(function (lbl) {
      var cb = lbl.querySelector('input[type="checkbox"]');
      if (cb) cb.addEventListener('change', sync);
    });
    sync();
  }

  /* -----------------------------------------------------------------------
     10) MODO EMBED, REDIMENSIONAMENTO E BOOT
     ----------------------------------------------------------------------- */
  function redrawAllPlots() {
    renderR2Demo();
    EXEMPLOS.forEach(renderExemplo);
  }

  function initEmbedMode() {
    var params;
    try { params = new URLSearchParams(window.location.search || ''); } catch (e) { return; }
    if (params.get('embed') !== '1') return;
    document.body.classList.add('pitch-embed');

    window.addEventListener('message', function (ev) {
      if (!ev || !ev.data || ev.data.type !== 'cfis-theme-sync') return;
      if (ev.data.theme === 'dark' || ev.data.theme === 'light') {
        document.documentElement.setAttribute('data-theme', ev.data.theme);
      }
    });
  }

  function init() {
    initEmbedMode();
    construirCornerCtrl();
    iniciarAtalhos();
    iniciarPlaygroundEntrada();
    iniciarExploradorLinearizacao();
    iniciarR2Demo();
    iniciarExemplos();
    iniciarResumoSlide();
    iniciarChecklist();
    syncCapaClass();

    window.addEventListener('resize', function () {
      window.setTimeout(redrawAllPlots, 60);
    });

    document.addEventListener('cfis:projetor', function () {
      syncCapaClass();
      window.setTimeout(function () {
        redrawAllPlots();
        syncCapaClass();
      }, 120);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
