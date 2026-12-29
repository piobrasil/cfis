/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M6: Vetores & Lançamento Oblíquo
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m6 = {
    codigo: 'M6',
    unidade: 'Unidade 2',
    titulo: 'Vetores & Lançamento Oblíquo',
    subtitulo: 'Domine a decomposição vetorial com seno e cosseno, entenda a parábola balística, descubra por que 45° dá o alcance máximo e domine a equação cartesiana y(x).',
    arquivoModulo: 'modulos/m6-obliquo.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Trigonometria Aplicada',
        tituloCurto: 'Decomposição Vetorial',
        titulo: 'Decomposição Vetorial (v₀x e v₀y)',
        resumoExpandido:
          'Qualquer vetor inclinado $\\vec{v}_0$ que faz ângulo $\\theta$ com a horizontal pode ser fatiado em duas sombras perpendiculares: <strong>$v_{0x} = v_0 \\cos\\theta$</strong> (horizontal, colada ao ângulo) e <strong>$v_{0y} = v_0 \\sin\\theta$</strong> (vertical, oposta ao ângulo). Para recompor o módulo, usamos Pitágoras: <strong>$v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}$</strong>.',
        introducao:
          '<p>Pense em um vetor inclinado como a diagonal de um retângulo: $v_{0x}$ é a base (quanto vai para o lado) e $v_{0y}$ é a altura (quanto vai para cima). Dica prática para não trocar seno e cosseno: <strong>“Com ângulo = COsseno”</strong> (o cateto colado ao ângulo usa $\\cos\\theta$).</p>',
        ponteMatematica: [
          '<strong>Triângulo retângulo:</strong> $\\cos\\theta = \\dfrac{\\text{cateto adjacente}}{\\text{hipotenusa}}$ e $\\sin\\theta = \\dfrac{\\text{cateto oposto}}{\\text{hipotenusa}}$.',
          '<strong>Ângulos notáveis mais usados:</strong> $30^\\circ, 45^\\circ, 60^\\circ$ (e o trio $3\\text{-}4\\text{-}5$: $\\sin 37^\\circ \\approx 0{,}6$ e $\\cos 37^\\circ \\approx 0{,}8$).'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Triângulo de decomposição vetorial de v0 em v0x e v0y">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="120" y1="164" x2="430" y2="164" stroke="#334155" stroke-width="1.8" stroke-dasharray="4,3"/>' +
            '<line x1="360" y1="164" x2="360" y2="62" stroke="#D97706" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<!-- v0x -->' +
            '<line x1="120" y1="164" x2="352" y2="164" stroke="#00526B" stroke-width="3.6"/><polygon points="360,164 348,158 348,170" fill="#00526B"/>' +
            '<text x="240" y="185" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">v₀x = v₀ · cos θ</text>' +
            '<!-- v0y -->' +
            '<line x1="120" y1="164" x2="120" y2="70" stroke="#15803D" stroke-width="3.6"/><polygon points="120,62 114,74 126,74" fill="#15803D"/>' +
            '<text x="110" y="114" text-anchor="end" font-size="11.5" font-weight="800" fill="#15803D">v₀y = v₀·sin θ</text>' +
            '<!-- v0 -->' +
            '<line x1="120" y1="164" x2="352" y2="66" stroke="#D97706" stroke-width="4"/><polygon points="360,62 346,62 351,73" fill="#D97706"/>' +
            '<text x="225" y="102" font-size="13" font-weight="900" fill="#B45309">v₀</text>' +
            '<path d="M168 164 A48 48 0 0 0 163 146" fill="none" stroke="#B91C1C" stroke-width="2.2"/>' +
            '<text x="176" y="156" font-size="11.5" font-weight="800" fill="#B91C1C">θ</text>' +
            '<rect x="440" y="54" width="210" height="106" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="545" y="78" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Reconstrução (Pitágoras)</text>' +
            '<text x="545" y="108" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#1E293B">v₀ = √(v₀x² + v₀y²)</text>' +
            '<text x="545" y="138" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#B45309">tan θ = v₀y / v₀x</text>' +
          '</svg>',
        legendaSvg: 'A hipotenusa é o vetor real $\\vec{v}_0$; os catetos são as suas duas projeções independentes ($v_{0x}$ e $v_{0y}$).',
        deducao: {
          titulo: 'Passo a passo: conferindo que v₀x² + v₀y² = v₀²',
          condicao: 'identidade fundamental da trigonometria ($\\cos^2\\theta + \\sin^2\\theta = 1$).',
          passos: [
            { titulo: 'Eleve ambas as componentes ao quadrado e some', eq: '$$v_{0x}^2 + v_{0y}^2 = v_0^2\\cos^2\\theta + v_0^2\\sin^2\\theta = v_0^2(\\cos^2\\theta + \\sin^2\\theta) = v_0^2$$', explicacao: 'Colocamos $v_0^2$ em evidência e o parêntese vale exatamente $1$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um projétil é lançado com $v_0 = 20\\,\\mathrm{m/s}$ a $\\theta = 30^\\circ$ com a horizontal. Calcule $v_{0x}$ e $v_{0y}$.',
          solucao: '$v_{0x} = 20\\cos 30^\\circ \\approx 20 \\times 0{,}866 = \\mathbf{17{,}3\\,\\mathrm{m/s}}$ e $v_{0y} = 20\\sin 30^\\circ = 20 \\times 0{,}5 = \\mathbf{10{,}0\\,\\mathrm{m/s}}$. Confira: $17{,}32^2 + 10^2 = 400 = 20^2$.'
        },
        simbolos: [
          { simbolo: '$v_{0x}$', nome: 'Componente horizontal', detalhe: '$v_0\\cos\\theta$ (fica constante!)' },
          { simbolo: '$v_{0y}$', nome: 'Componente vertical', detalhe: '$v_0\\sin\\theta$ (muda com $g$)' }
        ],
        aplicacoes: [
          { titulo: 'Engenharia Estrutural e Treliças', texto: 'Forças em barras inclinadas de pontes e telhados são decompostas exatamente com seno e cosseno para o equilíbrio estático.' }
        ],
        historia:
          'A consolidação da álgebra vetorial no final do século XIX (por <strong>Josiah Willard Gibbs</strong> e <strong>Oliver Heaviside</strong>) tornou a Engenharia 2D e 3D muito mais limpa e compacta.',
        errosComuns: [
          '<strong>Deixar a calculadora em radianos (RAD) em vez de graus (DEG):</strong> calcular $\\sin(30)$ em radianos dá $-0{,}988$ em vez de $+0{,}5$!'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Cinemática 2D',
        tituloCurto: 'Parábola & Ápice',
        titulo: 'Trajetória Parabólica & Velocidade no Ápice',
        resumoExpandido:
          'No lançamento oblíquo (sem ar), <strong>o eixo X é MRU</strong> ($x = v_0\\cos\\theta\\,t$) e <strong>o eixo Y é MUV</strong> ($y = v_0\\sin\\theta\\,t - \\frac{1}{2}gt^2$). <strong>No ponto mais alto (ápice), a velocidade NÃO é zero</strong>: zera apenas $v_y = 0$, mas sobra $v_x = v_0\\cos\\theta$!',
        introducao:
          '<p>Se a velocidade fosse completamente zero no ápice, a bola pararia no ar e cairia em linha reta vertical — o que não acontece! Ela continua avançando horizontalmente porque não há força horizontal (sem ar).</p>',
        ponteMatematica: [
          '<strong>Módulo da velocidade em qualquer ponto:</strong> $v(t) = \\sqrt{v_x^2 + v_y(t)^2}$. No ápice ($v_y = 0$), a velocidade atinge seu valor mínimo: $v_{\\text{ápice}} = v_0 \\cos\\theta$.'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trajetória parabólica destacando que no topo vy é zero mas vx continua diferente de zero">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="60" y1="170" x2="620" y2="170" stroke="#334155" stroke-width="2.2"/>' +
            '<path d="M90 170 Q340 -20 590 170" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
            '<circle cx="90" cy="170" r="6" fill="#00526B"/>' +
            '<circle cx="340" cy="75" r="7" fill="#D97706"/>' +
            '<circle cx="590" cy="170" r="6" fill="#B91C1C"/>' +
            '<!-- Vetor vx constante no topo -->' +
            '<line x1="340" y1="75" x2="420" y2="75" stroke="#15803D" stroke-width="3.5"/><polygon points="428,75 416,69 416,81" fill="#15803D"/>' +
            '<text x="384" y="64" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">v<tspan dy="2.4" font-size="74%">ápice</tspan><tspan dy="-2.4"> = v₀ cos θ ≠ 0</tspan></text>' +
            '<text x="340" y="96" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">(v<tspan dy="2.4" font-size="74%">y</tspan><tspan dy="-2.4"> = 0 neste ponto)</tspan></text>' +
            '<!-- g -->' +
            '<line x1="340" y1="108" x2="340" y2="144" stroke="#B91C1C" stroke-width="2.4"/><polygon points="340,150 335,140 345,140" fill="#B91C1C"/>' +
            '<text x="350" y="132" font-size="11" font-weight="800" fill="#B91C1C">g</text>' +
            '<text x="340" y="188" text-anchor="middle" font-size="10.2" font-weight="700" fill="#475569">Alcance A (x<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4">) — a componente horizontal v</tspan><tspan dy="2.4" font-size="74%">x</tspan><tspan dy="-2.4"> é constante durante todo o voo!</tspan></text>' +
          '</svg>',
        legendaSvg: 'A parábola nasce da junção de um MRU horizontal com um lançamento vertical para cima.',
        deducao: {
          titulo: 'Passo a passo: equações paramétricas em X e Y',
          condicao: 'partindo da origem $(0,0)$ com ângulo $\\theta$ e sem arrasto do ar.',
          passos: [
            { titulo: 'Eixo X (MRU, $a_x = 0$)', eq: '$$x(t) = (v_0\\cos\\theta)\\,t \\qquad v_x(t) = v_0\\cos\\theta$$', explicacao: 'A velocidade horizontal nunca muda.' },
            { titulo: 'Eixo Y (MUV, $a_y = -g$)', eq: '$$y(t) = (v_0\\sin\\theta)\\,t - \\tfrac{1}{2}g t^2 \\qquad v_y(t) = v_0\\sin\\theta - g t$$', explicacao: 'Exatamente as mesmas equações do lançamento vertical.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Com os mesmos dados ($v_0 = 20\\,\\mathrm{m/s}$, $\\theta = 30^\\circ$, $g = 10\\,\\mathrm{m/s}^2$), ache a altura máxima e o alcance horizontal no mesmo nível.',
          solucao: '$t_s = v_{0y}/g = 1{,}0\\,\\mathrm{s} \\implies t_{\\text{voo}} = 2{,}0\\,\\mathrm{s}$. Logo $h_{\\max} = \\dfrac{v_{0y}^2}{2g} = \\dfrac{100}{20} = \\mathbf{5{,}0\\,\\mathrm{m}}$ e $A = v_{0x} t_{\\text{voo}} \\approx 17{,}32 \\times 2 \\approx \\mathbf{34{,}6\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: '$v_{\\text{ápice}}$', nome: 'Velocidade no topo', detalhe: '$v_0\\cos\\theta$ (mínima)' },
          { simbolo: '$x(t), y(t)$', nome: 'Posições paramétricas', detalhe: 'Ligadas pelo mesmo tempo $t$' }
        ],
        aplicacoes: [
          { titulo: 'Esportes e visão computacional', texto: 'Sistemas de análise de futebol, basquete e tênis usam exatamente o modelo parabólico (e adicionam o efeito Magnus/arrasto) para prever trajetórias.' }
        ],
        historia:
          'Durante séculos, canhões eram mirados empiricamente com teorias incorretas (como o “ímpeto” medieval). <strong>Galileu</strong> publicou a forma parabólica exata em 1638.',
        errosComuns: [
          '<strong>Afirmar que $v = 0$ no ponto mais alto do lançamento oblíquo:</strong> isso só vale no lançamento <em>vertical</em> ($\\theta = 90^\\circ$).'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Otimização Balística',
        tituloCurto: 'Alcance & 45°',
        titulo: 'Alcance Horizontal, 45° & Ângulos Complementares',
        resumoExpandido:
          'Em solo plano e sem arrasto, o alcance é <strong>$A = \\dfrac{v_0^2 \\sin(2\\theta)}{g}$</strong>. Ele é <strong>máximo para $\\theta = 45^\\circ$</strong> (onde $\\sin 90^\\circ = 1$). Além disso, dois ângulos que somam $90^\\circ$ (ex.: <strong>$30^\\circ$ e $60^\\circ$</strong>) dão o <strong>mesmo alcance</strong>!',
        introducao:
          '<p>Ângulo muito baixo faz a bola ter grande $v_x$, mas cair rápido. Ângulo muito alto faz a bola ficar muito tempo no ar, mas mal sair do lugar. O compromisso perfeito entre “velocidade horizontal” e “tempo de voo” acontece exatamente em <strong>$45^\\circ$</strong>!</p>',
        ponteMatematica: [
          '<strong>Identidade do arco duplo:</strong> $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$.',
          '<strong>Por que complementares empatam?</strong> Se $\\alpha + \\beta = 90^\\circ$, então $2\\alpha + 2\\beta = 180^\\circ$, e no círculo trigonométrico $\\sin(180^\\circ - \\phi) = \\sin(\\phi)$!'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação de trajetórias para 30, 45 e 60 graus">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="60" y1="172" x2="620" y2="172" stroke="#334155" stroke-width="2.2"/>' +
            '<!-- 60 graus -->' +
            '<path d="M80 172 Q290 -46 500 172" fill="none" stroke="#00526B" stroke-width="2.5" stroke-dasharray="6,4"/>' +
            '<text x="290" y="54" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">60° (mais alto)</text>' +
            '<!-- 45 graus -->' +
            '<path d="M80 172 Q335 4 590 172" fill="none" stroke="#15803D" stroke-width="3.2"/>' +
            '<text x="335" y="102" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">45° → A<tspan dy="2.4" font-size="74%">máx</tspan><tspan dy="-2.4"> = v₀²/g</tspan></text>' +
            '<!-- 30 graus -->' +
            '<path d="M80 172 Q290 88 500 172" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6,4"/>' +
            '<text x="290" y="146" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">30° (mais baixo)</text>' +
            '<circle cx="500" cy="172" r="5.5" fill="#00526B"/><text x="500" y="189" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">Empate 30° = 60°</text>' +
            '<circle cx="590" cy="172" r="5.5" fill="#15803D"/><text x="590" y="189" text-anchor="middle" font-size="10" font-weight="800" fill="#15803D">A<tspan dy="2.4" font-size="74%">máx</tspan></text>' +
          '</svg>',
        legendaSvg: 'Ângulos complementares ($30^\\circ$ e $60^\\circ$) atingem o mesmo alcance, mas $60^\\circ$ fica mais tempo no ar.',
        deducao: {
          titulo: 'Dedução passo a passo: da altura máxima até A = v₀²·sin(2θ)/g',
          condicao: 'lançamento e queda no mesmo nível ($y = 0$), sem resistência do ar.',
          passos: [
            { titulo: 'Tempo total de voo ($y = 0$)', eq: '$$0 = (v_0\\sin\\theta)t - \\tfrac{1}{2}g t^2 \\implies t_{\\text{total}} = \\frac{2 v_0 \\sin\\theta}{g}$$', explicacao: 'É o dobro do tempo de subida.' },
            { titulo: 'Alcance $A = v_{0x} \\cdot t_{\\text{total}}$', eq: '$$A = (v_0\\cos\\theta)\\left(\\frac{2 v_0 \\sin\\theta}{g}\\right) = \\frac{v_0^2(2\\sin\\theta\\cos\\theta)}{g}$$', explicacao: 'Aplicamos $2\\sin\\theta\\cos\\theta = \\sin(2\\theta)$.' },
            { titulo: 'Resultado e condição de máximo', eq: '$$A = \\frac{v_0^2 \\sin(2\\theta)}{g} \\quad (\\text{máximo em } 2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ)$$', explicacao: 'O valor máximo do seno é $1$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um jato d\\\'água sai com $v_0 = 30\\,\\mathrm{m/s}$ ($g = 10\\,\\mathrm{m/s}^2$). Compare o alcance em $45^\\circ$ com $30^\\circ$ e $60^\\circ$.',
          solucao: 'Em $45^\\circ$: $A_{\\max} = 30^2/10 = \\mathbf{90\\,\\mathrm{m}}$. Em $30^\\circ$ e $60^\\circ$: $\\sin(60^\\circ) = \\sin(120^\\circ) \\approx 0{,}866$, dando o mesmo alcance $A \\approx \\mathbf{77{,}9\\,\\mathrm{m}}$!'
        },
        simbolos: [
          { simbolo: '$H_{\\max}$', nome: 'Altura máxima', detalhe: '$v_0^2\\sin^2\\theta / (2g)$' },
          { simbolo: '$A$', nome: 'Alcance horizontal', detalhe: '$v_0^2\\sin(2\\theta) / g$' }
        ],
        aplicacoes: [
          { titulo: 'Irrigação agrícola e combate a incêndios', texto: 'Canhões d’água ajustam o ângulo próximo a $40^\\circ$–$45^\\circ$ (um pouco menor que $45^\\circ$ na prática, por causa da resistência do ar!).' }
        ],
        historia:
          '<strong>Galileu</strong> e <strong>Tartaglia</strong> já haviam deduzido o ângulo ótimo de $45^\\circ$ no vácuo; mais tarde, a balística moderna incluiu o arrasto aerodinâmico, que reduz o ângulo ótimo real.',
        errosComuns: [
          '<strong>Achar que $45^\\circ$ continua ótimo com desnível:</strong> se o alvo está mais baixo que o lançador, o ângulo ótimo é <em>menor</em> que $45^\\circ$.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Equação Cartesiana',
        tituloCurto: 'Equação da Trajetória y(x)',
        titulo: 'Equação da Trajetória y(x) & Obstáculos',
        resumoExpandido:
          'Eliminando o tempo $t$ entre $x(t)$ e $y(t)$, obtemos diretamente a altura $y$ em função da distância $x$: <strong>$y(x) = x\\tan\\theta - \\dfrac{g\\,x^2}{2 v_0^2 \\cos^2\\theta}$</strong>. Como é um polinômio do 2º grau em $x$, fica provado que a trajetória é uma <strong>parábola</strong>!',
        introducao:
          '<p>Quer saber se um chute ou jato d’água vai passar <em>por cima</em> de um muro de altura $H$ situado a uma distância $D$? Basta colocar $x = D$ na equação $y(x)$ e checar se $y(D) > H$!</p>',
        ponteMatematica: [
          '<strong>Identidade da tangente:</strong> $\\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$.'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Projétil verificando se ultrapassa um muro de altura H na posição D">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="60" y1="158" x2="620" y2="158" stroke="#334155" stroke-width="2.2"/>' +
            '<rect x="350" y="102" width="18" height="56" fill="#94A3B8" stroke="#475569" stroke-width="1.6"/>' +
            '<text x="359" y="174" text-anchor="middle" font-size="10" font-weight="800" fill="#334155">x = D (muro)</text>' +
            '<path d="M90 158 Q330 2 570 158" fill="none" stroke="#00526B" stroke-width="3"/>' +
            '<circle cx="359" cy="82" r="6" fill="#15803D"/>' +
            '<text x="380" y="80" font-size="10.5" font-weight="800" fill="#15803D">y(D) &gt; H<tspan dy="2.4" font-size="74%">muro</tspan><tspan dy="-2.4"> → Passa!</tspan></text>' +
            '<text x="380" y="122" font-size="9.5" font-weight="700" fill="#475569">H<tspan dy="2.4" font-size="74%">muro</tspan></text>' +
          '</svg>',
        legendaSvg: 'A equação $y(x)$ substitui duas contas (achar $t$ e depois $y$) por um único cálculo direto.',
        deducao: {
          titulo: 'Dedução passo a passo: eliminando o tempo t',
          condicao: '$v_0 > 0$ e $\\theta \\neq 90^\\circ$.',
          passos: [
            { titulo: 'Isole $t$ na equação de $x(t)$', eq: '$$t = \\frac{x}{v_0\\cos\\theta}$$', explicacao: 'A componente horizontal nunca muda.' },
            { titulo: 'Substitua $t$ em $y(t)$', eq: '$$y = (v_0\\sin\\theta)\\frac{x}{v_0\\cos\\theta} - \\frac{1}{2}g\\left(\\frac{x}{v_0\\cos\\theta}\\right)^2$$', explicacao: 'No primeiro termo, $v_0$ cancela e $\\sin\\theta/\\cos\\theta = \\tan\\theta$.' },
            { titulo: 'Simplifique', eq: '$$y(x) = x\\tan\\theta - \\frac{g\\,x^2}{2 v_0^2 \\cos^2\\theta}$$', explicacao: 'Equação quadrática em $x$ com termo $x^2$ negativo (parábola voltada para baixo).' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Escreva a equação da trajetória $y(x)$ para $v_0 = 20\\,\\mathrm{m/s}$ e $\\theta = 45^\\circ$ ($g = 10\\,\\mathrm{m/s}^2$) e confira a altura em $x = 20\\,\\mathrm{m}$.',
          solucao: 'Como $\\tan 45^\\circ = 1$ e $\\cos^2 45^\\circ = 0{,}5$: $y(x) = x - \\dfrac{10}{2 \\cdot 400 \\cdot 0{,}5}x^2 = \\mathbf{x - 0{,}025\\,x^2}$. Em $x = 20\\,\\mathrm{m}$: $y = 20 - 10 = \\mathbf{10\\,\\mathrm{m}}$ (ápice).'
        },
        simbolos: [
          { simbolo: '$y(x)$', nome: 'Altura na posição $x$', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$\\tan\\theta$', nome: 'Inclinação inicial', detalhe: 'Reta tangente na saída' }
        ],
        aplicacoes: [
          { titulo: 'Robótica e sistemas de irrigação', texto: 'Garante que o jato ou projétil ultrapasse obstáculos com folga de segurança.' },
          { titulo: 'Irrigação agrícola por aspersores e combate a incêndios', texto: 'Engenheiros ajustam o ângulo $\\theta$ e a pressão ($v_0$) dos bicos considerando alcance $R$, altura máxima $H$ e desnível do terreno via equação da trajetória $y(x)$.' },
          { titulo: 'Balística de drones de resgate e lançamentos sobre obstáculos', texto: 'No lançamento de boias ou cabos sobre muros, ângulos acima de $45^\\circ$ maximizam a folga vertical sacrificando pouco alcance horizontal.' }
        ],
        historia:
          'A equação cartesiana da trajetória une a Mecânica de Galileu com a Geometria Analítica de Descartes — uma das sínteses mais elegantes da Física Clássica.',
        errosComuns: [
          '<strong>Esquecer de elevar o denominador inteiro ao quadrado em $t^2$:</strong> $(v_0\\cos\\theta)^2 = v_0^2 \\cos^2\\theta$.',
          '<strong>Aplicar $R = v_0^2\\sin(2\\theta)/g$ com desnível:</strong> essa fórmula só vale quando $\\Delta y = 0$! Com muro ou degrau, use sempre $y(x)$.',
          '<strong>Zerar a velocidade inteira no topo:</strong> no vértice da parábola $v_y = 0$, mas $v_x = v_0\\cos\\theta$ permanece constante!',
          '<strong>Trocar $\\sin\\theta$ por $\\cos\\theta$:</strong> com $\\theta$ medido em relação à horizontal, $x$ leva cosseno e $y$ leva seno (teste mental em $\\theta = 0^\\circ$).'
        ]
      }
    ],

    paraIrAlem: {
      titulo: 'Para ir Além — Quando a Parábola Encontra o Ar Real',
      subtitulo: 'Do lançamento ideal ao arrasto quadrático, ângulo ótimo abaixo de 45° e engenharia balística de resgate.',
      ondeQuebra: {
        resumo: 'No vácuo, a trajetória é uma parábola simétrica e o alcance máximo ocorre sempre em $\\theta = 45^\\circ$. No ar real, uma força de <strong>arrasto aerodinâmico</strong> proporcional a $v^2$ acopla as equações de $x(t)$ e $y(t)$ — elas deixam de ser independentes!',
        eq: '$$\\vec{F}_d = -\\frac{1}{2}\\,\\rho\\,C_d\\,A\\,|\\vec{v}|\\,\\vec{v} \\implies m\\frac{d\\vec{v}}{dt} = m\\vec{g} + \\vec{F}_d$$',
        pontos: [
          '<strong>Assimetria da trajetória:</strong> a descida fica visivelmente mais íngreme que a subida e o alcance cai drasticamente para projéteis leves (ex.: bola de tênis, peteca ou jato d’água).',
          '<strong>Ângulo ótimo menor que $45^\\circ$:</strong> quanto maior o arrasto (ou a velocidade inicial), menor o tempo de voo ideal — no beisebol/golfe, o alcance máximo cai para a faixa de $35^\\circ$ a $40^\\circ$ (ou até menos com efeito Magnus!).',
          '<strong>Velocidade terminal e variação de $g$:</strong> em grandes altitudes ou lançamentos orbitais, $g$ deixa de ser constante e entra a curvatura da Terra.'
        ]
      },
      conexoes: [
        { disciplina: 'Cálculo & EDOs', texto: 'As equações com arrasto linear ($-bv$) têm solução analítica exponencial; já o arrasto quadrático ($-cv|\\vec{v}|$) exige integração numérica (Euler ou Runge-Kutta).' },
        { disciplina: 'Fenômenos de Transportes', texto: 'O coeficiente de arrasto $C_d$ não é constante universal — ele depende do número de Reynolds ($\\mathrm{Re}$) e da rugosidade superficial.' },
        { disciplina: 'Robótica & Sistemas de Controle', texto: 'Drone de entrega, irrigação inteligente e braços lançadores usam correção de trajetória em malha fechada contra rajadas de vento.' }
      ],
      desafio: {
        titulo: 'Arremesso de cabo de resgate contra o vento',
        enunciado: 'Uma equipe quer lançar uma boia ($m = 0{,}8\\,\\mathrm{kg}$, área frontal $A = 0{,}04\\,\\mathrm{m}^2$) até um barco a $35\\,\\mathrm{m}$ de distância, com vento contrário constante de $6\\,\\mathrm{m/s}$. Se você só tem o modelo ideal no papel, <strong>como adaptaria o ângulo e a velocidade inicial</strong> para compensar o arrasto — e qual dado faltaria medir antes de confiar na conta?',
        criterios: [
          'Reconhecer que o vento contrário aumenta a velocidade <em>relativa</em> ao ar ($v_{\\text{rel},x} = v_x + v_{\\text{vento}}$), reduzindo o alcance principalmente perto do topo.',
          'Explicar qualitativamente por que um ângulo ligeiramente <strong>menor</strong> que $45^\\circ$ pode ajudar (menos tempo exposto ao vento contrário) — ou como testar isso numericamente.',
          'Listar os parâmetros ausentes ($C_d$, densidade local do ar $\\rho$ e se há desnível $\\Delta y$ entre lançador e barco) e propor uma margem de segurança.',
          'Sugerir um teste rápido de calibração (1–2 disparos em campo + ajuste no Lab de Dados).'
        ],
        promptGuru: 'Estou fazendo o desafio aberto "Para ir Além" de Lançamento Oblíquo (M6): preciso lançar uma boia de 0,8 kg a 35 m com vento contrário de 6 m/s. Quero debater minha abordagem fisicamente — me faça perguntas socráticas e não dê a resposta pronta. Primeiro: como você sugere começar a estimar o efeito do arrasto?'
      },
      leiturasEProjetos: [
        { tipo: 'Leitura', titulo: 'Física Básica Vol. 1 — Moysés Nussenzveig', texto: 'Cap. 4–5: trata o arrasto no movimento de projéteis com elegância conceitual e mostra por que a simetria parabólica se quebra.' },
        { tipo: 'Leitura', titulo: 'Taylor — Classical Mechanics', texto: 'Cap. 2 (Resistência do Ar): referência clássica para ver solução analítica com arrasto linear e comparação numérica com o quadrático.' },
        { tipo: 'Projeto', titulo: 'Experimento rápido com vídeo (Tracker / Phyphox)', texto: 'Filme o lançamento oblíquo de uma bolinha de papel vs. uma bola densa, extraia $(x, y)$ e compare a assimetria da curva real com o modelo ideal.', href: 'lab-dados.html', linkLabel: 'Abrir Lab de Dados →' }
      ]
    },

    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 3 (Vetores) e Capítulo 4 (Movimento em Duas Dimensões).' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Capítulo 3: decomposição vetorial e lançamento oblíquo.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Dinâmica (McGraw-Hill).', onde: 'Capítulo 11: movimento de projéteis e aplicações balísticas.' }
    ]
  };
})();
