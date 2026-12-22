/* =========================================================================
   CFIS — M9 Banco de Questões (Movimento Circular, Polias e Engrenagens)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  window.M9_QUESTOES = {
    codigo: 'M9',
    titulo: 'Movimento Circular (MCU), Polias e Engrenagens',
    senhaProfessor: 'cfis',

    professor: [
      { id: 'm9p1', origem: 'Exercício 1 (A11EP1)', enunciado: 'Um carrossel de um parque completa duas voltas em $30\\,\\text{s}$. Determine: (a) o período do movimento e (b) a frequência do brinquedo.', gab: '$T = 15\\,\\text{s}$ e $f = 0{,}067\\,\\text{Hz}$', res: '$T = 30/2 = 15\\,\\text{s}$; $f = 1/15 \\approx 0{,}067\\,\\text{Hz}$ ($4\\,\\text{rpm}$).' },
      { id: 'm9p2', origem: 'Exercício 2 (A11EP2)', enunciado: 'Um ponto descreve uma circunferência de raio $15\\,\\text{cm}$ completando uma volta a cada $10\\,\\text{s}$. Calcule: (a) $T$ e $f$; (b) $\\omega$ e (c) $v$ ($\\pi = 3{,}14$).', gab: '$T=10\\,\\text{s}$, $f=0{,}1\\,\\text{Hz}$, $\\omega=0{,}628\\,\\text{rad/s}$, $v=0{,}094\\,\\text{m/s}$', res: '$\\omega = 2\\pi/10 = 0{,}628\\,\\text{rad/s}$; $v = \\omega\\cdot 0{,}15 \\approx 0{,}094\\,\\text{m/s}$.' },
      { id: 'm9p3', origem: 'Exercício 3 (A11EP3)', enunciado: 'Um disco gira a $45\\,\\text{rpm}$. Para os pontos $A$ ($10\\,\\text{cm}$) e $B$ ($15\\,\\text{cm}$), determine $f$ (Hz), $T$ (s), $\\omega$ (rad/s) e $v$ (m/s).', gab: '$0{,}75\\,\\text{Hz}$, $1{,}33\\,\\text{s}$, $4{,}71\\,\\text{rad/s}$; $v_A=0{,}47\\,\\text{m/s}$, $v_B=0{,}71\\,\\text{m/s}$', res: '$f = 45/60 = 0{,}75\\,\\text{Hz}$; $\\omega = 2\\pi(0{,}75) \\approx 4{,}71\\,\\text{rad/s}$; $v = \\omega R$.' },
      { id: 'm9p4', origem: 'Exercício 4 (A11EP4)', enunciado: 'Duas polias $A$ ($10\\,\\text{cm}$) e $B$ ($20\\,\\text{cm}$) ligadas por correia. $A$ efetua $40\\,\\text{rpm}$. Calcule: (a) $f_B$ e (b) $v$ na correia ($\\pi=3{,}14$).', gab: '$f_B = 20\\,\\text{rpm}$ e $v \\approx 0{,}42\\,\\text{m/s}$', res: '$f_B = 40\\cdot 10/20 = 20\\,\\text{rpm}$; $v = 2\\pi(40/60)(0{,}10) \\approx 0{,}42\\,\\text{m/s}$.' },
      { id: 'm9p5', origem: 'Exercício 5 (A11EP5)', enunciado: 'Num carrinho com 4 engrenagens ($A=8$, $B=24$ coaxial a $C=8$, $D=24$ dentes), o motor gira a $f_M = 13{,}5\\,\\text{Hz}$. Qual a frequência $f_R$ das rodas?', gab: '$f_R = 1{,}5\\,\\text{Hz}$', res: '$f_B = f_C = 13{,}5\\cdot(8/24) = 4{,}5\\,\\text{Hz}$; $f_D = f_R = 4{,}5\\cdot(8/24) = 1{,}5\\,\\text{Hz}$.' },
      { id: 'm9p6', origem: 'Exercício 6 (A11EP6)', enunciado: 'Um ciclista anda a $18\\,\\text{km/h}$ ($5\\,\\text{m/s}$) com pneu $D = 70\\,\\text{cm}$, catraca $7{,}0\\,\\text{cm}$ e coroa $20\\,\\text{cm}$ ($\\pi = 3$). Quantas pedaladas por minuto ele dá?', gab: '$50\\,\\text{rpm}$', res: '$f_{\\text{roda}} = 5/(3\\cdot 0{,}70) \\approx 2{,}38\\,\\text{Hz}$; $f_{\\text{pedal}} = 2{,}38\\cdot(7/20)\\cdot 60 = 50\\,\\text{rpm}$.' }
    ],

    aluno: [
      { id: 'm9a1', origem: 'Exercício 1 (A11EA1)', enunciado: 'Um menino no carrossel passa pela mãe a cada $30\\,\\text{s}$. Determine a frequência em $\\text{Hz}$ e em $\\text{rpm}$.', gab: '$0{,}033\\,\\text{Hz}$ e $2\\,\\text{rpm}$', res: '$f = 1/30 \\approx 0{,}033\\,\\text{Hz}$; $f = 0{,}033\\cdot 60 = 2\\,\\text{rpm}$.' },
      { id: 'm9a2', origem: 'Exercício 2 (A11EA3)', enunciado: 'Um corpo em MCU completa $20$ voltas em $10\\,\\text{s}$. Determine o período (s) e a frequência (Hz).', gab: '$0{,}50\\,\\text{s}$ e $2{,}0\\,\\text{Hz}$', res: '$T = 10/20 = 0{,}50\\,\\text{s}$ e $f = 20/10 = 2{,}0\\,\\text{Hz}$.' },
      { id: 'm9a3', origem: 'Exercício 3 (A11EA4)', enunciado: 'Os três bambolês da saia da baiana ($r_1=0{,}50$, $r_2=0{,}75$, $r_3=1{,}20\\,\\text{m}$) giram solidários. Qual a relação entre $\\omega_1, \\omega_2$ e $\\omega_3$?', gab: '$\\omega_1 = \\omega_2 = \\omega_3$', res: 'Todos pertencem ao mesmo eixo de rotação.' },
      { id: 'm9a4', origem: 'Exercício 4 (A11EA5)', enunciado: 'Um trator com rodas traseiras maiores que as dianteiras move-se com velocidade constante. Compare $v_f, v_t$ e $\\omega_f, \\omega_t$.', gab: '$v_f = v_t$ e $\\omega_f > \\omega_t$', res: 'Mesma distância por segundo; raio menor gira com maior $\\omega$.' },
      { id: 'm9a5', origem: 'Exercício 5 (A11EA6)', enunciado: 'Uma engrenagem gira a $10\\,\\text{Hz}$ com $A$ a $0{,}5\\,\\text{m}$ e $B$ a $1\\,\\text{m}$ do centro. Ache $T$, $v_A$, $v_B$ e $\\omega$.', gab: '$0{,}1\\,\\text{s}$; $31{,}42\\,\\text{m/s}$; $62{,}83\\,\\text{m/s}$; $62{,}83\\,\\text{rad/s}$', res: '$\\omega = 20\\pi \\approx 62{,}83\\,\\text{rad/s}$; $v = \\omega R$.' },
      { id: 'm9a6', origem: 'Exercício 6 (A11EA8)', enunciado: 'Um velocímetro calibrado para roda de $20\\text{"}$ passa a usar roda de $22\\text{"}$. Quando indica $100\\,\\text{km/h}$, qual a velocidade real?', gab: '$110\\,\\text{km/h}$', res: '$v_{\\text{real}} = 100\\cdot(22/20) = 110\\,\\text{km/h}$.' },
      { id: 'm9a7', origem: 'Exercício 7 (A11EA9)', enunciado: 'Uma roda d’água tem $16$ cubas de $5\\,\\text{L}$ alimentadas a $160\\,\\text{L/min}$. Ache (a) $T$ e (b) o volume de água em $1\\,\\text{h}$.', gab: '$30\\,\\text{s}$ e $9\\,600\\,\\text{L}$', res: 'Volume/volta $= 80\\,\\text{L} \\implies 2$ voltas/min ($T = 30\\,\\text{s}$). Em $60\\,\\text{min}$: $160\\cdot 60 = 9\\,600\\,\\text{L}$.' },
      { id: 'm9a8', origem: 'Exercício 8 (A11EA14)', enunciado: 'Engrenagens $A$ ($32$), $B$ ($64$) e $C$ ($96$ dentes, $R_C = 12\\,\\text{cm}$, $\\omega_C = 6\\,\\text{rad/s}$). Determine $v_B$ e $\\omega_A$.', gab: '$72\\,\\text{cm/s}$ e $18\\,\\text{rad/s}$', res: '$v_B = v_C = 6\\cdot 12 = 72\\,\\text{cm/s}$; $\\omega_A = 6\\cdot(96/32) = 18\\,\\text{rad/s}$.' }
    ],

    situacoesProblema: [
      {
        id: 'm9sp1', tag: 'SP1 • Automotivo (M9SP1)', titulo: 'McLaren F1 LM — Validação de Velocímetro e Limite de Pneu', bloom: 'Análise & Decisão',
        texto: 'Em dinamômetro, as rodas de uma McLaren F1 LM ($R = 30\\,\\text{cm}$) giram a $4\\,500\\,\\text{rpm}$. Adote $\\pi = 3$. Converta a frequência para $\\text{Hz}$, calcule a velocidade indicada em $\\text{km/h}$ e avalie o limite físico de segurança do pneu ($150\\,\\text{m/s}$). Se o raio crescer $10\\%$, como mudam a leitura do velocímetro e a rotação necessária para manter a mesma velocidade?',
        parecer: '$f = 4500/60 = \\mathbf{75\\,\\text{Hz}}$.<br>$v = 2\\pi f R = 2(3)(75)(0{,}30) = \\mathbf{135\\,\\text{m/s}} = \\mathbf{486\\,\\text{km/h}} < 150\\,\\text{m/s}$ (<strong>seguro</strong>, margem de $15\\,\\text{m/s}$).<br>Com raio $+10\\%$ ($0{,}33\\,\\text{m}$), o velocímetro <strong>subestima</strong> a velocidade em $10\\%$ ($v_{\\text{real}} = 534{,}6\\,\\text{km/h}$ se mantivesse $4\\,500\\,\\text{rpm}$). Para manter $135\\,\\text{m/s}$, a rotação cai para $\\sim 4\\,091\\,\\text{rpm}$, facilitando o controle térmico.'
      },
      {
        id: 'm9sp2', tag: 'SP2 • ODS 9 • Transição Energética (M9SP2)', titulo: 'Caixa de Engrenagens (Gearbox) de Turbina Eólica', bloom: 'Projeto & Avaliação',
        texto: 'Um protótipo possui três engrenagens acopladas: $A$ ($32$ dentes), $B$ ($64$) e $C$ ($96$ dentes, $R_C = 12\\,\\text{cm}$, $\\omega_C = 6\\,\\text{rad/s}$). Determine $v_B$ e $\\omega_A$. Se $A$ for substituída por $16$ dentes, qual a nova $\\omega_A$? Avalie se $v_B = 72\\,\\text{cm/s}$ atende ao limite de cavitação do óleo ($100\\,\\text{cm/s}$) e explique o papel de $B$.',
        parecer: '$v_B = v_C = 6\\cdot 12 = \\mathbf{72\\,\\text{cm/s}} < 100\\,\\text{cm/s}$ (<strong>adequado</strong>, sem cavitação).<br>$\\omega_A = 6\\cdot(96/32) = \\mathbf{18\\,\\text{rad/s}}$. Com $Z_A = 16$: $\\omega_A = 6\\cdot(96/16) = \\mathbf{36\\,\\text{rad/s}}$ (dobra!).<br>A engrenagem intermediária $B$ <strong>não altera</strong> a razão $\\omega_A/\\omega_C$; seu papel é estrutural (distância entre eixos) e faz $A$ e $C$ girarem no <strong>mesmo sentido</strong>.'
      }
    ],

    banco: [
      { id: 'm9b1', nivel: 'basico', q: 'Quantos hertz equivalem a $120\\,\\text{rpm}$?', gab: '$2\\,\\text{Hz}$', res: '$120/60 = 2\\,\\text{Hz}$.' },
      { id: 'm9b2', nivel: 'basico', q: 'Se $f = 5\\,\\text{Hz}$, quanto vale o período $T$?', gab: '$0{,}2\\,\\text{s}$', res: '$T = 1/5 = 0{,}2\\,\\text{s}$.' },
      { id: 'm9b3', nivel: 'basico', q: 'No MCU, para onde aponta a aceleração centrípeta?', gab: 'Para o centro da curva', res: 'A mudança de direção de $\\vec{v}$ aponta sempre para o centro.' },
      { id: 'm9b4', nivel: 'basico', q: 'Uma volta completa corresponde a quantos radianos?', gab: '$2\\pi\\,\\text{rad}$', res: '$360^\\circ = 2\\pi\\,\\text{rad}$.' },
      { id: 'm9b5', nivel: 'basico', q: 'Em pontos coaxiais (mesmo eixo), qual grandeza é sempre igual?', gab: 'Velocidade angular $\\omega$ (e frequência $f$)', res: 'Mesmo eixo $\\implies \\omega_A = \\omega_B$.' },
      { id: 'm9b6', nivel: 'basico', q: 'Duas polias ligadas por correia sem escorregar têm igual qual grandeza?', gab: 'Velocidade linear na periferia', res: 'A correia impõe $v_A = v_B$.' },
      { id: 'm9b7', nivel: 'basico', q: 'Qual é a unidade de velocidade angular no SI?', gab: '$\\text{rad/s}$', res: 'Radianos por segundo.' },
      { id: 'm9b8', nivel: 'basico', q: 'Um corpo realiza $20$ voltas em $10\\,\\text{s}$. Qual sua frequência?', gab: '$2\\,\\text{Hz}$', res: '$f = 20/10 = 2\\,\\text{Hz}$.' },
      { id: 'm9b9', nivel: 'basico', q: 'Duas engrenagens externas em contato direto giram no mesmo sentido ou opostos?', gab: 'Sentidos opostos', res: 'O engrenamento inverte o sentido de rotação.' },
      { id: 'm9b10', nivel: 'basico', q: 'Se $v = 10\\,\\text{m/s}$ e $R = 2\\,\\text{m}$, quanto vale $\\omega$?', gab: '$5\\,\\text{rad/s}$', res: '$\\omega = v/R = 10/2 = 5\\,\\text{rad/s}$.' },
      { id: 'm9b11', nivel: 'basico', q: 'Qual é o período de rotação da Terra em torno do próprio eixo?', gab: '$24\\,\\text{h}$', res: 'Rotação diária completa $= 24\\,\\text{h}$.' },

      { id: 'm9i1', nivel: 'intermediario', q: 'Com $v = 20\\,\\text{m/s}$ em curva de $R = 50\\,\\text{m}$, calcule $a_{cp}$.', gab: '$8\\,\\text{m/s}^2$', res: '$a_{cp} = 400/50 = 8\\,\\text{m/s}^2$.' },
      { id: 'm9i2', nivel: 'intermediario', q: 'Se dobrarmos $v$ mantendo o mesmo raio $R$, o que acontece com $a_{cp}$?', gab: 'Quadruplica ($4\\times$)', res: '$a_{cp} \\propto v^2$.' },
      { id: 'm9i3', nivel: 'intermediario', q: 'Polia $A$ ($10\\,\\text{cm}$, $40\\,\\text{rpm}$) ligada por correia à $B$ ($20\\,\\text{cm}$). Calcule $f_B$.', gab: '$20\\,\\text{rpm}$', res: '$f_B = 40(10/20) = 20\\,\\text{rpm}$.' },
      { id: 'm9i4', nivel: 'intermediario', q: 'Entre Macapá (Equador) e São Paulo, qual cidade tem maior velocidade tangencial?', gab: 'Macapá', res: 'Mesmo $\\omega$; o Equador tem o maior raio até o eixo da Terra.' },
      { id: 'm9i5', nivel: 'intermediario', q: 'Um velocímetro p/ aro $20\\text{"}$ com pneu $22\\text{"}$ marca $100\\,\\text{km/h}$. Qual a velocidade real?', gab: '$110\\,\\text{km/h}$', res: '$100\\cdot(22/20) = 110\\,\\text{km/h}$.' },
      { id: 'm9i6', nivel: 'intermediario', q: 'Ponto a $0{,}5\\,\\text{m}$ do centro em disco a $10\\,\\text{Hz}$. Calcule $v$ ($\\pi=3$).', gab: '$30\\,\\text{m/s}$', res: '$v = 2(3)(10)(0{,}5) = 30\\,\\text{m/s}$.' },

      { id: 'm9d1', nivel: 'desafiador', q: 'Motor $13{,}5\\,\\text{Hz}$ reduzido em dois estágios $8:24$ cada. Qual a frequência final?', gab: '$1{,}5\\,\\text{Hz}$', res: '$13{,}5 / (3\\times 3) = 1{,}5\\,\\text{Hz}$.' },
      { id: 'm9d2', nivel: 'desafiador', q: 'Engrenagens $A(32)$, $B(64)$ e $C(96)$, com $\\omega_C = 6\\,\\text{rad/s}$. Trocando $A$ p/ $16$ dentes, qual $\\omega_A$?', gab: '$36\\,\\text{rad/s}$', res: '$6\\cdot(96/16) = 36\\,\\text{rad/s}$.' },
      { id: 'm9d3', nivel: 'desafiador', q: 'McLaren a $4\\,500\\,\\text{rpm}$, $R=30\\,\\text{cm}$ ($\\pi=3$). Qual a velocidade linear em $\\text{km/h}$?', gab: '$486\\,\\text{km/h}$', res: '$v = 135\\,\\text{m/s} = 486\\,\\text{km/h}$.' },
      { id: 'm9d4', nivel: 'desafiador', q: 'Nave orbita a $R = 6\\,800\\,\\text{km}$ com $v = 26\\,000\\,\\text{km/h}$. Quantas voltas em $6{,}8\\pi\\,\\text{h}$?', gab: '$13$ voltas', res: '$N = (26000\\cdot 6{,}8\\pi)/(2\\pi\\cdot 6800) = 13$.' }
    ]
  };
})();
