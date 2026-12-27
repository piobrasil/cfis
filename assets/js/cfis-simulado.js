/* =========================================================================
   CFIS — Simulado / Quiz Interativo Cronometrado
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11)
   ========================================================================= */
(function () {
  'use strict';

  var questoes = [];
  var idx = 0;
  var resultados = [];
  var timerId = null;
  var segRestantes = 0;
  var segDecorridos = 0;
  var revelou = false;

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtMD(txt) {
    return String(txt || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function fmtTempo(s) {
    var m = Math.floor(s / 60);
    var r = s % 60;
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
    if (timerId) { clearInterval(timerId); timerId = null; }
  }

  function atualizarTimerUI() {
    var el = document.getElementById('simq-timer-val');
    if (!el) return;
    if (segRestantes > 0) {
      el.textContent = fmtTempo(segRestantes);
      el.classList.toggle('alerta', segRestantes <= 60);
    } else {
      el.textContent = fmtTempo(segDecorridos);
      el.classList.remove('alerta');
    }
  }

  function finalizar() {
    pararTimer();
    document.getElementById('simq-setup').style.display = 'none';
    document.getElementById('simq-run').style.display = 'none';
    var res = document.getElementById('simq-resumo');
    res.style.display = 'block';

    var acertos = resultados.filter(function (r) { return r === 'ok'; }).length;
    var revisar = resultados.filter(function (r) { return r === 'rev'; }).length;
    var puladas = questoes.length - acertos - revisar;
    var pct = questoes.length ? Math.round((acertos / questoes.length) * 100) : 0;

    var porMod = {};
    questoes.forEach(function (q, i) {
      if (!porMod[q.modulo]) porMod[q.modulo] = { ok: 0, rev: 0, tot: 0 };
      porMod[q.modulo].tot++;
      if (resultados[i] === 'ok') porMod[q.modulo].ok++;
      if (resultados[i] === 'rev') porMod[q.modulo].rev++;
    });

    var cardsMod = Object.keys(porMod).sort().map(function (m) {
      var st = porMod[m];
      var mLow = m.toLowerCase();
      var p = st.tot ? Math.round((st.ok / st.tot) * 100) : 0;
      return (
        '<div class="simq-stat-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + esc(m) + '</strong><span class="badge ' + (p >= 70 ? 'badge-green' : 'badge-amber') + '">' + p + '%</span></div>' +
          '<div class="text-sec" style="font-size:0.8rem;margin:0.25rem 0 0.5rem;">' + st.ok + ' acertos • ' + st.rev + ' p/ revisar (' + st.tot + ' questões)</div>' +
          (st.ok < st.tot ? '<a class="btn btn-outline btn-sm" href="saiba-mais.html?mod=' + esc(mLow) + '">Revisar no Saiba Mais →</a>' : '') +
        '</div>'
      );
    }).join('');

    res.innerHTML =
      '<span class="kicker">Resultado do Simulado</span>' +
      '<h2 class="tela-titulo" style="font-size:1.65rem;">' + pct + '% de acerto (' + acertos + '/' + questoes.length + ')</h2>' +
      '<p class="text-sec" style="margin-top:0.25rem;">Tempo total: <strong>' + fmtTempo(segDecorridos) + '</strong> • Marcaram "Preciso revisar": <strong>' + revisar + '</strong> • Em branco: <strong>' + puladas + '</strong></p>' +
      '<div class="simq-res-grid">' + cardsMod + '</div>' +
      '<div class="btn-row" style="margin-top:1.1rem;">' +
        '<button type="button" class="btn btn-primary" id="btn-simq-novo">Novo Simulado</button>' +
        '<a class="btn btn-outline" href="formulas.html">Abrir Folha de Fórmulas</a>' +
        '<a class="btn btn-outline" href="index.html">Voltar ao Início</a>' +
      '</div>';

    document.getElementById('btn-simq-novo').addEventListener('click', function () {
      res.style.display = 'none';
      document.getElementById('simq-setup').style.display = 'block';
    });
  }

  function renderQuestao() {
    var box = document.getElementById('simq-run');
    if (!box) return;
    if (idx >= questoes.length) { finalizar(); return; }
    revelou = false;
    var q = questoes[idx];
    var pct = Math.round(((idx) / questoes.length) * 100);
    var rotNivel = { basico: 'Básico', intermediario: 'Intermediário', desafiador: 'Desafiador' };
    var clsNivel = { basico: 'badge-green', intermediario: 'badge-amber', desafiador: 'badge-red' };

    box.innerHTML =
      '<div class="simq-header-bar">' +
        '<div><strong>Questão ' + (idx + 1) + ' de ' + questoes.length + '</strong> &nbsp;<span class="badge badge-primary">' + esc(q.modulo) + '</span> <span class="badge ' + (clsNivel[q.nivel] || 'badge-primary') + '">' + (rotNivel[q.nivel] || q.nivel) + '</span></div>' +
        '<div style="display:flex;align-items:center;gap:0.6rem;">' +
          '<span class="simq-timer" id="simq-timer-val">' + fmtTempo(segRestantes > 0 ? segRestantes : segDecorridos) + '</span>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-encerrar">Encerrar</button>' +
        '</div>' +
      '</div>' +
      '<div class="simq-progress-track"><div class="simq-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '<div class="simq-card-enun">' + fmtMD(q.q) + '</div>' +
      '<div class="btn-row">' +
        '<button type="button" class="btn btn-primary" id="btn-simq-revelar">Ver Gabarito &amp; Resolução</button>' +
        '<button type="button" class="btn btn-outline" id="btn-simq-guru">✨ Dica do Guru</button>' +
      '</div>' +
      '<div id="simq-gab-box" class="lst-gab-box" style="display:none;margin-top:0.85rem;">' +
        '<strong>Gabarito:</strong> ' + fmtMD(q.gab || '') + '<br>' + fmtMD(q.res || '') +
      '</div>' +
      '<div id="simq-nota-row" class="btn-row" style="display:none;margin-top:0.85rem;">' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-simq-ok">✓ Acertei</button>' +
        '<button type="button" class="btn btn-amber btn-sm" id="btn-simq-rev">↺ Preciso revisar</button>' +
      '</div>';

    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(box);

    document.getElementById('btn-simq-encerrar').addEventListener('click', finalizar);
    document.getElementById('btn-simq-revelar').addEventListener('click', function () {
      revelou = true;
      document.getElementById('simq-gab-box').style.display = 'block';
      document.getElementById('simq-nota-row').style.display = 'flex';
      if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(document.getElementById('simq-gab-box'));
    });
    document.getElementById('btn-simq-guru').addEventListener('click', function () {
      if (window.CFIS_GURU && window.CFIS_GURU.perguntarSobre) {
        window.CFIS_GURU.perguntarSobre(String(q.q || '').replace(/<[^>]+>/g, ' '));
      }
    });
    document.getElementById('btn-simq-ok').addEventListener('click', function () {
      resultados[idx] = 'ok'; idx++; renderQuestao();
    });
    document.getElementById('btn-simq-rev').addEventListener('click', function () {
      resultados[idx] = 'rev'; idx++; renderQuestao();
    });
  }

  function iniciar() {
    var chks = Array.from(document.querySelectorAll('[data-simq-mod]:checked'));
    if (!chks.length) {
      if (window.CFIS) window.CFIS.mostrarAviso('Selecione pelo menos 1 módulo.');
      return;
    }
    var qtd = parseInt(document.getElementById('simq-qtd').value, 10) || 10;
    var nivel = document.getElementById('simq-nivel').value;
    var limite = parseInt(document.getElementById('simq-tempo').value, 10) || 0;
    var mods = chks.map(function (c) { return c.getAttribute('data-simq-mod'); });

    Promise.all(mods.map(carregarBanco)).then(function (bancos) {
      var pool = [];
      bancos.forEach(function (D, i) {
        if (!D || !Array.isArray(D.banco)) return;
        var cod = mods[i].toUpperCase();
        D.banco.forEach(function (b) {
          if (nivel === 'misto' || b.nivel === nivel) {
            pool.push({ modulo: cod, nivel: b.nivel, q: b.q, gab: b.gab, res: b.res });
          }
        });
      });
      if (!pool.length) {
        if (window.CFIS) window.CFIS.mostrarAviso('Nenhuma questão encontrada para esse filtro.');
        return;
      }
      questoes = shuffle(pool).slice(0, Math.min(qtd, pool.length));
      resultados = new Array(questoes.length);
      idx = 0;
      segDecorridos = 0;
      segRestantes = limite;

      document.getElementById('simq-setup').style.display = 'none';
      document.getElementById('simq-resumo').style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      renderQuestao();

      pararTimer();
      timerId = setInterval(function () {
        segDecorridos++;
        if (limite > 0) {
          segRestantes = Math.max(0, segRestantes - 1);
          if (segRestantes === 0) { finalizar(); return; }
        }
        atualizarTimerUI();
      }, 1000);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var wrap = document.getElementById('simq-mods-wrap');
    var est = window.CFIS_ESTRUTURA;
    if (wrap && est && Array.isArray(est.unidades)) {
      var chips = [];
      est.unidades.forEach(function (u) {
        (u.modulos || []).forEach(function (m) {
          if (m.visivel === false) return;
          var cod = String(m.id || m.codigo || '').toLowerCase();
          chips.push('<label class="form-check-chip"><input type="checkbox" data-simq-mod="' + esc(cod) + '" checked /> <strong>' + esc(m.codigo) + '</strong></label>');
        });
      });
      wrap.innerHTML =
        '<div style="font-size:0.78rem;font-weight:700;color:var(--text-sec);margin-bottom:0.35rem;">Módulos incluídos:</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + chips.join('') + '</div>';
    }
    document.getElementById('btn-simq-iniciar').addEventListener('click', iniciar);
    document.getElementById('btn-simq-todos').addEventListener('click', function () {
      var all = Array.from(document.querySelectorAll('[data-simq-mod]'));
      var todosMarc = all.every(function (c) { return c.checked; });
      all.forEach(function (c) { c.checked = !todosMarc; });
      this.textContent = todosMarc ? 'Marcar todos' : 'Desmarcar todos';
    });
  });
})();
