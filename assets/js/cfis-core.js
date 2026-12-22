/* =========================================================================
   CFIS — Central de Física • Núcleo Compartilhado
   100% Offline • HTML5 + CSS3 + JS (ES6+) puro
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var timerAviso = null;
  var estavaEmFullscreen = false;
  var CHAVE_LIBERADOS = 'cfis_unidades_liberadas_v1';
  var CHAVE_MODULOS_LIB = 'cfis_modulos_liberados_v1';

  function byId(id) {
    return document.getElementById(id);
  }

  function normalizarBase(base) {
    if (!base) return './';
    return base.endsWith('/') ? base : (base + '/');
  }

  function getBase() {
    return normalizarBase((document.body && document.body.getAttribute('data-base')) || './');
  }

  function getPaginaAtual() {
    return (document.body && document.body.getAttribute('data-pagina')) || 'index.html';
  }

  function getConfig() {
    return window.CFIS_CONFIG || {
      sigla: 'CFIS',
      titulo: 'CFIS — Central de Física',
      professor: { nome: 'Prof. Dr. Pedro Ivo Brasil', email: 'pedro.brasil@fho.edu.br' },
      senhaProfessorB64: 'Y2Zpcw=='
    };
  }

  /* =======================================================================
     MARCA D'ÁGUA OBRIGATÓRIA GLOBAL PARA TODOS OS CANVAS E EXPORTS PNG
     ======================================================================= */
  function desenharMarcaDagua(ctx, width, height) {
    if (!ctx || !width || !height) return;
    var nome = (getConfig().professor && getConfig().professor.nome) || 'Prof. Dr. Pedro Ivo Brasil';
    var fontSize = Math.max(10, Math.min(15, Math.round(Math.min(width, height) * 0.026)));
    var padX = Math.max(10, Math.round(width * 0.018));
    var padY = Math.max(8, Math.round(height * 0.022));

    var x = width - padX;
    var y = height - padY;

    ctx.save();
    ctx.font = '600 ' + fontSize + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'bottom';

    // Halo sutil branco para garantir legibilidade limpa em fundos claros ou escuros
    ctx.lineWidth = Math.max(2, fontSize * 0.24);
    ctx.lineJoin = 'round';
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    ctx.strokeText(nome, x, y);

    ctx.fillStyle = 'rgba(30, 41, 59, 0.56)';
    ctx.fillText(nome, x, y);
    ctx.restore();
  }

  /* =======================================================================
     LOGOTIPO CFIS EM SVG PURO (ARCO PARABÓLICO AFUNILADO ABAIXO DAS LETRAS)
     ======================================================================= */
  function gerarLogoSVG(altura) {
    var h = altura || 36;
    return (
      '<svg class="brand-logo-svg" height="' + h + '" viewBox="0 0 112 48" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="CFIS — Central de Física">' +
        '<text x="56" y="29" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, \'Segoe UI\', Roboto, Helvetica, Arial, sans-serif" font-size="29" font-weight="900" letter-spacing="1.5" fill="#00526B">CFIS</text>' +
        '<path d="M8 44 Q56 32.5 104 44 Q56 39.2 8 44 Z" fill="#00526B"/>' +
      '</svg>'
    );
  }

  function injetarLogos() {
    document.querySelectorAll('[data-cfis-logo]').forEach(function (el) {
      var h = parseInt(el.getAttribute('data-logo-h'), 10) || 36;
      el.innerHTML = gerarLogoSVG(h);
    });
  }

  /* =======================================================================
     FORMATADORES E UTILITÁRIOS
     ======================================================================= */
  function fmtBr(n, casas) {
    if (!isFinite(n)) return '—';
    var c = (typeof casas === 'number') ? casas : 2;
    var fix = Number(n).toFixed(c);
    if (c > 0) fix = fix.replace(/\.?0+$/, '');
    return fix.replace('.', ',');
  }

  function mostrarAviso(msg) {
    var el = byId('aviso-flutuante');
    if (!el) {
      el = document.createElement('div');
      el.id = 'aviso-flutuante';
      el.className = 'aviso-flutuante';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('visivel');
    if (timerAviso) clearTimeout(timerAviso);
    timerAviso = setTimeout(function () {
      el.classList.remove('visivel');
    }, 2800);
  }

  function copiarTexto(texto, msgSucesso) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(texto).then(function () {
        mostrarAviso(msgSucesso || 'Copiado para a área de transferência.');
      }).catch(function () {
        fallbackCopy(texto, msgSucesso);
      });
      return;
    }
    fallbackCopy(texto, msgSucesso);
  }

  function fallbackCopy(texto, msgSucesso) {
    var ta = document.createElement('textarea');
    ta.value = texto;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      mostrarAviso(msgSucesso || 'Copiado para a área de transferência.');
    } catch (e) {
      mostrarAviso('Não foi possível copiar automaticamente.');
    }
    document.body.removeChild(ta);
  }

  /* =======================================================================
     CONTROLE DE VISIBILIDADE E CADEADOS (UNIDADES E MÓDULOS)
     ======================================================================= */
  function lerMapaCache(chave) {
    try {
      var raw = window.localStorage.getItem(chave);
      if (!raw) return {};
      var obj = JSON.parse(raw);
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function salvarMapaCache(chave, obj) {
    try {
      window.localStorage.setItem(chave, JSON.stringify(obj));
    } catch (e) {}
  }

  var unidadesOverride = lerMapaCache(CHAVE_LIBERADOS);
  var modulosOverride = lerMapaCache(CHAVE_MODULOS_LIB);

  function unidadeEstaLiberada(unidade) {
    if (!unidade) return false;
    if (Object.prototype.hasOwnProperty.call(unidadesOverride, unidade.id)) {
      return !!unidadesOverride[unidade.id];
    }
    return !!unidade.liberado;
  }

  function moduloEstaLiberado(modulo, unidade) {
    if (!modulo) return false;
    if (unidade && !unidadeEstaLiberada(unidade)) return false;
    if (Object.prototype.hasOwnProperty.call(modulosOverride, modulo.id)) {
      return !!modulosOverride[modulo.id];
    }
    return modulo.liberado !== false;
  }

  function validarSenhaProfessor(digitada) {
    var limpa = String(digitada || '').trim().toLowerCase();
    var esperada = 'cfis';
    try {
      esperada = atob(getConfig().senhaProfessorB64 || 'Y2Zpcw==').trim().toLowerCase();
    } catch (e) {}
    return limpa.length > 0 && limpa === esperada;
  }

  var cadeadoAlvo = null;

  function garantirModalCadeado() {
    if (byId('modal-cadeado-fundo')) return;
    var fundo = document.createElement('div');
    fundo.id = 'modal-cadeado-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-cadeado-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-cadeado-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker" id="modal-cadeado-kicker">Controle de Acesso</span>' +
            '<h3 class="card-title" id="modal-cadeado-titulo">Gerenciar acesso</h3>' +
          '</div>' +
          '<button id="btn-fechar-cadeado-x" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<p id="modal-cadeado-desc" class="text-sec"></p>' +
        '<form id="form-cadeado-cfis" novalidate style="display:flex;flex-direction:column;gap:0.75rem;">' +
          '<div class="field-group">' +
            '<label for="campo-senha-cadeado">Senha do professor</label>' +
            '<input id="campo-senha-cadeado" class="input-cfis" type="password" autocomplete="off" placeholder="Digite a senha (padrão local: cfis)" required />' +
          '</div>' +
          '<div id="erro-cadeado-cfis" class="modal-erro" role="alert"></div>' +
          '<div class="btn-row" style="justify-content:flex-end;">' +
            '<button id="btn-cancelar-cadeado" type="button" class="btn btn-outline">Cancelar</button>' +
            '<button id="btn-confirmar-cadeado" type="submit" class="btn btn-primary">Confirmar</button>' +
          '</div>' +
        '</form>' +
      '</div>';
    document.body.appendChild(fundo);

    fundo.addEventListener('click', fecharModalCadeado);
    byId('modal-cadeado-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    byId('btn-fechar-cadeado-x').addEventListener('click', fecharModalCadeado);
    byId('btn-cancelar-cadeado').addEventListener('click', fecharModalCadeado);
    byId('form-cadeado-cfis').addEventListener('submit', function (ev) {
      ev.preventDefault();
      confirmarAcaoCadeado();
    });
  }

  function abrirModalCadeado(unidadeId) {
    var est = window.CFIS_ESTRUTURA;
    if (!est || !Array.isArray(est.unidades)) return;
    var u = est.unidades.find(function (item) { return item.id === unidadeId; });
    if (!u) return;

    garantirModalCadeado();
    var liberada = unidadeEstaLiberada(u);
    cadeadoAlvo = { tipo: 'unidade', id: u.id, titulo: 'Unidade ' + u.numero + ' — ' + u.titulo, liberada: liberada };

    byId('modal-cadeado-kicker').textContent = 'Controle de Acesso • Unidade ' + u.numero;
    byId('modal-cadeado-titulo').textContent = liberada ? ('Fechar Unidade ' + u.numero) : ('Liberar Unidade ' + u.numero);
    byId('modal-cadeado-desc').innerHTML = liberada
      ? 'Confirme com a senha do professor para <strong>fechar</strong> a <strong>' + cadeadoAlvo.titulo + '</strong> neste navegador.'
      : 'Confirme com a senha do professor para <strong>liberar</strong> a <strong>' + cadeadoAlvo.titulo + '</strong> neste navegador.';
    var btn = byId('btn-confirmar-cadeado');
    btn.textContent = liberada ? 'Fechar Unidade' : 'Liberar Unidade';
    btn.className = liberada ? 'btn btn-amber' : 'btn btn-green';

    byId('campo-senha-cadeado').value = '';
    byId('erro-cadeado-cfis').style.display = 'none';
    byId('modal-cadeado-fundo').classList.add('aberto');
    setTimeout(function () { byId('campo-senha-cadeado').focus(); }, 60);
  }

  function fecharModalCadeado() {
    var f = byId('modal-cadeado-fundo');
    if (f) f.classList.remove('aberto');
    var s = byId('campo-senha-cadeado');
    if (s) s.value = '';
  }

  function confirmarAcaoCadeado() {
    if (!cadeadoAlvo) return;
    var input = byId('campo-senha-cadeado');
    var erro = byId('erro-cadeado-cfis');
    if (!validarSenhaProfessor(input.value)) {
      erro.textContent = 'Senha incorreta.';
      erro.style.display = 'block';
      input.value = '';
      input.focus();
      return;
    }

    var novoEstado = !cadeadoAlvo.liberada;
    unidadesOverride[cadeadoAlvo.id] = novoEstado;
    salvarMapaCache(CHAVE_LIBERADOS, unidadesOverride);
    fecharModalCadeado();
    mostrarAviso(cadeadoAlvo.titulo + (novoEstado ? ' liberada.' : ' fechada.'));

    if (window.CFIS_ESTRUTURA) renderizarMenuLateral(window.CFIS_ESTRUTURA);
    document.dispatchEvent(new CustomEvent('cfis:acesso-atualizado', {
      detail: { unidadeId: cadeadoAlvo.id, liberada: novoEstado }
    }));
  }

  /* =======================================================================
     GAVETA LATERAL (☰ ÍNDICE) + NAVEGAÇÃO SEQUENCIAL
     ========================================================================= */
  function abrirGaveta() {
    var f = byId('gaveta-fundo');
    var g = byId('gaveta');
    if (f) f.classList.add('aberta');
    if (g) g.classList.add('aberta');
  }

  function fecharGaveta() {
    var f = byId('gaveta-fundo');
    var g = byId('gaveta');
    if (f) f.classList.remove('aberta');
    if (g) g.classList.remove('aberta');
  }

  function renderizarMenuLateral(estrutura) {
    var container = byId('gaveta-lista');
    if (!container || !estrutura || !Array.isArray(estrutura.unidades)) return;

    var base = getBase();
    var pagina = getPaginaAtual();

    var html = '';
    html +=
      '<a class="nav-item' + (pagina === 'index.html' ? ' ativo' : '') + '" href="' + base + 'index.html">' +
        '<span class="nav-item-top">Início • Unidades e Módulos</span>' +
        '<span class="nav-item-sub">Visão geral da disciplina</span>' +
      '</a>' +
      '<a class="nav-item' + (pagina === 'aula-inaugural.html' ? ' ativo' : '') + '" href="' + base + 'aula-inaugural.html">' +
        '<span class="nav-item-top">Aula Inaugural Interativa</span>' +
        '<span class="nav-item-sub">5 Atos • Mars Orbiter, Critérios 2027 e Aquecimento</span>' +
      '</a>' +
      '<a class="nav-item' + (pagina === 'lab-dados.html' ? ' ativo' : '') + '" href="' + base + 'lab-dados.html">' +
        '<span class="nav-item-top">Laboratório de Dados</span>' +
        '<span class="nav-item-sub">Linearização, Mínimos Quadrados e Exportação PNG</span>' +
      '</a>' +
      '<button type="button" id="btn-gaveta-nova-turma" class="nav-item">' +
        '<span class="nav-item-top">+ Nova Turma (Forms)</span>' +
        '<span class="nav-item-sub">QR Code e resultados em tempo real</span>' +
      '</button>' +
      '<div class="gaveta-separador"></div>' +
      '<div class="gaveta-secao">Unidades &amp; Módulos</div>';

    var svgLock = '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';

    estrutura.unidades.forEach(function (u) {
      if (!u.visivel) return;
      var uLiberada = unidadeEstaLiberada(u);
      var modulosVisiveis = (u.modulos || []).filter(function (m) { return m.visivel !== false; });
      if (!modulosVisiveis.length) return;

      var contemAtual = modulosVisiveis.some(function (m) { return m.arquivo === pagina; });
      var aberto = (contemAtual || (pagina === 'index.html' && uLiberada)) ? ' open' : '';

      html +=
        '<details class="gaveta-grupo' + (uLiberada ? '' : ' bloqueada') + '"' + aberto + '>' +
          '<summary>' +
            '<span style="display:inline-flex;align-items:center;gap:0.35rem;">' +
              (uLiberada ? '' : svgLock) +
              'U' + u.numero + ' • ' + u.titulo +
            '</span>' +
          '</summary>' +
          '<div class="gaveta-grupo-corpo">';

      modulosVisiveis.forEach(function (m) {
        var mLib = moduloEstaLiberado(m, u);
        var pronto = m.status === 'pronto' && m.arquivo;
        var ativo = m.arquivo === pagina;
        var sub = m.labResumo ? ('Lab: ' + m.labResumo) : (m.tbl || (m.resumo || ''));

        if (uLiberada && mLib && pronto) {
          html +=
            '<a class="nav-item' + (ativo ? ' ativo' : '') + '" href="' + base + m.arquivo + '">' +
              '<span class="nav-item-top"><span class="mod-cod">' + m.codigo + '</span> ' + m.titulo + '</span>' +
              '<span class="nav-item-sub">' + sub + '</span>' +
            '</a>';
        } else {
          html +=
            '<div class="nav-item indisponivel" aria-disabled="true">' +
              '<span class="nav-item-top"><span class="mod-cod">' + m.codigo + '</span> ' + m.titulo + '</span>' +
              '<span class="nav-item-sub">' + (uLiberada ? 'Em preparação' : 'Unidade bloqueada') + '</span>' +
            '</div>';
        }
      });

      html += '</div></details>';
    });

    container.innerHTML = html;

    var btnNT = byId('btn-gaveta-nova-turma');
    if (btnNT) {
      btnNT.addEventListener('click', function () {
        fecharGaveta();
        if (window.CFIS_TURMAS && typeof window.CFIS_TURMAS.abrirModal === 'function') {
          window.CFIS_TURMAS.abrirModal();
        } else {
          mostrarAviso('Módulo Nova Turma indisponível nesta página.');
        }
      });
    }

    var gaveta = byId('gaveta');
    if (gaveta && !gaveta.querySelector('.gaveta-assinatura')) {
      var ass = document.createElement('div');
      ass.className = 'gaveta-assinatura';
      ass.innerHTML = 'CFIS — Central de Física • <strong>Prof. Dr. Pedro Ivo Brasil</strong>';
      gaveta.appendChild(ass);
    }

    renderizarNavegacaoSequencial(estrutura);
  }

  function renderizarNavegacaoSequencial(estrutura) {
    var trilha = byId('trilha-topo');
    if (!trilha || !estrutura || !Array.isArray(estrutura.unidades)) return;
    var ant = byId('nav-seq-topo');
    if (ant && ant.parentNode) ant.parentNode.removeChild(ant);

    var pagina = getPaginaAtual();
    if (!pagina || pagina.indexOf('modulos/') !== 0) return;

    var seq = [];
    estrutura.unidades.forEach(function (u) {
      if (!u.visivel) return;
      (u.modulos || []).forEach(function (m) {
        if (!m.visivel) return;
        seq.push({
          codigo: m.codigo,
          titulo: m.titulo,
          arquivo: m.arquivo,
          disponivel: unidadeEstaLiberada(u) && moduloEstaLiberado(m, u) && m.status === 'pronto'
        });
      });
    });

    var idx = seq.findIndex(function (item) { return item.arquivo === pagina; });
    if (idx === -1) return;

    var base = getBase();
    var prev = idx > 0 ? seq[idx - 1] : null;
    var next = idx < seq.length - 1 ? seq[idx + 1] : null;

    var wrap = document.createElement('span');
    wrap.id = 'nav-seq-topo';
    wrap.className = 'nav-seq-group';

    function criarLink(item, simbolo, rotulo) {
      if (item && item.disponivel) {
        var a = document.createElement('a');
        a.className = 'btn-nav-seq';
        a.href = base + item.arquivo;
        a.title = rotulo + ': ' + item.codigo + ' — ' + item.titulo;
        a.setAttribute('aria-label', a.title);
        a.textContent = simbolo;
        return a;
      }
      var sp = document.createElement('span');
      sp.className = 'btn-nav-seq desabilitado';
      sp.setAttribute('aria-disabled', 'true');
      sp.textContent = simbolo;
      return sp;
    }

    wrap.appendChild(criarLink(prev, '<', 'Anterior'));
    wrap.appendChild(criarLink(next, '>', 'Próximo'));
    trilha.parentNode.insertBefore(wrap, trilha);
  }

  /* =======================================================================
     MODO PROJETOR (SOMENTE ÍCONE)
     ======================================================================= */
  function alternarModoProjetor(forcarEstado) {
    var ativo = (typeof forcarEstado === 'boolean')
      ? (document.body.classList.toggle('modo-projetor', forcarEstado), forcarEstado)
      : document.body.classList.toggle('modo-projetor');

    var btn = byId('btn-projetor');
    if (btn) {
      btn.classList.toggle('ativo', ativo);
      btn.title = ativo
        ? 'Sair do Modo Projetor'
        : 'Modo Projetor (amplia tipografia e ativa tela cheia)';
      btn.setAttribute('aria-label', ativo ? 'Sair do Modo Projetor' : 'Modo Projetor');
    }

    if (ativo) {
      try {
        if (document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(function () {});
        }
      } catch (e) {}
      mostrarAviso('Modo Projetor ativado.');
    } else {
      estavaEmFullscreen = false;
      try {
        if (document.fullscreenElement && document.exitFullscreen) {
          document.exitFullscreen().catch(function () {});
        }
      } catch (e) {}
    }

    document.dispatchEvent(new CustomEvent('cfis:projetor', { detail: { ativo: ativo } }));
  }

  function aoMudarFullscreen() {
    var emFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    if (emFs) {
      estavaEmFullscreen = true;
    } else if (estavaEmFullscreen) {
      estavaEmFullscreen = false;
      if (document.body && document.body.classList.contains('modo-projetor')) {
        alternarModoProjetor(false);
      }
    }
  }
  document.addEventListener('fullscreenchange', aoMudarFullscreen);
  document.addEventListener('webkitfullscreenchange', aoMudarFullscreen);

  /* =======================================================================
     SISTEMA DE ABAS (4 ABAS PADRÃO DE MÓDULO)
     ======================================================================= */
  function selecionarAba(nomeAba) {
    var botoes = document.querySelectorAll('.tab-btn[data-tab]');
    var paineis = document.querySelectorAll('.tab-panel[data-panel]');
    if (!botoes.length || !paineis.length) return;

    botoes.forEach(function (btn) {
      var ativo = btn.getAttribute('data-tab') === nomeAba;
      btn.classList.toggle('ativo', ativo);
      btn.setAttribute('aria-selected', ativo ? 'true' : 'false');
    });

    paineis.forEach(function (panel) {
      var ativo = panel.getAttribute('data-panel') === nomeAba;
      panel.classList.toggle('ativo', ativo);
    });

    document.dispatchEvent(new CustomEvent('cfis:tabchange', { detail: { aba: nomeAba } }));
  }

  function iniciarAbas() {
    var botoes = document.querySelectorAll('.tab-btn[data-tab]');
    if (!botoes.length) return;

    botoes.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var alvo = btn.getAttribute('data-tab');
        if (alvo) selecionarAba(alvo);
      });
    });

    var hash = (window.location.hash || '').replace('#', '');
    var padrao = document.body.getAttribute('data-aba-inicial') || botoes[0].getAttribute('data-tab');
    var inicial = (hash && document.querySelector('.tab-btn[data-tab="' + hash + '"]')) ? hash : padrao;
    selecionarAba(inicial);
  }

  /* =======================================================================
     MODAL INFORMATIVO GENÉRICO
     ======================================================================= */
  function abrirModalInfo(kicker, titulo, htmlCorpo) {
    var f = byId('modal-info-fundo');
    if (!f) {
      f = document.createElement('div');
      f.id = 'modal-info-fundo';
      f.className = 'modal-fundo';
      f.innerHTML =
        '<div id="modal-info-caixa" class="modal-caixa" role="dialog" aria-modal="true">' +
          '<div class="modal-topo">' +
            '<div>' +
              '<span class="kicker" id="modal-info-kicker">Informação</span>' +
              '<h3 class="card-title" id="modal-info-titulo">Título</h3>' +
            '</div>' +
            '<button id="btn-fechar-info-x" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
          '<div id="modal-info-corpo" class="text-sec" style="display:flex;flex-direction:column;gap:0.6rem;"></div>' +
          '<div style="display:flex;justify-content:flex-end;">' +
            '<button id="btn-fechar-info" type="button" class="btn btn-primary">Entendido</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(f);
      f.addEventListener('click', fecharModalInfo);
      byId('modal-info-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      byId('btn-fechar-info').addEventListener('click', fecharModalInfo);
      byId('btn-fechar-info-x').addEventListener('click', fecharModalInfo);
    }
    byId('modal-info-kicker').textContent = kicker;
    byId('modal-info-titulo').textContent = titulo;
    byId('modal-info-corpo').innerHTML = htmlCorpo;
    f.classList.add('aberto');
  }

  function fecharModalInfo() {
    var f = byId('modal-info-fundo');
    if (f) f.classList.remove('aberto');
  }

  /* =======================================================================
     RENDERIZAÇÃO LATEX OFFLINE (KaTeX)
     ======================================================================= */
  function renderizarMath(raiz) {
    if (typeof window.renderMathInElement !== 'function') return;
    var alvo = raiz || document.body;
    if (!alvo) return;
    try {
      window.renderMathInElement(alvo, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '\\[', right: '\\]', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false }
        ],
        ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code'],
        throwOnError: false
      });
    } catch (e) {}
  }

  /* =======================================================================
     AUTENTICAÇÃO DO PROFESSOR NA SESSÃO (GABARITOS RESTRITOS)
     ======================================================================= */
  var CHAVE_PROF_AUTH = 'cfis_prof_auth_v1';
  var callbackAuthPendente = null;

  function professorAutenticado() {
    try {
      return window.sessionStorage.getItem(CHAVE_PROF_AUTH) === '1';
    } catch (e) {
      return false;
    }
  }

  function autenticarProfessor(callback, contextoTitulo) {
    if (professorAutenticado()) {
      if (typeof callback === 'function') callback();
      return;
    }
    callbackAuthPendente = callback;
    if (!byId('modal-auth-prof-fundo')) {
      var fundo = document.createElement('div');
      fundo.id = 'modal-auth-prof-fundo';
      fundo.className = 'modal-fundo';
      fundo.innerHTML =
        '<div id="modal-auth-prof-caixa" class="modal-caixa" role="dialog" aria-modal="true">' +
          '<div class="modal-topo">' +
            '<div>' +
              '<span class="kicker kicker-amber">Área do Professor</span>' +
              '<h3 class="card-title" id="modal-auth-prof-titulo">Revelar Gabarito / Resolução</h3>' +
            '</div>' +
            '<button id="btn-auth-prof-x" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
          '<p class="text-sec">Digite a senha do professor para liberar os gabaritos dos <strong>Exercícios do Professor</strong> nesta sessão.</p>' +
          '<form id="form-auth-prof" style="display:flex;flex-direction:column;gap:0.75rem;">' +
            '<div class="field-group">' +
              '<label for="campo-senha-prof">Senha</label>' +
              '<input id="campo-senha-prof" class="input-cfis" type="password" autocomplete="off" placeholder="Digite a senha do professor" required />' +
            '</div>' +
            '<div id="erro-auth-prof" class="modal-erro" role="alert"></div>' +
            '<div class="btn-row" style="justify-content:flex-end;">' +
              '<button id="btn-auth-prof-cancel" type="button" class="btn btn-outline">Cancelar</button>' +
              '<button type="submit" class="btn btn-amber">Liberar</button>' +
            '</div>' +
          '</form>' +
        '</div>';
      document.body.appendChild(fundo);

      function fechar() {
        fundo.classList.remove('aberto');
        byId('campo-senha-prof').value = '';
        byId('erro-auth-prof').style.display = 'none';
      }
      fundo.addEventListener('click', fechar);
      byId('modal-auth-prof-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      byId('btn-auth-prof-x').addEventListener('click', fechar);
      byId('btn-auth-prof-cancel').addEventListener('click', fechar);
      byId('form-auth-prof').addEventListener('submit', function (ev) {
        ev.preventDefault();
        var inp = byId('campo-senha-prof');
        var err = byId('erro-auth-prof');
        if (!validarSenhaProfessor(inp.value)) {
          err.textContent = 'Senha incorreta.';
          err.style.display = 'block';
          inp.value = '';
          inp.focus();
          return;
        }
        try { window.sessionStorage.setItem(CHAVE_PROF_AUTH, '1'); } catch (e) {}
        fechar();
        mostrarAviso('Acesso do professor liberado nesta sessão.');
        if (typeof callbackAuthPendente === 'function') {
          var cb = callbackAuthPendente;
          callbackAuthPendente = null;
          cb();
        }
      });
    }
    if (contextoTitulo) byId('modal-auth-prof-titulo').textContent = contextoTitulo;
    byId('erro-auth-prof').style.display = 'none';
    byId('campo-senha-prof').value = '';
    byId('modal-auth-prof-fundo').classList.add('aberto');
    setTimeout(function () { byId('campo-senha-prof').focus(); }, 60);
  }

  /* =======================================================================
     MODO SLIDES (PROJETOR) COM NAVEGAÇÃO CONTÍNUA ENTRE SEÇÕES
     ======================================================================= */
  var slideState = { idx: 0, total: 0, slides: [], bar: null, tabOrder: ['conceito', 'lab', 'bancada', 'pratica'] };
  var TAB_NOMES = {
    conceito: '1. Conceito & Síntese',
    lab: '2. Laboratório',
    bancada: '3. Bancada',
    pratica: '4. Exercícios'
  };

  function getAbaAtiva() {
    var ativo = document.querySelector('.tab-panel.ativo[data-panel]');
    return ativo ? ativo.getAttribute('data-panel') : 'conceito';
  }

  function atualizarSlidesConceito() {
    if (!slideState.slides.length) return;
    var emProjetor = document.body.classList.contains('modo-projetor');
    var abaAtual = getAbaAtiva();
    var emConceito = (abaAtual === 'conceito');
    var modoSlide = !!(emProjetor && emConceito);
    var painel = document.querySelector('.tab-panel[data-panel="conceito"]');

    document.body.classList.toggle('em-slides-conceito', modoSlide);
    document.body.classList.toggle('em-projetor-nav', emProjetor);
    if (painel) painel.classList.toggle('slides-ativos', modoSlide);

    slideState.slides.forEach(function (sl, i) {
      sl.classList.toggle('slide-atual', modoSlide && i === slideState.idx);
    });

    if (slideState.bar) {
      slideState.bar.style.display = emProjetor ? 'flex' : 'none';
      var ind = byId('cfis-slide-indicador');
      var prev = byId('cfis-slide-prev');
      var next = byId('cfis-slide-next');
      var dotsWrap = slideState.bar.querySelector('.slide-dots');
      var tabIdx = slideState.tabOrder.indexOf(abaAtual);
      if (tabIdx < 0) tabIdx = 0;

      if (modoSlide) {
        if (dotsWrap) dotsWrap.style.display = 'flex';
        if (ind) ind.textContent = (slideState.idx + 1) + ' / ' + slideState.total;
        if (prev) {
          prev.disabled = slideState.idx <= 0;
          prev.textContent = '← Anterior';
        }
        if (next) {
          next.disabled = false;
          next.textContent = (slideState.idx >= slideState.total - 1) ? 'Laboratório →' : 'Próximo →';
        }
        slideState.bar.querySelectorAll('.slide-dot').forEach(function (dot, i) {
          dot.classList.toggle('ativo', i === slideState.idx);
        });
      } else {
        if (dotsWrap) dotsWrap.style.display = 'none';
        if (ind) ind.textContent = TAB_NOMES[abaAtual] || ('Seção ' + (tabIdx + 1) + ' / ' + slideState.tabOrder.length);
        if (prev) {
          prev.disabled = false;
          prev.textContent = tabIdx <= 0 ? '← Conceito' : '← ' + (TAB_NOMES[slideState.tabOrder[tabIdx - 1]] || 'Anterior').replace(/^\d+\.\s*/, '');
        }
        if (next) {
          next.disabled = tabIdx >= slideState.tabOrder.length - 1;
          next.textContent = tabIdx >= slideState.tabOrder.length - 1
            ? 'Fim do Módulo'
            : (TAB_NOMES[slideState.tabOrder[tabIdx + 1]] || 'Próxima').replace(/^\d+\.\s*/, '') + ' →';
        }
      }
    }
  }

  function navegarSlide(delta) {
    if (!slideState.slides.length) return;
    var abaAtual = getAbaAtiva();
    var tabIdx = slideState.tabOrder.indexOf(abaAtual);

    if (abaAtual === 'conceito') {
      var target = slideState.idx + delta;
      if (target >= slideState.total) {
        var proxAba = slideState.tabOrder[1];
        if (proxAba) {
          selecionarAba(proxAba);
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        }
        return;
      }
      var nextIdx = Math.max(0, target);
      if (nextIdx !== slideState.idx) {
        slideState.idx = nextIdx;
        atualizarSlidesConceito();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
      }
      return;
    }

    var novoTabIdx = tabIdx + delta;
    if (novoTabIdx >= 0 && novoTabIdx < slideState.tabOrder.length) {
      var novaAba = slideState.tabOrder[novoTabIdx];
      if (novaAba === 'conceito' && delta < 0) {
        slideState.idx = slideState.total - 1;
      }
      selecionarAba(novaAba);
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
    }
  }

  function iniciarSlidesConceito() {
    var painel = document.querySelector('.tab-panel[data-panel="conceito"]');
    if (!painel) return;
    var slides = Array.from(painel.querySelectorAll('.conceito-slide'));
    if (!slides.length) return;

    var tabBtns = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
    if (tabBtns.length) {
      slideState.tabOrder = tabBtns.map(function (b) { return b.getAttribute('data-tab'); });
    }

    slideState.slides = slides;
    slideState.total = slides.length;
    slideState.idx = 0;

    if (!byId('cfis-slide-bar')) {
      var dotsHtml = slides.map(function (_, i) {
        return '<button type="button" class="slide-dot' + (i === 0 ? ' ativo' : '') + '" data-slide-goto="' + i + '" aria-label="Ir para o slide ' + (i + 1) + '"></button>';
      }).join('');

      var bar = document.createElement('div');
      bar.id = 'cfis-slide-bar';
      bar.className = 'slide-ctrl-bar';
      bar.innerHTML =
        '<button type="button" id="cfis-slide-prev" class="btn btn-outline btn-sm">← Anterior</button>' +
        '<div style="display:flex;align-items:center;gap:0.7rem;flex-wrap:wrap;justify-content:center;">' +
          '<div class="slide-dots">' + dotsHtml + '</div>' +
          '<span id="cfis-slide-indicador" class="mono" style="font-size:0.85rem;font-weight:800;color:var(--primary);">1 / ' + slides.length + '</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.4rem;">' +
          '<button type="button" id="cfis-slide-next" class="btn btn-primary btn-sm">Próximo →</button>' +
          '<button type="button" id="cfis-slide-exit" class="btn btn-outline btn-sm" title="Sair do modo slides">Sair</button>' +
        '</div>';
      document.body.appendChild(bar);
      slideState.bar = bar;

      byId('cfis-slide-prev').addEventListener('click', function () { navegarSlide(-1); });
      byId('cfis-slide-next').addEventListener('click', function () { navegarSlide(1); });
      byId('cfis-slide-exit').addEventListener('click', function () { alternarModoProjetor(false); });
      bar.querySelectorAll('[data-slide-goto]').forEach(function (dot) {
        dot.addEventListener('click', function () {
          slideState.idx = parseInt(dot.getAttribute('data-slide-goto'), 10) || 0;
          atualizarSlidesConceito();
        });
      });
    }

    document.addEventListener('cfis:projetor', atualizarSlidesConceito);
    document.addEventListener('cfis:tabchange', atualizarSlidesConceito);
    document.addEventListener('keydown', function (ev) {
      if (!document.body.classList.contains('modo-projetor')) return;
      if (byId('cfis-guru-drawer') && byId('cfis-guru-drawer').classList.contains('aberto')) return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      var abaAtual = getAbaAtiva();
      if (abaAtual === 'conceito') {
        if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
          if (ev.key === ' ' && ev.target && ev.target.closest && ev.target.closest('.exemplo-revelavel')) return;
          ev.preventDefault();
          navegarSlide(1);
        } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
          ev.preventDefault();
          navegarSlide(-1);
        }
      } else if (ev.shiftKey) {
        if (ev.key === 'ArrowRight') { ev.preventDefault(); navegarSlide(1); }
        else if (ev.key === 'ArrowLeft') { ev.preventDefault(); navegarSlide(-1); }
      }
    });

    atualizarSlidesConceito();
  }

  /* =======================================================================
     FORMATAÇÃO CIENTÍFICA (EXPOENTES EM SUPERÍNDICE — SEM ^ E SEM e+)
     ======================================================================= */
  var MAPA_SUPER = {
    '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
    '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
    '-': '⁻', '−': '⁻', '+': '⁺', 'k': 'ᵏ', 'n': 'ⁿ', 'x': 'ˣ'
  };

  function paraSuper(str) {
    return String(str).replace(/[0-9\-−+knx]/g, function (ch) {
      return MAPA_SUPER[ch] || ch;
    });
  }

  function pot10Texto(exp) {
    return '10' + paraSuper(String(exp));
  }

  function pot10HTML(exp) {
    return '10<sup>' + String(exp) + '</sup>';
  }

  function notacaoCientificaTexto(val, casas) {
    var n = Number(val);
    if (!isFinite(n)) return '—';
    if (n === 0) return '0';
    var d = typeof casas === 'number' ? casas : 2;
    var exp = Math.floor(Math.log10(Math.abs(n)));
    var mant = n / Math.pow(10, exp);
    if (Math.abs(mant) >= 9.999999) {
      mant /= 10;
      exp += 1;
    }
    return fmtBr(mant, d) + ' × ' + pot10Texto(exp);
  }

  function notacaoCientificaHTML(val, casas) {
    var n = Number(val);
    if (!isFinite(n)) return '—';
    if (n === 0) return '0';
    var d = typeof casas === 'number' ? casas : 2;
    var exp = Math.floor(Math.log10(Math.abs(n)));
    var mant = n / Math.pow(10, exp);
    if (Math.abs(mant) >= 9.999999) {
      mant /= 10;
      exp += 1;
    }
    return fmtBr(mant, d) + ' × ' + pot10HTML(exp);
  }

  /* =======================================================================
     MODAL REUTILIZÁVEL: GUIA DA BANCADA ("ⓘ Sobre")
     ======================================================================= */
  function fecharGuiaBancada() {
    var f = byId('modal-guia-bancada');
    if (f) f.classList.remove('aberto');
  }

  /* =======================================================================
     MOTOR COMPARTILHADO: BARALHOS "EXEMPLO RESOLVIDO / DESAFIO" (.exdes-box)
     - 5 pares por tópico, embaralhados a cada abertura
     - Enumerados ("Exemplo resolvido 1", "Desafio 1", "Resolução do desafio 1")
     - 1º exemplo inicia recolhido (clique extra); do 2º em diante já abre
       mostrando o enunciado
     ======================================================================= */
  function shuffleExdes(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function iniciarExemploDesafio(dados) {
    if (!dados) return;
    var iconSvg = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="23 4 23 10 17 10"></polyline><polyline points="1 20 1 14 7 14"></polyline><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"></path></svg>';

    document.querySelectorAll('.exdes-box[data-exdes]').forEach(function (box) {
      var key = box.getAttribute('data-exdes');
      var raw = dados[key];
      if (!raw || !raw.length || box.getAttribute('data-exdes-init') === '1') return;
      box.setAttribute('data-exdes-init', '1');

      var deck = shuffleExdes(raw);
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

        if (bodyHtml) renderizarMath(box);

        var cyc = box.querySelector('.exdes-cycle');
        if (cyc) {
          cyc.addEventListener('click', function (ev) {
            ev.stopPropagation();
            idx = (idx + 1) % deck.length;
            stage = idx === 0 ? 0 : 1;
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

  function abrirGuiaBancada(guia) {
    if (!guia) return;
    var f = byId('modal-guia-bancada');
    if (!f) {
      f = document.createElement('div');
      f.id = 'modal-guia-bancada';
      f.className = 'modal-fundo lab-guia-modal';
      f.setAttribute('role', 'dialog');
      f.setAttribute('aria-modal', 'true');
      f.setAttribute('aria-labelledby', 'guia-bancada-titulo');
      f.innerHTML =
        '<div id="modal-guia-bancada-caixa" class="modal-caixa modal-largo lab-guia-caixa">' +
          '<div class="modal-topo">' +
            '<div>' +
              '<span class="badge badge-primary">Guia da Bancada</span>' +
              '<h2 id="guia-bancada-titulo" class="modal-title-lg"></h2>' +
              '<p id="guia-bancada-sub" class="text-sec" style="margin:0.15rem 0 0;font-size:0.9rem;"></p>' +
            '</div>' +
            '<button id="btn-fechar-guia-x" type="button" class="btn-icon" aria-label="Fechar guia da bancada">✕</button>' +
          '</div>' +
          '<div id="guia-bancada-corpo" class="lab-guia-corpo"></div>' +
          '<div style="display:flex;justify-content:flex-end;padding-top:0.5rem;border-top:1px solid var(--border);">' +
            '<button id="btn-fechar-guia" type="button" class="btn btn-primary">Entendi, voltar à bancada</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(f);
      f.addEventListener('click', fecharGuiaBancada);
      byId('modal-guia-bancada-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      byId('btn-fechar-guia').addEventListener('click', fecharGuiaBancada);
      byId('btn-fechar-guia-x').addEventListener('click', fecharGuiaBancada);
    }

    byId('guia-bancada-titulo').textContent = guia.titulo || 'Sobre esta bancada';
    byId('guia-bancada-sub').textContent = guia.subtitulo || '';

    var html = '';
    if (guia.conceitos && guia.conceitos.length) {
      html += '<section class="lab-guia-sec"><h3>Conceitos-chave da Aula</h3><ul class="lab-guia-lista">';
      guia.conceitos.forEach(function (c) { html += '<li>' + c + '</li>'; });
      html += '</ul></section>';
    }
    if (guia.passos && guia.passos.length) {
      html += '<section class="lab-guia-sec"><h3>Como usar esta bancada</h3><ol class="lab-guia-passos">';
      guia.passos.forEach(function (p) { html += '<li>' + p + '</li>'; });
      html += '</ol></section>';
    }
    if (guia.interacoes && guia.interacoes.length) {
      html += '<section class="lab-guia-sec"><h3>Todas as interações disponíveis</h3><div class="lab-guia-grid">';
      guia.interacoes.forEach(function (it) {
        html += '<div class="lab-guia-item"><strong>' + it.nome + '</strong><span>' + it.desc + '</span></div>';
      });
      html += '</div></section>';
    }
    if (guia.dica) {
      html += '<div class="lab-guia-dica"><strong>Atenção:</strong> ' + guia.dica + '</div>';
    }

    var corpo = byId('guia-bancada-corpo');
    corpo.innerHTML = html;
    f.classList.add('aberto');
    renderizarMath(byId('modal-guia-bancada-caixa'));
  }

  /* =======================================================================
     API PÚBLICA E BOOT
     ======================================================================= */
  window.CFIS = {
    byId: byId,
    getBase: getBase,
    fmtBr: fmtBr,
    paraSuper: paraSuper,
    pot10Texto: pot10Texto,
    pot10HTML: pot10HTML,
    notacaoCientificaTexto: notacaoCientificaTexto,
    notacaoCientificaHTML: notacaoCientificaHTML,
    mostrarAviso: mostrarAviso,
    copiarTexto: copiarTexto,
    desenharMarcaDagua: desenharMarcaDagua,
    gerarLogoSVG: gerarLogoSVG,
    renderizarMath: renderizarMath,
    iniciarSlidesConceito: iniciarSlidesConceito,
    autenticarProfessor: autenticarProfessor,
    professorAutenticado: professorAutenticado,
    unidadeEstaLiberada: unidadeEstaLiberada,
    moduloEstaLiberado: moduloEstaLiberado,
    abrirModalCadeado: abrirModalCadeado,
    fecharModalCadeado: fecharModalCadeado,
    abrirGuiaBancada: abrirGuiaBancada,
    fecharGuiaBancada: fecharGuiaBancada,
    iniciarExemploDesafio: iniciarExemploDesafio,
    abrirGaveta: abrirGaveta,
    fecharGaveta: fecharGaveta,
    selecionarAba: selecionarAba,
    alternarModoProjetor: alternarModoProjetor,
    abrirModalInfo: abrirModalInfo,
    fecharModalInfo: fecharModalInfo
  };

  document.addEventListener('DOMContentLoaded', function () {
    injetarLogos();
    if (window.CFIS_ESTRUTURA) renderizarMenuLateral(window.CFIS_ESTRUTURA);
    iniciarAbas();
    iniciarSlidesConceito();
    renderizarMath(document.body);

    // Salva último módulo visitado para o botão "Voltar ao Módulo" no Lab de Dados
    var pagAtual = getPaginaAtual();
    if (pagAtual.indexOf('modulos/') === 0) {
      try {
        var modCtx = window.CFIS_MODULO_CONTEXTO;
        var modNome = modCtx ? (modCtx.codigo + ' • ' + modCtx.titulo) : document.title;
        window.sessionStorage.setItem('cfis_ultimo_modulo', JSON.stringify({ url: pagAtual, nome: modNome }));
      } catch (e) {}
    }

    var btnAbrir = byId('btn-abrir-indice');
    var btnFechar = byId('btn-fechar-indice');
    var gavetaFundo = byId('gaveta-fundo');
    var btnProj = byId('btn-projetor');

    if (btnAbrir) btnAbrir.addEventListener('click', abrirGaveta);
    if (btnFechar) btnFechar.addEventListener('click', fecharGaveta);
    if (gavetaFundo) gavetaFundo.addEventListener('click', fecharGaveta);
    if (btnProj) btnProj.addEventListener('click', function () { alternarModoProjetor(); });

    // Boxes "Exemplo Resolvido" reveláveis ao clique em Conceito & Síntese
    document.addEventListener('click', function (ev) {
      var topo = ev.target && ev.target.closest ? ev.target.closest('.exemplo-revelavel-topo') : null;
      if (!topo) return;
      var box = topo.closest('.exemplo-revelavel');
      if (!box) return;
      var aberto = box.classList.toggle('aberto');
      topo.setAttribute('aria-expanded', aberto ? 'true' : 'false');
      var hint = topo.querySelector('.exemplo-revelavel-hint');
      if (hint) hint.textContent = aberto ? '▾ Ocultar' : '▸ Clique para revelar';
      if (aberto) {
        var corpo = box.querySelector('.exemplo-revelavel-corpo');
        if (corpo) renderizarMath(corpo);
      }
    });

    // Botões de revelar resolução / gabarito em qualquer página (suporta senha do professor)
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-toggle-res]') : null;
      if (!btn) return;
      var alvo = byId(btn.getAttribute('data-toggle-res'));
      if (!alvo) return;
      var requerSenha = btn.getAttribute('data-requer-senha') === 'true';

      function alternar() {
        var vis = alvo.classList.toggle('visivel');
        var txtShow = btn.getAttribute('data-label-show') || (requerSenha ? '🔒 Revelar Gabarito / Resolução' : 'Revelar Gabarito / Resolução');
        var txtHide = btn.getAttribute('data-label-hide') || 'Ocultar Resolução';
        btn.textContent = vis ? txtHide : txtShow;
        if (vis) renderizarMath(alvo);
      }

      if (requerSenha && !alvo.classList.contains('visivel')) {
        autenticarProfessor(alternar, 'Gabarito do Professor');
      } else {
        alternar();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape') {
        fecharGaveta();
        fecharModalCadeado();
        fecharModalInfo();
        fecharGuiaBancada();
        if (window.CFIS_TURMAS && typeof window.CFIS_TURMAS.fecharModais === 'function') {
          window.CFIS_TURMAS.fecharModais();
        }
      }
    });
  });
})();
