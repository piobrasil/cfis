/* =========================================================================
   CFIS — Guru (Tutor Gemini + Tutor Local Contextual M0–M9 × 4 Seções)
   Modo Híbrido: Proxy Google Apps Script (cfis-guru-gas.gs) + Tutor Local
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var historico = [];
  var interactionId = '';
  var aberto = false;
  var enviando = false;
  var ultimaChaveCtx = '';
  var usuarioJaInteragiu = false;

  var ROTULOS_SECAO = {
    conceito: 'Conceitos & Síntese',
    lab: 'Laboratório Interativo',
    bancada: 'Bancada & Experimentos',
    pratica: 'Exercícios & Prática'
  };

  /* =======================================================================
     BASE DE CONHECIMENTO LOCAL — CFIS / FÍSICA I (M0–M9 × 4 SEÇÕES)
     ======================================================================= */
  var BANCO_MODULOS = {
    m0: {
      saudacoes: {
        conceito: 'Em <strong>M0 (Metrologia & Algarismos Significativos)</strong>, trabalhamos leitura de paquímetro/micrômetro, notação científica, ordem de grandeza, incerteza e propagação de erro. Qual ponto quer revisar?',
        lab: 'No <strong>Laboratório de M0</strong>, pratique o nônio do paquímetro, o tambor do micrômetro, a regra da raiz de 10 na ordem de grandeza e o alvo de exatidão vs. precisão. Qual dúvida surgiu?',
        bancada: 'Na <strong>Bancada de M0</strong>, lembre-se de registrar cada medida com a resolução do instrumento e só arredondar o resultado final. Precisa revisar média, desvio padrão ou erro percentual?',
        pratica: 'Na <strong>Prática de M0</strong>, atenção ao menor número de casas decimais (soma/subtração) vs. menor número de algarismos significativos (produto/divisão). Travou em alguma questão?'
      },
      resumo: 'Algarismos significativos, incerteza experimental, ordem de grandeza, paquímetro ($0{,}05\\,\\text{mm}$), micrômetro ($0{,}01\\,\\text{mm}$) e erro relativo.',
      equacoes: ['$L = L_p + n\\cdot R$', '$\\bar{x} = \\frac{1}{n}\\sum x_i$', '$E_{\\%} = \\frac{|x - x_{\\text{ref}}|}{x_{\\text{ref}}}\\cdot 100\\%$'],
      erros: 'Arredondar resultados intermediários, confundir **exatidão** (proximidade do valor real) com **precisão** (repetibilidade) e esquecer o zero à direita significativo (`2,50 m` tem 3 AS!).',
      chips: [
        { rotulo: 'Paquímetro / Micr.', pergunta: 'Como fazer a leitura do nônio do paquímetro e do micrômetro sem errar?' },
        { rotulo: 'Algarismos sig.', pergunta: 'Qual a diferença da regra de AS para soma vs. multiplicação?' },
        { rotulo: 'Exatidão × precisão', pergunta: 'Qual a diferença entre exatidão e precisão em um experimento?' },
        { rotulo: 'Ordem de grandeza', pergunta: 'Como funciona a regra de arredondamento da ordem de grandeza?' }
      ],
      topicos: [
        { rx: /paqu|n[oô]nio|micr[oô]m|tambor|resolu/, resp: 'Na leitura de **paquímetro**: $$L = L_{\\text{escala}} + n_{\\text{coinc}}\\cdot R$$\nEx.: zero do nônio após `14 mm` e 6º traço coincidindo com resolução `0,05 mm` ⇒ $14 + 6\\cdot 0{,}05 = 14{,}30\\,\\text{mm}$. No **micrômetro**, some a bainha (inclui meios milímetros `0,5 mm`!) ao tambor ($\\times 0{,}01\\,\\text{mm}$).' },
        { rx: /algarism|\bas\b|casa|arredond|signific/, resp: '**Regras de Algarismos Significativos (AS):**\n• **Soma/subtração:** mantenha o menor número de **casas decimais**.\n• **Produto/divisão:** mantenha o menor número de **AS**.\n• Zeros à esquerda *nunca* contam (`0,0042` = 2 AS); zeros à direita após vírgula *contam* (`2,50` = 3 AS).' },
        { rx: /exat|precis|alvo|erro|incerteza|desvio/, resp: '• **Exatidão:** quão perto a média está do valor de referência (menor erro sistemático).\n• **Precisão:** quão agrupadas estão as medidas entre si (menor desvio padrão $\\sigma$).\nUm instrumento mal calibrado pode ser muito preciso e nada exato!' },
        { rx: /ordem|grandeza|nota[cç][aã]o|10\^|raiz/, resp: 'Para achar a **ordem de grandeza** de $m \\times 10^n$ ($1 \\le m < 10$):\n• Se $m < \\sqrt{10} \\approx 3{,}16 \\implies \\text{OG} = 10^n$.\n• Se $m \\ge 3{,}16 \\implies \\text{OG} = 10^{n+1}$.\n*(Critério alternativo em alguns livros: corte em $5{,}5$ — sempre informe qual usou!)*' }
      ]
    },
    m1: {
      saudacoes: {
        conceito: 'Em <strong>M1 (Análise Dimensional & SI)</strong>, usamos $[M], [L], [T]$ para checar coerência de fórmulas, converter unidades e deduzir expoentes. Qual equação quer testar?',
        lab: 'No <strong>Laboratório de M1</strong>, monte grandezas no Lego Dimensional, verifique homogeneidade e deduza o período do pêndulo $T = 2\\pi\\sqrt{L/g}$. Precisa de ajuda?',
        bancada: 'Na <strong>Bancada de M1</strong>, confira se todas as medidas estão no SI antes de calcular ($\\text{m}$, $\\text{kg}$, $\\text{s}$). Quer revisar prefixos ou conversão de áreas/volumes?',
        pratica: 'Na <strong>Prática de M1</strong>, lembre que argumentos de $\\sin, \\cos, \\exp, \\ln$ são sempre **adimensionais**. Em qual exercício travou?'
      },
      resumo: 'Homogeneidade dimensional, grandezas fundamentais $[M],[L],[T]$, prefixos SI e conversão de unidades compostas.',
      equacoes: ['$[v]=LT^{-1}$', '$[a]=LT^{-2}$', '$[F]=MLT^{-2}$', '$T = C\\,L^{1/2}g^{-1/2}$'],
      erros: 'Somar termos com dimensões diferentes, esquecer de elevar o fator de conversão ao quadrado/cubo (`1 m² = 10⁴ cm²`, `1 m³ = 10⁶ cm³`) e achar que análise dimensional fornece constantes numéricas como $2\\pi$.',
      chips: [
        { rotulo: 'Checar fórmula', pergunta: 'Como testar se uma equação física é dimensionalmente homogênea?' },
        { rotulo: 'Deduzir pêndulo', pergunta: 'Como deduzir o período do pêndulo por análise dimensional?' },
        { rotulo: 'Área / volume', pergunta: 'Por que 1 m² vale 10⁴ cm² e não 100 cm²?' },
        { rotulo: 'Adimensionais', pergunta: 'O que significa dizer que o argumento de sen ou exp é adimensional?' }
      ],
      topicos: [
        { rx: /homogen|checar|coer|eq/, resp: 'Em qualquer soma/igualdade física $A + B = C$, todos os termos precisam ter a **mesma dimensão**: $[A] = [B] = [C]$. Se um lado der $LT^{-1}$ e o outro $LT^{-2}$, a fórmula está *com certeza* errada!' },
        { rx: /p[eê]ndul|expoent|deduz/, resp: 'Suponha $T = C\\,m^a L^b g^c$. Em dimensões: $T^1 = M^a L^{b+c} T^{-2c}$.\nIgualando expoentes: $a=0$, $-2c=1 \\Rightarrow c=-\\tfrac{1}{2}$, $b+c=0 \\Rightarrow b=\\tfrac{1}{2}$. Logo $T = C\\sqrt{L/g}$ (a análise dimensional não dá $C = 2\\pi$).' },
        { rx: /area|[aá]rea|volume|cm|km|prefix|convert/, resp: 'Eleve o fator inteiro! $$1\\,\\text{m}^2 = (100\\,\\text{cm})^2 = 10^4\\,\\text{cm}^2, \\qquad 1\\,\\text{m}^3 = (100\\,\\text{cm})^3 = 10^6\\,\\text{cm}^3$$\nE para velocidade: $\\text{km/h} \\div 3{,}6 = \\text{m/s}$.' }
      ]
    },
    m2: {
      saudacoes: {
        conceito: 'Em <strong>M2 (MRU)</strong>, dominamos referenciais, deslocamento vs. distância, velocidade média em trechos, encontro/ultrapassagem, corpos extensos e gráficos $s\\times t$ e $v\\times t$. Qual sua dúvida?',
        lab: 'No <strong>Laboratório de M2</strong>, explore o referencial da moeda no trem, o corpo extenso no túnel e o ponto de encontro. Quer interpretar algum gráfico?',
        bancada: 'Na <strong>Bancada de M2</strong>, linearize $s \\times t$: a inclinação da reta ajustada pelo MMQ é diretamente a velocidade constante $v$!',
        pratica: 'Na <strong>Prática de M2</strong>, fixe o eixo e o sentido positivo `(+)` antes de escrever $s(t) = s_0 + vt$. Qual exercício quer destravar?'
      },
      resumo: 'Movimento Retilíneo Uniforme ($a=0$): função horária, encontro, velocidade relativa, corpo extenso e gráficos.',
      equacoes: ['$v_m = \\frac{\\Delta s}{\\Delta t}$', '$s(t) = s_0 + vt$', '$\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}}$'],
      erros: 'Usar média aritmética em trechos de mesma distância, esquecer de somar o comprimento do trem ao do túnel e errar o sinal de $v$ no sentido contrário ao eixo.',
      chips: [
        { rotulo: 'Veloc. média', pergunta: 'Por que a velocidade média em ida e volta não é a média aritmética?' },
        { rotulo: 'Encontro', pergunta: 'Como montar a equação de encontro de dois móveis?' },
        { rotulo: 'Corpo extenso', pergunta: 'Como calcular o tempo de travessia de um trem em um túnel?' },
        { rotulo: 'Gráficos MRU', pergunta: 'Como ler inclinação e área nos gráficos s×t e v×t?' }
      ],
      topicos: [
        { rx: /m[eé]dia|trecho|ida.*volta|harm/, resp: 'Use sempre a definição: $$v_m = \\dfrac{\\Delta s_{\\text{total}}}{\\Delta t_{\\text{total}}}$$\nPara distâncias iguais com $v_1$ e $v_2$, o tempo total é $d/v_1 + d/v_2$, resultando na **média harmônica**: $v_m = \\dfrac{2v_1v_2}{v_1+v_2}$.' },
        { rx: /encontro|cruza|alcan|atras/, resp: 'Monte $s_A(t) = s_{0A} + v_A t$ e $s_B(t) = s_{0B} + v_B t$ no **mesmo referencial** e iguale $s_A(t_e) = s_B(t_e)$. Se $B$ sai atrasado por $t_0$, use $(t - t_0)$ na equação de $B$!' },
        { rx: /t[uú]nel|ponte|extenso|trem|comprimento/, resp: 'Acompanhe um único ponto do trem (ex.: a traseira). Para sair *totalmente*, ele percorre $\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}}$! Depois use $\\Delta t = \\Delta s / v$ no SI.' },
        { rx: /gr[aá]f|inclina|[aá]rea/, resp: '• Em **$s \\times t$**: reta inclinada; inclinação $= v$ ($v > 0$ sobe, $v < 0$ desce).\n• Em **$v \\times t$**: reta horizontal; área $= \\Delta s$ (abaixo do eixo é negativa!).' }
      ]
    },
    m3: {
      saudacoes: {
        conceito: 'Em <strong>M3 (MUV)</strong>, aceleramos com $a$ constante: $v(t)$, $s(t)$, Torricelli, inversão de sentido e frenagem com tempo de reação. Qual equação ou gráfico quer ver?',
        lab: 'No <strong>Laboratório de M3</strong>, teste a inversão de sentido ($v=0$), o tempo de reação $t_r$ na frenagem e o encontro com aceleração. O que notou no simulador?',
        bancada: 'Na <strong>Bancada de M3</strong>, em um gráfico de $s \\times t^2$, a inclinação vale $a/2$! Já em $v \\times t$, a inclinação é diretamente $a$.',
        pratica: 'Na <strong>Prática de M3</strong>, se o problema **não der nem pedir tempo**, pense logo em Torricelli: $v^2 = v_0^2 + 2a\\Delta s$. Em qual item travou?'
      },
      resumo: 'Movimento Uniformemente Variado: $v(t)$, $s(t)$, Torricelli, inversão de sentido, frenagem e reação.',
      equacoes: ['$v = v_0 + at$', '$s = s_0 + v_0 t + \\frac{1}{2}at^2$', '$v^2 = v_0^2 + 2a\\Delta s$'],
      erros: 'Esquecer de converter `km/h ÷ 3,6`, confundir **acelerado/retardado** com sinal de $a$ (depende se $v$ e $a$ têm o mesmo sinal!), e esquecer o trecho em MRU durante o tempo de reação $t_r$.',
      chips: [
        { rotulo: 'Torricelli', pergunta: 'Quando devo usar a equação de Torricelli?' },
        { rotulo: 'Reação + freio', pergunta: 'Como calcular a distância total de frenagem com tempo de reação?' },
        { rotulo: 'Inversão (v=0)', pergunta: 'Como achar a distância total quando há inversão de sentido?' },
        { rotulo: 'Acelerado × retard.', pergunta: 'Aceleração negativa sempre significa que o carro está freando?' }
      ],
      topicos: [
        { rx: /torricel|sem tempo/, resp: 'Use **Torricelli** sempre que o enunciado **não citar o tempo $t$**: $$v^2 = v_0^2 + 2a\\Delta s$$\nAtenção aos sinais de $a$ e $\\Delta s$! Na parada total, $v = 0 \\Rightarrow \\Delta s = \\dfrac{v_0^2}{2|a|}$.' },
        { rx: /rea[cç]|fren|freio|parada/, resp: 'Separe em **dois trechos**:\n1. **Reação (MRU):** $\\Delta s_r = v_0\\,t_r$ (ainda não pisou no freio!).\n2. **Frenagem (MRUV):** $\\Delta s_f = \\dfrac{v_0^2}{2|a|}$.\nSome tudo após converter `km/h ÷ 3,6 → m/s`!' },
        { rx: /invers|volta|dist[aâ]ncia/, resp: 'Ache o instante de parada $t^*$ fazendo $v(t^*) = 0 \\Rightarrow t^* = -v_0/a$. Calcule $s(t^*)$ e some módulos: $$d = |s(t^*) - s_0| + |s(t_f) - s(t^*)|$$' },
        { rx: /sinal|retard|negativ/, resp: '**Não!** Aceleração negativa só freia se $v > 0$. Se $v < 0$ e $a < 0$, o móvel está **acelerando** no sentido negativo! Regra: $v\\cdot a > 0$ (acelerado); $v\\cdot a < 0$ (retardado).' }
      ]
    },
    m4: {
      saudacoes: {
        conceito: 'Em <strong>M4 (Derivadas na Cinemática)</strong>, saímos de $a$ constante para movimentos gerais: $v = ds/dt$, $a = dv/dt = d^2s/dt^2$, reta tangente e otimização. Qual dúvida?',
        lab: 'No <strong>Laboratório de M4</strong>, reduza $\\Delta t \\to 0$ para ver a secante virar tangente, ache os pontos críticos do polinômio e minimize $C(v)$. Quer ajuda?',
        bancada: 'Na <strong>Bancada de M4</strong>, lembre que a derivada numérica com dados experimentais amplifica ruído — prefira ajustar uma curva suave antes de derivar.',
        pratica: 'Na <strong>Prática de M4</strong>, máximo/mínimo ocorre onde a derivada primeira é zero ($f\'(x)=0$) e a segunda indica concavidade. Qual problema travou?'
      },
      resumo: 'Taxa instantânea como limite, derivação polinomial $s \\to v \\to a$, pontos críticos e otimização em Engenharia.',
      equacoes: ['$v = \\frac{ds}{dt}$', '$a = \\frac{dv}{dt} = \\frac{d^2s}{dt^2}$', '$\\frac{dC}{dv} = 0$'],
      erros: 'Confundir velocidade média (secante) com instantânea (tangente), esquecer o termo constante ao derivar (`dc/dt = 0`) e parar em $v(t^*)=0$ sem checar se é máximo ou mínimo pela segunda derivada.',
      chips: [
        { rotulo: 'Secante → tangente', pergunta: 'Qual o significado físico do limite da secante quando Δt → 0?' },
        { rotulo: 'Derivar s(t)', pergunta: 'Como obter v(t) e a(t) a partir de um polinômio s(t)?' },
        { rotulo: 'Otimização', pergunta: 'Como encontrar a velocidade que minimiza o consumo C(v)?' },
        { rotulo: 'Concavidade', pergunta: 'O que a segunda derivada revela sobre o movimento?' }
      ],
      topicos: [
        { rx: /secant|tangent|limite/, resp: 'A **secante** liga dois pontos $(t_0, s_0)$ e $(t_0+\\Delta t, s_1)$, dando a velocidade média $v_m = \\Delta s/\\Delta t$. Quando $\\Delta t \\to 0$, a secante tende à **tangente** em $t_0$: $$v(t_0) = \\lim_{\\Delta t\\to 0}\\frac{s(t_0+\\Delta t)-s(t_0)}{\\Delta t} = \\frac{ds}{dt}$$' },
        { rx: /polin|deriv|regra|tombo/, resp: 'Use a regra do tombo: $\\frac{d}{dt}(c\\,t^n) = n\\,c\\,t^{n-1}$. Derive uma vez para $v(t)$, e de novo para $a(t)$. Raízes de $v(t)=0$ são exatamente os máximos/mínimos de $s(t)$!' },
        { rx: /otim|m[ií]n|m[aá]x|consumo|cr[ií]tic/, resp: 'Para minimizar $C(v)$: derive e iguale a zero ($C\'(v^*) = 0$), depois confirme que $C\'\'(v^*) > 0$ (concavidade para cima = mínimo local). Ex.: $C = \\alpha/v + \\beta v \\Rightarrow v^* = \\sqrt{\\alpha/\\beta}$.' }
      ]
    },
    m5: {
      saudacoes: {
        conceito: 'Em <strong>M5 (Queda Livre & Lançamento Horizontal)</strong>, temos $a_y = -g$ constante e independência de eixos ($x$ em MRU, $y$ em queda livre). Qual caso quer revisar?',
        lab: 'No <strong>Laboratório de M5</strong>, compare tempos de queda independente da massa, dispare na horizontal e meça seu tempo de reação na régua!',
        bancada: 'Na <strong>Bancada de M5</strong>, o tempo de queda de um lançamento horizontal depende **só da altura $H$**, nunca de $v_0$! Use $H = \\tfrac{1}{2}gt^2$.',
        pratica: 'Na <strong>Prática de M5</strong>, no ponto mais alto do lançamento vertical $v_y = 0$, mas $a_y = -g$ **não é zero**! Travou em algum exercício?'
      },
      resumo: 'Queda livre, lançamento vertical, independência de movimentos no lançamento horizontal e tempo de reação ($H = \\frac{1}{2}gt^2$).',
      equacoes: ['$y = y_0 + v_0t - \\frac{1}{2}gt^2$', '$t_q = \\sqrt{\\frac{2H}{g}}$', '$x = v_0 t_q$'],
      erros: 'Achar que no topo da trajetória a aceleração é zero ($a = g$ sempre!), pensar que objeto mais pesado cai mais rápido (no vácuo é igual!), e esquecer de compor $v = \\sqrt{v_x^2 + v_y^2}$ ao atingir o solo.',
      chips: [
        { rotulo: 'Lanç. horizontal', pergunta: 'Por que uma bala atirada na horizontal cai no mesmo tempo que uma solta?' },
        { rotulo: 'Topo (v=0)', pergunta: 'No ponto mais alto do lançamento vertical, a aceleração é zero?' },
        { rotulo: 'Velocidade final', pergunta: 'Como calcular o módulo da velocidade ao tocar o solo?' },
        { rotulo: 'Régua reação', pergunta: 'Como o experimento da régua calcula meu tempo de reação?' }
      ],
      topicos: [
        { rx: /horiz|bala|alcance|simult/, resp: 'Por causa da **independência dos movimentos**: no eixo $y$, ambas partem com $v_{0y} = 0$ da mesma altura $H$, então caem juntas em $t_q = \\sqrt{2H/g}$. No eixo $x$, a bala apenas avança $x = v_0\\,t_q$!' },
        { rx: /topo|alto|m[aá]x|gravidade/, resp: 'No ponto mais alto, apenas $v_y = 0$ instantaneamente. A gravidade **continua atuando**: $a_y = -g \\approx -9{,}81\\,\\text{m/s}^2$ (se fosse zero, o objeto flutuaria lá em cima!).' },
        { rx: /r[eé]gua|rea[cç]/, resp: 'Ao soltar a régua do repouso ($v_0=0$), ela cai a distância $H$ durante o seu tempo de reação $t_r$: $$H = \\tfrac{1}{2}g t_r^2 \\implies t_r = \\sqrt{\\dfrac{2H}{g}}$$' }
      ]
    },
    m6: {
      saudacoes: {
        conceito: 'Em <strong>M6 (Lançamento Oblíquo & Vetores)</strong>, decompomos $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ (MRU) e $v_{0y}=v_0\\sin\\theta$ (MUV vertical). Qual fórmula ou ângulo quer revisar?',
        lab: 'No <strong>Laboratório de M6</strong>, teste ângulos complementares (ex.: $30^\\circ$ e $60^\\circ$) no canhão e mire por cima do obstáculo usando $y(x)$!',
        bancada: 'Na <strong>Bancada de M6</strong>, lembre que a fórmula de alcance $R = v_0^2\\sin(2\\theta)/g$ só vale quando **saída e chegada estão no mesmo nível** ($\\Delta y = 0$).',
        pratica: 'Na <strong>Prática de M6</strong>, se houver desnível ou muro, use sempre a **equação da trajetória** $y(x)$ em vez da fórmula pronta de alcance. Qual questão?'
      },
      resumo: 'Decomposição vetorial, altura máxima, tempo de voo, alcance horizontal (máx. em $45^\\circ$) e equação da trajetória $y(x)$.',
      equacoes: ['$v_{0x}=v_0\\cos\\theta$', '$v_{0y}=v_0\\sin\\theta$', '$R=\\frac{v_0^2\\sin(2\\theta)}{g}$', '$y(x)=x\\tan\\theta - \\frac{gx^2}{2v_0^2\\cos^2\\theta}$'],
      erros: 'Trocar $\\sin$ por $\\cos$ na decomposição, usar $R = v_0^2\\sin(2\\theta)/g$ em terreno desnivelado, e esquecer que $v_{\\text{topo}} = v_{0x} \\neq 0$.',
      chips: [
        { rotulo: 'Âng. complement.', pergunta: 'Por que 30° e 60° têm o mesmo alcance no mesmo nível?' },
        { rotulo: 'Desnível / muro', pergunta: 'Como resolver quando o alvo está mais alto ou mais baixo?' },
        { rotulo: 'Vel. no topo', pergunta: 'Qual a velocidade no ponto mais alto do lançamento oblíquo?' },
        { rotulo: 'Decomposição', pergunta: 'Como nunca confundir seno e cosseno na decomposição vetorial?' }
      ],
      topicos: [
        { rx: /complement|45|30|60|alcance/, resp: 'No mesmo nível, $R = \\frac{v_0^2\\sin(2\\theta)}{g}$. Como $\\sin(2\\cdot 30^\\circ) = \\sin 60^\\circ = \\sin 120^\\circ = \\sin(2\\cdot 60^\\circ)$, ângulos complementares ($\\theta_1 + \\theta_2 = 90^\\circ$) têm o **mesmo alcance**, mas o maior ângulo fica mais tempo no ar e sobe mais!' },
        { rx: /muro|obst|desn[ií]v|trajet/, resp: 'Com desnível ou obstáculo, **não use $R$ pronto**! Use a equação da trajetória (eliminando $t$): $$y(x) = x\\tan\\theta - \\dfrac{g\\,x^2}{2v_0^2\\cos^2\\theta}$$\nSubstitua $x_{\\text{muro}}$ e compare $y$ com a altura do obstáculo.' },
        { rx: /topo|alto/, resp: 'No topo da parábola, $v_y = 0$, mas $v_x = v_{0x} = v_0\\cos\\theta$ continua constante! Portanto $|\\vec{v}_{\\text{topo}}| = v_0\\cos\\theta$ (mínimo do trajeto, porém não nulo).' }
      ]
    },
    m7: {
      saudacoes: {
        conceito: 'Em <strong>M7 (Leis de Newton)</strong>, o segredo é o **Diagrama de Corpo Livre (DCL)**: desenhar só forças reais e aplicar $\\sum \\vec{F} = m\\vec{a}$. Qual sistema quer analisar?',
        lab: 'No <strong>Laboratório de M7</strong>, teste blocos acoplados, a máquina de Atwood e a Lei de Hooke ($F = k\\Delta x$). Note como a tração $T$ fica entre os pesos em Atwood!',
        bancada: 'Na <strong>Bancada de M7</strong>, lembre que no equilíbrio da mola, $k$ é a inclinação de $F \\times \\Delta x$ (em $\\text{N/m}$, nunca $\\text{N/cm}$!).',
        pratica: 'Na <strong>Prática de M7</strong>, **nunca** coloque $m\\cdot a$ como seta de força no DCL — ele é o *resultado* de $\\sum F$. Em qual sistema travou?'
      },
      resumo: '1ª, 2ª e 3ª Leis de Newton, DCL, sistemas de blocos, Máquina de Atwood e força elástica (Hooke).',
      equacoes: ['$\\sum\\vec{F} = m\\vec{a}$', '$a_{\\text{Atwood}} = \\frac{(m_2-m_1)g}{m_1+m_2}$', '$F_{\\text{el}} = k\\,\\Delta x$'],
      erros: 'Achar que ação e reação se cancelam (agem em **corpos diferentes**!), assumir $N = P$ sempre (falha em rampa/elevador!), e esquecer de somar as massas na aceleração do sistema.',
      chips: [
        { rotulo: 'Ação e reação', pergunta: 'Se ação e reação são iguais e opostas, por que os corpos se movem?' },
        { rotulo: 'Blocos e tração', pergunta: 'Como calcular a aceleração e a tração em dois blocos puxados?' },
        { rotulo: 'Máquina de Atwood', pergunta: 'Como deduzir a e T na máquina de Atwood?' },
        { rotulo: 'Lei de Hooke', pergunta: 'Qual unidade usar para a constante elástica k?' }
      ],
      topicos: [
        { rx: /a[cç][aã]o|rea[cç]|terceira|3[ªa]/, resp: 'O par ação–reação sempre atua em **corpos distintos**, por isso *nunca* se anula no DCL de um único corpo! (Ex.: peso $\\vec{P}$ e normal $\\vec{N}$ sobre uma mesa **não** são ação e reação — ambos agem no bloco.)' },
        { rx: /atwood|polia|roldana/, resp: 'Aplicando a 2ª Lei em cada massa (ideal, $m_2 > m_1$): $T - m_1g = m_1 a$ e $m_2 g - T = m_2 a$. Somando as duas: $$a = \\dfrac{(m_2-m_1)g}{m_1+m_2}, \\qquad T = \\dfrac{2m_1m_2 g}{m_1+m_2}$$' },
        { rx: /hooke|mola|el[aá]st/, resp: 'Em módulo, $F_{\\text{el}} = k\\,\\Delta x$. Converta $\\Delta x$ de $\\text{cm}$ para $\\text{m}$ antes de usar $k$ em $\\text{N/m}$! No equilíbrio pendurado, $k\\Delta x = mg$.' }
      ]
    },
    m8: {
      saudacoes: {
        conceito: 'Em <strong>M8 (Atrito & Plano Inclinado)</strong>, diferenciamos atrito estático ($f_e \\le \\mu_e N$) de cinético ($f_c = \\mu_c N$) e decompomos o peso nos eixos da rampa. Qual dúvida?',
        lab: 'No <strong>Laboratório de M8</strong>, teste o limiar de movimento no bloco horizontal, incline a rampa até $\\tan\\theta = \\mu_e$ e veja o bloco acoplado romper a estática!',
        bancada: 'Na <strong>Bancada de M8</strong>, meça $\\theta_{\\lim}$ no exato instante em que o bloco começa a escorregar: $\\mu_e = \\tan\\theta_{\\lim}$ (independe da massa!).',
        pratica: 'Na <strong>Prática de M8</strong>, **sempre teste antes** se $F$ (ou $P_x$) vence $\\mu_e N$! Se não vencer, $a = 0$ e $f_e = F$ (não $\\mu_e N$!).'
      },
      resumo: 'Atrito estático vs. cinético, plano inclinado com decomposição $P_x/P_y$, ângulo crítico $\\tan\\theta = \\mu_e$ e sistemas acoplados.',
      equacoes: ['$f_e \\le \\mu_e N$', '$f_c = \\mu_c N$', '$P_x = mg\\sin\\theta$', '$N = mg\\cos\\theta$'],
      erros: 'Usar $f_e = \\mu_e N$ quando o bloco ainda está parado sob força menor (na verdade $f_e = F_{\\text{aplicada}}$!), e assumir $N = mg$ no plano inclinado.',
      chips: [
        { rotulo: 'Estático × cinético', pergunta: 'Qual o valor do atrito estático se a força aplicada for menor que μₑN?' },
        { rotulo: 'Ângulo limite', pergunta: 'Por que μₑ = tan(θ_lim) não depende da massa?' },
        { rotulo: 'Normal na rampa', pergunta: 'Por que a normal é mg·cosθ no plano inclinado?' },
        { rotulo: 'Bloco + mesa', pergunta: 'Como saber se um bloco na mesa acoplado a outro suspenso desliza?' }
      ],
      topicos: [
        { rx: /est[aá]t|cin[eé]t|desliz|parado|imin/, resp: 'Regra de ouro: calcule $f_{e,\\max} = \\mu_e N$.\n• Se $F_{\\text{pux}} \\le f_{e,\\max}$: **parado**, $a = 0$ e $f_e = F_{\\text{pux}}$!\n• Se $F_{\\text{pux}} > f_{e,\\max}$: **desliza**, troque para $\\mu_c$ e use $a = (F_{\\text{pux}} - \\mu_c N)/m$.' },
        { rx: /rampa|[aâ]ngulo|limiar|tan/, resp: 'Na iminência de deslizar, $P_x = f_{e,\\max}$: $$mg\\sin\\theta = \\mu_e mg\\cos\\theta \\implies \\mu_e = \\tan\\theta_{\\lim}$$\nA massa $m$ e a gravidade $g$ se cancelam!' },
        { rx: /normal|decomp|cos|sen/, resp: 'No eixo $y$ perpendicular à rampa não há movimento ($a_y=0$), então $N = P_y = mg\\cos\\theta$. Teste em $\\theta = 0^\\circ$ (chão plano): $\\cos 0^\\circ = 1 \\Rightarrow N = mg$!' }
      ]
    },
    m9: {
      saudacoes: {
        conceito: 'Em <strong>M9 (Movimento Circular & Dinâmica Centrípeta)</strong>, conectamos $\\omega = 2\\pi f = 2\\pi/T$, $v = \\omega r$, $a_c = v^2/r$ e transmissões por polias/correias. Qual ponto quer revisar?',
        lab: 'No <strong>Laboratório de M9</strong>, gire o disco, compare polias acopladas ($\\omega_1 R_1 = \\omega_2 R_2$) e ache a velocidade limite $v_{\\max} = \\sqrt{\\mu_e g R}$ na curva!',
        bancada: 'Na <strong>Bancada de M9</strong>, lembre que a força centrípeta **não é uma força nova no DCL** — ela é a resultante radial (atrito, tração ou normal) que curva a trajetória.',
        pratica: 'Na <strong>Prática de M9</strong>, sempre converta `rpm ÷ 60 → Hz` e multiplique por $2\\pi$ para obter $\\omega$ em $\\text{rad/s}$! Qual questão travou?'
      },
      resumo: 'MCU, período/frequência, RPM ↔ rad/s, aceleração e força centrípeta, curvas planas e acoplamento de polias.',
      equacoes: ['$\\omega = 2\\pi f$', '$v = \\omega r$', '$a_c = \\omega^2 r = \\frac{v^2}{r}$', '$v_{\\max} = \\sqrt{\\mu_e g R}$'],
      erros: 'Desenhar uma "força centrípeta" extra no DCL, usar `rpm` direto na fórmula em vez de `rad/s`, e confundir polias por correia ($v_1 = v_2$) com eixo comum ($\\omega_1 = \\omega_2$).',
      chips: [
        { rotulo: 'RPM → rad/s', pergunta: 'Como converter RPM para Hz e rad/s rapidamente?' },
        { rotulo: 'Força centrípeta', pergunta: 'Por que não devo desenhar força centrípeta como uma força separada no DCL?' },
        { rotulo: 'Curva plana', pergunta: 'Como calcular a velocidade máxima segura em uma curva horizontal?' },
        { rotulo: 'Polias × eixo', pergunta: 'Qual a diferença entre acoplar por correia e pelo mesmo eixo?' }
      ],
      topicos: [
        { rx: /rpm|hz|freq|per[ií]od|conver/, resp: 'Cadeia direta para o SI:\n$$f = \\dfrac{\\text{rpm}}{60}\\;(\\text{Hz}), \\qquad T = \\dfrac{1}{f}\\;(\\text{s}), \\qquad \\omega = 2\\pi f = \\dfrac{2\\pi\\cdot\\text{rpm}}{60}\\;(\\text{rad/s})$$' },
        { rx: /centr[ií]p|dcl|falsa|resultante/, resp: '$F_c = mv^2/r$ é o **papel** desempenhado pela resultante radial: numa curva plana é o **atrito**; num pêndulo cônico é a componente da **tração**; em um planeta é a **gravitação**. Nunca a desenhe como força extra!' },
        { rx: /curva|pneu|derrap|v_?max/, resp: 'O atrito estático segura o carro na curva: $\\frac{mv^2}{R} \\le \\mu_e mg \\implies v_{\\max} = \\sqrt{\\mu_e\\,g\\,R}$. Note que a massa se cancela!' },
        { rx: /polia|correia|eixo|engren/, resp: '• **Correia/corrente (sem escorregar):** mesma velocidade linear ⇒ $\\omega_1 R_1 = \\omega_2 R_2$.\n• **Mesmo eixo coaxial:** mesma velocidade angular ⇒ $\\omega_1 = \\omega_2$.' }
      ]
    }
  };

  function getWebAppUrl() {
    var cfg = window.CFIS_CONFIG || {};
    return String(cfg.guruWebAppUrl || '').trim();
  }

  function getSecaoAtiva() {
    var el = document.querySelector('.tab-panel.ativo[data-panel]');
    return (el && el.getAttribute('data-panel')) || 'conceito';
  }

  function getModId(ctx) {
    var c = String((ctx && ctx.codigo) || '').toLowerCase();
    return /^m\d+$/.test(c) ? c : '';
  }

  function getContexto() {
    var base = window.CFIS_MODULO_CONTEXTO || null;
    if (base) {
      return Object.assign({}, base, { secao: getSecaoAtiva() });
    }
    var pagina = (document.body && document.body.getAttribute('data-pagina')) || '';
    var ehInicio = pagina === 'index.html';
    var h1 = document.querySelector('h1');
    return {
      codigo: 'CFIS',
      titulo: (h1 && h1.textContent.trim()) || document.title || 'Central de Física',
      resumo: 'Física Teórica e Experimental para o 1º semestre das Engenharias (2027).',
      equacoes: ['$v_m = \\frac{\\Delta s}{\\Delta t}$', '$s(t) = s_0 + vt$'],
      topicos: ['Sistema Internacional', 'Modelagem Cinemática', 'Análise Gráfica'],
      ehInicio: ehInicio,
      secao: getSecaoAtiva()
    };
  }

  function formatarTituloCtx(ctx) {
    var t = String(ctx.titulo || '');
    if (ctx.codigo && t.indexOf(ctx.codigo + ' — ') === 0) return t;
    return (ctx.codigo ? ctx.codigo + ' — ' : '') + t;
  }

  function construirPromptExterno(pergunta) {
    var ctx = getContexto();
    var secLbl = ROTULOS_SECAO[ctx.secao] || '';
    return [
      'Atue como o Guru, um tutor de Física I para Engenharia que orienta o raciocínio passo a passo.',
      'Contexto da aula atual: ' + formatarTituloCtx(ctx) + (secLbl ? ' (' + secLbl + ')' : ''),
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
    var mid = getModId(ctx);
    var mod = BANCO_MODULOS[mid];
    var q = String(pergunta || '').toLowerCase();

    if (/km\/h|m\/s|convert|unidade|\bsi\b/.test(q)) {
      return 'Regra de ouro do **Sistema Internacional (SI)**:\n' +
        '$$\\text{km/h} \\xrightarrow{\\div 3{,}6} \\text{m/s} \\qquad \\text{m/s} \\xrightarrow{\\times 3{,}6} \\text{km/h}$$\n' +
        'Confira sempre $\\text{m}$, $\\text{kg}$ e $\\text{s}$ antes de substituir na fórmula!';
    }
    if (/erro.*comum|armadilha|cuidado|pegadinha/.test(q) && mod && mod.erros) {
      return '**Principais erros comuns em ' + ctx.codigo.toUpperCase() + ':**\n' + mod.erros;
    }
    if (mod && mod.topicos) {
      for (var i = 0; i < mod.topicos.length; i++) {
        if (mod.topicos[i].rx.test(q)) return mod.topicos[i].resp;
      }
    }
    if (/m[eé]dia|trecho|ida.*volta/.test(q)) {
      return 'Use sempre $v_m = \\dfrac{\\Delta s_{\\text{total}}}{\\Delta t_{\\text{total}}}$. Para trechos de mesmo comprimento, calcule $\\Delta t_i = \\Delta s_i / v_i$ antes de dividir!';
    }
    if (/equa[cç]|f[oó]rmula/.test(q) && mod && mod.equacoes) {
      return '**Equações-chave de ' + ctx.codigo.toUpperCase() + ':**\n' + mod.equacoes.join('  •  ') + '\n\n' + (mod.resumo || '');
    }
    if (mod) {
      return '**Tutor Local — ' + formatarTituloCtx(ctx) + '**\n\n' +
        (mod.resumo || '') + '\n\n' +
        '**Equações:** ' + (mod.equacoes || []).join(' • ') + '\n' +
        '**Atenção:** ' + (mod.erros || '') + '\n\n' +
        'Me diga quais dados você já extraiu no SI ou em qual passo travou!';
    }
    if (ctx.ehInicio) {
      return 'Estou no **Tutor Local** na página inicial da **CFIS**.\nEscolha um módulo (`M0`–`M9`) ou me conte qual assunto quer revisar (ex.: *MRUV*, *Derivadas*, *Oblíquo*, *Atrito*, *Circular*)!';
    }
    return 'Estou no **Tutor Local** em **' + formatarTituloCtx(ctx) + '**.\nConte: **(1)** dados no SI, **(2)** equação escolhida e **(3)** onde travou.';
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
    s = s.replace(/\$\$[\s\S]*?\$\$/g, function (m) { return guardar(m); });
    s = s.replace(/(^|[^\\$])\$(?!\s)((?:\\.|[^$\\])+?)(?<!\s)\$(?!\d)/g, function (m, pre, corpo) {
      return pre + guardar('$' + corpo + '$');
    });
    s = escaparHtml(s);
    s = s.replace(/`([^`\n]+)`/g, '<code>$1</code>');
    s = s.replace(/\*\*([\s\S]+?)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/(^|[^\*])\*([^*\n]+?)\*(?!\*)/g, '$1<em>$2</em>');
    s = s.replace(/(^|\n)[ \t]*[-•][ \t]+/g, '$1• ');
    s = s.replace(/\n/g, '<br>');
    s = s.replace(/\u0000MATH(\d+)\u0000/g, function (_, idx) {
      return escaparHtml(blocos[Number(idx)] || '');
    });
    return s;
  }

  function saudacaoInicial() {
    var ctx = getContexto();
    var mid = getModId(ctx);
    var mod = BANCO_MODULOS[mid];
    if (mod && mod.saudacoes) {
      var txt = mod.saudacoes[ctx.secao] || mod.saudacoes.conceito;
      adicionarMensagem('bot', txt);
      return;
    }
    if (ctx.ehInicio) {
      adicionarMensagem(
        'bot',
        'Olá! Sou o <strong>Guru</strong>, seu tutor na <strong>CFIS — Central de Física</strong>.<br>' +
        'Escolha um módulo (<code>M0</code>–<code>M9</code>) ou me diga qual conceito, gráfico ou exercício quer revisar agora!'
      );
      return;
    }
    adicionarMensagem(
      'bot',
      'Olá! Sou o <strong>Guru</strong>, seu tutor em <strong>' + escaparHtml(formatarTituloCtx(ctx)) + '</strong>.<br>' +
      'Posso ajudar com conceitos, análise gráfica, conversão para o SI ou destravar qualquer exercício. Qual é a sua dúvida?'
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
    if (btn) { btn.disabled = estado; btn.textContent = estado ? '...' : 'Enviar'; }
    if (inp) inp.disabled = estado;
  }

  function limparConversa() {
    historico = [];
    interactionId = '';
    usuarioJaInteragiu = false;
    var box = document.getElementById('guru-msgs');
    if (box) box.innerHTML = '';
    setEnviando(false);
    saudacaoInicial();
  }

  function enviarPergunta(textoRaw) {
    var texto = String(textoRaw || '').trim();
    if (!texto || enviando) return;
    usuarioJaInteragiu = true;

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
      }, 180);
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
      .catch(function () {
        if (loadEl.parentNode) loadEl.parentNode.removeChild(loadEl);
        adicionarMensagem('bot', formatarTexto(respostaOffline(texto)));
      })
      .then(function () {
        setEnviando(false);
        var campo = document.getElementById('guru-input');
        if (campo && aberto) campo.focus();
      });
  }

  function gerarChipsHtml(ctx) {
    var mid = getModId(ctx);
    var mod = BANCO_MODULOS[mid];
    var chips;
    if (mod && mod.chips && mod.chips.length) {
      chips = mod.chips;
    } else if (Array.isArray(ctx.topicos) && ctx.topicos.length) {
      chips = ctx.topicos.filter(Boolean).slice(0, 4).map(function (t) {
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
      var lbl = escaparHtml(c.rotulo).replace(/([A-Za-zÀ-ÿΔθμσωρλτ])_([A-Za-zÀ-ÿ0-9⊥∥,]+)/g, '$1<sub>$2</sub>');
      return '<button type="button" class="guru-chip" data-guru-q="' + escaparHtml(c.pergunta).replace(/"/g, '&quot;') + '">' + lbl + '</button>';
    }).join('');
  }

  function sincronizarContexto() {
    var ctx = getContexto();
    var chave = (ctx.codigo || '') + '|' + (ctx.secao || '');
    if (chave === ultimaChaveCtx) return;
    ultimaChaveCtx = chave;
    var ban = document.querySelector('#cfis-guru-drawer .guru-ctx-banner');
    if (ban) {
      var secLbl = ROTULOS_SECAO[ctx.secao] || '';
      ban.innerHTML = '<span>Contexto: <strong>' + escaparHtml(formatarTituloCtx(ctx)) + (secLbl ? ' • ' + secLbl : '') + '</strong></span>';
    }
    var chipBox = document.querySelector('#cfis-guru-drawer .guru-chips');
    if (chipBox) {
      chipBox.innerHTML = gerarChipsHtml(ctx);
      chipBox.querySelectorAll('[data-guru-q]').forEach(function (chip) {
        chip.addEventListener('click', function () { enviarPergunta(chip.getAttribute('data-guru-q')); });
      });
    }
    if (!usuarioJaInteragiu) {
      var box = document.getElementById('guru-msgs');
      if (box) { box.innerHTML = ''; saudacaoInicial(); }
    }
  }

  function construirUI() {
    var topbarRight = document.querySelector('.topbar-right');
    var btnProj = document.getElementById('btn-projetor');
    if (topbarRight && !document.getElementById('btn-guru-topo')) {
      var btn = document.createElement('button');
      btn.id = 'btn-guru-topo';
      btn.type = 'button';
      btn.className = 'btn-guru-topo';
      btn.title = 'Guru — Tutor de Física (Gemini + Tutor Local M0–M9)';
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

    if (document.getElementById('cfis-guru-drawer')) { sincronizarContexto(); return; }
    var ctx = getContexto();
    ultimaChaveCtx = (ctx.codigo || '') + '|' + (ctx.secao || '');
    var secLbl = ROTULOS_SECAO[ctx.secao] || '';

    var drawer = document.createElement('aside');
    drawer.id = 'cfis-guru-drawer';
    drawer.className = 'guru-drawer';
    drawer.setAttribute('aria-label', 'Guru — Tutor de Física');
    drawer.innerHTML =
      '<div class="guru-header">' +
        '<div>' +
          '<strong style="font-size:0.98rem;display:block;">Guru • Tutor de Física</strong>' +
          '<span style="font-size:0.74rem;opacity:0.9;">' + (getWebAppUrl() ? 'Híbrido: Gemini + Tutor Local M0–M9' : 'Tutor Local Offline M0–M9') + '</span>' +
        '</div>' +
        '<div style="display:flex;gap:0.35rem;align-items:center;">' +
          '<button id="guru-btn-limpar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Iniciar nova conversa">Limpar</button>' +
          '<button id="guru-btn-copiar" type="button" class="btn btn-sm" style="background:rgba(255,255,255,0.18);color:#fff;border:1px solid rgba(255,255,255,0.35);" title="Copiar prompt completo com contexto do módulo">Copiar</button>' +
          '<button id="guru-btn-fechar" type="button" class="btn-fechar" style="width:32px;height:32px;background:rgba(255,255,255,0.18);color:#fff;border-color:rgba(255,255,255,0.35);" aria-label="Fechar Guru">✕</button>' +
        '</div>' +
      '</div>' +
      '<div class="guru-ctx-banner">' +
        '<span>Contexto: <strong>' + escaparHtml(formatarTituloCtx(ctx)) + (secLbl ? ' • ' + secLbl : '') + '</strong></span>' +
      '</div>' +
      '<div id="guru-msgs" class="guru-msgs"></div>' +
      '<div class="guru-chips">' + gerarChipsHtml(ctx) + '</div>' +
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
      chip.addEventListener('click', function () { enviarPergunta(chip.getAttribute('data-guru-q')); });
    });

    // Atualiza contexto automaticamente ao alternar abas (Conceito / Lab / Bancada / Prática)
    document.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest('.tab-btn[data-tab]')) {
        setTimeout(sincronizarContexto, 40);
      }
    });
  }

  function abrir() {
    construirUI();
    sincronizarContexto();
    aberto = true;
    document.getElementById('cfis-guru-drawer').classList.add('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.add('ativo');
    setTimeout(function () { var inp = document.getElementById('guru-input'); if (inp) inp.focus(); }, 120);
  }

  function fechar() {
    aberto = false;
    var d = document.getElementById('cfis-guru-drawer');
    if (d) d.classList.remove('aberto');
    var btn = document.getElementById('btn-guru-topo');
    if (btn) btn.classList.remove('ativo');
  }

  function alternar() { if (aberto) fechar(); else abrir(); }

  function perguntarSobre(enunciado) {
    abrir();
    enviarPergunta('Pode me orientar passo a passo neste exercício (sem dar a resposta pronta logo de cara)?\n\n' + enunciado);
  }

  window.CFIS_GURU = {
    abrir: abrir,
    fechar: fechar,
    alternar: alternar,
    perguntarSobre: perguntarSobre,
    limpar: limparConversa,
    banco: BANCO_MODULOS
  };

  document.addEventListener('DOMContentLoaded', construirUI);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && aberto) fechar();
  });
})();
