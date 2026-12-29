/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M5: Queda Livre, Lançamento Vertical & Horizontal
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m5 = {
    codigo: 'M5',
    unidade: 'Unidade 2',
    titulo: 'Queda Livre, Lançamento Vertical e Horizontal',
    subtitulo: 'Veja como a queda livre é apenas o MUV com aceleração g, explore a simetria da subida e descida, a independência de Galileu no 2D e o cálculo do tempo de reação.',
    arquivoModulo: 'modulos/m5-queda-livre.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Gravidade Uniforme',
        tituloCurto: 'Queda Livre',
        titulo: 'Queda Livre (Desprezando a Resistência do Ar)',
        resumoExpandido:
          'A <strong>queda livre</strong> não exige decorar fórmulas novas: é exatamente o <strong>MUV</strong> com velocidade inicial $v_0 = 0$ e aceleração constante $a = g \\approx 9{,}8\\,\\mathrm{m/s^2}$ (frequentemente arredondada para $10\\,\\mathrm{m/s^2}$ em estimativas). <strong>Sem resistência do ar, todos os corpos caem igualmente rápido, independentemente da massa.</strong>',
        introducao:
          '<p>Soltando uma pena e um martelo no ar, o martelo chega antes porque o ar freia muito mais a pena. No vácuo — como o astronauta David Scott demonstrou na Lua durante a missão Apollo 15 (1971) — <strong>os dois atingem o chão juntos!</strong></p>',
        ponteMatematica: [
          '<strong>Isolando o tempo em $h = \\frac{1}{2}g t^2$:</strong> multiplique os dois lados por $2$ ($2h = g t^2$), divida por $g$ ($t^2 = 2h/g$) e tire a raiz quadrada: <strong>$t = \\sqrt{\\dfrac{2h}{g}}$</strong>.'
        ],
        svg:
          '<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Fotografia estroboscópica da queda livre mostrando espaçamento crescente">' +
            '<rect x="6" y="6" width="668" height="198" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Queda livre a cada 1 segundo (g ≈ 10 m/s², sem ar)</text>' +
            '<line x1="160" y1="48" x2="160" y2="188" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<circle cx="160" cy="52" r="7" fill="#00526B"/><text x="190" y="56" font-size="10.5" font-weight="800" fill="#00526B">t = 0 s  →  h = 0 m   |  v = 0 m/s</text>' +
            '<circle cx="160" cy="68" r="7" fill="#15803D"/><text x="190" y="72" font-size="10.5" font-weight="800" fill="#15803D">t = 1 s  →  h = 5 m   |  v = 10 m/s</text>' +
            '<circle cx="160" cy="112" r="7" fill="#D97706"/><text x="190" y="116" font-size="10.5" font-weight="800" fill="#B45309">t = 2 s  →  h = 20 m  |  v = 20 m/s  (+15 m)</text>' +
            '<circle cx="160" cy="182" r="7" fill="#B91C1C"/><text x="190" y="186" font-size="10.5" font-weight="800" fill="#B91C1C">t = 3 s  →  h = 45 m  |  v = 30 m/s  (+25 m)</text>' +
            '<rect x="470" y="64" width="180" height="106" rx="10" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.6"/>' +
            '<text x="560" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">As 3 fórmulas do MUV</text>' +
            '<text x="560" y="112" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#14532D">h = ½·g·t²</text>' +
            '<text x="560" y="134" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#14532D">v = g·t</text>' +
            '<text x="560" y="156" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#14532D">v² = 2·g·h</text>' +
          '</svg>',
        legendaSvg: 'A proporção de Galileu ($5, 15, 25\\,\\mathrm{m} \\Rightarrow 1:3:5$) aparece diretamente na queda livre!',
        deducao: {
          titulo: 'Passo a passo: convertendo o MUV (M3) para queda livre',
          condicao: 'eixo apontando para baixo, $s_0 = 0$, $v_0 = 0$ e $a = g$.',
          passos: [
            { titulo: 'Velocidade', eq: '$$v = v_0 + a t \\implies v = g\\,t$$', explicacao: 'A cada segundo a rapidez aumenta em $\\approx 9{,}8\\,\\mathrm{m/s}$.' },
            { titulo: 'Altura percorrida', eq: '$$s = s_0 + v_0 t + \\tfrac{1}{2}a t^2 \\implies h = \\tfrac{1}{2}g\\,t^2$$', explicacao: 'Como $v_0 = 0$, só sobra o termo quadrático.' },
            { titulo: 'Torricelli', eq: '$$v^2 = v_0^2 + 2 a \\Delta s \\implies v^2 = 2\\,g\\,h \\implies v = \\sqrt{2gh}$$', explicacao: 'Dá a velocidade de impacto sem precisar calcular o tempo antes!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um sensor cai do repouso de uma torre de $h = 45\\,\\mathrm{m}$ ($g = 10\\,\\mathrm{m/s}^2$, sem arrasto). Qual o tempo de queda e a velocidade ao tocar o solo?',
          solucao: '$t = \\sqrt{\\dfrac{2h}{g}} = \\sqrt{\\dfrac{90}{10}} = \\mathbf{3{,}0\\,\\mathrm{s}}$. A velocidade final vale $v = g t = 10 \\times 3 = \\mathbf{30\\,\\mathrm{m/s}}$ ($108\\,\\mathrm{km/h}$).'
        },
        simbolos: [
          { simbolo: '$g$', nome: 'Aceleração da gravidade', detalhe: '$\\approx 9{,}81\\,\\mathrm{m/s^2}$ na Terra' },
          { simbolo: '$h$', nome: 'Altura de queda', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$v$', nome: 'Velocidade ao cair', detalhe: 'Independe da massa!' }
        ],
        aplicacoes: [
          { titulo: 'Segurança do trabalho (NR-35)', texto: 'Uma ferramenta que cai de um andaime de $20\\,\\mathrm{m}$ atinge o solo a $v = \\sqrt{2\\cdot 10\\cdot 20} = 20\\,\\mathrm{m/s} = 72\\,\\mathrm{km/h}$ — energia potencialmente fatal.' }
        ],
        historia:
          'A tradição atribui a <strong>Galileu</strong> experimentos na Torre de Pisa (e seus rigorosos experimentos reais com planos inclinados) que refutaram a ideia aristotélica de que a massa controla o tempo de queda.',
        errosComuns: [
          '<strong>Achar que o objeto mais pesado cai mais rápido no vácuo:</strong> falso — a massa cancela na 2ª Lei de Newton ($mg = ma \\Rightarrow a = g$).',
          '<strong>Esquecer a raiz quadrada em $v = \\sqrt{2gh}$.</strong>'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Simetria Temporal',
        tituloCurto: 'Lançamento Vertical',
        titulo: 'Lançamento Vertical para Cima',
        resumoExpandido:
          'Ao lançar um corpo para cima com $v_0$ (eixo $+y$ para cima, $a = -g$), ele sobe freando até $v = 0$ no topo e desce acelerando com perfeita <strong>simetria</strong>: <strong>$t_{\\text{sub}} = t_{\\text{desc}} = v_0/g$</strong>, tempo total $t_{\\text{total}} = 2 v_0/g$ e altura máxima <strong>$H_{\\max} = v_0^2/(2g)$</strong>.',
        introducao:
          '<p>Sem ar, tudo o que acontece na subida é o espelho exato da descida: ao passar pela mesma altura, o objeto tem a <em>mesma rapidez</em> $|v|$, apenas com o sinal trocado (subindo $+$, descendo $-$).</p>',
        ponteMatematica: [
          '<strong>Adote o eixo antes de tudo:</strong> se você escolheu “para cima = positivo”, então $v_0 > 0$ e $a = -g$ durante <em>toda</em> a viagem (subida, topo e descida).'
        ],
        svg:
          '<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Simetria temporal entre subida e descida no lançamento vertical">' +
            '<rect x="6" y="6" width="668" height="203" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="80" y1="176" x2="600" y2="176" stroke="#334155" stroke-width="2.4"/>' +
            '<path d="M240 176 L240 62" stroke="#15803D" stroke-width="2.8" stroke-dasharray="6,3"/>' +
            '<path d="M280 62 L280 176" stroke="#B91C1C" stroke-width="2.8" stroke-dasharray="6,3"/>' +
            '<circle cx="240" cy="176" r="6" fill="#15803D"/><circle cx="260" cy="54" r="7" fill="#D97706"/><circle cx="280" cy="176" r="6" fill="#B91C1C"/>' +
            '<line x1="215" y1="170" x2="215" y2="118" stroke="#15803D" stroke-width="2.8"/><polygon points="215,112 210,122 220,122" fill="#15803D"/>' +
            '<text x="206" y="148" text-anchor="end" font-size="10.5" font-weight="800" fill="#15803D">+v₀</text>' +
            '<line x1="305" y1="118" x2="305" y2="170" stroke="#B91C1C" stroke-width="2.8"/><polygon points="305,176 300,166 310,166" fill="#B91C1C"/>' +
            '<text x="315" y="148" font-size="10.5" font-weight="800" fill="#B91C1C">−v₀</text>' +
            '<text x="260" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Topo: v = 0, mas a = −g ≠ 0!</text>' +
            '<rect x="385" y="64" width="250" height="96" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.6"/>' +
            '<text x="510" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Simetria perfeita (sem ar)</text>' +
            '<text x="510" y="110" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350F">t<tspan dy="2.4" font-size="74%">subida</tspan><tspan dy="-2.4"> = t</tspan><tspan dy="2.4" font-size="74%">descida</tspan><tspan dy="-2.4"> = v₀ / g</tspan></text>' +
            '<text x="510" y="130" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350F">H<tspan dy="2.4" font-size="74%">máx</tspan><tspan dy="-2.4"> = v₀² / (2g)</tspan></text>' +
            '<text x="510" y="150" text-anchor="middle" font-size="10.5" font-weight="700" fill="#78350F">t<tspan dy="2.4" font-size="74%">total</tspan><tspan dy="-2.4"> = 2 · v₀ / g</tspan></text>' +
          '</svg>',
        legendaSvg: 'Na mesma altura, a bola sobe com $+v$ e desce com $-v$. A gravidade $-g$ nunca “desliga” no topo!',
        deducao: {
          titulo: 'Dedução passo a passo: tempo de subida e altura máxima',
          condicao: 'eixo $+y$ para cima, $a = -g$, e no topo $v = 0$.',
          passos: [
            { titulo: 'Tempo de subida ($v = v_0 - g t$)', eq: '$$0 = v_0 - g\\,t_{\\text{sub}} \\implies t_{\\text{sub}} = \\frac{v_0}{g}$$', explicacao: 'Substituímos $v = 0$ no ponto mais alto.' },
            { titulo: 'Altura máxima (Torricelli)', eq: '$$0^2 = v_0^2 - 2g\\,H_{\\max} \\implies H_{\\max} = \\frac{v_0^2}{2g}$$', explicacao: 'Note que dobrar $v_0$ quadruplica a altura máxima ($2^2 = 4\\times$).' },
            { titulo: 'Tempo total (simetria até voltar ao nível inicial)', eq: '$$y = v_0 t - \\tfrac{1}{2}g t^2 = 0 \\implies t\\left(v_0 - \\tfrac{1}{2}gt\\right) = 0 \\implies t_{\\text{total}} = \\frac{2v_0}{g}$$', explicacao: 'Exatamente o dobro do tempo de subida.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma bola é lançada verticalmente para cima com $v_0 = 20\\,\\mathrm{m/s}$ ($g = 10\\,\\mathrm{m/s}^2$). Determine tempo de subida, altura máxima e tempo total de voo.',
          solucao: '$t_s = v_0/g = 20/10 = \\mathbf{2{,}0\\,\\mathrm{s}}$; $h_{\\max} = v_0^2/(2g) = 400/20 = \\mathbf{20\\,\\mathrm{m}}$; por simetria, $t_{\\text{total}} = 2t_s = \\mathbf{4{,}0\\,\\mathrm{s}}$.'
        },
        simbolos: [
          { simbolo: '$t_{\\text{sub}}$', nome: 'Tempo até o topo', detalhe: '$v_0 / g$' },
          { simbolo: '$H_{\\max}$', nome: 'Altura máxima', detalhe: 'Proporcional a $v_0^2$' }
        ],
        aplicacoes: [
          { titulo: 'Chafarizes e jatos d’água', texto: 'A altura de uma fonte depende do quadrado da velocidade do bico: para dobrar a altura do jato, é preciso dobrar a velocidade ($4\\times$ mais pressão).' }
        ],
        historia:
          'A simetria temporal do lançamento vertical foi uma das provas usadas por Galileu para mostrar que a gravidade age de forma contínua e uniforme em todo o trajeto.',
        errosComuns: [
          '<strong>Dizer que $a = 0$ no topo:</strong> se $a$ fosse zero com $v = 0$, o objeto ficaria flutuando lá para sempre!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Independência de Galileu',
        tituloCurto: 'Lançamento Horizontal (2D)',
        titulo: 'Lançamento Horizontal (2D)',
        resumoExpandido:
          'Pelo <strong>Princípio da Independência de Galileu</strong>, o lançamento horizontal é a soma de dois movimentos que não se atrapalham: <strong>MRU na horizontal</strong> ($x = v_0 t$) e <strong>queda livre na vertical</strong> ($y = \\frac{1}{2} g t^2$). O elo entre os dois é o <strong>tempo de queda $t = \\sqrt{2h/g}$</strong>!',
        introducao:
          '<p>Se você empurrar uma bola para fora de uma mesa ao mesmo tempo em que deixa outra cair parada da mesma altura, <strong>as duas batem no chão no exato mesmo instante!</strong> A velocidade horizontal não atrasa nem acelera a gravidade.</p>',
        ponteMatematica: [
          '<strong>Separe em duas colunas (X e Y):</strong> nunca misture $v_0$ horizontal com $g$ vertical na mesma equação. A única variável compartilhada pelas duas colunas é o tempo $t$.'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição do lançamento horizontal em MRU em x e queda livre em y">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<rect x="28" y="62" width="110" height="106" fill="#E2E8F0" stroke="#64748B" stroke-width="1.6"/>' +
            '<text x="83" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">Altura h</text>' +
            '<line x1="138" y1="168" x2="620" y2="168" stroke="#334155" stroke-width="2.4"/>' +
            '<path d="M138 62 Q330 62 522 168" fill="none" stroke="#00526B" stroke-width="3"/>' +
            '<circle cx="138" cy="62" r="6" fill="#D97706"/>' +
            '<circle cx="266" cy="74" r="5" fill="#D97706"/>' +
            '<circle cx="394" cy="109" r="5" fill="#D97706"/>' +
            '<circle cx="522" cy="168" r="6" fill="#D97706"/>' +
            '<!-- Projeção vertical -->' +
            '<circle cx="138" cy="74" r="4" fill="#15803D"/><circle cx="138" cy="109" r="4" fill="#15803D"/><circle cx="138" cy="168" r="4" fill="#15803D"/>' +
            '<line x1="138" y1="62" x2="188" y2="62" stroke="#00526B" stroke-width="2.6"/><polygon points="194,62 184,57 184,67" fill="#00526B"/>' +
            '<text x="166" y="53" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">v₀ (cte)</text>' +
            '<text x="330" y="188" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Alcance A = v₀ · t<tspan dy="2.4" font-size="74%">queda</tspan><tspan dy="-2.4"> = v₀ · √(2h/g)</tspan></text>' +
            '<text x="530" y="74" font-size="10.5" font-weight="800" fill="#15803D">Eixo Y: Queda livre (y = ½gt²)</text>' +
            '<text x="530" y="94" font-size="10.5" font-weight="800" fill="#00526B">Eixo X: MRU (x = v₀·t)</text>' +
          '</svg>',
        legendaSvg: 'Os pontos verdes (queda livre) e laranja (parábola) descem sempre na mesma altura em cada instante.',
        deducao: {
          titulo: 'Dedução passo a passo: fórmula do alcance horizontal A',
          condicao: 'despreza-se o ar; $v_{0y} = 0$ e $v_x = v_0 = \\text{cte}$.',
          passos: [
            { titulo: 'Ache o tempo de queda pelo eixo Y', eq: '$$h = \\frac{1}{2}g\\,t^2 \\implies t = \\sqrt{\\frac{2h}{g}}$$', explicacao: 'Quem decide quando bate no chão é apenas a altura $h$.' },
            { titulo: 'Substitua esse tempo no eixo X (MRU)', eq: '$$A = x(t) = v_0\\,t = v_0\\sqrt{\\frac{2h}{g}}$$', explicacao: 'Enquanto cai, o corpo avança horizontalmente sempre com a mesma velocidade $v_0$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um drone a $h = 20\\,\\mathrm{m}$ de altura voa na horizontal a $v_0 = 15\\,\\mathrm{m/s}$ e solta um pacote ($g = 10\\,\\mathrm{m/s}^2$). A que distância horizontal o pacote atinge o chão?',
          solucao: 'Pelo eixo $y$: $t = \\sqrt{2(20)/10} = \\mathbf{2{,}0\\,\\mathrm{s}}$. Pelo eixo $x$ (MRU): $A = v_0 t = 15 \\times 2 = \\mathbf{30\\,\\mathrm{m}}$ à frente do ponto de liberação.'
        },
        simbolos: [
          { simbolo: '$A$', nome: 'Alcance horizontal', detalhe: 'Distância até tocar o solo' },
          { simbolo: '$v_x = v_0$', nome: 'Componente horizontal', detalhe: 'Constante (sem arrasto)' },
          { simbolo: '$v_y = gt$', nome: 'Componente vertical', detalhe: 'Cresce como queda livre' }
        ],
        aplicacoes: [
          { titulo: 'Lançamento aéreo de suprimentos e combate a incêndio', texto: 'Pilotos precisam soltar carga ou água <em>antes</em> do alvo, compensando o avanço horizontal $A = v_0\\sqrt{2h/g}$.' }
        ],
        historia:
          'A percepção de que os movimentos horizontal e vertical se superpõem independentemente permitiu a <strong>Galileu</strong> demonstrar matematicamente pela primeira vez que projéteis descrevem <strong>parábolas</strong>.',
        errosComuns: [
          '<strong>Achar que o tempo de queda aumenta quando $v_0$ aumenta:</strong> em solo plano e sem ar, o tempo depende <em>exclusivamente</em> da altura $h$!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Aplicação Prática',
        tituloCurto: 'Tempo de Reação',
        titulo: 'Tempo de Reação & Gotículas (TBL Espirro)',
        resumoExpandido:
          'O famoso <strong>teste da régua</strong> transforma distância de queda ($d$) em <strong>tempo de reação humano ($t_r$)</strong> usando a equação da queda livre: <strong>$t_r = \\sqrt{\\dfrac{2d}{g}}$</strong>. A mesma cinemática 2D ajuda a estimar até onde gotículas de um espirro viajam!',
        introducao:
          '<p>Um tempo de reação visual típico gira em torno de $0{,}20\\,\\mathrm{s}$ (uma régua cai cerca de $20\\,\\mathrm{cm}$ antes de você pegá-la). Durante uma distração no celular ao dirigir a $72\\,\\mathrm{km/h}$ ($20\\,\\mathrm{m/s}$), em apenas $1\\,\\mathrm{s}$ o carro já percorreu $20\\,\\mathrm{m}$ sem você sequer encostar no freio!</p>',
        ponteMatematica: [
          '<strong>Unidade de $d$:</strong> se a régua marca em centímetros, converta para metros antes de jogar na fórmula com $g$ em $\\mathrm{m/s^2}$ ($20\\,\\mathrm{cm} = 0{,}20\\,\\mathrm{m}$).'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escala de conversão entre distância de queda da régua e tempo de reação">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Régua como cronômetro humano: t<tspan dy="2.4" font-size="74%">r</tspan><tspan dy="-2.4"> = √(2d/g)</tspan></text>' +
            '<rect x="90" y="64" width="500" height="32" rx="6" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/>' +
            '<line x1="140" y1="64" x2="140" y2="96" stroke="#15803D" stroke-width="2.5"/><text x="140" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">5 cm → 0,10 s</text>' +
            '<line x1="290" y1="64" x2="290" y2="96" stroke="#00526B" stroke-width="2.5"/><text x="290" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">20 cm → 0,20 s</text>' +
            '<line x1="520" y1="64" x2="520" y2="96" stroke="#B91C1C" stroke-width="2.5"/><text x="520" y="118" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">45 cm → 0,30 s</text>' +
            '<text x="340" y="154" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Escala NÃO linear: triplicar o tempo de reação (0,10 → 0,30 s) multiplica a distância por 9 (5 → 45 cm)!</text>' +
          '</svg>',
        legendaSvg: 'A escala de tempo em uma régua vertical é quadrática — pequenas distrações geram grandes quedas.',
        deducao: {
          titulo: 'Passo a passo: calculando $t_r$ a partir de $d = 20\\,\\mathrm{cm}$',
          condicao: '$g \\approx 9{,}8\\,\\mathrm{m/s^2}$ e queda a partir do repouso.',
          passos: [
            { titulo: 'Converta para metros', eq: '$$d = 20\\,\\mathrm{cm} = 0{,}20\\,\\mathrm{m}$$', explicacao: 'Deixe sempre consistente com $g$ em $\\mathrm{m/s^2}$.' },
            { titulo: 'Aplique $t_r = \\sqrt{2d/g}$', eq: '$$t_r = \\sqrt{\\frac{2 \\cdot 0{,}20}{9{,}8}} \\approx \\sqrt{0{,}0408} \\approx 0{,}20\\,\\mathrm{s}$$', explicacao: 'Atenção: não esqueça de converter $\\mathrm{cm}$ para $\\mathrm{m}$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'No teste da régua em laboratório, ela caiu $d = 12{,}5\\,\\mathrm{cm}$ antes de ser segurada ($g = 10\\,\\mathrm{m/s}^2$). Qual o tempo de reação do estudante?',
          solucao: 'Primeiro convertemos para SI: $d = 0{,}125\\,\\mathrm{m}$. Logo $t_r = \\sqrt{\\dfrac{2 \\times 0{,}125}{10}} = \\sqrt{0{,}025} \\approx \\mathbf{0{,}16\\,\\mathrm{s}}$ ($158\\,\\mathrm{ms}$).'
        },
        simbolos: [
          { simbolo: '$t_r$', nome: 'Tempo de reação', detalhe: 'Unidade SI: $\\mathrm{s}$' },
          { simbolo: '$d$', nome: 'Distância caída na régua', detalhe: 'Converter p/ $\\mathrm{m}$' }
        ],
        aplicacoes: [
          { titulo: 'Engenharia de segurança viária', texto: 'Normas rodoviárias consideram $t_r \\approx 1{,}0\\,\\text{a}\\,2{,}5\\,\\mathrm{s}$ para o tempo de percepção + reação do motorista antes do início da frenagem.' },
          { titulo: 'Biossegurança e distanciamento (TBL)', texto: 'O alcance de gotículas balísticas maiores depende da altura da boca ($h \\approx 1{,}6\\,\\mathrm{m}$) e da velocidade inicial do jato.' },
          { titulo: 'Ensaios de queda livre para calibração de acelerômetros (MEMS)', texto: 'Em câmaras de vácuo ou torres de queda, a aceleração medida aproxima-se de $g \\approx 9{,}81\\,\\mathrm{m/s^2}$, servindo para calibrar sensores de smartphones e drones.' },
          { titulo: 'Cálculo de alcance de drenagem e vertedouros hidráulicos', texto: 'A lâmina d\\\'água que deixa uma calha horizontal obedece ao lançamento horizontal ($t_q = \\sqrt{2H/g}$, $x = v_0 t_q$).' }
        ],
        historia:
          'A medida fisiológica do tempo de reação usando física básica começou no século XIX com experimentos de <strong>Hermann von Helmholtz</strong> para medir a velocidade dos impulsos nervosos.',
        errosComuns: [
          '<strong>Jogar $d$ em centímetros dentro da fórmula com $g = 10\\,\\mathrm{m/s^2}$:</strong> dá um tempo $10\\times$ maior que o real!',
          '<strong>Dizer que $a = 0$ no ponto mais alto:</strong> apenas $v_y = 0$ se anula por um instante; a gravidade $g$ atua durante toda a subida, topo e descida!',
          '<strong>Achar que corpo mais pesado cai mais rápido:</strong> desprezando o arrasto do ar, a massa se cancela na 2ª Lei ($mg = ma \\Rightarrow a = g$).',
          '<strong>Somar $v_x + v_y$ algebricamente:</strong> são vetores perpendiculares! Use Pitágoras: $v = \\sqrt{v_x^2 + v_y^2}$.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Velocidade Terminal, Atmosfera & Gravidade Variável",
      "subtitulo": "Por que uma gota de chuva não perfura o capacete — e como salta quem cai da estratosfera.",
      "ondeQuebra": {
        "resumo": "No vácuo com $g$ constante, $v(t) = gt$ cresce para sempre. Na atmosfera real, o arrasto do ar equilibra o peso e o corpo atinge uma <strong>velocidade terminal</strong> constante $v_t$:",
        "eq": "$$v_t = \\sqrt{\\frac{2mg}{\\rho\\,C_d\\,A}} \\qquad v(t) = v_t\\,\\tanh\\!\\left(\\frac{gt}{v_t}\\right)$$",
        "pontos": [
          "<strong>Por que a área relativa importa tanto:</strong> objetos pequenos têm razão área/massa enorme — uma formiga cai de qualquer altura sem se machucar, enquanto um humano em queda livre atinge $\\sim 55\\,\\mathrm{m/s}$ ($200\\,\\mathrm{km/h}$).",
          "<strong>Estratosfera (salto Red Bull Stratos):</strong> a $39\\,\\mathrm{km}$ de altitude a densidade $\\rho$ é $\\sim 100\\times$ menor — permitindo ultrapassar a velocidade do som antes do ar frear o corpo!",
          "<strong>Variação de $g(h)$:</strong> $g(h) = g_0/(1 + h/R_T)^2$ cai cerca de $1\\%$ a cada $32\\,\\mathrm{km}$ de subida."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Cálculo & EDOs",
          "texto": "Resolver $m\\,dv/dt = mg - cv^2$ por separação de variáveis gera a função $\\tanh$ naturalmente!"
        },
        {
          "disciplina": "Engenharia Aeroespacial",
          "texto": "Projeto de paraquedas, reentrada de cápsulas e pouso de estágios reutilizáveis combinam $v_t$ e aquecimento aerodinâmico."
        },
        {
          "disciplina": "Bioengenharia & Meteorologia",
          "texto": "Sedimentação em centrífugas (Lei de Stokes), gotículas de espirro/aerossóis e queda de granizo."
        }
      ],
      "desafio": {
        "titulo": "Queda de um drone com falha de motor: quanto precisa o paraquedas?",
        "enunciado": "Um drone comercial de $3\\,\\mathrm{kg}$ perde os motores a $60\\,\\mathrm{m}$ do chão e precisa tocar o solo abaixo de $v_t = 5\\,\\mathrm{m/s}$ para não quebrar a carga. <strong>Como você estimaria o raio do paraquedas</strong> (usando $C_d \\approx 1{,}4$, $\\rho \\approx 1{,}2\\,\\mathrm{kg/m}^3$) e qual outro risco surge ao abrir o paraquedas perto do solo?",
        "criterios": [
          "Usar $v_t = \\sqrt{2mg/(\\rho C_d A)}$ para estimar a área necessária ($A \\approx 1{,}4\\,\\mathrm{m}^2$, raio $\\approx 0{,}67\\,\\mathrm{m}$).",
          "Lembrar do <em>tempo de abertura/inflação</em> e da distância percorrida antes de atingir $v_t$ (se abrir tarde demais, o drone não desacelera a tempo!).",
          "Citar a deriva lateral provocada pelo vento após aumentar tanto a área frontal $A$."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Queda Livre (M5): dimensionar um paraquedas para um drone de 3 kg cair a no máximo 5 m/s a partir de 60 m de altura. Me conduza com perguntas socráticas sem entregar os cálculos prontos!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 6 (Força de Arrasto)",
          "texto": "Dedução compacta da velocidade terminal e tabela de valores típicos ($v_t$ de gota, bola e paraquedista)."
        },
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 9",
          "texto": "Mostra passo a passo como resolver numericamente uma queda com resistência do ar sem truques complicados."
        },
        {
          "tipo": "Projeto",
          "titulo": "Forminhas de papel (queda em regime terminal)",
          "texto": "Empilhe 1, 2, 4 e 8 forminhas de brigadeiro (mesma área $A$, massas $m$ diferentes), filme e verifique se $v_t \\propto \\sqrt{m}$ no Lab de Dados!",
          "href": "lab-dados.html?preset=queda",
          "linkLabel": "Abrir preset Queda →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 2 (Queda Livre) e Capítulo 4 (Movimento de Projéteis).' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Seção 2-4 (Queda Livre) e Seção 3-3 (Lançamento Horizontal).' },
      { autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.', obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).', onde: 'Capítulo 8 e Capítulo 9 (Movimento sob Gravidade).' }
    ]
  };
})();
