/* =========================================================================
   CFIS — Guru (Tutor Gemini integrado ao contexto do módulo atual)
   Modo Híbrido: Proxy Google Apps Script (cfis-guru-gas.gs) + Offline/Demo
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var historico = [];
  var interactionId = '';
  var aberto = false;
  var enviando = false;

  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.guruWebAppUrl || '').trim();
  }

  function getContexto() {
    if (window.CFIS_MODULO_CONTEXTO) return window.CFIS_MODULO_CONTEXTO;
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';
    var ehInicio = pagina === 'index.html';
    var h1 = document.querySelector('h1');
    return {
      codigo: 'CFIS',
      titulo: (h1 && h1.textContent.trim()) || document.title || 'Central de Física',
      resumo: 'Física Teórica e Experimental para o 1º semestre das Engenharias (2027).',
      equacoes: ['$v_m = \\frac{\\Delta s}{\\Delta t}$', '$s(t) = s_0 + vt$'],
      topicos: ['Sistema Internacional', 'Modelagem Cinemática', 'Análise Gráfica'],
      ehInicio: ehInicio
    };
  }

  function formatarTituloCtx(ctx) {
    var t = String(ctx.titulo || '');
    if (ctx.codigo && t.indexOf(ctx.codigo + ' — ') === 0) return t;
    return (ctx.codigo ? ctx.codigo + ' — ' : '') + t;
  }

  function construirPromptExterno(pergunta) {
    var ctx = getContexto();
    return [
      'Atue como o Guru, um tutor de Física para Engenharia (1º semestre) que orienta o raciocínio passo a passo.',
      'Contexto da aula atual: ' + formatarTituloCtx(ctx),
      'Resumo: ' + (ctx.resumo || ''),
      'Equações-chave: ' + (ctx.equacoes || []).join(' ; '),
      'Dúvida do estudante: ' + (pergunta || 'Quero revisar este conteúdo passo a passo.'),
      'Responda de forma clara, didática, em português do Brasil, com equações em LaTeX, cobrando unidades no SI e guiando o raciocínio antes de entregar a resposta final.',
      ctx.ehInicio ? 'Como o estudante está na página inicial da CFIS, estimule-o a escolher um módulo que esteja estudando ou o assunto em que tem dúvidas.' : '',
      'Evite assuntos pessoais sobre o aluno, o professor, colegas ou terceiros. Responda dúvidas técnicas e curiosidades sobre o uso da CFIS, mas não explique como a plataforma foi construída, por quem, quando, nem forneça códigos-fonte ou detalhes internos.'
    ].filter(Boolean).join('\n');
  }

  function respostaOffline(pergunta) {
    var ctx = getContexto();
    var q = String(pergunta || '').toLowerCase();

    if (/m[eé]dia|trecho|ida.*volta|harm/.test(q)) {
      return 'Ótima pergunta sobre **velocidade média em trechos**! 💡\n\n' +
        'Lembre-se da definição fundamental: $$v_m = \\frac{\\Delta s_{\\text{total}}}{\\Delta t_{\\text{total}}}$$\n' +
        'Quando os **comprimentos** dos trechos são iguais, a velocidade média *não* é a média aritmética. ' +
        'Qual é o primeiro passo que você precisa calcular para cada trecho? *(Dica: o tempo $\\Delta t_i = \\Delta s_i / v_i$!)*';
    }
    if (/encontro|cruza|colis|alcan/.test(q)) {
      return 'Para resolver **encontro ou alcance de móveis**, monte primeiro a função horária de cada corpo no mesmo referencial:\n' +
        '$$s_A(t) = s_{0A} + v_A t \\quad \\text{e} \\quad s_B(t) = s_{0B} + v_B t$$\n' +
        'Qual condição matemática traduz o exato instante do encontro? *(Igualar $s_A(t) = s_B(t)$ — e atenção se um deles sai atrasado!)*';
    }
    if (/t[uú]nel|ponte|extenso|comprimento|vag|esteira/.test(q)) {
      return 'Atenção à armadilha do **corpo extenso**! 🚆\n\n' +
        'Para um trem atravessar **totalmente** um túnel, acompanhe um único ponto (ex.: a traseira ou a frente). ' +
        'Qual é o deslocamento total $\\Delta s$? $$\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}}$$\n' +
        'Depois, aplique $v_m = \\Delta s / \\Delta t$ tudo no SI ($\\text{m}$ e $\\text{s}$).';
    }
    if (/gr[aá]f|inclina|[aá]rea|reta/.test(q)) {
      return 'Na **análise gráfica do MRU**, observe sempre os eixos primeiro:\n' +
        '• Em **$s \\times t$**: a inclinação da reta vale a velocidade ($v = \\frac{\\Delta s}{\\Delta t}$).\n' +
        '• Em **$v \\times t$**: a **área** sob a curva vale o deslocamento ($\\Delta s = \\text{Área}$).\n' +
        'Se a curva está *abaixo* do eixo do tempo, o deslocamento naquele trecho é positivo ou negativo?';
    }
    if (/referencial|moeda|trem|relativ|trajet/.test(q)) {
      return 'Para analisar **referenciais**, pergunte sempre: *o observador se move junto com o objeto na horizontal?*\n' +
        'Se a velocidade horizontal relativa for zero (ex.: passageiro no trem), ele só vê a queda **vertical**. ' +
        'Já quem está parado fora vê a soma da velocidade horizontal com a queda — que curva geométrica surge daí?';
    }
    if (/km\/h|m\/s|convert|unidade|\bsi\b/.test(q)) {
      return 'Regra de ouro do **Sistema Internacional (SI)**:\n' +
        '$$\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s} \\qquad \\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$$\n' +
        'Sempre confira se tempo está em $\\text{s}$ (ou $\\text{h}$) e distância em $\\text{m}$ (ou $\\text{km}$) antes de substituir na fórmula!';
    }
    if (ctx.ehInicio) {
      return 'Estou no **Modo Offline/Demo** na página inicial da **CFIS — Central de Física**.\n\n' +
        'Escolha um dos módulos da grade (ex.: Metrologia, Análise Dimensional, MRU, MUV, Leis de Newton) ou me diga **em qual assunto você tem dúvidas** para começarmos!';
    }
    return 'Estou no **Modo Offline/Demo** conectado ao contexto de **' + formatarTituloCtx(ctx) + '**.\n\n' +
      'Para avançar nessa questão, me diga: **(1)** quais dados você já extraiu no SI, **(2)** qual equação do módulo pretende usar e **(3)** onde travou.\n' +
      '*(Quando `guruWebAppUrl` for configurado em `dados/config-cfis.js`, responderei via Gemini em tempo real!)*';
  }

  function escaparHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function formatarTexto(txt) {
    var blocos = [];
    function guardar(trecho) {
      var id = blocos.length;
      blocos.push(trecho);
      return '\u0000MATH' + id + '\u0000';
    }

    var s = String(txt || '').replace(/\r\n/g, '\n');

    // Protege blocos LaTeX ($$...$$ e $...$) antes do escaping/markdown
    s = s.replace(/\$\$[\s\S]*?\$\$/g, function (m) { return guardar(m); });
    s = s.replace(/(^|[^\\$])\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$(?!\d)/g, function (m, pre, corpo) {
      return pre + guardar('$' + corpo + '$');
    });

    // Escapa HTML restante
    s = escaparHtml(s);

    // Código inline
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // Negrito e itálico
    s = s.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');

    // Listas simples (- ou •)
    s = s.replace(/(^|\n)[ \t]*[-•][ \t]+/g, '$1• ');

    // Quebras de linha
    s = s.replace(/\n/g, '<br>');

    // Restaura blocos LaTeX intactos (escapando < e > apenas fora do KaTeX via auto-render)
    s = s.replace(/\u0000MATH(\d+)\u0000/g, function (_, idx) {
      return escaparHtml(blocos[Number(idx)] || '');
    });

    return s;
  }

  function saudacaoInicial() {
    var ctx = getContexto();
    if (ctx.ehInicio) {
      adicionarMensagem(
        'bot',
        'Olá! Sou o <strong>Guru</strong>, seu tutor na <strong>CFIS — Central de Física</strong>.<br>' +
        'Você está na página inicial: que tal escolher um módulo que esteja estudando ou me contar em qual assunto você tem dúvidas? Também posso tirar curiosidades sobre o portal e seus conteúdos.'
      );
      return;
    }
    adicionarMensagem(
      'bot',
      'Olá! Sou o <strong>Guru</strong>, seu tutor em <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>.<br>' +
      'Posso ajudar com conceitos, análise gráfica, conversão para o SI ou destravar qualquer exercício das listas. Qual é a sua dúvida?'
    );
  }

  function adicionarMensagem(autor, html) {
    var box = document.getElementById('guru-msgs');
    if (!box) return;
    var div = document.createElement('div');
    div.className = 'guru-msg ' + autor;
    div.innerHTML = html;
    box.appendChild(div);
    box.scrollTop = box.scrollHeight;
    if (window.CFIS && typeof window.CFIS.renderizarMath === 'function') {
      window.CFIS.renderizarMath(div);
    }
  }

  function setEnviando(estado) {
    enviando = estado;
    var btn = document.getElementById('guru-btn-enviar');
    var inp = document.getElementById('guru-input');
    if (btn) {
      btn.disabled = estado;
      btn.textContent = estado ? '...' : 'Enviar';
    }
    if (inp) inp.disabled = estado;
  }

  function limparConversa() {
    historico = [];
    interactionId = '';
    var box = document.getElementById('guru-msgs');
    if (box) box.innerHTML = '';
    setEnviando(false);
    saudacaoInicial();
  }

  function enviarPergunta(textoRaw) {
    var texto = String(textoRaw || '').trim();
    if (!texto || enviando) return;

    var inp = document.getElementById('guru-input');
    if (inp) inp.value = '';

    var histEnvio = historico.slice(-6);
    var prevId = interactionId;

    adicionarMensagem('user', formatarTexto(texto));
    historico.push({ role: 'user', text: texto });

    var url = getWebAppUrl();
    if (!url) {
      var respLocal = respostaOffline(texto);
      setTimeout(function () {
        adicionarMensagem('bot', formatarTexto(respLocal));
        historico.push({ role: 'model', text: respLocal });
      }, 260);
      return;
    }

    var box = document.getElementById('guru-msgs');
    var loadEl = document.createElement('div');
    loadEl.className = 'guru-msg bot';
    loadEl.textContent = 'Pensando com base no conteúdo da aula...';
    box.appendChild(loadEl);
    box.scrollTop = box.scrollHeight;
    setEnviando(true);

    fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({
        contexto: getContexto(),
        previousInteractionId: prevId,
        historico: histEnvio,
        pergunta: texto
      })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha no Guru.');
        if (resp.interactionId) interactionId = String(resp.interactionId);
        adicionarMensagem('bot', formatarTexto(resp.resposta));
        historico.push({ role: 'model', text: resp.resposta });
      })
      .catch(function (err) {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        var msgErro = escaparHtml(err && err.message ? err.message : 'erro desconhecido');
        adicionarMensagem('bot', 'Não consegui conectar ao Gemini agora (' + msgErro + '). Usando dica local:<br><br>' + formatarTexto(respostaOffline(texto)));
      })
      .then(function () {
        setEnviando(false);
        var campo = document.getElementById('guru-input');
        if (campo && aberto) campo.focus();
      });
  }

  function gerarChipsHtml(ctx) {
    var topicos = Array.isArray(ctx.topicos) ? ctx.topicos.filter(Boolean).slice(0, 4) : [];
    var chips;
    if (topicos.length) {
      chips = topicos.map(function (t) {
        var limpo = String(t).trim();
        return { rotulo: limpo, pergunta: 'Me explique passo a passo: ' + limpo };
      });
    } else {
      chips = [
        { rotulo: 'Conceito-chave', pergunta: 'Quais são os conceitos-chave desta aula?' },
        { rotulo: 'Equações & SI', pergunta: 'Como usar as equações principais com unidades no SI?' },
        { rotulo: 'Erros comuns', pergunta: 'Quais os erros mais comuns que os alunos cometem neste tema?' },
        { rotulo: 'Exemplo guiado', pergunta: 'Me dê um exemplo curto e me guie passo a passo.' }
      ];
    }
    return chips.map(function (c) {
      return '<button type="button" class="guru-chip" data-guru-q="' + escaparHtml(c.pergunta).replace(/"/g, '&quot;') + '">' + escaparHtml(c.rotulo) + '</button>';
    }).join('');
  }

  function construirUI() {
    var topbarRight = document.querySelector('.topbar-right');
    var btnProj = document.getElementById('btn-projetor');
    if (topbarRight && !document.getElementById('btn-guru-topo')) {
      var btn = document.createElement('button');
      btn.id = 'btn-guru-topo';
      btn.type = 'button';
      btn.className = 'btn-guru-topo';
      btn.title = 'Guru — Tutor de Física (Gemini) integrado a este módulo';
      btn.setAttribute('aria-label', 'Abrir Guru — Tutor de Física');
      btn.innerHTML =
        '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"></path>' +
          '<path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7L19 15z"></path>' +
        '</svg>' +
        '<span class="btn-guru-lbl">Guru</span>';
      btn.addEventListener('click', alternar);
      if (btnProj) topbarRight.insertBefore(btn, btnProj);
      else topbarRight.appendChild(btn);
    }

    if (document.getElementById('cfis-guru-drawer')) return;
    var ctx = getContexto();
    var drawer = document.createElement('aside');
    drawer.id = 'cfis-guru-drawer';
    drawer.className = 'guru-drawer';
    drawer.setAttribute('aria-label', 'Guru — Tutor de Física');
    drawer.innerHTML =
      '<div class="guru-header">' +
        '<div>' +
          '<strong style="font-size:0.98rem;display:block;">Guru • Tutor de Física</strong>' +
          '<span style="font-size:0.74rem;opacity:0.9;">' + (getWebAppUrl() ? 'Conectado ao Gemini' : 'Modo Offline / Demo') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:0.35rem;align-items:center;">' +
          '<button id="guru-btn-limpar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Iniciar nova conversa">Limpar</button>' +
          '<button id="guru-btn-copiar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Copiar prompt completo com contexto do módulo">Copiar</button>' +
          '<button id="guru-btn-fechar" type="button" class="btn-fechar" style="width:32px;height:32px;background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35);" aria-label="Fechar Guru">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="guru-ctx-banner">' +
        '<span>Contexto: <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong></span>' +
      '</div>' +
      '<div id="guru-msgs" class="guru-msgs"></div>' +
      '<div class="guru-chips">' +
        gerarChipsHtml(ctx) +
      '</div>' +
      '<form id="guru-form" class="guru-form">' +
        '<input id="guru-input" class="input-cfis" type="text" placeholder="Pergunte sobre o módulo..." autocomplete="off" />' +
        '<button id="guru-btn-enviar" type="submit" class="btn btn-amber btn-sm">Enviar</button>' +
      '</form>';

    document.body.appendChild(drawer);
    saudacaoInicial();

    document.getElementById('guru-btn-fechar').addEventListener('click', fechar);
    document.getElementById('guru-btn-limpar').addEventListener('click', limparConversa);
    document.getElementById('guru-btn-copiar').addEventListener('click', function () {
      var ultima = historico.length ? historico[historico.length - 1].text : '';
      var prompt = construirPromptExterno(ultima);
      if (window.CFIS) window.CFIS.copiarTexto(prompt, 'Prompt com contexto copiado para colar no Gemini!');
    });
    document.getElementById('guru-form').addEventListener('submit', function (ev) {
      ev.preventDefault();
      enviarPergunta(document.getElementById('guru-input').value);
    });
    drawer.querySelectorAll('[data-guru-q]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        enviarPergunta(chip.getAttribute('data-guru-q'));
      });
    });
  }

  function abrir() {
    construirUI();
    aberto = true;
    document.getElementById('cfis-guru-drawer').classList.add('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.add('ativo');
    setTimeout(function () {
      var inp = document.getElementById('guru-input');
      if (inp) inp.focus();
    }, 120);
  }

  function fechar() {
    aberto = false;
    var d = document.getElementById('cfis-guru-drawer');
    if (d) d.classList.remove('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.remove('ativo');
  }

  function alternar() {
    if (aberto) fechar();
    else abrir();
  }

  function perguntarSobre(enunciado) {
    abrir();
    enviarPergunta('Pode me orientar passo a passo neste exercício (sem dar a resposta pronta logo de cara)?\n\n' + enunciado);
  }

  window.CFIS_GURU = {
    abrir: abrir,
    fechar: fechar,
    alternar: alternar,
    perguntarSobre: perguntarSobre,
    limpar: limparConversa
  };

  document.addEventListener('DOMContentLoaded', construirUI);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && aberto) fechar();
  });
})();
