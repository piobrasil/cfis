/* =========================================================================
   CFIS — Estação de Simulado Cronometrado & Diagnóstico Metacognitivo
   • Raciocínio guiado sempre visível + Paleta de símbolos (1 clique)
   • Comparação lado a lado + Avaliação do raciocínio pelo Guru IA
   • Verificador numérico rápido (±2%) para gabaritos de valor único
   Compatível com CFIS (M0–M9) e CFIS2 (M0–M11) • 100% Offline
   ========================================================================= */
(function () {
  'use strict';

  var NS = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.sigla || '').toLowerCase().indexOf('ii') >= 0) ? 'cfis2' : 'cfis';
  var CHAVE_HIST = NS + '_simulado_hist_v1';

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
    // Remove separador de milhar com espaço ou \, (ex: "6 000" -> "6000")
    t = t.replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
    t = t.replace(/(\d)\s+(\d{3})(?!\d)/g, '$1$2');
    return t;
  }

  function extrairValorUnico(gab) {
    var raw = String(gab || '').trim();
    if (!raw) return null;
    // Rejeita respostas múltiplas, dimensionais, algébricas ou qualitativas
    if (/[;]|\be\b|\bou\b|\\propto|\\implies|\\equiv|\\pm|±|\[[A-Z]|^[A-Za-zÀ-ú\s]+[(\[]|\binsegur|\bsegur|\bsim\b|\bnão\b|\bnao\b|\bmanter|\bmantém|\bconstante|\bmesma|\bambos|\bcorpos|\binércia|\binercia|\badimensional|\binclinação|\bforça|\benergia|\bpotência|\bwatt|\bpascal|\bjoule|\bnewton|\bvelocidade|\baceleração|\btempo|\bmassa|\bpeso|\bnulo|\bzero\b/i.test(raw)) {
      return null;
    }
    // Rejeita equações dimensionais como $L\,T^{-1}$, $M\,L^2\,T^{-2}$, $L^3$, $T^{-1}$
    var semTextRaw = raw.replace(/\\text\{[^}]*\}/g, ' ').replace(/\\mathrm\{[^}]*\}/g, ' ');
    if (/(?:^|[\s$,;])(?:M|L|T)\s*\^/.test(semTextRaw) || /(?:^|[\s$,;])[MLT](?:\\[,;!]|~|\s)+[MLT](?:[\s$,;^]|$)/.test(semTextRaw)) {
      return null;
    }
    // Rejeita qualquer expoente em letra que não seja unidade (ex.: x^2, t^3, v^2, R^{-1})
    var s = raw;
    s = s.replace(/\$/g, '');
    s = s.replace(/\\mathbf\{([^}]*)\}/g, '$1');
    s = s.replace(/\\textbf\{([^}]*)\}/g, '$1');
    s = s.replace(/\\text\{([^}]*)\}/g, ' $1 ');
    s = s.replace(/\\mathrm\{([^}]*)\}/g, ' $1 ');
    s = s.replace(/\\[,;!]|~/g, ' ');
    s = s.replace(/\\approx/g, ' ');
    s = s.replace(/\\circ/g, '°');
    // Se tiver letra de variável atribuída (ex.: "a = 5", "T = 6000"), exige que seja só "VAR = NUM"
    var mAssign = s.match(/^\s*[A-Za-z_][A-Za-z0-9_\\{}]*\s*=\s*(.+)$/);
    if (mAssign) s = mAssign[1];
    // Se ainda sobrou '=', fração simbólica, constante simbólica ou função matemática, ignora
    if (/[=]|\\(?:frac|sqrt|sin|cos|tan|ln|log|pi|theta|omega|alpha|beta|gamma|mu|rho|Delta|infty|sum|int)/.test(s)) return null;
    // Remove expoentes de unidades conhecidas para não confundir com números
    s = s.replace(/(?:m|cm|mm|km|s|h|kg|g|N|J|W|Pa|Hz|rad|°C|K|L)\s*\^\s*\{?-?\d+\}?/g, ' ');
    s = s.replace(/[²³]/g, ' ');
    // Se ainda restar '^' que não seja potência de 10 (ex.: r^2, t^3), rejeita
    if (/(?!10\s*\^).{2}\^/.test(s) && !/\b10\s*\^/.test(s)) return null;
    // Rejeita expoentes simbólicos como 10^{n} ou letras coladas em ^
    if (/[A-Za-z]\s*\^/.test(s)) return null;
    s = normalizarNumTexto(s).trim();

    // Notação científica: 8 \times 10^4 ou 8 · 10^{-3}
    var mSci = s.match(/^([+-]?\d+(?:[.,]\d+)?)\s*(?:\\times|\\cdot|[x×*])\s*10\s*\^\s*\{?([+-]?\d+)\}?/);
    if (mSci) {
      var rest = s.slice(mSci[0].length);
      if (/\d/.test(rest)) return null;
      var base = parseFloat(mSci[1].replace(',', '.'));
      var exp = parseInt(mSci[2], 10);
      if (!isFinite(base) || !isFinite(exp)) return null;
      return { valor: base * Math.pow(10, exp), sci: true };
    }

    // Potência pura de 10: 10^4 ou 10^{-3} m
    var mPow = s.match(/^10\s*\^\s*\{?([+-]?\d+)\}?/);
    if (mPow) {
      var restPow = s.slice(mPow[0].length);
      if (/\d/.test(restPow)) return null;
      var expPow = parseInt(mPow[1], 10);
      if (!isFinite(expPow)) return null;
      return { valor: Math.pow(10, expPow), sci: true };
    }

    // Se ainda sobrou '^', não é um número simples
    if (/\^/.test(s)) return null;

    // Número simples seguido apenas de unidade/texto sem outros dígitos
    var matches = s.match(/[+-]?\d+(?:[.,]\d+)?/g);
    if (!matches || matches.length !== 1) return null;
    var numStr = matches[0];
    if (/^[+-]?\d{1,3}\.\d{3}$/.test(numStr)) numStr = numStr.replace('.', '');
    else numStr = numStr.replace(',', '.');
    var val = parseFloat(numStr);
    if (!isFinite(val)) return null;
    var semNum = s.replace(matches[0], '').trim();
    if (semNum.length > 18) return null;
    // Garante que não há variáveis matemáticas soltas no meio (ex.: "2t", "3x", "4v")
    if (/\b(?:[abcdfghkqrtvxyz])\b/i.test(semNum.replace(/\b(?:m|s|h|g|N|J|W|Pa|Hz|rad|cm|mm|km|kg|mg|kW|kJ|kN|kPa|MPa|cal|kcal|min|dias|anos|graus|atm|cmHg|mmHg)\b/gi, ''))) {
      return null;
    }
    return { valor: val, sci: false };
  }

  function extrairNumeroUsuario(txt) {
    var s = normalizarNumTexto(String(txt || '').trim());
    if (!s) return null;
    s = s.replace(/\u00b7/g, '·');
    // Remove expoentes de unidades (m/s2, m/s^2, m^2, etc.)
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
    var before = el.value.slice(0, start);
    var after = el.value.slice(end);
    el.value = before + simbolo + after;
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
    if (q.revelou || q.pulou) return false;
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
      bRev.disabled = travado;
      bRev.title = travado ? 'Escreva uma frase de raciocínio ou resposta final (ou clique em Pular)' : '';
    }
    if (bPular) bPular.style.display = travado ? 'inline-flex' : 'none';
    if (msg) msg.style.display = travado ? 'block' : 'none';
  }

  /* =======================================================================
     AVALIAÇÃO DO RACIOCÍNIO PELO GURU IA (inline + fallback offline)
     ======================================================================= */
  function montarPromptAvaliacao(q) {
    var enun = limparHtml(q.q);
    var rac = String(q.raciocinio || '').trim() || '(não informado)';
    var resp = String(q.respFinal || '').trim() || '(não informada)';
    var gab = limparHtml(q.gab);
    var res = limparHtml(q.res);
    return [
      'Você é um tutor rigoroso e acolhedor de Física para Engenharia. Avalie a tentativa dissertativa do estudante comparando com o gabarito oficial.',
      '',
      'ENUNCIADO: ' + enun,
      'RACIOCÍNIO DO ESTUDANTE: ' + rac,
      'RESPOSTA FINAL DO ESTUDANTE: ' + resp,
      'GABARITO OFICIAL: ' + gab,
      res ? ('RESOLUÇÃO DE REFERÊNCIA: ' + res) : '',
      '',
      'Responda de forma objetiva em português (máximo 130 palavras) usando exatamente estes 3 itens:',
      '**Nota sugerida:** X/10',
      '**O que você acertou:** (reconheça o que está correto no raciocínio, fórmula ou unidade)',
      '**O que ajustar:** (aponte o erro conceitual, algébrico, de sinal ou unidade no SI e dê o próximo passo certo)'
    ].filter(Boolean).join('\n');
  }

  function gerarAvaliacaoOffline(q) {
    var chk = checarRespostaNumerica(q);
    var rac = String(q.raciocinio || '').trim();
    var resp = String(q.respFinal || '').trim();
    var linhas = [];
    if (!rac && !resp) {
      linhas.push('**Modo Offline:** escreva seu raciocínio acima para gerar feedback ou copie o prompt pronto para colar no Gemini.');
      return linhas.join('\n');
    }
    var nota = 5;
    if (chk && chk.bateu === true) nota = 9;
    else if (chk && chk.bateu === false) nota = 4;
    else if (rac.length >= 25) nota = 6;
    linhas.push('**Avaliação local (offline):** estimativa preliminar **' + nota + '/10**');
    if (chk && chk.bateu === true) {
      linhas.push('• **Valor numérico:** bateu dentro da tolerância (±2,5%) com o gabarito.');
    } else if (chk && chk.bateu === false) {
      linhas.push('• **Valor numérico:** diferente do esperado (~' + fmtNumBr(chk.alvo) + '). Confira conversão para o SI, sinais e isolamento algébrico.');
    } else {
      linhas.push('• **Comparação:** compare seu texto lado a lado com a resolução oficial.');
    }
    if (rac.length < 15) {
      linhas.push('• **Dica:** explique também *qual lei física* e *quais dados* usou — isso ajuda muito na correção da prova.');
    }
    if (resp && !/[a-zA-Z°%]/.test(resp) && /[A-Za-zÀ-ú]/.test(String(q.gab || '').replace(/\\[a-z]+/g, ''))) {
      linhas.push('• **Unidade:** você não informou unidade na resposta final — lembre de sempre verificar o SI!');
    }
    linhas.push('*(Sem conexão com o proxy Gemini agora — use o botão abaixo para copiar o prompt completo e obter correção detalhada.)*');
    return linhas.join('\n');
  }

  function avaliarComGuru(q) {
    var box = document.getElementById('simq-guru-eval-box');
    if (!box) return;
    if (!temTentativa(q)) {
      if (window.CFIS) window.CFIS.mostrarAviso('Escreva seu raciocínio ou resposta final antes de pedir avaliação.');
      return;
    }

    var prompt = montarPromptAvaliacao(q);
    var url = (window.CFIS_CONFIG && String(window.CFIS_CONFIG.guruWebAppUrl || '').trim()) || '';

    box.style.display = 'block';
    box.innerHTML = '<div class="text-sec" style="font-size:0.84rem;">✨ Avaliando seu raciocínio com base no gabarito oficial...</div>';

    if (!url) {
      q.avaliacaoGuru = gerarAvaliacaoOffline(q);
      renderQuestao();
      return;
    }

    var ctx = {
      codigo: q.modulo,
      titulo: 'Simulado Cronometrado — ' + q.modulo,
      resumo: 'Correção comparativa de questão dissertativa de Física para Engenharia.',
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
        q.avaliacaoGuru = String(resp.resposta).trim();
        renderQuestao();
      })
      .catch(function () {
        q.avaliacaoGuru = gerarAvaliacaoOffline(q);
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
          '<td class="mono">' + (h.errosConfiantes || 0) + '</td>' +
        '</tr>'
      );
    }).join('');
    card.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.65rem;flex-wrap:wrap;gap:0.5rem;">' +
        '<div><span class="kicker">Evolução Local</span><h3 class="card-title" style="margin:0;">Últimos Simulados</h3></div>' +
        '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-limpar-hist">Limpar histórico</button>' +
      '</div>' +
      '<div style="overflow-x:auto;"><table class="simq-hist-tbl"><thead><tr><th>Data</th><th>Modo</th><th>Módulos</th><th>Nota</th><th>Tempo</th><th>Pontos cegos</th></tr></thead><tbody>' + linhas + '</tbody></table></div>';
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
      return '<button type="button" class="' + cls + '" data-simq-goto="' + i + '" title="Ir para questão ' + (i + 1) + '">' + (i + 1) + (it.flag ? '•' : '') + '</button>';
    }).join('');

    var podeForm = (estado.regra === 'livre' || estado.regra === 'formulas');
    var podeGuruDica = (estado.regra === 'livre');
    var travado = travaAtiva(q);

    var simbolosHtml = SIMBOLOS.map(function (sym) {
      return '<button type="button" class="simq-sym-btn" data-simq-sym="' + esc(sym) + '" title="Inserir ' + esc(sym) + '">' + esc(sym) + '</button>';
    }).join('');

    var chk = q.revelou ? checarRespostaNumerica(q) : null;
    var chkBadgeHtml = '';
    if (chk && chk.bateu === true) {
      chkBadgeHtml = '<span class="simq-check-badge ok">✓ Valor numérico bateu (±2,5%)</span>';
    } else if (chk && chk.bateu === false) {
      chkBadgeHtml = '<span class="simq-check-badge err">✗ Valor diferente do esperado (~' + fmtNumBr(chk.alvo) + ')</span>';
    } else if (q.revelou && extrairValorUnico(q.gab)) {
      chkBadgeHtml = '<span class="simq-check-badge neut">Dica: preencha "Resposta final" para checagem numérica automática</span>';
    }

    var compHtml = '';
    if (q.revelou) {
      var tentativaTxt = q.raciocinio
        ? '<div class="simq-comp-txt">' + esc(q.raciocinio).replace(/\n/g, '<br>') + '</div>'
        : '<div class="text-sec" style="font-size:0.84rem;font-style:italic;">(Nenhum raciocínio escrito)</div>';
      var respLinha = q.respFinal
        ? '<div class="simq-comp-resp"><strong>Resposta final:</strong> <span class="mono">' + esc(q.respFinal) + '</span></div>'
        : '';

      compHtml =
        '<div class="simq-comp-grid">' +
          '<div class="simq-comp-col minha">' +
            '<div class="simq-comp-titulo"><span>Sua tentativa</span>' + chkBadgeHtml + '</div>' +
            tentativaTxt +
            respLinha +
          '</div>' +
          '<div class="simq-comp-col oficial">' +
            '<div class="simq-comp-titulo"><span>Gabarito oficial</span></div>' +
            '<div class="simq-comp-gab">' + fmtMD(q.gab || '') + '</div>' +
            (q.res ? '<div class="simq-comp-res">' + fmtMD(q.res) + '</div>' : '') +
          '</div>' +
        '</div>' +
        '<div class="simq-guru-eval-bar">' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-avaliar-guru">✨ Avaliar meu raciocínio (Guru)</button>' +
          '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-copiar-prompt" title="Copiar enunciado + sua tentativa + gabarito para colar em qualquer IA">Copiar prompt</button>' +
        '</div>' +
        '<div id="simq-guru-eval-box" class="simq-guru-eval-box" style="display:' + (q.avaliacaoGuru ? 'block' : 'none') + ';">' +
          (q.avaliacaoGuru ? ('<div class="simq-guru-eval-titulo">✨ Correção do Guru</div><div>' + formatarGuruHtml(q.avaliacaoGuru) + '</div>') : '') +
        '</div>';
    }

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
          '<div class="simq-card-enun">' + fmtMD(q.q) + '</div>' +

          '<div class="simq-resposta-box">' +
            '<div class="simq-resp-header">' +
              '<label for="simq-raciocinio-txt"><strong>✎ Seu raciocínio</strong> <span class="text-sec" style="font-weight:500;">(em português mesmo — ajuda a fixar e o Guru avalia!)</span></label>' +
            '</div>' +
            '<div class="simq-simbolos" aria-label="Paleta rápida de símbolos">' + simbolosHtml + '</div>' +
            '<textarea id="simq-raciocinio-txt" rows="3" placeholder="Ex.: Como não há atrito, aplico F_R = m·a ao conjunto para achar a aceleração e depois isolo o bloco menor...">' + esc(q.raciocinio || '') + '</textarea>' +
            '<div class="simq-resp-final-row">' +
              '<label for="simq-resp-txt"><strong>Resposta final:</strong></label>' +
              '<input id="simq-resp-txt" type="text" placeholder="Ex.: 20 N, 0,5 m/s², 6000 N (opcional)" value="' + esc(q.respFinal || '') + '" />' +
              (extrairValorUnico(q.gab) ? '<span class="badge badge-primary" title="Esta questão permite checagem numérica automática ao revelar">Auto-checagem ±2,5%</span>' : '') +
            '</div>' +
          '</div>' +

          '<div class="simq-conf-box">' +
            '<span class="simq-conf-lbl">Antes de ver o gabarito, como você se sente?</span>' +
            '<div class="btn-row">' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'baixa' ? ' ativo baixa' : '') + '" data-conf="baixa">Chutei / Travei</button>' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'media' ? ' ativo media' : '') + '" data-conf="media">Dúvida / Parcial</button>' +
              '<button type="button" class="simq-conf-btn' + (q.confianca === 'alta' ? ' ativo alta' : '') + '" data-conf="alta">Confiante</button>' +
            '</div>' +
          '</div>' +

          '<div class="btn-row" style="margin-top:0.85rem;align-items:center;">' +
            '<button type="button" class="btn btn-primary" id="btn-simq-revelar"' + (travado ? ' disabled' : '') + '>' + (q.revelou ? 'Ocultar Gabarito' : 'Revelar &amp; Comparar') + '</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-pular" style="display:' + (travado ? 'inline-flex' : 'none') + ';">Travado / ver mesmo assim</button>' +
            '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-flag">' + (q.flag ? '⚑ Marcada p/ revisar' : '⚐ Marcar p/ revisar (R)') + '</button>' +
            (podeGuruDica && !q.revelou ? '<button type="button" class="btn btn-outline btn-sm" id="btn-simq-guru">✨ Pedir dica (sem resposta)</button>' : '') +
          '</div>' +
          '<div id="simq-trava-msg" class="text-sec" style="font-size:0.78rem;margin-top:0.35rem;display:' + (travado ? 'block' : 'none') + ';">Escreva pelo menos 1 linha de raciocínio ou sua resposta final para destravar o gabarito (prática ativa).</div>' +

          compHtml +

          '<div id="simq-nota-row" class="btn-row" style="display:' + (q.revelou ? 'flex' : 'none') + ';margin-top:0.9rem;align-items:center;">' +
            '<span class="text-sec" style="font-size:0.82rem;font-weight:700;">Seu resultado final:</span>' +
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
      txtR.addEventListener('input', function () { q.raciocinio = txtR.value; atualizarEstadoTravaUI(); });
    }
    var inpResp = document.getElementById('simq-resp-txt');
    if (inpResp) {
      inpResp.addEventListener('focus', function () { estado.ultimoCampoId = 'simq-resp-txt'; });
      inpResp.addEventListener('input', function () { q.respFinal = inpResp.value; atualizarEstadoTravaUI(); });
      inpResp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter' && !q.revelou && !travaAtiva(q)) {
          ev.preventDefault();
          revelarQuestao(q);
        }
      });
    }

    box.querySelectorAll('[data-simq-sym]').forEach(function (sb) {
      sb.addEventListener('click', function () { inserirSimbolo(sb.getAttribute('data-simq-sym')); });
    });

    box.querySelectorAll('[data-conf]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        q.confianca = btn.getAttribute('data-conf');
        renderQuestao();
      });
    });

    var bFlag = document.getElementById('btn-simq-flag');
    if (bFlag) bFlag.addEventListener('click', function () { q.flag = !q.flag; renderQuestao(); });

    var bRev = document.getElementById('btn-simq-revelar');
    if (bRev) bRev.addEventListener('click', function () {
      if (q.revelou) { q.revelou = false; renderQuestao(); }
      else revelarQuestao(q);
    });

    var bPular = document.getElementById('btn-simq-pular');
    if (bPular) bPular.addEventListener('click', function () {
      q.pulou = true;
      revelarQuestao(q);
    });

    var bGuru = document.getElementById('btn-simq-guru');
    if (bGuru) bGuru.addEventListener('click', function () {
      if (window.CFIS_GURU && window.CFIS_GURU.perguntarSobre) {
        var extra = q.raciocinio ? ('\n\nO que já tentei: ' + q.raciocinio) : '';
        window.CFIS_GURU.perguntarSobre(limparHtml(q.q) + extra);
      }
    });

    var bAvGuru = document.getElementById('btn-simq-avaliar-guru');
    if (bAvGuru) bAvGuru.addEventListener('click', function () { avaliarComGuru(q); });

    var bCopPrompt = document.getElementById('btn-simq-copiar-prompt');
    if (bCopPrompt) bCopPrompt.addEventListener('click', function () {
      if (window.CFIS && window.CFIS.copiarTexto) {
        window.CFIS.copiarTexto(montarPromptAvaliacao(q), 'Prompt de correção copiado!');
      }
    });

    var bOk = document.getElementById('btn-simq-ok');
    if (bOk) bOk.addEventListener('click', function () {
      q.resultado = 'ok';
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    var bErr = document.getElementById('btn-simq-rev');
    if (bErr) bErr.addEventListener('click', function () {
      q.resultado = 'rev';
      if (estado.idx < estado.questoes.length - 1) { estado.idx++; renderQuestao(); }
      else renderQuestao();
    });

    atualizarTimerUI();
  }

  function revelarQuestao(q) {
    q.revelou = true;
    var chk = checarRespostaNumerica(q);
    if (chk && !q.resultado) {
      if (chk.bateu === true) q.resultado = 'ok';
      else if (chk.bateu === false) q.resultado = 'rev';
    }
    renderQuestao();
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

    var errosConfiantes = estado.questoes.filter(function (q) { return q.confianca === 'alta' && q.resultado === 'rev'; }).length;
    var chutesFelizes = estado.questoes.filter(function (q) { return q.confianca === 'baixa' && q.resultado === 'ok'; }).length;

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
      errosConfiantes: errosConfiantes
    });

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
            (q.confianca === 'alta' && q.resultado === 'rev' ? ' <span class="badge badge-red">Ponto cego</span>' : '') +
            '</div><div class="lst-item-enun">' + fmtMD(q.q) + '</div>' +
            blocoTent +
            '<div class="lst-gab-box"><strong>Gabarito:</strong> ' + fmtMD(q.gab || '') + (q.res ? '<br>' + fmtMD(q.res) : '') + '</div>' +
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
          '<div class="simq-kpi"><span class="simq-kpi-val" style="color:' + (errosConfiantes ? '#DC2626' : 'var(--green-hover)') + ';">' + errosConfiantes + '</span><span>Erros confiantes</span></div>' +
          '<div class="simq-kpi"><span class="simq-kpi-val" style="color:#D97706;">' + chutesFelizes + '</span><span>Acertos no chute</span></div>' +
        '</div>' +
        ((errosConfiantes > 0 || chutesFelizes > 0) ? (
          '<div class="simq-meta-alerta">' +
            (errosConfiantes > 0 ? '<div><strong>⚠ ' + errosConfiantes + ' ponto(s) cego(s):</strong> questões marcadas como <em>Confiante</em> em que houve erro — priorize revisá-las primeiro!</div>' : '') +
            (chutesFelizes > 0 ? '<div><strong>💡 ' + chutesFelizes + ' acerto(s) frágil(eis):</strong> acertou no chute/travado — vale refazer para consolidar.</div>' : '') +
          '</div>'
        ) : '') +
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
      estado.questoes = erradas.map(function (q) {
        return {
          modulo: q.modulo, nivel: q.nivel, q: q.q, gab: q.gab, res: q.res,
          revelou: false, pulou: false, resultado: '', confianca: '', flag: false,
          raciocinio: '', respFinal: '', avaliacaoGuru: '', tempoSeg: 0
        };
      });
      estado.idx = 0;
      estado.nomeSessao = 'Revisão Focada';
      estado.segDecorridos = 0;
      estado.segTotalLimite = estado.questoes.length * 120;
      estado.segRestantes = estado.segTotalLimite;
      estado.pausado = false;
      res.style.display = 'none';
      document.getElementById('simq-run').style.display = 'block';
      renderQuestao();
      iniciarTimer();
    });

    var bImp = document.getElementById('btn-simq-imprimir-rev');
    if (bImp) bImp.addEventListener('click', function () { window.print(); });

    document.getElementById('btn-simq-novo').addEventListener('click', function () {
      res.style.display = 'none';
      document.getElementById('simq-setup').style.display = 'block';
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
          var item = {
            modulo: cod, nivel: b.nivel, q: b.q, gab: b.gab, res: b.res,
            revelou: false, pulou: false, resultado: '', confianca: '', flag: false,
            raciocinio: '', respFinal: '', avaliacaoGuru: '', tempoSeg: 0
          };
          if (b.nivel === 'basico') pBas.push(item);
          else if (b.nivel === 'intermediario') pInt.push(item);
          else pDes.push(item);
        });
        if (incSp && Array.isArray(D.situacoesProblema)) {
          D.situacoesProblema.forEach(function (sp) {
            pSp.push({
              modulo: cod, nivel: 'sp', q: '<strong>' + esc(sp.titulo) + ':</strong> ' + sp.texto,
              gab: sp.tag || 'Parecer técnico', res: sp.parecer || '',
              revelou: false, pulou: false, resultado: '', confianca: '', flag: false,
              raciocinio: '', respFinal: '', avaliacaoGuru: '', tempoSeg: 0
            });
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

    // Atalhos de teclado durante execução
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
        if (q.revelou) { q.revelou = false; renderQuestao(); }
        else if (!travaAtiva(q)) revelarQuestao(q);
      }
    });
  });
})();
