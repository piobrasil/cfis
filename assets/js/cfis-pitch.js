/* =========================================================================
   CFIS — Pitch & Guia Interativo do Estudante (CFIS / CFIS II)
   100% offline • Exemplos LIVE • Carrossel • Overlay • Claro/Escuro • Projetor
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function byId(id) { return document.getElementById(id); }

  function isCFIS2() {
    var cfg = window.CFIS_CONFIG || {};
    var sigla = String(cfg.sigla || '');
    return /II|2/.test(sigla);
  }

  function fmtBr(v, dec) {
    if (window.CFIS && typeof window.CFIS.fmtBr === 'function') {
      return window.CFIS.fmtBr(v, dec);
    }
    var n = Number(v);
    if (!Number.isFinite(n)) return '—';
    return n.toFixed(dec == null ? 2 : dec).replace('.', ',');
  }

  function parseNumeroBr(str) {
    if (typeof str === 'number') return Number.isFinite(str) ? str : NaN;
    if (str === null || str === undefined) return NaN;
    var s = String(str).trim().replace(/\s+/g, '');
    if (!s) return NaN;
    if (s.indexOf(',') !== -1 && s.indexOf('.') !== -1) {
      if (s.lastIndexOf(',') > s.lastIndexOf('.')) {
        s = s.replace(/\./g, '').replace(',', '.');
      } else {
        s = s.replace(/,/g, '');
      }
    } else if (s.indexOf(',') !== -1) {
      s = s.replace(',', '.');
    }
    var n = Number(s);
    return Number.isFinite(n) ? n : NaN;
  }

  function tema() {
    if (window.CFIS && typeof window.CFIS.temaCanvas === 'function') {
      return window.CFIS.temaCanvas();
    }
    var dark = document.documentElement.getAttribute('data-theme') === 'dark';
    return dark ? {
      dark: true, bg: '#131E33', gridMinor: 'rgba(148,163,184,0.10)',
      gridMajor: 'rgba(148,163,184,0.22)', axis: '#CBD5E1', text: '#F1F5F9',
      textSec: '#94A3B8', primary: '#38BDF8', accent: '#FBBF24', ok: '#4ADE80',
      danger: '#F87171', border: '#3B4F70'
    } : {
      dark: false, bg: '#FFFFFF', gridMinor: 'rgba(148,163,184,0.18)',
      gridMajor: 'rgba(100,116,139,0.28)', axis: '#334155', text: '#0F172A',
      textSec: '#475569', primary: '#00526B', accent: '#D97706', ok: '#15803D',
      danger: '#DC2626', border: '#CBD5E1'
    };
  }

  function prepCanvas(canvas, w, h) {
    if (!canvas) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    var ctx = canvas.getContext('2d');
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return ctx;
  }

  function renderMath(el) {
    if (el && window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(el);
    }
  }

  function getSlides() {
    return Array.from(document.querySelectorAll('.pitch-deck .conceito-slide'));
  }

  function getSlideIndexAtual() {
    var slides = getSlides();
    var idx = slides.findIndex(function (s) { return s.classList.contains('slide-atual'); });
    return idx >= 0 ? idx : 0;
  }

  function irParaSlide(idx) {
    var slides = getSlides();
    if (idx < 0 || idx >= slides.length) return;
    if (document.body.classList.contains('modo-projetor')) {
      var dot = document.querySelector('#cfis-slide-bar [data-slide-goto="' + idx + '"]');
      if (dot) dot.click();
    } else {
      slides[idx].scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    syncCapaClass();
  }

  var cornerCtrl = null;
  var cornerInd = null;
  var cornerPrev = null;
  var cornerNext = null;

  function construirCornerCtrl() {
    if (cornerCtrl) return;
    cornerCtrl = document.createElement('div');
    cornerCtrl.id = 'pitch-corner-ctrl';
    cornerCtrl.className = 'pitch-corner-ctrl';
    cornerCtrl.setAttribute('aria-label', 'Navegação discreta de slides');
    cornerCtrl.innerHTML =
      '<button type="button" id="pitch-corner-prev" title="Anterior (←)" aria-label="Slide anterior">‹</button>' +
      '<span class="pitch-corner-ind" id="pitch-corner-ind">1/10</span>' +
      '<button type="button" id="pitch-corner-next" title="Próximo (→)" aria-label="Próximo slide">›</button>' +
      '<button type="button" id="pitch-corner-exit" title="Sair da tela cheia (Esc)" aria-label="Sair da tela cheia">×</button>';
    document.body.appendChild(cornerCtrl);
    cornerInd = byId('pitch-corner-ind');
    cornerPrev = byId('pitch-corner-prev');
    cornerNext = byId('pitch-corner-next');

    cornerPrev.addEventListener('click', function () {
      if (!interceptarAvancoProjetor(-1)) irParaSlide(getSlideIndexAtual() - 1);
    });
    cornerNext.addEventListener('click', function () {
      if (!interceptarAvancoProjetor(1)) irParaSlide(getSlideIndexAtual() + 1);
    });
    byId('pitch-corner-exit').addEventListener('click', function () {
      if (window.CFIS && window.CFIS.alternarModoProjetor) window.CFIS.alternarModoProjetor(false);
    });
  }

  function syncCapaClass() {
    var emProj = document.body.classList.contains('modo-projetor');
    var idx = getSlideIndexAtual();
    var total = getSlides().length || 1;
    document.body.classList.toggle('pitch-na-capa', emProj && idx === 0);
    if (cornerInd) cornerInd.textContent = (idx + 1) + '/' + total;
    if (cornerPrev) cornerPrev.disabled = (idx <= 0);
    if (cornerNext) cornerNext.disabled = (idx >= total - 1 && spotlightAberto());
  }

  /* -----------------------------------------------------------------------
     0) JANELA SOBREPOSTA (IFRAME) PARA LINKS INTERNOS SEM SAIR DA TELA CHEIA
     ----------------------------------------------------------------------- */
  var overlayEl = null;
  var overlayFrame = null;
  var overlayTitle = null;
  var overlayOpenExt = null;

  function construirOverlayPagina() {
    if (overlayEl) return;
    overlayEl = document.createElement('div');
    overlayEl.id = 'pitch-page-overlay';
    overlayEl.className = 'pitch-page-overlay';
    overlayEl.setAttribute('role', 'dialog');
    overlayEl.setAttribute('aria-modal', 'true');
    overlayEl.setAttribute('aria-label', 'Visualização sobreposta da CFIS');
    overlayEl.innerHTML =
      '<div class="pitch-page-overlay-box">' +
        '<div class="pitch-page-overlay-head">' +
          '<strong class="pitch-page-overlay-title" id="pitch-page-overlay-title">CFIS</strong>' +
          '<div class="pitch-page-overlay-actions">' +
            '<a class="btn btn-outline btn-sm" id="pitch-page-overlay-ext" href="index.html">Abrir página inteira ↗</a>' +
            '<button type="button" class="btn btn-primary btn-sm" id="pitch-page-overlay-close">✕ Fechar</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="pitch-page-overlay-frame" id="pitch-page-overlay-frame" title="Conteúdo CFIS"></iframe>' +
      '</div>';
    document.body.appendChild(overlayEl);
    overlayFrame = byId('pitch-page-overlay-frame');
    overlayTitle = byId('pitch-page-overlay-title');
    overlayOpenExt = byId('pitch-page-overlay-ext');

    byId('pitch-page-overlay-close').addEventListener('click', fecharOverlayPagina);
    overlayEl.addEventListener('click', function (ev) {
      if (ev.target === overlayEl) fecharOverlayPagina();
    });
  }

  function abrirOverlayPagina(href, titulo) {
    construirOverlayPagina();
    if (overlayTitle) overlayTitle.textContent = titulo || 'Visualização — CFIS';
    if (overlayOpenExt) overlayOpenExt.setAttribute('href', href);
    if (overlayFrame) overlayFrame.setAttribute('src', href);
    overlayEl.classList.add('aberto');
  }

  function fecharOverlayPagina() {
    if (!overlayEl) return;
    overlayEl.classList.remove('aberto');
    if (overlayFrame) overlayFrame.setAttribute('src', 'about:blank');
  }

  function overlayPaginaAberto() {
    return !!(overlayEl && overlayEl.classList.contains('aberto'));
  }

  function linkEhLocalHtml(a) {
    if (!a) return false;
    var href = a.getAttribute('href') || '';
    if (!href || href.charAt(0) === '#') return false;
    if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) return false;
    if (a.hasAttribute('download') || a.getAttribute('target') === '_blank') return false;
    var basePath = href.split('?')[0].split('#')[0];
    return /\.html$/i.test(basePath);
  }

  function iniciarInterceptacaoLinks() {
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a || !linkEhLocalHtml(a)) return;
      if (a.id === 'pitch-page-overlay-ext') return;
      var dentroPitch = a.closest('.pitch-deck, .pitch-spotlight-backdrop, .pitch-mock-tip');
      if (!dentroPitch) return;

      var emProj = document.body.classList.contains('modo-projetor');
      var emEmbed = document.body.classList.contains('pitch-embed');
      var forcarOverlay = a.hasAttribute('data-pitch-overlay');
      if (emEmbed && !emProj && !forcarOverlay) {
        ev.preventDefault();
        window.top.location.href = a.href;
        return;
      }
      if (!emProj && !forcarOverlay) return;

      ev.preventDefault();
      var href = a.getAttribute('href');
      var txt = (a.getAttribute('data-overlay-titulo') || a.textContent || 'CFIS').replace(/\s+/g, ' ').replace(/[→↗]+$/, '').trim();
      abrirOverlayPagina(href, txt);
    });
  }

  /* -----------------------------------------------------------------------
     1) CARROSSEL CENTRALIZADO (SLIDES 2, 3 e 10) & DESTAQUE SEQUENCIAL (6 e 7)
     ----------------------------------------------------------------------- */
  var spotlightEl = null;
  var spotlightCard = null;
  var spotlightInd = null;
  var spotlightState = { slideIdx: -1, cards: [], idx: -1 };

  var seqState = {
    2: -1, // Slide 3 (3 boxes cinza → carrossel)
    5: -1, // Slide 6 (2 boxes cinza → colorido 1 → colorido 2)
    6: -1  // Slide 7 (2 boxes cinza → colorido 1 → colorido 2)
  };

  function construirSpotlight() {
    if (spotlightEl) return;
    spotlightEl = document.createElement('div');
    spotlightEl.id = 'pitch-spotlight';
    spotlightEl.className = 'pitch-spotlight-backdrop';
    spotlightEl.setAttribute('role', 'dialog');
    spotlightEl.setAttribute('aria-modal', 'true');
    spotlightEl.setAttribute('aria-label', 'Destaque em carrossel');
    spotlightEl.innerHTML =
      '<div class="pitch-spotlight-dialog">' +
        '<div id="pitch-spotlight-card" class="pitch-spotlight-card"></div>' +
        '<div class="pitch-spotlight-nav">' +
          '<button type="button" class="btn btn-outline btn-sm" id="pitch-spot-prev">← Anterior</button>' +
          '<span class="pitch-spotlight-ind" id="pitch-spot-ind">1 / 1</span>' +
          '<div style="display:flex;gap:0.4rem;">' +
            '<button type="button" class="btn btn-primary btn-sm" id="pitch-spot-next">Próximo →</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="pitch-spot-close">Fechar</button>' +
          '</div>' +
        '</div>' +
      '</div>';
    document.body.appendChild(spotlightEl);
    spotlightCard = byId('pitch-spotlight-card');
    spotlightInd = byId('pitch-spot-ind');

    spotlightEl.addEventListener('click', function (ev) {
      if (ev.target === spotlightEl) fecharSpotlight();
    });
    byId('pitch-spot-close').addEventListener('click', fecharSpotlight);
    byId('pitch-spot-prev').addEventListener('click', function () { avancarSpotlight(-1); });
    byId('pitch-spot-next').addEventListener('click', function () { avancarSpotlight(1); });
  }

  function limparOrigemAtiva() {
    document.querySelectorAll('.pitch-card-origem-ativa').forEach(function (el) {
      el.classList.remove('pitch-card-origem-ativa');
    });
  }

  function abrirSpotlight(slideIdx, cards, cardIdx) {
    if (!cards || !cards.length) return;
    construirSpotlight();
    limparOrigemAtiva();
    spotlightState = { slideIdx: slideIdx, cards: cards, idx: cardIdx };

    var orig = cards[cardIdx];
    orig.classList.add('pitch-card-origem-ativa');

    // Para Slide 3 (que tem boxes em modo cinza), sincroniza também o estado cinza
    if (slideIdx === 2) {
      aplicarSequenciaSlide(2, cardIdx);
    }

    var clone = orig.cloneNode(true);
    clone.classList.remove('pitch-seq-muted', 'pitch-seq-ativo', 'pitch-card-origem-ativa');
    spotlightCard.className = 'pitch-spotlight-card' + (orig.classList.contains('pitch-pwa-step') ? ' is-pwa' : '');
    spotlightCard.innerHTML = clone.innerHTML;
    spotlightInd.textContent = (cardIdx + 1) + ' / ' + cards.length;
    spotlightEl.classList.add('aberto');
    renderMath(spotlightCard);
  }

  function fecharSpotlight() {
    if (!spotlightEl) return;
    spotlightEl.classList.remove('aberto');
    limparOrigemAtiva();
    var sIdx = spotlightState.slideIdx;
    spotlightState = { slideIdx: -1, cards: [], idx: -1 };
    if (sIdx === 2 && !document.body.classList.contains('modo-projetor')) {
      aplicarSequenciaSlide(2, -1);
    }
  }

  function spotlightAberto() {
    return !!(spotlightEl && spotlightEl.classList.contains('aberto'));
  }

  function avancarSpotlight(delta) {
    if (!spotlightAberto()) return;
    var novo = spotlightState.idx + delta;
    var slideIdx = spotlightState.slideIdx;
    if (novo >= spotlightState.cards.length) {
      fecharSpotlight();
      if (document.body.classList.contains('modo-projetor')) {
        irParaSlide(slideIdx + 1);
      }
      return;
    }
    if (novo < 0) {
      fecharSpotlight();
      return;
    }
    abrirSpotlight(slideIdx, spotlightState.cards, novo);
  }

  function aplicarSequenciaSlide(slideIdx, ativoIdx) {
    var slides = getSlides();
    var slide = slides[slideIdx];
    if (!slide) return;
    var cards = Array.from(slide.querySelectorAll('[data-pitch-seq-card]'));
    seqState[slideIdx] = ativoIdx;
    cards.forEach(function (c, i) {
      if (ativoIdx < 0) {
        c.classList.add('pitch-seq-muted');
        c.classList.remove('pitch-seq-ativo');
      } else if (i === ativoIdx) {
        c.classList.remove('pitch-seq-muted');
        c.classList.add('pitch-seq-ativo');
      } else {
        c.classList.add('pitch-seq-muted');
        c.classList.remove('pitch-seq-ativo');
      }
    });
  }

  function iniciarCarrosseisESequencias() {
    var slides = getSlides();

    // Slides com carrossel: Slide 2 (idx 1), Slide 3 (idx 2) e Slide 10 (idx 9)
    [1, 2, 9].forEach(function (sIdx) {
      var slide = slides[sIdx];
      if (!slide) return;
      var cards = Array.from(slide.querySelectorAll('[data-pitch-carousel-card]'));
      cards.forEach(function (card, cIdx) {
        card.addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest('a, button, input, select, textarea')) return;
          abrirSpotlight(sIdx, cards, cIdx);
        });
      });
    });

    // Slides com destaque cinza → colorido em sequência: Slide 3 (idx 2), Slide 6 (idx 5), Slide 7 (idx 6)
    [2, 5, 6].forEach(function (sIdx) {
      var slide = slides[sIdx];
      if (!slide) return;
      aplicarSequenciaSlide(sIdx, -1);
      var cards = Array.from(slide.querySelectorAll('[data-pitch-seq-card]'));
      cards.forEach(function (card, cIdx) {
        if (sIdx === 2) return; // Slide 3 já abre o carrossel ao clicar no card
        card.addEventListener('click', function () {
          aplicarSequenciaSlide(sIdx, cIdx);
        });
      });
    });
  }

  /* -----------------------------------------------------------------------
     2) PASSO A PASSO NO MODO PROJETOR (setas ←/→ e botões Anterior/Próximo)
     ----------------------------------------------------------------------- */
  var rotinaOrdem = ['onibus', 'aula', 'prova'];

  function getRotinaAtualIdx() {
    var ativo = document.querySelector('[data-rotina-btn].ativo');
    var k = ativo ? ativo.getAttribute('data-rotina-btn') : 'onibus';
    var idx = rotinaOrdem.indexOf(k);
    return idx >= 0 ? idx : 0;
  }

  function ativarRotinaPorIdx(idx) {
    var k = rotinaOrdem[idx];
    if (!k) return;
    var btn = document.querySelector('[data-rotina-btn="' + k + '"]');
    if (btn) btn.click();
  }

  function interceptarAvancoProjetor(delta) {
    if (!document.body.classList.contains('modo-projetor')) return false;
    var slides = getSlides();

    // Se o spotlight estiver aberto, navega pelo carrossel primeiro
    if (spotlightAberto()) {
      avancarSpotlight(delta);
      return true;
    }

    var sIdx = getSlideIndexAtual();
    var slide = slides[sIdx];
    if (!slide) return false;

    // Slide 2 (idx 1): carrossel de 6 boxes
    if (sIdx === 1) {
      var c2 = Array.from(slide.querySelectorAll('[data-pitch-carousel-card]'));
      if (delta > 0 && c2.length) {
        abrirSpotlight(1, c2, 0);
        return true;
      }
    }

    // Slide 3 (idx 2): 3 boxes cinza → carrossel
    if (sIdx === 2) {
      var c3 = Array.from(slide.querySelectorAll('[data-pitch-carousel-card]'));
      if (delta > 0 && c3.length) {
        abrirSpotlight(2, c3, 0);
        return true;
      }
    }

    // Slide 6 (idx 5) e Slide 7 (idx 6): 2 boxes em destaque sequencial
    if (sIdx === 5 || sIdx === 6) {
      var seqCards = Array.from(slide.querySelectorAll('[data-pitch-seq-card]'));
      var cur = seqState[sIdx];
      if (delta > 0) {
        if (cur < seqCards.length - 1) {
          aplicarSequenciaSlide(sIdx, cur + 1);
          return true;
        }
        return false; // deixa avançar para o próximo slide
      } else {
        if (cur > -1) {
          aplicarSequenciaSlide(sIdx, cur - 1);
          return true;
        }
        return false;
      }
    }

    // Slide 9 (idx 8): alterna as 3 rotinas do aluno antes de ir ao Slide 10
    if (sIdx === 8) {
      var rIdx = getRotinaAtualIdx();
      if (delta > 0 && rIdx < rotinaOrdem.length - 1) {
        ativarRotinaPorIdx(rIdx + 1);
        return true;
      }
      if (delta < 0 && rIdx > 0) {
        ativarRotinaPorIdx(rIdx - 1);
        return true;
      }
    }

    // Slide 10 (idx 9): após 1 clique adicional, abre carrossel dos 4 boxes PWA
    if (sIdx === 9 && delta > 0) {
      var c10 = Array.from(slide.querySelectorAll('[data-pitch-carousel-card]'));
      if (c10.length) {
        abrirSpotlight(9, c10, 0);
        return true;
      }
    }

    return false;
  }

  function iniciarControleTecladoEBotoes() {
    // Capture phase para interceptar antes do handler global de cfis-core.js
    document.addEventListener('keydown', function (ev) {
      if (overlayPaginaAberto()) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          fecharOverlayPagina();
        }
        return;
      }
      if (spotlightAberto()) {
        if (ev.key === 'Escape') {
          ev.preventDefault();
          ev.stopPropagation();
          fecharSpotlight();
          return;
        }
        if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          avancarSpotlight(1);
          return;
        }
        if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
          ev.preventDefault();
          ev.stopPropagation();
          avancarSpotlight(-1);
          return;
        }
      }

      if (!document.body.classList.contains('modo-projetor')) return;
      if (byId('cfis-guru-drawer') && byId('cfis-guru-drawer').classList.contains('aberto')) return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
        if (interceptarAvancoProjetor(1)) {
          ev.preventDefault();
          ev.stopPropagation();
        } else {
          window.setTimeout(syncCapaClass, 40);
        }
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        if (interceptarAvancoProjetor(-1)) {
          ev.preventDefault();
          ev.stopPropagation();
        } else {
          window.setTimeout(syncCapaClass, 40);
        }
      }
    }, true);

    // Intercepta também cliques nos botões #cfis-slide-next / #cfis-slide-prev
    document.addEventListener('click', function (ev) {
      var nextBtn = ev.target && ev.target.closest ? ev.target.closest('#cfis-slide-next') : null;
      var prevBtn = ev.target && ev.target.closest ? ev.target.closest('#cfis-slide-prev') : null;
      if (nextBtn) {
        if (interceptarAvancoProjetor(1)) {
          ev.preventDefault();
          ev.stopPropagation();
        } else {
          window.setTimeout(syncCapaClass, 40);
        }
      } else if (prevBtn) {
        if (interceptarAvancoProjetor(-1)) {
          ev.preventDefault();
          ev.stopPropagation();
        } else {
          window.setTimeout(syncCapaClass, 40);
        }
      } else if (ev.target && ev.target.closest && ev.target.closest('#cfis-slide-bar [data-slide-goto]')) {
        fecharSpotlight();
        window.setTimeout(syncCapaClass, 40);
      }
    }, true);

    // Observa mudanças de classe nos slides para manter pitch-na-capa sempre correto
    if (window.MutationObserver) {
      var obsSlides = new MutationObserver(function () {
        syncCapaClass();
        var sIdx = getSlideIndexAtual();
        if (sIdx === 2 || sIdx === 5 || sIdx === 6) {
          if (!spotlightAberto() && seqState[sIdx] === -1) {
            aplicarSequenciaSlide(sIdx, -1);
          }
        }
      });
      getSlides().forEach(function (sl) {
        obsSlides.observe(sl, { attributes: true, attributeFilter: ['class'] });
      });
    }
  }

  /* -----------------------------------------------------------------------
     3) ATALHOS DE NAVEGAÇÃO RÁPIDA (funciona no scroll E no Modo Projetor)
     ----------------------------------------------------------------------- */
  function iniciarAtalhos() {
    document.querySelectorAll('[data-pitch-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-pitch-goto'), 10);
        if (!isNaN(idx)) irParaSlide(idx);
      });
    });
  }

  /* -----------------------------------------------------------------------
     4) MOCK INTERATIVO DA BARRA SUPERIOR
     ----------------------------------------------------------------------- */
  function iniciarTourTopbar() {
    var tip = byId('pitch-mock-tip');
    var btns = Array.from(document.querySelectorAll('[data-mock-info]'));
    if (!tip || !btns.length) return;

    var ACOES = {
      indice: {
        txt: '<strong>☰ Índice:</strong> abre a gaveta lateral com todas as Unidades, Módulos e ferramentas (Simulado, Fórmulas, Lab de Dados, Como Usar).',
        label: 'Abrir gaveta agora',
        fn: function () { if (window.CFIS && window.CFIS.abrirGaveta) window.CFIS.abrirGaveta(); }
      },
      busca: {
        txt: '<strong>🔍 Busca Global (Ctrl+K / ⌘K):</strong> acha na hora qualquer fórmula, módulo, conceito ou guia <em>Saiba Mais</em> — mesmo offline!',
        label: 'Testar Busca (Ctrl+K)',
        fn: function () { if (window.CFIS && window.CFIS.abrirBuscaGlobal) window.CFIS.abrirBuscaGlobal(); }
      },
      lab: {
        txt: '<strong>Lab de Dados:</strong> trata medidas repetidas, incerteza da média, linearização e gera o gráfico pronto em alta qualidade para o relatório.',
        href: 'lab-dados.html',
        label: 'Abrir Lab de Dados →'
      },
      forms: {
        txt: '<strong>Forms &amp; Votação Rápida:</strong> usado em sala pelo professor para coletar respostas da turma, enquetes rápidas e eleições via QR-Code.',
        label: 'Ver no Índice',
        fn: function () { if (window.CFIS && window.CFIS.abrirGaveta) window.CFIS.abrirGaveta(); }
      },
      tema: {
        txt: '<strong>🌙 Modo Escuro:</strong> alto contraste, fórmulas nítidas e gráficos adaptados para estudar à noite ou no ônibus — e a impressão sai sempre clara!',
        label: 'Alternar tema agora',
        fn: function () { if (window.CFIS && window.CFIS.alternarTema) window.CFIS.alternarTema(); }
      },
      projetor: {
        txt: '<strong>🖥 Modo Projetor:</strong> transforma qualquer módulo (Conceito, Bancada e este próprio guia!) em slides de tela cheia com navegação por ← e →.',
        label: 'Testar modo slides →',
        fn: function () { if (window.CFIS && window.CFIS.alternarModoProjetor) window.CFIS.alternarModoProjetor(true); }
      }
    };

    function selecionar(chave, btn) {
      var info = ACOES[chave];
      if (!info) return;
      btns.forEach(function (b) { b.classList.toggle('ativo', b === btn); });
      var acaoHtml = '';
      if (info.href) {
        acaoHtml = ' <a class="btn btn-outline btn-sm" href="' + info.href + '" data-pitch-overlay data-overlay-titulo="Lab de Dados">' + info.label + '</a>';
      } else if (info.fn) {
        acaoHtml = ' <button type="button" class="btn btn-outline btn-sm" id="pitch-mock-acao">' + info.label + '</button>';
      }
      tip.innerHTML = '<div class="pitch-mock-tip-txt">' + info.txt + '</div>' + acaoHtml;
      var acaoBtn = byId('pitch-mock-acao');
      if (acaoBtn && info.fn) {
        acaoBtn.addEventListener('click', info.fn);
      }
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selecionar(btn.getAttribute('data-mock-info'), btn);
      });
    });

    selecionar('busca', btns.find(function (b) { return b.getAttribute('data-mock-info') === 'busca'; }) || btns[0]);
  }

  /* -----------------------------------------------------------------------
     5) MAPA DINÂMICO DE UNIDADES E MÓDULOS (lê CFIS_ESTRUTURA)
     ----------------------------------------------------------------------- */
  function renderMapaModulos() {
    var wrap = byId('pitch-mapa-modulos');
    var est = window.CFIS_ESTRUTURA;
    if (!wrap || !est || !Array.isArray(est.unidades)) return;

    var progDados = (window.CFIS && window.CFIS.progresso && typeof window.CFIS.progresso.resumoModulo === 'function')
      ? window.CFIS.progresso
      : null;

    var html = '';
    est.unidades.forEach(function (u) {
      if (!u.visivel) return;
      var mods = (u.modulos || []).filter(function (m) { return m.visivel !== false; });
      if (!mods.length) return;
      html += '<div class="pitch-unit-card">';
      html += '<div class="pitch-unit-head"><span class="badge badge-primary">Unidade ' + u.numero + '</span><strong>' + u.titulo + '</strong></div>';
      html += '<ul class="pitch-mod-list">';
      mods.forEach(function (m) {
        var labTag = m.labResumo ? '<span class="pitch-mod-lab">Lab: ' + m.labResumo + '</span>' : '';
        var pctHtml = '';
        if (progDados) {
          var r = progDados.resumoModulo(m.codigo);
          if (r && r.percentual > 0) {
            pctHtml = '<span class="pitch-mod-pct" title="Seu progresso local">' + r.percentual + '%</span>';
          }
        }
        html += '<li>' +
          '<a href="' + m.arquivo + '" class="pitch-mod-item" data-overlay-titulo="' + m.codigo + ' — ' + m.titulo + '">' +
            '<span class="pitch-mod-code">' + m.codigo + '</span>' +
            '<span class="pitch-mod-txt">' +
              '<strong>' + m.titulo + '</strong>' +
              '<small>' + m.resumo + '</small>' +
              labTag +
            '</span>' +
            pctHtml +
          '</a>' +
        '</li>';
      });
      html += '</ul></div>';
    });

    wrap.innerHTML = html;
  }

  /* -----------------------------------------------------------------------
     6) PRÉVIA LIVE DAS 4 ABAS DE UM MÓDULO + MINI-LAB + MINI-QUIZ
     ----------------------------------------------------------------------- */
  var labRaf = null;
  var labAnimT = null;

  function desenharMiniLab(tAnim) {
    var canvas = byId('pitch-mini-lab-canvas');
    if (!canvas) return;
    var W = 540, H = 240;
    var ctx = prepCanvas(canvas, W, H);
    if (!ctx) return;

    var tc = tema();
    ctx.fillStyle = tc.bg;
    ctx.fillRect(0, 0, W, H);

    ctx.strokeStyle = tc.gridMinor;
    ctx.lineWidth = 1;
    for (var gx = 30; gx < W; gx += 30) {
      ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, H); ctx.stroke();
    }
    for (var gy = 30; gy < H; gy += 30) {
      ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(W, gy); ctx.stroke();
    }

    var s1 = byId('pitch-lab-s1');
    var s2 = byId('pitch-lab-s2');
    var v1El = byId('pitch-lab-v1');
    var v2El = byId('pitch-lab-v2');
    var t1 = byId('pitch-lab-tel1');
    var t2 = byId('pitch-lab-tel2');
    var t3 = byId('pitch-lab-tel3');

    var p1 = s1 ? parseFloat(s1.value) : 20;
    var p2 = s2 ? parseFloat(s2.value) : 45;

    if (isCFIS2()) {
      var F = p1, ang = p2;
      var rad = ang * Math.PI / 180;
      var Fx = F * Math.cos(rad);
      var Wjoule = Fx * 10;

      if (v1El) v1El.textContent = fmtBr(F, 0) + ' N';
      if (v2El) v2El.textContent = fmtBr(ang, 0) + '°';
      if (t1) t1.textContent = fmtBr(Fx, 1) + ' N';
      if (t2) {
        t2.textContent = fmtBr(Wjoule, 0) + ' J';
        t2.style.color = Wjoule > 1 ? tc.ok : (Wjoule < -1 ? tc.danger : tc.accent);
      }
      if (t3) {
        t3.textContent = Wjoule > 1 ? 'Motor' : (Wjoule < -1 ? 'Resistente' : 'Nulo');
        t3.style.color = Wjoule > 1 ? tc.ok : (Wjoule < -1 ? tc.danger : tc.accent);
      }

      var floorY = 178;
      ctx.strokeStyle = tc.axis;
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(30, floorY); ctx.lineTo(W - 30, floorY); ctx.stroke();
      ctx.strokeStyle = tc.gridMajor;
      ctx.lineWidth = 1.2;
      for (var hx = 40; hx < W - 35; hx += 18) {
        ctx.beginPath(); ctx.moveTo(hx, floorY); ctx.lineTo(hx - 10, floorY + 11); ctx.stroke();
      }

      var bx = 215, bw = 82, bh = 54, by = floorY - bh;
      var cx = bx + bw / 2, cy = by + bh / 2;
      ctx.fillStyle = tc.dark ? 'rgba(56,189,248,0.18)' : 'rgba(36,62,110,0.12)';
      ctx.strokeStyle = tc.primary;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.roundRect ? ctx.roundRect(bx, by, bw, bh, 8) : ctx.rect(bx, by, bw, bh);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = tc.text;
      ctx.font = '800 13px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('m', cx, cy);

      if (window.CFIS && window.CFIS.desenharSeta) {
        window.CFIS.desenharSeta(ctx, bx, floorY + 26, bx + 205, floorY + 26, {
          cor: tc.textSec, largura: 2.2, rotulo: 'd = 10 m', offX: 0, offY: 14, corHalo: tc.bg
        });
        var scaleF = 1.25;
        var fxLen = Fx * scaleF;
        if (Math.abs(fxLen) > 5) {
          window.CFIS.desenharSeta(ctx, cx, cy, cx + fxLen, cy, {
            cor: Wjoule >= 0 ? tc.ok : tc.danger,
            largura: 3.0, rotulo: 'Fₓ', offX: fxLen >= 0 ? 14 : -14, offY: 14, corHalo: tc.bg
          });
        }
        var fxEnd = cx + Math.cos(rad) * F * scaleF;
        var fyEnd = cy - Math.sin(rad) * F * scaleF;
        ctx.save();
        ctx.setLineDash([4, 4]);
        ctx.strokeStyle = tc.gridMajor;
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.moveTo(fxEnd, fyEnd); ctx.lineTo(fxEnd, cy); ctx.stroke();
        ctx.restore();
        window.CFIS.desenharSeta(ctx, cx, cy, fxEnd, fyEnd, {
          cor: tc.primary, largura: 3.6, rotulo: 'F', offX: Math.cos(rad) * 14, offY: -Math.sin(rad) * 12, corHalo: tc.bg
        });
        if (ang > 3 && ang < 179) {
          ctx.strokeStyle = tc.accent;
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(cx, cy, 34, -rad, 0, false);
          ctx.stroke();
          ctx.fillStyle = tc.accent;
          ctx.font = '800 11px ui-monospace, monospace';
          ctx.textAlign = 'left';
          ctx.fillText(fmtBr(ang, 0) + '°', cx + 38, cy - 10);
        }
      }
    } else {
      var v0 = p1, th = p2;
      var r = th * Math.PI / 180;
      var g = 10;
      var vx = v0 * Math.cos(r);
      var vy = v0 * Math.sin(r);
      var tVoo = (2 * vy) / g;
      var Hmax = (vy * vy) / (2 * g);
      var alcance = (v0 * v0 * Math.sin(2 * r)) / g;

      if (v1El) v1El.textContent = fmtBr(v0, 0) + ' m/s';
      if (v2El) v2El.textContent = fmtBr(th, 0) + '°';
      if (t1) t1.textContent = fmtBr(alcance, 1) + ' m';
      if (t2) t2.textContent = fmtBr(Hmax, 1) + ' m';
      if (t3) t3.textContent = fmtBr(tVoo, 2) + ' s';

      var ox = 46, oy = H - 34;
      var plotW = W - 78, plotH = H - 62;
      var sx = plotW / 128;
      var sy = plotH / 64;

      ctx.strokeStyle = tc.axis;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(ox, oy); ctx.lineTo(ox + plotW + 10, oy);
      ctx.moveTo(ox, oy); ctx.lineTo(ox, 16);
      ctx.stroke();

      ctx.fillStyle = tc.textSec;
      ctx.font = '700 10.5px ui-monospace, monospace';
      ctx.textAlign = 'right';
      ctx.fillText('x (m)', ox + plotW + 8, oy + 16);
      ctx.textAlign = 'left';
      ctx.fillText('y (m)', ox + 8, 22);

      ctx.strokeStyle = tc.primary;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (var i = 0; i <= 60; i++) {
        var ti = (tVoo * i) / 60;
        var xi = vx * ti;
        var yi = vy * ti - 0.5 * g * ti * ti;
        var px = ox + xi * sx;
        var py = oy - yi * sy;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      var xApex = ox + (alcance / 2) * sx;
      var yApex = oy - Hmax * sy;
      ctx.save();
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = tc.accent;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(xApex, oy); ctx.lineTo(xApex, yApex); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = tc.accent;
      ctx.font = '800 10.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.fillText('H = ' + fmtBr(Hmax, 1) + ' m', xApex, Math.max(18, yApex - 8));

      if (window.CFIS && window.CFIS.desenharSeta) {
        var vecEsc = 2.0;
        window.CFIS.desenharSeta(ctx, ox, oy, ox + vx * vecEsc, oy, {
          cor: tc.ok, largura: 2.2, rotulo: 'v₀ₓ', offX: 0, offY: 13, corHalo: tc.bg
        });
        window.CFIS.desenharSeta(ctx, ox, oy, ox + vx * vecEsc, oy - vy * vecEsc, {
          cor: tc.danger, largura: 3.1, rotulo: 'v₀', offX: Math.cos(r) * 12, offY: -Math.sin(r) * 10, corHalo: tc.bg
        });
      }

      var frac = (tAnim == null) ? 0.5 : tAnim;
      var tp = frac * tVoo;
      var xp = ox + vx * tp * sx;
      var yp = oy - (vy * tp - 0.5 * g * tp * tp) * sy;
      ctx.fillStyle = tc.accent;
      ctx.beginPath(); ctx.arc(xp, yp, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = tc.bg; ctx.lineWidth = 1.8; ctx.stroke();
    }

    if (window.CFIS && window.CFIS.desenharMarcaDagua) {
      window.CFIS.desenharMarcaDagua(ctx, W, H);
    }
  }

  function iniciarAnimacaoLab() {
    if (isCFIS2()) return;
    if (labRaf) cancelAnimationFrame(labRaf);
    var inicio = null;
    function frame(ts) {
      if (!inicio) inicio = ts;
      var p = Math.min(1, (ts - inicio) / 1150);
      labAnimT = p;
      desenharMiniLab(p);
      if (p < 1) labRaf = requestAnimationFrame(frame);
      else labRaf = null;
    }
    labRaf = requestAnimationFrame(frame);
  }

  function iniciarAbasDemo() {
    var tabBtns = Array.from(document.querySelectorAll('.pitch-demo-tab[data-demo-tab]'));
    var panels = Array.from(document.querySelectorAll('.pitch-demo-panel[data-demo-panel]'));
    if (!tabBtns.length) return;

    function ativar(chave) {
      tabBtns.forEach(function (b) {
        var on = b.getAttribute('data-demo-tab') === chave;
        b.classList.toggle('ativo', on);
        b.setAttribute('aria-selected', on ? 'true' : 'false');
      });
      panels.forEach(function (p) {
        var on = p.getAttribute('data-demo-panel') === chave;
        p.classList.toggle('ativo', on);
        if (on) renderMath(p);
      });
      if (chave === 'lab') desenharMiniLab(labAnimT);
    }

    tabBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        ativar(b.getAttribute('data-demo-tab'));
      });
    });

    ['pitch-lab-s1', 'pitch-lab-s2'].forEach(function (id) {
      var el = byId(id);
      if (el) el.addEventListener('input', function () { desenharMiniLab(labAnimT); });
    });

    var btnLancar = byId('pitch-lab-animar');
    if (btnLancar) btnLancar.addEventListener('click', iniciarAnimacaoLab);

    var quizOpts = Array.from(document.querySelectorAll('[data-pitch-quiz-opt]'));
    var quizFb = byId('pitch-quiz-fb');
    quizOpts.forEach(function (opt) {
      opt.addEventListener('click', function () {
        var correta = opt.getAttribute('data-correta') === 'true';
        quizOpts.forEach(function (o) {
          o.classList.remove('correto', 'errado');
          if (o.getAttribute('data-correta') === 'true') o.classList.add('correto');
        });
        if (!correta) opt.classList.add('errado');
        if (quizFb) {
          var expl = quizFb.getAttribute(correta ? 'data-ok' : 'data-err') || '';
          quizFb.innerHTML = expl;
          quizFb.className = 'pitch-quiz-fb ' + (correta ? 'ok' : 'err');
          renderMath(quizFb);
        }
      });
    });

    ativar('lab');
  }

  /* -----------------------------------------------------------------------
     7) PRÉVIA LIVE DO GURU
     ----------------------------------------------------------------------- */
  function iniciarGuruDemo() {
    var chips = Array.from(document.querySelectorAll('[data-guru-demo]'));
    var box = byId('pitch-guru-demo-box');
    if (!chips.length || !box) return;

    var EX = isCFIS2() ? {
      d1: {
        user: 'Esqueci a diferença entre trabalho motor e resistente...',
        direto: 'Motor é positivo e resistente é negativo. Próxima questão!',
        guru: 'Boa pergunta! Olhe para o ângulo entre a força $\\vec{F}$ e o deslocamento $\\vec{d}$: quando ela <strong>empurra a favor</strong> do movimento, o $\\cos\\theta$ fica positivo ou negativo? E se for o atrito freando o bloco?'
      },
      d2: {
        user: 'Tenho vergonha de perguntar: por que $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$?',
        direto: 'Multiplica por 1.000 e pronto.',
        guru: 'Zero vergonha — esse é o erro mais comum de Engenharia! Pense em um cubo de $1\\,\\text{m}$ de lado: cabem quantos cubinhos de $1\\,\\text{cm}$? E cada kg tem quantos gramas? Monte a fração comigo.'
      },
      d3: {
        user: 'Não sei por onde começar nesse exercício de Stevin!',
        direto: 'Use p = p₀ + ρ·g·h e substitua os números.',
        guru: 'Respira e lista só 3 coisas comigo: (1) qual é o fluido e sua densidade em $\\text{kg/m}^3$? (2) o ponto está aberto ao ar ($p_0$)? (3) qual é a <em>profundidade</em> $h$ em metros? Agora vamos montar a equação!'
      }
    } : {
      d1: {
        user: 'Esqueci por que $45^\\circ$ dá o maior alcance sem arrasto...',
        direto: 'Porque $\\sin(90^\\circ) = 1$ na fórmula $A = \\frac{v_0^2}{g}\\sin(2\\theta)$.',
        guru: 'Ótima dúvida! Em vez de decorar: se você chutar muito baixo ($10^\\circ$), o que falta pra bola ir longe? E se chutar quase pra cima ($85^\\circ$)? Agora teste no simulador ao lado como $\\sin(2\\theta)$ equilibra os dois!'
      },
      d2: {
        user: 'Tenho vergonha de perguntar: quando uso $\\sin$ ou $\\cos$?',
        direto: 'Com ângulo colado é cos, oposto é sin.',
        guru: 'Relaxa, todo mundo confunde isso! Desenhe o triângulo com o ângulo $\\theta$: o cateto que <strong>encosta</strong> nele (adjacente) usa $\\cos\\theta$; o que fica <strong>do outro lado</strong> (oposto) usa $\\sin\\theta$. Quer testar no vetor $\\vec{v}_0$?'
      },
      d3: {
        user: 'Sempre esqueço de converter km/h para m/s!',
        direto: 'Divide por 3,6.',
        guru: 'Vamos entender o porquê pra você nunca mais esquecer: $1\\,\\text{km}$ tem quantos metros? E $1\\,\\text{h}$ tem quantos segundos? Divide um pelo outro e veja aparecer o $3{,}6$!'
      }
    };

    function mostrar(k, btn) {
      var d = EX[k];
      if (!d) return;
      chips.forEach(function (c) { c.classList.toggle('ativo', c === btn); });
      box.innerHTML =
        '<div class="pitch-guru-msg user"><strong>Você:</strong> ' + d.user + '</div>' +
        '<div class="pitch-guru-msg bad"><strong>IA comum (copia e esquece):</strong> ' + d.direto + '</div>' +
        '<div class="pitch-guru-msg good"><strong>Guru CFIS:</strong> ' + d.guru + '</div>';
      renderMath(box);
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () {
        mostrar(c.getAttribute('data-guru-demo'), c);
      });
    });

    mostrar('d1', chips[0]);

    var btnAbrir = byId('pitch-btn-abrir-guru');
    if (btnAbrir) {
      btnAbrir.addEventListener('click', function () {
        if (window.CFIS_GURU && typeof window.CFIS_GURU.abrir === 'function') {
          window.CFIS_GURU.abrir();
        }
      });
    }
  }

  /* -----------------------------------------------------------------------
     8) AUTO-CHECAGEM NUMÉRICA (±2,5%) AO VIVO
     ----------------------------------------------------------------------- */
  function iniciarCheckSimulado() {
    var inp = byId('pitch-check-inp');
    var btn = byId('pitch-check-btn');
    var res = byId('pitch-check-res');
    if (!inp || !btn || !res) return;

    var alvo = parseFloat(inp.getAttribute('data-alvo') || '2');
    var unid = inp.getAttribute('data-unidade') || '';
    var dica = inp.getAttribute('data-dica') || '';

    function testar() {
      var num = parseNumeroBr(inp.value);
      if (!Number.isFinite(num)) {
        res.className = 'pitch-check-result warn';
        res.textContent = 'Digite um número para testar a auto-checagem (±2,5%).';
        return;
      }
      var errRel = Math.abs(num - alvo) / Math.max(Math.abs(alvo), 1e-9);
      if (errRel <= 0.025) {
        res.className = 'pitch-check-result ok';
        res.innerHTML = '✓ <strong>Na mosca!</strong> Diferença de ' + fmtBr(errRel * 100, 1) + '% (dentro da tolerância de ±2,5% — esperado: <strong>' + fmtBr(alvo, 1) + ' ' + unid + '</strong>).';
      } else {
        res.className = 'pitch-check-result err';
        res.innerHTML = '✗ Quase lá (' + fmtBr(num, 1) + ' ' + unid + ', erro de ' + fmtBr(errRel * 100, 0) + '%). <strong>Dica:</strong> ' + dica;
      }
      renderMath(res);
    }

    btn.addEventListener('click', testar);
    inp.addEventListener('keydown', function (ev) {
      if (ev.key === 'Enter') { ev.preventDefault(); testar(); }
    });
  }

  /* -----------------------------------------------------------------------
     9) MINI-LAB DE DADOS (MMQ) AO VIVO — COM EIXOS NUMÉRICOS E RÓTULOS P1–P4
     ----------------------------------------------------------------------- */
  var mmqDefaults = isCFIS2() ? [
    { x: 0.0, y: 101.0 },
    { x: 2.0, y: 121.4 },
    { x: 4.0, y: 139.6 },
    { x: 6.0, y: 160.8 }
  ] : [
    { x: 0.02, y: 1.0 },
    { x: 0.04, y: 2.1 },
    { x: 0.06, y: 2.9 },
    { x: 0.08, y: 4.1 }
  ];

  function calcularMMQ(pts) {
    var n = pts.length;
    if (n < 2) return null;
    var sx = 0, sy = 0, sxx = 0, sxy = 0, syy = 0;
    pts.forEach(function (p) {
      sx += p.x; sy += p.y; sxx += p.x * p.x; sxy += p.x * p.y; syy += p.y * p.y;
    });
    var denom = n * sxx - sx * sx;
    if (Math.abs(denom) < 1e-12) return null;
    var a = (n * sxy - sx * sy) / denom;
    var b = (sy - a * sx) / n;
    var my = sy / n;
    var ssTot = 0, ssRes = 0;
    pts.forEach(function (p) {
      var fit = a * p.x + b;
      ssTot += (p.y - my) * (p.y - my);
      ssRes += (p.y - fit) * (p.y - fit);
    });
    var r2 = ssTot > 1e-12 ? Math.max(0, 1 - ssRes / ssTot) : 1;
    return { a: a, b: b, r2: r2 };
  }

  function lerPontosMMQ() {
    var pts = [];
    for (var i = 0; i < 4; i++) {
      var ix = byId('pitch-mmq-x' + i);
      var iy = byId('pitch-mmq-y' + i);
      if (!ix || !iy) continue;
      var x = parseNumeroBr(ix.value);
      var y = parseNumeroBr(iy.value);
      if (Number.isFinite(x) && Number.isFinite(y)) pts.push({ x: x, y: y, label: 'P' + (i + 1) });
    }
    return pts;
  }

  function fmtTickMMQ(v, range) {
    if (Math.abs(v) < 1e-12) return '0';
    var casas = range < 0.2 ? 3 : (range < 2 ? 2 : (range < 20 ? 1 : 0));
    return v.toFixed(casas).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '').replace('.', ',');
  }

  function desenharMiniMMQ() {
    var canvas = byId('pitch-mmq-canvas');
    if (!canvas) return;
    var pts = lerPontosMMQ();
    var fit = calcularMMQ(pts);

    var aEl = byId('pitch-mmq-a');
    var bEl = byId('pitch-mmq-b');
    var r2El = byId('pitch-mmq-r2');
    if (fit) {
      if (aEl) aEl.textContent = fmtBr(fit.a, isCFIS2() ? 2 : 1) + (isCFIS2() ? ' kPa/m' : ' N/m');
      if (bEl) bEl.textContent = fmtBr(fit.b, isCFIS2() ? 1 : 2) + (isCFIS2() ? ' kPa' : ' N');
      if (r2El) r2El.textContent = fmtBr(fit.r2, 4);
    } else {
      if (aEl) aEl.textContent = '—';
      if (bEl) bEl.textContent = '—';
      if (r2El) r2El.textContent = '—';
    }

    var W = 480, H = 250;
    var ctx = prepCanvas(canvas, W, H);
    if (!ctx) return;
    var tc = tema();

    ctx.fillStyle = tc.bg;
    ctx.fillRect(0, 0, W, H);

    var padL = 58, padR = 24, padT = 18, padB = 46;
    var pW = W - padL - padR, pH = H - padT - padB;

    // Grade milimetrada
    ctx.strokeStyle = tc.gridMinor;
    ctx.lineWidth = 1;
    for (var i = 0; i <= 8; i++) {
      var gx = padL + (pW * i) / 8;
      var gy = padT + (pH * i) / 8;
      ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, padT + pH); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(padL + pW, gy); ctx.stroke();
    }

    // Eixos
    ctx.strokeStyle = tc.axis;
    ctx.lineWidth = 1.8;
    ctx.strokeRect(padL, padT, pW, pH);

    if (!pts.length) return;
    var minX = Math.min.apply(null, pts.map(function (p) { return p.x; }));
    var maxX = Math.max.apply(null, pts.map(function (p) { return p.x; }));
    var minY = Math.min.apply(null, pts.map(function (p) { return p.y; }));
    var maxY = Math.max.apply(null, pts.map(function (p) { return p.y; }));
    var rx = Math.max(maxX - minX, 1e-4);
    var ry = Math.max(maxY - minY, 1e-4);
    minX -= rx * 0.12; maxX += rx * 0.12;
    minY -= ry * 0.16; maxY += ry * 0.16;

    function mapX(x) { return padL + ((x - minX) / (maxX - minX)) * pW; }
    function mapY(y) { return padT + pH - ((y - minY) / (maxY - minY)) * pH; }

    // Ticks numéricos (5 marcas em X e Y)
    ctx.fillStyle = tc.textSec;
    ctx.font = '600 9.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var tx = 0; tx <= 4; tx++) {
      var vx = minX + ((maxX - minX) * tx) / 4;
      ctx.fillText(fmtTickMMQ(vx, maxX - minX), mapX(vx), padT + pH + 5);
    }
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var ty = 0; ty <= 4; ty++) {
      var vy = minY + ((maxY - minY) * ty) / 4;
      ctx.fillText(fmtTickMMQ(vy, maxY - minY), padL - 6, mapY(vy));
    }

    // Reta ajustada MMQ clipada na área do gráfico
    if (fit) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, pW, pH);
      ctx.clip();
      ctx.strokeStyle = tc.primary;
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(mapX(minX), mapY(fit.a * minX + fit.b));
      ctx.lineTo(mapX(maxX), mapY(fit.a * maxX + fit.b));
      ctx.stroke();
      ctx.restore();
    }

    // Pontos experimentais com rótulo P1–P4 (posicionado fora da reta)
    pts.forEach(function (p) {
      var px = mapX(p.x), py = mapY(p.y);
      ctx.fillStyle = tc.accent;
      ctx.beginPath(); ctx.arc(px, py, 5.8, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = tc.bg; ctx.lineWidth = 1.6; ctx.stroke();

      var acima = fit ? (p.y >= fit.a * p.x + fit.b) : true;
      var ly = acima ? Math.max(padT + 10, py - 12) : Math.min(padT + pH - 10, py + 12);
      ctx.font = '800 9.5px ui-monospace, monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 3;
      ctx.lineJoin = 'round';
      ctx.strokeStyle = tc.bg;
      ctx.strokeText(p.label, px, ly);
      ctx.fillStyle = tc.text;
      ctx.fillText(p.label, px, ly);
    });

    // Rótulos dos eixos
    ctx.fillStyle = tc.textSec;
    ctx.font = '700 10.5px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(isCFIS2() ? 'Profundidade h (m)' : 'Deformação Δx (m)', padL + pW / 2, H - 8);
    ctx.save();
    ctx.translate(14, padT + pH / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textBaseline = 'middle';
    ctx.fillText(isCFIS2() ? 'Pressão p (kPa)' : 'Força F (N)', 0, 0);
    ctx.restore();

    if (window.CFIS && window.CFIS.desenharMarcaDagua) {
      window.CFIS.desenharMarcaDagua(ctx, W, H);
    }
  }

  function iniciarMiniMMQ() {
    if (!byId('pitch-mmq-canvas')) return;
    for (var i = 0; i < 4; i++) {
      var ix = byId('pitch-mmq-x' + i);
      var iy = byId('pitch-mmq-y' + i);
      if (ix) ix.addEventListener('input', desenharMiniMMQ);
      if (iy) iy.addEventListener('input', desenharMiniMMQ);
    }
    var btnReset = byId('pitch-mmq-reset');
    if (btnReset) {
      btnReset.addEventListener('click', function () {
        for (var j = 0; j < 4; j++) {
          var ix = byId('pitch-mmq-x' + j);
          var iy = byId('pitch-mmq-y' + j);
          if (ix) ix.value = String(mmqDefaults[j].x).replace('.', ',');
          if (iy) iy.value = String(mmqDefaults[j].y).replace('.', ',');
        }
        desenharMiniMMQ();
      });
    }
    desenharMiniMMQ();
  }

  /* -----------------------------------------------------------------------
     10) ROTINAS DO ALUNO (abas)
     ----------------------------------------------------------------------- */
  function iniciarRotinas() {
    var btns = Array.from(document.querySelectorAll('[data-rotina-btn]'));
    var panels = Array.from(document.querySelectorAll('[data-rotina-panel]'));
    if (!btns.length) return;
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        var k = b.getAttribute('data-rotina-btn');
        btns.forEach(function (x) { x.classList.toggle('ativo', x === b); });
        panels.forEach(function (p) { p.classList.toggle('ativo', p.getAttribute('data-rotina-panel') === k); });
      });
    });
  }

  /* -----------------------------------------------------------------------
     11) STATUS OFFLINE & BOTÃO NATIVO DE INSTALAÇÃO PWA
     ----------------------------------------------------------------------- */
  function iniciarPWA() {
    var st = byId('pitch-pwa-status');
    function atualizarNet() {
      if (!st) return;
      var on = navigator.onLine !== false;
      st.textContent = on ? '● Online (pronto para salvar offline)' : '● Offline (rodando 100% do cache local!)';
      st.className = 'pitch-net-pill ' + (on ? 'online' : 'offline');
    }
    atualizarNet();
    window.addEventListener('online', atualizarNet);
    window.addEventListener('offline', atualizarNet);

    var deferredPrompt = null;
    var btnInst = byId('pitch-btn-instalar-pwa');
    window.addEventListener('beforeinstallprompt', function (ev) {
      ev.preventDefault();
      deferredPrompt = ev;
      if (btnInst) btnInst.style.display = 'inline-flex';
    });
    if (btnInst) {
      btnInst.addEventListener('click', function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.finally(function () {
          deferredPrompt = null;
          btnInst.style.display = 'none';
        });
      });
    }
  }

  /* -----------------------------------------------------------------------
     12) BOOT & OBSERVADOR DE TEMA
     ----------------------------------------------------------------------- */
  function initEmbedMode() {
    var params;
    try { params = new URLSearchParams(window.location.search || ''); } catch (e) { return; }
    if (params.get('embed') !== '1') return;
    document.body.classList.add('pitch-embed');

    function enviarAltura() {
      try {
        var h = Math.max(
          document.documentElement.scrollHeight || 0,
          document.body.scrollHeight || 0
        );
        if (window.parent && window.parent !== window && h > 200) {
          window.parent.postMessage({ type: 'cfis-pitch-height', height: h }, window.location.origin === 'null' ? '*' : window.location.origin);
        }
      } catch (e) {}
    }

    window.addEventListener('message', function (ev) {
      if (!ev || !ev.data || ev.data.type !== 'cfis-theme-sync') return;
      if (ev.data.theme === 'dark' || ev.data.theme === 'light') {
        document.documentElement.setAttribute('data-theme', ev.data.theme);
        window.setTimeout(enviarAltura, 60);
      }
    });

    if (window.ResizeObserver) {
      var ro = new ResizeObserver(function () { enviarAltura(); });
      ro.observe(document.body);
    }
    window.addEventListener('load', enviarAltura);
    window.addEventListener('resize', enviarAltura);
    document.addEventListener('click', function () { window.setTimeout(enviarAltura, 120); });
    window.setTimeout(enviarAltura, 180);
    window.setTimeout(enviarAltura, 700);
  }

  function init() {
    initEmbedMode();
    construirCornerCtrl();
    iniciarAtalhos();
    iniciarInterceptacaoLinks();
    iniciarCarrosseisESequencias();
    iniciarControleTecladoEBotoes();
    iniciarTourTopbar();
    renderMapaModulos();
    iniciarAbasDemo();
    iniciarGuruDemo();
    iniciarCheckSimulado();
    iniciarMiniMMQ();
    iniciarRotinas();
    iniciarPWA();
    syncCapaClass();

    if (window.MutationObserver) {
      var obs = new MutationObserver(function () {
        desenharMiniLab(labAnimT);
        desenharMiniMMQ();
      });
      obs.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    }
    document.addEventListener('cfis:projetor', function () {
      syncCapaClass();
      if (!document.body.classList.contains('modo-projetor')) {
        fecharSpotlight();
        fecharOverlayPagina();
      }
      window.setTimeout(function () {
        desenharMiniLab(labAnimT);
        desenharMiniMMQ();
        syncCapaClass();
      }, 120);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
