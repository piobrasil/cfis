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
    return base + 'arena.html?pin=' + encodeURIComponent(pin) + '&v=2026-12-28p';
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

  /* ==================== SORTEIO 6 / 3 / 1 ==================== */
  function sortearPacote(dadosBanco, embaralharAlts) {
    var lista = (dadosBanco && Array.isArray(dadosBanco.banco)) ? dadosBanco.banco : [];
    var obj = lista.filter(function (x) { return Array.isArray(x.alternativas) && x.alternativas.length === 4 && typeof x.correta === 'number'; });
    var bas = shuffle(obj.filter(function (x) { return x.nivel === 'basico'; })).slice(0, 6);
    var med = shuffle(obj.filter(function (x) { return x.nivel === 'intermediario'; })).slice(0, 3);
    var dif = shuffle(obj.filter(function (x) { return x.nivel === 'desafiador'; })).slice(0, 1);
    return bas.concat(med, dif).map(function (b) {
      var alts = b.alternativas.slice();
      var correta = b.correta;
      if (embaralharAlts) {
        var ordem = shuffle([0, 1, 2, 3]);
        alts = ordem.map(function (k) { return b.alternativas[k]; });
        correta = ordem.indexOf(b.correta);
      }
      return { id: b.id, nivel: b.nivel, tempo: tempoDoNivel(b.nivel), q: b.q, alts: alts, correta: correta, res: b.res || b.gab || '' };
    });
  }

  /* ==================== ESTADO DO HOST ==================== */
  var host = {
    overlay: null, stage: null, topPin: null, confCv: null,
    modulo: 'M0', dados: null, questoes: [],
    tempoLim: 30, embaralharAlts: true,
    online: false, pin: '', hostKey: '',
    fase: 'lobby', qIdx: 0,
    qInicioMs: 0,
    jogadores: [], ranking: [], dist: [0, 0, 0, 0], totalResp: 0,
    pollHandle: null, tickHandle: null, ultSeg: -1,
    soloResp: null, soloPts: 0, soloAcertos: 0, soloStreak: 0
  };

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
        '<div class="arena-brand">🎮 <span>Arena CFIS • ' + esc(host.modulo) + '</span> <span class="arena-pin-mini" id="arena-top-pin" style="display:none;"></span></div>' +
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
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(function () {});
      }
    } catch (e) {}
    if (host.online && host.pin && host.hostKey) {
      var u = getWebAppUrl();
      if (u) {
        fetch(u + '?acao=quiz_encerrar&pin=' + encodeURIComponent(host.pin) + '&hostKey=' + encodeURIComponent(host.hostKey)).catch(function () {});
      }
    }
    host.online = false; host.pin = ''; host.hostKey = '';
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

    var urlAluno = host.online ? montarUrlAluno(host.pin) : '';
    host.stage.innerHTML =
      '<div class="arena-lobby-grid">' +
        '<div class="arena-join-card">' +
          '<span style="font-size:0.82rem;font-weight:800;color:#00526B;text-transform:uppercase;letter-spacing:0.06em;">' + (host.online ? 'Entre pelo celular em:' : 'Modo Teste Offline (Solo)') + '</span>' +
          (host.online
            ? '<div class="arena-join-url"><strong>piobrasil.github.io/cfis/arena.html</strong></div>' +
              '<div class="arena-pin-giant">' + fmtPin(host.pin) + '</div>' +
              '<div class="arena-qr-box"><canvas id="arena-qr-cv" width="196" height="196"></canvas></div>' +
              '<div style="font-size:0.8rem;color:#64748B;">Escaneie o QR Code ou digite o PIN acima</div>'
            : '<div class="arena-pin-giant" style="font-size:2rem;">MODO ENSAIO</div>' +
              '<p style="color:#475569;margin:0;font-size:0.95rem;">Clique nas alternativas na própria tela para testar cronômetro, som, revelação, streak e pódio antes da aula!</p>') +
        '</div>' +
        '<div class="arena-players-card">' +
          '<div class="arena-players-head">' +
            '<div class="arena-players-count">👥 <span id="arena-jog-cnt">' + (host.online ? host.jogadores.length : 1) + '</span> ' + (host.online ? 'jogador(es) na sala' : 'jogador (Você)') + '</div>' +
            '<button type="button" class="arena-cta-big" id="arena-btn-iniciar">▶ Iniciar Quiz (' + host.questoes.length + ' q.)</button>' +
          '</div>' +
          '<div class="arena-players-list" id="arena-jog-lista">' +
            (host.online ? '<span style="opacity:0.75;font-size:1rem;">Aguardando alunos escanearem o QR Code…</span>' : '<span class="arena-player-chip">' + avSvg('raposa:capacete', 32) + '<span>Prof. Teste</span></span>') +
          '</div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:0.5rem;flex-wrap:wrap;font-size:0.85rem;opacity:0.88;">' +
            '<span>Mix: <strong>6 fáceis (30 s) • 3 médias (60 s) • 1 difícil (120 s)</strong> • botão <strong>+30 s</strong> ao vivo</span>' +
            '<span>Fórmula: 500–1000 pts + bônus de sequência 🔥</span>' +
          '</div>' +
        '</div>' +
      '</div>';

    if (host.online && window.CFIS_QR && typeof window.CFIS_QR.renderCanvas === 'function') {
      var qcv = host.stage.querySelector('#arena-qr-cv');
      try { window.CFIS_QR.renderCanvas(qcv, urlAluno, 204); } catch (e) {}
    }

    host.stage.querySelector('#arena-btn-iniciar').addEventListener('click', function () {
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
    list.innerHTML = host.jogadores.map(function (j) {
      return '<span class="arena-player-chip">' + avSvg(j.avatar, 32) + '<span>' + esc(j.nome) + '</span>' +
        '<button type="button" data-kick="' + esc(j.token) + '" title="Remover jogador">✕</button></span>';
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
      host.stage.innerHTML =
        '<div class="arena-countdown-wrap">' +
          '<span class="arena-nivel-pill ' + q.nivel + '" style="font-size:0.95rem;padding:0.3rem 0.9rem;">Questão ' + (host.qIdx + 1) + ' de ' + host.questoes.length + ' • ' + NIVEL_LBL[q.nivel] + '</span>' +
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
    host.tempoLim = (q && q.tempo) ? q.tempo : tempoDoNivel(q && q.nivel);
    host.qInicioMs = Date.now();
    host.ultSeg = host.tempoLim;
    tocarMusica('pergunta');

    host.stage.innerHTML =
      '<div class="arena-q-shell">' +
        '<div class="arena-q-bar" id="arena-q-bar"><i id="arena-q-bar-fill"></i></div>' +
        '<div class="arena-q-card">' +
          '<div class="arena-q-meta">' +
            '<span class="arena-nivel-pill ' + q.nivel + '">' + NIVEL_LBL[q.nivel] + '</span>' +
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
      var maxD = Math.max(1, Math.max.apply(null, host.dist));
      var ultQ = (host.qIdx + 1 >= host.questoes.length);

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
            '<button type="button" class="arena-cta-big amber" id="arena-btn-pos-rev">' + (ultQ ? '🏆 Ver Pódio Final' : '📊 Ranking →') + '</button>' +
          '</div>' +
        '</div>';

      renderMath(host.stage);
      host.stage.querySelector('#arena-btn-pos-rev').addEventListener('click', function () {
        if (ultQ) mostrarPodio();
        else mostrarRanking();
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
    somPodio();
    iniciarConfete(host.confCv);
    var go = function () {
      var rk = host.ranking || host.jogadores || [];
      var p1 = rk[0], p2 = rk[1], p3 = rk[2];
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
      host.stage.innerHTML =
        '<h2 style="margin:0;font-size:2.3rem;font-weight:900;">🏆 Pódio Final • ' + esc(host.modulo) + '</h2>' +
        '<div class="arena-podium">' +
          podCol(p2, 'p2', '🥈') + podCol(p1, 'p1', '🥇') + podCol(p3, 'p3', '🥉') +
        '</div>' +
        '<div style="display:flex;gap:0.75rem;flex-wrap:wrap;justify-content:center;margin-top:0.8rem;">' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-csv" style="padding:0.7rem 1.15rem;">⬇ Baixar CSV da Turma</button>' +
          '<button type="button" class="arena-cta-big amber" id="arena-btn-replay">↺ Nova Rodada (6/3/1)</button>' +
          '<button type="button" class="arena-icon-btn" id="arena-btn-sair-fim" style="padding:0.7rem 1.15rem;">Fechar</button>' +
        '</div>';

      host.stage.querySelector('#arena-btn-csv').addEventListener('click', function () {
        var linhas = ['Posicao;Apelido;Pontos;Acertos;TotalQuestoes'];
        (host.jogadores || rk).forEach(function (j, i) {
          linhas.push((i + 1) + ';"' + String(j.nome).replace(/"/g, '""') + '";' + j.pts + ';' + j.acertos + ';' + host.questoes.length);
        });
        var blob = new Blob(['\ufeff' + linhas.join('\n')], { type: 'text/csv;charset=utf-8;' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = 'cfis-arena-' + host.modulo.toLowerCase() + '.csv';
        a.click();
      });
      host.stage.querySelector('#arena-btn-replay').addEventListener('click', function () {
        pararTimersHost();
        host.questoes = sortearPacote(host.dados, host.embaralharAlts);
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
    host.stage.innerHTML = '<div style="font-size:1.3rem;font-weight:800;">Criando sala ao vivo (PIN + QR Code)…</div>';
    fetch(u, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        acao: 'quiz_criar',
        modulo: host.modulo,
        titulo: 'Arena CFIS • ' + host.modulo,
        tempo: host.tempoLim,
        questoes: host.questoes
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
          '<p style="color:#475569;">Você ainda pode ensaiar as 10 questões offline no Modo Solo.</p>' +
          '<button type="button" class="arena-cta-big amber" id="arena-fb-solo2">🧪 Testar em Modo Solo</button></div>';
        host.stage.querySelector('#arena-fb-solo2').addEventListener('click', function () {
          host.online = false;
          renderLobby();
        });
      });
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
            '<span class="arena-cfg-item" style="flex-wrap:wrap;gap:0.35rem;">Tempo por nível: ' +
              '<span class="arena-time-chip" style="background:#DCFCE7;color:#166534;">Fácil 30 s</span>' +
              '<span class="arena-time-chip" style="background:#FEF3C7;color:#92400E;">Média 60 s</span>' +
              '<span class="arena-time-chip" style="background:#FEE2E2;color:#991B1B;">Difícil 120 s</span>' +
              '<span style="font-size:0.78rem;font-weight:600;color:var(--text-sec);">• +30 s livre ao vivo</span>' +
            '</span>' +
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
        host.online = true;
        entrarTelaCheia();
        abrirOnline();
      });
      painel.querySelector('#arena-launch-solo').addEventListener('click', function () {
        host.online = false;
        host.pin = ''; host.hostKey = '';
        garantirOverlay().classList.add('aberto');
        entrarTelaCheia();
        renderLobby();
      });
    }

    renderLauncher();
  }

  window.CDIN_ARENA = { init: initLauncher };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initLauncher);
  else initLauncher();
})();
