/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M4: Derivadas na Cinemática & Otimização
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m4 = {
    codigo: 'M4',
    unidade: 'Unidade 1',
    titulo: 'Derivadas na Cinemática & Otimização',
    subtitulo: 'Entenda de forma intuitiva e visual o que é uma derivada, por que ela dá a velocidade e a aceleração instantâneas, a regra da potência e como encontrar máximos, mínimos e velocidade econômica.',
    arquivoModulo: 'modulos/m4-derivadas.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Da Secante à Tangente',
        tituloCurto: 'Derivada = Velocidade',
        titulo: 'Velocidade Instantânea como Derivada',
        resumoExpandido:
          'A velocidade média mede a inclinação da <strong>reta secante</strong> entre dois instantes separados. Quando aproximamos esses dois instantes até $\\Delta t \\to 0$, a secante vira a <strong>reta tangente</strong> naquele ponto — e sua inclinação é a <strong>velocidade instantânea</strong>: $v(t) = \\dfrac{ds}{dt}$.',
        introducao:
          '<p>Se você fez uma viagem de $100\\,\\mathrm{km}$ em $2\\,\\mathrm{h}$, sua velocidade média foi $50\\,\\mathrm{km/h}$ — mas isso não impede que você tenha passado por um radar a $90\\,\\mathrm{km/h}$! O radar não mede média: ele mede a <strong>velocidade instantânea</strong>, calculada em um intervalo de tempo minúsculo.</p>',
        ponteMatematica: [
          '<strong>Reta secante vs. tangente:</strong> secante corta a curva em dois pontos; tangente “encosta” em um único ponto e revela a direção exata da curva ali.',
          '<strong>Notação $\\frac{ds}{dt}$:</strong> não pense nela como uma fração comum para cancelar $d$ com $d$! Ela significa “taxa instantânea de variação de $s$ em relação a $t$”.'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta secante convergindo para a reta tangente quando delta t tende a zero">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Aproximando Δt → 0: a secante (média) vira tangente (instantânea)</text>' +
            '<line x1="80" y1="168" x2="600" y2="168" stroke="#334155" stroke-width="2"/><line x1="80" y1="168" x2="80" y2="44" stroke="#334155" stroke-width="2"/>' +
            '<path d="M100 154 Q260 152 540 50" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
            '<line x1="230" y1="144.86" x2="496" y2="65.67" stroke="#94A3B8" stroke-width="2" stroke-dasharray="6,4"/>' +
            '<line x1="200" y1="148.27" x2="442" y2="91.07" stroke="#D97706" stroke-width="2.8" stroke-linecap="round"/>' +
            '<circle cx="290" cy="127" r="6" fill="#D97706" stroke="#FFFFFF" stroke-width="2"/>' +
            '<circle cx="496" cy="65.67" r="5" fill="#64748B" stroke="#FFFFFF" stroke-width="1.4"/>' +
            '<text x="290" y="120" text-anchor="end" font-size="10.5" font-weight="800" fill="#B45309">t</text>' +
            '<text x="504" y="64" font-size="10.5" font-weight="700" fill="#475569">t + Δt</text>' +
            '<text x="415" y="124" font-size="10.5" font-weight="800" fill="#B45309">Tangente: v(t) = ds/dt</text>' +
            '<text x="380" y="84" font-size="10" font-weight="700" fill="#64748B">Secante: v<tspan dy="2.4" font-size="74%">m</tspan><tspan dy="-2.4"> = Δs/Δt</tspan></text>' +
            '<text x="340" y="188" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Quanto menor Δt, mais a velocidade média se aproxima da leitura do velocímetro.</text>' +
          '</svg>',
        legendaSvg: 'A derivada nasceu exatamente da tentativa de definir velocidade em um único instante.',
        deducao: {
          titulo: 'Passo a passo: por que a derivada de s(t) = 5t² dá 10t',
          condicao: 'limite quando $\\Delta t \\to 0$.',
          passos: [
            { titulo: 'Calcule $s(t + \\Delta t) - s(t)$', eq: '$$5(t + \\Delta t)^2 - 5t^2 = 5(t^2 + 2t\\Delta t + \\Delta t^2) - 5t^2 = 10t\\,\\Delta t + 5\\,\\Delta t^2$$', explicacao: 'Expandimos o quadrado da soma e cancelamos $5t^2$ com $-5t^2$.' },
            { titulo: 'Divida por $\\Delta t$', eq: '$$\\frac{\\Delta s}{\\Delta t} = 10t + 5\\,\\Delta t$$', explicacao: 'Cortamos um fator $\\Delta t$ em cima e em baixo.' },
            { titulo: 'Faça $\\Delta t \\to 0$', eq: '$$v(t) = \\lim_{\\Delta t \\to 0}(10t + 5\\,\\Delta t) = 10t$$', explicacao: 'Quando $\\Delta t$ fica minúsculo, o termo $5\\Delta t$ some e sobra a velocidade instantânea exata.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Para $s(t) = 5t^2$ (SI), compare a velocidade instantânea em $t = 3\\,\\mathrm{s}$ com a velocidade média entre $t = 2\\,\\mathrm{s}$ e $t = 4\\,\\mathrm{s}$.',
          solucao: '$v(t) = ds/dt = 10t \\implies v(3) = \\mathbf{30\\,\\mathrm{m/s}}$. Já $v_m = \\frac{s(4)-s(2)}{4-2} = \\frac{80-20}{2} = \\mathbf{30\\,\\mathrm{m/s}}$. Em qualquer função quadrática, a velocidade média em um intervalo coincide com a instantânea no <em>ponto médio</em> do tempo!'
        },
        simbolos: [
          { simbolo: '$ds/dt$', nome: 'Derivada de $s$ em $t$', detalhe: 'Velocidade instantânea ($\\mathrm{m/s}$)' },
          { simbolo: '$\\lim_{\\Delta t\\to 0}$', nome: 'Limite', detalhe: 'Aproxima $\\Delta t$ de zero sem dividir por zero' }
        ],
        aplicacoes: [
          { titulo: 'Velocímetro digital e GPS', texto: 'Estima $ds/dt$ usando janelas curtíssimas de tempo (milissegundos).' },
          { titulo: 'Taxas de variação em Engenharia', texto: 'A mesma ideia define corrente elétrica ($I = dq/dt$), vazão ($Q = dV/dt$) e taxa de resfriamento ($dT/dt$).' }
        ],
        historia:
          'No final do século XVII, <strong>Isaac Newton</strong> e <strong>Gottfried Leibniz</strong> desenvolveram independentemente o Cálculo Diferencial justamente para resolver problemas de movimento, órbitas e tangentes.',
        errosComuns: [
          '<strong>Achar que velocidade média e instantânea são sempre iguais:</strong> só coincidem quando o movimento é uniforme ($a = 0$).'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Segunda Derivada',
        tituloCurto: 'Aceleração & Regra da Potência',
        titulo: 'Aceleração & Regra da Potência',
        resumoExpandido:
          'A aceleração instantânea é a derivada da velocidade — ou seja, a <strong>segunda derivada da posição</strong>: $a(t) = \\dfrac{dv}{dt} = \\dfrac{d^2s}{dt^2}$. E a ferramenta mais usada na Engenharia é a <strong>regra da potência</strong>: $\\dfrac{d}{dt}(c\\,t^n) = c\\cdot n\\,t^{n-1}$ (“desce o expoente multiplicando e subtrai $1$”).',
        introducao:
          '<p>Sem precisar fazer limites gigantes toda vez, a regra da potência resolve em 2 segundos a derivada de quase todo polinômio da Física — inclusive recuperando automaticamente todas as fórmulas do MUV!</p>',
        ponteMatematica: [
          '<strong>Derivada de constante é zero:</strong> $\\dfrac{d}{dt}(10) = 0$ (uma posição fixa não tem velocidade).',
          '<strong>Derivada de $c\\,t$:</strong> $\\dfrac{d}{dt}(c\\,t^1) = c \\cdot 1 \\cdot t^0 = c$.'
        ],
        svg:
          '<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Derivando s de t do MUV duas vezes para obter v e a">' +
            '<rect x="6" y="6" width="668" height="168" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">A regra da potência recupera todo o MUV em duas linhas!</text>' +
            '<rect x="26" y="56" width="194" height="84" rx="10" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/>' +
            '<text x="123" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Posição s(t)</text>' +
            '<text x="123" y="108" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="800" fill="#1E293B">s₀ + v₀t + ½at²</text>' +
            '<text x="234" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#D97706">d/dt</text>' +
            '<text x="234" y="108" text-anchor="middle" font-size="18" font-weight="900" fill="#D97706">→</text>' +
            '<rect x="250" y="56" width="180" height="84" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="340" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Velocidade v(t)</text>' +
            '<text x="340" y="108" text-anchor="middle" font-size="13.5" font-family="monospace" font-weight="800" fill="#1E293B">v₀ + a·t</text>' +
            '<text x="444" y="92" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">d/dt</text>' +
            '<text x="444" y="108" text-anchor="middle" font-size="18" font-weight="900" fill="#15803D">→</text>' +
            '<rect x="460" y="56" width="194" height="84" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="557" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Aceleração a(t)</text>' +
            '<text x="557" y="108" text-anchor="middle" font-size="13.5" font-family="monospace" font-weight="800" fill="#1E293B">a  (constante)</text>' +
            '<text x="340" y="158" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Na parcela ½·a·t², o 2 desce e cancela o ½: fica exatamente a·t!</text>' +
          '</svg>',
        legendaSvg: 'A derivada de $s(t)$ leva diretamente a $v(t)$, e uma segunda derivada leva a $a(t)$.',
        deducao: {
          titulo: 'Passo a passo: derivando $s(t) = 3t^3 - 6t^2 + 4t + 10$',
          condicao: 'aplique a regra da potência termo a termo.',
          passos: [
            { titulo: 'Primeira derivada → velocidade $v(t)$', eq: '$$v(t) = 3(3t^2) - 6(2t) + 4(1) + 0 = 9t^2 - 12t + 4$$', explicacao: 'Em cada termo, o expoente desceu multiplicando e perdeu $1$.' },
            { titulo: 'Segunda derivada → aceleração $a(t)$', eq: '$$a(t) = 9(2t) - 12(1) + 0 = 18t - 12$$', explicacao: 'Note que agora a aceleração varia com o tempo (não é mais MUV!).' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma partícula segue $s(t) = 2t^3 - 3t^2 + 5$ (SI). Calcule $v(2\\,\\mathrm{s})$ e $a(2\\,\\mathrm{s})$.',
          solucao: 'Derivando termo a termo: $v(t) = 6t^2 - 6t$ e $a(t) = 12t - 6$. Substituindo $t = 2\\,\\mathrm{s}$: $v(2) = 24 - 12 = \\mathbf{12\\,\\mathrm{m/s}}$ e $a(2) = 24 - 6 = \\mathbf{18\\,\\mathrm{m/s}^2}$.'
        },
        simbolos: [
          { simbolo: '$c\\,t^n$', nome: 'Monômio', detalhe: 'Derivada: $c\\cdot n\\,t^{n-1}$' },
          { simbolo: '$d^2s/dt^2$', nome: 'Segunda derivada', detalhe: 'Aceleração instantânea' }
        ],
        aplicacoes: [
          { titulo: 'Controle de motores e robôs', texto: 'Quando a aceleração varia, a derivada de $a(t)$ é chamada de <em>jerk</em> (solavanco) — engenheiros limitam o jerk para evitar vibrações e desgaste mecânico.' }
        ],
        historia:
          'A notação elegante $\\frac{ds}{dt}$ é herança de <strong>Leibniz</strong> (1675); já a notação com ponto $\\dot{s}$ e $\\ddot{s}$ (ainda muito usada em Dinâmica Avançada) veio de <strong>Newton</strong>.',
        errosComuns: [
          '<strong>Esquecer de zerar a constante:</strong> $\\frac{d}{dt}(10) = 0$, e não $10$.',
          '<strong>Esquecer de subtrair $1$ do expoente:</strong> a derivada de $t^3$ é $3t^2$, nunca $3t^3$.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Extremos',
        tituloCurto: 'Máximos e Mínimos',
        titulo: 'Pontos Críticos (v = 0): Máximos e Mínimos',
        resumoExpandido:
          'No topo de uma montanha (<strong>máximo</strong>) ou no fundo de um vale (<strong>mínimo</strong>), a reta tangente fica perfeitamente horizontal — ou seja, <strong>a primeira derivada zera ($f\'(x^*) = 0$)</strong>. O sinal da <strong>segunda derivada</strong> decide qual é qual: $f\'\'(x^*) < 0$ indica máximo; $f\'\'(x^*) > 0$ indica mínimo.',
        introducao:
          '<p>Quando você joga uma bola para o alto, ela sobe enquanto $v > 0$, desce quando $v < 0$, e no exato ponto mais alto a velocidade passa por zero ($ds/dt = 0$). É ali que ocorre o extremo!</p>',
        ponteMatematica: [
          '<strong>Teste da concavidade:</strong> concavidade para baixo ($f\'\' < 0$, forma de $\\cap$) tem um pico (máximo); concavidade para cima ($f\'\' > 0$, forma de $\\cup$) tem um vale (mínimo).'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva com ponto de máximo e ponto de mínimo com tangentes horizontais">' +
            '<rect x="6" y="6" width="668" height="178" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<path d="M50 144 C130 28, 250 28, 340 100 C430 172, 550 172, 630 56" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
            '<line x1="150" y1="50.53" x2="269" y2="50.53" stroke="#15803D" stroke-width="2.5" stroke-dasharray="5,3"/>' +
            '<circle cx="209.52" cy="50.53" r="6" fill="#15803D" stroke="#FFFFFF" stroke-width="1.6"/>' +
            '<text x="209.52" y="36" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">MÁXIMO: f′ = 0 e f″ &lt; 0</text>' +
            '<line x1="411" y1="149.47" x2="530" y2="149.47" stroke="#B91C1C" stroke-width="2.5" stroke-dasharray="5,3"/>' +
            '<circle cx="470.48" cy="149.47" r="6" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1.6"/>' +
            '<text x="470.48" y="170" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">MÍNIMO: f′ = 0 e f″ &gt; 0</text>' +
          '</svg>',
        legendaSvg: 'Em ambos os extremos a inclinação é nula ($f\' = 0$), mas a curvatura ($f\'\'$) tem sinais opostos.',
        deducao: {
          titulo: 'Passo a passo: achando a altura máxima de $h(t) = 20t - 5t^2$',
          condicao: 'derive e iguale a zero.',
          passos: [
            { titulo: 'Derive para achar o ponto crítico', eq: '$$h\'(t) = 20 - 10t = 0 \\implies t^* = 2\\,\\mathrm{s}$$', explicacao: 'É o instante em que a velocidade vertical zera.' },
            { titulo: 'Confirme com a segunda derivada', eq: '$$h\'\'(t) = -10 < 0 \\implies \\text{MÁXIMO!}$$', explicacao: 'Como a concavidade é negativa, $t^* = 2\\,\\mathrm{s}$ é realmente o ponto mais alto.' },
            { titulo: 'Substitua $t^*$ na função original', eq: '$$h_{\\max} = 20(2) - 5(2)^2 = 40 - 20 = 20\\,\\mathrm{m}$$', explicacao: 'Pronto: altura máxima igual a $20\\,\\mathrm{m}$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um projétil vertical tem altura $h(t) = 30t - 5t^2$ (SI). Qual o instante e o valor da altura máxima?',
          solucao: 'Fazemos $v(t) = h\\\'(t) = 30 - 10t = 0 \\implies t = \\mathbf{3\\,\\mathrm{s}}$. Como $h\\\'\\\'(t) = -10 < 0$, é ponto de máximo: $h_{\\max} = 30(3) - 5(9) = \\mathbf{45\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: '$f\'(x^*)=0$', nome: 'Condição necessária', detalhe: 'Tangente horizontal' },
          { simbolo: '$f\'\'(x^*)<0$', nome: 'Máximo local', detalhe: 'Concavidade p/ baixo ($\\cap$)' },
          { simbolo: '$f\'\'(x^*)>0$', nome: 'Mínimo local', detalhe: 'Concavidade p/ cima ($\\cup$)' }
        ],
        aplicacoes: [
          { titulo: 'Dimensionamento de embalagens e estruturas', texto: 'Encontrar o raio e a altura de uma lata cilíndrica que minimiza a área de alumínio usada para um dado volume.' }
        ],
        historia:
          '<strong>Pierre de Fermat</strong> descobriu em 1636 o método dos extremos zerando a taxa de variação — anos antes mesmo de Newton e Leibniz sistematizarem o Cálculo!',
        errosComuns: [
          '<strong>Esquecer de testar o sinal de $f\'\'$:</strong> $f\' = 0$ não garante máximo nem mínimo sem checar a curvatura.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Eficiência Energética',
        tituloCurto: 'Otimização Energética',
        titulo: 'Otimização & Eficiência Energética',
        resumoExpandido:
          'Em transporte e Engenharia, o custo por quilômetro costuma combinar um termo que cai com a velocidade (custo fixo/tempo: $\\alpha/v$) e outro que explode com ela (arrasto do ar: $\\beta v^2$). Zerando a derivada $C\'(v^*) = 0$, encontramos a <strong>velocidade ótima de menor custo</strong>.',
        introducao:
          '<p>Andar muito devagar encarece a viagem porque o tempo (salário, refrigeração, operação) dispara. Andar rápido demais encarece porque a resistência do ar cresce rapidamente. Entre os dois extremos existe sempre um ponto ótimo — e a derivada encontra esse ponto com precisão cirúrgica!</p>',
        ponteMatematica: [
          '<strong>Reescreva fração como expoente negativo antes de derivar:</strong> $\\dfrac{\\alpha}{v} = \\alpha\\,v^{-1}$. Assim, sua derivada é $-\\alpha\\,v^{-2} = -\\dfrac{\\alpha}{v^2}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Curva de custo total em função da velocidade mostrando o ponto de mínimo v estrela">' +
            '<rect x="6" y="6" width="668" height="178" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="80" y1="150" x2="600" y2="150" stroke="#334155" stroke-width="2"/><line x1="80" y1="150" x2="80" y2="32" stroke="#334155" stroke-width="2"/>' +
            '<text x="72" y="42" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">C(v)</text>' +
            '<text x="598" y="168" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">v</text>' +
            '<path d="M120 46 Q250 144 330 120 Q430 90 560 40" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
            '<line x1="296.59" y1="124.72" x2="296.59" y2="150" stroke="#15803D" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<circle cx="296.59" cy="124.72" r="6" fill="#15803D" stroke="#FFFFFF" stroke-width="2"/>' +
            '<text x="296.59" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">v* (custo mínimo)</text>' +
            '<text x="155" y="72" font-size="9.5" font-weight="700" fill="#D97706">domina α/v (tempo)</text>' +
            '<text x="480" y="68" font-size="9.5" font-weight="700" fill="#B91C1C">domina β·v² (arrasto)</text>' +
          '</svg>',
        legendaSvg: 'A soma de uma parcela decrescente ($\\alpha/v$) com uma crescente ($\\beta v^2$) forma um vale com custo mínimo único.',
        deducao: {
          titulo: 'Dedução passo a passo: encontrando a velocidade econômica $v^*$',
          condicao: '$C(v) = \\dfrac{\\alpha}{v} + \\beta v^2$ com $\\alpha, \\beta, v > 0$.',
          passos: [
            { titulo: 'Reescreva com expoente negativo e derive', eq: '$$C\'(v) = -\\alpha\\,v^{-2} + 2\\beta v = -\\frac{\\alpha}{v^2} + 2\\beta v$$', explicacao: 'Derivamos cada termo separadamente pela regra da potência.' },
            { titulo: 'Iguale a zero e isole $v^3$', eq: '$$2\\beta v = \\frac{\\alpha}{v^2} \\implies 2\\beta v^3 = \\alpha \\implies v^3 = \\frac{\\alpha}{2\\beta}$$', explicacao: 'Multiplicamos os dois lados por $v^2$ para tirar a fração.' },
            { titulo: 'Tire a raiz cúbica', eq: '$$v^* = \\sqrt[3]{\\frac{\\alpha}{2\\beta}}$$', explicacao: 'É a velocidade de equilíbrio ótimo entre custo temporal e gasto energético!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Se o custo por km de um caminhão for modelado por $C(v) = \\dfrac{1200}{v} + 0{,}12\\,v$ ($v$ em $\\mathrm{km/h}$), qual a velocidade que minimiza o custo?',
          solucao: 'Derivando: $C\\\'(v) = -\\dfrac{1200}{v^2} + 0{,}12 = 0 \\implies v^2 = \\dfrac{1200}{0{,}12} = 10\\,000 \\implies v^* = \\mathbf{100\\,\\mathrm{km/h}}$.'
        },
        simbolos: [
          { simbolo: '$\\alpha/v$', nome: 'Parcela de tempo', detalhe: 'Cai quando $v$ aumenta' },
          { simbolo: '$\\beta v^2$', nome: 'Parcela aerodinâmica', detalhe: 'Cresce rapidamente com $v$' }
        ],
        aplicacoes: [
          { titulo: 'Transporte rodoviário, naval e aéreo', texto: 'Empresas de frete e companhias aéreas calculam a velocidade de cruzeiro ótima (<em>slow steaming</em> em navios) economizando milhões de litros de combustível.' },
          { titulo: 'Telemetria de freios ABS e controle de estabilidade (ESP)', texto: 'Sensores de roda estimam a taxa de variação instantânea $dv/dt$ em milissegundos para evitar o travamento dos pneus e manter a dirigibilidade em curvas.' },
          { titulo: 'Projeto de elevadores e trens de alta velocidade (controle de Jerk)', texto: 'A derivada terceira da posição ($j = da/dt = d^3s/dt^3$) é limitada em normas de conforto humano para evitar trancos bruscos na partida e na parada.' }
        ],
        historia:
          'A otimização via derivadas é um dos pilares da Engenharia moderna — da aerodinâmica de veículos até o treinamento de redes neurais por descida do gradiente.',
        errosComuns: [
          '<strong>Derivar $1/v$ como $1$ ou $0$:</strong> lembre que $1/v = v^{-1}$, então a derivada é $-v^{-2} = -1/v^2$.',
          '<strong>Confundir secante com tangente:</strong> velocidade média entre $t_1$ e $t_2$ é secante; velocidade instantânea em $t_0$ exige o limite $\\Delta t \\to 0$ (derivada).',
          '<strong>Parar em $f\\\'(x^*)=0$ sem classificar:</strong> sempre verifique o sinal da segunda derivada ($f\\\'\\\'(x^*) > 0$ é mínimo; $f\\\'\\\'(x^*) < 0$ é máximo).',
          '<strong>Esquecer unidades derivadas:</strong> se $s(t) = c\\,t^3$ em metros e segundos, a constante $c$ tem unidade $\\mathrm{m/s^3}$, garantindo coerência dimensional!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Derivadas com Ruído, Taylor & Otimização Real",
      "subtitulo": "Por que derivar dados experimentais diretamente explode o ruído — e como otimizar projetos com restrições.",
      "ondeQuebra": {
        "resumo": "No papel, derivar $s(t)$ é limpo e exato. Com dados reais medidos a cada $\\Delta t$, pequenas flutuações de ruído $\\varepsilon$ são amplificadas em $\\Delta t^{-1}$ ao calcular diferenças finitas:",
        "eq": "$$v_i \\approx \\frac{s_{i+1} - s_{i-1}}{2\\Delta t} \\qquad \\delta v \\sim \\frac{\\sqrt{2}\\,\\varepsilon}{2\\Delta t}$$",
        "pontos": [
          "<strong>Amplificação de ruído:</strong> diminuir $\\Delta t$ reduz o erro de truncamento, mas faz o erro de medição explodir (dilema clássico de Engenharia!).",
          "<strong>Extremos globais vs. locais:</strong> zerar $f'(x)=0$ pode encontrar apenas um mínimo local ou ponto de sela — e o ótimo real às vezes mora na <em>fronteira</em> do domínio.",
          "<strong>Múltiplas variáveis:</strong> otimizar custo + massa + eficiência exige derivadas parciais e multiplicadores de Lagrange."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Cálculo Numérico",
          "texto": "Diferenças finitas (centradas), suavização por ajuste polinomial (Savitzky-Golay), método de Newton-Raphson e séries de Taylor."
        },
        {
          "disciplina": "Ciência de Dados & IA",
          "texto": "Gradiente descendente usa derivadas parciais para minimizar funções de custo em milhões de parâmetros."
        },
        {
          "disciplina": "Pesquisa Operacional & Projeto",
          "texto": "Otimização multiobjetivo (fronteira de Pareto): eficiência máxima quase nunca coincide com custo mínimo."
        }
      ],
      "desafio": {
        "titulo": "Como obter a aceleração real sem enlouquecer com o ruído?",
        "enunciado": "Um sensor óptico mede a posição $s(t)$ de um carrinho a cada $10\\,\\mathrm{ms}$ com ruído de apenas $\\pm 0{,}5\\,\\mathrm{mm}$. Ao calcular $a(t) = (s_{i+1} - 2s_i + s_{i-1})/\\Delta t^2$, <strong>qual é a ordem de grandeza do ruído que explode em $a(t)$</strong> — e que estratégia você usaria antes de derivar duas vezes?",
        "criterios": [
          "Estimar a escala $\\varepsilon / \\Delta t^2 = 5\\times 10^{-4} / (10^{-2})^2 = 5\\,\\mathrm{m/s}^2$ (metade da gravidade de puro ruído!).",
          "Propor soluções reais: ajustar primeiro uma curva suave (regressão/spline) e derivar o modelo, ou aumentar o passo/aplicar filtro passa-baixa.",
          "Discutir o compromisso entre suavizar demais (perder picos rápidos reais) e suavizar de menos (enxergar só ruído)."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Derivadas (M4): medir posição a cada 10 ms com ruído de 0,5 mm e derivar duas vezes para obter aceleração. Me guie com perguntas socráticas sobre o ruído e como contorná-lo!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Stewart — Cálculo Vol. 1 (Otimização)",
          "texto": "Seção de problemas de otimização com fronteira fechada e testes de segunda derivada."
        },
        {
          "tipo": "Leitura",
          "titulo": "Chapra & Canale — Métodos Numéricos",
          "texto": "Cap. 23 (Diferenciação Numérica): mostra exatamente o compromisso entre erro de truncamento e ruído de arredondamento."
        },
        {
          "tipo": "Projeto",
          "titulo": "Compare derivada analítica vs. numérica",
          "texto": "Ajuste $s(t) = s_0 + v_0 t + \\frac{1}{2}at^2$ no Lab de Dados e compare $a$ do ajuste com a diferença segunda ponto a ponto.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 2: velocidade e aceleração instantâneas como derivadas.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Seção 2-2 e revisão de Cálculo diferencial aplicado à Cinemática.' },
      { autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.', obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).', onde: 'Capítulo 8 (Movimento): excelente introdução intuitiva à derivada como velocidade.' },
      { autor: 'STEWART, J.', obra: 'Cálculo — Vol. 1 (Cengage).', onde: 'Regra da potência, pontos críticos e problemas de otimização.' }
    ]
  };
})();
