/* =========================================================================
   CFIS — Módulo M5 • Queda Livre, Lançamento Vertical e Horizontal
   Baseado em referencias/listas/Aula 6 - Queda livre...pdf
   Exercícios do Professor, Aluno, SP1/SP2 (TBL Espirro) e Banco (21: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M5_QUESTOES = {
  "professor": [
    {
      "id": "m5p1",
      "origem": "Exercício 1 (A6EP1)",
      "enunciado": "Uma pedra é abandonada do alto de um edifício e leva $2\\,\\text{s}$ para atingir o solo. Considere $g = 10\\,\\text{m/s}^2$ e determine: (a) a altura do edifício e (b) a velocidade com que a pedra atinge o solo.",
      "gab": "$20\\,\\text{m}$ e $20\\,\\text{m/s}$",
      "res": "$h = \\frac{1}{2}gt^2 = 5\\cdot 4 = 20\\,\\text{m}$; $v = gt = 20\\,\\text{m/s}$.",
      "diagrama": "<svg viewBox=\"0 0 360 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Queda livre no vácuo\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"110\" cy=\"30\" r=\"8\" class=\"d-box\"/><circle cx=\"220\" cy=\"30\" r=\"14\" class=\"d-box\"/><line x1=\"110\" y1=\"40\" x2=\"110\" y2=\"85\" class=\"d-pri\"/><polygon points=\"110,85 105,76 115,76\" fill=\"var(--primary,#0369A1)\"/><line x1=\"220\" y1=\"46\" x2=\"220\" y2=\"85\" class=\"d-pri\"/><polygon points=\"220,85 215,76 225,76\" fill=\"var(--primary,#0369A1)\"/><text x=\"165\" y=\"105\" text-anchor=\"middle\" class=\"d-sub\">No vácuo, 1 kg e 10 kg chegam juntos (g igual)</text></svg>"
    },
    {
      "id": "m5p2",
      "origem": "Exercício 2 (A6EP2)",
      "enunciado": "Uma atração de parque consiste em uma plataforma que despenca do repouso de uma altura de $75\\,\\text{m}$. A $30\\,\\text{m}$ do solo, passa a ser freada com aceleração constante até parar exatamente no solo ($g = 10\\,\\text{m/s}^2$). Determine: (a) a aceleração em queda livre, (b) a velocidade ao acionar o freio e (c) o módulo da aceleração de frenagem.",
      "gab": "$10\\,\\text{m/s}^2$, $30\\,\\text{m/s}$ e $15\\,\\text{m/s}^2$",
      "res": "Queda livre de $45\\,\\text{m}$: $v^2 = 2(10)(45) = 900 \\implies v = 30\\,\\text{m/s}$. Frenagem em $30\\,\\text{m}$: $0 = 900 - 2|a|(30) \\implies |a| = 15\\,\\text{m/s}^2$."
    },
    {
      "id": "m5p3",
      "origem": "Exercício 3 (A6EP3)",
      "enunciado": "Um balão se desloca horizontalmente, a $80\\,\\text{m}$ do solo, com velocidade constante de $6{,}0\\,\\text{m/s}$. Quando passa sobre um jovem parado, um saquinho de areia é abandonado. Desprezando o ar ($g = 10\\,\\text{m/s}^2$), calcule: (a) o tempo até o solo e (b) a distância horizontal até o jovem.",
      "gab": "$4\\,\\text{s}$ e $24\\,\\text{m}$",
      "res": "$t = \\sqrt{2(80)/10} = 4\\,\\text{s}$; $x = 6 \\cdot 4 = 24\\,\\text{m}$."
    },
    {
      "id": "m5p4",
      "origem": "Exercício 4 (A6EP4)",
      "enunciado": "Um atleta salta de um trampolim a $6{,}50\\,\\text{m}$ da água, subindo $0{,}70\\,\\text{m}$ acima dele e descendo verticalmente ($g = 10\\,\\text{m/s}^2$). Determine a velocidade ao atingir a água.",
      "gab": "$12\\,\\text{m/s}$",
      "res": "Queda a partir do ponto mais alto ($h = 7{,}20\\,\\text{m}$): $v = \\sqrt{2(10)(7{,}2)} = \\sqrt{144} = 12\\,\\text{m/s}$."
    },
    {
      "id": "m5p5",
      "origem": "Exercício 5 (A6EP5)",
      "enunciado": "Um avião voa horizontalmente a $500\\,\\text{m}$ de altitude com velocidade de $144\\,\\text{km/h}$ e abandona um saco de areia sobre um alvo no solo ($g = 10\\,\\text{m/s}^2$). A que distância horizontal antes do alvo o saco deve ser solto?",
      "gab": "$400\\,\\text{m}$",
      "res": "$v_0 = 144/3{,}6 = 40\\,\\text{m/s}$; $t = \\sqrt{1000/10} = 10\\,\\text{s}$; $d = 40\\cdot 10 = 400\\,\\text{m}$."
    }
  ],
  "aluno": [
    {
      "id": "m5a1",
      "origem": "Exercício 1 (A6EA1)",
      "enunciado": "Uma esteira horizontal despeja minério em um vagão com velocidade horizontal de $8{,}0\\,\\text{m/s}$, levando $0{,}60\\,\\text{s}$ até o vagão ($g = 10\\,\\text{m/s}^2$). Determine os módulos dos deslocamentos horizontal e vertical e da velocidade final.",
      "gab": "$4{,}8\\,\\text{m}$; $1{,}8\\,\\text{m}$ e $10\\,\\text{m/s}$",
      "res": "$x = 8(0{,}6) = 4{,}8\\,\\text{m}$; $y = 5(0{,}36) = 1{,}8\\,\\text{m}$; $v_y = 6\\,\\text{m/s} \\implies v = \\sqrt{8^2+6^2} = 10\\,\\text{m/s}$."
    },
    {
      "id": "m5a2",
      "origem": "Exercício 2 (A6EA2)",
      "enunciado": "Um projétil é lançado verticalmente para cima com $v_0 = 30\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$). Calcule o tempo de subida, a altura máxima e o tempo total de voo.",
      "gab": "$3\\,\\text{s}$, $45\\,\\text{m}$ e $6\\,\\text{s}$",
      "res": "$t_{\\text{sub}} = 30/10 = 3\\,\\text{s}$; $H = 900/20 = 45\\,\\text{m}$; $t_{\\text{total}} = 6\\,\\text{s}$."
    },
    {
      "id": "m5a3",
      "origem": "Exercício 3 (A6EA3)",
      "enunciado": "Uma esfera rola sobre uma mesa de $1{,}25\\,\\text{m}$ de altura e cai no piso a $2{,}0\\,\\text{m}$ da borda ($g = 10\\,\\text{m/s}^2$). Qual sua velocidade ao deixar a mesa?",
      "gab": "$4{,}0\\,\\text{m/s}$",
      "res": "$t = \\sqrt{2(1{,}25)/10} = 0{,}5\\,\\text{s}$; $v_0 = 2{,}0/0{,}5 = 4{,}0\\,\\text{m/s}$."
    },
    {
      "id": "m5a4",
      "origem": "Exercício 4 (A6EA4)",
      "enunciado": "No experimento da régua, um aluno a segurou após uma queda de $20\\,\\text{cm}$ ($g = 10\\,\\text{m/s}^2$). Qual seu tempo de reação?",
      "gab": "$0{,}20\\,\\text{s}$",
      "res": "$t_r = \\sqrt{2(0{,}20)/10} = \\sqrt{0{,}04} = 0{,}20\\,\\text{s}$."
    },
    {
      "id": "m5a5",
      "origem": "Exercício 5 (A6EA5)",
      "enunciado": "Uma pedra cai de $7{,}2\\,\\text{m}$ sobre uma estrada onde os carros passam a $120\\,\\text{km/h}$ ($33{,}3\\,\\text{m/s}$). A que distância da vertical deve ser abandonada ($g = 10\\,\\text{m/s}^2$)?",
      "gab": "$\\approx 40\\,\\text{m}$",
      "res": "$t = \\sqrt{14{,}4/10} = 1{,}2\\,\\text{s}$; $d = 33{,}33 \\times 1{,}2 = 40\\,\\text{m}$."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m5sp1",
      "tag": "SP1 • Logística Vertical (M5SP1)",
      "titulo": "Lançadeira Mecânica de Precisão (80 m)",
      "bloom": "Análise & Avaliação",
      "texto": "Uma plataforma a $80\\,\\text{m}$ de altura lança isoladores térmicos horizontalmente para uma zona de recepção a $80\\,\\text{m}$ da base ($g = 10\\,\\text{m/s}^2$). Determine a velocidade de saída necessária e o tempo de voo. Se a altura for reduzida pela metade ($40\\,\\text{m}$), será necessário dobrar a velocidade para manter o alcance? Avalie ainda se a velocidade de impacto ultrapassa o limite estrutural de $50\\,\\text{m/s}$.",
      "parecer": "$t = \\sqrt{160/10} = \\mathbf{4\\,\\text{s}}$ e $v_0 = 80/4 = \\mathbf{20\\,\\text{m/s}}$.<br>Com metade da altura ($40\\,\\text{m}$), $t = 2\\sqrt{2}\\,\\text{s}$: basta multiplicar $v_0$ por $\\sqrt{2}$ (não dobrar!).<br>Velocidade de impacto: $v = \\sqrt{20^2 + 40^2} = \\mathbf{44{,}7\\,\\text{m/s}} < 50\\,\\text{m/s}$ (dentro do limite!).",
      "diagrama": "<svg viewBox=\"0 0 380 140\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Lançamento vertical para cima\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"40\" y1=\"115\" x2=\"340\" y2=\"115\" class=\"d-axis\"/><line x1=\"115\" y1=\"115\" x2=\"115\" y2=\"28\" class=\"d-pri\"/><polygon points=\"115,28 110,37 120,37\" fill=\"var(--primary,#0369A1)\"/><circle cx=\"115\" cy=\"24\" r=\"5\" fill=\"var(--amber,#D97706)\"/><text x=\"148\" y=\"28\" class=\"d-sub\">ápice: v = 0, a = −g</text><line x1=\"250\" y1=\"60\" x2=\"250\" y2=\"100\" class=\"d-grn\"/><polygon points=\"250,100 245,91 255,91\" fill=\"var(--green,#15803D)\"/><text x=\"275\" y=\"84\" class=\"d-txt\">g</text><text x=\"190\" y=\"132\" text-anchor=\"middle\" class=\"d-sub\">h_máx = v₀²/(2g)   •   t_sub = v₀/g</text></svg>"
    },
    {
      "id": "m5sp2",
      "tag": "SP2 • TBL Espirro (M5TBL)",
      "titulo": "Balística Simplificada de Gotículas em Ambiente Fechado",
      "bloom": "Modelagem & Saúde Pública",
      "texto": "Durante um espirro, gotículas são expelidas horizontalmente a $h = 1{,}6\\,\\text{m}$ de altura com $v_0 \\approx 5\\,\\text{m/s}$. Desprezando o ar ($g = 10\\,\\text{m/s}^2$), calcule o tempo de queda e o alcance horizontal ideal. Discuta por que aerossóis muito finos permanecem mais tempo suspensos e como barreiras físicas (máscaras) alteram os parâmetros do modelo.",
      "parecer": "$t = \\sqrt{3{,}2/10} \\approx \\mathbf{0{,}57\\,\\text{s}}$ e $A \\approx 5 \\times 0{,}57 = \\mathbf{2{,}8\\,\\text{m}}$.<br>Gotículas microscópicas sofrem alto arrasto viscoso do ar e flutuam por minutos; máscaras reduzem $v_0$ drasticamente na origem, encurtando o alcance para centímetros.",
      "diagrama": "<svg viewBox=\"0 0 380 130\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Lançamento horizontal\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"24\" y=\"42\" width=\"76\" height=\"62\" class=\"d-card\"/><line x1=\"24\" y1=\"104\" x2=\"356\" y2=\"104\" class=\"d-axis\"/><path d=\"M 100 42 Q 210 42 300 104\" class=\"d-pri\"/><line x1=\"100\" y1=\"42\" x2=\"165\" y2=\"42\" class=\"d-grn\"/><polygon points=\"165,42 157,38 157,46\" fill=\"var(--green,#15803D)\"/><text x=\"135\" y=\"34\" text-anchor=\"middle\" class=\"d-sub\">v_x = cte</text><text x=\"62\" y=\"76\" text-anchor=\"middle\" class=\"d-txt\">h</text><text x=\"200\" y=\"122\" text-anchor=\"middle\" class=\"d-sub\">t_queda = √(2h/g)   •   A = v₀·t_queda</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m5b1",
      "nivel": "basico",
      "q": "Em queda livre ($g=10$), qual a velocidade após $3\\,\\text{s}$?",
      "alternativas": [
        "$15\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$",
        "$45\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$"
      ],
      "correta": 1,
      "gab": "$30\\,\\text{m/s}$",
      "res": "$v = gt = 30$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b2",
      "nivel": "basico",
      "q": "Qual a altura percorrida em $2\\,\\text{s}$ de queda livre ($g=10$)?",
      "alternativas": [
        "$40\\,\\text{m}$",
        "$5\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$20\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$20\\,\\text{m}$",
      "res": "$h = 5t^2 = 20$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b3",
      "nivel": "basico",
      "q": "No ápice de um lançamento vertical, quanto vale $v_y$?",
      "alternativas": [
        "Igual a $v_0$",
        "$9{,}8\\,\\text{m/s}$",
        "$0\\,\\text{m/s}$",
        "$-10\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$0\\,\\text{m/s}$",
      "res": "Repouso instantâneo. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b4",
      "nivel": "basico",
      "q": "No ápice, quanto vale a aceleração gravitacional?",
      "alternativas": [
        "$0\\,\\text{m/s}^2$",
        "$9{,}8\\,\\text{m/s}^2$ (ou $10$) p/ baixo",
        "Dobrada",
        "$-10\\,\\text{m/s}^2$ p/ cima"
      ],
      "correta": 1,
      "gab": "$9{,}8\\,\\text{m/s}^2$ (ou $10$) p/ baixo",
      "res": "Nunca se anula. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b5",
      "nivel": "basico",
      "q": "Tempo de subida para $v_0 = 40\\,\\text{m/s}$ ($g=10$):",
      "alternativas": [
        "$2\\,\\text{s}$",
        "$40\\,\\text{s}$",
        "$8\\,\\text{s}$",
        "$4\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$4\\,\\text{s}$",
      "res": "$t = v_0/g$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b6",
      "nivel": "basico",
      "q": "Tempo total de voo se $t_{\\text{sub}} = 2{,}5\\,\\text{s}$:",
      "alternativas": [
        "$2{,}5\\,\\text{s}$",
        "$10{,}0\\,\\text{s}$",
        "$1{,}25\\,\\text{s}$",
        "$5{,}0\\,\\text{s}$"
      ],
      "correta": 3,
      "gab": "$5{,}0\\,\\text{s}$",
      "res": "Simetria: $2\\times t_{\\text{sub}}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b7",
      "nivel": "basico",
      "q": "No lançamento horizontal, a componente $v_x$ é constante?",
      "alternativas": [
        "Sim (MRU)",
        "Não, cai para zero",
        "Não, acelera com $g$",
        "Aumenta linearmente"
      ],
      "correta": 0,
      "gab": "Sim (MRU)",
      "res": "Sem arrasto, $a_x = 0$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b8",
      "nivel": "basico",
      "q": "Dois corpos de $1\\,\\text{kg}$ e $10\\,\\text{kg}$ caem no vácuo juntos. Qual chega primeiro?",
      "alternativas": [
        "Depende da cor",
        "O de $1\\,\\text{kg}$ chega primeiro",
        "Chegam juntos",
        "O de $10\\,\\text{kg}$ cai 10× mais rápido"
      ],
      "correta": 2,
      "gab": "Chegam juntos",
      "res": "Queda livre independe da massa. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b9",
      "nivel": "basico",
      "q": "Qual a altura máxima para $v_0 = 10\\,\\text{m/s}$ ($g=10$)?",
      "alternativas": [
        "$20\\,\\text{m}$",
        "$1\\,\\text{m}$",
        "$5\\,\\text{m}$",
        "$10\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$5\\,\\text{m}$",
      "res": "$H = v_0^2/(2g) = 5$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b10",
      "nivel": "basico",
      "q": "Se $t_{\\text{voo}} = 3\\,\\text{s}$ e $v_0 = 12\\,\\text{m/s}$ horizontal, qual o alcance?",
      "gab": "$36\\,\\text{m}$",
      "res": "$A = 12\\cdot 3$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5b11",
      "nivel": "basico",
      "q": "Tempo de queda de $h = 5\\,\\text{m}$ ($g=10$):",
      "gab": "$1\\,\\text{s}$",
      "res": "$\\sqrt{10/10} = 1$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i1",
      "nivel": "intermediario",
      "q": "Um corpo cai de $125\\,\\text{m}$ ($g=10$). Qual o tempo e a velocidade final?",
      "gab": "$5\\,\\text{s}$ e $50\\,\\text{m/s}$",
      "res": "$t=\\sqrt{25}=5$; $v=50$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i2",
      "nivel": "intermediario",
      "q": "Lançado horizontalmente de $h=45\\,\\text{m}$ com $v_0=20\\,\\text{m/s}$ ($g=10$). Calcule $A$.",
      "gab": "$60\\,\\text{m}$",
      "res": "$t=3\\,\\text{s} \\implies A=60\\,\\text{m}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i3",
      "nivel": "intermediario",
      "q": "Na régua, $d = 32\\,\\text{cm}$ ($g=10$). Qual o tempo de reação?",
      "gab": "$0{,}25\\,\\text{s}$",
      "res": "$t = \\sqrt{0{,}064} \\approx 0{,}253\\,\\text{s}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i4",
      "nivel": "intermediario",
      "q": "Um objeto é lançado para cima a $25\\,\\text{m/s}$ ($g=10$). Qual sua altura em $t=4\\,\\text{s}$?",
      "gab": "$20\\,\\text{m}$",
      "res": "$y = 25(4) - 5(16) = 20\\,\\text{m}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i5",
      "nivel": "intermediario",
      "q": "Velocidade de impacto para lançamento horizontal de $20\\,\\text{m}$ com $v_0 = 15\\,\\text{m/s}$ ($g=10$):",
      "gab": "$25\\,\\text{m/s}$",
      "res": "$v_y=20 \\implies \\sqrt{15^2+20^2}=25$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5i6",
      "nivel": "intermediario",
      "q": "Quanto um corpo em queda livre percorre apenas no 5º segundo ($g=10$)?",
      "gab": "$45\\,\\text{m}$",
      "res": "$125 - 80 = 45\\,\\text{m}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5d1",
      "nivel": "desafiador",
      "q": "Um projétil é lançado para cima do alto de um prédio de $25\\,\\text{m}$ com $v_0 = 20\\,\\text{m/s}$ ($g=10$). Quando toca o solo?",
      "gab": "$5\\,\\text{s}$",
      "res": "$25 + 20t - 5t^2 = 0 \\implies t^2 - 4t - 5 = 0 \\implies t = 5\\,\\text{s}$."
    },
    {
      "id": "m5d2",
      "nivel": "desafiador",
      "q": "Um corpo em queda livre percorre a metade final da altura total no último segundo ($g=10$). Qual é o tempo total de queda?",
      "gab": "$\\approx 3{,}41\\,\\text{s}$",
      "res": "$(t-1)/t = 1/\\sqrt{2} \\implies t = 2 + \\sqrt{2} \\approx 3{,}41\\,\\text{s}$."
    },
    {
      "id": "m5d3",
      "nivel": "desafiador",
      "q": "Em $t=0$ solta-se A de $45\\,\\text{m}$ e lança-se B do solo para cima a $15\\,\\text{m/s}$. Quando se cruzam?",
      "gab": "$3\\,\\text{s}$ (no solo)",
      "res": "$45 - 5t^2 = 15t - 5t^2 \\implies t = 3\\,\\text{s}$. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5d4",
      "nivel": "desafiador",
      "q": "Se $h$ cai para $h/4$ no lançamento horizontal, por quanto deve mudar $v_0$ para manter o mesmo alcance?",
      "gab": "Dobrar ($2v_0$)",
      "res": "$t$ cai pela metade $\\implies v_0$ precisa dobrar. (Adote referencial vertical fixo, lembre que $a_y = -g$ em todo o trajeto e mantenha unidades no SI.)"
    },
    {
      "id": "m5n1",
      "nivel": "basico",
      "q": "Na queda livre ($g=10\\,\\text{m/s}^2$), qual $v$ após $4\\,\\text{s}$?",
      "alternativas": [
        "$10\\,\\text{m/s}$",
        "$80\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$40\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$40\\,\\text{m/s}$",
      "res": "$v = gt = 40\\,\\text{m/s}$."
    },
    {
      "id": "m5n2",
      "nivel": "basico",
      "q": "Qual a distância percorrida em $3\\,\\text{s}$ de queda livre ($g=10$)?",
      "alternativas": [
        "$90\\,\\text{m}$",
        "$30\\,\\text{m}$",
        "$45\\,\\text{m}$",
        "$15\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$45\\,\\text{m}$",
      "res": "$h = \\frac{1}{2}(10)(9) = 45\\,\\text{m}$."
    },
    {
      "id": "m5n3",
      "nivel": "basico",
      "q": "Uma pedra cai de $h = 80\\,\\text{m}$ ($g=10$). Qual o tempo de queda?",
      "alternativas": [
        "$16\\,\\text{s}$",
        "$4\\,\\text{s}$",
        "$2\\,\\text{s}$",
        "$8\\,\\text{s}$"
      ],
      "correta": 1,
      "gab": "$4\\,\\text{s}$",
      "res": "$t = \\sqrt{2(80)/10} = \\sqrt{16} = 4\\,\\text{s}$."
    },
    {
      "id": "m5n4",
      "nivel": "basico",
      "q": "Com que velocidade a pedra acima ($h=80\\,\\text{m}$) atinge o solo?",
      "alternativas": [
        "$40\\,\\text{m/s}$",
        "$16\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$80\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$40\\,\\text{m/s}$",
      "res": "$v = \\sqrt{2(10)(80)} = 40\\,\\text{m/s}$."
    },
    {
      "id": "m5n5",
      "nivel": "basico",
      "q": "Um objeto é lançado para cima a $30\\,\\text{m/s}$ ($g=10$). Qual o tempo de subida?",
      "alternativas": [
        "$6\\,\\text{s}$",
        "$30\\,\\text{s}$",
        "$3\\,\\text{s}$",
        "$1{,}5\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$3\\,\\text{s}$",
      "res": "$t_s = 30/10 = 3\\,\\text{s}$."
    },
    {
      "id": "m5n6",
      "nivel": "basico",
      "q": "Qual o tempo total de voo do lançamento acima?",
      "alternativas": [
        "$6\\,\\text{s}$",
        "$3\\,\\text{s}$",
        "$1{,}5\\,\\text{s}$",
        "$9\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$6\\,\\text{s}$",
      "res": "$t_{\\text{tot}} = 2t_s = 6\\,\\text{s}$."
    },
    {
      "id": "m5n7",
      "nivel": "basico",
      "q": "Qual a altura máxima do lançamento acima ($v_0=30\\,\\text{m/s}$, $g=10$)?",
      "alternativas": [
        "$90\\,\\text{m}$",
        "$15\\,\\text{m}$",
        "$45\\,\\text{m}$",
        "$30\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$45\\,\\text{m}$",
      "res": "$h = 900/20 = 45\\,\\text{m}$."
    },
    {
      "id": "m5n8",
      "nivel": "basico",
      "q": "Ao retornar à altura de lançamento, o módulo da velocidade é:",
      "alternativas": [
        "Metade de $v_0$",
        "O dobro de $v_0$",
        "Zero",
        "Igual a $v_0$"
      ],
      "correta": 3,
      "gab": "Igual a $v_0$",
      "res": "Por simetria sem resistência do ar."
    },
    {
      "id": "m5n9",
      "nivel": "basico",
      "q": "Uma bola é lançada horizontalmente a $10\\,\\text{m/s}$ de $h = 20\\,\\text{m}$ ($g=10$). Qual $t_{\\text{queda}}$?",
      "alternativas": [
        "$4\\,\\text{s}$",
        "$10\\,\\text{s}$",
        "$2\\,\\text{s}$",
        "$1\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$2\\,\\text{s}$",
      "res": "$t = \\sqrt{40/10} = 2\\,\\text{s}$."
    },
    {
      "id": "m5n10",
      "nivel": "basico",
      "q": "Qual o alcance horizontal da bola acima?",
      "alternativas": [
        "$40\\,\\text{m}$",
        "$10\\,\\text{m}$",
        "$20\\,\\text{m}$",
        "$5\\,\\text{m}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{m}$",
      "res": "$A = v_0 t = 10(2) = 20\\,\\text{m}$."
    },
    {
      "id": "m5n11",
      "nivel": "basico",
      "q": "Na queda livre, qual grandeza permanece constante?",
      "alternativas": [
        "Posição $y$",
        "Aceleração $g$",
        "Energia cinética",
        "Velocidade $v$"
      ],
      "correta": 1,
      "gab": "Aceleração $g$",
      "res": "Desprezando o arrasto do ar."
    },
    {
      "id": "m5n12",
      "nivel": "basico",
      "q": "No lançamento horizontal, a trajetória vista do solo é:",
      "alternativas": [
        "Um círculo",
        "Uma reta inclinada",
        "Uma vertical",
        "Uma parábola"
      ],
      "correta": 3,
      "gab": "Uma parábola",
      "res": "Composição de MRU em $x$ com MUV em $y$."
    },
    {
      "id": "m5n13",
      "nivel": "basico",
      "q": "Se uma bola é lançada de $h$ com $v_0$ horizontal dobrada, seu tempo de queda:",
      "alternativas": [
        "Quadruplica",
        "Cai pela metade",
        "Permanece igual",
        "Dobra"
      ],
      "correta": 2,
      "gab": "Permanece igual",
      "res": "$t = \\sqrt{2h/g}$ independe de $v_0$."
    },
    {
      "id": "m5n14",
      "nivel": "intermediario",
      "q": "Uma pedra é lançada para baixo com $v_0 = 5\\,\\text{m/s}$ ($g=10$). Qual $v$ após $2\\,\\text{s}$?",
      "alternativas": [
        "$15\\,\\text{m/s}$",
        "$30\\,\\text{m/s}$",
        "$25\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$25\\,\\text{m/s}$",
      "res": "$v = 5 + 10(2) = 25\\,\\text{m/s}$."
    },
    {
      "id": "m5n15",
      "nivel": "intermediario",
      "q": "Na questão anterior, quanto ela caiu em $2\\,\\text{s}$?",
      "alternativas": [
        "$40\\,\\text{m}$",
        "$30\\,\\text{m}$",
        "$20\\,\\text{m}$",
        "$25\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$30\\,\\text{m}$",
      "res": "$h = 5(2) + 5(4) = 30\\,\\text{m}$."
    },
    {
      "id": "m5n16",
      "nivel": "intermediario",
      "q": "Uma bola lançada horizontalmente de $h=45\\,\\text{m}$ cai a $60\\,\\text{m}$ da base ($g=10$). Qual $v_0$?",
      "alternativas": [
        "$30\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$20\\,\\text{m/s}$",
        "$15\\,\\text{m/s}$"
      ],
      "correta": 2,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$t=\\sqrt{9}=3\\,\\text{s}$; $v_0=60/3=20\\,\\text{m/s}$."
    },
    {
      "id": "m5n17",
      "nivel": "intermediario",
      "q": "Qual o módulo da velocidade total ao tocar o solo na questão anterior ($v_x=20, v_y=30$)?",
      "alternativas": [
        "$30\\,\\text{m/s}$",
        "$50\\,\\text{m/s}$",
        "$25\\,\\text{m/s}$",
        "$36{,}1\\,\\text{m/s}$"
      ],
      "correta": 3,
      "gab": "$36{,}1\\,\\text{m/s}$",
      "res": "$\\sqrt{20^2+30^2} = \\sqrt{1300} \\approx 36{,}1\\,\\text{m/s}$."
    },
    {
      "id": "m5n18",
      "nivel": "intermediario",
      "q": "Um objeto atinge altura máxima de $20\\,\\text{m}$ ($g=10$). Qual foi sua velocidade inicial?",
      "alternativas": [
        "$20\\,\\text{m/s}$",
        "$10\\,\\text{m/s}$",
        "$40\\,\\text{m/s}$",
        "$14{,}1\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$20\\,\\text{m/s}$",
      "res": "$v_0 = \\sqrt{2gh} = \\sqrt{400} = 20\\,\\text{m/s}$."
    },
    {
      "id": "m5n19",
      "nivel": "intermediario",
      "q": "Um avião a $100\\,\\text{m/s}$ solta um pacote a $500\\,\\text{m}$ de altitude ($g=10$). A que distância horizontal ele toca o solo?",
      "alternativas": [
        "$2.000\\,\\text{m}$",
        "$500\\,\\text{m}$",
        "$100\\,\\text{m}$",
        "$1.000\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$1.000\\,\\text{m}$",
      "res": "$t=\\sqrt{100}=10\\,\\text{s}$; $A=100\\times 10=1.000\\,\\text{m}$."
    },
    {
      "id": "m5n20",
      "nivel": "intermediario",
      "q": "Para dobrar a altura máxima de um lançamento vertical, $v_0$ deve ser multiplicada por:",
      "alternativas": [
        "$2$",
        "$4$",
        "$0{,}5$",
        "$\\sqrt{2} \\approx 1{,}41$"
      ],
      "correta": 3,
      "gab": "$\\sqrt{2} \\approx 1{,}41$",
      "res": "$h \\propto v_0^2$."
    },
    {
      "id": "m5n21",
      "nivel": "desafiador",
      "q": "Um foguete sobe do repouso a $a=10\\,\\text{m/s}^2$ por $4\\,\\text{s}$ e desliga o motor ($g=10$). Qual a altura máxima total?",
      "alternativas": [
        "$80\\,\\text{m}$",
        "$240\\,\\text{m}$",
        "$120\\,\\text{m}$",
        "$160\\,\\text{m}$"
      ],
      "correta": 3,
      "gab": "$160\\,\\text{m}$",
      "res": "Motor ligado: $h_1=80\\,\\text{m}$, $v=40\\,\\text{m/s}$. Balística: $h_2=40^2/20=80\\,\\text{m}$. Total $=160\\,\\text{m}$."
    }
  ]
};
})();
