/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M6 (Lançamento Oblíquo)
   Bancadas: vetores, canhao, obstaculo
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M6:vetores'] = {
  resumo: 'Antes de prever alcance ou altura máxima, precisamos <strong>decompor</strong> o vetor velocidade inicial $\\vec{v}_0$ em duas projeções perpendiculares independentes: $v_{0x}$ (que governa o MRU horizontal) e $v_{0y}$ (que governa o MUV vertical).',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Decomposição ortogonal de v0">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="90" y1="122" x2="360" y2="122" stroke="#334155" stroke-width="1.8"/><polygon points="368,122 358,117 358,127" fill="#334155"/>' +
    '<line x1="90" y1="122" x2="90" y2="24" stroke="#334155" stroke-width="1.8"/><polygon points="90,18 85,27 95,27" fill="#334155"/>' +
    '<line x1="250" y1="122" x2="250" y2="42" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/>' +
    '<line x1="90" y1="42" x2="250" y2="42" stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="4,3"/>' +
    '<line x1="90" y1="122" x2="240" y2="122" stroke="#00526B" stroke-width="3.6"/><polygon points="250,122 238,116 238,128" fill="#00526B"/>' +
    '<line x1="90" y1="122" x2="90" y2="52" stroke="#B91C1C" stroke-width="3.6"/><polygon points="90,42 84,54 96,54" fill="#B91C1C"/>' +
    '<line x1="90" y1="122" x2="241" y2="46.5" stroke="#D97706" stroke-width="3.8"/><polygon points="250,42 236,42 242,53" fill="#D97706"/>' +
    '<text x="170" y="139" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">v₀ₓ = v₀ cos θ</text>' +
    '<text x="78" y="84" text-anchor="end" font-size="11" font-weight="800" fill="#B91C1C">v₀ᵧ = v₀ sin θ</text>' +
    '<text x="172" y="72" font-size="12" font-weight="800" fill="#B45309">v₀</text>' +
    '<rect x="405" y="28" width="208" height="98" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="509" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Triângulo Pitagórico 3-4-5</text>' +
    '<text x="509" y="78" text-anchor="middle" font-size="11" font-family="monospace" fill="#334155">θ ≈ 37°: cos = 0,80 | sin = 0,60</text>' +
    '<text x="509" y="98" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">√(v₀ₓ² + v₀ᵧ²) = v₀</text>' +
    '<text x="509" y="116" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#475569">tan θ = v₀ᵧ / v₀ₓ</text>' +
    '</svg>',
  svgLegenda: 'A soma vetorial das projeções ortogonais reconstrói exatamente o vetor original v₀.',
  teoria: [
    {
      titulo: 'Projeções e Identidade Pitagórica',
      eq: '$$v_{0x} = v_0\\cos\\theta \\qquad v_{0y} = v_0\\sin\\theta \\qquad v_0 = \\sqrt{v_{0x}^2 + v_{0y}^2}$$',
      html: 'Como $\\cos^2\\theta + \\sin^2\\theta = 1$, o módulo permanece sempre $v_0$. O ângulo é sempre medido em relação à <strong>horizontal</strong>; se fosse medido em relação à vertical, seno e cosseno trocariam de papel!'
    }
  ],
  parametros: [
    { nome: '$v_0$', faixa: '$10$ a $50\\,\\text{m/s}$', efeito: 'Escala igualmente o comprimento dos três vetores sem alterar o ângulo.' },
    { nome: '$\\theta$', faixa: '$0^\\circ$ a $90^\\circ$', efeito: 'Redistribui a velocidade entre os eixos $x$ e $y$ (em $45^\\circ$, $v_{0x} = v_{0y}$).' },
    { nome: 'Presets', faixa: '30°, 37° (3-4-5), 45°, 60°', efeito: 'Destaca ângulos notáveis e a simetria complementar.' }
  ],
  minucias: [
    { titulo: 'Extremos 0° e 90°', desc: 'Em $0^\\circ$, toda a velocidade é horizontal (lançamento horizontal); em $90^\\circ$, é vertical puro.' },
    { titulo: 'Triângulo 3-4-5 (37°)', desc: 'Muito usado em problemas de Física por fornecer valores exatos simples: com $v_0 = 25$, temos $v_{0x}=20$ e $v_{0y}=15$.' }
  ],
  experimentos: [
    { titulo: 'Complementares', desc: 'Compare $30^\\circ$ e $60^\\circ$ com o mesmo $v_0 = 20\\,\\text{m/s}$: note que os valores de $v_{0x}$ e $v_{0y}$ simplesmente se trocam!' }
  ],
  errosComuns: [
    'Trocar $\\sin$ e $\\cos$ quando o ângulo for dado em relação à vertical.',
    'Somar $v_{0x} + v_{0y}$ esperando obter $v_0$.'
  ],
  conexao: 'Fundamental também para decompor o peso em planos inclinados (<strong>M8</strong>) e forças em equilíbrio (<strong>M7</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M6:canhao'] = {
  resumo: 'O <strong>Alvo Balístico</strong> mostra a parábola completa do lançamento oblíquo com os vetores $\\vec{v}_x$, $\\vec{v}_y$ e resultante $\\vec{v}$ visíveis durante todo o voo — até o exato instante do <strong>ápice</strong>, onde apenas $\\vec{v}_y$ se anula e <strong>$\\vec{v}_x$ fica laranja</strong> indicando $\\vec{v} = \\vec{v}_x$!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Vetores na subida, no ápice e na descida">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="40" y1="128" x2="598" y2="128" stroke="#334155" stroke-width="2"/>' +
    '<path d="M60 128 Q320 -18 580 128" fill="none" stroke="#00526B" stroke-width="2.6" stroke-dasharray="5,3"/>' +
    '<circle cx="170" cy="76" r="5.5" fill="#D97706"/>' +
    '<line x1="170" y1="76" x2="210" y2="76" stroke="#00526B" stroke-width="2.6"/><polygon points="218,76 208,71 208,81" fill="#00526B"/>' +
    '<line x1="170" y1="76" x2="170" y2="44" stroke="#15803D" stroke-width="2.6"/><polygon points="170,37 165,47 175,47" fill="#15803D"/>' +
    '<text x="160" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="#15803D">Subida (vᵧ &gt; 0)</text>' +
    '<circle cx="320" cy="55" r="6.5" fill="#D97706" stroke="#FFFFFF" stroke-width="1.6"/>' +
    '<line x1="320" y1="55" x2="366" y2="55" stroke="#D97706" stroke-width="3.2"/><polygon points="376,55 364,49 364,61" fill="#D97706"/>' +
    '<text x="320" y="34" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Ápice: vᵧ = 0, v = vₓ (laranja!)</text>' +
    '<circle cx="470" cy="76" r="5.5" fill="#D97706"/>' +
    '<line x1="470" y1="76" x2="510" y2="76" stroke="#00526B" stroke-width="2.6"/><polygon points="518,76 508,71 508,81" fill="#00526B"/>' +
    '<line x1="470" y1="76" x2="470" y2="108" stroke="#B91C1C" stroke-width="2.6"/><polygon points="470,115 465,105 475,105" fill="#B91C1C"/>' +
    '<text x="485" y="100" text-anchor="middle" font-size="10" font-weight="800" fill="#B91C1C">Descida (vᵧ &lt; 0)</text>' +
    '</svg>',
  svgLegenda: 'A componente horizontal vₓ mantém exatamente o mesmo comprimento em toda a parábola.',
  teoria: [
    {
      titulo: 'Fórmulas Fundamentais (mesmo nível, sem ar)',
      eq: '$$A = \\frac{v_0^2\\sin(2\\theta)}{g} \\qquad H_{\\max} = \\frac{v_0^2\\sin^2\\theta}{2g} \\qquad t_{\\text{total}} = \\frac{2v_0\\sin\\theta}{g}$$',
      html: 'Como $\\sin(2\\theta)$ atinge valor máximo $1$ quando $2\\theta = 90^\\circ$, o <strong>alcance máximo</strong> ocorre em $\\theta = 45^\\circ$ — e nessa condição $A_{\\max} = 4\\,H_{\\max}$!'
    },
    {
      titulo: 'Simetria dos Ângulos Complementares',
      eq: '$$\\sin\\big(2(90^\\circ - \\theta)\\big) = \\sin(180^\\circ - 2\\theta) = \\sin(2\\theta)$$',
      html: 'Por isso $30^\\circ$ e $60^\\circ$ (ou $20^\\circ$ e $70^\\circ$) têm o <strong>mesmo alcance</strong>, porém o ângulo maior atinge mais altura e leva mais tempo no ar.'
    }
  ],
  parametros: [
    { nome: '$v_0$ e $\\theta$', faixa: '$10$–$40\\,\\text{m/s}$ • $10^\\circ$–$80^\\circ$', efeito: 'Define instantaneamente alcance $A$, altura $H_{\\max}$ e tempo total.' },
    { nome: 'Botão Ápice', faixa: 'Atalho instantâneo', efeito: 'Posiciona o projétil exatamente em $t_{\\text{ápice}} = v_{0y}/g$, com $v_y = 0$ e $\\vec{v}_x$ laranja.' },
    { nome: 'Slider de tempo $t$', faixa: '$0$ a $t_{\\text{total}}$', efeito: 'Permite avançar quadro a quadro próximo ao ponto máximo.' }
  ],
  minucias: [
    { titulo: 'Janela exata do ápice', desc: 'Durante o disparo, ao cruzar $t_{\\text{ápice}}$ a simulação faz uma pausa breve ($0{,}45\\,\\text{s}$) com $|v_y| \\le 0{,}25\\,\\text{m/s}$ para destacar o momento exato em que $v_y$ e $v$ somem e $v_x$ vira laranja.' },
    { titulo: 'Cores normais fora do ápice', desc: 'Antes e depois do ponto máximo, $v_x$ volta para azul (<code>#00526B</code>), $v_y$ fica verde na subida e vermelho na descida, e $v$ resultante fica laranja.' }
  ],
  experimentos: [
    { titulo: 'Mesmo alcance, tempos distintos', desc: 'Dispare com $v_0 = 20\\,\\text{m/s}$ em $30^\\circ$ e em $60^\\circ$: ambos caem em $34{,}6\\,\\text{m}$, mas compare $H_{\\max}$ e $t_{\\text{total}}$!' },
    { titulo: 'Inspeção quadro a quadro', desc: 'Clique em <code>Ápice</code> e mova o slider <code>t</code> um centésimo para a esquerda e para a direita observando o surgimento instantâneo de $v_y$ e $v$.' }
  ],
  errosComuns: [
    'Dizer que a velocidade no ponto mais alto é zero (ela vale $v_{0x} = v_0\\cos\\theta \\ne 0$!).',
    'Achar que o ângulo de $45^\\circ$ ainda é máximo quando há desnível ($y_0 \\ne y_f$) ou arrasto intenso.'
  ],
  conexao: 'Aplicado em balística, esportes e na escolha de trajetórias sobre obstáculos (<strong>M6 2.3</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M6:obstaculo'] = {
  resumo: 'Na <strong>Situação-Problema 1 (Mineração)</strong>, tanto $30^\\circ$ quanto $60^\\circ$ acertam a bacia em $34{,}6\\,\\text{m}$ — porém existe uma <strong>viga metálica de $6\\,\\text{m}$</strong> em $x = 15\\,\\text{m}$! Este simulador industrial anima o disparo real, detecta colisão com faíscas, mede a folga vertical por paquímetro e desenha em tracejado o <strong>ângulo complementar ($90^\\circ - \\theta$)</strong>.',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Trajetórias complementares sobre uma viga">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="48" y1="128" x2="594" y2="128" stroke="#334155" stroke-width="2"/>' +
    '<rect x="260" y="84" width="18" height="44" fill="#475569"/><rect x="256" y="84" width="26" height="5" fill="#1E293B"/>' +
    '<rect x="488" y="118" width="60" height="10" fill="rgba(21,128,61,0.22)" stroke="#15803D" stroke-width="1.8"/>' +
    '<path d="M62 128 Q290 -30 518 128" fill="none" stroke="#15803D" stroke-width="2.8"/>' +
    '<path d="M62 128 Q290 60 518 128" fill="none" stroke="#DC2626" stroke-width="2.2" stroke-dasharray="5,3"/>' +
    '<circle cx="269" cy="96" r="5" fill="#DC2626"/><circle cx="269" cy="49" r="5" fill="#15803D"/>' +
    '<line x1="292" y1="49" x2="292" y2="84" stroke="#15803D" stroke-width="2"/><text x="300" y="70" font-size="10.5" font-weight="800" fill="#15803D">Folga +8,7 m</text>' +
    '<text x="190" y="106" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">30°: colide!</text>' +
    '<text x="392" y="34" font-size="10" font-weight="800" fill="#15803D">60°: passa livre!</text>' +
    '</svg>',
  svgLegenda: 'A equação cartesiana y(x) permite testar qualquer obstáculo no caminho sem precisar calcular o tempo.',
  teoria: [
    {
      titulo: 'Equação Cartesiana da Trajetória',
      eq: '$$y(x) = x\\tan\\theta - \\frac{g\\,x^2}{2v_0^2\\cos^2\\theta}$$',
      html: 'Obtida substituindo $t = x/(v_0\\cos\\theta)$ em $y(t)$. Para $v_0 = 20\\,\\text{m/s}$, $g = 10\\,\\text{m/s}^2$ e $x = 15\\,\\text{m}$: em $30^\\circ$ temos $y \\approx 4{,}9\\,\\text{m} < 6\\,\\text{m}$ (colide!); em $60^\\circ$ temos $y \\approx 14{,}7\\,\\text{m} > 6\\,\\text{m}$ (folga de $+8{,}7\\,\\text{m}$!).'
    },
    {
      titulo: 'Critério de Segurança e Acerto da Bacia',
      eq: '$$y(x_{\\text{viga}}) \\ge h_{\\text{viga}} \\qquad \\text{e} \\qquad 32{,}0\\,\\text{m} \\le A \\le 37{,}2\\,\\text{m}$$',
      html: 'A engenharia exige cumprir as duas restrições ao mesmo tempo: ultrapassar a estrutura intermediária <em>e</em> despejar dentro da área de coleta.'
    }
  ],
  parametros: [
    { nome: '$v_0$ e $\\theta$', faixa: '$12$–$30\\,\\text{m/s}$ • $15^\\circ$–$78^\\circ$', efeito: 'Altera o lançamento, rotaciona a calha/canhão e recalcula $y(x)$ e $A$.' },
    { nome: 'Viga $x$ e $h$', faixa: '$x$: $6$–$28\\,\\text{m}$ • $h$: $2$–$14\\,\\text{m}$', efeito: 'Desloca e redimensiona a viga industrial I-beam.' },
    { nome: 'Botão Complementar', faixa: 'Liga/desliga', efeito: 'Exibe a parábola tracejada de $90^\\circ - \\theta$ para comparação direta.' }
  ],
  minucias: [
    { titulo: 'Colisão física real com faíscas', desc: 'Quando $y(x_{\\text{viga}}) < h_{\\text{viga}}$, a animação interrompe o projétil exatamente na viga, destaca o aço em vermelho e mantém o resto da parábola tracejada como referência.' },
    { titulo: 'Paquímetro de folga/déficit', desc: 'A haste vertical ao lado da viga mostra exatamente a diferença $y(x_{\\text{viga}}) - h_{\\text{viga}}$ em metros.' }
  ],
  experimentos: [
    { titulo: 'Limite exato da viga', desc: 'No modo <code>30°</code>, abaixe devagar a altura da viga de $6\\,\\text{m}$ até encontrar o ponto exato de passagem livre ($h \\le 4{,}9\\,\\text{m}$).' },
    { titulo: 'Dupla solução em 45°', desc: 'Teste <code>45°</code> com <code>v₀ = 20 m/s</code>: passa acima da viga de $6\\,\\text{m}$, mas ultrapassa a bacia ($A = 40\\,\\text{m}$)! Reduza <code>v₀</code> para $19\\,\\text{m/s}$ para acertar o alvo.' }
  ],
  errosComuns: [
    'Esquecer o quadrado em $\\cos^2\\theta$ no denominador da equação da parábola.',
    'Aprovar um ângulo só pelo alcance final sem checar obstáculos intermediários.'
  ],
  conexao: 'Aplicado em sistemas de transporte de minério, jatos de combate a incêndio e irrigação agrícola.'
};
