/* =========================================================================
   CFIS — Estação de Simulado Cronometrado & Diagnóstico Metacognitivo
   Modos: Aquecimento de Sala, Treino Dirigido, Simulado de Prova e Livre
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11) • 100% Offline
   ========================================================================= */
(function () {
  'use strict';

  var NS = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.sigla || '').toLowerCase().indexOf('ii') >= 0) ? 'cfis2' : 'cfis';
  var CHAVE_HIST = NS + '_simulado_hist_v1';

  var PRESETS = {
    aquecimento: { nome: 'Aquecimento de Sala', bas: 3, int: 2, des: 0, min: 8, regra: 'livre', prog: true, sp: false },
    treino: { nome: 'Treino Dirigido', bas: 3, int: 3, des: 2, min: 15, regra: 'formulas', prog: true, sp: false },
    prova: { nome: 'Simulado de Prova', bas: 4, int: 5, des: 3, min: 35, regra: 'fechada', prog: true, sp: true },
    custom: { nome: 'Personalizado', bas: 3, int: 2, des: 1, min: 15, regra: 'livre', prog: false, sp: false }
  };

  var estado = {
    preset: 'aquecimento',
    nomeSessao: 'Aquecimento de Sala',
    regra: 'livre',
    questoes: [],
    idx: 0,
    timerId: null,
    pausado: false,
    segRestantes: 0,
    segTotalLimite: 0,
    segDecorridos: 0,
    modsAtivos: []
  };

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtMD(txt) {
    return String(txt || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function fmtTempo(s) {
    var sec = Math.max(0, Math.round(s || 0));
    var m = Math.floor(sec / 60);
    var r = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function lerHist() {
    try { return JSON.parse(window.localStorage.getItem(CHAVE_HIST) || '[]') || []; } catch (e) { return []; }
  }

  function salvarHist(item) {
    try {
      var h = lerHist();
      h.unshift(item);
      if (h.length > 12) h = h.slice(0, 12);
      window.localStorage.setItem(CHAVE_HIST, JSON.stringify(h));
    } catch (e) {}
  }

  function carregarBanco(cod) {
    var key = cod.toUpperCase() + '_QUESTOES';
    if (window[key]) return Promise.resolve(window[key]);
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'dados/' + cod + '-questoes.js';
      s.onload = function () { resolve(window[key] || null); };
      s.onerror = function () { resolve(null); };
      document.body.appendChild(s);
    });
  }

  function pararTimer() {
    if (estado.timerId) { clearInterval(estado.timerId); estado.timerId = null; }
  }

  function atualizarTimerUI() {
    var el = document.getElementById('simq-timer-val');
    if (!el) return;
    if (estado.segTotalLimite > 0) {
      el.textContent = fmtTempo(estado.segRestantes);
      el.classList.toggle('alerta', estado.segRestantes <= 60);
      el.classList.toggle('aviso', estado.segRestantes > 60 && estado.segRestantes <= estado.segTotalLimite * 0.25);
    } else {
      el.textContent = fmtTempo(estado.segDecorridos);
      el.classList.remove('alerta', 'aviso');
    }
    var curEl = document.getElementById('simq-q-tempo');
    var q = estado.questoes[estado.idx];
    if (curEl && q) curEl.textContent = fmtTempo(q.tempoSeg);
  }

  function iniciarTimer() {
    pararTimer();
    estado.timerId = setInterval(function () {
      if (estado.pausado) return;
      estado.segDecorridos++;
      var q = estado.questoes[estado.idx];
      if (q) q.tempoSeg = (q.tempoSeg || 0) + 1;
      if (estado.segTotalLimite > 0) {
        estado.segRestantes = Math.max(0, estado.segRestantes - 1);
        if (estado.segRestantes === 0) {
          finalizar(true);
          return;
        }
      }
      atualizarTimerUI();
    }, 1000);
  }

  function abrirModalFormulas() {
    var f = document.getElementById('simq-modal-form');
    var corpo = document.getElementById('simq-modal-form-corpo');
    var est = window.CFIS_ESTRUTURA;
    if (!f || !corpo || !est) return;
    var revMap = est.revisaoPorModulo || {};
    var html = estado.modsAtivos.map(function (cod) {
      var r = revMap[cod.toLowerCase()];
      if (!r) return '';
      return '<div class="simq-form-mini"><strong>' + esc(cod.toUpperCase()) + '</strong><ul>' +
        (r.sintese || []).map(function (ln) { return '<li>' + ln + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
    corpo.innerHTML = html || '<p class="text-sec">Sem fórmulas cadastradas para os módulos selecionados.</p>';
    f.classList.add('aberto');
    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(corpo);
  }

  function fecharModalFormulas() {
    var f = document.getElementById('simq-modal-form');
    if (f) f.classList.remove('aberto');
  }

  function renderHistorico() {
    var card = document.getElementById('simq-hist-card');
    if (!card) return;
    var hist = lerHist();
    if (!hist.length) {
      card.innerHTML = '<p class="text-sec" style="font-size:0.86rem;text-align:center;margin:0;">Nenhum simulado concluído neste navegador ainda.</p>';
      return;
    }
    var linhas = hist.map(function (h) {
      var cls = h.pct >= 75 ? 'badge-green' : (h.pct >= 50 ? 'badge-amber' : 'badge-red');
      return (
        '<tr>' +
          '<td>' + esc(h.data) + '</td>' +
          '<td><strong>' + esc(h.modo) + '</strong></td>' +
          '<td>' + esc((h.mods || []).join(', ')) + '</td>' +
          '<td><span class="badge ' + cls + '">' + h.pct + '% (' + h.acertos + '/' + h.total + ')</span></td>' +
          '<td class="mono">' + fmtTempo(h.tempo) + '</td>' +
          '<td class="mono">' + (h.errosConfiantes || 0) + '</td>' +
        '</tr>'
      );
    }).join('');
    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<div><span class="kicker">Evolução Local</span><h3 class="card-title" style="margin:0;">Últimos Simulados</h3></div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-limpar-hist">Limpar histórico</button>' +
      '</div>' +
      '<div style="overflow-x:auto;"><table class="simq-hist-tbl"><thead><tr><th>Data</th><th>Modo</th><th>Módulos</th><th>Nota</th><th>Tempo</th><th>Pontos cegos</th></tr></thead><tbody>' + linhas + '</tbody></table></div>';
    var bL = document.getElementById('btn-simq-limpar-hist');
    if (bL) bL.addEventListener('click', function () {
      window.CFIS.confirmar('Apagar o histórico local de simulados?', { titulo: 'Limpar histórico', confirmarTexto: 'Limpar', perigoso: true }).then(function (ok) {
        if (!ok) return;
        try { window.localStorage.removeItem(CHAVE_HIST); } catch (e) {}
        renderHistorico();
      });
    });
  }

  function renderQuestao() {
    var box = document.getElementById('simq-run');
    if (!box) return;
    if (!estado.questoes.length) return;
    if (estado.idx < 0) estado.idx = 0;
    if (estado.idx >= estado.questoes.length) estado.idx = estado.questoes.length - 1;

    var q = estado.questoes[estado.idx];
    var total = estado.questoes.length;
    var respondidas = estado.questoes.filter(function (it) { return it.resultado === 'ok' || it.resultado === 'rev'; }).length;
    var pct = Math.round((respondidas / total) * 100);
    var rotNivel = { basico: 'Básico', intermediario: 'Intermediário', desafiador: 'Desafiador', sp: 'Situação-Problema' };
    var clsNivel = { basico: 'badge-green', intermediario: 'badge-amber', desafiador: 'badge-red', sp: 'badge-amber' };

    var mapaHtml = estado.questoes.map(function (it, i) {
      var cls = 'simq-dot';
      if (i === estado.idx) cls += ' atual';
      if (it.resultado === 'ok') cls += ' ok';
      else if (it.resultado === 'rev') cls += ' rev';
      if (it.flag) cls += ' flag';
      return '<button type="button" class="' + cls + '" data-simq-goto="' + i + '" title="Ir para questão ' + (i + 1) + '">' + (i + 1) + (it.flag ? '•' : '') + '</button>';
    }).join('');

    var podeForm = (estado.regra === 'livre' || estado.regra === 'formulas');
    var podeGuru = (estado.regra === 'livre');

    box.innerHTML =
      '<div class="simq-header-bar">' +
        '<div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">' +
          '<strong>Questão ' + (estado.idx + 1) + ' / ' + total + '</strong>' +
          '<span class="badge badge-primary">' + esc(q.modulo) + '</span>' +
          '<span class="badge ' + (clsNivel[q.nivel] || 'badge-primary') + '">' + (rotNivel[q.nivel] || q.nivel) + '</span>' +
          '<span class="text-sec" style="font-size:0.78rem;">⏱ <span id="simq-q-tempo" class="mono">' + fmtTempo(q.tempoSeg) + '</span> nesta questão</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">' +
          '<span class="simq-timer" id="simq-timer-val">' + fmtTempo(estado.segTotalLimite > 0 ? estado.segRestantes : estado.segDecorridos) + '</span>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-pausar">' + (estado.pausado ? '▶ Retomar' : '⏸ Pausar') + '</button>' +
          (podeForm ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-form">Fórmulas</button>' : '') +
          '<button type="button" class="btn btn-amber btn-sm" id="btn-simq-finalizar">Finalizar</button>' +
        '</div>' +
      '</div>' +

      '<div class="simq-progress-track"><div class="simq-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '<div class="simq-mapa">' + mapaHtml + '</div>' +

      (estado.pausado
        ? '<div class="simq-pausa-overlay"><strong>Simulado pausado</strong><p class="text-sec">O cronômetro está parado. Clique em <em>Retomar</em> (ou pressione <kbd>P</kbd>) para continuar.</p><button type="button" class="btn btn-primary" id="btn-simq-retomar-ov">▶ Retomar Simulado</button></div>'
        : (
          '<div class="simq-card-enun">' + fmtMD(q.q) + '</div>' +

          '<details class="simq-rascunho"' + (q.rascunho ? ' open' : '') + '>' +
            '<summary>✎ Rascunho / Memória de cálculo (opcional)</summary>' +
            '<textarea id="simq-rascunho-txt" rows="3" placeholder="Anote dados do enunciado, conversões para o SI, fórmula escolhida e conta...">' + esc(q.rascunho || '') + '</textarea>' +
          '</details>' +

          '<div class="simq-conf-box">' +
            '<span class="simq-conf-lbl">Antes de ver o gabarito, como você se sente?</span>' +
            '<div class="btn-row">' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'baixa' ? ' ativo baixa' : '') + '" data-conf="baixa">Chutei / Travei</button>' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'media' ? ' ativo media' : '') + '" data-conf="media">Dúvida / Parcial</button>' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'alta' ? ' ativo alta' : '') + '" data-conf="alta">Confiante</button>' +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="margin-top:0.85rem;align-items:center;">' +
            '<button type="button" class="btn btn-primary" id="btn-simq-revelar">' + (q.revelou ? 'Ocultar Gabarito' : 'Revelar Gabarito &amp; Resolução') + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-flag">' + (q.flag ? '⚑ Marcada p/ revisar' : '⚐ Marcar p/ revisar (R)') + '</button>' +
            (podeGuru ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-guru">✨ Dica do Guru</button>' : '') +
          '</div>' +

          '<div id="simq-gab-box" class="lst-gab-box" style="display:' + (q.revelou ? 'block' : 'none') + ';margin-top:0.85rem;">' +
            '<strong>Gabarito:</strong> ' + fmtMD(q.gab || '') + (q.res ? '<br>' + fmtMD(q.res) : '') +
          '</div>' +

          '<div id="simq-nota-row" class="btn-row" style="display:' + (q.revelou ? 'flex' : 'none') + ';margin-top:0.85rem;align-items:center;">' +
            '<span class="text-sec" style="font-size:0.82rem;font-weight:700;">Seu resultado:</span>' +
            '<button type="button" class="btn ' + (q.resultado === 'ok' ? 'btn-primary' : 'btn-outline') + ' btn-sm" id="btn-simq-ok">✓ Acertei</button>' +
            '<button type="button" class="btn ' + (q.resultado === 'rev' ? 'btn-amber' : 'btn-outline') + ' btn-sm" id="btn-simq-rev">↺ Preciso revisar</button>' +
          '</div>'
        )
      ) +

      '<div class="simq-nav-rodape">' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-prev"' + (estado.idx === 0 ? ' disabled' : '') + '>← Anterior</button>' +
        '<span class="text-sec" style="font-size:0.8rem;">' + respondidas + ' de ' + total + ' avaliadas</span>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-simq-next">' + (estado.idx === total - 1 ? 'Ver Diagnóstico →' : 'Próxima →') + '</button>' +
      '</div>';

    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(box);

    box.querySelectorAll('[data-simq-goto]').forEach(function (b) {
      b.addEventListener('click', function () {
        estado.idx = parseInt(b.getAttribute('data-simq-goto'), 10) || 0;
        renderQuestao();
      });
    });

    var bPause = document.getElementById('btn-simq-pausar');
    if (bPause) bPause.addEventListener('click', function () { estado.pausado = !estado.pausado; renderQuestao(); });
    var bRet = document.getElementById('btn-simq-retomar-ov');
    if (bRet) bRet.addEventListener('click', function () { estado.pausado = false; renderQuestao(); });
    var bForm = document.getElementById('btn-simq-form');
    if (bForm) bForm.addEventListener('click', abrirModalFormulas);
    var bFin = document.getElementById('btn-simq-finalizar');
    if (bFin) bFin.addEventListener('click', function () { finalizar(false); });
    var bPrev = document.getElementById('btn-simq-prev');
    if (bPrev) bPrev.addEventListener('click', function () { if (estado.idx > 0) { estado.idx--; renderQuestao(); } });
    var bNext = document.getElementById('btn-simq-next');
    if (bNext) bNext.addEventListener('click', function () {
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else finalizar(false);
    });

    if (estado.pausado) return;

    var txtR = document.getElementById('simq-rascunho-txt');
    if (txtR) txtR.addEventListener('input', function () { q.rascunho = txtR.value; });

    box.querySelectorAll('[data-conf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        q.confianca = btn.getAttribute('data-conf');
        renderQuestao();
      });
    });

    var bFlag = document.getElementById('btn-simq-flag');
    if (bFlag) bFlag.addEventListener('click', function () { q.flag = !q.flag; renderQuestao(); });

    var bRev = document.getElementById('btn-simq-revelar');
    if (bRev) bRev.addEventListener('click', function () { q.revelou = !q.revelou; renderQuestao(); });

    var bGuru = document.getElementById('btn-simq-guru');
    if (bGuru) bGuru.addEventListener('click', function () {
      if (window.CFIS_GURU && window.CFIS_GURU.perguntarSobre) {
        window.CFIS_GURU.perguntarSobre(String(q.q || '').replace(/<[^>]+>/g, ' '));
      }
    });

    var bOk = document.getElementById('btn-simq-ok');
    if (bOk) bOk.addEventListener('click', function () {
      q.resultado = 'ok';
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    var bErr = document.getElementById('btn-simq-rev');
    if (bErr) bErr.addEventListener('click', function () {
      q.resultado = 'rev';
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    atualizarTimerUI();
  }

  function finalizar(porTempo) {
    pararTimer();
    document.getElementById('simq-setup').style.display = 'none';
    document.getElementById('simq-run').style.display = 'none';
    var res = document.getElementById('simq-resumo');
    res.style.display = 'block';

    var total = estado.questoes.length;
    var acertos = estado.questoes.filter(function (q) { return q.resultado === 'ok'; }).length;
    var revisar = estado.questoes.filter(function (q) { return q.resultado === 'rev'; }).length;
    var brancos = total - acertos - revisar;
    var pct = total ? Math.round((acertos / total) * 100) : 0;
    var tMed = total ? Math.round(estado.segDecorridos / total) : 0;

    // Diagnóstico metacognitivo
    var errosConfiantes = estado.questoes.filter(function (q) { return q.confianca === 'alta' && q.resultado === 'rev'; }).length;
    var chutesFelizes = estado.questoes.filter(function (q) { return q.confianca === 'baixa' && q.resultado === 'ok'; }).length;

    var porMod = {};
    var porNivel = { basico: { ok: 0, tot: 0, lbl: 'Básico' }, intermediario: { ok: 0, tot: 0, lbl: 'Intermediário' }, desafiador: { ok: 0, tot: 0, lbl: 'Desafiador' }, sp: { ok: 0, tot: 0, lbl: 'Sit. Problema' } };
    estado.questoes.forEach(function (q) {
      if (!porMod[q.modulo]) porMod[q.modulo] = { ok: 0, rev: 0, tot: 0, tempo: 0 };
      porMod[q.modulo].tot++;
      porMod[q.modulo].tempo += (q.tempoSeg || 0);
      if (q.resultado === 'ok') porMod[q.modulo].ok++;
      if (q.resultado === 'rev') porMod[q.modulo].rev++;
      if (porNivel[q.nivel]) {
        porNivel[q.nivel].tot++;
        if (q.resultado === 'ok') porNivel[q.nivel].ok++;
      }
    });

    salvarHist({
      data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      modo: estado.nomeSessao,
      mods: estado.modsAtivos.map(function (m) { return m.toUpperCase(); }),
      acertos: acertos,
      total: total,
      pct: pct,
      tempo: estado.segDecorridos,
      errosConfiantes: errosConfiantes
    });

    var cardsMod = Object.keys(porMod).sort().map(function (m) {
      var st = porMod[m];
      var p = st.tot ? Math.round((st.ok / st.tot) * 100) : 0;
      var cls = p >= 75 ? 'badge-green' : (p >= 50 ? 'badge-amber' : 'badge-red');
      return (
        '<div class="simq-stat-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + esc(m) + '</strong><span class="badge ' + cls + '">' + p + '%</span></div>' +
          '<div class="mod-progresso-barra" style="margin:0.45rem 0;"><span class="mod-progresso-fill" style="width:' + p + '%;background:' + (p >= 75 ? 'var(--green)' : (p >= 50 ? '#D97706' : '#DC2626')) + ';"></span></div>' +
          '<div class="text-sec" style="font-size:0.78rem;margin-bottom:0.45rem;">' + st.ok + '/' + st.tot + ' acertos • ⏱ ' + fmtTempo(st.tempo) + '</div>' +
          (p < 75 ? '<a class="btn btn-outline btn-sm" href="saiba-mais.html?mod=' + esc(m.toLowerCase()) + '">Revisar no Saiba Mais →</a>' : '') +
        '</div>'
      );
    }).join('');

    var niveisHtml = Object.keys(porNivel).filter(function (k) { return porNivel[k].tot > 0; }).map(function (k) {
      var nv = porNivel[k];
      var p = Math.round((nv.ok / nv.tot) * 100);
      return '<div class="simq-nivel-pill"><strong>' + nv.lbl + ':</strong> ' + nv.ok + '/' + nv.tot + ' (' + p + '%)</div>';
    }).join('');

    var erradas = estado.questoes.filter(function (q) { return q.resultado !== 'ok'; });
    var printRevHtml = erradas.length ? (
      '<div class="simq-print-rev">' +
        '<h3>Caderno de Revisão (' + erradas.length + ' itens)</h3>' +
        erradas.map(function (q, i) {
          return '<div class="lst-item"><div class="lst-item-topo"><strong>' + (i + 1) + '.</strong> <span class="badge badge-primary">' + esc(q.modulo) + '</span>' +
            (q.confianca === 'alta' && q.resultado === 'rev' ? ' <span class="badge badge-red">Ponto cego</span>' : '') +
            '</div><div class="lst-item-enun">' + fmtMD(q.q) + '</div>' +
            '<div class="lst-gab-box"><strong>Gabarito:</strong> ' + fmtMD(q.gab || '') + (q.res ? '<br>' + fmtMD(q.res) : '') + '</div></div>';
        }).join('') +
      '</div>'
    ) : '';

    res.innerHTML =
      '<div class="form-no-print">' +
        '<span class="kicker">' + (porTempo ? 'Tempo Esgotado • ' : '') + 'Diagnóstico • ' + esc(estado.nomeSessao) + '</span>' +
        '<h2 class="tela-titulo" style="font-size:1.75rem;">' + pct + '% de domínio (' + acertos + '/' + total + ' acertos)</h2>' +
        '<div class="simq-kpis">' +
          '<div class="simq-kpi"><span class="simq-kpi-val">' + fmtTempo(estado.segDecorridos) + '</span><span>Tempo total</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val">' + fmtTempo(tMed) + '</span><span>Média / questão</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val" style="color:' + (errosConfiantes ? '#DC2626' : 'var(--green-hover)') + ';">' + errosConfiantes + '</span><span>Erros confiantes</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val" style="color:#D97706;">' + chutesFelizes + '</span><span>Acertos no chute</span></div>' +
        '</div>' +
        ((errosConfiantes > 0 || chutesFelizes > 0) ? (
          '<div class="simq-meta-alerta">' +
            (errosConfiantes > 0 ? '<div><strong>⚠ ' + errosConfiantes + ' ponto(s) cego(s):</strong> questões marcadas como <em>Confiante</em> em que houve erro — priorize revisá-las primeiro!</div>' : '') +
            (chutesFelizes > 0 ? '<div><strong>💡 ' + chutesFelizes + ' acerto(s) frágil(eis):</strong> acertou no chute/travado — vale refazer para consolidar.</div>' : '') +
          '</div>'
        ) : '') +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin:0.85rem 0;">' + niveisHtml + '</div>' +
        '<div class="simq-res-grid">' + cardsMod + '</div>' +
        '<div class="btn-row" style="margin-top:1.1rem;flex-wrap:wrap;">' +
          (erradas.length ? '<button type="button" class="btn btn-amber" id="btn-simq-refazer">↻ Refazer ' + erradas.length + ' p/ revisar</button>' : '') +
          (erradas.length ? '<button type="button" class="btn btn-outline" id="btn-simq-imprimir-rev">Imprimir Caderno de Revisão</button>' : '') +
          '<button type="button" class="btn btn-primary" id="btn-simq-novo">Novo Simulado</button>' +
          '<a class="btn btn-outline" href="formulas.html">Folha de Fórmulas</a>' +
        '</div>' +
      '</div>' +
      printRevHtml;

    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(res);

    var bRef = document.getElementById('btn-simq-refazer');
    if (bRef) bRef.addEventListener('click', function () {
      estado.questoes = erradas.map(function (q) {
        return { modulo: q.modulo, nivel: q.nivel, q: q.q, gab: q.gab, res: q.res, revelou: false, resultado: '', confianca: '', flag: false, rascunho: '', tempoSeg: 0 };
      });
      estado.idx = 0;
      estado.nomeSessao = 'Revisão Focada';
      estado.segDecorridos = 0;
      estado.segTotalLimite = estado.questoes.length * 120;
      estado.segRestantes = estado.segTotalLimite;
      estado.pausado = false;
      res.style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      renderQuestao();
      iniciarTimer();
    });

    var bImp = document.getElementById('btn-simq-imprimir-rev');
    if (bImp) bImp.addEventListener('click', function () { window.print(); });

    document.getElementById('btn-simq-novo').addEventListener('click', function () {
      res.style.display = 'none';
      document.getElementById('simq-setup').style.display = 'block';
      renderHistorico();
    });
  }

  function aplicarPreset(key) {
    var p = PRESETS[key] || PRESETS.aquecimento;
    estado.preset = key;
    document.querySelectorAll('[data-simq-preset]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-simq-preset') === key);
    });
    document.getElementById('simq-n-bas').value = p.bas;
    document.getElementById('simq-n-int').value = p.int;
    document.getElementById('simq-n-des').value = p.des;
    document.getElementById('simq-min').value = p.min;
    document.getElementById('simq-regra').value = p.regra;
    document.getElementById('simq-progressivo').checked = p.prog;
    document.getElementById('simq-incluir-sp').checked = p.sp;
  }

  function iniciar() {
    var chks = Array.from(document.querySelectorAll('[data-simq-mod]:checked'));
    if (!chks.length) {
      if (window.CFIS) window.CFIS.mostrarAviso('Selecione pelo menos 1 módulo.');
      return;
    }
    var nBas = Math.max(0, parseInt(document.getElementById('simq-n-bas').value, 10) || 0);
    var nInt = Math.max(0, parseInt(document.getElementById('simq-n-int').value, 10) || 0);
    var nDes = Math.max(0, parseInt(document.getElementById('simq-n-des').value, 10) || 0);
    var minLim = Math.max(0, parseInt(document.getElementById('simq-min').value, 10) || 0);
    var regra = document.getElementById('simq-regra').value;
    var prog = document.getElementById('simq-progressivo').checked;
    var incSp = document.getElementById('simq-incluir-sp').checked;
    var mods = chks.map(function (c) { return c.getAttribute('data-simq-mod'); });

    Promise.all(mods.map(carregarBanco)).then(function (bancos) {
      var pBas = [], pInt = [], pDes = [], pSp = [];
      bancos.forEach(function (D, i) {
        if (!D) return;
        var cod = mods[i].toUpperCase();
        (D.banco || []).forEach(function (b) {
          var item = { modulo: cod, nivel: b.nivel, q: b.q, gab: b.gab, res: b.res, revelou: false, resultado: '', confianca: '', flag: false, rascunho: '', tempoSeg: 0 };
          if (b.nivel === 'basico') pBas.push(item);
          else if (b.nivel === 'intermediario') pInt.push(item);
          else pDes.push(item);
        });
        if (incSp && Array.isArray(D.situacoesProblema)) {
          D.situacoesProblema.forEach(function (sp) {
            pSp.push({ modulo: cod, nivel: 'sp', q: '<strong>' + esc(sp.titulo) + ':</strong> ' + sp.texto, gab: sp.tag || 'Parecer técnico', res: sp.parecer || '', revelou: false, resultado: '', confianca: '', flag: false, rascunho: '', tempoSeg: 0 });
          });
        }
      });

      var sel = [].concat(
        shuffle(pBas).slice(0, nBas),
        shuffle(pInt).slice(0, nInt),
        shuffle(pDes).slice(0, nDes)
      );
      if (incSp && pSp.length) sel.push(shuffle(pSp)[0]);
      if (!sel.length) {
        if (window.CFIS) window.CFIS.mostrarAviso('Nenhuma questão encontrada para essa configuração.');
        return;
      }

      if (!prog) sel = shuffle(sel);
      estado.questoes = sel;
      estado.idx = 0;
      estado.regra = regra;
      estado.modsAtivos = mods;
      estado.nomeSessao = (PRESETS[estado.preset] && PRESETS[estado.preset].nome) || 'Simulado';
      estado.pausado = false;
      estado.segDecorridos = 0;
      estado.segTotalLimite = minLim * 60;
      estado.segRestantes = estado.segTotalLimite;

      document.getElementById('simq-setup').style.display = 'none';
      document.getElementById('simq-resumo').style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      renderQuestao();
      iniciarTimer();
    });
  }

  function montarModulos() {
    var wrap = document.getElementById('simq-mods-wrap');
    var est = window.CFIS_ESTRUTURA;
    var soLib = document.getElementById('simq-so-liberados').checked;
    if (!wrap || !est) return;
    var chips = [];
    (est.unidades || []).forEach(function (u) {
      if (u.visivel === false) return;
      if (soLib && window.CFIS && !window.CFIS.unidadeEstaLiberada(u)) return;
      (u.modulos || []).forEach(function (m) {
        if (m.visivel === false) return;
        if (soLib && window.CFIS && !window.CFIS.moduloEstaLiberado(m, u)) return;
        var cod = String(m.id || m.codigo || '').toLowerCase();
        chips.push('<label class="form-check-chip"><input type="checkbox" data-simq-mod="' + esc(cod) + '" checked /> <strong>' + esc(m.codigo) + '</strong></label>');
      });
    });
    wrap.innerHTML =
      '<div style="font-size:0.78rem;font-weight:700;color:var(--text-sec);margin-bottom:0.35rem;">Módulos incluídos:</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + (chips.join('') || '<span class="text-sec" style="font-size:0.82rem;">Nenhum módulo liberado.</span>') + '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    montarModulos();
    aplicarPreset('aquecimento');

    document.querySelectorAll('[data-simq-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () { aplicarPreset(btn.getAttribute('data-simq-preset')); });
    });

    document.getElementById('simq-so-liberados').addEventListener('change', montarModulos);
    document.getElementById('btn-simq-iniciar').addEventListener('click', iniciar);
    document.getElementById('btn-simq-todos').addEventListener('click', function () {
      var all = Array.from(document.querySelectorAll('[data-simq-mod]'));
      var todosMarc = all.every(function (c) { return c.checked; });
      all.forEach(function (c) { c.checked = !todosMarc; });
    });
    document.getElementById('btn-simq-ver-hist').addEventListener('click', function () {
      var c = document.getElementById('simq-hist-card');
      var vis = c.style.display === 'none';
      c.style.display = vis ? 'block' : 'none';
      if (vis) renderHistorico();
    });
    var mForm = document.getElementById('simq-modal-form');
    if (mForm) {
      mForm.addEventListener('click', function (ev) { if (ev.target === mForm) fecharModalFormulas(); });
      document.getElementById('btn-simq-fechar-form').addEventListener('click', fecharModalFormulas);
    }

    // Atalhos de teclado durante execução
    document.addEventListener('keydown', function (ev) {
      var run = document.getElementById('simq-run');
      if (!run || run.style.display === 'none') return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      if (ev.key === 'Escape') { fecharModalFormulas(); return; }
      if (ev.key === 'p' || ev.key === 'P') { estado.pausado = !estado.pausado; renderQuestao(); return; }
      if (estado.pausado) return;
      var q = estado.questoes[estado.idx];
      if (!q) return;
      if (ev.key === 'ArrowRight' && estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else if (ev.key === 'ArrowLeft' && estado.idx > 0) { estado.idx--; renderQuestao(); }
      else if (ev.key === 'r' || ev.key === 'R') { q.flag = !q.flag; renderQuestao(); }
      else if (ev.key === ' ') { ev.preventDefault(); q.revelou = !q.revelou; renderQuestao(); }
    });
  });
})();
