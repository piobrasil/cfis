/* =========================================================================
   CFIS — Central de Física • Eleição de Representante de Sala
   Fluxo: lista com mínimo 2 candidatos (+ adicionar linhas) → cria eleição
   no Google Apps Script → gera QR-Code & Link (votar.html?eleicao=...) →
   botão "Revelar Resultados" com barras horizontais e destaque do vencedor.
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modal = null;
  var candidatos = ['', ''];
  var eleicaoAtiva = null;
  var BASE_PUBLICA = 'https://piobrasil.github.io/cfis/';

  function getWebAppUrl() {
    return String((window.CFIS_CONFIG && window.CFIS_CONFIG.formsWebAppUrl) || '').trim();
  }

  function avisar(msg) {
    if (window.CFIS && typeof window.CFIS.mostrarAviso === 'function') {
      window.CFIS.mostrarAviso(msg);
    }
  }

  function montarUrlVotacao(eleicaoId) {
    var base = BASE_PUBLICA;
    if (window.location && /^https?:/i.test(window.location.origin) && window.location.hostname.indexOf('github.io') >= 0) {
      base = window.location.origin + window.location.pathname.replace(/[^/]*$/, '');
    }
    return base + 'votar.html?eleicao=' + encodeURIComponent(eleicaoId);
  }

  function tentarEncurtar(urlLonga, cb) {
    var apis = [
      'https://is.gd/create.php?format=simple&url=' + encodeURIComponent(urlLonga),
      'https://da.gd/s?url=' + encodeURIComponent(urlLonga)
    ];
    function tentar(i) {
      if (i >= apis.length) { cb(null); return; }
      fetch(apis[i])
        .then(function (r) { return r.ok ? r.text() : ''; })
        .then(function (t) {
          var limpo = String(t || '').trim();
          if (/^https?:\/\//i.test(limpo) && limpo.length < urlLonga.length) cb(limpo);
          else tentar(i + 1);
        })
        .catch(function () { tentar(i + 1); });
    }
    tentar(0);
  }

  function garantirModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'modal-eleicao-fundo';
    modal.className = 'bancada-poslab-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.style.display = 'none';
    modal.innerHTML =
      '<div class="bancada-poslab-caixa" style="max-width:760px;">' +
        '<div class="bpm-topo">' +
          '<div class="bpm-topo-info">' +
            '<span class="kicker" style="margin:0;">Representante de Sala</span>' +
            '<strong>Eleição Rápida com QR-Code (voto único por dispositivo)</strong>' +
          '</div>' +
          '<button type="button" class="btn-fechar" data-el-close aria-label="Fechar">✕</button>' +
        '</div>' +
        '<div class="bpm-corpo" data-el-corpo></div>' +
        '<div class="bpm-rodape" data-el-rodape></div>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal || ev.target.closest('[data-el-close]')) {
        fechar();
      } else if (ev.target.closest('[data-el-add]')) {
        sincronizarInputs();
        candidatos.push('');
        renderCadastro();
      } else if (ev.target.closest('[data-el-rm]')) {
        sincronizarInputs();
        var idx = parseInt(ev.target.closest('[data-el-rm]').getAttribute('data-el-rm'), 10);
        if (candidatos.length > 2) {
          candidatos.splice(idx, 1);
          renderCadastro();
        }
      } else if (ev.target.closest('[data-el-gerar]')) {
        criarEleicao();
      } else if (ev.target.closest('[data-el-copiar]')) {
        if (!eleicaoAtiva) return;
        var link = eleicaoAtiva.shortUrl || eleicaoAtiva.url;
        if (window.CFIS && window.CFIS.copiarTexto) window.CFIS.copiarTexto(link, 'Link de votação copiado!');
      } else if (ev.target.closest('[data-el-resultados]')) {
        var btnRes = ev.target.closest('[data-el-resultados]');
        carregarResultados(btnRes.getAttribute('data-el-email') === '1');
      } else if (ev.target.closest('[data-el-voltar-qr]')) {
        if (eleicaoAtiva) renderQR();
      } else if (ev.target.closest('[data-el-nova]')) {
        candidatos = ['', ''];
        eleicaoAtiva = null;
        renderCadastro();
      } else if (ev.target.closest('[data-el-excluir]')) {
        excluirEleicao();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modal && modal.style.display === 'flex') fechar();
    });
    return modal;
  }

  function sincronizarInputs() {
    if (!modal) return;
    modal.querySelectorAll('[data-el-cand]').forEach(function (inp) {
      var i = parseInt(inp.getAttribute('data-el-cand'), 10);
      if (i >= 0 && i < candidatos.length) candidatos[i] = inp.value;
    });
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderCadastro(erroMsg) {
    var m = garantirModal();
    var corpo = m.querySelector('[data-el-corpo]');
    var rodape = m.querySelector('[data-el-rodape]');

    var linhas = candidatos.map(function (nome, i) {
      return (
        '<div style="display:flex;gap:0.5rem;align-items:center;">' +
          '<span style="min-width:26px;font-weight:800;color:var(--primary);">' + (i + 1) + '.</span>' +
          '<input type="text" class="input-cfis" data-el-cand="' + i + '" placeholder="Nome do candidato ' + (i + 1) + '" value="' + esc(nome) + '" style="flex:1;" />' +
          (candidatos.length > 2
            ? '<button type="button" class="btn btn-outline btn-sm" data-el-rm="' + i + '" title="Remover candidato">×</button>'
            : '') +
        '</div>'
      );
    }).join('');

    corpo.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:0.7rem;">' +
        '<p class="text-sec" style="margin:0;">Informe os nomes dos candidatos (mínimo de 2). Ao gerar o QR-Code, cada aluno poderá votar uma única vez pelo celular.</p>' +
        linhas +
        '<div><button type="button" class="btn btn-outline btn-sm" data-el-add>+ Adicionar candidato</button></div>' +
        (erroMsg ? '<div class="callout" style="border-color:var(--red);background:var(--red-soft);color:var(--red);margin:0;">' + esc(erroMsg) + '</div>' : '') +
      '</div>';

    rodape.innerHTML =
      '<button type="button" class="btn btn-outline btn-sm" data-el-close>Cancelar</button>' +
      '<button type="button" class="btn btn-primary" data-el-gerar>Gerar QR-Code &amp; Link →</button>';
  }

  function criarEleicao() {
    sincronizarInputs();
    var validos = candidatos.map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
    if (validos.length < 2) {
      renderCadastro('Preencha pelo menos 2 nomes de candidatos.');
      return;
    }
    var urlGas = getWebAppUrl();
    if (!urlGas) {
      renderCadastro('URL do Google Apps Script não configurada em dados/config-cfis.js.');
      return;
    }

    var btn = modal.querySelector('[data-el-gerar]');
    if (btn) { btn.disabled = true; btn.textContent = 'Criando votação…'; }

    var reqUrl = urlGas + '?acao=eleicao_criar&candidatos=' + encodeURIComponent(validos.join('|'));
    fetch(reqUrl, { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok || !data.id) {
          renderCadastro((data && data.erro) || 'Não foi possível criar a eleição. Confirme se o Apps Script foi reimplantado com as rotas de eleição.');
          return;
        }
        eleicaoAtiva = {
          id: data.id,
          candidatos: data.candidatos || validos,
          url: montarUrlVotacao(data.id),
          shortUrl: null
        };
        renderQR();
        tentarEncurtar(eleicaoAtiva.url, function (curto) {
          if (curto && eleicaoAtiva && eleicaoAtiva.id === data.id) {
            eleicaoAtiva.shortUrl = curto;
            var linkEl = modal && modal.querySelector('[data-el-link]');
            if (linkEl) { linkEl.href = curto; linkEl.textContent = curto; }
          }
        });
      })
      .catch(function () {
        renderCadastro('Erro de conexão com o Google Apps Script. Verifique se o Web App foi atualizado e reimplantado.');
      });
  }

  function renderQR() {
    var m = garantirModal();
    var corpo = m.querySelector('[data-el-corpo]');
    var rodape = m.querySelector('[data-el-rodape]');
    var linkExib = eleicaoAtiva.shortUrl || eleicaoAtiva.url;

    corpo.innerHTML =
      '<div style="display:flex;flex-direction:column;align-items:center;gap:0.9rem;text-align:center;">' +
        '<strong style="color:var(--primary);font-size:1.18rem;">Aponte a câmera do celular para votar</strong>' +
        '<div style="background:#FFFFFF;padding:0.9rem;border:1.5px solid var(--primary-border);border-radius:14px;box-shadow:var(--shadow-sm);">' +
          '<canvas id="canvas-qr-eleicao" width="320" height="320"></canvas>' +
        '</div>' +
        '<a data-el-link href="' + esc(linkExib) + '" target="_blank" rel="noopener" style="font-size:1.05rem;font-weight:800;color:#2563EB;word-break:break-all;">' + esc(linkExib) + '</a>' +
        '<div class="btn-row" style="justify-content:center;">' +
          '<button type="button" class="btn btn-outline btn-sm" data-el-copiar>Copiar link</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-el-excluir style="color:var(--red);border-color:var(--red-border);">Excluir eleição</button>' +
        '</div>' +
        '<span class="text-muted" style="font-size:0.86rem;">Candidatos: ' + eleicaoAtiva.candidatos.map(esc).join(' • ') + '</span>' +
      '</div>';

    rodape.innerHTML =
      '<button type="button" class="btn btn-outline btn-sm" data-el-close>Fechar</button>' +
      '<button type="button" class="btn btn-amber" data-el-resultados data-el-email="1">Revelar Resultados →</button>';

    var canvas = document.getElementById('canvas-qr-eleicao');
    if (window.CFIS_QR && canvas) {
      try {
        window.CFIS_QR.renderCanvas(canvas, eleicaoAtiva.url, 300);
      } catch (e) {
        avisar('Erro ao gerar QR-Code: ' + e.message);
      }
    }
  }

  function excluirEleicao() {
    if (!eleicaoAtiva) return;
    if (!window.confirm('Excluir esta eleição para iniciar uma nova?')) return;
    var idParaExcluir = eleicaoAtiva.id;
    var urlGas = getWebAppUrl();
    eleicaoAtiva = null;
    candidatos = ['', ''];
    renderCadastro();
    if (urlGas && idParaExcluir) {
      fetch(urlGas + '?acao=eleicao_excluir&id=' + encodeURIComponent(idParaExcluir), { method: 'GET' })
        .catch(function () {});
    }
    avisar('Eleição excluída. Pronto para iniciar uma nova!');
  }

  function carregarResultados(enviarEmail) {
    if (!eleicaoAtiva) return;
    var btn = modal && modal.querySelector('[data-el-resultados]');
    if (btn) { btn.disabled = true; btn.textContent = 'Apurando…'; }

    var urlGas = getWebAppUrl();
    var reqUrl = urlGas + '?acao=eleicao_resultados&id=' + encodeURIComponent(eleicaoAtiva.id) + (enviarEmail ? '&enviarEmail=1' : '');
    fetch(reqUrl, { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok) {
          avisar((data && data.erro) || 'Erro ao buscar resultados.');
          if (btn) { btn.disabled = false; btn.textContent = 'Revelar Resultados →'; }
          return;
        }
        if (data.emailEnviadoAgora) {
          avisar('Resultado Salvo!');
        }
        renderResultados(data.candidatos || [], data.votos || [], data.total || 0);
      })
      .catch(function () {
        avisar('Erro de conexão ao apurar resultados.');
        if (btn) { btn.disabled = false; btn.textContent = 'Revelar Resultados →'; }
      });
  }

  function renderResultados(lista, votos, total) {
    var m = garantirModal();
    var corpo = m.querySelector('[data-el-corpo]');
    var rodape = m.querySelector('[data-el-rodape]');
    var maxV = Math.max.apply(null, [0].concat(votos));

    var itens = lista.map(function (nome, i) {
      return { nome: nome, v: votos[i] || 0 };
    }).sort(function (a, b) { return b.v - a.v; });

    var barras = itens.map(function (it) {
      var pct = total > 0 ? Math.round((it.v / total) * 100) : 0;
      var vencedor = total > 0 && it.v === maxV && maxV > 0;
      return (
        '<div style="position:relative;border:1.5px solid ' + (vencedor ? 'var(--green)' : 'var(--border-strong)') + ';border-radius:10px;background:' + (vencedor ? 'var(--green-soft)' : '#FFFFFF') + ';overflow:hidden;">' +
          '<div style="position:absolute;inset:0 auto 0 0;width:' + pct + '%;background:' + (vencedor ? 'rgba(21,128,61,0.22)' : 'rgba(217,119,6,0.24)') + ';transition:width 0.35s ease;"></div>' +
          '<div style="position:relative;z-index:1;display:flex;justify-content:space-between;align-items:center;padding:0.75rem 1rem;gap:0.75rem;">' +
            '<strong style="font-size:1.12rem;color:' + (vencedor ? '#14532D' : 'var(--text-main)') + ';">' + esc(it.nome) + (vencedor ? ' ★' : '') + '</strong>' +
            '<span class="mono" style="font-size:1.05rem;font-weight:800;color:var(--text-main);">' + it.v + ' (' + pct + '%)</span>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    corpo.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:0.85rem;">' +
        '<div style="display:flex;justify-content:space-between;align-items:baseline;flex-wrap:wrap;gap:0.5rem;">' +
          '<h3 style="margin:0;color:var(--primary);font-size:1.3rem;">Resultado da Eleição</h3>' +
          '<span class="badge badge-primary" style="font-size:0.95rem;">Total: ' + total + ' voto' + (total === 1 ? '' : 's') + '</span>' +
        '</div>' +
        barras +
      '</div>';

    rodape.innerHTML =
      '<div style="display:flex;gap:0.5rem;align-items:center;">' +
        '<button type="button" class="btn btn-outline btn-sm" data-el-voltar-qr>← Ver QR-Code</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-el-excluir style="color:var(--red);border-color:var(--red-border);">Excluir eleição</button>' +
      '</div>' +
      '<button type="button" class="btn btn-primary" data-el-resultados>↻ Atualizar</button>';
  }

  function abrir() {
    var m = garantirModal();
    if (eleicaoAtiva) renderQR();
    else renderCadastro();
    m.style.display = 'flex';
  }

  function fechar() {
    if (modal) modal.style.display = 'none';
  }

  document.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-abrir-eleicao]')) {
      if (window.CFIS && typeof window.CFIS.autenticarProfessor === 'function') {
        window.CFIS.autenticarProfessor(abrir, 'Eleger Representante de Sala');
      } else {
        abrir();
      }
    }
  });

  window.CFIS_ELEICAO = { abrir: abrir, fechar: fechar };
})();
