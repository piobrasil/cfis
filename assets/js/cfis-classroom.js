/* =========================================================================
   CFIS — Integração Google Classroom (Painel Docente Híbrido)
   • 100% JS puro (lazy-loaded a partir de cfis-core.js)
   • Autenticado por CLASSROOM_ADMIN_TOKEN em sessionStorage (nunca no código!)
   • Fonte da verdade: Planilha-Mestre "CFIS • Classroom 2027"
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_TOKEN = 'cfis_gclass_admin_token_v1';
  var ASSINATURA_DOCENTE = 'Atenciosamente,\n\nProf. Pedro Ivo Brasil.';
  var CHAVE_ID_TOKEN = 'cfis_gclass_id_token_v1';
  var CHAVE_EMAIL = 'cfis_gclass_user_email_v1';
  var gsiCarregando = null;
  var estado = {
    abaAtiva: 'publicar',
    planilhaUrl: '',
    turmas: [],
    publicacoes: [],
    metodoAuth: '',
    emailAuth: '',
    topicosPadrao: [
      { codigo: 'AVISOS', nome: 'Avisos & Cronograma' },
      { codigo: 'AVAL', nome: 'Avaliações (P1, P2 & AF)' },
      { codigo: 'M0', nome: 'M0 • Metrologia, SI & Incertezas' },
      { codigo: 'M1', nome: 'M1 • Análise Dimensional' },
      { codigo: 'M2', nome: 'M2 • Cinemática & MRU' },
      { codigo: 'M3', nome: 'M3 • MUV & Análise Gráfica' },
      { codigo: 'M4', nome: 'M4 • Derivadas & Otimização' },
      { codigo: 'M5', nome: 'M5 • Queda Livre & Lançamento Horizontal' },
      { codigo: 'M6', nome: 'M6 • Vetores & Lançamento Oblíquo' },
      { codigo: 'M7', nome: 'M7 • Leis de Newton & Hooke' },
      { codigo: 'M8', nome: 'M8 • Atrito & Plano Inclinado' },
      { codigo: 'M9', nome: 'M9 • Movimento Circular, Polias & Engrenagens' }
    ],
    carregado: false,
    carregando: false
  };

  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.classroomWebAppUrl || '').trim();
  }

  function getGoogleClientId() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.classroomGoogleClientId || '').trim();
  }

  function getIdToken() {
    try {
      var tok = String(window.sessionStorage.getItem(CHAVE_ID_TOKEN) || '').trim();
      if (!tok) return '';
      var payload = decodificarJwtSemValidar(tok);
      if (payload && payload.exp && (payload.exp * 1000) <= (Date.now() + 15000)) {
        limparSessaoAuth();
        return '';
      }
      return tok;
    } catch (e) { return ''; }
  }

  function getEmailSalvo() {
    try { return String(window.sessionStorage.getItem(CHAVE_EMAIL) || '').trim(); } catch (e) { return ''; }
  }

  function setSessaoGoogle(idToken, email) {
    try {
      window.sessionStorage.setItem(CHAVE_ID_TOKEN, String(idToken || '').trim());
      if (email) window.sessionStorage.setItem(CHAVE_EMAIL, String(email).trim());
      window.sessionStorage.removeItem(CHAVE_TOKEN);
    } catch (e) {}
  }

  function limparSessaoAuth() {
    try {
      window.sessionStorage.removeItem(CHAVE_ID_TOKEN);
      window.sessionStorage.removeItem(CHAVE_EMAIL);
      window.sessionStorage.removeItem(CHAVE_TOKEN);
    } catch (e) {}
    estado.carregado = false;
    estado.metodoAuth = '';
    estado.emailAuth = '';
  }

  function temCredencialLocal() {
    return !!(getIdToken() || getToken());
  }

  function decodificarJwtSemValidar(jwt) {
    try {
      var parts = String(jwt || '').split('.');
      if (parts.length < 2) return null;
      var b64 = parts[1].replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      return JSON.parse(atob(b64));
    } catch (e) { return null; }
  }

  function carregarScriptGsi() {
    if (window.google && window.google.accounts && window.google.accounts.id) {
      return Promise.resolve();
    }
    if (gsiCarregando) return gsiCarregando;
    gsiCarregando = new Promise(function (resolve, reject) {
      var s = document.createElement('script');
      s.src = 'https://accounts.google.com/gsi/client?hl=pt-BR';
      s.async = true;
      s.defer = true;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        gsiCarregando = null;
        reject(new Error('Não foi possível carregar o script de login do Google.'));
      };
      document.head.appendChild(s);
    });
    return gsiCarregando;
  }

  function getToken() {
    try { return String(window.sessionStorage.getItem(CHAVE_TOKEN) || '').trim(); } catch (e) { return ''; }
  }

  function setToken(t) {
    try {
      if (t) {
        window.sessionStorage.setItem(CHAVE_TOKEN, String(t).trim());
        window.sessionStorage.removeItem(CHAVE_ID_TOKEN);
        window.sessionStorage.removeItem(CHAVE_EMAIL);
      } else {
        window.sessionStorage.removeItem(CHAVE_TOKEN);
      }
    } catch (e) {}
  }

  function escHtml(s) {
    return String(s === undefined || s === null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function fmtDataBr(iso) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(iso || '').trim());
    if (!m) return String(iso || 'Sem prazo');
    return m[3] + '/' + m[2] + '/' + m[1];
  }

  function avisar(msg) {
    if (window.CFIS && typeof window.CFIS.mostrarAviso === 'function') window.CFIS.mostrarAviso(msg);
  }

  function chamarApi(payload) {
    var url = getWebAppUrl();
    if (!url) return Promise.reject(new Error('classroomWebAppUrl não configurada em dados/config-cfis.js.'));
    var idTok = getIdToken();
    var body = Object.assign({}, payload, idTok ? { idToken: idTok } : { token: getToken() });
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (resp && resp.authErro) {
          limparSessaoAuth();
          renderizarTelaLogin(resp.erro || 'Sessão expirada ou acesso negado. Entre novamente.');
          throw new Error(resp.erro || 'Autenticação necessária.');
        }
        return resp;
      });
  }

  /* =======================================================================
     MODAIS (PRINCIPAL + QR DE INSCRIÇÃO + EDIÇÃO DE PRAZO)
     ======================================================================= */
  function garantirModais() {
    if (document.getElementById('modal-gclass-fundo')) return;

    var cfg = window.CFIS_CONFIG || {};
    var semPadrao = cfg.semestrePadrao || '2027/1';

    // Modal principal
    var fundo = document.createElement('div');
    fundo.id = 'modal-gclass-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-gclass-caixa" class="modal-caixa modal-largo gclass-modal" role="dialog" aria-modal="true" aria-labelledby="modal-gclass-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker" id="modal-gclass-titulo">Google Classroom Hub</span>' +
          '</div>' +
          '<div class="btn-row" style="align-items:center;gap:0.4rem;">' +
            '<a id="gclass-link-planilha" href="#" target="_blank" rel="noopener noreferrer" class="btn-tipos-discreto" style="display:none;text-decoration:none;">Planilha-Mestre ↗</a>' +
            '<button id="gclass-btn-refresh" type="button" class="btn-tipos-discreto" style="display:none;" title="Recarregar dados da Planilha-Mestre">Atualizar</button>' +
            '<button id="gclass-btn-logout" type="button" class="btn-tipos-discreto" style="display:none;color:var(--red);" title="Encerrar sessão">Sair</button>' +
            '<button id="gclass-btn-fechar" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
        '</div>' +

        '<div id="gclass-area-status"></div>' +

        // Bloco de autenticação / setup
        '<div id="gclass-area-auth" style="display:none;flex-direction:column;gap:0.75rem;"></div>' +

        // Bloco principal autenticado
        '<div id="gclass-area-app" style="display:none;flex-direction:column;gap:0.9rem;">' +
          '<div class="gclass-tabs" role="tablist">' +
            '<button type="button" class="gclass-tab ativa" data-gclass-tab="publicar">Publicar</button>' +
            '<button type="button" class="gclass-tab" data-gclass-tab="publicacoes">Publicações &amp; Prazos</button>' +
            '<button type="button" class="gclass-tab" data-gclass-tab="turmas">Turmas</button>' +
          '</div>' +

          // ABA 1: PUBLICAR
          '<section id="gclass-pane-publicar" class="gclass-pane">' +
            '<form id="gclass-form-pub" class="gclass-card-form">' +
              '<div class="gclass-alvos-wrap">' +
                '<div class="gclass-alvos-topo">' +
                  '<span><strong>Turmas de destino</strong> (você pode ajustar o prazo de cada turma individualmente):</span>' +
                  '<button id="gc-btn-marcar-todas" type="button" class="btn-tipos-discreto">Marcar todas</button>' +
                '</div>' +
                '<div id="gc-alvos-lista" class="gclass-alvos-lista"></div>' +
              '</div>' +

              '<div class="field-grid gclass-grid-3">' +
                '<div class="field-group">' +
                  '<label for="gc-pub-tipo">Tipo</label>' +
                  '<select id="gc-pub-tipo" class="select-cfis">' +
                    '<option value="TAREFA">Tarefa (Assignment)</option>' +
                    '<option value="AVISO">Aviso no Mural</option>' +
                    '<option value="MATERIAL">Material (Leitura / Simulação)</option>' +
                  '</select>' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-pub-modulo">Tópico / Módulo</label>' +
                  '<select id="gc-pub-modulo" class="select-cfis"></select>' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-pub-estado">Estado inicial</label>' +
                  '<select id="gc-pub-estado" class="select-cfis">' +
                    '<option value="DRAFT">Rascunho (DRAFT — seguro)</option>' +
                    '<option value="PUBLISHED">Publicar agora (PUBLISHED)</option>' +
                  '</select>' +
                '</div>' +
              '</div>' +

              '<div class="field-grid gclass-grid-titulo">' +
                '<div class="field-group">' +
                  '<label for="gc-pub-titulo">Título</label>' +
                  '<input id="gc-pub-titulo" class="input-cfis" type="text" placeholder="ex.: Lista M3 — MUV & Análise Gráfica" />' +
                  '<label id="gc-wrap-caixa-alta" class="gclass-check-linha" style="display:none;margin-top:0.2rem;">' +
                    '<input id="gc-pub-caixa-alta" type="checkbox" />' +
                    '<span>Enviar título em <strong>CAIXA ALTA</strong></span>' +
                  '</label>' +
                '</div>' +
                '<div class="field-group" id="gc-wrap-pontos">' +
                  '<label for="gc-pub-pontos">Pontuação máx.</label>' +
                  '<input id="gc-pub-pontos" class="input-cfis" type="number" min="0" step="0.5" value="10" />' +
                '</div>' +
              '</div>' +

              '<div class="field-group">' +
                '<label for="gc-pub-desc">Descrição / Orientações</label>' +
                '<textarea id="gc-pub-desc" class="input-cfis" rows="3" placeholder="Instruções para os estudantes..."></textarea>' +
                '<label class="gclass-check-linha" style="margin-top:0.2rem;">' +
                  '<input id="gc-pub-assinatura" type="checkbox" checked />' +
                  '<span>Incluir assinatura ao final (<em>Atenciosamente, Prof. Pedro Ivo Brasil.</em>)</span>' +
                '</label>' +
              '</div>' +

              '<div class="field-grid">' +
                '<div class="field-group">' +
                  '<label for="gc-pub-url">Link anexo (opcional — módulo CFIS, PDF ou Form)</label>' +
                  '<div class="gclass-input-acao">' +
                    '<input id="gc-pub-url" class="input-cfis" type="url" placeholder="https://..." />' +
                    '<button id="gc-btn-usar-pagina" type="button" class="btn btn-outline btn-sm" title="Preencher com a página atual da CFIS">Usar página atual</button>' +
                  '</div>' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-pub-url-titulo">Rótulo do link</label>' +
                  '<input id="gc-pub-url-titulo" class="input-cfis" type="text" placeholder="ex.: Abrir módulo na CFIS" />' +
                '</div>' +
              '</div>' +

              '<div id="gc-wrap-prazo-padrao" class="field-grid">' +
                '<div class="field-group">' +
                  '<label for="gc-pub-data-padrao">Prazo padrão (aplicar às turmas marcadas)</label>' +
                  '<input id="gc-pub-data-padrao" class="input-cfis" type="date" />' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-pub-hora-padrao">Horário (Brasília, UTC-3)</label>' +
                  '<input id="gc-pub-hora-padrao" class="input-cfis" type="time" value="23:59" />' +
                '</div>' +
              '</div>' +

              '<div id="gc-pub-erro" class="modal-erro" role="alert"></div>' +
              '<button id="gc-btn-publicar" type="submit" class="btn btn-amber">Disparar para as turmas selecionadas</button>' +
            '</form>' +
          '</section>' +

          // ABA 2: PUBLICAÇÕES & PRAZOS
          '<section id="gclass-pane-publicacoes" class="gclass-pane" style="display:none;">' +
            '<div id="gclass-lista-pubs" class="gclass-lista"></div>' +
          '</section>' +

          // ABA 3: TURMAS
          '<section id="gclass-pane-turmas" class="gclass-pane" style="display:none;">' +
            '<form id="gclass-form-turma" class="gclass-card-form">' +
              '<div class="gclass-card-titulo">Criar nova turma (ativa automaticamente + 12 tópicos M0–M9)</div>' +
              '<div class="field-grid">' +
                '<div class="field-group">' +
                  '<label for="gc-turma-nome">Disciplina / Nome no Classroom</label>' +
                  '<input id="gc-turma-nome" class="input-cfis" type="text" value="Física Teórica e Experimental I" required />' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-turma-secao">Turma / Seção</label>' +
                  '<input id="gc-turma-secao" class="input-cfis" type="text" placeholder="ex.: 1A, 1B, 1C, 1D" required />' +
                '</div>' +
              '</div>' +
              '<div class="field-grid gclass-grid-4">' +
                '<div class="field-group">' +
                  '<label for="gc-turma-sem">Semestre</label>' +
                  '<input id="gc-turma-sem" class="input-cfis" type="text" value="' + escHtml(semPadrao) + '" />' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-turma-campus">Campus</label>' +
                  '<select id="gc-turma-campus" class="select-cfis">' +
                    '<option value="SBO">SBO</option>' +
                    '<option value="ARR">ARR</option>' +
                  '</select>' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-turma-dia">Dia</label>' +
                  '<select id="gc-turma-dia" class="select-cfis">' +
                    '<option value="Segunda">Segunda</option>' +
                    '<option value="Terça">Terça</option>' +
                    '<option value="Quarta">Quarta</option>' +
                    '<option value="Quinta">Quinta</option>' +
                    '<option value="Sexta">Sexta</option>' +
                    '<option value="Sábado">Sábado</option>' +
                  '</select>' +
                '</div>' +
                '<div class="field-group">' +
                  '<label for="gc-turma-hora">Horário</label>' +
                  '<input id="gc-turma-hora" class="input-cfis" type="text" value="19h00–22h30" />' +
                '</div>' +
              '</div>' +
              '<label class="gclass-check-linha">' +
                '<input id="gc-turma-topicos" type="checkbox" checked />' +
                '<span>Criar automaticamente os <strong>12 tópicos</strong> (Avisos, Avaliações e M0–M9)</span>' +
              '</label>' +
              '<div id="gc-turma-erro" class="modal-erro" role="alert"></div>' +
              '<button id="gc-btn-criar-turma" type="submit" class="btn btn-primary">Criar Turma no Google Classroom</button>' +
            '</form>' +
            '<div id="gclass-lista-turmas" class="gclass-lista"></div>' +
          '</section>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    // Sub-modal QR de inscrição da turma
    var qrFundo = document.createElement('div');
    qrFundo.id = 'modal-gclass-qr-fundo';
    qrFundo.className = 'modal-fundo';
    qrFundo.innerHTML =
      '<div id="modal-gclass-qr-caixa" class="modal-caixa" style="max-width:420px;" role="dialog" aria-modal="true">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker kicker-amber">Inscrição no Google Classroom</span>' +
            '<h3 class="card-title" id="gc-qr-titulo">Turma</h3>' +
          '</div>' +
          '<button id="gc-qr-fechar" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<div class="qr-panel">' +
          '<div style="text-align:center;">' +
            '<div class="text-muted" style="font-size:0.78rem;">Código da turma</div>' +
            '<div id="gc-qr-codigo" class="mono gclass-codigo-grande"></div>' +
          '</div>' +
          '<div class="qr-canvas-box"><canvas id="canvas-qr-gclass" width="260" height="260" role="img" aria-label="QR Code de acesso à turma no Google Classroom"></canvas></div>' +
          '<div class="qr-link-box" id="gc-qr-link-txt"></div>' +
          '<div class="btn-row" style="justify-content:center;width:100%;">' +
            '<button id="gc-qr-copiar-cod" type="button" class="btn btn-outline btn-sm">Copiar Código</button>' +
            '<button id="gc-qr-copiar-link" type="button" class="btn btn-outline btn-sm">Copiar Link</button>' +
            '<a id="gc-qr-abrir" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Abrir Classroom</a>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(qrFundo);

    // Sub-modal Editar Prazo / Publicação
    var editFundo = document.createElement('div');
    editFundo.id = 'modal-gclass-edit-fundo';
    editFundo.className = 'modal-fundo';
    editFundo.innerHTML =
      '<div id="modal-gclass-edit-caixa" class="modal-caixa" style="max-width:440px;" role="dialog" aria-modal="true">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker">Atualizar no Classroom</span>' +
            '<h3 class="card-title" id="gc-edit-titulo">Editar Publicação</h3>' +
          '</div>' +
          '<button id="gc-edit-fechar" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<form id="gc-form-edit" style="display:flex;flex-direction:column;gap:0.7rem;">' +
          '<div id="gc-edit-meta" class="text-sec" style="font-size:0.82rem;"></div>' +
          '<div class="field-group">' +
            '<label for="gc-edit-escopo">Aplicar alteração em</label>' +
            '<select id="gc-edit-escopo" class="select-cfis">' +
              '<option value="individual">Somente esta turma</option>' +
              '<option value="lote">Todas as turmas deste disparo</option>' +
            '</select>' +
          '</div>' +
          '<div id="gc-edit-wrap-titulo" class="field-group">' +
            '<label for="gc-edit-inp-titulo">Título</label>' +
            '<input id="gc-edit-inp-titulo" class="input-cfis" type="text" />' +
          '</div>' +
          '<div id="gc-edit-wrap-prazo" class="field-grid">' +
            '<div class="field-group">' +
              '<label for="gc-edit-data">Novo prazo</label>' +
              '<input id="gc-edit-data" class="input-cfis" type="date" />' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="gc-edit-hora">Horário (BRT)</label>' +
              '<input id="gc-edit-hora" class="input-cfis" type="time" value="23:59" />' +
            '</div>' +
          '</div>' +
          '<div class="field-group">' +
            '<label for="gc-edit-estado">Estado</label>' +
            '<select id="gc-edit-estado" class="select-cfis">' +
              '<option value="">Manter atual</option>' +
              '<option value="PUBLISHED">Publicar (PUBLISHED)</option>' +
              '<option value="DRAFT">Manter em rascunho (DRAFT)</option>' +
            '</select>' +
          '</div>' +
          '<div id="gc-edit-erro" class="modal-erro" role="alert"></div>' +
          '<button id="gc-btn-salvar-edit" type="submit" class="btn btn-primary">Salvar alterações no Classroom</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(editFundo);

    // Eventos
    fundo.addEventListener('click', fecharModais);
    document.getElementById('modal-gclass-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('gclass-btn-fechar').addEventListener('click', fecharModais);
    document.getElementById('gclass-btn-refresh').addEventListener('click', carregarEstado);
    document.getElementById('gclass-btn-logout').addEventListener('click', encerrarSessao);

    fundo.querySelectorAll('[data-gclass-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        trocarAba(btn.getAttribute('data-gclass-tab'));
      });
    });

    document.getElementById('gclass-form-turma').addEventListener('submit', onCriarTurma);
    document.getElementById('gclass-form-pub').addEventListener('submit', onPublicarLote);
    document.getElementById('gc-pub-tipo').addEventListener('change', atualizarVisibilidadeCamposPub);
    document.getElementById('gc-btn-usar-pagina').addEventListener('click', preencherPaginaAtual);
    document.getElementById('gc-btn-marcar-todas').addEventListener('click', alternarMarcarTodas);
    document.getElementById('gc-pub-data-padrao').addEventListener('change', propagarDataPadrao);
    document.getElementById('gc-pub-hora-padrao').addEventListener('change', propagarDataPadrao);

    qrFundo.addEventListener('click', function () { qrFundo.classList.remove('aberto'); });
    document.getElementById('modal-gclass-qr-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('gc-qr-fechar').addEventListener('click', function () { qrFundo.classList.remove('aberto'); });

    editFundo.addEventListener('click', function () { editFundo.classList.remove('aberto'); });
    document.getElementById('modal-gclass-edit-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('gc-edit-fechar').addEventListener('click', function () { editFundo.classList.remove('aberto'); });
    document.getElementById('gc-form-edit').addEventListener('submit', onSalvarEdicao);
  }

  function fecharModais() {
    ['modal-gclass-fundo', 'modal-gclass-qr-fundo', 'modal-gclass-edit-fundo'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.classList.remove('aberto');
    });
  }

  function trocarAba(nome) {
    estado.abaAtiva = nome;
    var fundo = document.getElementById('modal-gclass-fundo');
    if (!fundo) return;
    fundo.querySelectorAll('[data-gclass-tab]').forEach(function (b) {
      b.classList.toggle('ativa', b.getAttribute('data-gclass-tab') === nome);
    });
    ['publicar', 'publicacoes', 'turmas'].forEach(function (p) {
      var pane = document.getElementById('gclass-pane-' + p);
      if (pane) pane.style.display = (p === nome) ? 'flex' : 'none';
    });
    if (nome === 'publicar') renderizarAlvosPublicacao();
    if (nome === 'publicacoes') renderizarPublicacoes();
    if (nome === 'turmas') renderizarTurmas();
  }

  function encerrarSessao() {
    try {
      if (window.google && window.google.accounts && window.google.accounts.id) {
        window.google.accounts.id.disableAutoSelect();
      }
    } catch (ignore) {}
    limparSessaoAuth();
    renderizarTelaLogin('Sessão encerrada neste navegador.');
  }

  /* =======================================================================
     LOGIN POR TOKEN & SETUP
     ======================================================================= */
  function renderizarTelaSemUrl() {
    document.getElementById('gclass-area-app').style.display = 'none';
    document.getElementById('gclass-link-planilha').style.display = 'none';
    document.getElementById('gclass-btn-refresh').style.display = 'none';
    var btnOut = document.getElementById('gclass-btn-logout');
    if (btnOut) btnOut.style.display = 'none';
    var auth = document.getElementById('gclass-area-auth');
    auth.style.display = 'flex';
    auth.innerHTML =
      '<div class="callout callout-amber" style="font-size:0.86rem;">' +
        '<strong>Falta conectar a URL do Web App!</strong><br/>' +
        'Siga os 4 passos de <code>GUIA-CLASSROOM-CFIS.md</code> (no seu projeto <strong>CFIS — Classroom 2027</strong>):' +
        '<ol style="margin:0.45rem 0 0 1.2rem;padding:0;display:flex;flex-direction:column;gap:0.25rem;">' +
          '<li>Cole <code>scripts/cfis-classroom-gas.gs</code> no projeto e rode <code>setupCFISClassroom()</code>.</li>' +
          '<li>Copie o <code>ADMIN_TOKEN</code> gerado no Registro de Execução.</li>' +
          '<li>Implante como <strong>App da Web</strong> (Executar como: Eu · Acesso: Qualquer pessoa).</li>' +
          '<li>Cole a URL <code>/exec</code> em <code>dados/config-cfis.js</code> na chave <code>classroomWebAppUrl</code>.</li>' +
        '</ol>' +
      '</div>';
  }

  function renderizarTelaLogin(msgErro) {
    document.getElementById('gclass-area-app').style.display = 'none';
    document.getElementById('gclass-link-planilha').style.display = 'none';
    document.getElementById('gclass-btn-refresh').style.display = 'none';
    var btnOut = document.getElementById('gclass-btn-logout');
    if (btnOut) btnOut.style.display = 'none';
    var auth = document.getElementById('gclass-area-auth');
    auth.style.display = 'flex';

    var clientId = getGoogleClientId();
    var blocoGoogle = clientId
      ? (
        '<div class="callout callout-primary" style="font-size:0.84rem;">' +
          '<strong>Acesso docente:</strong> clique abaixo para entrar com sua conta institucional <strong>pedro.brasil@fho.edu.br</strong> — sem digitar senha nem token.' +
        '</div>' +
        '<div style="display:flex;justify-content:center;padding:0.45rem 0;">' +
          '<div id="gclass-gsi-btn"></div>' +
        '</div>' +
        '<div id="gclass-token-erro" class="modal-erro" role="alert" style="' + (msgErro ? 'display:block;' : '') + '">' + escHtml(msgErro || '') + '</div>' +
        '<details style="border-top:1px solid var(--border);padding-top:0.6rem;font-size:0.8rem;color:var(--text-sec);">' +
          '<summary style="cursor:pointer;font-weight:600;">Alternativa: entrar com ADMIN_TOKEN</summary>' +
          '<form id="gclass-form-token" style="display:flex;flex-direction:column;gap:0.55rem;margin-top:0.6rem;">' +
            '<input id="gclass-inp-token" class="input-cfis mono" type="password" placeholder="cfis_gc_..." autocomplete="off" required />' +
            '<button id="gclass-btn-entrar" type="submit" class="btn btn-outline btn-sm">Entrar com Token</button>' +
          '</form>' +
        '</details>'
      )
      : (
        '<div class="callout callout-primary" style="font-size:0.84rem;">' +
          '<strong>Acesso protegido:</strong> informe o <code>CLASSROOM_ADMIN_TOKEN</code> (fica apenas em <code>sessionStorage</code> nesta aba). ' +
          'Para ativar o botão <strong>Entrar com Google</strong> sem digitar token, preencha <code>classroomGoogleClientId</code> em <code>dados/config-cfis.js</code> (veja <code>GUIA-CLASSROOM-CFIS.md</code>).' +
        '</div>' +
        '<form id="gclass-form-token" style="display:flex;flex-direction:column;gap:0.65rem;">' +
          '<input id="gclass-inp-token" class="input-cfis mono" type="password" placeholder="cfis_gc_..." autocomplete="off" required />' +
          '<div id="gclass-token-erro" class="modal-erro" role="alert" style="' + (msgErro ? 'display:block;' : '') + '">' + escHtml(msgErro || '') + '</div>' +
          '<button id="gclass-btn-entrar" type="submit" class="btn btn-primary">Conectar ao Google Classroom</button>' +
        '</form>'
      );

    auth.innerHTML = blocoGoogle;

    if (clientId) {
      carregarScriptGsi()
        .then(function () {
          var host = document.getElementById('gclass-gsi-btn');
          if (!host || !window.google || !window.google.accounts || !window.google.accounts.id) return;
          window.google.accounts.id.initialize({
            client_id: clientId,
            auto_select: false,
            cancel_on_tap_outside: true,
            callback: function (resp) {
              if (!resp || !resp.credential) return;
              var info = decodificarJwtSemValidar(resp.credential) || {};
              setSessaoGoogle(resp.credential, info.email || '');
              estado.metodoAuth = 'Google';
              estado.emailAuth = info.email || '';
              carregarEstado();
            }
          });
          host.innerHTML = '';
          window.google.accounts.id.renderButton(host, {
            theme: 'outline',
            size: 'large',
            text: 'signin_with',
            shape: 'pill',
            locale: 'pt-BR'
          });
        })
        .catch(function (err) {
          var erroEl = document.getElementById('gclass-token-erro');
          if (erroEl) {
            erroEl.textContent = err.message + ' Você pode usar o ADMIN_TOKEN abaixo.';
            erroEl.style.display = 'block';
          }
        });
    }

    var form = document.getElementById('gclass-form-token');
    if (form) {
      form.addEventListener('submit', function (ev) {
        ev.preventDefault();
        var val = document.getElementById('gclass-inp-token').value.trim();
        if (!val) return;
        setToken(val);
        estado.metodoAuth = 'ADMIN_TOKEN';
        estado.emailAuth = '';
        var btn = document.getElementById('gclass-btn-entrar');
        if (btn) { btn.disabled = true; btn.textContent = 'Validando...'; }
        carregarEstado().finally(function () {
          if (btn) {
            btn.disabled = false;
            btn.textContent = clientId ? 'Entrar com Token' : 'Conectar ao Google Classroom';
          }
        });
      });
    }
  }

  /* =======================================================================
     CARREGAMENTO DE ESTADO
     ======================================================================= */
  function carregarEstado() {
    var st = document.getElementById('gclass-area-status');
    estado.carregando = true;
    if (st) st.innerHTML = '<div class="text-muted" style="font-size:0.8rem;">Sincronizando com a Planilha-Mestre...</div>';

    return chamarApi({ acao: 'listar_estado' })
      .then(function (resp) {
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha ao carregar estado.');
        estado.planilhaUrl = resp.planilhaUrl || '';
        estado.turmas = Array.isArray(resp.turmas) ? resp.turmas : [];
        estado.publicacoes = Array.isArray(resp.publicacoes) ? resp.publicacoes : [];
        if (Array.isArray(resp.topicosPadrao) && resp.topicosPadrao.length) {
          estado.topicosPadrao = resp.topicosPadrao;
        }
        estado.carregado = true;
        if (st) st.innerHTML = '';

        document.getElementById('gclass-area-auth').style.display = 'none';
        document.getElementById('gclass-area-app').style.display = 'flex';
        document.getElementById('gclass-btn-refresh').style.display = 'inline-flex';
        var btnOut = document.getElementById('gclass-btn-logout');
        if (btnOut) {
          var emailAtual = estado.emailAuth || getEmailSalvo();
          var viaGoogle = !!getIdToken();
          btnOut.style.display = 'inline-flex';
          btnOut.title = (viaGoogle ? ('Conectado via Google • ' + (emailAtual || 'verificado')) : 'Conectado via ADMIN_TOKEN') + ' — clique para sair';
        }
        var linkPlan = document.getElementById('gclass-link-planilha');
        if (estado.planilhaUrl) {
          linkPlan.href = estado.planilhaUrl;
          linkPlan.style.display = 'inline-flex';
        }

        popularSelectModulos();
        renderizarTurmas();
        renderizarAlvosPublicacao();
        renderizarPublicacoes();
        atualizarVisibilidadeCamposPub();
      })
      .catch(function (err) {
        if (st) st.innerHTML = '';
        if (temCredencialLocal()) {
          var msg = '<div class="callout callout-amber" style="font-size:0.82rem;">Erro ao sincronizar: ' + escHtml(err.message) + '</div>';
          if (st) st.innerHTML = msg;
        }
      })
      .finally(function () { estado.carregando = false; });
  }

  /* =======================================================================
     ABA 1: TURMAS
     ======================================================================= */
  function fmtSemestre(s) {
    var txt = String(s === undefined || s === null ? '' : s).trim();
    var m = /^(\d{4})-(\d{2})-01$/.exec(txt);
    if (m) return m[1] + '/' + parseInt(m[2], 10);
    return txt;
  }

  function criarCardTurma(t) {
    var arquivada = String(t.status || '').toUpperCase() === 'ARCHIVED';
    var card = document.createElement('div');
    card.className = 'turma-hist-item gclass-item';
    card.innerHTML =
      '<div>' +
        '<div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">' +
          '<strong>' + escHtml(t.secao || t.nome) + '</strong>' +
          '<span class="text-sec" style="font-size:0.82rem;">' + escHtml(t.nome) + '</span>' +
          '<span class="badge ' + (arquivada ? 'badge-muted' : 'badge-green') + '">' + escHtml(t.status || 'ACTIVE') + '</span>' +
        '</div>' +
        '<div class="text-muted" style="font-size:0.75rem;margin-top:0.15rem;">' +
          [fmtSemestre(t.semestre), t.campus, t.diaSemana, t.horario].filter(Boolean).map(escHtml).join(' • ') +
          (t.enrollmentCode ? (' • Código: <code class="mono">' + escHtml(t.enrollmentCode) + '</code>') : '') +
          ' • Tópicos: ' + escHtml(t.topicosCriados || 0) +
        '</div>' +
      '</div>' +
      '<div class="btn-row">' +
        (!arquivada ? '<button type="button" class="btn btn-amber btn-sm" data-acao="qr">QR</button>' : '') +
        (!arquivada ? '<button type="button" class="btn btn-outline btn-sm" data-acao="topicos">Tópicos</button>' : '') +
        (t.alternateLink ? ('<a class="btn btn-outline btn-sm" href="' + escHtml(t.alternateLink) + '" target="_blank" rel="noopener noreferrer">Abrir</a>') : '') +
        (!arquivada ? '<button type="button" class="btn btn-outline btn-sm" data-acao="arquivar" style="color:var(--red);border-color:var(--red-border);">Arquivar</button>' : '') +
      '</div>';

    var btnQr = card.querySelector('[data-acao="qr"]');
    if (btnQr) btnQr.addEventListener('click', function () { abrirQrTurma(t); });
    var btnTop = card.querySelector('[data-acao="topicos"]');
    if (btnTop) {
      btnTop.addEventListener('click', function (ev) {
        var b = ev.currentTarget;
        b.disabled = true;
        b.textContent = '...';
        chamarApi({ acao: 'sincronizar_topicos', courseId: String(t.courseId) })
          .then(function (r) {
            if (!r.ok) throw new Error(r.erro || 'Erro ao sincronizar tópicos.');
            avisar('Tópicos sincronizados (' + r.topicosCriados + ' no total).');
            return carregarEstado();
          })
          .catch(function (e) { avisar('Erro: ' + e.message); })
          .finally(function () { b.disabled = false; b.textContent = 'Tópicos'; });
      });
    }

    var btnArq = card.querySelector('[data-acao="arquivar"]');
    if (btnArq) {
      btnArq.addEventListener('click', function () {
        var msg = 'Arquivar a turma "' + (t.secao || t.nome) + '" no Google Classroom?';
        var confirmarFn = (window.CFIS && window.CFIS.confirmar)
          ? window.CFIS.confirmar(msg, { titulo: 'Arquivar turma', confirmarTexto: 'Arquivar', perigoso: true })
          : Promise.resolve(window.confirm(msg));
        confirmarFn.then(function (ok) {
          if (!ok) return;
          btnArq.disabled = true;
          chamarApi({ acao: 'arquivar_turma', courseId: String(t.courseId) })
            .then(function (r) {
              if (!r.ok) throw new Error(r.erro || 'Erro ao arquivar.');
              avisar('Turma arquivada.');
              return carregarEstado();
            })
            .catch(function (e) { avisar('Erro: ' + e.message); btnArq.disabled = false; });
        });
      });
    }
    return card;
  }

  function renderizarTurmas() {
    var cont = document.getElementById('gclass-lista-turmas');
    if (!cont) return;
    if (!estado.turmas.length) {
      cont.innerHTML = '<div class="text-muted" style="font-size:0.84rem;text-align:center;padding:1rem;">Nenhuma turma criada ainda pela CFIS. Use o formulário acima para criar suas turmas!</div>';
      return;
    }

    var ativas = [];
    var arquivadas = [];
    estado.turmas.forEach(function (t) {
      if (String(t.status || '').toUpperCase() === 'ARCHIVED') arquivadas.push(t);
      else ativas.push(t);
    });

    cont.innerHTML = '';
    if (!ativas.length) {
      var vazio = document.createElement('div');
      vazio.className = 'text-muted';
      vazio.style.cssText = 'font-size:0.84rem;text-align:center;padding:0.75rem;';
      vazio.textContent = 'Nenhuma turma ativa no momento.';
      cont.appendChild(vazio);
    } else {
      ativas.forEach(function (t) { cont.appendChild(criarCardTurma(t)); });
    }

    if (arquivadas.length) {
      var det = document.createElement('details');
      det.style.cssText = 'margin-top:0.5rem;border-top:1px solid var(--border);padding-top:0.55rem;';
      var sum = document.createElement('summary');
      sum.style.cssText = 'cursor:pointer;font-size:0.82rem;font-weight:600;color:var(--text-sec);padding:0.2rem 0;';
      sum.textContent = 'Turmas arquivadas (' + arquivadas.length + ')';
      det.appendChild(sum);
      var wrap = document.createElement('div');
      wrap.style.cssText = 'display:flex;flex-direction:column;gap:0.45rem;margin-top:0.45rem;opacity:0.82;';
      arquivadas.forEach(function (t) { wrap.appendChild(criarCardTurma(t)); });
      det.appendChild(wrap);
      cont.appendChild(det);
    }
  }

  function onCriarTurma(ev) {
    ev.preventDefault();
    var erro = document.getElementById('gc-turma-erro');
    var btn = document.getElementById('gc-btn-criar-turma');
    erro.style.display = 'none';

    var payload = {
      acao: 'criar_turma',
      nome: document.getElementById('gc-turma-nome').value.trim(),
      secao: document.getElementById('gc-turma-secao').value.trim(),
      semestre: document.getElementById('gc-turma-sem').value.trim(),
      campus: document.getElementById('gc-turma-campus').value.trim(),
      diaSemana: document.getElementById('gc-turma-dia').value,
      horario: document.getElementById('gc-turma-hora').value.trim(),
      criarTopicos: document.getElementById('gc-turma-topicos').checked
    };

    btn.disabled = true;
    btn.textContent = 'Criando turma e tópicos...';

    chamarApi(payload)
      .then(function (resp) {
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha ao criar turma.');
        document.getElementById('gc-turma-secao').value = '';
        avisar('Turma ' + resp.turma.secao + ' criada! Código: ' + (resp.turma.enrollmentCode || 'n/a'));
        return carregarEstado().then(function () {
          abrirQrTurma(resp.turma);
        });
      })
      .catch(function (err) {
        erro.textContent = err.message;
        erro.style.display = 'block';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Criar Turma no Google Classroom';
      });
  }

  function abrirQrTurma(turma) {
    var fundo = document.getElementById('modal-gclass-qr-fundo');
    if (!fundo) return;
    var cod = String(turma.enrollmentCode || '').trim();
    var linkConvite = cod ? ('https://classroom.google.com/c/' + encodeURIComponent(turma.courseId) + '?cjc=' + encodeURIComponent(cod)) : (turma.alternateLink || '');
    // Fallback confiável: o link oficial ?cjc= usa o base64 da URL da turma (alternateLink)
    var linkQr = (turma.alternateLink && cod)
      ? (turma.alternateLink + (turma.alternateLink.indexOf('?') >= 0 ? '&' : '?') + 'cjc=' + encodeURIComponent(cod))
      : (turma.alternateLink || linkConvite);

    document.getElementById('gc-qr-titulo').textContent = (turma.secao || '') + ' — ' + (turma.nome || 'Turma');
    document.getElementById('gc-qr-codigo').textContent = cod || '(não gerado)';
    document.getElementById('gc-qr-link-txt').textContent = linkQr;
    document.getElementById('gc-qr-abrir').href = turma.alternateLink || linkQr;

    document.getElementById('gc-qr-copiar-cod').onclick = function () {
      if (cod && window.CFIS) window.CFIS.copiarTexto(cod, 'Código da turma copiado!');
    };
    document.getElementById('gc-qr-copiar-link').onclick = function () {
      if (linkQr && window.CFIS) window.CFIS.copiarTexto(linkQr, 'Link de inscrição copiado!');
    };

    var canvas = document.getElementById('canvas-qr-gclass');
    if (window.CFIS_QR && canvas && linkQr) {
      try { window.CFIS_QR.renderCanvas(canvas, linkQr, 260); } catch (ignore) {}
    }
    fundo.classList.add('aberto');
  }

  /* =======================================================================
     ABA 2: PUBLICAR EM LOTE (1→4)
     ======================================================================= */
  function popularSelectModulos() {
    var sel = document.getElementById('gc-pub-modulo');
    if (!sel) return;
    var atual = sel.value;
    sel.innerHTML = '';
    estado.topicosPadrao.forEach(function (t) {
      var opt = document.createElement('option');
      opt.value = t.codigo;
      opt.textContent = t.nome;
      sel.appendChild(opt);
    });
    if (atual) {
      sel.value = atual;
    } else if (window.CFIS_MODULO_CONTEXTO && window.CFIS_MODULO_CONTEXTO.codigo) {
      var cod = String(window.CFIS_MODULO_CONTEXTO.codigo).toUpperCase();
      if (estado.topicosPadrao.some(function (t) { return t.codigo === cod; })) sel.value = cod;
    }
  }

  function atualizarVisibilidadeCamposPub() {
    var tipo = document.getElementById('gc-pub-tipo').value;
    var ehTarefa = tipo === 'TAREFA';
    var ehAviso = tipo === 'AVISO';
    document.getElementById('gc-wrap-pontos').style.display = ehTarefa ? 'flex' : 'none';
    document.getElementById('gc-wrap-prazo-padrao').style.display = ehTarefa ? 'grid' : 'none';
    var wrapCaixa = document.getElementById('gc-wrap-caixa-alta');
    if (wrapCaixa) wrapCaixa.style.display = ehAviso ? 'inline-flex' : 'none';
    var lista = document.getElementById('gc-alvos-lista');
    if (lista) {
      lista.querySelectorAll('.gc-alvo-prazo').forEach(function (el) {
        el.style.display = ehTarefa ? 'flex' : 'none';
      });
    }
  }

  function preencherPaginaAtual() {
    var url = window.location.href.split('#')[0];
    if (!/^https?:\/\//i.test(url)) {
      avisar('Esta página está aberta localmente (file://). Publique no GitHub Pages ou cole o link https://.');
      return;
    }
    document.getElementById('gc-pub-url').value = url;
    var ctx = window.CFIS_MODULO_CONTEXTO;
    if (ctx && ctx.codigo) {
      document.getElementById('gc-pub-url-titulo').value = 'CFIS • ' + ctx.codigo + ' — ' + (ctx.titulo || '');
      var cod = String(ctx.codigo).toUpperCase();
      var sel = document.getElementById('gc-pub-modulo');
      if (sel && estado.topicosPadrao.some(function (t) { return t.codigo === cod; })) sel.value = cod;
    } else {
      document.getElementById('gc-pub-url-titulo').value = document.title || 'CFIS — Central de Física';
    }
    avisar('Link da página atual preenchido!');
  }

  function renderizarAlvosPublicacao() {
    var cont = document.getElementById('gc-alvos-lista');
    if (!cont) return;
    var ativas = estado.turmas.filter(function (t) { return String(t.status || '').toUpperCase() !== 'ARCHIVED'; });
    if (!ativas.length) {
      cont.innerHTML = '<div class="text-muted" style="font-size:0.82rem;">Crie pelo menos uma turma ativa na aba <strong>Turmas</strong>.</div>';
      return;
    }
    var tipo = document.getElementById('gc-pub-tipo').value;
    var dataPad = document.getElementById('gc-pub-data-padrao').value || '';
    var horaPad = document.getElementById('gc-pub-hora-padrao').value || '23:59';

    cont.innerHTML = '';
    ativas.forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'gc-alvo-row';
      row.setAttribute('data-course-id', String(t.courseId));
      row.innerHTML =
        '<label class="gclass-check-linha" style="flex:1;min-width:140px;">' +
          '<input type="checkbox" class="gc-alvo-check" checked />' +
          '<span><strong>' + escHtml(t.secao || t.nome) + '</strong>' + (t.diaSemana ? (' <span class="text-muted">(' + escHtml(t.diaSemana) + ')</span>') : '') + '</span>' +
        '</label>' +
        '<div class="gc-alvo-prazo" style="display:' + (tipo === 'TAREFA' ? 'flex' : 'none') + ';gap:0.35rem;align-items:center;">' +
          '<input type="date" class="input-cfis gc-alvo-data" value="' + escHtml(dataPad) + '" />' +
          '<input type="time" class="input-cfis gc-alvo-hora" value="' + escHtml(horaPad) + '" style="max-width:105px;" />' +
        '</div>';
      cont.appendChild(row);
    });
  }

  function alternarMarcarTodas() {
    var checks = document.querySelectorAll('#gc-alvos-lista .gc-alvo-check');
    var todasMarcadas = Array.prototype.every.call(checks, function (c) { return c.checked; });
    checks.forEach(function (c) { c.checked = !todasMarcadas; });
    document.getElementById('gc-btn-marcar-todas').textContent = todasMarcadas ? 'Marcar todas' : 'Desmarcar todas';
  }

  function propagarDataPadrao() {
    var d = document.getElementById('gc-pub-data-padrao').value || '';
    var h = document.getElementById('gc-pub-hora-padrao').value || '23:59';
    document.querySelectorAll('#gc-alvos-lista .gc-alvo-row').forEach(function (row) {
      var di = row.querySelector('.gc-alvo-data');
      var hi = row.querySelector('.gc-alvo-hora');
      if (d && di) di.value = d;
      if (h && hi) hi.value = h;
    });
  }

  function onPublicarLote(ev) {
    ev.preventDefault();
    var erro = document.getElementById('gc-pub-erro');
    var btn = document.getElementById('gc-btn-publicar');
    erro.style.display = 'none';

    var alvos = [];
    document.querySelectorAll('#gc-alvos-lista .gc-alvo-row').forEach(function (row) {
      var chk = row.querySelector('.gc-alvo-check');
      if (chk && chk.checked) {
        alvos.push({
          courseId: row.getAttribute('data-course-id'),
          dueDate: (row.querySelector('.gc-alvo-data') || {}).value || '',
          dueTime: (row.querySelector('.gc-alvo-hora') || {}).value || '23:59'
        });
      }
    });

    if (!alvos.length) {
      erro.textContent = 'Selecione pelo menos uma turma de destino.';
      erro.style.display = 'block';
      return;
    }

    var tipo = document.getElementById('gc-pub-tipo').value;
    var tituloPub = document.getElementById('gc-pub-titulo').value.trim();
    var chkCaixaAlta = document.getElementById('gc-pub-caixa-alta');
    if (tipo === 'AVISO' && chkCaixaAlta && chkCaixaAlta.checked && tituloPub) {
      tituloPub = tituloPub.toLocaleUpperCase('pt-BR');
    }
    var descPub = document.getElementById('gc-pub-desc').value.trim();
    var chkAssin = document.getElementById('gc-pub-assinatura');
    if (chkAssin && chkAssin.checked && descPub.indexOf('Prof. Pedro Ivo Brasil.') < 0) {
      descPub = descPub ? (descPub + '\n\n' + ASSINATURA_DOCENTE) : ASSINATURA_DOCENTE;
    }
    var payload = {
      acao: 'publicar_lote',
      tipo: tipo,
      modulo: document.getElementById('gc-pub-modulo').value,
      state: document.getElementById('gc-pub-estado').value,
      titulo: tituloPub,
      descricao: descPub,
      urlAnexo: document.getElementById('gc-pub-url').value.trim(),
      urlAnexoTitulo: document.getElementById('gc-pub-url-titulo').value.trim(),
      maxPoints: tipo === 'TAREFA' ? document.getElementById('gc-pub-pontos').value : '',
      alvos: alvos
    };

    btn.disabled = true;
    btn.textContent = 'Publicando em ' + alvos.length + ' turma(s)...';

    chamarApi(payload)
      .then(function (resp) {
        if (!resp || !resp.ok) {
          var detalhe = (resp && resp.erros && resp.erros.length) ? resp.erros.map(function (e) { return e.turma + ': ' + e.erro; }).join('; ') : ((resp && resp.erro) || 'Falha ao publicar.');
          throw new Error(detalhe);
        }
        var qtdOk = (resp.publicacoes && resp.publicacoes.length) || 0;
        var qtdErr = (resp.erros && resp.erros.length) || 0;
        avisar(qtdErr ? ('Publicado em ' + qtdOk + ' turma(s) com ' + qtdErr + ' aviso(s).') : ('Sucesso! Enviado para ' + qtdOk + ' turma(s).'));
        document.getElementById('gc-pub-titulo').value = '';
        document.getElementById('gc-pub-desc').value = '';
        return carregarEstado().then(function () { trocarAba('publicacoes'); });
      })
      .catch(function (err) {
        erro.textContent = err.message;
        erro.style.display = 'block';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Disparar para as turmas selecionadas';
      });
  }

  /* =======================================================================
     ABA 3: PUBLICAÇÕES & PRAZOS
     ======================================================================= */
  function renderizarPublicacoes() {
    var cont = document.getElementById('gclass-lista-pubs');
    if (!cont) return;
    if (!estado.publicacoes.length) {
      cont.innerHTML = '<div class="text-muted" style="font-size:0.84rem;text-align:center;padding:1rem;">Nenhuma publicação registrada ainda. Use a aba <strong>Publicar</strong> para começar.</div>';
      return;
    }

    cont.innerHTML = '';
    estado.publicacoes.slice(0, 60).forEach(function (p) {
      var pubAtiva = String(p.state || '').toUpperCase() === 'PUBLISHED';
      var card = document.createElement('div');
      card.className = 'turma-hist-item gclass-item';
      card.innerHTML =
        '<div>' +
          '<div style="display:flex;align-items:center;gap:0.35rem;flex-wrap:wrap;">' +
            '<span class="badge badge-primary">' + escHtml(p.tipo || 'ITEM') + '</span>' +
            '<span class="badge badge-muted">' + escHtml(p.modulo || '') + '</span>' +
            '<span class="badge ' + (pubAtiva ? 'badge-green' : 'badge-amber') + '">' + escHtml(p.state || 'DRAFT') + '</span>' +
            '<strong>' + escHtml(p.turmaNome || '') + '</strong>' +
          '</div>' +
          '<div style="font-size:0.9rem;font-weight:600;margin-top:0.2rem;">' + escHtml(p.titulo || '(sem título)') + '</div>' +
          '<div class="text-muted" style="font-size:0.75rem;margin-top:0.1rem;">' +
            (p.tipo === 'TAREFA'
              ? ('Prazo: <strong>' + escHtml(fmtDataBr(p.dueDateIso)) + (p.dueTime ? (' às ' + escHtml(p.dueTime) + ' BRT') : '') + '</strong>' + (p.maxPoints !== '' ? (' • ' + escHtml(p.maxPoints) + ' pts') : ''))
              : ('Atualizado em ' + escHtml(p.atualizadoEm || ''))) +
          '</div>' +
        '</div>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-outline btn-sm" data-acao="editar">Editar</button>' +
          (p.alternateLink ? ('<a class="btn btn-outline btn-sm" href="' + escHtml(p.alternateLink) + '" target="_blank" rel="noopener noreferrer">Abrir</a>') : '') +
          '<button type="button" class="btn btn-outline btn-sm" data-acao="excluir" style="color:var(--red);border-color:var(--red-border);">Excluir</button>' +
        '</div>';

      card.querySelector('[data-acao="editar"]').addEventListener('click', function () { abrirEdicao(p); });
      card.querySelector('[data-acao="excluir"]').addEventListener('click', function (ev) {
        var b = ev.currentTarget;
        var msg = 'Remover "' + p.titulo + '" da turma ' + p.turmaNome + ' no Google Classroom?';
        var confirmarFn = (window.CFIS && window.CFIS.confirmar)
          ? window.CFIS.confirmar(msg, { titulo: 'Remover publicação', confirmarTexto: 'Remover', perigoso: true })
          : Promise.resolve(window.confirm(msg));
        confirmarFn.then(function (ok) {
          if (!ok) return;
          b.disabled = true;
          chamarApi({ acao: 'excluir_publicacao', pubId: String(p.pubId) })
            .then(function (r) {
              if (!r.ok) throw new Error(r.erro || 'Erro ao excluir.');
              avisar('Publicação removida.');
              return carregarEstado();
            })
            .catch(function (e) { avisar('Erro: ' + e.message); b.disabled = false; });
        });
      });

      cont.appendChild(card);
    });
  }

  var publicacaoEditando = null;

  function abrirEdicao(pub) {
    publicacaoEditando = pub;
    document.getElementById('gc-edit-titulo').textContent = 'Editar • ' + (pub.turmaNome || '');
    document.getElementById('gc-edit-meta').textContent = pub.tipo + ' • ID de lote: ' + pub.cfisTaskId;
    document.getElementById('gc-edit-escopo').value = 'individual';
    document.getElementById('gc-edit-inp-titulo').value = pub.titulo || '';
    document.getElementById('gc-edit-wrap-titulo').style.display = pub.tipo === 'AVISO' ? 'none' : 'flex';
    document.getElementById('gc-edit-wrap-prazo').style.display = pub.tipo === 'TAREFA' ? 'grid' : 'none';
    document.getElementById('gc-edit-data').value = pub.dueDateIso || '';
    document.getElementById('gc-edit-hora').value = pub.dueTime || '23:59';
    document.getElementById('gc-edit-estado').value = '';
    document.getElementById('gc-edit-erro').style.display = 'none';
    document.getElementById('modal-gclass-edit-fundo').classList.add('aberto');
  }

  function onSalvarEdicao(ev) {
    ev.preventDefault();
    if (!publicacaoEditando) return;
    var erro = document.getElementById('gc-edit-erro');
    var btn = document.getElementById('gc-btn-salvar-edit');
    erro.style.display = 'none';

    var payload = {
      acao: 'editar_publicacao',
      escopo: document.getElementById('gc-edit-escopo').value,
      pubId: String(publicacaoEditando.pubId),
      cfisTaskId: String(publicacaoEditando.cfisTaskId)
    };
    if (publicacaoEditando.tipo !== 'AVISO') {
      var nt = document.getElementById('gc-edit-inp-titulo').value.trim();
      if (nt) payload.titulo = nt;
    }
    if (publicacaoEditando.tipo === 'TAREFA') {
      payload.dueDate = document.getElementById('gc-edit-data').value || '';
      payload.dueTime = document.getElementById('gc-edit-hora').value || '23:59';
    }
    var novoEst = document.getElementById('gc-edit-estado').value;
    if (novoEst) payload.state = novoEst;

    btn.disabled = true;
    btn.textContent = 'Salvando...';

    chamarApi(payload)
      .then(function (r) {
        if (!r || !r.ok) throw new Error((r && r.erro) || 'Falha ao atualizar.');
        document.getElementById('modal-gclass-edit-fundo').classList.remove('aberto');
        avisar('Atualizado em ' + (r.atualizados ? r.atualizados.length : 1) + ' publicação(ões)!');
        return carregarEstado();
      })
      .catch(function (err) {
        erro.textContent = err.message;
        erro.style.display = 'block';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Salvar alterações no Classroom';
      });
  }

  /* =======================================================================
     API PÚBLICA
     ======================================================================= */
  function abrirModal() {
    garantirModais();
    document.getElementById('modal-gclass-fundo').classList.add('aberto');

    if (!getWebAppUrl()) {
      renderizarTelaSemUrl();
      return;
    }
    if (!temCredencialLocal()) {
      renderizarTelaLogin('');
      return;
    }
    carregarEstado();
  }

  window.CFIS_CLASSROOM = {
    abrirModal: abrirModal,
    fecharModais: fecharModais
  };
})();
