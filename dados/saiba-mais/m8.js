/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M8: Força de Atrito & Plano Inclinado
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m8 = {
    codigo: 'M8',
    unidade: 'Unidade 3',
    titulo: 'Força de Atrito & Plano Inclinado',
    subtitulo: 'Domine a diferença entre atrito estático e cinético, gire os eixos com facilidade no plano inclinado, meça μₑ pelo ângulo limite e aplique a Física na acessibilidade (NBR 9050).',
    arquivoModulo: 'modulos/m8-atrito.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Superfícies em Contato',
        tituloCurto: 'Atrito Estático & Cinético',
        titulo: 'Atrito Estático & Atrito Cinético',
        resumoExpandido:
          'O <strong>atrito estático</strong> é uma força “inteligente”: enquanto o corpo não escorrega, ele se ajusta para empatar com o empurrão até um valor máximo <strong>$F_{at,e,\\max} = \\mu_e N$</strong>. Depois que desliza, entra o <strong>atrito cinético</strong>, praticamente constante: <strong>$F_{at,c} = \\mu_c N$</strong>, com <strong>$\\mu_e > \\mu_c$</strong> (é sempre mais difícil começar a empurrar do que manter deslizando!).',
        introducao:
          '<p>Tente empurrar um guarda-roupa pesado: primeiro você faz pouca força e ele não se mexe (o atrito devolve exatamente sua força). Aumenta mais e ele ainda não sai. No instante em que ele vence o pico $\\mu_e N$ e começa a andar, você sente um alívio imediato — o atrito caiu para $\\mu_c N$!</p>',
        ponteMatematica: [
          '<strong>Desigualdade fundamental:</strong> no regime estático, $0 \\le F_{at,e} \\le \\mu_e N$. A fórmula $\\mu_e N$ dá apenas o <em>limite máximo</em> (iminência de movimento)!'
        ],
        svg:
          '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico clássico da força de atrito em função da força aplicada">' +
            '<rect x="6" y="6" width="668" height="183" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="80" y1="156" x2="620" y2="156" stroke="#334155" stroke-width="2"/><polygon points="628,156 616,151 616,161" fill="#334155"/>' +
            '<line x1="80" y1="156" x2="80" y2="34" stroke="#334155" stroke-width="2"/><polygon points="80,28 75,38 85,38" fill="#334155"/>' +
            '<text x="72" y="42" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">F<tspan dy="2.4" font-size="74%">at</tspan></text>' +
            '<text x="618" y="174" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">F aplicada</text>' +
            '<path d="M80 156 L290 56 L320 96 L580 96" fill="none" stroke="#00526B" stroke-width="3.4"/>' +
            '<circle cx="290" cy="56" r="5.5" fill="#B91C1C"/>' +
            '<text x="290" y="44" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Pico: F<tspan dy="2.4" font-size="74%">at</tspan><tspan dy="-2.4">,e,máx = μ</tspan><tspan dy="2.4" font-size="74%">e</tspan><tspan dy="-2.4"> · N</tspan></text>' +
            '<text x="165" y="138" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">Repouso: F<tspan dy="2.4" font-size="74%">at</tspan><tspan dy="-2.4"> = F</tspan></text>' +
            '<text x="456" y="86" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Deslizando: F<tspan dy="2.4" font-size="74%">at</tspan><tspan dy="-2.4">,c = μ</tspan><tspan dy="2.4" font-size="74%">c</tspan><tspan dy="-2.4"> · N (cte)</tspan></text>' +
            '<line x1="290" y1="56" x2="290" y2="156" stroke="#94A3B8" stroke-width="1.4" stroke-dasharray="4,3"/>' +
          '</svg>',
        legendaSvg: 'Enquanto não escorrega, o atrito sobe em linha reta ($45^\\circ$); após romper o pico estático, cai para o patamar cinético.',
        deducao: {
          titulo: 'Passo a passo: como saber se o bloco vai se mover',
          condicao: 'compare a força motriz $F$ com $F_{at,e,\\max} = \\mu_e N$.',
          passos: [
            { titulo: 'Se $F \\le \\mu_e N$', eq: '$$a = 0, \\qquad F_{at,e} = F$$', explicacao: 'O bloco fica parado! Não use $\\mu_e N$ como o valor do atrito se $F$ for menor que ele.' },
            { titulo: 'Se $F > \\mu_e N$', eq: '$$F - \\mu_c N = m\\,a \\implies a = \\frac{F - \\mu_c N}{m}$$', explicacao: 'O bloco escorrega e passamos a usar o coeficiente cinético $\\mu_c$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um bloco de $5\\,\\mathrm{kg}$ ($g = 10\\,\\mathrm{m/s}^2$, $\\mu_e = 0{,}5$, $\\mu_c = 0{,}3$) está sobre piso horizontal. O que ocorre se aplicarmos (a) $F = 20\\,\\mathrm{N}$ e (b) $F = 30\\,\\mathrm{N}$?',
          solucao: 'A normal é $N = 50\\,\\mathrm{N}$, logo $f_{at,e,\\max} = 0{,}5 \\times 50 = 25\\,\\mathrm{N}$. (a) Com $F = 20\\,\\mathrm{N} \\le 25\\,\\mathrm{N}$, o bloco <strong>não se move</strong> e $f_{at} = \\mathbf{20\\,\\mathrm{N}}$. (b) Com $F = 30\\,\\mathrm{N} > 25\\,\\mathrm{N}$, desliza com $f_{at,c} = 0{,}3 \\times 50 = 15\\,\\mathrm{N}$ e $a = (30-15)/5 = \\mathbf{3{,}0\\,\\mathrm{m/s}^2}$.'
        },
        simbolos: [
          { simbolo: '$\\mu_e, \\mu_c$', nome: 'Coeficientes de atrito', detalhe: 'Adimensionais (dependem do par de superfícies)' },
          { simbolo: '$N$', nome: 'Força Normal', detalhe: 'Compressão perpendicular entre superfícies' }
        ],
        aplicacoes: [
          { titulo: 'Freios ABS em automóveis', texto: 'Quando a roda trava, passa do atrito estático ($\\mu_e$) para o cinético ($\\mu_c$), reduzindo a aderência. O ABS pulsa o freio para manter a roda no pico estático!' }
        ],
        historia:
          'As leis empíricas do atrito seco (proporcional à normal e quase independente da área aparente de contato) foram descobertas por <strong>Leonardo da Vinci</strong> (~1500) e redescobertas por <strong>Amontons</strong> e <strong>Coulomb</strong>.',
        errosComuns: [
          '<strong>Achar que o atrito sempre vale $\\mu_e N$:</strong> se o bloco tem $\\mu_e N = 50\\,\\mathrm{N}$ e você empurra com $20\\,\\mathrm{N}$, o atrito real é $20\\,\\mathrm{N}$ (e não $50$!).'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Eixos Rotacionados',
        tituloCurto: 'Plano Inclinado',
        titulo: 'Decomposição no Plano Inclinado',
        resumoExpandido:
          'Em uma rampa de ângulo $\\theta$, <strong>giramos os eixos</strong> para acompanhar a superfície: o peso $P = mg$ é decomposto em <strong>$P_x = mg\\sin\\theta$</strong> (puxa rampa abaixo) e <strong>$P_y = mg\\cos\\theta$</strong> (comprime a rampa, logo $N = mg\\cos\\theta$). Sem atrito, a aceleração de descida independe da massa: <strong>$a_{\\text{liso}} = g\\sin\\theta$</strong>!',
        introducao:
          '<p>Girar os eixos é um truque genial: em vez de decompor Normal, Atrito e Aceleração ao mesmo tempo, nós decompomos <em>apenas o Peso</em> em duas componentes perpendiculares!</p>',
        ponteMatematica: [
          '<strong>Teste dos extremos para nunca trocar seno e cosseno:</strong> quando a rampa fica horizontal ($\\theta = 0^\\circ$), $P_x$ deve zerar ($\\sin 0^\\circ = 0$) e $N$ deve valer $mg$ ($\\cos 0^\\circ = 1$). Funcionou!'
        ],
        svg:
          '<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bloco sobre plano inclinado com decomposição do peso em Px e Py e força normal">' +
            '<rect x="6" y="6" width="668" height="198" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<!-- Rampa -->' +
            '<polygon points="90,178 440,178 440,68" fill="#E2E8F0" stroke="#475569" stroke-width="2"/>' +
            '<text x="155" y="169" font-size="11.5" font-weight="800" fill="#334155">θ</text>' +
            '<!-- Bloco rotacionado -->' +
            '<g transform="translate(275,112) rotate(-17.45)">' +
              '<rect x="-32" y="-36" width="64" height="36" rx="5" fill="#00526B"/>' +
              '<text x="0" y="-14" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">m</text>' +
              '<!-- Normal -->' +
              '<line x1="0" y1="-36" x2="0" y2="-82" stroke="#15803D" stroke-width="3"/><polygon points="0,-88 -5,-78 5,-78" fill="#15803D"/>' +
              '<text x="12" y="-76" font-size="11" font-weight="800" fill="#15803D">N</text>' +
              '<!-- Px -->' +
              '<line x1="0" y1="-18" x2="-62" y2="-18" stroke="#D97706" stroke-width="3"/><polygon points="-68,-18 -58,-23 -58,-13" fill="#D97706"/>' +
              '<text x="-74" y="-14" text-anchor="end" font-size="10.5" font-weight="800" fill="#B45309">P<tspan dy="2.4" font-size="74%">x</tspan></text>' +
              '<!-- Py -->' +
              '<line x1="0" y1="-18" x2="0" y2="38" stroke="#B91C1C" stroke-width="2.6" stroke-dasharray="4,2"/>' +
              '<text x="10" y="34" font-size="10" font-weight="800" fill="#B91C1C">P<tspan dy="2.4" font-size="74%">y</tspan></text>' +
            '</g>' +
            '<rect x="470" y="42" width="184" height="126" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="562" y="68" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Componentes do Peso</text>' +
            '<text x="562" y="96" text-anchor="middle" font-size="10.8" font-family="monospace" font-weight="700" fill="#B45309">P<tspan dy="2.4" font-size="74%">x</tspan><tspan dy="-2.4"> = m·g·sin θ</tspan></text>' +
            '<text x="562" y="120" text-anchor="middle" font-size="10.8" font-family="monospace" font-weight="700" fill="#15803D">N = P<tspan dy="2.4" font-size="74%">y</tspan><tspan dy="-2.4"> = m·g·cos θ</tspan></text>' +
            '<text x="562" y="146" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="800" fill="#00526B">a<tspan dy="2.4" font-size="74%">liso</tspan><tspan dy="-2.4"> = g·sin θ</tspan></text>' +
          '</svg>',
        legendaSvg: 'Na rampa, a Normal <strong>não</strong> é igual ao Peso: ela vale apenas $mg\\cos\\theta$!',
        deducao: {
          titulo: 'Passo a passo: aceleração de descida com e sem atrito',
          condicao: 'bloco deslizando rampa abaixo (eixo $+x$ ao longo da rampa).',
          passos: [
            { titulo: 'Equilíbrio perpendicular à rampa', eq: '$$N - mg\\cos\\theta = 0 \\implies N = mg\\cos\\theta$$', explicacao: 'O bloco não pula nem afunda na rampa ($a_y = 0$).' },
            { titulo: '2ª Lei ao longo da rampa (com atrito $\\mu_c$)', eq: '$$mg\\sin\\theta - \\mu_c(mg\\cos\\theta) = m\\,a \\implies a = g(\\sin\\theta - \\mu_c\\cos\\theta)$$', explicacao: 'A massa $m$ corta em todos os termos! Sem atrito ($\\mu_c = 0$), sobra $a = g\\sin\\theta$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um pacote escorrega por uma rampa de $\\theta = 30^\\circ$ com $\\mu_c = 0{,}20$ ($g = 10\\,\\mathrm{m/s}^2$). Calcule a aceleração de descida.',
          solucao: '$a = g(\\sin\\theta - \\mu_c\\cos\\theta) = 10(0{,}5 - 0{,}20 \\times 0{,}866) \\approx \\mathbf{3{,}27\\,\\mathrm{m/s}^2}$ (sem atrito seria $5{,}0\\,\\mathrm{m/s}^2$).'
        },
        simbolos: [
          { simbolo: '$P_x$', nome: 'Componente tangencial', detalhe: '$mg\\sin\\theta$ (faz escorregar)' },
          { simbolo: '$P_y$', nome: 'Componente normal', detalhe: '$mg\\cos\\theta$ (aperta a rampa)' }
        ],
        aplicacoes: [
          { titulo: 'Chutes de grãos e esteiras inclinadas', texto: 'A inclinação de silos e rampas de carga é escolhida comparando $g\\sin\\theta$ com o atrito do material.' }
        ],
        historia:
          'Foi em um plano inclinado que <strong>Galileu</strong> conseguiu “diluir” a aceleração da gravidade ($a = g\\sin\\theta$) para cronometrar a queda com precisão usando relógios de água!',
        errosComuns: [
          '<strong>Escrever $N = mg$ no plano inclinado:</strong> isso só vale em piso horizontal sem outras forças verticais!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Bancada de Medição',
        tituloCurto: 'Ângulo Limite (μₑ = tan θ)',
        titulo: 'Ângulo Limite ($\\mu_e = \\tan\\theta_{\\text{lim}}$)',
        resumoExpandido:
          'Se inclinarmos uma rampa devagar até o exato ângulo $\\theta_{\\lim}$ em que o bloco está <strong>prestes a escorregar</strong>, a massa e a gravidade se cancelam e obtemos uma forma elegante de medir o atrito estático apenas com um transferidor: <strong>$\\mu_e = \\tan\\theta_{\\lim}$</strong>!',
        introducao:
          '<p>Essa é uma das medidas mais elegantes da Física Experimental: você não precisa de balança nem de dinamômetro! Basta subir a tábua aos poucos, anotar o ângulo em que o objeto desliza e tirar a tangente desse ângulo.</p>',
        ponteMatematica: [
          '<strong>Razão trigonométrica:</strong> $\\dfrac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta$.'
        ],
        svg:
          '<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Rampa no ângulo limite onde o atrito estático máximo iguala Px">' +
            '<rect x="6" y="6" width="668" height="168" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<polygon points="90,148 390,148 390,56" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="150" y="139" font-size="11.5" font-weight="800" fill="#B45309">θ<tspan dy="2.4" font-size="74%">lim</tspan></text>' +
            '<text x="400" y="106" font-size="11" font-weight="800" fill="#B45309">h</text>' +
            '<text x="240" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">b (base)</text>' +
            '<rect x="444" y="44" width="206" height="98" rx="10" fill="#F0FDF4" stroke="#BBF7D0"/>' +
            '<text x="547" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Iminência de deslizar</text>' +
            '<text x="547" y="98" text-anchor="middle" font-size="12.5" font-family="monospace" font-weight="800" fill="#14532D">μ<tspan dy="2.4" font-size="74%">e</tspan><tspan dy="-2.4"> = tan θ</tspan><tspan dy="2.4" font-size="74%">lim</tspan></text>' +
            '<text x="547" y="122" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#166534">= h / b</text>' +
          '</svg>',
        legendaSvg: 'Não precisa nem de transferidor: basta medir a altura $h$ e a base $b$ do triângulo da rampa ($\\mu_e = h/b$)!',
        deducao: {
          titulo: 'Dedução passo a passo: por que m e g cancelam',
          condicao: 'bloco na iminência de escorregar ($a = 0$ e $F_{at} = \\mu_e N$).',
          passos: [
            { titulo: 'Iguale a força que puxa ao atrito máximo', eq: '$$mg\\sin\\theta_{\\lim} = \\mu_e\\,mg\\cos\\theta_{\\lim}$$', explicacao: 'Substituímos $N = mg\\cos\\theta$.' },
            { titulo: 'Corte $mg$ e divida por $\\cos\\theta_{\\lim}$', eq: '$$\\mu_e = \\frac{\\sin\\theta_{\\lim}}{\\cos\\theta_{\\lim}} = \\tan\\theta_{\\lim}$$', explicacao: 'Funciona igualzinho na Terra ou na Lua, com $1\\,\\mathrm{g}$ ou $100\\,\\mathrm{kg}$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma caixa de madeira sobre uma rampa só começa a deslizar quando a inclinação atinge $\\theta_{\\lim} = 26{,}6^\\circ$. Estime $\\mu_e$.',
          solucao: 'No limite do escorregamento: $\\mu_e = \\tan(26{,}6^\\circ) \\approx \\mathbf{0{,}50}$.'
        },
        simbolos: [
          { simbolo: '$\\theta_{\\lim}$', nome: 'Ângulo de repouso', detalhe: 'Ângulo máximo sem escorregar' },
          { simbolo: '$h / b$', nome: 'Tangente geométrica', detalhe: 'Altura dividida pela base' }
        ],
        aplicacoes: [
          { titulo: 'Geotecnia e estocagem de minérios/grãos', texto: 'O “ângulo de repouso” de areia, brita ou soja determina a inclinação segura de taludes, encostas e pilhas de estocagem.' }
        ],
        historia:
          'O conceito de ângulo de atrito interno ($\\tan\\phi = \\mu$) é hoje a base da Mecânica dos Solos, formulada inicialmente por <strong>Charles-Augustin de Coulomb</strong> em 1773.',
        errosComuns: [
          '<strong>Usar $\\theta_{\\lim}$ com a rampa sendo empurrada por uma força extra:</strong> $\\mu_e = \\tan\\theta_{\\lim}$ só vale quando apenas Peso, Normal e Atrito atuam no bloco!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Engenharia Inclusiva',
        tituloCurto: 'Acessibilidade (NBR 9050)',
        titulo: 'Acessibilidade & Rampas (NBR 9050)',
        resumoExpandido:
          'A norma brasileira <strong>ABNT NBR 9050</strong> fixa a inclinação máxima de rampas acessíveis em <strong>$i = h/c \\le 8{,}33\\%$</strong> (razão $1:12$, cerca de $4{,}76^\\circ$). Nessa inclinação suave, a componente do peso rampa abaixo cai para apenas <strong>$P_x \\approx 0{,}083\\,P$</strong> — cerca de <strong>$7\\times$ menor</strong> que numa rampa improvisada de $37^\\circ$ ($0{,}60\\,P$)!',
        introducao:
          '<p>Aqui a Física sai do quadro e vira cidadania e projeto de Engenharia: por que uma rampa de garagem íngreme é impossível para um cadeirante? Porque $P_x = mg\\sin\\theta$ cresce rapidamente com o ângulo!</p>',
        ponteMatematica: [
          '<strong>Inclinação percentual:</strong> $i = \\dfrac{h}{c} \\times 100\\%$ (sobe $h$ metros para cada $c$ metros na horizontal). Para ângulos pequenos, $\\sin\\theta \\approx \\tan\\theta = h/c$.'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre rampa acessível de 8,33 por cento e rampa íngreme de 37 graus">' +
            '<rect x="6" y="6" width="326" height="173" rx="12" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="169" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">NBR 9050 (i = 8,33% ≈ 4,8°)</text>' +
            '<polygon points="40,136 298,136 298,114" fill="rgba(21,128,61,0.22)" stroke="#15803D" stroke-width="2"/>' +
            '<text x="169" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#14532D">P<tspan dy="2.4" font-size="74%">x</tspan><tspan dy="-2.4"> ≈ 0,083 · P  (autonomia real!)</tspan></text>' +
            '<text x="169" y="88" text-anchor="middle" font-size="10" fill="#166534">Para subir 1 m → 12 m de rampa</text>' +
            '<rect x="348" y="6" width="326" height="173" rx="12" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.8"/>' +
            '<text x="511" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Rampa íngreme (37°)</text>' +
            '<polygon points="400,136 600,136 600,56" fill="rgba(185,28,28,0.2)" stroke="#B91C1C" stroke-width="2"/>' +
            '<text x="511" y="156" text-anchor="middle" font-size="10.5" font-weight="800" fill="#991B1B">P<tspan dy="2.4" font-size="74%">x</tspan><tspan dy="-2.4"> ≈ 0,60 · P  (7× mais pesado!)</tspan></text>' +
          '</svg>',
        legendaSvg: 'Para um conjunto cadeirante + cadeira de $1000\\,\\mathrm{N}$, a força paralela cai de $600\\,\\mathrm{N}$ ($37^\\circ$) para apenas $83\\,\\mathrm{N}$ na NBR 9050!',
        deducao: {
          titulo: 'Passo a passo: calculando o comprimento de uma rampa acessível',
          condicao: 'desnível $h = 0{,}50\\,\\mathrm{m}$ e $i_{\\max} = 8{,}33\\% = 1/12$.',
          passos: [
            { titulo: 'Aplique $i = h / c$', eq: '$$\\frac{1}{12} = \\frac{0{,}50}{c} \\implies c = 12 \\times 0{,}50 = 6{,}0\\,\\mathrm{m}$$', explicacao: 'É por isso que rampas acessíveis precisam de espaço horizontal planejado desde o início do projeto arquitetônico.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Para vencer um desnível de $h = 0{,}80\\,\\mathrm{m}$ seguindo a NBR 9050 ($i = 8{,}33\\%$, razão $1:12$), qual deve ser o comprimento horizontal da rampa?',
          solucao: 'Como $h/c = 1/12$, temos $c = 12 \\times h = 12 \\times 0{,}80 = \\mathbf{9{,}6\\,\\mathrm{m}}$ (sem contar os patamares de descanso exigidos pela norma).'
        },
        simbolos: [
          { simbolo: '$i = h/c$', nome: 'Inclinação percentual', detalhe: 'Limite NBR 9050: $8{,}33\\%$' },
          { simbolo: '$1:12$', nome: 'Proporção padrão', detalhe: '$1\\,\\mathrm{m}$ vertical → $12\\,\\mathrm{m}$ horizontal' }
        ],
        aplicacoes: [
          { titulo: 'Arquitetura, Engenharia Civil e Urbanismo', texto: 'Além da inclinação máxima, a norma especifica pisos antiderrapantes (atrito adequado mesmo molhado!), corrimãos duplos e patamares de descanso.' },
          { titulo: 'Projeto de rampas de acessibilidade, correias e freios a disco', texto: 'O ângulo máximo de rampa sem deslizamento depende diretamente de $\\mu_e$ via $\\tan\\theta_{\\lim} = \\mu_e$, independentemente da massa do objeto.' },
          { titulo: 'Análise de frenagem em pista seca vs. molhada', texto: 'A água reduz drasticamente $\\mu_e$ e $\\mu_c$; manter o pneu em atrito estático (ABS) assegura distância de parada menor do que deslizar travado.' }
        ],
        historia:
          'A primeira versão da NBR 9050 foi publicada pela ABNT em 1985, trazendo critérios quantitativos de Física e ergonomia para promover desenho universal e acessibilidade.',
        errosComuns: [
          '<strong>Confundir $8{,}33\\%$ com $8{,}33^\\circ$:</strong> $8{,}33\\%$ é a tangente ($0{,}0833$), que corresponde a $\\arctan(0{,}0833) \\approx 4{,}76^\\circ$!',
          '<strong>Usar $f_e = \\mu_e N$ quando o corpo ainda está em repouso:</strong> $\\mu_e N$ é apenas o valor <em>máximo</em>! Se $F_{\\text{pux}} < \\mu_e N$, então $f_e = F_{\\text{pux}}$ e $a = 0$.',
          '<strong>Adotar $N = mg$ no plano inclinado:</strong> na rampa, $N = mg\\cos\\theta$ (a menos que exista força vertical ou perpendicular extra).',
          '<strong>Esquecer de trocar $\\mu_e$ por $\\mu_c$ após romper a inércia:</strong> para manter o corpo em movimento, o atrito cinético costuma ser menor ($\\mu_c < \\mu_e$).'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Tribologia, Modelo Stribeck & Frenagem ABS",
      "subtitulo": "Por que μ não é bem uma constante: lubrificação, pneus viscoelásticos e o segredo eletrônico do freio ABS.",
      "ondeQuebra": {
        "resumo": "O modelo de Coulomb ($f_c = \\mu_c N$) ignora área de contato real, temperatura, desgaste e velocidade relativa. Na Tribologia moderna, o atrito lubrificado segue a <strong>curva de Stribeck</strong> e, em pneus, depende do <em>escorregamento relativo</em>:",
        "eq": "$$f_{\\text{real}}(v) = f_c + (f_s - f_c)\\,e^{-(v/v_s)^2} + b\\,v$$",
        "pontos": [
          "<strong>Stick-slip (gruda e desliza):</strong> quando $f_s > f_c$, a transição brusca gera vibrações e sons — do arco de violino ao rangido de portas e freios!",
          "<strong>Pneus reais não seguem $\\mu$ independente da área:</strong> aderência depende da temperatura da borracha, do filme de água (aquaplanagem) e da taxa de escorregamento (slip ratio ~10–20% é o pico).",
          "<strong>Por que o ABS existe:</strong> impedir o travamento das rodas mantém o contato próximo ao pico de atrito estático ($\\mu_e > \\mu_c$) e preserva a capacidade de esterçar!"
        ]
      },
      "conexoes": [
        {
          "disciplina": "Tribologia & Lubrificação",
          "texto": "Regimes de lubrificação limite, mista e hidrodinâmica (mancais de deslizamento em motores e turbinas)."
        },
        {
          "disciplina": "Engenharia Automotiva",
          "texto": "Controle eletrônico de tração (TCS), estabilidade (ESC), frenagem ABS e aerodinâmica de <em>downforce</em> ($N = mg + F_{\\text{down}}$)."
        },
        {
          "disciplina": "Ciência dos Materiais",
          "texto": "Micro-rugosidade real de superfícies, desgaste abrasivo e revestimentos de baixo atrito (DLC, PTFE)."
        }
      ],
      "desafio": {
        "titulo": "Um carro de F1 consegue frear com desaceleração de 5g?",
        "enunciado": "Com pneus de rua ($\\mu \\approx 0{,}8$), a desaceleração máxima em pista plana é cerca de $0{,}8g$. Carros de F1 passam de $5g$! Se o limite teórico no plano horizontal é $a_{\\max} = \\mu g$, <strong>como a física permite quebrar essa barreira</strong> — e por que o piloto precisa tirar o pé do freio devagar conforme o carro desacelera?",
        "criterios": [
          "Identificar a força normal extra gerada pelas asas aerodinâmicas (<em>downforce</em> $\\propto v^2$), dando $a_{\\max} = \\mu(g + F_{\\text{down}}/m)$.",
          "Associar ao composto de borracha macia ($\\mu > 1{,}5$ em temperatura de trabalho).",
          "Explicar por que, ao cair a velocidade, o <em>downforce</em> cai com $v^2$: manter a mesma pressão no pedal travaria as rodas imediatamente!"
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Atrito (M8): como um carro de F1 consegue frear com 5g sendo que no modelo simples a_max = mu*g? Faça perguntas socráticas sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 12 (Atrito)",
          "texto": "Discussão soberba sobre por que as leis empíricas de atrito funcionam apesar da microfísica complexa."
        },
        {
          "tipo": "Leitura",
          "titulo": "Popov — Contact Mechanics and Friction",
          "texto": "Referência moderna para Tribologia, stick-slip e contato entre superfícies reais."
        },
        {
          "tipo": "Projeto",
          "titulo": "Comparar ângulo limite em diferentes superfícies",
          "texto": "Meça $\\mu_e = \\tan\\theta$ no mesmo bloco em madeira, papelão e lixa com $n=5$ repetições e analise a dispersão no Lab de Dados.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 6 (Força e Movimento II): atrito estático, cinético e aplicações.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Capítulo 5: plano inclinado com atrito e ângulo limite.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Estática (McGraw-Hill).', onde: 'Capítulo 8 (Atrito): ângulo de repouso e equilíbrio em rampas.' },
      { autor: 'ABNT NBR 9050', obra: 'Acessibilidade a edificações, mobiliário, espaços e equipamentos urbanos.', onde: 'Dimensionamento de rampas acessíveis ($i \\le 8{,}33\\%$) e pisos antiderrapantes.' }
    ]
  };
})();
