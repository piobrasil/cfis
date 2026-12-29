/* =========================================================================
   CFIS — M9 Banco de Questões (Movimento Circular, Polias e Engrenagens)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M9_QUESTOES = {
  "codigo": "M9",
  "titulo": "Movimento Circular (MCU), Polias e Engrenagens",
  "senhaProfessor": "cfis",
  "professor": [
    {
      "id": "m9p1",
      "origem": "Exercício 1 (A11EP1)",
      "enunciado": "Um carrossel de um parque completa duas voltas em $30\\,\\text{s}$. Determine: (a) o período do movimento e (b) a frequência do brinquedo.",
      "gab": "$T = 15\\,\\text{s}$ e $f = 0{,}067\\,\\text{Hz}$",
      "res": "$T = 30/2 = 15\\,\\text{s}$; $f = 1/15 \\approx 0{,}067\\,\\text{Hz}$ ($4\\,\\text{rpm}$).",
      "diagrama": "<svg viewBox=\"0 0 380 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Engrenagens externas\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"120\" cy=\"58\" r=\"28\" class=\"d-box\"/><text x=\"120\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">Z₁</text><circle cx=\"196\" cy=\"58\" r=\"48\" class=\"d-card\"/><text x=\"196\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">Z₂</text><text x=\"315\" y=\"52\" text-anchor=\"middle\" class=\"d-ptxt\">ω₁/ω₂ = Z₂/Z₁</text><text x=\"315\" y=\"72\" text-anchor=\"middle\" class=\"d-sub\">Sentidos opostos</text></svg>"
    },
    {
      "id": "m9p2",
      "origem": "Exercício 2 (A11EP2)",
      "enunciado": "Um ponto descreve uma circunferência de raio $15\\,\\text{cm}$ completando uma volta a cada $10\\,\\text{s}$. Calcule: (a) $T$ e $f$; (b) $\\omega$ e (c) $v$ ($\\pi = 3{,}14$).",
      "gab": "$T=10\\,\\text{s}$, $f=0{,}1\\,\\text{Hz}$, $\\omega=0{,}628\\,\\text{rad/s}$, $v=0{,}094\\,\\text{m/s}$",
      "res": "$\\omega = 2\\pi/10 = 0{,}628\\,\\text{rad/s}$; $v = \\omega\\cdot 0{,}15 \\approx 0{,}094\\,\\text{m/s}$."
    },
    {
      "id": "m9p3",
      "origem": "Exercício 3 (A11EP3)",
      "enunciado": "Um disco gira a $45\\,\\text{rpm}$. Para os pontos $A$ ($10\\,\\text{cm}$) e $B$ ($15\\,\\text{cm}$), determine $f$ (Hz), $T$ (s), $\\omega$ (rad/s) e $v$ (m/s).",
      "gab": "$0{,}75\\,\\text{Hz}$, $1{,}33\\,\\text{s}$, $4{,}71\\,\\text{rad/s}$; $v_A=0{,}47\\,\\text{m/s}$, $v_B=0{,}71\\,\\text{m/s}$",
      "res": "$f = 45/60 = 0{,}75\\,\\text{Hz}$; $\\omega = 2\\pi(0{,}75) \\approx 4{,}71\\,\\text{rad/s}$; $v = \\omega R$."
    },
    {
      "id": "m9p4",
      "origem": "Exercício 4 (A11EP4)",
      "enunciado": "Duas polias $A$ ($10\\,\\text{cm}$) e $B$ ($20\\,\\text{cm}$) ligadas por correia. $A$ efetua $40\\,\\text{rpm}$. Calcule: (a) $f_B$ e (b) $v$ na correia ($\\pi=3{,}14$).",
      "gab": "$f_B = 20\\,\\text{rpm}$ e $v \\approx 0{,}42\\,\\text{m/s}$",
      "res": "$f_B = 40\\cdot 10/20 = 20\\,\\text{rpm}$; $v = 2\\pi(40/60)(0{,}10) \\approx 0{,}42\\,\\text{m/s}$."
    },
    {
      "id": "m9p5",
      "origem": "Exercício 5 (A11EP5)",
      "enunciado": "Num carrinho com 4 engrenagens ($A=8$, $B=24$ coaxial a $C=8$, $D=24$ dentes), o motor gira a $f_M = 13{,}5\\,\\text{Hz}$. Qual a frequência $f_R$ das rodas?",
      "gab": "$f_R = 1{,}5\\,\\text{Hz}$",
      "res": "$f_B = f_C = 13{,}5\\cdot(8/24) = 4{,}5\\,\\text{Hz}$; $f_D = f_R = 4{,}5\\cdot(8/24) = 1{,}5\\,\\text{Hz}$."
    },
    {
      "id": "m9p6",
      "origem": "Exercício 6 (A11EP6)",
      "enunciado": "Um ciclista anda a $18\\,\\text{km/h}$ ($5\\,\\text{m/s}$) com pneu $D = 70\\,\\text{cm}$, catraca $7{,}0\\,\\text{cm}$ e coroa $20\\,\\text{cm}$ ($\\pi = 3$). Quantas pedaladas por minuto ele dá?",
      "gab": "$50\\,\\text{rpm}$",
      "res": "$f_{\\text{roda}} = 5/(3\\cdot 0{,}70) \\approx 2{,}38\\,\\text{Hz}$; $f_{\\text{pedal}} = 2{,}38\\cdot(7/20)\\cdot 60 = 50\\,\\text{rpm}$."
    }
  ],
  "aluno": [
    {
      "id": "m9a1",
      "origem": "Exercício 1 (A11EA1)",
      "enunciado": "Um menino no carrossel passa pela mãe a cada $30\\,\\text{s}$. Determine a frequência em $\\text{Hz}$ e em $\\text{rpm}$.",
      "gab": "$0{,}033\\,\\text{Hz}$ e $2\\,\\text{rpm}$",
      "res": "$f = 1/30 \\approx 0{,}033\\,\\text{Hz}$; $f = 0{,}033\\cdot 60 = 2\\,\\text{rpm}$."
    },
    {
      "id": "m9a2",
      "origem": "Exercício 2 (A11EA3)",
      "enunciado": "Um corpo em MCU completa $20$ voltas em $10\\,\\text{s}$. Determine o período (s) e a frequência (Hz).",
      "gab": "$0{,}50\\,\\text{s}$ e $2{,}0\\,\\text{Hz}$",
      "res": "$T = 10/20 = 0{,}50\\,\\text{s}$ e $f = 20/10 = 2{,}0\\,\\text{Hz}$."
    },
    {
      "id": "m9a3",
      "origem": "Exercício 3 (A11EA4)",
      "enunciado": "Os três bambolês da saia da baiana ($r_1=0{,}50$, $r_2=0{,}75$, $r_3=1{,}20\\,\\text{m}$) giram solidários. Qual a relação entre $\\omega_1, \\omega_2$ e $\\omega_3$?",
      "gab": "$\\omega_1 = \\omega_2 = \\omega_3$",
      "res": "Todos pertencem ao mesmo eixo de rotação. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9a4",
      "origem": "Exercício 4 (A11EA5)",
      "enunciado": "Um trator com rodas traseiras maiores que as dianteiras move-se com velocidade constante. Compare $v_f, v_t$ e $\\omega_f, \\omega_t$.",
      "gab": "$v_f = v_t$ e $\\omega_f > \\omega_t$",
      "res": "Mesma distância por segundo; raio menor gira com maior $\\omega$."
    },
    {
      "id": "m9a5",
      "origem": "Exercício 5 (A11EA6)",
      "enunciado": "Uma engrenagem gira a $10\\,\\text{Hz}$ com $A$ a $0{,}5\\,\\text{m}$ e $B$ a $1\\,\\text{m}$ do centro. Ache $T$, $v_A$, $v_B$ e $\\omega$.",
      "gab": "$0{,}1\\,\\text{s}$; $31{,}42\\,\\text{m/s}$; $62{,}83\\,\\text{m/s}$; $62{,}83\\,\\text{rad/s}$",
      "res": "$\\omega = 20\\pi \\approx 62{,}83\\,\\text{rad/s}$; $v = \\omega R$."
    },
    {
      "id": "m9a6",
      "origem": "Exercício 6 (A11EA8)",
      "enunciado": "Um velocímetro calibrado para roda de $20\\text{\"}$ passa a usar roda de $22\\text{\"}$. Quando indica $100\\,\\text{km/h}$, qual a velocidade real?",
      "gab": "$110\\,\\text{km/h}$",
      "res": "$v_{\\text{real}} = 100\\cdot(22/20) = 110\\,\\text{km/h}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9a7",
      "origem": "Exercício 7 (A11EA9)",
      "enunciado": "Uma roda d’água tem $16$ cubas de $5\\,\\text{L}$ alimentadas a $160\\,\\text{L/min}$. Ache (a) $T$ e (b) o volume de água em $1\\,\\text{h}$.",
      "gab": "$30\\,\\text{s}$ e $9\\,600\\,\\text{L}$",
      "res": "Volume/volta $= 80\\,\\text{L} \\implies 2$ voltas/min ($T = 30\\,\\text{s}$). Em $60\\,\\text{min}$: $160\\cdot 60 = 9\\,600\\,\\text{L}$."
    },
    {
      "id": "m9a8",
      "origem": "Exercício 8 (A11EA14)",
      "enunciado": "Engrenagens $A$ ($32$), $B$ ($64$) e $C$ ($96$ dentes, $R_C = 12\\,\\text{cm}$, $\\omega_C = 6\\,\\text{rad/s}$). Determine $v_B$ e $\\omega_A$.",
      "gab": "$72\\,\\text{cm/s}$ e $18\\,\\text{rad/s}$",
      "res": "$v_B = v_C = 6\\cdot 12 = 72\\,\\text{cm/s}$; $\\omega_A = 6\\cdot(96/32) = 18\\,\\text{rad/s}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m9sp1",
      "tag": "SP1 • Automotivo (M9SP1)",
      "titulo": "McLaren F1 LM — Validação de Velocímetro e Limite de Pneu",
      "bloom": "Análise & Decisão",
      "texto": "Em dinamômetro, as rodas de uma McLaren F1 LM ($R = 30\\,\\text{cm}$) giram a $4\\,500\\,\\text{rpm}$. Adote $\\pi = 3$. Converta a frequência para $\\text{Hz}$, calcule a velocidade indicada em $\\text{km/h}$ e avalie o limite físico de segurança do pneu ($150\\,\\text{m/s}$). Se o raio crescer $10\\%$, como mudam a leitura do velocímetro e a rotação necessária para manter a mesma velocidade?",
      "parecer": "$f = 4500/60 = \\mathbf{75\\,\\text{Hz}}$.<br>$v = 2\\pi f R = 2(3)(75)(0{,}30) = \\mathbf{135\\,\\text{m/s}} = \\mathbf{486\\,\\text{km/h}} < 150\\,\\text{m/s}$ (<strong>seguro</strong>, margem de $15\\,\\text{m/s}$).<br>Com raio $+10\\%$ ($0{,}33\\,\\text{m}$), o velocímetro <strong>subestima</strong> a velocidade em $10\\%$ ($v_{\\text{real}} = 534{,}6\\,\\text{km/h}$ se mantivesse $4\\,500\\,\\text{rpm}$). Para manter $135\\,\\text{m/s}$, a rotação cai para $\\sim 4\\,091\\,\\text{rpm}$, facilitando o controle térmico.",
      "diagrama": "<svg viewBox=\"0 0 390 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Polias ligadas por correia\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"105\" cy=\"60\" r=\"24\" class=\"d-box\"/><text x=\"105\" y=\"64\" text-anchor=\"middle\" class=\"d-txt\">R₁</text><circle cx=\"255\" cy=\"60\" r=\"40\" class=\"d-card\"/><text x=\"255\" y=\"64\" text-anchor=\"middle\" class=\"d-txt\">R₂</text><line x1=\"105\" y1=\"36\" x2=\"255\" y2=\"20\" class=\"d-axis\"/><line x1=\"105\" y1=\"84\" x2=\"255\" y2=\"100\" class=\"d-axis\"/><text x=\"195\" y=\"118\" text-anchor=\"middle\" class=\"d-ptxt\">Correia: v₁ = v₂  ⇒  ω₁R₁ = ω₂R₂</text></svg>"
    },
    {
      "id": "m9sp2",
      "tag": "SP2 • Transição Energética (M9SP2)",
      "titulo": "Caixa de Engrenagens (Gearbox) de Turbina Eólica",
      "bloom": "Projeto & Avaliação",
      "texto": "Um protótipo possui três engrenagens acopladas: $A$ ($32$ dentes), $B$ ($64$) e $C$ ($96$ dentes, $R_C = 12\\,\\text{cm}$, $\\omega_C = 6\\,\\text{rad/s}$). Determine $v_B$ e $\\omega_A$. Se $A$ for substituída por $16$ dentes, qual a nova $\\omega_A$? Avalie se $v_B = 72\\,\\text{cm/s}$ atende ao limite de cavitação do óleo ($100\\,\\text{cm/s}$) e explique o papel de $B$.",
      "parecer": "$v_B = v_C = 6\\cdot 12 = \\mathbf{72\\,\\text{cm/s}} < 100\\,\\text{cm/s}$ (<strong>adequado</strong>, sem cavitação).<br>$\\omega_A = 6\\cdot(96/32) = \\mathbf{18\\,\\text{rad/s}}$. Com $Z_A = 16$: $\\omega_A = 6\\cdot(96/16) = \\mathbf{36\\,\\text{rad/s}}$ (dobra!).<br>A engrenagem intermediária $B$ <strong>não altera</strong> a razão $\\omega_A/\\omega_C$; seu papel é estrutural (distância entre eixos) e faz $A$ e $C$ girarem no <strong>mesmo sentido</strong>.",
      "diagrama": "<svg viewBox=\"0 0 360 125\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Vetor aceleração centrípeta no MCU\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"135\" cy=\"62\" r=\"44\" class=\"d-card\"/><circle cx=\"179\" cy=\"62\" r=\"6\" class=\"d-box\"/><line x1=\"179\" y1=\"62\" x2=\"142\" y2=\"62\" class=\"d-pri\"/><polygon points=\"142,62 150,57 150,67\" fill=\"var(--primary,#0369A1)\"/><line x1=\"179\" y1=\"62\" x2=\"179\" y2=\"20\" class=\"d-grn\"/><polygon points=\"179,20 174,29 184,29\" fill=\"var(--green,#15803D)\"/><text x=\"275\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">a_c = ω²R = v²/R</text><text x=\"275\" y=\"76\" text-anchor=\"middle\" class=\"d-sub\">v = ωR = 2πRf</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m9b1",
      "nivel": "basico",
      "q": "Quantos hertz equivalem a $120\\,\\text{rpm}$?",
      "alternativas": [
        "$12\\,\\text{Hz}$",
        "$0{,}5\\,\\text{Hz}$",
        "$120\\,\\text{Hz}$",
        "$2\\,\\text{Hz}$"
      ],
      "correta": 3,
      "gab": "$2\\,\\text{Hz}$",
      "res": "$120/60 = 2\\,\\text{Hz}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b2",
      "nivel": "basico",
      "q": "Se $f = 5\\,\\text{Hz}$, quanto vale o período $T$?",
      "alternativas": [
        "$0{,}2\\,\\text{s}$",
        "$0{,}5\\,\\text{s}$",
        "$2\\,\\text{s}$",
        "$5\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$0{,}2\\,\\text{s}$",
      "res": "$T = 1/5 = 0{,}2\\,\\text{s}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b3",
      "nivel": "basico",
      "q": "No MCU, para onde aponta a aceleração centrípeta?",
      "alternativas": [
        "Tangente à curva",
        "Para fora da curva",
        "Para o centro da curva",
        "Para cima"
      ],
      "correta": 2,
      "gab": "Para o centro da curva",
      "res": "A mudança de direção de $\\vec{v}$ aponta sempre para o centro."
    },
    {
      "id": "m9b4",
      "nivel": "basico",
      "q": "Uma volta completa corresponde a quantos radianos?",
      "alternativas": [
        "$2\\pi\\,\\text{rad}$",
        "$\\pi/2\\,\\text{rad}$",
        "$360\\,\\text{rad}$",
        "$\\pi\\,\\text{rad}$"
      ],
      "correta": 0,
      "gab": "$2\\pi\\,\\text{rad}$",
      "res": "$360^\\circ = 2\\pi\\,\\text{rad}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b5",
      "nivel": "basico",
      "q": "Em pontos coaxiais (mesmo eixo), qual grandeza é sempre igual?",
      "alternativas": [
        "Velocidade angular $\\omega$ (e frequência $f$)",
        "Aceleração centrípeta $a_c$",
        "Velocidade linear $v$",
        "Raio $R$"
      ],
      "correta": 0,
      "gab": "Velocidade angular $\\omega$ (e frequência $f$)",
      "res": "Mesmo eixo $\\implies \\omega_A = \\omega_B$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b6",
      "nivel": "basico",
      "q": "Duas polias ligadas por correia sem escorregar têm igual qual grandeza?",
      "alternativas": [
        "Raio $R$",
        "Velocidade angular $\\omega$",
        "Velocidade linear na periferia",
        "Frequência $f$"
      ],
      "correta": 2,
      "gab": "Velocidade linear na periferia",
      "res": "A correia impõe $v_A = v_B$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b7",
      "nivel": "basico",
      "q": "Qual é a unidade de velocidade angular no SI?",
      "alternativas": [
        "$\\text{rad/s}$",
        "$\\text{m/s}$",
        "$\\text{Hz/s}$",
        "$\\text{rad/s}^2$"
      ],
      "correta": 0,
      "gab": "$\\text{rad/s}$",
      "res": "Radianos por segundo. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b8",
      "nivel": "basico",
      "q": "Um corpo realiza $20$ voltas em $10\\,\\text{s}$. Qual sua frequência?",
      "alternativas": [
        "$2\\,\\text{Hz}$",
        "$0{,}5\\,\\text{Hz}$",
        "$10\\,\\text{Hz}$",
        "$200\\,\\text{Hz}$"
      ],
      "correta": 0,
      "gab": "$2\\,\\text{Hz}$",
      "res": "$f = 20/10 = 2\\,\\text{Hz}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b9",
      "nivel": "basico",
      "q": "Duas engrenagens externas em contato direto giram no mesmo sentido ou opostos?",
      "alternativas": [
        "Alternam o sentido",
        "Mesmo sentido",
        "Sentidos opostos",
        "Ficam travadas"
      ],
      "correta": 2,
      "gab": "Sentidos opostos",
      "res": "O engrenamento inverte o sentido de rotação. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b10",
      "nivel": "basico",
      "q": "Se $v = 10\\,\\text{m/s}$ e $R = 2\\,\\text{m}$, quanto vale $\\omega$?",
      "gab": "$5\\,\\text{rad/s}$",
      "res": "$\\omega = v/R = 10/2 = 5\\,\\text{rad/s}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9b11",
      "nivel": "basico",
      "q": "Qual é o período de rotação da Terra em torno do próprio eixo?",
      "gab": "$24\\,\\text{h}$",
      "res": "Rotação diária completa $= 24\\,\\text{h}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9i1",
      "nivel": "intermediario",
      "q": "Com $v = 20\\,\\text{m/s}$ em curva de $R = 50\\,\\text{m}$, calcule $a_{cp}$.",
      "gab": "$8\\,\\text{m/s}^2$",
      "res": "$a_{cp} = 400/50 = 8\\,\\text{m/s}^2$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9i2",
      "nivel": "intermediario",
      "q": "Se dobrarmos $v$ mantendo o mesmo raio $R$, o que acontece com $a_{cp}$?",
      "gab": "Quadruplica ($4\\times$)",
      "res": "$a_{cp} \\propto v^2$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9i3",
      "nivel": "intermediario",
      "q": "Polia $A$ ($10\\,\\text{cm}$, $40\\,\\text{rpm}$) ligada por correia à $B$ ($20\\,\\text{cm}$). Calcule $f_B$.",
      "gab": "$20\\,\\text{rpm}$",
      "res": "$f_B = 40(10/20) = 20\\,\\text{rpm}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9i4",
      "nivel": "intermediario",
      "q": "Entre Macapá (Equador) e São Paulo, qual cidade tem maior velocidade tangencial?",
      "gab": "Macapá",
      "res": "Mesmo $\\omega$; o Equador tem o maior raio até o eixo da Terra."
    },
    {
      "id": "m9i5",
      "nivel": "intermediario",
      "q": "Um velocímetro p/ aro $20\\text{\"}$ com pneu $22\\text{\"}$ marca $100\\,\\text{km/h}$. Qual a velocidade real?",
      "gab": "$110\\,\\text{km/h}$",
      "res": "$100\\cdot(22/20) = 110\\,\\text{km/h}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9i6",
      "nivel": "intermediario",
      "q": "Ponto a $0{,}5\\,\\text{m}$ do centro em disco a $10\\,\\text{Hz}$. Calcule $v$ ($\\pi=3$).",
      "gab": "$30\\,\\text{m/s}$",
      "res": "$v = 2(3)(10)(0{,}5) = 30\\,\\text{m/s}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9d1",
      "nivel": "desafiador",
      "q": "Motor $13{,}5\\,\\text{Hz}$ reduzido em dois estágios $8:24$ cada. Qual a frequência final?",
      "gab": "$1{,}5\\,\\text{Hz}$",
      "res": "$13{,}5 / (3\\times 3) = 1{,}5\\,\\text{Hz}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9d2",
      "nivel": "desafiador",
      "q": "Engrenagens $A(32)$, $B(64)$ e $C(96)$, com $\\omega_C = 6\\,\\text{rad/s}$. Trocando $A$ p/ $16$ dentes, qual $\\omega_A$?",
      "gab": "$36\\,\\text{rad/s}$",
      "res": "$6\\cdot(96/16) = 36\\,\\text{rad/s}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9d3",
      "nivel": "desafiador",
      "q": "McLaren a $4\\,500\\,\\text{rpm}$, $R=30\\,\\text{cm}$ ($\\pi=3$). Qual a velocidade linear em $\\text{km/h}$?",
      "gab": "$486\\,\\text{km/h}$",
      "res": "$v = 135\\,\\text{m/s} = 486\\,\\text{km/h}$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9d4",
      "nivel": "desafiador",
      "q": "Nave orbita a $R = 6\\,800\\,\\text{km}$ com $v = 26\\,000\\,\\text{km/h}$. Quantas voltas em $6{,}8\\pi\\,\\text{h}$?",
      "gab": "$13$ voltas",
      "res": "$N = (26000\\cdot 6{,}8\\pi)/(2\\pi\\cdot 6800) = 13$. (Converta $\\text{rpm} \\div 60 \\to \\text{Hz}$ e $\\omega = 2\\pi f\\,\\text{rad/s}$ antes de aplicar $v = \\omega r$ e $a_c = \\omega^2 r$.)"
    },
    {
      "id": "m9n1",
      "nivel": "basico",
      "q": "Converta $300\\,\\text{rpm}$ para Hz.",
      "alternativas": [
        "$5\\,\\text{Hz}$",
        "$30\\,\\text{Hz}$",
        "$0{,}2\\,\\text{Hz}$",
        "$10\\pi\\,\\text{Hz}$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{Hz}$",
      "res": "$300/60 = 5\\,\\text{Hz}$."
    },
    {
      "id": "m9n2",
      "nivel": "basico",
      "q": "Converta $300\\,\\text{rpm}$ para $\\text{rad/s}$.",
      "alternativas": [
        "$10\\pi\\,\\text{rad/s}$",
        "$5\\pi\\,\\text{rad/s}$",
        "$5\\,\\text{rad/s}$",
        "$30\\pi\\,\\text{rad/s}$"
      ],
      "correta": 0,
      "gab": "$10\\pi\\,\\text{rad/s}$",
      "res": "$\\omega = 2\\pi(5) = 10\\pi\\,\\text{rad/s}$."
    },
    {
      "id": "m9n3",
      "nivel": "basico",
      "q": "Se $T = 0{,}25\\,\\text{s}$, qual a frequência $f$?",
      "alternativas": [
        "$8\\,\\text{Hz}$",
        "$2\\,\\text{Hz}$",
        "$4\\,\\text{Hz}$",
        "$0{,}25\\,\\text{Hz}$"
      ],
      "correta": 2,
      "gab": "$4\\,\\text{Hz}$",
      "res": "$f = 1/0{,}25 = 4\\,\\text{Hz}$."
    },
    {
      "id": "m9n4",
      "nivel": "basico",
      "q": "Um disco gira a $\\omega = 6\\,\\text{rad/s}$ com raio $R = 0{,}5\\,\\text{m}$. Qual $v$ na borda?",
      "alternativas": [
        "$1{,}5\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$18\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$3\\,\\text{m/s}$",
      "res": "$v = \\omega R = 3\\,\\text{m/s}$."
    },
    {
      "id": "m9n5",
      "nivel": "basico",
      "q": "Na questão anterior ($\\omega=6$, $R=0{,}5$), qual $a_c$?",
      "alternativas": [
        "$6\\,\\text{m/s}^2$",
        "$36\\,\\text{m/s}^2$",
        "$3\\,\\text{m/s}^2$",
        "$18\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$18\\,\\text{m/s}^2$",
      "res": "$a_c = \\omega^2 R = 36(0{,}5) = 18\\,\\text{m/s}^2$."
    },
    {
      "id": "m9n6",
      "nivel": "basico",
      "q": "Engrenagem de $Z_1=15$ dentes a $400\\,\\text{rpm}$ aciona $Z_2=30$. Qual $N_2$?",
      "alternativas": [
        "$100\\,\\text{rpm}$",
        "$200\\,\\text{rpm}$",
        "$400\\,\\text{rpm}$",
        "$800\\,\\text{rpm}$"
      ],
      "correta": 1,
      "gab": "$200\\,\\text{rpm}$",
      "res": "$N_2 = 400(15/30) = 200\\,\\text{rpm}$."
    },
    {
      "id": "m9n7",
      "nivel": "basico",
      "q": "No MCU, o módulo da velocidade linear $v$ é:",
      "alternativas": [
        "Decrescente",
        "Constante",
        "Crescente",
        "Nulo"
      ],
      "correta": 1,
      "gab": "Constante",
      "res": "Apenas a direção de $\\vec{v}$ muda."
    },
    {
      "id": "m9n8",
      "nivel": "basico",
      "q": "No MCU, a aceleração centrípeta é:",
      "alternativas": [
        "Paralela ao eixo",
        "Diferente de zero ($\\omega^2 R$)",
        "Sempre zero",
        "Tangente ao círculo"
      ],
      "correta": 1,
      "gab": "Diferente de zero ($\\omega^2 R$)",
      "res": "Muda a direção do vetor velocidade."
    },
    {
      "id": "m9n9",
      "nivel": "basico",
      "q": "Duas polias com correia **aberta** giram:",
      "alternativas": [
        "Com mesma $\\omega$",
        "Em sentidos opostos",
        "No mesmo sentido",
        "Travadas"
      ],
      "correta": 2,
      "gab": "No mesmo sentido",
      "res": "Correia aberta preserva sentido de giro."
    },
    {
      "id": "m9n10",
      "nivel": "basico",
      "q": "Qual a força centrípeta sobre $2\\,\\text{kg}$ a $4\\,\\text{m/s}$ em raio $2\\,\\text{m}$?",
      "alternativas": [
        "$4\\,\\text{N}$",
        "$8\\,\\text{N}$",
        "$32\\,\\text{N}$",
        "$16\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$16\\,\\text{N}$",
      "res": "$F_c = mv^2/R = 2(16)/2 = 16\\,\\text{N}$."
    },
    {
      "id": "m9n11",
      "nivel": "basico",
      "q": "Quantos graus tem $1\\,\\text{rad}$ aproximadamente?",
      "alternativas": [
        "$57{,}3^\\circ$",
        "$90^\\circ$",
        "$45^\\circ$",
        "$180^\\circ$"
      ],
      "correta": 0,
      "gab": "$57{,}3^\\circ$",
      "res": "$180/\\pi \\approx 57{,}3^\\circ$."
    },
    {
      "id": "m9n12",
      "nivel": "basico",
      "q": "Se dobramos a velocidade em uma curva de mesmo raio, a força centrípeta:",
      "alternativas": [
        "Dobra ($2\\times$)",
        "Cai pela metade",
        "Não muda",
        "Quadruplica ($4\\times$)"
      ],
      "correta": 3,
      "gab": "Quadruplica ($4\\times$)",
      "res": "$F_c \\propto v^2$."
    },
    {
      "id": "m9n13",
      "nivel": "basico",
      "q": "Uma volta e meia corresponde a:",
      "alternativas": [
        "$\\frac{3\\pi}{2}\\,\\text{rad}$",
        "$4\\pi\\,\\text{rad}$",
        "$2\\pi\\,\\text{rad}$",
        "$3\\pi\\,\\text{rad}$"
      ],
      "correta": 3,
      "gab": "$3\\pi\\,\\text{rad}$",
      "res": "$1{,}5\\times 2\\pi = 3\\pi\\,\\text{rad}$."
    },
    {
      "id": "m9n14",
      "nivel": "intermediario",
      "q": "Polia A ($R=10\\,\\text{cm}$, $60\\,\\text{rad/s}$) aciona B ($R=30\\,\\text{cm}$) por correia. Qual $\\omega_B$?",
      "alternativas": [
        "$180\\,\\text{rad/s}$",
        "$20\\,\\text{rad/s}$",
        "$60\\,\\text{rad/s}$",
        "$30\\,\\text{rad/s}$"
      ],
      "correta": 1,
      "gab": "$20\\,\\text{rad/s}$",
      "res": "$\\omega_B = 60(10/30) = 20\\,\\text{rad/s}$."
    },
    {
      "id": "m9n15",
      "nivel": "intermediario",
      "q": "Um carro contorna curva plana de raio $40\\,\\text{m}$ com $\\mu_e = 0{,}4$ ($g=10$). Qual $v_{\\max}$ sem derrapar?",
      "alternativas": [
        "$8\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$12{,}6\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$12{,}6\\,\\text{m/s}$",
      "res": "$v = \\sqrt{\\mu g R} = \\sqrt{160} \\approx 12{,}65\\,\\text{m/s}$."
    },
    {
      "id": "m9n16",
      "nivel": "intermediario",
      "q": "Uma roda de bicicleta ($R=0{,}3\\,\\text{m}$) gira a $10\\,\\text{rad/s}$ sem deslizar. Qual a velocidade da bike?",
      "alternativas": [
        "$6\\,\\text{m/s}$",
        "$33{,}3\\,\\text{m/s}$",
        "$1{,}5\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$3\\,\\text{m/s}$",
      "res": "$v = \\omega R = 3\\,\\text{m/s}$."
    },
    {
      "id": "m9n17",
      "nivel": "intermediario",
      "q": "Um satélite orbita a Terra com $T = 90\\,\\text{min}$ em raio $6.700\\,\\text{km}$. Qual $v$ aproximada?",
      "alternativas": [
        "$3{,}9\\,\\text{km/s}$",
        "$7{,}8\\,\\text{km/s}$",
        "$11{,}2\\,\\text{km/s}$",
        "$15{,}6\\,\\text{km/s}$"
      ],
      "correta": 1,
      "gab": "$7{,}8\\,\\text{km/s}$",
      "res": "$v = 2\\pi(6700)/5400 \\approx 7{,}8\\,\\text{km/s}$."
    },
    {
      "id": "m9n18",
      "nivel": "intermediario",
      "q": "Num trem de engrenagens ($Z_1=12\\to Z_2=36$, coaxial com $Z_3=10\\to Z_4=40$), qual a razão de redução?",
      "alternativas": [
        "$12$",
        "$6$",
        "$16$",
        "$7$"
      ],
      "correta": 0,
      "gab": "$12$",
      "res": "$(36/12)\\cdot(40/10) = 3\\cdot 4 = 12$."
    },
    {
      "id": "m9n19",
      "nivel": "intermediario",
      "q": "Qual o período do ponteiro dos minutos de um relógio?",
      "alternativas": [
        "$3.600\\,\\text{s}$",
        "$600\\,\\text{s}$",
        "$60\\,\\text{s}$",
        "$86.400\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$3.600\\,\\text{s}$",
      "res": "1 volta em $60\\,\\text{min} = 3.600\\,\\text{s}$."
    },
    {
      "id": "m9n20",
      "nivel": "intermediario",
      "q": "Uma pedra de $0{,}5\\,\\text{kg}$ gira no plano horizontal presa a fio de $1\\,\\text{m}$ que suporta $50\\,\\text{N}$. Qual $\\omega_{\\max}$?",
      "alternativas": [
        "$20\\,\\text{rad/s}$",
        "$5\\,\\text{rad/s}$",
        "$10\\,\\text{rad/s}$",
        "$100\\,\\text{rad/s}$"
      ],
      "correta": 2,
      "gab": "$10\\,\\text{rad/s}$",
      "res": "$0{,}5\\omega^2(1)=50 \\implies \\omega^2=100 \\implies \\omega=10\\,\\text{rad/s}$."
    },
    {
      "id": "m9n21",
      "nivel": "desafiador",
      "q": "Um rotor reduz sua velocidade por dois estágios ($i_1=2{,}5$ e $i_2=4$) e entra com $1.500\\,\\text{rpm}$. Qual a velocidade angular de saída em $\\text{rad/s}$?",
      "alternativas": [
        "$7{,}85\\,\\text{rad/s}$",
        "$31{,}4\\,\\text{rad/s}$",
        "$150\\,\\text{rad/s}$",
        "$15{,}7\\,\\text{rad/s}$"
      ],
      "correta": 3,
      "gab": "$15{,}7\\,\\text{rad/s}$",
      "res": "$N_s = 1500/10 = 150\\,\\text{rpm} \\implies \\omega_s = 2\\pi(150)/60 = 5\\pi \\approx 15{,}7\\,\\text{rad/s}$."
    }
  ]
};
})();
