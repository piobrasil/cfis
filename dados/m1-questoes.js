/* =========================================================================
   CFIS — Módulo M1 • Análise Dimensional ("Momento LEGO")
   Exercícios do Professor, Aluno, SP1/SP2 e Banco (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M1_QUESTOES = {
  "professor": [
    {
      "id": "m1p1",
      "origem": "Exercício 1 (M1EP1)",
      "enunciado": "Determine a equação dimensional e a unidade no SI da **força** $F = m\\cdot a$.",
      "gab": "$[F] = M\\,L\\,T^{-2}$ • SI: $\\text{N}$",
      "res": "$[F] = [m][a] = M \\cdot (L\\,T^{-2}) = M\\,L\\,T^{-2} \\equiv \\text{kg}\\cdot\\text{m/s}^2$.",
      "diagrama": "<svg viewBox=\"0 0 360 105\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Análise dimensional do pêndulo simples\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><circle cx=\"105\" cy=\"24\" r=\"5\" fill=\"var(--text-main,#1e293b)\"/><line x1=\"105\" y1=\"24\" x2=\"145\" y2=\"78\" class=\"d-axis\"/><circle cx=\"145\" cy=\"78\" r=\"11\" class=\"d-box\"/><text x=\"140\" y=\"52\" class=\"d-sub\">ℓ</text><text x=\"260\" y=\"48\" text-anchor=\"middle\" class=\"d-ptxt\">[T] = [ℓᵃ · gᵇ]</text><text x=\"260\" y=\"72\" text-anchor=\"middle\" class=\"d-sub\">T = 2π√(ℓ/g)  (independe de m)</text></svg>"
    },
    {
      "id": "m1p2",
      "origem": "Exercício 2 (M1EP2)",
      "enunciado": "Verifique se a equação cinemática $s = s_0 + v_0 t + \\frac{1}{2} a t^2$ é dimensionalmente homogênea.",
      "gab": "Sim, homogênea ($[L]$)",
      "res": "$[s]=[L]$; $[v_0 t]=(L T^{-1})T = L$; $[\\frac{1}{2}at^2]=(L T^{-2})T^2 = L$."
    },
    {
      "id": "m1p3",
      "origem": "Exercício 3 (M1EP3)",
      "enunciado": "Na equação $F = k\\cdot x$ (Lei de Hooke), determine a equação dimensional da constante elástica $k$.",
      "gab": "$[k] = M\\,T^{-2}$ • SI: $\\text{N/m}$",
      "res": "$[k] = \\frac{[F]}{[x]} = \\frac{M\\,L\\,T^{-2}}{L} = M\\,T^{-2}$."
    },
    {
      "id": "m1p4",
      "origem": "Exercício 4 (M1EP4)",
      "enunciado": "A energia cinética é $E_c = \\frac{1}{2}mv^2$. Determine sua equação dimensional e compare com o trabalho $W = F\\cdot d$.",
      "gab": "Ambas $[M\\,L^2\\,T^{-2}]$ (Joule)",
      "res": "$[E_c]=M(L T^{-1})^2 = M L^2 T^{-2}$; $[W]=(M L T^{-2})L = M L^2 T^{-2}$."
    },
    {
      "id": "m1p5",
      "origem": "Exercício 5 (M1EP5)",
      "enunciado": "Suponha que o período $T$ de um pêndulo simples dependa de $m^a L^b g^c$. Use análise dimensional para encontrar $a, b, c$.",
      "gab": "$a=0,\\; b=1/2,\\; c=-1/2 \\implies T \\propto \\sqrt{L/g}$",
      "res": "$T^1 = M^a L^{b+c} T^{-2c} \\implies a=0,\\; c=-1/2,\\; b=1/2$."
    }
  ],
  "aluno": [
    {
      "id": "m1a1",
      "origem": "Exercício 1 (M1EA1)",
      "enunciado": "Determine $[P]$ para a pressão $P = F/A$.",
      "gab": "$M\\,L^{-1}\\,T^{-2}$",
      "res": "$[P] = \\frac{M L T^{-2}}{L^2} = M L^{-1} T^{-2}$ (Pascal). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1a2",
      "origem": "Exercício 2 (M1EA2)",
      "enunciado": "Determine a dimensão da **potência** $Pot = W/\\Delta t$.",
      "gab": "$M\\,L^2\\,T^{-3}$",
      "res": "$[Pot] = \\frac{M L^2 T^{-2}}{T} = M L^2 T^{-3}$ (Watt). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1a3",
      "origem": "Exercício 3 (M1EA3)",
      "enunciado": "A equação $v = a\\,t^2 + b\\,t$ é homogênea. Quais são as dimensões de $a$ e $b$?",
      "gab": "$[a] = L\\,T^{-3}$; $[b] = L\\,T^{-2}$",
      "res": "Cada termo deve ter $[v] = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1a4",
      "origem": "Exercício 4 (M1EA4)",
      "enunciado": "Na gravitação universal $F = G\\frac{m_1 m_2}{r^2}$, determine $[G]$.",
      "gab": "$M^{-1}\\,L^3\\,T^{-2}$",
      "res": "$[G] = \\frac{(M L T^{-2}) L^2}{M^2} = M^{-1} L^3 T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1a5",
      "origem": "Exercício 5 (M1EA5)",
      "enunciado": "Qual a dimensão do **momento linear** $p = m\\cdot v$ e do **impulso** $I = F\\cdot \\Delta t$?",
      "gab": "Ambas $M\\,L\\,T^{-1}$",
      "res": "São grandezas de mesma dimensão ($\\text{kg}\\cdot\\text{m/s} \\equiv \\text{N}\\cdot\\text{s}$)."
    }
  ],
  "situacoesProblema": [
    {
      "id": "m1sp1",
      "tag": "SP1 • Aerodinâmica (M1SP1)",
      "titulo": "Validação da Força de Arrasto em Veículo de Competição",
      "bloom": "Análise & Modelagem",
      "texto": "Um engenheiro propõe que a força de arrasto do ar sobre um carro depende da densidade do ar ($\\rho$), da área frontal ($A$) e da velocidade ($v$): $F_d = \\frac{1}{2} C_d \\rho^x A^y v^z$. Use análise dimensional para determinar os expoentes $x, y, z$ e a dimensão do coeficiente $C_d$.",
      "parecer": "$[F_d] = M L T^{-2}$. Substituindo $[\\rho]=M L^{-3}$, $[A]=L^2$, $[v]=L T^{-1}$:<br>$M L T^{-2} = M^x L^{-3x+2y+z} T^{-z} \\implies x=1,\\; z=2,\\; y=1$.<br>Logo $F_d = \\frac{1}{2} C_d \\rho A v^2$, e $C_d$ é <strong>adimensional</strong>.",
      "diagrama": "<svg viewBox=\"0 0 400 115\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Blocos dimensionais M, L e T\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"28\" y=\"32\" width=\"84\" height=\"44\" rx=\"8\" class=\"d-box\"/><text x=\"70\" y=\"58\" text-anchor=\"middle\" class=\"d-ptxt\">M (kg)</text><rect x=\"158\" y=\"32\" width=\"84\" height=\"44\" rx=\"8\" class=\"d-card\"/><text x=\"200\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">L (m)</text><rect x=\"288\" y=\"32\" width=\"84\" height=\"44\" rx=\"8\" class=\"d-card\"/><text x=\"330\" y=\"58\" text-anchor=\"middle\" class=\"d-txt\">T (s)</text><text x=\"200\" y=\"100\" text-anchor=\"middle\" class=\"d-sub\">[F] = M·L·T⁻²   •   [E] = M·L²·T⁻²   •   [P] = M·L²·T⁻³</text></svg>"
    },
    {
      "id": "m1sp2",
      "tag": "SP2 • Túnel de Vento (M1SP2)",
      "titulo": "Escalonamento de Protótipo (Número de Reynolds)",
      "bloom": "Avaliação & Síntese",
      "texto": "Em ensaios de túnel de vento, a transição entre escoamento laminar e turbulento é controlada pelo número de Reynolds: $Re = \\frac{\\rho v D}{\\mu}$. Sabendo que a viscosidade dinâmica $\\mu$ tem unidade $\\text{Pa}\\cdot\\text{s}$, prove que $Re$ é adimensional e explique por que um modelo $1{:}2$ exige velocidade do ar dobrada para manter o mesmo $Re$.",
      "parecer": "$[\\mu] = [\\text{Pa}\\cdot\\text{s}] = (M L^{-1} T^{-2})\\cdot T = M L^{-1} T^{-1}$.<br>No numerador: $[\\rho v D] = (M L^{-3})(L T^{-1})(L) = M L^{-1} T^{-1}$.<br>Razão $= 1$ (<strong>adimensional</strong>). Se $D$ cai pela metade com o mesmo fluido, $v$ deve dobrar para manter $\\rho v D/\\mu$ constante.",
      "diagrama": "<svg viewBox=\"0 0 380 110\" class=\"ex-svg-diag\" role=\"img\" aria-label=\"Princípio da homogeneidade dimensional\" style=\"width:100%;max-width:440px;height:auto;display:block;margin:0.45rem auto;\"><style>.d-line{stroke:var(--text-sec,#475569);stroke-width:1.8;fill:none;}.d-axis{stroke:var(--text-main,#1e293b);stroke-width:2;fill:none;}.d-pri{stroke:var(--primary,#0369A1);stroke-width:2.5;fill:none;}.d-amb{stroke:var(--amber,#D97706);stroke-width:2.2;fill:none;}.d-grn{stroke:var(--green,#15803D);stroke-width:2.2;fill:none;}.d-box{fill:var(--primary-soft,#E0F2FE);stroke:var(--primary,#0369A1);stroke-width:2;}.d-card{fill:var(--bg-page,#F8FAFC);stroke:var(--border-strong,#CBD5E1);stroke-width:1.6;}.d-txt{fill:var(--text-main,#1e293b);font:700 11.5px system-ui,-apple-system,sans-serif;}.d-sub{fill:var(--text-sec,#475569);font:600 10px system-ui,-apple-system,sans-serif;}.d-ptxt{fill:var(--primary,#0369A1);font:800 11.5px ui-monospace,monospace;}</style><rect x=\"25\" y=\"28\" width=\"90\" height=\"42\" rx=\"6\" class=\"d-box\"/><text x=\"70\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">[A]</text><text x=\"132\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">=</text><rect x=\"150\" y=\"28\" width=\"90\" height=\"42\" rx=\"6\" class=\"d-box\"/><text x=\"195\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">[B]</text><text x=\"257\" y=\"54\" text-anchor=\"middle\" class=\"d-txt\">+</text><rect x=\"275\" y=\"28\" width=\"90\" height=\"42\" rx=\"6\" class=\"d-box\"/><text x=\"320\" y=\"54\" text-anchor=\"middle\" class=\"d-ptxt\">[C]</text><text x=\"195\" y=\"94\" text-anchor=\"middle\" class=\"d-sub\">Só se somam ou igualam termos com a mesma dimensão!</text></svg>"
    }
  ],
  "banco": [
    {
      "id": "m1b1",
      "nivel": "basico",
      "q": "Qual a equação dimensional da **velocidade**?",
      "alternativas": [
        "$L^2\\,T^{-1}$",
        "$M\\,L\\,T^{-1}$",
        "$L\\,T^{-2}$",
        "$L\\,T^{-1}$"
      ],
      "correta": 3,
      "gab": "$L\\,T^{-1}$",
      "res": "$[v] = [\\Delta s]/[\\Delta t] = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b2",
      "nivel": "basico",
      "q": "Qual a equação dimensional da **aceleração**?",
      "alternativas": [
        "$L\\,T^{-1}$",
        "$L^2\\,T^{-2}$",
        "$M\\,L\\,T^{-2}$",
        "$L\\,T^{-2}$"
      ],
      "correta": 3,
      "gab": "$L\\,T^{-2}$",
      "res": "$[a] = [\\Delta v]/[\\Delta t] = L T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b3",
      "nivel": "basico",
      "q": "Qual a equação dimensional da **área**?",
      "alternativas": [
        "$L^{-2}$",
        "$L^2$",
        "$L^3$",
        "$L$"
      ],
      "correta": 1,
      "gab": "$L^2$",
      "res": "Produto de dois comprimentos. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b4",
      "nivel": "basico",
      "q": "Qual a equação dimensional do **volume**?",
      "alternativas": [
        "$L^2$",
        "$M\\,L^3$",
        "$L^3$",
        "$L^4$"
      ],
      "correta": 2,
      "gab": "$L^3$",
      "res": "Produto de três comprimentos. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b5",
      "nivel": "basico",
      "q": "Qual a equação dimensional da **frequência** ($f = 1/T$)?",
      "alternativas": [
        "$T^{-1}$",
        "$T^{-2}$",
        "$L\\,T^{-1}$",
        "$T$"
      ],
      "correta": 0,
      "gab": "$T^{-1}$",
      "res": "Inverso do período. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b6",
      "nivel": "basico",
      "q": "Qual a equação dimensional da **densidade** ($\\rho = m/V$)?",
      "alternativas": [
        "$M\\,L^{-3}$",
        "$M\\,L^3$",
        "$M\\,L^{-2}$",
        "$M^{-1}\\,L^3$"
      ],
      "correta": 0,
      "gab": "$M\\,L^{-3}$",
      "res": "$[\\rho] = M / L^3$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b7",
      "nivel": "basico",
      "q": "Constantes numéricas como $\\pi$ e $1/2$ possuem qual dimensão?",
      "alternativas": [
        "$M$",
        "Adimensionais ($1$)",
        "$L$",
        "$T$"
      ],
      "correta": 1,
      "gab": "Adimensionais ($1$)",
      "res": "Não carregam unidades físicas. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b8",
      "nivel": "basico",
      "q": "É possível somar $5\\,\\text{m} + 3\\,\\text{s}$?",
      "alternativas": [
        "Sim, dá $8\\,\\text{m/s}$",
        "Sim, dá $8\\,\\text{m}\\cdot\\text{s}$",
        "Depende da escala",
        "Não"
      ],
      "correta": 3,
      "gab": "Não",
      "res": "O princípio da homogeneidade proíbe somar grandezas de dimensões distintas."
    },
    {
      "id": "m1b9",
      "nivel": "basico",
      "q": "Qual grandeza corresponde a $M\\,L\\,T^{-2}$?",
      "alternativas": [
        "Potência ($\\text{W}$)",
        "Força ($\\text{N}$)",
        "Pressão ($\\text{Pa}$)",
        "Energia ($\\text{J}$)"
      ],
      "correta": 1,
      "gab": "Força ($\\text{N}$)",
      "res": "Da 2ª Lei de Newton, $F=ma$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b10",
      "nivel": "basico",
      "q": "Qual grandeza corresponde a $M\\,L^2\\,T^{-2}$?",
      "gab": "Energia / Trabalho ($\\text{J}$)",
      "res": "$W = F\\cdot d$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1b11",
      "nivel": "basico",
      "q": "Qual unidade SI equivale a $1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$?",
      "gab": "Watt ($\\text{W}$)",
      "res": "Potência $= \\text{J/s}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1i1",
      "nivel": "intermediario",
      "q": "Determine a dimensão da **pressão** $P = F/A$ em $[M, L, T]$.",
      "gab": "$M\\,L^{-1}\\,T^{-2}$",
      "res": "$M L T^{-2} / L^2 = M L^{-1} T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1i2",
      "nivel": "intermediario",
      "q": "Se $x = A\\,t^3 + B\\,t$ ($x$ em m, $t$ em s), qual a dimensão de $A$?",
      "gab": "$L\\,T^{-3}$",
      "res": "$[A]T^3 = L \\implies [A] = L T^{-3}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1i3",
      "nivel": "intermediario",
      "q": "Na energia potencial elástica $E = \\frac{1}{2}kx^2$, confira $[k]$.",
      "gab": "$M\\,T^{-2}$",
      "res": "$[k] = M L^2 T^{-2} / L^2 = M T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1i4",
      "nivel": "intermediario",
      "q": "Determine a dimensão da **vazão volumétrica** $Q = V/\\Delta t$.",
      "gab": "$L^3\\,T^{-1}$",
      "res": "Volume por tempo ($\\text{m}^3/\\text{s}$). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1i5",
      "nivel": "intermediario",
      "q": "Qual a dimensão do **torque** $\\tau = F\\cdot d$?",
      "gab": "$M\\,L^2\\,T^{-2}$",
      "res": "Mesma dimensão de energia, mas unidade usual $\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m1i6",
      "nivel": "intermediario",
      "q": "Verifique se $v = \\sqrt{2gh}$ é homogênea.",
      "gab": "Sim ($L\\,T^{-1}$)",
      "res": "$\\sqrt{(L T^{-2})\\cdot L} = \\sqrt{L^2 T^{-2}} = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1d1",
      "nivel": "desafiador",
      "q": "A velocidade de uma onda em uma corda é $v = F^a \\mu^b$ ($\\mu$ é massa por comprimento). Ache $a$ e $b$.",
      "gab": "$a = 1/2,\\; b = -1/2 \\implies v=\\sqrt{F/\\mu}$",
      "res": "$L T^{-1} = M^{a+b} L^{a-b} T^{-2a} \\implies a=1/2,\\; b=-1/2$."
    },
    {
      "id": "m1d2",
      "nivel": "desafiador",
      "q": "Qual a dimensão da constante de **viscosidade dinâmica** $\\eta$ na lei $F = 6\\pi\\eta r v$?",
      "gab": "$M\\,L^{-1}\\,T^{-1}$",
      "res": "$[\\eta] = \\frac{M L T^{-2}}{L\\cdot L T^{-1}} = M L^{-1} T^{-1}$."
    },
    {
      "id": "m1d3",
      "nivel": "desafiador",
      "q": "Na equação de Van der Waals $(P + a/V^2)(V - b) = nRT$, qual a dimensão de $a/V^2$?",
      "gab": "Mesma da pressão: $M\\,L^{-1}\\,T^{-2}$",
      "res": "Termos somados têm obrigatoriamente a mesma dimensão. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1d4",
      "nivel": "desafiador",
      "q": "Se a força centrípeta é $F_c = m^x v^y R^z$, determine $(x, y, z)$.",
      "gab": "$(1, 2, -1) \\implies F_c = mv^2/R$",
      "res": "$M L T^{-2} = M^x L^{y+z} T^{-y} \\implies x=1, y=2, z=-1$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)"
    },
    {
      "id": "m1n1",
      "nivel": "basico",
      "q": "Qual a dimensão da **pressão** ($P = F/A$)?",
      "alternativas": [
        "$M\\,L^2\\,T^{-2}$",
        "$M\\,L\\,T^{-2}$",
        "$M\\,L^{-2}\\,T^{-2}$",
        "$M\\,L^{-1}\\,T^{-2}$"
      ],
      "correta": 3,
      "gab": "$M\\,L^{-1}\\,T^{-2}$",
      "res": "$(MLT^{-2})/L^2 = ML^{-1}T^{-2}$."
    },
    {
      "id": "m1n2",
      "nivel": "basico",
      "q": "Qual a dimensão da **potência** ($P = E/t$)?",
      "alternativas": [
        "$M\\,L^2\\,T^{-2}$",
        "$M\\,L^2\\,T^{-1}$",
        "$M\\,L\\,T^{-3}$",
        "$M\\,L^2\\,T^{-3}$"
      ],
      "correta": 3,
      "gab": "$M\\,L^2\\,T^{-3}$",
      "res": "$(ML^2T^{-2})/T = ML^2T^{-3}$."
    },
    {
      "id": "m1n3",
      "nivel": "basico",
      "q": "Qual a dimensão do **momento linear** ($p = mv$)?",
      "alternativas": [
        "$M\\,L\\,T^{-1}$",
        "$L\\,T^{-1}$",
        "$M\\,L\\,T^{-2}$",
        "$M\\,L^2\\,T^{-1}$"
      ],
      "correta": 0,
      "gab": "$M\\,L\\,T^{-1}$",
      "res": "$M\\cdot(LT^{-1})$."
    },
    {
      "id": "m1n4",
      "nivel": "basico",
      "q": "Qual grandeza tem dimensão $M\\,L^2\\,T^{-2}$?",
      "alternativas": [
        "Pressão",
        "Força",
        "Potência",
        "Energia / Trabalho / Torque"
      ],
      "correta": 3,
      "gab": "Energia / Trabalho / Torque",
      "res": "Unidade $\\text{J}$ ou $\\text{N}\\cdot\\text{m}$."
    },
    {
      "id": "m1n5",
      "nivel": "basico",
      "q": "Qual a dimensão de $\\theta$ (ângulo em radianos)?",
      "alternativas": [
        "$T$",
        "Adimensional ($1$)",
        "$L^{-1}$",
        "$L$"
      ],
      "correta": 1,
      "gab": "Adimensional ($1$)",
      "res": "Razão entre arco ($L$) e raio ($L$)."
    },
    {
      "id": "m1n6",
      "nivel": "basico",
      "q": "Qual a dimensão da **velocidade angular** $\\omega$?",
      "alternativas": [
        "$L\\,T^{-1}$",
        "$L\\,T^{-2}$",
        "$T$",
        "$T^{-1}$"
      ],
      "correta": 3,
      "gab": "$T^{-1}$",
      "res": "$\\omega = \\theta/t$."
    },
    {
      "id": "m1n7",
      "nivel": "basico",
      "q": "Qual a dimensão do **impulso** ($J = F\\cdot\\Delta t$)?",
      "alternativas": [
        "$M\\,T^{-1}$",
        "$M\\,L\\,T^{-2}$",
        "$M\\,L^2\\,T^{-2}$",
        "$M\\,L\\,T^{-1}$"
      ],
      "correta": 3,
      "gab": "$M\\,L\\,T^{-1}$",
      "res": "Mesma dimensão do momento linear."
    },
    {
      "id": "m1n8",
      "nivel": "basico",
      "q": "Na equação $s = s_0 + v_0 t + \\frac{1}{2}at^2$, qual a dimensão de cada termo?",
      "alternativas": [
        "Cada termo difere",
        "$L\\,T^{-1}$",
        "$L$",
        "$L\\,T^{-2}$"
      ],
      "correta": 2,
      "gab": "$L$",
      "res": "Princípio da homogeneidade dimensional."
    },
    {
      "id": "m1n9",
      "nivel": "basico",
      "q": "Qual a dimensão da constante elástica $k$ ($F = kx$)?",
      "alternativas": [
        "$M\\,L^{-1}\\,T^{-2}$",
        "$M\\,T^{-1}$",
        "$M\\,T^{-2}$",
        "$M\\,L\\,T^{-2}$"
      ],
      "correta": 2,
      "gab": "$M\\,T^{-2}$",
      "res": "$[k]=[F]/[x]=MLT^{-2}/L=MT^{-2}$."
    },
    {
      "id": "m1n10",
      "nivel": "basico",
      "q": "Qual a dimensão do **período** $T$?",
      "alternativas": [
        "$T^{-1}$",
        "$L$",
        "$1$",
        "$T$"
      ],
      "correta": 3,
      "gab": "$T$",
      "res": "Tempo de um ciclo completo."
    },
    {
      "id": "m1n11",
      "nivel": "basico",
      "q": "O argumento de $\\sin(x)$ ou $e^x$ deve ser sempre:",
      "alternativas": [
        "Em segundos",
        "Adimensional",
        "Em metros",
        "Em Newtons"
      ],
      "correta": 1,
      "gab": "Adimensional",
      "res": "Funções transcendentes exigem argumento adimensional."
    },
    {
      "id": "m1n12",
      "nivel": "basico",
      "q": "Qual a dimensão de $\\text{kg}\\cdot\\text{m}^2$ (momento de inércia)?",
      "alternativas": [
        "$M\\,L^2\\,T^{-2}$",
        "$M\\,L$",
        "$M\\,L^2$",
        "$M\\,L^{-2}$"
      ],
      "correta": 2,
      "gab": "$M\\,L^2$",
      "res": "Massa vezes distância ao quadrado."
    },
    {
      "id": "m1n13",
      "nivel": "basico",
      "q": "Qual a dimensão da **vazão volumétrica** ($Q = V/t$)?",
      "alternativas": [
        "$L^2\\,T^{-1}$",
        "$L^3\\,T^{-1}$",
        "$L\\,T^{-1}$",
        "$M\\,T^{-1}$"
      ],
      "correta": 1,
      "gab": "$L^3\\,T^{-1}$",
      "res": "Volume por tempo."
    },
    {
      "id": "m1n14",
      "nivel": "intermediario",
      "q": "Em $v = A + Bt + Ct^2$, qual a dimensão de $C$?",
      "alternativas": [
        "$L\\,T^{-1}$",
        "$L\\,T^{-2}$",
        "$L\\,T^{-3}$",
        "$L\\,T^{-4}$"
      ],
      "correta": 2,
      "gab": "$L\\,T^{-3}$",
      "res": "$[C]T^2 = LT^{-1} \\implies [C]=LT^{-3}$."
    },
    {
      "id": "m1n15",
      "nivel": "intermediario",
      "q": "Em $F(x) = \\alpha x^2$, qual a dimensão de $\\alpha$?",
      "alternativas": [
        "$M\\,T^{-2}$",
        "$M\\,L\\,T^{-2}$",
        "$M\\,L^{-2}\\,T^{-2}$",
        "$M\\,L^{-1}\\,T^{-2}$"
      ],
      "correta": 3,
      "gab": "$M\\,L^{-1}\\,T^{-2}$",
      "res": "$[\\alpha]=MLT^{-2}/L^2$."
    },
    {
      "id": "m1n16",
      "nivel": "intermediario",
      "q": "Em $x(t) = A\\sin(\\omega t)$, qual a dimensão de $\\omega$?",
      "alternativas": [
        "$L\\,T^{-1}$",
        "$T$",
        "$T^{-1}$",
        "$1$"
      ],
      "correta": 2,
      "gab": "$T^{-1}$",
      "res": "$[\\omega t]=1 \\implies [\\omega]=T^{-1}$."
    },
    {
      "id": "m1n17",
      "nivel": "intermediario",
      "q": "Qual a dimensão de $G$ na Lei da Gravitação ($F = Gm_1m_2/r^2$)?",
      "alternativas": [
        "$M^{-1}\\,L^2\\,T^{-2}$",
        "$L^3\\,T^{-2}$",
        "$M^{-1}\\,L^3\\,T^{-2}$",
        "$M\\,L^3\\,T^{-2}$"
      ],
      "correta": 2,
      "gab": "$M^{-1}\\,L^3\\,T^{-2}$",
      "res": "$[G]=[F]L^2/M^2$."
    },
    {
      "id": "m1n18",
      "nivel": "intermediario",
      "q": "Qual combinação de $\\rho$, $v$ e $D$ é adimensional (base do número de Reynolds)?",
      "alternativas": [
        "$\\rho D / v$",
        "$\\rho v D / \\mu$",
        "$\\rho v^2 D$",
        "$v^2 / D$"
      ],
      "correta": 1,
      "gab": "$\\rho v D / \\mu$",
      "res": "Viscosidade dinâmica $\\mu$ tem dimensão $ML^{-1}T^{-1}$."
    },
    {
      "id": "m1n19",
      "nivel": "intermediario",
      "q": "Em $P = \\rho g h$, verifique a dimensão de $\\rho g h$.",
      "alternativas": [
        "$M\\,L^2\\,T^{-2}$",
        "$L^2\\,T^{-2}$",
        "$M\\,L\\,T^{-2}$",
        "$M\\,L^{-1}\\,T^{-2}$ (pressão)"
      ],
      "correta": 3,
      "gab": "$M\\,L^{-1}\\,T^{-2}$ (pressão)",
      "res": "$(ML^{-3})(LT^{-2})L = ML^{-1}T^{-2}$."
    },
    {
      "id": "m1n20",
      "nivel": "intermediario",
      "q": "A velocidade de uma onda numa corda depende de tração $T$ e densidade linear $\\mu$ ($M/L$). Qual fórmula é coerente?",
      "alternativas": [
        "$v \\propto T\\mu$",
        "$v \\propto T/\\mu$",
        "$v \\propto \\sqrt{\\mu/T}$",
        "$v \\propto \\sqrt{T/\\mu}$"
      ],
      "correta": 3,
      "gab": "$v \\propto \\sqrt{T/\\mu}$",
      "res": "$\\sqrt{(MLT^{-2})/(ML^{-1})} = \\sqrt{L^2T^{-2}} = LT^{-1}$."
    },
    {
      "id": "m1n21",
      "nivel": "desafiador",
      "q": "A força de arrasto hidrodinâmico é $F_d = k\\,\\rho^a\\,A^b\\,v^c$. Os expoentes $(a, b, c)$ são:",
      "alternativas": [
        "$(1,\\,1,\\,1)$",
        "$(1,\\,2,\\,1)$",
        "$(2,\\,1,\\,1)$",
        "$(1,\\,1,\\,2)$"
      ],
      "correta": 3,
      "gab": "$(1,\\,1,\\,2)$",
      "res": "$MLT^{-2} = (ML^{-3})^a (L^2)^b (LT^{-1})^c \\implies a=1, c=2, b=1$."
    }
  ]
};
})();
