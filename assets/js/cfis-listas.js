/* =========================================================================
   CFIS — Gerador de Listas (PDF) • Aluno + Gabarito
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11)
   ========================================================================= */
(function () {
  'use strict';

  var ultimaLista = [];
  var modoView = 'aluno';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function fmtMD(txt) {
    return String(txt || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  function carregarBanco(cod) {
    var keyGlobal = cod.toUpperCase() + '_QUESTOES';
    if (window[keyGlobal]) return Promise.resolve(window[keyGlobal]);
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'dados/' + cod + '-questoes.js';
      s.onload = function () { resolve(window[keyGlobal] || null); };
      s.onerror = function () { resolve(null); };
      document.body.appendChild(s);
    });
  }

  function renderLista() {
    var out = document.getElementById('lst-output');
    var tabs = document.getElementById('lst-view-tabs');
    var badge = document.getElementById('lst-resumo-badge');
    if (!out) return;

    if (!ultimaLista.length) {
      if (tabs) tabs.style.display = 'none';
      out.innerHTML = '<div class="card text-sec" style="text-align:center;padding:2rem;">Selecione ao menos um módulo e clique em <strong>Gerar Lista</strong>.</div>';
      return;
    }

    if (tabs) tabs.style.display = 'flex';
    if (badge) badge.textContent = ultimaLista.length + (ultimaLista.length === 1 ? ' questão' : ' questões');

    var cfg = window.CFIS_CONFIG || {};
    var titulo = (document.getElementById('lst-titulo').value || 'Lista de Exercícios').trim();
    var turma = (document.getElementById('lst-turma').value || '').trim();
    var data = (document.getElementById('lst-data').value || '').trim();
    var comEspaco = document.getElementById('lst-espaco').checked;
    var isGab = modoView === 'gab';

    var bA = document.getElementById('btn-view-aluno');
    var bG = document.getElementById('btn-view-gab');
    if (bA) bA.className = isGab ? 'btn btn-outline btn-sm' : 'btn btn-primary btn-sm';
    if (bG) bG.className = isGab ? 'btn btn-amber btn-sm' : 'btn btn-outline btn-sm';

    var cabHtml =
      '<div class="lst-sheet-header">' +
        '<div class="lst-sheet-header-row">' +
          '<div>' +
            '<div class="lst-sheet-sigla">' + esc(cfg.titulo || 'CFIS — Central de Física') + (isGab ? ' • <span class="badge badge-amber">GABARITO</span>' : '') + '</div>' +
            '<h2>' + esc(titulo) + '</h2>' +
            '<div class="lst-sheet-meta">' + [turma, data, (cfg.professor && cfg.professor.nome)].filter(Boolean).map(esc).join(' • ') + '</div>' +
          '</div>' +
          (window.CFIS_QR ? '<div class="lst-qr-box"><canvas id="lst-qr-cv" class="lst-qr-canvas" width="64" height="64" aria-label="QR Code para o portal"></canvas><span>Abrir portal</span></div>' : '') +
        '</div>' +
        (!isGab ? (
          '<div class="lst-aluno-campos">' +
            '<div>Nome: ________________________________________</div>' +
            '<div>RA: ___________________ &nbsp; Assinatura: _________________</div>' +
          '</div>'
        ) : '') +
      '</div>';

    var LETRAS = ['A', 'B', 'C', 'D'];
    var corpoHtml = ultimaLista.map(function (q, i) {
      var isObj = Array.isArray(q.alternativas) && q.alternativas.length === 4 && typeof q.correta === 'number';
      var diagHtml = q.diagrama ? '<div class="ex-diagrama" style="margin:0.4rem 0;">' + q.diagrama + '</div>' : '';
      var altsHtml = isObj
        ? '<ol class="lst-alts" style="list-style:none;padding:0.35rem 0 0 0.4rem;margin:0;display:grid;gap:0.2rem;font-size:0.88rem;">' +
            q.alternativas.map(function (alt, ai) {
              var mark = (isGab && ai === q.correta) ? ' style="font-weight:700;color:var(--green,#15803D);"' : '';
              return '<li' + mark + '><strong>' + LETRAS[ai] + ')</strong> ' + fmtMD(alt) + (isGab && ai === q.correta ? ' ✓' : '') + '</li>';
            }).join('') +
          '</ol>'
        : '';
      var resHtml = isGab
        ? '<div class="lst-gab-box"><strong>Gabarito:</strong> ' + (isObj ? (LETRAS[q.correta] + ') ') : '') + fmtMD(q.gab || '') + (q.res ? '<br><span>' + fmtMD(q.res) + '</span>' : '') + '</div>'
        : (comEspaco ? '<div class="lst-espaco-resp"></div>' : '');

      return (
        '<article class="lst-item">' +
          '<div class="lst-item-topo">' +
            '<strong>' + (i + 1) + '.</strong>' +
            '<span class="badge badge-primary">' + esc(q.modulo) + '</span>' +
            '<span class="badge ' + esc(q.badgeCls) + '">' + esc(q.nivelLbl) + '</span>' +
            (isObj ? '<span class="badge" style="border:1px solid var(--border-strong);font-size:0.7rem;">Objetiva</span>' : '') +
          '</div>' +
          '<div class="lst-item-enun">' + fmtMD(q.texto) + '</div>' +
          diagHtml +
          altsHtml +
          resHtml +
        '</article>'
      );
    }).join('');

    out.innerHTML = '<div class="lst-sheet">' + cabHtml + corpoHtml + '</div>';
    var qrCv = document.getElementById('lst-qr-cv');
    if (qrCv && window.CFIS_QR && typeof window.CFIS_QR.renderCanvas === 'function') {
      try {
        window.CFIS_QR.renderCanvas(qrCv, new URL('index.html', window.location.href).href, 64);
      } catch (e) {}
    }
    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(out);
  }

  function gerar() {
    var chks = Array.from(document.querySelectorAll('[data-lst-mod]:checked'));
    if (!chks.length) {
      if (window.CFIS) window.CFIS.mostrarAviso('Selecione pelo menos 1 módulo.');
      return;
    }
    var nBas = Math.max(0, parseInt(document.getElementById('lst-n-bas').value, 10) || 0);
    var nInt = Math.max(0, parseInt(document.getElementById('lst-n-int').value, 10) || 0);
    var nDes = Math.max(0, parseInt(document.getElementById('lst-n-des').value, 10) || 0);
    var nSp = Math.max(0, parseInt(document.getElementById('lst-n-sp').value, 10) || 0);
    var embaralhar = document.getElementById('lst-embaralhar').checked;

    var mods = chks.map(function (c) { return c.getAttribute('data-lst-mod'); });
    Promise.all(mods.map(carregarBanco)).then(function (bancos) {
      var coletadas = [];
      bancos.forEach(function (D, idx) {
        if (!D) return;
        var cod = mods[idx].toUpperCase();
        var lista = Array.isArray(D.banco) ? D.banco : [];
        var pick = function (nivel, n, lbl, cls) {
          var sub = lista.filter(function (b) { return b.nivel === nivel; });
          if (embaralhar) sub = shuffle(sub);
          sub.slice(0, n).forEach(function (item) {
            coletadas.push({ modulo: cod, nivelLbl: lbl, badgeCls: cls, texto: item.q, gab: item.gab, res: item.res, diagrama: item.diagrama || '', alternativas: item.alternativas || null, correta: (typeof item.correta === 'number') ? item.correta : null });
          });
        };
        pick('basico', nBas, 'Básico', 'badge-green');
        pick('intermediario', nInt, 'Intermediário', 'badge-amber');
        pick('desafiador', nDes, 'Desafiador', 'badge-red');

        if (nSp > 0 && Array.isArray(D.situacoesProblema)) {
          var sps = embaralhar ? shuffle(D.situacoesProblema) : D.situacoesProblema.slice();
          sps.slice(0, nSp).forEach(function (sp) {
            coletadas.push({
              modulo: cod,
              nivelLbl: 'SP • ' + (sp.bloom || 'Análise'),
              badgeCls: 'badge-amber',
              texto: '<strong>' + esc(sp.titulo) + ':</strong> ' + sp.texto,
              diagrama: sp.diagrama || '',
              gab: sp.tag || 'Parecer técnico',
              res: sp.parecer || ''
            });
          });
        }
      });

      ultimaLista = embaralhar ? shuffle(coletadas) : coletadas;
      renderLista();
      if (window.CFIS) window.CFIS.mostrarAviso(ultimaLista.length + ' questões prontas para impressão!');
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var wrap = document.getElementById('lst-mods-wrap');
    var est = window.CFIS_ESTRUTURA;
    if (wrap && est && Array.isArray(est.unidades)) {
      var btns = [];
      est.unidades.forEach(function (u) {
        (u.modulos || []).forEach(function (m) {
          if (m.visivel === false) return;
          var cod = String(m.id || m.codigo || '').toLowerCase();
          btns.push('<label class="form-check-chip"><input type="checkbox" data-lst-mod="' + esc(cod) + '"' + (['m0', 'm2', 'm3'].indexOf(cod) >= 0 ? ' checked' : '') + ' /> <strong>' + esc(m.codigo) + '</strong></label>');
        });
      });
      wrap.innerHTML =
        '<div style="font-size:0.78rem;font-weight:700;color:var(--text-sec);margin-bottom:0.35rem;">Módulos incluídos:</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + btns.join('') + '</div>';
    }

    var inpData = document.getElementById('lst-data');
    if (inpData && !inpData.value) inpData.value = new Date().toLocaleDateString('pt-BR');

    document.getElementById('btn-lst-gerar').addEventListener('click', gerar);
    document.getElementById('btn-view-aluno').addEventListener('click', function () { modoView = 'aluno'; renderLista(); });
    document.getElementById('btn-view-gab').addEventListener('click', function () { modoView = 'gab'; renderLista(); });
    document.getElementById('btn-lst-print-topo').addEventListener('click', function () { window.print(); });
    document.getElementById('btn-lst-print-aluno').addEventListener('click', function () {
      modoView = 'aluno'; renderLista();
      window.setTimeout(function () { window.print(); }, 180);
    });
    document.getElementById('btn-lst-print-gab').addEventListener('click', function () {
      modoView = 'gab'; renderLista();
      window.setTimeout(function () { window.print(); }, 180);
    });

    gerar();
  });
})();
