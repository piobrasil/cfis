/* =========================================================================
   CFIS — Lightbox Global (Botão Ampliar em Figuras & Gráficos SVG)
   Extraído de cfis-core.js • Auto-carregado • 100% Offline
   ========================================================================= */
(function () {
  'use strict';

  function getConfig() {
    return window.CFIS_CONFIG || { sigla: 'CFIS' };
  }

  function getPaginaAtual() {
    return (document.body && document.body.getAttribute('data-pagina')) || 'index.html';
  }

  var CFIS = window.CFIS || {};
  /* =======================================================================
     LIGHTBOX GLOBAL: BOTÃO "AMPLIAR" EM FIGURAS / GRÁFICOS SVG
     Funciona automaticamente em módulos, exercícios, Saiba Mais e .fig-zoomavel
     Suporta execução sincronizada de animações/etapas dentro do modal
     ======================================================================= */
  var _figModalState = {
    el: null, zoom: 100, baseW: 0, trigger: null, svgBox: null, zoomWrap: null, zoomBtn: null,
    titEl: null, legEl: null, animBar: null, animBtn: null, animInd: null, animBadge: null,
    origSvg: null, origFig: null, origAnimBtn: null, origInd: null, origBadge: null
  };

  function clonarSvgParaModal(svgEl) {
    var clone = svgEl.cloneNode(true);
    clone.classList.remove('fig-zoomavel');
    clone.removeAttribute('style');
    clone.removeAttribute('width');
    clone.removeAttribute('height');
    return clone;
  }

  function sincronizarAnimacaoModal() {
    if (!_figModalState.el || !_figModalState.origSvg) return;
    var clone = clonarSvgParaModal(_figModalState.origSvg);
    _figModalState.svgBox.innerHTML = '';
    _figModalState.svgBox.appendChild(clone);

    if (_figModalState.origInd && _figModalState.animInd) {
      _figModalState.animInd.textContent = _figModalState.origInd.textContent || '';
      _figModalState.animInd.style.display = _figModalState.animInd.textContent.trim() ? '' : 'none';
    } else if (_figModalState.animInd) {
      _figModalState.animInd.textContent = '';
      _figModalState.animInd.style.display = 'none';
    }

    if (_figModalState.origBadge && _figModalState.animBadge) {
      _figModalState.animBadge.innerHTML = _figModalState.origBadge.innerHTML || '';
      _figModalState.animBadge.style.display = _figModalState.animBadge.innerHTML.trim() ? '' : 'none';
      if (!_figModalState.animBadge.querySelector('.katex') && _figModalState.animBadge.textContent.indexOf('$') >= 0) {
        CFIS.renderizarMath(_figModalState.animBadge);
      }
    } else if (_figModalState.animBadge) {
      _figModalState.animBadge.innerHTML = '';
      _figModalState.animBadge.style.display = 'none';
    }
  }

  function avancarAnimacaoModal() {
    if (!_figModalState.origAnimBtn) return;
    _figModalState.origAnimBtn.click();
    sincronizarAnimacaoModal();
    window.setTimeout(function () {
      if (_figModalState.el && _figModalState.el.classList.contains('aberto') && _figModalState.origAnimBtn) {
        sincronizarAnimacaoModal();
      }
    }, 20);
  }

  function obterTituloFigura(svgEl, figEl) {
    var aria = svgEl ? String(svgEl.getAttribute('aria-label') || '').trim() : '';
    if (aria) return aria;
    var attrTit = figEl ? String(figEl.getAttribute('data-fig-titulo') || '').trim() : '';
    if (attrTit) return attrTit;
    var cap = figEl ? figEl.querySelector('figcaption') : null;
    if (cap) {
      var capTxt = String(cap.textContent || '').replace(/\s+/g, ' ').trim();
      if (capTxt) return capTxt;
    }
    if (figEl && figEl.classList.contains('ex-diagrama')) {
      var card = figEl.closest('.exercicio-card');
      var badge = card ? card.querySelector('.badge') : null;
      if (badge) {
        var bTxt = String(badge.textContent || '').replace(/\s+/g, ' ').trim();
        if (bTxt) return 'Diagrama • ' + bTxt;
      }
    }
    return 'Figura / Gráfico';
  }

  function garantirModalFigura() {
    if (_figModalState.el) return _figModalState.el;
    var sigla = (getConfig && getConfig().sigla) || 'CFIS';
    var modal = document.createElement('div');
    modal.id = 'cfis-fig-modal';
    modal.className = 'cfis-fig-modal';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('aria-labelledby', 'cfis-fig-modal-titulo');
    modal.innerHTML =
      '<div class="cfis-fig-dialog">' +
        '<div class="cfis-fig-header">' +
          '<div class="cfis-fig-titulo-wrap">' +
            '<span class="cfis-fig-kicker">Visualização Ampliada • ' + sigla + '</span>' +
            '<div class="cfis-fig-titulo" id="cfis-fig-modal-titulo">Figura / Gráfico</div>' +
          '</div>' +
          '<div class="cfis-fig-controles">' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="out" aria-label="Diminuir zoom em 10%">−</button>' +
            '<span class="cfis-fig-zoom-lbl" id="cfis-fig-zoom-wrap">' +
              '<button type="button" class="cfis-fig-zoom-btn" id="cfis-fig-zoom-btn" title="Clique para digitar um valor de zoom (25% a 500%)" aria-label="Zoom atual — clique para digitar outro valor">100%</button>' +
            '</span>' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="in" aria-label="Aumentar zoom em 10%">+</button>' +
            '<button type="button" class="btn btn-outline btn-sm" data-fig-zoom="reset" title="Ajustar à tela (100%)">Ajustar</button>' +
            '<button type="button" class="btn btn-primary btn-sm" data-fig-fechar>✕ Fechar / Voltar</button>' +
          '</div>' +
        '</div>' +
        '<div class="cfis-fig-stage">' +
          '<div class="cfis-fig-canvas" id="cfis-fig-canvas"></div>' +
          '<div class="cfis-fig-anim-bar" id="cfis-fig-anim-bar" style="display:none;">' +
            '<div class="cfis-fig-anim-badge" id="cfis-fig-anim-badge"></div>' +
            '<div class="cfis-fig-anim-ctrl">' +
              '<button type="button" class="btn btn-primary btn-sm cfis-fig-anim-btn" id="cfis-fig-anim-next">▶ Próxima etapa</button>' +
              '<span class="cfis-fig-anim-ind" id="cfis-fig-anim-ind"></span>' +
              '<span class="cfis-fig-anim-hint">Clique no gráfico, → ou Espaço para avançar</span>' +
            '</div>' +
          '</div>' +
          '<div class="cfis-fig-legenda" id="cfis-fig-legenda"></div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    _figModalState.el = modal;
    _figModalState.svgBox = modal.querySelector('#cfis-fig-canvas');
    _figModalState.zoomWrap = modal.querySelector('#cfis-fig-zoom-wrap');
    _figModalState.zoomBtn = modal.querySelector('#cfis-fig-zoom-btn');
    _figModalState.titEl = modal.querySelector('#cfis-fig-modal-titulo');
    _figModalState.legEl = modal.querySelector('#cfis-fig-legenda');
    _figModalState.animBar = modal.querySelector('#cfis-fig-anim-bar');
    _figModalState.animBtn = modal.querySelector('#cfis-fig-anim-next');
    _figModalState.animInd = modal.querySelector('#cfis-fig-anim-ind');
    _figModalState.animBadge = modal.querySelector('#cfis-fig-anim-badge');

    function restaurarBotaoZoom() {
      if (!_figModalState.zoomWrap) return;
      _figModalState.zoomWrap.innerHTML = '';
      _figModalState.zoomBtn.textContent = _figModalState.zoom + '%';
      _figModalState.zoomWrap.appendChild(_figModalState.zoomBtn);
    }

    function aplicarZoom(val) {
      var num = Number(val);
      if (!isFinite(num)) num = _figModalState.zoom;
      var z = Math.round(Math.max(25, Math.min(500, num)));
      _figModalState.zoom = z;
      _figModalState.zoomBtn.textContent = z + '%';
      if (z === 100) {
        _figModalState.svgBox.classList.add('fit');
        _figModalState.svgBox.style.width = '';
        _figModalState.svgBox.style.maxWidth = '';
      } else {
        _figModalState.svgBox.classList.remove('fit');
        if (_figModalState.baseW > 0) {
          _figModalState.svgBox.style.width = Math.round(_figModalState.baseW * z / 100) + 'px';
          _figModalState.svgBox.style.maxWidth = 'none';
        } else {
          _figModalState.svgBox.style.width = Math.round(92 * z / 100) + '%';
          _figModalState.svgBox.style.maxWidth = Math.round(1320 * z / 100) + 'px';
        }
      }
      restaurarBotaoZoom();
    }

    function abrirEdicaoZoom() {
      if (!_figModalState.zoomWrap) return;
      var inp = document.createElement('input');
      inp.type = 'number';
      inp.className = 'cfis-fig-zoom-input';
      inp.min = '25';
      inp.max = '500';
      inp.step = '1';
      inp.value = String(_figModalState.zoom);
      inp.setAttribute('aria-label', 'Digite o valor de zoom em porcentagem');

      var finalizado = false;
      function confirmarEdicao() {
        if (finalizado) return;
        finalizado = true;
        var raw = String(inp.value || '').replace('%', '').replace(',', '.').trim();
        var parsed = parseFloat(raw);
        if (isFinite(parsed)) {
          aplicarZoom(parsed);
        } else {
          restaurarBotaoZoom();
        }
      }
      function cancelarEdicao() {
        if (finalizado) return;
        finalizado = true;
        restaurarBotaoZoom();
      }

      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          ev.stopPropagation();
          confirmarEdicao();
          window.setTimeout(function () {
            if (_figModalState.zoomBtn && _figModalState.zoomBtn.isConnected) {
              _figModalState.zoomBtn.focus();
            }
          }, 0);
        } else if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          cancelarEdicao();
          window.setTimeout(function () {
            if (_figModalState.zoomBtn && _figModalState.zoomBtn.isConnected) {
              _figModalState.zoomBtn.focus();
            }
          }, 0);
        }
      });
      inp.addEventListener('blur', confirmarEdicao);

      _figModalState.zoomWrap.innerHTML = '';
      _figModalState.zoomWrap.appendChild(inp);
      inp.focus();
      inp.select();
    }

    _figModalState.zoomBtn.addEventListener('click', abrirEdicaoZoom);
    _figModalState.animBtn.addEventListener('click', avancarAnimacaoModal);
    _figModalState.svgBox.addEventListener('click', function () {
      if (_figModalState.origAnimBtn) avancarAnimacaoModal();
    });

    function fechar() {
      if (!modal.classList.contains('aberto')) return false;
      restaurarBotaoZoom();
      modal.classList.remove('aberto');
      modal.classList.remove('tem-anim');
      document.body.classList.remove('cfis-fig-lock');
      _figModalState.origSvg = null;
      _figModalState.origFig = null;
      _figModalState.origAnimBtn = null;
      _figModalState.origInd = null;
      _figModalState.origBadge = null;
      if (_figModalState.trigger && typeof _figModalState.trigger.focus === 'function') {
        _figModalState.trigger.focus();
      }
      _figModalState.trigger = null;
      return true;
    }

    modal.addEventListener('click', function (ev) {
      if (ev.target === modal) { fechar(); return; }
      var btnClose = ev.target && ev.target.closest ? ev.target.closest('[data-fig-fechar]') : null;
      if (btnClose) { fechar(); return; }
      var btnZ = ev.target && ev.target.closest ? ev.target.closest('[data-fig-zoom]') : null;
      if (btnZ) {
        var ac = btnZ.getAttribute('data-fig-zoom');
        if (ac === 'in') aplicarZoom(_figModalState.zoom + 10);
        else if (ac === 'out') aplicarZoom(_figModalState.zoom - 10);
        else aplicarZoom(100);
      }
    });

    document.addEventListener('keydown', function (ev) {
      if (!modal.classList.contains('aberto')) return;
      var tag = ev.target && ev.target.tagName ? ev.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea') return;
      if (ev.key === '+' || ev.key === '=') {
        ev.preventDefault();
        aplicarZoom(_figModalState.zoom + 10);
      } else if (ev.key === '-' || ev.key === '_') {
        ev.preventDefault();
        aplicarZoom(_figModalState.zoom - 10);
      } else if (ev.key === '0') {
        ev.preventDefault();
        aplicarZoom(100);
      } else if (ev.key === 'ArrowRight' && _figModalState.origAnimBtn) {
        ev.preventDefault();
        avancarAnimacaoModal();
      } else if ((ev.key === ' ' || ev.code === 'Space') && _figModalState.origAnimBtn && tag !== 'button') {
        ev.preventDefault();
        avancarAnimacaoModal();
      }
    });

    _figModalState.aplicarZoom = aplicarZoom;
    _figModalState.fechar = fechar;
    return modal;
  }

  function fecharModalFigura() {
    if (_figModalState.fechar) return _figModalState.fechar();
    return false;
  }

  function abrirModalFigura(svgEl, figEl, triggerEl) {
    if (!svgEl) return;
    var modal = garantirModalFigura();
    _figModalState.trigger = triggerEl || null;
    _figModalState.origSvg = svgEl;
    _figModalState.origFig = figEl || null;

    var animKey = figEl ? figEl.getAttribute('data-anim') : '';
    var origAnimBtn = figEl ? figEl.querySelector('[data-anim-step]') : null;
    if (!origAnimBtn && animKey) {
      origAnimBtn = document.querySelector('[data-anim-step="' + animKey + '"]');
    }
    var origInd = figEl ? figEl.querySelector('.ilustra-passo-ind') : null;
    if (!origInd && animKey) {
      origInd = document.getElementById('ind-' + animKey);
    }
    var origBadge = figEl ? figEl.querySelector('.ilustra-latex-badge') : null;
    if (!origBadge && animKey) {
      origBadge = document.getElementById('ltx-' + animKey);
    }

    _figModalState.origAnimBtn = origAnimBtn || null;
    _figModalState.origInd = origInd || null;
    _figModalState.origBadge = origBadge || null;

    var temAnim = !!origAnimBtn;
    modal.classList.toggle('tem-anim', temAnim);
    _figModalState.svgBox.classList.toggle('anim-ativo', temAnim);
    _figModalState.svgBox.setAttribute('title', temAnim ? 'Clique no gráfico para avançar a etapa da animação' : '');
    _figModalState.animBar.style.display = temAnim ? '' : 'none';
    sincronizarAnimacaoModal();

    var cap = figEl ? figEl.querySelector('figcaption') : null;
    _figModalState.titEl.textContent = obterTituloFigura(svgEl, figEl);
    if (cap && cap.innerHTML.trim()) {
      _figModalState.legEl.innerHTML = cap.innerHTML;
      _figModalState.legEl.style.display = '';
      CFIS.renderizarMath(_figModalState.legEl);
    } else {
      _figModalState.legEl.innerHTML = '';
      _figModalState.legEl.style.display = 'none';
    }

    _figModalState.baseW = 0;
    _figModalState.aplicarZoom(100);
    modal.classList.add('aberto');
    document.body.classList.add('cfis-fig-lock');
    var boxRect = _figModalState.svgBox.getBoundingClientRect();
    if (boxRect && boxRect.width > 0) {
      _figModalState.baseW = Math.round(boxRect.width);
    }
    var stage = modal.querySelector('.cfis-fig-stage');
    if (stage) { stage.scrollTop = 0; stage.scrollLeft = 0; }
    var btnClose = modal.querySelector('[data-fig-fechar]');
    if (btnClose) btnClose.focus();
  }

  function iniciarAmpliarFiguras(raiz) {
    var root = raiz || document;
    var seletor = '.conceito-ilustra, .sm-figura, .sm-figura-inline, .ex-diagrama, .fig-zoomavel';
    var icoExpand =
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<polyline points="15 3 21 3 21 9"></polyline>' +
        '<polyline points="9 21 3 21 3 15"></polyline>' +
        '<line x1="21" y1="3" x2="14" y2="10"></line>' +
        '<line x1="3" y1="21" x2="10" y2="14"></line>' +
      '</svg>';

    Array.from(root.querySelectorAll(seletor)).forEach(function (fig) {
      if (fig.getAttribute('data-ampliar-init') === '1') return;
      var svgEl = fig.querySelector(':scope > svg');
      if (!svgEl || svgEl.closest('.katex')) return;
      fig.setAttribute('data-ampliar-init', '1');

      var bar = document.createElement('div');
      bar.className = 'fig-ampliar-bar';
      var hint = document.createElement('span');
      hint.className = 'fig-ampliar-hint';
      hint.textContent = fig.classList.contains('animavel')
        ? 'Clique na figura para animar • Ampliar p/ detalhes'
        : 'Use Ampliar para ver detalhes';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'btn-ampliar-fig';
      btn.setAttribute('aria-label', 'Ampliar figura: ' + obterTituloFigura(svgEl, fig));
      btn.innerHTML = icoExpand + '<span>Ampliar</span>';
      bar.appendChild(hint);
      bar.appendChild(btn);

      fig.insertBefore(bar, fig.firstChild);

      btn.addEventListener('click', function (ev) {
        ev.stopPropagation();
        abrirModalFigura(svgEl, fig, btn);
      });
    });
  }



  window.CFIS_LIGHTBOX = { iniciar: iniciarAmpliarFiguras, fechar: fecharModalFigura };
  if (Array.isArray(window.__cfisLightboxQueue)) {
    window.__cfisLightboxQueue.forEach(function (raiz) { iniciarAmpliarFiguras(raiz); });
    window.__cfisLightboxQueue = [];
  }
})();
