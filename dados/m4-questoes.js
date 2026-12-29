/* =========================================================================
   CFIS — Módulo M4 • Derivadas na Cinemática & Otimização
   Exercícios do Professor, Aluno, SP1/SP2 e Banco (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
  "professor": [
    {
      "id": "m4p1",
      "origem": "Exercício 1 (M4EP1)",
      "enunciado": "Dada $s(t) = 2t^3 - 6t^2 + 10$ (SI), determine as funções $v(t)$ e $a(t)$ e seus valores em $t = 2\\,\\text{s}$.",
      "gab": "$v(t)=6t^2-12t$, $a(t)=12t-12$; em $t=2$: $v=0$, $a=12\\,\\text{m/s}^2$",
      "res": "Derivando termo a termo pela regra da potência: $\\frac{d}{dt}(t^n)=n t^{n-1}$.",
      "diagrama": "<svg viewBox=\"0 0 360 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Taxa instantânea vs média\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><path d=\"M 35 84 Q 145 12 310 56\" class=\"d-pri\"/><line x1=\"70\" y1=\"64.66\" x2=\"260\" y2=\"45.12\" stroke=\"var(--amber,#D97706)\" stroke-dasharray=\"5 3\" stroke-width=\"2\"/><circle cx=\"70\" cy=\"64.66\" r=\"4\" fill=\"var(--amber,#D97706)\"/><circle cx=\"260\" cy=\"45.12\" r=\"4\" fill=\"var(--amber,#D97706)\"/><text x=\"180\" y=\"92\" text-anchor=\"middle\" class=\"d-sub\">Secante = v_média   •   Tangente = v_instantânea</text></svg>"
    },
    {
      "id": "m4p2",
      "origem": "Exercício 2 (M4EP2)",
      "enunciado": "Um móvel obedece a $x(t) = 4t^2 - 16t + 20$ (SI). Use derivada para determinar o instante e a posição em que inverte o sentido.",
      "gab": "$t = 2\\,\\text{s}$; $x = 4\\,\\text{m}$",
      "res": "$v(t) = 8t - 16 = 0 \\implies t = 2\\,\\text{s} \\implies x(2) = 16 - 32 + 20 = 4\\,\\text{m}$."
    },
    {
      "id": "m4p3",
      "origem": "Exercício 3 (M4EP3)",
      "enunciado": "Mostre que derivando $s(t)=s_0+v_0t+\\frac{1}{2}at^2$ obtêm-se $v(t)$ e a aceleração constante $a$.",
      "gab": "$v(t)=v_0+at$; $a(t)=a$",
      "res": "$\\frac{ds}{dt}=v_0+at$ e $\\frac{dv}{dt}=a$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4p4",
      "origem": "Exercício 4 (M4EP4)",
      "enunciado": "Um corpo tem posição $s(t) = 10 - 3t + 5t^2$ (SI). Calcule $v(4\\,\\text{s})$ e $a(\\sqrt{17{,}3}\\,\\text{s})$.",
      "gab": "$37\\,\\text{m/s}$ e $10\\,\\text{m/s}^2$",
      "res": "$v(t)=-3+10t \\implies v(4)=37\\,\\text{m/s}$. Como $a(t)=10$ é constante, vale $10\\,\\text{m/s}^2$ em qualquer instante."
    },
    {
      "id": "m4p5",
      "origem": "Exercício 5 (M4EP5)",
      "enunciado": "Para $s(t) = t^3 - 9t^2 + 24t$ (SI), determine os instantes de repouso instantâneo ($v=0$).",
      "gab": "$t=2\\,\\text{s}$ e $t=4\\,\\text{s}$",
      "res": "$v(t)=3t^2-18t+24 = 3(t-2)(t-4) = 0$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    }
  ],
  "aluno": [
    {
      "id": "m4a1",
      "origem": "Exercício 1 (M4EA1)",
      "enunciado": "Derive $s(t) = 5t^4 - 2t + 7$ para encontrar $v(t)$.",
      "gab": "$v(t) = 20t^3 - 2$",
      "res": "Derivada de constante é zero. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4a2",
      "origem": "Exercício 2 (M4EA2)",
      "enunciado": "Se $v(t) = 3t^2 - 12t + 9$, calcule $a(1)$ e $a(3)$.",
      "gab": "$a(1)=-6\\,\\text{m/s}^2$; $a(3)=+6\\,\\text{m/s}^2$",
      "res": "$a(t) = 6t - 12$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4a3",
      "origem": "Exercício 3 (M4EA3)",
      "enunciado": "Determine a velocidade média entre $t=1$ e $t=3$ para $s(t)=t^2$ e compare com a instantânea em $t=2$.",
      "gab": "Ambas valem $4\\,\\text{m/s}$",
      "res": "$v_m=(9-1)/2=4$; $v(t)=2t \\implies v(2)=4$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4a4",
      "origem": "Exercício 4 (M4EA4)",
      "enunciado": "Para $x(t)=12t-t^3$ ($t\\ge 0$), qual é a posição máxima atingida?",
      "gab": "$x_{\\max}=16\\,\\text{m}$ (em $t=2\\,\\text{s}$)",
      "res": "$v=12-3t^2=0 \\implies t=2\\,\\text{s} \\implies x(2)=24-8=16\\,\\text{m}$."
    },
    {
      "id": "m4a5",
      "origem": "Exercício 5 (M4EA5)",
      "enunciado": "A aceleração de uma partícula é zero em qual instante se $s(t)=t^3-6t^2+5t$?",
      "gab": "$t=2\\,\\text{s}$",
      "res": "$a(t)=6t-12=0 \\implies t=2\\,\\text{s}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    }
  ],
  "situacoesProblema": [
    {
      "id": "m4sp1",
      "tag": "SP1 • Drone Autônomo (M4SP1)",
      "titulo": "Perfil Suave de Pouso com Jerk Controlado",
      "bloom": "Modelagem & Análise",
      "texto": "Um drone agrícola segue a trajetória vertical $y(t) = 24 - 12t + 2t^2 - \\frac{1}{6}t^3$ ($t$ em s, $y$ em m). Determine $v(t)$ e $a(t)$, encontre o instante em que o drone inverte o sentido ou para momentaneamente e discuta por que a aceleração variável melhora o conforto mecânico da carga.",
      "parecer": "$v(t) = -12 + 4t - 0{,}5t^2$ e $a(t) = 4 - t$.<br>Como $a(t)$ varia suavemente até zero em $t=4\\,\\text{s}$, evitam-se trancos bruscos (alta variação de força) sobre os sensores e a estrutura do drone.",
      "diagrama": "<svg viewBox=\"0 0 400 120\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Reta tangente e derivada ds/dt\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><line x1=\"42\" y1=\"96\" x2=\"365\" y2=\"96\" class=\"d-axis\"/><line x1=\"42\" y1=\"96\" x2=\"42\" y2=\"16\" class=\"d-axis\"/><path d=\"M 42 88 Q 160 14 295 88\" class=\"d-pri\"/><line x1=\"109\" y1=\"51\" x2=\"219\" y2=\"51\" class=\"d-amb\"/><circle cx=\"164.25\" cy=\"51\" r=\"4.5\" fill=\"var(--amber,#D97706)\"/><text x=\"164.25\" y=\"38\" text-anchor=\"middle\" class=\"d-sub\">máx: v = ds/dt = 0</text><text x=\"200\" y=\"114\" text-anchor=\"middle\" class=\"d-sub\">a(t) = dv/dt = d²s/dt² &lt; 0 no máximo</text></svg>"
    },
    {
      "id": "m4sp2",
      "tag": "SP2 • Frota Elétrica (M4SP2)",
      "titulo": "Velocidade de Consumo Mínimo Energético",
      "bloom": "Otimização & Sustentabilidade",
      "texto": "O consumo específico (em $\\text{Wh/km}$) de um utilitário elétrico foi modelado por $C(v) = \\frac{1600}{v} + 0{,}002\\,v^2$ ($v$ em $\\text{km/h}$). Use derivada para determinar a velocidade ótima $v^*$ que minimiza o consumo por quilômetro e compare com o gasto a $120\\,\\text{km/h}$.",
      "parecer": "$C'(v) = -\\frac{1600}{v^2} + 0{,}004v = 0 \\implies v^3 = 400.000 \\implies v^* \\approx \\mathbf{73{,}7\\,\\text{km/h}}$ ($C \\approx 32{,}6\\,\\text{Wh/km}$).<br>A $120\\,\\text{km/h}$, $C \\approx 42{,}1\\,\\text{Wh/km}$ (+29% de consumo!). Reduzir a velocidade de cruzeiro gera ganho direto de <strong>eficiência energética</strong>.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Hierarquia s -> v -> a\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"22\" y=\"32\" width=\"84\" height=\"40\" rx=\"8\" class=\"d-box\"/><text x=\"64\" y=\"57\" text-anchor=\"middle\" class=\"d-ptxt\">s(t)</text><rect x=\"148\" y=\"32\" width=\"84\" height=\"40\" rx=\"8\" class=\"d-card\"/><text x=\"190\" y=\"57\" text-anchor=\"middle\" class=\"d-txt\">v(t)</text><rect x=\"274\" y=\"32\" width=\"84\" height=\"40\" rx=\"8\" class=\"d-card\"/><text x=\"316\" y=\"57\" text-anchor=\"middle\" class=\"d-txt\">a(t)</text><line x1=\"106\" y1=\"52\" x2=\"146\" y2=\"52\" class=\"d-pri\"/><polygon points=\"146,52 138,47 138,57\" fill=\"var(--primary,#0369A1)\"/><text x=\"126\" y=\"42\" text-anchor=\"middle\" class=\"d-sub\">d/dt</text><line x1=\"232\" y1=\"52\" x2=\"272\" y2=\"52\" class=\"d-pri\"/><polygon points=\"272,52 264,47 264,57\" fill=\"var(--primary,#0369A1)\"/><text x=\"252\" y=\"42\" text-anchor=\"middle\" class=\"d-sub\">d/dt</text><text x=\"190\" y=\"96\" text-anchor=\"middle\" class=\"d-sub\">Regra da potência: d/dt(ctⁿ) = c·n·tⁿ⁻¹</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m4b1",
      "nivel": "basico",
      "q": "Derive $f(t) = 7t$ em relação a $t$.",
      "alternativas": [
        "$7t$",
        "$7$",
        "$0$",
        "$3{,}5t^2$"
      ],
      "correta": 1,
      "gab": "$7$",
      "res": "A derivada de $ct$ é $c$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b2",
      "nivel": "basico",
      "q": "Derive $s(t) = 42$ (constante).",
      "alternativas": [
        "$0$",
        "$1$",
        "$42t$",
        "$42$"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "Um corpo parado tem velocidade nula. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b3",
      "nivel": "basico",
      "q": "Derive $s(t) = t^2$.",
      "alternativas": [
        "$2t$",
        "$t^3/3$",
        "$2$",
        "$t$"
      ],
      "correta": 0,
      "gab": "$2t$",
      "res": "Regra da potência: $2t^{2-1}=2t$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b4",
      "nivel": "basico",
      "q": "Derive $s(t) = t^3$.",
      "alternativas": [
        "$3t$",
        "$6t$",
        "$3t^2$",
        "$t^2$"
      ],
      "correta": 2,
      "gab": "$3t^2$",
      "res": "Regra da potência. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b5",
      "nivel": "basico",
      "q": "Se $v(t)=10-4t$, qual é $a(t)$?",
      "alternativas": [
        "$10\\,\\text{m/s}^2$",
        "$-4t\\,\\text{m/s}^2$",
        "$+4\\,\\text{m/s}^2$",
        "$-4\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$-4\\,\\text{m/s}^2$",
      "res": "$a=dv/dt=-4$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b6",
      "nivel": "basico",
      "q": "Se $s(t)=3t^2+5t$, qual é $v(2)$?",
      "alternativas": [
        "$17\\,\\text{m/s}$",
        "$11\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$22\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$17\\,\\text{m/s}$",
      "res": "$v(t)=6t+5 \\implies v(2)=17$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b7",
      "nivel": "basico",
      "q": "Qual é o significado geométrico da derivada $ds/dt$?",
      "alternativas": [
        "Aceleração angular",
        "Valor médio de $s$",
        "Área sob a curva $s(t)$",
        "Inclinação da reta tangente a $s(t)$"
      ],
      "correta": 3,
      "gab": "Inclinação da reta tangente a $s(t)$",
      "res": "Limite da secante quando $\\Delta t \\to 0$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b8",
      "nivel": "basico",
      "q": "A derivada segunda $\\frac{d^2s}{dt^2}$ representa qual grandeza?",
      "alternativas": [
        "Deslocamento $\\Delta s$",
        "Joule ($\\text{J}$)",
        "Aceleração $a(t)$",
        "Velocidade $v(t)$"
      ],
      "correta": 2,
      "gab": "Aceleração $a(t)$",
      "res": "$a = dv/dt = d^2s/dt^2$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b9",
      "nivel": "basico",
      "q": "Derive $s(t) = 5t^2 - 8t + 3$.",
      "gab": "$v(t) = 10t - 8$",
      "res": "Derivando termo a termo. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b10",
      "nivel": "basico",
      "q": "Nos pontos de máximo ou mínimo de $s(t)$, quanto vale $v(t)$?",
      "alternativas": [
        "$0$",
        "$\\infty$",
        "Máxima",
        "$9{,}8\\,\\text{m/s}^2$"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "A reta tangente é horizontal. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4b11",
      "nivel": "basico",
      "q": "Se $s(t) = 2t^3$, qual é $a(t)$?",
      "gab": "$12t$",
      "res": "$v=6t^2 \\implies a=12t$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i1",
      "nivel": "intermediario",
      "q": "Em $s(t) = t^2 - 6t + 8$, qual o instante de velocidade nula?",
      "gab": "$t=3\\,\\text{s}$",
      "res": "$2t-6=0 \\implies t=3\\,\\text{s}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i2",
      "nivel": "intermediario",
      "q": "Para $s(t) = 4t^3 - 3t^2$, calcule $a(2)$.",
      "gab": "$42\\,\\text{m/s}^2$",
      "res": "$v=12t^2-6t$, $a=24t-6 \\implies a(2)=42$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i3",
      "nivel": "intermediario",
      "q": "Qual o ponto de mínimo de $f(x) = x^2 - 10x + 29$?",
      "gab": "$x=5$, $f(5)=4$",
      "res": "$f'(x)=2x-10=0 \\implies x=5$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i4",
      "nivel": "intermediario",
      "q": "Se $v(t)=t^3-6t$, em que instante $a(t)=0$ ($t>0$)?",
      "gab": "$t=\\sqrt{2}\\,\\text{s}$",
      "res": "$a=3t^2-6=0 \\implies t^2=2$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i5",
      "nivel": "intermediario",
      "q": "Para $s(t)=20t-5t^2$, calcule a altura máxima atingida.",
      "gab": "$20\\,\\text{m}$ (em $t=2\\,\\text{s}$)",
      "res": "$v=20-10t=0 \\implies t=2\\implies s(2)=20$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4i6",
      "nivel": "intermediario",
      "q": "A velocidade média entre $t=0$ e $t=2$ para $s=t^3$ é igual a $v(t)$ em qual instante $t$?",
      "gab": "$t = 2/\\sqrt{3} \\approx 1{,}15\\,\\text{s}$",
      "res": "$v_m = 8/2 = 4 = 3t^2 \\implies t=2/\\sqrt{3}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4d1",
      "nivel": "desafiador",
      "q": "Para $C(v) = 2000/v + 0{,}01v^2$, ache a velocidade ótima que minimiza $C(v)$.",
      "gab": "$v^* \\approx 46{,}4\\,\\text{km/h}$",
      "res": "$-2000/v^2 + 0{,}02v=0 \\implies v^3=100.000 \\implies v^* \\approx 46{,}4$."
    },
    {
      "id": "m4d2",
      "nivel": "desafiador",
      "q": "Dada $s(t)=t^3-12t^2+36t$, identifique os instantes de repouso e classifique em máximo ou mínimo local.",
      "gab": "$t=2$ (máx, $s=32$) e $t=6$ (mín, $s=0$)",
      "res": "$v=3(t-2)(t-6)=0$. Como $a(t)=6t-24$: $a(2)<0$ (máx), $a(6)>0$ (mín)."
    },
    {
      "id": "m4d3",
      "nivel": "desafiador",
      "q": "Qual o retângulo de maior área possível cercado com $80\\,\\text{m}$ de arame?",
      "gab": "Quadrado $20\\times 20\\,\\text{m}$ ($400\\,\\text{m}^2$)",
      "res": "$A(x)=x(40-x) \\implies A'=40-2x=0 \\implies x=20$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4d4",
      "nivel": "desafiador",
      "q": "Calcule o jerk $j(t) = da/dt$ para $s(t)=2t^4 - 5t^3 + t^2$.",
      "gab": "$j(t) = 48t - 30$",
      "res": "$v=8t^3-15t^2+2t$; $a=24t^2-30t+2$; $j=48t-30$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)"
    },
    {
      "id": "m4n1",
      "nivel": "basico",
      "q": "Derive $s(t) = 4t^3 - 2t + 5$.",
      "alternativas": [
        "$12t^2 - 2t$",
        "$12t^2 - 2$",
        "$12t^3 - 2$",
        "$4t^2 - 2$"
      ],
      "correta": 1,
      "gab": "$12t^2 - 2$",
      "res": "Regra da potência."
    },
    {
      "id": "m4n2",
      "nivel": "basico",
      "q": "Se $v(t) = 6t^2 + 3$, qual é $a(t)$?",
      "alternativas": [
        "$6t$",
        "$12t$",
        "$12t + 3$",
        "$2t^3 + 3t$"
      ],
      "correta": 1,
      "gab": "$12t$",
      "res": "$a = dv/dt = 12t$."
    },
    {
      "id": "m4n3",
      "nivel": "basico",
      "q": "Qual a derivada de $f(t) = 100$?",
      "alternativas": [
        "$100t$",
        "$0$",
        "$1$",
        "$100$"
      ],
      "correta": 1,
      "gab": "$0$",
      "res": "Derivada de constante é zero."
    },
    {
      "id": "m4n4",
      "nivel": "basico",
      "q": "Se $s(t) = t^3 - 3t$, qual $v(2)$?",
      "alternativas": [
        "$9\\,\\text{m/s}$",
        "$6\\,\\text{m/s}$",
        "$12\\,\\text{m/s}$",
        "$3\\,\\text{m/s}$"
      ],
      "correta": 0,
      "gab": "$9\\,\\text{m/s}$",
      "res": "$v=3t^2-3 \\implies v(2)=12-3=9$."
    },
    {
      "id": "m4n5",
      "nivel": "basico",
      "q": "Na mesma função $s(t) = t^3 - 3t$, qual $a(2)$?",
      "alternativas": [
        "$9\\,\\text{m/s}^2$",
        "$0$",
        "$6\\,\\text{m/s}^2$",
        "$12\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$12\\,\\text{m/s}^2$",
      "res": "$a=6t \\implies a(2)=12$."
    },
    {
      "id": "m4n6",
      "nivel": "basico",
      "q": "A derivada de $\\sin(t)$ é:",
      "alternativas": [
        "$\\cos(t)$",
        "$-\\cos(t)$",
        "$-\\sin(t)$",
        "$1$"
      ],
      "correta": 0,
      "gab": "$\\cos(t)$",
      "res": "Derivada trigonométrica básica."
    },
    {
      "id": "m4n7",
      "nivel": "basico",
      "q": "A derivada de $\\cos(t)$ é:",
      "alternativas": [
        "$0$",
        "$\\sin(t)$",
        "$-\\cos(t)$",
        "$-\\sin(t)$"
      ],
      "correta": 3,
      "gab": "$-\\sin(t)$",
      "res": "Derivada trigonométrica básica."
    },
    {
      "id": "m4n8",
      "nivel": "basico",
      "q": "Em um ponto de **mínimo local** de $s(t)$, temos:",
      "alternativas": [
        "$v = 0$ e $a > 0$",
        "$v > 0$ e $a = 0$",
        "$v < 0$ e $a < 0$",
        "$v = 0$ e $a < 0$"
      ],
      "correta": 0,
      "gab": "$v = 0$ e $a > 0$",
      "res": "Teste da segunda derivada."
    },
    {
      "id": "m4n9",
      "nivel": "basico",
      "q": "Qual o significado físico de $ds/dt$?",
      "alternativas": [
        "Aceleração",
        "Deslocamento",
        "Velocidade média",
        "Velocidade instantânea"
      ],
      "correta": 3,
      "gab": "Velocidade instantânea",
      "res": "Taxa de variação da posição no instante."
    },
    {
      "id": "m4n10",
      "nivel": "basico",
      "q": "Qual a derivada de $f(t) = e^{2t}$?",
      "alternativas": [
        "$e^{2t}$",
        "$2te^{2t}$",
        "$\\frac{1}{2}e^{2t}$",
        "$2e^{2t}$"
      ],
      "correta": 3,
      "gab": "$2e^{2t}$",
      "res": "Regra da cadeia."
    },
    {
      "id": "m4n11",
      "nivel": "basico",
      "q": "Derive $f(x) = 3x^{-1}$.",
      "alternativas": [
        "$-3$",
        "$-3x^{-2}$",
        "$3\\ln x$",
        "$3x^{-2}$"
      ],
      "correta": 1,
      "gab": "$-3x^{-2}$",
      "res": "$3(-1)x^{-2} = -3x^{-2}$."
    },
    {
      "id": "m4n12",
      "nivel": "basico",
      "q": "Se $v(t) = 8 - 2t$, em que instante o corpo para?",
      "alternativas": [
        "$t = 16\\,\\text{s}$",
        "$t = 8\\,\\text{s}$",
        "$t = 4\\,\\text{s}$",
        "$t = 2\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$t = 4\\,\\text{s}$",
      "res": "$8-2t=0 \\implies t=4\\,\\text{s}$."
    },
    {
      "id": "m4n13",
      "nivel": "basico",
      "q": "Se $s(t) = 5t$, qual é a aceleração $a(t)$?",
      "alternativas": [
        "$0$",
        "$5t$",
        "$5$",
        "$1$"
      ],
      "correta": 0,
      "gab": "$0$",
      "res": "MRU tem aceleração nula."
    },
    {
      "id": "m4n14",
      "nivel": "intermediario",
      "q": "Para $s(t) = -t^2 + 8t + 2$, qual o valor **máximo** da posição $s$?",
      "alternativas": [
        "$10\\,\\text{m}$",
        "$18\\,\\text{m}$",
        "$4\\,\\text{m}$",
        "$16\\,\\text{m}$"
      ],
      "correta": 1,
      "gab": "$18\\,\\text{m}$",
      "res": "$v=-2t+8=0 \\implies t=4$; $s(4)=-16+32+2=18$."
    },
    {
      "id": "m4n15",
      "nivel": "intermediario",
      "q": "Em $s(t) = t^3 - 6t^2 + 9t$, em quais instantes $v(t) = 0$?",
      "alternativas": [
        "Apenas $t = 2$",
        "$t = 1\\,\\text{s}$ e $t = 3\\,\\text{s}$",
        "$t = 0$ e $t = 3$",
        "$t = 2$ e $t = 4$"
      ],
      "correta": 1,
      "gab": "$t = 1\\,\\text{s}$ e $t = 3\\,\\text{s}$",
      "res": "$3t^2-12t+9 = 3(t-1)(t-3)=0$."
    },
    {
      "id": "m4n16",
      "nivel": "intermediario",
      "q": "Um ponto de inflexão em $s(t) = t^3 - 6t^2 + 9t$ ocorre em:",
      "alternativas": [
        "$t = 2\\,\\text{s}$",
        "$t = 3\\,\\text{s}$",
        "$t = 0\\,\\text{s}$",
        "$t = 1\\,\\text{s}$"
      ],
      "correta": 0,
      "gab": "$t = 2\\,\\text{s}$",
      "res": "$a(t) = 6t - 12 = 0 \\implies t = 2\\,\\text{s}$."
    },
    {
      "id": "m4n17",
      "nivel": "intermediario",
      "q": "Derive $f(t) = (2t + 1)^3$ pela regra da cadeia.",
      "alternativas": [
        "$6(2t+1)^3$",
        "$3(2t+1)^2$",
        "$6(2t+1)^2$",
        "$2(2t+1)^2$"
      ],
      "correta": 2,
      "gab": "$6(2t+1)^2$",
      "res": "$3(2t+1)^2 \\cdot 2 = 6(2t+1)^2$."
    },
    {
      "id": "m4n18",
      "nivel": "intermediario",
      "q": "Qual o custo mínimo de $C(x) = x^2 - 10x + 40$?",
      "alternativas": [
        "$5$",
        "$25$",
        "$40$",
        "$15$"
      ],
      "correta": 3,
      "gab": "$15$",
      "res": "$C'=2x-10=0 \\implies x=5$; $C(5)=25-50+40=15$."
    },
    {
      "id": "m4n19",
      "nivel": "intermediario",
      "q": "Se $v(t) = 5\\sin(2t)$, qual é o módulo máximo da aceleração?",
      "alternativas": [
        "$20\\,\\text{m/s}^2$",
        "$2{,}5\\,\\text{m/s}^2$",
        "$5\\,\\text{m/s}^2$",
        "$10\\,\\text{m/s}^2$"
      ],
      "correta": 3,
      "gab": "$10\\,\\text{m/s}^2$",
      "res": "$a(t) = 10\\cos(2t)$."
    },
    {
      "id": "m4n20",
      "nivel": "intermediario",
      "q": "A área máxima de um retângulo de perímetro fixo $40\\,\\text{m}$ é:",
      "alternativas": [
        "$100\\,\\text{m}^2$",
        "$64\\,\\text{m}^2$",
        "$80\\,\\text{m}^2$",
        "$160\\,\\text{m}^2$"
      ],
      "correta": 0,
      "gab": "$100\\,\\text{m}^2$",
      "res": "Quadrado $10\\times 10 = 100\\,\\text{m}^2$."
    },
    {
      "id": "m4n21",
      "nivel": "desafiador",
      "q": "Um projétil tem $y(t) = -5t^2 + 30t + 20$. Qual a altura máxima e o instante em que ocorre?",
      "alternativas": [
        "$50\\,\\text{m}$ em $t=2\\,\\text{s}$",
        "$45\\,\\text{m}$ em $t=3\\,\\text{s}$",
        "$65\\,\\text{m}$ em $t=3\\,\\text{s}$",
        "$65\\,\\text{m}$ em $t=6\\,\\text{s}$"
      ],
      "correta": 2,
      "gab": "$65\\,\\text{m}$ em $t=3\\,\\text{s}$",
      "res": "$v=-10t+30=0 \\implies t=3\\,\\text{s}$; $y(3)=-45+90+20=65\\,\\text{m}$."
    }
  ]
};
})();
