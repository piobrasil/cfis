/* =========================================================================
   CFIS — Módulo M0 • Questões Preservadas da Aula 1 (Pot-10, OG, SI, Revisão),
   Situações-Problema (SP1/SP2) e Banco de Questões (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M0_QUESTOES = {
    professor: [
      { id: 'm0p1', origem: 'Exercício 1 (A1EP1)', enunciado: 'O raio médio da Terra é cerca de $6.370.000\\,\\text{m}$. Escreva esse número em notação científica e determine sua ordem de grandeza.', gab: '$6{,}37 \\times 10^6\\,\\text{m}$ • OG: $10^7\\,\\text{m}$', res: 'Como $6{,}37 \\ge \\sqrt{10}\\approx 3{,}16$, arredonda-se para $10^{6+1}=10^7\\,\\text{m}$.' },
      { id: 'm0p2', origem: 'Exercício 2 (A1EP3)', enunciado: 'Um foguete se deslocou, percorrendo, em média, $40.000\\,\\text{km/h}$. Qual foi a ordem de grandeza do deslocamento, em metros, realizado pelo foguete durante $9\\,\\text{h}$?', gab: '$10^9\\,\\text{m}$', res: '$\\Delta s = 40.000 \\times 9 = 360.000\\,\\text{km} = 3{,}6 \\times 10^8\\,\\text{m}$. Como $3{,}6 \\ge 3{,}16$, OG $= 10^9\\,\\text{m}$.' },
      { id: 'm0p3', origem: 'Exercício 3 (A1EP4)', enunciado: 'Um elevador tem capacidade máxima para $8$ pessoas. Supondo cada pessoa com $80\\,\\text{kg}$, em média, determine a ordem de grandeza, em quilogramas, que o elevador pode transportar.', gab: '$10^3\\,\\text{kg}$', res: '$m = 8 \\times 80 = 640\\,\\text{kg} = 6{,}4 \\times 10^2\\,\\text{kg} \\implies \\text{OG} = 10^3\\,\\text{kg}$.' },
      { id: 'm0p4', origem: 'Exercício 4 (A1EP6)', enunciado: 'Como transformamos $1\\,\\text{m}^3$ em $\\text{cm}^3$?', gab: '$1\\,\\text{m}^3 = 10^6\\,\\text{cm}^3$', res: 'Como $1\\,\\text{m} = 10^2\\,\\text{cm}$, elevamos ao cubo: $1\\,\\text{m}^3 = (10^2\\,\\text{cm})^3 = 10^6\\,\\text{cm}^3$.' },
      { id: 'm0p5', origem: 'Exercício 5 (A1EP8)', enunciado: 'Qual a ordem de grandeza, em $\\text{km/h}$, da velocidade orbital da Terra em torno do Sol? Dado: $R = 1{,}5\\times 10^8\\,\\text{km}$ e $v = \\frac{2\\pi R}{\\Delta t}$.', gab: '$10^5\\,\\text{km/h}$', res: '$\\Delta t \\approx 365 \\times 24 = 8.760\\,\\text{h} \\implies v \\approx 1{,}075 \\times 10^5\\,\\text{km/h} \\implies \\text{OG} = 10^5\\,\\text{km/h}$.' },
      { id: 'm0p6', origem: 'Exercício 6 (A1EP10)', enunciado: 'A unidade astronômica (UA) é a distância da Terra ao Sol. O raio da órbita de Marte é $1{,}5\\,\\text{UA}$. Quando a linha Terra–Sol é perpendicular ($90^\\circ$) à linha Marte–Sol, qual é a distância entre a Terra e Marte em UA?', gab: '$\\approx 1{,}8\\,\\text{UA}$', res: 'Por Pitágoras: $d = \\sqrt{1^2 + 1{,}5^2} = \\sqrt{3{,}25} \\approx 1{,}8\\,\\text{UA}$.' }
    ],

    aluno: [
      { id: 'm0a1', origem: 'Exercício 1 (A1EA1)', enunciado: 'Escreva em notação científica: (a) $149.600.000\\,\\text{km}$ (Sol–Terra); (b) $300.000.000\\,\\text{m/s}$ (luz); (c) $0{,}00000000005\\,\\text{mm}$ (átomo); (d) $-0{,}00000000000000000016\\,\\text{C}$ (elétron).', gab: '(a) $1{,}496\\times 10^8$; (b) $3{,}0\\times 10^8$; (c) $5{,}0\\times 10^{-11}$; (d) $-1{,}6\\times 10^{-19}$', res: 'Desloque a vírgula até restar $1 \\le |a| < 10$ e conte as casas no expoente de base $10$.' },
      { id: 'm0a2', origem: 'Exercício 2 (A1EA2)', enunciado: 'Qual a ordem de grandeza do número de segundos existentes em um século?', gab: 'R.: $10^9\\,\\text{s}$', res: '$100 \\times 365 \\times 24 \\times 3600 \\approx 3{,}15 \\times 10^9\\,\\text{s}$.' },
      { id: 'm0a3', origem: 'Exercício 3 (A1EA4)', enunciado: 'Efetue as operações: (a) $2\\cdot 10^5 + 3\\cdot 10^5$; (b) $3\\cdot 10^6 + 4\\cdot 10^7$; (c) $210.000.000 \\div 0{,}000007$.', gab: '(a) $5\\cdot 10^5$; (b) $4{,}3\\cdot 10^7$; (c) $3\\cdot 10^{13}$', res: 'Na soma, iguale os expoentes: $0{,}3\\cdot 10^7 + 4\\cdot 10^7 = 4{,}3\\cdot 10^7$. Na divisão: $(2{,}1\\cdot 10^8)/(7\\cdot 10^{-6}) = 3\\cdot 10^{13}$.' },
      { id: 'm0a4', origem: 'Exercício 4 (A1EA5)', enunciado: 'A massa do Sol é $1{,}99\\times 10^{30}\\,\\text{kg}$ e a do átomo de hidrogênio é $1{,}67\\times 10^{-27}\\,\\text{kg}$. Quantos átomos de hidrogênio há aproximadamente no Sol?', gab: 'R.: $1{,}2 \\times 10^{57}$', res: '$N = \\frac{1{,}99\\times 10^{30}}{1{,}67\\times 10^{-27}} \\approx 1{,}19\\times 10^{57}$.' },
      { id: 'm0a5', origem: 'Exercício 5 (A1EA6)', enunciado: 'A massa da Terra é $5{,}98 \\times 10^{24}\\,\\text{kg}$. Qual é sua ordem de grandeza?', gab: 'R.: $10^{25}\\,\\text{kg}$', res: 'Como $5{,}98 \\ge 3{,}16$, eleva-se o expoente em $1$: $10^{25}\\,\\text{kg}$.' },
      { id: 'm0a6', origem: 'Exercício 6 (A1EA8)', enunciado: 'O coração bombeia cerca de $20\\,\\text{L/min}$. Qual a ordem de grandeza do volume bombeado em um dia?', gab: 'R.: $10^4\\,\\text{L}$', res: '$20 \\times 1440 = 28.800\\,\\text{L} = 2{,}88 \\times 10^4\\,\\text{L} \\implies \\text{OG} = 10^4\\,\\text{L}$.' },
      { id: 'm0a7', origem: 'Exercício 7 (A1EA10)', enunciado: 'Um experimento começou às $14\\text{h}30\\text{min}$ e terminou às $23\\text{h}45\\text{min}$. Expresse o tempo total em horas, minutos e segundos.', gab: 'R.: $9{,}25\\,\\text{h}$; $555\\,\\text{min}$; $3{,}33\\times 10^4\\,\\text{s}$', res: '$9\\text{h}15\\text{min} = 9{,}25\\,\\text{h} = 555\\,\\text{min} = 33.300\\,\\text{s}$.' },
      { id: 'm0a8', origem: 'Exercício 8 (A1EA12)', enunciado: 'Na Física, **1 ano-luz** refere-se a qual grandeza e qual seu valor aproximado no SI ($v_{\\text{luz}} = 300.000\\,\\text{km/s}$)?', gab: 'Distância • $\\approx 9{,}46 \\times 10^{15}\\,\\text{m}$', res: '$d = 3\\times 10^8 \\times (365\\times 24\\times 3600) \\approx 9{,}46 \\times 10^{15}\\,\\text{m}$.' }
    ],

    situacoesProblema: [
      {
        id: 'm0sp1',
        tag: 'SP1 • Construção Civil (A1SP1)',
        titulo: 'Logística do Elevador de Carga em Edifício de 60 Andares',
        bloom: 'Conversão & Planejamento',
        texto: 'Você é estagiário na construção de um edifício de 60 andares. O elevador de carga temporário tem capacidade nominal de ordem de grandeza $10^3\\,\\text{kg}$. A equipe deseja subir, em uma única viagem, $12$ operários (massa média $80\\,\\text{kg}$ cada) e um lote de sacos de argamassa ($20.000\\,\\text{g}$ cada).<br><br>Converta a massa do saco para o SI, expresse a massa dos operários em notação científica, determine o número máximo de sacos sem ultrapassar $10^3\\,\\text{kg}$ e verifique se é possível fazer $10$ ciclos completos (ida e volta) de $200\\,\\text{m}$ em menos de $1\\,\\text{h}$ com velocidade de $0{,}05\\,\\text{km/min}$.',
        parecer: '<strong>Massa dos sacos:</strong> $20.000\\,\\text{g} = 20\\,\\text{kg}$. <strong>Operários:</strong> $12\\times 80 = 960\\,\\text{kg} = 9{,}6\\times 10^2\\,\\text{kg}$.<br><strong>Capacidade restante:</strong> $1000 - 960 = 40\\,\\text{kg} \\implies$ no máximo <strong>2 sacos</strong>.<br><strong>Logística:</strong> $v = 0{,}05\\,\\text{km/min} = 50\\,\\text{m/min}$. Cada subida de $200\\,\\text{m}$ leva $4\\,\\text{min}$ ($240\\,\\text{s}$), logo 1 ciclo (ida + volta) leva $8\\,\\text{min}$. Para $10$ ciclos: $80\\,\\text{min} &gt; 60\\,\\text{min}$ → <strong>NÃO é possível</strong> em menos de 1 hora.'
      },
      {
        id: 'm0sp2',
        tag: 'SP2 • Data Center (A1SP2)',
        titulo: 'Eficiência Hídrica no Resfriamento de Servidor',
        bloom: 'Dimensionamento & Decisão',
        texto: 'Um servidor de alta performance dissipa calor com um fluxo de fluido refrigerante de $3.200\\,\\text{g/min}$. Expresse a massa total que circula em um dia ($1440\\,\\text{min}$) em notação científica (SI). Considerando moléculas de massa média $10^{-26}\\,\\text{kg}$, determine a ordem de grandeza do número de partículas circulando em $1\\,\\text{h}$. Por fim, se o consumo mensal é $1{,}5\\times 10^5\\,\\text{L}$, avalie se um reservatório de emergência de $1{,}2\\,\\text{m}^3$ sustenta $8\\,\\text{h}$ sem reabastecimento.',
        parecer: '<strong>Massa diária:</strong> $3{,}2\\,\\text{kg/min} \\times 1440\\,\\text{min} = 4.608\\,\\text{kg} = 4{,}61 \\times 10^3\\,\\text{kg}$.<br><strong>Partículas em 1 h:</strong> $m_{1\\text{h}} = 3{,}2\\times 60 = 192\\,\\text{kg} \\implies N = 192 / 10^{-26} = 1{,}92\\times 10^{28} \\implies \\text{OG} = 10^{28}$.<br><strong>Reserva de 8 h:</strong> consumo horário $= 1{,}5\\times 10^5 / (30\\times 24) \\approx 208{,}3\\,\\text{L/h}$. Em $8\\,\\text{h}$: $1.667\\,\\text{L} = 1{,}67\\,\\text{m}^3 &gt; 1{,}2\\,\\text{m}^3$ → <strong>Insuficiente!</strong> É necessário ampliar o tanque.'
      }
    ],

    banco: [
      // BÁSICO (11)
      { id: 'm0b1', nivel: 'basico', q: 'Escreva $0{,}00045$ em notação científica.', gab: '$4{,}5\\times 10^{-4}$', res: 'A vírgula avança 4 casas para a direita.' },
      { id: 'm0b2', nivel: 'basico', q: 'Converta $7\\,\\text{km}$ para metros (SI).', gab: '$7.000\\,\\text{m}$', res: '$1\\,\\text{km} = 10^3\\,\\text{m}$.' },
      { id: 'm0b3', nivel: 'basico', q: 'Converta $2{,}4\\,\\text{min}$ para segundos (SI).', gab: '$144\\,\\text{s}$', res: '$2{,}4 \\times 60 = 144\\,\\text{s}$.' },
      { id: 'm0b4', nivel: 'basico', q: 'Converta $4\\,\\text{t}$ (toneladas) para quilogramas.', gab: '$4.000\\,\\text{kg}$', res: '$1\\,\\text{t} = 10^3\\,\\text{kg}$.' },
      { id: 'm0b5', nivel: 'basico', q: 'Converta $580\\,\\text{cm}$ para metros.', gab: '$5{,}8\\,\\text{m}$', res: '$580 \\div 100 = 5{,}8\\,\\text{m}$.' },
      { id: 'm0b6', nivel: 'basico', q: 'Qual é a unidade base de **temperatura termodinâmica** no SI?', gab: 'Kelvin ($\\text{K}$)', res: 'No SI, não é grau Celsius; é Kelvin (sem símbolo de grau).' },
      { id: 'm0b7', nivel: 'basico', q: 'Qual o prefixo SI correspondente a $10^{-6}$?', gab: 'micro ($\\mu$)', res: 'Ex.: $1\\,\\mu\\text{m} = 10^{-6}\\,\\text{m}$.' },
      { id: 'm0b8', nivel: 'basico', q: 'Qual o prefixo SI correspondente a $10^{9}$?', gab: 'giga ($\\text{G}$)', res: 'Ex.: $1\\,\\text{GW} = 10^9\\,\\text{W}$.' },
      { id: 'm0b9', nivel: 'basico', q: 'Converta $1\\,\\text{km}^2$ para $\\text{m}^2$.', gab: '$10^6\\,\\text{m}^2$', res: '$(10^3\\,\\text{m})^2 = 10^6\\,\\text{m}^2$.' },
      { id: 'm0b10', nivel: 'basico', q: 'Quantos algarismos significativos tem $0{,}00340\\,\\text{m}$?', gab: '$3$ algarismos significativos', res: 'Zeros à esquerda não contam; restam $3, 4, 0$.' },
      { id: 'm0b11', nivel: 'basico', q: 'Determine a ordem de grandeza de $2{,}8\\times 10^4$.', gab: '$10^4$', res: 'Como $2{,}8 < 3{,}16$, mantém-se $10^4$.' },
      // INTERMEDIÁRIO (6)
      { id: 'm0i1', nivel: 'intermediario', q: 'Calcule $(3\\cdot 10^6) + (4\\cdot 10^7)$ em notação científica.', gab: '$4{,}3\\times 10^7$', res: '$0{,}3\\cdot 10^7 + 4\\cdot 10^7 = 4{,}3\\cdot 10^7$.' },
      { id: 'm0i2', nivel: 'intermediario', q: 'Calcule $0{,}000012 \\times 0{,}0000003 \\times 0{,}0004$.', gab: '$1{,}44\\times 10^{-15}$', res: '$(1{,}2\\cdot 10^{-5})(3\\cdot 10^{-7})(4\\cdot 10^{-4}) = 14{,}4\\cdot 10^{-16} = 1{,}44\\cdot 10^{-15}$.' },
      { id: 'm0i3', nivel: 'intermediario', q: 'Em um hotel com $200$ apartamentos, cada um consome $100\\,\\text{L/dia}$. Qual a OG do reservatório diário em $\\text{m}^3$?', gab: '$10^1\\,\\text{m}^3$', res: '$20.000\\,\\text{L} = 20\\,\\text{m}^3 = 2\\times 10^1\\,\\text{m}^3 \\implies 10^1\\,\\text{m}^3$.' },
      { id: 'm0i4', nivel: 'intermediario', q: 'Um carro tem tanque de $54\\,\\text{L}$ e faz $12\\,\\text{km/L}$. Qual a OG da autonomia em metros?', gab: '$10^6\\,\\text{m}$', res: '$54\\times 12 = 648\\,\\text{km} = 6{,}48\\times 10^5\\,\\text{m} \\implies 10^6\\,\\text{m}$.' },
      { id: 'm0i5', nivel: 'intermediario', q: 'Converta a densidade da água ($1\\,\\text{g/cm}^3$) para $\\text{kg/m}^3$.', gab: '$1.000\\,\\text{kg/m}^3$', res: '$\\frac{10^{-3}\\,\\text{kg}}{10^{-6}\\,\\text{m}^3} = 10^3\\,\\text{kg/m}^3$.' },
      { id: 'm0i6', nivel: 'intermediario', q: 'Um paquímetro de resolução $0{,}05\\,\\text{mm}$ mostra $17\\,\\text{mm}$ na escala fixa e o $8^\\circ$ traço do nônio coincidindo. Qual a leitura?', gab: '$17{,}40\\pm 0{,}05\\,\\text{mm}$', res: '$17 + 8\\times 0{,}05 = 17{,}40\\,\\text{mm}$.' },
      // DESAFIADOR (4)
      { id: 'm0d1', nivel: 'desafiador', q: 'Uma pessoa perde $2{,}3\\,\\text{kg}$ por semana. Expresse essa taxa em $\\text{mg/s}$.', gab: '$3{,}8\\,\\text{mg/s}$', res: '$\\frac{2{,}3\\times 10^6\\,\\text{mg}}{7\\times 86400\\,\\text{s}} \\approx 3{,}80\\,\\text{mg/s}$.' },
      { id: 'm0d2', nivel: 'desafiador', q: 'Em $n=4$ medidas de comprimento ($12{,}1; 12{,}3; 12{,}0; 12{,}4\\,\\text{cm}$), estime $\\bar{x}\\pm s/\\sqrt{n}$.', gab: '$12{,}20\\pm 0{,}09\\,\\text{cm}$', res: '$\\bar{x}=12{,}20$; $s\\approx 0{,}183$; $s/\\sqrt{4}=0{,}091\\,\\text{cm}$.' },
      { id: 'm0d3', nivel: 'desafiador', q: 'Um sino bate a cada meia hora, todos os dias. Qual a ordem de grandeza do total de batidas em um ano?', gab: '$10^4$', res: '$48 \\times 365 = 17.520 = 1{,}75\\times 10^4 \\implies \\text{OG} = 10^4$.' },
      { id: 'm0d4', nivel: 'desafiador', q: 'Se você contar $1$ moeda por segundo durante $16\\,\\text{h/dia}$, quantos anos levaria para contar $2\\times 10^9$ moedas?', gab: '$\\approx 95$ anos', res: 'Por dia: $57.600$ moedas. Por ano: $2{,}10\\times 10^7$. Logo $2\\times 10^9 / 2{,}10\\times 10^7 \\approx 95{,}1$ anos.' }
    ]
  };
})();
