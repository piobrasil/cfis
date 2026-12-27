/* =========================================================================
   CFIS — Painel "Meu Progresso" & Download Offline Completo (PWA)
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

  function baixarTudoOffline(btn, statusEl) {
    if (!('caches' in window)) {
      if (statusEl) statusEl.textContent = 'Este navegador não suporta Cache Storage offline.';
      return;
    }
    var base = (window.CFIS && window.CFIS.getBase) ? window.CFIS.getBase() : './';
    var ns = getPrefixoNs();
    var cacheName = ns + '-offline-manual-v1';
    if (btn) btn.disabled = true;
    if (statusEl) statusEl.textContent = 'Obtendo lista de arquivos...';

    fetch(base + 'dados/offline-assets.json', { cache: 'no-cache' })
      .then(function (r) { return r.json(); })
      .then(function (urls) {
        if (!Array.isArray(urls) || !urls.length) throw new Error('Lista vazia');
        return caches.open(cacheName).then(function (cache) {
          var feitos = 0;
          var total = urls.length;
          function next(i) {
            if (i >= total) {
              if (statusEl) statusEl.textContent = '✓ ' + feitos + ' / ' + total + ' arquivos salvos para estudo 100% offline!';
              if (btn) { btn.disabled = false; btn.textContent = 'Atualizar Cache Offline'; }
              return;
            }
            var u = base + urls[i].replace(/^\.\//, '');
            return fetch(u, { cache: 'no-cache' })
              .then(function (res) {
                if (res && res.ok) { feitos++; return cache.put(u, res); }
              })
              .catch(function () {})
              .then(function () {
                if (statusEl) statusEl.textContent = 'Baixando... ' + Math.round(((i + 1) / total) * 100) + '% (' + (i + 1) + '/' + total + ')';
                return next(i + 1);
              });
          }
          return next(0);
        });
      })
      .catch(function () {
        if (statusEl) statusEl.textContent = 'Não foi possível baixar agora (verifique sua conexão HTTP/HTTPS).';
        if (btn) btn.disabled = false;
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
    var ultimoHtml = '';
    try {
      var ns = getPrefixoNs();
      var rawU = window.sessionStorage.getItem(ns + '_ultimo_modulo');
      if (rawU) {
        var uo = JSON.parse(rawU);
        if (uo && uo.url) {
          ultimoHtml = '<a class="btn btn-primary btn-sm" href="' + esc(base + uo.url) + '">Continuar: ' + esc(uo.nome || 'Último módulo') + ' →</a>';
        }
      }
    } catch (e) {}

    corpo.innerHTML =
      '<div class="prog-resumo-topo">' +
        '<div>' +
          '<div class="prog-media-num">' + media + '%</div>' +
          '<div class="text-sec" style="font-size:0.8rem;">progresso médio nos ' + nMods + ' módulos</div>' +
        '</div>' +
        '<div class="btn-row">' + ultimoHtml + '</div>' +
      '</div>' +
      '<div class="prog-lista">' + blocos + '</div>' +
      '<div class="prog-offline-box">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;">' +
          '<strong>Estudo 100% Offline (PWA)</strong>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-prog-offline">Baixar tudo offline</button>' +
        '</div>' +
        '<div id="prog-offline-status" class="text-sec" style="font-size:0.78rem;margin-top:0.25rem;">Salva todos os módulos, simuladores, bancos e guias Saiba Mais neste dispositivo.</div>' +
      '</div>' +
      '<div class="prog-acoes-rodape">' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-prog-export">Exportar JSON</button>' +
          '<label class="btn btn-outline btn-sm" style="cursor:pointer;">Importar JSON<input type="file" id="inp-prog-import" accept="application/json" style="display:none;" /></label>' +
        '</div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-prog-reset" style="color:var(--red);border-color:var(--red-border);">Zerar progresso</button>' +
      '</div>';

    var bOff = document.getElementById('btn-prog-offline');
    if (bOff) bOff.addEventListener('click', function () {
      baixarTudoOffline(bOff, document.getElementById('prog-offline-status'));
    });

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
            '<div><span class="kicker">Estudo Autônomo</span><h3 class="card-title">Meu Progresso &amp; Offline</h3></div>' +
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
