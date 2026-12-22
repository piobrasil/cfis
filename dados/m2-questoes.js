/* =========================================================================
   CFIS — Módulo M2 • Exercícios Preservados das Aulas 2 e 3,
   Situações-Problema Integrais (SP1/SP2) e Banco de Questões (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var SVG_TRIANGULO =
    '<svg width="210" height="150" viewBox="0 0 210 150" xmlns="http://www.w3.org/2000/svg">' +
      '<polygon points="105,126 35,28 175,28" fill="#EBF5F8" stroke="#00526B" stroke-width="2.2"/>' +
      '<text x="105" y="143" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">A</text>' +
      '<text x="20" y="28" font-size="13" font-weight="800" fill="#00526B">B</text>' +
      '<text x="183" y="28" font-size="13" font-weight="800" fill="#00526B">C</text>' +
      '<circle cx="140" cy="77" r="4.5" fill="#D97706"/>' +
      '<text x="151" y="81" font-size="12" font-weight="800" fill="#B45309">X</text>' +
      '<text x="105" y="18" text-anchor="middle" font-size="11" font-family="monospace" fill="#475569">340 m</text>' +
    '</svg>';

  var SVG_GRAF_A3_P6 =
    '<svg width="260" height="165" viewBox="0 0 260 165" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="48" y1="138" x2="235" y2="138" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="48" y1="18" x2="48" y2="148" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="48" y1="125" x2="188" y2="30" stroke="#00526B" stroke-width="2.6"/>' +
      '<line x1="188" y1="30" x2="188" y2="138" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
      '<line x1="48" y1="30" x2="188" y2="30" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
      '<text x="42" y="34" text-anchor="end" font-size="11" font-family="monospace" fill="#00526B">25</text>' +
      '<text x="42" y="128" text-anchor="end" font-size="11" font-family="monospace" fill="#00526B">−23</text>' +
      '<text x="188" y="154" text-anchor="middle" font-size="11" font-family="monospace" fill="#00526B">8</text>' +
      '<text x="40" y="16" font-size="11" font-weight="700" fill="#1E293B">s (m)</text>' +
      '<text x="235" y="154" font-size="11" font-weight="700" fill="#1E293B">t (s)</text>' +
    '</svg>';

  var SVG_GRAF_A3_P8 =
    '<svg width="310" height="170" viewBox="0 0 310 170" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="48" y1="88" x2="290" y2="88" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="48" y1="18" x2="48" y2="156" stroke="#334155" stroke-width="1.8"/>' +
      '<rect x="48" y="42" width="44" height="46" fill="rgba(0,82,107,0.16)"/>' +
      '<line x1="48" y1="42" x2="92" y2="42" stroke="#00526B" stroke-width="3"/>' +
      '<rect x="92" y="88" width="44" height="58" fill="rgba(217,119,6,0.16)"/>' +
      '<line x1="92" y1="146" x2="136" y2="146" stroke="#D97706" stroke-width="3"/>' +
      '<line x1="136" y1="88" x2="224" y2="88" stroke="#15803D" stroke-width="3"/>' +
      '<text x="42" y="46" text-anchor="end" font-size="10.5" font-family="monospace" fill="#00526B">15</text>' +
      '<text x="42" y="149" text-anchor="end" font-size="10.5" font-family="monospace" fill="#B45309">−20</text>' +
      '<text x="92" y="102" text-anchor="middle" font-size="10" font-family="monospace">1,0</text>' +
      '<text x="136" y="82" text-anchor="middle" font-size="10" font-family="monospace">2,0</text>' +
      '<text x="180" y="102" text-anchor="middle" font-size="10" font-family="monospace">3,0</text>' +
      '<text x="224" y="102" text-anchor="middle" font-size="10" font-family="monospace">4,0</text>' +
      '<text x="285" y="102" font-size="10.5" font-weight="700">t (h)</text>' +
      '<text x="42" y="15" font-size="10.5" font-weight="700">v (km/h)</text>' +
    '</svg>';

  var SVG_MOTO_TREM =
    '<svg width="340" height="140" viewBox="0 0 340 140" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="10" y1="98" x2="325" y2="98" stroke="#475569" stroke-width="3"/>' +
      '<line x1="255" y1="12" x2="255" y2="128" stroke="#94A3B8" stroke-dasharray="4,3"/>' +
      '<rect x="26" y="80" width="128" height="18" rx="3" fill="#D97706"/>' +
      '<text x="90" y="73" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B45309">Trem: 1.000 m → 20 m/s</text>' +
      '<text x="204" y="114" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#475569">600 m</text>' +
      '<circle cx="255" cy="24" r="6" fill="#00526B"/>' +
      '<text x="268" y="28" font-size="10.5" font-family="monospace" fill="#00526B">Moto (480 m)</text>' +
      '<circle cx="255" cy="98" r="4.5" fill="#B91C1C"/>' +
    '</svg>';

  var SVG_GRAF_A3_A14 =
    '<svg width="260" height="155" viewBox="0 0 260 155" xmlns="http://www.w3.org/2000/svg">' +
      '<line x1="46" y1="130" x2="236" y2="130" stroke="#334155" stroke-width="1.8"/>' +
      '<line x1="46" y1="18" x2="46" y2="130" stroke="#334155" stroke-width="1.8"/>' +
      '<polyline points="46,130 92,50 184,30 220,30" fill="none" stroke="#00526B" stroke-width="2.8"/>' +
      '<text x="40" y="53" text-anchor="end" font-size="10" font-family="monospace">40</text>' +
      '<text x="40" y="33" text-anchor="end" font-size="10" font-family="monospace">50</text>' +
      '<text x="92" y="144" text-anchor="middle" font-size="10" font-family="monospace">10</text>' +
      '<text x="184" y="144" text-anchor="middle" font-size="10" font-family="monospace">30</text>' +
      '<text x="220" y="144" text-anchor="middle" font-size="10" font-family="monospace">40</text>' +
      '<text x="236" y="144" font-size="10" font-weight="700">t (s)</text>' +
      '<text x="42" y="15" font-size="10" font-weight="700">s (m)</text>' +
    '</svg>';

  window.M2_QUESTOES = {
    professor: [
      {
        id: 'p2-1', origem: 'Exercício 1 (A2EP1)',
        enunciado: 'Se você anda $50\\,\\text{m}$ e, logo em seguida, retorna $20\\,\\text{m}$ pelo mesmo caminho, determine: **(a)** o deslocamento na ida, **(b)** o deslocamento no retorno, **(c)** o deslocamento total e **(d)** o espaço total percorrido.',
        gab: '(a) $+50\\,\\text{m}$; (b) $-20\\,\\text{m}$; (c) $+30\\,\\text{m}$; (d) $70\\,\\text{m}$.',
        res: 'Adotando o sentido da ida como positivo: $\\Delta s_1 = +50\\,\\text{m}$, $\\Delta s_2 = -20\\,\\text{m}$. Logo $\\Delta s_{\\text{total}} = 50 - 20 = +30\\,\\text{m}$ e a distância percorrida é $d = |50| + |-20| = 70\\,\\text{m}$.'
      },
      {
        id: 'p2-4', origem: 'Exercício 2 (A2EP4)',
        enunciado: 'Um trem de $100\\,\\text{m}$ de comprimento leva $30\\,\\text{s}$ para atravessar um túnel de $0{,}5\\,\\text{km}$. Qual a velocidade média do trem, em $\\text{m/s}$?',
        gab: '$v_m = 20\\,\\text{m/s}$ ($72\\,\\text{km/h}$)',
        res: 'Convertendo o túnel para o SI: $L_{\\text{túnel}} = 0{,}5\\,\\text{km} = 500\\,\\text{m}$. Como é um **corpo extenso**, $\\Delta s = L_{\\text{trem}} + L_{\\text{túnel}} = 100 + 500 = 600\\,\\text{m}$. Assim: $$v_m = \\frac{600}{30} = 20\\,\\text{m/s}$$'
      },
      {
        id: 'p2-5', origem: 'Exercício 3 (A2EP5)',
        enunciado: 'Um veículo viaja entre dois povoados da Serra da Mantiqueira, percorrendo a primeira terça parte do trajeto à velocidade média de $60\\,\\text{km/h}$, a terça parte seguinte a $40\\,\\text{km/h}$ e o restante do percurso a $20\\,\\text{km/h}$. Determine o valor que melhor aproxima a velocidade média do veículo nessa viagem, em $\\text{km/h}$.',
        gab: '$v_m \\approx 32{,}7\\,\\text{km/h}$',
        res: 'Como os três trechos têm igual comprimento $d/3$: $$\\Delta t = \\frac{d/3}{60} + \\frac{d/3}{40} + \\frac{d/3}{20} = \\frac{d}{3}\\cdot\\frac{2+3+6}{120} = \\frac{11d}{360}$$ Portanto: $$v_m = \\frac{d}{\\Delta t} = \\frac{360}{11} \\approx 32{,}7\\,\\text{km/h}$$'
      },
      {
        id: 'p2-6', origem: 'Exercício 4 (A2EP6)',
        enunciado: 'Tem-se uma fonte sonora no vértice $A$ de uma pista triangular equilátera e horizontal, de $340\\,\\text{m}$ de lado. A fonte emite um sinal que, após ser refletido sucessivamente em $B$ e $C$, retorna ao ponto $A$. No mesmo instante em que a fonte é acionada, um corredor parte do ponto $X$, situado entre $C$ e $A$, em direção a $A$, com velocidade constante de $10\\,\\text{m/s}$. Se o corredor e o sinal refletido atingem $A$ no mesmo instante, calcule a distância $AX$. Dado: $v_{\\text{som}} = 340\\,\\text{m/s}$.',
        diagrama: SVG_TRIANGULO,
        gab: '$AX = 30\\,\\text{m}$',
        res: 'O som percorre os 3 lados ($3 \\times 340 = 1020\\,\\text{m}$), logo $\\Delta t = \\frac{1020}{340} = 3{,}0\\,\\text{s}$. Nesse mesmo tempo, o corredor percorre: $$AX = v \\cdot \\Delta t = 10 \\times 3{,}0 = 30\\,\\text{m}$$'
      },
      {
        id: 'p3-4', origem: 'Exercício 5 (A3EP4)',
        enunciado: 'Em um trecho retilíneo de estrada, dois veículos, $A$ e $B$, inicialmente separados por $100\\,\\text{m}$, com $A$ à frente, mantêm velocidades constantes dadas por $v_A = 14\\,\\text{m/s}$ e $v_B = 54\\,\\text{km/h}$, no mesmo sentido. Determine após quanto tempo ocorrerá o encontro.',
        gab: '$t = 100\\,\\text{s}$',
        res: 'Convertemos $v_B = 54 \\div 3{,}6 = 15\\,\\text{m/s}$. Funções horárias: $s_A(t) = 100 + 14t$ e $s_B(t) = 15t$. Igualando $s_A = s_B$: $100 + 14t = 15t \\implies t = 100\\,\\text{s}$.'
      },
      {
        id: 'p3-6', origem: 'Exercício 6 (A3EP6)',
        enunciado: 'O diagrama ao lado apresenta a relação entre o espaço ocupado por um móvel e o tempo. De acordo com o gráfico, determine: **(a)** a posição inicial e a velocidade do móvel; **(b)** a função horária do espaço; **(c)** a posição do móvel no instante $13\\,\\text{s}$ e **(d)** descreva o gráfico da velocidade $\\times$ tempo.',
        diagrama: SVG_GRAF_A3_P6,
        gab: '(a) $s_0 = -23\\,\\text{m}$, $v = 6\\,\\text{m/s}$; (b) $s(t) = -23 + 6t$; (c) $s(13) = 55\\,\\text{m}$; (d) reta horizontal em $v = 6\\,\\text{m/s}$.',
        res: 'Do gráfico, $(0, -23)$ e $(8, 25)$. Logo $v = \\frac{25 - (-23)}{8 - 0} = \\frac{48}{8} = 6\\,\\text{m/s}$. Assim $s(t) = -23 + 6t$ e $s(13) = -23 + 78 = 55\\,\\text{m}$.'
      },
      {
        id: 'p3-8', origem: 'Exercício 7 (A3EP8)',
        enunciado: 'O gráfico mostra a velocidade em função do tempo para um veículo que realiza um movimento composto de movimentos retilíneos uniformes. Sabendo-se que em $t = 0$ a posição do veículo é $x_0 = +50\\,\\text{km}$, calcule a posição do veículo no instante $t = 4{,}0\\,\\text{h}$, em $\\text{km}$.',
        diagrama: SVG_GRAF_A3_P8,
        gab: '$x(4) = 45\\,\\text{km}$',
        res: 'Usamos a propriedade da área sob $v \\times t$: $\\Delta x_{0\\to 1} = 1 \\times 15 = +15\\,\\text{km}$; $\\Delta x_{1\\to 2} = 1 \\times (-20) = -20\\,\\text{km}$; $\\Delta x_{2\\to 4} = 0$. Assim: $x(4) = 50 + 15 - 20 = 45\\,\\text{km}$.'
      }
    ],

    aluno: [
      {
        id: 'a2-1', origem: 'Exercício 1 (A2EA1)',
        enunciado: 'Numa corrida de revezamento, dois atletas, por um pequeno intervalo de tempo, andam juntos para a troca do bastão. Nesse intervalo de tempo:<br>I – em um referencial fixo na pista, os atletas têm velocidades iguais.<br>II – em um referencial fixo em um dos atletas, a velocidade do outro é nula.<br>III – o movimento real e verdadeiro dos atletas é aquele que se refere a um referencial inercial fixo nas estrelas distantes.<br>Quais itens estão corretos?',
        gab: 'R.: I e II',
        res: 'Não existe movimento "absoluto" (item III falso). Como se deslocam juntos, possuem a mesma velocidade em relação à pista e velocidade relativa nula entre si.'
      },
      {
        id: 'a2-4', origem: 'Exercício 2 (A2EA4)',
        enunciado: 'Um automóvel passa pelo marco quilométrico $50$ no instante em que o relógio marca $7\\,\\text{h}$, e às $11\\,\\text{h}$ passa pelo marco quilométrico $210$. Determine: **(a)** o deslocamento nesse intervalo de tempo e **(b)** a velocidade média no mesmo intervalo de tempo.',
        gab: 'R.: $160\\,\\text{km}$; $40\\,\\text{km/h}$',
        res: '$\\Delta s = 210 - 50 = 160\\,\\text{km}$; $\\Delta t = 11 - 7 = 4\\,\\text{h}$; $v_m = \\frac{160}{4} = 40\\,\\text{km/h}$.'
      },
      {
        id: 'a2-6', origem: 'Exercício 3 (A2EA6)',
        enunciado: 'Um trem de comprimento $200\\,\\text{m}$ gasta $20\\,\\text{s}$ para atravessar um túnel de comprimento $400\\,\\text{m}$. Determine a velocidade média do trem.',
        gab: 'R.: $30\\,\\text{m/s}$',
        res: '$\\Delta s = 200 + 400 = 600\\,\\text{m} \\implies v_m = \\frac{600}{20} = 30\\,\\text{m/s}$.'
      },
      {
        id: 'a2-10', origem: 'Exercício 4 (A2EA10)',
        enunciado: 'Durante um espirro, os olhos podem se fechar por até $0{,}50\\,\\text{s}$. Se você está dirigindo um carro a $90\\,\\text{km/h}$ e espirra, de quanto o carro pode se deslocar até você abrir novamente os olhos?',
        gab: 'R.: $12{,}5\\,\\text{m}$',
        res: '$v = 90 \\div 3{,}6 = 25\\,\\text{m/s} \\implies \\Delta s = 25 \\times 0{,}50 = 12{,}5\\,\\text{m}$.'
      },
      {
        id: 'a2-11', origem: 'Exercício 5 (A2EA11)',
        enunciado: 'Na figura a seguir, uma motocicleta se dirige ao cruzamento de uma linha de trem. No instante considerado, o trem, de $1.000\\,\\text{m}$ de comprimento, está a $600\\,\\text{m}$ do ponto do cruzamento, deslocando-se a $20\\,\\text{m/s}$. Por sua vez, a moto dista $480\\,\\text{m}$ do cruzamento. Considere a motocicleta uma partícula e determine: **(a)** a mínima velocidade que a moto deve ter para passar pelo cruzamento *antes* da passagem do trem; **(b)** a máxima velocidade que a moto deve ter para passar pelo cruzamento *após* a passagem do trem.',
        diagrama: SVG_MOTO_TREM,
        gab: 'R.: (a) $16\\,\\text{m/s}$; (b) $6\\,\\text{m/s}$',
        res: 'A dianteira do trem chega em $t_1 = \\frac{600}{20} = 30\\,\\text{s} \\implies v_{\\min} = \\frac{480}{30} = 16\\,\\text{m/s}$. A traseira sai em $t_2 = \\frac{600+1000}{20} = 80\\,\\text{s} \\implies v_{\\max} = \\frac{480}{80} = 6\\,\\text{m/s}$.'
      },
      {
        id: 'a2-12', origem: 'Exercício 6 (A2EA12)',
        enunciado: 'Você tem que dirigir em uma via expressa para se candidatar a um emprego em outra cidade, a uma distância de $300\\,\\text{km}$. A entrevista foi marcada para as $11\\text{:}15\\,\\text{h}$. Você planeja dirigir a $100\\,\\text{km/h}$ e parte às $8\\text{:}00\\,\\text{h}$ para ter um tempo de sobra. Você dirige na velocidade planejada durante os primeiros $100\\,\\text{km}$, depois um trecho em obras o obriga a reduzir a velocidade para $40\\,\\text{km/h}$ por $40\\,\\text{km}$. Qual a menor velocidade que você deve manter no resto da viagem para chegar a tempo?',
        gab: 'R.: $128\\,\\text{km/h}$',
        res: 'Tempo total disponível: $3\\text{h}15\\text{min} = 3{,}25\\,\\text{h}$. Trecho 1: $100/100 = 1\\,\\text{h}$. Trecho 2: $40/40 = 1\\,\\text{h}$. Restam $160\\,\\text{km}$ em $1{,}25\\,\\text{h}$: $v_3 = \\frac{160}{1{,}25} = 128\\,\\text{km/h}$.'
      },
      {
        id: 'a3-4', origem: 'Exercício 7 (A3EA4)',
        enunciado: 'Dois móveis $a$ e $b$ percorrem a mesma trajetória e seus espaços estão medidos a partir do marco escolhido. Suas funções horárias são $s_a = 30 - 80t$ e $s_b = 10 + 20t$ ($t$ em horas, $s$ em quilômetros). Determine o instante e a posição do encontro.',
        gab: 'R.: $12\\,\\text{min}$; $14\\,\\text{km}$',
        res: '$30 - 80t = 10 + 20t \\implies 100t = 20 \\implies t = 0{,}2\\,\\text{h} = 12\\,\\text{min}$. Substituindo: $s = 10 + 20(0{,}2) = 14\\,\\text{km}$.'
      },
      {
        id: 'a3-5', origem: 'Exercício 8 (A3EA5)',
        enunciado: 'Duas cidades, $A$ e $B$, distam entre si $400\\,\\text{km}$. Da cidade $A$ parte um carro $P$ dirigindo-se à cidade $B$ e, no mesmo instante, parte de $B$ outro carro $Q$, dirigindo-se a $A$. Os carros $P$ e $Q$ executam movimentos uniformes e suas velocidades escalares são de $30\\,\\text{km/h}$ e $50\\,\\text{km/h}$, respectivamente. Determine a distância da cidade $A$ ao ponto de encontro.',
        gab: 'R.: $150\\,\\text{km}$',
        res: '$s_P = 30t$ e $s_Q = 400 - 50t \\implies 80t = 400 \\implies t = 5\\,\\text{h} \\implies s_P = 150\\,\\text{km}$.'
      },
      {
        id: 'a3-14', origem: 'Exercício 9 (A3EA14)',
        enunciado: 'O gráfico da figura mostra a posição em função do tempo de uma pessoa que passeia em um parque. Calcule a velocidade média, em $\\text{m/s}$, desta pessoa durante todo o passeio.',
        diagrama: SVG_GRAF_A3_A14,
        gab: 'R.: $1{,}25\\,\\text{m/s}$',
        res: 'Do início ($0\\,\\text{s}, 0\\,\\text{m}$) ao final ($40\\,\\text{s}, 50\\,\\text{m}$): $v_m = \\frac{50 - 0}{40 - 0} = 1{,}25\\,\\text{m/s}$.'
      }
    ],

    situacoesProblema: [
      {
        id: 'sp-a2-1',
        tag: 'SP1 • Logística JIT (A2SP1)',
        titulo: 'Atraso de Carga Crítica sob Tempestade',
        bloom: 'Análise & Avaliação',
        texto: 'A unidade industrial de fertilizantes em que você estagia opera no modelo <em>Just-in-Time (JIT)</em>, onde o armazenamento de matéria-prima é minimizado para reduzir custos de inventário. Na manhã de hoje, uma carga crítica de enxofre granulado partiu de um terminal portuário com destino à planta de processamento. Qualquer atraso superior a <strong>10 minutos</strong> na janela de descarga resultará na parada de uma linha de produção. O planejamento previa velocidade escalar média de $90\\,\\text{km/h}$.<br><br>Durante o percurso, uma tempestade obrigou o motorista a reduzir a velocidade para $60\\,\\text{km/h}$ durante exatamente $15\\,\\text{min}$, retomando $90\\,\\text{km/h}$ em seguida. Determine o atraso exato gerado e avalie se é legalmente possível recuperar esse tempo nos dois trechos restantes: um de $80\\,\\text{km}$ (limite $80\\,\\text{km/h}$) e outro de $60\\,\\text{km}$ (limite $110\\,\\text{km/h}$). Em seguida, indique se a planta deve ser notificada sobre a quebra da janela.',
        parecer: '<strong>1. Atraso exato:</strong> em $15\\,\\text{min}$ ($0{,}25\\,\\text{h}$) a $60\\,\\text{km/h}$, percorrem-se $15\\,\\text{km}$. A $90\\,\\text{km/h}$, esses mesmos $15\\,\\text{km}$ levariam $15/90 = 1/6\\,\\text{h} = 10\\,\\text{min}$. Logo o atraso é de **$5\\,\\text{min}$** (abaixo do limite crítico de $10\\,\\text{min}$).<br><strong>2. Recuperação legal:</strong> no trecho de $80\\,\\text{km}$ não há margem acima de $80\\,\\text{km/h}$. No trecho de $60\\,\\text{km}$, ir a $110\\,\\text{km/h}$ em vez de $90\\,\\text{km/h}$ economiza $(60/90 - 60/110)\\cdot 60 \\approx 7{,}27\\,\\text{min}$, o que <em>permite</em> recuperar o atraso de $5\\,\\text{min}$ dentro da lei (bastando cerca de $103{,}8\\,\\text{km/h}$).<br><strong>Decisão:</strong> manter a planta em monitoramento, sem parar a linha, pois não houve quebra da janela de $10\\,\\text{min}$.'
      },
      {
        id: 'sp-a2-2',
        tag: 'SP2 • Automação / VAG (A2SP2)',
        titulo: 'Sincronização de VAG com Esteira de 1.000 m',
        bloom: 'Modelagem & Decisão',
        texto: 'Você está configurando um Veículo Autônomo Guiado (VAG) que cruza a trajetória de uma esteira transportadora de $1.000\\,\\text{m}$ movendo-se continuamente a $20\\,\\text{m/s}$. Em um instante crítico, a dianteira da esteira está a $600\\,\\text{m}$ da intersecção e o VAG está a $480\\,\\text{m}$ desse mesmo ponto.<br><br>Modele os dois cenários de segurança (passar <em>antes</em> da chegada da esteira ou <em>após</em> a saída completa da cauda). Avalie as restrições dos motores elétricos do VAG (faixa segura: $12\\,\\text{m/s}$ a $25\\,\\text{m/s}$) e recomende a manobra ótima.',
        parecer: '<strong>Cenário 1 (antes):</strong> $t_1 = 600/20 = 30\\,\\text{s} \\implies v_{\\text{VAG}} > 480/30 = 16\\,\\text{m/s}$ (dentro da faixa de $12\\text{–}25\\,\\text{m/s}$!).<br><strong>Cenário 2 (depois):</strong> $t_2 = (600+1000)/20 = 80\\,\\text{s} \\implies v_{\\text{VAG}} < 480/80 = 6\\,\\text{m/s}$ (<em>abaixo</em> do limite mínimo operacional de $12\\,\\text{m/s}$ dos motores!).<br><strong>Recomendação:</strong> programar a passagem <strong>antes</strong> da esteira, ex.: a $18\\text{–}20\\,\\text{m/s}$, garantindo margem de segurança e menor tempo de ciclo.'
      },
      {
        id: 'sp-a3-1',
        tag: 'SP3 • CCO Ferroviário (A3SP1)',
        titulo: 'Controle de Via Singela: Trem A × Dresina',
        bloom: 'Modelagem & Segurança',
        texto: 'No Centro de Controle de Operações (CCO) de uma linha férrea única, o Trem A ($800\\,\\text{m}$) partiu da posição $10\\,\\text{km}$ em MRU e, após $0{,}5\\,\\text{h}$, passou pelo marco $40\\,\\text{km}$. Em sentido contrário, uma Dresina de inspeção partiu de $100\\,\\text{km}$ e passou por $70\\,\\text{km}$ após $1\\,\\text{h}$.<br><br>Modele a equação horária do Trem A (e sua posição em $t = 2\\,\\text{h}$), determine o instante e a posição exata de encontro e avalie se o cruzamento no pátio de desvio no marco $55\\,\\text{km}$ atende ao protocolo de respiro mínimo de $5\\,\\text{km}$.',
        parecer: '<strong>Trem A:</strong> $v_A = \\frac{40-10}{0{,}5} = 60\\,\\text{km/h} \\implies s_A(t) = 10 + 60t$. Em $t = 2\\,\\text{h}$: $s_A(2) = 130\\,\\text{km}$.<br><strong>Dresina:</strong> $v_D = \\frac{70-100}{1} = -30\\,\\text{km/h} \\implies s_D(t) = 100 - 30t$.<br><strong>Encontro:</strong> $10 + 60t = 100 - 30t \\implies 90t = 90 \\implies t = 1{,}0\\,\\text{h}$ em $s = 70\\,\\text{km}$!<br><strong>Segurança:</strong> quando o Trem A atinge o pátio ($55\\,\\text{km}$, em $t = 0{,}75\\,\\text{h}$), a Dresina está em $s_D = 100 - 22{,}5 = 77{,}5\\,\\text{km}$ — distância de $22{,}5\\,\\text{km}$ (&gt; $5\\,\\text{km}$). Portanto o desvio no km 55 é <strong>viável e seguro</strong>.'
      },
      {
        id: 'sp-a3-2',
        tag: 'SP4 • Indústria 4.0 (A3SP2)',
        titulo: 'Sincronia de Esteira Inteligente e Fluxo B',
        bloom: 'Análise & Otimização',
        texto: 'Um componente de teste parte da marca $10\\,\\text{m}$ e, após $5\\,\\text{s}$ de MRU, atinge $30\\,\\text{m}$. Um segundo fluxo (Fluxo B) é descrito por $S = 60 - 2t$ (no SI).<br><br>Modele o primeiro componente, determine sua posição em $t = 6\\,\\text{s}$ e o instante de encontro com o Fluxo B. Considerando limite máximo de velocidade de $5\\,\\text{m/s}$, proponha qual ajuste de software garante separação temporal mínima de $10\\,\\text{s}$ no ponto de encontro.',
        parecer: '<strong>Fluxo A:</strong> $v_A = \\frac{30-10}{5} = 4\\,\\text{m/s} \\implies s_A(t) = 10 + 4t$. Em $t = 6\\,\\text{s}$: $s_A(6) = 34\\,\\text{m}$.<br><strong>Encontro:</strong> $10 + 4t = 60 - 2t \\implies 6t = 50 \\implies t \\approx 8{,}33\\,\\text{s}$ ($s \\approx 43{,}3\\,\\text{m}$).<br><strong>Limite de velocidade:</strong> $|v_A| = 4\\,\\text{m/s} \\le 5\\,\\text{m/s}$ e $|v_B| = 2\\,\\text{m/s} \\le 5\\,\\text{m/s}$ (ambos dentro do limite!).<br><strong>Ajuste recomendado:</strong> atrasar a inserção (ajustar $s_0$ / instante inicial via software) é mais simples e seguro do que alterar a velocidade nominal da esteira.'
      }
    ],

    /* =====================================================================
       BANCO POR DIFICULDADE — 21 EXERCÍCIOS (DIVISÃO 50% / 30% / 20%)
       11 Básico (~52%) • 6 Intermediário (~29%) • 4 Desafiador (~19%)
       ===================================================================== */
    banco: [
      // --- BÁSICO (11) ---
      { id: 'b1', nivel: 'basico', q: 'Converta a velocidade de $108\\,\\text{km/h}$ para o Sistema Internacional ($\\text{m/s}$).', gab: '$30\\,\\text{m/s}$', res: '$v = \\frac{108}{3{,}6} = 30\\,\\text{m/s}$.' },
      { id: 'b2', nivel: 'basico', q: 'Converta $25\\,\\text{m/s}$ para $\\text{km/h}$.', gab: '$90\\,\\text{km/h}$', res: '$v = 25 \\times 3{,}6 = 90\\,\\text{km/h}$.' },
      { id: 'b3', nivel: 'basico', q: 'Um corredor avança $120\\,\\text{m}$ em linha reta e depois volta $45\\,\\text{m}$ pelo mesmo trajeto. Determine o deslocamento escalar $\\Delta s$ e a distância percorrida $d$.', gab: '$\\Delta s = +75\\,\\text{m}$; $d = 165\\,\\text{m}$', res: '$\\Delta s = 120 - 45 = +75\\,\\text{m}$ e $d = 120 + 45 = 165\\,\\text{m}$.' },
      { id: 'b4', nivel: 'basico', q: 'Dada a função horária $s(t) = 20 - 4t$ (SI), identifique $s_0$, $v$, classifique o movimento e calcule o instante de passagem pela origem.', gab: '$s_0=20\\,\\text{m}$, $v=-4\\,\\text{m/s}$ (retrógrado), $t=5\\,\\text{s}$', res: 'Na origem $s=0 \\implies 20 - 4t = 0 \\implies t = 5\\,\\text{s}$.' },
      { id: 'b5', nivel: 'basico', q: 'Uma moto leva $2\\,\\text{min}$ para atravessar uma ponte a $72\\,\\text{km/h}$. Qual o comprimento aproximado da ponte (tratando a moto como partícula)?', gab: '$2{,}4\\,\\text{km}$ ($2.400\\,\\text{m}$)', res: '$v = 20\\,\\text{m/s}$, $\\Delta t = 120\\,\\text{s} \\implies L = 20 \\times 120 = 2.400\\,\\text{m}$.' },
      { id: 'b6', nivel: 'basico', q: 'Um carro passa pelo marco km $200$ e vê a placa "Posto a $30\\,\\text{min}$", situado no km $245$. Qual a velocidade média prevista?', gab: '$90\\,\\text{km/h}$', res: '$v_m = \\frac{245-200}{0{,}5} = 90\\,\\text{km/h}$.' },
      { id: 'b7', nivel: 'basico', q: 'Um drone ambulância percorre $9\\,\\text{km}$ em $5\\,\\text{min}$. Qual o módulo de sua velocidade média no SI?', gab: '$30\\,\\text{m/s}$', res: '$\\Delta s = 9000\\,\\text{m}$, $\\Delta t = 300\\,\\text{s} \\implies v_m = \\frac{9000}{300} = 30\\,\\text{m/s}$.' },
      { id: 'b8', nivel: 'basico', q: 'Uma partícula passa por $s_1 = 20\\,\\text{m}$ em $t_1 = 5\\,\\text{s}$ e por $s_2 = 60\\,\\text{m}$ em $t_2 = 10\\,\\text{s}$. Calcule $\\Delta s$ e $v_m$.', gab: '$\\Delta s = 40\\,\\text{m}$; $v_m = 8\\,\\text{m/s}$', res: '$\\Delta s = 60 - 20 = 40\\,\\text{m}$; $\\Delta t = 5\\,\\text{s} \\implies v_m = 8\\,\\text{m/s}$.' },
      { id: 'b9', nivel: 'basico', q: 'Dada $s(t) = -50 + 3t$ (SI), qual a posição do móvel em $t = 20\\,\\text{s}$?', gab: '$+10\\,\\text{m}$', res: '$s(20) = -50 + 3(20) = +10\\,\\text{m}$.' },
      { id: 'b10', nivel: 'basico', q: 'Qual é o valor da aceleração escalar de qualquer corpo em Movimento Retilíneo Uniforme (MRU)?', gab: '$a = 0\\,\\text{m/s}^2$', res: 'Por definição, no MRU a velocidade é constante, logo $\\Delta v = 0 \\implies a = 0$.' },
      { id: 'b11', nivel: 'basico', q: 'Em um gráfico $v \\times t$ de um móvel com $v = 12\\,\\text{m/s}$ constante entre $t=0$ e $t=10\\,\\text{s}$, qual o deslocamento obtido pela área?', gab: '$120\\,\\text{m}$', res: '$\\Delta s = \\text{base} \\times \\text{altura} = 10 \\times 12 = 120\\,\\text{m}$.' },

      // --- INTERMEDIÁRIO (6) ---
      { id: 'i1', nivel: 'intermediario', q: 'Um ônibus faz $120\\,\\text{km}$ a $60\\,\\text{km/h}$ e depois $250\\,\\text{km}$ em $3\\,\\text{h}$. Qual a velocidade média total?', gab: '$74\\,\\text{km/h}$', res: '$t_1 = 2\\,\\text{h}$, $t_2 = 3\\,\\text{h} \\implies v_m = \\frac{120+250}{2+3} = 74\\,\\text{km/h}$.' },
      { id: 'i2', nivel: 'intermediario', q: 'Duas esferas $A$ ($s_0=3\\,\\text{cm}$, $v=4\\,\\text{cm/s}$) e $B$ ($s_0=7\\,\\text{cm}$, $v=2\\,\\text{cm/s}$) movem-se no mesmo sentido. Em que posição $A$ alcança $B$?', gab: '$11\\,\\text{cm}$', res: '$3 + 4t = 7 + 2t \\implies t = 2\\,\\text{s} \\implies s = 3 + 4(2) = 11\\,\\text{cm}$.' },
      { id: 'i3', nivel: 'intermediario', q: 'Um trem de $180\\,\\text{m}$ leva $24\\,\\text{s}$ para atravessar completamente uma ponte de $300\\,\\text{m}$. Calcule sua velocidade em $\\text{km/h}$.', gab: '$72\\,\\text{km/h}$', res: '$\\Delta s = 180+300 = 480\\,\\text{m} \\implies v = 20\\,\\text{m/s} = 72\\,\\text{km/h}$.' },
      { id: 'i4', nivel: 'intermediario', q: 'Um motorista estima $90\\,\\text{km/h}$, mas reduz para $60\\,\\text{km/h}$ por $15\\,\\text{min}$ devido à chuva. Qual o aumento no tempo total de viagem?', gab: '$5\\,\\text{min}$', res: 'Na chuva percorre $15\\,\\text{km}$, que levariam $10\\,\\text{min}$ a $90\\,\\text{km/h}$. Atraso: $15 - 10 = 5\\,\\text{min}$.' },
      { id: 'i5', nivel: 'intermediario', q: 'Um veículo percorre $60\\,\\text{km}$ a $60\\,\\text{km/h}$ e depois $60\\,\\text{km}$ a $30\\,\\text{km/h}$. Determine a velocidade média no percurso completo.', gab: '$40\\,\\text{km/h}$', res: 'Média harmônica: $v_m = \\frac{2 \\cdot 60 \\cdot 30}{60+30} = \\frac{3600}{90} = 40\\,\\text{km/h}$.' },
      { id: 'i6', nivel: 'intermediario', q: 'Um gráfico $s \\times t$ é uma reta passando pelos pontos $(2\\,\\text{s}, 14\\,\\text{m})$ e $(7\\,\\text{s}, -1\\,\\text{m})$. Escreva a função horária $s(t)$.', gab: '$s(t) = 20 - 3t$ (SI)', res: '$v = \\frac{-1-14}{7-2} = -3\\,\\text{m/s}$. De $14 = s_0 - 3(2)$, temos $s_0 = 20\\,\\text{m}$.' },

      // --- DESAFIADOR (4) ---
      { id: 'd1', nivel: 'desafiador', q: 'Dois trens (carga de $50\\,\\text{m}$ a $10\\,\\text{m/s}$, distante $200\\,\\text{m}$ de um desvio; passageiros distante $400\\,\\text{m}$ do desvio) vêm em sentidos opostos. Qual a máxima velocidade $v$ do trem de passageiros para evitar colisão?', gab: '$16\\,\\text{m/s}$', res: 'O trem de carga precisa liberar o desvio: $t = \\frac{200 + 50}{10} = 25\\,\\text{s}$. Assim $v_{\\max} = \\frac{400}{25} = 16\\,\\text{m/s}$.' },
      { id: 'd2', nivel: 'desafiador', q: 'Um carro sai às $7\\text{h}$ a $54\\,\\text{km/h}$. Após $1\\,\\text{min}$, outro parte para alcançá-lo em exatamente $3\\,\\text{min}$. Qual deve ser sua velocidade?', gab: '$72\\,\\text{km/h}$', res: 'No encontro, o primeiro viajou $4\\,\\text{min}$ ($s = 54 \\cdot \\frac{4}{60} = 3{,}6\\,\\text{km}$). O segundo faz $3{,}6\\,\\text{km}$ em $3\\,\\text{min}$: $v = \\frac{3{,}6}{3/60} = 72\\,\\text{km/h}$.' },
      { id: 'd3', nivel: 'desafiador', q: 'Um drone voa metade da distância total a $12\\,\\text{m/s}$ e a outra metade a $v_2$. Sabendo que sua velocidade média total foi $16\\,\\text{m/s}$, determine $v_2$.', gab: '$24\\,\\text{m/s}$', res: '$v_m = \\frac{2 v_1 v_2}{v_1 + v_2} \\implies 16 = \\frac{24 v_2}{12 + v_2} \\implies 192 + 16v_2 = 24v_2 \\implies v_2 = 24\\,\\text{m/s}$.' },
      { id: 'd4', nivel: 'desafiador', q: 'Um veículo percorre $1/3$ do trajeto a $90\\,\\text{km/h}$, $1/3$ a $45\\,\\text{km/h}$ e o último $1/3$ a $30\\,\\text{km/h}$. Determine a velocidade média no trajeto total.', gab: '$45\\,\\text{km/h}$', res: 'Média harmônica de 3 trechos iguais: $v_m = \\frac{3}{\\frac{1}{90}+\\frac{1}{45}+\\frac{1}{30}} = \\frac{3}{\\frac{1+2+3}{90}} = \\frac{270}{6} = 45\\,\\text{km/h}$.' }
    ]
  };
})();
