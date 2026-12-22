/* =========================================================================
   CFIS — M7 Banco de Questões (Leis de Newton, Blocos, Polias e Hooke)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  window.M7_QUESTOES = {
    codigo: 'M7',
    titulo: 'Leis de Newton, Sistemas de Blocos, Polias e Lei de Hooke',
    senhaProfessor: 'cfis',

    professor: [
      { id: 'm7p1', origem: 'Exercício 1 (A8EP1)', enunciado: 'Considerando a 1ª lei de Newton, pode-se afirmar que ela se aplica tanto a objetos em movimento quanto em repouso? Explique.', gab: 'Sim — $\\vec{F}_R = \\vec{0}$ preserva tanto o repouso quanto o MRU.', res: 'Inércia é a resistência à mudança do estado de movimento (repouso ou velocidade vetorial constante).' },
      { id: 'm7p2', origem: 'Exercício 2 (A8EP3)', enunciado: 'Uma gota de chuva atinge $150\\,\\text{m}$ de altura com $v = 7\\,\\text{m/s}$, quando a resultante passa a ser nula. Com que velocidade e em quanto tempo chega ao solo?', gab: '$7\\,\\text{m/s}$ e $21{,}4\\,\\text{s}$', res: '$\\vec{F}_R = \\vec{0} \\implies$ MRU: $t = 150/7 \\approx 21{,}4\\,\\text{s}$.' },
      { id: 'm7p3', origem: 'Exercício 3 (A8EP4)', enunciado: 'Sobre uma partícula agem forças de $6\\,\\text{N}$ e $8\\,\\text{N}$. Ache $F_R$ quando: (a) mesmo sentido; (b) sentidos opostos; (c) perpendiculares; (d) $60^\\circ$ entre si.', gab: '$14\\,\\text{N}$; $2\\,\\text{N}$; $10\\,\\text{N}$; $\\sqrt{148} \\approx 12{,}2\\,\\text{N}$', res: 'Lei dos cossenos: $F_R = \\sqrt{36 + 64 + 96\\cos\\theta}$.' },
      { id: 'm7p4', origem: 'Exercício 4 (A8EP7)', enunciado: 'Dois blocos $A$ ($10\\,\\text{kg}$) e $B$ ($20\\,\\text{kg}$), ligados por fio, sofrem $F = 60\\,\\text{N}$ em $B$ (sem atrito). Qual a tração $T$ no fio?', gab: '$20\\,\\text{N}$', res: '$a = 60/30 = 2\\,\\text{m/s}^2 \\implies T = 10\\cdot 2 = 20\\,\\text{N}$.' },
      { id: 'm7p5', origem: 'Exercício 5 (A8EP8)', enunciado: 'Blocos em contato ($m_1 = 3{,}0\\,\\text{kg}$, $m_2 = 2{,}0\\,\\text{kg}$) sob $F = 20\\,\\text{N}$ (sem atrito). Ache a força de contato se $F$ atua (a) em $m_1$; (b) em $m_2$.', gab: '(a) $8{,}0\\,\\text{N}$; (b) $12\\,\\text{N}$', res: '$a = 4\\,\\text{m/s}^2$; (a) $2\\cdot 4 = 8\\,\\text{N}$; (b) $3\\cdot 4 = 12\\,\\text{N}$.' },
      { id: 'm7p6', origem: 'Exercício 6 (A8EP9)', enunciado: 'Um corpo de $5\\,\\text{kg}$ segue $S = 3t^2 + 2t + 1$ (SI). Qual o módulo da força resultante?', gab: '$30\\,\\text{N}$', res: '$a = 6\\,\\text{m/s}^2 \\implies F_R = 5\\cdot 6 = 30\\,\\text{N}$.' },
      { id: 'm7p7', origem: 'Exercício 7 (A9EP3)', enunciado: 'Na máquina de Atwood ($m_A = 3\\,\\text{kg}$, $m_B = 1\\,\\text{kg}$, $g = 10\\,\\text{m/s}^2$), calcule $a$ e $T$.', gab: '$a = 5\\,\\text{m/s}^2$ e $T = 15\\,\\text{N}$', res: '$a = (30-10)/4 = 5\\,\\text{m/s}^2$; $T = 1(10+5) = 15\\,\\text{N}$.' },
      { id: 'm7p8', origem: 'Exercício 8 (A9EP9)', enunciado: 'Um homem de $80\\,\\text{kg}$ está sobre uma balança em elevador descendo acelerado a $2\\,\\text{m/s}^2$ ($g = 10\\,\\text{m/s}^2$). Qual a leitura?', gab: '$640\\,\\text{N}$', res: '$N = 80(10 - 2) = 640\\,\\text{N}$.' }
    ],

    aluno: [
      { id: 'm7a1', origem: 'Exercício 1 (A8EA3)', enunciado: 'Uma paraquedista ($80\\,\\text{kg}$) desce a velocidade constante de $4\\,\\text{m/s}$ ($g=10\\,\\text{m/s}^2$). Qual a força de resistência do ar?', gab: '$800\\,\\text{N}$', res: 'Velocidade constante $\\implies F_{ar} = P = 800\\,\\text{N}$.' },
      { id: 'm7a2', origem: 'Exercício 2 (A8EA4)', enunciado: 'Um carro de $1\\,200\\,\\text{kg}$ acelera de $0$ a $108\\,\\text{km/h}$ em $30\\,\\text{s}$. Qual a força resultante?', gab: '$1\\,200\\,\\text{N}$', res: '$108/3{,}6 = 30\\,\\text{m/s} \\implies a = 1\\,\\text{m/s}^2 \\implies F_R = 1\\,200\\,\\text{N}$.' },
      { id: 'm7a3', origem: 'Exercício 3 (A8EA5)', enunciado: 'Uma partícula de $10\\,\\text{kg}$ sofre forças perpendiculares de $3{,}0\\,\\text{N}$ e $4{,}0\\,\\text{N}$. Determine sua aceleração.', gab: '$0{,}5\\,\\text{m/s}^2$', res: '$F_R = 5\\,\\text{N} \\implies a = 5/10 = 0{,}5\\,\\text{m/s}^2$.' },
      { id: 'm7a4', origem: 'Exercício 4 (A8EA6)', enunciado: 'Blocos $A$ ($5{,}0\\,\\text{kg}$) e $B$ ($2{,}0\\,\\text{kg}$) em contato liso recebem $F = 21\\,\\text{N}$ em $A$. Qual a força de contato?', gab: '$6\\,\\text{N}$', res: '$a = 21/7 = 3\\,\\text{m/s}^2$; $C = 2\\cdot 3 = 6\\,\\text{N}$.' },
      { id: 'm7a5', origem: 'Exercício 5 (A8EA9)', enunciado: 'Dois blocos idênticos ligados por fio que resiste no máximo a $20\\,\\text{N}$. Qual a força máxima $F$ em um deles?', gab: '$40\\,\\text{N}$', res: '$T = F/2 \\le 20 \\implies F \\le 40\\,\\text{N}$.' },
      { id: 'm7a6', origem: 'Exercício 6 (A8EA11)', enunciado: 'Uma locomotiva puxa $3$ vagões de $10\\,\\text{t}$ cada com $a = 2{,}0\\,\\text{m/s}^2$. Ache a tração entre o $1^\\circ$ e o $2^\\circ$ vagões.', gab: '$40\\,\\text{kN}$', res: '$T = (20\\,000)(2) = 40\\,000\\,\\text{N} = 40\\,\\text{kN}$.' },
      { id: 'm7a7', origem: 'Exercício 7 (A9EA1)', enunciado: 'Um viajante de $70\\,\\text{kg}$ está na Terra ($10$), Lua ($1{,}67$) e Júpiter ($25{,}90\\,\\text{m/s}^2$). Ache os pesos e massas.', gab: '$700\\,\\text{N}$, $116{,}9\\,\\text{N}$, $1\\,813\\,\\text{N}$; massa sempre $70\\,\\text{kg}$', res: '$P = mg$; a massa é propriedade intrínseca.' },
      { id: 'm7a8', origem: 'Exercício 8 (A9EA7)', enunciado: 'Elevador de $500\\,\\text{kg}$ ($g=10$): ache $T$ quando (a) sobe cte; (b) sobe acel. $2$; (c) sobe retard. $2$; (d) desce retard. $2\\,\\text{m/s}^2$.', gab: '$5\\,000$; $6\\,000$; $4\\,000$; $6\\,000\\,\\text{N}$', res: 'Aceleração p/ cima soma ($+2$); p/ baixo subtrai ($-2$).' }
    ],

    situacoesProblema: [
      {
        id: 'm7sp1', tag: 'SP1 • Construção Civil (M7SP1)', titulo: 'Elevador de Carga em Obra — Fadiga do Cabo (7 000 N)', bloom: 'Análise & Segurança',
        texto: 'Um elevador de obra ($m = 500\\,\\text{kg}$, $g = 10\\,\\text{m/s}^2$) sobe em MRU, sobe acelerado a $2\\,\\text{m/s}^2$ e desce retardado a $2\\,\\text{m/s}^2$. Calcule $T$ nos três casos. Sabendo que o cabo tem limite de fadiga de $7\\,000\\,\\text{N}$, avalie se suporta uma subida acelerada com carga extra de $100\\,\\text{kg}$.',
        parecer: 'MRU: $T = \\mathbf{5\\,000\\,\\text{N}}$. Subida acelerada e descida retardada: $T = 500(10 + 2) = \\mathbf{6\\,000\\,\\text{N}}$.<br>Com $+100\\,\\text{kg}$ ($600\\,\\text{kg}$): $T = 600(12) = \\mathbf{7\\,200\\,\\text{N}} > 7\\,000\\,\\text{N}$ (<strong>inseguro!</strong> Exige reduzir a aceleração ou trocar o cabo).'
      },
      {
        id: 'm7sp2', tag: 'SP2 • ODS 9 • TBL Mars 2020 & Homem-Aranha (M7SP2)', titulo: 'Aterrissagem Autônoma em Calisto & Força Impulsiva', bloom: 'Modelagem & Decisão',
        texto: 'Um módulo lunar aproxima-se de Calisto: com empuxo de $3\\,260\\,\\text{N}$ desce a velocidade constante; com $2\\,200\\,\\text{N}$ desce acelerado a $0{,}4\\,\\text{m/s}^2$. Determine a massa e a gravidade local. Se o limite de impacto for $2\\,\\text{m/s}$ em queda livre total, qual a altura máxima segura?',
        parecer: '$P = 3\\,260\\,\\text{N}$; $3260 - 2200 = m(0{,}4) \\implies m = \\mathbf{2\\,650\\,\\text{kg}}$ e $g = 3260/2650 \\approx \\mathbf{1{,}23\\,\\text{m/s}^2}$.<br>Altura máxima: $h = v^2/(2g) = 4/(2{,}46) \\approx \\mathbf{1{,}63\\,\\text{m}}$. Na Lua ($g=1{,}6$), o peso é $4\\,240\\,\\text{N} > 3\\,260\\,\\text{N}$ (motor insuficiente!).'
      }
    ],

    banco: [
      { id: 'm7b1', nivel: 'basico', q: 'Se $\\vec{F}_R = \\vec{0}$ sobre um corpo em movimento, o que ocorre?', gab: 'Mantém velocidade constante (MRU)', res: '1ª Lei de Newton (inércia).' },
      { id: 'm7b2', nivel: 'basico', q: 'Como se expressa $1\\,\\text{N}$ em unidades fundamentais do SI?', gab: '$\\text{kg}\\cdot\\text{m/s}^2$', res: '$F = ma \\implies \\text{kg}\\cdot\\text{m/s}^2$.' },
      { id: 'm7b3', nivel: 'basico', q: 'Um corpo de $4\\,\\text{kg}$ acelera a $3\\,\\text{m/s}^2$. Quanto vale $F_R$?', gab: '$12\\,\\text{N}$', res: '$F_R = 4\\cdot 3 = 12\\,\\text{N}$.' },
      { id: 'm7b4', nivel: 'basico', q: 'Na Lua ($g = 1{,}6\\,\\text{m/s}^2$), qual a massa de um astronauta de $70\\,\\text{kg}$?', gab: '$70\\,\\text{kg}$', res: 'A massa não muda com a gravidade.' },
      { id: 'm7b5', nivel: 'basico', q: 'Um par ação e reação atua sempre em quais corpos?', gab: 'Corpos diferentes', res: '3ª Lei de Newton: nunca se anulam no mesmo corpo.' },
      { id: 'm7b6', nivel: 'basico', q: 'Uma mola de $k = 100\\,\\text{N/m}$ recebe $20\\,\\text{N}$. Qual sua deformação?', gab: '$0{,}20\\,\\text{m}$', res: '$\\Delta x = 20/100 = 0{,}20\\,\\text{m}$.' },
      { id: 'm7b7', nivel: 'basico', q: 'Qual força é medida diretamente pela balança dentro de um elevador?', gab: 'Força Normal ($N$)', res: 'Indica a reação de apoio.' },
      { id: 'm7b8', nivel: 'basico', q: 'Um paraquedista em velocidade terminal constante tem qual $F_R$?', gab: '$0\\,\\text{N}$', res: 'MRU implica força resultante nula.' },
      { id: 'm7b9', nivel: 'basico', q: 'A massa é uma medida quantitativa de qual propriedade?', gab: 'Inércia', res: 'Maior massa significa maior resistência à mudança de velocidade.' },
      { id: 'm7b10', nivel: 'basico', q: 'Em colisão frontal entre carro e caminhão, qual recebe maior força de impacto?', gab: 'Ambos recebem força de mesma intensidade', res: 'Pela 3ª Lei, $|\\vec{F}_{AB}| = |\\vec{F}_{BA}|$.' },
      { id: 'm7b11', nivel: 'basico', q: 'No gráfico $F \\times \\Delta x$ de uma mola linear, o que vale a inclinação?', gab: 'Constante elástica $k$', res: '$F = k\\Delta x \\implies$ inclinação $= k$.' },

      { id: 'm7i1', nivel: 'intermediario', q: 'Forças perpendiculares de $3\\,\\text{N}$ e $4\\,\\text{N}$ em $10\\,\\text{kg}$ produzem qual aceleração?', gab: '$0{,}5\\,\\text{m/s}^2$', res: '$F_R = 5\\,\\text{N} \\implies a = 0{,}5\\,\\text{m/s}^2$.' },
      { id: 'm7i2', nivel: 'intermediario', q: 'Blocos $A(10\\,\\text{kg})$ e $B(20\\,\\text{kg})$ puxados por $60\\,\\text{N}$ em $B$. Qual a tração $T$?', gab: '$20\\,\\text{N}$', res: '$a = 2\\,\\text{m/s}^2$; $T = 10\\cdot 2 = 20\\,\\text{N}$.' },
      { id: 'm7i3', nivel: 'intermediario', q: 'Elevador de $500\\,\\text{kg}$ sobe acelerado a $2\\,\\text{m/s}^2$ ($g=10$). Qual a tração?', gab: '$6\\,000\\,\\text{N}$', res: '$T = 500(10+2) = 6\\,000\\,\\text{N}$.' },
      { id: 'm7i4', nivel: 'intermediario', q: 'Carro de $1\\,200\\,\\text{kg}$ vai de $0$ a $108\\,\\text{km/h}$ em $30\\,\\text{s}$. Ache $F_R$.', gab: '$1\\,200\\,\\text{N}$', res: '$a = 1\\,\\text{m/s}^2 \\implies F_R = 1\\,200\\,\\text{N}$.' },
      { id: 'm7i5', nivel: 'intermediario', q: 'Uma mola deforma $15\\,\\text{cm}$ sob $30\\,\\text{N}$. Qual sua constante $k$?', gab: '$200\\,\\text{N/m}$', res: '$k = 30/0{,}15 = 200\\,\\text{N/m}$.' },
      { id: 'm7i6', nivel: 'intermediario', q: 'Na máquina de Atwood com $m_1 = 3\\,\\text{kg}$ e $m_2 = 1\\,\\text{kg}$ ($g=10$), ache $a$.', gab: '$5\\,\\text{m/s}^2$', res: '$a = (30-10)/4 = 5\\,\\text{m/s}^2$.' },

      { id: 'm7d1', nivel: 'desafiador', q: 'Corpo de $5\\,\\text{kg}$ segue $S = 3t^2 + 2t + 1$ (SI). Qual o módulo de $F_R$?', gab: '$30\\,\\text{N}$', res: '$a = 6\\,\\text{m/s}^2 \\implies F_R = 30\\,\\text{N}$.' },
      { id: 'm7d2', nivel: 'desafiador', q: 'Três vagões de $10\\,\\text{t}$ aceleram a $2\\,\\text{m/s}^2$. Qual a tração entre o $1^\\circ$ e o $2^\\circ$?', gab: '$40\\,\\text{kN}$', res: '$T = 20\\,000\\cdot 2 = 40\\,\\text{kN}$.' },
      { id: 'm7d3', nivel: 'desafiador', q: 'Rebocador puxa barcaças de $30\\,\\text{t}$ e $20\\,\\text{t}$. Cabo II suporta $8\\times 10^4\\,\\text{N}$. Qual $a_{\\max}$?', gab: '$4\\,\\text{m/s}^2$', res: '$80\\,000 / 20\\,000 = 4\\,\\text{m/s}^2$.' },
      { id: 'm7d4', nivel: 'desafiador', q: 'Elevador ($500\\,\\text{kg}$) com $+100\\,\\text{kg}$ sobe a $+2\\,\\text{m/s}^2$. Ache $T$ e avalie o limite de $7\\,000\\,\\text{N}$.', gab: '$7\\,200\\,\\text{N}$ (inseguro)', res: '$T = 600\\cdot 12 = 7\\,200\\,\\text{N} > 7\\,000\\,\\text{N}$.' }
    ]
  };
})();
