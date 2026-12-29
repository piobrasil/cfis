/* =========================================================================
   CFIS — Módulo M0 • Questões Preservadas da Aula 1 (Pot-10, OG, SI, Revisão),
   Situações-Problema (SP1/SP2) e Banco de Questões (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M0_QUESTOES = {
  "professor": [
    {
      "id": "m0p1",
      "origem": "Exercício 1 (A1EP1)",
      "enunciado": "O raio médio da Terra é cerca de $6.370.000\\,\\text{m}$. Escreva esse número em notação científica e determine sua ordem de grandeza.",
      "gab": "$6{,}37 \\times 10^6\\,\\text{m}$ • OG: $10^7\\,\\text{m}$",
      "res": "Como $6{,}37 \\ge \\sqrt{10}\\approx 3{,}16$, arredonda-se para $10^{6+1}=10^7\\,\\text{m}$.",
      "diagrama": "<svg viewBox=\"0 0 360 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Algarismos significativos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"30\" y=\"24\" width=\"300\" height=\"44\" rx=\"8\" class=\"d-card\"/><text x=\"180\" y=\"52\" text-anchor=\"middle\" class=\"d-ptxt\" style=\"font-size:16px\">0,00  3  4  0  m</text><text x=\"108\" y=\"88\" text-anchor=\"middle\" class=\"d-sub\">zeros à esq.: não contam</text><text x=\"235\" y=\"88\" text-anchor=\"middle\" class=\"d-txt\">3 sig. (zero final conta!)</text></svg>"
    },
    {
      "id": "m0p2",
      "origem": "Exercício 2 (A1EP3)",
      "enunciado": "Um foguete se deslocou, percorrendo, em média, $40.000\\,\\text{km/h}$. Qual foi a ordem de grandeza do deslocamento, em metros, realizado pelo foguete durante $9\\,\\text{h}$?",
      "gab": "$10^9\\,\\text{m}$",
      "res": "$\\Delta s = 40.000 \\times 9 = 360.000\\,\\text{km} = 3{,}6 \\times 10^8\\,\\text{m}$. Como $3{,}6 \\ge 3{,}16$, OG $= 10^9\\,\\text{m}$."
    },
    {
      "id": "m0p3",
      "origem": "Exercício 3 (A1EP4)",
      "enunciado": "Um elevador tem capacidade máxima para $8$ pessoas. Supondo cada pessoa com $80\\,\\text{kg}$, em média, determine a ordem de grandeza, em quilogramas, que o elevador pode transportar.",
      "gab": "$10^3\\,\\text{kg}$",
      "res": "$m = 8 \\times 80 = 640\\,\\text{kg} = 6{,}4 \\times 10^2\\,\\text{kg} \\implies \\text{OG} = 10^3\\,\\text{kg}$."
    },
    {
      "id": "m0p4",
      "origem": "Exercício 4 (A1EP6)",
      "enunciado": "Como transformamos $1\\,\\text{m}^3$ em $\\text{cm}^3$?",
      "gab": "$1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3$",
      "res": "Como $1\\,\\text{m} = 10^2\\,\\text{cm}$, elevamos ao cubo: $1\\,\\text{m}^3 = (10^2\\,\\text{cm})^3 = 10^6\\,\\text{cm}^3$."
    },
    {
      "id": "m0p5",
      "origem": "Exercício 5 (A1EP8)",
      "enunciado": "Qual a ordem de grandeza, em $\\text{km/h}$, da velocidade orbital da Terra em torno do Sol? Dado: $R = 1{,}5\\times 10^8\\,\\text{km}$ e $v = \\frac{2\\pi R}{\\Delta t}$.",
      "gab": "$10^5\\,\\text{km/h}$",
      "res": "$\\Delta t \\approx 365 \\times 24 = 8.760\\,\\text{h} \\implies v \\approx 1{,}075 \\times 10^5\\,\\text{km/h} \\implies \\text{OG} = 10^5\\,\\text{km/h}$."
    },
    {
      "id": "m0p6",
      "origem": "Exercício 6 (A1EP10)",
      "enunciado": "A unidade astronômica (UA) é a distância da Terra ao Sol. O raio da órbita de Marte é $1{,}5\\,\\text{UA}$. Quando a linha Terra–Sol é perpendicular ($90^\\circ$) à linha Marte–Sol, qual é a distância entre a Terra e Marte em UA?",
      "gab": "$\\approx 1{,}8\\,\\text{UA}$",
      "res": "Por Pitágoras: $d = \\sqrt{1^2 + 1{,}5^2} = \\sqrt{3{,}25} \\approx 1{,}8\\,\\text{UA}$."
    }
  ],
  "aluno": [
    {
      "id": "m0a1",
      "origem": "Exercício 1 (A1EA1)",
      "enunciado": "Escreva em notação científica: (a) $149.600.000\\,\\text{km}$ (Sol–Terra); (b) $300.000.000\\,\\text{m/s}$ (luz); (c) $0{,}00000000005\\,\\text{mm}$ (átomo); (d) $-0{,}00000000000000000016\\,\\text{C}$ (elétron).",
      "gab": "(a) $1{,}496\\times 10^8$; (b) $3{,}0\\times 10^8$; (c) $5{,}0\\times 10^{-11}$; (d) $-1{,}6\\times 10^{-19}$",
      "res": "Desloque a vírgula até restar $1 \\le |a| < 10$ e conte as casas no expoente de base $10$."
    },
    {
      "id": "m0a2",
      "origem": "Exercício 2 (A1EA2)",
      "enunciado": "Qual a ordem de grandeza do número de segundos existentes em um século?",
      "gab": "R.: $10^9\\,\\text{s}$",
      "res": "$100 \\times 365 \\times 24 \\times 3600 \\approx 3{,}15 \\times 10^9\\,\\text{s}$."
    },
    {
      "id": "m0a3",
      "origem": "Exercício 3 (A1EA4)",
      "enunciado": "Efetue as operações: (a) $2\\cdot 10^5 + 3\\cdot 10^5$; (b) $3\\cdot 10^6 + 4\\cdot 10^7$; (c) $210.000.000 \\div 0{,}000007$.",
      "gab": "(a) $5\\cdot 10^5$; (b) $4{,}3\\cdot 10^7$; (c) $3\\cdot 10^{13}$",
      "res": "Na soma, iguale os expoentes: $0{,}3\\cdot 10^7 + 4\\cdot 10^7 = 4{,}3\\cdot 10^7$. Na divisão: $(2{,}1\\cdot 10^8)/(7\\cdot 10^{-6}) = 3\\cdot 10^{13}$."
    },
    {
      "id": "m0a4",
      "origem": "Exercício 4 (A1EA5)",
      "enunciado": "A massa do Sol é $1{,}99\\times 10^{30}\\,\\text{kg}$ e a do átomo de hidrogênio é $1{,}67\\times 10^{-27}\\,\\text{kg}$. Quantos átomos de hidrogênio há aproximadamente no Sol?",
      "gab": "R.: $1{,}2 \\times 10^{57}$",
      "res": "$N = \\frac{1{,}99\\times 10^{30}}{1{,}67\\times 10^{-27}} \\approx 1{,}19\\times 10^{57}$."
    },
    {
      "id": "m0a5",
      "origem": "Exercício 5 (A1EA6)",
      "enunciado": "A massa da Terra é $5{,}98 \\times 10^{24}\\,\\text{kg}$. Qual é sua ordem de grandeza?",
      "gab": "R.: $10^{25}\\,\\text{kg}$",
      "res": "Como $5{,}98 \\ge 3{,}16$, eleva-se o expoente em $1$: $10^{25}\\,\\text{kg}$."
    },
    {
      "id": "m0a6",
      "origem": "Exercício 6 (A1EA8)",
      "enunciado": "O coração bombeia cerca de $20\\,\\text{L/min}$. Qual a ordem de grandeza do volume bombeado em um dia?",
      "gab": "R.: $10^4\\,\\text{L}$",
      "res": "$20 \\times 1440 = 28.800\\,\\text{L} = 2{,}88 \\times 10^4\\,\\text{L} \\implies \\text{OG} = 10^4\\,\\text{L}$."
    },
    {
      "id": "m0a7",
      "origem": "Exercício 7 (A1EA10)",
      "enunciado": "Um experimento começou às $14\\text{h}30\\text{min}$ e terminou às $23\\text{h}45\\text{min}$. Expresse o tempo total em horas, minutos e segundos.",
      "gab": "R.: $9{,}25\\,\\text{h}$; $555\\,\\text{min}$; $3{,}33\\times 10^4\\,\\text{s}$",
      "res": "$9\\text{h}15\\text{min} = 9{,}25\\,\\text{h} = 555\\,\\text{min} = 33.300\\,\\text{s}$."
    },
    {
      "id": "m0a8",
      "origem": "Exercício 8 (A1EA12)",
      "enunciado": "Na Física, **1 ano-luz** refere-se a qual grandeza e qual seu valor aproximado no SI ($v_{\\text{luz}} = 300.000\\,\\text{km/s}$)?",
      "gab": "Distância • $\\approx 9{,}46 \\times 10^{15}\\,\\text{m}$",
      "res": "$d = 3\\times 10^8 \\times (365\\times 24\\times 3600) \\approx 9{,}46 \\times 10^{15}\\,\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m0sp1",
      "tag": "SP1 • Construção Civil (A1SP1)",
      "titulo": "Logística do Elevador de Carga em Edifício de 60 Andares",
      "bloom": "Conversão & Planejamento",
      "texto": "Você é estagiário na construção de um edifício de 60 andares. O elevador de carga temporário tem capacidade nominal de ordem de grandeza $10^3\\,\\text{kg}$. A equipe deseja subir, em uma única viagem, $12$ operários (massa média $80\\,\\text{kg}$ cada) e um lote de sacos de argamassa ($20.000\\,\\text{g}$ cada).<br><br>Converta a massa do saco para o SI, expresse a massa dos operários em notação científica, determine o número máximo de sacos sem ultrapassar $10^3\\,\\text{kg}$ e verifique se é possível fazer $10$ ciclos completos (ida e volta) de $200\\,\\text{m}$ em menos de $1\\,\\text{h}$ com velocidade de $0{,}05\\,\\text{km/min}$.",
      "parecer": "<strong>Massa dos sacos:</strong> $20.000\\,\\text{g} = 20\\,\\text{kg}$. <strong>Operários:</strong> $12\\times 80 = 960\\,\\text{kg} = 9{,}6\\times 10^2\\,\\text{kg}$.<br><strong>Capacidade restante:</strong> $1000 - 960 = 40\\,\\text{kg} \\implies$ no máximo <strong>2 sacos</strong>.<br><strong>Logística:</strong> $v = 0{,}05\\,\\text{km/min} = 50\\,\\text{m/min}$. Cada subida de $200\\,\\text{m}$ leva $4\\,\\text{min}$ ($240\\,\\text{s}$), logo 1 ciclo (ida + volta) leva $8\\,\\text{min}$. Para $10$ ciclos: $80\\,\\text{min} > 60\\,\\text{min}$ → <strong>NÃO é possível</strong> em menos de 1 hora.",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Escala de prefixos SI\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"25\" y1=\"62\" x2=\"375\" y2=\"62\" class=\"d-axis\"/><circle cx=\"55\" cy=\"62\" r=\"5\" fill=\"var(--primary,#0369A1)\"/><text x=\"55\" y=\"45\" text-anchor=\"middle\" class=\"d-ptxt\">μ (10⁻⁶)</text><circle cx=\"130\" cy=\"62\" r=\"5\" fill=\"var(--primary,#0369A1)\"/><text x=\"130\" y=\"45\" text-anchor=\"middle\" class=\"d-ptxt\">m (10⁻³)</text><circle cx=\"205\" cy=\"62\" r=\"6\" fill=\"var(--amber,#D97706)\"/><text x=\"205\" y=\"45\" text-anchor=\"middle\" class=\"d-txt\">10⁰ (SI)</text><circle cx=\"280\" cy=\"62\" r=\"5\" fill=\"var(--green,#15803D)\"/><text x=\"280\" y=\"45\" text-anchor=\"middle\" class=\"d-txt\">k (10³)</text><circle cx=\"348\" cy=\"62\" r=\"5\" fill=\"var(--green,#15803D)\"/><text x=\"348\" y=\"45\" text-anchor=\"middle\" class=\"d-txt\">M (10⁶)</text><text x=\"200\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">Cada passo à direita ×10³ • Notação científica: 1 ≤ |a| &lt; 10</text></svg>"
    },
    {
      "id": "m0sp2",
      "tag": "SP2 • Data Center (A1SP2)",
      "titulo": "Eficiência Hídrica no Resfriamento de Servidor",
      "bloom": "Dimensionamento & Decisão",
      "texto": "Um servidor de alta performance dissipa calor com um fluxo de fluido refrigerante de $3.200\\,\\text{g/min}$. Expresse a massa total que circula em um dia ($1440\\,\\text{min}$) em notação científica (SI). Considerando moléculas de massa média $10^{-26}\\,\\text{kg}$, determine a ordem de grandeza do número de partículas circulando em $1\\,\\text{h}$. Por fim, se o consumo mensal é $1{,}5\\times 10^5\\,\\text{L}$, avalie se um reservatório de emergência de $1{,}2\\,\\text{m}^3$ sustenta $8\\,\\text{h}$ sem reabastecimento.",
      "parecer": "<strong>Massa diária:</strong> $3{,}2\\,\\text{kg/min} \\times 1440\\,\\text{min} = 4.608\\,\\text{kg} = 4{,}61 \\times 10^3\\,\\text{kg}$.<br><strong>Partículas em 1 h:</strong> $m_{1\\text{h}} = 3{,}2\\times 60 = 192\\,\\text{kg} \\implies N = 192 / 10^{-26} = 1{,}92\\times 10^{28} \\implies \\text{OG} = 10^{28}$.<br><strong>Reserva de 8 h:</strong> consumo horário $= 1{,}5\\times 10^5 / (30\\times 24) \\approx 208{,}3\\,\\text{L/h}$. Em $8\\,\\text{h}$: $1.667\\,\\text{L} = 1{,}67\\,\\text{m}^3 > 1{,}2\\,\\text{m}^3$ → <strong>Insuficiente!</strong> É necessário ampliar o tanque.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Barra de incerteza e média experimental\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"35\" y1=\"58\" x2=\"345\" y2=\"58\" class=\"d-axis\"/><line x1=\"125\" y1=\"58\" x2=\"255\" y2=\"58\" stroke=\"var(--primary,#0369A1)\" stroke-width=\"5\"/><line x1=\"125\" y1=\"44\" x2=\"125\" y2=\"72\" class=\"d-pri\"/><line x1=\"255\" y1=\"44\" x2=\"255\" y2=\"72\" class=\"d-pri\"/><circle cx=\"190\" cy=\"58\" r=\"6\" fill=\"var(--amber,#D97706)\"/><text x=\"190\" y=\"34\" text-anchor=\"middle\" class=\"d-ptxt\">x̄ ± Δx</text><text x=\"125\" y=\"92\" text-anchor=\"middle\" class=\"d-sub\">x̄ − Δx</text><text x=\"255\" y=\"92\" text-anchor=\"middle\" class=\"d-sub\">x̄ + Δx</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m0b1",
      "nivel": "basico",
      "q": "Escreva $0{,}00045$ em notação científica.",
      "alternativas": [
        "$4{,}5\\times 10^{4}$",
        "$4{,}5\\times 10^{-4}$",
        "$4{,}5\\times 10^{-3}$",
        "$45\\times 10^{-5}$"
      ],
      "correta": 1,
      "gab": "$4{,}5\\times 10^{-4}$",
      "res": "A vírgula avança 4 casas para a direita."
    },
    {
      "id": "m0b2",
      "nivel": "basico",
      "q": "Converta $7\\,\\text{km}$ para metros (SI).",
      "alternativas": [
        "$70.000\\,\\text{m}$",
        "$700\\,\\text{m}$",
        "$70\\,\\text{m}$",
        "$7.000\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$7.000\\,\\text{m}$",
      "res": "$1\\,\\text{km} = 10^3\\,\\text{m}$."
    },
    {
      "id": "m0b3",
      "nivel": "basico",
      "q": "Converta $2{,}4\\,\\text{min}$ para segundos (SI).",
      "alternativas": [
        "$124\\,\\text{s}$",
        "$144\\,\\text{s}$",
        "$14{,}4\\,\\text{s}$",
        "$240\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$144\\,\\text{s}$",
      "res": "$2{,}4 \\times 60 = 144\\,\\text{s}$."
    },
    {
      "id": "m0b4",
      "nivel": "basico",
      "q": "Converta $4\\,\\text{t}$ (toneladas) para quilogramas.",
      "alternativas": [
        "$40.000\\,\\text{kg}$",
        "$40\\,\\text{kg}$",
        "$400\\,\\text{kg}$",
        "$4.000\\,\\text{kg}$"
      ],
      "correta": 3,
      "gab": "$4.000\\,\\text{kg}$",
      "res": "$1\\,\\text{t} = 10^3\\,\\text{kg}$."
    },
    {
      "id": "m0b5",
      "nivel": "basico",
      "q": "Converta $580\\,\\text{cm}$ para metros.",
      "alternativas": [
        "$0{,}58\\,\\text{m}$",
        "$58\\,\\text{m}$",
        "$58.000\\,\\text{m}$",
        "$5{,}8\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$5{,}8\\,\\text{m}$",
      "res": "$580 \\div 100 = 5{,}8\\,\\text{m}$."
    },
    {
      "id": "m0b6",
      "nivel": "basico",
      "q": "Qual é a unidade base de **temperatura termodinâmica** no SI?",
      "alternativas": [
        "Joule ($\\text{J}$)",
        "Fahrenheit ($^\\circ\\text{F}$)",
        "Celsius ($^\\circ\\text{C}$)",
        "Kelvin ($\\text{K}$)"
      ],
      "correta": 3,
      "gab": "Kelvin ($\\text{K}$)",
      "res": "No SI, não é grau Celsius; é Kelvin (sem símbolo de grau)."
    },
    {
      "id": "m0b7",
      "nivel": "basico",
      "q": "Qual o prefixo SI correspondente a $10^{-6}$?",
      "alternativas": [
        "mili ($\\text{m}$)",
        "micro ($\\mu$)",
        "nano ($\\text{n}$)",
        "mega ($\\text{M}$)"
      ],
      "correta": 1,
      "gab": "micro ($\\mu$)",
      "res": "Ex.: $1\\,\\mu\\text{m} = 10^{-6}\\,\\text{m}$."
    },
    {
      "id": "m0b8",
      "nivel": "basico",
      "q": "Qual o prefixo SI correspondente a $10^{9}$?",
      "alternativas": [
        "quilo ($\\text{k}$)",
        "tera ($\\text{T}$)",
        "mega ($\\text{M}$)",
        "giga ($\\text{G}$)"
      ],
      "correta": 3,
      "gab": "giga ($\\text{G}$)",
      "res": "Ex.: $1\\,\\text{GW} = 10^9\\,\\text{W}$."
    },
    {
      "id": "m0b9",
      "nivel": "basico",
      "q": "Converta $1\\,\\text{km}^2$ para $\\text{m}^2$.",
      "alternativas": [
        "$10^6\\,\\text{m}^2$",
        "$10^9\\,\\text{m}^2$",
        "$10^3\\,\\text{m}^2$",
        "$10^4\\,\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$10^6\\,\\text{m}^2$",
      "res": "$(10^3\\,\\text{m})^2 = 10^6\\,\\text{m}^2$."
    },
    {
      "id": "m0b10",
      "nivel": "basico",
      "q": "Quantos algarismos significativos tem $0{,}00340\\,\\text{m}$?",
      "gab": "$3$ algarismos significativos",
      "res": "Zeros à esquerda não contam; restam $3, 4, 0$."
    },
    {
      "id": "m0b11",
      "nivel": "basico",
      "q": "Determine a ordem de grandeza de $2{,}8\\times 10^4$.",
      "gab": "$10^4$",
      "res": "Como $2{,}8 < 3{,}16$, mantém-se $10^4$."
    },
    {
      "id": "m0i1",
      "nivel": "intermediario",
      "q": "Calcule $(3\\cdot 10^6) + (4\\cdot 10^7)$ em notação científica.",
      "gab": "$4{,}3\\times 10^7$",
      "res": "$0{,}3\\cdot 10^7 + 4\\cdot 10^7 = 4{,}3\\cdot 10^7$."
    },
    {
      "id": "m0i2",
      "nivel": "intermediario",
      "q": "Calcule $0{,}000012 \\times 0{,}0000003 \\times 0{,}0004$.",
      "gab": "$1{,}44\\times 10^{-15}$",
      "res": "$(1{,}2\\cdot 10^{-5})(3\\cdot 10^{-7})(4\\cdot 10^{-4}) = 14{,}4\\cdot 10^{-16} = 1{,}44\\cdot 10^{-15}$."
    },
    {
      "id": "m0i3",
      "nivel": "intermediario",
      "q": "Em um hotel com $200$ apartamentos, cada um consome $100\\,\\text{L/dia}$. Qual a OG do reservatório diário em $\\text{m}^3$?",
      "gab": "$10^1\\,\\text{m}^3$",
      "res": "$20.000\\,\\text{L} = 20\\,\\text{m}^3 = 2\\times 10^1\\,\\text{m}^3 \\implies 10^1\\,\\text{m}^3$."
    },
    {
      "id": "m0i4",
      "nivel": "intermediario",
      "q": "Um carro tem tanque de $54\\,\\text{L}$ e faz $12\\,\\text{km/L}$. Qual a OG da autonomia em metros?",
      "gab": "$10^6\\,\\text{m}$",
      "res": "$54\\times 12 = 648\\,\\text{km} = 6{,}48\\times 10^5\\,\\text{m} \\implies 10^6\\,\\text{m}$."
    },
    {
      "id": "m0i5",
      "nivel": "intermediario",
      "q": "Converta a densidade da água ($1\\,\\text{g/cm}^3$) para $\\text{kg/m}^3$.",
      "gab": "$1.000\\,\\text{kg/m}^3$",
      "res": "$\\frac{10^{-3}\\,\\text{kg}}{10^{-6}\\,\\text{m}^3} = 10^3\\,\\text{kg/m}^3$."
    },
    {
      "id": "m0i6",
      "nivel": "intermediario",
      "q": "Um paquímetro de resolução $0{,}05\\,\\text{mm}$ mostra $17\\,\\text{mm}$ na escala fixa e o $8^\\circ$ traço do nônio coincidindo. Qual a leitura?",
      "gab": "$17{,}40\\pm 0{,}05\\,\\text{mm}$",
      "res": "$17 + 8\\times 0{,}05 = 17{,}40\\,\\text{mm}$."
    },
    {
      "id": "m0d1",
      "nivel": "desafiador",
      "q": "Uma pessoa perde $2{,}3\\,\\text{kg}$ por semana. Expresse essa taxa em $\\text{mg/s}$.",
      "gab": "$3{,}8\\,\\text{mg/s}$",
      "res": "$\\frac{2{,}3\\times 10^6\\,\\text{mg}}{7\\times 86400\\,\\text{s}} \\approx 3{,}80\\,\\text{mg/s}$."
    },
    {
      "id": "m0d2",
      "nivel": "desafiador",
      "q": "Em $n=4$ medidas de comprimento ($12{,}1; 12{,}3; 12{,}0; 12{,}4\\,\\text{cm}$), estime $\\bar{x}\\pm s/\\sqrt{n}$.",
      "gab": "$12{,}20\\pm 0{,}09\\,\\text{cm}$",
      "res": "$\\bar{x}=12{,}20$; $s\\approx 0{,}183$; $s/\\sqrt{4}=0{,}091\\,\\text{cm}$."
    },
    {
      "id": "m0d3",
      "nivel": "desafiador",
      "q": "Um sino bate a cada meia hora, todos os dias. Qual a ordem de grandeza do total de batidas em um ano?",
      "gab": "$10^4$",
      "res": "$48 \\times 365 = 17.520 = 1{,}75\\times 10^4 \\implies \\text{OG} = 10^4$."
    },
    {
      "id": "m0d4",
      "nivel": "desafiador",
      "q": "Se você contar $1$ moeda por segundo durante $16\\,\\text{h/dia}$, quantos anos levaria para contar $2\\times 10^9$ moedas?",
      "gab": "$\\approx 95$ anos",
      "res": "Por dia: $57.600$ moedas. Por ano: $2{,}10\\times 10^7$. Logo $2\\times 10^9 / 2{,}10\\times 10^7 \\approx 95{,}1$ anos."
    },
    {
      "id": "m0n1",
      "nivel": "basico",
      "q": "Escreva $35.000$ em notação científica.",
      "alternativas": [
        "$3{,}5\\times 10^{-4}$",
        "$3{,}5\\times 10^4$",
        "$35\\times 10^3$",
        "$0{,}35\\times 10^5$"
      ],
      "correta": 1,
      "gab": "$3{,}5\\times 10^4$",
      "res": "Desloca-se a vírgula 4 casas à esquerda."
    },
    {
      "id": "m0n2",
      "nivel": "basico",
      "q": "Converta $2{,}5\\,\\text{km}$ para metros.",
      "alternativas": [
        "$250\\,\\text{m}$",
        "$25.000\\,\\text{m}$",
        "$0{,}0025\\,\\text{m}$",
        "$2.500\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$2.500\\,\\text{m}$",
      "res": "$2{,}5\\times 10^3 = 2.500\\,\\text{m}$."
    },
    {
      "id": "m0n3",
      "nivel": "basico",
      "q": "Qual o prefixo SI para $10^{-9}$?",
      "alternativas": [
        "micro ($\\mu$)",
        "nano ($\\text{n}$)",
        "pico ($\\text{p}$)",
        "mili ($\\text{m}$)"
      ],
      "correta": 1,
      "gab": "nano ($\\text{n}$)",
      "res": "$1\\,\\text{nm} = 10^{-9}\\,\\text{m}$."
    },
    {
      "id": "m0n4",
      "nivel": "basico",
      "q": "Qual o prefixo SI para $10^6$?",
      "alternativas": [
        "mili ($\\text{m}$)",
        "mega ($\\text{M}$)",
        "quilo ($\\text{k}$)",
        "giga ($\\text{G}$)"
      ],
      "correta": 1,
      "gab": "mega ($\\text{M}$)",
      "res": "$1\\,\\text{MW} = 10^6\\,\\text{W}$."
    },
    {
      "id": "m0n5",
      "nivel": "basico",
      "q": "Converta $450\\,\\text{mL}$ para litros.",
      "alternativas": [
        "$0{,}045\\,\\text{L}$",
        "$45\\,\\text{L}$",
        "$0{,}45\\,\\text{L}$",
        "$4{,}5\\,\\text{L}$"
      ],
      "correta": 2,
      "gab": "$0{,}45\\,\\text{L}$",
      "res": "$450 \\div 1000 = 0{,}45\\,\\text{L}$."
    },
    {
      "id": "m0n6",
      "nivel": "basico",
      "q": "Qual é a unidade base de **corrente elétrica** no SI?",
      "alternativas": [
        "watt ($\\text{W}$)",
        "ampère ($\\text{A}$)",
        "ohm ($\\Omega$)",
        "volt ($\\text{V}$)"
      ],
      "correta": 1,
      "gab": "ampère ($\\text{A}$)",
      "res": "Grandeza fundamental do SI."
    },
    {
      "id": "m0n7",
      "nivel": "basico",
      "q": "Quantos algarismos significativos tem $1{,}200\\,\\text{s}$?",
      "alternativas": [
        "$2$",
        "$1$",
        "$3$",
        "$4$"
      ],
      "correta": 3,
      "gab": "$4$",
      "res": "Zeros à direita após a vírgula são significativos."
    },
    {
      "id": "m0n8",
      "nivel": "basico",
      "q": "Qual a ordem de grandeza de $8\\times 10^3$?",
      "alternativas": [
        "$10^4$",
        "$10^2$",
        "$10^3$",
        "$10^5$"
      ],
      "correta": 0,
      "gab": "$10^4$",
      "res": "Como $8 > \\sqrt{10}\\approx 3{,}16$, arredonda-se para $10^4$."
    },
    {
      "id": "m0n9",
      "nivel": "basico",
      "q": "Converta $1\\,\\text{h}$ para segundos.",
      "alternativas": [
        "$1.800\\,\\text{s}$",
        "$60\\,\\text{s}$",
        "$3.600\\,\\text{s}$",
        "$600\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$3.600\\,\\text{s}$",
      "res": "$60\\times 60 = 3.600\\,\\text{s}$."
    },
    {
      "id": "m0n10",
      "nivel": "basico",
      "q": "Em $x = (12{,}4 \\pm 0{,}2)\\,\\text{cm}$, qual é a incerteza absoluta?",
      "alternativas": [
        "$0{,}016\\,\\text{cm}$",
        "$12{,}6\\,\\text{cm}$",
        "$12{,}4\\,\\text{cm}$",
        "$0{,}2\\,\\text{cm}$"
      ],
      "correta": 3,
      "gab": "$0{,}2\\,\\text{cm}$",
      "res": "É o valor após o símbolo $\\pm$."
    },
    {
      "id": "m0n11",
      "nivel": "basico",
      "q": "Converta $2{,}0\\,\\text{m}^2$ para $\\text{cm}^2$.",
      "alternativas": [
        "$20.000\\,\\text{cm}^2$",
        "$200\\,\\text{cm}^2$",
        "$2.000\\,\\text{cm}^2$",
        "$200.000\\,\\text{cm}^2$"
      ],
      "correta": 0,
      "gab": "$20.000\\,\\text{cm}^2$",
      "res": "$1\\,\\text{m}^2 = 10^4\\,\\text{cm}^2$."
    },
    {
      "id": "m0n12",
      "nivel": "basico",
      "q": "Converta $5\\,\\text{g/cm}^3$ para $\\text{kg/m}^3$.",
      "alternativas": [
        "$500\\,\\text{kg/m}^3$",
        "$50\\,\\text{kg/m}^3$",
        "$5.000\\,\\text{kg/m}^3$",
        "$0{,}005\\,\\text{kg/m}^3$"
      ],
      "correta": 2,
      "gab": "$5.000\\,\\text{kg/m}^3$",
      "res": "Multiplica-se por $1.000$."
    },
    {
      "id": "m0n13",
      "nivel": "basico",
      "q": "Qual a unidade base de **quantidade de matéria** no SI?",
      "alternativas": [
        "grama ($\\text{g}$)",
        "mol ($\\text{mol}$)",
        "candela ($\\text{cd}$)",
        "litro ($\\text{L}$)"
      ],
      "correta": 1,
      "gab": "mol ($\\text{mol}$)",
      "res": "Uma das 7 unidades de base do SI."
    },
    {
      "id": "m0n14",
      "nivel": "intermediario",
      "q": "A média de três medidas ($10{,}1$; $10{,}3$; $10{,}2\\,\\text{cm}$) é:",
      "alternativas": [
        "$10{,}3\\,\\text{cm}$",
        "$10{,}0\\,\\text{cm}$",
        "$10{,}2\\,\\text{cm}$",
        "$10{,}1\\,\\text{cm}$"
      ],
      "correta": 2,
      "gab": "$10{,}2\\,\\text{cm}$",
      "res": "$(10{,}1+10{,}3+10{,}2)/3 = 10{,}2\\,\\text{cm}$."
    },
    {
      "id": "m0n15",
      "nivel": "intermediario",
      "q": "Qual a incerteza relativa percentual de $(20{,}0 \\pm 0{,}5)\\,\\text{m}$?",
      "alternativas": [
        "$0{,}5\\%$",
        "$2{,}5\\%$",
        "$4{,}0\\%$",
        "$5{,}0\\%$"
      ],
      "correta": 1,
      "gab": "$2{,}5\\%$",
      "res": "$(0{,}5/20)\\times 100\\% = 2{,}5\\%$."
    },
    {
      "id": "m0n16",
      "nivel": "intermediario",
      "q": "Um tanque de $1{,}5\\,\\text{m}^3$ comporta quantos litros?",
      "alternativas": [
        "$1.500\\,\\text{L}$",
        "$150\\,\\text{L}$",
        "$15.000\\,\\text{L}$",
        "$15\\,\\text{L}$"
      ],
      "correta": 0,
      "gab": "$1.500\\,\\text{L}$",
      "res": "$1\\,\\text{m}^3 = 1.000\\,\\text{L}$."
    },
    {
      "id": "m0n17",
      "nivel": "intermediario",
      "q": "Multiplique $(2{,}0\\times 10^5)\\times(3{,}0\\times 10^{-2})$.",
      "alternativas": [
        "$6{,}0\\times 10^7$",
        "$6{,}0\\times 10^{-10}$",
        "$5{,}0\\times 10^3$",
        "$6{,}0\\times 10^3$"
      ],
      "correta": 3,
      "gab": "$6{,}0\\times 10^3$",
      "res": "Multiplica mantissas e soma expoentes: $5+(-2)=3$."
    },
    {
      "id": "m0n18",
      "nivel": "intermediario",
      "q": "Somando $12{,}45\\,\\text{m} + 3{,}1\\,\\text{m}$ com algarismos significativos corretos, obtemos:",
      "alternativas": [
        "$15{,}55\\,\\text{m}$",
        "$16\\,\\text{m}$",
        "$15{,}6\\,\\text{m}$",
        "$15{,}50\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$15{,}6\\,\\text{m}$",
      "res": "Na soma, preserva-se o menor número de casas decimais (1 casa)."
    },
    {
      "id": "m0n19",
      "nivel": "intermediario",
      "q": "Qual a ordem de grandeza do número de segundos em $1$ dia?",
      "alternativas": [
        "$10^5\\,\\text{s}$",
        "$10^3\\,\\text{s}$",
        "$10^6\\,\\text{s}$",
        "$10^4\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$10^5\\,\\text{s}$",
      "res": "$86.400 = 8{,}64\\times 10^4 \\to 10^5\\,\\text{s}$."
    },
    {
      "id": "m0n20",
      "nivel": "intermediario",
      "q": "Qual a diferença entre exatidão e precisão?",
      "alternativas": [
        "Precisão = perto do real; exatidão = repetibilidade",
        "São sinônimos",
        "Exatidão = perto do valor real; precisão = repetibilidade",
        "Ambas dependem só da régua"
      ],
      "correta": 2,
      "gab": "Exatidão = perto do valor real; precisão = repetibilidade",
      "res": "Um alvo pode ter tiros agrupados (precisos) fora do centro (pouco exatos)."
    },
    {
      "id": "m0n21",
      "nivel": "desafiador",
      "q": "Um resistor de $R = 100 \\pm 5\\,\\Omega$ e outro em série de $200 \\pm 4\\,\\Omega$ resultam em qual incerteza combinada (quadratura)?",
      "alternativas": [
        "$300 \\pm 6\\,\\Omega$",
        "$300 \\pm 9\\,\\Omega$",
        "$300 \\pm 1\\,\\Omega$",
        "$300 \\pm 20\\,\\Omega$"
      ],
      "correta": 0,
      "gab": "$300 \\pm 6\\,\\Omega$",
      "res": "$\\sqrt{5^2+4^2}=\\sqrt{41}\\approx 6{,}4\\,\\Omega \\to 300 \\pm 6\\,\\Omega$."
    }
  ]
};
})();
