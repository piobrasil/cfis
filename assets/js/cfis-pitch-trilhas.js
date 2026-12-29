/* =========================================================================
   CFIS / CFIS II — Pitch "5 Pontos de Partida" (Como usar por perfil)
   Motor compartilhado com overlay, carrossel/atalhos, mini-diagnóstico e
   "Teste da Fórmula Cega" adaptado automaticamente para CFIS e CFIS II.
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  function byId(id) { return document.getElementById(id); }

  function isCFIS2() {
    var cfg = window.CFIS_CONFIG || {};
    return /II|2/.test(String(cfg.sigla || ''));
  }

  function siglaCurso() {
    return isCFIS2() ? 'CFIS II' : 'CFIS';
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

  function renderMath(el) {
    if (el && window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(el);
    }
  }

  /* -----------------------------------------------------------------------
     0) CONTROLE DISCRETO DE TELA CHEIA (padrão pitch.html / pitch-lab-dados)
     ----------------------------------------------------------------------- */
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
      '<span class="pitch-corner-ind" id="pitch-corner-ind">1/8</span>' +
      '<button type="button" id="pitch-corner-next" title="Próximo (→)" aria-label="Próximo slide">›</button>' +
      '<button type="button" id="pitch-corner-exit" title="Sair da tela cheia (Esc)" aria-label="Sair da tela cheia">×</button>';
    document.body.appendChild(cornerCtrl);
    cornerInd = byId('pitch-corner-ind');
    cornerPrev = byId('pitch-corner-prev');
    cornerNext = byId('pitch-corner-next');

    cornerPrev.addEventListener('click', function () {
      if (!interceptarAvancoSeq(-1)) irParaSlide(getSlideIndexAtual() - 1);
    });
    cornerNext.addEventListener('click', function () {
      if (!interceptarAvancoSeq(1)) irParaSlide(getSlideIndexAtual() + 1);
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
    if (cornerNext) cornerNext.disabled = (idx >= total - 1);
  }

  /* -----------------------------------------------------------------------
     1) OVERLAY IFRAME PARA LINKS INTERNOS SEM SAIR DO MODO PROJETOR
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
    overlayEl.setAttribute('aria-label', 'Visualização sobreposta');
    overlayEl.innerHTML =
      '<div class="pitch-page-overlay-box">' +
        '<div class="pitch-page-overlay-head">' +
          '<strong class="pitch-page-overlay-title" id="pitch-page-overlay-title">' + siglaCurso() + '</strong>' +
          '<div class="pitch-page-overlay-actions">' +
            '<a class="btn btn-outline btn-sm" id="pitch-page-overlay-ext" href="index.html">Abrir página inteira ↗</a>' +
            '<button type="button" class="btn btn-primary btn-sm" id="pitch-page-overlay-close">✕ Fechar</button>' +
          '</div>' +
        '</div>' +
        '<iframe class="pitch-page-overlay-frame" id="pitch-page-overlay-frame" title="Conteúdo sobreposto"></iframe>' +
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
    if (overlayTitle) overlayTitle.textContent = titulo || siglaCurso();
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
    return /\.html$/i.test(href.split('?')[0].split('#')[0]);
  }

  function iniciarInterceptacaoLinks() {
    document.addEventListener('click', function (ev) {
      var a = ev.target && ev.target.closest ? ev.target.closest('a[href]') : null;
      if (!a || !linkEhLocalHtml(a) || a.id === 'pitch-page-overlay-ext') return;
      if (!a.closest('.pitch-deck')) return;

      var emProj = document.body.classList.contains('modo-projetor');
      var emEmbed = document.body.classList.contains('pitch-embed');
      if (emEmbed && !emProj) {
        ev.preventDefault();
        window.top.location.href = a.href;
        return;
      }
      if (!emProj) return;

      ev.preventDefault();
      var href = a.getAttribute('href');
      var txt = (a.getAttribute('data-overlay-titulo') || a.textContent || siglaCurso()).replace(/\s+/g, ' ').replace(/[→↗]+$/, '').trim();
      abrirOverlayPagina(href, txt);
    });
  }

  /* -----------------------------------------------------------------------
     2) MINI-DIAGNÓSTICO INTERATIVO (SLIDE 2)
     ----------------------------------------------------------------------- */
  function iniciarDiagnostico() {
    var cards = Array.from(document.querySelectorAll('[data-ptr-diag]'));
    var fb = byId('ptr-diag-feedback');
    if (!cards.length || !fb) return;

    var INFO = {
      '1': { slide: 2, nome: '① Modo Resgate', msg: 'Ótima notícia: não precisa correr. Sua melhor porta de entrada é reconstruir o alicerce com calma, usando o <strong>Saiba Mais</strong> e o <strong>Guru</strong>.' },
      '2': { slide: 3, nome: '② Modo Destravar', msg: 'Você já entendeu metade do jogo! Falta só trocar leitura passiva por <strong>previsão + tentativa guiada</strong> no Lab e no Simulado.' },
      '3': { slide: 4, nome: '③ Modo Vacina', msg: 'Auto-consciência de ouro! Todo mundo já caiu na fórmula cega um dia — a diferença é ganhar a vacina de <strong>unidade, sinal e condição aplicada</strong>.' },
      '4': { slide: 5, nome: '④ Modo Evolução', msg: 'Hora de sair da zona de conforto: <strong>Intermediário/Desafiador</strong>, <strong>Simulado de Prova</strong> e leitura crítica de <strong>resíduos no Lab de Dados</strong>.' },
      '5': { slide: 6, nome: '⑤ Modo Expansão', msg: 'Mentalidade de engenheiro(a)! Vá direto para as <strong>deduções completas</strong>, <strong>Situações-Problema</strong> e casos em que o modelo ideal falha.' }
    };

    cards.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var k = btn.getAttribute('data-ptr-diag');
        var info = INFO[k];
        if (!info) return;
        cards.forEach(function (c) { c.classList.toggle('ativo', c === btn); });
        fb.classList.add('selecionado');
        fb.innerHTML =
          '<div class="ptr-diag-fb-txt"><strong>Recomendado: ' + info.nome + '.</strong> ' + info.msg + '</div>' +
          '<button type="button" class="btn btn-primary btn-sm" id="ptr-diag-ir">Ir para ' + info.nome + ' →</button>';
        var irBtn = byId('ptr-diag-ir');
        if (irBtn) {
          irBtn.addEventListener('click', function () { irParaSlide(info.slide); });
        }
      });
    });
  }

  /* -----------------------------------------------------------------------
     3) TESTE DA FÓRMULA CEGA — LIVE (SLIDE 5, ADAPTADO PARA CFIS / CFIS II)
     ----------------------------------------------------------------------- */
  function iniciarVacinaLive() {
    var enunEl = byId('ptr-vacina-enunciado');
    var optsEl = byId('ptr-vacina-opts');
    var fbEl = byId('ptr-vacina-fb');
    var tabs = Array.from(document.querySelectorAll('[data-vacina-tab]'));
    if (!enunEl || !optsEl || !fbEl) return;

    var CASOS = isCFIS2() ? [
      {
        enunciado: 'Um bloco de $2\\,\\text{kg}$ desliza $5\\,\\text{m}$ na horizontal enquanto uma força de $10\\,\\text{N}$ atua <strong>perpendicular</strong> ao deslocamento ($\\theta = 90^\\circ$). Qual é o trabalho dessa força?',
        opcoes: [
          { lbl: 'A) $50\\,\\text{J}$', ok: false, why: '<strong>Quase pegou a vacina!</strong> $10 \\times 5 = 50$ ignora o $\\cos 90^\\circ = 0$. Força perpendicular ao deslocamento não transfere energia!' },
          { lbl: 'B) $100\\,\\text{J}$', ok: false, why: '<strong>Clássico da fórmula cega:</strong> multiplicou até a massa ($2 \\times 10 \\times 5$) só porque o número estava dando sopa no enunciado.' },
          { lbl: 'C) $0\\,\\text{J}$', ok: true, why: '<strong>Vacinado(a)!</strong> $W = F\\,d\\cos 90^\\circ = 0\\,\\text{J}$. Você interpretou a geometria <em>antes</em> de sair multiplicando.' },
          { lbl: 'D) $-50\\,\\text{J}$', ok: false, why: '<strong>Sinal chutado!</strong> Trabalho negativo só aparece quando a força se opõe ao deslocamento ($\\theta > 90^\\circ$). Aqui $\\theta = 90^\\circ$.' }
        ]
      },
      {
        enunciado: 'Para calcular a pressão hidrostática a $2\\,\\text{m}$ de profundidade ($\\rho = 1000\\,\\text{kg/m}^3$, $g = 10\\,\\text{m/s}^2$), alguém digitou $h = 200$ (em cm!) e obteve $2{,}0 \\times 10^6\\,\\text{Pa}$ (~20 atmosferas!). Onde doeu?',
        opcoes: [
          { lbl: 'A) Na massa da piscina', ok: false, why: 'A pressão hidrostática $\\rho g h$ nem depende da massa total de água — depende só de $\\rho$, $g$ e $h$!' },
          { lbl: 'B) Misturou cm com SI', ok: true, why: '<strong>Vacina aplicada!</strong> $20$ atmosferas num mergulho de piscina é sinal vermelho gritante. Só olhar a <em>ordem de grandeza</em> já teria pego o erro de unidade!' },
          { lbl: 'C) Faltou dividir por 2', ok: false, why: 'Não há fator $1/2$ em Stevin ($\\Delta p = \\rho g h$). O problema foi pura mistura de unidade ($\\text{cm}$ vs $\\text{m}$).' },
          { lbl: 'D) Nada, faz sentido', ok: false, why: 'Opa! $20\\,\\text{atm}$ equivale a ~200 m no oceano — seus ouvidos saberiam na hora que isso não é uma piscina.' }
        ]
      }
    ] : [
      {
        enunciado: 'Um carro a $72\\,\\text{km/h}$ freia com desaceleração de $4\\,\\text{m/s}^2$. Em quanto tempo ele para completamente?',
        opcoes: [
          { lbl: 'A) $18\\,\\text{s}$', ok: false, why: '<strong>Caiu na pegadinha mais famosa da Física I!</strong> $72/4 = 18$ misturou $\\text{km/h}$ com $\\text{m/s}^2$. Convertendo: $72/3{,}6 = 20\\,\\text{m/s}$.' },
          { lbl: 'B) $-18\\,\\text{s}$', ok: false, why: '<strong>Combo duplo!</strong> Além de esquecer a conversão $\\text{km/h} \\to \\text{m/s}$, aceitou um <em>tempo negativo</em> porque a calculadora disse.' },
          { lbl: 'C) $5\\,\\text{s}$', ok: true, why: '<strong>Vacinado(a)!</strong> $v_0 = 72/3{,}6 = 20\\,\\text{m/s}$, logo $t = 20/4 = 5\\,\\text{s}$ — tempo positivo, unidade coerente e faz sentido numa freada real!' },
          { lbl: 'D) $0{,}2\\,\\text{s}$', ok: false, why: '<strong>Fórmula invertida:</strong> calculou $a/v_0$ em vez de $v_0/a$. Análise dimensional em <strong>M1</strong> mata esse erro em 2 segundos!' }
        ]
      },
      {
        enunciado: 'Num lançamento vertical do chão, a equação do 2º grau devolveu duas raízes: $t_1 = -1{,}0\\,\\text{s}$ e $t_2 = 4{,}0\\,\\text{s}$. O cronômetro começou em $t = 0$. Qual você entrega pro chefe?',
        opcoes: [
          { lbl: 'A) As duas (deu na conta!)', ok: false, why: 'Matemática obedece a parábola inteira; a Física pergunta <em>qual pedaço faz sentido</em> depois que o objeto foi lançado!' },
          { lbl: 'B) Só $t_2 = 4{,}0\\,\\text{s}$', ok: true, why: '<strong>Vacina aplicada!</strong> $t_1 = -1{,}0\\,\\text{s}$ é só a matemática imaginando o passado antes de $t = 0$. O evento real após o lançamento ocorre em $4{,}0\\,\\text{s}$.' },
          { lbl: 'C) A média: $1{,}5\\,\\text{s}$', ok: false, why: 'Opa! A média das raízes dá o instante do <em>ponto mais alto</em> — não o instante de retorno ao solo.' },
          { lbl: 'D) Só $t_1 = -1{,}0\\,\\text{s}$', ok: false, why: 'A menos que seu projeto inclua uma máquina do tempo, $t < 0$ não responde ao tempo de voo após o disparo.' }
        ]
      }
    ];

    function renderCaso(idx) {
      var caso = CASOS[idx] || CASOS[0];
      tabs.forEach(function (t, i) { t.classList.toggle('ativo', i === idx); });
      enunEl.innerHTML = caso.enunciado;
      optsEl.innerHTML = caso.opcoes.map(function (o, oi) {
        return '<button type="button" class="pitch-quiz-opt" data-vacina-opt="' + oi + '">' + o.lbl + '</button>';
      }).join('');
      fbEl.className = 'ptr-vacina-fb';
      fbEl.innerHTML = '';

      Array.from(optsEl.querySelectorAll('[data-vacina-opt]')).forEach(function (btn) {
        btn.addEventListener('click', function () {
          var oi = parseInt(btn.getAttribute('data-vacina-opt'), 10);
          var op = caso.opcoes[oi];
          if (!op) return;
          Array.from(optsEl.querySelectorAll('[data-vacina-opt]')).forEach(function (b, bi) {
            b.classList.remove('correto', 'errado');
            if (caso.opcoes[bi].ok) b.classList.add('correto');
            else if (b === btn && !op.ok) b.classList.add('errado');
          });
          fbEl.className = 'ptr-vacina-fb ' + (op.ok ? 'ok' : 'err');
          fbEl.innerHTML = op.why;
          renderMath(fbEl);
        });
      });

      renderMath(enunEl);
      renderMath(optsEl);
    }

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        renderCaso(parseInt(tab.getAttribute('data-vacina-tab'), 10) || 0);
      });
    });

    renderCaso(0);
  }

  /* -----------------------------------------------------------------------
     3B) REVEAL PROGRESSIVO DOS 2 BOXES LATERAIS (SLIDES 3–7: indices 2..6)
     ----------------------------------------------------------------------- */
  var seqSlides = [2, 3, 4, 5, 6];
  var seqRevelados = { 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };

  function aplicarEstadoSeq(slideIdx, qtd) {
    var slide = getSlides()[slideIdx];
    if (!slide) return;
    var boxes = Array.from(slide.querySelectorAll('[data-ptr-seq-box]'));
    var max = boxes.length;
    var clamped = Math.max(0, Math.min(max, qtd));
    seqRevelados[slideIdx] = clamped;
    boxes.forEach(function (box, i) {
      var ligado = i < clamped;
      box.classList.toggle('ptr-box-muted', !ligado);
      box.classList.toggle('ptr-box-ativo', ligado);
    });
  }

  function iniciarSequenciaLateral() {
    seqSlides.forEach(function (sIdx) {
      var slide = getSlides()[sIdx];
      if (!slide) return;
      aplicarEstadoSeq(sIdx, 0);
      var boxes = Array.from(slide.querySelectorAll('[data-ptr-seq-box]'));
      boxes.forEach(function (box, i) {
        box.addEventListener('click', function (ev) {
          if (ev.target && ev.target.closest && ev.target.closest('a, button, input, select, textarea')) return;
          if (i >= seqRevelados[sIdx]) {
            aplicarEstadoSeq(sIdx, i + 1);
          }
        });
      });
    });
  }

  function interceptarAvancoSeq(delta) {
    if (!document.body.classList.contains('modo-projetor')) return false;
    var sIdx = getSlideIndexAtual();
    if (seqSlides.indexOf(sIdx) === -1) return false;
    var slide = getSlides()[sIdx];
    if (!slide) return false;
    var totalBoxes = slide.querySelectorAll('[data-ptr-seq-box]').length;
    if (!totalBoxes) return false;
    var atual = seqRevelados[sIdx] || 0;
    if (delta > 0 && atual < totalBoxes) {
      aplicarEstadoSeq(sIdx, atual + 1);
      return true;
    }
    if (delta < 0 && atual > 0) {
      aplicarEstadoSeq(sIdx, atual - 1);
      return true;
    }
    return false;
  }

  /* -----------------------------------------------------------------------
     4) BOTÕES ATALHO, GURU E TECLADO DO PROJETOR
     ----------------------------------------------------------------------- */
  function iniciarControles() {
    document.querySelectorAll('[data-pitch-goto]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(btn.getAttribute('data-pitch-goto'), 10);
        if (!isNaN(idx)) irParaSlide(idx);
      });
    });

    var btnGuru = byId('ptr-btn-guru-1');
    if (btnGuru) {
      btnGuru.addEventListener('click', function () {
        var fab = document.querySelector('#cfis-guru-fab, .guru-fab');
        if (fab) fab.click();
      });
    }

    document.addEventListener('keydown', function (ev) {
      if (overlayPaginaAberto() && ev.key === 'Escape') {
        ev.preventDefault();
        ev.stopPropagation();
        fecharOverlayPagina();
        return;
      }
      if (!document.body.classList.contains('modo-projetor')) return;
      if (byId('cfis-guru-drawer') && byId('cfis-guru-drawer').classList.contains('aberto')) return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (ev.key === 'ArrowRight' || ev.key === 'PageDown' || ev.key === ' ') {
        if (interceptarAvancoSeq(1)) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        window.setTimeout(syncCapaClass, 40);
      } else if (ev.key === 'ArrowLeft' || ev.key === 'PageUp') {
        if (interceptarAvancoSeq(-1)) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        window.setTimeout(syncCapaClass, 40);
      }
    }, true);

    document.addEventListener('click', function (ev) {
      var nextBtn = ev.target && ev.target.closest ? ev.target.closest('#cfis-slide-next, #pitch-corner-next') : null;
      var prevBtn = ev.target && ev.target.closest ? ev.target.closest('#cfis-slide-prev, #pitch-corner-prev') : null;
      if (nextBtn) {
        if (interceptarAvancoSeq(1)) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        window.setTimeout(syncCapaClass, 40);
      } else if (prevBtn) {
        if (interceptarAvancoSeq(-1)) {
          ev.preventDefault();
          ev.stopPropagation();
          return;
        }
        window.setTimeout(syncCapaClass, 40);
      } else if (ev.target && ev.target.closest && ev.target.closest('#cfis-slide-bar [data-slide-goto]')) {
        window.setTimeout(syncCapaClass, 40);
      }
    }, true);

    if (window.MutationObserver) {
      var obsSlides = new MutationObserver(syncCapaClass);
      getSlides().forEach(function (sl) {
        obsSlides.observe(sl, { attributes: true, attributeFilter: ['class'] });
      });
      var obsBody = new MutationObserver(syncCapaClass);
      obsBody.observe(document.body, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function iniciarEmbed() {
    if (!/[?&]embed=1\b/.test(window.location.search)) return;
    document.body.classList.add('pitch-embed');
    function postAltura() {
      var deck = document.querySelector('.pitch-deck');
      var h = deck ? deck.scrollHeight : document.body.scrollHeight;
      try {
        window.parent.postMessage({ type: 'cfis-pitch-height', height: h }, window.location.origin === 'null' ? '*' : window.location.origin);
      } catch (e) {}
    }
    window.addEventListener('load', postAltura);
    window.addEventListener('resize', postAltura);
    window.addEventListener('message', function (ev) {
      if (!ev || !ev.data || ev.data.type !== 'cfis-theme-sync') return;
      if (ev.data.theme === 'dark' || ev.data.theme === 'light') {
        document.documentElement.setAttribute('data-theme', ev.data.theme);
      }
    });
    setTimeout(postAltura, 250);
  }

  function iniciar() {
    iniciarEmbed();
    construirCornerCtrl();
    iniciarInterceptacaoLinks();
    iniciarDiagnostico();
    iniciarVacinaLive();
    iniciarSequenciaLateral();
    iniciarControles();
    syncCapaClass();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
