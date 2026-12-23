/* =========================================================================
   CFIS — Central de Física • Atividades da Bancada Experimental
   Totalmente integrado ao Modo Projetor único (tema claro igual Conceito):
   - Na visão normal: Aquecimento em Loop (topo) + botão para ir às
     Situações-Problema & Questões (final).
   - No Modo Projetor (#btn-projetor): fluxo contínuo de slides:
     Apresentação → Aquecimento (interativo em loop) → Roteiro do Lab →
     Situações-Problema & Questões de Aprofundamento (fatiadas em slides).
   100% offline • HTML5 + CSS3 + JS puro
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var LETRAS = ['A', 'B', 'C', 'D'];
  var CHAVE_PLACAR = 'cfis_bancada_placar_v1';

  function detectarModuloId() {
    var pag = (document.body && document.body.getAttribute('data-pagina')) || '';
    var m = pag.match(/modulos\/(m\d+)-/);
    return m ? m[1] : null;
  }

  function renderMath(el) {
    if (!el) return;
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(el);
      return;
    }
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  function lerPlacarGlobal() {
    try {
      var raw = window.localStorage.getItem(CHAVE_PLACAR);
      var obj = raw ? JSON.parse(raw) : {};
      return (obj && typeof obj === 'object') ? obj : {};
    } catch (e) {
      return {};
    }
  }

  function salvarPlacarGlobal(obj) {
    try {
      window.localStorage.setItem(CHAVE_PLACAR, JSON.stringify(obj));
    } catch (e) {}
  }

  function calcularEstatisticas(votos, corretaIdx) {
    var soma = 0;
    for (var i = 0; i < votos.length; i++) soma += (votos[i] || 0);
    var acertos = (typeof corretaIdx === 'number' && corretaIdx >= 0) ? (votos[corretaIdx] || 0) : 0;
    var erros = Math.max(0, soma - acertos);
    var pctAcerto = soma > 0 ? Math.round((acertos / soma) * 100) : 0;
    var pctErro = soma > 0 ? (100 - pctAcerto) : 0;
    return { total: soma, acertos: acertos, erros: erros, pctAcerto: pctAcerto, pctErro: pctErro };
  }

  function escHtml(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function avisar(msg) {
    if (window.CFIS && typeof window.CFIS.mostrarAviso === 'function') {
      window.CFIS.mostrarAviso(msg);
    }
  }

  function formatarMinSeg(s) {
    var m = Math.floor(s / 60);
    var r = s % 60;
    return m + ':' + (r < 10 ? '0' + r : r);
  }

  function iniciar() {
    var modId = detectarModuloId();
    if (!modId || !window.CFIS_BANCADA_ATIVIDADES) return;
    var dados = window.CFIS_BANCADA_ATIVIDADES[modId];
    if (!dados) return;

    var painel = document.querySelector('.tab-panel[data-panel="bancada"]');
    if (!painel) return;
    var card = painel.querySelector(':scope > .card');
    if (!card) return;
    if (card.querySelector('.bancada-warmup') || card.querySelector('.bancada-deck-trigger')) return;

    var aquecimento = Array.isArray(dados.aquecimento) ? dados.aquecimento : [];
    var aprofundamentoBruto = Array.isArray(dados.aprofundamento) ? dados.aprofundamento : [];
    // Ordena: questões de fixação primeiro, situações-problema depois
    var questoesFixacao = aprofundamentoBruto.filter(function (item) {
      return item.tipo === 'questao' || Array.isArray(item.opcoes);
    });
    var situacoesProblema = aprofundamentoBruto.filter(function (item) {
      return !(item.tipo === 'questao' || Array.isArray(item.opcoes));
    });
    var aprofundamento = questoesFixacao.concat(situacoesProblema);
    if (!aquecimento.length && !aprofundamento.length) return;

    var placarGlobal = lerPlacarGlobal();
    if (!placarGlobal[modId]) placarGlobal[modId] = {};
    var votosPorId = placarGlobal[modId];

    function getVotos(id) {
      if (!Array.isArray(votosPorId[id]) || votosPorId[id].length !== 4) {
        votosPorId[id] = [0, 0, 0, 0];
      }
      return votosPorId[id];
    }

    function persistirVotos() {
      placarGlobal[modId] = votosPorId;
      salvarPlacarGlobal(placarGlobal);
    }

    function resumoSessaoTexto(lista) {
      var itens = (lista || []).filter(function (q) { return Array.isArray(q.opcoes); });
      var totalResp = 0;
      var totalAcertos = 0;
      var linhas = ['Resumo de Participação — ' + modId.toUpperCase() + ' (' + new Date().toLocaleDateString('pt-BR') + ')'];
      itens.forEach(function (q, i) {
        var st = calcularEstatisticas(getVotos(q.id), q.correta);
        totalResp += st.total;
        totalAcertos += st.acertos;
        if (st.total > 0) {
          linhas.push('Q' + (i + 1) + ': ' + st.total + ' respostas | ' + st.pctAcerto + '% acertos (' + st.acertos + '/' + st.total + ')');
        }
      });
      var mediaGeral = totalResp > 0 ? Math.round((totalAcertos / totalResp) * 100) : 0;
      linhas.push('TOTAL: ' + totalResp + ' respostas | Acerto médio: ' + mediaGeral + '%');
      return { texto: linhas.join('\n'), totalResp: totalResp, mediaGeral: mediaGeral };
    }

    // ==================== ESTADO COMPARTILHADO DO REVISÃO/AQUECIMENTO ====================
    var aqState = {
      idx: 0,
      revelado: {}
    };

    var warmupContainers = [];

    function construirHtmlWarmup(emSlideProjetor) {
      var q = aquecimento[aqState.idx];
      var votos = getVotos(q.id);
      var st = calcularEstatisticas(votos, q.correta);
      var rev = !!aqState.revelado[q.id];

      var opcoesHtml = q.opcoes.map(function (opt, i) {
        var v = votos[i] || 0;
        var pct = st.total > 0 ? Math.round((v / st.total) * 100) : 0;
        var cls = 'bw-opt';
        if (rev && i === q.correta) cls += ' correta';
        else if (rev && i !== q.correta && v > 0) cls += ' errada';
        return (
          '<div class="' + cls + '" data-bw-opt="' + i + '">' +
            '<div class="bw-opt-bar" style="width:' + pct + '%;"></div>' +
            '<div class="bw-opt-content">' +
              '<span class="bw-opt-letra">' + LETRAS[i] + '</span>' +
              '<span class="bw-opt-texto">' + opt + '</span>' +
              '<span class="bw-opt-votos">' +
                '<button type="button" class="bw-vote-btn" data-bw-dec="' + i + '" title="Remover 1 voto">−</button>' +
                '<input type="number" min="0" step="1" inputmode="numeric" class="bw-vote-input" data-bw-input="' + i + '" value="' + v + '" aria-label="Votos na alternativa ' + LETRAS[i] + '" />' +
                '<span class="bw-vote-pct">' + (st.total > 0 ? pct + '%' : '') + '</span>' +
                '<button type="button" class="bw-vote-btn plus" data-bw-inc="' + i + '" title="Somar 1 voto (+mão levantada)">+</button>' +
              '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      var resumo = resumoSessaoTexto(aquecimento);

      return (
        '<div class="bw-topo">' +
          '<div class="bw-topo-esq">' +
            '<span class="kicker bw-kicker-grande">Revisão/Aquecimento</span>' +
            '<span class="bw-meta">' + escHtml(q.tag || 'Questão motivadora') + ' • <strong>' + (aqState.idx + 1) + '/' + aquecimento.length + '</strong></span>' +
          '</div>' +
          '<div class="bw-topo-dir">' +
            '<button type="button" class="btn btn-outline bw-nav-btn-lg" data-bw-prev aria-label="Questão anterior" title="Questão anterior">←</button>' +
            '<button type="button" class="btn btn-outline bw-nav-btn-lg" data-bw-next aria-label="Próxima questão" title="Próxima questão">→</button>' +
            '<button type="button" class="btn bw-rev-btn-lg ' + (rev ? 'btn-outline' : 'btn-amber') + '" data-bw-rev>' +
              (rev ? 'Ocultar gabarito' : 'Revelar gabarito') +
            '</button>' +
          '</div>' +
        '</div>' +
        '<div class="bw-pergunta">' + q.enunciado + '</div>' +
        '<div class="bw-opcoes">' + opcoesHtml + '</div>' +
        (rev
          ? '<div class="bw-feedback"><strong>Gabarito: ' + LETRAS[q.correta] + '</strong> — ' + q.explicacao +
              (st.total > 0 ? ' <span class="bw-stats-inline">(' + st.pctAcerto + '% acertos • ' + st.pctErro + '% erros • ' + st.total + ' respostas)</span>' : '') +
            '</div>'
          : '') +
        '<div class="bw-rodape">' +
          '<div class="bw-nav">' +
            (emSlideProjetor
              ? ''
              : '<button type="button" class="btn btn-outline btn-sm" data-bw-projetor title="Abrir no Modo Projetor (tema claro)">Projetar</button>') +
          '</div>' +
          '<div class="bw-placar">' +
            '<span class="bw-placar-txt" title="Contagem rápida por mãos levantadas ou cartões A/B/C/D">Turma: <strong>' + st.total + '</strong> nesta q. • <strong>' + resumo.totalResp + '</strong> total (' + resumo.mediaGeral + '% acerto)</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-bw-qr title="Abrir votação desta questão por QR-Code no celular">QR-Code</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-bw-copy title="Copiar resumo de acertos/erros">Copiar</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-bw-reset title="Zerar votos desta questão">Zerar</button>' +
          '</div>' +
        '</div>'
      );
    }

    function renderWarmups() {
      if (!aquecimento.length) return;
      warmupContainers.forEach(function (info) {
        info.el.innerHTML = construirHtmlWarmup(info.emSlide);
        renderMath(info.el);
      });
    }

    function atualizarVisualVotos(container, q, prefixo) {
      var votos = getVotos(q.id);
      var st = calcularEstatisticas(votos, q.correta);
      var opts = container.querySelectorAll(prefixo === 'bw' ? '.bw-opt' : '.bdk-opt');
      opts.forEach(function (optEl, i) {
        var v = votos[i] || 0;
        var pct = st.total > 0 ? Math.round((v / st.total) * 100) : 0;
        var bar = optEl.querySelector(prefixo === 'bw' ? '.bw-opt-bar' : '.bdk-opt-bar');
        var pctEl = optEl.querySelector(prefixo === 'bw' ? '.bw-vote-pct' : '.bw-vote-pct');
        if (bar) bar.style.width = pct + '%';
        if (pctEl) pctEl.textContent = st.total > 0 ? (pct + '%') : '';
      });
      if (prefixo === 'bw') {
        var resumo = resumoSessaoTexto(aquecimento);
        var pTxt = container.querySelector('.bw-placar-txt');
        if (pTxt) pTxt.innerHTML = 'Turma: <strong>' + st.total + '</strong> nesta q. • <strong>' + resumo.totalResp + '</strong> total (' + resumo.mediaGeral + '% acerto)';
        var sIn = container.querySelector('.bw-stats-inline');
        if (sIn) sIn.textContent = '(' + st.pctAcerto + '% acertos • ' + st.pctErro + '% erros • ' + st.total + ' respostas)';
      } else {
        var bStats = container.querySelector('.bdk-stats');
        if (bStats) bStats.innerHTML = 'Total nesta questão: <strong>' + st.total + '</strong>';
        var sIn2 = container.querySelector('.bw-stats-inline');
        if (sIn2) sIn2.textContent = '(' + st.pctAcerto + '% acertos • ' + st.pctErro + '% erros • ' + st.total + ' respostas)';
      }
    }

    function ligarEventosWarmup(container) {
      container.addEventListener('click', function (ev) {
        if (!aquecimento.length) return;
        var q = aquecimento[aqState.idx];
        var incBtn = ev.target.closest('[data-bw-inc]');
        var decBtn = ev.target.closest('[data-bw-dec]');
        if (incBtn) {
          var ii = parseInt(incBtn.getAttribute('data-bw-inc'), 10);
          var vs = getVotos(q.id);
          vs[ii] = (vs[ii] || 0) + 1;
          persistirVotos();
          renderWarmups();
        } else if (decBtn) {
          var di = parseInt(decBtn.getAttribute('data-bw-dec'), 10);
          var v2 = getVotos(q.id);
          v2[di] = Math.max(0, (v2[di] || 0) - 1);
          persistirVotos();
          renderWarmups();
        } else if (ev.target.closest('[data-bw-prev]')) {
          if (aqState.idx > 0) {
            aqState.idx -= 1;
            renderWarmups();
          } else if (document.body.classList.contains('modo-projetor') && window.CFIS && typeof window.CFIS.avancarSlideBancada === 'function') {
            window.CFIS.avancarSlideBancada(-1);
          }
        } else if (ev.target.closest('[data-bw-next]')) {
          if (aqState.idx < aquecimento.length - 1) {
            aqState.idx += 1;
            renderWarmups();
          } else if (document.body.classList.contains('modo-projetor') && window.CFIS && typeof window.CFIS.avancarSlideBancada === 'function') {
            window.CFIS.avancarSlideBancada(1);
          } else {
            avisar('Última questão de Revisão/Aquecimento.');
          }
        } else if (ev.target.closest('[data-bw-rev]')) {
          aqState.revelado[q.id] = !aqState.revelado[q.id];
          renderWarmups();
        } else if (ev.target.closest('[data-bw-projetor]')) {
          if (window.CFIS && typeof window.CFIS.irParaSlideBancada === 'function') {
            window.CFIS.irParaSlideBancada('aquecimento');
          }
        } else if (ev.target.closest('[data-bw-qr]')) {
          if (window.CFIS_ELEICAO && typeof window.CFIS_ELEICAO.abrirQuestao === 'function') {
            window.CFIS_ELEICAO.abrirQuestao({
              titulo: q.enunciado,
              opcoes: q.opcoes,
              onResultados: function (votosRecebidos) {
                var vs = getVotos(q.id);
                for (var k = 0; k < 4; k++) vs[k] = Number(votosRecebidos[k]) || 0;
                persistirVotos();
                renderWarmups();
              }
            });
          } else {
            avisar('Módulo de votação por QR-Code indisponível nesta página.');
          }
        } else if (ev.target.closest('[data-bw-reset]')) {
          votosPorId[q.id] = [0, 0, 0, 0];
          delete aqState.revelado[q.id];
          persistirVotos();
          renderWarmups();
          avisar('Votos desta questão zerados.');
        } else if (ev.target.closest('[data-bw-copy]')) {
          var res = resumoSessaoTexto(aquecimento);
          if (window.CFIS && typeof window.CFIS.copiarTexto === 'function') {
            window.CFIS.copiarTexto(res.texto, 'Placar da revisão/aquecimento copiado!');
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(res.texto);
            avisar('Placar da revisão/aquecimento copiado!');
          }
        }
      });

      container.addEventListener('input', function (ev) {
        var inp = ev.target.closest('[data-bw-input]');
        if (!inp || !aquecimento.length) return;
        var q = aquecimento[aqState.idx];
        var idx = parseInt(inp.getAttribute('data-bw-input'), 10);
        var val = parseInt(inp.value, 10);
        if (!isFinite(val) || val < 0) val = 0;
        var vs = getVotos(q.id);
        vs[idx] = val;
        persistirVotos();
        atualizarVisualVotos(container, q, 'bw');
        // Sincroniza outros containers (normal vs slide) sem roubar o foco
        warmupContainers.forEach(function (info) {
          if (info.el === container) return;
          var outro = info.el.querySelector('[data-bw-input="' + idx + '"]');
          if (outro) outro.value = String(val);
          atualizarVisualVotos(info.el, q, 'bw');
        });
      });

      container.addEventListener('blur', function (ev) {
        var inp = ev.target.closest('[data-bw-input]');
        if (!inp) return;
        var val = parseInt(inp.value, 10);
        if (!isFinite(val) || val < 0) inp.value = '0';
      }, true);

      container.addEventListener('focus', function (ev) {
        var inp = ev.target.closest('[data-bw-input]');
        if (inp && typeof inp.select === 'function') inp.select();
      }, true);

      container.addEventListener('keydown', function (ev) {
        var inp = ev.target.closest('[data-bw-input]');
        if (!inp) return;
        if (ev.key !== 'Tab' && ev.key !== 'Enter') return;
        var inputs = Array.from(container.querySelectorAll('[data-bw-input]'));
        var idx = inputs.indexOf(inp);
        if (idx < 0) return;

        if (ev.key === 'Tab' && ev.shiftKey) {
          if (idx > 0) {
            ev.preventDefault();
            inputs[idx - 1].focus();
            inputs[idx - 1].select();
          }
          return;
        }

        ev.preventDefault();
        if (idx < inputs.length - 1) {
          inputs[idx + 1].focus();
          inputs[idx + 1].select();
        } else {
          var revBtn = container.querySelector('[data-bw-rev]');
          if (revBtn) revBtn.click();
        }
      });
    }

    // Monta o Aquecimento na visão normal (aba 3)
    if (aquecimento.length) {
      var warmupNormal = document.createElement('div');
      warmupNormal.className = 'bancada-warmup';
      warmupNormal.setAttribute('data-bancada-skip-clone', 'true');
      var cabecalho = card.children[0];
      if (cabecalho && cabecalho.nextSibling) {
        card.insertBefore(warmupNormal, cabecalho.nextSibling);
      } else {
        card.appendChild(warmupNormal);
      }
      warmupContainers.push({ el: warmupNormal, emSlide: false });
      ligarEventosWarmup(warmupNormal);
      renderWarmups();
    }

    // Monta o botão único final na visão normal (aba 3) — abre tela sobreposta clara
    var triggerEl = document.createElement('div');
    triggerEl.className = 'bancada-deck-trigger';
    triggerEl.setAttribute('data-bancada-skip-clone', 'true');
    triggerEl.innerHTML =
      '<div class="bdt-info">' +
        '<span class="kicker" style="margin:0;">Pós-experimento &amp; Discussão em Sala</span>' +
        '<strong>' + escHtml(dados.tituloDeck || 'Fixação & Situações-Problema') + '</strong>' +
        '<span class="text-sec" style="font-size:0.86rem;">' +
          (dados.fonte ? escHtml(dados.fonte) + ' • ' : '') +
          aprofundamento.length + ' itens (questões de fixação e situações-problema, com dicas, cronômetro e votos digitáveis).' +
        '</span>' +
      '</div>' +
      '<div class="btn-row">' +
        (aprofundamento.length
          ? '<button type="button" class="btn btn-primary" data-abrir-poslab-modal>Fixação/Situação-Problema (' + aprofundamento.length + ') →</button>'
          : '') +
      '</div>';
    card.appendChild(triggerEl);

    var modalPos = null;
    var modalPosState = { aberto: false, idx: 0 };

    function garantirModalPosLab() {
      if (modalPos) return modalPos;
      modalPos = document.createElement('div');
      modalPos.className = 'bancada-poslab-modal';
      modalPos.setAttribute('role', 'dialog');
      modalPos.setAttribute('aria-modal', 'true');
      modalPos.style.display = 'none';
      modalPos.innerHTML =
        '<div class="bancada-poslab-caixa">' +
          '<div class="bpm-topo">' +
            '<div class="bpm-topo-info">' +
              '<span class="kicker" style="margin:0;">Fixação &amp; Situações-Problema</span>' +
              '<strong>' + escHtml(modId.toUpperCase()) + (dados.fonte ? ' • ' + escHtml(dados.fonte) : '') + '</strong>' +
            '</div>' +
            '<button type="button" class="btn-fechar" data-bpm-close aria-label="Fechar">✕</button>' +
          '</div>' +
          '<div class="bpm-corpo"><div class="bdk-card-inline" data-bpm-slot></div></div>' +
          '<div class="bpm-rodape">' +
            '<button type="button" class="btn btn-outline btn-sm" data-bpm-prev>← Anterior</button>' +
            '<span class="bpm-ind" data-bpm-ind>1 / ' + aprofundamento.length + '</span>' +
            '<button type="button" class="btn btn-primary btn-sm" data-bpm-next>Próximo →</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(modalPos);

      modalPos.addEventListener('click', function (ev) {
        if (ev.target === modalPos || ev.target.closest('[data-bpm-close]')) {
          fecharModalPosLab();
        } else if (ev.target.closest('[data-bpm-prev]')) {
          if (modalPosState.idx > 0) {
            modalPosState.idx -= 1;
            renderModalPosLab();
          }
        } else if (ev.target.closest('[data-bpm-next]')) {
          if (modalPosState.idx < aprofundamento.length - 1) {
            modalPosState.idx += 1;
            renderModalPosLab();
          } else {
            fecharModalPosLab();
          }
        }
      });

      document.addEventListener('keydown', function (ev) {
        if (!modalPosState.aberto) return;
        if (ev.key === 'Escape') {
          fecharModalPosLab();
        }
      });

      return modalPos;
    }

    function renderModalPosLab() {
      var m = garantirModalPosLab();
      var slotAntigo = m.querySelector('[data-bpm-slot]');
      var novoSlot = document.createElement('div');
      novoSlot.className = 'bdk-card-inline';
      novoSlot.setAttribute('data-bpm-slot', '');
      slotAntigo.parentNode.replaceChild(novoSlot, slotAntigo);

      var item = aprofundamento[modalPosState.idx];
      ligarEventosPosLab(novoSlot, item);
      renderSlidePosLab(novoSlot, item);

      var ind = m.querySelector('[data-bpm-ind]');
      var prev = m.querySelector('[data-bpm-prev]');
      var next = m.querySelector('[data-bpm-next]');
      if (ind) ind.textContent = (modalPosState.idx + 1) + ' / ' + aprofundamento.length;
      if (prev) prev.disabled = modalPosState.idx <= 0;
      if (next) next.textContent = modalPosState.idx >= aprofundamento.length - 1 ? 'Fechar ✓' : 'Próximo →';
    }

    function abrirModalPosLab(startIdx) {
      if (!aprofundamento.length) return;
      modalPosState.idx = Math.max(0, Math.min(aprofundamento.length - 1, startIdx || 0));
      modalPosState.aberto = true;
      var m = garantirModalPosLab();
      m.style.display = 'flex';
      renderModalPosLab();
    }

    function fecharModalPosLab() {
      if (!modalPos) return;
      modalPosState.aberto = false;
      modalPos.style.display = 'none';
    }

    triggerEl.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-abrir-poslab-modal]')) {
        abrirModalPosLab(0);
      }
    });

    // ==================== SLIDES PÓS-LAB (APROFUNDAMENTO) ====================
    var posState = {
      revelado: {},
      dicaAberta: {},
      timers: {},
      timerHandles: {}
    };

    function pararTimerItem(id) {
      if (posState.timerHandles[id]) {
        clearInterval(posState.timerHandles[id]);
        delete posState.timerHandles[id];
      }
      posState.timers[id] = 0;
    }

    function renderSlidePosLab(el, item) {
      var ehQuestao = Array.isArray(item.opcoes);
      var corpoHtml = '';
      if (ehQuestao) {
        var votos = getVotos(item.id);
        var st = calcularEstatisticas(votos, item.correta);
        var rev = !!posState.revelado[item.id];
        var opts = item.opcoes.map(function (opt, i) {
          var v = votos[i] || 0;
          var pct = st.total > 0 ? Math.round((v / st.total) * 100) : 0;
          var cls = 'bdk-opt';
          if (rev && i === item.correta) cls += ' correta';
          else if (rev && i !== item.correta && v > 0) cls += ' errada';
          return (
            '<div class="' + cls + '">' +
              '<div class="bdk-opt-bar" style="width:' + pct + '%;"></div>' +
              '<div class="bdk-opt-content">' +
                '<span class="bdk-opt-letra">' + LETRAS[i] + '</span>' +
                '<span class="bdk-opt-texto">' + opt + '</span>' +
                '<span class="bdk-opt-votos">' +
                  '<button type="button" class="bw-vote-btn lg" data-pl-dec="' + i + '" title="Remover 1 voto">−</button>' +
                  '<input type="number" min="0" step="1" inputmode="numeric" class="bw-vote-input lg" data-pl-input="' + i + '" value="' + v + '" aria-label="Votos na alternativa ' + LETRAS[i] + '" />' +
                  '<span class="bw-vote-pct">' + (st.total > 0 ? pct + '%' : '') + '</span>' +
                  '<button type="button" class="bw-vote-btn lg plus" data-pl-inc="' + i + '" title="Somar 1 voto (+mão levantada)">+</button>' +
                '</span>' +
              '</div>' +
            '</div>'
          );
        }).join('');

        corpoHtml =
          '<div class="bdk-tag">' + escHtml(item.tag || 'Questão de Fixação') + '</div>' +
          '<h2 class="bdk-pergunta">' + item.enunciado + '</h2>' +
          '<div class="bdk-opcoes">' + opts + '</div>' +
          (rev
            ? '<div class="bdk-feedback"><strong>Gabarito: ' + LETRAS[item.correta] + '</strong> — ' + item.explicacao +
                (st.total > 0 ? ' <span class="bw-stats-inline">(' + st.pctAcerto + '% acertos • ' + st.pctErro + '% erros • ' + st.total + ' respostas)</span>' : '') +
              '</div>'
            : '') +
          '<div class="bdk-acoes">' +
            '<button type="button" class="btn ' + (rev ? 'btn-outline' : 'btn-amber') + '" data-pl-rev>' + (rev ? 'Ocultar gabarito' : 'Revelar gabarito & explicação') + '</button>' +
            '<button type="button" class="btn btn-outline" data-pl-qr title="Abrir votação desta questão por QR-Code no celular">QR-Code</button>' +
            '<button type="button" class="btn btn-outline" data-pl-reset>Zerar votos</button>' +
            '<button type="button" class="btn btn-outline" data-pl-copy>Copiar placar</button>' +
            '<span class="bdk-stats">Total nesta questão: <strong>' + st.total + '</strong></span>' +
          '</div>';
      } else {
        var aberta = !!posState.dicaAberta[item.id];
        var rest = posState.timers[item.id] || 0;
        corpoHtml =
          '<div class="bdk-tag situacao">' + escHtml(item.tag || 'Situação-Problema') + '</div>' +
          '<h2 class="bdk-titulo">' + (item.titulo || 'Discussão Experimental') + '</h2>' +
          '<p class="bdk-texto">' + item.enunciado + '</p>' +
          (item.pergunta ? '<div class="bdk-desafio"><strong>Desafio para o grupo:</strong> ' + item.pergunta + '</div>' : '') +
          (aberta && item.dica
            ? '<div class="bdk-dica"><strong>Orientação docente / pistas:</strong> ' + item.dica + '</div>'
            : '') +
          '<div class="bdk-acoes">' +
            (item.dica
              ? '<button type="button" class="btn ' + (aberta ? 'btn-outline' : 'btn-primary') + '" data-pl-dica>' +
                  (aberta ? 'Ocultar pistas' : 'Mostrar pistas / orientação docente') +
                '</button>'
              : '') +
            '<button type="button" class="btn btn-outline" data-pl-timer="120">⏱ 2 min</button>' +
            '<button type="button" class="btn btn-outline" data-pl-timer="300">⏱ 5 min</button>' +
            '<span class="bdk-timer-badge" data-pl-timer-val>' + (rest > 0 ? formatarMinSeg(rest) : '') + '</span>' +
          '</div>';
      }

      el.innerHTML = corpoHtml;
      renderMath(el);
    }

    function ligarEventosPosLab(el, item) {
      el.addEventListener('click', function (ev) {
        var inc = ev.target.closest('[data-pl-inc]');
        var dec = ev.target.closest('[data-pl-dec]');
        var tbtn = ev.target.closest('[data-pl-timer]');
        if (inc) {
          var i1 = parseInt(inc.getAttribute('data-pl-inc'), 10);
          var v1 = getVotos(item.id);
          v1[i1] = (v1[i1] || 0) + 1;
          persistirVotos();
          renderSlidePosLab(el, item);
        } else if (dec) {
          var i2 = parseInt(dec.getAttribute('data-pl-dec'), 10);
          var v2 = getVotos(item.id);
          v2[i2] = Math.max(0, (v2[i2] || 0) - 1);
          persistirVotos();
          renderSlidePosLab(el, item);
        } else if (ev.target.closest('[data-pl-rev]')) {
          posState.revelado[item.id] = !posState.revelado[item.id];
          renderSlidePosLab(el, item);
        } else if (ev.target.closest('[data-pl-dica]')) {
          posState.dicaAberta[item.id] = !posState.dicaAberta[item.id];
          renderSlidePosLab(el, item);
        } else if (ev.target.closest('[data-pl-qr]')) {
          if (window.CFIS_ELEICAO && typeof window.CFIS_ELEICAO.abrirQuestao === 'function') {
            window.CFIS_ELEICAO.abrirQuestao({
              titulo: item.enunciado,
              opcoes: item.opcoes,
              onResultados: function (votosRecebidos) {
                var vs = getVotos(item.id);
                for (var k = 0; k < 4; k++) vs[k] = Number(votosRecebidos[k]) || 0;
                persistirVotos();
                renderSlidePosLab(el, item);
              }
            });
          } else {
            avisar('Módulo de votação por QR-Code indisponível nesta página.');
          }
        } else if (ev.target.closest('[data-pl-reset]')) {
          votosPorId[item.id] = [0, 0, 0, 0];
          delete posState.revelado[item.id];
          persistirVotos();
          renderSlidePosLab(el, item);
          avisar('Votos desta questão zerados.');
        } else if (ev.target.closest('[data-pl-copy]')) {
          var res = resumoSessaoTexto(aprofundamento);
          if (window.CFIS && typeof window.CFIS.copiarTexto === 'function') {
            window.CFIS.copiarTexto(res.texto, 'Placar do pós-lab copiado!');
          } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(res.texto);
            avisar('Placar do pós-lab copiado!');
          }
        } else if (tbtn) {
          var segs = parseInt(tbtn.getAttribute('data-pl-timer'), 10) || 120;
          pararTimerItem(item.id);
          posState.timers[item.id] = segs;
          var badge = el.querySelector('[data-pl-timer-val]');
          if (badge) badge.textContent = formatarMinSeg(segs);
          posState.timerHandles[item.id] = setInterval(function () {
            posState.timers[item.id] -= 1;
            var b = el.querySelector('[data-pl-timer-val]');
            if (posState.timers[item.id] <= 0) {
              pararTimerItem(item.id);
              if (b) b.textContent = '';
              avisar('Tempo de discussão encerrado!');
            } else if (b) {
              b.textContent = formatarMinSeg(posState.timers[item.id]);
            }
          }, 1000);
        }
      });
      el.addEventListener('input', function (ev) {
        var inp = ev.target.closest('[data-pl-input]');
        if (!inp) return;
        var idx = parseInt(inp.getAttribute('data-pl-input'), 10);
        var val = parseInt(inp.value, 10);
        if (!isFinite(val) || val < 0) val = 0;
        var vs = getVotos(item.id);
        vs[idx] = val;
        persistirVotos();
        atualizarVisualVotos(el, item, 'bdk');
      });

      el.addEventListener('blur', function (ev) {
        var inp = ev.target.closest('[data-pl-input]');
        if (!inp) return;
        var val = parseInt(inp.value, 10);
        if (!isFinite(val) || val < 0) inp.value = '0';
      }, true);

      el.addEventListener('focus', function (ev) {
        var inp = ev.target.closest('[data-pl-input]');
        if (inp && typeof inp.select === 'function') inp.select();
      }, true);

      el.addEventListener('keydown', function (ev) {
        var inp = ev.target.closest('[data-pl-input]');
        if (!inp) return;
        if (ev.key !== 'Tab' && ev.key !== 'Enter') return;
        var inputs = Array.from(el.querySelectorAll('[data-pl-input]'));
        var idx = inputs.indexOf(inp);
        if (idx < 0) return;

        if (ev.key === 'Tab' && ev.shiftKey) {
          if (idx > 0) {
            ev.preventDefault();
            inputs[idx - 1].focus();
            inputs[idx - 1].select();
          }
          return;
        }

        ev.preventDefault();
        if (idx < inputs.length - 1) {
          inputs[idx + 1].focus();
          inputs[idx + 1].select();
        } else {
          var revBtn = el.querySelector('[data-pl-rev]');
          if (revBtn) revBtn.click();
        }
      });
    }

    // Hook chamado por cfis-core.js dentro de construirSlidesBancada()
    window.CFIS_BANCADA_ATIV_EXT = {
      injetarSlides: function (wrap) {
        if (!wrap) return;

        // 1) Insere o slide de Revisão/Aquecimento logo após o Slide 1 (Apresentação)
        if (aquecimento.length) {
          var artAq = document.createElement('article');
          artAq.className = 'card bancada-slide';
          artAq.setAttribute('data-bancada-slide-key', 'aquecimento');
          var corpoAq = document.createElement('div');
          corpoAq.className = 'bancada-slide-corpo';
          var warmupSlideEl = document.createElement('div');
          warmupSlideEl.className = 'bancada-warmup';
          corpoAq.appendChild(warmupSlideEl);
          artAq.appendChild(corpoAq);

          var primeiro = wrap.children[0];
          if (primeiro && primeiro.nextSibling) {
            wrap.insertBefore(artAq, primeiro.nextSibling);
          } else {
            wrap.appendChild(artAq);
          }
          warmupContainers.push({ el: warmupSlideEl, emSlide: true });
          ligarEventosWarmup(warmupSlideEl);
          renderWarmups();
        }

        // 2) Slide de transição "Mãos à obra!" após Análise Crítica & Discussão
        if (aprofundamento.length) {
          var artMao = document.createElement('article');
          artMao.className = 'card bancada-slide';
          artMao.setAttribute('data-bancada-slide-key', 'maos-a-obra');
          var corpoMao = document.createElement('div');
          corpoMao.className = 'bancada-slide-corpo bancada-maos-wrap';
          corpoMao.innerHTML =
            '<span class="kicker" style="font-size:1.05rem;letter-spacing:0.08em;">Etapa Prática</span>' +
            '<h2 class="bancada-maos-titulo">Mãos à obra!</h2>' +
            '<p class="text-sec bancada-maos-sub">Execute a coleta de dados com seu grupo e registre as medições no Laboratório de Dados. Ao concluir, avance para as <strong>questões de fixação</strong> e <strong>situações-problema</strong>.</p>';
          artMao.appendChild(corpoMao);
          wrap.appendChild(artMao);
        }

        // 3) Anexa primeiro as questões de fixação e depois as situações-problema (tema claro)
        aprofundamento.forEach(function (item, idx) {
          var art = document.createElement('article');
          art.className = 'card bancada-slide';
          art.setAttribute('data-bancada-slide-key', 'poslab-' + idx);
          var corpo = document.createElement('div');
          corpo.className = 'bancada-slide-corpo';
          var inner = document.createElement('div');
          inner.className = 'bdk-card-inline';
          corpo.appendChild(inner);
          art.appendChild(corpo);
          wrap.appendChild(art);

          ligarEventosPosLab(inner, item);
          renderSlidePosLab(inner, item);
        });
      }
    };
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
