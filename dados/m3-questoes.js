/* =========================================================================
   CFIS — Módulo M3 • Questões Preservadas das Aulas 4 e 5 (MUV e Gráficos),
   Situações-Problema (SP1–SP4) e Banco de Questões (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M3_QUESTOES = {
  "professor": [
    {
      "id": "m3p1",
      "origem": "Exercício 1 (A4EP1)",
      "enunciado": "Um automóvel, partindo do repouso, atinge a velocidade de $108\\,\\text{km/h}$ em $5\\,\\text{s}$. Qual a aceleração média desse automóvel?",
      "gab": "$a_m = 6\\,\\text{m/s}^2$",
      "res": "$108\\,\\text{km/h} = 30\\,\\text{m/s} \\implies a_m = 30/5 = 6\\,\\text{m/s}^2$.",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Parábola s-t no MUV\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"42\" y1=\"92\" x2=\"345\" y2=\"92\" class=\"d-axis\"/><line x1=\"42\" y1=\"92\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><path d=\"M 42 84 Q 180 84 315 20\" class=\"d-pri\"/><text x=\"230\" y=\"34\" class=\"d-ptxt\">a &gt; 0 (sorriso)</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" class=\"d-sub\">s(t) = s₀ + v₀t + ½at²</text></svg>"
    },
    {
      "id": "m3p2",
      "origem": "Exercício 2 (A4EP5)",
      "enunciado": "Um móvel descreve um MUV segundo $s = 9 + 30t - 3t^2$ (SI). Determine: **(a)** $s_0$, $v_0$ e $a$; **(b)** $v(t)$; **(c)** o instante em que muda de sentido.",
      "gab": "(a) $9\\,\\text{m}$, $30\\,\\text{m/s}$, $-6\\,\\text{m/s}^2$; (b) $v=30-6t$; (c) $t=5\\,\\text{s}$",
      "res": "Comparando com $s_0+v_0t+\\frac{1}{2}at^2$, temos $a=-6\\,\\text{m/s}^2$. Inversão em $v=0 \\implies t=5\\,\\text{s}$."
    },
    {
      "id": "m3p3",
      "origem": "Exercício 3 (A4EP9)",
      "enunciado": "Um automóvel a $72\\,\\text{km/h}$ é freado de tal forma que $6{,}0\\,\\text{s}$ após o início da frenagem sua velocidade é $8{,}0\\,\\text{m/s}$. Determine o tempo até parar e a distância percorrida.",
      "gab": "$10\\,\\text{s}$ e $100\\,\\text{m}$",
      "res": "$a = (8-20)/6 = -2\\,\\text{m/s}^2$. Para parar: $0=20-2t \\implies t=10\\,\\text{s}$. Por Torricelli: $0=400-4\\Delta s \\implies \\Delta s=100\\,\\text{m}$."
    },
    {
      "id": "m3p4",
      "origem": "Exercício 4 (A4EP10)",
      "enunciado": "Ao entrar em um túnel de $200\\,\\text{m}$, um carro está a $25\\,\\text{m/s}$ e desacelera uniformemente, saindo a $5\\,\\text{m/s}$. Calcule $|a|$.",
      "gab": "$1{,}5\\,\\text{m/s}^2$",
      "res": "$5^2 = 25^2 + 2a(200) \\implies 25 - 625 = 400a \\implies a = -1{,}5\\,\\text{m/s}^2$."
    },
    {
      "id": "m3p5",
      "origem": "Exercício 5 (A5EP1)",
      "enunciado": "Dois móveis $A$ e $H$ partem simultaneamente do mesmo ponto com velocidades representadas no gráfico $v\\times t$ (A sobe linearmente até $12\\,\\text{m/s}$ em $30\\,\\text{s}$; H atinge $8\\,\\text{m/s}$ em $15\\,\\text{s}$ e mantém constante até $30\\,\\text{s}$). Qual a diferença entre as distâncias percorridas em $30\\,\\text{s}$?",
      "diagrama": "<svg width=\"290\" height=\"150\" viewBox=\"0 0 290 150\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"40\" y1=\"126\" x2=\"270\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.8\"/><line x1=\"40\" y1=\"16\" x2=\"40\" y2=\"126\" stroke=\"#334155\" stroke-width=\"1.8\"/><polyline points=\"40,126 105,66 250,66\" fill=\"none\" stroke=\"#00526B\" stroke-width=\"2.8\"/><line x1=\"40\" y1=\"126\" x2=\"250\" y2=\"36\" stroke=\"#D97706\" stroke-width=\"2.8\"/><text x=\"34\" y=\"70\" text-anchor=\"end\" font-size=\"10\" font-family=\"monospace\">8</text><text x=\"34\" y=\"40\" text-anchor=\"end\" font-size=\"10\" font-family=\"monospace\">12</text><text x=\"145\" y=\"140\" text-anchor=\"middle\" font-size=\"10\" font-family=\"monospace\">15 s</text><text x=\"250\" y=\"140\" text-anchor=\"middle\" font-size=\"10\" font-family=\"monospace\">30 s</text><text x=\"256\" y=\"69\" font-size=\"10\" font-weight=\"800\" fill=\"#00526B\">H</text><text x=\"256\" y=\"39\" font-size=\"10\" font-weight=\"800\" fill=\"#B45309\">A</text></svg>",
      "gab": "$0\\,\\text{m}$ (ambos percorrem $180\\,\\text{m}$)",
      "res": "Área $A = \\frac{30\\times 12}{2} = 180\\,\\text{m}$. Área $H = \\frac{(15+30)\\times 8}{2} = 180\\,\\text{m}$."
    },
    {
      "id": "m3p6",
      "origem": "Exercício 6 (A5EP6)",
      "enunciado": "Um atleta corre $100\\,\\text{m}$ rasos em $10\\,\\text{s}$. Acelera linearmente nos primeiros $5\\,\\text{s}$ até $v_f$ e mantém $v_f$ nos últimos $5\\,\\text{s}$. Determine $v_m$ e $v_f$.",
      "gab": "$v_m = 10\\,\\text{m/s}$; $v_f \\approx 13{,}3\\,\\text{m/s}$",
      "res": "Área do trapézio $= \\frac{(5+10)v_f}{2} = 100 \\implies v_f = 200/15 \\approx 13{,}3\\,\\text{m/s}$."
    }
  ],
  "aluno": [
    {
      "id": "m3a1",
      "origem": "Exercício 1 (A4EA2)",
      "enunciado": "Partindo do repouso, um avião atinge $360\\,\\text{km/h}$ em $25\\,\\text{s}$. Qual sua aceleração escalar média?",
      "gab": "R.: $4\\,\\text{m/s}^2$",
      "res": "$360\\,\\text{km/h} = 100\\,\\text{m/s} \\implies a = 100/25 = 4\\,\\text{m/s}^2$."
    },
    {
      "id": "m3a2",
      "origem": "Exercício 2 (A4EA5)",
      "enunciado": "Um carro obedece a $v = 20 - 5t$ (SI). Determine $v_0$, $a$, $v(3\\,\\text{s})$ e classifique em acelerado ou retardado.",
      "gab": "$20\\,\\text{m/s}$; $-5\\,\\text{m/s}^2$; $5\\,\\text{m/s}$; retardado",
      "res": "Como $v(3)>0$ e $a<0$ (sinais opostos), o movimento é retardado."
    },
    {
      "id": "m3a3",
      "origem": "Exercício 3 (A4EA8)",
      "enunciado": "Dada $s = 13 - 2t + 2t^2$ (SI), determine $s_0, v_0, a$, a função $v(t)$, e $s(5), v(5)$.",
      "gab": "$13\\,\\text{m}, -2\\,\\text{m/s}, 4\\,\\text{m/s}^2$; $v=-2+4t$; $s=53\\,\\text{m}, v=18\\,\\text{m/s}$",
      "res": "Substitua $t=5$ nas duas funções horárias."
    },
    {
      "id": "m3a4",
      "origem": "Exercício 4 (A4EA12)",
      "enunciado": "Um carro a $36\\,\\text{km/h}$ freia com desaceleração de $4\\,\\text{m/s}^2$. Determine o tempo e a distância até parar.",
      "gab": "R.: $2{,}5\\,\\text{s}$; $12{,}5\\,\\text{m}$",
      "res": "$v_0 = 10\\,\\text{m/s} \\implies t = 10/4 = 2{,}5\\,\\text{s}$ e $\\Delta s = 100/8 = 12{,}5\\,\\text{m}$."
    },
    {
      "id": "m3a5",
      "origem": "Exercício 5 (A4EA14)",
      "enunciado": "Um jogador em repouso vê uma bola passar a $5\\,\\text{m/s}$ constantes e corre atrás com $a = 1{,}0\\,\\text{m/s}^2$. Em quanto tempo e distância a alcança?",
      "gab": "R.: $10\\,\\text{s}$; $50\\,\\text{m}$",
      "res": "$5t = 0{,}5t^2 \\implies t = 10\\,\\text{s} \\implies s = 50\\,\\text{m}$."
    },
    {
      "id": "m3a6",
      "origem": "Exercício 6 (A4EA15)",
      "enunciado": "Determine a posição em que o móvel $x = 2t^2 - 12t + 30$ (SI) muda de sentido.",
      "gab": "R.: $12\\,\\text{m}$",
      "res": "$v = 4t - 12 = 0 \\implies t = 3\\,\\text{s} \\implies x(3) = 18 - 36 + 30 = 12\\,\\text{m}$."
    },
    {
      "id": "m3a7",
      "origem": "Exercício 7 (A4EA17)",
      "enunciado": "Um carro a $30\\,\\text{m/s}$ vê um radar (limite $60\\,\\text{km/h}$) a $50\\,\\text{m}$ e freia com $-5\\,\\text{m/s}^2$. Ele é multado? Com qual velocidade passa?",
      "gab": "Sim! Passa a $20\\,\\text{m/s} = 72\\,\\text{km/h}$",
      "res": "$v^2 = 30^2 - 2(5)(50) = 400 \\implies v = 20\\,\\text{m/s} = 72\\,\\text{km/h} > 60\\,\\text{km/h}$."
    },
    {
      "id": "m3a8",
      "origem": "Exercício 8 (A5EA8)",
      "enunciado": "Em um gráfico $v\\times t$ reto passando por $(0, 20)$ e $(20, 0)$, sabendo $x(0) = -10\\,\\text{m}$, escreva $x(t)$.",
      "gab": "$x(t) = -10 + 20t - 0{,}5t^2$",
      "res": "$v_0=20\\,\\text{m/s}$ e $a = -20/20 = -1\\,\\text{m/s}^2 \\implies \\frac{1}{2}a = -0{,}5$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m3sp1",
      "tag": "SP1 • P&D Veículo Elétrico (A4SP1)",
      "titulo": "Validação de Aceleração e Frenagem Regenerativa",
      "bloom": "Avaliação & Projeto",
      "texto": "Um protótipo elétrico precisa partir do repouso e atingir $108\\,\\text{km/h}$ em $5\\,\\text{s}$. Em teste de emergência, trafega a $30\\,\\text{m/s}$ quando detecta um obstáculo a $50\\,\\text{m}$, freando com desaceleração constante de $5\\,\\text{m/s}^2$. Determine $a_m$ e $\\Delta s$ da aceleração inicial, verifique se há colisão no teste e calcule a desaceleração mínima para parar $5\\,\\text{m}$ antes do obstáculo.",
      "parecer": "<strong>Aceleração:</strong> $v=30\\,\\text{m/s} \\implies a_m = 6\\,\\text{m/s}^2$; $\\Delta s = \\frac{1}{2}(6)(25) = 75\\,\\text{m}$.<br><strong>Colisão:</strong> $v^2 = 900 - 2(5)(50) = 400 \\implies$ atinge o obstáculo a $20\\,\\text{m/s}$ ($72\\,\\text{km/h}$). <strong>Há colisão!</strong><br><strong>Redimensionamento (parar em $45\\,\\text{m}$):</strong> $0 = 900 - 2|a|(45) \\implies |a|_{\\min} = 10\\,\\text{m/s}^2$.",
      "diagrama": "<svg viewBox=\"0 0 400 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Gráfico v-t no MUV e área\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"42\" y1=\"95\" x2=\"365\" y2=\"95\" class=\"d-axis\"/><line x1=\"42\" y1=\"95\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><polygon points=\"42,95 42,68 310,24 310,95\" fill=\"var(--primary,#0369A1)\" opacity=\"0.22\"/><line x1=\"42\" y1=\"68\" x2=\"310\" y2=\"24\" class=\"d-pri\"/><text x=\"180\" y=\"72\" text-anchor=\"middle\" class=\"d-ptxt\">Área = Δs</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"d-sub\">Inclinação = a = Δv/Δt   •   Torricelli: v² = v₀² + 2aΔs</text></svg>"
    },
    {
      "id": "m3sp2",
      "tag": "SP2 • Radar Inteligente IoT (A4SP2)",
      "titulo": "Zona de Incerteza em Semáforos",
      "bloom": "Análise & Decisão",
      "texto": "Sensores detectaram $s = 10 - 3t + 5t^2$ (SI). Extraia $s_0, v_0, a$, classifique o instante inicial, calcule $v(4)$ e $s(4)$. Em seguida, para uma frenagem completa de $20\\,\\text{m/s}$ com desaceleração igual em módulo à aceleração obtida, determine tempo e distância de parada.",
      "parecer": "$s_0=10\\,\\text{m}$, $v_0=-3\\,\\text{m/s}$, $a=+10\\,\\text{m/s}^2$ (sinais opostos $\\implies$ <strong>retardado</strong> em $t=0$).<br>Em $t=4\\,\\text{s}$: $v(4) = -3 + 40 = 37\\,\\text{m/s}$ e $s(4) = 10 - 12 + 80 = 78\\,\\text{m}$.<br>Frenagem de $20\\,\\text{m/s}$ com $-10\\,\\text{m/s}^2$: $t = 2\\,\\text{s}$ e $d = 20\\,\\text{m}$.",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Movimento acelerado vs retardado\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"24\" y=\"24\" width=\"160\" height=\"62\" rx=\"8\" class=\"d-card\"/><text x=\"104\" y=\"46\" text-anchor=\"middle\" class=\"d-txt\">Acelerado</text><text x=\"104\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">v e a com MESMO sinal</text><rect x=\"216\" y=\"24\" width=\"160\" height=\"62\" rx=\"8\" class=\"d-box\"/><text x=\"296\" y=\"46\" text-anchor=\"middle\" class=\"d-ptxt\">Retardado</text><text x=\"296\" y=\"68\" text-anchor=\"middle\" class=\"d-sub\">v e a com sinais OPOSTOS</text></svg>"
    },
    {
      "id": "m3sp3",
      "tag": "SP3 • Telemetria Rebocadores (A5SP1)",
      "titulo": "Comparativo de Modelos A e H em Terminal Autônomo",
      "bloom": "Análise Gráfica",
      "texto": "Partindo do repouso em $t=0$, o Modelo A acelera até $10\\,\\text{m/s}$ em $5\\,\\text{s}$ e mantém velocidade constante até $30\\,\\text{s}$. O Modelo H acelera linearmente de $0$ a $12\\,\\text{m/s}$ em $30\\,\\text{s}$. Compare as distâncias percorridas via área sob $v\\times t$ e avalie o risco em corredores curtos.",
      "parecer": "<strong>Modelo A:</strong> área $= \\frac{(25+30)\\cdot 10}{2} = 275\\,\\text{m}$. <strong>Modelo H:</strong> área $= \\frac{30\\cdot 12}{2} = 180\\,\\text{m}$. Diferença: <strong>$95\\,\\text{m}$</strong> a favor do Modelo A, porém sua aceleração inicial ($2\\,\\text{m/s}^2$) é $5\\times$ maior que a de H ($0{,}4\\,\\text{m/s}^2$), exigindo cuidado com frenagem e desgaste mecânico."
    },
    {
      "id": "m3sp4",
      "tag": "SP4 • Sonda Meteorológica (A5SP2)",
      "titulo": "Queda Livre + Abertura de Paraquedas (325 m)",
      "bloom": "Síntese & Segurança",
      "texto": "Uma sonda cai de $325\\,\\text{m}$ de altura: nos primeiros $5\\,\\text{s}$ em queda livre ($g=10\\,\\text{m/s}^2$), depois abre o paraquedas e desce em velocidade constante de $10\\,\\text{m/s}$. Calcule a velocidade antes da abertura, a altura percorrida na queda livre, o tempo total até o solo e avalie a segurança se o sensor suporta no máximo $5\\,\\text{m/s}$.",
      "parecer": "Em $t=5\\,\\text{s}$: $v = 50\\,\\text{m/s}$ e $h_1 = \\frac{1}{2}(10)(25) = 125\\,\\text{m}$.<br>Restam $200\\,\\text{m}$ a $10\\,\\text{m/s} \\implies t_2 = 20\\,\\text{s} \\implies t_{\\text{total}} = 25\\,\\text{s}$.<br><strong>Segurança:</strong> $10\\,\\text{m/s} > 5\\,\\text{m/s}$ — o paraquedas atual é <strong>inadequado</strong> e deve ser redimensionado."
    }
  ],
  "banco": [
    {
      "id": "m3b1",
      "nivel": "basico",
      "q": "Um carro parte do repouso com $a = 2\\,\\text{m/s}^2$. Qual sua velocidade em $t = 12\\,\\text{s}$?",
      "alternativas": [
        "$144\\,\\text{m/s}$",
        "$24\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$24\\,\\text{m/s}$",
      "res": "$v = 0 + 2(12) = 24\\,\\text{m/s}$."
    },
    {
      "id": "m3b2",
      "nivel": "basico",
      "q": "Um avião parte do repouso com $a = 5\\,\\text{m/s}^2$. Em quanto tempo atinge $20\\,\\text{m/s}$?",
      "alternativas": [
        "$5\\,\\text{s}$",
        "$2\\,\\text{s}$",
        "$10\\,\\text{s}$",
        "$4\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{s}$",
      "res": "$20 = 5t \\implies t = 4\\,\\text{s}$."
    },
    {
      "id": "m3b3",
      "nivel": "basico",
      "q": "Dada $v = 15 + 2t$ (SI), quando a velocidade vale $31\\,\\text{m/s}$?",
      "alternativas": [
        "$4\\,\\text{s}$",
        "$23\\,\\text{s}$",
        "$15\\,\\text{s}$",
        "$8\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$8\\,\\text{s}$",
      "res": "$31 - 15 = 2t \\implies t = 8\\,\\text{s}$."
    },
    {
      "id": "m3b4",
      "nivel": "basico",
      "q": "Um corpo sai da origem em repouso com $a = 2\\,\\text{m/s}^2$. Determine $s(6)$ e $v(6)$.",
      "alternativas": [
        "$36\\,\\text{m}$ e $12\\,\\text{m/s}$",
        "$18\\,\\text{m}$ e $6\\,\\text{m/s}$",
        "$36\\,\\text{m}$ e $6\\,\\text{m/s}$",
        "$72\\,\\text{m}$ e $12\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$36\\,\\text{m}$ e $12\\,\\text{m/s}$",
      "res": "$s = 0{,}5(2)(36)=36\\,\\text{m}$; $v=2(6)=12\\,\\text{m/s}$."
    },
    {
      "id": "m3b5",
      "nivel": "basico",
      "q": "Um trem a $72\\,\\text{km/h}$ freia e para em $4\\,\\text{s}$. Qual $|a_m|$?",
      "alternativas": [
        "$18\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$v_0 = 20\\,\\text{m/s} \\implies |a| = 20/4 = 5\\,\\text{m/s}^2$."
    },
    {
      "id": "m3b6",
      "nivel": "basico",
      "q": "Se $v_0 = 0$ e $v_f = 2\\,\\text{m/s}$ em $4\\,\\text{s}$, qual a aceleração?",
      "alternativas": [
        "$8\\,\\text{m/s}^2$",
        "$2\\,\\text{m/s}^2$",
        "$0{,}5\\,\\text{m/s}^2$",
        "$1\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$0{,}5\\,\\text{m/s}^2$",
      "res": "$a = 2/4 = 0{,}5\\,\\text{m/s}^2$."
    },
    {
      "id": "m3b7",
      "nivel": "basico",
      "q": "Quando um movimento é classificado como **retardado**?",
      "alternativas": [
        "Quando $v$ e $a$ têm mesmo sinal",
        "Sempre que $a < 0$",
        "Quando $v$ e $a$ têm sinais opostos",
        "Quando $v = 0$"
      ],
      "correta": 2,
      "gab": "Quando $v$ e $a$ têm sinais opostos",
      "res": "O módulo da velocidade diminui ($v\\cdot a < 0$)."
    },
    {
      "id": "m3b8",
      "nivel": "basico",
      "q": "O que representa a **área** sob o gráfico $a \\times t$?",
      "alternativas": [
        "A força resultante",
        "O deslocamento $\\Delta s$",
        "A variação de velocidade $\\Delta v$",
        "A aceleração média"
      ],
      "correta": 2,
      "gab": "A variação de velocidade $\\Delta v$",
      "res": "$\\Delta v = \\int a\\,dt = \\text{Área}(a\\times t)$."
    },
    {
      "id": "m3b9",
      "nivel": "basico",
      "q": "Em $s = -24 + 16t - t^2$ (SI), qual é o valor da aceleração $a$?",
      "alternativas": [
        "$+2\\,\\text{m/s}^2$",
        "$+16\\,\\text{m/s}^2$",
        "$-2\\,\\text{m/s}^2$",
        "$-1\\,\\text{m/s}^2$"
      ],
      "correta": 2,
      "gab": "$-2\\,\\text{m/s}^2$",
      "res": "Como $\\frac{1}{2}a = -1$, temos $a = -2\\,\\text{m/s}^2$."
    },
    {
      "id": "m3b10",
      "nivel": "basico",
      "q": "Um móvel em MUV tem $v(t)$ indo de $30\\,\\text{m/s}$ a $90\\,\\text{m/s}$ em $5\\,\\text{s}$. Qual sua velocidade média?",
      "gab": "$60\\,\\text{m/s}$",
      "res": "No MUV: $v_m = (v_0+v)/2 = (30+90)/2 = 60\\,\\text{m/s}$."
    },
    {
      "id": "m3b11",
      "nivel": "basico",
      "q": "Um objeto parte com $s_0=20\\,\\text{m}$, $v_0=10\\,\\text{m/s}$ e $a=6\\,\\text{m/s}^2$. Qual $s(12)$?",
      "gab": "$572\\,\\text{m}$",
      "res": "$s = 20 + 120 + 3(144) = 572\\,\\text{m}$."
    },
    {
      "id": "m3i1",
      "nivel": "intermediario",
      "q": "Um móvel parte do repouso da origem e em $10\\,\\text{s}$ está a $40\\,\\text{m}$. Ache $a$.",
      "gab": "$0{,}8\\,\\text{m/s}^2$",
      "res": "$40 = 0{,}5 a (100) \\implies a = 0{,}8\\,\\text{m/s}^2$."
    },
    {
      "id": "m3i2",
      "nivel": "intermediario",
      "q": "Uma partícula em repouso sofre $a=+2\\,\\text{m/s}^2$ por $4\\,\\text{s}$ e depois $a=0$ por $4\\,\\text{s}$. Qual $v(8)$?",
      "gab": "$8\\,\\text{m/s}$",
      "res": "$\\Delta v = \\text{Área}(a\\times t) = 2\\times 4 = 8\\,\\text{m/s}$."
    },
    {
      "id": "m3i3",
      "nivel": "intermediario",
      "q": "Um carro acelera do repouso a $1\\,\\text{m/s}^2$ por $5\\,\\text{s}$ e depois desacelera a $-0{,}5\\,\\text{m/s}^2$ até parar. Qual o tempo total?",
      "gab": "$15\\,\\text{s}$",
      "res": "Atinge $5\\,\\text{m/s}$ em $5\\,\\text{s}$; leva mais $5/0{,}5 = 10\\,\\text{s}$ para parar."
    },
    {
      "id": "m3i4",
      "nivel": "intermediario",
      "q": "Na queda livre ($g=10\\,\\text{m/s}^2$), qual a distância total percorrida nos primeiros $4\\,\\text{s}$ (números ímpares de Galileu)?",
      "gab": "$80\\,\\text{m}$",
      "res": "$5+15+25+35 = 80\\,\\text{m}$ ($=\\frac{1}{2}\\cdot 10\\cdot 16$)."
    },
    {
      "id": "m3i5",
      "nivel": "intermediario",
      "q": "Qual a velocidade de um corpo em $t=4\\,\\text{s}$ para $s = 10 - 3t + 5t^2$ (SI)?",
      "gab": "$37\\,\\text{m/s}$",
      "res": "$v(t) = -3 + 10t \\implies v(4) = 37\\,\\text{m/s}$."
    },
    {
      "id": "m3i6",
      "nivel": "intermediario",
      "q": "Um móvel em reta passa de $4\\,\\text{m/s}$ a $0$ em $2\\,\\text{s}$. Qual $|a|$ e $\\Delta s$?",
      "gab": "$2\\,\\text{m/s}^2$ e $4\\,\\text{m}$",
      "res": "$a = -4/2 = -2\\,\\text{m/s}^2$; área do triângulo $= 2\\times 4/2 = 4\\,\\text{m}$."
    },
    {
      "id": "m3d1",
      "nivel": "desafiador",
      "q": "Em um trem-bala, $|a|_{\\max} = 0{,}09g$ ($g=10\\,\\text{m/s}^2$). Qual a distância mínima do repouso para atingir $1080\\,\\text{km/h}$?",
      "gab": "$50\\,\\text{km}$",
      "res": "$v=300\\,\\text{m/s}$, $a=0{,}9\\,\\text{m/s}^2 \\implies \\Delta s = 90000/1{,}8 = 50.000\\,\\text{m} = 50\\,\\text{km}$."
    },
    {
      "id": "m3d2",
      "nivel": "desafiador",
      "q": "Dois objetos partem de $A$ e $B$ ($100\\,\\text{m}$ de distância): $A$ do repouso com $a=2\\,\\text{m/s}^2$ e $B$ com $v=-15\\,\\text{m/s}$ constante. Ache o tempo e posição do encontro.",
      "gab": "$t=5\\,\\text{s}$; $s=25\\,\\text{m}$",
      "res": "$t^2 = 100 - 15t \\implies t^2+15t-100=0 \\implies t=5\\,\\text{s}$ ($s=25\\,\\text{m}$)."
    },
    {
      "id": "m3d3",
      "nivel": "desafiador",
      "q": "Gotas caem de uma torneira em intervalos iguais. Na figura, a 1ª distância da torneira é $B$ e a seguinte é $A$. Qual a razão $A/B$?",
      "gab": "$A/B = 3$",
      "res": "Pela proporção de Galileu ($1:3:5:7$), o 2º intervalo é $3\\times$ o 1º."
    },
    {
      "id": "m3d4",
      "nivel": "desafiador",
      "q": "Um carro acelera do repouso por $5\\,\\text{s}$, mantém $v$ constante por $10\\,\\text{s}$ e freia até parar em $5\\,\\text{s}$. Se $\\Delta s_{\\text{total}}=280\\,\\text{m}$, ache a aceleração nos primeiros $5\\,\\text{s}$.",
      "gab": "$3{,}73\\,\\text{m/s}^2$",
      "res": "Trapézio: $\\frac{(10+20)v}{2}=280 \\implies v=18{,}67\\,\\text{m/s} \\implies a = v/5 \\approx 3{,}73\\,\\text{m/s}^2$."
    },
    {
      "id": "m3n1",
      "nivel": "basico",
      "q": "Um móvel parte do repouso com $a=3\\,\\text{m/s}^2$. Qual $v$ após $6\\,\\text{s}$?",
      "alternativas": [
        "$9\\,\\text{m/s}$",
        "$54\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$18\\,\\text{m/s}$",
      "res": "$v = 0 + 3(6) = 18\\,\\text{m/s}$."
    },
    {
      "id": "m3n2",
      "nivel": "basico",
      "q": "Na questão anterior, qual $\\Delta s$ em $6\\,\\text{s}$?",
      "alternativas": [
        "$36\\,\\text{m}$",
        "$18\\,\\text{m}$",
        "$108\\,\\text{m}$",
        "$54\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$54\\,\\text{m}$",
      "res": "$\\Delta s = \\frac{1}{2}(3)(36) = 54\\,\\text{m}$."
    },
    {
      "id": "m3n3",
      "nivel": "basico",
      "q": "Qual equação não contém a variável tempo $t$?",
      "alternativas": [
        "$v = v_0 + at$",
        "$s = s_0 + v_0t + \\frac{1}{2}at^2$",
        "$v^2 = v_0^2 + 2a\\Delta s$",
        "$s = s_0 + vt$"
      ],
      "correta": 2,
      "gab": "$v^2 = v_0^2 + 2a\\Delta s$",
      "res": "Equação de Torricelli."
    },
    {
      "id": "m3n4",
      "nivel": "basico",
      "q": "Em $s(t) = 4 + 2t + 3t^2$ (SI), qual a aceleração $a$?",
      "alternativas": [
        "$1{,}5\\,\\text{m/s}^2$",
        "$2\\,\\text{m/s}^2$",
        "$3\\,\\text{m/s}^2$",
        "$6\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$6\\,\\text{m/s}^2$",
      "res": "Como $\\frac{1}{2}a = 3$, temos $a = 6\\,\\text{m/s}^2$."
    },
    {
      "id": "m3n5",
      "nivel": "basico",
      "q": "Em $s(t) = 4 + 2t + 3t^2$, qual a velocidade inicial $v_0$?",
      "alternativas": [
        "$2\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$4\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$2\\,\\text{m/s}$",
      "res": "Coeficiente de $t$ na função horária."
    },
    {
      "id": "m3n6",
      "nivel": "basico",
      "q": "A inclinação do gráfico $v \\times t$ fornece:",
      "alternativas": [
        "Deslocamento $\\Delta s$",
        "Posição $s$",
        "Aceleração $a$",
        "Velocidade média"
      ],
      "correta": 2,
      "gab": "Aceleração $a$",
      "res": "$a = \\Delta v/\\Delta t$."
    },
    {
      "id": "m3n7",
      "nivel": "basico",
      "q": "Um carro a $20\\,\\text{m/s}$ freia a $-5\\,\\text{m/s}^2$. Em quanto tempo para?",
      "alternativas": [
        "$10\\,\\text{s}$",
        "$4\\,\\text{s}$",
        "$5\\,\\text{s}$",
        "$2\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{s}$",
      "res": "$0 = 20 - 5t \\implies t = 4\\,\\text{s}$."
    },
    {
      "id": "m3n8",
      "nivel": "basico",
      "q": "Qual a distância de frenagem do carro acima ($v_0=20$, $a=-5$)?",
      "alternativas": [
        "$20\\,\\text{m}$",
        "$40\\,\\text{m}$",
        "$100\\,\\text{m}$",
        "$80\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$40\\,\\text{m}$",
      "res": "$20^2/(2\\cdot 5) = 40\\,\\text{m}$."
    },
    {
      "id": "m3n9",
      "nivel": "basico",
      "q": "No MUV, o gráfico $a \\times t$ é:",
      "alternativas": [
        "Uma parábola",
        "Uma reta horizontal",
        "Uma reta inclinada",
        "Uma senóide"
      ],
      "correta": 1,
      "gab": "Uma reta horizontal",
      "res": "Aceleração é constante."
    },
    {
      "id": "m3n10",
      "nivel": "basico",
      "q": "No MUV, o gráfico $s \\times t$ é:",
      "alternativas": [
        "Uma parábola",
        "Uma reta horizontal",
        "Uma hipérbole",
        "Uma reta inclinada"
      ],
      "correta": 0,
      "gab": "Uma parábola",
      "res": "Função do 2º grau em $t$."
    },
    {
      "id": "m3n11",
      "nivel": "basico",
      "q": "A área de um triângulo em $v \\times t$ com base $6\\,\\text{s}$ e altura $10\\,\\text{m/s}$ vale:",
      "alternativas": [
        "$60\\,\\text{m}$",
        "$15\\,\\text{m}$",
        "$16\\,\\text{m}$",
        "$30\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$30\\,\\text{m}$",
      "res": "$(6\\cdot 10)/2 = 30\\,\\text{m}$."
    },
    {
      "id": "m3n12",
      "nivel": "basico",
      "q": "Se $v = -10\\,\\text{m/s}$ e $a = -2\\,\\text{m/s}^2$, o movimento é:",
      "alternativas": [
        "Acelerado retrógrado",
        "Progressivo",
        "MRU",
        "Retardado"
      ],
      "correta": 0,
      "gab": "Acelerado retrógrado",
      "res": "Mesmo sinal $\\implies$ acelerado; $v<0 \\implies$ retrógrado."
    },
    {
      "id": "m3n13",
      "nivel": "basico",
      "q": "Se $v_0 = 6\\,\\text{m/s}$ e $v_f = 14\\,\\text{m/s}$ no MUV, qual a velocidade média?",
      "alternativas": [
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$v_m = (v_0+v_f)/2 = 10\\,\\text{m/s}$."
    },
    {
      "id": "m3n14",
      "nivel": "intermediario",
      "q": "Um trem sobe de $10\\,\\text{m/s}$ para $30\\,\\text{m/s}$ em $100\\,\\text{m}$. Qual $a$?",
      "alternativas": [
        "$8\\,\\text{m/s}^2$",
        "$1\\,\\text{m/s}^2$",
        "$2\\,\\text{m/s}^2$",
        "$4\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{m/s}^2$",
      "res": "$900 = 100 + 200a \\implies a = 4\\,\\text{m/s}^2$."
    },
    {
      "id": "m3n15",
      "nivel": "intermediario",
      "q": "Em $v(t) = 12 - 3t$, quando ocorre a inversão de sentido?",
      "alternativas": [
        "$t = 3\\,\\text{s}$",
        "$t = 6\\,\\text{s}$",
        "$t = 4\\,\\text{s}$",
        "$t = 12\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$t = 4\\,\\text{s}$",
      "res": "$12 - 3t = 0 \\implies t = 4\\,\\text{s}$."
    },
    {
      "id": "m3n16",
      "nivel": "intermediario",
      "q": "Qual o deslocamento de $t=0$ a $t=4\\,\\text{s}$ para $v(t) = 12 - 3t$?",
      "alternativas": [
        "$24\\,\\text{m}$",
        "$48\\,\\text{m}$",
        "$12\\,\\text{m}$",
        "$36\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$24\\,\\text{m}$",
      "res": "Área do triângulo: $(4\\cdot 12)/2 = 24\\,\\text{m}$."
    },
    {
      "id": "m3n17",
      "nivel": "intermediario",
      "q": "Um trapézio em $v \\times t$ vai de $v=4$ a $v=16\\,\\text{m/s}$ em $5\\,\\text{s}$. Qual $\\Delta s$?",
      "alternativas": [
        "$50\\,\\text{m}$",
        "$100\\,\\text{m}$",
        "$30\\,\\text{m}$",
        "$80\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$50\\,\\text{m}$",
      "res": "$(4+16)\\cdot 5/2 = 50\\,\\text{m}$."
    },
    {
      "id": "m3n18",
      "nivel": "intermediario",
      "q": "Um móvel com $a=2\\,\\text{m/s}^2$ a partir do repouso percorre nos primeiros $4\\,\\text{s}$ uma distância $d_1$. Nos próximos $4\\,\\text{s}$ percorre:",
      "alternativas": [
        "$16\\,\\text{m}$",
        "$32\\,\\text{m}$",
        "$64\\,\\text{m}$",
        "$48\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$48\\,\\text{m}$",
      "res": "$s(4)=16$, $s(8)=64 \\implies 64-16 = 48\\,\\text{m}$ (razão 1:3)."
    },
    {
      "id": "m3n19",
      "nivel": "intermediario",
      "q": "Um carro a $90\\,\\text{km/h}$ ($25\\,\\text{m/s}$) freia com $a=-5\\,\\text{m/s}^2$ após $0{,}4\\,\\text{s}$ de reação. Qual a parada total?",
      "alternativas": [
        "$72{,}5\\,\\text{m}$",
        "$85\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$62{,}5\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$72{,}5\\,\\text{m}$",
      "res": "$d = 25(0{,}4) + 625/10 = 10 + 62{,}5 = 72{,}5\\,\\text{m}$."
    },
    {
      "id": "m3n20",
      "nivel": "intermediario",
      "q": "Em $a\\text{–}t$, $a = +3\\,\\text{m/s}^2$ de $0$ a $4\\,\\text{s}$ e $a = -1\\,\\text{m/s}^2$ de $4$ a $8\\,\\text{s}$. Se $v_0=2\\,\\text{m/s}$, qual $v(8)$?",
      "alternativas": [
        "$14\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$8\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$10\\,\\text{m/s}$",
      "res": "$2 + 3(4) - 1(4) = 10\\,\\text{m/s}$."
    },
    {
      "id": "m3n21",
      "nivel": "desafiador",
      "q": "Um avião precisa de $60\\,\\text{m/s}$ em pista de $900\\,\\text{m}$ partindo do repouso. Qual a aceleração mínima e o tempo de corrida?",
      "alternativas": [
        "$1{,}5\\,\\text{m/s}^2$ e $40\\,\\text{s}$",
        "$3{,}0\\,\\text{m/s}^2$ e $20\\,\\text{s}$",
        "$4{,}0\\,\\text{m/s}^2$ e $15\\,\\text{s}$",
        "$2{,}0\\,\\text{m/s}^2$ e $30\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$2{,}0\\,\\text{m/s}^2$ e $30\\,\\text{s}$",
      "res": "$a = 3600/1800 = 2\\,\\text{m/s}^2$; $t = 60/2 = 30\\,\\text{s}$."
    }
  ]
};
})();
