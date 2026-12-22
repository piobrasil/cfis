/* =========================================================================
   CFIS — Módulo M3 • Questões Preservadas das Aulas 4 e 5 (MUV e Gráficos),
   Situações-Problema (SP1–SP4) e Banco de Questões (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SVG_REB =
    '<svg width="290" height="150" viewBox="0 0 290 150" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="40" y1="126" x2="270" y2="126" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="40" y1="16" x2="40" y2="126" stroke="#334155" stroke-width="1.8"/>' +
      '<polyline points="40,126 105,66 250,66" fill="none" stroke="#00526B" stroke-width="2.8"/>' +
      '<line x1="40" y1="126" x2="250" y2="36" stroke="#D97706" stroke-width="2.8"/>' +
      '<text x="34" y="70" text-anchor="end" font-size="10" font-family="monospace">8</text>' +
      '<text x="34" y="40" text-anchor="end" font-size="10" font-family="monospace">12</text>' +
      '<text x="145" y="140" text-anchor="middle" font-size="10" font-family="monospace">15 s</text>' +
      '<text x="250" y="140" text-anchor="middle" font-size="10" font-family="monospace">30 s</text>' +
      '<text x="256" y="69" font-size="10" font-weight="800" fill="#00526B">H</text>' +
      '<text x="256" y="39" font-size="10" font-weight="800" fill="#B45309">A</text>' +
    '</svg>';

  window.M3_QUESTOES = {
    professor: [
      { id: 'm3p1', origem: 'Exercício 1 (A4EP1)', enunciado: 'Um automóvel, partindo do repouso, atinge a velocidade de $108\\,\\text{km/h}$ em $5\\,\\text{s}$. Qual a aceleração média desse automóvel?', gab: '$a_m = 6\\,\\text{m/s}^2$', res: '$108\\,\\text{km/h} = 30\\,\\text{m/s} \\implies a_m = 30/5 = 6\\,\\text{m/s}^2$.' },
      { id: 'm3p2', origem: 'Exercício 2 (A4EP5)', enunciado: 'Um móvel descreve um MUV segundo $s = 9 + 30t - 3t^2$ (SI). Determine: **(a)** $s_0$, $v_0$ e $a$; **(b)** $v(t)$; **(c)** o instante em que muda de sentido.', gab: '(a) $9\\,\\text{m}$, $30\\,\\text{m/s}$, $-6\\,\\text{m/s}^2$; (b) $v=30-6t$; (c) $t=5\\,\\text{s}$', res: 'Comparando com $s_0+v_0t+\\frac{1}{2}at^2$, temos $a=-6\\,\\text{m/s}^2$. Inversão em $v=0 \\implies t=5\\,\\text{s}$.' },
      { id: 'm3p3', origem: 'Exercício 3 (A4EP9)', enunciado: 'Um automóvel a $72\\,\\text{km/h}$ é freado de tal forma que $6{,}0\\,\\text{s}$ após o início da frenagem sua velocidade é $8{,}0\\,\\text{m/s}$. Determine o tempo até parar e a distância percorrida.', gab: '$10\\,\\text{s}$ e $100\\,\\text{m}$', res: '$a = (8-20)/6 = -2\\,\\text{m/s}^2$. Para parar: $0=20-2t \\implies t=10\\,\\text{s}$. Por Torricelli: $0=400-4\\Delta s \\implies \\Delta s=100\\,\\text{m}$.' },
      { id: 'm3p4', origem: 'Exercício 4 (A4EP10)', enunciado: 'Ao entrar em um túnel de $200\\,\\text{m}$, um carro está a $25\\,\\text{m/s}$ e desacelera uniformemente, saindo a $5\\,\\text{m/s}$. Calcule $|a|$.', gab: '$1{,}5\\,\\text{m/s}^2$', res: '$5^2 = 25^2 + 2a(200) \\implies 25 - 625 = 400a \\implies a = -1{,}5\\,\\text{m/s}^2$.' },
      { id: 'm3p5', origem: 'Exercício 5 (A5EP1)', enunciado: 'Dois móveis $A$ e $H$ partem simultaneamente do mesmo ponto com velocidades representadas no gráfico $v\\times t$ (A sobe linearmente até $12\\,\\text{m/s}$ em $30\\,\\text{s}$; H atinge $8\\,\\text{m/s}$ em $15\\,\\text{s}$ e mantém constante até $30\\,\\text{s}$). Qual a diferença entre as distâncias percorridas em $30\\,\\text{s}$?', diagrama: SVG_REB, gab: '$0\\,\\text{m}$ (ambos percorrem $180\\,\\text{m}$)', res: 'Área $A = \\frac{30\\times 12}{2} = 180\\,\\text{m}$. Área $H = \\frac{(15+30)\\times 8}{2} = 180\\,\\text{m}$.' },
      { id: 'm3p6', origem: 'Exercício 6 (A5EP6)', enunciado: 'Um atleta corre $100\\,\\text{m}$ rasos em $10\\,\\text{s}$. Acelera linearmente nos primeiros $5\\,\\text{s}$ até $v_f$ e mantém $v_f$ nos últimos $5\\,\\text{s}$. Determine $v_m$ e $v_f$.', gab: '$v_m = 10\\,\\text{m/s}$; $v_f \\approx 13{,}3\\,\\text{m/s}$', res: 'Área do trapézio $= \\frac{(5+10)v_f}{2} = 100 \\implies v_f = 200/15 \\approx 13{,}3\\,\\text{m/s}$.' }
    ],

    aluno: [
      { id: 'm3a1', origem: 'Exercício 1 (A4EA2)', enunciado: 'Partindo do repouso, um avião atinge $360\\,\\text{km/h}$ em $25\\,\\text{s}$. Qual sua aceleração escalar média?', gab: 'R.: $4\\,\\text{m/s}^2$', res: '$360\\,\\text{km/h} = 100\\,\\text{m/s} \\implies a = 100/25 = 4\\,\\text{m/s}^2$.' },
      { id: 'm3a2', origem: 'Exercício 2 (A4EA5)', enunciado: 'Um carro obedece a $v = 20 - 5t$ (SI). Determine $v_0$, $a$, $v(3\\,\\text{s})$ e classifique em acelerado ou retardado.', gab: '$20\\,\\text{m/s}$; $-5\\,\\text{m/s}^2$; $5\\,\\text{m/s}$; retardado', res: 'Como $v(3)>0$ e $a<0$ (sinais opostos), o movimento é retardado.' },
      { id: 'm3a3', origem: 'Exercício 3 (A4EA8)', enunciado: 'Dada $s = 13 - 2t + 2t^2$ (SI), determine $s_0, v_0, a$, a função $v(t)$, e $s(5), v(5)$.', gab: '$13\\,\\text{m}, -2\\,\\text{m/s}, 4\\,\\text{m/s}^2$; $v=-2+4t$; $s=53\\,\\text{m}, v=18\\,\\text{m/s}$', res: 'Substitua $t=5$ nas duas funções horárias.' },
      { id: 'm3a4', origem: 'Exercício 4 (A4EA12)', enunciado: 'Um carro a $36\\,\\text{km/h}$ freia com desaceleração de $4\\,\\text{m/s}^2$. Determine o tempo e a distância até parar.', gab: 'R.: $2{,}5\\,\\text{s}$; $12{,}5\\,\\text{m}$', res: '$v_0 = 10\\,\\text{m/s} \\implies t = 10/4 = 2{,}5\\,\\text{s}$ e $\\Delta s = 100/8 = 12{,}5\\,\\text{m}$.' },
      { id: 'm3a5', origem: 'Exercício 5 (A4EA14)', enunciado: 'Um jogador em repouso vê uma bola passar a $5\\,\\text{m/s}$ constantes e corre atrás com $a = 1{,}0\\,\\text{m/s}^2$. Em quanto tempo e distância a alcança?', gab: 'R.: $10\\,\\text{s}$; $50\\,\\text{m}$', res: '$5t = 0{,}5t^2 \\implies t = 10\\,\\text{s} \\implies s = 50\\,\\text{m}$.' },
      { id: 'm3a6', origem: 'Exercício 6 (A4EA15)', enunciado: 'Determine a posição em que o móvel $x = 2t^2 - 12t + 30$ (SI) muda de sentido.', gab: 'R.: $12\\,\\text{m}$', res: '$v = 4t - 12 = 0 \\implies t = 3\\,\\text{s} \\implies x(3) = 18 - 36 + 30 = 12\\,\\text{m}$.' },
      { id: 'm3a7', origem: 'Exercício 7 (A4EA17)', enunciado: 'Um carro a $30\\,\\text{m/s}$ vê um radar (limite $60\\,\\text{km/h}$) a $50\\,\\text{m}$ e freia com $-5\\,\\text{m/s}^2$. Ele é multado? Com qual velocidade passa?', gab: 'Sim! Passa a $20\\,\\text{m/s} = 72\\,\\text{km/h}$', res: '$v^2 = 30^2 - 2(5)(50) = 400 \\implies v = 20\\,\\text{m/s} = 72\\,\\text{km/h} &gt; 60\\,\\text{km/h}$.' },
      { id: 'm3a8', origem: 'Exercício 8 (A5EA8)', enunciado: 'Em um gráfico $v\\times t$ reto passando por $(0, 20)$ e $(20, 0)$, sabendo $x(0) = -10\\,\\text{m}$, escreva $x(t)$.', gab: '$x(t) = -10 + 20t - 0{,}5t^2$', res: '$v_0=20\\,\\text{m/s}$ e $a = -20/20 = -1\\,\\text{m/s}^2 \\implies \\frac{1}{2}a = -0{,}5$.' }
    ],

    situacoesProblema: [
      {
        id: 'm3sp1', tag: 'SP1 • P&D Veículo Elétrico (A4SP1)', titulo: 'Validação de Aceleração e Frenagem Regenerativa', bloom: 'Avaliação & Projeto',
        texto: 'Um protótipo elétrico precisa partir do repouso e atingir $108\\,\\text{km/h}$ em $5\\,\\text{s}$. Em teste de emergência, trafega a $30\\,\\text{m/s}$ quando detecta um obstáculo a $50\\,\\text{m}$, freando com desaceleração constante de $5\\,\\text{m/s}^2$. Determine $a_m$ e $\\Delta s$ da aceleração inicial, verifique se há colisão no teste e calcule a desaceleração mínima para parar $5\\,\\text{m}$ antes do obstáculo.',
        parecer: '<strong>Aceleração:</strong> $v=30\\,\\text{m/s} \\implies a_m = 6\\,\\text{m/s}^2$; $\\Delta s = \\frac{1}{2}(6)(25) = 75\\,\\text{m}$.<br><strong>Colisão:</strong> $v^2 = 900 - 2(5)(50) = 400 \\implies$ atinge o obstáculo a $20\\,\\text{m/s}$ ($72\\,\\text{km/h}$). <strong>Há colisão!</strong><br><strong>Redimensionamento (parar em $45\\,\\text{m}$):</strong> $0 = 900 - 2|a|(45) \\implies |a|_{\\min} = 10\\,\\text{m/s}^2$.'
      },
      {
        id: 'm3sp2', tag: 'SP2 • Radar Inteligente IoT (A4SP2)', titulo: 'Zona de Incerteza em Semáforos', bloom: 'Análise & Decisão',
        texto: 'Sensores detectaram $s = 10 - 3t + 5t^2$ (SI). Extraia $s_0, v_0, a$, classifique o instante inicial, calcule $v(4)$ e $s(4)$. Em seguida, para uma frenagem completa de $20\\,\\text{m/s}$ com desaceleração igual em módulo à aceleração obtida, determine tempo e distância de parada.',
        parecer: '$s_0=10\\,\\text{m}$, $v_0=-3\\,\\text{m/s}$, $a=+10\\,\\text{m/s}^2$ (sinais opostos $\\implies$ <strong>retardado</strong> em $t=0$).<br>Em $t=4\\,\\text{s}$: $v(4) = -3 + 40 = 37\\,\\text{m/s}$ e $s(4) = 10 - 12 + 80 = 78\\,\\text{m}$.<br>Frenagem de $20\\,\\text{m/s}$ com $-10\\,\\text{m/s}^2$: $t = 2\\,\\text{s}$ e $d = 20\\,\\text{m}$.'
      },
      {
        id: 'm3sp3', tag: 'SP3 • Telemetria Rebocadores (A5SP1)', titulo: 'Comparativo de Modelos A e H em Terminal Autônomo', bloom: 'Análise Gráfica',
        texto: 'Partindo do repouso em $t=0$, o Modelo A acelera até $10\\,\\text{m/s}$ em $5\\,\\text{s}$ e mantém velocidade constante até $30\\,\\text{s}$. O Modelo H acelera linearmente de $0$ a $12\\,\\text{m/s}$ em $30\\,\\text{s}$. Compare as distâncias percorridas via área sob $v\\times t$ e avalie o risco em corredores curtos.',
        parecer: '<strong>Modelo A:</strong> área $= \\frac{(25+30)\\cdot 10}{2} = 275\\,\\text{m}$. <strong>Modelo H:</strong> área $= \\frac{30\\cdot 12}{2} = 180\\,\\text{m}$. Diferença: <strong>$95\\,\\text{m}$</strong> a favor do Modelo A, porém sua aceleração inicial ($2\\,\\text{m/s}^2$) é $5\\times$ maior que a de H ($0{,}4\\,\\text{m/s}^2$), exigindo cuidado com frenagem e desgaste mecânico.'
      },
      {
        id: 'm3sp4', tag: 'SP4 • Sonda Meteorológica (A5SP2)', titulo: 'Queda Livre + Abertura de Paraquedas (325 m)', bloom: 'Síntese & Segurança',
        texto: 'Uma sonda cai de $325\\,\\text{m}$ de altura: nos primeiros $5\\,\\text{s}$ em queda livre ($g=10\\,\\text{m/s}^2$), depois abre o paraquedas e desce em velocidade constante de $10\\,\\text{m/s}$. Calcule a velocidade antes da abertura, a altura percorrida na queda livre, o tempo total até o solo e avalie a segurança se o sensor suporta no máximo $5\\,\\text{m/s}$.',
        parecer: 'Em $t=5\\,\\text{s}$: $v = 50\\,\\text{m/s}$ e $h_1 = \\frac{1}{2}(10)(25) = 125\\,\\text{m}$.<br>Restam $200\\,\\text{m}$ a $10\\,\\text{m/s} \\implies t_2 = 20\\,\\text{s} \\implies t_{\\text{total}} = 25\\,\\text{s}$.<br><strong>Segurança:</strong> $10\\,\\text{m/s} &gt; 5\\,\\text{m/s}$ — o paraquedas atual é <strong>inadequado</strong> e deve ser redimensionado.'
      }
    ],

    banco: [
      // BÁSICO (11)
      { id: 'm3b1', nivel: 'basico', q: 'Um carro parte do repouso com $a = 2\\,\\text{m/s}^2$. Qual sua velocidade em $t = 12\\,\\text{s}$?', gab: '$24\\,\\text{m/s}$', res: '$v = 0 + 2(12) = 24\\,\\text{m/s}$.' },
      { id: 'm3b2', nivel: 'basico', q: 'Um avião parte do repouso com $a = 5\\,\\text{m/s}^2$. Em quanto tempo atinge $20\\,\\text{m/s}$?', gab: '$4\\,\\text{s}$', res: '$20 = 5t \\implies t = 4\\,\\text{s}$.' },
      { id: 'm3b3', nivel: 'basico', q: 'Dada $v = 15 + 2t$ (SI), quando a velocidade vale $31\\,\\text{m/s}$?', gab: '$8\\,\\text{s}$', res: '$31 - 15 = 2t \\implies t = 8\\,\\text{s}$.' },
      { id: 'm3b4', nivel: 'basico', q: 'Um corpo sai da origem em repouso com $a = 2\\,\\text{m/s}^2$. Determine $s(6)$ e $v(6)$.', gab: '$36\\,\\text{m}$ e $12\\,\\text{m/s}$', res: '$s = 0{,}5(2)(36)=36\\,\\text{m}$; $v=2(6)=12\\,\\text{m/s}$.' },
      { id: 'm3b5', nivel: 'basico', q: 'Um trem a $72\\,\\text{km/h}$ freia e para em $4\\,\\text{s}$. Qual $|a_m|$?', gab: '$5\\,\\text{m/s}^2$', res: '$v_0 = 20\\,\\text{m/s} \\implies |a| = 20/4 = 5\\,\\text{m/s}^2$.' },
      { id: 'm3b6', nivel: 'basico', q: 'Se $v_0 = 0$ e $v_f = 2\\,\\text{m/s}$ em $4\\,\\text{s}$, qual a aceleração?', gab: '$0{,}5\\,\\text{m/s}^2$', res: '$a = 2/4 = 0{,}5\\,\\text{m/s}^2$.' },
      { id: 'm3b7', nivel: 'basico', q: 'Quando um movimento é classificado como **retardado**?', gab: 'Quando $v$ e $a$ têm sinais opostos', res: 'O módulo da velocidade diminui ($v\\cdot a < 0$).' },
      { id: 'm3b8', nivel: 'basico', q: 'O que representa a **área** sob o gráfico $a \\times t$?', gab: 'A variação de velocidade $\\Delta v$', res: '$\\Delta v = \\int a\\,dt = \\text{Área}(a\\times t)$.' },
      { id: 'm3b9', nivel: 'basico', q: 'Em $s = -24 + 16t - t^2$ (SI), qual é o valor da aceleração $a$?', gab: '$-2\\,\\text{m/s}^2$', res: 'Como $\\frac{1}{2}a = -1$, temos $a = -2\\,\\text{m/s}^2$.' },
      { id: 'm3b10', nivel: 'basico', q: 'Um móvel em MUV tem $v(t)$ indo de $30\\,\\text{m/s}$ a $90\\,\\text{m/s}$ em $5\\,\\text{s}$. Qual sua velocidade média?', gab: '$60\\,\\text{m/s}$', res: 'No MUV: $v_m = (v_0+v)/2 = (30+90)/2 = 60\\,\\text{m/s}$.' },
      { id: 'm3b11', nivel: 'basico', q: 'Um objeto parte com $s_0=20\\,\\text{m}$, $v_0=10\\,\\text{m/s}$ e $a=6\\,\\text{m/s}^2$. Qual $s(12)$?', gab: '$572\\,\\text{m}$', res: '$s = 20 + 120 + 3(144) = 572\\,\\text{m}$.' },
      // INTERMEDIÁRIO (6)
      { id: 'm3i1', nivel: 'intermediario', q: 'Um móvel parte do repouso da origem e em $10\\,\\text{s}$ está a $40\\,\\text{m}$. Ache $a$.', gab: '$0{,}8\\,\\text{m/s}^2$', res: '$40 = 0{,}5 a (100) \\implies a = 0{,}8\\,\\text{m/s}^2$.' },
      { id: 'm3i2', nivel: 'intermediario', q: 'Uma partícula em repouso sofre $a=+2\\,\\text{m/s}^2$ por $4\\,\\text{s}$ e depois $a=0$ por $4\\,\\text{s}$. Qual $v(8)$?', gab: '$8\\,\\text{m/s}$', res: '$\\Delta v = \\text{Área}(a\\times t) = 2\\times 4 = 8\\,\\text{m/s}$.' },
      { id: 'm3i3', nivel: 'intermediario', q: 'Um carro acelera do repouso a $1\\,\\text{m/s}^2$ por $5\\,\\text{s}$ e depois desacelera a $-0{,}5\\,\\text{m/s}^2$ até parar. Qual o tempo total?', gab: '$15\\,\\text{s}$', res: 'Atinge $5\\,\\text{m/s}$ em $5\\,\\text{s}$; leva mais $5/0{,}5 = 10\\,\\text{s}$ para parar.' },
      { id: 'm3i4', nivel: 'intermediario', q: 'Na queda livre ($g=10\\,\\text{m/s}^2$), qual a distância total percorrida nos primeiros $4\\,\\text{s}$ (números ímpares de Galileu)?', gab: '$80\\,\\text{m}$', res: '$5+15+25+35 = 80\\,\\text{m}$ ($=\\frac{1}{2}\\cdot 10\\cdot 16$).' },
      { id: 'm3i5', nivel: 'intermediario', q: 'Qual a velocidade de um corpo em $t=4\\,\\text{s}$ para $s = 10 - 3t + 5t^2$ (SI)?', gab: '$37\\,\\text{m/s}$', res: '$v(t) = -3 + 10t \\implies v(4) = 37\\,\\text{m/s}$.' },
      { id: 'm3i6', nivel: 'intermediario', q: 'Um móvel em reta passa de $4\\,\\text{m/s}$ a $0$ em $2\\,\\text{s}$. Qual $|a|$ e $\\Delta s$?', gab: '$2\\,\\text{m/s}^2$ e $4\\,\\text{m}$', res: '$a = -4/2 = -2\\,\\text{m/s}^2$; área do triângulo $= 2\\times 4/2 = 4\\,\\text{m}$.' },
      // DESAFIADOR (4)
      { id: 'm3d1', nivel: 'desafiador', q: 'Em um trem-bala, $|a|_{\\max} = 0{,}09g$ ($g=10\\,\\text{m/s}^2$). Qual a distância mínima do repouso para atingir $1080\\,\\text{km/h}$?', gab: '$50\\,\\text{km}$', res: '$v=300\\,\\text{m/s}$, $a=0{,}9\\,\\text{m/s}^2 \\implies \\Delta s = 90000/1{,}8 = 50.000\\,\\text{m} = 50\\,\\text{km}$.' },
      { id: 'm3d2', nivel: 'desafiador', q: 'Dois objetos partem de $A$ e $B$ ($100\\,\\text{m}$ de distância): $A$ do repouso com $a=2\\,\\text{m/s}^2$ e $B$ com $v=-15\\,\\text{m/s}$ constante. Ache o tempo e posição do encontro.', gab: '$t=5\\,\\text{s}$; $s=25\\,\\text{m}$', res: '$t^2 = 100 - 15t \\implies t^2+15t-100=0 \\implies t=5\\,\\text{s}$ ($s=25\\,\\text{m}$).' },
      { id: 'm3d3', nivel: 'desafiador', q: 'Gotas caem de uma torneira em intervalos iguais. Na figura, a 1ª distância da torneira é $B$ e a seguinte é $A$. Qual a razão $A/B$?', gab: '$A/B = 3$', res: 'Pela proporção de Galileu ($1:3:5:7$), o 2º intervalo é $3\\times$ o 1º.' },
      { id: 'm3d4', nivel: 'desafiador', q: 'Um carro acelera do repouso por $5\\,\\text{s}$, mantém $v$ constante por $10\\,\\text{s}$ e freia até parar em $5\\,\\text{s}$. Se $\\Delta s_{\\text{total}}=280\\,\\text{m}$, ache a aceleração nos primeiros $5\\,\\text{s}$.', gab: '$3{,}73\\,\\text{m/s}^2$', res: 'Trapézio: $\\frac{(10+20)v}{2}=280 \\implies v=18{,}67\\,\\text{m/s} \\implies a = v/5 \\approx 3{,}73\\,\\text{m/s}^2$.' }
    ]
  };
})();
