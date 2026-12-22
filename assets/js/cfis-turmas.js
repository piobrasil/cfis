/* =========================================================================
   CFIS — Automação "Nova Turma" (Google Forms + QR Code + Resultados ao Vivo)
   100% JS Puro • Persistência em localStorage • Modo Demonstração Local
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_TURMAS = 'cfis_turmas_criadas_v1';
  var timerAutoRefresh = null;
  var turmaAtivaResultados = null;
  var tickDemo = 0;

  var CORES_GRAF = ['#00526B', '#D97706', '#15803D', '#0284C7', '#7C3AED', '#B91C1C', '#475569'];

  function lerTurmas() {
    try {
      var raw = window.localStorage.getItem(CHAVE_TURMAS);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function salvarTurmas(lista) {
    try {
      window.localStorage.setItem(CHAVE_TURMAS, JSON.stringify(lista.slice(0, 20)));
    } catch (e) {}
  }

  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.formsWebAppUrl || '').trim();
  }

  function gerarDadosDemo(turma) {
    tickDemo++;
    var base = 24 + tickDemo * 2;
    return {
      ok: true,
      modoDemo: true,
      formId: turma.formId,
      totalRespostas: base,
      atualizadoEm: new Date().toLocaleTimeString('pt-BR'),
      perguntas: [
        {
          titulo: 'Qual engenharia você cursa?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Eng. Civil', count: Math.round(base * 0.28) },
            { label: 'Eng. Mecânica', count: Math.round(base * 0.24) },
            { label: 'Eng. Elétrica', count: Math.round(base * 0.20) },
            { label: 'Eng. Produção', count: Math.round(base * 0.16) },
            { label: 'Eng. Química / Outras', count: Math.max(1, base - Math.round(base * 0.88)) }
          ]
        },
        {
          titulo: 'Como você avalia sua base em Física do Ensino Médio?',
          tipo: 'barra',
          opcoes: [
            { label: '1 — Muito fraca', count: 3 },
            { label: '2 — Fraca', count: 6 },
            { label: '3 — Regular', count: Math.max(4, Math.round(base * 0.35)) },
            { label: '4 — Boa', count: Math.max(3, Math.round(base * 0.25)) },
            { label: '5 — Excelente', count: 2 + (tickDemo % 3) }
          ]
        },
        {
          titulo: 'Você já trabalha ou estagia na área técnica?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Sim, tempo integral', count: Math.round(base * 0.42) },
            { label: 'Sim, estágio / meio período', count: Math.round(base * 0.25) },
            { label: 'Ainda não', count: Math.max(1, base - Math.round(base * 0.67)) }
          ]
        },
        {
          titulo: 'O que mais motiva você em Física Aplicada?',
          tipo: 'barra',
          opcoes: [
            { label: 'Experimentos e laboratório', count: Math.round(base * 0.45) },
            { label: 'Simulações interativas', count: Math.round(base * 0.30) },
            { label: 'Aplicações reais de engenharia', count: Math.round(base * 0.60) },
            { label: 'Desafios em grupo (TBL)', count: Math.round(base * 0.28) }
          ]
        }
      ]
    };
  }

  function garantirModais() {
    if (document.getElementById('modal-turma-fundo')) return;

    var cfg = window.CFIS_CONFIG || {};
    var semPadrao = cfg.semestrePadrao || '2027/1';

    var fundo = document.createElement('div');
    fundo.id = 'modal-turma-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-turma-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-turma-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker">Automação Google Forms</span>' +
            '<h3 class="card-title" id="modal-turma-titulo">+ Nova Turma</h3>' +
          '</div>' +
          '<button id="btn-fechar-turma" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +

        '<div id="turma-aviso-modo" class="callout callout-amber" style="display:none;font-size:0.8rem;">' +
          '<strong>Modo Demonstração Local ativo:</strong> configure <code>formsWebAppUrl</code> em <code>dados/config-cfis.js</code> para duplicar formulários reais no Google Drive.' +
        '</div>' +

        '<form id="form-nova-turma" style="display:flex;flex-direction:column;gap:0.7rem;">' +
          '<div class="field-grid">' +
            '<div class="field-group">' +
              '<label for="turma-nome">Turma</label>' +
              '<input id="turma-nome" class="input-cfis" type="text" placeholder="ex: 1C" value="1C" required />' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="turma-ano">Ano / Semestre</label>' +
              '<input id="turma-ano" class="input-cfis" type="text" placeholder="ex: 2027/1" value="' + semPadrao + '" required />' +
            '</div>' +
          '</div>' +
          '<div class="field-grid">' +
            '<div class="field-group">' +
              '<label for="turma-campus">Campus</label>' +
              '<input id="turma-campus" class="input-cfis" type="text" placeholder="ex: SBO" value="SBO" required />' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="turma-tipo">Tipo de Formulário</label>' +
              '<select id="turma-tipo" class="select-cfis">' +
                '<option value="Raio-X da Turma">Raio-X da Turma</option>' +
                '<option value="Diagnóstica Inicial">Diagnóstica Inicial</option>' +
                '<option value="Feedback de Aula">Feedback de Aula</option>' +
                '<option value="Autoavaliação Bimestral">Autoavaliação Bimestral</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div id="turma-erro" class="modal-erro" role="alert"></div>' +
          '<button id="btn-gerar-turma" type="submit" class="btn btn-primary" style="width:100%;">Gerar Formulário &amp; QR Code</button>' +
        '</form>' +

        '<div id="turma-qr-resultado" style="display:none;flex-direction:column;gap:0.75rem;">' +
          '<div class="qr-panel">' +
            '<div style="text-align:center;">' +
              '<span class="badge badge-primary" id="qr-turma-badge">CFIS • Turma</span>' +
              '<div class="text-sec" style="font-size:0.8rem;margin-top:0.25rem;" id="qr-turma-sub">Escaneie para responder</div>' +
            '</div>' +
            '<div class="qr-canvas-box"><canvas id="canvas-qr-turma" width="240" height="240"></canvas></div>' +
            '<div class="qr-link-box" id="qr-link-texto"></div>' +
            '<div class="btn-row" style="justify-content:center;width:100%;">' +
              '<button id="btn-copiar-qr-link" type="button" class="btn btn-outline btn-sm">Copiar Link</button>' +
              '<a id="btn-abrir-qr-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Abrir Forms</a>' +
            '</div>' +
          '</div>' +
          '<button id="btn-ver-resultados-live" type="button" class="btn btn-amber" style="width:100%;">Apresentar Resultados em Tempo Real</button>' +
        '</div>' +

        '<div id="turmas-historico-wrap" style="display:none;flex-direction:column;gap:0.45rem;border-top:1px solid var(--border);padding-top:0.75rem;">' +
          '<span class="gaveta-secao" style="margin:0;">Turmas Recentes (salvas neste navegador)</span>' +
          '<div id="turmas-historico-lista" style="display:flex;flex-direction:column;gap:0.4rem;"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    // Modal de Resultados ao Vivo
    var resFundo = document.createElement('div');
    resFundo.id = 'modal-live-fundo';
    resFundo.className = 'modal-fundo';
    resFundo.innerHTML =
      '<div id="modal-live-caixa" class="modal-caixa modal-largo" role="dialog" aria-modal="true">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker kicker-amber" id="live-kicker">Resultados em Tempo Real</span>' +
            '<h3 class="card-title" id="live-titulo">Painel da Turma</h3>' +
            '<div class="text-muted mono" id="live-meta" style="font-size:0.78rem;">Aguardando dados...</div>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button id="btn-live-atualizar" type="button" class="btn btn-primary btn-sm">Atualizar agora</button>' +
            '<button id="btn-live-pausar" type="button" class="btn btn-outline btn-sm">Pausar (10s)</button>' +
            '<button id="btn-fechar-live" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
        '</div>' +
        '<div id="live-graficos-grid" class="grid-2"></div>' +
      '</div>';

    document.body.appendChild(resFundo);

    // Eventos
    fundo.addEventListener('click', fecharModais);
    document.getElementById('modal-turma-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-turma').addEventListener('click', fecharModais);
    document.getElementById('form-nova-turma').addEventListener('submit', onSubmitNovaTurma);
    document.getElementById('btn-copiar-qr-link').addEventListener('click', function () {
      var link = document.getElementById('qr-link-texto').textContent || '';
      if (link && window.CFIS) window.CFIS.copiarTexto(link, 'Link do formulário copiado.');
    });
    document.getElementById('btn-ver-resultados-live').addEventListener('click', function () {
      if (turmaAtivaResultados) abrirResultadosAoVivo(turmaAtivaResultados);
    });

    resFundo.addEventListener('click', fecharResultadosAoVivo);
    document.getElementById('modal-live-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-live').addEventListener('click', fecharResultadosAoVivo);
    document.getElementById('btn-live-atualizar').addEventListener('click', function () {
      if (turmaAtivaResultados) carregarResultadosAoVivo(turmaAtivaResultados);
    });
    document.getElementById('btn-live-pausar').addEventListener('click', alternarAutoRefresh);
  }

  function renderizarHistorico() {
    var lista = lerTurmas();
    var wrap = document.getElementById('turmas-historico-wrap');
    var cont = document.getElementById('turmas-historico-lista');
    if (!wrap || !cont) return;

    if (!lista.length) {
      wrap.style.display = 'none';
      return;
    }

    wrap.style.display = 'flex';
    cont.innerHTML = '';
    lista.slice(0, 5).forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'turma-hist-item';
      row.innerHTML =
        '<div>' +
          '<strong>' + t.titulo + '</strong>' +
          '<div class="text-muted" style="font-size:0.72rem;">' + (t.modoDemo ? 'Demo local • ' : '') + (t.criadaEm || '') + '</div>' +
        '</div>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-outline btn-sm" data-acao="qr">QR</button>' +
          '<button type="button" class="btn btn-amber btn-sm" data-acao="live">Resultados</button>' +
        '</div>';
      row.querySelector('[data-acao="qr"]').addEventListener('click', function () { mostrarQR(t); });
      row.querySelector('[data-acao="live"]').addEventListener('click', function () { abrirResultadosAoVivo(t); });
      cont.appendChild(row);
    });
  }

  function mostrarQR(turma) {
    turmaAtivaResultados = turma;
    var box = document.getElementById('turma-qr-resultado');
    if (!box) return;
    box.style.display = 'flex';
    document.getElementById('qr-turma-badge').textContent = turma.titulo;
    document.getElementById('qr-turma-sub').textContent = turma.modoDemo
      ? 'QR Code de demonstração — pronto para testar leitura'
      : 'Escaneie com a câmera do celular para responder';
    document.getElementById('qr-link-texto').textContent = turma.responderUrl;
    var a = document.getElementById('btn-abrir-qr-link');
    a.href = turma.responderUrl;

    var canvas = document.getElementById('canvas-qr-turma');
    if (window.CFIS_QR && canvas) {
      try {
        window.CFIS_QR.renderCanvas(canvas, turma.responderUrl, 250);
      } catch (e) {
        if (window.CFIS) window.CFIS.mostrarAviso('Erro ao renderizar QR Code: ' + e.message);
      }
    }
  }

  function onSubmitNovaTurma(ev) {
    ev.preventDefault();
    var turma = document.getElementById('turma-nome').value.trim();
    var ano = document.getElementById('turma-ano').value.trim();
    var campus = document.getElementById('turma-campus').value.trim();
    var tipo = document.getElementById('turma-tipo').value;
    var erro = document.getElementById('turma-erro');
    var btn = document.getElementById('btn-gerar-turma');

    if (!turma || !ano || !campus) {
      erro.textContent = 'Preencha Turma, Ano/Semestre e Campus.';
      erro.style.display = 'block';
      return;
    }
    erro.style.display = 'none';

    var titulo = 'CFIS • ' + tipo + ' • ' + turma + ' • ' + ano + ' • ' + campus;
    var urlApp = getWebAppUrl();

    if (!urlApp) {
      var slug = (turma + '-' + ano + '-' + campus).toLowerCase().replace(/[^a-z0-9]+/g, '-');
      var novaDemo = {
        formId: 'demo-' + slug + '-' + Date.now().toString(36),
        titulo: titulo,
        turma: turma,
        ano: ano,
        campus: campus,
        tipo: tipo,
        responderUrl: 'https://forms.gle/demo-cfis-' + slug,
        editUrl: '',
        modoDemo: true,
        criadaEm: new Date().toLocaleDateString('pt-BR')
      };
      var listaD = lerTurmas();
      listaD.unshift(novaDemo);
      salvarTurmas(listaD);
      mostrarQR(novaDemo);
      renderizarHistorico();
      if (window.CFIS) window.CFIS.mostrarAviso('Formulário de demonstração gerado!');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Criando formulário...';

    fetch(urlApp, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ turma: turma, ano: ano, campus: campus, tipo: tipo })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok || !resp.responderUrl) {
          throw new Error((resp && resp.erro) || 'Resposta inválida do Web App.');
        }
        var nova = {
          formId: resp.formId,
          titulo: resp.title || titulo,
          turma: turma,
          ano: ano,
          campus: campus,
          tipo: tipo,
          responderUrl: resp.responderUrl,
          editUrl: resp.editUrl || '',
          modoDemo: false,
          criadaEm: new Date().toLocaleDateString('pt-BR')
        };
        var lista = lerTurmas();
        lista.unshift(nova);
        salvarTurmas(lista);
        mostrarQR(nova);
        renderizarHistorico();
        if (window.CFIS) window.CFIS.mostrarAviso('Formulário criado com sucesso!');
      })
      .catch(function (err) {
        erro.textContent = 'Não foi possível criar no Web App: ' + err.message;
        erro.style.display = 'block';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Gerar Formulário & QR Code';
      });
  }

  /* =======================================================================
     RESULTADOS EM TEMPO REAL (BARRAS HORIZONTAIS & PIZZA EM CANVAS HiDPI)
     ======================================================================= */
  function abrirResultadosAoVivo(turma) {
    garantirModais();
    turmaAtivaResultados = turma;
    document.getElementById('live-titulo').textContent = turma.titulo;
    document.getElementById('live-kicker').textContent = turma.modoDemo
      ? 'Resultados em Tempo Real • Demonstração Local'
      : 'Resultados em Tempo Real • Google Forms';
    document.getElementById('modal-live-fundo').classList.add('aberto');

    iniciarAutoRefresh();
    carregarResultadosAoVivo(turma);
  }

  function fecharResultadosAoVivo() {
    pararAutoRefresh();
    var f = document.getElementById('modal-live-fundo');
    if (f) f.classList.remove('aberto');
  }

  function iniciarAutoRefresh() {
    pararAutoRefresh();
    var btn = document.getElementById('btn-live-pausar');
    if (btn) btn.textContent = 'Pausar (10s)';
    timerAutoRefresh = setInterval(function () {
      if (turmaAtivaResultados) carregarResultadosAoVivo(turmaAtivaResultados);
    }, 10000);
  }

  function pararAutoRefresh() {
    if (timerAutoRefresh) {
      clearInterval(timerAutoRefresh);
      timerAutoRefresh = null;
    }
    var btn = document.getElementById('btn-live-pausar');
    if (btn) btn.textContent = 'Retomar (10s)';
  }

  function alternarAutoRefresh() {
    if (timerAutoRefresh) pararAutoRefresh();
    else iniciarAutoRefresh();
  }

  function carregarResultadosAoVivo(turma) {
    var meta = document.getElementById('live-meta');
    var urlApp = getWebAppUrl();

    if (turma.modoDemo || !urlApp) {
      var dadosDemo = gerarDadosDemo(turma);
      renderizarPainelGraficos(dadosDemo);
      if (meta) meta.textContent = dadosDemo.totalRespostas + ' respostas simuladas • Atualizado às ' + dadosDemo.atualizadoEm;
      return;
    }

    if (meta) meta.textContent = 'Consultando respostas no Google Forms...';
    var sep = urlApp.indexOf('?') === -1 ? '?' : '&';
    fetch(urlApp + sep + 'formId=' + encodeURIComponent(turma.formId) + '&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha ao ler respostas.');
        renderizarPainelGraficos(resp);
        if (meta) meta.textContent = (resp.totalRespostas || 0) + ' respostas • Atualizado às ' + new Date().toLocaleTimeString('pt-BR');
      })
      .catch(function (err) {
        if (meta) meta.textContent = 'Erro ao atualizar: ' + err.message;
      });
  }

  function renderizarPainelGraficos(dados) {
    var grid = document.getElementById('live-graficos-grid');
    if (!grid) return;
    grid.innerHTML = '';

    (dados.perguntas || []).forEach(function (p, idx) {
      var card = document.createElement('div');
      card.className = 'card';
      card.style.padding = '1rem';
      var titulo = document.createElement('h4');
      titulo.className = 'card-title';
      titulo.style.fontSize = '0.94rem';
      titulo.textContent = (idx + 1) + '. ' + p.titulo;
      card.appendChild(titulo);

      var canvas = document.createElement('canvas');
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      canvas.style.display = 'block';
      card.appendChild(canvas);
      grid.appendChild(card);

      var w = 420;
      var h = 230;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      var ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      var opcoes = (p.opcoes || []).slice();
      if (!opcoes.length) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Ainda sem respostas para esta pergunta.', w / 2, h / 2);
      } else if (p.tipo === 'pizza') {
        desenharPizza(ctx, w, h, opcoes);
      } else {
        desenharBarras(ctx, w, h, opcoes);
      }

      if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
        window.CFIS.desenharMarcaDagua(ctx, w, h);
      }
    });
  }

  function desenharPizza(ctx, w, h, opcoes) {
    var total = opcoes.reduce(function (s, o) { return s + (o.count || 0); }, 0) || 1;
    var cx = 96;
    var cy = 104;
    var r = 72;
    var ang = -Math.PI / 2;

    opcoes.forEach(function (o, i) {
      var frac = (o.count || 0) / total;
      var sweep = frac * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, ang, ang + sweep);
      ctx.closePath();
      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ang += sweep;
    });

    // Rosca interna sutil
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.font = '800 14px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(total), cx, cy);

    // Legenda à direita
    var lx = 188;
    var ly = 42;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    opcoes.slice(0, 6).forEach(function (o, i) {
      var pct = Math.round(((o.count || 0) / total) * 100);
      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fillRect(lx, ly - 5, 11, 11);
      ctx.fillStyle = '#1E293B';
      ctx.font = '600 11.5px -apple-system, sans-serif';
      var lbl = String(o.label).slice(0, 22);
      ctx.fillText(lbl, lx + 16, ly);
      ctx.fillStyle = '#475569';
      ctx.font = '700 10.5px ui-monospace, monospace';
      ctx.fillText(o.count + ' (' + pct + '%)', lx + 16, ly + 13);
      ly += 30;
    });
  }

  function desenharBarras(ctx, w, h, opcoes) {
    var maxVal = Math.max.apply(null, opcoes.map(function (o) { return o.count || 0; })) || 1;
    var padL = 155;
    var padR = 48;
    var padT = 18;
    var barArea = w - padL - padR;
    var step = Math.min(34, (h - padT - 26) / opcoes.length);
    var barH = Math.max(12, step * 0.62);

    opcoes.slice(0, 6).forEach(function (o, i) {
      var y = padT + i * step + (step - barH) / 2;
      var bw = Math.max(4, ((o.count || 0) / maxVal) * barArea);

      ctx.fillStyle = '#1E293B';
      ctx.font = '600 11px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(o.label).slice(0, 24), padL - 8, y + barH / 2);

      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(padL, y, barArea, barH);

      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fillRect(padL, y, bw, barH);

      ctx.fillStyle = '#1E293B';
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(String(o.count || 0), padL + bw + 6, y + barH / 2);
    });
  }

  function abrirModal() {
    garantirModais();
    var aviso = document.getElementById('turma-aviso-modo');
    if (aviso) aviso.style.display = getWebAppUrl() ? 'none' : 'block';
    document.getElementById('turma-erro').style.display = 'none';
    renderizarHistorico();
    document.getElementById('modal-turma-fundo').classList.add('aberto');
    setTimeout(function () {
      var inp = document.getElementById('turma-nome');
      if (inp) inp.focus();
    }, 60);
  }

  function fecharModais() {
    var f = document.getElementById('modal-turma-fundo');
    if (f) f.classList.remove('aberto');
    fecharResultadosAoVivo();
  }

  window.CFIS_TURMAS = {
    abrirModal: abrirModal,
    fecharModais: fecharModais,
    abrirResultadosAoVivo: abrirResultadosAoVivo
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-abrir-nova-turma]') : null;
      if (btn) {
        ev.preventDefault();
        abrirModal();
      }
    });
  });
})();
