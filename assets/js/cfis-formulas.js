/* =========================================================================
   CFIS — Folha de Fórmulas Imprimível (dinâmica a partir de CFIS_ESTRUTURA)
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11)
   ========================================================================= */
(function () {
  'use strict';

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render() {
    var est = window.CFIS_ESTRUTURA;
    var cfg = window.CFIS_CONFIG || {};
    var grid = document.getElementById('form-grid');
    var filt = document.getElementById('form-filtros');
    var ph = document.getElementById('form-print-header');
    if (!est || !grid || !filt) return;

    if (ph) {
      ph.innerHTML =
        '<strong>' + esc(cfg.titulo || 'CFIS — Central de Física') + '</strong> • Folha de Fórmulas • ' +
        esc((cfg.professor && cfg.professor.nome) || 'Prof. Dr. Pedro Ivo Brasil') + ' • ' + esc(est.ano || '');
    }

    var unidades = (est.unidades || []).filter(function (u) { return u.visivel !== false; });
    var selecionadas = {};
    var apenasLiberadas = false;
    var incluirResgate = true;
    var incluirQr = true;

    unidades.forEach(function (u) { selecionadas[u.id] = true; });

    function montarFiltros() {
      var chips = unidades.map(function (u) {
        return '<label class="form-check-chip"><input type="checkbox" data-form-u="' + esc(u.id) + '"' + (selecionadas[u.id] ? ' checked' : '') + ' /> U' + esc(u.numero) + ' • ' + esc(u.titulo) + '</label>';
      }).join('');
      filt.innerHTML =
        '<div style="display:flex;flex-wrap:wrap;gap:0.45rem;margin-top:0.85rem;align-items:center;">' +
          chips +
          '<label class="form-check-chip amber"><input type="checkbox" id="chk-form-lib"' + (apenasLiberadas ? ' checked' : '') + ' /> Só unidades liberadas</label>' +
          '<label class="form-check-chip"><input type="checkbox" id="chk-form-resg"' + (incluirResgate ? ' checked' : '') + ' /> Incluir revisão matemática</label>' +
          '<label class="form-check-chip"><input type="checkbox" id="chk-form-qr"' + (incluirQr ? ' checked' : '') + ' /> QR-Codes</label>' +
        '</div>';

      filt.querySelectorAll('[data-form-u]').forEach(function (inp) {
        inp.addEventListener('change', function () {
          selecionadas[inp.getAttribute('data-form-u')] = inp.checked;
          montarFolha();
        });
      });
      var cLib = document.getElementById('chk-form-lib');
      if (cLib) cLib.addEventListener('change', function () { apenasLiberadas = cLib.checked; montarFolha(); });
      var cResg = document.getElementById('chk-form-resg');
      if (cResg) cResg.addEventListener('change', function () { incluirResgate = cResg.checked; montarFolha(); });
      var cQr = document.getElementById('chk-form-qr');
      if (cQr) cQr.addEventListener('change', function () { incluirQr = cQr.checked; montarFolha(); });
    }

    function montarFolha() {
      var html = '';
      var revMap = est.revisaoPorModulo || {};
      var count = 0;

      unidades.forEach(function (u) {
        if (!selecionadas[u.id]) return;
        if (apenasLiberadas && window.CFIS && !window.CFIS.unidadeEstaLiberada(u)) return;
        (u.modulos || []).forEach(function (m) {
          if (m.visivel === false) return;
          if (apenasLiberadas && window.CFIS && !window.CFIS.moduloEstaLiberado(m, u)) return;
          var cod = String(m.id || m.codigo || '').toLowerCase();
          var rev = revMap[cod];
          if (!rev) return;
          count++;

          var sint = (rev.sintese || []).map(function (ln) { return '<li>' + ln + '</li>'; }).join('');
          var resg = (incluirResgate && rev.resgate && rev.resgate.length)
            ? '<div class="formula-resgate"><div class="formula-resgate-tit">Revisão rápida</div><ul>' +
              rev.resgate.map(function (ln) { return '<li>' + ln + '</li>'; }).join('') +
              '</ul></div>'
            : '';
          var qrHtml = (incluirQr && window.CFIS_QR && m.arquivo)
            ? '<div class="formula-qr-wrap"><canvas class="formula-qr-canvas" data-qr-url="' + esc(m.arquivo) + '" width="56" height="56" aria-label="QR Code para ' + esc(m.codigo) + '"></canvas><span>Escaneie para abrir <strong>' + esc(m.codigo) + '</strong> com simuladores e <em>Saiba Mais</em></span></div>'
            : '';

          html +=
            '<article class="formula-card">' +
              '<div class="formula-card-topo">' +
                '<span class="mod-cod">' + esc(m.codigo) + '</span>' +
                '<h2>' + esc(m.titulo) + '</h2>' +
                '<a class="formula-link form-no-print" href="' + esc(m.arquivo || '#') + '" title="Abrir módulo">Abrir →</a>' +
              '</div>' +
              '<ul class="formula-lista">' + sint + '</ul>' +
              resg +
              qrHtml +
            '</article>';
        });
      });

      grid.innerHTML = count
        ? html
        : '<div class="card text-sec" style="grid-column:1/-1;text-align:center;">Nenhum módulo selecionado com os filtros atuais.</div>';

      if (incluirQr && window.CFIS_QR && typeof window.CFIS_QR.renderCanvas === 'function') {
        grid.querySelectorAll('canvas[data-qr-url]').forEach(function (cv) {
          try {
            var fullUrl = new URL(cv.getAttribute('data-qr-url'), window.location.href).href;
            window.CFIS_QR.renderCanvas(cv, fullUrl, 56);
          } catch (e) {}
        });
      }

      if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(grid);
    }

    montarFiltros();
    montarFolha();

    var p1 = document.getElementById('btn-form-print');
    var p2 = document.getElementById('btn-form-imprimir-hero');
    if (p1) p1.addEventListener('click', function () { window.print(); });
    if (p2) p2.addEventListener('click', function () { window.print(); });
  }

  document.addEventListener('DOMContentLoaded', render);
})();
