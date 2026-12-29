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
        '<strong>Notação científica:</strong> $x = a\\times 10^n$ ($1 \\le |a| < 10$). Ordem de grandeza: arredonde para $10^{n+1}$ se $a \\ge \\sqrt{10}\\approx 3{,}16$.',
        '<strong>Prefixos SI:</strong> $\\text{n}\\,(10^{-9})$, $\\mu\\,(10^{-6})$, $\\text{m}\\,(10^{-3})$, $\\text{k}\\,(10^{3})$, $\\text{M}\\,(10^{6})$, $\\text{G}\\,(10^{9})$.',
        '<strong>Unidades de base SI:</strong> $\\text{m}$, $\\text{kg}$, $\\text{s}$, $\\text{A}$, $\\text{K}$, $\\text{mol}$, $\\text{cd}$.',
        '<strong>Incerteza relativa:</strong> $\\delta_r = \\frac{\\Delta x}{|\\bar{x}|}\\times 100\\%$; propagação independente (soma/sub.): $\\Delta z = \\sqrt{(\\Delta x)^2 + (\\Delta y)^2}$.'
      ],
      resgate: [
        '<strong>Áreas e volumes:</strong> $1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$; $1\\,\\text{m}^3 = 10^3\\,\\text{L} = 10^6\\,\\text{cm}^3$; $1\\,\\text{g/cm}^3 = 1.000\\,\\text{kg/m}^3$.',
        '<strong>Algarismos significativos:</strong> zeros à esquerda <em>não</em> contam; zeros finais após vírgula <em>contam</em>.',
        '<strong>Exatidão vs. precisão:</strong> exatidão = proximidade do valor real; precisão = repetibilidade entre medidas.'
      ]
    },
    m1: {
      sintese: [
        '<strong>Base MLT:</strong> $[m]=M$, $[s]=L$, $[t]=T$. Velocidade $LT^{-1}$, aceleração $LT^{-2}$, força $MLT^{-2}$, energia/torque $ML^2T^{-2}$.',
        '<strong>Outras úteis:</strong> potência $ML^2T^{-3}$, pressão $ML^{-1}T^{-2}$, densidade $ML^{-3}$, constante elástica $MT^{-2}$, vazão $L^3T^{-1}$.',
        '<strong>Homogeneidade dimensional:</strong> todos os termos somados ou igualados numa equação física devem ter a <em>mesma</em> dimensão.'
      ],
      resgate: [
        '<strong>Adimensionais:</strong> números puros ($\\pi, 1/2$), ângulos ($\\text{rad}$) e argumentos de $\\sin, \\cos, \\exp, \\ln$ têm dimensão $1$.',
        '<strong>Método LEGO:</strong> converta cada grandeza em potências de $M, L, T$ e iguale os expoentes dos dois lados.'
      ]
    },
    m2: {
      sintese: [
        '<strong>MRU ($a=0$):</strong> $s(t) = s_0 + vt$, $\\;v = \\frac{\\Delta s}{\\Delta t}$ (constante).',
        '<strong>Velocidade relativa:</strong> mesmo sentido $|v_A - v_B|$; sentidos opostos $|v_A + v_B|$.',
        '<strong>Gráfico $s\\text{–}t$:</strong> reta inclinada (inclinação $= v$); <strong>gráfico $v\\text{–}t$:</strong> reta horizontal (área $= \\Delta s$).'
      ],
      resgate: [
        '<strong>Conversão:</strong> $\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s}$ e $\\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$.',
        '<strong>Deslocamento vs. distância:</strong> $\\Delta s = s_f - s_i$ tem sinal; distância percorrida soma os módulos.',
        '<strong>Média harmônica:</strong> em metades de mesma <em>distância</em>, $v_m = \\frac{2v_1v_2}{v_1+v_2}$ (não é média simples!).'
      ]
    },
    m3: {
      sintese: [
        '<strong>MUV ($a=\\text{cte}$):</strong> $v = v_0 + at$; $\\;s = s_0 + v_0t + \\frac{1}{2}at^2$; $\\;v^2 = v_0^2 + 2a\\Delta s$.',
        '<strong>Velocidade média no MUV:</strong> $v_m = \\frac{v_0 + v_f}{2} = \\frac{\\Delta s}{\\Delta t}$.',
        '<strong>Leitura gráfica:</strong> inclinação $v\\text{–}t \\to a$; área $v\\text{–}t \\to \\Delta s$; área $a\\text{–}t \\to \\Delta v$.'
      ],
      resgate: [
        '<strong>Acelerado vs. retardado:</strong> $v$ e $a$ com <em>mesmo sinal</em> $\\to$ acelerado; <em>sinais opostos</em> $\\to$ retardado (não depende só de $a<0$!).',
        '<strong>Na função $s(t) = A + Bt + Ct^2$:</strong> lembre que $a = 2C$ (erro clássico: esquecer o fator $2$!).'
      ]
    },
    m4: {
      sintese: [
        '<strong>Derivação:</strong> $v(t) = \\frac{ds}{dt}$ e $a(t) = \\frac{dv}{dt} = \\frac{d^2s}{dt^2}$.',
        '<strong>Regras essenciais:</strong> $\\frac{d}{dt}(ct^n) = cnt^{n-1}$; $\\;\\frac{d}{dt}(\\sin\\omega t) = \\omega\\cos\\omega t$; $\\;\\frac{d}{dt}(e^{kt}) = ke^{kt}$.',
        '<strong>Otimização:</strong> candidatos a extremo satisfazem $f\'(x)=0$ ($f\'\'<0$ máximo; $f\'\'>0$ mínimo); inflexão onde $f\'\'=0$.'
      ],
      resgate: [
        '<strong>Secante vs. tangente:</strong> inclinação da secante = velocidade média; inclinação da tangente = velocidade instantânea.',
        '<strong>Inversão de sentido:</strong> ocorre onde $v(t)=0$ com troca de sinal.'
      ]
    },
    m5: {
      sintese: [
        '<strong>Queda livre ($v_0=0$):</strong> $v = gt$, $\\;h = \\frac{1}{2}gt^2$, $\\;t_{\\text{queda}} = \\sqrt{\\frac{2h}{g}}$, $\\;v = \\sqrt{2gh}$.',
        '<strong>Lançamento vertical:</strong> $t_{\\text{sub}} = \\frac{v_0}{g}$, $\\;t_{\\text{tot}} = 2t_{\\text{sub}}$, $\\;h_{\\max} = \\frac{v_0^2}{2g}$.',
        '<strong>Lançamento horizontal:</strong> $x = v_0 t$ (MRU) e $y = \\frac{1}{2}gt^2$ (MUV); alcance $A = v_0\\sqrt{\\frac{2h}{g}}$.'
      ],
      resgate: [
        '<strong>Ápice:</strong> $v_y = 0$, mas a aceleração <em>continua</em> sendo $g \\approx 9{,}81\\,\\text{m/s}^2$ para baixo!',
        '<strong>Independência de massa:</strong> no vácuo, corpos de massas diferentes caem juntos.'
      ]
    },
    m6: {
      sintese: [
        '<strong>Vetores:</strong> $v_x = v\\cos\\theta$, $\\;v_y = v\\sin\\theta$, $\\;|\\vec{v}| = \\sqrt{v_x^2 + v_y^2}$, $\\;\\vec{A}\\cdot\\vec{B} = A_xB_x + A_yB_y$.',
        '<strong>Lançamento oblíquo:</strong> $t_{\\text{voo}} = \\frac{2v_0\\sin\\theta}{g}$, $\\;h_{\\max} = \\frac{(v_0\\sin\\theta)^2}{2g}$, $\\;A = \\frac{v_0^2\\sin(2\\theta)}{g}$.'
      ],
      resgate: [
        '<strong>Alcance máximo:</strong> $\\theta = 45^\\circ$ ($A_{\\max} = v_0^2/g$); ângulos complementares ($\\theta_1 + \\theta_2 = 90^\\circ$) têm mesmo alcance.',
        '<strong>No ápice:</strong> $v_y = 0$, mas $v_x = v_0\\cos\\theta \\neq 0$.'
      ]
    },
    m7: {
      sintese: [
        '<strong>Leis de Newton:</strong> (1ª) Inércia ($\\vec{F}_R=0 \\implies \\vec{v}=\\text{cte}$); (2ª) $\\vec{F}_R = m\\vec{a}$; (3ª) $\\vec{F}_{AB} = -\\vec{F}_{BA}$.',
        '<strong>Peso e Hooke:</strong> $P = mg$ ($g\\approx 9{,}81\\,\\text{m/s}^2$); $\\;F_{\\text{el}} = kx$ ($k$ em $\\text{N/m}$).',
        '<strong>Molas:</strong> paralelo $k_{\\text{eq}} = k_1+k_2$; série $\\frac{1}{k_{\\text{eq}}} = \\frac{1}{k_1}+\\frac{1}{k_2}$.',
        '<strong>Atwood ideal:</strong> $a = \\frac{(m_2-m_1)g}{m_1+m_2}$ e $T = m_1(g+a)$.'
      ],
      resgate: [
        '<strong>Balança no elevador:</strong> mede a <em>Normal</em> $N = m(g\\pm a)$, não o peso verdadeiro.',
        '<strong>Ação e reação:</strong> atuam sempre em <em>corpos distintos</em>, nunca se anulam no mesmo corpo.'
      ]
    },
    m8: {
      sintese: [
        '<strong>Atrito:</strong> estático $0 \\le f_e \\le \\mu_e N$; cinético $f_c = \\mu_c N$ (com $\\mu_e > \\mu_c$, adimensionais).',
        '<strong>Plano inclinado:</strong> $P_x = mg\\sin\\theta$, $\\;N = mg\\cos\\theta$. Descendo: $a = g(\\sin\\theta - \\mu_c\\cos\\theta)$; subindo: $a = -g(\\sin\\theta + \\mu_c\\cos\\theta)$.',
        '<strong>Ângulo limite:</strong> $\\mu_e = \\tan\\theta_{\\lim}$ (inclinação NBR 9050: máx. $8{,}33\\% = 1:12$).'
      ],
      resgate: [
        '<strong>Erro clássico:</strong> usar $f_e = \\mu_e N$ quando o corpo ainda está parado sob força $F < \\mu_e N$ (o valor real é $f_e = F$!).',
        '<strong>No plano inclinado:</strong> $N = mg\\cos\\theta$, e não $mg$.'
      ]
    },
    m9: {
      sintese: [
        '<strong>MCU:</strong> $T = \\frac{1}{f}$, $\\;\\omega = 2\\pi f = \\frac{2\\pi N}{60}$, $\\;v = \\omega R$, $\\;a_c = \\omega^2 R = \\frac{v^2}{R}$, $\\;F_c = m\\omega^2 R$.',
        '<strong>Transmissões:</strong> coaxial $\\to \\omega_1 = \\omega_2$; correia/engrenagem $\\to v_1 = v_2$ ($\\omega_1 R_1 = \\omega_2 R_2$ e $\\frac{\\omega_1}{\\omega_2}=\\frac{Z_2}{Z_1}$).'
      ],
      resgate: [
        '<strong>Sentido de giro:</strong> correia aberta mantém; correia cruzada e engrenagens externas <em>invertem</em>.',
        '<strong>Curva plana sem derrapar:</strong> $v_{\\max} = \\sqrt{\\mu_e g R}$.'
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
