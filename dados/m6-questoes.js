/* =========================================================================
   CFIS — Módulo M6 • Vetores & Lançamento Oblíquo
   Baseado em referencias/listas/Aula 7 - Lançamento obliquo.pdf
   Exercícios do Professor, Aluno, SP1/SP2 e Banco (21: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M6_QUESTOES = {
    professor: [
      { id: 'm6p1', origem: 'Exercício 1 (A7EP1)', enunciado: 'Um projétil é lançado do solo com $v_0 = 20\\,\\text{m/s}$ formando $30^\\circ$ com a horizontal ($g = 10\\,\\text{m/s}^2$). Determine: (a) $v_{0x}$ e $v_{0y}$, (b) tempo total de voo, (c) altura máxima e (d) alcance horizontal.', gab: '$17{,}3\\,\\text{m/s}$ e $10\\,\\text{m/s}$; $2\\,\\text{s}$; $5\\,\\text{m}$; $34{,}6\\,\\text{m}$', res: '$v_{0y}=10 \\implies t=2\\,\\text{s}$, $H=5\\,\\text{m}$; $A=17{,}32\\cdot 2 = 34{,}6\\,\\text{m}$.' },
      { id: 'm6p2', origem: 'Exercício 2 (A7EP2)', enunciado: 'Repita o exercício anterior para $\\theta = 60^\\circ$ e compare o alcance obtido com o de $30^\\circ$.', gab: '$A = 34{,}6\\,\\text{m}$ (mesmo alcance!), $H = 15\\,\\text{m}$', res: 'Ângulos complementares têm $\\sin(2\\theta)$ idêntico ($\\sin 60^\\circ = \\sin 120^\\circ$).' },
      { id: 'm6p3', origem: 'Exercício 3 (A7EP3)', enunciado: 'Qual é o ângulo de lançamento que maximiza o alcance horizontal (desprezando o ar) e qual o alcance para $v_0 = 30\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$)?', gab: '$45^\\circ$ e $90\\,\\text{m}$', res: '$A_{\\max} = 30^2/10 = 90\\,\\text{m}$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6p4', origem: 'Exercício 4 (A7EP4)', enunciado: 'Uma bola é chutada a $25\\,\\text{m/s}$ com $\\theta = 37^\\circ$ ($\\cos 37^\\circ = 0{,}8$, $\\sin 37^\\circ = 0{,}6$, $g = 10\\,\\text{m/s}^2$). Determine a velocidade da bola no ponto mais alto e o alcance.', gab: '$20\\,\\text{m/s}$ e $60\\,\\text{m}$', res: 'No ápice $v = v_{0x} = 20\\,\\text{m/s}$; $t = 2(15)/10 = 3\\,\\text{s} \\implies A = 20\\cdot 3 = 60\\,\\text{m}$.' },
      { id: 'm6p5', origem: 'Exercício 5 (A7EP5)', enunciado: 'Um corpo é lançado com $v_0 = 40\\,\\text{m/s}$ a $45^\\circ$ ($g = 10\\,\\text{m/s}^2$). Calcule a relação $A/H_{\\max}$.', gab: '$A/H_{\\max} = 4$', res: '$A = 160\\,\\text{m}$ e $H_{\\max} = 40\\,\\text{m}$ ($4\\times$).' }
    ],

    aluno: [
      { id: 'm6a1', origem: 'Exercício 1 (A7EA1)', enunciado: 'Decomponha um vetor velocidade de $50\\,\\text{m/s}$ inclinado de $53^\\circ$ ($\\cos 53^\\circ = 0{,}6$, $\\sin 53^\\circ = 0{,}8$).', gab: '$v_x = 30\\,\\text{m/s}$, $v_y = 40\\,\\text{m/s}$', res: '$50\\cdot 0{,}6 = 30$; $50\\cdot 0{,}8 = 40$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6a2', origem: 'Exercício 2 (A7EA2)', enunciado: 'Um projétil atinge altura máxima de $20\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Qual sua componente vertical inicial $v_{0y}$ e o tempo total de voo?', gab: '$20\\,\\text{m/s}$ e $4\\,\\text{s}$', res: '$v_{0y} = \\sqrt{2(10)(20)} = 20\\,\\text{m/s}$; $t = 2v_{0y}/g = 4\\,\\text{s}$.' },
      { id: 'm6a3', origem: 'Exercício 3 (A7EA3)', enunciado: 'Dois canhões disparam com a mesma velocidade inicial a $25^\\circ$ e $65^\\circ$. Qual tem maior alcance? Qual fica mais tempo no ar?', gab: 'Mesmo alcance; $65^\\circ$ fica mais tempo no ar', res: '$25^\\circ + 65^\\circ = 90^\\circ$ (complementares). (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6a4', origem: 'Exercício 4 (A7EA4)', enunciado: 'Um projétil é lançado a $20\\,\\text{m/s}$ e $45^\\circ$ ($g = 10\\,\\text{m/s}^2$). Qual o alcance e a altura máxima?', gab: '$40\\,\\text{m}$ e $10\\,\\text{m}$', res: '$A = 400/10 = 40\\,\\text{m}$; $H = A/4 = 10\\,\\text{m}$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6a5', origem: 'Exercício 5 (A7EA5)', enunciado: 'Determine o ângulo de lançamento complementar a $18^\\circ$.', gab: '$72^\\circ$', res: '$90^\\circ - 18^\\circ = 72^\\circ$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' }
    ],

    situacoesProblema: [
      {
        id: 'm6sp1', tag: 'SP1 • Mineração (M6SP1)', titulo: 'Lançador de Correia & Viga da Ponte Rolante', bloom: 'Modelagem & Análise',
        texto: 'Um lançador de correia projeta minério do solo com $v_0 = 20\\,\\text{m/s}$ para atingir uma bacia a $34{,}6\\,\\text{m}$ ($g = 10\\,\\text{m/s}^2$). Uma viga estrutural de $6\\,\\text{m}$ de altura fica em $x = 15\\,\\text{m}$. Determine os dois ângulos possíveis para atingir a bacia e justifique qual deles evita a colisão com a viga.',
        parecer: '$\\sin(2\\theta) = \\frac{34{,}6\\cdot 10}{400} = 0{,}865 \\implies 2\\theta = 60^\\circ$ ou $120^\\circ$, logo $\\theta = \\mathbf{30^\\circ}$ ou $\\mathbf{60^\\circ}$.<br>Em $x = 15\\,\\text{m}$: para $30^\\circ$, $y \\approx 4{,}9\\,\\text{m} < 6\\,\\text{m}$ (<strong>colide!</strong>); para $60^\\circ$, $y \\approx \\mathbf{14{,}7\\,\\text{m}} > 6\\,\\text{m}$ (passa com ampla folga!).'
      },
      {
        id: 'm6sp2', tag: 'SP2 • Segurança Balística (M6SP2)', titulo: 'Trajetória de Jato d’Água em Combate a Incêndio', bloom: 'Aplicação & Decisão',
        texto: 'Um esguicho lança água a $v_0 = 20\\,\\text{m/s}$ sobre o piso térreo ($g = 10\\,\\text{m/s}^2$). Desprezando o arrasto, calcule o alcance máximo horizontal e a altura máxima nesse ângulo ótimo. Explique por que a resistência do ar reduz o alcance real e exige margem de segurança operacional.',
        parecer: 'Em $45^\\circ$: $A_{\\max} = 400/10 = \\mathbf{40\\,\\text{m}}$ e $H_{\\max} = \\mathbf{10\\,\\text{m}}$.<br>A resistência do ar dissipa energia cinética durante o voo, reduzindo tanto $x$ quanto $y$ e exigindo aproximação ou maior pressão na bomba.'
      }
    ],

    banco: [
      { id: 'm6b1', nivel: 'basico', q: 'Qual ângulo maximiza o alcance horizontal no vácuo?', gab: '$45^\\circ$', res: '$\\sin(2\\cdot 45^\\circ) = 1$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b2', nivel: 'basico', q: 'Qual é o ângulo complementar de $30^\\circ$?', gab: '$60^\\circ$', res: '$90^\\circ - 30^\\circ = 60^\\circ$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b3', nivel: 'basico', q: 'No ápice do lançamento oblíquo, quanto vale $v_y$?', gab: '$0\\,\\text{m/s}$', res: 'Inverte o sentido vertical. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b4', nivel: 'basico', q: 'No ápice, $v_x$ é zero?', gab: 'Não ($v_x = v_{0x}$)', res: 'MRU na horizontal. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b5', nivel: 'basico', q: 'Para $v_0 = 20\\,\\text{m/s}$ a $60^\\circ$, quanto vale $v_{0x}$?', gab: '$10\\,\\text{m/s}$', res: '$20\\cos 60^\\circ = 10$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b6', nivel: 'basico', q: 'Para $v_0 = 20\\,\\text{m/s}$ a $30^\\circ$, quanto vale $v_{0y}$?', gab: '$10\\,\\text{m/s}$', res: '$20\\sin 30^\\circ = 10$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b7', nivel: 'basico', q: 'Calcule o alcance máximo para $v_0 = 10\\,\\text{m/s}$ ($g=10$).', gab: '$10\\,\\text{m}$', res: '$100/10 = 10$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b8', nivel: 'basico', q: 'Calcule o módulo do vetor $(3,\\,4)$.', gab: '$5$', res: '$\\sqrt{9+16}=5$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b9', nivel: 'basico', q: 'Em $\\theta = 45^\\circ$, compare $v_{0x}$ e $v_{0y}$.', gab: 'São iguais', res: '$\\sin 45^\\circ = \\cos 45^\\circ$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b10', nivel: 'basico', q: 'O tempo de voo depende de $v_{0x}$?', gab: 'Não', res: 'Apenas de $v_{0y}$ e $g$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6b11', nivel: 'basico', q: 'Forma geométrica da trajetória oblíqua ideal:', gab: 'Parábola', res: '$y(x)$ é quadrática. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i1', nivel: 'intermediario', q: 'Lançado a $25\\,\\text{m/s}$ e $37^\\circ$ ($g=10$), qual é $H_{\\max}$?', gab: '$11{,}25\\,\\text{m}$', res: '$v_{0y}=15 \\implies 225/20 = 11{,}25$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i2', nivel: 'intermediario', q: 'Para $v_0 = 30\\,\\text{m/s}$ a $30^\\circ$ ($g=10$), calcule o tempo total.', gab: '$3\\,\\text{s}$', res: '$v_{0y}=15 \\implies t = 30/10 = 3$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i3', nivel: 'intermediario', q: 'Dobrando $v_0$ no mesmo ângulo, o que ocorre com $A$ e $H_{\\max}$?', gab: 'Ambos quadruplicam', res: 'Proporcionais a $v_0^2$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i4', nivel: 'intermediario', q: 'Qual a velocidade de impacto para $v_0 = 20\\,\\text{m/s}$ a $40^\\circ$ (mesmo nível)?', gab: '$20\\,\\text{m/s}$', res: 'Simetria energética/cinemática. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i5', nivel: 'intermediario', q: 'Se $v_{0x} = 16$ e $v_{0y} = 12\\,\\text{m/s}$, qual é $v_0$ e $t_{\\text{voo}}$ ($g=10$)?', gab: '$20\\,\\text{m/s}$ e $2{,}4\\,\\text{s}$', res: '$\\sqrt{256+144}=20$; $t=24/10$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6i6', nivel: 'intermediario', q: 'Para $A = 40\\,\\text{m}$ em $45^\\circ$, quanto vale $H_{\\max}$?', gab: '$10\\,\\text{m}$', res: '$A/4 = 10$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6d1', nivel: 'desafiador', q: 'Calcule $v_0$ para atingir $A_{\\max} = 125\\,\\text{m}$ ($g=10$).', gab: '$\\approx 35{,}4\\,\\text{m/s}$', res: '$v_0 = \\sqrt{1250} \\approx 35{,}36\\,\\text{m/s}$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' },
      { id: 'm6d2', nivel: 'desafiador', q: 'Qual ângulo faz $H_{\\max} = A$?', gab: '$\\approx 76^\\circ$ ($\\tan\\theta = 4$)', res: '$\\frac{\\sin^2\\theta}{2} = 2\\sin\\theta\\cos\\theta \\implies \\tan\\theta = 4$.' },
      { id: 'm6d3', nivel: 'desafiador', q: 'Com $v_0=20\\,\\text{m/s}$ a $60^\\circ$ ($g=10$), ache a altura em $x=15\\,\\text{m}$.', gab: '$\\approx 14{,}7\\,\\text{m}$', res: '$15\\sqrt{3} - 10(225)/(800\\cdot 0{,}25) = 25{,}98 - 11{,}25 = 14{,}73$.' },
      { id: 'm6d4', nivel: 'desafiador', q: 'Na Lua ($g=1{,}6\\,\\text{m/s}^2$), qual o aumento relativo de $A_{\\max}$ comparado à Terra ($g=9{,}8$)?', gab: '$\\approx 6{,}1\\times$ maior', res: '$9{,}8 / 1{,}6 = 6{,}125$. (Decomponha primeiro $\\vec{v}_0$ em $v_{0x}=v_0\\cos\\theta$ e $v_{0y}=v_0\\sin\\theta$; use $x(t)$ em MRU e $y(t)$ em MUV.)' }
    ]
  };
})();
