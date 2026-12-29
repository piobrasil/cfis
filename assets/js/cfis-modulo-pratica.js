/* =========================================================================
   CFIS — Motor Compartilhado da Aba "4. Exercícios & Prática"
   Sub-abas laranjas • Exercícios do Professor (senha cfis) • Aluno • SP •
   Banco por Dificuldade (11 Básico / 6 Intermediário / 4 Desafiador = 21)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function fmtMD(txt) {
    return String(txt || '')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function iniciarPratica(opts) {
    var D = opts && opts.dados;
    var chaveFeitos = (opts && opts.storageKey) || 'cfis_banco_feitos_v1';
    if (!D) return;

    function lerFeitos() {
      try { return JSON.parse(localStorage.getItem(chaveFeitos) || '{}') || {}; } catch (e) { return {}; }
    }
    function salvarFeitos(obj) {
      try { localStorage.setItem(chaveFeitos, JSON.stringify(obj)); } catch (e) {}
    }

    function cardQuestao(q, protegerSenha) {
      var diag = q.diagrama ? '<div class="ex-diagrama">' + q.diagrama + '</div>' : '';
      var lockAttr = protegerSenha ? ' data-requer-senha="true"' : '';
      var lockLbl = protegerSenha ? '🔒 Revelar Gabarito / Resolução' : 'Revelar Gabarito / Resolução';
      return (
        '<article class="exercicio-card">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
            '<span class="badge badge-primary">' + q.origem + '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-ask-guru="' + q.id + '">✨ Perguntar ao Guru</button>' +
          '</div>' +
          '<p style="font-size:0.9rem;">' + fmtMD(q.enunciado) + '</p>' +
          diag +
          '<div><button type="button" class="btn btn-outline btn-sm" data-toggle-res="res-' + q.id + '"' + lockAttr + '>' + lockLbl + '</button></div>' +
          '<div id="res-' + q.id + '" class="resolucao-box">' +
            '<strong>' + fmtMD(q.gab) + '</strong><br>' + fmtMD(q.res) +
          '</div>' +
        '</article>'
      );
    }

    var elProf = document.getElementById('ex-panel-professor');
    var elAluno = document.getElementById('ex-panel-aluno');
    var elSp = document.getElementById('ex-panel-sp');
    var elBanco = document.getElementById('banco-lista');
    if (elProf) elProf.innerHTML = (D.professor || []).map(function (q) { return cardQuestao(q, true); }).join('');
    if (elAluno) elAluno.innerHTML = (D.aluno || []).map(function (q) { return cardQuestao(q, false); }).join('');
    if (elSp) {
      elSp.innerHTML = (D.situacoesProblema || []).map(function (sp) {
        return (
          '<article class="sp-card">' +
            '<div class="badges"><span class="badge badge-amber">' + sp.tag + '</span><span class="badge badge-primary">Bloom: ' + sp.bloom + '</span></div>' +
            '<h3 class="card-title" style="margin:0;">' + sp.titulo + '</h3>' +
            '<p class="text-sec" style="font-size:0.9rem;">' + sp.texto + '</p>' +
            (sp.diagrama ? '<div class="ex-diagrama">' + sp.diagrama + '</div>' : '') +
            '<div class="btn-row">' +
              '<button type="button" class="btn btn-outline btn-sm" data-toggle-res="res-' + sp.id + '">Revelar Parecer Técnico &amp; Modelagem</button>' +
              '<button type="button" class="btn btn-amber btn-sm" data-ask-guru="' + sp.id + '">✨ Discutir com o Guru</button>' +
            '</div>' +
            '<div id="res-' + sp.id + '" class="resolucao-box">' + fmtMD(sp.parecer) + '</div>' +
          '</article>'
        );
      }).join('');
    }

    function renderizarBanco(nivel) {
      if (!elBanco) return;
      var feitos = lerFeitos();
      var lista = (D.banco || []).filter(function (b) { return nivel === 'todos' || b.nivel === nivel; });
      var totalFeitos = (D.banco || []).filter(function (b) { return !!feitos[b.id]; }).length;
      var prog = document.getElementById('banco-progresso');
      var nObj = (D.banco || []).filter(function (b) { return Array.isArray(b.alternativas) && b.alternativas.length === 4; }).length;
      if (prog) prog.textContent = totalFeitos + ' / ' + D.banco.length + ' concluídos • ' + nObj + ' objetivas';

      var corNivel = { basico: 'badge-green', intermediario: 'badge-amber', desafiador: 'badge-red' };
      var rotNivel = { basico: 'Básico', intermediario: 'Intermediário', desafiador: 'Desafiador' };

      var LETRAS = ['A', 'B', 'C', 'D'];
      elBanco.innerHTML = lista.map(function (b, idx) {
        var diagBk = b.diagrama ? '<div class="ex-diagrama">' + b.diagrama + '</div>' : '';
        var isObj = Array.isArray(b.alternativas) && b.alternativas.length === 4 && typeof b.correta === 'number';
        var altsHtml = '';
        if (isObj) {
          altsHtml =
            '<div class="mc-opcoes" data-mc-qid="' + b.id + '" data-mc-correta="' + b.correta + '" style="display:grid;gap:0.4rem;margin:0.55rem 0;">' +
              b.alternativas.map(function (alt, ai) {
                return (
                  '<button type="button" class="btn btn-outline btn-sm mc-opt-btn" data-mc-idx="' + ai + '" ' +
                    'style="justify-content:flex-start;text-align:left;white-space:normal;line-height:1.35;padding:0.48rem 0.7rem;">' +
                    '<strong style="min-width:1.35rem;color:var(--primary);">' + LETRAS[ai] + ')</strong>' +
                    '<span>' + fmtMD(alt) + '</span>' +
                  '</button>'
                );
              }).join('') +
            '</div>' +
            '<div class="mc-feedback" id="mc-fb-' + b.id + '" style="font-size:0.82rem;font-weight:700;display:none;margin-bottom:0.35rem;"></div>';
        }
        var votoBtn = (isObj && window.CFIS_ELEICAO && typeof window.CFIS_ELEICAO.abrirQuestao === 'function')
          ? '<button type="button" class="btn btn-outline btn-sm" data-votar-q="' + b.id + '" title="Abrir votação rápida A/B/C/D com QR Code">📊 Votar</button>'
          : '';
        return (
          '<article class="exercicio-card">' +
            '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.4rem;flex-wrap:wrap;">' +
              '<div style="display:flex;gap:0.35rem;align-items:center;flex-wrap:wrap;">' +
                '<span class="badge ' + corNivel[b.nivel] + '">#' + (idx + 1) + ' • ' + rotNivel[b.nivel] + '</span>' +
                (isObj ? '<span class="badge badge-primary">Objetiva</span>' : '') +
              '</div>' +
              '<label class="check-feito"><input type="checkbox" data-feito-id="' + b.id + '"' + (feitos[b.id] ? ' checked' : '') + ' /> Feito</label>' +
            '</div>' +
            '<p style="font-size:0.9rem;">' + fmtMD(b.q) + '</p>' +
            diagBk +
            altsHtml +
            '<div class="btn-row">' +
              '<button type="button" class="btn btn-outline btn-sm" data-toggle-res="res-bk-' + b.id + '">Gabarito</button>' +
              votoBtn +
              '<button type="button" class="btn btn-outline btn-sm" data-ask-guru="' + b.id + '">✨ Guru</button>' +
            '</div>' +
            '<div id="res-bk-' + b.id + '" class="resolucao-box"><strong>' + (isObj ? (LETRAS[b.correta] + ') ') : '') + fmtMD(b.gab) + '</strong><br>' + fmtMD(b.res) + '</div>' +
          '</article>'
        );
      }).join('');

      if (window.CFIS) window.CFIS.renderizarMath(elBanco);
    }

    renderizarBanco('todos');
    var painelPratica = document.querySelector('[data-panel="pratica"]');
    if (window.CFIS) {
      window.CFIS.renderizarMath(painelPratica);
      if (typeof window.CFIS.iniciarAmpliarFiguras === 'function') {
        window.CFIS.iniciarAmpliarFiguras(painelPratica);
      }
    }

    document.querySelectorAll('.ex-subtab[data-ex-tab]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var alvo = btn.getAttribute('data-ex-tab');
        document.querySelectorAll('.ex-subtab').forEach(function (b) { b.classList.toggle('ativo', b === btn); });
        document.querySelectorAll('.ex-subpanel').forEach(function (p) { p.classList.toggle('ativo', p.id === 'ex-panel-' + alvo); });
      });
    });

    document.querySelectorAll('[data-nivel]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        document.querySelectorAll('[data-nivel]').forEach(function (b) {
          b.className = (b === btn) ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm';
        });
        renderizarBanco(btn.getAttribute('data-nivel'));
      });
    });

    if (elBanco) {
      elBanco.addEventListener('change', function (ev) {
        var id = ev.target && ev.target.getAttribute('data-feito-id');
        if (!id) return;
        var feitos = lerFeitos();
        feitos[id] = ev.target.checked;
        salvarFeitos(feitos);
        var tot = (D.banco || []).filter(function (b) { return !!feitos[b.id]; }).length;
        var prog = document.getElementById('banco-progresso');
        var nObjC = (D.banco || []).filter(function (b) { return Array.isArray(b.alternativas) && b.alternativas.length === 4; }).length;
        if (prog) prog.textContent = tot + ' / ' + D.banco.length + ' concluídos • ' + nObjC + ' objetivas';
        document.dispatchEvent(new CustomEvent('cfis:progresso-atualizado', { detail: { storageKey: chaveFeitos, feitos: tot } }));
      });

      elBanco.addEventListener('click', function (ev) {
        var optBtn = ev.target && ev.target.closest ? ev.target.closest('.mc-opt-btn') : null;
        if (optBtn) {
          var wrap = optBtn.closest('.mc-opcoes');
          if (!wrap) return;
          var qid = wrap.getAttribute('data-mc-qid');
          var correta = parseInt(wrap.getAttribute('data-mc-correta'), 10);
          var escolhida = parseInt(optBtn.getAttribute('data-mc-idx'), 10);
          var fb = document.getElementById('mc-fb-' + qid);
          var resBox = document.getElementById('res-bk-' + qid);
          var letras = ['A', 'B', 'C', 'D'];
          wrap.querySelectorAll('.mc-opt-btn').forEach(function (b) {
            var bi = parseInt(b.getAttribute('data-mc-idx'), 10);
            b.style.borderColor = '';
            b.style.background = '';
            b.style.color = '';
            if (bi === correta) {
              b.style.borderColor = 'var(--green, #15803D)';
              b.style.background = 'rgba(21,128,61,0.12)';
            } else if (bi === escolhida && escolhida !== correta) {
              b.style.borderColor = 'var(--red, #B91C1C)';
              b.style.background = 'rgba(185,28,28,0.12)';
            }
          });
          if (fb) {
            fb.style.display = 'block';
            if (escolhida === correta) {
              fb.style.color = 'var(--green, #15803D)';
              fb.textContent = '✓ Resposta correta! Alternativa ' + letras[correta] + '.';
              var chk = elBanco.querySelector('input[data-feito-id="' + qid + '"]');
              if (chk && !chk.checked) {
                chk.checked = true;
                chk.dispatchEvent(new Event('change', { bubbles: true }));
              }
            } else {
              fb.style.color = 'var(--red, #B91C1C)';
              fb.textContent = '✗ Você marcou ' + letras[escolhida] + '. A correta é ' + letras[correta] + ' — veja a resolução abaixo.';
            }
          }
          if (resBox && !resBox.classList.contains('aberto')) resBox.classList.add('aberto');
          return;
        }
        var vBtn = ev.target && ev.target.closest ? ev.target.closest('[data-votar-q]') : null;
        if (vBtn && window.CFIS_ELEICAO && typeof window.CFIS_ELEICAO.abrirQuestao === 'function') {
          var vId = vBtn.getAttribute('data-votar-q');
          var qObj = (D.banco || []).find(function (b) { return b.id === vId; });
          if (qObj && Array.isArray(qObj.alternativas)) {
            window.CFIS_ELEICAO.abrirQuestao({
              titulo: String(qObj.q || '').replace(/<[^>]+>/g, ' ').slice(0, 140),
              opcoes: qObj.alternativas.map(function (a) { return String(a).replace(/<[^>]+>/g, ''); })
            });
          }
        }
      });
    }

    document.addEventListener('click', function (ev) {
      var gbtn = ev.target && ev.target.closest ? ev.target.closest('[data-ask-guru]') : null;
      if (!gbtn || !window.CFIS_GURU) return;
      var qid = gbtn.getAttribute('data-ask-guru');
      var all = [].concat(D.professor || [], D.aluno || [], D.situacoesProblema || [], D.banco || []);
      var found = all.find(function (item) { return item.id === qid; });
      if (found) {
        var txt = (found.enunciado || found.texto || found.q || '').replace(/<[^>]+>/g, ' ');
        window.CFIS_GURU.perguntarSobre(txt);
      }
    });
  }

  window.CFIS_PRATICA = { iniciar: iniciarPratica };
})();
