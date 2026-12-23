/* =========================================================================
   CFIS — Central de Física • Estrutura Curricular (Unidades e Módulos M0–M9)
   Prof. Dr. Pedro Ivo Brasil
   
   Como personalizar rapidamente:
   - perfilAtivo: escolha qual arranjo curricular será exibido:
       '2027-integrada' → Física Teórica e Experimental I (U1, U2, U3 completas)
       'teorica'        → Apenas foco conceitual/matemático (M0–M9)
       'experimental'   → Ordem das práticas do Cronograma Exp. (Aulas 1–7)
       'completo'       → Acervo integral (todos os módulos e unidades)
     (Também é possível testar via URL: index.html?perfil=experimental)
   - exibirOdsNaInterface: false → mantém os códigos ODS apenas como metadado
     interno (para uso futuro em modo docente ou relatório institucional).
   - visivel: false  → oculta a Unidade ou Módulo da grade e do menu lateral.
   - liberado: true  → controla o estado inicial do cadeado (o professor pode
                       abrir/fechar localmente em sala com a senha).
   - laboratorioAtivo: true → indica se o módulo possui simulação/bancada ativa.
   ========================================================================= */
(function () {
  'use strict';

  var PERFIL_PADRAO = '2027-integrada';

  var UNIDADES_BASE = [
      {
        id: 'u1',
        numero: 1,
        titulo: 'Fundamentos & Cinemática 1D',
        descricao: 'Grandezas físicas, SI, metrologia, análise dimensional, movimentos retilíneos e derivadas aplicadas.',
        visivel: true,
        liberado: true,
        modulos: [
          {
            id: 'm0',
            codigo: 'M0',
            titulo: 'Introdução à Física, SI, Ordem de Grandeza & Metrologia',
            resumo: 'Sistema Internacional, notação científica, algarismos significativos e propagação de incertezas.',
            arquivo: 'modulos/m0-metrologia.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Paquímetro & Micrômetro / Incertezas',
            presetLab: '',
            ods: ['ODS 4', 'ODS 6', 'ODS 12', 'ODS 14'],
            tbl: ''
          },
          {
            id: 'm1',
            codigo: 'M1',
            titulo: 'Análise Dimensional ("Momento LEGO")',
            resumo: 'Consistência de equações físicas, dimensões fundamentais [M], [L], [T] e modelagem por escalas.',
            arquivo: 'modulos/m1-dimensional.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: '',
            presetLab: '',
            ods: ['ODS 4'],
            tbl: ''
          },
          {
            id: 'm2',
            codigo: 'M2',
            titulo: 'Introdução à Cinemática & MRU',
            resumo: 'Referencial, deslocamento, velocidade escalar média, função horária s(t), gráficos e ponto de encontro.',
            arquivo: 'modulos/m2-mru.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Trilho de Ar / Tubo de Viscosidade',
            presetLab: 'mru',
            ods: ['ODS 4', 'ODS 6', 'ODS 7', 'ODS 9', 'ODS 12'],
            tbl: ''
          },
          {
            id: 'm3',
            codigo: 'M3',
            titulo: 'MUV & Análise Gráfica',
            resumo: 'Aceleração escalar, equações horárias, Torricelli, leitura de áreas e inclinações em gráficos.',
            arquivo: 'modulos/m3-muv.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Plano Inclinado + Smartphone/Phyphox',
            presetLab: 'mruv',
            ods: ['ODS 3', 'ODS 5', 'ODS 9', 'ODS 15'],
            tbl: 'TBL Usain Bolt'
          },
          {
            id: 'm4',
            codigo: 'M4',
            titulo: 'Derivadas na Cinemática & Otimização',
            resumo: 'Velocidade e aceleração instantâneas como derivadas, máximos, mínimos e interpretação física.',
            arquivo: 'modulos/m4-derivadas.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Análise de Perfis de Velocidade',
            presetLab: 'mruv',
            ods: ['ODS 7'],
            tbl: ''
          }
        ]
      },
      {
        id: 'u2',
        numero: 2,
        titulo: 'Movimentos 2D & Circular',
        descricao: 'Queda livre, lançamentos vertical, horizontal e oblíquo, vetores e cinemática rotacional.',
        visivel: true,
        liberado: true,
        modulos: [
          {
            id: 'm5',
            codigo: 'M5',
            titulo: 'Queda Livre, Lançamento Vertical e Horizontal',
            resumo: 'Aceleração gravitacional, independência de movimentos e tempo de voo.',
            arquivo: 'modulos/m5-queda-livre.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Tempo de Reação com Régua',
            presetLab: 'queda',
            ods: ['ODS 14', 'ODS 15'],
            tbl: 'TBL Espirro'
          },
          {
            id: 'm6',
            codigo: 'M6',
            titulo: 'Vetores & Lançamento Oblíquo',
            resumo: 'Decomposição vetorial, trigonometria aplicada, trajetória parabólica, alcance e altura máxima.',
            arquivo: 'modulos/m6-obliquo.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Alvo Balístico',
            presetLab: '',
            ods: ['ODS 3', 'ODS 9', 'ODS 14', 'ODS 15'],
            tbl: ''
          },
          {
            id: 'm9',
            codigo: 'M9',
            titulo: 'Movimento Circular (MCU), Polias e Engrenagens',
            resumo: 'Velocidade angular, período, frequência, aceleração centrípeta e transmissão de movimento.',
            arquivo: 'modulos/m9-circular.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Polias / Pêndulo Cônico',
            presetLab: '',
            ods: ['ODS 9'],
            tbl: ''
          }
        ]
      },
      {
        id: 'u3',
        numero: 3,
        titulo: 'Dinâmica',
        descricao: 'Leis de Newton, diagramas de corpo livre, molas, polias, atrito e plano inclinado.',
        visivel: true,
        liberado: true,
        modulos: [
          {
            id: 'm7',
            codigo: 'M7',
            titulo: 'Leis de Newton, Sistemas de Blocos, Polias e Lei de Hooke',
            resumo: 'Força resultante, massa, peso, tração, normal, sistemas acoplados e elasticidade linear.',
            arquivo: 'modulos/m7-newton.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Lei de Hooke / Máquina de Atwood',
            presetLab: 'hooke',
            ods: ['ODS 9'],
            tbl: 'TBL Mars 2020 & Homem-Aranha'
          },
          {
            id: 'm8',
            codigo: 'M8',
            titulo: 'Força de Atrito & Plano Inclinado',
            resumo: 'Atrito estático e cinético, decomposição de forças em rampas e ângulo limite μe = tan θ.',
            arquivo: 'modulos/m8-atrito.html',
            status: 'pronto',
            visivel: true,
            liberado: true,
            laboratorioAtivo: true,
            labResumo: 'Ângulo Limite (μe = tan θ)',
            presetLab: '',
            ods: ['ODS 9', 'ODS 10', 'ODS 15'],
            tbl: ''
          }
        ]
      }
  ];

  var PERFIS = {
    '2027-integrada': {
      nome: 'Física Teórica e Experimental I',
      ano: '2027',
      descricao: 'Grade unificada com teoria, simulações virtuais e práticas experimentais.',
      ordemUnidades: null
    },
    'completo': {
      nome: 'CFIS — Acervo Completo (Teoria + Experimental)',
      ano: '2027',
      descricao: 'Todos os módulos e unidades disponíveis para estudo, monitoria e revisão.',
      ordemUnidades: null
    },
    'teorica': {
      nome: 'Física Teórica I',
      ano: '2027',
      descricao: 'Trilha conceitual e matemática (M0–M9) sem destaque de roteiros experimentais.',
      ocultarLabResumo: true,
      ordemUnidades: null
    },
    'experimental': {
      nome: 'Física Experimental I',
      ano: '2026/2027',
      descricao: 'Trilha alinhada ao Cronograma Expandido de Práticas (Aulas 1 a 7).',
      ordemUnidades: [
        {
          id: 'exp-u1',
          numero: 1,
          titulo: 'Metrologia & Cinemática Experimental',
          descricao: 'Grandezas, SI, paquímetro, micrômetro, MRU e MRUV em bancada.',
          visivel: true,
          liberado: true,
          modulos: ['m0', 'm2', 'm3']
        },
        {
          id: 'exp-u2',
          numero: 2,
          titulo: 'Lançamentos & Plano Inclinado',
          descricao: 'Lançamento horizontal, lançamento oblíquo e dinâmica em plano inclinado.',
          visivel: true,
          liberado: true,
          modulos: ['m5', 'm6', 'm8']
        }
      ]
    }
  };

  var REVISAO_POR_MODULO = {
    m0: {
      sintese: [
        'Toda medida exige <strong>valor + unidade (SI)</strong> e incerteza coerente com o instrumento.',
        'Notação científica: $N = a \\times 10^n$ ($1 \\le |a| < 10$); corte da ordem de grandeza em $\\sqrt{10} \\approx 3{,}16$.',
        'Incerteza da média em $n$ repetições: $\\sigma_{\\bar{x}} = s/\\sqrt{n}$.'
      ],
      resgate: [
        '<strong>Potências de 10:</strong> $10^a \\cdot 10^b = 10^{a+b}$ e $10^a / 10^b = 10^{a-b}$.',
        '<strong>Área e volume:</strong> $1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$ e $1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3 = 1.000\\,\\text{L}$.',
        '<strong>Proporção:</strong> sempre confira se as duas grandezas estão na mesma unidade antes de dividir ou multiplicar.'
      ]
    },
    m1: {
      sintese: [
        'As dimensões fundamentais da mecânica são $[M]$, $[L]$ e $[T]$.',
        'Em toda equação física válida, os dois lados devem ter exatamente a <strong>mesma dimensão</strong>.'
      ],
      resgate: [
        '<strong>Propriedades de expoentes:</strong> $(x^a)^b = x^{a\\cdot b}$ e $x^{-1} = 1/x$.',
        '<strong>Constantes puras:</strong> números sem unidade (ex.: $\\tfrac{1}{2}$, $\\pi$) têm dimensão $[1]$.'
      ]
    },
    m2: {
      sintese: [
        'Velocidade média: $v_m = \\Delta s / \\Delta t$; conversão rápida $\\text{km/h} \\div 3{,}6 = \\text{m/s}$.',
        'No MRU: $s(t) = s_0 + vt$, inclinação de $s \\times t$ é $v$ e área de $v \\times t$ é $\\Delta s$.'
      ],
      resgate: [
        '<strong>Isolar incógnita:</strong> em $v = \\Delta s/\\Delta t$, temos $\\Delta s = v\\,\\Delta t$ e $\\Delta t = \\Delta s/v$.',
        '<strong>Equação da reta:</strong> $y = ax + b$, onde $a$ é a inclinação (coeficiente angular) e $b$ é o corte no eixo vertical.'
      ]
    },
    m3: {
      sintese: [
        'No MUV ($a$ constante): $v(t) = v_0 + at$, $s(t) = s_0 + v_0t + \\tfrac{1}{2}at^2$ e $v^2 = v_0^2 + 2a\\Delta s$.',
        'Inclinação de $v \\times t$ é $a$; área de $v \\times t$ é $\\Delta s$.'
      ],
      resgate: [
        '<strong>Diferença entre $\\text{m/s}$ e $\\text{m/s}^2$:</strong> aceleração mede quanto a velocidade muda por segundo.',
        '<strong>Área de figuras:</strong> retângulo ($b\\cdot h$), triângulo ($\\frac{b\\cdot h}{2}$) e trapézio ($\\frac{(B+b)\\cdot h}{2}$).'
      ]
    },
    m4: {
      sintese: [
        'Derivada é a inclinação instantânea da tangente: $v(t) = ds/dt$ e $a(t) = dv/dt$.',
        'Pontos de máximo/mínimo ocorrem onde a derivada primeira se anula ($df/dt = 0$).'
      ],
      resgate: [
        '<strong>Regra da potência:</strong> $\\frac{d}{dt}(t^n) = n\\,t^{n-1}$ e derivada de constante é $0$.',
        '<strong>Inclinação e sinal:</strong> derivada positiva = função crescente; negativa = decrescente.'
      ]
    },
    m5: {
      sintese: [
        'Na queda livre: $h = \\tfrac{1}{2}gt^2$ e $t = \\sqrt{2h/g}$ (tempo de queda depende da altura, não da massa).',
        'No lançamento horizontal, os movimentos em $x$ (MRU) e em $y$ (queda livre) são <strong>independentes</strong>.'
      ],
      resgate: [
        '<strong>Raiz quadrada:</strong> para isolar $t$ em $h = \\tfrac{1}{2}gt^2$, primeiro multiplique por $2$, divida por $g$ e só depois tire a raiz.',
        '<strong>Convenção de sinal:</strong> escolha um sentido positivo (ex.: para baixo ou para cima) e mantenha-o em toda a conta.'
      ]
    },
    m6: {
      sintese: [
        'Decomposição vetorial: $v_{0x} = v_0\\cos\\theta$ (MRU) e $v_{0y} = v_0\\sin\\theta$ (MUV).',
        'Mesmo nível: $A = \\frac{v_0^2}{g}\\sin(2\\theta)$ (máximo em $45^\\circ$ sem arrasto; simetria em $30^\\circ/60^\\circ$).'
      ],
      resgate: [
        '<strong>Triângulo retângulo:</strong> $\\sin\\theta = \\frac{\\text{cat. op.}}{\\text{hip.}}$, $\\cos\\theta = \\frac{\\text{cat. adj.}}{\\text{hip.}}$ e Pitágoras $v^2 = v_x^2 + v_y^2$.',
        '<strong>Ângulos notáveis:</strong> $\\sin 30^\\circ = \\cos 60^\\circ = 0{,}5$; $\\sin 45^\\circ = \\cos 45^\\circ \\approx 0{,}71$; $\\sin 60^\\circ = \\cos 30^\\circ \\approx 0{,}87$.'
      ]
    },
    m7: {
      sintese: [
        'Segunda Lei de Newton: $\\vec{F}_R = m\\vec{a}$; peso $P = mg$; força elástica (Hooke) $F = k\\Delta x$.',
        'Em sistemas acoplados, desenhe o <strong>Diagrama de Corpo Livre (DCL)</strong> de cada corpo antes de somar as equações.'
      ],
      resgate: [
        '<strong>Unidade de força:</strong> $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$ (sempre use massa em $\\text{kg}$ e aceleração em $\\text{m/s}^2$).',
        '<strong>Sistemas lineares:</strong> somar as equações dos blocos cancela a tração interna $T$ e facilita achar $a$.'
      ]
    },
    m8: {
      sintese: [
        'Atrito estático máximo $f_{at,e,\\max} = \\mu_e N$ e cinético $f_{at,c} = \\mu_c N$.',
        'Plano inclinado: $P_x = mg\\sin\\theta$, $N = mg\\cos\\theta$ e no ângulo limite $\\mu_e = \\tan\\theta_{\\lim}$.'
      ],
      resgate: [
        '<strong>Normal em rampas:</strong> na rampa, $N \\neq mg$; vale $N = mg\\cos\\theta$ (quando não há outras forças verticais).',
        '<strong>Tangente:</strong> $\\tan\\theta = \\sin\\theta / \\cos\\theta$ (útil para achar $\\mu_e$ a partir de $\\theta_{\\lim}$).'
      ]
    },
    m9: {
      sintese: [
        'Relações no MCU: $\\omega = 2\\pi f = 2\\pi/T$, $v = \\omega R$ e aceleração centrípeta $a_c = v^2/R = \\omega^2 R$.',
        'Polias acopladas por correia compartilham $v$; engrenagens/eixos coaxiais compartilham $\\omega$.'
      ],
      resgate: [
        '<strong>Período e frequência:</strong> $f = 1/T$; converta $\\text{rpm}$ para $\\text{Hz}$ dividindo por $60$.',
        '<strong>Radianos:</strong> $1\\,\\text{volta} = 360^\\circ = 2\\pi\\,\\text{rad}$.'
      ]
    }
  };

  function clonarModulo(m, opcoes) {
    var copy = {};
    for (var k in m) {
      if (Object.prototype.hasOwnProperty.call(m, k)) {
        copy[k] = Array.isArray(m[k]) ? m[k].slice() : m[k];
      }
    }
    if (opcoes && opcoes.ocultarLabResumo) {
      copy.labResumo = '';
    }
    return copy;
  }

  var CHAVE_PERFIL = 'cfis_perfil_ativo_v1';

  function resolverPerfilAtivo() {
    try {
      var params = new URLSearchParams(window.location.search || '');
      var viaUrl = params.get('perfil');
      if (viaUrl && PERFIS[viaUrl]) return viaUrl;
    } catch (_) { /* ambiente sem URLSearchParams */ }
    try {
      var salvo = window.localStorage.getItem(CHAVE_PERFIL);
      if (salvo && PERFIS[salvo]) return salvo;
    } catch (_) { /* ambiente sem localStorage */ }
    return PERFIS[PERFIL_PADRAO] ? PERFIL_PADRAO : '2027-integrada';
  }

  function montarUnidades(perfilKey) {
    var perfil = PERFIS[perfilKey] || PERFIS['2027-integrada'];
    if (!perfil.ordemUnidades) {
      return UNIDADES_BASE.map(function (u) {
        return {
          id: u.id,
          numero: u.numero,
          titulo: u.titulo,
          descricao: u.descricao,
          visivel: u.visivel,
          liberado: u.liberado,
          modulos: u.modulos.map(function (m) { return clonarModulo(m, perfil); })
        };
      });
    }

    var mapaModulos = {};
    UNIDADES_BASE.forEach(function (u) {
      u.modulos.forEach(function (m) { mapaModulos[m.id] = m; });
    });

    return perfil.ordemUnidades.map(function (u) {
      return {
        id: u.id,
        numero: u.numero,
        titulo: u.titulo,
        descricao: u.descricao,
        visivel: u.visivel,
        liberado: u.liberado,
        modulos: u.modulos
          .map(function (id) { return mapaModulos[id]; })
          .filter(Boolean)
          .map(function (m) { return clonarModulo(m, perfil); })
      };
    });
  }

  var perfilAtivo = resolverPerfilAtivo();
  var infoPerfil = PERFIS[perfilAtivo];

  window.CFIS_ESTRUTURA = {
    disciplina: infoPerfil.nome,
    ano: infoPerfil.ano,
    perfilAtivo: perfilAtivo,
    exibirOdsNaInterface: false,
    perfis: PERFIS,
    revisaoPorModulo: REVISAO_POR_MODULO,
    unidadesBase: UNIDADES_BASE,
    unidades: montarUnidades(perfilAtivo)
  };
})();
