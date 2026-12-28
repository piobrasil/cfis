/* =========================================================================
   CFIS — Automação "Nova Turma" (Google Forms + QR Code + Resultados ao Vivo)
   100% JS Puro • Persistência em localStorage • Modo Demonstração Local
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var CHAVE_TURMAS = 'cfis_turmas_criadas_v1';
  var timerAutoRefresh = null;
  var turmaAtivaResultados = null;
  var ultimoDadosLive = null;
  var graficosOcultos = {};
  var formsDesbloqueado = false;
  var tiposDesbloqueado = false;
  var tickDemo = 0;

  var GUIA_TIPOS_FORMS = [
    {
      valor: 'Raio-X Rápido (Aula Inaugural)',
      projecao: 'Ao vivo • Revelado',
      projecaoClasse: 'badge-green',
      duracao: '2–3 min',
      identificado: 'Anônimo',
      momento: 'Aula Inaugural — Ato 2',
      oQueFaz: '7 perguntas 100% fechadas (Engenharia, cidade, trabalho/estágio, 1ª geração no ensino superior, base Mat/Fís 1–5 e motivação). Todas viram gráfico pizza/barras instantaneamente no telão.',
      dica: 'Use em sala para quebrar o gelo e conhecer o perfil real da turma sem travar o ritmo da aula.'
    },
    {
      valor: 'Raio-X Completo (Casa)',
      projecao: 'Ao vivo • Fechadas',
      projecaoClasse: 'badge-primary',
      duracao: '15–20 min',
      identificado: 'Identificado',
      momento: 'Após a 1ª aula (até a 2ª)',
      oQueFaz: 'Usa o seu BASE Raio-X da Turma 1-semestre (49 itens: perfil, futuro, atualidades, método de estudo, expectativas, aula ideal e gigantes da Física).',
      dica: 'Envie como tarefa leve depois da aula inaugural: a taxa de resposta e a sinceridade nas abertas são maiores. Traga 1–2 pontos lidos na 2ª aula.'
    },
    {
      valor: 'Diagnóstica Inicial',
      projecao: 'Ao vivo • Oculto inicial',
      projecaoClasse: 'badge-amber',
      duracao: '5–8 min',
      identificado: 'Nome / RA',
      momento: 'Início de M0/M1 (ou pré-U2/U3)',
      oQueFaz: '5 questões rápidas de pré-requisito (conversão km/h ↔ m/s, ordem de grandeza, leitura de gráfico s×t, componente vetorial e autopercepção matemática).',
      dica: 'Revelar apenas após todos enviarem para não enviesar. Ajuda a calibrar o tempo de revisão antes da teoria.'
    },
    {
      valor: 'Voto Conceitual (Peer Instruction)',
      projecao: 'Ao vivo • Oculto inicial',
      projecaoClasse: 'badge-amber',
      duracao: '2–3 min',
      identificado: 'Anônimo',
      momento: 'Meio da teoria (19h30–20h40)',
      oQueFaz: 'Formulário coringa reutilizável em qualquer módulo (M0–M9): Alternativa A–E da questão projetada + nível de confiança (1–5).',
      dica: 'Ótimo para armadilhas conceituais (M5, M8, M9). Se a votação dividir (~50/50), peça debate em dupla e comente em cima do erro mais comum.'
    },
    {
      valor: 'Checkpoint de Bancada',
      projecao: 'Ao vivo • Oculto inicial',
      projecaoClasse: 'badge-amber',
      duracao: '3 min',
      identificado: '1 por grupo',
      momento: 'Final da prática (21h00–22h30)',
      oQueFaz: 'Registra integrantes, experimento (M0–M9), faixa de erro %, principais fontes de incerteza e resultado numérico com unidade.',
      dica: 'Substitui papel avulso e gera histórico rastreável para AF₁/AF₂. Revele o gráfico de erros ao final para discutir dispersão experimental.'
    },
    {
      valor: 'Feedback de Aula',
      projecao: 'Ao vivo • Oculto inicial',
      projecaoClasse: 'badge-amber',
      duracao: '1 min',
      identificado: 'Anônimo',
      momento: 'Último minuto (22h25)',
      oQueFaz: 'Ticket de saída enxuto: nível de confiança (1–5), ritmo da aula, o que mais ajudou e dúvida aberta opcional.',
      dica: 'As dúvidas registradas viram a pauta pronta para os 30 min de revisão (19h00–19h30) da aula seguinte.'
    },
    {
      valor: 'Autoavaliação / Pares',
      projecao: 'Sigiloso • Sem projeção',
      projecaoClasse: 'badge-muted',
      duracao: '3 min',
      identificado: 'Nome / Grupo',
      momento: 'Fim do bimestre ou após TBL',
      oQueFaz: 'Avalia participação individual, equilíbrio na divisão de tarefas do grupo, preparo para a prova (P) e observações sigilosas.',
      dica: 'Recomendado após os TBLs (M3, M5, M7). Fica bloqueado para projeção ao vivo para proteger os alunos — consulte apenas no Google Forms/Planilha.'
    }
  ];

  function validarSenhaDocente(digitada) {
    var limpa = String(digitada || '').trim().toLowerCase();
    var esperada = 'cfis';
    try {
      var cfg = window.CFIS_CONFIG || {};
      esperada = atob(cfg.senhaProfessorB64 || 'Y2Zpcw==').trim().toLowerCase();
    } catch (e) {}
    return limpa.length > 0 && limpa === esperada;
  }

  var CORES_GRAF = ['#00526B', '#D97706', '#15803D', '#0284C7', '#7C3AED', '#B91C1C', '#475569'];

  // Regras de projeção ao vivo por tipo de formulário
  var REGRAS_PROJECAO = {
    'Raio-X Rápido (Aula Inaugural)': { aoVivo: true, ocultoInicial: false },
    'Raio-X Completo (Casa)': { aoVivo: true, ocultoInicial: false },
    'Diagnóstica Inicial': { aoVivo: true, ocultoInicial: true },
    'Voto Conceitual (Peer Instruction)': { aoVivo: true, ocultoInicial: true },
    'Checkpoint de Bancada': { aoVivo: true, ocultoInicial: true },
    'Feedback de Aula': { aoVivo: true, ocultoInicial: true },
    'Autoavaliação / Pares': { aoVivo: false, ocultoInicial: true }
  };

  function obterRegraProjecao(tipo) {
    return REGRAS_PROJECAO[tipo] || { aoVivo: true, ocultoInicial: false };
  }

  function lerTurmas() {
    try {
      var raw = window.localStorage.getItem(CHAVE_TURMAS);
      var arr = raw ? JSON.parse(raw) : [];
      return Array.isArray(arr) ? arr : [];
    } catch (e) {
      return [];
    }
  }

  function salvarTurmas(lista) {
    try {
      window.localStorage.setItem(CHAVE_TURMAS, JSON.stringify(lista.slice(0, 20)));
    } catch (e) {}
  }

  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.formsWebAppUrl || '').trim();
  }

  function gerarDadosDemo(turma) {
    tickDemo++;
    var base = 24 + tickDemo * 2;
    var tipo = (turma && turma.tipo) || 'Raio-X da Turma';
    var perguntas;

    if (tipo === 'Voto Conceitual (Peer Instruction)') {
      perguntas = [
        {
          titulo: 'No ponto mais alto de um lançamento vertical, qual é a aceleração da partícula?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Zero (v = 0 ⇒ a = 0)', count: Math.round(base * 0.42) },
            { label: 'g = 9,8 m/s² para baixo', count: Math.round(base * 0.48) },
            { label: 'g = 9,8 m/s² para cima', count: Math.max(1, base - Math.round(base * 0.90)) }
          ]
        },
        {
          titulo: 'Qual seu nível de confiança nesta resposta?',
          tipo: 'barra',
          opcoes: [
            { label: '1 — Chutei', count: 3 },
            { label: '2 — Pouca certeza', count: 6 },
            { label: '3 — Razoável', count: Math.round(base * 0.35) },
            { label: '4 — Alta certeza', count: Math.round(base * 0.25) },
            { label: '5 — Certeza absoluta', count: 2 + (tickDemo % 3) }
          ]
        }
      ];
    } else if (tipo === 'Checkpoint de Bancada') {
      var grupos = Math.max(6, Math.round(base / 4));
      perguntas = [
        {
          titulo: 'Valor experimental de g obtido pelo grupo (m/s²)',
          tipo: 'barra',
          opcoes: [
            { label: '< 9,0 m/s²', count: 1 },
            { label: '9,0 – 9,5 m/s²', count: 2 },
            { label: '9,5 – 10,1 m/s²', count: Math.max(2, grupos - 4) },
            { label: '> 10,1 m/s²', count: 1 }
          ]
        },
        {
          titulo: 'Qual foi a maior fonte de erro identificada na bancada?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Tempo de reação', count: Math.round(grupos * 0.45) },
            { label: 'Leitura da régua', count: Math.round(grupos * 0.30) },
            { label: 'Resistência do ar', count: Math.max(1, grupos - Math.round(grupos * 0.75)) }
          ]
        }
      ];
    } else if (tipo === 'Diagnóstica Inicial') {
      perguntas = [
        {
          titulo: 'Converta 72 km/h para m/s:',
          tipo: 'pizza',
          opcoes: [
            { label: '20 m/s', count: Math.round(base * 0.58) },
            { label: '259,2 m/s', count: Math.round(base * 0.22) },
            { label: '7,2 m/s', count: Math.max(1, base - Math.round(base * 0.80)) }
          ]
        },
        {
          titulo: 'Ordem de grandeza de 6,4 × 10⁶ m:',
          tipo: 'barra',
          opcoes: [
            { label: '10⁵ m', count: 2 },
            { label: '10⁶ m', count: Math.round(base * 0.45) },
            { label: '10⁷ m', count: Math.round(base * 0.40) }
          ]
        }
      ];
    } else if (tipo === 'Feedback de Aula') {
      perguntas = [
        {
          titulo: 'Nível de confiança no conteúdo da aula de hoje:',
          tipo: 'barra',
          opcoes: [
            { label: '1 — Muito inseguro', count: 1 },
            { label: '2 — Inseguro', count: 4 },
            { label: '3 — Regular', count: Math.round(base * 0.32) },
            { label: '4 — Confiante', count: Math.round(base * 0.38) },
            { label: '5 — Dominado', count: 3 + (tickDemo % 2) }
          ]
        },
        {
          titulo: 'Qual etapa da aula ajudou mais hoje?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Simulação interativa', count: Math.round(base * 0.38) },
            { label: 'Bancada / experimento', count: Math.round(base * 0.34) },
            { label: 'Resolução de exercícios', count: Math.max(1, base - Math.round(base * 0.72)) }
          ]
        }
      ];
    } else {
      perguntas = [
        {
          titulo: 'Qual engenharia você cursa?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Eng. Civil', count: Math.round(base * 0.28) },
            { label: 'Eng. Mecânica', count: Math.round(base * 0.24) },
            { label: 'Eng. Elétrica', count: Math.round(base * 0.20) },
            { label: 'Eng. Produção', count: Math.round(base * 0.16) },
            { label: 'Eng. Química / Outras', count: Math.max(1, base - Math.round(base * 0.88)) }
          ]
        },
        {
          titulo: 'Como você avalia sua base em Física do Ensino Médio?',
          tipo: 'barra',
          opcoes: [
            { label: '1 — Muito fraca', count: 3 },
            { label: '2 — Fraca', count: 6 },
            { label: '3 — Regular', count: Math.max(4, Math.round(base * 0.35)) },
            { label: '4 — Boa', count: Math.max(3, Math.round(base * 0.25)) },
            { label: '5 — Excelente', count: 2 + (tickDemo % 3) }
          ]
        },
        {
          titulo: 'Você já trabalha ou estagia na área técnica?',
          tipo: 'pizza',
          opcoes: [
            { label: 'Sim, tempo integral', count: Math.round(base * 0.42) },
            { label: 'Sim, estágio / meio período', count: Math.round(base * 0.25) },
            { label: 'Ainda não', count: Math.max(1, base - Math.round(base * 0.67)) }
          ]
        },
        {
          titulo: 'O que mais motiva você em Física Aplicada?',
          tipo: 'barra',
          opcoes: [
            { label: 'Experimentos e laboratório', count: Math.round(base * 0.45) },
            { label: 'Simulações interativas', count: Math.round(base * 0.30) },
            { label: 'Aplicações reais de engenharia', count: Math.round(base * 0.60) },
            { label: 'Desafios em grupo (TBL)', count: Math.round(base * 0.28) }
          ]
        }
      ];
    }

    return {
      ok: true,
      modoDemo: true,
      formId: turma.formId,
      totalRespostas: base,
      atualizadoEm: new Date().toLocaleTimeString('pt-BR'),
      perguntas: perguntas
    };
  }

  function garantirModais() {
    if (document.getElementById('modal-turma-fundo')) return;

    var cfg = window.CFIS_CONFIG || {};
    var semPadrao = cfg.semestrePadrao || '2027/1';

    var fundo = document.createElement('div');
    fundo.id = 'modal-turma-fundo';
    fundo.className = 'modal-fundo';
    fundo.innerHTML =
      '<div id="modal-turma-caixa" class="modal-caixa" role="dialog" aria-modal="true" aria-labelledby="modal-turma-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker">Google Forms</span>' +
            '<h3 class="card-title" id="modal-turma-titulo">Formulários da Turma</h3>' +
          '</div>' +
          '<div class="btn-row" style="align-items:center;gap:0.4rem;">' +
            '<button id="btn-abrir-votacao-no-forms" type="button" class="btn-tipos-discreto" data-abrir-votacao-rapida title="Abrir Votação Rápida por QR-Code">Votação Rápida</button>' +
            '<button id="btn-abrir-tipos-forms" type="button" class="btn-tipos-discreto" title="Resumo dos tipos de formulário (acesso docente)">Tipos</button>' +
            '<button id="btn-fechar-turma" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
        '</div>' +

        '<div id="turma-aviso-modo" class="callout callout-amber" style="display:none;font-size:0.8rem;">' +
          '<strong>Modo Demonstração Local ativo:</strong> configure <code>formsWebAppUrl</code> em <code>dados/config-cfis.js</code> para duplicar formulários reais no Google Drive.' +
        '</div>' +

        '<form id="form-nova-turma" style="display:flex;flex-direction:column;gap:0.7rem;">' +
          '<div class="field-grid">' +
            '<div class="field-group">' +
              '<label for="turma-nome">Turma</label>' +
              '<input id="turma-nome" class="input-cfis" type="text" placeholder="ex: 1C" value="1C" required />' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="turma-ano">Ano / Semestre</label>' +
              '<input id="turma-ano" class="input-cfis" type="text" placeholder="ex: 2027/1" value="' + semPadrao + '" required />' +
            '</div>' +
          '</div>' +
          '<div class="field-grid">' +
            '<div class="field-group">' +
              '<label for="turma-campus">Campus</label>' +
              '<input id="turma-campus" class="input-cfis" type="text" placeholder="ex: SBO" value="SBO" required />' +
            '</div>' +
            '<div class="field-group">' +
              '<label for="turma-tipo">Tipo de Formulário</label>' +
              '<select id="turma-tipo" class="select-cfis">' +
                '<option value="Raio-X Rápido (Aula Inaugural)">Raio-X Rápido (Aula Inaugural)</option>' +
                '<option value="Raio-X Completo (Casa)">Raio-X Completo (Casa)</option>' +
                '<option value="Diagnóstica Inicial">Diagnóstica Inicial</option>' +
                '<option value="Voto Conceitual (Peer Instruction)">Voto Conceitual (Peer Instruction)</option>' +
                '<option value="Checkpoint de Bancada">Checkpoint de Bancada</option>' +
                '<option value="Feedback de Aula">Feedback de Aula</option>' +
                '<option value="Autoavaliação / Pares">Autoavaliação / Pares (sigiloso)</option>' +
              '</select>' +
            '</div>' +
          '</div>' +
          '<div id="turma-erro" class="modal-erro" role="alert"></div>' +
          '<button id="btn-gerar-turma" type="submit" class="btn btn-primary" style="width:100%;">Gerar Formulário &amp; QR Code</button>' +
        '</form>' +

        '<div id="turma-qr-resultado" style="display:none;flex-direction:column;gap:0.75rem;">' +
          '<div class="qr-panel">' +
            '<div style="text-align:center;">' +
              '<span class="badge badge-primary" id="qr-turma-badge">CFIS • Turma</span>' +
              '<div class="text-sec" style="font-size:0.8rem;margin-top:0.25rem;" id="qr-turma-sub">Escaneie para responder</div>' +
            '</div>' +
            '<div class="qr-canvas-box"><canvas id="canvas-qr-turma" width="240" height="240" role="img" aria-label="QR Code do formulário Google Forms da turma"></canvas></div>' +
            '<div class="qr-link-box" id="qr-link-texto"></div>' +
            '<div class="btn-row" style="justify-content:center;width:100%;">' +
              '<button id="btn-copiar-qr-link" type="button" class="btn btn-outline btn-sm">Copiar Link</button>' +
              '<a id="btn-abrir-qr-link" href="#" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Abrir Forms</a>' +
            '</div>' +
          '</div>' +
          '<button id="btn-ver-resultados-live" type="button" class="btn btn-amber" style="width:100%;">Apresentar Resultados em Tempo Real</button>' +
        '</div>' +

        '<div id="turmas-historico-wrap" style="display:none;flex-direction:column;gap:0.45rem;border-top:1px solid var(--border);padding-top:0.75rem;">' +
          '<span class="gaveta-secao" style="margin:0;">Turmas Recentes (salvas neste navegador)</span>' +
          '<div id="turmas-historico-lista" style="display:flex;flex-direction:column;gap:0.4rem;"></div>' +
        '</div>' +
      '</div>';

    document.body.appendChild(fundo);

    // Modal de Resultados ao Vivo
    var resFundo = document.createElement('div');
    resFundo.id = 'modal-live-fundo';
    resFundo.className = 'modal-fundo';
    resFundo.innerHTML =
      '<div id="modal-live-caixa" class="modal-caixa modal-largo" role="dialog" aria-modal="true">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker kicker-amber" id="live-kicker">Resultados em Tempo Real</span>' +
            '<h3 class="card-title" id="live-titulo">Painel da Turma</h3>' +
            '<div class="text-muted mono" id="live-meta" style="font-size:0.78rem;">Aguardando dados...</div>' +
          '</div>' +
          '<div class="btn-row">' +
            '<button id="btn-live-toggle-todos" type="button" class="btn btn-amber btn-sm">Ocultar gráficos</button>' +
            '<button id="btn-live-atualizar" type="button" class="btn btn-primary btn-sm">Atualizar agora</button>' +
            '<button id="btn-live-pausar" type="button" class="btn btn-outline btn-sm">Pausar (10s)</button>' +
            '<button id="btn-fechar-live" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
          '</div>' +
        '</div>' +
        '<div id="live-graficos-grid" class="grid-2"></div>' +
      '</div>';

    document.body.appendChild(resFundo);

    // Modal de senha para acesso ao painel "Forms"
    var formsSenhaFundo = document.createElement('div');
    formsSenhaFundo.id = 'modal-forms-senha-fundo';
    formsSenhaFundo.className = 'modal-fundo';
    formsSenhaFundo.innerHTML =
      '<div id="modal-forms-senha-caixa" class="modal-caixa" style="max-width:380px;" role="dialog" aria-modal="true" aria-labelledby="modal-forms-senha-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker">Acesso Docente</span>' +
            '<h3 class="card-title" id="modal-forms-senha-titulo">Google Forms</h3>' +
          '</div>' +
          '<button id="btn-fechar-forms-senha" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<p class="text-sec" style="font-size:0.84rem;margin:0;">Informe a senha do professor para criar formulários, gerar QR Codes e consultar resultados da turma.</p>' +
        '<form id="form-forms-senha" style="display:flex;flex-direction:column;gap:0.65rem;">' +
          '<input id="inp-forms-senha" class="input-cfis" type="password" placeholder="Senha do professor" autocomplete="off" required />' +
          '<div id="forms-senha-erro" class="modal-erro" role="alert"></div>' +
          '<button type="submit" class="btn btn-primary" style="width:100%;">Acessar Forms</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(formsSenhaFundo);

    // Modal de senha para o guia "Tipos"
    var senhaFundo = document.createElement('div');
    senhaFundo.id = 'modal-tipos-senha-fundo';
    senhaFundo.className = 'modal-fundo';
    senhaFundo.innerHTML =
      '<div id="modal-tipos-senha-caixa" class="modal-caixa" style="max-width:380px;" role="dialog" aria-modal="true" aria-labelledby="modal-tipos-senha-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker">Acesso Docente</span>' +
            '<h3 class="card-title" id="modal-tipos-senha-titulo">Guia de Tipos</h3>' +
          '</div>' +
          '<button id="btn-fechar-tipos-senha" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<p class="text-sec" style="font-size:0.84rem;margin:0;">Informe a senha do professor para consultar o resumo de uso de cada formulário.</p>' +
        '<form id="form-tipos-senha" style="display:flex;flex-direction:column;gap:0.65rem;">' +
          '<input id="inp-tipos-senha" class="input-cfis" type="password" placeholder="Senha do professor" autocomplete="off" required />' +
          '<div id="tipos-senha-erro" class="modal-erro" role="alert"></div>' +
          '<button type="submit" class="btn btn-primary" style="width:100%;">Desbloquear Tipos</button>' +
        '</form>' +
      '</div>';
    document.body.appendChild(senhaFundo);

    // Modal do Guia "Tipos de Formulário"
    var guiaFundo = document.createElement('div');
    guiaFundo.id = 'modal-tipos-guia-fundo';
    guiaFundo.className = 'modal-fundo';
    guiaFundo.innerHTML =
      '<div id="modal-tipos-guia-caixa" class="modal-caixa modal-largo" role="dialog" aria-modal="true" aria-labelledby="modal-tipos-guia-titulo">' +
        '<div class="modal-topo">' +
          '<div>' +
            '<span class="kicker kicker-amber">Guia Docente • Física Teórica e Experimental I</span>' +
            '<h3 class="card-title" id="modal-tipos-guia-titulo">Tipos de Formulário &amp; Quando Usar</h3>' +
          '</div>' +
          '<button id="btn-fechar-tipos-guia" type="button" class="btn-fechar" aria-label="Fechar">✕</button>' +
        '</div>' +
        '<div class="callout callout-primary" style="font-size:0.82rem;">' +
          '<strong>Regra de ouro:</strong> no máximo <strong>1 Form rápido por aula comum</strong> (2 apenas na Aula Inaugural ou em dia de Bancada/TBL). Separe <em>pulso ao vivo</em> de <em>registro AF</em>.' +
        '</div>' +
        '<div id="tipos-guia-grid" class="tipos-grid"></div>' +
      '</div>';
    document.body.appendChild(guiaFundo);

    // Eventos
    fundo.addEventListener('click', fecharModais);
    document.getElementById('modal-turma-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    var btnVotForms = document.getElementById('btn-abrir-votacao-no-forms');
    if (btnVotForms) {
      btnVotForms.addEventListener('click', function () {
        fecharModais();
        if (window.CFIS_ELEICAO && typeof window.CFIS_ELEICAO.abrirRapida === 'function') {
          if (window.CFIS && typeof window.CFIS.autenticarProfessor === 'function') {
            window.CFIS.autenticarProfessor(function () { window.CFIS_ELEICAO.abrirRapida(); }, 'Votação Rápida');
          } else {
            window.CFIS_ELEICAO.abrirRapida();
          }
        }
      });
    }
    document.getElementById('btn-fechar-turma').addEventListener('click', fecharModais);
    document.getElementById('btn-abrir-tipos-forms').addEventListener('click', solicitarGuiaTipos);
    document.getElementById('form-nova-turma').addEventListener('submit', onSubmitNovaTurma);

    formsSenhaFundo.addEventListener('click', fecharModalFormsSenha);
    document.getElementById('modal-forms-senha-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-forms-senha').addEventListener('click', fecharModalFormsSenha);
    document.getElementById('form-forms-senha').addEventListener('submit', onSubmitSenhaForms);

    senhaFundo.addEventListener('click', fecharModalTiposSenha);
    document.getElementById('modal-tipos-senha-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-tipos-senha').addEventListener('click', fecharModalTiposSenha);
    document.getElementById('form-tipos-senha').addEventListener('submit', onSubmitSenhaTipos);

    guiaFundo.addEventListener('click', fecharModalTiposGuia);
    document.getElementById('modal-tipos-guia-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-tipos-guia').addEventListener('click', fecharModalTiposGuia);
    document.getElementById('btn-copiar-qr-link').addEventListener('click', function () {
      var link = (turmaAtivaResultados && (turmaAtivaResultados.shortUrl || turmaAtivaResultados.responderUrl))
        || document.getElementById('qr-link-texto').textContent || '';
      if (link && window.CFIS) window.CFIS.copiarTexto(link, 'Link do formulário copiado.');
    });
    document.getElementById('btn-ver-resultados-live').addEventListener('click', function () {
      if (turmaAtivaResultados) abrirResultadosAoVivo(turmaAtivaResultados);
    });

    resFundo.addEventListener('click', fecharResultadosAoVivo);
    document.getElementById('modal-live-caixa').addEventListener('click', function (e) { e.stopPropagation(); });
    document.getElementById('btn-fechar-live').addEventListener('click', fecharResultadosAoVivo);
    document.getElementById('btn-live-toggle-todos').addEventListener('click', alternarVisibilidadeTodos);
    document.getElementById('btn-live-atualizar').addEventListener('click', function () {
      if (turmaAtivaResultados) carregarResultadosAoVivo(turmaAtivaResultados);
    });
    document.getElementById('btn-live-pausar').addEventListener('click', alternarAutoRefresh);
  }

  function renderizarHistorico() {
    var lista = lerTurmas();
    var wrap = document.getElementById('turmas-historico-wrap');
    var cont = document.getElementById('turmas-historico-lista');
    if (!wrap || !cont) return;

    if (!lista.length) {
      wrap.style.display = 'none';
      return;
    }

    wrap.style.display = 'flex';
    cont.innerHTML = '';
    lista.slice(0, 5).forEach(function (t) {
      var row = document.createElement('div');
      row.className = 'turma-hist-item';
      row.innerHTML =
        '<div>' +
          '<strong>' + t.titulo + '</strong>' +
          '<div class="text-muted" style="font-size:0.72rem;">' + (t.modoDemo ? 'Demo local • ' : '') + (t.criadaEm || '') + '</div>' +
        '</div>' +
        '<div class="btn-row">' +
          '<button type="button" class="btn btn-outline btn-sm" data-acao="qr">QR</button>' +
          '<button type="button" class="btn btn-amber btn-sm" data-acao="live">Resultados</button>' +
          '<button type="button" class="btn btn-outline btn-sm" data-acao="excluir" style="color:var(--red);border-color:var(--red-border);" title="Mover para a Lixeira do Drive e remover da lista">Excluir</button>' +
        '</div>';
      row.querySelector('[data-acao="qr"]').addEventListener('click', function () { mostrarQR(t); });
      row.querySelector('[data-acao="live"]').addEventListener('click', function () { abrirResultadosAoVivo(t); });
      row.querySelector('[data-acao="excluir"]').addEventListener('click', function () { excluirTurma(t, this); });
      cont.appendChild(row);
    });
  }

  function removerDaListaLocal(formId) {
    var lista = lerTurmas().filter(function (item) { return item.formId !== formId; });
    salvarTurmas(lista);
    if (turmaAtivaResultados && turmaAtivaResultados.formId === formId) {
      turmaAtivaResultados = null;
      var qrBox = document.getElementById('turma-qr-resultado');
      if (qrBox) qrBox.style.display = 'none';
      var caixaModal = document.getElementById('modal-turma-caixa');
      if (caixaModal) caixaModal.classList.remove('qr-expandido');
    }
    renderizarHistorico();
  }

  function excluirTurma(turma, btnEl) {
    var msg = turma.modoDemo
      ? 'Remover este formulário de demonstração da lista?\n\n' + turma.titulo
      : 'Excluir este formulário?\n\n' + turma.titulo + '\n\nEle será movido para a Lixeira do Google Drive (reversível por 30 dias) e removido da lista.';
    var confirmarFn = (window.CFIS && window.CFIS.confirmar)
      ? window.CFIS.confirmar(msg, { titulo: 'Excluir formulário', confirmarTexto: 'Excluir', perigoso: true })
      : Promise.resolve(window.confirm(msg));
    confirmarFn.then(function (ok) {
      if (!ok) return;

      var urlApp = getWebAppUrl();
      if (turma.modoDemo || !urlApp) {
        removerDaListaLocal(turma.formId);
        if (window.CFIS) window.CFIS.mostrarAviso('Formulário removido da lista.');
        return;
      }

      if (btnEl) {
        btnEl.disabled = true;
        btnEl.textContent = '...';
      }

      fetch(urlApp, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ acao: 'excluir', formId: turma.formId })
      })
        .then(function (r) { return r.json(); })
        .then(function (resp) {
          if (!resp || !resp.ok) {
            throw new Error((resp && resp.erro) || 'Não foi possível excluir no Drive.');
          }
          removerDaListaLocal(turma.formId);
          if (window.CFIS) window.CFIS.mostrarAviso('Movido para a Lixeira do Drive e removido da lista.');
        })
        .catch(function (err) {
          var textoErro = String(err && err.message ? err.message : err);
          if (textoErro.indexOf('Informe turma, ano e campus') !== -1) {
            textoErro = 'Atualize o Apps Script para a nova versão de cfis-forms-gas.gs para ativar a exclusão no Drive.';
          }
          if (window.CFIS) window.CFIS.mostrarAviso('Erro ao excluir: ' + textoErro);
          if (btnEl) {
            btnEl.disabled = false;
            btnEl.textContent = 'Excluir';
          }
        });
    });
  }

  function aplicarTextoLink(turma) {
    var linkEl = document.getElementById('qr-link-texto');
    if (!linkEl) return;
    if (turma && turma.shortUrl) {
      linkEl.textContent = turma.shortUrl.replace(/^https?:\/\//i, '');
      linkEl.classList.add('qr-link-curto');
    } else if (turma) {
      linkEl.textContent = turma.responderUrl;
      linkEl.classList.remove('qr-link-curto');
    }
  }

  function salvarShortUrlLocal(formId, shortUrl) {
    var lista = lerTurmas();
    var mudou = false;
    lista.forEach(function (item) {
      if (item.formId === formId) {
        item.shortUrl = shortUrl;
        mudou = true;
      }
    });
    if (mudou) salvarTurmas(lista);
  }

  function encurtarNoNavegador(turma) {
    if (!turma || turma.modoDemo || turma.shortUrl || !turma.responderUrl) return;
    var enc = encodeURIComponent(turma.responderUrl);

    function concluir(urlCurta) {
      if (!urlCurta) return;
      turma.shortUrl = urlCurta;
      salvarShortUrlLocal(turma.formId, urlCurta);
      if (turmaAtivaResultados && turmaAtivaResultados.formId === turma.formId) {
        aplicarTextoLink(turma);
      }
    }

    fetch('https://is.gd/create.php?format=json&url=' + enc)
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (d) {
        if (d && d.shorturl && /^https?:\/\/is\.gd\//i.test(d.shorturl)) {
          concluir(d.shorturl.replace(/^http:\/\//i, 'https://'));
          return true;
        }
        return false;
      })
      .catch(function () { return false; })
      .then(function (ok) {
        if (ok) return;
        return fetch('https://da.gd/s?url=' + enc)
          .then(function (r) { return r.ok ? r.text() : ''; })
          .then(function (txt) {
            var u = String(txt || '').trim();
            if (/^https?:\/\/da\.gd\//i.test(u)) {
              concluir(u.replace(/^http:\/\//i, 'https://'));
              return true;
            }
            return false;
          })
          .catch(function () { return false; });
      })
      .then(function (ok2) {
        if (ok2) return;
        return fetch('https://v.gd/create.php?format=json&url=' + enc)
          .then(function (r) { return r.ok ? r.json() : null; })
          .then(function (d) {
            if (d && d.shorturl && /^https?:\/\/v\.gd\//i.test(d.shorturl)) {
              concluir(d.shorturl.replace(/^http:\/\//i, 'https://'));
            }
          })
          .catch(function () {});
      });
  }

  function mostrarQR(turma) {
    turmaAtivaResultados = turma;
    var box = document.getElementById('turma-qr-resultado');
    var caixa = document.getElementById('modal-turma-caixa');
    if (!box) return;
    if (caixa) caixa.classList.add('qr-expandido');
    box.style.display = 'flex';
    document.getElementById('qr-turma-badge').textContent = turma.titulo;
    document.getElementById('qr-turma-sub').textContent = turma.modoDemo
      ? 'QR Code de demonstração — pronto para testar leitura'
      : 'Escaneie com a câmera do celular para responder';
    aplicarTextoLink(turma);
    var a = document.getElementById('btn-abrir-qr-link');
    a.href = turma.responderUrl;

    if (!turma.shortUrl) {
      encurtarNoNavegador(turma);
    }

    var canvas = document.getElementById('canvas-qr-turma');
    if (window.CFIS_QR && canvas) {
      try {
        var tam = Math.min(460, Math.max(280, Math.floor(Math.min(window.innerWidth * 0.72, window.innerHeight * 0.56))));
        window.CFIS_QR.renderCanvas(canvas, turma.responderUrl, tam);
      } catch (e) {
        if (window.CFIS) window.CFIS.mostrarAviso('Erro ao renderizar QR Code: ' + e.message);
      }
    }
    setTimeout(function () {
      try { box.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (ignore) {}
    }, 60);
  }

  function onSubmitNovaTurma(ev) {
    ev.preventDefault();
    var turma = document.getElementById('turma-nome').value.trim();
    var ano = document.getElementById('turma-ano').value.trim();
    var campus = document.getElementById('turma-campus').value.trim();
    var tipo = document.getElementById('turma-tipo').value;
    var erro = document.getElementById('turma-erro');
    var btn = document.getElementById('btn-gerar-turma');

    if (!turma || !ano || !campus) {
      erro.textContent = 'Preencha Turma, Ano/Semestre e Campus.';
      erro.style.display = 'block';
      return;
    }
    erro.style.display = 'none';

    var titulo = 'CFIS • ' + tipo + ' • ' + turma + ' • ' + ano + ' • ' + campus;
    var urlApp = getWebAppUrl();

    if (!urlApp) {
      var slug = (turma + '-' + ano + '-' + campus).toLowerCase().replace(/[^a-z0-9]+/g, '-');
      var novaDemo = {
        formId: 'demo-' + slug + '-' + Date.now().toString(36),
        titulo: titulo,
        turma: turma,
        ano: ano,
        campus: campus,
        tipo: tipo,
        responderUrl: 'https://forms.gle/demo-cfis-' + slug,
        editUrl: '',
        modoDemo: true,
        criadaEm: new Date().toLocaleDateString('pt-BR')
      };
      var listaD = lerTurmas();
      listaD.unshift(novaDemo);
      salvarTurmas(listaD);
      mostrarQR(novaDemo);
      renderizarHistorico();
      if (window.CFIS) window.CFIS.mostrarAviso('Formulário de demonstração gerado!');
      return;
    }

    btn.disabled = true;
    btn.textContent = 'Criando formulário...';

    fetch(urlApp, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ turma: turma, ano: ano, campus: campus, tipo: tipo })
    })
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok || !resp.responderUrl) {
          throw new Error((resp && resp.erro) || 'Resposta inválida do Web App.');
        }
        var nova = {
          formId: resp.formId,
          titulo: resp.title || titulo,
          turma: turma,
          ano: ano,
          campus: campus,
          tipo: tipo,
          responderUrl: resp.responderUrl,
          shortUrl: resp.shortUrl || '',
          editUrl: resp.editUrl || '',
          modoDemo: false,
          criadaEm: new Date().toLocaleDateString('pt-BR')
        };
        var lista = lerTurmas();
        lista.unshift(nova);
        salvarTurmas(lista);
        mostrarQR(nova);
        renderizarHistorico();
        if (window.CFIS) window.CFIS.mostrarAviso('Formulário criado com sucesso!');
      })
      .catch(function (err) {
        erro.textContent = 'Não foi possível criar no Web App: ' + err.message;
        erro.style.display = 'block';
      })
      .finally(function () {
        btn.disabled = false;
        btn.textContent = 'Gerar Formulário & QR Code';
      });
  }

  /* =======================================================================
     RESULTADOS EM TEMPO REAL (BARRAS HORIZONTAIS & PIZZA EM CANVAS HiDPI)
     ======================================================================= */
  function abrirResultadosAoVivo(turma) {
    garantirModais();
    turmaAtivaResultados = turma;
    ultimoDadosLive = null;
    graficosOcultos = {};
    var regra = obterRegraProjecao(turma.tipo);
    document.getElementById('live-titulo').textContent = turma.titulo;
    document.getElementById('live-kicker').textContent = turma.modoDemo
      ? 'Resultados em Tempo Real • Demonstração Local'
      : 'Resultados em Tempo Real • Google Forms';
    document.getElementById('modal-live-fundo').classList.add('aberto');

    var btnToggle = document.getElementById('btn-live-toggle-todos');
    var btnAtualizar = document.getElementById('btn-live-atualizar');
    var btnPausar = document.getElementById('btn-live-pausar');

    if (!regra.aoVivo) {
      pararAutoRefresh();
      if (btnToggle) btnToggle.style.display = 'none';
      if (btnAtualizar) btnAtualizar.style.display = 'none';
      if (btnPausar) btnPausar.style.display = 'none';
      var meta = document.getElementById('live-meta');
      if (meta) meta.textContent = 'Formulário sigiloso — projeção ao vivo desativada.';
      var grid = document.getElementById('live-graficos-grid');
      if (grid) {
        var linkEdit = turma.editUrl
          ? '<a href="' + turma.editUrl + '" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm" style="margin-top:0.5rem;">Abrir respostas no Google Forms</a>'
          : '';
        grid.innerHTML =
          '<div class="card" style="grid-column:1 / -1;text-align:center;padding:1.6rem;">' +
            '<span class="kicker kicker-amber">Privacidade &amp; Integridade</span>' +
            '<h4 class="card-title" style="margin-top:0.25rem;">Este formulário não é projetado ao vivo</h4>' +
            '<p class="text-sec" style="max-width:560px;margin:0.4rem auto 0;">' +
              'As respostas de <strong>' + turma.tipo + '</strong> ficam protegidas apenas para o docente no Google Forms / Planilha.' +
            '</p>' +
            linkEdit +
          '</div>';
      }
      return;
    }

    if (btnToggle) btnToggle.style.display = '';
    if (btnAtualizar) btnAtualizar.style.display = '';
    if (btnPausar) btnPausar.style.display = '';

    iniciarAutoRefresh();
    carregarResultadosAoVivo(turma);
  }

  function atualizarBotaoToggleTodos(totalPerguntas) {
    var btn = document.getElementById('btn-live-toggle-todos');
    if (!btn) return;
    if (!totalPerguntas) {
      btn.textContent = 'Ocultar gráficos';
      return;
    }
    var todosOcultos = true;
    for (var i = 0; i < totalPerguntas; i++) {
      if (!graficosOcultos[i]) {
        todosOcultos = false;
        break;
      }
    }
    btn.textContent = todosOcultos ? 'Revelar gráficos' : 'Ocultar gráficos';
  }

  function alternarVisibilidadeTodos() {
    if (!ultimoDadosLive || !ultimoDadosLive.perguntas) return;
    var total = ultimoDadosLive.perguntas.length;
    var todosOcultos = true;
    for (var i = 0; i < total; i++) {
      if (!graficosOcultos[i]) {
        todosOcultos = false;
        break;
      }
    }
    for (var j = 0; j < total; j++) {
      graficosOcultos[j] = !todosOcultos;
    }
    renderizarPainelGraficos(ultimoDadosLive);
  }

  function fecharResultadosAoVivo() {
    pararAutoRefresh();
    var f = document.getElementById('modal-live-fundo');
    if (f) f.classList.remove('aberto');
  }

  function iniciarAutoRefresh() {
    pararAutoRefresh();
    var btn = document.getElementById('btn-live-pausar');
    if (btn) btn.textContent = 'Pausar (10s)';
    timerAutoRefresh = setInterval(function () {
      if (turmaAtivaResultados) carregarResultadosAoVivo(turmaAtivaResultados);
    }, 10000);
  }

  function pararAutoRefresh() {
    if (timerAutoRefresh) {
      clearInterval(timerAutoRefresh);
      timerAutoRefresh = null;
    }
    var btn = document.getElementById('btn-live-pausar');
    if (btn) btn.textContent = 'Retomar (10s)';
  }

  function alternarAutoRefresh() {
    if (timerAutoRefresh) pararAutoRefresh();
    else iniciarAutoRefresh();
  }

  function carregarResultadosAoVivo(turma) {
    var meta = document.getElementById('live-meta');
    var urlApp = getWebAppUrl();

    if (turma.modoDemo || !urlApp) {
      var dadosDemo = gerarDadosDemo(turma);
      renderizarPainelGraficos(dadosDemo);
      if (meta) meta.textContent = dadosDemo.totalRespostas + ' respostas simuladas • Atualizado às ' + dadosDemo.atualizadoEm;
      return;
    }

    if (meta) meta.textContent = 'Consultando respostas no Google Forms...';
    var sep = urlApp.indexOf('?') === -1 ? '?' : '&';
    fetch(urlApp + sep + 'formId=' + encodeURIComponent(turma.formId) + '&t=' + Date.now())
      .then(function (r) { return r.json(); })
      .then(function (resp) {
        if (!resp || !resp.ok) throw new Error((resp && resp.erro) || 'Falha ao ler respostas.');
        renderizarPainelGraficos(resp);
        if (meta) meta.textContent = (resp.totalRespostas || 0) + ' respostas • Atualizado às ' + new Date().toLocaleTimeString('pt-BR');
      })
      .catch(function (err) {
        if (meta) meta.textContent = 'Erro ao atualizar: ' + err.message;
      });
  }

  function renderizarPainelGraficos(dados) {
    var grid = document.getElementById('live-graficos-grid');
    if (!grid) return;
    ultimoDadosLive = dados;
    grid.innerHTML = '';

    var perguntas = dados.perguntas || [];
    var regra = obterRegraProjecao(turmaAtivaResultados && turmaAtivaResultados.tipo);

    // Inicializa estado oculto/revelado na primeira renderização deste modal
    perguntas.forEach(function (_p, idx) {
      if (graficosOcultos[idx] === undefined) {
        graficosOcultos[idx] = !!regra.ocultoInicial;
      }
    });
    atualizarBotaoToggleTodos(perguntas.length);

    perguntas.forEach(function (p, idx) {
      var estaOculto = !!graficosOcultos[idx];
      var card = document.createElement('div');
      card.className = 'card';
      card.style.padding = '1rem';

      var topo = document.createElement('div');
      topo.className = 'live-card-topo';

      var titulo = document.createElement('h4');
      titulo.className = 'card-title';
      titulo.style.fontSize = '0.94rem';
      titulo.style.margin = '0';
      titulo.textContent = (idx + 1) + '. ' + p.titulo;
      topo.appendChild(titulo);

      var btnItem = document.createElement('button');
      btnItem.type = 'button';
      btnItem.className = 'btn btn-outline btn-sm';
      btnItem.textContent = estaOculto ? 'Revelar' : 'Ocultar';
      btnItem.setAttribute('aria-pressed', estaOculto ? 'true' : 'false');
      btnItem.addEventListener('click', function () {
        graficosOcultos[idx] = !graficosOcultos[idx];
        renderizarPainelGraficos(dados);
      });
      topo.appendChild(btnItem);
      card.appendChild(topo);

      var opcoes = (p.opcoes || []).slice();
      var somaRespostas = opcoes.reduce(function (s, o) { return s + (o.count || 0); }, 0);

      if (estaOculto) {
        var boxOculto = document.createElement('div');
        boxOculto.className = 'live-oculto-box';
        boxOculto.innerHTML =
          '<span style="font-size:0.86rem;font-weight:700;color:var(--primary);">Gráfico oculto</span>' +
          '<span class="text-muted" style="font-size:0.78rem;">' + somaRespostas + ' resposta(s) registrada(s)</span>';
        var btnRev = document.createElement('button');
        btnRev.type = 'button';
        btnRev.className = 'btn btn-amber btn-sm';
        btnRev.textContent = 'Revelar resultado';
        btnRev.addEventListener('click', function () {
          graficosOcultos[idx] = false;
          renderizarPainelGraficos(dados);
        });
        boxOculto.appendChild(btnRev);
        card.appendChild(boxOculto);
        grid.appendChild(card);
        return;
      }

      var canvas = document.createElement('canvas');
      canvas.style.width = '100%';
      canvas.style.height = 'auto';
      canvas.style.display = 'block';
      card.appendChild(canvas);
      grid.appendChild(card);

      var w = 420;
      var h = 230;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      var ctx = canvas.getContext('2d');
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);

      if (!opcoes.length) {
        ctx.fillStyle = '#64748B';
        ctx.font = '600 13px sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('Ainda sem respostas para esta pergunta.', w / 2, h / 2);
      } else if (p.tipo === 'pizza') {
        desenharPizza(ctx, w, h, opcoes);
      } else {
        desenharBarras(ctx, w, h, opcoes);
      }

      if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
        window.CFIS.desenharMarcaDagua(ctx, w, h);
      }
    });
  }

  function desenharPizza(ctx, w, h, opcoes) {
    var total = opcoes.reduce(function (s, o) { return s + (o.count || 0); }, 0) || 1;
    var cx = 96;
    var cy = 104;
    var r = 72;
    var ang = -Math.PI / 2;

    opcoes.forEach(function (o, i) {
      var frac = (o.count || 0) / total;
      var sweep = frac * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, r, ang, ang + sweep);
      ctx.closePath();
      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fill();
      ctx.strokeStyle = '#FFFFFF';
      ctx.lineWidth = 2;
      ctx.stroke();
      ang += sweep;
    });

    // Rosca interna sutil
    ctx.beginPath();
    ctx.arc(cx, cy, r * 0.42, 0, Math.PI * 2);
    ctx.fillStyle = '#FFFFFF';
    ctx.fill();
    ctx.fillStyle = '#1E293B';
    ctx.font = '800 14px ui-monospace, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(total), cx, cy);

    // Legenda à direita
    var lx = 188;
    var ly = 42;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    opcoes.slice(0, 6).forEach(function (o, i) {
      var pct = Math.round(((o.count || 0) / total) * 100);
      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fillRect(lx, ly - 5, 11, 11);
      ctx.fillStyle = '#1E293B';
      ctx.font = '600 11.5px -apple-system, sans-serif';
      var lbl = String(o.label).slice(0, 22);
      ctx.fillText(lbl, lx + 16, ly);
      ctx.fillStyle = '#475569';
      ctx.font = '700 10.5px ui-monospace, monospace';
      ctx.fillText(o.count + ' (' + pct + '%)', lx + 16, ly + 13);
      ly += 30;
    });
  }

  function desenharBarras(ctx, w, h, opcoes) {
    var maxVal = Math.max.apply(null, opcoes.map(function (o) { return o.count || 0; })) || 1;
    var padL = 155;
    var padR = 48;
    var padT = 18;
    var barArea = w - padL - padR;
    var step = Math.min(34, (h - padT - 26) / opcoes.length);
    var barH = Math.max(12, step * 0.62);

    opcoes.slice(0, 6).forEach(function (o, i) {
      var y = padT + i * step + (step - barH) / 2;
      var bw = Math.max(4, ((o.count || 0) / maxVal) * barArea);

      ctx.fillStyle = '#1E293B';
      ctx.font = '600 11px -apple-system, sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      ctx.fillText(String(o.label).slice(0, 24), padL - 8, y + barH / 2);

      ctx.fillStyle = '#F1F5F9';
      ctx.fillRect(padL, y, barArea, barH);

      ctx.fillStyle = CORES_GRAF[i % CORES_GRAF.length];
      ctx.fillRect(padL, y, bw, barH);

      ctx.fillStyle = '#1E293B';
      ctx.font = '800 11px ui-monospace, monospace';
      ctx.textAlign = 'left';
      ctx.fillText(String(o.count || 0), padL + bw + 6, y + barH / 2);
    });
  }

  function abrirModalFormsDireto() {
    var aviso = document.getElementById('turma-aviso-modo');
    if (aviso) aviso.style.display = getWebAppUrl() ? 'none' : 'block';
    document.getElementById('turma-erro').style.display = 'none';
    renderizarHistorico();
    document.getElementById('modal-turma-fundo').classList.add('aberto');
    setTimeout(function () {
      var inp = document.getElementById('turma-nome');
      if (inp) inp.focus();
    }, 60);
  }

  function fecharModalFormsSenha() {
    var f = document.getElementById('modal-forms-senha-fundo');
    if (f) f.classList.remove('aberto');
  }

  function onSubmitSenhaForms(ev) {
    ev.preventDefault();
    var inp = document.getElementById('inp-forms-senha');
    var erro = document.getElementById('forms-senha-erro');
    if (validarSenhaDocente(inp && inp.value)) {
      formsDesbloqueado = true;
      fecharModalFormsSenha();
      abrirModalFormsDireto();
    } else if (erro) {
      erro.textContent = 'Senha incorreta.';
      erro.style.display = 'block';
      if (inp) { inp.value = ''; inp.focus(); }
    }
  }

  function abrirModal() {
    garantirModais();
    if (!formsDesbloqueado) {
      var erro = document.getElementById('forms-senha-erro');
      var inp = document.getElementById('inp-forms-senha');
      if (erro) erro.style.display = 'none';
      if (inp) inp.value = '';
      document.getElementById('modal-forms-senha-fundo').classList.add('aberto');
      setTimeout(function () { if (inp) inp.focus(); }, 60);
      return;
    }
    abrirModalFormsDireto();
  }

  function solicitarGuiaTipos() {
    garantirModais();
    if (tiposDesbloqueado) {
      abrirModalTiposGuia();
      return;
    }
    var erro = document.getElementById('tipos-senha-erro');
    var inp = document.getElementById('inp-tipos-senha');
    if (erro) erro.style.display = 'none';
    if (inp) inp.value = '';
    document.getElementById('modal-tipos-senha-fundo').classList.add('aberto');
    setTimeout(function () { if (inp) inp.focus(); }, 60);
  }

  function fecharModalTiposSenha() {
    var f = document.getElementById('modal-tipos-senha-fundo');
    if (f) f.classList.remove('aberto');
  }

  function onSubmitSenhaTipos(ev) {
    ev.preventDefault();
    var inp = document.getElementById('inp-tipos-senha');
    var erro = document.getElementById('tipos-senha-erro');
    if (validarSenhaDocente(inp && inp.value)) {
      tiposDesbloqueado = true;
      fecharModalTiposSenha();
      abrirModalTiposGuia();
    } else if (erro) {
      erro.textContent = 'Senha incorreta.';
      erro.style.display = 'block';
      if (inp) { inp.value = ''; inp.focus(); }
    }
  }

  function abrirModalTiposGuia() {
    garantirModais();
    var grid = document.getElementById('tipos-guia-grid');
    if (grid) {
      grid.innerHTML = '';
      GUIA_TIPOS_FORMS.forEach(function (item) {
        var card = document.createElement('div');
        card.className = 'tipo-card';
        card.innerHTML =
          '<div class="tipo-card-topo">' +
            '<h4 class="card-title" style="font-size:0.96rem;margin:0;">' + item.valor + '</h4>' +
            '<span class="badge ' + item.projecaoClasse + '">' + item.projecao + '</span>' +
          '</div>' +
          '<div class="tipo-meta">' +
            '<span><strong>Momento:</strong> ' + item.momento + '</span>' +
            '<span><strong>Duração:</strong> ' + item.duracao + ' • ' + item.identificado + '</span>' +
          '</div>' +
          '<p class="text-sec" style="font-size:0.82rem;margin:0;">' + item.oQueFaz + '</p>' +
          '<div class="tipo-dica"><strong>Dica:</strong> ' + item.dica + '</div>' +
          '<button type="button" class="btn btn-outline btn-sm" style="align-self:flex-start;margin-top:auto;">Selecionar este tipo</button>';
        card.querySelector('button').addEventListener('click', function () {
          var sel = document.getElementById('turma-tipo');
          if (sel) sel.value = item.valor;
          fecharModalTiposGuia();
          if (window.CFIS) window.CFIS.mostrarAviso('Tipo selecionado: ' + item.valor);
        });
        grid.appendChild(card);
      });
    }
    document.getElementById('modal-tipos-guia-fundo').classList.add('aberto');
  }

  function fecharModalTiposGuia() {
    var f = document.getElementById('modal-tipos-guia-fundo');
    if (f) f.classList.remove('aberto');
  }

  function fecharModais() {
    var f = document.getElementById('modal-turma-fundo');
    if (f) f.classList.remove('aberto');
    fecharModalFormsSenha();
    fecharModalTiposSenha();
    fecharModalTiposGuia();
    fecharResultadosAoVivo();
  }

  window.CFIS_TURMAS = {
    abrirModal: abrirModal,
    fecharModais: fecharModais,
    abrirResultadosAoVivo: abrirResultadosAoVivo
  };

  document.addEventListener('DOMContentLoaded', function () {
    document.addEventListener('click', function (ev) {
      var btn = ev.target && ev.target.closest ? ev.target.closest('[data-abrir-nova-turma]') : null;
      if (btn) {
        ev.preventDefault();
        abrirModal();
      }
    });
  });
})();
