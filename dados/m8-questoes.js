/* =========================================================================
   CFIS — M8 Banco de Questões (Força de Atrito & Plano Inclinado)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  window.M8_QUESTOES = {
    codigo: 'M8',
    titulo: 'Força de Atrito & Plano Inclinado',
    senhaProfessor: 'cfis',

    professor: [
      { id: 'm8p1', origem: 'Exercício 1 (A10EP1)', enunciado: 'Uma rampa lisa inclinada de $37^\\circ$ tem $12\\,\\text{m}$ de comprimento. Um bloco de $1{,}0\\,\\text{kg}$ parte do repouso ($g=10$, $\\sin 37^\\circ=0{,}6$). Ache (a) $F_R$, (b) $a$ e (c) o tempo $t$.', gab: '$6{,}0\\,\\text{N}$; $6{,}0\\,\\text{m/s}^2$; $2{,}0\\,\\text{s}$', res: '$F_R = 10(0{,}6) = 6\\,\\text{N}$; $a = 6\\,\\text{m/s}^2$; $12 = 3t^2 \\implies t = 2\\,\\text{s}$.' },
      { id: 'm8p2', origem: 'Exercício 2 (A10EP2)', enunciado: 'Bloco $m_1 = 50\\,\\text{kg}$ em plano inclinado liso de $30^\\circ$ ligado por polia a $m_2 = 30\\,\\text{kg}$ pendente ($g=10$). Ache (a) $a$ e (b) $T$.', gab: '$0{,}625\\,\\text{m/s}^2$ e $281{,}25\\,\\text{N}$', res: '$P_2 = 300$, $P_{1x} = 250 \\implies a = 50/80 = 0{,}625\\,\\text{m/s}^2$; $T = 300 - 30(0{,}625) = 281{,}25\\,\\text{N}$.' },
      { id: 'm8p3', origem: 'Exercício 3 (A10EP3)', enunciado: 'Bloco de $10\\,\\text{kg}$ ($\\mu_e=0{,}5$, $\\mu_c=0{,}3$, $g=10$). Analise o estado para $F = 0, 20, 50, 60\\,\\text{N}$ (do repouso) e $35, 30\\,\\text{N}$ (já em movimento).', gab: 'Parado ($0,20$); Iminência ($50$); Acel. $3\\,\\text{m/s}^2$ ($60$); Acel. $0{,}5\\,\\text{m/s}^2$ ($35$); MRU ($30$)', res: 'Limiar estático $= 50\\,\\text{N}$; atrito cinético constante $= 30\\,\\text{N}$.' },
      { id: 'm8p4', origem: 'Exercício 4 (A10EP4)', enunciado: 'Caixa de $40\\,\\text{kg}$ é empurrada por $160\\,\\text{N}$ ao longo de $9\\,\\text{m}$ ($\\mu_c = 0{,}20$, $g=10$). Ache a velocidade final.', gab: '$6{,}0\\,\\text{m/s}$', res: '$F_{at} = 80\\,\\text{N}$; $a = 80/40 = 2\\,\\text{m/s}^2$; $v = \\sqrt{2(2)(9)} = 6\\,\\text{m/s}$.' },
      { id: 'm8p5', origem: 'Exercício 5 (A10EP6)', enunciado: 'Bloco de $3{,}0\\,\\text{kg}$ é pressionado contra parede vertical ($\\mu_e=0{,}20$, $\\mu_c=0{,}15$, $g=10$). Que força $F$ mantém descida em equilíbrio dinâmico (MRU)?', gab: '$200\\,\\text{N}$', res: '$\\mu_c F = P \\implies 0{,}15 F = 30 \\implies F = 200\\,\\text{N}$.' },
      { id: 'm8p6', origem: 'Exercício 6 (A10EP8)', enunciado: 'Dois blocos de peso $10\\,\\text{N}$ cada ($A$ no plano $30^\\circ$ com $\\mu=0{,}2$ e $B$ pendente). Use $\\sin 30^\\circ=0{,}50$, $\\cos 30^\\circ=0{,}86$. Ache $a$ e $T$.', gab: '$a = 1{,}64\\,\\text{m/s}^2$ e $T = 8{,}36\\,\\text{N}$', res: '$P_B = 10$, $P_{Ax} = 5$, $F_{at} = 1{,}72 \\implies a = 3{,}28/2 = 1{,}64\\,\\text{m/s}^2$.' }
    ],

    aluno: [
      { id: 'm8a1', origem: 'Exercício 1 (A10EA1)', enunciado: 'Bloco $m_A = 3\\,\\text{kg}$ em plano liso de $30^\\circ$ ligado a $m_B = 2\\,\\text{kg}$ pendente ($g=10$). Calcule $a$ e $T$.', gab: '$1\\,\\text{m/s}^2$ e $18\\,\\text{N}$', res: '$P_B = 20$, $P_{Ax} = 15 \\implies a = 5/5 = 1\\,\\text{m/s}^2$; $T = 20 - 2 = 18\\,\\text{N}$.' },
      { id: 'm8a2', origem: 'Exercício 2 (A10EA2)', enunciado: 'Corpo de $50\\,\\text{kg}$ sobe rampa lisa ($\\sin\\theta=0{,}6$) com $a = 2\\,\\text{m/s}^2$ ($g=10$). Qual o módulo de $F$?', gab: '$400\\,\\text{N}$', res: '$F = P_x + ma = 300 + 100 = 400\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8a3', origem: 'Exercício 3 (A10EA3)', enunciado: 'Carregador leva $400\\,\\text{N}$ a $1{,}5\\,\\text{m}$ de altura usando rampa lisa de $3{,}0\\,\\text{m}$. Qual a força mínima?', gab: '$200\\,\\text{N}$', res: '$F = 400\\cdot(1{,}5/3{,}0) = 200\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8a4', origem: 'Exercício 4 (A10EA4)', enunciado: 'Um bloco entra em iminência de deslizar a $60^\\circ$. Qual é o coeficiente de atrito estático $\\mu_e$?', gab: '$\\mu_e \\approx 1{,}73$', res: '$\\mu_e = \\tan 60^\\circ = \\sqrt{3} \\approx 1{,}73$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8a5', origem: 'Exercício 5 (A10EA5)', enunciado: 'Carro de $1\\,000\\,\\text{kg}$ a $72\\,\\text{km/h}$ freia até parar em $50\\,\\text{m}$ ($g=10$). Calcule $F_{at}$, $t$ e $\\mu$.', gab: '$4\\,000\\,\\text{N}$, $5\\,\\text{s}$ e $0{,}4$', res: '$v_0 = 20\\,\\text{m/s} \\implies a = -4\\,\\text{m/s}^2$; $F = 4\\,000\\,\\text{N}$; $t = 5\\,\\text{s}$; $\\mu = 0{,}4$.' },
      { id: 'm8a6', origem: 'Exercício 6 (A10EA7)', enunciado: 'Blocos $A$ ($2\\,\\text{kg}$) e $B$ ($1\\,\\text{kg}$) unidos no horizontal sob $F = 18\\,\\text{N}$ em velocidade constante ($g=10$). Ache $\\mu$ e $T$.', gab: '$\\mu = 0{,}6$ e $T = 12\\,\\text{N}$', res: '$\\mu(30) = 18 \\implies \\mu = 0{,}6$; $T = 0{,}6(20) = 12\\,\\text{N}$.' },
      { id: 'm8a7', origem: 'Exercício 7 (A10EA10)', enunciado: 'Qual a aceleração máxima de uma caminhonete para que uma caixa de maçãs ($\\mu_e = 0{,}40$, $g=10$) não escorregue?', gab: '$4\\,\\text{m/s}^2$', res: '$a_{\\max} = \\mu_e g = 4\\,\\text{m/s}^2$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8a8', origem: 'Exercício 8 (A10EA11)', enunciado: 'Um bloco desliza a $20\\,\\text{m/s}$ sobre piso liso e entra em região áspera ($\\mu_c = 0{,}4$, $g=10$). Quanto percorre até parar?', gab: '$50\\,\\text{m}$', res: '$d = v_0^2/(2\\mu_c g) = 400/8 = 50\\,\\text{m}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' }
    ],

    situacoesProblema: [
      {
        id: 'm8sp1', tag: 'SP1 • Logística Industrial (M8SP1)', titulo: 'Rampa de Escoamento de Insumos (37°, 12 m)', bloom: 'Análise & Decisão',
        texto: 'Recipientes de $50\\,\\text{kg}$ descem uma rampa de $37^\\circ$ e $12\\,\\text{m}$ ($\\mu_e = 0{,}40$, $\\mu_c = 0{,}30$, $g = 10$). O recipiente inicia o movimento sozinho? Calcule $a$ e $v_{\\text{base}}$. Sabendo que a esteira suporta até $8\\,\\text{m/s}$, proponha uma solução técnica.',
        parecer: '$P_x = 300\\,\\text{N}$ e $F_{at,e,\\max} = 0{,}40(400) = 160\\,\\text{N}$ $\\implies$ <strong>inicia sozinho!</strong><br>$F_{at,c} = 120\\,\\text{N} \\implies a = (300 - 120)/50 = \\mathbf{3{,}6\\,\\text{m/s}^2}$ e $v = \\sqrt{2(3{,}6)(12)} \\approx \\mathbf{9{,}3\\,\\text{m/s}} > 8\\,\\text{m/s}$ (<strong>acima do limite!</strong>).<br>Solução: reduzir o ângulo para $\\theta \\le 33^\\circ$ ou revestir a rampa com material de maior $\\mu_c$ ($\\ge 0{,}42$).'
      },
      {
        id: 'm8sp2', tag: 'SP2 • Transporte & Acessibilidade (M8SP2)', titulo: 'Escorregamento de Módulo na Carroceria & NBR 9050', bloom: 'Avaliação & Projeto',
        texto: 'Um módulo de controle elétrico segue numa carroceria com $\\mu_e = 0{,}40$ e $\\mu_c = 0{,}25$ ($g = 10$). Qual a aceleração máxima sem escorregar? A $20\\,\\text{m/s}$, se deslizar, quanto percorre até parar? É melhor adicionar lastro (mais peso) ou usar mantas de borracha (maior $\\mu_e$) para suportar acelerações $50\\%$ maiores?',
        parecer: '$a_{\\max} = \\mu_e g = \\mathbf{4{,}0\\,\\text{m/s}^2}$. Frenagem no atrito cinético: $d = 20^2/(2\\cdot 2{,}5) = \\mathbf{80\\,\\text{m}}$.<br>Diretriz: <strong>usar mantas de borracha</strong> ($\\mu_e \\ge 0{,}60$), pois adicionar lastro <strong>não altera</strong> $a_{\\max} = \\mu_e g$ e ainda sobrecarrega o veículo.'
      }
    ],

    banco: [
      { id: 'm8b1', nivel: 'basico', q: 'Em superfície horizontal sem inclinação, quanto vale a força normal?', gab: '$N = mg$', res: 'Equilíbrio vertical sem forças extras. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b2', nivel: 'basico', q: 'Qual é a unidade do coeficiente de atrito $\\mu$?', gab: 'Adimensional', res: 'Razão entre duas forças ($F_{at}/N$). (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b3', nivel: 'basico', q: 'Entre as mesmas superfícies, qual é maior: $\\mu_e$ ou $\\mu_c$?', gab: '$\\mu_e > \\mu_c$', res: 'Iniciar o movimento exige mais força que mantê-lo. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b4', nivel: 'basico', q: 'No plano inclinado, qual componente puxa o bloco rampa abaixo?', gab: '$mg\\sin\\theta$', res: 'Projeção do peso paralela à rampa. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b5', nivel: 'basico', q: 'No plano inclinado, quanto vale a força normal $N$?', gab: '$mg\\cos\\theta$', res: 'Equilibra $P_y$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b6', nivel: 'basico', q: 'Qual a relação entre $\\mu_e$ e o ângulo limite $\\theta_{\\lim}$?', gab: '$\\mu_e = \\tan\\theta_{\\lim}$', res: '$mg\\sin\\theta = \\mu_e mg\\cos\\theta$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b7', nivel: 'basico', q: 'Bloco de $10\\,\\text{kg}$ ($\\mu_e = 0{,}5$, $g=10$). Qual o atrito estático máximo?', gab: '$50\\,\\text{N}$', res: '$0{,}5\\cdot 100 = 50\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b8', nivel: 'basico', q: 'Se $F = 20\\,\\text{N}$ e $F_{at,e,\\max} = 50\\,\\text{N}$, quanto vale o atrito real?', gab: '$20\\,\\text{N}$', res: 'O atrito estático equilibra a força aplicada. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b9', nivel: 'basico', q: 'Qual a aceleração em um plano inclinado liso (sem atrito)?', gab: '$g\\sin\\theta$', res: 'Independe da massa do bloco. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b10', nivel: 'basico', q: 'Qual a inclinação máxima aproximada pela norma NBR 9050?', gab: '$8{,}33\\%$', res: 'Garante acessibilidade e baixo esforço ($P_x$). (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8b11', nivel: 'basico', q: 'Uma balança inclinada sobre uma rampa marca mais ou menos que o peso real?', gab: 'Menos que o peso real', res: 'Ela lê $N = P\\cos\\theta < P$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },

      { id: 'm8i1', nivel: 'intermediario', q: 'Bloco $10\\,\\text{kg}$ ($\\mu_e=0{,}5$, $\\mu_c=0{,}3$), puxado com $F=60\\,\\text{N}$. Ache $a$.', gab: '$3\\,\\text{m/s}^2$', res: '$(60-30)/10 = 3\\,\\text{m/s}^2$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8i2', nivel: 'intermediario', q: 'Carro a $20\\,\\text{m/s}$ freia com $\\mu_c = 0{,}4$ ($g=10$). Qual a distância de parada?', gab: '$50\\,\\text{m}$', res: '$d = 400/(2\\cdot 4) = 50\\,\\text{m}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8i3', nivel: 'intermediario', q: 'Carregador usa rampa lisa de $3\\,\\text{m}$ para vencer $1{,}5\\,\\text{m}$ com $400\\,\\text{N}$. Ache a força mínima.', gab: '$200\\,\\text{N}$', res: '$400\\cdot(1{,}5/3) = 200\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8i4', nivel: 'intermediario', q: 'Qual a aceleração máxima de uma caminhonete para uma caixa ($\\mu_e=0{,}4$) não escorregar?', gab: '$4\\,\\text{m/s}^2$', res: '$a_{\\max} = \\mu_e g = 4\\,\\text{m/s}^2$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8i5', nivel: 'intermediario', q: 'Bloco de $50\\,\\text{kg}$ sobe rampa lisa ($\\sin\\theta=0{,}6$) a $a = 2\\,\\text{m/s}^2$. Ache $F$.', gab: '$400\\,\\text{N}$', res: '$F = 300 + 100 = 400\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8i6', nivel: 'intermediario', q: 'Se um bloco entra na iminência de deslizar a $60^\\circ$, quanto vale $\\mu_e$?', gab: '$1{,}73$', res: '$\\tan 60^\\circ = \\sqrt{3} \\approx 1{,}73$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },

      { id: 'm8d1', nivel: 'desafiador', q: 'SP1 ($37^\\circ$, $12\\,\\text{m}$, $\\mu_c=0{,}30$). Qual a velocidade na base ($g=10$)?', gab: '$9{,}3\\,\\text{m/s}$', res: '$a = 3{,}6\\,\\text{m/s}^2 \\implies v = \\sqrt{86{,}4} \\approx 9{,}3\\,\\text{m/s}$.' },
      { id: 'm8d2', nivel: 'desafiador', q: 'Bloco de $3\\,\\text{kg}$ contra parede vertical ($\\mu_c=0{,}15$, $g=10$) em MRU. Ache $F$.', gab: '$200\\,\\text{N}$', res: '$F = 30/0{,}15 = 200\\,\\text{N}$. (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' },
      { id: 'm8d3', nivel: 'desafiador', q: 'A10EA1: $m_A=3\\,\\text{kg}$ ($30^\\circ$ liso) e $m_B=2\\,\\text{kg}$ pendente. Qual a tração $T$?', gab: '$18\\,\\text{N}$', res: '$a = 1\\,\\text{m/s}^2 \\implies T = 20 - 2 = 18\\,\\text{N}$.' },
      { id: 'm8d4', nivel: 'desafiador', q: 'Para dobrar a aceleração máxima sem escorregar uma carga na carroceria, o que se deve fazer?', gab: 'Dobrar o coeficiente $\\mu_e$', res: '$a_{\\max} = \\mu_e g$ independe da massa! (Teste sempre o limiar estático $f_{e,\\max} = \\mu_e N$ antes de usar atrito cinético $\\mu_c N$.)' }
    ]
  };
})();
