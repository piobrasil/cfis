/* =========================================================================
   CFIS — Painel "Meu Progresso"
   Carregado sob demanda por cfis-core.js • Compatível com CFIS e CFIS2
   ========================================================================= */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function getPrefixoNs() {
    var sigla = (window.CFIS_CONFIG && window.CFIS_CONFIG.sigla) || 'CFIS';
    return String(sigla).toLowerCase().indexOf('ii') >= 0 ? 'cfis2' : 'cfis';
  }

  function coletarBackup() {
    var ns = getPrefixoNs() + '_';
    var dados = {};
    try {
      for (var i = 0; i < window.localStorage.length; i++) {
        var k = window.localStorage.key(i);
        if (k && k.indexOf(ns) === 0 && (k.indexOf('progresso') >= 0 || k.indexOf('banco') >= 0)) {
          dados[k] = window.localStorage.getItem(k);
        }
      }
    } catch (e) {}
    return {
      app: ns.replace('_', ''),
      exportadoEm: new Date().toISOString(),
      chaves: dados
    };
  }

  function atualizarStatusOffline() {
    var linha = document.getElementById('prog-offline-linha');
    if (!linha) return;
    if ((window.location.protocol !== 'https:' && window.location.protocol !== 'http:') || !('caches' in window)) {
      linha.style.display = 'none';
      return;
    }
    var prefixo = getPrefixoNs() + '-offline-';
    caches.keys()
      .then(function (keys) {
        var atual = keys.filter(function (k) { return k.indexOf(prefixo) === 0; }).sort().pop();
        if (!atual) {
          linha.className = 'prog-offline-linha';
          linha.innerHTML = '<span class="prog-dot" aria-hidden="true"></span><span>Salvando arquivos para acesso offline…</span>';
          return null;
        }
        return caches.open(atual).then(function (cache) { return cache.keys(); });
      })
      .then(function (itens) {
        if (!itens) return;
        if (itens.length > 0) {
          linha.className = 'prog-offline-linha pronto';
          linha.innerHTML = '<span class="prog-dot" aria-hidden="true"></span><span>Offline pronto (' + itens.length + ' arquivos em cache automático)</span>';
        } else {
          linha.className = 'prog-offline-linha';
          linha.innerHTML = '<span class="prog-dot" aria-hidden="true"></span><span>Salvando arquivos para acesso offline…</span>';
        }
      })
      .catch(function () {
        linha.style.display = 'none';
      });
  }

  function renderizarConteudo() {
    var corpo = document.getElementById('modal-prog-corpo');
    if (!corpo || !window.CFIS || !window.CFIS.progresso) return;

    var est = window.CFIS_ESTRUTURA || { unidades: [] };
    var base = window.CFIS.getBase();
    var somaPct = 0, nMods = 0;
    var blocos = '';

    (est.unidades || []).forEach(function (u) {
      if (u.visivel === false) return;
      var linhas = '';
      (u.modulos || []).forEach(function (m) {
        if (m.visivel === false) return;
        var r = window.CFIS.progresso.resumoModulo(m.codigo);
        somaPct += r.percentual;
        nMods++;
        linhas +=
          '<div class="prog-mod-row">' +
            '<div class="prog-mod-info">' +
              '<a href="' + esc(base + (m.arquivo || '#')) + '"><strong>' + esc(m.codigo) + '</strong> ' + esc(m.titulo) + '</a>' +
              '<span class="prog-mod-det">Slides: ' + r.slidesVistos + ' • Saiba Mais: ' + r.saibaRevisados + '/' + r.saibaTotal + ' • Banco: ' + r.bancoFeitos + '/' + r.bancoTotal + '</span>' +
            '</div>' +
            '<div class="prog-mod-bar-wrap">' +
              '<div class="mod-progresso-barra"><span class="mod-progresso-fill" style="width:' + r.percentual + '%;"></span></div>' +
              '<span class="mod-progresso-txt">' + r.percentual + '%</span>' +
            '</div>' +
          '</div>';
      });
      if (linhas) {
        blocos += '<div class="prog-unit"><div class="prog-unit-tit">Unidade ' + esc(u.numero) + ' • ' + esc(u.titulo) + '</div>' + linhas + '</div>';
      }
    });

    var media = nMods ? Math.round(somaPct / nMods) : 0;
    var ns = getPrefixoNs();

    var diagHtml = '';
    try {
      var errosArr = JSON.parse(window.localStorage.getItem(ns + '_simulado_erros_v1') || '[]') || [];
      if (errosArr.length > 0) {
        var porMod = {};
        errosArr.forEach(function (er) {
          var mCod = String(er.modulo || er.mod || '').toLowerCase();
          if (!/^m\d+$/.test(mCod)) return;
          porMod[mCod] = (porMod[mCod] || 0) + 1;
        });
        var ranking = Object.keys(porMod).sort(function (a, b) { return porMod[b] - porMod[a]; }).slice(0, 4);
        if (ranking.length) {
          var chips = ranking.map(function (mc) {
            var nE = porMod[mc];
            return '<a class="badge badge-amber" style="text-decoration:none;padding:0.28rem 0.55rem;" href="' + esc(base + 'saiba-mais.html?mod=' + mc + '#t1') + '">' +
              esc(mc.toUpperCase()) + ' • ' + nE + (nE === 1 ? ' revisão' : ' revisões') + ' → Saiba Mais</a>';
          }).join('');
          diagHtml =
            '<div style="margin:0.8rem 0;padding:0.7rem 0.85rem;border:1px solid var(--amber-border, #FDE68A);background:var(--amber-soft, #FFFBEB);border-radius:10px;">' +
              '<div style="font-size:0.78rem;font-weight:800;color:var(--text-main);margin-bottom:0.4rem;">🎯 Diagnóstico do Simulado — tópicos recomendados para revisar (' + errosArr.length + ' itens):</div>' +
              '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + chips + '</div>' +
            '</div>';
        }
      }
    } catch (e) {}

    var ultimoHtml = '';
    try {
      var rawU = window.sessionStorage.getItem(ns + '_ultimo_modulo');
      if (rawU) {
        var uo = JSON.parse(rawU);
        if (uo && uo.url) {
          ultimoHtml = '<a class="btn btn-primary btn-sm" href="' + esc(base + uo.url) + '">Continuar: ' + esc(uo.nome || 'Último módulo') + ' →</a>';
        }
      }
    } catch (e) {}

    var diagHtml = '';
    if (window.CFIS && typeof window.CFIS.obterDiagnosticoEstudo === 'function') {
      var d = window.CFIS.obterDiagnosticoEstudo();
      var labTot = 0, labOk = 0, chips = '';
      (d.modulos || []).forEach(function (mm) {
        if (mm.labTent > 0) {
          labTot += mm.labTent;
          labOk += mm.labAcertos;
          var cls = mm.labTaxa >= 70 ? 'ok' : 'warn';
          chips += '<span class="prog-diag-chip ' + cls + '">' + esc(mm.codigo) + ': ' + mm.labAcertos + '/' + mm.labTent + ' (' + mm.labTaxa + '%)</span>';
        }
      });
      var labGeral = labTot > 0 ? Math.round((labOk / labTot) * 100) + '%' : '—';
      var weakMod = (d.modulos || []).slice().sort(function (a, b) {
        var va = a.labTaxa != null ? a.labTaxa : a.percentual;
        var vb = b.labTaxa != null ? b.labTaxa : b.percentual;
        return va - vb;
      })[0];
      diagHtml =
        '<div class="prog-diag-card">' +
          '<div class="prog-diag-head">' +
            '<strong style="font-size:0.86rem;color:var(--primary);">Diagnóstico Rápido (Simulado &amp; Desafios)</strong>' +
            (d.totalErrosSimulado > 0 ? '<a class="btn btn-amber btn-sm" href="' + esc(base + 'simulado.html') + '">Revisar ' + d.totalErrosSimulado + ' erro(s) →</a>' : '') +
          '</div>' +
          '<div class="prog-diag-grid">' +
            '<div class="prog-diag-stat"><div class="prog-diag-num">' + labGeral + '</div><div class="prog-diag-lbl">Acerto nos Desafios (' + labOk + '/' + labTot + ')</div></div>' +
            '<div class="prog-diag-stat"><div class="prog-diag-num">' + d.totalErrosSimulado + '</div><div class="prog-diag-lbl">Questões p/ reforçar no Simulado</div></div>' +
            '<div class="prog-diag-stat"><div class="prog-diag-num">' + (weakMod ? esc(weakMod.codigo) : '—') + '</div><div class="prog-diag-lbl">Prioridade sugerida</div></div>' +
          '</div>' +
          (chips ? '<div class="prog-diag-chips">' + chips + '</div>' : '<div class="text-sec" style="font-size:0.75rem;">Resolva desafios nos laboratórios para acompanhar sua taxa de acerto por módulo.</div>') +
        '</div>';
    }

    corpo.innerHTML =
      '<div class="prog-resumo-topo">' +
        '<div>' +
          '<div class="prog-media-num">' + media + '%</div>' +
          '<div class="text-sec" style="font-size:0.8rem;">progresso médio nos ' + nMods + ' módulos</div>' +
        '</div>' +
        '<div class="btn-row">' + ultimoHtml + '</div>' +
      '</div>' +
      diagHtml +
      diagHtml +
      '<div class="prog-lista">' + blocos + '</div>' +
      '<div id="prog-offline-linha" class="prog-offline-linha">' +
        '<span class="prog-dot" aria-hidden="true"></span><span>Verificando cache offline…</span>' +
      '</div>' +
      '<div class="prog-acoes-rodape">' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-prog-export">Exportar JSON</button>' +
          '<label class="btn btn-outline btn-sm" style="cursor:pointer;">Importar JSON<input type="file" id="inp-prog-import" accept="application/json" style="display:none;" /></label>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-prog-reset" style="color:var(--red);border-color:var(--red-border);">Zerar progresso</button>' +
      '</div>';

    atualizarStatusOffline();

    var bExp = document.getElementById('btn-prog-export');
    if (bExp) bExp.addEventListener('click', function () {
      var blob = new Blob([JSON.stringify(coletarBackup(), null, 2)], { type: 'application/json' });
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = getPrefixoNs() + '-progresso-' + new Date().toISOString().slice(0, 10) + '.json';
      a.click();
      window.CFIS.mostrarAviso('Backup de progresso exportado!');
    });

    var inpImp = document.getElementById('inp-prog-import');
    if (inpImp) inpImp.addEventListener('change', function () {
      var file = inpImp.files && inpImp.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        try {
          var obj = JSON.parse(String(reader.result || '{}'));
          if (!obj || !obj.chaves) throw new Error('Formato inválido');
          Object.keys(obj.chaves).forEach(function (k) {
            if (typeof obj.chaves[k] === 'string') window.localStorage.setItem(k, obj.chaves[k]);
          });
          document.dispatchEvent(new CustomEvent('cfis:progresso-atualizado', { detail: {} }));
          renderizarConteudo();
          window.CFIS.mostrarAviso('Progresso importado com sucesso!');
        } catch (err) {
          window.CFIS.mostrarAviso('Arquivo JSON inválido.');
        }
      };
      reader.readAsText(file);
    });

    var bReset = document.getElementById('btn-prog-reset');
    if (bReset) bReset.addEventListener('click', function () {
      window.CFIS.confirmar('Zerar todos os slides vistos e tópicos Saiba Mais revisados? (Os exercícios do banco podem ser desmarcados ou apagados.)', {
        titulo: 'Zerar progresso local',
        confirmarTexto: 'Zerar',
        perigoso: true
      }).then(function (ok) {
        if (!ok) return;
        window.CFIS.progresso.resetar();
        renderizarConteudo();
        window.CFIS.mostrarAviso('Progresso local zerado.');
      });
    });
  }

  function fechar() {
    var f = document.getElementById('modal-progresso-fundo');
    if (f) f.classList.remove('aberto');
  }

  function abrir() {
    var f = document.getElementById('modal-progresso-fundo');
    if (!f) {
      f = document.createElement('div');
      f.id = 'modal-progresso-fundo';
      f.className = 'modal-fundo';
      f.innerHTML =
        '<div id="modal-progresso-caixa" class="modal-caixa modal-prog-caixa" role="dialog" aria-modal="true" aria-label="Meu Progresso">' +
          '<div class="modal-topo">' +
            '<div><span class="kicker">Estudo Autônomo</span><h3 class="card-title">Meu Progresso</h3></div>' +
            '<button id="btn-fechar-prog" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
          '<div id="modal-prog-corpo"></div>' +
        '</div>';
      document.body.appendChild(f);
      f.addEventListener('click', fechar);
      document.getElementById('modal-progresso-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
      document.getElementById('btn-fechar-prog').addEventListener('click', fechar);
    }
    renderizarConteudo();
    f.classList.add('aberto');
  }

  window.CFIS_PROGRESSO_UI = { abrir: abrir, fechar: fechar };
})();
