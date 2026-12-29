/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M9: Movimento Circular (MCU), Polias & Engrenagens
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m9 = {
    codigo: 'M9',
    unidade: 'Unidade 2',
    titulo: 'Movimento Circular (MCU), Polias e Engrenagens',
    subtitulo: 'Entenda período, frequência, radianos e velocidade angular, por que um movimento de rapidez constante tem aceleração centrípeta e como calcular transmissões mecânicas.',
    arquivoModulo: 'modulos/m9-circular.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Cinemática Angular',
        tituloCurto: 'T, f, ω e v = ωR',
        titulo: 'Período (T), Frequência (f) e Velocidade Angular (ω)',
        resumoExpandido:
          'No <strong>MCU</strong>, o corpo gira com rapidez constante: <strong>período $T$</strong> é o tempo de 1 volta ($\\mathrm{s}$); <strong>frequência $f = 1/T$</strong> é o número de voltas por segundo ($\\mathrm{Hz}$); <strong>velocidade angular $\\omega = 2\\pi f = 2\\pi/T$</strong> ($\\mathrm{rad/s}$); e a velocidade linear na borda é <strong>$v = \\omega R$</strong>.',
        introducao:
          '<p>Em um disco girando, um ponto perto do centro e outro na borda completam 1 volta no mesmo tempo (mesmo $\\omega$), mas o ponto da borda percorre um círculo muito maior — por isso ele é mais rápido ($v = \\omega R$)!</p>',
        ponteMatematica: [
          '<strong>RPM para Hz:</strong> $1\\,\\mathrm{Hz} = 1\\,\\text{volta/s} = 60\\,\\mathrm{rpm}$. Para converter rpm para Hz, <strong>divida por $60$</strong>.',
          '<strong>Radianos:</strong> 1 volta completa ($360^\\circ$) equivale a $2\\pi\\,\\mathrm{rad}$. Comprimento da circunferência: $C = 2\\pi R$.'
        ],
        svg:
          '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Disco em rotação mostrando mesmo ângulo mas velocidades lineares proporcionais ao raio">' +
            '<rect x="6" y="6" width="668" height="183" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<circle cx="190" cy="100" r="70" fill="#EBF5F8" stroke="#00526B" stroke-width="2.4"/>' +
            '<circle cx="190" cy="100" r="35" fill="rgba(217,119,6,0.12)" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4,3"/>' +
            '<circle cx="190" cy="100" r="4.5" fill="#0F172A"/>' +
            '<line x1="190" y1="100" x2="260" y2="100" stroke="#00526B" stroke-width="2"/>' +
            '<line x1="225" y1="100" x2="225" y2="66" stroke="#D97706" stroke-width="3"/><polygon points="225,60 220,70 230,70" fill="#D97706"/>' +
            '<text x="234" y="72" font-size="10" font-weight="800" fill="#B45309">v₁</text>' +
            '<line x1="260" y1="100" x2="260" y2="34" stroke="#15803D" stroke-width="3.2"/><polygon points="260,28 255,38 265,38" fill="#15803D"/>' +
            '<text x="268" y="42" font-size="10" font-weight="800" fill="#15803D">v₂ = 2·v₁</text>' +
            '<rect x="330" y="34" width="318" height="128" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="489" y="60" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">A ponte linear ↔ angular</text>' +
            '<text x="489" y="88" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#1E293B">f = 1 / T   (Hz)</text>' +
            '<text x="489" y="114" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="700" fill="#B45309">ω = 2π / T = 2π·f   (rad/s)</text>' +
            '<text x="489" y="140" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#15803D">v = ω · R   (m/s)</text>' +
          '</svg>',
        legendaSvg: 'A borda (raio $2R$) percorre o dobro da distância no mesmo tempo: mesma velocidade angular $\\omega$, dobro da velocidade tangencial $v$.',
        deducao: {
          titulo: 'Passo a passo: por que v = ω·R',
          condicao: 'uma volta completa tem comprimento $2\\pi R$ e ângulo $2\\pi\\,\\mathrm{rad}$.',
          passos: [
            { titulo: 'Velocidade tangencial em 1 volta', eq: '$$v = \\frac{\\Delta s}{\\Delta t} = \\frac{2\\pi R}{T}$$', explicacao: 'Distância da circunferência dividida pelo período.' },
            { titulo: 'Reconheça $\\omega = 2\\pi / T$', eq: '$$v = \\underbrace{\\left(\\frac{2\\pi}{T}\\right)}_{\\omega} R = \\omega\\,R$$', explicacao: 'Radianos são adimensionais, então $(\\mathrm{rad/s}) \\cdot \\mathrm{m} = \\mathrm{m/s}$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um motor gira a $1.800\\,\\mathrm{rpm}$ acoplado a uma polia de raio $R = 10\\,\\mathrm{cm}$. Calcule $f$ (Hz), $\\omega$ (rad/s) e $v$ na borda.',
          solucao: '$f = 1800/60 = \\mathbf{30\\,\\mathrm{Hz}}$; $\\omega = 2\\pi f = 60\\pi \\approx \\mathbf{188{,}5\\,\\mathrm{rad/s}}$; $v = \\omega R \\approx 188{,}5 \\times 0{,}10 \\approx \\mathbf{18{,}8\\,\\mathrm{m/s}}$.'
        },
        simbolos: [
          { simbolo: '$T$', nome: 'Período', detalhe: 'Tempo de 1 volta ($\\mathrm{s}$)' },
          { simbolo: '$f$', nome: 'Frequência', detalhe: 'Voltas/s ($\\mathrm{Hz} = \\mathrm{s}^{-1}$)' },
          { simbolo: '$\\omega$', nome: 'Velocidade angular', detalhe: '$\\mathrm{rad/s}$' },
          { simbolo: '$v$', nome: 'Velocidade tangencial', detalhe: 'Sempre tangente à curva ($\\mathrm{m/s}$)' }
        ],
        aplicacoes: [
          { titulo: 'Motores elétricos e turbinas', texto: 'Um motor de $1800\\,\\mathrm{rpm}$ gira a $f = 1800/60 = 30\\,\\mathrm{Hz}$ ($\\omega = 60\\pi \\approx 188{,}5\\,\\mathrm{rad/s}$).' }
        ],
        historia:
          'A divisão do ângulo em $360^\\circ$ vem dos antigos babilônios (sistema sexagesimal); já o <strong>radiano</strong> surgiu no século XVIII como a unidade natural do Cálculo e da Física.',
        errosComuns: [
          '<strong>Jogar rpm direto em $v = 2\\pi f R$:</strong> sempre divida rpm por $60$ primeiro para ter $\\mathrm{Hz}$!'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Curvatura da Trajetória',
        tituloCurto: 'Aceleração Centrípeta',
        titulo: 'Aceleração Centrípeta ($a_{\\text{cp}}$)',
        resumoExpandido:
          'Mesmo com rapidez constante no velocímetro, um carro fazendo curva está <strong>acelerando</strong> — porque a <em>direção</em> do vetor velocidade muda continuamente! A <strong>aceleração centrípeta</strong> aponta sempre para o centro da curva ($\\vec{a}_{cp} \\perp \\vec{v}$) e vale <strong>$a_{cp} = \\dfrac{v^2}{R} = \\omega^2 R$</strong>.',
        introducao:
          '<p>Sem aceleração centrípeta, pela Primeira Lei de Newton, o corpo sairia em linha reta (pela tangente)! Quem faz o carro contornar a curva é uma força centrípeta (como o atrito dos pneus no asfalto) gerando $a_{cp}$.</p>',
        ponteMatematica: [
          '<strong>Substituição $v = \\omega R$ em $a_{cp} = v^2/R$:</strong> $a_{cp} = \\dfrac{(\\omega R)^2}{R} = \\dfrac{\\omega^2 R^2}{R} = \\omega^2 R$.'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trajetória circular mostrando v tangente perpendicular a aceleração centrípeta apontando para o centro">' +
            '<rect x="6" y="6" width="668" height="178" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<circle cx="230" cy="98" r="64" fill="none" stroke="#00526B" stroke-width="2.4" stroke-dasharray="6,4"/>' +
            '<circle cx="230" cy="98" r="4.5" fill="#0F172A"/><text x="220" y="102" text-anchor="end" font-size="10" font-weight="700" fill="#334155">Centro</text>' +
            '<circle cx="294" cy="98" r="6" fill="#00526B"/>' +
            '<line x1="294" y1="98" x2="294" y2="38" stroke="#15803D" stroke-width="3.2"/><polygon points="294,32 289,42 299,42" fill="#15803D"/>' +
            '<text x="304" y="48" font-size="11" font-weight="800" fill="#15803D">v (tangente)</text>' +
            '<line x1="294" y1="98" x2="246" y2="98" stroke="#B91C1C" stroke-width="3.2"/><polygon points="240,98 250,93 250,103" fill="#B91C1C"/>' +
            '<text x="266" y="116" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">a<tspan dy="2.4" font-size="74%">cp</tspan></text>' +
            '<rect x="392" y="44" width="256" height="106" rx="10" fill="#FEF2F2" stroke="#FECACA"/>' +
            '<text x="520" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Atenção ao quadrado de v!</text>' +
            '<text x="520" y="100" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="#991B1B">a<tspan dy="2.4" font-size="74%">cp</tspan><tspan dy="-2.4"> = v² / R = ω² · R</tspan></text>' +
            '<text x="520" y="128" text-anchor="middle" font-size="10" fill="#7F1D1D">Dobrar a velocidade na curva exige<tspan font-weight="800"> 4× mais atrito</tspan>!</text>' +
          '</svg>',
        legendaSvg: 'Aceleração centrípeta é sempre perpendicular à velocidade ($\\vec{a}_{cp} \\perp \\vec{v}$): muda a <em>direção</em>, não o módulo.',
        deducao: {
          titulo: 'Passo a passo: análise geométrica e dimensional de v²/R',
          condicao: 'MCU com raio $R$ e rapidez $v$ constantes.',
          passos: [
            { titulo: 'Verificação dimensional', eq: '$$\\left[\\frac{v^2}{R}\\right] = \\frac{(L T^{-1})^2}{L} = \\frac{L^2 T^{-2}}{L} = L T^{-2}$$', explicacao: 'Exatamente a dimensão de aceleração ($\\mathrm{m/s^2}$).' },
            { titulo: 'Semelhança de triângulos (arco pequeno $\\Delta s$)', eq: '$$\\frac{\\Delta v}{v} \\approx \\frac{\\Delta s}{R} \\implies a_{cp} = \\frac{\\Delta v}{\\Delta t} = \\frac{v}{R}\\cdot\\frac{\\Delta s}{\\Delta t} = \\frac{v^2}{R}$$', explicacao: 'O triângulo dos vetores velocidade é semelhante ao triângulo do raio e do arco.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um automóvel contorna uma curva horizontal de raio $R = 80\\,\\mathrm{m}$ a $72\\,\\mathrm{km/h}$. Qual a aceleração centrípeta?',
          solucao: 'Convertendo: $v = 72/3{,}6 = 20\\,\\mathrm{m/s}$. Logo $a_c = \\dfrac{v^2}{R} = \\dfrac{400}{80} = \\mathbf{5{,}0\\,\\mathrm{m/s}^2}$ ($\\approx 0{,}5\\,g$).'
        },
        simbolos: [
          { simbolo: '$a_{cp}$', nome: 'Aceleração centrípeta', detalhe: 'Sempre para o centro' },
          { simbolo: '$R$', nome: 'Raio da curva', detalhe: 'Quanto mais fechada, maior $a_{cp}$' }
        ],
        aplicacoes: [
          { titulo: 'Curvas de rodovias e superelevação', texto: 'Estradas inclinadas usam a inclinação para fornecer parte da força centrípeta e reduzir a dependência do atrito.' },
          { titulo: 'Centrífugas laboratoriais', texto: 'Girando a milhares de rpm, uma centrífuga gera milhares de $g$ ($a_{cp} = \\omega^2 R$) para separar sangue ou partículas em minutos.' }
        ],
        historia:
          'Foi <strong>Christiaan Huygens</strong> quem publicou pela primeira vez em 1673 a fórmula correta da aceleração em curvas ($v^2/R$), fundamental depois para Newton deduzir a gravitação universal.',
        errosComuns: [
          '<strong>Achar que existe uma “força centrífuga” misteriosa empurrando para fora no referencial inercial:</strong> na verdade, é a inércia do corpo tentando seguir em linha reta!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Mesmo Eixo',
        tituloCurto: 'Acoplamento Coaxial',
        titulo: 'Acoplamento Coaxial (Disco Rígido / Mesmo Eixo)',
        resumoExpandido:
          'Quando duas polias, rodas ou engrenagens estão presas ao <strong>mesmo eixo rígido</strong>, elas completam 1 volta juntas: portanto têm a <strong>mesma frequência ($f_A = f_B$)</strong> e a <strong>mesma velocidade angular ($\\omega_A = \\omega_B$)</strong>, logo <strong>$\\dfrac{v_A}{R_A} = \\dfrac{v_B}{R_B}$</strong>.',
        introducao:
          '<p>Pense no cubo traseiro de uma bicicleta: a catraca pequena e o pneu grande estão fixos no mesmo eixo. Quando a catraca dá 1 volta, o pneu também dá 1 volta — mas a borda do pneu viaja muito mais rápido no asfalto!</p>',
        ponteMatematica: [
          '<strong>Igualando $\\omega$:</strong> como $\\omega = v/R$, dizer $\\omega_A = \\omega_B$ significa diretamente $\\dfrac{v_A}{R_A} = \\dfrac{v_B}{R_B}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Duas polias concêntricas presas ao mesmo eixo girando com mesmo omega">' +
            '<rect x="6" y="6" width="668" height="168" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<circle cx="195" cy="94" r="62" fill="#EBF5F8" stroke="#00526B" stroke-width="2.5"/>' +
            '<circle cx="195" cy="94" r="28" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5"/>' +
            '<circle cx="195" cy="94" r="6" fill="#0F172A"/>' +
            '<text x="195" y="148" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">A (R<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> maior)</tspan></text>' +
            '<text x="195" y="79" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">B</text>' +
            '<rect x="316" y="42" width="320" height="104" rx="10" fill="#EBF5F8" stroke="#B8DCE6"/>' +
            '<text x="476" y="72" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">Mesmo eixo ⇒ gira junto!</text>' +
            '<text x="476" y="100" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#1E293B">ω<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = ω</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">   |   f</tspan><tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = f</tspan><tspan dy="2.4" font-size="74%">B</tspan></text>' +
            '<text x="476" y="126" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#B45309">v<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> / R</tspan><tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = v</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> / R</tspan><tspan dy="2.4" font-size="74%">B</tspan></text>' +
          '</svg>',
        legendaSvg: 'No acoplamento coaxial, o mesmo eixo impõe a mesma rotação ($\\omega$ e $f$) e sentido de giro.',
        deducao: {
          titulo: 'Passo a passo: por que a roda maior tem maior velocidade na borda',
          condicao: 'rigidez torsional do eixo.',
          passos: [
            { titulo: 'Iguale as velocidades angulares', eq: '$$\\omega_A = \\omega_B \\implies \\frac{v_A}{R_A} = \\frac{v_B}{R_B}$$', explicacao: 'Se $R_A = 3 R_B$, então $v_A = 3 v_B$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma roda de $R = 30\\,\\mathrm{cm}$ é solidária ao eixo de um cubo de $r = 6\\,\\mathrm{cm}$. Compare a velocidade linear da borda da roda com a do cubo.',
          solucao: 'No acoplamento coaxial, $\\omega$ é idêntica. Logo $\\dfrac{v_R}{v_r} = \\dfrac{\\omega R}{\\omega r} = \\dfrac{30}{6} = \\mathbf{5}$: a borda da roda se move $5\\times$ mais rápido!'
        },
        simbolos: [
          { simbolo: '$\\omega_A = \\omega_B$', nome: 'Mesma rotação', detalhe: 'Mesmo sentido e mesmo período' }
        ],
        aplicacoes: [
          { titulo: 'Rodas e freios a disco / bicicletas', texto: 'É exatamente o acoplamento coaxial que permite uma pequena catraca traseira impulsionar um pneu de raio muito maior.' }
        ],
        historia:
          'A transmissão coaxial é usada desde as antigas rodas d’água e moinhos para transferir rotação sem perda de velocidade angular.',
        errosComuns: [
          '<strong>Confundir coaxial com correia:</strong> no mesmo eixo, iguala-se <strong>$\\omega$ (e $f$)</strong>; na correia, iguala-se <strong>$v$</strong>!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Polias & Engrenagens',
        tituloCurto: 'Correia & Engrenagens',
        titulo: 'Transmissão por Correia ou Dentes (Engrenagens)',
        resumoExpandido:
          'Quando duas polias são ligadas por uma <strong>correia sem escorregar</strong> (ou duas engrenagens se tocam pelos dentes), os pontos da periferia andam com a <strong>mesma velocidade linear ($v_A = v_B$)</strong>. Logo, <strong>$f_A R_A = f_B R_B$</strong> ou <strong>$f_A Z_A = f_B Z_B$</strong> (onde $Z$ é o número de dentes).',
        introducao:
          '<p>A polia/engrenagem <strong>menor</strong> sempre precisa girar mais rápido para acompanhar o mesmo comprimento de correia puxado pela maior! E atenção ao sentido: por <em>correia aberta</em> giram no mesmo sentido; por <em>engrenagens em contato direto</em>, giram em sentidos <strong>opostos</strong>.</p>',
        ponteMatematica: [
          '<strong>Proporção inversa:</strong> se $f_A R_A = f_B R_B$, dobrar o raio $R_B$ corta a frequência $f_B$ pela metade (mas dobra o torque!).'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Duas polias ligadas por correia com mesma velocidade tangencial">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<!-- Polia maior -->' +
            '<circle cx="150" cy="96" r="54" fill="#EBF5F8" stroke="#00526B" stroke-width="2.6"/>' +
            '<text x="150" y="100" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">R<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = 2R</tspan></text>' +
            '<!-- Polia menor -->' +
            '<circle cx="340" cy="96" r="27" fill="#FFFBEB" stroke="#D97706" stroke-width="2.6"/>' +
            '<text x="340" y="100" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">R<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">=R</tspan></text>' +
            '<!-- Correia -->' +
            '<line x1="150" y1="42" x2="340" y2="69" stroke="#334155" stroke-width="3"/>' +
            '<line x1="150" y1="150" x2="340" y2="123" stroke="#334155" stroke-width="3"/>' +
            '<rect x="404" y="42" width="246" height="106" rx="10" fill="#F0FDF4" stroke="#BBF7D0"/>' +
            '<text x="527" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Sem escorregar: v<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = v</tspan><tspan dy="2.4" font-size="74%">B</tspan></text>' +
            '<text x="527" y="96" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#14532D">f<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> · R</tspan><tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = f</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> · R</tspan><tspan dy="2.4" font-size="74%">B</tspan></text>' +
            '<text x="527" y="122" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#166534">f<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> · Z</tspan><tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> = f</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> · Z</tspan><tspan dy="2.4" font-size="74%">B</tspan></text>' +
            '<text x="527" y="140" text-anchor="middle" font-size="9.3" fill="#14532D">Menor gira 2× mais rápido!</text>' +
          '</svg>',
        legendaSvg: 'A correia (ou o dente da engrenagem) impõe velocidade linear igual nas bordas: quem tem menor raio gira mais rápido.',
        deducao: {
          titulo: 'Passo a passo: deduzindo f_A·R_A = f_B·R_B',
          condicao: 'contato ou correia sem escorregamento.',
          passos: [
            { titulo: 'Iguale as velocidades periféricas', eq: '$$v_A = v_B \\implies \\omega_A R_A = \\omega_B R_B$$', explicacao: 'Substituímos $v = \\omega R$ dos dois lados.' },
            { titulo: 'Troque $\\omega$ por $2\\pi f$ e cancele $2\\pi$', eq: '$$2\\pi f_A R_A = 2\\pi f_B R_B \\implies f_A R_A = f_B R_B$$', explicacao: 'Como o número de dentes $Z$ é proporcional ao raio $R$, vale também $f_A Z_A = f_B Z_B$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma polia motora de $R_A = 5\\,\\mathrm{cm}$ gira a $1.200\\,\\mathrm{rpm}$ ligada por correia a uma polia $R_B = 20\\,\\mathrm{cm}$. Qual a rotação de $B$?',
          solucao: 'Como a correia impõe $v_A = v_B$: $f_B = f_A \\dfrac{R_A}{R_B} = 1200 \\times \\dfrac{5}{20} = \\mathbf{300\\,\\mathrm{rpm}}$ (redução de $4:1$ com aumento de torque).'
        },
        simbolos: [
          { simbolo: '$Z$', nome: 'Número de dentes', detalhe: 'Proporcional ao raio $R$' },
          { simbolo: '$v_A = v_B$', nome: 'Vínculo cinemático', detalhe: 'Sem escorregamento' }
        ],
        aplicacoes: [
          { titulo: 'Câmbios automotivos e redutores industriais', texto: 'As marchas de um carro trocam pares de engrenagens ($Z_A / Z_B$) para converter alta rotação do motor em alto torque nas rodas.' },
          { titulo: 'Transmissões industriais por correias e polias escalonadas', texto: 'Sem escorregamento, $v_1 = v_2 \\implies \\omega_1 R_1 = \\omega_2 R_2$: polia menor gira mais rápido e polia maior entrega maior torque.' },
          { titulo: 'Dimensionamento de raios mínimos de curvas rodoviárias e ferroviárias', texto: 'Em curvas planas, $v_{\\max} = \\sqrt{\\mu_e g R}$; usar superelevação (curva inclinada) aumenta a margem de segurança usando a componente da Normal.' }
        ],
        historia:
          'Engrenagens de bronze já existiam na Antiguidade — como o célebre <strong>Mecanismo de Anticítera</strong> (c. 100 a.C.), um computador astronômico grego com dezenas de engrenagens precisas.',
        errosComuns: [
          '<strong>Achar que engrenagens engatadas giram no mesmo sentido:</strong> duas engrenagens externas em contato direto sempre giram em sentidos <em>opostos</em>!',
          '<strong>Desenhar força centrípeta extra no DCL:</strong> $F_c = mv^2/R$ é a função exercida pela resultante radial (atrito, tração ou normal), jamais uma força independente.',
          '<strong>Esquecer de converter RPM para rad/s:</strong> sempre faça $\\omega = 2\\pi\\cdot(\\mathrm{rpm}/60)$ antes de calcular $v = \\omega r$ ou $a_c = \\omega^2 r$.',
          '<strong>Confundir correia com eixo coaxial:</strong> na correia igualamos velocidades lineares ($v_1=v_2$); no mesmo eixo igualamos velocidades angulares ($\\omega_1=\\omega_2$).'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Aceleração Total, Referenciais Girantes & Coriolis",
      "subtitulo": "Quando a velocidade angular muda no tempo e o próprio planeta (ou máquina) está girando.",
      "ondeQuebra": {
        "resumo": "No MCU ideal, só existe aceleração centrípeta ($a_c = \\omega^2 R$). Se o módulo de $\\vec{v}$ também muda ou se observamos o movimento de dentro de um referencial girante, surgem componentes extras:",
        "eq": "$$\\vec{a}_{\\text{total}} = a_t\\,\\hat{e}_t + a_c\\,\\hat{e}_n \\qquad \\vec{a}_{\\text{Coriolis}} = -2\\,\\vec{\\Omega} \\times \\vec{v}_{\\text{rel}}$$",
        "pontos": [
          "<strong>Curva variável (MCUV):</strong> $a_t = \\alpha R$ altera o módulo da velocidade; o vetor aceleração resultante aponta obliquamente para o interior da curva.",
          "<strong>Efeito Coriolis:</strong> responsável pela rotação de ciclones, desvio de projéteis de longo alcance e calibração de medidores de vazão mássica Coriolis na indústria!",
          "<strong>Ressonância e balanceamento dinâmico:</strong> um rotor desalinhado em $\\Delta r$ gera força centrífuga $\\propto \\omega^2$ — dobrar a rotação quadruplica a vibração nos rolamentos."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Dinâmica (CDIN)",
          "texto": "Rotação de corpos rígidos, momento de inércia, torque ($\\tau = I\\alpha$), momento angular e efeito giroscópico."
        },
        {
          "disciplina": "Engenharia Civil & Rodoviária",
          "texto": "Projeto de superelevação (curva inclinada) e curvas de transição (clotóide) para não jogar veículos para fora."
        },
        {
          "disciplina": "Instrumentação Industrial",
          "texto": "Giroscópios MEMS no smartphone e medidores de vazão Coriolis em plantas químicas e de petróleo."
        }
      ],
      "desafio": {
        "titulo": "Por que uma curva de rodovia não vira bruscamente de reta para círculo?",
        "enunciado": "Se uma estrada conectasse uma reta ($R = \\infty$, $a_c = 0$) diretamente a um arco de círculo ($R = 200\\,\\mathrm{m}$), um carro a $90\\,\\mathrm{km/h}$ sofreria um salto instantâneo de aceleração centrípeta. <strong>Qual seria o valor desse salto em $\\mathrm{m/s}^2$</strong> — e como a Engenharia projeta a curva para que o motorista entre suavemente?",
        "criterios": [
          "Converter $90\\,\\mathrm{km/h} = 25\\,\\mathrm{m/s}$ e calcular $a_c = v^2/R = 3{,}125\\,\\mathrm{m/s}^2$ (~0,32g instantâneo!).",
          "Relacionar ao conceito de <em>jerk lateral</em> e explicar a função da curva espiral/clotóide (curvatura $1/R$ crescendo linearmente com $s$).",
          "Conectar com a inclinação gradual da pista (superelevação) para ajudar com a componente horizontal da normal."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Movimento Circular (M9): por que estradas e ferrovias usam curvas de transição (clotóide) em vez de ligar uma reta direto num círculo de R = 200 m a 90 km/h? Me faça perguntas socráticas sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 10 (Rotação)",
          "texto": "Ponte natural do MCU para MCUV, variáveis angulares e energia rotacional."
        },
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 19–20",
          "texto": "Centro de massa, rotação e visualização intuitiva dos efeitos giroscópicos."
        },
        {
          "tipo": "Projeto",
          "titulo": "Medir aceleração centrípeta no bolso",
          "texto": "Com o Phyphox (acelerômetro/giroscópio), gire cuidadosamente em velocidade controlada e teste a relação $a_c$ vs. $\\omega^2$ no Lab de Dados.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 4 (Movimento Circular Uniforme) e Capítulo 10 (Rotação).' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Seção 3-4 (Aceleração Centrípeta) e cinemática rotacional.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Dinâmica (McGraw-Hill).', onde: 'Capítulo 11 (Componentes Normal e Tangencial) e Capítulo 16 (Transmissão por Engrenagens).' }
    ]
  };
})();
