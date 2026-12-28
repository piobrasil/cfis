/* =========================================================================
   CFIS — Módulo M4 • Derivadas na Cinemática & Otimização
   Exercícios do Professor, Aluno, SP1/SP2 e Banco (21 itens: 11/6/4)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.M4_QUESTOES = {
    professor: [
      { id: 'm4p1', origem: 'Exercício 1 (M4EP1)', enunciado: 'Dada $s(t) = 2t^3 - 6t^2 + 10$ (SI), determine as funções $v(t)$ e $a(t)$ e seus valores em $t = 2\\,\\text{s}$.', gab: '$v(t)=6t^2-12t$, $a(t)=12t-12$; em $t=2$: $v=0$, $a=12\\,\\text{m/s}^2$', res: 'Derivando termo a termo pela regra da potência: $\\frac{d}{dt}(t^n)=n t^{n-1}$.' },
      { id: 'm4p2', origem: 'Exercício 2 (M4EP2)', enunciado: 'Um móvel obedece a $x(t) = 4t^2 - 16t + 20$ (SI). Use derivada para determinar o instante e a posição em que inverte o sentido.', gab: '$t = 2\\,\\text{s}$; $x = 4\\,\\text{m}$', res: '$v(t) = 8t - 16 = 0 \\implies t = 2\\,\\text{s} \\implies x(2) = 16 - 32 + 20 = 4\\,\\text{m}$.' },
      { id: 'm4p3', origem: 'Exercício 3 (M4EP3)', enunciado: 'Mostre que derivando $s(t)=s_0+v_0t+\\frac{1}{2}at^2$ obtêm-se $v(t)$ e a aceleração constante $a$.', gab: '$v(t)=v_0+at$; $a(t)=a$', res: '$\\frac{ds}{dt}=v_0+at$ e $\\frac{dv}{dt}=a$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4p4', origem: 'Exercício 4 (M4EP4)', enunciado: 'Um corpo tem posição $s(t) = 10 - 3t + 5t^2$ (SI). Calcule $v(4\\,\\text{s})$ e $a(\\sqrt{17{,}3}\\,\\text{s})$.', gab: '$37\\,\\text{m/s}$ e $10\\,\\text{m/s}^2$', res: '$v(t)=-3+10t \\implies v(4)=37\\,\\text{m/s}$. Como $a(t)=10$ é constante, vale $10\\,\\text{m/s}^2$ em qualquer instante.' },
      { id: 'm4p5', origem: 'Exercício 5 (M4EP5)', enunciado: 'Para $s(t) = t^3 - 9t^2 + 24t$ (SI), determine os instantes de repouso instantâneo ($v=0$).', gab: '$t=2\\,\\text{s}$ e $t=4\\,\\text{s}$', res: '$v(t)=3t^2-18t+24 = 3(t-2)(t-4) = 0$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' }
    ],

    aluno: [
      { id: 'm4a1', origem: 'Exercício 1 (M4EA1)', enunciado: 'Derive $s(t) = 5t^4 - 2t + 7$ para encontrar $v(t)$.', gab: '$v(t) = 20t^3 - 2$', res: 'Derivada de constante é zero. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4a2', origem: 'Exercício 2 (M4EA2)', enunciado: 'Se $v(t) = 3t^2 - 12t + 9$, calcule $a(1)$ e $a(3)$.', gab: '$a(1)=-6\\,\\text{m/s}^2$; $a(3)=+6\\,\\text{m/s}^2$', res: '$a(t) = 6t - 12$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4a3', origem: 'Exercício 3 (M4EA3)', enunciado: 'Determine a velocidade média entre $t=1$ e $t=3$ para $s(t)=t^2$ e compare com a instantânea em $t=2$.', gab: 'Ambas valem $4\\,\\text{m/s}$', res: '$v_m=(9-1)/2=4$; $v(t)=2t \\implies v(2)=4$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4a4', origem: 'Exercício 4 (M4EA4)', enunciado: 'Para $x(t)=12t-t^3$ ($t\\ge 0$), qual é a posição máxima atingida?', gab: '$x_{\\max}=16\\,\\text{m}$ (em $t=2\\,\\text{s}$)', res: '$v=12-3t^2=0 \\implies t=2\\,\\text{s} \\implies x(2)=24-8=16\\,\\text{m}$.' },
      { id: 'm4a5', origem: 'Exercício 5 (M4EA5)', enunciado: 'A aceleração de uma partícula é zero em qual instante se $s(t)=t^3-6t^2+5t$?', gab: '$t=2\\,\\text{s}$', res: '$a(t)=6t-12=0 \\implies t=2\\,\\text{s}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' }
    ],

    situacoesProblema: [
      {
        id: 'm4sp1', tag: 'SP1 • Drone Autônomo (M4SP1)', titulo: 'Perfil Suave de Pouso com Jerk Controlado', bloom: 'Modelagem & Análise',
        texto: 'Um drone agrícola segue a trajetória vertical $y(t) = 24 - 12t + 2t^2 - \\frac{1}{6}t^3$ ($t$ em s, $y$ em m). Determine $v(t)$ e $a(t)$, encontre o instante em que o drone inverte o sentido ou para momentaneamente e discuta por que a aceleração variável melhora o conforto mecânico da carga.',
        parecer: '$v(t) = -12 + 4t - 0{,}5t^2$ e $a(t) = 4 - t$.<br>Como $a(t)$ varia suavemente até zero em $t=4\\,\\text{s}$, evitam-se trancos bruscos (alta variação de força) sobre os sensores e a estrutura do drone.'
      },
      {
        id: 'm4sp2', tag: 'SP2 • Frota Elétrica (M4SP2)', titulo: 'Velocidade de Consumo Mínimo Energético', bloom: 'Otimização & Sustentabilidade',
        texto: 'O consumo específico (em $\\text{Wh/km}$) de um utilitário elétrico foi modelado por $C(v) = \\frac{1600}{v} + 0{,}002\\,v^2$ ($v$ em $\\text{km/h}$). Use derivada para determinar a velocidade ótima $v^*$ que minimiza o consumo por quilômetro e compare com o gasto a $120\\,\\text{km/h}$.',
        parecer: '$C\'(v) = -\\frac{1600}{v^2} + 0{,}004v = 0 \\implies v^3 = 400.000 \\implies v^* \\approx \\mathbf{73{,}7\\,\\text{km/h}}$ ($C \\approx 32{,}6\\,\\text{Wh/km}$).<br>A $120\\,\\text{km/h}$, $C \\approx 42{,}1\\,\\text{Wh/km}$ (+29% de consumo!). Reduzir a velocidade de cruzeiro gera ganho direto de <strong>eficiência energética</strong>.'
      }
    ],

    banco: [
      // BÁSICO (11)
      { id: 'm4b1', nivel: 'basico', q: 'Derive $f(t) = 7t$ em relação a $t$.', gab: '$7$', res: 'A derivada de $ct$ é $c$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b2', nivel: 'basico', q: 'Derive $s(t) = 42$ (constante).', gab: '$0$', res: 'Um corpo parado tem velocidade nula. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b3', nivel: 'basico', q: 'Derive $s(t) = t^2$.', gab: '$2t$', res: 'Regra da potência: $2t^{2-1}=2t$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b4', nivel: 'basico', q: 'Derive $s(t) = t^3$.', gab: '$3t^2$', res: 'Regra da potência. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b5', nivel: 'basico', q: 'Se $v(t)=10-4t$, qual é $a(t)$?', gab: '$-4\\,\\text{m/s}^2$', res: '$a=dv/dt=-4$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b6', nivel: 'basico', q: 'Se $s(t)=3t^2+5t$, qual é $v(2)$?', gab: '$17\\,\\text{m/s}$', res: '$v(t)=6t+5 \\implies v(2)=17$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b7', nivel: 'basico', q: 'Qual é o significado geométrico da derivada $ds/dt$?', gab: 'Inclinação da reta tangente a $s(t)$', res: 'Limite da secante quando $\\Delta t \\to 0$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b8', nivel: 'basico', q: 'A derivada segunda $\\frac{d^2s}{dt^2}$ representa qual grandeza?', gab: 'Aceleração $a(t)$', res: '$a = dv/dt = d^2s/dt^2$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b9', nivel: 'basico', q: 'Derive $s(t) = 5t^2 - 8t + 3$.', gab: '$v(t) = 10t - 8$', res: 'Derivando termo a termo. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b10', nivel: 'basico', q: 'Nos pontos de máximo ou mínimo de $s(t)$, quanto vale $v(t)$?', gab: '$0$', res: 'A reta tangente é horizontal. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4b11', nivel: 'basico', q: 'Se $s(t) = 2t^3$, qual é $a(t)$?', gab: '$12t$', res: '$v=6t^2 \\implies a=12t$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      // INTERMEDIÁRIO (6)
      { id: 'm4i1', nivel: 'intermediario', q: 'Em $s(t) = t^2 - 6t + 8$, qual o instante de velocidade nula?', gab: '$t=3\\,\\text{s}$', res: '$2t-6=0 \\implies t=3\\,\\text{s}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4i2', nivel: 'intermediario', q: 'Para $s(t) = 4t^3 - 3t^2$, calcule $a(2)$.', gab: '$42\\,\\text{m/s}^2$', res: '$v=12t^2-6t$, $a=24t-6 \\implies a(2)=42$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4i3', nivel: 'intermediario', q: 'Qual o ponto de mínimo de $f(x) = x^2 - 10x + 29$?', gab: '$x=5$, $f(5)=4$', res: '$f\'(x)=2x-10=0 \\implies x=5$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4i4', nivel: 'intermediario', q: 'Se $v(t)=t^3-6t$, em que instante $a(t)=0$ ($t>0$)?', gab: '$t=\\sqrt{2}\\,\\text{s}$', res: '$a=3t^2-6=0 \\implies t^2=2$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4i5', nivel: 'intermediario', q: 'Para $s(t)=20t-5t^2$, calcule a altura máxima atingida.', gab: '$20\\,\\text{m}$ (em $t=2\\,\\text{s}$)', res: '$v=20-10t=0 \\implies t=2\\implies s(2)=20$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4i6', nivel: 'intermediario', q: 'A velocidade média entre $t=0$ e $t=2$ para $s=t^3$ é igual a $v(t)$ em qual instante $t$?', gab: '$t = 2/\\sqrt{3} \\approx 1{,}15\\,\\text{s}$', res: '$v_m = 8/2 = 4 = 3t^2 \\implies t=2/\\sqrt{3}$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      // DESAFIADOR (4)
      { id: 'm4d1', nivel: 'desafiador', q: 'Para $C(v) = 2000/v + 0{,}01v^2$, ache a velocidade ótima que minimiza $C(v)$.', gab: '$v^* \\approx 46{,}4\\,\\text{km/h}$', res: '$-2000/v^2 + 0{,}02v=0 \\implies v^3=100.000 \\implies v^* \\approx 46{,}4$.' },
      { id: 'm4d2', nivel: 'desafiador', q: 'Dada $s(t)=t^3-12t^2+36t$, identifique os instantes de repouso e classifique em máximo ou mínimo local.', gab: '$t=2$ (máx, $s=32$) e $t=6$ (mín, $s=0$)', res: '$v=3(t-2)(t-6)=0$. Como $a(t)=6t-24$: $a(2)<0$ (máx), $a(6)>0$ (mín).' },
      { id: 'm4d3', nivel: 'desafiador', q: 'Qual o retângulo de maior área possível cercado com $80\\,\\text{m}$ de arame?', gab: 'Quadrado $20\\times 20\\,\\text{m}$ ($400\\,\\text{m}^2$)', res: '$A(x)=x(40-x) \\implies A\'=40-2x=0 \\implies x=20$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' },
      { id: 'm4d4', nivel: 'desafiador', q: 'Calcule o jerk $j(t) = da/dt$ para $s(t)=2t^4 - 5t^3 + t^2$.', gab: '$j(t) = 48t - 30$', res: '$v=8t^3-15t^2+2t$; $a=24t^2-30t+2$; $j=48t-30$. (Lembre: derive termo a termo via regra da potência e confira as unidades no SI: $v$ em $\\text{m/s}$, $a$ em $\\text{m/s}^2$.)' }
    ]
  };
})();
