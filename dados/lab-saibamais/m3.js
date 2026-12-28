/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M3 (MUV)
   Bancadas: anatomia, inversao, frenagem, rebocadores
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M3:anatomia'] = {
  resumo: 'Esta bancada integra em um único painel as <strong>três funções horárias do MUV</strong> ($s(t)$, $v(t)$ e $a(t)$) sincronizadas ao carrinho na pista. Assim, você vê na hora como o sinal da aceleração curva a parábola $s(t)$ e inclina a reta $v(t)$, enquanto o produto $v \\cdot a$ decide se o movimento é acelerado ou retardado.',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Trinca gráfica s, v e a no MUV">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<g transform="translate(30,22)"><line x1="16" y1="96" x2="162" y2="96" stroke="#334155" stroke-width="1.8"/><polygon points="168,96 159,91 159,101" fill="#334155"/><line x1="16" y1="96" x2="16" y2="12" stroke="#334155" stroke-width="1.8"/><polygon points="16,6 11,15 21,15" fill="#334155"/><path d="M16 90 Q80 86 156 16" fill="none" stroke="#00526B" stroke-width="3"/><text x="90" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">s(t) — parábola</text></g>' +
    '<g transform="translate(232,22)"><line x1="16" y1="96" x2="162" y2="96" stroke="#334155" stroke-width="1.8"/><polygon points="168,96 159,91 159,101" fill="#334155"/><line x1="16" y1="96" x2="16" y2="12" stroke="#334155" stroke-width="1.8"/><polygon points="16,6 11,15 21,15" fill="#334155"/><line x1="16" y1="76" x2="156" y2="20" stroke="#D97706" stroke-width="3"/><text x="90" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">v(t) — reta (incl. = a)</text></g>' +
    '<g transform="translate(434,22)"><line x1="16" y1="96" x2="162" y2="96" stroke="#334155" stroke-width="1.8"/><polygon points="168,96 159,91 159,101" fill="#334155"/><line x1="16" y1="96" x2="16" y2="12" stroke="#334155" stroke-width="1.8"/><polygon points="16,6 11,15 21,15" fill="#334155"/><line x1="16" y1="48" x2="156" y2="48" stroke="#15803D" stroke-width="3"/><text x="90" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">a(t) — constante</text></g>' +
    '</svg>',
  svgLegenda: 'A concavidade de s(t), a inclinação de v(t) e a altura do patamar a(t) são três leituras do mesmo número a.',
  teoria: [
    {
      titulo: 'As Três Equações Horárias do MUV',
      eq: '$$a(t) = a = \\text{cte} \\qquad v(t) = v_0 + a\\,t \\qquad s(t) = s_0 + v_0 t + \\tfrac{1}{2}a\\,t^2$$',
      html: 'Cada equação é a integral da anterior (e a derivada da seguinte!). Repare que o coeficiente que multiplica $t^2$ em $s(t)$ vale <strong>metade</strong> de $a$ ($\\tfrac{1}{2}a$).'
    },
    {
      titulo: 'Critério Universal Acelerado vs. Retardado',
      eq: '$$v \\cdot a > 0 \\implies \\text{Acelerado} \\qquad v \\cdot a < 0 \\implies \\text{Retardado}$$',
      html: 'O sinal de $a$ sozinho <strong>não</strong> diz se o corpo acelera ou freia! Um carro em ré com $v < 0$ e $a < 0$ fica cada vez mais rápido (retrógrado acelerado).'
    }
  ],
  parametros: [
    { nome: '$s_0$', faixa: 'Slider inicial', efeito: 'Desloca verticalmente a parábola $s(t)$ sem mudar velocidade nem aceleração.' },
    { nome: '$v_0$', faixa: 'Slider inicial', efeito: 'Define a inclinação inicial da parábola e o intercepto vertical de $v(t)$.' },
    { nome: '$a$', faixa: '$-5$ a $+5\\,\\text{m/s}^2$', efeito: 'Define a concavidade de $s(t)$, a inclinação de $v(t)$ e o patamar de $a(t)$.' }
  ],
  minucias: [
    { titulo: 'Modo Desafio', desc: 'Oculta o valor numérico de $a$ e o vetor aceleração sobre o carrinho para que você calcule $a = (v(8)-v(0))/8$ diretamente do gráfico $v \\times t$.' },
    { titulo: 'Caso MRU embutido', desc: 'Ajustando $a = 0$, a parábola vira reta, $v(t)$ fica horizontal e o regime passa a exibir <code>MRU</code>.' }
  ],
  experimentos: [
    { titulo: 'Retrógrado acelerado', desc: 'Teste o preset de $v_0 < 0$ e $a < 0$ e observe o vetor $\\vec{v}$ crescendo para a esquerda!' },
    { titulo: 'Concavidade oposta', desc: 'Alterne $a = +2$ e $a = -2$ com mesmo $s_0$ e $v_0$ e compare a abertura da parábola.' }
  ],
  errosComuns: [
    'Ler $s(t) = 10 + 4t + 3t^2$ e achar que $a = 3\\,\\text{m/s}^2$ (o certo é $a = 2 \\times 3 = 6\\,\\text{m/s}^2$).',
    'Associar automaticamente $a < 0$ a "frear".'
  ],
  conexao: 'É a base direta de <strong>Derivadas (M4)</strong>, <strong>Queda Livre (M5)</strong> e da análise de aceleração no Laboratório de Dados (preset MRUV).'
};

window.CFIS_LAB_SAIBAMAIS['M3:inversao'] = {
  resumo: 'No instante de <strong>inversão de sentido</strong>, o móvel para momentaneamente ($v = 0$), mas sua aceleração <strong>continua diferente de zero</strong>! Antes desse ponto o movimento é retardado ($v\\cdot a < 0$); depois dele, passa a ser acelerado no sentido oposto ($v\\cdot a > 0$).',
  svg: '<svg viewBox="0 0 640 148" xmlns="http://www.w3.org/2000/svg" aria-label="Inversão de sentido no gráfico v por t">' +
    '<rect x="6" y="6" width="628" height="136" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="60" y1="80" x2="580" y2="80" stroke="#334155" stroke-width="1.8"/><polygon points="588,80 578,75 578,85" fill="#334155"/>' +
    '<line x1="60" y1="126" x2="60" y2="24" stroke="#334155" stroke-width="1.8"/><polygon points="60,18 55,27 65,27" fill="#334155"/>' +
    '<line x1="60" y1="30" x2="540" y2="122" stroke="#00526B" stroke-width="3.2"/>' +
    '<line x1="320" y1="26" x2="320" y2="126" stroke="#B91C1C" stroke-width="1.8" stroke-dasharray="5,3"/>' +
    '<circle cx="320" cy="80" r="6.5" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1.8"/>' +
    '<text x="190" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">v &gt; 0, a &lt; 0 → RETARDADO</text>' +
    '<text x="455" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">v &lt; 0, a &lt; 0 → ACELERADO</text>' +
    '<text x="320" y="22" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">t<tspan dy="2.4" font-size="74%">inv</tspan><tspan dy="-2.4"> = −v₀ / a (v = 0, a ≠ 0!)</tspan></text>' +
    '</svg>',
  svgLegenda: 'A inversão sempre ocorre no exato instante em que a reta v(t) cruza o eixo horizontal (v = 0).',
  teoria: [
    {
      titulo: 'Instante e Posição de Retorno',
      eq: '$$v(t_{\\text{inv}}) = 0 \\implies t_{\\text{inv}} = -\\frac{v_0}{a} \\qquad \\Delta s_{\\text{inv}} = -\\frac{v_0^2}{2a}$$',
      html: 'Só há inversão para $t_{\\text{inv}} > 0$ quando $v_0$ e $a$ possuem <strong>sinais opostos</strong>. Se tiverem o mesmo sinal, a raiz fica em $t < 0$ (no passado!).'
    }
  ],
  parametros: [
    { nome: '$v_0$', faixa: '$-15$ a $+20\\,\\text{m/s}$', efeito: 'Define o sentido inicial do vetor $\\vec{v}$ e a altura inicial no gráfico.' },
    { nome: '$a$', faixa: '$-5$ a $+5\\,\\text{m/s}^2$', efeito: 'Controla a rapidez com que $\\vec{v}$ encolhe até zero e inverte.' }
  ],
  minucias: [
    { titulo: 'Cor dinâmica do carrinho', desc: 'O carrinho muda automaticamente de <strong>vermelho</strong> (retardado, $v\\cdot a < 0$) para <strong>verde</strong> (acelerado, $v\\cdot a > 0$) ao cruzar $t_{\\text{inv}}$!' },
    { titulo: 'Seta de aceleração permanente', desc: 'Observe que mesmo no instante exato em que a seta azul $\\vec{v}$ desaparece, a seta laranja $\\vec{a}$ permanece intacta.' }
  ],
  experimentos: [
    { titulo: 'Recuo seguido de avanço', desc: 'Use o preset <code>Recuo (−12, +3)</code> e confirme a inversão em $t = 4{,}0\\,\\text{s}$ com $s_{\\min} = -24\\,\\text{m}$.' }
  ],
  errosComuns: [
    'Achar que $a = 0$ no ponto de inversão (se $a$ fosse zero, o móvel ficaria parado para sempre!).'
  ],
  conexao: 'O mesmo fenômeno acontece no ponto mais alto de um lançamento vertical (<strong>M5</strong>) e em todo ponto crítico de $s(t)$ (<strong>M4</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M3:frenagem'] = {
  resumo: 'Sem depender explicitamente do tempo $t$, a <strong>Equação de Torricelli</strong> relaciona velocidade e distância percorrida. Nesta bancada, você acompanha em tempo real a velocidade $v$ acima do carrinho e vê o <strong>radar registrar e manter na tela</strong> a velocidade exata no instante da passagem!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Efeito quadrático da velocidade na distância de frenagem">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Efeito quadrático: d<tspan dy="2.4" font-size="74%">parada</tspan><tspan dy="-2.4"> = v₀² / (2|a|) (mesma frenagem |a| = 5 m/s²)</tspan></text>' +
    '<text x="34" y="62" font-size="11" font-family="monospace" font-weight="700" fill="#00526B">v₀ = 15 m/s (54 km/h)</text>' +
    '<rect x="205" y="48" width="90" height="22" rx="4" fill="#00526B"/><text x="304" y="63" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">22,5 m (1×)</text>' +
    '<text x="34" y="98" font-size="11" font-family="monospace" font-weight="700" fill="#B91C1C">v₀ = 30 m/s (108 km/h)</text>' +
    '<rect x="205" y="84" width="360" height="22" rx="4" fill="#DC2626"/><text x="573" y="99" text-anchor="end" font-size="11" font-family="monospace" font-weight="800" fill="#FFFFFF">90,0 m (4×!)</text>' +
    '<text x="320" y="129" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Dobrar a velocidade inicial QUADRUPLICA a distância necessária para parar!</text>' +
    '</svg>',
  svgLegenda: 'A energia cinética inicial cresce com v₀², por isso a distância de parada cresce quadraticamente.',
  teoria: [
    {
      titulo: 'Equação de Torricelli',
      eq: '$$v^2 = v_0^2 + 2a\\,\\Delta s \\xrightarrow{\\;v=0,\\;a=-|a|\\;} d_{\\text{parada}} = \\frac{v_0^2}{2|a|}$$',
      html: 'Eliminando $t = (v - v_0)/a$ de $s(t)$, chegamos à fórmula sem tempo. Para calcular a velocidade ao cruzar o radar em $x = d$: $v_{\\text{radar}} = \\sqrt{\\max(0,\\; v_0^2 - 2|a|d)}$.'
    },
    {
      titulo: 'Tempo de Frenagem e Conversão SI',
      eq: '$$t_{\\text{parada}} = \\frac{v_0}{|a|} \\qquad v(\\text{m/s}) = \\frac{v(\\text{km/h})}{3{,}6}$$',
      html: 'Em problemas de trânsito, o erro nº 1 é misturar $\\text{km/h}$ com $\\text{m/s}^2$. Sempre converta antes de elevar ao quadrado!'
    }
  ],
  parametros: [
    { nome: '$v_0$', faixa: '$10$ a $40\\,\\text{m/s}$', efeito: 'Controla a velocidade inicial ($36$ a $144\\,\\text{km/h}$).' },
    { nome: '$|a|$', faixa: '$2$ a $12\\,\\text{m/s}^2$', efeito: 'Módulo da desaceleração (asfalto molhado $\\approx 4$–$5$; ABS seco $\\approx 8$–$10$).' },
    { nome: 'Radar $d$', faixa: '$20$ a $120\\,\\text{m}$', efeito: 'Posiciona o pórtico do radar na pista para testar passagem vs. parada antecipada.' }
  ],
  minucias: [
    { titulo: 'Marcação fixa sobre o radar', desc: 'Quando <code>xCur >= dist</code>, um flash amarelo ilumina a pista e o badge <code>📸 v = ... m/s (... km/h)</code> fica travado sobre o radar mesmo depois que o carro continua freando.' },
    { titulo: 'Badge móvel sobre o carro', desc: 'Acompanha a velocidade instantânea <code>v(t)</code> em tempo real; quando o carro para completamente, o carro e o badge ficam verdes (<code>Parado</code>).' },
    { titulo: 'Marcas de pneu', desc: 'A faixa escura atrás do carro acompanha a frenagem desde $x=0$ até a parada completa.' },
    { titulo: 'Idealização sem tempo de reação', desc: 'Na vida real, soma-se ainda a distância percorrida durante o reflexo humano ($d_r = v_0 t_r$, com $t_r \\approx 0{,}7$–$1{,}0\\,\\text{s}$).' }
  ],
  experimentos: [
    { titulo: 'Teste do dobro de v₀', desc: 'Compare <code>v₀ = 15 m/s</code> com <code>v₀ = 30 m/s</code> (mesmo $|a| = 5$) e confirme que $d_{\\text{parada}}$ salta de $22{,}5$ para $90{,}0\\,\\text{m}$.' },
    { titulo: 'Pista molhada vs. ABS', desc: 'No preset <code>Rodovia</code>, aumente $|a|$ de $5$ para $10\\,\\text{m/s}^2$ e note que a distância cai exatamente pela metade.' }
  ],
  errosComuns: [
    'Substituir $v_0 = 72\\,\\text{km/h}$ diretamente na fórmula com $|a|$ em $\\text{m/s}^2$.',
    'Esquecer o sinal negativo da desaceleração e obter raiz maior que $v_0$.'
  ],
  conexao: 'Diretamente ligado ao trabalho da força de atrito ($F_{at}\\,d = \\tfrac{1}{2}mv_0^2$, <strong>M8</strong>) e à segurança viária.'
};

window.CFIS_LAB_SAIBAMAIS['M3:rebocadores'] = {
  resumo: 'Este clássico problema compara dois rebocadores: o <strong>A (azul)</strong> arranca forte de $0$ a $10\\,\\text{m/s}$ em apenas $5\\,\\text{s}$ e mantém velocidade constante; o <strong>H (laranja)</strong> acelera suavemente de $0$ a $12\\,\\text{m/s}$ durante $30\\,\\text{s}$. Mesmo terminando mais rápido, <strong>A anda muito mais</strong> porque acumula uma área muito maior sob a curva $v(t)$!',
  svg: '<svg viewBox="0 0 640 156" xmlns="http://www.w3.org/2000/svg" aria-label="Comparação de áreas dos rebocadores A e H">' +
    '<rect x="6" y="6" width="628" height="144" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="60" y1="120" x2="578" y2="120" stroke="#334155" stroke-width="1.8"/><polygon points="586,120 576,115 576,125" fill="#334155"/>' +
    '<line x1="60" y1="120" x2="60" y2="26" stroke="#334155" stroke-width="1.8"/><polygon points="60,20 55,29 65,29" fill="#334155"/>' +
    '<polygon points="60,120 140,48 540,48 540,120" fill="rgba(0,82,107,0.16)"/>' +
    '<polygon points="60,120 540,34 540,120" fill="rgba(217,119,6,0.20)"/>' +
    '<polyline points="60,120 140,48 540,48" fill="none" stroke="#00526B" stroke-width="3"/>' +
    '<line x1="60" y1="120" x2="540" y2="34" stroke="#D97706" stroke-width="3"/>' +
    '<circle cx="460" cy="48" r="5" fill="#475569"/><text x="454" y="39" text-anchor="end" font-size="10" font-weight="800" fill="#334155">vA = vH (25s)</text>' +
    '<text x="235" y="76" font-size="11" font-weight="800" fill="#00526B">A: Trapézio = 275 m</text>' +
    '<text x="405" y="106" font-size="11" font-weight="800" fill="#B45309">H: Triângulo = 180 m</text>' +
    '</svg>',
  svgLegenda: 'A curva mais alta durante a maior parte do tempo gera a maior área — mesmo sendo ultrapassada em velocidade após t = 25 s!',
  teoria: [
    {
      titulo: 'Deslocamento como Área sob v(t)',
      eq: '$$\\Delta s_A = \\underbrace{\\frac{5 \\cdot 10}{2}}_{25\\,\\text{m}} + \\underbrace{25 \\cdot 10}_{250\\,\\text{m}} = 275\\,\\text{m} \\qquad \\Delta s_H = \\frac{30 \\cdot 12}{2} = 180\\,\\text{m}$$',
      html: 'No gráfico $v \\times t$, o deslocamento entre $0$ e $t$ é literalmente a integral $\\Delta s = \\int_0^t v(\\tau)\\,d\\tau$. A vantagem final de A sobre H é $275 - 180 = \\mathbf{95\\,\\text{m}}$.'
    },
    {
      titulo: 'Ponto de Cruzamento de Velocidades (t = 25 s)',
      eq: '$$v_H(t) = 0{,}4\\,t = 10 \\implies t = 25\\,\\text{s}$$',
      html: 'Cruzar as curvas em $v \\times t$ <strong>NÃO</strong> significa que H alcançou A na pista! Significa apenas que nesse instante ambos têm a mesma velocidade instantânea.'
    }
  ],
  parametros: [
    { nome: 'Botão Reproduzir', faixa: '$t: 0 \\to 30\\,\\text{s}$', efeito: 'Move simultaneamente as partículas azul e laranja sobre as curvas e os rebocadores no canal paralelo.' },
    { nome: 'Modo Desafio', faixa: 'Instantes sorteados', efeito: 'Oculta os valores numéricos de área até você calcular geometricamente o deslocamento.' }
  ],
  minucias: [
    { titulo: 'Sincronia Gráfico ↔ Canal', desc: 'A posição horizontal de cada barco no canal inferior é recalculada em tempo real a partir da fórmula exata da área sob a curva até <code>tLim</code>.' },
    { titulo: 'Mudança de regime de A', desc: 'Em $t = 5\\,\\text{s}$, o rótulo sobre a curva azul troca de <code>MUV (arranque)</code> para <code>MRU (10 m/s cte)</code>.' }
  ],
  experimentos: [
    { titulo: 'O mito do cruzamento', desc: 'Reproduza até $t = 25\\,\\text{s}$: veja as partículas se encontrarem no gráfico enquanto, no canal abaixo, A ainda está muito à frente de H!' }
  ],
  errosComuns: [
    'Confundir o cruzamento das curvas em $v \\times t$ com encontro de posições na pista (encontro de posição ocorre no cruzamento em $s \\times t$!).',
    'Achar que quem atinge maior velocidade final sempre percorre a maior distância.'
  ],
  conexao: 'É a ponte intuitiva perfeita entre Cinemática Gráfica e o conceito de <strong>Integral Definida</strong> no Cálculo.'
};
