/* =========================================================================
   CFIS — Estação de Simulado Cronometrado (Correção Ativa via Guru)
   • Raciocínio guiado sempre visível + Paleta de símbolos (1 clique)
   • Ao clicar "Revelar & Comparar": Guru avalia raciocínio + resposta final
     com veredicto e dicas SEM entregar a resolução oficial antes da hora
   • Botão "Ver resolução oficial" sob demanda + loop "Corrigir e reenviar"
   • Verificador numérico rápido (±2,5%) para gabaritos de valor único
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11) • 100% Offline
   ========================================================================= */
(function () {
  'use strict';

  var NS = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.sigla || '').toLowerCase().indexOf('ii') >= 0) ? 'cfis2' : 'cfis';
  var CHAVE_HIST = NS + '_simulado_hist_v1';
  var CHAVE_SESSAO = NS + '_simulado_sessao_v1';
  var CHAVE_ERROS = NS + '_simulado_erros_v1';
  var saveDebounceId = null;

  var PRESETS = {
    aquecimento: { nome: 'Aquecimento de Sala', bas: 3, int: 2, des: 0, min: 8, regra: 'livre', prog: true, sp: false },
    treino: { nome: 'Treino Dirigido', bas: 3, int: 3, des: 2, min: 15, regra: 'formulas', prog: true, sp: false },
    prova: { nome: 'Simulado de Prova', bas: 4, int: 5, des: 3, min: 35, regra: 'fechada', prog: true, sp: true },
    custom: { nome: 'Personalizado', bas: 3, int: 2, des: 1, min: 15, regra: 'livre', prog: false, sp: false }
  };

  var SIMBOLOS = [
    'Δ', '√', '²', '³', '·', '÷', '±', '≈', '≤', '≥', '→',
    'θ', 'μ', 'ρ', 'π', 'ω',
    'm/s', 'm/s²', 'N', 'J', 'W', 'Pa', 'kg'
  ];

  var estado = {
    preset: 'aquecimento',
    nomeSessao: 'Aquecimento de Sala',
    regra: 'livre',
    questoes: [],
    idx: 0,
    timerId: null,
    pausado: false,
    segRestantes: 0,
    segTotalLimite: 0,
    segDecorridos: 0,
    modsAtivos: [],
    ultimoCampoId: 'simq-raciocinio-txt'
  };

  function novoItemQuestao(base) {
    return {
      id: base.id || (base.modulo + ':' + String(base.q || '').slice(0, 48)),
      modulo: base.modulo,
      nivel: base.nivel,
      q: base.q,
      gab: base.gab,
      res: base.res,
      diagrama: base.diagrama || '',
      alternativas: Array.isArray(base.alternativas) ? base.alternativas.slice() : null,
      correta: (typeof base.correta === 'number') ? base.correta : null,
      escolha: null,
      avaliando: false,
      avaliou: false,
      revelouOficial: false,
      carregandoRes: false,
      resolucaoCompleta: '',
      resOffline: false,
      pulou: false,
      veredicto: '', // 'ok' | 'parcial' | 'err' | ''
      tentativas: 0,
      resultado: '', // 'ok' | 'rev' | ''
      flag: false,
      raciocinio: '',
      respFinal: '',
      avaliacaoGuru: '',
      tempoSeg: 0
    };
  }

  function esc(s) {
    return String(s || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function limparHtml(s) {
    return String(s || '').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
  }

  function fmtMD(txt) {
    return String(txt || '').replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\*(.*?)\*/g, '<em>$1</em>');
  }

  function formatarGuruHtml(txt) {
    var blocos = [];
    function guardar(trecho) {
      var id = blocos.length;
      blocos.push(trecho);
      return '\u0000MATH' + id + '\u0000';
    }
    var s = String(txt || '').replace(/\r\n/g, '\n');
    s = s.replace(/\$\$[\s\S]*?\$\$/g, function (m) { return guardar(m); });
    s = s.replace(/(^|[^\\$])\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$(?!\d)/g, function (m, pre, corpo) {
      return pre + guardar('$' + corpo + '$');
    });
    s = esc(s);
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\*\*/g, '');
    s = s.replace(/(^|[^\*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/(^|\n)[ \t]*[-•][ \t]+/g, '$1• ');
    s = s.replace(/\n/g, '<br>');
    s = s.replace(/\u0000MATH(\d+)\u0000/g, function (_, idx) {
      return esc(blocos[Number(idx)] || '');
    });
    return s;
  }

  function fmtTempo(s) {
    var sec = Math.max(0, Math.round(s || 0));
    var m = Math.floor(sec / 60);
    var r = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(r).padStart(2, '0');
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  function lerHist() {
    try { return JSON.parse(window.localStorage.getItem(CHAVE_HIST) || '[]') || []; } catch (e) { return []; }
  }

  function salvarHist(item) {
    try {
      var h = lerHist();
      h.unshift(item);
      if (h.length > 12) h = h.slice(0, 12);
      window.localStorage.setItem(CHAVE_HIST, JSON.stringify(h));
    } catch (e) {}
  }

  function salvarSessaoAgora() {
    if (!estado.questoes.length) return;
    try {
      var payload = {
        preset: estado.preset,
        nomeSessao: estado.nomeSessao,
        regra: estado.regra,
        questoes: estado.questoes.map(function (q) {
          var c = Object.assign({}, q);
          c.avaliando = false;
          c.carregandoRes = false;
          return c;
        }),
        idx: estado.idx,
        segRestantes: estado.segRestantes,
        segTotalLimite: estado.segTotalLimite,
        segDecorridos: estado.segDecorridos,
        modsAtivos: estado.modsAtivos,
        atualizadoEm: new Date().toISOString()
      };
      window.localStorage.setItem(CHAVE_SESSAO, JSON.stringify(payload));
    } catch (e) {}
  }

  function agendarSalvarSessao() {
    if (saveDebounceId) clearTimeout(saveDebounceId);
    saveDebounceId = setTimeout(salvarSessaoAgora, 350);
  }

  function lerSessaoSalva() {
    try {
      var raw = window.localStorage.getItem(CHAVE_SESSAO);
      if (!raw) return null;
      var obj = JSON.parse(raw);
      return (obj && Array.isArray(obj.questoes) && obj.questoes.length) ? obj : null;
    } catch (e) { return null; }
  }

  function limparSessaoSalva() {
    try { window.localStorage.removeItem(CHAVE_SESSAO); } catch (e) {}
  }

  function lerErrosAcumulados() {
    try {
      var arr = JSON.parse(window.localStorage.getItem(CHAVE_ERROS) || '[]') || [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function registrarResultadoErroAcumulado(q) {
    if (!q || !q.id) return;
    try {
      var lista = lerErrosAcumulados();
      var idx = lista.findIndex(function (it) { return it.id === q.id; });
      if (q.resultado === 'rev') {
        var entry = {
          id: q.id,
          modulo: q.modulo,
          nivel: q.nivel,
          q: q.q,
          gab: q.gab,
          res: q.res,
          vezes: (idx >= 0 ? (lista[idx].vezes || 1) + 1 : 1),
          ultima: new Date().toLocaleDateString('pt-BR')
        };
        if (idx >= 0) lista[idx] = entry;
        else lista.unshift(entry);
        if (lista.length > 60) lista = lista.slice(0, 60);
      } else if (q.resultado === 'ok' && idx >= 0) {
        lista.splice(idx, 1);
      } else {
        return;
      }
      window.localStorage.setItem(CHAVE_ERROS, JSON.stringify(lista));
    } catch (e) {}
  }

  function renderBannersSetup() {
    var setup = document.getElementById('simq-setup');
    if (!setup) return;
    var ant = document.getElementById('simq-banners-wrap');
    if (!ant) {
      ant = document.createElement('div');
      ant.id = 'simq-banners-wrap';
      setup.insertBefore(ant, setup.firstChild);
    }
    var html = '';
    var salva = lerSessaoSalva();
    if (salva) {
      var respCount = salva.questoes.filter(function (q) { return q.resultado === 'ok' || q.resultado === 'rev'; }).length;
      html +=
        '<div class="card simq-banner-retomar">' +
          '<div>' +
            '<strong>Simulado em andamento salvo automaticamente</strong>' +
            '<div class="text-sec" style="font-size:0.84rem;">' + esc(salva.nomeSessao || 'Simulado') + ' • ' + respCount + '/' + salva.questoes.length + ' avaliadas • ' + fmtTempo(salva.segDecorridos || 0) + ' decorridos</div>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button type="button" class="btn btn-primary btn-sm" id="btn-simq-continuar">▶ Continuar simulado</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-descartar">Descartar</button>' +
          '</div>' +
        '</div>';
    }
    var erros = lerErrosAcumulados();
    if (erros.length) {
      html +=
        '<div class="card simq-banner-erros">' +
          '<div>' +
            '<strong>Reforço pessoal: ' + erros.length + ' questão(ões) marcada(s) para revisar</strong>' +
            '<div class="text-sec" style="font-size:0.84rem;">Ao acertar uma delas, ela sai automaticamente da sua fila de reforço.</div>' +
          '</div>' +
          '<button type="button" class="btn btn-amber btn-sm" id="btn-simq-reforcar-erros">↻ Reforçar erros (' + erros.length + ')</button>' +
        '</div>';
    }
    ant.innerHTML = html;

    var bCont = document.getElementById('btn-simq-continuar');
    if (bCont && salva) bCont.addEventListener('click', function () {
      estado.preset = salva.preset || 'custom';
      estado.nomeSessao = salva.nomeSessao || 'Simulado';
      estado.regra = salva.regra || 'livre';
      estado.questoes = salva.questoes;
      estado.idx = salva.idx || 0;
      estado.segRestantes = salva.segRestantes || 0;
      estado.segTotalLimite = salva.segTotalLimite || 0;
      estado.segDecorridos = salva.segDecorridos || 0;
      estado.modsAtivos = salva.modsAtivos || [];
      estado.pausado = false;
      document.getElementById('simq-setup').style.display = 'none';
      document.getElementById('simq-resumo').style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) {}
      renderQuestao();
      iniciarTimer();
    });
    var bDesc = document.getElementById('btn-simq-descartar');
    if (bDesc) bDesc.addEventListener('click', function () {
      limparSessaoSalva();
      renderBannersSetup();
    });
    var bRef = document.getElementById('btn-simq-reforcar-erros');
    if (bRef) bRef.addEventListener('click', function () {
      var lista = lerErrosAcumulados().slice(0, 12);
      if (!lista.length) return;
      estado.questoes = lista.map(novoItemQuestao);
      estado.idx = 0;
      estado.preset = 'custom';
      estado.regra = 'formulas';
      estado.modsAtivos = Array.from(new Set(lista.map(function (it) { return String(it.modulo || '').toLowerCase(); }).filter(Boolean)));
      estado.nomeSessao = 'Reforço de Erros Acumulados';
      estado.pausado = false;
      estado.segDecorridos = 0;
      estado.segTotalLimite = lista.length * 150;
      estado.segRestantes = estado.segTotalLimite;
      document.getElementById('simq-setup').style.display = 'none';
      document.getElementById('simq-resumo').style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      salvarSessaoAgora();
      renderQuestao();
      iniciarTimer();
    });
  }

  function carregarBanco(cod) {
    var key = cod.toUpperCase() + '_QUESTOES';
    if (window[key]) return Promise.resolve(window[key]);
    return new Promise(function (resolve) {
      var s = document.createElement('script');
      s.src = 'dados/' + cod + '-questoes.js';
      s.onload = function () { resolve(window[key] || null); };
      s.onerror = function () { resolve(null); };
      document.body.appendChild(s);
    });
  }

  /* =======================================================================
     VERIFICADOR NUMÉRICO RÁPIDO (somente gabaritos de valor único)
     ======================================================================= */
  function normalizarNumTexto(s) {
    var t = String(s || '');
    t = t.replace(/\u2212/g, '-');
    t = t.replace(/\{,\}/g, ',');
    t = t.replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
    t = t.replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
    return t;
  }

  function extrairValorUnico(gab) {
    var raw = String(gab || '').trim();
    if (!raw) return null;
    if (/[;]|\be\b|\bou\b|\\propto|\\implies|\\equiv|\\pm|±|\[[A-Z]|^[A-Za-zÀ-ú\s]+[(\[]|\binsegur|\bsegur|\bsim\b|\bnão\b|\bnao\b|\bmanter|\bmantém|\bconstante|\bmesma|\bambos|\bcorpos|\binércia|\binercia|\badimensional|\binclinação|\bforça|\benergia|\bpotência|\bwatt|\bpascal|\bjoule|\bnewton|\bvelocidade|\baceleração|\btempo|\bmassa|\bpeso|\bnulo|\bzero\b/i.test(raw)) {
      return null;
    }
    var semTextRaw = raw.replace(/\\text\{[^}]*\}/g, ' ').replace(/\\mathrm\{[^}]*\}/g, ' ');
    if (/(?:^|[\s$,;])(?:M|L|T)\s*\^/.test(semTextRaw) || /(?:^|[\s$,;])[MLT](?:\\[,;!]|~|\s)+[MLT](?:[\s$,;^]|$)/.test(semTextRaw)) {
      return null;
    }
    var s = raw;
    s = s.replace(/\$/g, '');
    s = s.replace(/\\mathbf\{([^}]*)\}/g, '$1');
    s = s.replace(/\\textbf\{([^}]*)\}/g, '$1');
    s = s.replace(/\\text\{([^}]*)\}/g, ' $1 ');
    s = s.replace(/\\mathrm\{([^}]*)\}/g, ' $1 ');
    s = s.replace(/\\[,;!]|~/g, ' ');
    s = s.replace(/\\approx/g, ' ');
    s = s.replace(/\\circ/g, '°');
    var mAssign = s.match(/^\s*[A-Za-z_][A-Za-z0-9_\\{}]*\s*=\s*(.+)$/);
    if (mAssign) s = mAssign[1];
    if (/[=]|\\(?:frac|sqrt|sin|cos|tan|ln|log|pi|theta|omega|alpha|beta|gamma|mu|rho|Delta|infty|sum|int)/.test(s)) return null;
    s = s.replace(/(?:m|cm|mm|km|s|h|kg|g|N|J|W|Pa|Hz|rad|°C|K|L)\s*\^\s*\{?-?\d+\}?/g, ' ');
    s = s.replace(/[²³]/g, ' ');
    if (/(?!10\s*\^).{2}\^/.test(s) && !/\b10\s*\^/.test(s)) return null;
    if (/[A-Za-z]\s*\^/.test(s)) return null;
    s = normalizarNumTexto(s).trim();

    var mSci = s.match(/^([+-]?\d+(?:[.,]\d+)?)\s*(?:\\times|\\cdot|[x×*])\s*10\s*\^\s*\{?([+-]?\d+)\}?/);
    if (mSci) {
      var rest = s.slice(mSci[0].length);
      if (/\d/.test(rest)) return null;
      var base = parseFloat(mSci[1].replace(',', '.'));
      var exp = parseInt(mSci[2], 10);
      if (!isFinite(base) || !isFinite(exp)) return null;
      return { valor: base * Math.pow(10, exp), sci: true };
    }

    var mPow = s.match(/^10\s*\^\s*\{?([+-]?\d+)\}?/);
    if (mPow) {
      var restPow = s.slice(mPow[0].length);
      if (/\d/.test(restPow)) return null;
      var expPow = parseInt(mPow[1], 10);
      if (!isFinite(expPow)) return null;
      return { valor: Math.pow(10, expPow), sci: true };
    }

    if (/\^/.test(s)) return null;
    var matches = s.match(/[+-]?\d+(?:[.,]\d+)?/g);
    if (!matches || matches.length !== 1) return null;
    var numStr = matches[0];
    if (/^[+-]?\d{1,3}\.\d{3}$/.test(numStr)) numStr = numStr.replace('.', '');
    else numStr = numStr.replace(',', '.');
    var val = parseFloat(numStr);
    if (!isFinite(val)) return null;
    var semNum = s.replace(matches[0], '').trim();
    if (semNum.length > 18) return null;
    if (/\b(?:[abcdfghkqrtvxyz])\b/i.test(semNum.replace(/\b(?:m|s|h|g|N|J|W|Pa|Hz|rad|cm|mm|km|kg|mg|kW|kJ|kN|kPa|MPa|cal|kcal|min|dias|anos|graus|atm|cmHg|mmHg)\b/gi, ''))) {
      return null;
    }
    return { valor: val, sci: false };
  }

  function extrairNumeroUsuario(txt) {
    var s = normalizarNumTexto(String(txt || '').trim());
    if (!s) return null;
    s = s.replace(/\u00b7/g, '·');
    s = s.replace(/(?:m|cm|mm|km|s|h|kg|g|N|J|W|Pa|Hz|rad|°C|K)\s*(?:\^?\s*-?\d+|[²³])/g, ' ');
    var mSci = s.match(/([+-]?\d+(?:[.,]\d+)?)\s*(?:[x×*·]\s*10\s*\^\s*\{?([+-]?\d+)\}?|[eE]([+-]?\d+))/);
    if (mSci) {
      var b = parseFloat(mSci[1].replace(',', '.'));
      var e = parseInt(mSci[2] !== undefined ? mSci[2] : mSci[3], 10);
      return (isFinite(b) && isFinite(e)) ? b * Math.pow(10, e) : null;
    }
    var m = s.match(/[+-]?\d+(?:[.,]\d+)?/);
    if (!m) return null;
    var n = m[0];
    if (/^[+-]?\d{1,3}\.\d{3}$/.test(n)) n = n.replace('.', '');
    else n = n.replace(',', '.');
    var v = parseFloat(n);
    return isFinite(v) ? v : null;
  }

  function checarRespostaNumerica(q) {
    var alvo = extrairValorUnico(q.gab);
    if (!alvo) return null;
    var usr = extrairNumeroUsuario(q.respFinal);
    if (usr === null) return { temAlvo: true, bateu: null, alvo: alvo.valor };
    var tol = Math.abs(alvo.valor) < 0.5 ? 0.015 : Math.abs(alvo.valor) * 0.025;
    var ok = Math.abs(usr - alvo.valor) <= tol;
    return { temAlvo: true, bateu: ok, alvo: alvo.valor, usuario: usr };
  }

  function fmtNumBr(v) {
    if (!isFinite(v)) return '';
    if (Math.abs(v) >= 10000 || (Math.abs(v) > 0 && Math.abs(v) < 0.001)) {
      return v.toExponential(2).replace('.', ',');
    }
    return String(Number(v.toPrecision(4))).replace('.', ',');
  }

  function inserirSimbolo(simbolo) {
    var el = document.getElementById(estado.ultimoCampoId || 'simq-raciocinio-txt') || document.getElementById('simq-raciocinio-txt');
    if (!el) return;
    var start = (typeof el.selectionStart === 'number') ? el.selectionStart : el.value.length;
    var end = (typeof el.selectionEnd === 'number') ? el.selectionEnd : el.value.length;
    el.value = el.value.slice(0, start) + simbolo + el.value.slice(end);
    el.focus();
    var pos = start + simbolo.length;
    if (typeof el.setSelectionRange === 'function') el.setSelectionRange(pos, pos);
    var q = estado.questoes[estado.idx];
    if (q) {
      if (el.id === 'simq-resp-txt') q.respFinal = el.value;
      else q.raciocinio = el.value;
      atualizarEstadoTravaUI();
    }
  }

  function temTentativa(q) {
    return (String(q.raciocinio || '').trim().length >= 5) || (String(q.respFinal || '').trim().length >= 1);
  }

  function travaAtiva(q) {
    if (q.revelouOficial || q.pulou) return false;
    if (estado.preset === 'aquecimento') return false;
    return !temTentativa(q);
  }

  function atualizarEstadoTravaUI() {
    var q = estado.questoes[estado.idx];
    if (!q) return;
    var bRev = document.getElementById('btn-simq-revelar');
    var bPular = document.getElementById('btn-simq-pular');
    var msg = document.getElementById('simq-trava-msg');
    var travado = travaAtiva(q);
    if (bRev) {
      bRev.disabled = travado || q.avaliando;
      bRev.title = travado ? 'Escreva uma frase de raciocínio ou resposta final (ou clique em Travado / ver resolução)' : '';
    }
    if (bPular) bPular.style.display = (travado && !q.avaliou) ? 'inline-flex' : 'none';
    if (msg) msg.style.display = (travado && !q.avaliou) ? 'block' : 'none';
  }

  /* =======================================================================
     CORREÇÃO IMEDIATA VIA GURU (VEREDICTO + DICAS SEM ENTREGAR GABARITO)
     ======================================================================= */
  function montarPromptAvaliacao(q, revelarNaPrompt) {
    var enun = limparHtml(q.q);
    var rac = String(q.raciocinio || '').trim() || '(não informado)';
    var resp = String(q.respFinal || '').trim() || '(não informada)';
    var gab = limparHtml(q.gab);
    var res = limparHtml(q.res);
    return [
      'Você é o Guru, tutor rigoroso e acolhedor de Física para Engenharia. Avalie a tentativa do estudante comparando secretamente com o gabarito oficial.',
      '',
      'ENUNCIADO: ' + enun,
      'RACIOCÍNIO DO ESTUDANTE: ' + rac,
      'RESPOSTA FINAL DO ESTUDANTE: ' + resp,
      'GABARITO OFICIAL (use só para julgar — ' + (revelarNaPrompt ? 'pode confirmar' : 'NÃO revele o número final nem a resolução pronta se a resposta não estiver CORRETA!') + '): ' + gab,
      res ? ('RESOLUÇÃO DE REFERÊNCIA: ' + res) : '',
      '',
      'Responda de forma objetiva em português (máximo 130 palavras).',
      'A PRIMEIRA linha deve ser EXATAMENTE uma destas três opções:',
      'VEREDICTO: CORRETA',
      'VEREDICTO: PARCIAL',
      'VEREDICTO: PRECISA CORRIGIR',
      '',
      'Em seguida escreva apenas:',
      '**O que você acertou:** (reconheça partes corretas do raciocínio, lei física, sinal ou unidade)',
      '**Dica / Próximo passo:** (se estiver incorreta ou parcial, aponte o erro conceitual/unidade/conta e dê uma dica direcionada SEM entregar a resposta final para que o estudante possa corrigir sozinho)'
    ].filter(Boolean).join('\n');
  }

  function parsearVeredicto(texto, fallbackChk) {
    var s = String(texto || '').trim();
    var v = '';
    var corpo = s;
    var m = s.match(/^\s*\*?\*?VEREDICTO\s*:\s*\*?\*?\s*(CORRETA|PARCIAL|PRECISA CORRIGIR)\s*\*?\*?\s*\n?/i);
    if (m) {
      var lbl = m[1].toUpperCase();
      if (lbl === 'CORRETA') v = 'ok';
      else if (lbl === 'PARCIAL') v = 'parcial';
      else v = 'err';
      corpo = s.slice(m[0].length).trim();
    } else if (/veredicto.*corret/i.test(s.slice(0, 80)) && !/incorret|parcial|precisa/i.test(s.slice(0, 80))) {
      v = 'ok';
    } else if (/parcial/i.test(s.slice(0, 80))) {
      v = 'parcial';
    } else if (fallbackChk && fallbackChk.bateu === true) {
      v = 'ok';
    } else if (fallbackChk && fallbackChk.bateu === false) {
      v = 'err';
    }
    return { veredicto: v, corpo: corpo };
  }

  function gerarAvaliacaoOffline(q) {
    var chk = checarRespostaNumerica(q);
    var rac = String(q.raciocinio || '').trim();
    var resp = String(q.respFinal || '').trim();
    var v = 'parcial';
    var linhas = [];

    if (chk && chk.bateu === true) {
      v = 'ok';
      linhas.push('**O que você acertou:** o valor numérico em *Resposta final* bateu com o esperado dentro da tolerância (±2,5%).');
      linhas.push('**Dica / Próximo passo:** clique em *Ver resolução oficial* para conferir se o seu desenvolvimento e a unidade no SI estão completos.');
    } else if (chk && chk.bateu === false) {
      v = 'err';
      linhas.push('**O que você acertou:** você tentou chegar a um resultado numérico — ótimo ponto de partida!');
      linhas.push('**Dica / Próximo passo:** o valor ainda não bateu com o gabarito. Revise: **(1)** conversão para o SI, **(2)** sinais e isolamento algébrico e **(3)** se a lei física escolhida se aplica ao enunciado. Você pode ajustar acima e reenviar — ou abrir a resolução oficial.');
    } else if (rac.length >= 20) {
      v = 'parcial';
      linhas.push('**O que você acertou:** você registrou um raciocínio estruturado.');
      linhas.push('**Dica / Próximo passo:** como o proxy Gemini está indisponível agora, clique em *Copiar prompt* para correção detalhada ou abra *Ver resolução oficial* para comparar.');
    } else {
      v = 'parcial';
      linhas.push('**O que você acertou:** tentativa registrada.');
      linhas.push('**Dica / Próximo passo:** detalhe qual lei física, dados no SI e equação você usou — depois reenvie ou abra *Ver resolução oficial*.');
    }

    if (resp && !/[a-zA-Z°%]/.test(resp) && /[A-Za-zÀ-ú]/.test(String(q.gab || '').replace(/\\[a-z]+/g, ''))) {
      linhas.push('• *Lembrete:* você não incluiu unidade na resposta final.');
    }
    linhas.push('*(Avaliação local offline — sem conexão com o Guru Gemini neste momento.)*');
    return { veredicto: v, corpo: linhas.join('\n') };
  }

  function aplicarResultadoGuru(q, veredicto, corpo) {
    q.avaliando = false;
    q.avaliou = true;
    q.veredicto = veredicto || 'parcial';
    q.avaliacaoGuru = corpo;
    if (q.veredicto === 'ok') q.resultado = 'ok';
    else q.resultado = 'rev';
    registrarResultadoErroAcumulado(q);
    salvarSessaoAgora();
    renderQuestao();
  }

  function avaliarEComparar(q) {
    if (q.avaliando) return;
    // No Aquecimento de Sala, se o professor clicar sem digitar nada, abre a resolução oficial direto
    if (estado.preset === 'aquecimento' && !temTentativa(q)) {
      abrirResolucaoOficial(q, false);
      return;
    }
    if (!temTentativa(q)) {
      if (window.CFIS) window.CFIS.mostrarAviso('Escreva seu raciocínio ou resposta final primeiro (ou clique em Travado / ver resolução).');
      return;
    }

    q.tentativas = (q.tentativas || 0) + 1;
    q.avaliando = true;
    renderQuestao();

    var chk = checarRespostaNumerica(q);
    var prompt = montarPromptAvaliacao(q, false);
    var url = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.guruWebAppUrl || '').trim()) || '';

    if (!url) {
      var off = gerarAvaliacaoOffline(q);
      aplicarResultadoGuru(q, off.veredicto, off.corpo);
      return;
    }

    var ctx = {
      codigo: q.modulo,
      titulo: 'Simulado Cronometrado — ' + q.modulo,
      resumo: 'Correção guiada de questão dissertativa sem entregar o gabarito antes da hora.',
      equacoes: [],
      topicos: []
    };

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ contexto: ctx, pergunta: prompt })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok || !resp.resposta) throw new Error((resp && resp.erro) || 'Resposta inválida');
        var parsed = parsearVeredicto(resp.resposta, chk);
        aplicarResultadoGuru(q, parsed.veredicto, parsed.corpo);
      })
      .catch(function () {
        var off = gerarAvaliacaoOffline(q);
        aplicarResultadoGuru(q, off.veredicto, off.corpo);
      });
  }

  function montarPromptResolucaoCompleta(q) {
    var enun = limparHtml(q.q);
    var gab = limparHtml(q.gab);
    var res = limparHtml(q.res);
    return [
      'Você é um professor de Física para Engenharia (CFIS). Redija uma RESOLUÇÃO COMPLETA, DIDÁTICA E COMENTADA para o exercício abaixo, com o mesmo rigor exigido em prova e na correção dos estudantes.',
      '',
      'ENUNCIADO: ' + enun,
      'GABARITO OFICIAL VERIFICADO (sua resposta final DEVE concordar exatamente com ele): ' + gab,
      res ? ('ESBOÇO DO BANCO (use como base matemática fiel): ' + res) : '',
      '',
      'Escreva em português do Brasil usando LaTeX ($...$ ou $$...$$) e exatamente estes 5 tópicos curtos:',
      '**1. Dados e SI:** liste as grandezas fornecidas e conversões explícitas para o SI (ou indique se é questão conceitual/simbólica).',
      '**2. Princípio / Lei física:** nomeie a lei ou modelo e explique em 1 frase por que se aplica aqui.',
      '**3. Desenvolvimento passo a passo:** mostre a equação literal, o isolamento algébrico e a substituição numérica intermediária (se aplicável).',
      '**4. Resposta final:** destaque o resultado exato com unidade no SI.',
      '**5. Comentário & armadilha comum:** aponte em 1–2 frases o erro típico que os alunos cometem neste tipo de problema ou sua interpretação física.',
      'Seja rigoroso, claro e conciso (máximo ~220 palavras).'
    ].filter(Boolean).join('\n');
  }

  function gerarResolucaoOffline(q) {
    var partes = [];
    if (q.res) {
      partes.push('**Desenvolvimento resumido (banco):** ' + limparHtml(q.res));
    }
    partes.push('**Checklist de rigor de prova:** confira **(1)** dados convertidos ao SI, **(2)** lei física justificada, **(3)** equação literal antes dos números, **(4)** unidade final correta e **(5)** sentido físico do resultado.');
    partes.push('*(Modo offline / sem resposta do Guru Gemini — clique em **Copiar prompt** para gerar a versão expandida em qualquer IA ou **↻ Gerar novamente** quando houver conexão.)*');
    return partes.join('\n\n');
  }

  function abrirResolucaoOficial(q, forcarRecarregar) {
    q.revelouOficial = true;
    if (!forcarRecarregar && q.resolucaoCompleta && !q.resOffline) {
      renderQuestao();
      return;
    }
    if (q.carregandoRes) {
      renderQuestao();
      return;
    }
    var url = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.guruWebAppUrl || '').trim()) || '';
    if (!url) {
      q.carregandoRes = false;
      q.resOffline = true;
      q.resolucaoCompleta = gerarResolucaoOffline(q);
      renderQuestao();
      return;
    }

    q.carregandoRes = true;
    q.resOffline = false;
    renderQuestao();

    var ctx = {
      codigo: q.modulo,
      titulo: 'Resolução Oficial Comentada — ' + q.modulo,
      resumo: 'Gabarito completo e comentado em 5 etapas (rigor de prova de Engenharia).',
      equacoes: [],
      topicos: []
    };

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ contexto: ctx, pergunta: montarPromptResolucaoCompleta(q) })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok || !resp.resposta) throw new Error((resp && resp.erro) || 'Resposta inválida');
        q.carregandoRes = false;
        q.resOffline = false;
        q.resolucaoCompleta = String(resp.resposta).trim();
        renderQuestao();
      })
      .catch(function () {
        q.carregandoRes = false;
        q.resOffline = true;
        q.resolucaoCompleta = gerarResolucaoOffline(q);
        renderQuestao();
      });
  }

  /* =======================================================================
     TIMER & MODAIS
     ======================================================================= */
  function pararTimer() {
    if (estado.timerId) { clearInterval(estado.timerId); estado.timerId = null; }
  }

  function atualizarTimerUI() {
    var el = document.getElementById('simq-timer-val');
    if (!el) return;
    if (estado.segTotalLimite > 0) {
      el.textContent = fmtTempo(estado.segRestantes);
      el.classList.toggle('alerta', estado.segRestantes <= 60);
      el.classList.toggle('aviso', estado.segRestantes > 60 && estado.segRestantes <= estado.segTotalLimite * 0.25);
    } else {
      el.textContent = fmtTempo(estado.segDecorridos);
      el.classList.remove('alerta', 'aviso');
    }
    var curEl = document.getElementById('simq-q-tempo');
    var q = estado.questoes[estado.idx];
    if (curEl && q) curEl.textContent = fmtTempo(q.tempoSeg);
  }

  function iniciarTimer() {
    pararTimer();
    estado.timerId = setInterval(function () {
      if (estado.pausado) return;
      estado.segDecorridos++;
      var q = estado.questoes[estado.idx];
      if (q) q.tempoSeg = (q.tempoSeg || 0) + 1;
      if (estado.segTotalLimite > 0) {
        estado.segRestantes = Math.max(0, estado.segRestantes - 1);
        if (estado.segRestantes === 0) {
          finalizar(true);
          return;
        }
      }
      atualizarTimerUI();
    }, 1000);
  }

  function abrirModalFormulas() {
    var f = document.getElementById('simq-modal-form');
    var corpo = document.getElementById('simq-modal-form-corpo');
    var est = window.CFIS_ESTRUTURA;
    if (!f || !corpo || !est) return;
    var revMap = est.revisaoPorModulo || {};
    var html = estado.modsAtivos.map(function (cod) {
      var r = revMap[cod.toLowerCase()];
      if (!r) return '';
      return '<div class="simq-form-mini"><strong>' + esc(cod.toUpperCase()) + '</strong><ul>' +
        (r.sintese || []).map(function (ln) { return '<li>' + ln + '</li>'; }).join('') +
        '</ul></div>';
    }).join('');
    corpo.innerHTML = html || '<p class="text-sec">Sem fórmulas cadastradas para os módulos selecionados.</p>';
    f.classList.add('aberto');
    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(corpo);
  }

  function fecharModalFormulas() {
    var f = document.getElementById('simq-modal-form');
    if (f) f.classList.remove('aberto');
  }

  function renderHistorico() {
    var card = document.getElementById('simq-hist-card');
    if (!card) return;
    var hist = lerHist();
    if (!hist.length) {
      card.innerHTML = '<p class="text-sec" style="font-size:0.86rem;text-align:center;margin:0;">Nenhum simulado concluído neste navegador ainda.</p>';
      return;
    }
    var linhas = hist.map(function (h) {
      var cls = h.pct >= 75 ? 'badge-green' : (h.pct >= 50 ? 'badge-amber' : 'badge-red');
      return (
        '<tr>' +
          '<td>' + esc(h.data) + '</td>' +
          '<td><strong>' + esc(h.modo) + '</strong></td>' +
          '<td>' + esc((h.mods || []).join(', ')) + '</td>' +
          '<td><span class="badge ' + cls + '">' + h.pct + '% (' + h.acertos + '/' + h.total + ')</span></td>' +
          '<td class="mono">' + fmtTempo(h.tempo) + '</td>' +
          '<td class="mono">' + (typeof h.semSolucao === 'number' ? h.semSolucao + '/' + h.total : '—') + '</td>' +
        '</tr>'
      );
    }).join('');
    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<div><span class="kicker">Evolução Local</span><h3 class="card-title" style="margin:0;">Últimos Simulados</h3></div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-limpar-hist">Limpar histórico</button>' +
      '</div>' +
      '<div style="overflow-x:auto;"><table class="simq-hist-tbl"><thead><tr><th>Data</th><th>Modo</th><th>Módulos</th><th>Nota</th><th>Tempo</th><th>Sem abrir solução</th></tr></thead><tbody>' + linhas + '</tbody></table></div>';
    var bL = document.getElementById('btn-simq-limpar-hist');
    if (bL) bL.addEventListener('click', function () {
      window.CFIS.confirmar('Apagar o histórico local de simulados?', { titulo: 'Limpar histórico', confirmarTexto: 'Limpar', perigoso: true }).then(function (ok) {
        if (!ok) return;
        try { window.localStorage.removeItem(CHAVE_HIST); } catch (e) {}
        renderHistorico();
      });
    });
  }

  /* =======================================================================
     RENDERIZAÇÃO DA QUESTÃO ATIVA
     ======================================================================= */
  function renderQuestao() {
    var box = document.getElementById('simq-run');
    if (!box || !estado.questoes.length) return;
    if (estado.idx < 0) estado.idx = 0;
    if (estado.idx >= estado.questoes.length) estado.idx = estado.questoes.length - 1;

    var q = estado.questoes[estado.idx];
    var total = estado.questoes.length;
    var respondidas = estado.questoes.filter(function (it) { return it.resultado === 'ok' || it.resultado === 'rev'; }).length;
    var pct = Math.round((respondidas / total) * 100);
    var rotNivel = { basico: 'Básico', intermediario: 'Intermediário', desafiador: 'Desafiador', sp: 'Situação-Problema' };
    var clsNivel = { basico: 'badge-green', intermediario: 'badge-amber', desafiador: 'badge-red', sp: 'badge-amber' };

    var mapaHtml = estado.questoes.map(function (it, i) {
      var cls = 'simq-dot';
      if (i === estado.idx) cls += ' atual';
      if (it.resultado === 'ok') cls += ' ok';
      else if (it.resultado === 'rev') cls += ' rev';
      if (it.flag) cls += ' flag';
      if (it.revelouOficial) cls += ' res-aberta';
      var selo = it.avaliou ? '✦' : (it.flag ? '•' : '');
      var tip = 'Ir para questão ' + (i + 1) +
        (it.avaliou ? ' • Corrigida pelo Guru' : '') +
        (it.revelouOficial ? ' • Resolução oficial aberta' : '') +
        (it.flag ? ' • Marcada p/ revisar' : '');
      return '<button type="button" class="' + cls + '" data-simq-goto="' + i + '" title="' + esc(tip) + '">' + (i + 1) + (selo ? '<span class="simq-dot-selo">' + selo + '</span>' : '') + '</button>';
    }).join('');

    var podeForm = (estado.regra === 'livre' || estado.regra === 'formulas');
    var podeGuruDica = (estado.regra === 'livre');
    var travado = travaAtiva(q);

    var simbolosHtml = SIMBOLOS.map(function (sym) {
      return '<button type="button" class="simq-sym-btn" data-simq-sym="' + esc(sym) + '" title="Inserir ' + esc(sym) + '">' + esc(sym) + '</button>';
    }).join('');

    var chk = (q.avaliou || q.revelouOficial) ? checarRespostaNumerica(q) : null;
    var chkBadgeHtml = '';
    if (chk && chk.bateu === true) {
      chkBadgeHtml = '<span class="simq-check-badge ok">✓ Valor numérico bateu (±2,5%)</span>';
    } else if (chk && chk.bateu === false) {
      chkBadgeHtml = q.revelouOficial
        ? '<span class="simq-check-badge err">✗ Esperado ~' + fmtNumBr(chk.alvo) + '</span>'
        : '<span class="simq-check-badge err">✗ Valor numérico ainda não bateu</span>';
    }

    // Bloco da avaliação do Guru (aparece logo após clicar em Revelar & Comparar)
    var guruHtml = '';
    if (q.avaliando) {
      guruHtml =
        '<div class="simq-guru-eval-box">' +
          '<div class="simq-guru-eval-titulo">✨ Guru analisando sua tentativa...</div>' +
          '<div class="text-sec" style="font-size:0.85rem;">Conferindo seu raciocínio' + (q.respFinal ? ' e sua resposta final' : '') + ' com o gabarito oficial (sem entregar a solução pronta).</div>' +
        '</div>';
    } else if (q.avaliou) {
      var vMap = {
        ok: { cls: 'ok', txt: '✓ Raciocínio correto' },
        parcial: { cls: 'parcial', txt: '◑ Parcialmente correto' },
        err: { cls: 'err', txt: '✗ Precisa corrigir' }
      };
      var vInfo = vMap[q.veredicto] || vMap.parcial;
      guruHtml =
        '<div class="simq-guru-eval-box ' + vInfo.cls + '">' +
          '<div class="simq-guru-eval-header">' +
            '<span class="simq-veredicto-pill ' + vInfo.cls + '">' + vInfo.txt + '</span>' +
            '<span class="text-sec" style="font-size:0.74rem;font-weight:700;">Tentativa ' + (q.tentativas || 1) + '</span>' +
            chkBadgeHtml +
          '</div>' +
          '<div class="simq-guru-eval-body">' + formatarGuruHtml(q.avaliacaoGuru) + '</div>' +
          '<div class="btn-row" style="margin-top:0.7rem;flex-wrap:wrap;">' +
            (q.veredicto !== 'ok' ? '<button type="button" class="btn btn-primary btn-sm" id="btn-simq-tentar-novamente">↻ Ajustar raciocínio e reenviar</button>' : '') +
            (!q.revelouOficial ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-ver-oficial">Ver resolução oficial</button>' : '') +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-copiar-prompt" title="Copiar enunciado + sua tentativa + gabarito">Copiar prompt</button>' +
          '</div>' +
        '</div>';
    }

    // Bloco da resolução oficial (só aparece se clicar "Ver resolução oficial" ou "Travado / ver mesmo assim")
    var oficialHtml = '';
    if (q.revelouOficial) {
      var tentativaTxt = q.raciocinio
        ? '<div class="simq-comp-txt">' + esc(q.raciocinio).replace(/\n/g, '<br>') + '</div>'
        : '<div class="text-sec" style="font-size:0.84rem;font-style:italic;">(Nenhum raciocínio escrito)</div>';
      var respLinha = q.respFinal
        ? '<div class="simq-comp-resp"><strong>Resposta final:</strong> <span class="mono">' + esc(q.respFinal) + '</span></div>'
        : '';

      var corpoResHtml = '';
      if (q.carregandoRes) {
        corpoResHtml = '<div class="simq-res-loading">✨ Elaborando resolução completa e comentada (5 etapas) com base no gabarito oficial...</div>';
      } else if (q.resolucaoCompleta) {
        corpoResHtml =
          '<div class="simq-res-completa">' + formatarGuruHtml(q.resolucaoCompleta) + '</div>' +
          '<div class="btn-row" style="margin-top:0.6rem;flex-wrap:wrap;">' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-regen-res">↻ ' + (q.resOffline ? 'Tentar gerar novamente' : 'Reescrever mais detalhada') + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-copiar-res-prompt">Copiar prompt da resolução</button>' +
          '</div>';
      } else if (q.res) {
        corpoResHtml = '<div class="simq-comp-res">' + fmtMD(q.res) + '</div>';
      }

      oficialHtml =
        '<div class="simq-comp-grid">' +
          '<div class="simq-comp-col minha">' +
            '<div class="simq-comp-titulo"><span>Sua tentativa</span>' + chkBadgeHtml + '</div>' +
            tentativaTxt +
            respLinha +
          '</div>' +
          '<div class="simq-comp-col oficial">' +
            '<div class="simq-comp-titulo"><span>Resolução oficial completa</span><span class="badge badge-green">Gabarito verificado</span></div>' +
            '<div class="simq-comp-gab">' + fmtMD(q.gab || '') + '</div>' +
            corpoResHtml +
          '</div>' +
        '</div>';
    }

    var rotuloBtnPrincipal = q.avaliando
      ? 'Avaliando...'
      : (q.avaliou ? '↻ Reavaliar com o Guru' : 'Revelar &amp; Comparar');

    box.innerHTML =
      '<div class="simq-header-bar">' +
        '<div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">' +
          '<strong>Questão ' + (estado.idx + 1) + ' / ' + total + '</strong>' +
          '<span class="badge badge-primary">' + esc(q.modulo) + '</span>' +
          '<span class="badge ' + (clsNivel[q.nivel] || 'badge-primary') + '">' + (rotNivel[q.nivel] || q.nivel) + '</span>' +
          '<span class="text-sec" style="font-size:0.78rem;">⏱ <span id="simq-q-tempo" class="mono">' + fmtTempo(q.tempoSeg) + '</span> nesta questão</span>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:0.45rem;flex-wrap:wrap;">' +
          '<span class="simq-timer" id="simq-timer-val">' + fmtTempo(estado.segTotalLimite > 0 ? estado.segRestantes : estado.segDecorridos) + '</span>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-pausar">' + (estado.pausado ? '▶ Retomar' : '⏸ Pausar') + '</button>' +
          (podeForm ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-form">Fórmulas</button>' : '') +
          '<button type="button" class="btn btn-amber btn-sm" id="btn-simq-finalizar">Finalizar</button>' +
        '</div>' +
      '</div>' +

      '<div class="simq-progress-track"><div class="simq-progress-fill" style="width:' + pct + '%;"></div></div>' +
      '<div class="simq-mapa">' + mapaHtml + '</div>' +

      (estado.pausado
        ? '<div class="simq-pausa-overlay"><strong>Simulado pausado</strong><p class="text-sec">O cronômetro está parado. Clique em <em>Retomar</em> (ou pressione <kbd>P</kbd>) para continuar.</p><button type="button" class="btn btn-primary" id="btn-simq-retomar-ov">▶ Retomar Simulado</button></div>'
        : (
          '<div class="simq-card-enun">' + fmtMD(q.q) + (q.diagrama ? '<div class="ex-diagrama" style="margin-top:0.65rem;">' + q.diagrama + '</div>' : '') + '</div>' +
          (Array.isArray(q.alternativas) && q.alternativas.length === 4 && typeof q.correta === 'number'
            ? (
              '<div class="simq-mc-box" style="display:grid;gap:0.45rem;margin:0.75rem 0;">' +
                '<div class="text-sec" style="font-size:0.78rem;font-weight:700;">Questão objetiva — clique na alternativa correta para correção instantânea:</div>' +
                q.alternativas.map(function (alt, ai) {
                  var L = ['A', 'B', 'C', 'D'][ai];
                  var estilo = 'justify-content:flex-start;text-align:left;white-space:normal;line-height:1.38;padding:0.62rem 0.85rem;';
                  if (q.escolha !== null) {
                    if (ai === q.correta) estilo += 'border-color:var(--green,#15803D);background:rgba(21,128,61,0.13);';
                    else if (ai === q.escolha) estilo += 'border-color:var(--red,#B91C1C);background:rgba(185,28,28,0.13);';
                  }
                  return '<button type="button" class="btn btn-outline btn-sm simq-mc-btn" data-simq-mc="' + ai + '" style="' + estilo + '">' +
                    '<strong style="min-width:1.4rem;color:var(--primary);">' + L + ')</strong><span>' + fmtMD(alt) + '</span></button>';
                }).join('') +
              '</div>'
            )
            : ''
          ) +

          '<div class="simq-resposta-box">' +
            '<div class="simq-resp-header">' +
              '<label for="simq-raciocinio-txt"><strong>✎ Seu raciocínio</strong> <span class="text-sec" style="font-weight:500;">(em português mesmo — ajuda a fixar e o Guru avalia!)</span></label>' +
            '</div>' +
            '<div class="simq-simbolos" aria-label="Paleta rápida de símbolos">' + simbolosHtml + '</div>' +
            '<textarea id="simq-raciocinio-txt" rows="3" placeholder="Ex.: Como não há atrito, aplico F_R = m·a ao conjunto para achar a aceleração e depois isolo o bloco menor...">' + esc(q.raciocinio || '') + '</textarea>' +
            '<div class="simq-resp-final-row">' +
              '<label for="simq-resp-txt"><strong>Resposta final:</strong></label>' +
              '<input id="simq-resp-txt" type="text" placeholder="Ex.: 20 N, 0,5 m/s² (opcional)" value="' + esc(q.respFinal || '') + '" />' +
              (extrairValorUnico(q.gab) ? '<span class="badge badge-primary" title="Esta questão permite checagem numérica automática">Auto-checagem ±2,5%</span>' : '') +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="margin-top:0.85rem;align-items:center;">' +
            '<button type="button" class="btn btn-primary" id="btn-simq-revelar"' + ((travado || q.avaliando) ? ' disabled' : '') + '>' + rotuloBtnPrincipal + '</button>' +
            ((travado && !q.avaliou) ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-pular">Travado / ver resolução</button>' : '') +
            (!q.avaliou && !q.revelouOficial && temTentativa(q) && !q.avaliando ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-ver-oficial-direto">Ir direto p/ resolução oficial</button>' : '') +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-flag">' + (q.flag ? '⚑ Marcada p/ revisar' : '⚐ Marcar p/ revisar (R)') + '</button>' +
            (podeGuruDica && !q.avaliou && !q.revelouOficial ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-guru">✨ Dica rápida</button>' : '') +
          '</div>' +
          '<div id="simq-trava-msg" class="text-sec" style="font-size:0.78rem;margin-top:0.35rem;display:' + ((travado && !q.avaliou) ? 'block' : 'none') + ';">Escreva pelo menos 1 linha de raciocínio ou sua resposta final para receber a correção do Guru.</div>' +

          guruHtml +
          oficialHtml +

          '<div id="simq-nota-row" class="btn-row" style="display:' + ((q.avaliou || q.revelouOficial) ? 'flex' : 'none') + ';margin-top:0.9rem;align-items:center;">' +
            '<span class="text-sec" style="font-size:0.82rem;font-weight:700;">Seu registro final:</span>' +
            '<button type="button" class="btn ' + (q.resultado === 'ok' ? 'btn-primary' : 'btn-outline') + ' btn-sm" id="btn-simq-ok">✓ Acertei</button>' +
            '<button type="button" class="btn ' + (q.resultado === 'rev' ? 'btn-amber' : 'btn-outline') + ' btn-sm" id="btn-simq-rev">↺ Preciso revisar</button>' +
          '</div>'
        )
      ) +

      '<div class="simq-nav-rodape">' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-prev"' + (estado.idx === 0 ? ' disabled' : '') + '>← Anterior</button>' +
        '<span class="text-sec" style="font-size:0.8rem;">' + respondidas + ' de ' + total + ' avaliadas</span>' +
        '<button type="button" class="btn btn-primary btn-sm" id="btn-simq-next">' + (estado.idx === total - 1 ? 'Ver Diagnóstico →' : 'Próxima →') + '</button>' +
      '</div>';

    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(box);

    box.querySelectorAll('[data-simq-goto]').forEach(function (b) {
      b.addEventListener('click', function () {
        estado.idx = parseInt(b.getAttribute('data-simq-goto'), 10) || 0;
        renderQuestao();
      });
    });

    var bPause = document.getElementById('btn-simq-pausar');
    if (bPause) bPause.addEventListener('click', function () { estado.pausado = !estado.pausado; renderQuestao(); });
    var bRet = document.getElementById('btn-simq-retomar-ov');
    if (bRet) bRet.addEventListener('click', function () { estado.pausado = false; renderQuestao(); });
    var bForm = document.getElementById('btn-simq-form');
    if (bForm) bForm.addEventListener('click', abrirModalFormulas);
    var bFin = document.getElementById('btn-simq-finalizar');
    if (bFin) bFin.addEventListener('click', function () { finalizar(false); });
    var bPrev = document.getElementById('btn-simq-prev');
    if (bPrev) bPrev.addEventListener('click', function () { if (estado.idx > 0) { estado.idx--; renderQuestao(); } });
    var bNext = document.getElementById('btn-simq-next');
    if (bNext) bNext.addEventListener('click', function () {
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else finalizar(false);
    });

    if (estado.pausado) return;

    var txtR = document.getElementById('simq-raciocinio-txt');
    if (txtR) {
      txtR.addEventListener('focus', function () { estado.ultimoCampoId = 'simq-raciocinio-txt'; });
      txtR.addEventListener('input', function () { q.raciocinio = txtR.value; atualizarEstadoTravaUI(); agendarSalvarSessao(); });
    }
    var inpResp = document.getElementById('simq-resp-txt');
    if (inpResp) {
      inpResp.addEventListener('focus', function () { estado.ultimoCampoId = 'simq-resp-txt'; });
      inpResp.addEventListener('input', function () { q.respFinal = inpResp.value; atualizarEstadoTravaUI(); agendarSalvarSessao(); });
      inpResp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && !q.avaliando && !travaAtiva(q)) {
          ev.preventDefault();
          avaliarEComparar(q);
        }
      });
    }

    box.querySelectorAll('[data-simq-sym]').forEach(function (sb) {
      sb.addEventListener('click', function () { inserirSimbolo(sb.getAttribute('data-simq-sym')); });
    });

    box.querySelectorAll('[data-simq-mc]').forEach(function (mb) {
      mb.addEventListener('click', function () {
        var ai = parseInt(mb.getAttribute('data-simq-mc'), 10);
        var letras = ['A', 'B', 'C', 'D'];
        q.escolha = ai;
        q.respFinal = letras[ai] + ') ' + String(q.alternativas[ai] || '').replace(/<[^>]+>/g, '');
        q.avaliou = true;
        q.tentativas = (q.tentativas || 0) + 1;
        q.revelouOficial = true;
        if (ai === q.correta) {
          q.veredicto = 'ok';
          q.resultado = 'ok';
          q.avaliacaoGuru = '**Acertou!** Alternativa **' + letras[q.correta] + '** — ' + (q.res || 'Confira o gabarito verificado abaixo.');
        } else {
          q.veredicto = 'err';
          q.resultado = 'rev';
          q.avaliacaoGuru = '**Você marcou ' + letras[ai] + '**, mas a correta é **' + letras[q.correta] + '**. Revise a resolução oficial abaixo!';
        }
        agendarSalvarSessao();
        renderQuestao();
      });
    });

    var bFlag = document.getElementById('btn-simq-flag');
    if (bFlag) bFlag.addEventListener('click', function () { q.flag = !q.flag; renderQuestao(); });

    var bRev = document.getElementById('btn-simq-revelar');
    if (bRev) bRev.addEventListener('click', function () { avaliarEComparar(q); });

    var bPular = document.getElementById('btn-simq-pular');
    if (bPular) bPular.addEventListener('click', function () {
      q.pulou = true;
      if (!q.resultado) q.resultado = 'rev';
      abrirResolucaoOficial(q, false);
    });

    var bDir = document.getElementById('btn-simq-ver-oficial-direto');
    if (bDir) bDir.addEventListener('click', function () {
      var chkD = checarRespostaNumerica(q);
      if (chkD && !q.resultado) q.resultado = chkD.bateu === true ? 'ok' : (chkD.bateu === false ? 'rev' : '');
      abrirResolucaoOficial(q, false);
    });

    var bVerOf = document.getElementById('btn-simq-ver-oficial');
    if (bVerOf) bVerOf.addEventListener('click', function () {
      abrirResolucaoOficial(q, false);
    });

    var bRegen = document.getElementById('btn-simq-regen-res');
    if (bRegen) bRegen.addEventListener('click', function () {
      abrirResolucaoOficial(q, true);
    });

    var bCopRes = document.getElementById('btn-simq-copiar-res-prompt');
    if (bCopRes) bCopRes.addEventListener('click', function () {
      if (window.CFIS && window.CFIS.copiarTexto) {
        window.CFIS.copiarTexto(montarPromptResolucaoCompleta(q), 'Prompt da resolução copiado!');
      }
    });

    var bTentar = document.getElementById('btn-simq-tentar-novamente');
    if (bTentar) bTentar.addEventListener('click', function () {
      var campo = document.getElementById('simq-raciocinio-txt');
      if (campo) {
        campo.scrollIntoView({ behavior: 'smooth', block: 'center' });
        setTimeout(function () { campo.focus(); }, 180);
      }
    });

    var bGuru = document.getElementById('btn-simq-guru');
    if (bGuru) bGuru.addEventListener('click', function () {
      if (window.CFIS_GURU && window.CFIS_GURU.perguntarSobre) {
        var extra = q.raciocinio ? ('\n\nO que já tentei: ' + q.raciocinio) : '';
        window.CFIS_GURU.perguntarSobre(limparHtml(q.q) + extra);
      }
    });

    var bCopPrompt = document.getElementById('btn-simq-copiar-prompt');
    if (bCopPrompt) bCopPrompt.addEventListener('click', function () {
      if (window.CFIS && window.CFIS.copiarTexto) {
        window.CFIS.copiarTexto(montarPromptAvaliacao(q, true), 'Prompt de correção copiado!');
      }
    });

    var bOk = document.getElementById('btn-simq-ok');
    if (bOk) bOk.addEventListener('click', function () {
      q.resultado = 'ok';
      registrarResultadoErroAcumulado(q);
      salvarSessaoAgora();
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    var bErr = document.getElementById('btn-simq-rev');
    if (bErr) bErr.addEventListener('click', function () {
      q.resultado = 'rev';
      registrarResultadoErroAcumulado(q);
      salvarSessaoAgora();
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    atualizarTimerUI();
  }

  /* =======================================================================
     DIAGNÓSTICO FINAL & CADERNO DE REVISÃO IMPRIMÍVEL
     ======================================================================= */
  function finalizar(porTempo) {
    pararTimer();
    document.getElementById('simq-setup').style.display = 'none';
    document.getElementById('simq-run').style.display = 'none';
    var res = document.getElementById('simq-resumo');
    res.style.display = 'block';

    var total = estado.questoes.length;
    var acertos = estado.questoes.filter(function (q) { return q.resultado === 'ok'; }).length;
    var pct = total ? Math.round((acertos / total) * 100) : 0;
    var tMed = total ? Math.round(estado.segDecorridos / total) : 0;
    var semSolucao = estado.questoes.filter(function (q) { return q.resultado === 'ok' && !q.revelouOficial; }).length;
    var abriuOficial = estado.questoes.filter(function (q) { return q.revelouOficial; }).length;

    var porMod = {};
    var porNivel = {
      basico: { ok: 0, tot: 0, lbl: 'Básico' },
      intermediario: { ok: 0, tot: 0, lbl: 'Intermediário' },
      desafiador: { ok: 0, tot: 0, lbl: 'Desafiador' },
      sp: { ok: 0, tot: 0, lbl: 'Sit. Problema' }
    };
    estado.questoes.forEach(function (q) {
      if (!porMod[q.modulo]) porMod[q.modulo] = { ok: 0, rev: 0, tot: 0, tempo: 0 };
      porMod[q.modulo].tot++;
      porMod[q.modulo].tempo += (q.tempoSeg || 0);
      if (q.resultado === 'ok') porMod[q.modulo].ok++;
      if (q.resultado === 'rev') porMod[q.modulo].rev++;
      if (porNivel[q.nivel]) {
        porNivel[q.nivel].tot++;
        if (q.resultado === 'ok') porNivel[q.nivel].ok++;
      }
    });

    salvarHist({
      data: new Date().toLocaleDateString('pt-BR') + ' ' + new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }),
      modo: estado.nomeSessao,
      mods: estado.modsAtivos.map(function (m) { return m.toUpperCase(); }),
      acertos: acertos,
      total: total,
      pct: pct,
      tempo: estado.segDecorridos,
      semSolucao: semSolucao
    });
    estado.questoes.forEach(registrarResultadoErroAcumulado);
    limparSessaoSalva();

    var cardsMod = Object.keys(porMod).sort().map(function (m) {
      var st = porMod[m];
      var p = st.tot ? Math.round((st.ok / st.tot) * 100) : 0;
      var cls = p >= 75 ? 'badge-green' : (p >= 50 ? 'badge-amber' : 'badge-red');
      return (
        '<div class="simq-stat-box">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><strong>' + esc(m) + '</strong><span class="badge ' + cls + '">' + p + '%</span></div>' +
          '<div class="mod-progresso-barra" style="margin:0.45rem 0;"><span class="mod-progresso-fill" style="width:' + p + '%;background:' + (p >= 75 ? 'var(--green)' : (p >= 50 ? '#D97706' : '#DC2626')) + ';"></span></div>' +
          '<div class="text-sec" style="font-size:0.78rem;margin-bottom:0.45rem;">' + st.ok + '/' + st.tot + ' acertos • ⏱ ' + fmtTempo(st.tempo) + '</div>' +
          (p < 75 ? '<a class="btn btn-outline btn-sm" href="saiba-mais.html?mod=' + esc(m.toLowerCase()) + '">Revisar no Saiba Mais →</a>' : '') +
        '</div>'
      );
    }).join('');

    var niveisHtml = Object.keys(porNivel).filter(function (k) { return porNivel[k].tot > 0; }).map(function (k) {
      var nv = porNivel[k];
      var p = Math.round((nv.ok / nv.tot) * 100);
      return '<div class="simq-nivel-pill"><strong>' + nv.lbl + ':</strong> ' + nv.ok + '/' + nv.tot + ' (' + p + '%)</div>';
    }).join('');

    var erradas = estado.questoes.filter(function (q) { return q.resultado !== 'ok'; });
    var printRevHtml = erradas.length ? (
      '<div class="simq-print-rev">' +
        '<h3>Caderno de Revisão (' + erradas.length + ' itens)</h3>' +
        erradas.map(function (q, i) {
          var blocoTent = (q.raciocinio || q.respFinal)
            ? '<div style="margin:0.35rem 0;padding:0.4rem 0.6rem;border-left:3px solid #64748B;background:#F8FAFC;font-size:0.86rem;">' +
                '<strong>Sua tentativa:</strong> ' + (q.raciocinio ? esc(q.raciocinio).replace(/\n/g, '<br>') : '') +
                (q.respFinal ? ('<br><em>Resposta final:</em> ' + esc(q.respFinal)) : '') +
              '</div>'
            : '';
          var blocoGuru = q.avaliacaoGuru
            ? '<div style="margin:0.35rem 0;padding:0.4rem 0.6rem;border-left:3px solid #D97706;background:#FFFBEB;font-size:0.84rem;">' +
                '<strong>Correção do Guru:</strong><br>' + formatarGuruHtml(q.avaliacaoGuru) +
              '</div>'
            : '';
          return '<div class="lst-item"><div class="lst-item-topo"><strong>' + (i + 1) + '.</strong> <span class="badge badge-primary">' + esc(q.modulo) + '</span>' +
            '</div><div class="lst-item-enun">' + fmtMD(q.q) + '</div>' +
            blocoTent +
            '<div class="lst-gab-box"><strong>Gabarito:</strong> ' + fmtMD(q.gab || '') +
              (q.resolucaoCompleta ? '<br>' + formatarGuruHtml(q.resolucaoCompleta) : (q.res ? '<br>' + fmtMD(q.res) : '')) +
            '</div>' +
            blocoGuru + '</div>';
        }).join('') +
      '</div>'
    ) : '';

    res.innerHTML =
      '<div class="form-no-print">' +
        '<span class="kicker">' + (porTempo ? 'Tempo Esgotado • ' : '') + 'Diagnóstico • ' + esc(estado.nomeSessao) + '</span>' +
        '<h2 class="tela-titulo" style="font-size:1.75rem;">' + pct + '% de domínio (' + acertos + '/' + total + ' acertos)</h2>' +
        '<div class="simq-kpis">' +
          '<div class="simq-kpi"><span class="simq-kpi-val">' + fmtTempo(estado.segDecorridos) + '</span><span>Tempo total</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val">' + fmtTempo(tMed) + '</span><span>Média / questão</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val" style="color:var(--green-hover);">' + semSolucao + '</span><span>Resolvidas sem ver solução</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val">' + abriuOficial + '</span><span>Resoluções abertas</span></div>' +
        '</div>' +
        '<div style="display:flex;gap:0.5rem;flex-wrap:wrap;margin:0.85rem 0;">' + niveisHtml + '</div>' +
        '<div class="simq-res-grid">' + cardsMod + '</div>' +
        '<div class="btn-row" style="margin-top:1.1rem;flex-wrap:wrap;">' +
          (erradas.length ? '<button type="button" class="btn btn-amber" id="btn-simq-refazer">↻ Refazer ' + erradas.length + ' p/ revisar</button>' : '') +
          (erradas.length ? '<button type="button" class="btn btn-outline" id="btn-simq-imprimir-rev">Imprimir Caderno de Revisão</button>' : '') +
          '<button type="button" class="btn btn-primary" id="btn-simq-novo">Novo Simulado</button>' +
          '<a class="btn btn-outline" href="formulas.html">Folha de Fórmulas</a>' +
        '</div>' +
      '</div>' +
      printRevHtml;

    if (window.CFIS && window.CFIS.renderizarMath) window.CFIS.renderizarMath(res);

    var bRef = document.getElementById('btn-simq-refazer');
    if (bRef) bRef.addEventListener('click', function () {
      estado.questoes = erradas.map(novoItemQuestao);
      estado.idx = 0;
      estado.nomeSessao = 'Revisão Focada';
      estado.segDecorridos = 0;
      estado.segTotalLimite = estado.questoes.length * 120;
      estado.segRestantes = estado.segTotalLimite;
      estado.pausado = false;
      res.style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      salvarSessaoAgora();
      renderQuestao();
      iniciarTimer();
    });

    var bImp = document.getElementById('btn-simq-imprimir-rev');
    if (bImp) bImp.addEventListener('click', function () { window.print(); });

    document.getElementById('btn-simq-novo').addEventListener('click', function () {
      res.style.display = 'none';
      document.getElementById('simq-setup').style.display = 'block';
      renderBannersSetup();
      renderHistorico();
    });
  }

  function aplicarPreset(key) {
    var p = PRESETS[key] || PRESETS.aquecimento;
    estado.preset = key;
    document.querySelectorAll('[data-simq-preset]').forEach(function (b) {
      b.classList.toggle('ativo', b.getAttribute('data-simq-preset') === key);
    });
    document.getElementById('simq-n-bas').value = p.bas;
    document.getElementById('simq-n-int').value = p.int;
    document.getElementById('simq-n-des').value = p.des;
    document.getElementById('simq-min').value = p.min;
    document.getElementById('simq-regra').value = p.regra;
    document.getElementById('simq-progressivo').checked = p.prog;
    document.getElementById('simq-incluir-sp').checked = p.sp;
  }

  function iniciar() {
    var chks = Array.from(document.querySelectorAll('[data-simq-mod]:checked'));
    if (!chks.length) {
      if (window.CFIS) window.CFIS.mostrarAviso('Selecione pelo menos 1 módulo.');
      return;
    }
    var nBas = Math.max(0, parseInt(document.getElementById('simq-n-bas').value, 10) || 0);
    var nInt = Math.max(0, parseInt(document.getElementById('simq-n-int').value, 10) || 0);
    var nDes = Math.max(0, parseInt(document.getElementById('simq-n-des').value, 10) || 0);
    var minLim = Math.max(0, parseInt(document.getElementById('simq-min').value, 10) || 0);
    var regra = document.getElementById('simq-regra').value;
    var prog = document.getElementById('simq-progressivo').checked;
    var incSp = document.getElementById('simq-incluir-sp').checked;
    var mods = chks.map(function (c) { return c.getAttribute('data-simq-mod'); });

    Promise.all(mods.map(carregarBanco)).then(function (bancos) {
      var pBas = [], pInt = [], pDes = [], pSp = [];
      bancos.forEach(function (D, i) {
        if (!D) return;
        var cod = mods[i].toUpperCase();
        (D.banco || []).forEach(function (b) {
          var item = novoItemQuestao({ id: cod + ':' + (b.id || String(b.q || '').slice(0, 36)), modulo: cod, nivel: b.nivel, q: b.q, gab: b.gab, res: b.res, diagrama: b.diagrama || '', alternativas: b.alternativas || null, correta: (typeof b.correta === 'number') ? b.correta : null });
          if (b.nivel === 'basico') pBas.push(item);
          else if (b.nivel === 'intermediario') pInt.push(item);
          else pDes.push(item);
        });
        if (incSp && Array.isArray(D.situacoesProblema)) {
          D.situacoesProblema.forEach(function (sp) {
            pSp.push(novoItemQuestao({
              id: cod + ':' + (sp.id || sp.titulo),
              modulo: cod, nivel: 'sp', q: '<strong>' + esc(sp.titulo) + ':</strong> ' + sp.texto,
              diagrama: sp.diagrama || '',
              gab: sp.tag || 'Parecer técnico', res: sp.parecer || ''
            }));
          });
        }
      });

      var sel = [].concat(
        shuffle(pBas).slice(0, nBas),
        shuffle(pInt).slice(0, nInt),
        shuffle(pDes).slice(0, nDes)
      );
      if (incSp && pSp.length) sel.push(shuffle(pSp)[0]);
      if (!sel.length) {
        if (window.CFIS) window.CFIS.mostrarAviso('Nenhuma questão encontrada para essa configuração.');
        return;
      }

      if (!prog) sel = shuffle(sel);
      estado.questoes = sel;
      estado.idx = 0;
      estado.regra = regra;
      estado.modsAtivos = mods;
      estado.nomeSessao = (PRESETS[estado.preset] && PRESETS[estado.preset].nome) || 'Simulado';
      estado.pausado = false;
      estado.segDecorridos = 0;
      estado.segTotalLimite = minLim * 60;
      estado.segRestantes = estado.segTotalLimite;

      document.getElementById('simq-setup').style.display = 'none';
      document.getElementById('simq-resumo').style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      salvarSessaoAgora();
      try { window.scrollTo({ top: 0, behavior: 'auto' }); } catch (e) {}
      renderQuestao();
      iniciarTimer();
    });
  }

  function montarModulos() {
    var wrap = document.getElementById('simq-mods-wrap');
    var est = window.CFIS_ESTRUTURA;
    var soLib = document.getElementById('simq-so-liberados').checked;
    if (!wrap || !est) return;
    var chips = [];
    (est.unidades || []).forEach(function (u) {
      if (u.visivel === false) return;
      if (soLib && window.CFIS && !window.CFIS.unidadeEstaLiberada(u)) return;
      (u.modulos || []).forEach(function (m) {
        if (m.visivel === false) return;
        if (soLib && window.CFIS && !window.CFIS.moduloEstaLiberado(m, u)) return;
        var cod = String(m.id || m.codigo || '').toLowerCase();
        chips.push('<label class="form-check-chip"><input type="checkbox" data-simq-mod="' + esc(cod) + '" checked /> <strong>' + esc(m.codigo) + '</strong></label>');
      });
    });
    wrap.innerHTML =
      '<div style="font-size:0.78rem;font-weight:700;color:var(--text-sec);margin-bottom:0.35rem;">Módulos incluídos:</div>' +
      '<div style="display:flex;flex-wrap:wrap;gap:0.4rem;">' + (chips.join('') || '<span class="text-sec" style="font-size:0.82rem;">Nenhum módulo liberado.</span>') + '</div>';
  }

  document.addEventListener('DOMContentLoaded', function () {
    montarModulos();
    aplicarPreset('aquecimento');
    renderBannersSetup();

    document.querySelectorAll('[data-simq-preset]').forEach(function (btn) {
      btn.addEventListener('click', function () { aplicarPreset(btn.getAttribute('data-simq-preset')); });
    });

    document.getElementById('simq-so-liberados').addEventListener('change', montarModulos);
    document.getElementById('btn-simq-iniciar').addEventListener('click', iniciar);
    document.getElementById('btn-simq-todos').addEventListener('click', function () {
      var all = Array.from(document.querySelectorAll('[data-simq-mod]'));
      var todosMarc = all.every(function (c) { return c.checked; });
      all.forEach(function (c) { c.checked = !todosMarc; });
    });
    document.getElementById('btn-simq-ver-hist').addEventListener('click', function () {
      var c = document.getElementById('simq-hist-card');
      var vis = c.style.display === 'none';
      c.style.display = vis ? 'block' : 'none';
      if (vis) renderHistorico();
    });
    var mForm = document.getElementById('simq-modal-form');
    if (mForm) {
      mForm.addEventListener('click', function (ev) { if (ev.target === mForm) fecharModalFormulas(); });
      document.getElementById('btn-simq-fechar-form').addEventListener('click', fecharModalFormulas);
    }

    document.addEventListener('keydown', function (ev) {
      var run = document.getElementById('simq-run');
      if (!run || run.style.display === 'none') return;
      var tag = (ev.target && ev.target.tagName) || '';
      if (tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT') return;
      if (ev.key === 'Escape') { fecharModalFormulas(); return; }
      if (ev.key === 'p' || ev.key === 'P') { estado.pausado = !estado.pausado; renderQuestao(); return; }
      if (estado.pausado) return;
      var q = estado.questoes[estado.idx];
      if (!q) return;
      if (ev.key === 'ArrowRight' && estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else if (ev.key === 'ArrowLeft' && estado.idx > 0) { estado.idx--; renderQuestao(); }
      else if (ev.key === 'r' || ev.key === 'R') { q.flag = !q.flag; renderQuestao(); }
      else if (ev.key === ' ') {
        ev.preventDefault();
        if (!q.avaliando && !travaAtiva(q)) avaliarEComparar(q);
      }
    });
  });
})();
