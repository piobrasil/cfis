/* =========================================================================
   CFIS — Módulo M1 • Análise Dimensional ("Momento LEGO")
   Exercícios do Professor, Aluno, SP1/SP2 e Banco (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M1_QUESTOES = {
    professor: [
      { id: 'm1p1', origem: 'Exercício 1 (M1EP1)', enunciado: 'Determine a equação dimensional e a unidade no SI da **força** $F = m\\cdot a$.', gab: '$[F] = M\\,L\\,T^{-2}$ • SI: $\\text{N}$', res: '$[F] = [m][a] = M \\cdot (L\\,T^{-2}) = M\\,L\\,T^{-2} \\equiv \\text{kg}\\cdot\\text{m/s}^2$.' },
      { id: 'm1p2', origem: 'Exercício 2 (M1EP2)', enunciado: 'Verifique se a equação cinemática $s = s_0 + v_0 t + \\frac{1}{2} a t^2$ é dimensionalmente homogênea.', gab: 'Sim, homogênea ($[L]$)', res: '$[s]=[L]$; $[v_0 t]=(L T^{-1})T = L$; $[\\frac{1}{2}at^2]=(L T^{-2})T^2 = L$.' },
      { id: 'm1p3', origem: 'Exercício 3 (M1EP3)', enunciado: 'Na equação $F = k\\cdot x$ (Lei de Hooke), determine a equação dimensional da constante elástica $k$.', gab: '$[k] = M\\,T^{-2}$ • SI: $\\text{N/m}$', res: '$[k] = \\frac{[F]}{[x]} = \\frac{M\\,L\\,T^{-2}}{L} = M\\,T^{-2}$.' },
      { id: 'm1p4', origem: 'Exercício 4 (M1EP4)', enunciado: 'A energia cinética é $E_c = \\frac{1}{2}mv^2$. Determine sua equação dimensional e compare com o trabalho $W = F\\cdot d$.', gab: 'Ambas $[M\\,L^2\\,T^{-2}]$ (Joule)', res: '$[E_c]=M(L T^{-1})^2 = M L^2 T^{-2}$; $[W]=(M L T^{-2})L = M L^2 T^{-2}$.' },
      { id: 'm1p5', origem: 'Exercício 5 (M1EP5)', enunciado: 'Suponha que o período $T$ de um pêndulo simples dependa de $m^a L^b g^c$. Use análise dimensional para encontrar $a, b, c$.', gab: '$a=0,\\; b=1/2,\\; c=-1/2 \\implies T \\propto \\sqrt{L/g}$', res: '$T^1 = M^a L^{b+c} T^{-2c} \\implies a=0,\\; c=-1/2,\\; b=1/2$.' }
    ],

    aluno: [
      { id: 'm1a1', origem: 'Exercício 1 (M1EA1)', enunciado: 'Determine $[P]$ para a pressão $P = F/A$.', gab: '$M\\,L^{-1}\\,T^{-2}$', res: '$[P] = \\frac{M L T^{-2}}{L^2} = M L^{-1} T^{-2}$ (Pascal). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1a2', origem: 'Exercício 2 (M1EA2)', enunciado: 'Determine a dimensão da **potência** $Pot = W/\\Delta t$.', gab: '$M\\,L^2\\,T^{-3}$', res: '$[Pot] = \\frac{M L^2 T^{-2}}{T} = M L^2 T^{-3}$ (Watt). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1a3', origem: 'Exercício 3 (M1EA3)', enunciado: 'A equação $v = a\\,t^2 + b\\,t$ é homogênea. Quais são as dimensões de $a$ e $b$?', gab: '$[a] = L\\,T^{-3}$; $[b] = L\\,T^{-2}$', res: 'Cada termo deve ter $[v] = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1a4', origem: 'Exercício 4 (M1EA4)', enunciado: 'Na gravitação universal $F = G\\frac{m_1 m_2}{r^2}$, determine $[G]$.', gab: '$M^{-1}\\,L^3\\,T^{-2}$', res: '$[G] = \\frac{(M L T^{-2}) L^2}{M^2} = M^{-1} L^3 T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1a5', origem: 'Exercício 5 (M1EA5)', enunciado: 'Qual a dimensão do **momento linear** $p = m\\cdot v$ e do **impulso** $I = F\\cdot \\Delta t$?', gab: 'Ambas $M\\,L\\,T^{-1}$', res: 'São grandezas de mesma dimensão ($\\text{kg}\\cdot\\text{m/s} \\equiv \\text{N}\\cdot\\text{s}$).' }
    ],

    situacoesProblema: [
      {
        id: 'm1sp1',
        tag: 'SP1 • Aerodinâmica (M1SP1)',
        titulo: 'Validação da Força de Arrasto em Veículo de Competição',
        bloom: 'Análise & Modelagem',
        texto: 'Um engenheiro propõe que a força de arrasto do ar sobre um carro depende da densidade do ar ($\\rho$), da área frontal ($A$) e da velocidade ($v$): $F_d = \\frac{1}{2} C_d \\rho^x A^y v^z$. Use análise dimensional para determinar os expoentes $x, y, z$ e a dimensão do coeficiente $C_d$.',
        parecer: '$[F_d] = M L T^{-2}$. Substituindo $[\\rho]=M L^{-3}$, $[A]=L^2$, $[v]=L T^{-1}$:<br>$M L T^{-2} = M^x L^{-3x+2y+z} T^{-z} \\implies x=1,\\; z=2,\\; y=1$.<br>Logo $F_d = \\frac{1}{2} C_d \\rho A v^2$, e $C_d$ é <strong>adimensional</strong>.'
      },
      {
        id: 'm1sp2',
        tag: 'SP2 • Túnel de Vento (M1SP2)',
        titulo: 'Escalonamento de Protótipo (Número de Reynolds)',
        bloom: 'Avaliação & Síntese',
        texto: 'Em ensaios de túnel de vento, a transição entre escoamento laminar e turbulento é controlada pelo número de Reynolds: $Re = \\frac{\\rho v D}{\\mu}$. Sabendo que a viscosidade dinâmica $\\mu$ tem unidade $\\text{Pa}\\cdot\\text{s}$, prove que $Re$ é adimensional e explique por que um modelo $1{:}2$ exige velocidade do ar dobrada para manter o mesmo $Re$.',
        parecer: '$[\\mu] = [\\text{Pa}\\cdot\\text{s}] = (M L^{-1} T^{-2})\\cdot T = M L^{-1} T^{-1}$.<br>No numerador: $[\\rho v D] = (M L^{-3})(L T^{-1})(L) = M L^{-1} T^{-1}$.<br>Razão $= 1$ (<strong>adimensional</strong>). Se $D$ cai pela metade com o mesmo fluido, $v$ deve dobrar para manter $\\rho v D/\\mu$ constante.'
      }
    ],

    banco: [
      // BÁSICO (11)
      { id: 'm1b1', nivel: 'basico', q: 'Qual a equação dimensional da **velocidade**?', gab: '$L\\,T^{-1}$', res: '$[v] = [\\Delta s]/[\\Delta t] = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b2', nivel: 'basico', q: 'Qual a equação dimensional da **aceleração**?', gab: '$L\\,T^{-2}$', res: '$[a] = [\\Delta v]/[\\Delta t] = L T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b3', nivel: 'basico', q: 'Qual a equação dimensional da **área**?', gab: '$L^2$', res: 'Produto de dois comprimentos. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b4', nivel: 'basico', q: 'Qual a equação dimensional do **volume**?', gab: '$L^3$', res: 'Produto de três comprimentos. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b5', nivel: 'basico', q: 'Qual a equação dimensional da **frequência** ($f = 1/T$)?', gab: '$T^{-1}$', res: 'Inverso do período. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b6', nivel: 'basico', q: 'Qual a equação dimensional da **densidade** ($\\rho = m/V$)?', gab: '$M\\,L^{-3}$', res: '$[\\rho] = M / L^3$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b7', nivel: 'basico', q: 'Constantes numéricas como $\\pi$ e $1/2$ possuem qual dimensão?', gab: 'Adimensionais ($1$)', res: 'Não carregam unidades físicas. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b8', nivel: 'basico', q: 'É possível somar $5\\,\\text{m} + 3\\,\\text{s}$?', gab: 'Não', res: 'O princípio da homogeneidade proíbe somar grandezas de dimensões distintas.' },
      { id: 'm1b9', nivel: 'basico', q: 'Qual grandeza corresponde a $M\\,L\\,T^{-2}$?', gab: 'Força ($\\text{N}$)', res: 'Da 2ª Lei de Newton, $F=ma$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b10', nivel: 'basico', q: 'Qual grandeza corresponde a $M\\,L^2\\,T^{-2}$?', gab: 'Energia / Trabalho ($\\text{J}$)', res: '$W = F\\cdot d$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1b11', nivel: 'basico', q: 'Qual unidade SI equivale a $1\\,\\text{kg}\\cdot\\text{m}^2/\\text{s}^3$?', gab: 'Watt ($\\text{W}$)', res: 'Potência $= \\text{J/s}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      // INTERMEDIÁRIO (6)
      { id: 'm1i1', nivel: 'intermediario', q: 'Determine a dimensão da **pressão** $P = F/A$ em $[M, L, T]$.', gab: '$M\\,L^{-1}\\,T^{-2}$', res: '$M L T^{-2} / L^2 = M L^{-1} T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1i2', nivel: 'intermediario', q: 'Se $x = A\\,t^3 + B\\,t$ ($x$ em m, $t$ em s), qual a dimensão de $A$?', gab: '$L\\,T^{-3}$', res: '$[A]T^3 = L \\implies [A] = L T^{-3}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1i3', nivel: 'intermediario', q: 'Na energia potencial elástica $E = \\frac{1}{2}kx^2$, confira $[k]$.', gab: '$M\\,T^{-2}$', res: '$[k] = M L^2 T^{-2} / L^2 = M T^{-2}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1i4', nivel: 'intermediario', q: 'Determine a dimensão da **vazão volumétrica** $Q = V/\\Delta t$.', gab: '$L^3\\,T^{-1}$', res: 'Volume por tempo ($\\text{m}^3/\\text{s}$). (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1i5', nivel: 'intermediario', q: 'Qual a dimensão do **torque** $\\tau = F\\cdot d$?', gab: '$M\\,L^2\\,T^{-2}$', res: 'Mesma dimensão de energia, mas unidade usual $\\text{N}\\cdot\\text{m}$.' },
      { id: 'm1i6', nivel: 'intermediario', q: 'Verifique se $v = \\sqrt{2gh}$ é homogênea.', gab: 'Sim ($L\\,T^{-1}$)', res: '$\\sqrt{(L T^{-2})\\cdot L} = \\sqrt{L^2 T^{-2}} = L T^{-1}$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      // DESAFIADOR (4)
      { id: 'm1d1', nivel: 'desafiador', q: 'A velocidade de uma onda em uma corda é $v = F^a \\mu^b$ ($\\mu$ é massa por comprimento). Ache $a$ e $b$.', gab: '$a = 1/2,\\; b = -1/2 \\implies v=\\sqrt{F/\\mu}$', res: '$L T^{-1} = M^{a+b} L^{a-b} T^{-2a} \\implies a=1/2,\\; b=-1/2$.' },
      { id: 'm1d2', nivel: 'desafiador', q: 'Qual a dimensão da constante de **viscosidade dinâmica** $\\eta$ na lei $F = 6\\pi\\eta r v$?', gab: '$M\\,L^{-1}\\,T^{-1}$', res: '$[\\eta] = \\frac{M L T^{-2}}{L\\cdot L T^{-1}} = M L^{-1} T^{-1}$.' },
      { id: 'm1d3', nivel: 'desafiador', q: 'Na equação de Van der Waals $(P + a/V^2)(V - b) = nRT$, qual a dimensão de $a/V^2$?', gab: 'Mesma da pressão: $M\\,L^{-1}\\,T^{-2}$', res: 'Termos somados têm obrigatoriamente a mesma dimensão. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' },
      { id: 'm1d4', nivel: 'desafiador', q: 'Se a força centrípeta é $F_c = m^x v^y R^z$, determine $(x, y, z)$.', gab: '$(1, 2, -1) \\implies F_c = mv^2/R$', res: '$M L T^{-2} = M^x L^{y+z} T^{-y} \\implies x=1, y=2, z=-1$. (Verifique a homogeneidade comparando expoentes de $[M]$, $[L]$ e $[T]$ em ambos os lados da equação.)' }
    ]
  };
})();
