/* =========================================================================
   CFIS — Módulo M5 • Queda Livre, Lançamento Vertical e Horizontal
   Baseado em referencias/listas/Aula 6 - Queda livre...pdf
   Exercícios do Professor, Aluno, SP1/SP2 (TBL Espirro) e Banco (21: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M5_QUESTOES = {
    professor: [
      { id: 'm5p1', origem: 'Exercício 1 (A6EP1)', enunciado: 'Uma pedra é abandonada do alto de um edifício e leva $2\\,\\text{s}$ para atingir o solo. Considere $g = 10\\,\\text{m/s}^2$ e determine: (a) a altura do edifício e (b) a velocidade com que a pedra atinge o solo.', gab: '$20\\,\\text{m}$ e $20\\,\\text{m/s}$', res: '$h = \\frac{1}{2}gt^2 = 5\\cdot 4 = 20\\,\\text{m}$; $v = gt = 20\\,\\text{m/s}$.' },
      { id: 'm5p2', origem: 'Exercício 2 (A6EP2)', enunciado: 'Uma atração de parque consiste em uma plataforma que despenca do repouso de uma altura de $75\\,\\text{m}$. A $30\\,\\text{m}$ do solo, passa a ser freada com aceleração constante até parar exatamente no solo ($g = 10\\,\\text{m/s}^2$). Determine: (a) a aceleração em queda livre, (b) a velocidade ao acionar o freio e (c) o módulo da aceleração de frenagem.', gab: '$10\\,\\text{m/s}^2$, $30\\,\\text{m/s}$ e $15\\,\\text{m/s}^2$', res: 'Queda livre de $45\\,\\text{m}$: $v^2 = 2(10)(45) = 900 \\implies v = 30\\,\\text{m/s}$. Frenagem em $30\\,\\text{m}$: $0 = 900 - 2|a|(30) \\implies |a| = 15\\,\\text{m/s}^2$.' },
      { id: 'm5p3', origem: 'Exercício 3 (A6EP3)', enunciado: 'Um balão se desloca horizontalmente, a $80\\,\\text{m}$ do solo, com velocidade constante de $6{,}0\\,\\text{m/s}$. Quando passa sobre um jovem parado, um saquinho de areia é abandonado. Desprezando o ar ($g = 10\\,\\text{m/s}^2$), calcule: (a) o tempo até o solo e (b) a distância horizontal até o jovem.', gab: '$4\\,\\text{s}$ e $24\\,\\text{m}$', res: '$t = \\sqrt{2(80)/10} = 4\\,\\text{s}$; $x = 6 \\cdot 4 = 24\\,\\text{m}$.' },
      { id: 'm5p4', origem: 'Exercício 4 (A6EP4)', enunciado: 'Um atleta salta de um trampolim a $6{,}50\\,\\text{m}$ da água, subindo $0{,}70\\,\\text{m}$ acima dele e descendo verticalmente ($g = 10\\,\\text{m/s}^2$). Determine a velocidade ao atingir a água.', gab: '$12\\,\\text{m/s}$', res: 'Queda a partir do ponto mais alto ($h = 7{,}20\\,\\text{m}$): $v = \\sqrt{2(10)(7{,}2)} = \\sqrt{144} = 12\\,\\text{m/s}$.' },
      { id: 'm5p5', origem: 'Exercício 5 (A6EP5)', enunciado: 'Um avião voa horizontalmente a $500\\,\\text{m}$ de altitude com velocidade de $144\\,\\text{km/h}$ e abandona um saco de areia sobre um alvo no solo ($g = 10\\,\\text{m/s}^2$). A que distância horizontal antes do alvo o saco deve ser solto?', gab: '$400\\,\\text{m}$', res: '$v_0 = 144/3{,}6 = 40\\,\\text{m/s}$; $t = \\sqrt{1000/10} = 10\\,\\text{s}$; $d = 40\\cdot 10 = 400\\,\\text{m}$.' }
    ],

    aluno: [
      { id: 'm5a1', origem: 'Exercício 1 (A6EA1)', enunciado: 'Uma esteira horizontal despeja minério em um vagão com velocidade horizontal de $8{,}0\\,\\text{m/s}$, levando $0{,}60\\,\\text{s}$ até o vagão ($g = 10\\,\\text{m/s}^2$). Determine os módulos dos deslocamentos horizontal e vertical e da velocidade final.', gab: '$4{,}8\\,\\text{m}$; $1{,}8\\,\\text{m}$ e $10\\,\\text{m/s}$', res: '$x = 8(0{,}6) = 4{,}8\\,\\text{m}$; $y = 5(0{,}36) = 1{,}8\\,\\text{m}$; $v_y = 6\\,\\text{m/s} \\implies v = \\sqrt{8^2+6^2} = 10\\,\\text{m/s}$.' },
      { id: 'm5a2', origem: 'Exercício 2 (A6EA2)', enunciado: 'Um projétil é lançado verticalmente para cima com $v_0 = 30\\,\\text{m/s}$ ($g = 10\\,\\text{m/s}^2$). Calcule o tempo de subida, a altura máxima e o tempo total de voo.', gab: '$3\\,\\text{s}$, $45\\,\\text{m}$ e $6\\,\\text{s}$', res: '$t_{\\text{sub}} = 30/10 = 3\\,\\text{s}$; $H = 900/20 = 45\\,\\text{m}$; $t_{\\text{total}} = 6\\,\\text{s}$.' },
      { id: 'm5a3', origem: 'Exercício 3 (A6EA3)', enunciado: 'Uma esfera rola sobre uma mesa de $1{,}25\\,\\text{m}$ de altura e cai no piso a $2{,}0\\,\\text{m}$ da borda ($g = 10\\,\\text{m/s}^2$). Qual sua velocidade ao deixar a mesa?', gab: '$4{,}0\\,\\text{m/s}$', res: '$t = \\sqrt{2(1{,}25)/10} = 0{,}5\\,\\text{s}$; $v_0 = 2{,}0/0{,}5 = 4{,}0\\,\\text{m/s}$.' },
      { id: 'm5a4', origem: 'Exercício 4 (A6EA4)', enunciado: 'No experimento da régua, um aluno a segurou após uma queda de $20\\,\\text{cm}$ ($g = 10\\,\\text{m/s}^2$). Qual seu tempo de reação?', gab: '$0{,}20\\,\\text{s}$', res: '$t_r = \\sqrt{2(0{,}20)/10} = \\sqrt{0{,}04} = 0{,}20\\,\\text{s}$.' },
      { id: 'm5a5', origem: 'Exercício 5 (A6EA5)', enunciado: 'Uma pedra cai de $7{,}2\\,\\text{m}$ sobre uma estrada onde os carros passam a $120\\,\\text{km/h}$ ($33{,}3\\,\\text{m/s}$). A que distância da vertical deve ser abandonada ($g = 10\\,\\text{m/s}^2$)?', gab: '$\\approx 40\\,\\text{m}$', res: '$t = \\sqrt{14{,}4/10} = 1{,}2\\,\\text{s}$; $d = 33{,}33 \\times 1{,}2 = 40\\,\\text{m}$.' }
    ],

    situacoesProblema: [
      {
        id: 'm5sp1', tag: 'SP1 • Logística Vertical (M5SP1)', titulo: 'Lançadeira Mecânica de Precisão (80 m)', bloom: 'Análise & Avaliação',
        texto: 'Uma plataforma a $80\\,\\text{m}$ de altura lança isoladores térmicos horizontalmente para uma zona de recepção a $80\\,\\text{m}$ da base ($g = 10\\,\\text{m/s}^2$). Determine a velocidade de saída necessária e o tempo de voo. Se a altura for reduzida pela metade ($40\\,\\text{m}$), será necessário dobrar a velocidade para manter o alcance? Avalie ainda se a velocidade de impacto ultrapassa o limite estrutural de $50\\,\\text{m/s}$.',
        parecer: '$t = \\sqrt{160/10} = \\mathbf{4\\,\\text{s}}$ e $v_0 = 80/4 = \\mathbf{20\\,\\text{m/s}}$.<br>Com metade da altura ($40\\,\\text{m}$), $t = 2\\sqrt{2}\\,\\text{s}$: basta multiplicar $v_0$ por $\\sqrt{2}$ (não dobrar!).<br>Velocidade de impacto: $v = \\sqrt{20^2 + 40^2} = \\mathbf{44{,}7\\,\\text{m/s}} < 50\\,\\text{m/s}$ (dentro do limite!).'
      },
      {
        id: 'm5sp2', tag: 'SP2 • TBL Espirro (M5TBL)', titulo: 'Balística Simplificada de Gotículas em Ambiente Fechado', bloom: 'Modelagem & Saúde Pública',
        texto: 'Durante um espirro, gotículas são expelidas horizontalmente a $h = 1{,}6\\,\\text{m}$ de altura com $v_0 \\approx 5\\,\\text{m/s}$. Desprezando o ar ($g = 10\\,\\text{m/s}^2$), calcule o tempo de queda e o alcance horizontal ideal. Discuta por que aerossóis muito finos permanecem mais tempo suspensos e como barreiras físicas (máscaras) alteram os parâmetros do modelo.',
        parecer: '$t = \\sqrt{3{,}2/10} \\approx \\mathbf{0{,}57\\,\\text{s}}$ e $A \\approx 5 \\times 0{,}57 = \\mathbf{2{,}8\\,\\text{m}}$.<br>Gotículas microscópicas sofrem alto arrasto viscoso do ar e flutuam por minutos; máscaras reduzem $v_0$ drasticamente na origem, encurtando o alcance para centímetros.'
      }
    ],

    banco: [
      { id: 'm5b1', nivel: 'basico', q: 'Em queda livre ($g=10$), qual a velocidade após $3\\,\\text{s}$?', gab: '$30\\,\\text{m/s}$', res: '$v = gt = 30$.' },
      { id: 'm5b2', nivel: 'basico', q: 'Qual a altura percorrida em $2\\,\\text{s}$ de queda livre ($g=10$)?', gab: '$20\\,\\text{m}$', res: '$h = 5t^2 = 20$.' },
      { id: 'm5b3', nivel: 'basico', q: 'No ápice de um lançamento vertical, quanto vale $v_y$?', gab: '$0\\,\\text{m/s}$', res: 'Repouso instantâneo.' },
      { id: 'm5b4', nivel: 'basico', q: 'No ápice, quanto vale a aceleração gravitacional?', gab: '$9{,}8\\,\\text{m/s}^2$ (ou $10$) p/ baixo', res: 'Nunca se anula.' },
      { id: 'm5b5', nivel: 'basico', q: 'Tempo de subida para $v_0 = 40\\,\\text{m/s}$ ($g=10$):', gab: '$4\\,\\text{s}$', res: '$t = v_0/g$.' },
      { id: 'm5b6', nivel: 'basico', q: 'Tempo total de voo se $t_{\\text{sub}} = 2{,}5\\,\\text{s}$:', gab: '$5{,}0\\,\\text{s}$', res: 'Simetria: $2\\times t_{\\text{sub}}$.' },
      { id: 'm5b7', nivel: 'basico', q: 'No lançamento horizontal, a componente $v_x$ é constante?', gab: 'Sim (MRU)', res: 'Sem arrasto, $a_x = 0$.' },
      { id: 'm5b8', nivel: 'basico', q: 'Dois corpos de $1\\,\\text{kg}$ e $10\\,\\text{kg}$ caem no vácuo juntos. Qual chega primeiro?', gab: 'Chegam juntos', res: 'Queda livre independe da massa.' },
      { id: 'm5b9', nivel: 'basico', q: 'Qual a altura máxima para $v_0 = 10\\,\\text{m/s}$ ($g=10$)?', gab: '$5\\,\\text{m}$', res: '$H = v_0^2/(2g) = 5$.' },
      { id: 'm5b10', nivel: 'basico', q: 'Se $t_{\\text{voo}} = 3\\,\\text{s}$ e $v_0 = 12\\,\\text{m/s}$ horizontal, qual o alcance?', gab: '$36\\,\\text{m}$', res: '$A = 12\\cdot 3$.' },
      { id: 'm5b11', nivel: 'basico', q: 'Tempo de queda de $h = 5\\,\\text{m}$ ($g=10$):', gab: '$1\\,\\text{s}$', res: '$\\sqrt{10/10} = 1$.' },
      { id: 'm5i1', nivel: 'intermediario', q: 'Um corpo cai de $125\\,\\text{m}$ ($g=10$). Qual o tempo e a velocidade final?', gab: '$5\\,\\text{s}$ e $50\\,\\text{m/s}$', res: '$t=\\sqrt{25}=5$; $v=50$.' },
      { id: 'm5i2', nivel: 'intermediario', q: 'Lançado horizontalmente de $h=45\\,\\text{m}$ com $v_0=20\\,\\text{m/s}$ ($g=10$). Calcule $A$.', gab: '$60\\,\\text{m}$', res: '$t=3\\,\\text{s} \\implies A=60\\,\\text{m}$.' },
      { id: 'm5i3', nivel: 'intermediario', q: 'Na régua, $d = 32\\,\\text{cm}$ ($g=10$). Qual o tempo de reação?', gab: '$0{,}25\\,\\text{s}$', res: '$t = \\sqrt{0{,}064} \\approx 0{,}253\\,\\text{s}$.' },
      { id: 'm5i4', nivel: 'intermediario', q: 'Um objeto é lançado para cima a $25\\,\\text{m/s}$ ($g=10$). Qual sua altura em $t=4\\,\\text{s}$?', gab: '$20\\,\\text{m}$', res: '$y = 25(4) - 5(16) = 20\\,\\text{m}$.' },
      { id: 'm5i5', nivel: 'intermediario', q: 'Velocidade de impacto para lançamento horizontal de $20\\,\\text{m}$ com $v_0 = 15\\,\\text{m/s}$ ($g=10$):', gab: '$25\\,\\text{m/s}$', res: '$v_y=20 \\implies \\sqrt{15^2+20^2}=25$.' },
      { id: 'm5i6', nivel: 'intermediario', q: 'Quanto um corpo em queda livre percorre apenas no 5º segundo ($g=10$)?', gab: '$45\\,\\text{m}$', res: '$125 - 80 = 45\\,\\text{m}$.' },
      { id: 'm5d1', nivel: 'desafiador', q: 'Um projétil é lançado para cima do alto de um prédio de $25\\,\\text{m}$ com $v_0 = 20\\,\\text{m/s}$ ($g=10$). Quando toca o solo?', gab: '$5\\,\\text{s}$', res: '$25 + 20t - 5t^2 = 0 \\implies t^2 - 4t - 5 = 0 \\implies t = 5\\,\\text{s}$.' },
      { id: 'm5d2', nivel: 'desafiador', q: 'Um corpo em queda livre percorre a metade final da altura total no último segundo ($g=10$). Qual é o tempo total de queda?', gab: '$\\approx 3{,}41\\,\\text{s}$', res: '$(t-1)/t = 1/\\sqrt{2} \\implies t = 2 + \\sqrt{2} \\approx 3{,}41\\,\\text{s}$.' },
      { id: 'm5d3', nivel: 'desafiador', q: 'Em $t=0$ solta-se A de $45\\,\\text{m}$ e lança-se B do solo para cima a $15\\,\\text{m/s}$. Quando se cruzam?', gab: '$3\\,\\text{s}$ (no solo)', res: '$45 - 5t^2 = 15t - 5t^2 \\implies t = 3\\,\\text{s}$.' },
      { id: 'm5d4', nivel: 'desafiador', q: 'Se $h$ cai para $h/4$ no lançamento horizontal, por quanto deve mudar $v_0$ para manter o mesmo alcance?', gab: 'Dobrar ($2v_0$)', res: '$t$ cai pela metade $\\implies v_0$ precisa dobrar.' }
    ]
  };
})();
