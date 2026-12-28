/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M8 (Atrito)
   Bancadas: atrito, rampa, acoplado
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M8:atrito'] = {
  resumo: 'O atrito possui <strong>dois regimes completamente distintos</strong>: enquanto o bloco está em repouso, o atrito estático é <em>variável</em> e se iguala à força aplicada ($F_{at} = F$) até atingir o pico $\\mu_e N$. Após romper a iminência, o atrito cai para o patamar cinético constante $\\mu_c N$!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Curva característica Fat por F">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="74" y="26" width="210" height="94" fill="rgba(21,128,61,0.08)"/>' +
    '<rect x="284" y="26" width="290" height="94" fill="rgba(185,28,28,0.06)"/>' +
    '<line x1="74" y1="120" x2="574" y2="120" stroke="#334155" stroke-width="2"/><polygon points="582,120 572,115 572,125" fill="#334155"/>' +
    '<line x1="74" y1="120" x2="74" y2="24" stroke="#334155" stroke-width="2"/><polygon points="74,18 69,27 79,27" fill="#334155"/>' +
    '<polyline points="74,120 284,42 284,74 560,74" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
    '<circle cx="284" cy="42" r="5.5" fill="#D97706"/>' +
    '<text x="178" y="42" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">ESTÁTICO (Fat = F)</text>' +
    '<text x="284" y="34" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">Pico μₑN</text>' +
    '<text x="430" y="66" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">CINÉTICO (Fat = μcN cte)</text>' +
    '</svg>',
  svgLegenda: 'A queda brusca após o pico explica por que é mais difícil começar a empurrar um móvel pesado do que mantê-lo deslizando!',
  teoria: [
    {
      titulo: 'Regimes Estático e Cinético',
      eq: '$$0 \\le F_{at,e} \\le \\mu_e N \\qquad F_{at,c} = \\mu_c N \\qquad (\\mu_e > \\mu_c)$$',
      html: 'Se $F < \\mu_e N$: bloco parado, $a = 0$ e $F_{at} = F$. Se $F = \\mu_e N$: iminência de movimento. Se $F > \\mu_e N$: bloco deslizando com $a = (F - \\mu_c N)/m$.'
    }
  ],
  parametros: [
    { nome: '$m$ e $F$', faixa: 'Massa e força aplicada', efeito: 'Altera a normal $N = mg$ e varre o ponto laranja ao longo da curva $F_{at} \\times F$.' },
    { nome: '$\\mu_e$ e $\\mu_c$', faixa: 'Coeficientes de atrito', efeito: 'Modifica a altura do pico, o patamar cinético e a <strong>rugosidade visual</strong> desenhada no piso.' }
  ],
  minucias: [
    { titulo: 'Restrição física $\\mu_c \\le \\mu_e$', desc: 'O simulador impõe <code>uc = Math.min(ue, ...)</code> automaticamente para garantir consistência física.' },
    { titulo: 'Rugosidade didática', desc: 'A profundidade dos dentes desenhados na superfície escala diretamente com $\\mu_e$.' }
  ],
  experimentos: [
    { titulo: 'Salto do pico ao patamar', desc: 'Clique sucessivamente nos presets <code>Repouso</code> (20 N), <code>Iminência</code> (50 N) e <code>Deslizando</code> (60 N) e veja $F_{at}$ cair de $50\\,\\text{N}$ para $30\\,\\text{N}$!' }
  ],
  errosComuns: [
    'Usar $F_{at} = \\mu_e N$ mesmo quando $F < \\mu_e N$ (se fosse verdade, o atrito empurraria o bloco para trás sozinho!).',
    'Usar $\\mu_e$ em vez de $\\mu_c$ para calcular a aceleração quando o corpo já está escorregando.'
  ],
  conexao: 'Aplicado em pneus/freios ABS (o atrito estático de rolamento é maior que o cinético de derrapagem!), esteiras e encostas.'
};

window.CFIS_LAB_SAIBAMAIS['M8:rampa'] = {
  resumo: 'No <strong>plano inclinado</strong>, inclinamos os eixos para alinhar $x$ com a rampa e $y$ com a Normal. A condição crítica de iminência revela um resultado notável: $\\mu_e = \\tan\\theta_{\\lim}$ — <strong>independente tanto da massa quanto da gravidade!</strong>',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Decomposição de forças e ângulo limite na rampa">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<polygon points="80,130 340,130 340,34" fill="#E2E8F0" stroke="#334155" stroke-width="2.2"/>' +
    '<line x1="80" y1="130" x2="290" y2="88" stroke="#D97706" stroke-width="2.2" stroke-dasharray="5,3"/>' +
    '<text x="296" y="88" font-size="10.5" font-weight="800" fill="#B45309">θ<tspan dy="2.4" font-size="74%">lim</tspan><tspan dy="-2.4"> = arctan(μₑ)</tspan></text>' +
    '<g transform="translate(222,78) rotate(-20)"><rect x="-24" y="-26" width="48" height="26" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
    '<line x1="0" y1="-26" x2="0" y2="-56" stroke="#0284C7" stroke-width="2.6"/><polygon points="0,-63 -5,-53 5,-53" fill="#0284C7"/>' +
    '<line x1="-24" y1="-13" x2="-54" y2="-13" stroke="#00526B" stroke-width="2.6"/><polygon points="-61,-13 -51,-18 -51,-8" fill="#00526B"/>' +
    '<line x1="24" y1="-6" x2="50" y2="-6" stroke="#B91C1C" stroke-width="2.4"/><polygon points="57,-6 47,-11 47,-1" fill="#B91C1C"/></g>' +
    '<rect x="424" y="26" width="190" height="104" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="519" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Componentes na Rampa</text>' +
    '<text x="519" y="72" text-anchor="middle" font-size="11" font-family="monospace" fill="#00526B">Pₓ = m·g·sin θ</text>' +
    '<text x="519" y="92" text-anchor="middle" font-size="11" font-family="monospace" fill="#0284C7">N = Pᵧ = m·g·cos θ</text>' +
    '<text x="519" y="114" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">a = g(sinθ − μc·cosθ)</text>' +
    '</svg>',
  svgLegenda: 'A linha tracejada laranja marca exatamente o ângulo limite acima do qual o bloco parte sozinho do repouso.',
  teoria: [
    {
      titulo: 'Ângulo Limite e Cancelamento de m e g',
      eq: '$$mg\\sin\\theta_{\\lim} = \\mu_e\\,mg\\cos\\theta_{\\lim} \\implies \\tan\\theta_{\\lim} = \\mu_e$$',
      html: 'Se $\\theta > \\theta_{\\lim}$, o bloco acelera descendo com $a = g(\\sin\\theta - \\mu_c\\cos\\theta)$. Na base de comprimento $L$, a velocidade atinge $v_{\\text{base}} = \\sqrt{2aL}$.'
    }
  ],
  parametros: [
    { nome: '$\\theta$', faixa: 'Inclinação da rampa', efeito: 'Altera o triângulo da rampa, $P_x$, $N$ e compara em tempo real com $\\theta_{\\lim}$.' },
    { nome: '$\\mu_e, \\mu_c$', faixa: 'Atritos da superfície', efeito: 'Gira a linha tracejada do ângulo limite e reduz a aceleração de descida.' }
  ],
  minucias: [
    { titulo: 'Transferidor graduado', desc: 'Marcações a cada $10^\\circ$ permitem ler visualmente a proximidade entre $\\theta$ e $\\theta_{\\lim}$.' },
    { titulo: 'Limite SP1 (8 m/s)', desc: 'A bancada sinaliza em vermelho sempre que $v_{\\text{base}} > 8\\,\\text{m/s}$ em $L = 12\\,\\text{m}$.' }
  ],
  experimentos: [
    { titulo: 'Teste da SP1 e NBR 9050', desc: 'Compare <code>SP1 (37°)</code> ($v_{\\text{base}} \\approx 9{,}3\\,\\text{m/s}$, excede!) com <code>NBR 9050 (5°)</code> (bloco permanece seguro em repouso).' }
  ],
  errosComuns: [
    'Usar $N = mg$ no plano inclinado (na rampa inclinada, $N = mg\\cos\\theta < mg$!).',
    'Trocar $\\sin\\theta$ por $\\cos\\theta$ em $P_x$ e $P_y$.'
  ],
  conexao: 'Diretamente ligado ao roteiro prático de encostas (M8) e à acessibilidade urbana (ABNT NBR 9050).'
};

window.CFIS_LAB_SAIBAMAIS['M8:acoplado'] = {
  resumo: 'No sistema <strong>Bloco na Rampa + Polia + Massa Pendente</strong>, o sentido do movimento é decidido pela disputa direta entre $P_2 = m_2 g$ e $P_{1x} = m_1 g\\sin\\theta$. A bancada agora conta com <strong>espaço livre realista entre $m_2$ e a parede da rampa</strong>, polia giratória em suporte estendido e botão para <strong>ativar/desativar os vetores de força</strong>!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Bloco m1 na rampa conectado por polia estendida a m2">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<polygon points="70,132 340,132 340,42" fill="#E2E8F0" stroke="#334155" stroke-width="2.2"/>' +
    '<line x1="340" y1="42" x2="366" y2="30" stroke="#334155" stroke-width="5"/>' +
    '<circle cx="368" cy="28" r="13" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.4"/>' +
    '<line x1="210" y1="85" x2="362" y2="16" stroke="#1E293B" stroke-width="2.4"/>' +
    '<line x1="381" y1="28" x2="381" y2="76" stroke="#1E293B" stroke-width="2.4"/>' +
    '<g transform="translate(205,87) rotate(-18)"><rect x="-22" y="-24" width="44" height="24" rx="4" fill="#E0F2FE" stroke="#00526B" stroke-width="2"/><text x="0" y="-8" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">m₁</text></g>' +
    '<rect x="361" y="76" width="40" height="34" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="381" y="97" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">m₂</text>' +
    '<line x1="340" y1="118" x2="361" y2="118" stroke="#64748B" stroke-width="1.5" stroke-dasharray="2,2"/><text x="350" y="130" text-anchor="middle" font-size="9" fill="#475569">folga</text>' +
    '<text x="512" y="64" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Quem vence?</text>' +
    '<text x="512" y="88" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B45309">P₂ &gt; P₁ₓ + Fat → m₂ desce</text>' +
    '<text x="512" y="108" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#00526B">P₁ₓ &gt; P₂ + Fat → m₁ desce</text>' +
    '</svg>',
  svgLegenda: 'A polia afastada por suporte metálico impede contato espúrio entre m₂ e a parede vertical do plano inclinado.',
  teoria: [
    {
      titulo: 'Equação Geral com Atrito',
      eq: '$$a = \\frac{P_2 - P_{1x} - F_{at,\\text{eff}}}{m_1 + m_2} \\quad (P_2 > P_{1x} + \\mu N) \\qquad T = P_2 - m_2 a$$',
      html: 'Primeiro compare $|P_2 - P_{1x}|$ com $F_{at,\\max} = \\mu m_1 g\\cos\\theta$. Se a diferença não superar o atrito máximo, o sistema fica <strong>em equilíbrio</strong> ($a = 0$) e o atrito se ajusta exatamente a $|P_2 - P_{1x}|$!'
    }
  ],
  parametros: [
    { nome: '$m_1, m_2$', faixa: '$1$ a $50\\,\\text{kg}$', efeito: 'Altera $P_{1x}$ e $P_2$, podendo inverter o sentido do movimento.' },
    { nome: '$\\theta$ e $\\mu_c$', faixa: '$15^\\circ$–$60^\\circ$ • $0$–$0{,}50$', efeito: 'Altera a inclinação da rampa, a folga da polia, a rugosidade e o atrito.' },
    { nome: 'Ocultar / Mostrar forças', faixa: 'Toggle no topo', efeito: 'Ativa ou desativa todos os vetores sobre os corpos ($N$, $P_1$, $P_{1x}$, $T$, $F_{at}$ e $P_2$).' }
  ],
  minucias: [
    { titulo: 'Sentido automático de $F_{at}$', desc: 'O vetor vermelho $F_{at}$ inverte automaticamente seu sentido sempre que o sistema troca de direção (opõe-se sempre ao movimento/tendência de escorregamento).' },
    { titulo: 'Equilíbrio em rampa lisa', desc: 'Em $30^\\circ$ ($\\sin 30^\\circ = 0{,}5$) sem atrito, qualquer par com $m_1 = 2m_2$ fica em equilíbrio perfeito ($P_{1x} = P_2$).' }
  ],
  experimentos: [
    { titulo: 'Inspeção limpa vs. DCL', desc: 'Use <code>Ocultar forças</code> para prever mentalmente para onde cada vetor aponta e clique em <code>Mostrar forças</code> para conferir!' },
    { titulo: 'Equilíbrio perfeito', desc: 'Teste $m_1 = 4\\,\\text{kg}$, $m_2 = 2\\,\\text{kg}$, $\\theta = 30^\\circ$ e $\\mu_c = 0$: confirme $a = 0$ e $T = 20\\,\\text{N}$.' }
  ],
  errosComuns: [
    'Fixar o sentido de $F_{at}$ antes de comparar $P_{1x}$ com $P_2$.',
    'Esquecer que $P_2$ não sofre decomposição (está puramente na vertical!).'
  ],
  conexao: 'Modelo clássico de teleféricos, guindastes em rampa e sistemas de contrapeso com atrito.'
};
