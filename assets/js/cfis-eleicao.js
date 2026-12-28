/* =========================================================================
   CFIS — Central de Física • Eleição & Votação Rápida com QR-Code
   Suporta 3 modos no mesmo backend (scripts/cfis-forms-gas.gs):
   1) Eleger Representante de Sala (data-abrir-eleicao)
   2) Votação Rápida coringa (data-abrir-votacao-rapida — barra superior e Forms)
   3) Votação de Questão A/B/C/D (CFIS_ELEICAO.abrirQuestao — importa votos)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var modal = null;
  var modoAtual = 'representante'; // 'representante' | 'rapida' | 'questao'
  var tituloInput = '';
  var candidatos = ['', ''];
  var eleicaoAtiva = null;
  var callbackResultados = null;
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
      var dataBase = (document.body && document.body.getAttribute('data-base')) || './';
      if (!dataBase.endsWith('/')) dataBase += '/';
      try {
        base = new URL(dataBase, window.location.href).href;
      } catch (e) {
        base = window.location.origin + window.location.pathname.replace(/\/modulos\/[^/]*$/, '/').replace(/[^/]*$/, '');
      }
    }
    return base + 'votar.html?eleicao=' + encodeURIComponent(eleicaoId);
  }

  var SUB_MAP = { '0':'₀','1':'₁','2':'₂','3':'₃','4':'₄','5':'₅','6':'₆','7':'₇','8':'₈','9':'₉','+':'₊','-':'₋','=':'₌','(':'₍',')':'₎','n':'ₙ','m':'ₘ','x':'ₓ','y':'ᵧ','a':'ₐ','e':'ₑ','i':'ᵢ','o':'ₒ','r':'ᵣ','s':'ₛ','t':'ₜ','c':'꜀' };
  var SUP_MAP = { '0':'⁰','1':'¹','2':'²','3':'³','4':'⁴','5':'⁵','6':'⁶','7':'⁷','8':'⁸','9':'⁹','+':'⁺','-':'⁻','=':'⁼','(':'⁽',')':'⁾','n':'ⁿ' };

  function mapChars(str, mapa) {
    var out = '';
    for (var i = 0; i < str.length; i++) {
      var ch = str.charAt(i);
      out += Object.prototype.hasOwnProperty.call(mapa, ch) ? mapa[ch] : ch;
    }
    return out;
  }

  function converterExpressaoLatex(expr) {
    var s = String(expr || '');
    s = s.replace(/\\text\{([^{}]*)\}/g, '$1')
         .replace(/\\mathrm\{([^{}]*)\}/g, '$1')
         .replace(/\\mathbf\{([^{}]*)\}/g, '$1');
    s = s.replace(/\{,\}/g, ',').replace(/\{\.\}/g, '.');
    s = s.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, function (_, a, b) {
      var limpoA = a.trim(), limpoB = b.trim();
      if (limpoA === '1' && limpoB === '2') return '½ ';
      var fa = /[\s+\-]/.test(limpoA) ? '(' + limpoA + ')' : limpoA;
      var fb = /[\s+\-]/.test(limpoB) ? '(' + limpoB + ')' : limpoB;
      return fa + '/' + fb;
    });
    s = s.replace(/\\sqrt\{([^{}]*)\}/g, function (_, inner) {
      var t = inner.trim();
      return t.length <= 2 ? '√' + t : '√(' + t + ')';
    });
    s = s.replace(/\\bar\{([^{}]*)\}/g, '$1̄');
    s = s.replace(/\\vec\{([^{}]*)\}/g, '$1⃗');
    s = s.replace(/\\max\b/g, 'max').replace(/\\min\b/g, 'min');
    s = s.replace(/\\sin\b/g, ' sen ').replace(/\\cos\b/g, ' cos ').replace(/\\tan\b/g, ' tan ');
    s = s.replace(/\\Delta\s*/g, 'Δ').replace(/\\theta\b/g, 'θ').replace(/\\omega\b/g, 'ω')
         .replace(/\\mu\b/g, 'μ').replace(/\\pi\b/g, 'π').replace(/\\alpha\b/g, 'α')
         .replace(/\\beta\b/g, 'β').replace(/\\gamma\b/g, 'γ').replace(/\\sigma\b/g, 'σ')
         .replace(/\\rho\b/g, 'ρ').replace(/\\lambda\b/g, 'λ');
    s = s.replace(/\^\\circ\b/g, '°').replace(/\\circ\b/g, '°');
    s = s.replace(/\\times\b/g, ' × ').replace(/\\div\b/g, ' ÷ ')
         .replace(/\\cdot\b/g, '·').replace(/\\pm\b/g, '±')
         .replace(/\\approx\b/g, '≈').replace(/\\neq\b/g, '≠')
         .replace(/\\ge\b/g, '≥').replace(/\\geq\b/g, '≥')
         .replace(/\\le\b/g, '≤').replace(/\\leq\b/g, '≤')
         .replace(/\\Rightarrow\b/g, '⇒').replace(/\\rightarrow\b/g, '→').replace(/\\to\b/g, '→')
         .replace(/\\propto\b/g, '∝').replace(/\\infty\b/g, '∞').replace(/\\degree\b/g, '°');
    s = s.replace(/\\[,;:!]/g, ' ').replace(/\\quad\b/g, ' ').replace(/\\qquad\b/g, ' ');
    s = s.replace(/\^\{([^{}]+)\}/g, function (_, e) {
      return /^[0-9+\-=()n]+$/.test(e) ? mapChars(e, SUP_MAP) : '^(' + e + ')';
    });
    s = s.replace(/\^([0-9n])/g, function (_, e) { return mapChars(e, SUP_MAP); });
    s = s.replace(/_\{([^{}]+)\}/g, function (_, e) {
      return /^[0-9]+$/.test(e) ? mapChars(e, SUB_MAP) : '_' + e;
    });
    s = s.replace(/_([0-9a-zA-Z])/g, function (_, e) {
      return Object.prototype.hasOwnProperty.call(SUB_MAP, e) ? SUB_MAP[e] : '_' + e;
    });
    s = s.replace(/\\%/g, '%').replace(/[{}]/g, '').replace(/\\/g, '');
    return s.replace(/\s+/g, ' ').replace(/\(\s+/g, '(').replace(/\s+\)/g, ')').trim();
  }

  function latexParaTextoLegivel(texto) {
    var s = String(texto || '');
    s = s.replace(/\$\$([\s\S]*?)\$\$/g, function (_, inner) { return converterExpressaoLatex(inner); });
    s = s.replace(/\$([^$]+)\$/g, function (_, inner) { return converterExpressaoLatex(inner); });
    s = s.replace(/\\\(([\s\S]*?)\\\)/g, function (_, inner) { return converterExpressaoLatex(inner); });
    s = s.replace(/\\\[([\s\S]*?)\\\]/g, function (_, inner) { return converterExpressaoLatex(inner); });
    return s.replace(/\|/g, '∣').replace(/\s+/g, ' ').trim();
  }

  function limparHtml(s) {
    var d = document.createElement('div');
    d.innerHTML = String(s || '');
    return latexParaTextoLegivel(d.textContent || d.innerText || '');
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

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function labelsModo() {
    if (modoAtual === 'rapida') {
      return {
        kicker: 'Votação Rápida',
        subtitulo: 'Enquete ao vivo com QR-Code (voto único por dispositivo)',
        itemLabel: 'Opção',
        addLabel: '+ Adicionar opção',
        minMsg: 'Preencha pelo menos 2 opções.',
        excluirLabel: 'Excluir votação',
        confirmMsg: 'Excluir esta votação para iniciar uma nova?'
      };
    }
    if (modoAtual === 'questao') {
      return {
        kicker: 'Votação da Questão',
        subtitulo: 'Alunos votam pelo celular; ao revelar, os votos são importados',
        itemLabel: 'Alternativa',
        addLabel: '+ Adicionar alternativa',
        minMsg: 'Preencha pelo menos 2 alternativas.',
        excluirLabel: 'Encerrar / excluir',
        confirmMsg: 'Excluir esta votação de questão?'
      };
    }
    return {
      kicker: 'Representante de Sala',
      subtitulo: 'Eleição Rápida com QR-Code (voto único por dispositivo)',
      itemLabel: 'Candidato',
      addLabel: '+ Adicionar candidato',
      minMsg: 'Preencha pelo menos 2 nomes de candidatos.',
      excluirLabel: 'Excluir eleição',
      confirmMsg: 'Excluir esta eleição para iniciar uma nova?'
    };
  }

  function garantirModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'modal-eleicao-fundo';
    modal.className = 'bancada-poslab-modal';
    modal.style.zIndex = '2600';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.style.display = 'none';
    modal.innerHTML =
      '<div class="bancada-poslab-caixa" style="max-width:760px;">' +
        '<div class="bpm-topo">' +
          '<div class="bpm-topo-info">' +
            '<span class="kicker" style="margin:0;" data-el-kicker>Representante de Sala</span>' +
            '<strong data-el-sub>Eleição Rápida com QR-Code (voto único por dispositivo)</strong>' +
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
      } else if (ev.target.closest('[data-el-importar]')) {
        importarParaQuestao();
      } else if (ev.target.closest('[data-el-voltar-qr]')) {
        if (eleicaoAtiva) renderQR();
      } else if (ev.target.closest('[data-el-excluir]')) {
        excluirEleicao();
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && modal && modal.style.display === 'flex') fechar();
    });
    return modal;
  }

  function atualizarCabecalho(tituloOverride) {
    var m = garantirModal();
    var lb = labelsModo();
    var k = m.querySelector('[data-el-kicker]');
    var s = m.querySelector('[data-el-sub]');
    if (k) k.textContent = lb.kicker;
    if (s) {
      if (modoAtual === 'questao' && (tituloOverride || (eleicaoAtiva && eleicaoAtiva.titulo))) {
        s.textContent = tituloOverride || eleicaoAtiva.titulo;
      } else {
        s.textContent = lb.subtitulo;
      }
    }
  }

  function sincronizarInputs() {
    if (!modal) return;
    var tInp = modal.querySelector('[data-el-titulo]');
    if (tInp) tituloInput = tInp.value;
    modal.querySelectorAll('[data-el-cand]').forEach(function (inp) {
      var i = parseInt(inp.getAttribute('data-el-cand'), 10);
      if (i >= 0 && i < candidatos.length) candidatos[i] = inp.value;
    });
  }

  function renderCadastro(erroMsg) {
    var m = garantirModal();
    atualizarCabecalho();
    var lb = labelsModo();
    var corpo = m.querySelector('[data-el-corpo]');
    var rodape = m.querySelector('[data-el-rodape]');

    var campoTitulo = modoAtual === 'rapida'
      ? (
        '<div style="display:flex;flex-direction:column;gap:0.28rem;">' +
          '<label style="font-size:0.86rem;font-weight:700;color:var(--primary);">Pergunta / título da votação</label>' +
          '<input type="text" class="input-cfis" data-el-titulo placeholder="Ex.: Qual data preferem para a revisão?" value="' + esc(tituloInput) + '" />' +
        '</div>'
      )
      : '';

    var linhas = candidatos.map(function (nome, i) {
      return (
        '<div style="display:flex;gap:0.5rem;align-items:center;">' +
          '<span style="min-width:26px;font-weight:800;color:var(--primary);">' + (i + 1) + '.</span>' +
          '<input type="text" class="input-cfis" data-el-cand="' + i + '" placeholder="' + lb.itemLabel + ' ' + (i + 1) + '" value="' + esc(nome) + '" style="flex:1;" />' +
          (candidatos.length > 2
            ? '<button type="button" class="btn btn-outline btn-sm" data-el-rm="' + i + '" title="Remover">×</button>'
            : '') +
        '</div>'
      );
    }).join('');

    corpo.innerHTML =
      '<div style="display:flex;flex-direction:column;gap:0.75rem;">' +
        campoTitulo +
        '<p class="text-sec" style="margin:0;font-size:0.9rem;">Informe ao menos 2 opções. Ao gerar o QR-Code, cada aluno vota uma única vez pelo celular.</p>' +
        linhas +
        '<div><button type="button" class="btn btn-outline btn-sm" data-el-add>' + lb.addLabel + '</button></div>' +
        (erroMsg ? '<div class="callout" style="border-color:var(--red);background:var(--red-soft);color:var(--red);margin:0;">' + esc(erroMsg) + '</div>' : '') +
      '</div>';

    rodape.innerHTML =
      '<button type="button" class="btn btn-outline btn-sm" data-el-close>Cancelar</button>' +
      '<button type="button" class="btn btn-primary" data-el-gerar>Gerar QR-Code &amp; Link →</button>';
  }

  function criarEleicao(forcarTitulo, forcarOpcoes) {
    if (typeof forcarTitulo !== 'string') sincronizarInputs();
    var tituloBruto = typeof forcarTitulo === 'string' ? forcarTitulo.trim() : (modoAtual === 'representante' ? '' : tituloInput.trim());
    var titulo = latexParaTextoLegivel(tituloBruto);
    var listaBase = Array.isArray(forcarOpcoes) ? forcarOpcoes : candidatos;
    var validos = listaBase.map(function (s) { return latexParaTextoLegivel(String(s || '').trim()); }).filter(function (s) { return s.length > 0; });

    var lb = labelsModo();
    if (validos.length < 2) {
      renderCadastro(lb.minMsg);
      return;
    }
    var urlGas = getWebAppUrl();
    if (!urlGas) {
      renderCadastro('URL do Google Apps Script não configurada em dados/config-cfis.js.');
      return;
    }

    var m = garantirModal();
    atualizarCabecalho(titulo);
    var corpo = m.querySelector('[data-el-corpo]');
    var btn = m.querySelector('[data-el-gerar]');
    if (btn) { btn.disabled = true; btn.textContent = 'Criando votação…'; }
    else if (modoAtual === 'questao') {
      corpo.innerHTML = '<div class="text-sec" style="text-align:center;padding:2rem 0;">Gerando QR-Code da questão…</div>';
    }

    var reqUrl = urlGas
      + '?acao=eleicao_criar'
      + '&titulo=' + encodeURIComponent(titulo)
      + '&candidatos=' + encodeURIComponent(validos.join('|'));

    fetch(reqUrl, { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok || !data.id) {
          renderCadastro((data && data.erro) || 'Não foi possível criar a votação. Confirme se o Apps Script foi reimplantado.');
          return;
        }
        eleicaoAtiva = {
          id: data.id,
          titulo: data.titulo || titulo,
          candidatos: data.candidatos || validos,
          url: montarUrlVotacao(data.id),
          shortUrl: null,
          ultimosVotos: null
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
    atualizarCabecalho();
    var lb = labelsModo();
    var corpo = m.querySelector('[data-el-corpo]');
    var rodape = m.querySelector('[data-el-rodape]');
    var linkExib = eleicaoAtiva.shortUrl || eleicaoAtiva.url;

    corpo.innerHTML =
      '<div style="display:flex;flex-direction:column;align-items:center;gap:0.85rem;text-align:center;">' +
        (eleicaoAtiva.titulo && modoAtual !== 'questao' ? '<div style="font-size:1.05rem;font-weight:800;color:var(--text-main);max-width:600px;">' + esc(eleicaoAtiva.titulo) + '</div>' : '') +
        '<strong style="color:var(--primary);font-size:1.12rem;">Aponte a câmera do celular para votar</strong>' +
        '<div style="background:#FFFFFF;padding:0.85rem;border:1.5px solid var(--primary-border);border-radius:14px;box-shadow:var(--shadow-sm);">' +
          '<canvas id="canvas-qr-eleicao" width="320" height="320" role="img" aria-label="QR Code para votação ao vivo"></canvas>' +
        '</div>' +
        '<a data-el-link href="' + esc(linkExib) + '" target="_blank" rel="noopener" style="font-size:1.02rem;font-weight:800;color:#2563EB;word-break:break-all;">' + esc(linkExib) + '</a>' +
        '<div class="btn-row" style="justify-content:center;">' +
          '<button type="button" class="btn btn-outline btn-sm" data-el-copiar>Copiar link</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-el-excluir style="color:var(--red);border-color:var(--red-border);">' + lb.excluirLabel + '</button>' +
        '</div>' +
        '<span class="text-muted" style="font-size:0.84rem;">Opções: ' + eleicaoAtiva.candidatos.map(esc).join(' • ') + '</span>' +
      '</div>';

    var btnPrincipal = modoAtual === 'questao'
      ? '<button type="button" class="btn btn-amber" data-el-importar>Importar Votos &amp; Fechar →</button>'
      : '<button type="button" class="btn btn-amber" data-el-resultados data-el-email="1">Revelar Resultados →</button>';

    rodape.innerHTML =
      '<button type="button" class="btn btn-outline btn-sm" data-el-close>Fechar</button>' +
      btnPrincipal;

    var canvas = document.getElementById('canvas-qr-eleicao');
    if (window.CFIS_QR && canvas) {
      try {
        window.CFIS_QR.renderCanvas(canvas, eleicaoAtiva.url, 300);
      } catch (e) {
        avisar('Erro ao gerar QR-Code: ' + e.message);
      }
    }
  }

  function importarParaQuestao() {
    if (!eleicaoAtiva) return;
    var btn = modal && modal.querySelector('[data-el-importar]');
    if (btn) { btn.disabled = true; btn.textContent = 'Importando…'; }

    fetch(getWebAppUrl() + '?acao=eleicao_resultados&id=' + encodeURIComponent(eleicaoAtiva.id), { method: 'GET' })
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || !data.ok) {
          avisar((data && data.erro) || 'Erro ao importar votos.');
          if (btn) { btn.disabled = false; btn.textContent = 'Importar Votos & Fechar →'; }
          return;
        }
        var votos = data.votos || [];
        var cb = callbackResultados;
        fechar();
        if (typeof cb === 'function') cb(votos, data.total || 0);
        avisar('Votos importados (' + (data.total || 0) + ' resposta' + ((data.total || 0) === 1 ? '' : 's') + ')!');
      })
      .catch(function () {
        avisar('Erro de conexão ao importar votos.');
        if (btn) { btn.disabled = false; btn.textContent = 'Importar Votos & Fechar →'; }
      });
  }

  function excluirEleicao() {
    if (!eleicaoAtiva) return;
    var lb = labelsModo();
    var confirmarFn = (window.CFIS && window.CFIS.confirmar)
      ? window.CFIS.confirmar(lb.confirmMsg, { titulo: 'Excluir votação', confirmarTexto: 'Excluir', perigoso: true })
      : Promise.resolve(window.confirm(lb.confirmMsg));
    confirmarFn.then(function (ok) {
      if (!ok || !eleicaoAtiva) return;
      var idParaExcluir = eleicaoAtiva.id;
      var urlGas = getWebAppUrl();
      eleicaoAtiva = null;
      candidatos = ['', ''];
      tituloInput = '';
      if (modoAtual === 'questao') {
        fechar();
      } else {
        renderCadastro();
      }
      if (urlGas && idParaExcluir) {
        fetch(urlGas + '?acao=eleicao_excluir&id=' + encodeURIComponent(idParaExcluir), { method: 'GET' })
          .catch(function () {});
      }
      avisar('Votação excluída.');
    });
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
    var lb = labelsModo();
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
          '<h3 style="margin:0;color:var(--primary);font-size:1.28rem;">' + (eleicaoAtiva && eleicaoAtiva.titulo ? esc(eleicaoAtiva.titulo) : 'Resultado da Eleição') + '</h3>' +
          '<span class="badge badge-primary" style="font-size:0.95rem;">Total: ' + total + ' voto' + (total === 1 ? '' : 's') + '</span>' +
        '</div>' +
        barras +
      '</div>';

    rodape.innerHTML =
      '<div style="display:flex;gap:0.5rem;align-items:center;">' +
        '<button type="button" class="btn btn-outline btn-sm" data-el-voltar-qr>← Ver QR-Code</button>' +
        '<button type="button" class="btn btn-outline btn-sm" data-el-excluir style="color:var(--red);border-color:var(--red-border);">' + lb.excluirLabel + '</button>' +
      '</div>' +
      '<button type="button" class="btn btn-primary" data-el-resultados>↻ Atualizar</button>';
  }

  function abrir() {
    modoAtual = 'representante';
    callbackResultados = null;
    var m = garantirModal();
    if (eleicaoAtiva && !eleicaoAtiva.titulo) renderQR();
    else { eleicaoAtiva = null; candidatos = ['', '']; tituloInput = ''; renderCadastro(); }
    m.style.display = 'flex';
  }

  function abrirRapida() {
    modoAtual = 'rapida';
    callbackResultados = null;
    var m = garantirModal();
    eleicaoAtiva = null;
    tituloInput = '';
    candidatos = ['', ''];
    renderCadastro();
    m.style.display = 'flex';
  }

  function abrirQuestao(opts) {
    if (!opts) return;
    modoAtual = 'questao';
    callbackResultados = opts.onResultados || null;
    var tit = limparHtml(opts.titulo || 'Qual é a alternativa correta?').slice(0, 220);
    var letras = ['A', 'B', 'C', 'D'];
    var ops = (opts.opcoes || []).map(function (o, i) {
      return (letras[i] || (i + 1)) + ') ' + limparHtml(o).slice(0, 80);
    });
    var m = garantirModal();
    eleicaoAtiva = null;
    m.style.display = 'flex';
    criarEleicao(tit, ops);
  }

  function fechar() {
    if (modal) modal.style.display = 'none';
  }

  function comSenha(fn, tituloModal) {
    if (window.CFIS && typeof window.CFIS.autenticarProfessor === 'function') {
      window.CFIS.autenticarProfessor(fn, tituloModal);
    } else {
      fn();
    }
  }

  document.addEventListener('click', function (ev) {
    if (ev.target.closest('[data-abrir-eleicao]')) {
      comSenha(abrir, 'Eleger Representante de Sala');
    } else if (ev.target.closest('[data-abrir-votacao-rapida]')) {
      if (window.CFIS_TURMAS && typeof window.CFIS_TURMAS.fecharModais === 'function') {
        window.CFIS_TURMAS.fecharModais();
      }
      comSenha(abrirRapida, 'Votação Rápida');
    }
  });

  window.CFIS_ELEICAO = {
    abrir: abrir,
    abrirRapida: abrirRapida,
    abrirQuestao: function (opts) { comSenha(function () { abrirQuestao(opts); }, 'Votação da Questão'); },
    fechar: fechar
  };
})();
