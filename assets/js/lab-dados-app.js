/* =========================================================================
   CFIS — Laboratório de Dados • Controlador da Interface
   Suporta presets via query string (?preset=mruv|mru|hooke|queda), colar em
   lote (Excel/Sheets/Phyphox), medidas repetidas e persistência local.
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_STORAGE = 'cfis_lab_dados_v1';
  var estado = {
    titulo: 'MRUV — Plano Inclinado (Phyphox)',
    nomeX: 't',
    unidadeX: 's',
    nomeY: 'Δs',
    unidadeY: 'm',
    transX: 'orig',
    transY: 'orig',
    forcarOrigem: false,
    mostrarBarras: true,
    nota: '',
    linhas: []
  };

  var ultimoCalculo = { pontos: [], regressao: null, erros: [], rotuloX: 'X', rotuloY: 'Y' };
  var hoverIdx = null;
  var ultimaEstatRep = null;

  function byId(id) { return document.getElementById(id); }

  function salvarLocal() {
    try {
      window.localStorage.setItem(CHAVE_STORAGE, JSON.stringify(estado));
    } catch (e) {}
  }

  function carregarLocal() {
    try {
      var raw = window.localStorage.getItem(CHAVE_STORAGE);
      if (!raw) return false;
      var parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.linhas) && parsed.linhas.length) {
        estado = Object.assign({}, estado, parsed);
        return true;
      }
    } catch (e) {}
    return false;
  }

  function aplicarPreset(presetId) {
    var p = window.LAB_MATH && window.LAB_MATH.PRESETS[presetId];
    if (!p) return false;
    estado = {
      titulo: p.titulo,
      nomeX: p.nomeX,
      unidadeX: p.unidadeX,
      nomeY: p.nomeY,
      unidadeY: p.unidadeY,
      transX: p.transX,
      transY: p.transY,
      forcarOrigem: !!p.forcarOrigem,
      mostrarBarras: true,
      nota: p.nota || '',
      linhas: p.linhas.map(function (l) { return { x: l.x, y: l.y, dy: l.dy || '' }; })
    };
    sincronizarCampos();
    renderizarTabela();
    recalcular();
    salvarLocal();
    return true;
  }

  function sincronizarCampos() {
    byId('lab-titulo').value = estado.titulo || '';
    byId('lab-nome-x').value = estado.nomeX || 'X';
    byId('lab-unid-x').value = estado.unidadeX || '';
    byId('lab-nome-y').value = estado.nomeY || 'Y';
    byId('lab-unid-y').value = estado.unidadeY || '';
    byId('lab-trans-x').value = estado.transX || 'orig';
    byId('lab-trans-y').value = estado.transY || 'orig';
    byId('lab-forcar-origem').checked = !!estado.forcarOrigem;
    byId('lab-mostrar-barras').checked = !!estado.mostrarBarras;
    var notaEl = byId('lab-preset-nota');
    if (notaEl) {
      if (estado.nota) {
        notaEl.textContent = estado.nota;
        notaEl.style.display = 'block';
      } else {
        notaEl.style.display = 'none';
      }
    }
  }

  function renderizarTabela() {
    var tbody = byId('lab-tbody');
    if (!tbody) return;
    tbody.innerHTML = '';

    estado.linhas.forEach(function (l, idx) {
      var tr = document.createElement('tr');
      tr.innerHTML =
        '<td><input type="text" data-idx="' + idx + '" data-campo="x" value="' + (l.x || '') + '" placeholder="0,0" /></td>' +
        '<td><input type="text" data-idx="' + idx + '" data-campo="y" value="' + (l.y || '') + '" placeholder="0,0" /></td>' +
        '<td><input type="text" data-idx="' + idx + '" data-campo="dy" value="' + (l.dy || '') + '" placeholder="0,0" /></td>' +
        '<td style="text-align:center;"><button type="button" class="btn-del-row" data-del="' + idx + '" title="Remover linha">✕</button></td>';
      tbody.appendChild(tr);
    });
  }

  function recalcular() {
    var M = window.LAB_MATH;
    if (!M) return;

    var pontos = [];
    var erros = [];

    estado.linhas.forEach(function (l, i) {
      var hasX = String(l.x || '').trim() !== '';
      var hasY = String(l.y || '').trim() !== '';
      if (!hasX && !hasY) return;
      var rx = M.parseNumeroBr(l.x);
      var ry = M.parseNumeroBr(l.y);
      var rdy = M.parseNumeroBr(l.dy);
      if (!isFinite(rx) || !isFinite(ry)) {
        erros.push('Linha ' + (i + 1) + ': valor numérico inválido.');
        return;
      }
      var tx = M.transformar(rx, estado.transX);
      var ty = M.transformar(ry, estado.transY);
      if (!tx.ok) {
        erros.push('Linha ' + (i + 1) + ' (X): ' + tx.erro);
        return;
      }
      if (!ty.ok) {
        erros.push('Linha ' + (i + 1) + ' (Y): ' + ty.erro);
        return;
      }
      var tdy = NaN;
      if (isFinite(rdy) && rdy > 0) {
        if (estado.transY === 'x2') tdy = Math.abs(2 * ry * rdy);
        else if (estado.transY === 'sqrt' && ry > 0) tdy = Math.abs(rdy / (2 * Math.sqrt(ry)));
        else if (estado.transY === 'inv' && ry !== 0) tdy = Math.abs(rdy / (ry * ry));
        else if (estado.transY === 'ln' && ry > 0) tdy = Math.abs(rdy / ry);
        else tdy = rdy;
      }
      pontos.push({ linha: i + 1, x: rx, y: ry, dy: rdy, tx: tx.valor, ty: ty.valor, tdy: tdy });
    });

    var reg = M.regressaoLinear(pontos, estado.forcarOrigem);
    var rotuloX = M.rotuloTransformado(estado.nomeX, estado.unidadeX, estado.transX);
    var rotuloY = M.rotuloTransformado(estado.nomeY, estado.unidadeY, estado.transY);

    ultimoCalculo = {
      titulo: estado.titulo,
      pontos: pontos,
      regressao: reg,
      erros: erros,
      rotuloX: rotuloX,
      rotuloY: rotuloY,
      forcarOrigem: estado.forcarOrigem,
      mostrarBarras: estado.mostrarBarras
    };

    var alertaEl = byId('lab-alertas');
    if (alertaEl) {
      if (erros.length) {
        alertaEl.innerHTML = '<strong>Atenção aos dados:</strong> ' + erros.slice(0, 3).join(' | ');
        alertaEl.style.display = 'block';
      } else {
        alertaEl.style.display = 'none';
      }
    }

    renderizarMetricas();
    if (window.LAB_PLOT) {
      window.LAB_PLOT.renderizar(byId('lab-canvas'), ultimoCalculo, hoverIdx);
    }
    salvarLocal();
  }

  function renderizarMetricas() {
    var M = window.LAB_MATH;
    var reg = ultimoCalculo.regressao;
    var eqBox = byId('lab-eq-box');
    var grid = byId('lab-metricas-grid');
    if (!eqBox || !grid) return;

    if (!reg || !reg.ok) {
      eqBox.innerHTML = '<span>' + (reg ? reg.erro : 'Aguardando pontos válidos.') + '</span>';
      grid.innerHTML = '';
      return;
    }

    var sinal = reg.b >= 0 ? ' + ' : ' − ';
    var eq = estado.forcarOrigem
      ? ('y = (' + M.formatarNumero(reg.a, 4) + ') · x')
      : ('y = (' + M.formatarNumero(reg.a, 4) + ') · x' + sinal + M.formatarNumero(Math.abs(reg.b), 4));

    eqBox.innerHTML = '<span>' + eq + '</span><span class="eq-legenda">' + reg.qualidade.rotulo + '</span>';

    grid.innerHTML =
      '<div class="metrica-card">' +
        '<div class="metrica-rot">Coef. Angular (a)</div>' +
        '<div class="metrica-val">' + M.formatarNumero(reg.a, 4) + '</div>' +
        '<div class="metrica-sub">± σa = ' + M.formatarNumero(reg.sigmaA, 4) + '</div>' +
      '</div>' +
      '<div class="metrica-card">' +
        '<div class="metrica-rot">Coef. Linear (b)</div>' +
        '<div class="metrica-val">' + (estado.forcarOrigem ? '0 (fixo)' : M.formatarNumero(reg.b, 4)) + '</div>' +
        '<div class="metrica-sub">' + (estado.forcarOrigem ? 'Passando na origem' : ('± σb = ' + M.formatarNumero(reg.sigmaB, 4))) + '</div>' +
      '</div>' +
      '<div class="metrica-card ' + reg.qualidade.classe + '">' +
        '<div class="metrica-rot">Determinação (R²)</div>' +
        '<div class="metrica-val">' + M.formatarNumero(reg.r2, 4) + '</div>' +
        '<div class="metrica-sub">n = ' + reg.n + ' pontos válidos</div>' +
      '</div>' +
      '<div class="metrica-card">' +
        '<div class="metrica-rot">Desvio Residual (<span class="no-upper">σy</span>)</div>' +
        '<div class="metrica-val">' + M.formatarNumero(reg.syRes, 4) + '</div>' +
        '<div class="metrica-sub">Eixo Y: ' + ultimoCalculo.rotuloY + '</div>' +
      '</div>';
  }

  function processarColagem(texto) {
    var M = window.LAB_MATH;
    var linhasTxt = String(texto || '').trim().split(/\r?\n/);
    var novas = [];
    linhasTxt.forEach(function (linha) {
      var l = linha.trim();
      if (!l) return;
      // Aceita tabulação, ponto-e-vírgula ou múltiplos espaços
      var partes = l.split(/\t|;|\s{2,}/).map(function (p) { return p.trim(); });
      if (partes.length < 2) return;
      // Ignora cabeçalho não numérico
      if (!isFinite(M.parseNumeroBr(partes[0])) || !isFinite(M.parseNumeroBr(partes[1]))) return;
      novas.push({
        x: partes[0],
        y: partes[1],
        dy: partes[2] && isFinite(M.parseNumeroBr(partes[2])) ? partes[2] : ''
      });
    });

    if (!novas.length) {
      if (window.CFIS) window.CFIS.mostrarAviso('Nenhum par numérico encontrado no texto colado.');
      return;
    }

    estado.linhas = novas;
    renderizarTabela();
    recalcular();
    if (window.CFIS) window.CFIS.mostrarAviso(novas.length + ' pontos importados com sucesso!');
  }

  function calcularMedidasRepetidas() {
    var M = window.LAB_MATH;
    var raw = byId('rep-valores').value || '';
    var tokens = raw.split(/[\s;\n]+/).filter(Boolean);
    var vals = tokens.map(M.parseNumeroBr).filter(isFinite);
    var res = M.estatisticaRepetidas(vals);
    var out = byId('rep-resultado');
    var btnEnviar = byId('btn-rep-enviar');

    if (!res.ok) {
      ultimaEstatRep = null;
      out.innerHTML = '<div class="callout callout-amber">' + res.erro + '</div>';
      btnEnviar.disabled = true;
      return;
    }

    ultimaEstatRep = res;
    out.innerHTML =
      '<div class="metricas-grid">' +
        '<div class="metrica-card"><div class="metrica-rot">n</div><div class="metrica-val">' + res.n + '</div></div>' +
        '<div class="metrica-card"><div class="metrica-rot">Média (x̄)</div><div class="metrica-val">' + M.formatarNumero(res.media, 4) + '</div></div>' +
        '<div class="metrica-card"><div class="metrica-rot">Desvio (s)</div><div class="metrica-val">' + M.formatarNumero(res.desvioPadrao, 4) + '</div></div>' +
        '<div class="metrica-card r2-verde"><div class="metrica-rot">Incerteza (s/√n)</div><div class="metrica-val">' + M.formatarNumero(res.incertezaMedia, 4) + '</div></div>' +
      '</div>';
    btnEnviar.disabled = false;
  }

  function copiarResumoTecnico() {
    var M = window.LAB_MATH;
    var reg = ultimoCalculo.regressao;
    if (!reg || !reg.ok) {
      if (window.CFIS) window.CFIS.mostrarAviso('Gere um ajuste válido antes de copiar o resumo.');
      return;
    }
    var sinal = reg.b >= 0 ? ' + ' : ' - ';
    var eq = estado.forcarOrigem
      ? ('y = ' + M.formatarNumero(reg.a, 4) + ' * x')
      : ('y = ' + M.formatarNumero(reg.a, 4) + ' * x' + sinal + M.formatarNumero(Math.abs(reg.b), 4));

    var txt = [
      'CFIS — Laboratório de Dados (Resumo Técnico)',
      'Experimento: ' + estado.titulo,
      'Eixo X: ' + ultimoCalculo.rotuloX,
      'Eixo Y: ' + ultimoCalculo.rotuloY,
      'Pontos válidos (n): ' + reg.n,
      'Ajuste linear: ' + eq,
      'Coef. angular (a): ' + M.formatarNumero(reg.a, 4) + ' ± ' + M.formatarNumero(reg.sigmaA, 4),
      'Coef. linear (b): ' + (estado.forcarOrigem ? '0 (forçado na origem)' : (M.formatarNumero(reg.b, 4) + ' ± ' + M.formatarNumero(reg.sigmaB, 4))),
      'R²: ' + M.formatarNumero(reg.r2, 4),
      'Desvio residual (σy): ' + M.formatarNumero(reg.syRes, 4),
      'Autor: Prof. Dr. Pedro Ivo Brasil'
    ].join('\n');

    if (window.CFIS) window.CFIS.copiarTexto(txt, 'Resumo técnico copiado!');
  }

  document.addEventListener('DOMContentLoaded', function () {
    // 1. Query string ?preset=... e botão Voltar ao Módulo
    var params = new URLSearchParams(window.location.search || '');
    var origemUrl = params.get('origem') || '';
    var origemNome = params.get('origemNome') || '';
    if (!origemUrl) {
      try {
        var salvoMod = JSON.parse(window.sessionStorage.getItem('cfis_ultimo_modulo') || 'null');
        if (salvoMod && salvoMod.url) {
          origemUrl = salvoMod.url;
          origemNome = salvoMod.nome || 'Módulo';
        }
      } catch (e) {}
    }
    var voltarWrap = byId('lab-voltar-modulo');
    if (voltarWrap && origemUrl && /^modulos\/[a-z0-9._-]+\.html$/i.test(origemUrl)) {
      voltarWrap.innerHTML = '<a href="' + origemUrl + '#bancada" class="btn btn-amber btn-sm">← Voltar para ' + (origemNome || 'o Módulo') + '</a>';
    }

    var presetUrl = (params.get('preset') || '').toLowerCase();
    var importUrl = params.get('import') === '1';
    var importadoOk = false;
    if (importUrl) {
      try {
        var rawImp = window.sessionStorage.getItem('cfis_lab_dados_import_v1') || window.localStorage.getItem('cfis_lab_dados_import_v1');
        if (rawImp) {
          var imp = JSON.parse(rawImp);
          if (imp && Array.isArray(imp.linhas) && imp.linhas.length >= 2) {
            estado.titulo = imp.titulo || 'Dados importados da Bancada';
            estado.rotuloX = imp.rotuloX || 'X';
            estado.rotuloY = imp.rotuloY || 'Y';
            estado.modelo = imp.modelo || imp.transformacao || 'linear';
            estado.forcarOrigem = !!imp.forcarOrigem;
            estado.linhas = imp.linhas;
            if (byId('lab-preset-nota') && imp.nota) byId('lab-preset-nota').textContent = imp.nota;
            sincronizarCampos();
            renderizarTabela();
            recalcular();
            importadoOk = true;
            if (window.CFIS) window.CFIS.mostrarAviso('Dados da bancada carregados no Lab de Dados!');
          }
          try { window.sessionStorage.removeItem('cfis_lab_dados_import_v1'); } catch (e) {}
          try { window.localStorage.removeItem('cfis_lab_dados_import_v1'); } catch (e) {}
        }
      } catch (e) {}
    }
    if (!importadoOk) {
      if (presetUrl && window.LAB_MATH.PRESETS[presetUrl]) {
        aplicarPreset(presetUrl);
      } else if (carregarLocal()) {
        sincronizarCampos();
        renderizarTabela();
        recalcular();
      } else {
        aplicarPreset('mruv');
      }
    }

    // 2. Presets
    document.querySelectorAll('[data-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        aplicarPreset(btn.getAttribute('data-preset'));
        if (window.CFIS) window.CFIS.mostrarAviso('Preset "' + estado.titulo + '" carregado.');
      });
    });

    // 3. Sub-abas (Tabela | Colar em lote | Medidas Repetidas)
    document.querySelectorAll('.lab-subtab[data-subtab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var alvo = btn.getAttribute('data-subtab');
        document.querySelectorAll('.lab-subtab').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.querySelectorAll('[data-subpanel]').forEach(function (p) {
          p.style.display = p.getAttribute('data-subpanel') === alvo ? 'flex' : 'none';
        });
      });
    });

    // 4. Abas mobile
    document.querySelectorAll('.lab-mobile-tab[data-mview]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var view = btn.getAttribute('data-mview');
        document.querySelectorAll('.lab-mobile-tab').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        byId('lab-layout').setAttribute('data-mobile-view', view);
        if (view === 'grafico') {
          setTimeout(function () {
            window.LAB_PLOT.renderizar(byId('lab-canvas'), ultimoCalculo, hoverIdx);
          }, 30);
        }
      });
    });

    // 5. Edição na tabela e colar direto do Excel/Sheets
    var tbody = byId('lab-tbody');
    tbody.addEventListener('input', function (ev) {
      var inp = ev.target;
      var idx = parseInt(inp.getAttribute('data-idx'), 10);
      var campo = inp.getAttribute('data-campo');
      if (isNaN(idx) || !campo || !estado.linhas[idx]) return;
      estado.linhas[idx][campo] = inp.value;
      recalcular();
    });

    tbody.addEventListener('paste', function (ev) {
      var clip = (ev.clipboardData || window.clipboardData).getData('text') || '';
      if (clip.indexOf('\t') !== -1 || clip.indexOf('\n') !== -1) {
        ev.preventDefault();
        processarColagem(clip);
      }
    });

    tbody.addEventListener('click', function (ev) {
      var del = ev.target && ev.target.closest ? ev.target.closest('[data-del]') : null;
      if (!del) return;
      var idx = parseInt(del.getAttribute('data-del'), 10);
      estado.linhas.splice(idx, 1);
      renderizarTabela();
      recalcular();
    });

    byId('btn-add-linha').addEventListener('click', function () {
      estado.linhas.push({ x: '', y: '', dy: '' });
      renderizarTabela();
    });

    byId('btn-limpar-tabela').addEventListener('click', function () {
      estado.linhas = [{ x: '', y: '', dy: '' }, { x: '', y: '', dy: '' }, { x: '', y: '', dy: '' }];
      renderizarTabela();
      recalcular();
    });

    // 6. Colar em lote (aba dedicada)
    byId('btn-importar-lote').addEventListener('click', function () {
      processarColagem(byId('lab-lote-textarea').value);
    });

    // 7. Medidas repetidas
    byId('btn-rep-calcular').addEventListener('click', calcularMedidasRepetidas);
    byId('btn-rep-enviar').addEventListener('click', function () {
      if (!ultimaEstatRep) return;
      var M = window.LAB_MATH;
      var xVal = (byId('rep-x-assoc').value || '').trim() || '0';
      estado.linhas.push({
        x: xVal,
        y: M.formatarNumero(ultimaEstatRep.media, 4),
        dy: M.formatarNumero(ultimaEstatRep.incertezaMedia, 4)
      });
      renderizarTabela();
      recalcular();
      if (window.CFIS) window.CFIS.mostrarAviso('Média e incerteza enviadas para a tabela principal!');
    });

    // 8. Metadados e linearização
    ['lab-titulo', 'lab-nome-x', 'lab-unid-x', 'lab-nome-y', 'lab-unid-y'].forEach(function (id) {
      byId(id).addEventListener('input', function () {
        estado.titulo = byId('lab-titulo').value;
        estado.nomeX = byId('lab-nome-x').value;
        estado.unidadeX = byId('lab-unid-x').value;
        estado.nomeY = byId('lab-nome-y').value;
        estado.unidadeY = byId('lab-unid-y').value;
        recalcular();
      });
    });

    ['lab-trans-x', 'lab-trans-y'].forEach(function (id) {
      byId(id).addEventListener('change', function () {
        estado.transX = byId('lab-trans-x').value;
        estado.transY = byId('lab-trans-y').value;
        recalcular();
      });
    });

    byId('lab-forcar-origem').addEventListener('change', function () {
      estado.forcarOrigem = byId('lab-forcar-origem').checked;
      recalcular();
    });
    byId('lab-mostrar-barras').addEventListener('change', function () {
      estado.mostrarBarras = byId('lab-mostrar-barras').checked;
      recalcular();
    });

    // 9. Exportação
    byId('btn-baixar-png').addEventListener('click', function () {
      var slug = (estado.titulo || 'grafico').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      window.LAB_PLOT.exportarPNG2x(ultimoCalculo, 'cfis-' + (slug || 'dados') + '.png');
      if (window.CFIS) window.CFIS.mostrarAviso('Gráfico PNG 2x baixado com marca d\'água!');
    });
    byId('btn-copiar-resumo').addEventListener('click', copiarResumoTecnico);

    // 10. Tooltip interativo
    var canvas = byId('lab-canvas');
    var tip = byId('plot-tooltip');
    canvas.addEventListener('mousemove', function (ev) {
      var hit = window.LAB_PLOT.detectarPonto(canvas, ev.clientX, ev.clientY);
      if (hit) {
        if (hoverIdx !== hit.idx) {
          hoverIdx = hit.idx;
          window.LAB_PLOT.renderizar(canvas, ultimoCalculo, hoverIdx);
        }
        var M = window.LAB_MATH;
        var reg = ultimoCalculo.regressao;
        var resLine = '';
        if (reg && reg.ok) {
          var yHat = reg.a * hit.ponto.tx + reg.b;
          var resid = hit.ponto.ty - yHat;
          resLine = '<br>ŷ = ' + M.formatarNumero(yHat, 4) + '<br>resíduo = ' + M.formatarNumero(resid, 4);
        }
        tip.innerHTML =
          '<strong>Ponto #' + hit.ponto.linha + '</strong><br>' +
          'X = ' + M.formatarNumero(hit.ponto.tx, 4) + '<br>' +
          'Y = ' + M.formatarNumero(hit.ponto.ty, 4) +
          resLine;
        tip.style.display = 'block';
        tip.style.left = Math.min(canvas.clientWidth - 170, hit.px + 12) + 'px';
        tip.style.top = Math.max(8, hit.py - 12) + 'px';
      } else {
        tip.style.display = 'none';
        if (hoverIdx !== null) {
          hoverIdx = null;
          window.LAB_PLOT.renderizar(canvas, ultimoCalculo, null);
        }
      }
    });
    canvas.addEventListener('mouseleave', function () {
      tip.style.display = 'none';
      if (hoverIdx !== null) {
        hoverIdx = null;
        window.LAB_PLOT.renderizar(canvas, ultimoCalculo, null);
      }
    });

    // Redimensionamento e Modo Projetor
    window.addEventListener('resize', function () {
      window.LAB_PLOT.renderizar(canvas, ultimoCalculo, hoverIdx);
    });
    document.addEventListener('cfis:projetor', function () {
      setTimeout(function () {
        window.LAB_PLOT.renderizar(canvas, ultimoCalculo, hoverIdx);
      }, 100);
    });
    if (window.CFIS && typeof window.CFIS.aoMudarTema === 'function') {
      window.CFIS.aoMudarTema(function () {
        window.LAB_PLOT.renderizar(canvas, ultimoCalculo, hoverIdx);
      });
    }

    // Modal "Sobre" do Laboratório de Dados
    var btnSobre = byId('btn-lab-sobre');
    var modalSobre = byId('modal-lab-sobre-fundo');
    var caixaSobre = byId('modal-lab-sobre-caixa');
    var btnFecharSobre = byId('btn-fechar-lab-sobre');
    var btnEntendiSobre = byId('btn-entendi-lab-sobre');

    function abrirSobre() {
      if (modalSobre) modalSobre.classList.add('aberto');
    }
    function fecharSobre() {
      if (modalSobre) modalSobre.classList.remove('aberto');
    }

    if (btnSobre) btnSobre.addEventListener('click', abrirSobre);
    if (btnFecharSobre) btnFecharSobre.addEventListener('click', fecharSobre);
    if (btnEntendiSobre) btnEntendiSobre.addEventListener('click', fecharSobre);
    if (modalSobre) modalSobre.addEventListener('click', fecharSobre);
    if (caixaSobre) caixaSobre.addEventListener('click', function (e) { e.stopPropagation(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modalSobre && modalSobre.classList.contains('aberto')) {
        fecharSobre();
      }
    });
  });
})();
