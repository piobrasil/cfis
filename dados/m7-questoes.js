/* =========================================================================
   CFIS — M7 Banco de Questões (Leis de Newton, Blocos, Polias e Hooke)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M7_QUESTOES = {
  "codigo": "M7",
  "titulo": "Leis de Newton, Sistemas de Blocos, Polias e Lei de Hooke",
  "senhaProfessor": "cfis",
  "professor": [
    {
      "id": "m7p1",
      "origem": "Exercício 1 (A8EP1)",
      "enunciado": "Considerando a 1ª lei de Newton, pode-se afirmar que ela se aplica tanto a objetos em movimento quanto em repouso? Explique.",
      "gab": "Sim — $\\vec{F}_R = \\vec{0}$ preserva tanto o repouso quanto o MRU.",
      "res": "Inércia é a resistência à mudança do estado de movimento (repouso ou velocidade vetorial constante).",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Par ação-reação em corpos distintos\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"120\" cy=\"54\" r=\"24\" class=\"d-box\"/><text x=\"120\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">A</text><circle cx=\"260\" cy=\"54\" r=\"24\" class=\"d-card\"/><text x=\"260\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">B</text><line x1=\"145\" y1=\"48\" x2=\"205\" y2=\"48\" class=\"d-pri\"/><polygon points=\"205,48 196,43 196,53\" fill=\"var(--primary,#0369A1)\"/><line x1=\"235\" y1=\"62\" x2=\"175\" y2=\"62\" class=\"d-amb\"/><polygon points=\"175,62 184,57 184,67\" fill=\"var(--amber,#D97706)\"/><text x=\"190\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">|F_AB| = |F_BA| (mesma intensidade, corpos diferentes)</text></svg>"
    },
    {
      "id": "m7p2",
      "origem": "Exercício 2 (A8EP3)",
      "enunciado": "Uma gota de chuva atinge $150\\,\\text{m}$ de altura com $v = 7\\,\\text{m/s}$, quando a resultante passa a ser nula. Com que velocidade e em quanto tempo chega ao solo?",
      "gab": "$7\\,\\text{m/s}$ e $21{,}4\\,\\text{s}$",
      "res": "$\\vec{F}_R = \\vec{0} \\implies$ MRU: $t = 150/7 \\approx 21{,}4\\,\\text{s}$."
    },
    {
      "id": "m7p3",
      "origem": "Exercício 3 (A8EP4)",
      "enunciado": "Sobre uma partícula agem forças de $6\\,\\text{N}$ e $8\\,\\text{N}$. Ache $F_R$ quando: (a) mesmo sentido; (b) sentidos opostos; (c) perpendiculares; (d) $60^\\circ$ entre si.",
      "gab": "$14\\,\\text{N}$; $2\\,\\text{N}$; $10\\,\\text{N}$; $\\sqrt{148} \\approx 12{,}2\\,\\text{N}$",
      "res": "Lei dos cossenos: $F_R = \\sqrt{36 + 64 + 96\\cos\\theta}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7p4",
      "origem": "Exercício 4 (A8EP7)",
      "enunciado": "Dois blocos $A$ ($10\\,\\text{kg}$) e $B$ ($20\\,\\text{kg}$), ligados por fio, sofrem $F = 60\\,\\text{N}$ em $B$ (sem atrito). Qual a tração $T$ no fio?",
      "gab": "$20\\,\\text{N}$",
      "res": "$a = 60/30 = 2\\,\\text{m/s}^2 \\implies T = 10\\cdot 2 = 20\\,\\text{N}$."
    },
    {
      "id": "m7p5",
      "origem": "Exercício 5 (A8EP8)",
      "enunciado": "Blocos em contato ($m_1 = 3{,}0\\,\\text{kg}$, $m_2 = 2{,}0\\,\\text{kg}$) sob $F = 20\\,\\text{N}$ (sem atrito). Ache a força de contato se $F$ atua (a) em $m_1$; (b) em $m_2$.",
      "gab": "(a) $8{,}0\\,\\text{N}$; (b) $12\\,\\text{N}$",
      "res": "$a = 4\\,\\text{m/s}^2$; (a) $2\\cdot 4 = 8\\,\\text{N}$; (b) $3\\cdot 4 = 12\\,\\text{N}$."
    },
    {
      "id": "m7p6",
      "origem": "Exercício 6 (A8EP9)",
      "enunciado": "Um corpo de $5\\,\\text{kg}$ segue $S = 3t^2 + 2t + 1$ (SI). Qual o módulo da força resultante?",
      "gab": "$30\\,\\text{N}$",
      "res": "$a = 6\\,\\text{m/s}^2 \\implies F_R = 5\\cdot 6 = 30\\,\\text{N}$."
    },
    {
      "id": "m7p7",
      "origem": "Exercício 7 (A9EP3)",
      "enunciado": "Na máquina de Atwood ($m_A = 3\\,\\text{kg}$, $m_B = 1\\,\\text{kg}$, $g = 10\\,\\text{m/s}^2$), calcule $a$ e $T$.",
      "gab": "$a = 5\\,\\text{m/s}^2$ e $T = 15\\,\\text{N}$",
      "res": "$a = (30-10)/4 = 5\\,\\text{m/s}^2$; $T = 1(10+5) = 15\\,\\text{N}$."
    },
    {
      "id": "m7p8",
      "origem": "Exercício 8 (A9EP9)",
      "enunciado": "Um homem de $80\\,\\text{kg}$ está sobre uma balança em elevador descendo acelerado a $2\\,\\text{m/s}^2$ ($g = 10\\,\\text{m/s}^2$). Qual a leitura?",
      "gab": "$640\\,\\text{N}$",
      "res": "$N = 80(10 - 2) = 640\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    }
  ],
  "aluno": [
    {
      "id": "m7a1",
      "origem": "Exercício 1 (A8EA3)",
      "enunciado": "Uma paraquedista ($80\\,\\text{kg}$) desce a velocidade constante de $4\\,\\text{m/s}$ ($g=10\\,\\text{m/s}^2$). Qual a força de resistência do ar?",
      "gab": "$800\\,\\text{N}$",
      "res": "Velocidade constante $\\implies F_{ar} = P = 800\\,\\text{N}$."
    },
    {
      "id": "m7a2",
      "origem": "Exercício 2 (A8EA4)",
      "enunciado": "Um carro de $1\\,200\\,\\text{kg}$ acelera de $0$ a $108\\,\\text{km/h}$ em $30\\,\\text{s}$. Qual a força resultante?",
      "gab": "$1\\,200\\,\\text{N}$",
      "res": "$108/3{,}6 = 30\\,\\text{m/s} \\implies a = 1\\,\\text{m/s}^2 \\implies F_R = 1\\,200\\,\\text{N}$."
    },
    {
      "id": "m7a3",
      "origem": "Exercício 3 (A8EA5)",
      "enunciado": "Uma partícula de $10\\,\\text{kg}$ sofre forças perpendiculares de $3{,}0\\,\\text{N}$ e $4{,}0\\,\\text{N}$. Determine sua aceleração.",
      "gab": "$0{,}5\\,\\text{m/s}^2$",
      "res": "$F_R = 5\\,\\text{N} \\implies a = 5/10 = 0{,}5\\,\\text{m/s}^2$."
    },
    {
      "id": "m7a4",
      "origem": "Exercício 4 (A8EA6)",
      "enunciado": "Blocos $A$ ($5{,}0\\,\\text{kg}$) e $B$ ($2{,}0\\,\\text{kg}$) em contato liso recebem $F = 21\\,\\text{N}$ em $A$. Qual a força de contato?",
      "gab": "$6\\,\\text{N}$",
      "res": "$a = 21/7 = 3\\,\\text{m/s}^2$; $C = 2\\cdot 3 = 6\\,\\text{N}$."
    },
    {
      "id": "m7a5",
      "origem": "Exercício 5 (A8EA9)",
      "enunciado": "Dois blocos idênticos ligados por fio que resiste no máximo a $20\\,\\text{N}$. Qual a força máxima $F$ em um deles?",
      "gab": "$40\\,\\text{N}$",
      "res": "$T = F/2 \\le 20 \\implies F \\le 40\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7a6",
      "origem": "Exercício 6 (A8EA11)",
      "enunciado": "Uma locomotiva puxa $3$ vagões de $10\\,\\text{t}$ cada com $a = 2{,}0\\,\\text{m/s}^2$. Ache a tração entre o $1^\\circ$ e o $2^\\circ$ vagões.",
      "gab": "$40\\,\\text{kN}$",
      "res": "$T = (20\\,000)(2) = 40\\,000\\,\\text{N} = 40\\,\\text{kN}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7a7",
      "origem": "Exercício 7 (A9EA1)",
      "enunciado": "Um viajante de $70\\,\\text{kg}$ está na Terra ($10$), Lua ($1{,}67$) e Júpiter ($25{,}90\\,\\text{m/s}^2$). Ache os pesos e massas.",
      "gab": "$700\\,\\text{N}$, $116{,}9\\,\\text{N}$, $1\\,813\\,\\text{N}$; massa sempre $70\\,\\text{kg}$",
      "res": "$P = mg$; a massa é propriedade intrínseca. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7a8",
      "origem": "Exercício 8 (A9EA7)",
      "enunciado": "Elevador de $500\\,\\text{kg}$ ($g=10$): ache $T$ quando (a) sobe cte; (b) sobe acel. $2$; (c) sobe retard. $2$; (d) desce retard. $2\\,\\text{m/s}^2$.",
      "gab": "$5\\,000$; $6\\,000$; $4\\,000$; $6\\,000\\,\\text{N}$",
      "res": "Aceleração p/ cima soma ($+2$); p/ baixo subtrai ($-2$). (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    }
  ],
  "situacoesProblema": [
    {
      "id": "m7sp1",
      "tag": "SP1 • Construção Civil (M7SP1)",
      "titulo": "Elevador de Carga em Obra — Fadiga do Cabo (7 000 N)",
      "bloom": "Análise & Segurança",
      "texto": "Um elevador de obra ($m = 500\\,\\text{kg}$, $g = 10\\,\\text{m/s}^2$) sobe em MRU, sobe acelerado a $2\\,\\text{m/s}^2$ e desce retardado a $2\\,\\text{m/s}^2$. Calcule $T$ nos três casos. Sabendo que o cabo tem limite de fadiga de $7\\,000\\,\\text{N}$, avalie se suporta uma subida acelerada com carga extra de $100\\,\\text{kg}$.",
      "parecer": "MRU: $T = \\mathbf{5\\,000\\,\\text{N}}$. Subida acelerada e descida retardada: $T = 500(10 + 2) = \\mathbf{6\\,000\\,\\text{N}}$.<br>Com $+100\\,\\text{kg}$ ($600\\,\\text{kg}$): $T = 600(12) = \\mathbf{7\\,200\\,\\text{N}} > 7\\,000\\,\\text{N}$ (<strong>inseguro!</strong> Exige reduzir a aceleração ou trocar o cabo).",
      "diagrama": "<svg viewBox=\"0 0 390 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Sistema de blocos acoplados\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"20\" y1=\"86\" x2=\"370\" y2=\"86\" class=\"d-axis\"/><rect x=\"65\" y=\"46\" width=\"60\" height=\"38\" rx=\"5\" class=\"d-card\"/><text x=\"95\" y=\"70\" text-anchor=\"middle\" class=\"d-txt\">m₁</text><line x1=\"125\" y1=\"65\" x2=\"180\" y2=\"65\" class=\"d-amb\"/><text x=\"152\" y=\"57\" text-anchor=\"middle\" class=\"d-sub\">T</text><rect x=\"180\" y=\"42\" width=\"76\" height=\"42\" rx=\"5\" class=\"d-box\"/><text x=\"218\" y=\"68\" text-anchor=\"middle\" class=\"d-txt\">m₂</text><line x1=\"256\" y1=\"63\" x2=\"345\" y2=\"63\" class=\"d-grn\"/><polygon points=\"345,63 335,58 335,68\" fill=\"var(--green,#15803D)\"/><text x=\"305\" y=\"52\" text-anchor=\"middle\" class=\"d-ptxt\">F</text><text x=\"195\" y=\"108\" text-anchor=\"middle\" class=\"d-sub\">a = F/(m₁ + m₂)   •   T = m₁·a</text></svg>"
    },
    {
      "id": "m7sp2",
      "tag": "SP2 • TBL Mars 2020 & Homem-Aranha (M7SP2)",
      "titulo": "Aterrissagem Autônoma em Calisto & Força Impulsiva",
      "bloom": "Modelagem & Decisão",
      "texto": "Um módulo lunar aproxima-se de Calisto: com empuxo de $3\\,260\\,\\text{N}$ desce a velocidade constante; com $2\\,200\\,\\text{N}$ desce acelerado a $0{,}4\\,\\text{m/s}^2$. Determine a massa e a gravidade local. Se o limite de impacto for $2\\,\\text{m/s}$ em queda livre total, qual a altura máxima segura?",
      "parecer": "$P = 3\\,260\\,\\text{N}$; $3260 - 2200 = m(0{,}4) \\implies m = \\mathbf{2\\,650\\,\\text{kg}}$ e $g = 3260/2650 \\approx \\mathbf{1{,}23\\,\\text{m/s}^2}$.<br>Altura máxima: $h = v^2/(2g) = 4/(2{,}46) \\approx \\mathbf{1{,}63\\,\\text{m}}$. Na Lua ($g=1{,}6$), o peso é $4\\,240\\,\\text{N} > 3\\,260\\,\\text{N}$ (motor insuficiente!).",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Lei de Hooke na mola\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"28\" y=\"34\" width=\"12\" height=\"46\" fill=\"var(--text-sec,#475569)\" opacity=\"0.5\"/><polyline points=\"40,57 60,42 80,72 100,42 120,72 140,42 160,57\" class=\"d-pri\"/><rect x=\"160\" y=\"40\" width=\"54\" height=\"34\" rx=\"5\" class=\"d-box\"/><text x=\"187\" y=\"62\" text-anchor=\"middle\" class=\"d-txt\">m</text><line x1=\"216\" y1=\"57\" x2=\"290\" y2=\"57\" class=\"d-grn\"/><polygon points=\"290,57 281,52 281,62\" fill=\"var(--green,#15803D)\"/><text x=\"255\" y=\"46\" text-anchor=\"middle\" class=\"d-ptxt\">F_el = k·x</text><text x=\"190\" y=\"98\" text-anchor=\"middle\" class=\"d-sub\">1 N = 1 kg·m/s²   •   k em N/m</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m7b1",
      "nivel": "basico",
      "q": "Se $\\vec{F}_R = \\vec{0}$ sobre um corpo em movimento, o que ocorre?",
      "alternativas": [
        "Gira em círculo",
        "Para imediatamente",
        "Acelera infinitamente",
        "Mantém velocidade constante (MRU)"
      ],
      "correta": 3,
      "gab": "Mantém velocidade constante (MRU)",
      "res": "1ª Lei de Newton (inércia). (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b2",
      "nivel": "basico",
      "q": "Como se expressa $1\\,\\text{N}$ em unidades fundamentais do SI?",
      "alternativas": [
        "$\\text{kg}/\\text{s}^2$",
        "$\\text{kg}\\cdot\\text{m/s}^2$",
        "$\\text{kg}\\cdot\\text{m/s}$",
        "$\\text{kg}\\cdot\\text{m}^2/\\text{s}^2$"
      ],
      "correta": 1,
      "gab": "$\\text{kg}\\cdot\\text{m/s}^2$",
      "res": "$F = ma \\implies \\text{kg}\\cdot\\text{m/s}^2$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b3",
      "nivel": "basico",
      "q": "Um corpo de $4\\,\\text{kg}$ acelera a $3\\,\\text{m/s}^2$. Quanto vale $F_R$?",
      "alternativas": [
        "$1{,}33\\,\\text{N}$",
        "$24\\,\\text{N}$",
        "$12\\,\\text{N}$",
        "$7\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$12\\,\\text{N}$",
      "res": "$F_R = 4\\cdot 3 = 12\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b4",
      "nivel": "basico",
      "q": "Na Lua ($g = 1{,}6\\,\\text{m/s}^2$), qual a massa de um astronauta de $70\\,\\text{kg}$?",
      "alternativas": [
        "$112\\,\\text{kg}$",
        "$70\\,\\text{kg}$",
        "$0\\,\\text{kg}$",
        "$11{,}2\\,\\text{kg}$"
      ],
      "correta": 1,
      "gab": "$70\\,\\text{kg}$",
      "res": "A massa não muda com a gravidade. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b5",
      "nivel": "basico",
      "q": "Um par ação e reação atua sempre em quais corpos?",
      "alternativas": [
        "Corpos diferentes",
        "No centro da Terra",
        "Apenas no corpo mais leve",
        "Sempre no mesmo corpo"
      ],
      "correta": 0,
      "gab": "Corpos diferentes",
      "res": "3ª Lei de Newton: nunca se anulam no mesmo corpo. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b6",
      "nivel": "basico",
      "q": "Uma mola de $k = 100\\,\\text{N/m}$ recebe $20\\,\\text{N}$. Qual sua deformação?",
      "alternativas": [
        "$0{,}20\\,\\text{m}$",
        "$0{,}02\\,\\text{m}$",
        "$5{,}0\\,\\text{m}$",
        "$2{,}0\\,\\text{m}$"
      ],
      "correta": 0,
      "gab": "$0{,}20\\,\\text{m}$",
      "res": "$\\Delta x = 20/100 = 0{,}20\\,\\text{m}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b7",
      "nivel": "basico",
      "q": "Qual força é medida diretamente pela balança dentro de um elevador?",
      "alternativas": [
        "Peso verdadeiro sempre",
        "Tração no teto",
        "Atrito estático",
        "Força Normal ($N$)"
      ],
      "correta": 3,
      "gab": "Força Normal ($N$)",
      "res": "Indica a reação de apoio. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b8",
      "nivel": "basico",
      "q": "Um paraquedista em velocidade terminal constante tem qual $F_R$?",
      "alternativas": [
        "$mg$",
        "$-mg$",
        "$0\\,\\text{N}$",
        "$2mg$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{N}$",
      "res": "MRU implica força resultante nula. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b9",
      "nivel": "basico",
      "q": "A massa é uma medida quantitativa de qual propriedade?",
      "alternativas": [
        "Aceleração",
        "Energia térmica",
        "Velocidade",
        "Inércia"
      ],
      "correta": 3,
      "gab": "Inércia",
      "res": "Maior massa significa maior resistência à mudança de velocidade."
    },
    {
      "id": "m7b10",
      "nivel": "basico",
      "q": "Em colisão frontal entre carro e caminhão, qual recebe maior força de impacto?",
      "gab": "Ambos recebem força de mesma intensidade",
      "res": "Pela 3ª Lei, $|\\vec{F}_{AB}| = |\\vec{F}_{BA}|$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7b11",
      "nivel": "basico",
      "q": "No gráfico $F \\times \\Delta x$ de uma mola linear, o que vale a inclinação?",
      "gab": "Constante elástica $k$",
      "res": "$F = k\\Delta x \\implies$ inclinação $= k$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i1",
      "nivel": "intermediario",
      "q": "Forças perpendiculares de $3\\,\\text{N}$ e $4\\,\\text{N}$ em $10\\,\\text{kg}$ produzem qual aceleração?",
      "gab": "$0{,}5\\,\\text{m/s}^2$",
      "res": "$F_R = 5\\,\\text{N} \\implies a = 0{,}5\\,\\text{m/s}^2$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i2",
      "nivel": "intermediario",
      "q": "Blocos $A(10\\,\\text{kg})$ e $B(20\\,\\text{kg})$ puxados por $60\\,\\text{N}$ em $B$. Qual a tração $T$?",
      "gab": "$20\\,\\text{N}$",
      "res": "$a = 2\\,\\text{m/s}^2$; $T = 10\\cdot 2 = 20\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i3",
      "nivel": "intermediario",
      "q": "Elevador de $500\\,\\text{kg}$ sobe acelerado a $2\\,\\text{m/s}^2$ ($g=10$). Qual a tração?",
      "gab": "$6\\,000\\,\\text{N}$",
      "res": "$T = 500(10+2) = 6\\,000\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i4",
      "nivel": "intermediario",
      "q": "Carro de $1\\,200\\,\\text{kg}$ vai de $0$ a $108\\,\\text{km/h}$ em $30\\,\\text{s}$. Ache $F_R$.",
      "gab": "$1\\,200\\,\\text{N}$",
      "res": "$a = 1\\,\\text{m/s}^2 \\implies F_R = 1\\,200\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i5",
      "nivel": "intermediario",
      "q": "Uma mola deforma $15\\,\\text{cm}$ sob $30\\,\\text{N}$. Qual sua constante $k$?",
      "gab": "$200\\,\\text{N/m}$",
      "res": "$k = 30/0{,}15 = 200\\,\\text{N/m}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7i6",
      "nivel": "intermediario",
      "q": "Na máquina de Atwood com $m_1 = 3\\,\\text{kg}$ e $m_2 = 1\\,\\text{kg}$ ($g=10$), ache $a$.",
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$a = (30-10)/4 = 5\\,\\text{m/s}^2$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7d1",
      "nivel": "desafiador",
      "q": "Corpo de $5\\,\\text{kg}$ segue $S = 3t^2 + 2t + 1$ (SI). Qual o módulo de $F_R$?",
      "gab": "$30\\,\\text{N}$",
      "res": "$a = 6\\,\\text{m/s}^2 \\implies F_R = 30\\,\\text{N}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7d2",
      "nivel": "desafiador",
      "q": "Três vagões de $10\\,\\text{t}$ aceleram a $2\\,\\text{m/s}^2$. Qual a tração entre o $1^\\circ$ e o $2^\\circ$?",
      "gab": "$40\\,\\text{kN}$",
      "res": "$T = 20\\,000\\cdot 2 = 40\\,\\text{kN}$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7d3",
      "nivel": "desafiador",
      "q": "Rebocador puxa barcaças de $30\\,\\text{t}$ e $20\\,\\text{t}$. Cabo II suporta $8\\times 10^4\\,\\text{N}$. Qual $a_{\\max}$?",
      "gab": "$4\\,\\text{m/s}^2$",
      "res": "$80\\,000 / 20\\,000 = 4\\,\\text{m/s}^2$. (Desenhe o DCL apenas com forças externas reais, escolha o sentido positivo e aplique $\\sum F = m\\,a$.)"
    },
    {
      "id": "m7d4",
      "nivel": "desafiador",
      "q": "Elevador ($500\\,\\text{kg}$) com $+100\\,\\text{kg}$ sobe a $+2\\,\\text{m/s}^2$. Ache $T$ e avalie o limite de $7\\,000\\,\\text{N}$.",
      "gab": "$7\\,200\\,\\text{N}$ (inseguro)",
      "res": "$T = 600\\cdot 12 = 7\\,200\\,\\text{N} > 7\\,000\\,\\text{N}$."
    },
    {
      "id": "m7n1",
      "nivel": "basico",
      "q": "Qual a força resultante para acelerar $8\\,\\text{kg}$ a $2{,}5\\,\\text{m/s}^2$?",
      "alternativas": [
        "$20\\,\\text{N}$",
        "$3{,}2\\,\\text{N}$",
        "$40\\,\\text{N}$",
        "$10{,}5\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{N}$",
      "res": "$F = 8(2{,}5) = 20\\,\\text{N}$."
    },
    {
      "id": "m7n2",
      "nivel": "basico",
      "q": "Uma mola de $k = 200\\,\\text{N/m}$ é comprimida em $0{,}1\\,\\text{m}$. Qual a força elástica?",
      "alternativas": [
        "$200\\,\\text{N}$",
        "$2.000\\,\\text{N}$",
        "$20\\,\\text{N}$",
        "$2\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{N}$",
      "res": "$F = kx = 200(0{,}1) = 20\\,\\text{N}$."
    },
    {
      "id": "m7n3",
      "nivel": "basico",
      "q": "Qual o peso de um bloco de $12\\,\\text{kg}$ onde $g = 10\\,\\text{m/s}^2$?",
      "alternativas": [
        "$120\\,\\text{N}$",
        "$1{,}2\\,\\text{N}$",
        "$12\\,\\text{N}$",
        "$240\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$120\\,\\text{N}$",
      "res": "$P = mg = 120\\,\\text{N}$."
    },
    {
      "id": "m7n4",
      "nivel": "basico",
      "q": "Quando um elevador **acelera para cima**, seu peso aparente na balança:",
      "alternativas": [
        "Não muda",
        "Diminui ($N < P$)",
        "Zera",
        "Aumenta ($N > P$)"
      ],
      "correta": 3,
      "gab": "Aumenta ($N > P$)",
      "res": "$N - P = ma \\implies N = m(g+a)$."
    },
    {
      "id": "m7n5",
      "nivel": "basico",
      "q": "Quando um elevador está em **queda livre**, a balança indica:",
      "alternativas": [
        "$P$",
        "$P/2$",
        "$0\\,\\text{N}$",
        "$2P$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{N}$",
      "res": "$N = m(g - g) = 0$."
    },
    {
      "id": "m7n6",
      "nivel": "basico",
      "q": "Se duas forças de $30\\,\\text{N}$ atuam em sentidos opostos sobre um corpo, a resultante é:",
      "alternativas": [
        "$30\\,\\text{N}$",
        "$0\\,\\text{N}$",
        "$60\\,\\text{N}$",
        "$15\\,\\text{N}$"
      ],
      "correta": 1,
      "gab": "$0\\,\\text{N}$",
      "res": "Equilíbrio translacional."
    },
    {
      "id": "m7n7",
      "nivel": "basico",
      "q": "A 1ª Lei de Newton também é conhecida como:",
      "alternativas": [
        "Lei da Inércia",
        "Lei da Gravitação",
        "Lei da Ação e Reação",
        "Princípio de Hooke"
      ],
      "correta": 0,
      "gab": "Lei da Inércia",
      "res": "Todo corpo tende a manter seu estado de movimento."
    },
    {
      "id": "m7n8",
      "nivel": "basico",
      "q": "Qual a unidade da constante elástica $k$ no SI?",
      "alternativas": [
        "$\\text{N}\\cdot\\text{m}$",
        "$\\text{kg/m}$",
        "$\\text{N/m}$",
        "$\\text{J}$"
      ],
      "correta": 2,
      "gab": "$\\text{N/m}$",
      "res": "$k = F/x$."
    },
    {
      "id": "m7n9",
      "nivel": "basico",
      "q": "Dois blocos ($2\\,\\text{kg}$ e $3\\,\\text{kg}$) estão unidos e recebem $25\\,\\text{N}$ sem atrito. Qual $a$?",
      "alternativas": [
        "$12{,}5\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$8{,}3\\,\\text{m/s}^2$",
        "$25\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$5\\,\\text{m/s}^2$",
      "res": "$a = 25/(2+3) = 5\\,\\text{m/s}^2$."
    },
    {
      "id": "m7n10",
      "nivel": "basico",
      "q": "Uma polia fixa ideal serve para:",
      "alternativas": [
        "Criar energia",
        "Mudar a direção da força",
        "Reduzir o peso pela metade",
        "Dobrar a massa"
      ],
      "correta": 1,
      "gab": "Mudar a direção da força",
      "res": "Apenas redireciona a tração."
    },
    {
      "id": "m7n11",
      "nivel": "basico",
      "q": "Qual força impede um livro de atravessar a mesa?",
      "alternativas": [
        "Peso ($P$)",
        "Atrito estático",
        "Força Normal ($N$)",
        "Tração"
      ],
      "correta": 2,
      "gab": "Força Normal ($N$)",
      "res": "Reação de contato perpendicular à superfície."
    },
    {
      "id": "m7n12",
      "nivel": "basico",
      "q": "Se um corpo tem massa $5\\,\\text{kg}$ na Terra, sua massa em Marte é:",
      "alternativas": [
        "$5\\,\\text{kg}$",
        "$1{,}9\\,\\text{kg}$",
        "$13\\,\\text{kg}$",
        "$0\\,\\text{kg}$"
      ],
      "correta": 0,
      "gab": "$5\\,\\text{kg}$",
      "res": "Massa é propriedade invariante do corpo."
    },
    {
      "id": "m7n13",
      "nivel": "basico",
      "q": "Uma mola estica $5\\,\\text{cm}$ com $10\\,\\text{N}$. Quanto esticará com $30\\,\\text{N}$?",
      "alternativas": [
        "$15\\,\\text{cm}$",
        "$20\\,\\text{cm}$",
        "$10\\,\\text{cm}$",
        "$5\\,\\text{cm}$"
      ],
      "correta": 0,
      "gab": "$15\\,\\text{cm}$",
      "res": "Proporcionalidade linear da Lei de Hooke."
    },
    {
      "id": "m7n14",
      "nivel": "intermediario",
      "q": "Na máquina de Atwood ($m_1=3\\,\\text{kg}$, $m_2=5\\,\\text{kg}$, $g=10$), qual a aceleração?",
      "alternativas": [
        "$4\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$"
      ],
      "correta": 1,
      "gab": "$2{,}5\\,\\text{m/s}^2$",
      "res": "$a = (5-3)10/(5+3) = 20/8 = 2{,}5\\,\\text{m/s}^2$."
    },
    {
      "id": "m7n15",
      "nivel": "intermediario",
      "q": "Qual a tração no fio da máquina de Atwood acima?",
      "alternativas": [
        "$37{,}5\\,\\text{N}$",
        "$30\\,\\text{N}$",
        "$50\\,\\text{N}$",
        "$40\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$37{,}5\\,\\text{N}$",
      "res": "$T = 3(10 + 2{,}5) = 37{,}5\\,\\text{N}$."
    },
    {
      "id": "m7n16",
      "nivel": "intermediario",
      "q": "Uma pessoa de $60\\,\\text{kg}$ em elevador acelerando a $+2\\,\\text{m/s}^2$ para cima ($g=10$). Qual a leitura da balança?",
      "alternativas": [
        "$720\\,\\text{N}$",
        "$120\\,\\text{N}$",
        "$480\\,\\text{N}$",
        "$600\\,\\text{N}$"
      ],
      "correta": 0,
      "gab": "$720\\,\\text{N}$",
      "res": "$N = 60(10+2) = 720\\,\\text{N}$."
    },
    {
      "id": "m7n17",
      "nivel": "intermediario",
      "q": "Duas molas em paralelo ($k_1=100$, $k_2=300\\,\\text{N/m}$) equivalem a:",
      "alternativas": [
        "$400\\,\\text{N/m}$",
        "$75\\,\\text{N/m}$",
        "$150\\,\\text{N/m}$",
        "$200\\,\\text{N/m}$"
      ],
      "correta": 0,
      "gab": "$400\\,\\text{N/m}$",
      "res": "Paralelo: $k_{\\text{eq}} = k_1 + k_2$."
    },
    {
      "id": "m7n18",
      "nivel": "intermediario",
      "q": "Duas molas em série ($k_1=200$, $k_2=200\\,\\text{N/m}$) equivalem a:",
      "alternativas": [
        "$100\\,\\text{N/m}$",
        "$400\\,\\text{N/m}$",
        "$200\\,\\text{N/m}$",
        "$50\\,\\text{N/m}$"
      ],
      "correta": 0,
      "gab": "$100\\,\\text{N/m}$",
      "res": "Série: $k_1k_2/(k_1+k_2) = 100\\,\\text{N/m}$."
    },
    {
      "id": "m7n19",
      "nivel": "intermediario",
      "q": "Três blocos ($1, 2, 3\\,\\text{kg}$) em fila lisa são empurrados por $24\\,\\text{N}$ no de $1\\,\\text{kg}$. Qual a força entre o de $2\\,\\text{kg}$ e o de $3\\,\\text{kg}$?",
      "alternativas": [
        "$20\\,\\text{N}$",
        "$8\\,\\text{N}$",
        "$12\\,\\text{N}$",
        "$16\\,\\text{N}$"
      ],
      "correta": 2,
      "gab": "$12\\,\\text{N}$",
      "res": "$a=24/6=4\\,\\text{m/s}^2$; empurra $3\\,\\text{kg}$: $F=3(4)=12\\,\\text{N}$."
    },
    {
      "id": "m7n20",
      "nivel": "intermediario",
      "q": "Uma talha exponencial com $1$ polia móvel ideal reduz a força necessária por:",
      "alternativas": [
        "Fator $3$",
        "Fator $4$",
        "Não reduz",
        "Fator $2$ ($F = P/2$)"
      ],
      "correta": 3,
      "gab": "Fator $2$ ($F = P/2$)",
      "res": "Duas pernas de corda sustentam a carga."
    },
    {
      "id": "m7n21",
      "nivel": "desafiador",
      "q": "Um bloco de $6\\,\\text{kg}$ sobre mesa lisa é puxado por um bloco suspenso de $4\\,\\text{kg}$ via polia ideal ($g=10$). Ache $a$ e $T$.",
      "alternativas": [
        "$a = 5\\,\\text{m/s}^2$ e $T = 30\\,\\text{N}$",
        "$a = 10\\,\\text{m/s}^2$ e $T = 40\\,\\text{N}$",
        "$a = 6\\,\\text{m/s}^2$ e $T = 36\\,\\text{N}$",
        "$a = 4\\,\\text{m/s}^2$ e $T = 24\\,\\text{N}$"
      ],
      "correta": 3,
      "gab": "$a = 4\\,\\text{m/s}^2$ e $T = 24\\,\\text{N}$",
      "res": "$a = 40/(6+4) = 4\\,\\text{m/s}^2$; $T = 6(4) = 24\\,\\text{N}$."
    }
  ]
};
})();
