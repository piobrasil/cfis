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
  var CHAVE_PROGRESSO = 'cfis_progresso_estudo_v1';
  var CHAVE_TEMA = 'cfis_tema_v1';

  function aplicarTema(tema) {
    var t = tema === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', t);
    try { window.localStorage.setItem(CHAVE_TEMA, t); } catch (e) {}
    var btn = byId('btn-tema-topo');
    if (btn) {
      btn.setAttribute('title', t === 'dark' ? 'Mudar para modo claro' : 'Mudar para modo escuro');
      btn.setAttribute('aria-label', t === 'dark' ? 'Ativar modo claro' : 'Ativar modo escuro');
      btn.innerHTML = t === 'dark'
        ? '<svg class="tema-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>'
        : '<svg class="tema-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    }
  }

  function alternarTema() {
    var atual = document.documentElement.getAttribute('data-theme') || 'light';
    aplicarTema(atual === 'dark' ? 'light' : 'dark');
  }

  // Aplica tema salvo o quanto antes para evitar flash
  try {
    var temaSalvo = window.localStorage.getItem(CHAVE_TEMA);
    if (temaSalvo === 'dark' || temaSalvo === 'light') {
      document.documentElement.setAttribute('data-theme', temaSalvo);
    }
  } catch (e) {}

  function injetarCssExtras() {
    if (!document.head || document.querySelector('link[data-cfis-extras]')) return;
    var lnk = document.createElement('link');
    lnk.rel = 'stylesheet';
    lnk.href = getBase() + 'assets/css/cfis-extras.css?v=' + encodeURIComponent(getAssetVersion());
    lnk.setAttribute('data-cfis-extras', 'true');
    document.head.appendChild(lnk);
  }

  function getAssetVersion() {
    var cfg = getConfig();
    return String(cfg.assetVersion || cfg.storageVersion || 'v1');
  }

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
     HELPER COMPARTILHADO PARA DESENHO DE VETORES (SETA COM PONTA NÍTIDA)
     opts: { cor, largura, cabeca, larguraCabeca, minLen, rotulo, offX, offY, font, halo, corHalo, corRotulo, textAlign, textBaseline }
     ======================================================================= */
  function desenharSeta(ctx, x1, y1, x2, y2, opts) {
    if (!ctx) return;
    var o = opts || {};
    var dx = x2 - x1, dy = y2 - y1, len = Math.hypot(dx, dy);
    var minLen = o.minLen != null ? o.minLen : 4;
    if (len < minLen) return;
    var cor = o.cor || '#00526B';
    var lw = o.largura || 2.8;
    var desiredHead = o.cabeca != null ? o.cabeca : Math.max(9, lw * 3.2);
    var head = Math.min(len * 0.65, desiredHead);
    var desiredHalfW = o.larguraCabeca != null ? (o.larguraCabeca / 2) : (head * 0.52);
    var halfW = Math.max(desiredHalfW, Math.min(head * 0.65, lw * 1.15));
    var ux = dx / len, uy = dy / len;
    var shaftEnd = Math.max(0, len - head * 0.85);
    var bx = x1 + ux * shaftEnd, by = y1 + uy * shaftEnd;

    ctx.save();
    ctx.strokeStyle = cor;
    ctx.fillStyle = cor;
    ctx.lineWidth = lw;
    ctx.lineCap = 'butt';
    if (shaftEnd > 0.5) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(bx, by);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.moveTo(x2, y2);
    ctx.lineTo(x2 - ux * head - uy * halfW, y2 - uy * head + ux * halfW);
    ctx.lineTo(x2 - ux * head + uy * halfW, y2 - uy * head - ux * halfW);
    ctx.closePath();
    ctx.fill();

    if (o.rotulo) {
      ctx.font = o.font || '800 12px ui-monospace, SFMono-Regular, monospace';
      ctx.textAlign = o.textAlign || 'center';
      ctx.textBaseline = o.textBaseline || 'middle';
      var lx = x2 + (o.offX != null ? o.offX : ux * 12);
      var ly = y2 + (o.offY != null ? o.offY : uy * 12);
      if (o.halo !== false) {
        ctx.lineWidth = 3.2;
        ctx.lineJoin = 'round';
        ctx.strokeStyle = o.corHalo || 'rgba(255, 255, 255, 0.88)';
        ctx.strokeText(o.rotulo, lx, ly);
      }
      ctx.fillStyle = o.corRotulo || cor;
      ctx.fillText(o.rotulo, lx, ly);
    }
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
    injetarIconesTopbar();
  }

  function injetarIconesTopbar() {
    var icoLab = '<svg class="topbar-link-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3v18h18"></path><path d="m7 15 4-4 3 3 5-6"></path><circle cx="7" cy="15" r="1.2" fill="currentColor"></circle><circle cx="11" cy="11" r="1.2" fill="currentColor"></circle><circle cx="14" cy="14" r="1.2" fill="currentColor"></circle><circle cx="19" cy="8" r="1.2" fill="currentColor"></circle></svg>';
    var icoVotacao = '<svg class="topbar-link-ico topbar-votacao-ico" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 12l2 2 4-4"></path><rect x="3" y="4" width="18" height="16" rx="2"></rect></svg>';

    injetarCssExtras();
    var topbarRight = document.querySelector('.topbar-right');
    if (topbarRight && !topbarRight.querySelector('[data-abrir-busca-global]') && document.body.getAttribute('data-pagina') !== 'votar.html') {
      var icoBusca = '<svg class="busca-ico" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>';
      var btnBusca = document.createElement('button');
      btnBusca.type = 'button';
      btnBusca.className = 'topbar-link topbar-btn-busca';
      btnBusca.setAttribute('data-abrir-busca-global', '');
      btnBusca.setAttribute('title', 'Busca Rápida (Ctrl+K)');
      btnBusca.setAttribute('aria-label', 'Buscar módulos, tópicos e equações');
      btnBusca.innerHTML = icoBusca;
      btnBusca.addEventListener('click', function (ev) {
        ev.preventDefault();
        abrirBuscaGlobal();
      });
      topbarRight.insertBefore(btnBusca, topbarRight.firstChild);
    }

    if (topbarRight && !byId('btn-tema-topo') && document.body.getAttribute('data-pagina') !== 'votar.html') {
      var btnTema = document.createElement('button');
      btnTema.type = 'button';
      btnTema.id = 'btn-tema-topo';
      btnTema.className = 'topbar-link topbar-btn-tema';
      btnTema.addEventListener('click', alternarTema);
      var projRef = topbarRight.querySelector('#btn-projetor');
      if (projRef) topbarRight.insertBefore(btnTema, projRef);
      else topbarRight.appendChild(btnTema);
      aplicarTema(document.documentElement.getAttribute('data-theme') || 'light');
    }

    document.querySelectorAll('.topbar-right .topbar-link').forEach(function (el) {
      if (el.querySelector('.topbar-link-ico')) return;
      var href = el.getAttribute('href') || '';
      var isLab = href.indexOf('lab-dados.html') >= 0;
      var isForms = el.hasAttribute('data-abrir-nova-turma');
      if (isLab) {
        el.insertAdjacentHTML('afterbegin', icoLab);
        if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'Laboratório de Dados');
        if (!el.getAttribute('title')) el.setAttribute('title', 'Laboratório de Dados (MMQ)');
      } else if (isForms) {
        el.insertAdjacentHTML('afterbegin', icoVotacao);
        el.setAttribute('aria-label', 'Forms & Votação Rápida');
        el.setAttribute('title', 'Forms & Votação Rápida (QR-Code)');
      }
    });
  }

  function abrirClassroomGlobal() {
    if (window.CFIS_TURMAS && typeof window.CFIS_TURMAS.fecharModais === 'function') {
      window.CFIS_TURMAS.fecharModais();
    }
    if (window.CFIS_CLASSROOM && typeof window.CFIS_CLASSROOM.abrirModal === 'function') {
      window.CFIS_CLASSROOM.abrirModal();
      return;
    }
    var s = document.createElement('script');
    s.src = getBase() + 'assets/js/cfis-classroom.js?v=' + encodeURIComponent(getAssetVersion());
    s.onload = function () {
      if (window.CFIS_CLASSROOM && typeof window.CFIS_CLASSROOM.abrirModal === 'function') {
        window.CFIS_CLASSROOM.abrirModal();
      }
    };
    document.body.appendChild(s);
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
    var gavetaTopo = document.querySelector('#gaveta .gaveta-topo');
    if (gavetaTopo && !gavetaTopo.querySelector('a.gaveta-topo-link')) {
      var topoDiv = gavetaTopo.querySelector(':scope > div');
      if (topoDiv) {
        var topoLink = document.createElement('a');
        topoLink.href = base + 'index.html';
        topoLink.className = 'gaveta-topo-link';
        topoLink.title = 'Ir para a página inicial (Unidades e Módulos)';
        topoLink.style.cssText = 'text-decoration:none;color:inherit;display:block;flex:1;min-width:0;';
        topoLink.innerHTML = topoDiv.innerHTML;
        topoDiv.parentNode.replaceChild(topoLink, topoDiv);
      }
    }

    var svgLockProf = '<svg class="gaveta-prof-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4"></path></svg>';
    var svgUnlockProf = '<svg class="gaveta-prof-ico" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"></rect><path d="M7 11V7a5 5 0 0 1 9.9-1"></path></svg>';
    var profAuth = professorAutenticado();
    var profPagAtiva = (pagina === 'listas.html' || pagina === 'pitch.html' || pagina === 'pitch-lab-dados.html' || pagina === 'aula-inaugural.html');
    var profAberto = (profAuth && profPagAtiva) ? ' open' : '';

    html +=
      '<details id="gaveta-professor" class="gaveta-grupo gaveta-professor"' + profAberto + '>' +
        '<summary id="gaveta-professor-summary">' +
          '<span style="display:inline-flex;align-items:center;gap:0.4rem;">' +
            (profAuth ? svgUnlockProf : svgLockProf) +
            '<span>Professor</span>' +
          '</span>' +
        '</summary>' +
        '<div class="gaveta-grupo-corpo">' +
          '<button type="button" id="btn-gaveta-classroom" class="nav-item" data-abrir-classroom>' +
            '<span class="nav-item-top">Google Classroom</span>' +
            '<span class="nav-item-sub">Turmas, avisos, tarefas e prazos</span>' +
          '</button>' +
          '<a class="nav-item' + (pagina === 'listas.html' ? ' ativo' : '') + '" href="' + base + 'listas.html">' +
            '<span class="nav-item-top">Gerador de Listas</span>' +
            '<span class="nav-item-sub">PDF do Aluno + Gabarito</span>' +
          '</a>' +
          '<a class="nav-item' + (pagina === 'pitch.html' ? ' ativo' : '') + '" href="' + base + 'pitch.html">' +
            '<span class="nav-item-top">Apresentação / Pitch</span>' +
            '<span class="nav-item-sub">Visão geral &amp; instalar como app</span>' +
          '</a>' +
          '<a class="nav-item' + (pagina === 'pitch-lab-dados.html' ? ' ativo' : '') + '" href="' + base + 'pitch-lab-dados.html">' +
            '<span class="nav-item-top">Pitch: Lab de Dados</span>' +
            '<span class="nav-item-sub">Slides &amp; exemplos completos MMQ</span>' +
          '</a>' +
          '<button type="button" id="btn-gaveta-nova-turma" class="nav-item">' +
            '<span class="nav-item-top">Forms &amp; Votação Rápida</span>' +
            '<span class="nav-item-sub">Links, QR-Codes, enquetes e resultados ao vivo</span>' +
          '</button>' +
          '<a class="nav-item' + (pagina === 'aula-inaugural.html' ? ' ativo' : '') + '" href="' + base + 'aula-inaugural.html">' +
            '<span class="nav-item-top">Aula Inaugural</span>' +
          '</a>' +
        '</div>' +
      '</details>' +
      '<a class="nav-item' + (pagina === 'como-usar.html' ? ' ativo' : '') + '" href="' + base + 'como-usar.html">' +
        '<span class="nav-item-top">Como Usar a CFIS</span>' +
      '</a>' +
      '<a class="nav-item' + (pagina === 'lab-dados.html' ? ' ativo' : '') + '" href="' + base + 'lab-dados.html">' +
        '<span class="nav-item-top">Laboratório de Dados</span>' +
        '<span class="nav-item-sub">Linearização, MMQ e Exportação PNG</span>' +
      '</a>' +
      '<a class="nav-item' + (pagina === 'formulas.html' ? ' ativo' : '') + '" href="' + base + 'formulas.html">' +
        '<span class="nav-item-top">Folha de Fórmulas</span>' +
        '<span class="nav-item-sub">Resumo imprimível A4 (pré-prova)</span>' +
      '</a>' +
      '<a class="nav-item' + (pagina === 'simulado.html' ? ' ativo' : '') + '" href="' + base + 'simulado.html">' +
        '<span class="nav-item-top">Simulado Cronometrado</span>' +
        '<span class="nav-item-sub">Aquecimento, treino e diagnóstico</span>' +
      '</a>' +
      '<button type="button" id="btn-gaveta-progresso" class="nav-item">' +
        '<span class="nav-item-top">Meu Progresso</span>' +
        '<span class="nav-item-sub">Resumo por módulo e backup JSON</span>' +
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

    html +=
      '<div class="gaveta-separador"></div>' +
      '<button type="button" id="btn-gaveta-modo" class="nav-item">' +
        '<span class="nav-item-top" style="display:inline-flex;align-items:center;gap:0.38rem;">' + svgLock + ' Modo</span>' +
        '<span class="nav-item-sub">' + (estrutura.disciplina || 'Selecionar perfil curricular') + '</span>' +
      '</button>';

    container.innerHTML = html;

    var btnGavetaGc = byId('btn-gaveta-classroom');
    if (btnGavetaGc) {
      btnGavetaGc.addEventListener('click', function (ev) {
        ev.stopPropagation();
        fecharGaveta();
        abrirClassroomGlobal();
      });
    }

    var btnGavetaProg = byId('btn-gaveta-progresso');
    if (btnGavetaProg) {
      btnGavetaProg.addEventListener('click', function (ev) {
        ev.stopPropagation();
        fecharGaveta();
        abrirPainelProgresso();
      });
    }

    var profDet = byId('gaveta-professor');
    var profSum = byId('gaveta-professor-summary');
    if (profDet && profSum) {
      profSum.addEventListener('click', function (ev) {
        if (!profDet.open && !professorAutenticado()) {
          ev.preventDefault();
          ev.stopPropagation();
          autenticarProfessor(function () {
            profDet.open = true;
            var ico = profSum.querySelector('.gaveta-prof-ico');
            if (ico) ico.outerHTML = svgUnlockProf;
          }, 'Área do Professor');
        }
      });
    }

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

    var btnModo = byId('btn-gaveta-modo');
    if (btnModo) {
      btnModo.addEventListener('click', function () {
        fecharGaveta();
        autenticarProfessor(abrirModalModo, 'Alternar Modo Curricular');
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
        if (!alvo) return;
        if (btn.getAttribute('data-requer-senha') === 'true' && !professorAutenticado()) {
          autenticarProfessor(function () {
            selecionarAba(alvo);
          }, btn.getAttribute('data-auth-titulo') || 'Área Restrita do Docente');
          return;
        }
        selecionarAba(alvo);
      });
    });

    var hashBruto = (window.location.hash || '').replace('#', '');
    var mHashSlide = /^conceito-s(\d+)$/.exec(hashBruto);
    var hash = mHashSlide ? 'conceito' : hashBruto;
    var padrao = document.body.getAttribute('data-aba-inicial') || botoes[0].getAttribute('data-tab');
    var btnHash = hash ? document.querySelector('.tab-btn[data-tab="' + hash + '"]') : null;
    var hashPermitido = btnHash && (btnHash.getAttribute('data-requer-senha') !== 'true' || professorAutenticado());
    var inicial = hashPermitido ? hash : padrao;
    selecionarAba(inicial);
  }

  function lerSlideInicialDaUrl(totalSlides) {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var viaParam = parseInt(params.get('slide'), 10);
      if (viaParam >= 1 && viaParam <= totalSlides) return viaParam - 1;
    } catch (e) {}
    var m = /^#?conceito-s(\d+)$/.exec(window.location.hash || '');
    if (m) {
      var n = parseInt(m[1], 10);
      if (n >= 1 && n <= totalSlides) return n - 1;
    }
    return -1;
  }

  /* =======================================================================
     DIÁLOGO DE CONFIRMAÇÃO ESTILIZADO (Substitui window.confirm nativo)
     ======================================================================= */
  var confirmarResolver = null;

  function fecharModalConfirmar(resposta) {
    var f = byId('modal-confirmar-fundo');
    if (f) f.classList.remove('aberto');
    if (confirmarResolver) {
      var fn = confirmarResolver;
      confirmarResolver = null;
      fn(!!resposta);
    }
  }

  function confirmar(mensagem, opcoes) {
    var opts = opcoes || {};
    return new Promise(function (resolve) {
      if (confirmarResolver) confirmarResolver(false);
      confirmarResolver = resolve;

      var f = byId('modal-confirmar-fundo');
      if (!f) {
        f = document.createElement('div');
        f.id = 'modal-confirmar-fundo';
        f.className = 'modal-fundo';
        f.innerHTML =
          '<div id="modal-confirmar-caixa" class="modal-caixa modal-confirmar-caixa" role="alertdialog" aria-modal="true" aria-labelledby="modal-confirmar-titulo">' +
            '<div class="modal-topo">' +
              '<div>' +
                '<span class="kicker" id="modal-confirmar-kicker">Confirmação</span>' +
                '<h3 class="card-title" id="modal-confirmar-titulo">Confirmar ação</h3>' +
              '</div>' +
              '<button id="btn-confirmar-x" type="button" class="btn-fechar" aria-label="Cancelar">✕</button>' +
            '</div>' +
            '<p id="modal-confirmar-msg" class="text-sec modal-confirmar-msg"></p>' +
            '<div class="modal-confirmar-acoes">' +
              '<button id="btn-confirmar-nao" type="button" class="btn btn-outline">Cancelar</button>' +
              '<button id="btn-confirmar-sim" type="button" class="btn btn-primary">Confirmar</button>' +
            '</div>' +
          '</div>';
        document.body.appendChild(f);
        f.addEventListener('click', function () { fecharModalConfirmar(false); });
        byId('modal-confirmar-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
        byId('btn-confirmar-x').addEventListener('click', function () { fecharModalConfirmar(false); });
        byId('btn-confirmar-nao').addEventListener('click', function () { fecharModalConfirmar(false); });
        byId('btn-confirmar-sim').addEventListener('click', function () { fecharModalConfirmar(true); });
      }

      byId('modal-confirmar-kicker').textContent = opts.kicker || 'Confirmação';
      byId('modal-confirmar-titulo').textContent = opts.titulo || 'Confirmar ação';
      byId('modal-confirmar-msg').textContent = String(mensagem || '');
      byId('btn-confirmar-nao').textContent = opts.cancelarTexto || 'Cancelar';
      var btnSim = byId('btn-confirmar-sim');
      btnSim.textContent = opts.confirmarTexto || 'Confirmar';
      btnSim.className = 'btn ' + (opts.perigoso === false ? 'btn-primary' : 'btn-danger');
      f.classList.add('aberto');
      window.setTimeout(function () { btnSim.focus(); }, 30);
    });
  }

  /* =======================================================================
     PROGRESSO LOCAL DO ESTUDANTE (localStorage)
     ======================================================================= */
  function lerProgresso() {
    try {
      var raw = window.localStorage.getItem(CHAVE_PROGRESSO);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function salvarProgresso(obj) {
    try {
      window.localStorage.setItem(CHAVE_PROGRESSO, JSON.stringify(obj));
      document.dispatchEvent(new CustomEvent('cfis:progresso-atualizado', { detail: obj }));
    } catch (e) {}
  }

  function normModCod(cod) {
    return String(cod || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  }

  var progressoApi = {
    obter: function (cod) {
      var p = lerProgresso();
      var k = normModCod(cod);
      return p[k] || { slides: [], saiba: [], ultimaVisita: '' };
    },
    marcarSlide: function (cod, idxZero) {
      var k = normModCod(cod);
      if (!k || typeof idxZero !== 'number' || idxZero < 0) return;
      var p = lerProgresso();
      if (!p[k]) p[k] = { slides: [], saiba: [], ultimaVisita: '' };
      if (!Array.isArray(p[k].slides)) p[k].slides = [];
      if (p[k].slides.indexOf(idxZero) === -1) p[k].slides.push(idxZero);
      p[k].ultimaVisita = new Date().toISOString();
      salvarProgresso(p);
    },
    marcarSaibaMais: function (cod, topicoId, revisado) {
      var k = normModCod(cod);
      if (!k || !topicoId) return;
      var p = lerProgresso();
      if (!p[k]) p[k] = { slides: [], saiba: [], ultimaVisita: '' };
      if (!Array.isArray(p[k].saiba)) p[k].saiba = [];
      var pos = p[k].saiba.indexOf(topicoId);
      if (revisado === false) {
        if (pos >= 0) p[k].saiba.splice(pos, 1);
      } else if (pos === -1) {
        p[k].saiba.push(topicoId);
      }
      p[k].ultimaVisita = new Date().toISOString();
      salvarProgresso(p);
    },
    resumoModulo: function (cod) {
      var k = normModCod(cod);
      var reg = progressoApi.obter(k);
      var smCfg = (typeof SAIBA_MAIS_DISPONIVEIS !== 'undefined' && SAIBA_MAIS_DISPONIVEIS[k]) || null;
      var totalSaiba = smCfg ? smCfg.total : 0;
      var feitosSaiba = Array.isArray(reg.saiba) ? reg.saiba.length : 0;
      var feitosSlides = Array.isArray(reg.slides) ? reg.slides.length : 0;
      var feitosBanco = 0;
      var totalBanco = 21;
      try {
        var chaves = (k === 'm2')
          ? ['cfis_m2_banco_v1', 'cfis_m2_banco_feitos_v2']
          : ['cfis_' + k + '_banco_v1', 'cfis_' + k + '_banco_feitos_v1'];
        if (k === 'm2') {
          try {
            var legM2 = window.localStorage.getItem('cfis_m2_banco_feitos_v2');
            if (legM2 && !window.localStorage.getItem('cfis_m2_banco_v1')) {
              window.localStorage.setItem('cfis_m2_banco_v1', legM2);
            }
          } catch (eMig) {}
        }
        for (var ci = 0; ci < chaves.length; ci++) {
          var rawB = window.localStorage.getItem(chaves[ci]);
          if (rawB) {
            var objB = JSON.parse(rawB) || {};
            feitosBanco = Object.keys(objB).filter(function (id) { return !!objB[id]; }).length;
            break;
          }
        }
      } catch (e) {}
      var totalItens = totalSaiba + (smCfg ? smCfg.total : 0) + totalBanco;
      var concluidos = Math.min(feitosSaiba, totalSaiba) + Math.min(feitosSlides, smCfg ? smCfg.total : 0) + Math.min(feitosBanco, totalBanco);
      var pct = totalItens > 0 ? Math.round((concluidos / totalItens) * 100) : 0;
      return {
        codigo: k,
        slidesVistos: feitosSlides,
        saibaRevisados: feitosSaiba,
        saibaTotal: totalSaiba,
        bancoFeitos: feitosBanco,
        bancoTotal: totalBanco,
        percentual: Math.max(0, Math.min(100, pct))
      };
    },
    resetar: function () {
      try { window.localStorage.removeItem(CHAVE_PROGRESSO); } catch (e) {}
      document.dispatchEvent(new CustomEvent('cfis:progresso-atualizado', { detail: {} }));
    }
  };

  function aplicarProgressoNosCards() {
    var pagAtual = getPaginaAtual();
    if (pagAtual !== 'index.html') return;
    document.querySelectorAll('.mod-link.pronto').forEach(function (card) {
      var codEl = card.querySelector('.mod-cod');
      if (!codEl) return;
      var cod = codEl.textContent.trim().toLowerCase();
      var res = progressoApi.resumoModulo(cod);
      var existente = card.querySelector('.mod-progresso-wrap');
      if (res.percentual <= 0 && res.slidesVistos === 0 && res.saibaRevisados === 0 && res.bancoFeitos === 0) {
        if (existente) existente.remove();
        return;
      }
      if (!existente) {
        existente = document.createElement('div');
        existente.className = 'mod-progresso-wrap';
        existente.innerHTML =
          '<div class="mod-progresso-barra"><span class="mod-progresso-fill"></span></div>' +
          '<span class="mod-progresso-txt"></span>';
        card.appendChild(existente);
      }
      var fill = existente.querySelector('.mod-progresso-fill');
      var txt = existente.querySelector('.mod-progresso-txt');
      if (fill) fill.style.width = res.percentual + '%';
      if (txt) txt.textContent = res.percentual + '%';
    });
  }

  function canvasVisivel(cv) {
    if (!cv || document.hidden) return false;
    var r = cv.getBoundingClientRect ? cv.getBoundingClientRect() : null;
    if (r && (r.width === 0 || r.height === 0)) return false;
    return true;
  }

  function prepararCanvasHiDPI(cv, logicalW, logicalH) {
    if (!cv) return null;
    var dpr = Math.min(2, Math.max(1, window.devicePixelRatio || 1));
    var w = logicalW || cv.width || 960;
    var h = logicalH || cv.height || 400;
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
      cv.width = Math.round(w * dpr);
      cv.height = Math.round(h * dpr);
      cv.style.width = '100%';
      cv.style.height = 'auto';
      cv.style.aspectRatio = w + ' / ' + h;
    }
    var ctx = cv.getContext('2d');
    if (ctx && ctx.setTransform) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    aplicarTemaCanvasAuto(ctx);
    return ctx;
  }

  function abrirPainelProgresso() {
    if (window.CFIS_PROGRESSO_UI && typeof window.CFIS_PROGRESSO_UI.abrir === 'function') {
      window.CFIS_PROGRESSO_UI.abrir();
      return;
    }
    var s = document.createElement('script');
    s.src = getBase() + 'assets/js/cfis-progresso-ui.js?v=' + encodeURIComponent(getAssetVersion());
    s.onload = function () {
      if (window.CFIS_PROGRESSO_UI && typeof window.CFIS_PROGRESSO_UI.abrir === 'function') {
        window.CFIS_PROGRESSO_UI.abrir();
      }
    };
    document.body.appendChild(s);
  }

  /* =======================================================================
     BUSCA GLOBAL RÁPIDA (Ctrl+K / Cmd+K)
     ======================================================================= */
  var buscaItensCache = null;
  var buscaAtivoIdx = 0;
  var buscaTopicosCarregado = false;

  function construirIndiceBusca() {
    if (buscaItensCache) return buscaItensCache;
    var base = getBase();
    var itens = [
      { tipo: 'Página', titulo: 'Início — Unidades e Módulos', desc: 'Grade completa da disciplina', href: base + 'index.html', tags: 'inicio home grade unidades modulos' },
      { tipo: 'Página', titulo: 'Aula Inaugural', desc: 'Apresentação interativa em Atos (Capa + Atos 1–8)', href: base + 'aula-inaugural.html', tags: 'aula inaugural mars orbiter notacao ordem grandeza' },
      { tipo: 'Ferramenta', titulo: 'Laboratório de Dados (MMQ)', desc: 'Linearização, regressão linear, incertezas e gráfico HiDPI', href: base + 'lab-dados.html', tags: 'lab dados mmq regressao linear incerteza grafico png' },
      { tipo: 'Ferramenta', titulo: 'Folha de Fórmulas (PDF)', desc: 'Formulário consolidado imprimível em 1–2 páginas A4', href: base + 'formulas.html', tags: 'folha formulas cola revisao prova pdf imprimir' },
      { tipo: 'Ferramenta', titulo: 'Gerador de Listas (PDF)', desc: 'Gera Lista do Aluno e Gabarito dos bancos 11/6/4', href: base + 'listas.html', tags: 'gerador lista pdf exercicios gabarito' },
      { tipo: 'Ferramenta', titulo: 'Simulado Cronometrado (Quiz)', desc: 'Quiz interativo com timer, autocorreção e revisão no Saiba Mais', href: base + 'simulado.html', tags: 'simulado quiz cronometrado treino prova revisao' },
      { tipo: 'Apresentação', titulo: 'Pitch / Apresentação da CFIS', desc: 'Recursos, diferenciais e guia completo para instalar como app (PWA)', href: base + 'pitch.html', tags: 'pitch apresentacao instalar app pwa offline android ios' },
      { tipo: 'Apresentação', titulo: 'Pitch: Laboratório de Dados', desc: 'Guia em slides do Lab de Dados com 2 exemplos completos (MRUV e Pêndulo)', href: base + 'pitch-lab-dados.html', tags: 'pitch lab dados slides mruv pendulo linearizacao mmq exemplos' },
      { tipo: 'Guia', titulo: 'Como Usar a CFIS', desc: 'Tutorial de abas, projetor, Guru, Forms e bancada', href: base + 'como-usar.html', tags: 'como usar ajuda tutorial guia projetor guru' },
      { tipo: 'Ferramenta', titulo: 'Votação Rápida (QR-Code)', desc: 'Enquetes e eleições ao vivo em sala', href: base + 'votar.html', tags: 'votacao rapida eleicao qr code enquete' }
    ];

    if (Array.isArray(window.CFIS_BUSCA_TOPICOS)) {
      window.CFIS_BUSCA_TOPICOS.forEach(function (tp) {
        itens.push({
          tipo: tp.tipo || 'Tópico Saiba Mais',
          titulo: tp.titulo,
          desc: tp.desc || '',
          href: base + tp.href,
          tags: tp.tags || ''
        });
      });
    }

    var est = window.CFIS_ESTRUTURA;
    if (est && Array.isArray(est.unidades)) {
      est.unidades.forEach(function (u) {
        (u.modulos || []).forEach(function (m) {
          if (m.visivel === false || !m.arquivo) return;
          var codLow = String(m.codigo || '').toLowerCase();
          itens.push({
            tipo: 'Módulo',
            titulo: m.codigo + ' — ' + m.titulo,
            desc: m.resumo || ('Unidade ' + u.numero + ' • ' + u.titulo),
            href: base + m.arquivo,
            tags: [m.codigo, m.titulo, m.resumo, m.labResumo, m.tbl, u.titulo].filter(Boolean).join(' ')
          });
          if (SAIBA_MAIS_DISPONIVEIS[codLow]) {
            itens.push({
              tipo: 'Saiba Mais',
              titulo: 'Saiba Mais • ' + m.codigo + ' — ' + SAIBA_MAIS_DISPONIVEIS[codLow].titulo,
              desc: 'Resumo expandido, deduções passo a passo, SVGs e aplicações',
              href: base + 'saiba-mais.html?mod=' + encodeURIComponent(codLow),
              tags: 'saiba mais guia deducao resumo ' + m.codigo + ' ' + m.titulo
            });
          }
          var rev = est.revisaoPorModulo && est.revisaoPorModulo[codLow];
          if (rev && Array.isArray(rev.sintese)) {
            rev.sintese.forEach(function (linha, i) {
              var limpo = String(linha || '').replace(/<[^>]+>/g, '').replace(/\$/g, '');
              itens.push({
                tipo: 'Fórmula/Síntese',
                titulo: m.codigo + ' • Síntese ' + (i + 1),
                desc: limpo,
                href: base + m.arquivo + '#conceito',
                tags: m.codigo + ' ' + m.titulo + ' ' + limpo
              });
            });
          }
        });
      });
    }

    buscaItensCache = itens;
    return itens;
  }

  function normTexto(s) {
    return String(s || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  function renderResultadosBusca(termo) {
    var lista = byId('busca-global-lista');
    if (!lista) return;
    var todos = construirIndiceBusca();
    var q = normTexto(termo).trim();
    var tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    var filtrados = tokens.length
      ? todos.filter(function (it) {
          var alvo = normTexto(it.tipo + ' ' + it.titulo + ' ' + it.desc + ' ' + it.tags);
          return tokens.every(function (tk) { return alvo.indexOf(tk) >= 0; });
        })
      : todos.slice(0, 14);

    if (!filtrados.length) {
      lista.innerHTML = '<div class="busca-vazio">Nenhum resultado para <strong>' + String(termo).replace(/[&<>"]/g, '') + '</strong>.</div>';
      buscaAtivoIdx = 0;
      return;
    }

    var exibir = filtrados.slice(0, 16);
    if (buscaAtivoIdx >= exibir.length) buscaAtivoIdx = 0;

    lista.innerHTML = exibir.map(function (it, idx) {
      return (
        '<a class="busca-item' + (idx === buscaAtivoIdx ? ' ativo' : '') + '" href="' + it.href + '" data-busca-idx="' + idx + '">' +
          '<div class="busca-item-topo">' +
            '<span class="busca-item-titulo">' + it.titulo + '</span>' +
            '<span class="badge badge-primary">' + it.tipo + '</span>' +
          '</div>' +
          '<div class="busca-item-desc">' + it.desc + '</div>' +
        '</a>'
      );
    }).join('');
  }

  function abrirBuscaGlobal() {
    var f = byId('modal-busca-fundo');
    if (!f) {
      f = document.createElement('div');
      f.id = 'modal-busca-fundo';
      f.className = 'modal-fundo';
      f.innerHTML =
        '<div id="modal-busca-caixa" class="modal-caixa modal-busca-caixa" role="dialog" aria-modal="true" aria-label="Busca rápida da CFIS">' +
          '<div class="busca-input-wrap">' +
            '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"></circle><line x1="20" y1="20" x2="16.4" y2="16.4"></line></svg>' +
            '<input id="busca-global-input" type="search" placeholder="Buscar módulos, equações, Saiba Mais, ferramentas..." autocomplete="off" />' +
            '<button id="btn-fechar-busca" type="button" class="btn-fechar" aria-label="Fechar busca">✕</button>' +
          '</div>' +
          '<div id="busca-global-lista" class="busca-lista"></div>' +
          '<div class="busca-rodape">' +
            '<span><kbd>↑</kbd><kbd>↓</kbd> navegar</span>' +
            '<span><kbd>Enter</kbd> abrir</span>' +
            '<span><kbd>Esc</kbd> fechar</span>' +
          '</div>' +
        '</div>';
      document.body.appendChild(f);
      f.addEventListener('click', fecharBuscaGlobal);
      byId('modal-busca-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      byId('btn-fechar-busca').addEventListener('click', fecharBuscaGlobal);

      var inp = byId('busca-global-input');
      inp.addEventListener('input', function () {
        buscaAtivoIdx = 0;
        renderResultadosBusca(inp.value);
      });
      inp.addEventListener('keydown', function (ev) {
        var itens = Array.from(document.querySelectorAll('#busca-global-lista .busca-item'));
        if (!itens.length) return;
        if (ev.key === 'ArrowDown') {
          ev.preventDefault();
          buscaAtivoIdx = (buscaAtivoIdx + 1) % itens.length;
          itens.forEach(function (el, i) { el.classList.toggle('ativo', i === buscaAtivoIdx); });
          itens[buscaAtivoIdx].scrollIntoView({ block: 'nearest' });
        } else if (ev.key === 'ArrowUp') {
          ev.preventDefault();
          buscaAtivoIdx = (buscaAtivoIdx - 1 + itens.length) % itens.length;
          itens.forEach(function (el, i) { el.classList.toggle('ativo', i === buscaAtivoIdx); });
          itens[buscaAtivoIdx].scrollIntoView({ block: 'nearest' });
        } else if (ev.key === 'Enter') {
          ev.preventDefault();
          var alvo = itens[buscaAtivoIdx];
          if (alvo && alvo.href) window.location.href = alvo.href;
        }
      });
    }

    buscaAtivoIdx = 0;
    f.classList.add('aberto');
    var input = byId('busca-global-input');
    renderResultadosBusca(input ? input.value : '');
    if (!buscaTopicosCarregado && !Array.isArray(window.CFIS_BUSCA_TOPICOS)) {
      buscaTopicosCarregado = true;
      var sc = document.createElement('script');
      sc.src = getBase() + 'dados/indice-busca.js?v=' + encodeURIComponent(getAssetVersion());
      sc.onload = function () {
        buscaItensCache = null;
        renderResultadosBusca(input ? input.value : '');
      };
      document.body.appendChild(sc);
    }
    window.setTimeout(function () { if (input) input.focus(); }, 25);
  }

  function fecharBuscaGlobal() {
    var f = byId('modal-busca-fundo');
    if (f) f.classList.remove('aberto');
  }

  /* =======================================================================
     EXPORTAÇÃO PNG 2× COM MARCA D'ÁGUA PARA TODOS OS SIMULADORES DO LAB
     ======================================================================= */
  function exportarCanvasSimuladorPNG(canvas, titulo) {
    if (!canvas || !canvas.width || !canvas.height) return;
    try {
      var escala = 2;
      var pad = 20 * escala;
      var headerH = 34 * escala;
      var outW = canvas.width * escala + pad * 2;
      var outH = canvas.height * escala + pad * 2 + headerH;

      var off = document.createElement('canvas');
      off.width = outW;
      off.height = outH;
      var ctx = off.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, outW, outH);

      // Cabeçalho limpo
      var cfg = getConfig();
      ctx.fillStyle = '#0F172A';
      ctx.font = '700 ' + (14 * escala) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'middle';
      ctx.fillText((titulo || document.title || cfg.sigla), pad, pad / 2 + headerH / 2);

      ctx.fillStyle = '#64748B';
      ctx.font = '500 ' + (11 * escala) + 'px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
      ctx.textAlign = 'right';
      var dataTxt = new Date().toLocaleDateString('pt-BR');
      ctx.fillText(cfg.sigla + ' • ' + dataTxt, outW - pad, pad / 2 + headerH / 2);

      ctx.drawImage(canvas, pad, headerH + pad / 2, canvas.width * escala, canvas.height * escala);
      ctx.strokeStyle = '#CBD5E1';
      ctx.lineWidth = escala;
      ctx.strokeRect(pad, headerH + pad / 2, canvas.width * escala, canvas.height * escala);

      desenharMarcaDagua(ctx, outW, outH);

      var cod = obterCodigoModuloDaPagina(getPaginaAtual()) || 'sim';
      var slug = String(titulo || cod).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40);
      var link = document.createElement('a');
      link.download = (getConfig().sigla || 'cfis').toLowerCase().replace(/\s+/g, '') + '-' + (slug || cod) + '.png';
      link.href = off.toDataURL('image/png');
      link.click();
      mostrarAviso('Imagem PNG 2× exportada com marca d\'água!');
    } catch (err) {
      mostrarAviso('Não foi possível exportar este gráfico em PNG.');
    }
  }

  function injetarBotoesExportPNG() {
    var pagAtual = getPaginaAtual();
    if (pagAtual.indexOf('modulos/') !== 0) return;
    var painelLab = document.querySelector('.tab-panel[data-panel="lab"]');
    if (!painelLab) return;

    var canvases = Array.from(painelLab.querySelectorAll('canvas'));
    canvases.forEach(function (cv, idx) {
      if (cv.getAttribute('data-cfis-png-bound') === 'true') return;
      var w = cv.width || cv.clientWidth || 0;
      if (w > 0 && w < 160) return;
      if (cv.parentElement && cv.parentElement.querySelector('[data-export-png]')) return;
      cv.setAttribute('data-cfis-png-bound', 'true');

      var card = cv.closest('.card, .sim-box, .lab-card') || cv.parentElement;
      var titEl = card ? card.querySelector('h2, h3, .card-title') : null;
      var cod = obterCodigoModuloDaPagina(pagAtual).toUpperCase();
      var titulo = (titEl && titEl.textContent.trim()) || (cod + ' — Simulação ' + (idx + 1));

      var bar = document.createElement('div');
      bar.className = 'sim-png-bar';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn btn-outline btn-sm btn-export-png';
      btn.setAttribute('data-export-png', 'true');
      btn.title = 'Baixar imagem PNG em alta resolução (2×) com marca d\'água';
      btn.innerHTML =
        '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>' +
          '<polyline points="7 10 12 15 17 10"></polyline>' +
          '<line x1="12" y1="15" x2="12" y2="3"></line>' +
        '</svg><span>Salvar PNG 2×</span>';
      btn.addEventListener('click', function () {
        exportarCanvasSimuladorPNG(cv, titulo);
      });
      bar.appendChild(btn);

      if (cv.nextSibling) cv.parentNode.insertBefore(bar, cv.nextSibling);
      else cv.parentNode.appendChild(bar);
    });
  }

  /* =======================================================================
     PWA / MODO OFFLINE REAL (manifest.json + Service Worker)
     ======================================================================= */
  function registrarPWA() {
    var base = getBase();
    if (!document.querySelector('link[rel="manifest"]') && document.head) {
      var lnk = document.createElement('link');
      lnk.rel = 'manifest';
      lnk.href = base + 'manifest.json';
      document.head.appendChild(lnk);
    }
    if (window.location.protocol !== 'https:' && window.location.protocol !== 'http:') return;
    if (!('serviceWorker' in navigator)) return;
    try {
      navigator.serviceWorker.register(base + 'sw.js').catch(function () {});
    } catch (e) {}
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

  var bancadaSlideState = { slides: [], idx: 0, total: 0, built: false };

  function construirSlidesBancada() {
    if (bancadaSlideState.built) return;
    var painel = document.querySelector('.tab-panel[data-panel="bancada"]');
    if (!painel) return;
    var cardOrig = painel.querySelector(':scope > .card');
    if (!cardOrig) return;

    var filhos = Array.from(cardOrig.children);
    if (!filhos.length) return;

    var wrap = byId('cfis-bancada-slides');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'cfis-bancada-slides';
      wrap.className = 'bancada-slides-wrap';
      painel.appendChild(wrap);
    }
    wrap.innerHTML = '';

    var grupos = [];
    var abertura = [];
    var equacaoETabela = [];
    var erros = [];

    filhos.forEach(function (el) {
      if (el.hasAttribute && el.hasAttribute('data-bancada-skip-clone')) return;
      if (el.classList.contains('grid-2')) {
        if (abertura.length) {
          grupos.push({ kicker: 'Apresentação da Prática', nodes: abertura.slice() });
          abertura = [];
        }
        var cols = Array.from(el.children);
        cols.forEach(function (col) {
          var h = col.querySelector('h2, h3');
          grupos.push({
            kicker: h ? h.textContent.trim() : 'Etapa do Roteiro',
            nodes: [col],
            singleCol: true
          });
        });
      } else if (el.classList.contains('latex-block') || el.classList.contains('dados-tabela-wrap')) {
        equacaoETabela.push(el);
      } else if (el.classList.contains('callout-amber')) {
        erros.push(el);
      } else {
        abertura.push(el);
      }
    });

    if (abertura.length) {
      grupos.unshift({ kicker: 'Apresentação da Prática', nodes: abertura });
    }
    if (equacaoETabela.length) {
      var temTabela = equacaoETabela.some(function (n) { return n.classList.contains('dados-tabela-wrap'); });
      grupos.push({
        kicker: temTabela ? 'Modelo Matemático & Registro de Dados' : 'Modelo Matemático',
        nodes: equacaoETabela
      });
    }
    if (erros.length) {
      grupos.push({ kicker: 'Análise Crítica & Discussão', nodes: erros });
    }

    if (grupos.length <= 1) {
      grupos = [{ kicker: 'Bancada Experimental', nodes: filhos }];
    }

    grupos.forEach(function (g, idx) {
      var art = document.createElement('article');
      art.className = 'card bancada-slide';
      var inner = document.createElement('div');
      inner.className = 'bancada-slide-corpo';

      if (idx > 0 && g.kicker) {
        var kick = document.createElement('span');
        kick.className = 'kicker bancada-slide-kicker';
        kick.textContent = 'Etapa ' + idx + ' de ' + (grupos.length - 1) + ' • ' + g.kicker;
        inner.appendChild(kick);
      }

      g.nodes.forEach(function (n) {
        var clone = n.cloneNode(true);
        // Remove id duplicado para não interferir com botões originais
        clone.querySelectorAll('[id]').forEach(function (c) { c.removeAttribute('id'); });
        if (clone.id) clone.removeAttribute('id');
        if (idx > 0 && g.singleCol) {
          var tituloDup = clone.querySelector(':scope > h2, :scope > h3');
          if (tituloDup) tituloDup.style.fontSize = '1.8rem';
        }
        inner.appendChild(clone);
      });

      art.appendChild(inner);
      wrap.appendChild(art);
    });

    if (window.CFIS_BANCADA_ATIV_EXT && typeof window.CFIS_BANCADA_ATIV_EXT.injetarSlides === 'function') {
      window.CFIS_BANCADA_ATIV_EXT.injetarSlides(wrap);
    }

    bancadaSlideState.slides = Array.from(wrap.querySelectorAll('.bancada-slide'));
    bancadaSlideState.total = bancadaSlideState.slides.length;
    bancadaSlideState.idx = 0;
    bancadaSlideState.built = true;

    renderizarMath(wrap);
  }

  function irParaSlideBancada(alvo) {
    if (typeof selecionarAba === 'function') {
      selecionarAba('bancada');
    }
    if (!document.body.classList.contains('modo-projetor')) {
      alternarModoProjetor(true);
    }
    construirSlidesBancada();
    var idx = 0;
    if (typeof alvo === 'number' && isFinite(alvo)) {
      idx = Math.max(0, Math.min(bancadaSlideState.total - 1, alvo));
    } else if (typeof alvo === 'string') {
      var found = bancadaSlideState.slides.findIndex(function (sl) {
        return sl.getAttribute('data-bancada-slide-key') === alvo;
      });
      if (found >= 0) idx = found;
    }
    bancadaSlideState.idx = idx;
    atualizarSlidesConceito();
  }

  function avancarSlideBancada(delta) {
    if (!document.body.classList.contains('modo-projetor')) return false;
    construirSlidesBancada();
    var novo = bancadaSlideState.idx + (delta || 1);
    if (novo >= 0 && novo < bancadaSlideState.total) {
      bancadaSlideState.idx = novo;
      atualizarSlidesConceito();
      return true;
    }
    return false;
  }

  function renderizarDotsBarra(total, idxAtivo, modoPrefixo) {
    if (!slideState.bar) return;
    var dotsWrap = slideState.bar.querySelector('.slide-dots');
    if (!dotsWrap) return;
    if (dotsWrap.getAttribute('data-modo') !== modoPrefixo || dotsWrap.children.length !== total) {
      dotsWrap.setAttribute('data-modo', modoPrefixo);
      dotsWrap.innerHTML = Array.from({ length: total }).map(function (_, i) {
        return '<button type="button" class="slide-dot' + (i === idxAtivo ? ' ativo' : '') + '" data-slide-goto="' + i + '" aria-label="Ir para o slide ' + (i + 1) + '"></button>';
      }).join('');
      dotsWrap.querySelectorAll('[data-slide-goto]').forEach(function (dot) {
        dot.addEventListener('click', function () {
          var alvo = parseInt(dot.getAttribute('data-slide-goto'), 10) || 0;
          if (getAbaAtiva() === 'bancada') {
            bancadaSlideState.idx = alvo;
          } else {
            slideState.idx = alvo;
          }
          atualizarSlidesConceito();
        });
      });
    } else {
      dotsWrap.querySelectorAll('.slide-dot').forEach(function (dot, i) {
        dot.classList.toggle('ativo', i === idxAtivo);
      });
    }
    dotsWrap.style.display = 'flex';
  }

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
    var modoBancada = !!(emProjetor && abaAtual === 'bancada');
    var painel = document.querySelector('.tab-panel[data-panel="conceito"]');

    if (modoBancada) construirSlidesBancada();

    document.body.classList.toggle('em-slides-conceito', modoSlide);
    document.body.classList.toggle('em-projetor-bancada', modoBancada);
    document.body.classList.toggle('em-projetor-nav', emProjetor);
    if (painel) painel.classList.toggle('slides-ativos', modoSlide);

    slideState.slides.forEach(function (sl, i) {
      sl.classList.toggle('slide-atual', modoSlide && i === slideState.idx);
    });

    bancadaSlideState.slides.forEach(function (sl, i) {
      sl.classList.toggle('slide-atual', modoBancada && i === bancadaSlideState.idx);
    });

    var revCard = byId('cfis-revisao-dinamica');
    if (revCard) {
      revCard.style.display = (!modoSlide || slideState.idx === 0) ? '' : 'none';
      if (modoSlide && slideState.idx !== 0) revCard.open = false;
    }

    if (slideState.bar) {
      slideState.bar.style.display = emProjetor ? 'flex' : 'none';
      var ind = byId('cfis-slide-indicador');
      var prev = byId('cfis-slide-prev');
      var next = byId('cfis-slide-next');
      var dotsWrap = slideState.bar.querySelector('.slide-dots');
      var tabIdx = slideState.tabOrder.indexOf(abaAtual);
      if (tabIdx < 0) tabIdx = 0;

      if (modoSlide) {
        renderizarDotsBarra(slideState.total, slideState.idx, 'conceito');
        if (ind) ind.textContent = (slideState.idx + 1) + ' / ' + slideState.total;
        if (prev) {
          prev.disabled = slideState.idx <= 0;
          prev.textContent = '← Anterior';
        }
        if (next) {
          var semProxAba = (slideState.tabOrder.length <= 1);
          next.disabled = semProxAba && slideState.idx >= slideState.total - 1;
          next.textContent = (slideState.idx >= slideState.total - 1)
            ? (semProxAba ? 'Fim' : 'Laboratório →')
            : 'Próximo →';
        }
      } else if (modoBancada && bancadaSlideState.total > 0) {
        renderizarDotsBarra(bancadaSlideState.total, bancadaSlideState.idx, 'bancada');
        if (ind) ind.textContent = (bancadaSlideState.idx + 1) + ' / ' + bancadaSlideState.total;
        if (prev) {
          prev.disabled = false;
          prev.textContent = bancadaSlideState.idx <= 0 ? '← Laboratório' : '← Anterior';
        }
        if (next) {
          next.disabled = false;
          next.textContent = (bancadaSlideState.idx >= bancadaSlideState.total - 1) ? 'Exercícios →' : 'Próximo →';
        }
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
        var codNav = obterCodigoModuloDaPagina(getPaginaAtual());
        if (codNav) progressoApi.marcarSlide(codNav, slideState.idx);
        atualizarSlidesConceito();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
      }
      return;
    }

    if (abaAtual === 'bancada' && document.body.classList.contains('modo-projetor') && bancadaSlideState.total > 0) {
      var bTarget = bancadaSlideState.idx + delta;
      if (bTarget >= bancadaSlideState.total) {
        var proxB = slideState.tabOrder[tabIdx + 1];
        if (proxB) {
          selecionarAba(proxB);
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        }
        return;
      }
      if (bTarget < 0) {
        var antB = slideState.tabOrder[tabIdx - 1];
        if (antB) {
          selecionarAba(antB);
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        }
        return;
      }
      bancadaSlideState.idx = bTarget;
      atualizarSlidesConceito();
      try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
      return;
    }

    var novoTabIdx = tabIdx + delta;
    if (novoTabIdx >= 0 && novoTabIdx < slideState.tabOrder.length) {
      var novaAba = slideState.tabOrder[novoTabIdx];
      if (novaAba === 'conceito' && delta < 0) {
        slideState.idx = slideState.total - 1;
      }
      if (novaAba === 'bancada' && delta < 0 && bancadaSlideState.total > 0) {
        bancadaSlideState.idx = bancadaSlideState.total - 1;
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
    } else {
      slideState.tabOrder = ['conceito'];
    }

    slideState.slides = slides;
    slideState.total = slides.length;
    var slideInicial = lerSlideInicialDaUrl(slides.length);
    slideState.idx = slideInicial >= 0 ? slideInicial : 0;

    var codPag = obterCodigoModuloDaPagina(getPaginaAtual());
    if (codPag) progressoApi.marcarSlide(codPag, slideState.idx);
    if (slideInicial >= 0) {
      var slAlvo = slides[slideInicial];
      if (slAlvo && !document.body.classList.contains('modo-projetor')) {
        window.setTimeout(function () {
          slAlvo.scrollIntoView({ behavior: 'smooth', block: 'start' });
          slAlvo.classList.add('slide-destaque-retorno');
          window.setTimeout(function () { slAlvo.classList.remove('slide-destaque-retorno'); }, 1800);
        }, 120);
      }
    }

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
      if (abaAtual === 'conceito' || abaAtual === 'bancada') {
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
     MODO SLIDES POR SEÇÃO (PÁGINAS DE GUIA / CONTEÚDO MULTI-ABA)
     Ativado quando <body data-slides-por-secao="true">
     ======================================================================= */
  function iniciarSlidesPorSecao() {
    if (!document.body || document.body.getAttribute('data-slides-por-secao') !== 'true') return;
    var tabBtns = Array.from(document.querySelectorAll('.tab-btn[data-tab]'));
    if (!tabBtns.length) return;

    var bar = byId('cfis-slide-bar');
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'cfis-slide-bar';
      bar.className = 'slide-ctrl-bar';
      bar.innerHTML =
        '<button type="button" id="cfis-slide-prev" class="btn btn-outline btn-sm">← Anterior</button>' +
        '<div style="display:flex;align-items:center;gap:0.7rem;flex-wrap:wrap;justify-content:center;">' +
          '<div class="slide-dots"></div>' +
          '<span id="cfis-slide-indicador" class="mono" style="font-size:0.85rem;font-weight:800;color:var(--primary);"></span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.4rem;">' +
          '<button type="button" id="cfis-slide-next" class="btn btn-primary btn-sm">Próximo →</button>' +
          '<button type="button" id="cfis-slide-exit" class="btn btn-outline btn-sm" title="Sair do modo slides">Sair</button>' +
        '</div>';
      document.body.appendChild(bar);
    }

    var state = { idxPorAba: {}, emCapa: false };
    var capaEl = document.querySelector('[data-slide-capa="true"]');

    function getSecoesDisponiveis() {
      return tabBtns.filter(function (b) {
        var req = b.getAttribute('data-requer-senha') === 'true';
        if (req && !professorAutenticado()) return false;
        var tab = b.getAttribute('data-tab');
        var p = document.querySelector('.tab-panel[data-panel="' + tab + '"]');
        return p && p.querySelectorAll('.secao-slide').length > 0;
      }).map(function (b) {
        var tab = b.getAttribute('data-tab');
        var nomeLimpo = (b.getAttribute('data-slide-label') || b.textContent || tab)
          .replace(/[🔒]/g, '')
          .replace(/\s+/g, ' ')
          .trim();
        return { tab: tab, nome: nomeLimpo };
      });
    }

    function getSlidesDaAba(tab) {
      var p = document.querySelector('.tab-panel[data-panel="' + tab + '"]');
      if (!p) return [];
      return Array.from(p.querySelectorAll('.secao-slide'));
    }

    function atualizar() {
      var emProjetor = document.body.classList.contains('modo-projetor');
      var abaAtual = getAbaAtiva();
      var slides = getSlidesDaAba(abaAtual);
      var secoes = getSecoesDisponiveis();
      var secIdx = secoes.findIndex(function (s) { return s.tab === abaAtual; });

      var mostrarCapa = !!(emProjetor && capaEl && state.emCapa);
      document.body.classList.toggle('em-slides-secao', !!(emProjetor && (slides.length || capaEl)));
      document.body.classList.toggle('em-capa-slide', mostrarCapa);
      document.body.classList.toggle('em-projetor-nav', emProjetor);

      document.querySelectorAll('.secao-slide').forEach(function (sl) {
        sl.classList.remove('slide-atual');
      });

      if (!emProjetor || (!slides.length && !capaEl)) {
        bar.style.display = 'none';
        return;
      }

      var ind = byId('cfis-slide-indicador');
      var prev = byId('cfis-slide-prev');
      var next = byId('cfis-slide-next');
      var dotsWrap = bar.querySelector('.slide-dots');

      if (mostrarCapa) {
        if (dotsWrap) {
          dotsWrap.style.display = 'flex';
          dotsWrap.innerHTML = '<button type="button" class="slide-dot ativo" aria-label="Capa"></button>';
        }
        if (ind) ind.textContent = 'Apresentação • Capa';
        if (prev) {
          prev.disabled = true;
          prev.textContent = '← Anterior';
        }
        if (next) {
          next.disabled = secoes.length === 0;
          next.textContent = secoes.length > 0 ? nomeLimpoCurto(secoes[0].nome) + ' →' : 'Fim do Guia';
        }
        bar.style.display = 'flex';
        return;
      }

      var curIdx = state.idxPorAba[abaAtual] || 0;
      curIdx = Math.max(0, Math.min(slides.length - 1, curIdx));
      state.idxPorAba[abaAtual] = curIdx;

      if (slides[curIdx]) {
        slides[curIdx].classList.add('slide-atual');
        renderizarMath(slides[curIdx]);
      }

      if (dotsWrap) {
        dotsWrap.style.display = 'flex';
        dotsWrap.innerHTML = slides.map(function (_, i) {
          return '<button type="button" class="slide-dot' + (i === curIdx ? ' ativo' : '') + '" data-ss-goto="' + i + '" aria-label="Ir para o slide ' + (i + 1) + '"></button>';
        }).join('');
        dotsWrap.querySelectorAll('[data-ss-goto]').forEach(function (dot) {
          dot.addEventListener('click', function () {
            state.emCapa = false;
            state.idxPorAba[abaAtual] = parseInt(dot.getAttribute('data-ss-goto'), 10) || 0;
            atualizar();
            try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
          });
        });
      }

      var nomeSecao = secIdx >= 0 ? secoes[secIdx].nome : '';

      if (ind) {
        ind.textContent = (nomeLimpoCurto(nomeSecao) ? nomeLimpoCurto(nomeSecao) + ' • ' : '') + (curIdx + 1) + ' / ' + slides.length;
      }

      if (prev) {
        var semAnt = (curIdx <= 0 && secIdx <= 0 && !capaEl);
        prev.disabled = semAnt;
        if (curIdx > 0) {
          prev.textContent = '← Anterior';
        } else if (secIdx > 0) {
          prev.textContent = '← ' + nomeLimpoCurto(secoes[secIdx - 1].nome);
        } else if (capaEl) {
          prev.textContent = '← Capa';
        } else {
          prev.textContent = '← Anterior';
        }
      }

      if (next) {
        var semProx = (curIdx >= slides.length - 1 && (secIdx < 0 || secIdx >= secoes.length - 1));
        next.disabled = semProx;
        if (curIdx < slides.length - 1) {
          next.textContent = 'Próximo →';
        } else if (secIdx >= 0 && secIdx < secoes.length - 1) {
          next.textContent = nomeLimpoCurto(secoes[secIdx + 1].nome) + ' →';
        } else {
          next.textContent = 'Fim do Guia';
        }
      }

      bar.style.display = 'flex';
    }

    function nomeLimpoCurto(s) {
      return String(s || '').replace(/^\d+\.\s*/, '').trim();
    }

    function navegar(delta) {
      var secoes = getSecoesDisponiveis();

      if (capaEl && state.emCapa) {
        if (delta > 0 && secoes.length > 0) {
          state.emCapa = false;
          var primeiraTab = secoes[0].tab;
          state.idxPorAba[primeiraTab] = 0;
          selecionarAba(primeiraTab);
          try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        }
        return;
      }

      var abaAtual = getAbaAtiva();
      var slides = getSlidesDaAba(abaAtual);
      if (!slides.length) return;
      var curIdx = state.idxPorAba[abaAtual] || 0;
      var alvo = curIdx + delta;

      if (alvo >= 0 && alvo < slides.length) {
        state.idxPorAba[abaAtual] = alvo;
        atualizar();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        return;
      }

      var secIdx = secoes.findIndex(function (s) { return s.tab === abaAtual; });
      if (secIdx < 0) return;

      if (delta < 0 && secIdx === 0 && capaEl) {
        state.emCapa = true;
        atualizar();
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
        return;
      }

      var novaSecIdx = secIdx + (delta > 0 ? 1 : -1);
      if (novaSecIdx >= 0 && novaSecIdx < secoes.length) {
        var novaTab = secoes[novaSecIdx].tab;
        var novosSlides = getSlidesDaAba(novaTab);
        state.idxPorAba[novaTab] = delta > 0 ? 0 : Math.max(0, novosSlides.length - 1);
        selecionarAba(novaTab);
        try { window.scrollTo({ top: 0, behavior: 'smooth' }); } catch (e) {}
      }
    }

    byId('cfis-slide-prev').addEventListener('click', function () { navegar(-1); });
    byId('cfis-slide-next').addEventListener('click', function () { navegar(1); });
    byId('cfis-slide-exit').addEventListener('click', function () { alternarModoProjetor(false); });

    document.addEventListener('cfis:projetor', function (ev) {
      if (ev && ev.detail && ev.detail.ativo && capaEl) {
        state.emCapa = true;
      } else {
        state.emCapa = false;
      }
      atualizar();
    });
    document.addEventListener('cfis:tabchange', function () {
      state.emCapa = false;
      atualizar();
    });
    document.addEventListener('keydown', function (ev) {
      if (!document.body.classList.contains('modo-projetor')) return;
      if (byId('cfis-guru-drawer') && byId('cfis-guru-drawer').classList.contains('aberto')) return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
        if (ev.key === ' ' && ev.target && ev.target.closest && ev.target.closest('summary, button, a')) return;
        ev.preventDefault();
        navegar(1);
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        ev.preventDefault();
        navegar(-1);
      }
    });

    atualizar();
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

  var _ultimoLabGuiaId = '';
  var _ultimoLabGuiaBtn = null;
  document.addEventListener('click', function (ev) {
    var b = ev.target && ev.target.closest ? ev.target.closest('[data-lab-guia]') : null;
    if (b) {
      _ultimoLabGuiaId = b.getAttribute('data-lab-guia') || '';
      _ultimoLabGuiaBtn = b;
    }
  }, true);

  function fmtNumPt(v) {
    return String(v == null ? '' : v).replace('.', ',');
  }

  function limparTextoInline(html) {
    return String(html || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function extrairAnatomiaBancada(btn, guia) {
    if (guia && guia.anatomia) return guia.anatomia;
    var pane = null;
    if (btn && btn.closest) {
      pane = btn.closest('.lab-hero-stage[data-lab-pane]') || btn.closest('[data-lab-pane]');
    }
    if (!pane && _ultimoLabGuiaId) {
      pane = document.querySelector('.lab-hero-stage[data-lab-pane="' + _ultimoLabGuiaId + '"]');
    }
    if (!pane) return null;

    var controles = [];
    var vistos = {};
    pane.querySelectorAll('input[type="range"], select').forEach(function (inp) {
      if (inp.closest('.lab-challenge-box, .lab-desafio-box, .lab-sm-painel')) return;
      if (inp.id && vistos[inp.id]) return;
      if (inp.id) vistos[inp.id] = true;

      var nome = '';
      var item = inp.closest('.lab-slider-item, .slider-grupo, .lab-ctrl, .form-group');
      if (item) {
        var lblEl = item.querySelector('.lab-slider-lbl, .slider-label > span:first-child, label');
        if (lblEl) {
          var clone = lblEl.cloneNode(true);
          clone.querySelectorAll('.mono, .slider-val, output, small').forEach(function (s) { s.remove(); });
          nome = clone.innerHTML.trim();
        }
      }
      if (!nome && inp.id) {
        var extLbl = pane.querySelector('label[for="' + inp.id + '"]');
        if (extLbl) nome = extLbl.innerHTML.trim();
      }
      if (!nome) nome = (inp.getAttribute('aria-label') || inp.getAttribute('title') || inp.id || 'Controle').trim();
      if (nome.length > 90) nome = limparTextoInline(nome).slice(0, 88) + '…';

      if (inp.tagName === 'SELECT') {
        var opts = Array.prototype.map.call(inp.options, function (o) { return o.textContent.trim(); }).filter(Boolean);
        var faixaSel = opts.length > 4 ? (opts.slice(0, 4).join(' | ') + '…') : opts.join(' | ');
        var padraoSel = inp.options[inp.selectedIndex] ? inp.options[inp.selectedIndex].textContent.trim() : '—';
        controles.push({ nome: nome, faixa: faixaSel || '—', passo: '—', padrao: padraoSel });
      } else {
        var dflt = inp.getAttribute('value') != null ? inp.getAttribute('value') : (inp.defaultValue || inp.value);
        controles.push({
          nome: nome,
          faixa: fmtNumPt(inp.min !== '' ? inp.min : '0') + ' a ' + fmtNumPt(inp.max !== '' ? inp.max : '—'),
          passo: fmtNumPt(inp.step || '1'),
          padrao: fmtNumPt(dflt)
        });
      }
    });

    var kpis = [];
    var kpiSeen = {};
    pane.querySelectorAll('.lab-kpi .lab-kpi-lbl').forEach(function (kl) {
      var h = kl.innerHTML.trim();
      var k = limparTextoInline(h).toLowerCase();
      if (h && !kpiSeen[k]) { kpiSeen[k] = true; kpis.push(h); }
    });

    var perfis = [];
    var recursos = [];
    var recSeen = {};
    function addRec(txt) {
      var t = String(txt || '').replace(/\s+/g, ' ').trim();
      if (!t || t === 'ⓘ Sobre' || /^Sobre$/i.test(t)) return;
      var k = t.toLowerCase();
      if (!recSeen[k]) { recSeen[k] = true; recursos.push(t); }
    }

    var tb = pane.querySelector('.lab-toolbar');
    if (tb) {
      tb.querySelectorAll('.lab-mode-group').forEach(function (grp) {
        var gLbl = grp.querySelector('.lab-group-lbl');
        var gTxt = gLbl ? gLbl.textContent.trim().toLowerCase() : '';
        var btns = grp.querySelectorAll('button');
        if (gTxt === 'modo' || gTxt === 'mode') {
          btns.forEach(function (b) {
            if (/desafio/i.test(b.textContent)) addRec('Modo Desafio interativo');
          });
        } else if (gTxt === 'ação' || gTxt === 'ações' || gTxt === 'controles' || gTxt === 'execução') {
          btns.forEach(function (b) { addRec(b.textContent); });
        } else {
          btns.forEach(function (b) {
            var t = b.textContent.replace(/\s+/g, ' ').trim();
            if (t && perfis.indexOf(t) === -1) perfis.push(t);
          });
        }
      });
      tb.querySelectorAll(':scope > button').forEach(function (b) {
        if (b.classList.contains('lab-btn-sobre')) return;
        addRec(b.textContent);
      });
    }

    if (!controles.length && !kpis.length && !perfis.length && !recursos.length) return null;
    return { controles: controles, kpis: kpis, perfis: perfis, recursos: recursos };
  }

  function renderListaSm(val, tag) {
    if (!val) return '';
    if (Array.isArray(val)) {
      return '<' + tag + ' class="lab-sm-list">' + val.map(function (item) {
        if (item && typeof item === 'object') {
          return '<li>' + (item.titulo ? '<strong>' + item.titulo + ':</strong> ' : '') + (item.desc || item.html || '') + '</li>';
        }
        return '<li>' + item + '</li>';
      }).join('') + '</' + tag + '>';
    }
    return '<p>' + val + '</p>';
  }

  function renderizarSaibaMaisLab(sm, anatomia) {
    if (!sm) return '';
    var out = '';

    if (sm.equacoes) {
      out += '<div class="lab-sm-eq-banner"><span class="lab-sm-eq-tag">Modelo Matemático Central</span><div class="lab-sm-eq-body">' + sm.equacoes + '</div></div>';
    } else if (sm.resumo) {
      out += '<div class="lab-sm-eq-banner lab-sm-resumo-banner"><span class="lab-sm-eq-tag">Síntese &amp; Objetivo da Bancada</span><div class="lab-sm-resumo-body">' + sm.resumo + '</div></div>';
    }

    if (sm.svg) {
      out += '<figure class="lab-sm-figure">' + sm.svg +
        (sm.svgLegenda ? '<figcaption>' + sm.svgLegenda + '</figcaption>' : '') +
        '</figure>';
    }

    if (sm.equacoes && sm.resumo) {
      out += '<div class="lab-guia-sm-sec"><p>' + sm.resumo + '</p></div>';
    }

    if (Array.isArray(sm.teoria) && sm.teoria.length) {
      var ehObjeto = sm.teoria[0] && typeof sm.teoria[0] === 'object';
      if (ehObjeto) {
        out += '<div class="lab-guia-sm-sec"><h4>📐 Fundamentação Teórica &amp; Dedução Passo a Passo</h4><div class="lab-sm-cards">';
        sm.teoria.forEach(function (t) {
          out += '<article class="lab-sm-card"><h5>' + (t.titulo || '') + '</h5>';
          if (t.eq) out += '<div class="latex-block lab-sm-eq">' + t.eq + '</div>';
          if (t.html) out += '<div class="lab-sm-txt">' + t.html + '</div>';
          out += '</article>';
        });
        out += '</div></div>';
      } else {
        out += '<div class="lab-guia-sm-sec"><h4>📐 Fundamentação Teórica &amp; Dedução Passo a Passo</h4>' + renderListaSm(sm.teoria, 'ul') + '</div>';
      }
    }

    if (anatomia) {
      var aParts = [];
      if (anatomia.controles && anatomia.controles.length) {
        aParts.push(
          '<div class="lab-sm-table-wrap"><table class="lab-sm-table">' +
          '<thead><tr><th>Controle / Parâmetro</th><th>Faixa / Opções</th><th>Passo</th><th>Padrão</th></tr></thead>' +
          '<tbody>' + anatomia.controles.map(function (c) {
            return '<tr><td><strong>' + c.nome + '</strong></td><td><code>' + c.faixa + '</code></td><td><code>' + c.passo + '</code></td><td><code>' + c.padrao + '</code></td></tr>';
          }).join('') + '</tbody></table></div>'
        );
      }
      if (anatomia.kpis && anatomia.kpis.length) {
        aParts.push('<div class="lab-sm-chips-row"><span class="lab-sm-chip-lbl">Saídas / KPIs ao vivo:</span>' +
          anatomia.kpis.map(function (k) { return '<span class="lab-sm-chip kpi">' + k + '</span>'; }).join('') + '</div>');
      }
      if (anatomia.perfis && anatomia.perfis.length) {
        aParts.push('<div class="lab-sm-chips-row"><span class="lab-sm-chip-lbl">Perfis / Opções:</span>' +
          anatomia.perfis.map(function (p) { return '<span class="lab-sm-chip perfil">' + p + '</span>'; }).join('') + '</div>');
      }
      if (anatomia.recursos && anatomia.recursos.length) {
        aParts.push('<div class="lab-sm-chips-row"><span class="lab-sm-chip-lbl">Ferramentas:</span>' +
          anatomia.recursos.map(function (r) { return '<span class="lab-sm-chip tool">' + r + '</span>'; }).join('') + '</div>');
      }
      if (aParts.length) {
        out += '<div class="lab-guia-sm-sec lab-sm-anatomia"><h4>🎛️ Anatomia Real da Bancada (Controles, KPIs &amp; Perfis)</h4>' + aParts.join('') + '</div>';
      }
    }

    if (Array.isArray(sm.parametros) && sm.parametros.length) {
      out += '<div class="lab-guia-sm-sec"><h4>🧭 Guia dos Parâmetros &amp; Efeitos na Simulação</h4>' +
        '<div class="lab-sm-table-wrap"><table class="lab-sm-table"><thead><tr><th>Controle / Parâmetro</th><th>Faixa / Fórmula</th><th>Efeito Físico &amp; Visual</th></tr></thead><tbody>' +
        sm.parametros.map(function (p) {
          return '<tr><td><strong>' + (p.nome || '') + '</strong></td><td><code>' + (p.faixa || '—') + '</code></td><td>' + (p.efeito || '') + '</td></tr>';
        }).join('') +
        '</tbody></table></div></div>';
    }

    var simul = sm.simulacao || sm.minucias;
    if (Array.isArray(simul) && simul.length) {
      if (simul[0] && typeof simul[0] === 'object') {
        out += '<div class="lab-guia-sm-sec"><h4>⚙️ Por Dentro da Simulação: Escalas, Algoritmos &amp; Hipóteses</h4><div class="lab-sm-grid">' +
          simul.map(function (m) {
            return '<div class="lab-sm-minucia"><strong>' + (m.titulo || '') + '</strong><span>' + (m.desc || '') + '</span></div>';
          }).join('') + '</div></div>';
      } else {
        out += '<div class="lab-guia-sm-sec"><h4>⚙️ Por Dentro da Simulação: Escalas, Algoritmos &amp; Hipóteses</h4>' + renderListaSm(simul, 'ul') + '</div>';
      }
    }

    if (sm.exemplo) {
      out += '<div class="lab-guia-sm-sec lab-sm-exemplo"><h4>🧮 Exemplo Numérico Resolvido (Confira na Bancada!)</h4>' + renderListaSm(sm.exemplo, 'ol') + '</div>';
    }

    var erros = sm.errosComuns || sm.armadilhas;
    if (erros && (!Array.isArray(erros) || erros.length)) {
      out += '<div class="lab-guia-sm-sec lab-sm-warn"><h4>⚠️ Armadilhas &amp; Erros Comuns</h4>' + renderListaSm(erros, 'ul') + '</div>';
    }

    if (sm.experimentos && (!Array.isArray(sm.experimentos) || sm.experimentos.length)) {
      out += '<div class="lab-guia-sm-sec lab-sm-exp"><h4>🔬 Roteiro de Experimentos Guiados</h4>' + renderListaSm(sm.experimentos, 'ol') + '</div>';
    }

    var apps = sm.aplicacoes || sm.conexao;
    if (apps) {
      out += '<div class="lab-guia-sm-sec lab-sm-apps"><h4>🏗️ Aplicações &amp; Conexão com o Curso</h4>' + renderListaSm(apps, 'ul') + '</div>';
    }

    if (sm.extraHtml) {
      out += '<div class="lab-sm-extra">' + sm.extraHtml + '</div>';
    }
    return out;
  }

  function resolverSaibaMaisLab(guia) {
    if (guia && guia.saibaMais) return guia.saibaMais;
    var db = window.CFIS_LAB_SAIBAMAIS;
    if (!db) return null;
    var modCod = (window.CFIS_MODULO_CONTEXTO && window.CFIS_MODULO_CONTEXTO.codigo) || '';
    var lid = (guia && guia.id) || _ultimoLabGuiaId || '';
    if (modCod && lid && db[modCod + ':' + lid]) return db[modCod + ':' + lid];
    if (lid && db[lid]) return db[lid];
    return null;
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

    var caixa = byId('modal-guia-bancada-caixa');
    caixa.classList.remove('sm-aberto');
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
      guia.passos.forEach(function (p) {
        if (p && typeof p === 'object') {
          html += '<li><strong>' + (p.titulo || '') + '</strong>';
          if (Array.isArray(p.subitens) && p.subitens.length) {
            html += '<ul class="lab-guia-subpassos">';
            p.subitens.forEach(function (sub) { html += '<li>' + sub + '</li>'; });
            html += '</ul>';
          }
          html += '</li>';
        } else {
          html += '<li>' + p + '</li>';
        }
      });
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

    var sm = resolverSaibaMaisLab(guia);
    var anatomia = sm ? extrairAnatomiaBancada(_ultimoLabGuiaBtn, guia) : null;
    if (sm) {
      html +=
        '<details class="lab-guia-sm">' +
          '<summary>' +
            '<span>📚 Saiba Mais — Teoria Completa, Esquema Técnico &amp; Minúcias do Laboratório</span>' +
            '<span class="lab-sm-badge">Guia Completo</span>' +
          '</summary>' +
          '<div class="lab-guia-sm-body">' +
            renderizarSaibaMaisLab(sm, anatomia) +
          '</div>' +
        '</details>';
    }

    var corpo = byId('guia-bancada-corpo');
    corpo.innerHTML = html;

    var detSm = corpo.querySelector('details.lab-guia-sm');
    if (detSm) {
      var mathDone = false;
      detSm.addEventListener('toggle', function () {
        caixa.classList.toggle('sm-aberto', detSm.open);
        if (detSm.open) {
          if (!mathDone) {
            mathDone = true;
            renderizarMath(detSm);
          }
          setTimeout(function () {
            detSm.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }, 60);
        }
      });
    }

    f.classList.add('aberto');
    renderizarMath(caixa);
  }

  /* =======================================================================
     REVISÃO DINÂMICA & RESGATE RÁPIDO (ADAPTADA AO PERFIL CURRICULAR ATIVO)
     ======================================================================= */
  function injetarRevisaoDinamica(est, pagAtual) {
    if (!est || !Array.isArray(est.unidades) || !pagAtual) return;
    if (pagAtual.indexOf('modulos/') !== 0) return;

    var painelConceito = document.querySelector('section.tab-panel[data-panel="conceito"]');
    if (!painelConceito || byId('cfis-revisao-dinamica')) return;

    var sequencia = [];
    est.unidades.forEach(function (u) {
      if (u.visivel === false || !Array.isArray(u.modulos)) return;
      u.modulos.forEach(function (m) {
        if (m.visivel !== false) sequencia.push({ mod: m, unid: u });
      });
    });

    var idx = sequencia.findIndex(function (item) { return item.mod.arquivo === pagAtual; });
    if (idx === -1) return;

    var atual = sequencia[idx].mod;
    var anterior = idx > 0 ? sequencia[idx - 1].mod : null;
    var mapaRev = est.revisaoPorModulo || {};
    var revAtual = mapaRev[atual.id];
    var revAnt = anterior ? mapaRev[anterior.id] : null;
    if (!revAtual && !revAnt) return;

    var base = getBase();
    var sufixoPerfil = '';
    try {
      var qp = new URLSearchParams(window.location.search || '').get('perfil');
      if (qp && est.perfis && est.perfis[qp]) sufixoPerfil = '?perfil=' + encodeURIComponent(qp);
    } catch (_) {}

    var posTexto = 'Módulo ' + (idx + 1) + ' de ' + sequencia.length + ' na trilha <strong>' + est.disciplina + '</strong>';
    var resumoTitulo = anterior
      ? ('Revisão rápida: ' + anterior.codigo + ' → ' + atual.codigo + ' • Resgate de pré-requisitos')
      : ('Resgate rápido de entrada • ' + atual.codigo);

    var html =
      '<summary style="cursor:pointer;list-style:none;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:0.6rem;padding:0.78rem 1.05rem;font-weight:700;color:var(--primary);font-size:0.9rem;">' +
        '<span>↺ ' + resumoTitulo + '</span>' +
        '<span class="text-sec" style="font-size:0.78rem;font-weight:600;">' + posTexto + ' ▾</span>' +
      '</summary>' +
      '<div style="padding:0 1.05rem 1rem;border-top:1px solid var(--border);margin-top:0.1rem;">' +
        '<div class="grid-2" style="margin-top:0.8rem;gap:0.9rem;">';

    if (anterior && revAnt && Array.isArray(revAnt.sintese) && revAnt.sintese.length) {
      html +=
          '<div class="callout callout-primary" style="margin:0;padding:0.75rem 0.9rem;">' +
            '<div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:0.4rem;margin-bottom:0.35rem;">' +
              '<strong style="font-size:0.86rem;">Do módulo anterior (' + anterior.codigo + '):</strong>' +
              '<a href="' + base + anterior.arquivo + sufixoPerfil + '" class="btn btn-outline btn-sm" style="padding:0.18rem 0.55rem;font-size:0.74rem;">← Revisar ' + anterior.codigo + '</a>' +
            '</div>' +
            '<ul style="margin:0;padding-left:1.1rem;font-size:0.83rem;line-height:1.45;display:flex;flex-direction:column;gap:0.22rem;">' +
              revAnt.sintese.map(function (item) { return '<li>' + item + '</li>'; }).join('') +
            '</ul>' +
          '</div>';
    } else if (anterior) {
      html +=
          '<div class="callout callout-primary" style="margin:0;padding:0.75rem 0.9rem;">' +
            '<strong style="font-size:0.86rem;">Módulo anterior:</strong> ' +
            '<a href="' + base + anterior.arquivo + sufixoPerfil + '">' + anterior.codigo + ' — ' + anterior.titulo + '</a>' +
          '</div>';
    }

    if (revAtual && Array.isArray(revAtual.resgate) && revAtual.resgate.length) {
      html +=
          '<div class="callout callout-amber" style="margin:0;padding:0.75rem 0.9rem;">' +
            '<strong style="display:block;font-size:0.86rem;margin-bottom:0.35rem;">Resgate rápido para ' + atual.codigo + ' (matemática &amp; física):</strong>' +
            '<ul style="margin:0;padding-left:1.1rem;font-size:0.83rem;line-height:1.45;display:flex;flex-direction:column;gap:0.22rem;">' +
              revAtual.resgate.map(function (item) { return '<li>' + item + '</li>'; }).join('') +
            '</ul>' +
          '</div>';
    }

    html += '</div></div>';

    var box = document.createElement('details');
    box.id = 'cfis-revisao-dinamica';
    box.className = 'card';
    box.style.cssText = 'padding:0;margin-bottom:0.95rem;border-left:4px solid var(--primary);';
    box.innerHTML = html;

    painelConceito.insertBefore(box, painelConceito.firstChild);
    box.addEventListener('toggle', function () {
      if (box.open) renderizarMath(box);
    });
  }

  /* =======================================================================
     MODAL DE ALTERNÂNCIA DE MODO (PERFIS CURRICULARES • COM SENHA)
     ======================================================================= */
  function fecharModalModo() {
    var f = byId('modal-modo-fundo');
    if (f) f.classList.remove('aberto');
  }

  function abrirModalModo() {
    var est = window.CFIS_ESTRUTURA;
    if (!est || !est.perfis) return;

    var f = byId('modal-modo-fundo');
    if (!f) {
      f = document.createElement('div');
      f.id = 'modal-modo-fundo';
      f.className = 'modal-fundo';
      f.innerHTML =
        '<div id="modal-modo-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-modo-titulo">' +
          '<div class="modal-topo">' +
            '<div>' +
              '<span class="kicker">Área do Professor • Estrutura Curricular</span>' +
              '<h3 class="card-title" id="modal-modo-titulo">Selecionar Modo da CFIS</h3>' +
            '</div>' +
            '<button id="btn-fechar-modo-x" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
          '<p class="text-sec" style="margin-bottom:0.75rem;font-size:0.88rem;">A escolha é salva neste navegador e adapta automaticamente o índice, a ordem dos módulos e as revisões dinâmicas.</p>' +
          '<div id="modal-modo-lista" style="display:flex;flex-direction:column;gap:0.55rem;"></div>' +
        '</div>';
      document.body.appendChild(f);
      f.addEventListener('click', fecharModalModo);
      byId('modal-modo-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      byId('btn-fechar-modo-x').addEventListener('click', fecharModalModo);
    }

    var lista = byId('modal-modo-lista');
    var ativo = est.perfilAtivo;
    var ordem = ['2027-integrada', 'teorica', 'experimental', 'completo'];
    Object.keys(est.perfis).forEach(function (k) {
      if (ordem.indexOf(k) === -1) ordem.push(k);
    });

    lista.innerHTML = ordem.filter(function (k) { return !!est.perfis[k]; }).map(function (k) {
      var p = est.perfis[k];
      var isAtivo = (k === ativo);
      return (
        '<button type="button" data-selecionar-modo="' + k + '" class="btn ' + (isAtivo ? 'btn-primary' : 'btn-outline') + '" style="justify-content:space-between;text-align:left;padding:0.75rem 0.95rem;width:100%;height:auto;">' +
          '<span style="display:flex;flex-direction:column;gap:0.15rem;">' +
            '<strong style="font-size:0.9rem;">' + p.nome + '</strong>' +
            '<span style="font-size:0.77rem;font-weight:400;opacity:0.88;">' + (p.descricao || '') + '</span>' +
          '</span>' +
          '<span class="badge ' + (isAtivo ? 'badge-amber' : 'badge-green') + '" style="flex-shrink:0;margin-left:0.6rem;">' + (isAtivo ? 'Ativo' : 'Usar') + '</span>' +
        '</button>'
      );
    }).join('');

    lista.querySelectorAll('[data-selecionar-modo]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var chave = btn.getAttribute('data-selecionar-modo');
        if (!chave || !est.perfis[chave]) return;
        try {
          window.localStorage.setItem('cfis_perfil_ativo_v1', chave);
        } catch (e) {}
        fecharModalModo();
        try {
          var url = new URL(window.location.href);
          url.searchParams.delete('perfil');
          window.location.href = url.toString();
        } catch (e) {
          window.location.reload();
        }
      });
    });

    f.classList.add('aberto');
  }

  function temaCanvas() {
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    var cs = window.getComputedStyle(document.documentElement);
    function tok(nome, fb) {
      var v = cs.getPropertyValue(nome);
      return (v && v.trim()) ? v.trim() : fb;
    }
    return dark ? {
      dark: true,
      bg: '#131E33',
      gridMinor: 'rgba(148,163,184,0.10)',
      gridMajor: 'rgba(148,163,184,0.22)',
      axis: '#CBD5E1',
      text: '#F1F5F9',
      textSec: '#94A3B8',
      primary: tok('--primary', '#38BDF8'),
      accent: '#FBBF24',
      ok: '#4ADE80',
      danger: '#F87171',
      border: '#3B4F70'
    } : {
      dark: false,
      bg: '#FFFFFF',
      gridMinor: 'rgba(148,163,184,0.18)',
      gridMajor: 'rgba(100,116,139,0.28)',
      axis: '#334155',
      text: '#0F172A',
      textSec: '#475569',
      primary: tok('--primary', '#00526B'),
      accent: '#D97706',
      ok: '#15803D',
      danger: '#DC2626',
      border: '#CBD5E1'
    };
  }

  /* =======================================================================
     FAIXA DE EQUAÇÃO KaTeX AO VIVO NOS LABORATÓRIOS (setLabEq)
     ======================================================================= */
  var _labEqCache = {};

  function setLabEq(canvasId, latex, opts) {
    if (!canvasId || !latex) return;
    if (_labEqCache[canvasId] === latex) return;
    var cv = byId(canvasId);
    if (!cv) return;
    var stage = cv.closest('.lab-hero-stage, .lab-card, .card') || cv.parentElement;
    if (!stage) return;
    var box = stage.querySelector('.cfis-lab-eq[data-eq-for="' + canvasId + '"]');
    if (!box) {
      box = document.createElement('div');
      box.className = 'cfis-lab-eq';
      box.setAttribute('data-eq-for', canvasId);
      box.setAttribute('aria-live', 'off');
      var wrap = cv.closest('.lab-canvas-interactive, .canvas-wrap') || cv;
      if (wrap.parentNode) wrap.parentNode.insertBefore(box, wrap.nextSibling);
      else stage.appendChild(box);
    }
    _labEqCache[canvasId] = latex;
    if (window.katex && typeof window.katex.render === 'function') {
      try {
        window.katex.render(latex, box, { displayMode: !!(opts && opts.display), throwOnError: false, strict: false });
        return;
      } catch (e) {}
    }
    box.innerHTML = '$' + latex + '$';
    renderizarMath(box);
  }

  function limparCacheLabEq() {
    Object.keys(_labEqCache).forEach(function (k) { delete _labEqCache[k]; });
  }

  /* =======================================================================
     TELEMETRIA LOCAL DE DESAFIOS DOS LABS & DIAGNÓSTICO DE ESTUDO
     ======================================================================= */
  var CHAVE_LAB_STATS = CHAVE_PROGRESSO.replace('progresso_estudo_v1', 'lab_stats_v1');

  function lerLabStats() {
    try {
      var o = JSON.parse(window.localStorage.getItem(CHAVE_LAB_STATS) || '{}');
      return (o && typeof o === 'object') ? o : {};
    } catch (e) { return {}; }
  }

  function registrarDesafioLab(mod, labId, ok) {
    if (!mod) return;
    var m = String(mod).toLowerCase();
    var stats = lerLabStats();
    if (!stats[m]) stats[m] = { acertos: 0, tentativas: 0, labs: {} };
    stats[m].tentativas += 1;
    if (ok) stats[m].acertos += 1;
    if (labId) {
      if (!stats[m].labs[labId]) stats[m].labs[labId] = { acertos: 0, tentativas: 0 };
      stats[m].labs[labId].tentativas += 1;
      if (ok) stats[m].labs[labId].acertos += 1;
    }
    try { window.localStorage.setItem(CHAVE_LAB_STATS, JSON.stringify(stats)); } catch (e) {}
    document.dispatchEvent(new CustomEvent('cfis:diagnostico-atualizado', { detail: { mod: m, labId: labId, ok: !!ok } }));
  }

  function obterDiagnosticoEstudo() {
    var ns = CHAVE_PROGRESSO.split('_')[0];
    var labStats = lerLabStats();
    var simErros = [];
    var simHist = [];
    try { simErros = JSON.parse(window.localStorage.getItem(ns + '_simulado_erros_v1') || '[]') || []; } catch (e) {}
    try { simHist = JSON.parse(window.localStorage.getItem(ns + '_simulado_historico_v1') || '[]') || []; } catch (e) {}
    var modList = [];
    var est = window.CFIS_ESTRUTURA || { unidades: [] };
    (est.unidades || []).forEach(function (u) {
      if (u.visivel === false) return;
      (u.modulos || []).forEach(function (m) {
        if (m.visivel === false) return;
        var k = String(m.codigo || '').toLowerCase();
        var st = labStats[k] || { acertos: 0, tentativas: 0 };
        var taxa = st.tentativas > 0 ? Math.round((st.acertos / st.tentativas) * 100) : null;
        var r = progressoApi.resumoModulo(m.codigo);
        modList.push({ codigo: m.codigo, titulo: m.titulo, arquivo: m.arquivo, percentual: r.percentual, labAcertos: st.acertos, labTent: st.tentativas, labTaxa: taxa });
      });
    });
    var errosPorMod = {};
    simErros.forEach(function (item) {
      var cod = String((item && (item.mod || item.modulo)) || '').toUpperCase();
      if (cod) errosPorMod[cod] = (errosPorMod[cod] || 0) + 1;
    });
    return {
      totalErrosSimulado: simErros.length,
      errosPorMod: errosPorMod,
      totalSimulados: simHist.length,
      modulos: modList
    };
  }

  /* =======================================================================
     OBSERVADOR DE TEMA & ADAPTADOR DE CORES AUTOMÁTICO PARA <canvas>
     ======================================================================= */
  var _temaCallbacks = [];
  var _temaObserver = null;

  function aoMudarTema(fn) {
    if (typeof fn !== 'function') return;
    _temaCallbacks.push(fn);
    if (!_temaObserver && typeof MutationObserver === 'function') {
      _temaObserver = new MutationObserver(function () {
        limparCacheLabEq();
        _temaCallbacks.forEach(function (cb) { try { cb(); } catch (e) {} });
      });
      _temaObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
  }

  var _MAPA_CORES_DARK = {
    '#ffffff': '#131E33', '#fff': '#131E33',
    '#fcfeff': '#131E33', '#f8fafc': '#18253D', '#f1f5f9': '#1E293B',
    '#e2e8f0': '#334155', '#cbd5e1': '#475569', '#eef2f6': '#1E293B',
    '#e0f2fe': '#1E3A5F', '#f0f9ff': '#172554', '#ecfdf5': '#064E3B',
    '#fef3c7': '#451A03', '#fffbeb': '#422006', '#fee2e2': '#450A0A',
    '#0f172a': '#F1F5F9', '#1e293b': '#E2E8F0', '#334155': '#CBD5E1',
    '#475569': '#94A3B8', '#64748B': '#94A3B8', '#64748b': '#94A3B8',
    '#00526b': '#38BDF8', '#003e52': '#7DD3FC', '#0b5c77': '#38BDF8',
    '#243e6e': '#60A5FA', '#1a2f55': '#93C5FD', '#b8dce6': '#3B4F70'
  };

  function mapearCorCanvas(val) {
    if (typeof val !== 'string') return val;
    var k = val.trim().toLowerCase();
    if (_MAPA_CORES_DARK[k]) return _MAPA_CORES_DARK[k];
    if (k.indexOf('rgba(255, 255, 255') === 0 || k.indexOf('rgba(255,255,255') === 0) {
      return val.replace(/rgba\(\s*255\s*,\s*255\s*,\s*255/i, 'rgba(19, 30, 51');
    }
    return val;
  }

  function aplicarTemaCanvasAuto(ctx) {
    if (!ctx || ctx.__cfisTemaWrapped) return ctx;
    var origFill = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'fillStyle');
    var origStroke = Object.getOwnPropertyDescriptor(CanvasRenderingContext2D.prototype, 'strokeStyle');
    if (!origFill || !origStroke) return ctx;
    try {
      Object.defineProperty(ctx, 'fillStyle', {
        configurable: true,
        get: function () { return origFill.get.call(this); },
        set: function (v) {
          var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          origFill.set.call(this, isDark ? mapearCorCanvas(v) : v);
        }
      });
      Object.defineProperty(ctx, 'strokeStyle', {
        configurable: true,
        get: function () { return origStroke.get.call(this); },
        set: function (v) {
          var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
          origStroke.set.call(this, isDark ? mapearCorCanvas(v) : v);
        }
      });
      ctx.__cfisTemaWrapped = true;
    } catch (e) {}
    return ctx;
  }

  var LAB_EQ_CFIS = {
    'canvas-m0-paq': 'L = L_{\\text{principal}} + n_{\\text{nônio}}\\cdot R \\qquad (R_{\\text{paq}} = 0{,}05\\;\\text{mm},\\; R_{\\text{mic}} = 0{,}01\\;\\text{mm})',
    'canvas-m0-og': '\\text{OG} = 10^n \\quad (n \\in \\mathbb{Z}:\\; m < \\sqrt{10} \\Rightarrow 10^n,\\; m \\ge \\sqrt{10} \\Rightarrow 10^{n+1})',
    'canvas-m0-cub': 'V = L^3, \\qquad \\dfrac{\\Delta V}{V} = 3\\,\\dfrac{\\Delta L}{L} \\qquad (\\text{escala e unidades SI})',
    'canvas-m0-alv': '\\bar{x} = \\dfrac{1}{n}\\sum x_i, \\qquad \\sigma = \\sqrt{\\dfrac{\\sum (x_i - \\bar{x})^2}{n-1}}, \\qquad E_{\\%} = \\dfrac{|x - x_{\\text{ref}}|}{x_{\\text{ref}}}\\cdot 100\\%',
    'canvas-m1-lego': '[v] = LT^{-1}, \\qquad [a] = LT^{-2}, \\qquad [F] = MLT^{-2}, \\qquad [E] = ML^2T^{-2}',
    'canvas-m1-eq': '[\\text{LHS}] = [\\text{RHS}] \\quad\\Longleftrightarrow\\quad M^{\\alpha_1}L^{\\beta_1}T^{\\gamma_1} = M^{\\alpha_2}L^{\\beta_2}T^{\\gamma_2}',
    'canvas-m1-pend': 'T = C\\,L^{1/2}\\,g^{-1/2} = 2\\pi\\sqrt{\\dfrac{L}{g}}',
    'canvas-m2-ref': 's(t) = s_0 + v\\,t, \\qquad \\Delta s = s_f - s_i \\quad (\\text{depende do referencial e do sentido } (+))',
    'canvas-m2-vm': 'v_m = \\dfrac{\\Delta s}{\\Delta t}, \\qquad d_{\\text{total}} = \\sum |\\Delta s_i| \\ge |\\Delta s|',
    'canvas-m2-ext': 's_1(t) = s_{01} + v_1 t, \\qquad s_2(t) = s_{02} + v_2 t \\implies s_1(t_e) = s_2(t_e)',
    'canvas-m2-ana': 's(t) = s_0 + v\\,t \\quad\\Longrightarrow\\quad v = \\dfrac{\\Delta s}{\\Delta t} = \\text{inclinação}, \\qquad \\Delta s = \\text{Área}_{v\\times t}',
    'canvas-m2-mru': 'v_{\\text{rel}} = v_A - v_B \\qquad (\\text{mesmo sentido: subtrai; oposto: soma})',
    'canvas-m3-ana': 'v(t) = v_0 + a\\,t, \\qquad s(t) = s_0 + v_0 t + \\tfrac{1}{2}a t^2, \\qquad v^2 = v_0^2 + 2a\\,\\Delta s',
    'canvas-m3-inv': 'v(t^*) = v_0 + a t^* = 0 \\implies t^* = -\\dfrac{v_0}{a}, \\qquad d = |\\Delta s_1| + |\\Delta s_2|',
    'canvas-m3-fre': '\\Delta s_{\\text{total}} = v_0 t_r + \\dfrac{v_0^2}{2|a|} \\qquad (\\text{converta km/h} \\div 3{,}6 \\to \\text{m/s})',
    'canvas-m3-reb': 's_A(t_e) = s_B(t_e) \\quad\\Longrightarrow\\quad s_{0A} + v_{0A}t + \\tfrac{1}{2}a_A t^2 = s_{0B} + v_{0B}t + \\tfrac{1}{2}a_B t^2',
    'canvas-m4-tan': 'v(t_0) = \\lim_{\\Delta t \\to 0} \\dfrac{s(t_0 + \\Delta t) - s(t_0)}{\\Delta t} = \\left.\\dfrac{ds}{dt}\\right|_{t_0}',
    'canvas-m4-poli': 'v(t) = \\dfrac{ds}{dt} = s\'(t), \\qquad a(t) = \\dfrac{dv}{dt} = \\dfrac{d^2 s}{dt^2} = s\'\'(t)',
    'canvas-m4-otm': '\\dfrac{dC}{dv} = 0 \\quad\\Longrightarrow\\quad v^* = \\text{ponto crítico de mínimo consumo}',
    'canvas-m5-q': 'y(t) = y_0 + v_0 t - \\tfrac{1}{2}g t^2, \\qquad v(t) = v_0 - g t, \\qquad g \\approx 9{,}81\\;\\text{m/s}^2',
    'canvas-m5-hz': 't_{\\text{queda}} = \\sqrt{\\dfrac{2H}{g}}, \\qquad x = v_0\\,t_{\\text{queda}}, \\qquad v = \\sqrt{v_0^2 + (gt)^2}',
    'canvas-m5-reg': 'H = \\tfrac{1}{2}g t^2 \\quad\\Longrightarrow\\quad t_r = \\sqrt{\\dfrac{2H}{g}}',
    'canvas-m6-vet': 'v_{0x} = v_0\\cos\\theta, \\qquad v_{0y} = v_0\\sin\\theta, \\qquad |\\vec{v}| = \\sqrt{v_x^2 + v_y^2}',
    'canvas-m6-can': 'H = \\dfrac{v_0^2\\sin^2\\theta}{2g}, \\qquad R = \\dfrac{v_0^2\\sin(2\\theta)}{g}, \\qquad t_{\\text{voo}} = \\dfrac{2v_0\\sin\\theta}{g}',
    'canvas-m6-obs': 'y(x) = x\\tan\\theta - \\dfrac{g\\,x^2}{2 v_0^2 \\cos^2\\theta} \\qquad (\\text{equação da trajetória})',
    'cv-blocos': '\\sum F = m_{\\text{total}}\\,a \\implies a = \\dfrac{F}{m_1 + m_2}, \\qquad T = m_2\\,a',
    'cv-atwood': 'a = \\dfrac{(m_2 - m_1)\\,g}{m_1 + m_2}, \\qquad T = \\dfrac{2 m_1 m_2\\,g}{m_1 + m_2}',
    'cv-hooke': 'F_{\\text{el}} = k\\,\\Delta x \\implies \\Delta x_{\\text{eq}} = \\dfrac{m g}{k}',
    'cv-atrito': 'f_e \\le \\mu_e N, \\qquad f_c = \\mu_c N \\implies a = \\dfrac{F - \\mu_c m g}{m}',
    'cv-rampa': 'P_x = m g\\sin\\theta, \\qquad N = m g\\cos\\theta, \\qquad a = g(\\sin\\theta - \\mu\\cos\\theta)',
    'cv-acoplado': 'a = \\dfrac{m_B g - \\mu m_A g}{m_A + m_B} \\quad (\\text{limiar: } m_B > \\mu_e m_A)',
    'cv-disco': '\\omega = 2\\pi f = \\dfrac{2\\pi}{T}, \\qquad v = \\omega r, \\qquad a_c = \\omega^2 r = \\dfrac{v^2}{r}',
    'cv-polias': 'v_1 = v_2 \\implies \\omega_1 R_1 = \\omega_2 R_2 \\qquad (\\text{mesma correia, sem escorregamento})',
    'cv-pneu': 'F_c = \\dfrac{m v^2}{R} \\le \\mu_e m g \\implies v_{\\max} = \\sqrt{\\mu_e\\,g\\,R}'
  };

  function iniciarFaixasEqLabs() {
    var pag = getPaginaAtual();
    if (pag.indexOf('modulos/') !== 0) return;
    Object.keys(LAB_EQ_CFIS).forEach(function (cid) {
      if (byId(cid)) setLabEq(cid, LAB_EQ_CFIS[cid]);
    });
    aoMudarTema(function () {
      Object.keys(LAB_EQ_CFIS).forEach(function (cid) {
        if (byId(cid)) setLabEq(cid, LAB_EQ_CFIS[cid]);
      });
    });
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
    desenharSeta: desenharSeta,
    gerarLogoSVG: gerarLogoSVG,
    renderizarMath: renderizarMath,
    iniciarSlidesConceito: iniciarSlidesConceito,
    iniciarSlidesPorSecao: iniciarSlidesPorSecao,
    irParaSlideBancada: irParaSlideBancada,
    avancarSlideBancada: avancarSlideBancada,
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
    fecharModalInfo: fecharModalInfo,
    confirmar: confirmar,
    abrirBuscaGlobal: abrirBuscaGlobal,
    fecharBuscaGlobal: fecharBuscaGlobal,
    progresso: progressoApi,
    abrirPainelProgresso: abrirPainelProgresso,
    canvasVisivel: canvasVisivel,
    prepararCanvasHiDPI: prepararCanvasHiDPI,
    temaCanvas: temaCanvas,
    alternarTema: alternarTema,
    aoMudarTema: aoMudarTema,
    aplicarTemaCanvasAuto: aplicarTemaCanvasAuto,
    setLabEq: setLabEq,
    registrarDesafioLab: registrarDesafioLab,
    obterDiagnosticoEstudo: obterDiagnosticoEstudo,
    exportarCanvasPNG: exportarCanvasSimuladorPNG,
    iniciarAmpliarFiguras: iniciarAmpliarFiguras
  };

  /* =======================================================================
     LIGHTBOX GLOBAL: BOTÃO "AMPLIAR" EM FIGURAS / GRÁFICOS SVG
     Funciona automaticamente em módulos, exercícios, Saiba Mais e .fig-zoomavel
     Suporta execução sincronizada de animações/etapas dentro do modal
     ======================================================================= */
  var _figModalState = {
    el: null, zoom: 100, baseW: 0, trigger: null, svgBox: null, zoomWrap: null, zoomBtn: null,
    titEl: null, legEl: null, animBar: null, animBtn: null, animInd: null, animBadge: null,
    origSvg: null, origFig: null, origAnimBtn: null, origInd: null, origBadge: null
  };

  function clonarSvgParaModal(svgEl) {
    var clone = svgEl.cloneNode(true);
    clone.classList.remove('fig-zoomavel');
    clone.removeAttribute('style');
    clone.removeAttribute('width');
    clone.removeAttribute('height');
    return clone;
  }

  function sincronizarAnimacaoModal() {
    if (!_figModalState.el || !_figModalState.origSvg) return;
    var clone = clonarSvgParaModal(_figModalState.origSvg);
    _figModalState.svgBox.innerHTML = '';
    _figModalState.svgBox.appendChild(clone);

    if (_figModalState.origInd && _figModalState.animInd) {
      _figModalState.animInd.textContent = _figModalState.origInd.textContent || '';
      _figModalState.animInd.style.display = _figModalState.animInd.textContent.trim() ? '' : 'none';
    } else if (_figModalState.animInd) {
      _figModalState.animInd.textContent = '';
      _figModalState.animInd.style.display = 'none';
    }

    if (_figModalState.origBadge && _figModalState.animBadge) {
      _figModalState.animBadge.innerHTML = _figModalState.origBadge.innerHTML || '';
      _figModalState.animBadge.style.display = _figModalState.animBadge.innerHTML.trim() ? '' : 'none';
      if (!_figModalState.animBadge.querySelector('.katex') && _figModalState.animBadge.textContent.indexOf('$') >= 0) {
        renderizarMath(_figModalState.animBadge);
      }
    } else if (_figModalState.animBadge) {
      _figModalState.animBadge.innerHTML = '';
      _figModalState.animBadge.style.display = 'none';
    }
  }

  function avancarAnimacaoModal() {
    if (!_figModalState.origAnimBtn) return;
    _figModalState.origAnimBtn.click();
    sincronizarAnimacaoModal();
    window.setTimeout(function () {
      if (_figModalState.el && _figModalState.el.classList.contains('aberto') && _figModalState.origAnimBtn) {
        sincronizarAnimacaoModal();
      }
    }, 20);
  }

  function obterTituloFigura(svgEl, figEl) {
    var aria = svgEl ? String(svgEl.getAttribute('aria-label') || '').trim() : '';
    if (aria) return aria;
    var attrTit = figEl ? String(figEl.getAttribute('data-fig-titulo') || '').trim() : '';
    if (attrTit) return attrTit;
    var cap = figEl ? figEl.querySelector('figcaption') : null;
    if (cap) {
      var capTxt = String(cap.textContent || '').replace(/\s+/g, ' ').trim();
      if (capTxt) return capTxt;
    }
    if (figEl && figEl.classList.contains('ex-diagrama')) {
      var card = figEl.closest('.exercicio-card');
      var badge = card ? card.querySelector('.badge') : null;
      if (badge) {
        var bTxt = String(badge.textContent || '').replace(/\s+/g, ' ').trim();
        if (bTxt) return 'Diagrama • ' + bTxt;
      }
    }
    return 'Figura / Gráfico';
  }

  function garantirModalFigura() {
    if (_figModalState.el) return _figModalState.el;
    var sigla = (getConfig && getConfig().sigla) || 'CFIS';
    var modal = document.createElement('div');
    modal.id = 'cfis-fig-modal';
    modal.className = 'cfis-fig-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cfis-fig-modal-titulo');
    modal.innerHTML =
      '<div class="cfis-fig-dialog">' +
        '<div class="cfis-fig-header">' +
          '<div class="cfis-fig-titulo-wrap">' +
            '<span class="cfis-fig-kicker">Visualização Ampliada • ' + sigla + '</span>' +
            '<div class="cfis-fig-titulo" id="cfis-fig-modal-titulo">Figura / Gráfico</div>' +
          '</div>' +
          '<div class="cfis-fig-controles">' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="out" aria-label="Diminuir zoom em 10%">−</button>' +
            '<span class="cfis-fig-zoom-lbl" id="cfis-fig-zoom-wrap">' +
              '<button type="button" class="cfis-fig-zoom-btn" id="cfis-fig-zoom-btn" title="Clique para digitar um valor de zoom (25% a 500%)" aria-label="Zoom atual — clique para digitar outro valor">100%</button>' +
            '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="in" aria-label="Aumentar zoom em 10%">+</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="reset" title="Ajustar à tela (100%)">Ajustar</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-fig-fechar>✕ Fechar / Voltar</button>' +
          '</div>' +
        '</div>' +
        '<div class="cfis-fig-stage">' +
          '<div class="cfis-fig-canvas" id="cfis-fig-canvas"></div>' +
          '<div class="cfis-fig-anim-bar" id="cfis-fig-anim-bar" style="display:none;">' +
            '<div class="cfis-fig-anim-badge" id="cfis-fig-anim-badge"></div>' +
            '<div class="cfis-fig-anim-ctrl">' +
              '<button type="button" class="btn btn-primary btn-sm cfis-fig-anim-btn" id="cfis-fig-anim-next">▶ Próxima etapa</button>' +
              '<span class="cfis-fig-anim-ind" id="cfis-fig-anim-ind"></span>' +
              '<span class="cfis-fig-anim-hint">Clique no gráfico, → ou Espaço para avançar</span>' +
            '</div>' +
          '</div>' +
          '<div class="cfis-fig-legenda" id="cfis-fig-legenda"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    _figModalState.el = modal;
    _figModalState.svgBox = modal.querySelector('#cfis-fig-canvas');
    _figModalState.zoomWrap = modal.querySelector('#cfis-fig-zoom-wrap');
    _figModalState.zoomBtn = modal.querySelector('#cfis-fig-zoom-btn');
    _figModalState.titEl = modal.querySelector('#cfis-fig-modal-titulo');
    _figModalState.legEl = modal.querySelector('#cfis-fig-legenda');
    _figModalState.animBar = modal.querySelector('#cfis-fig-anim-bar');
    _figModalState.animBtn = modal.querySelector('#cfis-fig-anim-next');
    _figModalState.animInd = modal.querySelector('#cfis-fig-anim-ind');
    _figModalState.animBadge = modal.querySelector('#cfis-fig-anim-badge');

    function restaurarBotaoZoom() {
      if (!_figModalState.zoomWrap) return;
      _figModalState.zoomWrap.innerHTML = '';
      _figModalState.zoomBtn.textContent = _figModalState.zoom + '%';
      _figModalState.zoomWrap.appendChild(_figModalState.zoomBtn);
    }

    function aplicarZoom(val) {
      var num = Number(val);
      if (!isFinite(num)) num = _figModalState.zoom;
      var z = Math.round(Math.max(25, Math.min(500, num)));
      _figModalState.zoom = z;
      _figModalState.zoomBtn.textContent = z + '%';
      if (z === 100) {
        _figModalState.svgBox.classList.add('fit');
        _figModalState.svgBox.style.width = '';
        _figModalState.svgBox.style.maxWidth = '';
      } else {
        _figModalState.svgBox.classList.remove('fit');
        if (_figModalState.baseW > 0) {
          _figModalState.svgBox.style.width = Math.round(_figModalState.baseW * z / 100) + 'px';
          _figModalState.svgBox.style.maxWidth = 'none';
        } else {
          _figModalState.svgBox.style.width = Math.round(92 * z / 100) + '%';
          _figModalState.svgBox.style.maxWidth = Math.round(1320 * z / 100) + 'px';
        }
      }
      restaurarBotaoZoom();
    }

    function abrirEdicaoZoom() {
      if (!_figModalState.zoomWrap) return;
      var inp = document.createElement('input');
      inp.type = 'number';
      inp.className = 'cfis-fig-zoom-input';
      inp.min = '25';
      inp.max = '500';
      inp.step = '1';
      inp.value = String(_figModalState.zoom);
      inp.setAttribute('aria-label', 'Digite o valor de zoom em porcentagem');

      var finalizado = false;
      function confirmarEdicao() {
        if (finalizado) return;
        finalizado = true;
        var raw = String(inp.value || '').replace('%', '').replace(',', '.').trim();
        var parsed = parseFloat(raw);
        if (isFinite(parsed)) {
          aplicarZoom(parsed);
        } else {
          restaurarBotaoZoom();
        }
      }
      function cancelarEdicao() {
        if (finalizado) return;
        finalizado = true;
        restaurarBotaoZoom();
      }

      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          ev.stopPropagation();
          confirmarEdicao();
          window.setTimeout(function () {
            if (_figModalState.zoomBtn && _figModalState.zoomBtn.isConnected) {
              _figModalState.zoomBtn.focus();
            }
          }, 0);
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          cancelarEdicao();
          window.setTimeout(function () {
            if (_figModalState.zoomBtn && _figModalState.zoomBtn.isConnected) {
              _figModalState.zoomBtn.focus();
            }
          }, 0);
        }
      });
      inp.addEventListener('blur', confirmarEdicao);

      _figModalState.zoomWrap.innerHTML = '';
      _figModalState.zoomWrap.appendChild(inp);
      inp.focus();
      inp.select();
    }

    _figModalState.zoomBtn.addEventListener('click', abrirEdicaoZoom);
    _figModalState.animBtn.addEventListener('click', avancarAnimacaoModal);
    _figModalState.svgBox.addEventListener('click', function () {
      if (_figModalState.origAnimBtn) avancarAnimacaoModal();
    });

    function fechar() {
      if (!modal.classList.contains('aberto')) return false;
      restaurarBotaoZoom();
      modal.classList.remove('aberto');
      modal.classList.remove('tem-anim');
      document.body.classList.remove('cfis-fig-lock');
      _figModalState.origSvg = null;
      _figModalState.origFig = null;
      _figModalState.origAnimBtn = null;
      _figModalState.origInd = null;
      _figModalState.origBadge = null;
      if (_figModalState.trigger && typeof _figModalState.trigger.focus === 'function') {
        _figModalState.trigger.focus();
      }
      _figModalState.trigger = null;
      return true;
    }

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) { fechar(); return; }
      var btnClose = ev.target && ev.target.closest ? ev.target.closest('[data-fig-fechar]') : null;
      if (btnClose) { fechar(); return; }
      var btnZ = ev.target && ev.target.closest ? ev.target.closest('[data-fig-zoom]') : null;
      if (btnZ) {
        var ac = btnZ.getAttribute('data-fig-zoom');
        if (ac === 'in') aplicarZoom(_figModalState.zoom + 10);
        else if (ac === 'out') aplicarZoom(_figModalState.zoom - 10);
        else aplicarZoom(100);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (!modal.classList.contains('aberto')) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') return;
      if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault();
        aplicarZoom(_figModalState.zoom + 10);
      } else if (ev.key === '-' || ev.key === '_') {
        ev.preventDefault();
        aplicarZoom(_figModalState.zoom - 10);
      } else if (ev.key === '0') {
        ev.preventDefault();
        aplicarZoom(100);
      } else if (ev.key === 'ArrowRight' && _figModalState.origAnimBtn) {
        ev.preventDefault();
        avancarAnimacaoModal();
      } else if ((ev.key === ' ' || ev.code === 'Space') && _figModalState.origAnimBtn && tag !== 'button') {
        ev.preventDefault();
        avancarAnimacaoModal();
      }
    });

    _figModalState.aplicarZoom = aplicarZoom;
    _figModalState.fechar = fechar;
    return modal;
  }

  function fecharModalFigura() {
    if (_figModalState.fechar) return _figModalState.fechar();
    return false;
  }

  function abrirModalFigura(svgEl, figEl, triggerEl) {
    if (!svgEl) return;
    var modal = garantirModalFigura();
    _figModalState.trigger = triggerEl || null;
    _figModalState.origSvg = svgEl;
    _figModalState.origFig = figEl || null;

    var animKey = figEl ? figEl.getAttribute('data-anim') : '';
    var origAnimBtn = figEl ? figEl.querySelector('[data-anim-step]') : null;
    if (!origAnimBtn && animKey) {
      origAnimBtn = document.querySelector('[data-anim-step="' + animKey + '"]');
    }
    var origInd = figEl ? figEl.querySelector('.ilustra-passo-ind') : null;
    if (!origInd && animKey) {
      origInd = document.getElementById('ind-' + animKey);
    }
    var origBadge = figEl ? figEl.querySelector('.ilustra-latex-badge') : null;
    if (!origBadge && animKey) {
      origBadge = document.getElementById('ltx-' + animKey);
    }

    _figModalState.origAnimBtn = origAnimBtn || null;
    _figModalState.origInd = origInd || null;
    _figModalState.origBadge = origBadge || null;

    var temAnim = !!origAnimBtn;
    modal.classList.toggle('tem-anim', temAnim);
    _figModalState.svgBox.classList.toggle('anim-ativo', temAnim);
    _figModalState.svgBox.setAttribute('title', temAnim ? 'Clique no gráfico para avançar a etapa da animação' : '');
    _figModalState.animBar.style.display = temAnim ? '' : 'none';
    sincronizarAnimacaoModal();

    var cap = figEl ? figEl.querySelector('figcaption') : null;
    _figModalState.titEl.textContent = obterTituloFigura(svgEl, figEl);
    if (cap && cap.innerHTML.trim()) {
      _figModalState.legEl.innerHTML = cap.innerHTML;
      _figModalState.legEl.style.display = '';
      renderizarMath(_figModalState.legEl);
    } else {
      _figModalState.legEl.innerHTML = '';
      _figModalState.legEl.style.display = 'none';
    }

    _figModalState.baseW = 0;
    _figModalState.aplicarZoom(100);
    modal.classList.add('aberto');
    document.body.classList.add('cfis-fig-lock');
    var boxRect = _figModalState.svgBox.getBoundingClientRect();
    if (boxRect && boxRect.width > 0) {
      _figModalState.baseW = Math.round(boxRect.width);
    }
    var stage = modal.querySelector('.cfis-fig-stage');
    if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
    var btnClose = modal.querySelector('[data-fig-fechar]');
    if (btnClose) btnClose.focus();
  }

  function iniciarAmpliarFiguras(raiz) {
    var root = raiz || document;
    var seletor = '.conceito-ilustra, .sm-figura, .sm-figura-inline, .ex-diagrama, .fig-zoomavel';
    var icoExpand =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<polyline points="9 21 3 21 3 15"></polyline>' +
        '<line x1="21" y1="3" x2="14" y2="10"></line>' +
        '<line x1="3" y1="21" x2="10" y2="14"></line>' +
      '</svg>';

    Array.from(root.querySelectorAll(seletor)).forEach(function (fig) {
      if (fig.getAttribute('data-ampliar-init') === '1') return;
      var svgEl = fig.querySelector(':scope > svg');
      if (!svgEl || svgEl.closest('.katex')) return;
      fig.setAttribute('data-ampliar-init', '1');

      var bar = document.createElement('div');
      bar.className = 'fig-ampliar-bar';
      var hint = document.createElement('span');
      hint.className = 'fig-ampliar-hint';
      hint.textContent = fig.classList.contains('animavel')
        ? 'Clique na figura para animar • Ampliar p/ detalhes'
        : 'Use Ampliar para ver detalhes';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-ampliar-fig';
      btn.setAttribute('aria-label', 'Ampliar figura: ' + obterTituloFigura(svgEl, fig));
      btn.innerHTML = icoExpand + '<span>Ampliar</span>';
      bar.appendChild(hint);
      bar.appendChild(btn);

      fig.insertBefore(bar, fig.firstChild);

      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        abrirModalFigura(svgEl, fig, btn);
      });
    });
  }

  var SAIBA_MAIS_DISPONIVEIS = {
    m0: { total: 5, titulo: 'SI, Ordem de Grandeza & Metrologia' },
    m1: { total: 4, titulo: 'Análise Dimensional' },
    m2: { total: 6, titulo: 'Introdução à Cinemática & MRU' },
    m3: { total: 5, titulo: 'MUV & Análise Gráfica' },
    m4: { total: 4, titulo: 'Derivadas na Cinemática & Otimização' },
    m5: { total: 4, titulo: 'Queda Livre, Lançamento Vertical & Horizontal' },
    m6: { total: 4, titulo: 'Vetores & Lançamento Oblíquo' },
    m7: { total: 4, titulo: 'Leis de Newton, Blocos, Polias & Hooke' },
    m8: { total: 4, titulo: 'Força de Atrito & Plano Inclinado' },
    m9: { total: 4, titulo: 'Movimento Circular (MCU), Polias & Engrenagens' }
  };

  function obterCodigoModuloDaPagina(pagAtual) {
    if (window.CFIS_MODULO_CONTEXTO && window.CFIS_MODULO_CONTEXTO.codigo) {
      return String(window.CFIS_MODULO_CONTEXTO.codigo).toLowerCase();
    }
    var m = /^modulos\/(m\d+)-/.exec(pagAtual || '');
    return m ? m[1].toLowerCase() : '';
  }

  function injetarBotoesSaibaMais() {
    var pagAtual = getPaginaAtual();
    if (pagAtual.indexOf('modulos/') !== 0) return;

    var cod = obterCodigoModuloDaPagina(pagAtual);
    var cfg = cod && SAIBA_MAIS_DISPONIVEIS[cod];
    if (!cfg) return;

    var painel = document.querySelector('.tab-panel[data-panel="conceito"]');
    if (!painel) return;

    var slides = Array.from(painel.querySelectorAll('.conceito-slide'));
    if (!slides.length) return;

    var base = getBase();
    var icoLivro =
      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>' +
        '<path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>' +
      '</svg>';

    slides.forEach(function (slide, idx) {
      if (slide.querySelector('.btn-saiba-mais')) return;
      var topicoId = 't' + (idx + 1);
      var href = base + 'saiba-mais.html?mod=' + encodeURIComponent(cod) + '&slide=' + (idx + 1) + '#' + topicoId;

      var btn = document.createElement('a');
      btn.className = 'btn-saiba-mais';
      btn.href = href;
      btn.title = 'Abrir Resumo Expandido, dedução passo a passo, aplicações e ilustrações deste tópico';
      btn.setAttribute('aria-label', 'Saiba mais sobre o tópico ' + (idx + 1) + ' de ' + cfg.titulo);
      btn.innerHTML = icoLivro + '<span>Saiba Mais</span>';

      var topo = document.createElement('div');
      topo.className = 'conceito-slide-topo';

      var kicker = slide.querySelector('.conceito-texto > .kicker');
      if (kicker) {
        topo.appendChild(kicker);
      } else {
        var espaco = document.createElement('span');
        topo.appendChild(espaco);
      }
      topo.appendChild(btn);

      slide.insertBefore(topo, slide.firstChild);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    injetarLogos();
    if (window.CFIS_ESTRUTURA) renderizarMenuLateral(window.CFIS_ESTRUTURA);
    iniciarAbas();
    iniciarSlidesConceito();
    iniciarSlidesPorSecao();
    injetarBotoesSaibaMais();
    injetarBotoesExportPNG();
    iniciarAmpliarFiguras(document);
    aplicarProgressoNosCards();
    window.setTimeout(aplicarProgressoNosCards, 0);
    registrarPWA();
    var pagAtual = getPaginaAtual();
    if (pagAtual === 'index.html' && window.MutationObserver) {
      var gradeEl = byId('grade-unidades');
      if (gradeEl) {
        var obsProg = new MutationObserver(function () {
          aplicarProgressoNosCards();
        });
        obsProg.observe(gradeEl, { childList: true });
      }
    }
    if (window.CFIS_ESTRUTURA) injetarRevisaoDinamica(window.CFIS_ESTRUTURA, pagAtual);
    renderizarMath(document.body);
    document.addEventListener('cfis:acesso-atualizado', aplicarProgressoNosCards);
    document.addEventListener('cfis:progresso-atualizado', aplicarProgressoNosCards);
    document.addEventListener('cfis:tabchange', function (ev) {
      if (ev.detail && ev.detail.aba === 'lab') {
        window.setTimeout(injetarBotoesExportPNG, 120);
      }
    });

    // Salva último módulo visitado para o botão "Voltar ao Módulo" no Lab de Dados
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
    iniciarFaixasEqLabs();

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
      if ((ev.ctrlKey || ev.metaKey) && String(ev.key || '').toLowerCase() === 'k') {
        if (getPaginaAtual() !== 'votar.html') {
          ev.preventDefault();
          abrirBuscaGlobal();
          return;
        }
      }
      if (ev.key === 'Escape') {
        if (fecharModalFigura()) return;
        fecharBuscaGlobal();
        fecharModalConfirmar(false);
        if (window.CFIS_PROGRESSO_UI && window.CFIS_PROGRESSO_UI.fechar) window.CFIS_PROGRESSO_UI.fechar();
        fecharGaveta();
        fecharModalCadeado();
        fecharModalInfo();
        fecharGuiaBancada();
        fecharModalModo();
        if (window.CFIS_TURMAS && typeof window.CFIS_TURMAS.fecharModais === 'function') {
          window.CFIS_TURMAS.fecharModais();
        }
      }
    });
  });

  /* Renderizador matemático nativo em Canvas (subscritos, sobrescritos e √) */
  (function installCanvasRichMath() {
    if (typeof window === 'undefined' || !window.HTMLCanvasElement || !HTMLCanvasElement.prototype.getContext) return;
    if (HTMLCanvasElement.prototype.__cfisRichMathInstalled) return;

    function hasRich(s) {
      return typeof s === 'string' && (s.indexOf('_') >= 0 || s.indexOf('^') >= 0 || s.indexOf('√(') >= 0);
    }
    function parseFs(f) {
      var m = /(\d+(?:\.\d+)?)px/.exec(f || '');
      return m ? parseFloat(m[1]) : 12;
    }
    function scaledFont(f, sc) {
      return String(f || '12px sans-serif').replace(/(\d+(?:\.\d+)?)px/, function (_, n) {
        return Math.max(6.5, parseFloat(n) * sc).toFixed(1) + 'px';
      });
    }
    function tokenize(str) {
      var s = String(str || ''), tokens = [], i = 0, buf = '';
      function flush() { if (buf) { tokens.push({ t: 'txt', v: buf }); buf = ''; } }
      while (i < s.length) {
        var ch = s[i];
        if (ch === '√' && s[i + 1] === '(') {
          flush();
          var depth = 0, j = i + 1;
          while (j < s.length) {
            if (s[j] === '(') depth++;
            else if (s[j] === ')') { depth--; if (depth === 0) break; }
            j++;
          }
          if (depth === 0) {
            tokens.push({ t: 'sqrt', inner: tokenize(s.slice(i + 2, j)) });
            i = j + 1;
            continue;
          }
        }
        if (ch === '_' && i > 0 && /[^\s=+\-*/·•(,_\[]/.test(s[i - 1]) && i + 1 < s.length) {
          var subStr = '', end = i + 1;
          if (s[i + 1] === '{') {
            var cb = s.indexOf('}', i + 2);
            if (cb > i + 1) { subStr = s.slice(i + 2, cb); end = cb + 1; }
          } else if (/[A-Za-zÀ-ÿ0-9τθαβγδεζηλμνξρσπωΔ⊥∥]/.test(s[end])) {
            while (end < s.length && /[A-Za-zÀ-ÿ0-9τθαβγδεζηλμνξρσπωΔ⊥∥,'′]/.test(s[end])) {
              if (s[end] === ',' && (end + 1 >= s.length || !/[A-Za-zÀ-ÿ0-9]/.test(s[end + 1]))) break;
              end++;
            }
            subStr = s.slice(i + 1, end);
          }
          if (subStr && !(end < s.length && s[end] === '_')) {
            flush();
            tokens.push({ t: 'sub', v: subStr });
            i = end;
            continue;
          }
        }
        if (ch === '^' && i > 0 && /[^\s(,]/.test(s[i - 1]) && i + 1 < s.length) {
          var supStr = '', endS = i + 1;
          if (s[i + 1] === '{') {
            var cbS = s.indexOf('}', i + 2);
            if (cbS > i + 1) { supStr = s.slice(i + 2, cbS); endS = cbS + 1; }
          } else {
            while (endS < s.length && /[A-Za-z0-9+\-−']/.test(s[endS])) endS++;
            supStr = s.slice(i + 1, endS);
          }
          if (supStr) {
            flush();
            tokens.push({ t: 'sup', v: supStr });
            i = endS;
            continue;
          }
        }
        buf += ch;
        i++;
      }
      flush();
      return tokens;
    }
    function measureToks(ctx, toks, bf, origM) {
      var fs = parseFs(bf), sf = scaledFont(bf, 0.72), tot = 0;
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (tk.t === 'txt') { ctx.font = bf; tot += origM.call(ctx, tk.v).width; }
        else if (tk.t === 'sub' || tk.t === 'sup') { ctx.font = sf; tot += origM.call(ctx, tk.v).width + 0.5; }
        else if (tk.t === 'sqrt') { tot += fs * 0.68 + measureToks(ctx, tk.inner, bf, origM) + 3; }
      }
      ctx.font = bf;
      return tot;
    }
    function drawToks(ctx, toks, x, baseY, bf, origF, origS, origM, isStroke) {
      var fs = parseFs(bf), sf = scaledFont(bf, 0.72), cx = x;
      ctx.textAlign = 'left';
      ctx.textBaseline = 'alphabetic';
      for (var i = 0; i < toks.length; i++) {
        var tk = toks[i];
        if (tk.t === 'txt') {
          ctx.font = bf;
          if (isStroke) origS.call(ctx, tk.v, cx, baseY); else origF.call(ctx, tk.v, cx, baseY);
          cx += origM.call(ctx, tk.v).width;
        } else if (tk.t === 'sub') {
          ctx.font = sf;
          var sy = baseY + fs * 0.24;
          if (isStroke) origS.call(ctx, tk.v, cx, sy); else origF.call(ctx, tk.v, cx, sy);
          cx += origM.call(ctx, tk.v).width + 0.5;
        } else if (tk.t === 'sup') {
          ctx.font = sf;
          var uy = baseY - fs * 0.36;
          if (isStroke) origS.call(ctx, tk.v, cx, uy); else origF.call(ctx, tk.v, cx, uy);
          cx += origM.call(ctx, tk.v).width + 0.5;
        } else if (tk.t === 'sqrt') {
          var radW = fs * 0.68;
          var iw = measureToks(ctx, tk.inner, bf, origM);
          var topY = baseY - fs * 0.92, botY = baseY + fs * 0.14;
          if (!isStroke) {
            ctx.save();
            ctx.strokeStyle = ctx.fillStyle;
            ctx.lineWidth = Math.max(1.2, fs * 0.095);
            ctx.lineJoin = 'round';
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx + fs * 0.05, baseY - fs * 0.32);
            ctx.lineTo(cx + fs * 0.22, baseY - fs * 0.38);
            ctx.lineTo(cx + fs * 0.38, botY);
            ctx.lineTo(cx + radW * 0.88, topY);
            ctx.lineTo(cx + radW + iw + 2, topY);
            ctx.stroke();
            ctx.restore();
          }
          cx += radW;
          cx = drawToks(ctx, tk.inner, cx, baseY, bf, origF, origS, origM, isStroke);
          cx += 3;
        }
      }
      ctx.font = bf;
      return cx;
    }
    function wrapCtx(ctx) {
      if (!ctx || ctx.__cfisMathWrapped || ctx.__cdinMathWrapped) return ctx;
      var proto = Object.getPrototypeOf(ctx);
      var origF = proto && proto.fillText ? proto.fillText : ctx.fillText;
      var origS = proto && proto.strokeText ? proto.strokeText : ctx.strokeText;
      var origM = proto && proto.measureText ? proto.measureText : ctx.measureText;
      if (typeof origF !== 'function' || typeof origM !== 'function') return ctx;
      var guard = false;
      ctx.measureText = function (text) {
        var s = String(text == null ? '' : text);
        if (guard || !hasRich(s)) return origM.call(this, s);
        guard = true;
        try {
          var bf = this.font;
          var w = measureToks(this, tokenize(s), bf, origM);
          this.font = bf;
          return { width: w };
        } finally { guard = false; }
      };
      function drawRich(target, text, x, y, maxW, isStroke) {
        var s = String(text == null ? '' : text);
        if (guard || !hasRich(s)) {
          if (maxW != null) return isStroke ? origS.call(target, s, x, y, maxW) : origF.call(target, s, x, y, maxW);
          return isStroke ? origS.call(target, s, x, y) : origF.call(target, s, x, y);
        }
        guard = true;
        try {
          var bf = target.font, al = target.textAlign, bl = target.textBaseline;
          var toks = tokenize(s);
          var w = measureToks(target, toks, bf, origM);
          var useFont = bf;
          if (maxW != null && maxW > 0 && w > maxW) {
            useFont = scaledFont(bf, maxW / w);
            w = measureToks(target, toks, useFont, origM);
          }
          var fs = parseFs(useFont);
          var xStart = al === 'center' ? x - w / 2 : ((al === 'right' || al === 'end') ? x - w : x);
          var baseY = bl === 'middle' ? y + fs * 0.34 : (bl === 'top' ? y + fs * 0.84 : (bl === 'bottom' ? y - fs * 0.14 : y));
          drawToks(target, toks, xStart, baseY, useFont, origF, origS, origM, isStroke);
          target.font = bf; target.textAlign = al; target.textBaseline = bl;
        } finally { guard = false; }
      }
      ctx.fillText = function (text, x, y, maxW) { return drawRich(this, text, x, y, maxW, false); };
      ctx.strokeText = function (text, x, y, maxW) { return drawRich(this, text, x, y, maxW, true); };
      ctx.__cfisMathWrapped = true;
      return ctx;
    }

    var origGetCtx = HTMLCanvasElement.prototype.getContext;
    HTMLCanvasElement.prototype.getContext = function (type) {
      var ctx = origGetCtx.apply(this, arguments);
      if (type === '2d' && ctx) wrapCtx(ctx);
      return ctx;
    };
    HTMLCanvasElement.prototype.__cfisRichMathInstalled = true;
  })();
})();
