/* =========================================================================
   CFIS — Arena ao Vivo (Estilo Kahoot) • Controlador do Host (Projetor)
   • Sorteio 6 fáceis + 3 médias + 1 difícil (10 objetivas A/B/C/D)
   • Protegido por senha docente (via data-requer-senha + CFIS.autenticarProfessor)
   • Modo Online ao Vivo (PIN 6 dígitos + QR Code + Streak + Pódio via GAS)
   • Modo Teste Offline (Solo) para ensaiar sem depender de rede
   • Efeitos sonoros via Web Audio API + confete em Canvas
   ========================================================================= */
(function () {
  'use strict';

  var SHAPES = ['▲', '◆', '●', '■'];
  var NIVEL_LBL = { basico: 'Fácil', intermediario: 'Média', desafiador: 'Difícil' };
  var TEMPO_POR_NIVEL = { basico: 30, intermediario: 60, desafiador: 120 };
  function tempoDoNivel(niv) { return TEMPO_POR_NIVEL[niv] || 30; }
  var BASE_PUBLICA = 'https://piobrasil.github.io/cfis/';

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function getWebAppUrl() {
    return String((window.CFIS_CONFIG && window.CFIS_CONFIG.formsWebAppUrl) || '').trim();
  }

  function montarUrlAluno(pin) {
    var base = BASE_PUBLICA;
    if (window.location && /^https?:/i.test(window.location.origin) && window.location.hostname.indexOf('github.io') >= 0) {
      var dataBase = (document.body && document.body.getAttribute('data-base')) || './';
      if (!dataBase.endsWith('/')) dataBase += '/';
      try {
        base = new URL(dataBase, window.location.href).href;
      } catch (e) {}
    }
    var extra = (host.modo === 'checkin') ? '&modo=checkin' : '';
    return base + 'arena.html?pin=' + encodeURIComponent(pin) + extra + '&v=2026-12-29b';
  }

  /* ==================== LINK ULTRA-CURTO (JSONP is.gd + fallback /j) ==================== */
  var shortUrlCache = {};
  var jsonpSeq = 0;

  function formatarSemProto(u) {
    return String(u || '').replace(/^https?:\/\//i, '').replace(/\/$/, '');
  }

  function copiarTexto(txt, btn) {
    var rotOrig = btn ? btn.textContent : '';
    var done = function () {
      if (!btn) return;
      btn.textContent = '✓ Copiado';
      setTimeout(function () { btn.textContent = rotOrig; }, 1600);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(txt).then(done).catch(function () {
        var ta = document.createElement('textarea');
        ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
        document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        done();
      });
    } else {
      var ta = document.createElement('textarea');
      ta.value = txt; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); } catch (e) {}
      document.body.removeChild(ta);
      done();
    }
  }

  function encurtarUrlSala(urlLonga, cb) {
    if (!urlLonga) return;
    if (shortUrlCache[urlLonga]) { cb(shortUrlCache[urlLonga]); return; }
    var finalizado = false;
    var cbName = 'cfisIsgdCb_' + (++jsonpSeq) + '_' + Date.now();
    var scr = document.createElement('script');
    var timer = setTimeout(function () {
      if (finalizado) return;
      finalizado = true;
      limpar();
      cb('');
    }, 4500);
    function limpar() {
      clearTimeout(timer);
      try { delete window[cbName]; } catch (e) { window[cbName] = undefined; }
      if (scr.parentNode) scr.parentNode.removeChild(scr);
    }
    window[cbName] = function (data) {
      if (finalizado) return;
      finalizado = true;
      limpar();
      var shortUrl = (data && data.shorturl && /^https?:\/\//i.test(data.shorturl)) ? String(data.shorturl) : '';
      if (shortUrl) shortUrlCache[urlLonga] = shortUrl;
      cb(shortUrl);
    };
    scr.onerror = function () {
      if (finalizado) return;
      finalizado = true;
      limpar();
      cb('');
    };
    scr.src = 'https://is.gd/create.php?format=json&url=' + encodeURIComponent(urlLonga) + '&callback=' + encodeURIComponent(cbName);
    document.head.appendChild(scr);
  }

  function fmtPin(pin) {
    var s = String(pin || '');
    return s.length === 6 ? s.slice(0, 3) + ' ' + s.slice(3) : s;
  }

  function avSvg(code, sz) {
    return (window.CDIN_AVATARES && typeof window.CDIN_AVATARES.svg === 'function')
      ? window.CDIN_AVATARES.svg(code || 'raposa:nenhum', sz || 36)
      : '';
  }

  function renderMath(el) {
    if (!el) return;
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(el);
    } else if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false },
            { left: '\\[', right: '\\]', display: true }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  /* ==================== WEB AUDIO (MÚSICA ESTILO KAHOOT + EFEITOS) ==================== */
  var audioCtx = null;
  var somAtivo = true;
  var musicaHandle = null;
  var musicaModo = null; // 'lobby' | 'pergunta' | 'urgente' | null
  var musicaPasso = 0;

  function garantirAudio() {
    if (!somAtivo) return null;
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      return audioCtx;
    } catch (e) { return null; }
  }

  function beep(freq, dur, type, vol, delay) {
    var ctx = garantirAudio(); if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = type || 'triangle';
      o.frequency.setValueAtTime(freq, t0);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(vol || 0.14, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + dur + 0.025);
    } catch (e) {}
  }

  function kick(vol, delay) {
    var ctx = garantirAudio(); if (!ctx) return;
    try {
      var t0 = ctx.currentTime + (delay || 0);
      var o = ctx.createOscillator();
      var g = ctx.createGain();
      o.type = 'sine';
      o.frequency.setValueAtTime(145, t0);
      o.frequency.exponentialRampToValueAtTime(42, t0 + 0.11);
      g.gain.setValueAtTime(vol || 0.14, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.13);
      o.connect(g); g.connect(ctx.destination);
      o.start(t0); o.stop(t0 + 0.15);
    } catch (e) {}
  }

  // Arranjo chiptune/marimba saltitante estilo quiz-show (16 colcheias por loop)
  var N = {
    C3:130.81, D3:146.83, E3:164.81, F3:174.61, G3:196.00, A3:220.00, Bb3:233.08, B3:246.94,
    C4:261.63, D4:293.66, E4:329.63, F4:349.23, G4:392.00, A4:440.00, Bb4:466.16, C5:523.25,
    D5:587.33, E5:659.25, F5:698.46, G5:783.99, A5:880.00, R:0
  };
  var LOOP_LOBBY_MEL = [N.F4,N.R,N.A4,N.C5,N.R,N.A4,N.G4,N.R, N.D4,N.R,N.F4,N.A4,N.R,N.G4,N.F4,N.R,
                        N.G4,N.R,N.Bb4,N.D5,N.R,N.C5,N.Bb4,N.R, N.C5,N.R,N.A4,N.G4,N.F4,N.R,N.C4,N.R];
  var LOOP_LOBBY_BAS = [N.F3,N.R,N.R,N.C3,N.F3,N.R,N.R,N.C3, N.D3,N.R,N.R,N.A3,N.D3,N.R,N.R,N.A3,
                        N.G3,N.R,N.R,N.D3,N.G3,N.R,N.R,N.D3, N.C3,N.R,N.E3,N.R,N.G3,N.R,N.C3,N.R];
  var LOOP_QUIZ_MEL  = [N.D5,N.R,N.F5,N.R,N.D5,N.C5,N.D5,N.R, N.A4,N.R,N.C5,N.R,N.Bb4,N.A4,N.G4,N.R,
                        N.F4,N.R,N.A4,N.R,N.D5,N.R,N.C5,N.Bb4, N.A4,N.G4,N.A4,N.R,N.E4,N.R,N.G4,N.R];
  var LOOP_QUIZ_BAS  = [N.D3,N.R,N.D3,N.R,N.A3,N.R,N.D3,N.R, N.C3,N.R,N.C3,N.R,N.G3,N.R,N.C3,N.R,
                        N.Bb3,N.R,N.Bb3,N.R,N.F3,N.R,N.Bb3,N.R, N.A3,N.R,N.A3,N.R,N.A3,N.G3,N.F3,N.E3];

  function pararMusica() {
    if (musicaHandle) { clearInterval(musicaHandle); musicaHandle = null; }
    musicaModo = null;
  }

  function tocarMusica(modo) {
    if (!somAtivo) { pararMusica(); return; }
    if (musicaModo === modo && musicaHandle) return;
    pararMusica();
    musicaModo = modo;
    musicaPasso = 0;
    var stepMs = modo === 'urgente' ? 115 : (modo === 'pergunta' ? 148 : 178);
    var mel = modo === 'lobby' ? LOOP_LOBBY_MEL : LOOP_QUIZ_MEL;
    var bas = modo === 'lobby' ? LOOP_LOBBY_BAS : LOOP_QUIZ_BAS;

    function tickBeat() {
      if (!somAtivo || !host.overlay || !host.overlay.classList.contains('aberto')) { pararMusica(); return; }
      var i = musicaPasso % mel.length;
      if (mel[i]) beep(mel[i], stepMs * 0.0014, modo === 'lobby' ? 'triangle' : 'square', modo === 'lobby' ? 0.065 : 0.042, 0);
      if (bas[i]) beep(bas[i], stepMs * 0.0018, 'triangle', 0.095, 0);
      if (i % 4 === 0) kick(modo === 'urgente' ? 0.14 : 0.095, 0);
      musicaPasso++;
    }
    tickBeat();
    musicaHandle = setInterval(tickBeat, stepMs);
  }

  function somTick(urgente) { beep(urgente ? 880 : 620, 0.08, 'sine', urgente ? 0.11 : 0.07, 0); }
  function somVai() { beep(523.25, 0.14, 'triangle', 0.14, 0); beep(659.25, 0.14, 'triangle', 0.14, 0.09); beep(1046.5, 0.28, 'triangle', 0.16, 0.18); }
  function somRevelar() { pararMusica(); beep(523.25, 0.18, 'triangle', 0.15, 0); beep(659.25, 0.18, 'triangle', 0.15, 0.1); beep(783.99, 0.3, 'triangle', 0.15, 0.2); }
  function somPodio() {
    pararMusica();
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach(function (f, i) {
      beep(f, i === 5 ? 0.55 : 0.16, 'triangle', 0.16, i * 0.12 + (i === 5 ? 0.05 : 0));
    });
  }

  /* ==================== CONFETE EM CANVAS ==================== */
  var confTimer = null;
  function iniciarConfete(cv) {
    pararConfete();
    if (!cv) return;
    var ctx = cv.getContext('2d');
    var w = cv.width = window.innerWidth;
    var h = cv.height = window.innerHeight;
    var cores = ['#E21B3C', '#1368CE', '#FACC15', '#22C55E', '#FB923C', '#FFFFFF'];
    var pecas = [];
    for (var i = 0; i < 110; i++) {
      pecas.push({
        x: Math.random() * w, y: -Math.random() * h * 0.6,
        vx: (Math.random() - 0.5) * 3.2, vy: 2.2 + Math.random() * 3.5,
        sz: 6 + Math.random() * 7, rot: Math.random() * Math.PI, vr: (Math.random() - 0.5) * 0.22,
        cor: cores[i % cores.length]
      });
    }
    function step() {
      ctx.clearRect(0, 0, w, h);
      pecas.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        if (p.y > h + 20) { p.y = -20; p.x = Math.random() * w; }
        ctx.save();
        ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.cor;
        ctx.fillRect(-p.sz / 2, -p.sz / 4, p.sz, p.sz * 0.55);
        ctx.restore();
      });
      confTimer = requestAnimationFrame(step);
    }
    step();
  }
  function pararConfete() {
    if (confTimer) { cancelAnimationFrame(confTimer); confTimer = null; }
  }

  /* ==================== SORTEIO 6 / 3 / 1 & CHECK-IN (5 / 8) ==================== */
  function embaralharAlternativas(b, embaralharAlts, meta) {
    var alts = b.alternativas.slice();
    var correta = b.correta;
    if (embaralharAlts) {
      var ordem = shuffle([0, 1, 2, 3]);
      alts = ordem.map(function (k) { return b.alternativas[k]; });
      correta = ordem.indexOf(b.correta);
    }
    var item = { id: b.id, nivel: b.nivel || 'basico', q: b.q, alts: alts, correta: correta, res: b.res || b.gab || '' };
    if (meta && meta.origemTipo) item.origemTipo = meta.origemTipo;
    if (meta && meta.origemLabel) item.origemLabel = meta.origemLabel;
    if (b.tema) item.tema = b.tema;
    return item;
  }

  function sortearPacote(dadosBanco, embaralharAlts) {
    var lista = (dadosBanco && Array.isArray(dadosBanco.banco)) ? dadosBanco.banco : [];
    var obj = lista.filter(function (x) { return Array.isArray(x.alternativas) && x.alternativas.length === 4 && typeof x.correta === 'number'; });
    var bas = shuffle(obj.filter(function (x) { return x.nivel === 'basico'; })).slice(0, 6);
    var med = shuffle(obj.filter(function (x) { return x.nivel === 'intermediario'; })).slice(0, 3);
    var dif = shuffle(obj.filter(function (x) { return x.nivel === 'desafiador'; })).slice(0, 1);
    return bas.concat(med, dif).map(function (b) { var it = embaralharAlternativas(b, embaralharAlts); it.tempo = tempoDoNivel(it.nivel); return it; });
  }

  function getBancoPorCodigo(cod) {
    if (!cod) return null;
    var nome = String(cod).toUpperCase() + '_QUESTOES';
    return window[nome] || null;
  }

  function filtrarObjetivas(lista) {
    if (!Array.isArray(lista)) return [];
    return lista.filter(function (x) {
      return x && Array.isArray(x.alternativas) && x.alternativas.length === 4 && typeof x.correta === 'number';
    });
  }

  function sortearCheckin(opts, qtd, embaralharAlts) {
    var total = qtd === 8 ? 8 : 5;
    var nRevAlvo = total === 8 ? 4 : 3;
    var nResgAlvo = total - nRevAlvo;

    var antCod = (opts && opts.anteriorCodigo) ? String(opts.anteriorCodigo).toUpperCase() : '';
    var modCod = (opts && opts.modulo) ? String(opts.modulo).toUpperCase() : host.modulo;
    var modId = (opts && opts.moduloId) ? String(opts.moduloId).toLowerCase() : modCod.toLowerCase();

    var bancoAnt = getBancoPorCodigo(antCod);
    var objAnt = bancoAnt ? filtrarObjetivas(bancoAnt.banco) : [];
    var basAnt = shuffle(objAnt.filter(function (x) { return x.nivel === 'basico'; }));
    var medAnt = shuffle(objAnt.filter(function (x) { return x.nivel === 'intermediario'; }));
    var revPool = (total === 8)
      ? basAnt.slice(0, 3).concat(medAnt.slice(0, 1))
      : basAnt.slice(0, nRevAlvo);
    if (revPool.length < nRevAlvo) {
      var usadosRev = {};
      revPool.forEach(function (x) { usadosRev[x.id] = true; });
      revPool = revPool.concat(shuffle(objAnt.filter(function (x) { return !usadosRev[x.id]; })).slice(0, nRevAlvo - revPool.length));
    }

    var mapaResg = window.CDIN_RESGATE_QUESTOES || {};
    var objResg = shuffle(filtrarObjetivas(mapaResg[modId] || []));

    var revSel = revPool.slice(0, nRevAlvo);
    var resgSel = objResg.slice(0, nResgAlvo);

    // Completa se um dos dois bancos for menor que o alvo
    if (revSel.length + resgSel.length < total) {
      var faltam = total - (revSel.length + resgSel.length);
      var usadosR = {};
      resgSel.forEach(function (x) { usadosR[x.id] = true; });
      var extrasResg = objResg.filter(function (x) { return !usadosR[x.id]; }).slice(0, faltam);
      resgSel = resgSel.concat(extrasResg);
      faltam = total - (revSel.length + resgSel.length);
      if (faltam > 0) {
        var usadosA = {};
        revSel.forEach(function (x) { usadosA[x.id] = true; });
        var extrasAnt = shuffle(objAnt.filter(function (x) { return !usadosA[x.id]; })).slice(0, faltam);
        revSel = revSel.concat(extrasAnt);
      }
    }

    var revItems = revSel.map(function (b) {
      return embaralharAlternativas(b, embaralharAlts, {
        origemTipo: 'revisao',
        origemLabel: antCod ? ('Revisão ' + antCod) : 'Revisão'
      });
    });
    var resgItems = resgSel.map(function (b) {
      return embaralharAlternativas(b, embaralharAlts, {
        origemTipo: 'resgate',
        origemLabel: 'Resgate ' + modCod
      });
    });

    // Primeiro revisão da aula passada, depois resgate de pré-requisitos
    return revItems.concat(resgItems);
  }

  function origemBadgeHtml(q) {
    if (!q || !q.origemLabel) return '';
    var cls = q.origemTipo === 'resgate' ? 'checkin-pill-resg' : 'checkin-pill-rev';
    return '<span class="checkin-origin-pill ' + cls + '">' + esc(q.origemLabel) + '</span>';
  }

  /* ==================== ESTADO DO HOST ==================== */
  var host = {
    overlay: null, stage: null, topPin: null, topLink: null, topBrand: null, shortUrl: '', confCv: null,
    modo: 'arena', // 'arena' | 'checkin'
    modulo: 'M0', dados: null, questoes: [],
    tempoLim: 30, embaralharAlts: true,
    checkinCfg: { qtd: 5, tempo: 20, som: false, embaralharAlts: true },
    checkinOpts: null,
    statsCheckin: [],
    jaEstavaFullscreen: false,
    arenaSnapshot: null,
    online: false, pin: '', hostKey: '',
    fase: 'lobby', qIdx: 0,
    qInicioMs: 0,
    jogadores: [], ranking: [], dist: [0, 0, 0, 0], totalResp: 0,
    pollHandle: null, tickHandle: null, ultSeg: -1,
    soloResp: null, soloPts: 0, soloAcertos: 0, soloStreak: 0
  };

  function atualizarCabecalhoHost() {
    if (!host.topBrand) return;
    if (host.modo === 'checkin') {
      var ant = (host.checkinOpts && host.checkinOpts.anteriorCodigo) ? (' • ← ' + host.checkinOpts.anteriorCodigo) : '';
      host.topBrand.textContent = 'Revisão • ' + host.modulo + ant;
      var brandWrap = host.topBrand.parentNode;
      if (brandWrap && brandWrap.firstChild && brandWrap.firstChild.nodeType === 3) {
        brandWrap.firstChild.nodeValue = '⚡ ';
      }
    } else {
      host.topBrand.textContent = 'Arena CFIS • ' + host.modulo;
      var bw = host.topBrand.parentNode;
      if (bw && bw.firstChild && bw.firstChild.nodeType === 3) {
        bw.firstChild.nodeValue = '🎮 ';
      }
    }
    var btnSom = host.overlay && host.overlay.querySelector('#arena-btn-som');
    if (btnSom) btnSom.textContent = somAtivo ? '🔊 Som' : '🔇 Mudo';
  }

  function pararTimersHost() {
    if (host.pollHandle) { clearInterval(host.pollHandle); host.pollHandle = null; }
    if (host.tickHandle) { clearInterval(host.tickHandle); host.tickHandle = null; }
    pararMusica();
    pararConfete();
  }

  function atualizarBotaoTelaCheia() {
    var b = host.overlay && host.overlay.querySelector('#arena-btn-full');
    if (!b) return;
    var ativo = !!document.fullscreenElement;
    b.textContent = ativo ? '🗗 Sair tela cheia' : '⛶ Tela cheia';
  }

  function entrarTelaCheia() {
    var ov = garantirOverlay();
    try {
      if (!document.fullscreenElement && ov.requestFullscreen) {
        var p = ov.requestFullscreen();
        if (p && typeof p.catch === 'function') p.catch(function () {});
      }
    } catch (e) {}
  }

  function alternarTelaCheia() {
    try {
      if (document.fullscreenElement) {
        if (document.exitFullscreen) document.exitFullscreen().catch(function () {});
      } else {
        entrarTelaCheia();
      }
    } catch (e) {}
  }

  function garantirOverlay() {
    if (host.overlay) return host.overlay;
    var ov = document.createElement('div');
    ov.className = 'arena-overlay';
    ov.id = 'cfis-arena-overlay';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.innerHTML =
      '<canvas class="arena-confetti-cv" id="arena-confetti-cv"></canvas>' +
      '<div class="arena-host-top">' +
        '<div class="arena-brand">🎮 <span id="arena-top-brand">Arena CFIS • ' + esc(host.modulo) + '</span> <span class="arena-pin-mini" id="arena-top-pin" style="display:none;"></span><span class="arena-pin-mini arena-link-mini" id="arena-top-link" style="display:none;"></span></div>' +
        '<div class="arena-top-btns">' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-full" title="Alternar tela cheia">⛶ Tela cheia</button>' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-som" title="Alternar música e efeitos sonoros">🔊 Som</button>' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-fechar">✕ Fechar</button>' +
        '</div>' +
      '</div>' +
      '<div class="arena-host-stage" id="arena-host-stage"></div>';
    document.body.appendChild(ov);

    host.overlay = ov;
    host.stage = ov.querySelector('#arena-host-stage');
    host.topPin = ov.querySelector('#arena-top-pin');
    host.topLink = ov.querySelector('#arena-top-link');
    host.topBrand = ov.querySelector('#arena-top-brand');
    host.confCv = ov.querySelector('#arena-confetti-cv');

    ov.querySelector('#arena-btn-full').addEventListener('click', alternarTelaCheia);
    document.addEventListener('fullscreenchange', atualizarBotaoTelaCheia);

    ov.querySelector('#arena-btn-som').addEventListener('click', function () {
      somAtivo = !somAtivo;
      this.textContent = somAtivo ? '🔊 Som' : '🔇 Mudo';
      if (!somAtivo) {
        pararMusica();
      } else if (host.fase === 'lobby') {
        tocarMusica('lobby');
      } else if (host.fase === 'pergunta') {
        tocarMusica('pergunta');
      }
    });
    ov.querySelector('#arena-btn-fechar').addEventListener('click', fecharOverlay);
    document.addEventListener('keydown', function (ev) {
      if (!host.overlay || !host.overlay.classList.contains('aberto')) return;
      if (ev.key === 'Escape') { fecharOverlay(); return; }
      var tag = (ev.target && ev.target.tagName) || '';
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;
      if (ev.key === 'Enter' || ev.key === 'ArrowRight' || ev.key === ' ' || ev.code === 'Space') {
        if (host.fase === 'revelado') {
          var bRev = host.stage.querySelector('#arena-btn-pos-rev');
          if (bRev) { ev.preventDefault(); bRev.click(); }
        } else if (host.fase === 'ranking') {
          var bPrx = host.stage.querySelector('#arena-btn-prox-q');
          if (bPrx) { ev.preventDefault(); bPrx.click(); }
        } else if (host.fase === 'lobby') {
          var bIni = host.stage.querySelector('#arena-btn-iniciar');
          if (bIni) { ev.preventDefault(); bIni.click(); }
        }
      }
    });
    return ov;
  }

  function fecharOverlay() {
    pararTimersHost();
    try {
      if (!host.jaEstavaFullscreen && document.fullscreenElement === host.overlay && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    } catch (e) {}
    host.jaEstavaFullscreen = false;
    if (host.online && host.pin && host.hostKey) {
      var u = getWebAppUrl();
      if (u) {
        fetch(u + '?acao=quiz_encerrar&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey)).catch(function () {});
      }
    }
    host.online = false; host.pin = ''; host.hostKey = ''; host.shortUrl = '';
    if (host.topPin) host.topPin.style.display = 'none';
    if (host.topLink) host.topLink.style.display = 'none';
    if (host.topLink) { host.topLink.style.display = 'none'; host.topLink.textContent = ''; }
    if (host.arenaSnapshot) {
      host.modo = 'arena';
      host.tempoLim = host.arenaSnapshot.tempoLim;
      host.embaralharAlts = host.arenaSnapshot.embaralharAlts;
      host.questoes = host.arenaSnapshot.questoes;
      somAtivo = host.arenaSnapshot.somAtivo;
      host.arenaSnapshot = null;
      atualizarCabecalhoHost();
    }
    if (host.overlay) host.overlay.classList.remove('aberto');
  }

  function transicionarOnline(sub) {
    var u = getWebAppUrl();
    if (!u || !host.pin || !host.hostKey) return Promise.resolve(null);
    return fetch(u + '?acao=quiz_avancar&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey) + '&sub=' + encodeURIComponent(sub))
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (res && res.ok) return buscarEstadoHost();
        return null;
      })
      .catch(function () { return null; });
  }

  function buscarEstadoHost() {
    var u = getWebAppUrl();
    if (!u || !host.online || !host.pin) return Promise.resolve(null);
    return fetch(u + '?acao=quiz_estado&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey) + '&_=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (d) {
        if (!d || !d.ok) return null;
        host.jogadores = d.jogadores || [];
        host.ranking = d.ranking || [];
        host.totalResp = d.totalResp || 0;
        if (Array.isArray(d.dist)) host.dist = d.dist;
        // Atualiza elementos vivos sem reconstruir o KaTeX da pergunta a cada poll
        if (host.fase === 'lobby') {
          atualizarLobbyLive();
        } else if (host.fase === 'pergunta') {
          var rc = host.stage.querySelector('#arena-resp-num');
          if (rc) rc.textContent = host.totalResp + ' / ' + host.jogadores.length;
          // Auto-revela se todos já responderam
          if (host.jogadores.length > 0 && host.totalResp >= host.jogadores.length && Date.now() >= host.qInicioMs) {
            revelarQuestao();
          }
        }
        return d;
      })
      .catch(function () { return null; });
  }

  function renderLobby() {
    host.fase = 'lobby';
    pararConfete();
    tocarMusica('lobby');
    host.topPin.style.display = host.online ? 'inline-block' : 'none';
    host.topPin.textContent = 'PIN: ' + fmtPin(host.pin);
    if (host.topLink) {
      if (host.online) {
        host.topLink.style.display = 'inline-block';
        host.topLink.textContent = host.shortUrl ? formatarSemProto(host.shortUrl) : 'piobrasil.github.io/cfis/j';
      } else {
        host.topLink.style.display = 'none';
      }
    }

    var urlAluno = host.online ? montarUrlAluno(host.pin) : '';
    var ehCheckin = (host.modo === 'checkin');
    var nRev = host.questoes.filter(function (x) { return x.origemTipo === 'revisao'; }).length;
    var nResg = host.questoes.filter(function (x) { return x.origemTipo === 'resgate'; }).length;
    var mixTexto = ehCheckin
      ? ('Mix: <strong>' + nRev + ' revisão ' + esc((host.checkinOpts && host.checkinOpts.anteriorCodigo) || '') + ' • ' + nResg + ' resgate ' + esc(host.modulo) + '</strong> • ' + host.tempoLim + ' s/q.')
      : ('Mix: <strong>6 fáceis (30 s) • 3 médias (60 s) • 1 difícil (120 s)</strong> • botão <strong>+30 s</strong> ao vivo');
    var subTexto = ehCheckin
      ? 'Sem avatar, sem nível e sem ranking • foco em % de acertos e erros'
      : 'Fórmula: 500–1000 pts + bônus de sequência 🔥';

    var soloChipHtml = ehCheckin
      ? '<span class="arena-player-chip checkin-name-chip"><span>Prof. Teste</span></span>'
      : '<span class="arena-player-chip">' + avSvg('raposa:capacete', 32) + '<span>Prof. Teste</span></span>';

    host.stage.innerHTML =
      '<div class="arena-lobby-grid">' +
        '<div class="arena-join-card">' +
          '<span style="font-size:0.82rem;font-weight:800;color:#00526B;text-transform:uppercase;letter-spacing:0.06em;">' + (host.online ? 'Entre pelo celular em:' : 'Modo Teste Offline (Solo)') + '</span>' +
          (host.online
            ? '<div class="arena-short-box">' +
                '<span class="arena-short-lbl">Link curto (direto na sala)</span>' +
                '<div class="arena-short-row">' +
                  '<strong class="arena-short-link" id="arena-short-link">gerando…</strong>' +
                  '<button type="button" class="arena-copy-btn" id="arena-copy-link" title="Copiar link da sala">📋 Copiar</button>' +
                '</div>' +
                '<div class="arena-join-fallback">ou <strong>piobrasil.github.io/cfis/j</strong> + PIN</div>' +
              '</div>' +
              '<div class="arena-pin-giant">' + fmtPin(host.pin) + '</div>' +
              '<div class="arena-qr-box"><canvas id="arena-qr-cv" width="196" height="196"></canvas></div>' +
              '<div style="font-size:0.8rem;color:#64748B;">Escaneie o QR Code ou acesse o link curto acima' + (ehCheckin ? ' (apenas nome)' : '') + '</div>'
            : '<div class="arena-pin-giant" style="font-size:2rem;">MODO ENSAIO</div>' +
              '<p style="color:#475569;margin:0;font-size:0.95rem;">Clique nas alternativas na própria tela para testar cronômetro, revelação e estatísticas ' + (ehCheckin ? 'do Check-in/Revisão' : 'da Arena') + ' antes da aula!</p>') +
        '</div>' +
        '<div class="arena-players-card">' +
          '<div class="arena-players-head">' +
            '<div class="arena-players-count">👥 <span id="arena-jog-cnt">' + (host.online ? host.jogadores.length : 1) + '</span> ' + (host.online ? 'participante(s) na sala' : 'participante (Você)') + '</div>' +
            '<button type="button" class="arena-cta-big" id="arena-btn-iniciar">▶ ' + (ehCheckin ? 'Iniciar Check-in' : 'Iniciar Quiz') + '</button>' +
          '</div>' +
          '<div class="arena-players-list" id="arena-jog-lista">' +
            (host.online ? '<span style="opacity:0.75;font-size:1rem;">Aguardando alunos escanearem o QR Code…</span>' : soloChipHtml) +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;font-size:0.85rem;opacity:0.88;">' +
            '<span>' + mixTexto + '</span>' +
            '<span>' + subTexto + '</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (host.online && window.CFIS_QR && typeof window.CFIS_QR.renderCanvas === 'function') {
      var qcv = host.stage.querySelector('#arena-qr-cv');
      try { window.CFIS_QR.renderCanvas(qcv, urlAluno, 204); } catch (e) {}
    }

    if (host.online) {
      var linkEl = host.stage.querySelector('#arena-short-link');
      var copyBtn = host.stage.querySelector('#arena-copy-link');
      var urlAtiva = urlAluno;
      if (copyBtn) {
        copyBtn.addEventListener('click', function () { copiarTexto(urlAtiva, copyBtn); });
      }
      var pinLobby = host.pin;
      encurtarUrlSala(urlAluno, function (shortUrl) {
        if (!host.online || host.pin !== pinLobby) return;
        host.shortUrl = shortUrl || '';
        var displayTxt = shortUrl ? formatarSemProto(shortUrl) : 'piobrasil.github.io/cfis/j';
        if (host.topLink) {
          host.topLink.style.display = 'inline-block';
          host.topLink.textContent = displayTxt;
        }
        if (host.fase !== 'lobby' || !linkEl) return;
        if (shortUrl) {
          urlAtiva = shortUrl;
          linkEl.textContent = displayTxt;
          linkEl.classList.remove('fallback');
        } else {
          urlAtiva = urlAluno;
          linkEl.textContent = displayTxt;
          linkEl.classList.add('fallback');
        }
      });
    }

    host.stage.querySelector('#arena-btn-iniciar').addEventListener('click', function () {
      host.statsCheckin = [];
      if (host.online) {
        this.disabled = true; this.textContent = 'Iniciando…';
        transicionarOnline('iniciar').then(function (d) {
          host.qIdx = 0;
          iniciarContagemEPergunta(d ? (d.contagemMs || 2800) : 2800);
        });
      } else {
        host.qIdx = 0; host.soloPts = 0; host.soloAcertos = 0; host.soloStreak = 0;
        iniciarContagemEPergunta(2600);
      }
    });
  }

  function atualizarLobbyLive() {
    var cnt = host.stage.querySelector('#arena-jog-cnt');
    var list = host.stage.querySelector('#arena-jog-lista');
    if (cnt) cnt.textContent = host.jogadores.length;
    if (!list) return;
    if (!host.jogadores.length) {
      list.innerHTML = '<span style="opacity:0.75;font-size:1rem;">Aguardando alunos escanearem o QR Code…</span>';
      return;
    }
    var ehCheckin = (host.modo === 'checkin');
    list.innerHTML = host.jogadores.map(function (j) {
      return '<span class="arena-player-chip' + (ehCheckin ? ' checkin-name-chip' : '') + '">' +
        (ehCheckin ? '' : avSvg(j.avatar, 32)) +
        '<span>' + esc(j.nome) + '</span>' +
        '<button type="button" data-kick="' + esc(j.token) + '" title="Remover participante">✕</button></span>';
    }).join('');
    list.querySelectorAll('[data-kick]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var tk = btn.getAttribute('data-kick');
        var u = getWebAppUrl();
        if (u) fetch(u + '?acao=quiz_remover&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey) + '&targetToken=' + encodeURIComponent(tk)).then(buscarEstadoHost).catch(function () {});
      });
    });
  }

  function iniciarContagemEPergunta(delayMs) {
    host.fase = 'contagem';
    if (host.tickHandle) { clearInterval(host.tickHandle); host.tickHandle = null; }
    var q = host.questoes[host.qIdx];
    var seg = Math.max(1, Math.min(3, Math.ceil((delayMs || 2500) / 1000)));
    function showNum(n) {
      var ehCheckin = (host.modo === 'checkin');
      var pillInfo = ehCheckin
        ? '<span class="checkin-origin-pill checkin-pill-count">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + '</span>'
        : '<span class="arena-nivel-pill ' + q.nivel + '" style="font-size:0.95rem;padding:0.3rem 0.9rem;">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + ' • ' + NIVEL_LBL[q.nivel] + '</span>';
      host.stage.innerHTML =
        '<div class="arena-countdown-wrap">' +
          '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;justify-content:center;align-items:center;">' +
            origemBadgeHtml(q) +
            pillInfo +
          '</div>' +
          '<div class="arena-countdown-num">' + n + '</div>' +
          '<div style="font-size:1.25rem;opacity:0.9;font-weight:700;">Prepare-se!</div>' +
        '</div>';
      somTick(false);
    }
    showNum(seg);
    var t = setInterval(function () {
      seg--;
      if (seg <= 0) {
        clearInterval(t);
        somVai();
        renderPergunta();
      } else {
        showNum(seg);
      }
    }, 850);
  }

  function renderPergunta() {
    host.fase = 'pergunta';
    host.soloResp = null;
    host.dist = [0, 0, 0, 0];
    host.totalResp = 0;
    var q = host.questoes[host.qIdx];
    host.tempoLim = (q && q.tempo) ? q.tempo : (host.modo === 'checkin' ? (host.tempoLim || 30) : tempoDoNivel(q && q.nivel));
    host.qInicioMs = Date.now();
    host.ultSeg = host.tempoLim;
    tocarMusica('pergunta');

    var ehCheckin = (host.modo === 'checkin');
    host.stage.innerHTML =
      '<div class="arena-q-shell">' +
        '<div class="arena-q-bar" id="arena-q-bar"><i id="arena-q-bar-fill"></i></div>' +
        '<div class="arena-q-card">' +
          '<div class="arena-q-meta">' +
            '<div style="display:flex;gap:0.45rem;flex-wrap:wrap;align-items:center;">' +
              origemBadgeHtml(q) +
              (ehCheckin ? '' : '<span class="arena-nivel-pill ' + q.nivel + '">' + NIVEL_LBL[q.nivel] + '</span>') +
            '</div>' +
            '<strong style="color:#64748B;font-size:0.9rem;">Questão ' + (host.qIdx + 1) + ' / ' + host.questoes.length + '</strong>' +
          '</div>' +
          '<div class="arena-q-text">' + q.q + '</div>' +
        '</div>' +
        '<div class="arena-q-hud">' +
          '<div class="arena-hud-left">' +
            '<div class="arena-timer-orb" id="arena-timer-orb">' + host.tempoLim + '</div>' +
            '<button type="button" class="arena-btn-extra-time" id="arena-btn-mais30" title="Acrescentar +30 s nesta questão">+30 s</button>' +
          '</div>' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-cortar" style="padding:0.65rem 1.15rem;font-size:0.95rem;">Revelar agora →</button>' +
          '<div class="arena-resp-pill"><strong id="arena-resp-num">' + (host.online ? ('0 / ' + host.jogadores.length) : 'Solo') + '</strong><span>' + (host.online ? 'respostas' : 'clique na cor') + '</span></div>' +
        '</div>' +
        '<div class="arena-opts-grid">' +
          q.alts.map(function (alt, i) {
            var tag = host.online ? 'div' : 'button type="button"';
            var end = host.online ? 'div' : 'button';
            return '<' + tag + ' class="arena-opt-tile c' + i + '" data-solo-alt="' + i + '">' +
              '<span class="arena-shape">' + SHAPES[i] + '</span><span>' + alt + '</span></' + end + '>';
          }).join('') +
        '</div>' +
      '</div>';

    renderMath(host.stage);

    host.stage.querySelector('#arena-btn-cortar').addEventListener('click', revelarQuestao);
    var btnMais30 = host.stage.querySelector('#arena-btn-mais30');
    if (btnMais30) {
      btnMais30.addEventListener('click', function () {
        if (host.fase !== 'pergunta') return;
        host.tempoLim = Math.min(600, (host.tempoLim || 30) + 30);
        var restAgora = Math.max(0, host.tempoLim * 1000 - (Date.now() - host.qInicioMs));
        var segAgora = Math.ceil(restAgora / 1000);
        if (segAgora > 5) {
          host.ultSeg = segAgora;
          tocarMusica('pergunta');
        }
        var orbE = host.stage.querySelector('#arena-timer-orb');
        var barE = host.stage.querySelector('#arena-q-bar');
        var fillE = host.stage.querySelector('#arena-q-bar-fill');
        if (orbE) { orbE.textContent = segAgora; orbE.classList.toggle('urgente', segAgora <= 5); }
        if (barE) barE.classList.toggle('urgente', segAgora <= 5);
        if (fillE) fillE.style.width = Math.max(0, (restAgora / (host.tempoLim * 1000)) * 100) + '%';
        btnMais30.classList.add('flash');
        setTimeout(function () { btnMais30.classList.remove('flash'); }, 320);
        if (host.online) {
          var u = getWebAppUrl();
          if (u && host.pin && host.hostKey) {
            fetch(u + '?acao=quiz_avancar&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey) + '&sub=mais_tempo&extra=30').catch(function () {});
          }
        }
      });
    }
    if (!host.online) {
      host.stage.querySelectorAll('[data-solo-alt]').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var idx = parseInt(btn.getAttribute('data-solo-alt'), 10);
          var elapsed = Math.min(host.tempoLim * 1000, Date.now() - host.qInicioMs);
          host.soloResp = idx;
          host.dist = [0, 0, 0, 0];
          host.dist[idx] = 1;
          var ok = (idx === q.correta);
          var ganho = 0;
          if (ok) {
            host.soloStreak++;
            host.soloAcertos++;
            var frac = Math.max(0, 1 - elapsed / (host.tempoLim * 1000));
            var bonus = host.soloStreak >= 4 ? 300 : (host.soloStreak === 3 ? 200 : (host.soloStreak === 2 ? 100 : 0));
            ganho = 500 + Math.round(500 * frac) + bonus;
            host.soloPts += ganho;
          } else {
            host.soloStreak = 0;
          }
          host.ranking = [{ nome: 'Prof. Teste', avatar: 'raposa:capacete', pts: host.soloPts, streak: host.soloStreak, acertos: host.soloAcertos, ultPts: ganho, ultOk: ok, pos: 1 }];
          host.jogadores = host.ranking.slice();
          revelarQuestao();
        });
      });
    }

    if (host.tickHandle) clearInterval(host.tickHandle);
    host.tickHandle = setInterval(function () {
      var elapsed = Date.now() - host.qInicioMs;
      var restMs = Math.max(0, host.tempoLim * 1000 - elapsed);
      var seg = Math.ceil(restMs / 1000);
      var pct = Math.max(0, (restMs / (host.tempoLim * 1000)) * 100);
      var orb = host.stage.querySelector('#arena-timer-orb');
      var bar = host.stage.querySelector('#arena-q-bar');
      var fill = host.stage.querySelector('#arena-q-bar-fill');
      if (orb) { orb.textContent = seg; orb.classList.toggle('urgente', seg <= 5); }
      if (bar) bar.classList.toggle('urgente', seg <= 5);
      if (fill) fill.style.width = pct + '%';
      if (seg !== host.ultSeg && seg > 0 && seg <= 5) {
        host.ultSeg = seg;
        tocarMusica('urgente');
        somTick(true);
      }
      if (restMs <= 0) {
        clearInterval(host.tickHandle); host.tickHandle = null;
        revelarQuestao();
      }
    }, 150);
  }

  function revelarQuestao() {
    if (host.fase !== 'pergunta') return;
    host.fase = 'revelado';
    if (host.tickHandle) { clearInterval(host.tickHandle); host.tickHandle = null; }
    somRevelar();

    var executarRender = function () {
      var q = host.questoes[host.qIdx];
      var ehCheckin = (host.modo === 'checkin');
      var maxD = Math.max(1, Math.max.apply(null, host.dist));
      var ultQ = (host.qIdx + 1 >= host.questoes.length);

      var statsBarHtml = '';
      if (ehCheckin) {
        var totD = host.dist.reduce(function (acc, v) { return acc + (v || 0); }, 0);
        var acD = host.dist[q.correta] || 0;
        var erD = Math.max(0, totD - acD);
        var pctAc = totD > 0 ? Math.round((acD / totD) * 100) : 0;
        var pctEr = totD > 0 ? (100 - pctAc) : 0;
        host.statsCheckin[host.qIdx] = {
          qIdx: host.qIdx,
          acertos: acD,
          erros: erD,
          total: totD,
          pctAcertos: pctAc,
          pctErros: pctEr,
          origemTipo: q.origemTipo || '',
          origemLabel: q.origemLabel || ''
        };
        statsBarHtml =
          '<div class="checkin-stat-banner">' +
            '<div class="checkin-stat-nums">' +
              '<span class="checkin-stat-ok">✓ <strong>' + pctAc + '%</strong> acertos <small>(' + acD + ')</small></span>' +
              '<span class="checkin-stat-tot">' + totD + (totD === 1 ? ' resposta' : ' respostas') + '</span>' +
              '<span class="checkin-stat-err">✕ <strong>' + pctEr + '%</strong> erros <small>(' + erD + ')</small></span>' +
            '</div>' +
            '<div class="checkin-stat-track">' +
              '<div class="checkin-stat-fill-ok" style="width:' + (totD > 0 ? pctAc : 0) + '%;"></div>' +
              '<div class="checkin-stat-fill-err" style="width:' + (totD > 0 ? pctEr : 0) + '%;"></div>' +
            '</div>' +
          '</div>';
      }

      host.stage.innerHTML =
        '<div class="arena-q-shell">' +
          '<div class="arena-q-card" style="padding:0.9rem 1.4rem;">' +
            '<div class="arena-q-text" style="font-size:clamp(1.15rem,2.1vw,1.55rem);">' + q.q + '</div>' +
          '</div>' +
          '<div class="arena-chart-wrap">' +
            host.dist.map(function (n, i) {
              var hPct = Math.round((n / maxD) * 100);
              return '<div class="arena-bar-col">' +
                '<div class="arena-bar-num">' + (i === q.correta ? '✓ ' : '') + n + '</div>' +
                '<div class="arena-bar-track"><div class="arena-bar-fill c' + i + '" style="height:' + (n > 0 ? Math.max(16, hPct) : 6) + '%;"></div></div>' +
                '<div class="arena-shape" style="font-size:1.25rem;">' + SHAPES[i] + '</div>' +
              '</div>';
            }).join('') +
          '</div>' +
          statsBarHtml +
          '<div class="arena-opts-grid">' +
            q.alts.map(function (alt, i) {
              var cls = i === q.correta ? 'correta' : 'dim';
              return '<div class="arena-opt-tile c' + i + ' ' + cls + '" style="min-height:66px;padding:0.8rem 1.1rem;">' +
                '<span class="arena-shape">' + SHAPES[i] + '</span><span>' + alt + '</span>' +
                (i === q.correta ? '<span class="arena-check">✓</span>' : '') +
              '</div>';
            }).join('') +
          '</div>' +
          '<div class="arena-res-box"><strong>Resolução:</strong> ' + q.res + '</div>' +
          '<div style="display:flex;justify-content:flex-end;align-items:center;gap:0.75rem;flex-wrap:wrap;">' +
            '<span class="arena-kbd-hint">Atalho: <kbd>Enter</kbd> <kbd>→</kbd> <kbd>Espaço</kbd></span>' +
            '<button type="button" class="arena-cta-big amber" id="arena-btn-pos-rev">' +
              (ultQ
                ? (ehCheckin ? '📊 Ver Resumo Final' : '🏆 Ver Pódio Final')
                : (ehCheckin ? ('▶ Próxima Questão (' + (host.qIdx + 2) + '/' + host.questoes.length + ') →') : '📊 Ranking →')) +
            '</button>' +
          '</div>' +
        '</div>';

      renderMath(host.stage);
      host.stage.querySelector('#arena-btn-pos-rev').addEventListener('click', function () {
        if (ultQ) {
          mostrarPodio();
        } else if (ehCheckin) {
          if (host.online) {
            this.disabled = true;
            transicionarOnline('proxima').then(function (d) {
              host.qIdx++;
              iniciarContagemEPergunta(d ? (d.contagemMs || 2200) : 2200);
            });
          } else {
            host.qIdx++;
            iniciarContagemEPergunta(1800);
          }
        } else {
          mostrarRanking();
        }
      });
    };

    if (host.online) {
      transicionarOnline('revelar').then(executarRender);
    } else {
      executarRender();
    }
  }

  function mostrarRanking() {
    host.fase = 'ranking';
    var go = function () {
      var top = (host.ranking || []).slice(0, 5);
      host.stage.innerHTML =
        '<h2 style="margin:0;font-size:2rem;font-weight:900;">📊 Ranking Top 5</h2>' +
        '<div class="arena-rank-wrap">' +
          (top.length ? top.map(function (j, idx) {
            var pcls = idx < 3 ? ' p' + (idx + 1) : '';
            var fire = j.streak >= 2 ? '<span class="arena-streak-badge">🔥 ' + j.streak + ' seguidas</span>' : '';
            var delta = j.ultPts > 0 ? '<span class="arena-rank-delta">+' + j.ultPts + '</span>' : '';
            return '<div class="arena-rank-row' + pcls + '" style="animation-delay:' + (idx * 0.08) + 's;">' +
              '<span class="arena-rank-pos">' + (idx + 1) + '</span>' +
              avSvg(j.avatar, 40) +
              '<div class="arena-rank-name">' + esc(j.nome) + fire + '</div>' +
              '<div style="text-align:right;"><div class="arena-rank-pts">' + j.pts + ' pts</div>' + delta + '</div>' +
            '</div>';
          }).join('') : '<div style="opacity:0.85;text-align:center;">Nenhum jogador pontuou ainda.</div>') +
        '</div>' +
        '<button type="button" class="arena-cta-big" id="arena-btn-prox-q" style="margin-top:0.5rem;">▶ Próxima Questão (' + (host.qIdx + 2) + '/' + host.questoes.length + ')</button>' +
        '<span class="arena-kbd-hint" style="margin-top:0.2rem;">Atalho: <kbd>Enter</kbd> <kbd>→</kbd> <kbd>Espaço</kbd></span>';

      host.stage.querySelector('#arena-btn-prox-q').addEventListener('click', function () {
        if (host.online) {
          this.disabled = true;
          transicionarOnline('proxima').then(function (d) {
            host.qIdx++;
            iniciarContagemEPergunta(d ? (d.contagemMs || 2500) : 2500);
          });
        } else {
          host.qIdx++;
          iniciarContagemEPergunta(2200);
        }
      });
    };
    if (host.online) transicionarOnline('ranking').then(go);
    else go();
  }

  function mostrarPodio() {
    host.fase = 'fim';
    var ehCheckin = (host.modo === 'checkin');
    if (!ehCheckin) {
      somPodio();
      iniciarConfete(host.confCv);
    } else {
      pararMusica();
    }
    var go = function () {
      var rk = host.ranking || host.jogadores || [];
      var p1 = rk[0], p2 = rk[1], p3 = rk[2];
      var tituloFim = ehCheckin
        ? ('📊 Resumo do Check-in • ' + esc(host.modulo))
        : ('🏆 Pódio Final • ' + esc(host.modulo));
      var replayTxt = ehCheckin
        ? ('↺ Novo Check-in (' + host.questoes.length + ' q.)')
        : '↺ Nova Rodada (6/3/1)';
      var csvNome = (ehCheckin ? 'cfis-checkin-' : 'cfis-arena-') + host.modulo.toLowerCase() + '.csv';

      var corpoHtml = '';
      if (ehCheckin) {
        var totalQ = host.questoes.length;
        var somaAc = 0, somaEr = 0, somaTot = 0;
        var statsList = host.questoes.map(function (q, i) {
          var s = host.statsCheckin[i] || { qIdx: i, acertos: 0, erros: 0, total: 0, pctAcertos: 0, pctErros: 0, origemTipo: q.origemTipo || '', origemLabel: q.origemLabel || '' };
          somaAc += s.acertos;
          somaEr += s.erros;
          somaTot += s.total;
          return s;
        });
        var medAc = somaTot > 0 ? Math.round((somaAc / somaTot) * 100) : 0;
        var medEr = somaTot > 0 ? (100 - medAc) : 0;

        var gabaritaram = (host.jogadores || rk).filter(function (j) {
          return totalQ > 0 && Number(j.acertos) === totalQ;
        });
        var gabHtml = gabaritaram.length
          ? '<div class="checkin-gab-card">' +
              '<div class="checkin-gab-tit">🌟 <strong>' + gabaritaram.length + '</strong> ' +
                (gabaritaram.length === 1 ? 'pessoa gabaritou' : 'pessoas gabaritaram') +
                ' a revisão (' + totalQ + '/' + totalQ + ')!</div>' +
              '<div class="checkin-gab-names">' +
                gabaritaram.map(function (j) { return '<span class="checkin-gab-chip">' + esc(j.nome) + '</span>'; }).join('') +
              '</div>' +
            '</div>'
          : '<div class="checkin-gab-card vazio">' +
              '<div class="checkin-gab-tit"><strong>0</strong> pessoas gabaritaram desta vez — excelente diagnóstico para reforçarmos em sala!</div>' +
            '</div>';

        var breakdownHtml =
          '<div class="checkin-breakdown-list">' +
            statsList.map(function (s, idx) {
              var clsOrig = s.origemTipo === 'resgate' ? 'checkin-pill-resg' : 'checkin-pill-rev';
              return '<div class="checkin-bd-row">' +
                '<span class="checkin-bd-q">Q' + (idx + 1) + '</span>' +
                (s.origemLabel ? '<span class="checkin-origin-pill ' + clsOrig + '">' + esc(s.origemLabel) + '</span>' : '') +
                '<div class="checkin-bd-track">' +
                  '<div class="checkin-stat-fill-ok" style="width:' + (s.total > 0 ? s.pctAcertos : 0) + '%;"></div>' +
                  '<div class="checkin-stat-fill-err" style="width:' + (s.total > 0 ? s.pctErros : 0) + '%;"></div>' +
                '</div>' +
                '<span class="checkin-bd-pct"><strong>' + s.pctAcertos + '%</strong> / ' + s.pctErros + '%</span>' +
              '</div>';
            }).join('') +
          '</div>';

        corpoHtml =
          '<div class="checkin-summary-wrap">' +
            '<div class="checkin-summary-kpis">' +
              '<div class="checkin-kpi ok">' +
                '<span class="checkin-kpi-lbl">Média geral de acertos</span>' +
                '<span class="checkin-kpi-val">' + medAc + '%</span>' +
                '<span class="checkin-kpi-sub">' + somaAc + ' de ' + somaTot + ' respostas</span>' +
              '</div>' +
              '<div class="checkin-kpi err">' +
                '<span class="checkin-kpi-lbl">Média geral de erros</span>' +
                '<span class="checkin-kpi-val">' + medEr + '%</span>' +
                '<span class="checkin-kpi-sub">' + somaEr + ' de ' + somaTot + ' respostas</span>' +
              '</div>' +
            '</div>' +
            gabHtml +
            breakdownHtml +
          '</div>';
      } else {
        function podCol(j, cls, medal) {
          if (!j) return '<div class="arena-pod-col ' + cls + '"><div class="arena-pod-block">' + medal + '</div></div>';
          var avSz = cls === 'p1' ? 84 : (cls === 'p2' ? 70 : 62);
          return '<div class="arena-pod-col ' + cls + '">' +
            avSvg(j.avatar, avSz) +
            '<div class="arena-pod-name">' + esc(j.nome) + '</div>' +
            '<div class="arena-pod-pts">' + j.pts + ' pts • ' + j.acertos + '/' + host.questoes.length + '</div>' +
            '<div class="arena-pod-block">' + medal + '</div>' +
          '</div>';
        }
        corpoHtml = '<div class="arena-podium">' + podCol(p2, 'p2', '🥈') + podCol(p1, 'p1', '🥇') + podCol(p3, 'p3', '🥉') + '</div>';
      }

      host.stage.innerHTML =
        '<h2 style="margin:0;font-size:' + (ehCheckin ? '1.95rem' : '2.3rem') + ';font-weight:900;">' + tituloFim + '</h2>' +
        corpoHtml +
        '<div style="display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;margin-top:0.8rem;">' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-csv" style="padding:0.7rem 1.15rem;">⬇ Baixar CSV da Turma</button>' +
          '<button type="button" class="arena-cta-big amber" id="arena-btn-replay">' + replayTxt + '</button>' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-sair-fim" style="padding:0.7rem 1.15rem;">Fechar</button>' +
        '</div>';

      host.stage.querySelector('#arena-btn-csv').addEventListener('click', function () {
        var linhas = [];
        if (ehCheckin) {
          linhas.push('Nome;Acertos;TotalQuestoes;PctAcertos');
          (host.jogadores || rk).forEach(function (j) {
            var pct = host.questoes.length > 0 ? Math.round((Number(j.acertos || 0) / host.questoes.length) * 100) : 0;
            linhas.push('"' + String(j.nome).replace(/"/g, '""') + '";' + (j.acertos || 0) + ';' + host.questoes.length + ';' + pct + '%');
          });
        } else {
          linhas.push('Posicao;Apelido;Pontos;Acertos;TotalQuestoes');
          (host.jogadores || rk).forEach(function (j, i) {
            linhas.push((i + 1) + ';"' + String(j.nome).replace(/"/g, '""') + '";' + j.pts + ';' + j.acertos + ';' + host.questoes.length);
          });
        }
        var blob = new Blob(['\ufeff' + linhas.join('\n')], { type: 'text/csv;charset=utf-8;' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = csvNome;
        a.click();
      });
      host.stage.querySelector('#arena-btn-replay').addEventListener('click', function () {
        pararTimersHost();
        host.statsCheckin = [];
        if (ehCheckin && host.checkinOpts) {
          host.questoes = sortearCheckin(host.checkinOpts, host.checkinCfg.qtd, host.checkinCfg.embaralharAlts);
        } else {
          host.questoes = sortearPacote(host.dados, host.embaralharAlts);
        }
        if (host.online) abrirOnline();
        else renderLobby();
      });
      host.stage.querySelector('#arena-btn-sair-fim').addEventListener('click', fecharOverlay);
    };
    if (host.online) transicionarOnline('fim').then(go);
    else go();
  }

  function abrirOnline() {
    var u = getWebAppUrl();
    if (!u) {
      if (window.CFIS) window.CFIS.mostrarAviso('Backend GAS não configurado em config-cfis.js.');
      return;
    }
    garantirOverlay().classList.add('aberto');
    atualizarCabecalhoHost();
    var tituloSala = (host.modo === 'checkin')
      ? ('Check-in/Revisão • ' + host.modulo)
      : ('Arena CFIS • ' + host.modulo);
    host.stage.innerHTML = '<div style="font-size:1.3rem;font-weight:800;">Criando sala ao vivo (PIN + QR Code)…</div>';
    var questoesPayload = host.questoes.map(function (q) {
      return { id: q.id, nivel: q.nivel, tempo: host.tempoLim, q: q.q, alts: q.alts, correta: q.correta, res: q.res };
    });
    fetch(u, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        acao: 'quiz_criar',
        modulo: host.modulo,
        titulo: tituloSala,
        tempo: host.tempoLim,
        questoes: questoesPayload
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (res) {
        if (!res || !res.ok) {
          host.stage.innerHTML =
            '<div class="arena-join-card"><h3>Não foi possível criar a sala online</h3>' +
            '<p style="color:#475569;">' + esc((res && res.erro) || 'Verifique sua conexão e tente novamente.') + '</p>' +
            '<button type="button" class="arena-cta-big amber" id="arena-fb-solo">🧪 Testar em Modo Solo</button></div>';
          host.stage.querySelector('#arena-fb-solo').addEventListener('click', function () {
            host.online = false;
            renderLobby();
          });
          return;
        }
        host.online = true;
        host.pin = res.pin;
        host.hostKey = res.hostKey;
        host.jogadores = [];
        host.ranking = [];
        renderLobby();
        if (host.pollHandle) clearInterval(host.pollHandle);
        host.pollHandle = setInterval(buscarEstadoHost, 1600);
      })
      .catch(function () {
        host.stage.innerHTML =
          '<div class="arena-join-card"><h3>Sem conexão com o servidor da Arena</h3>' +
          '<p style="color:#475569;">Você ainda pode ensaiar as ' + host.questoes.length + ' questões offline no Modo Solo.</p>' +
          '<button type="button" class="arena-cta-big amber" id="arena-fb-solo2">🧪 Testar em Modo Solo</button></div>';
        host.stage.querySelector('#arena-fb-solo2').addEventListener('click', function () {
          host.online = false;
          renderLobby();
        });
      });
  }

  /* ==================== MODO CHECK-IN/REVISÃO (5 A 8 QUESTÕES) ==================== */
  function renderSetupCheckin() {
    host.fase = 'setup';
    pararTimersHost();
    atualizarCabecalhoHost();
    if (host.topPin) host.topPin.style.display = 'none';

    var cfg = host.checkinCfg;
    var opts = host.checkinOpts || { modulo: host.modulo, moduloId: host.modulo.toLowerCase(), anteriorCodigo: '' };
    var antCod = opts.anteriorCodigo ? String(opts.anteriorCodigo).toUpperCase() : '';
    var nRev = host.questoes.filter(function (x) { return x.origemTipo === 'revisao'; }).length;
    var nResg = host.questoes.filter(function (x) { return x.origemTipo === 'resgate'; }).length;

    host.stage.innerHTML =
      '<div class="checkin-setup-card">' +
        '<div class="checkin-setup-head">' +
          '<div>' +
            '<span class="checkin-setup-kicker">Aquecimento Diagnóstico • ' + esc(opts.modulo) + (antCod ? (' (← ' + esc(antCod) + ')') : '') + '</span>' +
            '<h2>⚡ Check-in/Revisão Rápida</h2>' +
            '<p>Combine revisão do módulo anterior com micro-questões cirúrgicas de pré-requisitos. Foco nas barras A/B/C/D para destravar erros antes do conteúdo novo.</p>' +
          '</div>' +
          '<div class="arena-mix-badges">' +
            '<span class="checkin-origin-pill checkin-pill-rev">' + nRev + ' Revisão ' + esc(antCod || 'base') + '</span>' +
            '<span class="checkin-origin-pill checkin-pill-resg">' + nResg + ' Resgate ' + esc(opts.modulo) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="checkin-cfg-grid">' +
          '<label class="checkin-cfg-item">Questões:' +
            '<select id="ci-cfg-qtd">' +
              '<option value="5"' + (cfg.qtd === 5 ? ' selected' : '') + '>5 q. (padrão • ~8 min)</option>' +
              '<option value="8"' + (cfg.qtd === 8 ? ' selected' : '') + '>8 q. (expandido • ~14 min)</option>' +
            '</select>' +
          '</label>' +
          '<label class="checkin-cfg-item">Tempo:' +
            '<select id="ci-cfg-tempo">' +
              '<option value="15"' + (cfg.tempo === 15 ? ' selected' : '') + '>15 s</option>' +
              '<option value="20"' + (cfg.tempo === 20 ? ' selected' : '') + '>20 s</option>' +
              '<option value="25"' + (cfg.tempo === 25 ? ' selected' : '') + '>25 s</option>' +
              '<option value="30"' + (cfg.tempo === 30 ? ' selected' : '') + '>30 s</option>' +
            '</select>' +
          '</label>' +
          '<label class="checkin-cfg-item"><input type="checkbox" id="ci-cfg-som"' + (cfg.som ? ' checked' : '') + ' /> Som / música</label>' +
          '<label class="checkin-cfg-item"><input type="checkbox" id="ci-cfg-shuf"' + (cfg.embaralharAlts ? ' checked' : '') + ' /> Embaralhar alternativas</label>' +
        '</div>' +
        '<div style="font-size:0.83rem;color:#64748B;margin-top:-0.35rem;">Neste modo: apenas <strong>nome</strong> (sem avatar), sem nível de dificuldade, sem ranking e com <strong>% de acertos/erros</strong> a cada questão e no resumo final.</div>' +
        '<div class="arena-actions">' +
          '<button type="button" class="arena-btn-launch" id="ci-launch-online">▶ Abrir Sala ao Vivo (PIN + QR)</button>' +
          '<button type="button" class="arena-icon-btn checkin-btn-sec" id="ci-launch-solo">🧪 Testar Offline (Solo)</button>' +
          '<button type="button" class="arena-icon-btn checkin-btn-sec" id="ci-resortear">↺ Novo Sorteio</button>' +
        '</div>' +
        '<details class="checkin-preview">' +
          '<summary>Ver as ' + host.questoes.length + ' questões sorteadas agora</summary>' +
          '<div class="checkin-preview-list">' +
            host.questoes.map(function (q, idx) {
              return '<div class="checkin-preview-item">' +
                '<span class="checkin-preview-idx">' + (idx + 1) + '</span>' +
                origemBadgeHtml(q) +
                '<span>' + q.q + '</span>' +
              '</div>';
            }).join('') +
          '</div>' +
        '</details>' +
      '</div>';

    renderMath(host.stage);

    host.stage.querySelector('#ci-cfg-qtd').addEventListener('change', function () {
      cfg.qtd = parseInt(this.value, 10) === 8 ? 8 : 5;
      host.questoes = sortearCheckin(opts, cfg.qtd, cfg.embaralharAlts);
      renderSetupCheckin();
    });
    host.stage.querySelector('#ci-cfg-tempo').addEventListener('change', function () {
      cfg.tempo = parseInt(this.value, 10) || 20;
      host.tempoLim = cfg.tempo;
    });
    host.stage.querySelector('#ci-cfg-som').addEventListener('change', function () {
      cfg.som = this.checked;
      somAtivo = cfg.som;
      atualizarCabecalhoHost();
    });
    host.stage.querySelector('#ci-cfg-shuf').addEventListener('change', function () {
      cfg.embaralharAlts = this.checked;
      host.questoes = sortearCheckin(opts, cfg.qtd, cfg.embaralharAlts);
      renderSetupCheckin();
    });
    host.stage.querySelector('#ci-resortear').addEventListener('click', function () {
      host.questoes = sortearCheckin(opts, cfg.qtd, cfg.embaralharAlts);
      renderSetupCheckin();
    });
    host.stage.querySelector('#ci-launch-online').addEventListener('click', function () {
      host.tempoLim = cfg.tempo;
      somAtivo = cfg.som;
      host.online = true;
      entrarTelaCheia();
      abrirOnline();
    });
    host.stage.querySelector('#ci-launch-solo').addEventListener('click', function () {
      host.tempoLim = cfg.tempo;
      somAtivo = cfg.som;
      host.online = false;
      host.pin = ''; host.hostKey = '';
      atualizarCabecalhoHost();
      entrarTelaCheia();
      renderLobby();
    });
  }

  function abrirCheckin(opts) {
    var iniciar = function () {
      var cod = (opts && opts.modulo) || (window.CFIS_MODULO_CONTEXTO && window.CFIS_MODULO_CONTEXTO.codigo) || host.modulo;
      var modId = (opts && opts.moduloId) || String(cod).toLowerCase();
      var antCod = (opts && opts.anteriorCodigo) ? String(opts.anteriorCodigo).toUpperCase() : '';
      var antId = (opts && opts.anteriorId) ? String(opts.anteriorId).toLowerCase() : antCod.toLowerCase();

      if (!host.arenaSnapshot) {
        host.arenaSnapshot = {
          tempoLim: host.tempoLim,
          embaralharAlts: host.embaralharAlts,
          questoes: host.questoes.slice(),
          somAtivo: somAtivo
        };
      }

      host.modo = 'checkin';
      host.modulo = String(cod).toUpperCase();
      host.checkinOpts = {
        modulo: host.modulo,
        moduloId: modId,
        anteriorId: antId,
        anteriorCodigo: antCod
      };
      host.tempoLim = host.checkinCfg.tempo;
      somAtivo = host.checkinCfg.som;
      host.questoes = sortearCheckin(host.checkinOpts, host.checkinCfg.qtd, host.checkinCfg.embaralharAlts);

      if (!host.questoes.length) {
        if (window.CFIS) window.CFIS.mostrarAviso('Nenhuma questão de Check-in/Revisão disponível para ' + host.modulo + '.');
        return;
      }

      host.jaEstavaFullscreen = !!document.fullscreenElement;
      garantirOverlay().classList.add('aberto');
      renderSetupCheckin();
    };

    if (window.CFIS && typeof window.CFIS.professorAutenticado === 'function' && !window.CFIS.professorAutenticado()) {
      window.CFIS.autenticarProfessor(iniciar, 'Check-in/Revisão • ' + ((opts && opts.modulo) || host.modulo));
    } else {
      iniciar();
    }
  }

  /* ==================== INTEGRAÇÃO COM A SUB-ABA ==================== */
  function initLauncher() {
    var painel = document.getElementById('ex-panel-arena');
    if (!painel) return;
    var cod = (window.CFIS_MODULO_CONTEXTO && window.CFIS_MODULO_CONTEXTO.codigo) || 'M0';
    var globalName = cod.toUpperCase() + '_QUESTOES';
    var dados = window[globalName];
    if (!dados) return;

    host.modulo = cod.toUpperCase();
    host.dados = dados;
    host.questoes = sortearPacote(dados, true);

    // Proteção por senha docente na sub-aba data-ex-tab="arena"
    var tabBtn = document.querySelector('.ex-subtab[data-ex-tab="arena"]');
    if (tabBtn && tabBtn.getAttribute('data-requer-senha') === 'true') {
      tabBtn.addEventListener('click', function (ev) {
        if (window.CFIS && typeof window.CFIS.professorAutenticado === 'function' && !window.CFIS.professorAutenticado()) {
          ev.preventDefault();
          ev.stopImmediatePropagation();
          window.CFIS.autenticarProfessor(function () {
            document.querySelectorAll('.ex-subtab').forEach(function (b) { b.classList.toggle('ativo', b === tabBtn); });
            document.querySelectorAll('.ex-subpanel').forEach(function (p) { p.classList.toggle('ativo', p.id === 'ex-panel-arena'); });
          }, tabBtn.getAttribute('data-auth-titulo') || 'Arena ao Vivo • Docente');
        }
      }, true);
    }

    function renderLauncher() {
      painel.innerHTML =
        '<div class="arena-launcher">' +
          '<div class="arena-launcher-head">' +
            '<div>' +
              '<span class="kicker" style="margin:0;">Quiz ao Vivo Estilo Kahoot • ' + esc(host.modulo) + '</span>' +
              '<h3>🎮 Arena CFIS — PIN, QR Code, Streak &amp; Pódio</h3>' +
              '<p>Sorteio automático de <strong>10 questões objetivas</strong> do Banco por Dificuldade, com KaTeX perfeito, 4 cores icônicas (<strong>▲ ◆ ● ■</strong>), pontuação por velocidade (500–1000 pts), bônus de sequência 🔥, gráfico de acertos e pódio com confete.</p>' +
            '</div>' +
            '<div class="arena-mix-badges">' +
              '<span class="badge badge-green">6 Fáceis</span>' +
              '<span class="badge badge-amber">3 Médias</span>' +
              '<span class="badge badge-red">1 Difícil</span>' +
            '</div>' +
          '</div>' +
          '<div class="arena-config-row">' +
            '<label class="arena-cfg-item"><input type="checkbox" id="arena-cfg-shuf" checked /> Embaralhar alternativas</label>' +
            '<label class="arena-cfg-item"><input type="checkbox" id="arena-cfg-som" checked /> Efeitos sonoros</label>' +
          '</div>' +
          '<div class="arena-actions">' +
            '<button type="button" class="arena-btn-launch" id="arena-launch-online">▶ Abrir Sala ao Vivo (PIN + QR)</button>' +
            '<button type="button" class="btn btn-outline" id="arena-launch-solo">🧪 Testar Offline (Solo)</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="arena-resortear">↺ Novo Sorteio (6/3/1)</button>' +
          '</div>' +
          '<details class="arena-preview-details">' +
            '<summary>Ver as 10 questões sorteadas agora</summary>' +
            '<div class="arena-preview-list" id="arena-preview-list">' +
              host.questoes.map(function (q, idx) {
                var cls = q.nivel === 'basico' ? 'badge-green' : (q.nivel === 'intermediario' ? 'badge-amber' : 'badge-red');
                return '<div class="arena-preview-item"><span class="badge ' + cls + '">' + (idx + 1) + ' • ' + NIVEL_LBL[q.nivel] + ' • ' + (q.tempo || tempoDoNivel(q.nivel)) + ' s</span><span>' + q.q + '</span></div>';
              }).join('') +
            '</div>' +
          '</details>' +
        '</div>';

      renderMath(painel);

      painel.querySelector('#arena-cfg-shuf').checked = host.embaralharAlts;
      painel.querySelector('#arena-cfg-som').checked = somAtivo;

      painel.querySelector('#arena-cfg-shuf').addEventListener('change', function () {
        host.embaralharAlts = this.checked;
        host.questoes = sortearPacote(host.dados, host.embaralharAlts);
        renderLauncher();
      });
      painel.querySelector('#arena-cfg-som').addEventListener('change', function () { somAtivo = this.checked; });
      painel.querySelector('#arena-resortear').addEventListener('click', function () {
        host.questoes = sortearPacote(host.dados, host.embaralharAlts);
        renderLauncher();
      });
      painel.querySelector('#arena-launch-online').addEventListener('click', function () {
        host.modo = 'arena';
        host.online = true;
        host.jaEstavaFullscreen = !!document.fullscreenElement;
        entrarTelaCheia();
        abrirOnline();
      });
      painel.querySelector('#arena-launch-solo').addEventListener('click', function () {
        host.modo = 'arena';
        host.online = false;
        host.pin = ''; host.hostKey = '';
        host.jaEstavaFullscreen = !!document.fullscreenElement;
        garantirOverlay().classList.add('aberto');
        atualizarCabecalhoHost();
        entrarTelaCheia();
        renderLobby();
      });
    }

    renderLauncher();
  }

  window.CDIN_ARENA = { init: initLauncher, abrirCheckin: abrirCheckin };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLauncher);
  else initLauncher();
})();
