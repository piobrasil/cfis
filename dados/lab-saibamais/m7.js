/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M7 (Leis de Newton)
   Bancadas: blocos, atwood, hooke
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M7:blocos'] = {
  resumo: 'No problema clássico de <strong>dois blocos unidos por um fio ideal</strong> sobre superfície lisa, o segredo é trabalhar em duas etapas: primeiro olhe o sistema inteiro para achar a aceleração comum $a$; depois isole <em>apenas o bloco puxado pelo fio</em> para encontrar a tração $T$!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Dois blocos ligados por fio com tração interna">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="40" y1="108" x2="596" y2="108" stroke="#334155" stroke-width="2.5"/>' +
    '<rect x="110" y="60" width="90" height="48" rx="6" fill="#E0F2FE" stroke="#00526B" stroke-width="2.5"/><text x="155" y="89" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">A (mₐ)</text>' +
    '<line x1="200" y1="84" x2="310" y2="84" stroke="#1E293B" stroke-width="3.2"/>' +
    '<rect x="310" y="50" width="110" height="58" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/><text x="365" y="84" text-anchor="middle" font-size="13" font-weight="800" fill="#B45309">B (m<tspan dy="2.4" font-size="74%">b</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<line x1="200" y1="68" x2="246" y2="68" stroke="#15803D" stroke-width="3.2"/><polygon points="256,68 244,62 244,74" fill="#15803D"/><text x="228" y="60" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">T</text>' +
    '<line x1="310" y1="68" x2="268" y2="68" stroke="#15803D" stroke-width="3.2"/><polygon points="258,68 270,62 270,74" fill="#15803D"/>' +
    '<line x1="420" y1="79" x2="508" y2="79" stroke="#B91C1C" stroke-width="3.8"/><polygon points="520,79 506,72 506,86" fill="#B91C1C"/><text x="470" y="69" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">F</text>' +
    '<text x="320" y="131" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Puxando B: o fio arrasta apenas A → T = mₐ·F/(mₐ+m<tspan dy="2.4" font-size="74%">b</tspan><tspan dy="-2.4">).  Invertendo para A: T = m</tspan><tspan dy="2.4" font-size="74%">b</tspan><tspan dy="-2.4">·F/(mₐ+m</tspan><tspan dy="2.4" font-size="74%">b</tspan><tspan dy="-2.4">)!</tspan></text>' +
    '</svg>',
  svgLegenda: 'A tração interna se cancela na soma do sistema, mas nunca é igual a F — é sempre a fração de massa que vai “atrás”.',
  teoria: [
    {
      titulo: 'Método do Sistema + Isolamento',
      eq: '$$a = \\frac{F}{m_A + m_B} \\qquad T_{\\text{(puxa B)}} = m_A a = \\frac{m_A}{m_A+m_B}F \\qquad T_{\\text{(puxa A)}} = \\frac{m_B}{m_A+m_B}F$$',
      html: 'Fio ideal significa <strong>inextensível</strong> (mesma aceleração $a$ nos dois blocos) e <strong>de massa desprezível</strong> (mesma intensidade de tração $T$ nas duas pontas).'
    }
  ],
  parametros: [
    { nome: '$m_A, m_B$', faixa: '$1$ a $30\\,\\text{kg}$', efeito: 'Redimensiona os blocos e redistribui a fração de força transmitida pelo fio.' },
    { nome: '$F$', faixa: '$10$ a $150\\,\\text{N}$', efeito: 'Altera proporcionalmente tanto $a$ quanto $T$.' },
    { nome: 'Botão ⇄ Puxar lado B/A', faixa: 'Alternância direta', efeito: 'Inverte qual bloco recebe $F$ e mostra na hora a tração $T$ mudar no DCL!' }
  ],
  minucias: [
    { titulo: 'Mini DCL ao vivo à direita', desc: 'Os diagramas isolados de $A$ e $B$ exibem $N$, $P$, $T$ e $F$ com pontas triangulares nítidas e equações atualizadas quadro a quadro.' },
    { titulo: 'Ação e reação ≠ equilíbrio', desc: 'As duas setas verdes $T$ têm o mesmo módulo, mas atuam em corpos <em>diferentes</em>.' }
  ],
  experimentos: [
    { titulo: 'Inversão surpreendente', desc: 'Com $m_A = 10\\,\\text{kg}$, $m_B = 20\\,\\text{kg}$ e $F = 60\\,\\text{N}$, alterne <code>Puxar lado B</code> ($T = 20\\,\\text{N}$) e <code>Puxar lado A</code> ($T = 40\\,\\text{N}$): $a = 2{,}0\\,\\text{m/s}^2$ não muda, mas $T$ dobra!' }
  ],
  errosComuns: [
    'Escrever $T = F$ (esquece que parte de $F$ precisa acelerar o bloco da frente!).',
    'Achar que a tração no fio é a mesma independentemente de qual bloco é puxado.'
  ],
  conexao: 'Aplicado em vagões ferroviários, reboques e dimensionamento de cabos de içamento.'
};

window.CFIS_LAB_SAIBAMAIS['M7:atwood'] = {
  resumo: 'Esta bancada reúne dois pilares da Dinâmica com sliders próprios e ilustrações completas: o <strong>Elevador de Obra (SP1)</strong> — com cabine em corte, passageiro sobre balança digital, gauge semicircular de fadiga do cabo e barra de peso aparente — e a <strong>Máquina de Atwood</strong> com polia giratória e vetores proporcionais $P_1, T, P_2, a$.',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Elevador e Máquina de Atwood">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<g transform="translate(40,16)"><rect x="46" y="26" width="76" height="72" rx="6" fill="#F0F9FF" stroke="#00526B" stroke-width="2.4"/><line x1="84" y1="26" x2="84" y2="6" stroke="#15803D" stroke-width="3"/><polygon points="84,0 79,9 89,9" fill="#15803D"/><line x1="98" y1="74" x2="98" y2="112" stroke="#B91C1C" stroke-width="3"/><polygon points="98,119 93,109 103,109" fill="#B91C1C"/><text x="84" y="66" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">T = m(g+a)</text><text x="84" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Elevador (SP1)</text></g>' +
    '<line x1="305" y1="22" x2="305" y2="132" stroke="#CBD5E1" stroke-dasharray="4,3"/>' +
    '<g transform="translate(350,14)"><circle cx="110" cy="24" r="18" fill="#E2E8F0" stroke="#1E293B" stroke-width="2.5"/><line x1="92" y1="24" x2="92" y2="70" stroke="#1E293B" stroke-width="2.4"/><line x1="128" y1="24" x2="128" y2="70" stroke="#1E293B" stroke-width="2.4"/><rect x="74" y="70" width="36" height="32" rx="4" fill="#E0F2FE" stroke="#00526B" stroke-width="2"/><text x="92" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">m₁</text><rect x="110" y="70" width="36" height="32" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="128" y="90" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">m₂</text><text x="110" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Atwood: a = (m₁−m₂)g/(m₁+m₂)</text></g>' +
    '</svg>',
  svgLegenda: 'Acelerar para cima (ou frear na descida!) eleva a tração; na queda livre (a = −g) a balança zera!',
  teoria: [
    {
      titulo: 'Elevador e Peso Aparente',
      eq: '$$T - mg = m\\,a \\implies T = N = m(g + a)$$',
      html: 'Com eixo $+y$ para cima: se $a > 0$ (subindo acelerado ou <em>descendo freado</em>), $N > P$ (mais pesado!). Se $a < 0$ (descendo acelerado ou <em>subindo freado</em>), $N < P$. Se $a = -g$, ocorre <strong>imponderabilidade aparente</strong> ($N = 0$).'
    },
    {
      titulo: 'Máquina de Atwood (Polia Ideal)',
      eq: '$$a = \\frac{m_1 - m_2}{m_1 + m_2}\\,g \\qquad T = \\frac{2m_1 m_2}{m_1 + m_2}\\,g$$',
      html: 'Quando $m_1 > m_2$, temos necessariamente $P_1 > T > P_2$: a tração fica sempre <em>entre</em> os dois pesos!'
    }
  ],
  parametros: [
    { nome: 'Elevador: $m, a$, Limite', faixa: '$100$–$800\\,\\text{kg}$ • $-10$ a $+10\\,\\text{m/s}^2$', efeito: 'Permite testar sobrecarga do cabo e queda livre total ($N = 0$).' },
    { nome: 'Atwood: $m_1, m_2, g$', faixa: '$2$–$50\\,\\text{kg}$ • $g: 1{,}6$–$12$', efeito: 'Escala os blocos, os vetores proporcionais e gira a polia conforme a cinemática real.' }
  ],
  minucias: [
    { titulo: 'Gauge semicircular de fadiga', desc: 'A zona verde/âmbar/vermelha se adapta automaticamente ao slider <code>Limite</code>. Quando $T > \\text{Limite}$, o cabo fica vermelho e a cabine vibra levemente.' },
    { titulo: 'Barras comparativas na Atwood', desc: 'O gráfico de barras ao lado da simulação comprova visualmente a desigualdade $P_1 > T > P_2$ (ou $P_2 > T > P_1$).' }
  ],
  experimentos: [
    { titulo: 'Imponderabilidade', desc: 'No modo Elevador, clique no preset <code>Queda Livre</code>: veja <code>N/P = 0,00×</code> e a balança digital marcando <code>0 N</code>!' },
    { titulo: 'Atwood em equilíbrio', desc: 'No modo Atwood, ajuste $m_1 = m_2 = 20\\,\\text{kg}$ e confirme $a = 0$ e $T = P_1 = P_2 = 200\\,\\text{N}$.' }
  ],
  errosComuns: [
    'Confundir sentido da <em>velocidade</em> com sentido da <em>aceleração</em>: um elevador descendo freado tem $a$ para cima ($T > P$)!',
    'Na Atwood, usar $T = m_1 g$ quando o sistema está acelerando.'
  ],
  conexao: 'Diretamente ligado ao dimensionamento de cabos de elevadores, guindastes e sistemas de contrapeso.'
};

window.CFIS_LAB_SAIBAMAIS['M7:hooke'] = {
  resumo: 'A <strong>Lei de Hooke</strong> ($F_{el} = k\\,\\Delta x$) descreve a resposta linear de molas e materiais elásticos. Além da régua e do ponto sobre a reta $F \\times \\Delta x$, o gráfico destaca a <strong>área triangular sombreada</strong> igual à energia potencial elástica $E_{el} = \\tfrac{1}{2}k\\Delta x^2$!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Lei de Hooke e área de energia potencial elástica">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="80" y1="118" x2="360" y2="118" stroke="#334155" stroke-width="2"/><polygon points="368,118 358,113 358,123" fill="#334155"/>' +
    '<line x1="80" y1="118" x2="80" y2="24" stroke="#334155" stroke-width="2"/><polygon points="80,18 75,27 85,27" fill="#334155"/>' +
    '<polygon points="80,118 290,118 290,42" fill="rgba(21,128,61,0.18)"/>' +
    '<line x1="80" y1="118" x2="330" y2="28" stroke="#00526B" stroke-width="3"/>' +
    '<circle cx="290" cy="42" r="6" fill="#D97706"/>' +
    '<text x="230" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Área = ½kΔx² = Eₑₗ</text>' +
    '<text x="410" y="60" font-size="12" font-weight="800" fill="#00526B">Inclinação = k (N/m)</text>' +
    '<text x="410" y="84" font-size="11" font-family="monospace" fill="#334155">Equilíbrio: k·Δx = m·g</text>' +
    '<text x="410" y="106" font-size="11" font-family="monospace" fill="#B45309">Oscilação: ω = √(k / m)</text>' +
    '</svg>',
  svgLegenda: 'Molas mais rígidas têm inclinação k maior e deformam menos para o mesmo peso.',
  teoria: [
    {
      titulo: 'Força Restauradora e Equilíbrio Estático',
      eq: '$$F_{el} = -k\\,\\Delta x \\qquad \\text{No equilíbrio: } k\\,\\Delta x = m\\,g \\implies \\Delta x = \\frac{mg}{k}$$',
      html: 'O sinal negativo indica que a força elástica sempre aponta <strong>contra</strong> a deformação (buscando restaurar o comprimento natural $L_0$).'
    },
    {
      titulo: 'Energia Potencial Elástica (Área)',
      eq: '$$E_{el} = \\frac{1}{2}F\\,\\Delta x = \\frac{1}{2}k\\,(\\Delta x)^2$$',
      html: 'Por ser um triângulo de base $\\Delta x$ e altura $k\\Delta x$, a área sob a reta $F \\times \\Delta x$ dá exatamente o trabalho armazenado na mola.'
    }
  ],
  parametros: [
    { nome: '$k$', faixa: '$25$ a $300\\,\\text{N/m}$', efeito: 'Altera a inclinação da reta e a rigidez/frequência de oscilação.' },
    { nome: '$m$ e $g$', faixa: '$0{,}5$–$10\\,\\text{kg}$ • $1{,}6$–$12\\,\\text{m/s}^2$', efeito: 'Define o peso $P = mg$ e move o ponto $(\\Delta x, F)$ sobre a reta.' },
    { nome: 'Soltar c/ Oscilação', faixa: 'MHS amortecido', efeito: 'Aciona uma oscilação amortecida cuja frequência segue $\\omega = \\sqrt{k/m}$.' }
  ],
  minucias: [
    { titulo: 'Limite elástico', desc: 'A simulação assume regime linear ideal; molas reais sofrem deformação plástica permanente quando esticadas além do limite elástico.' }
  ],
  experimentos: [
    { titulo: 'Mola na Lua', desc: 'Reduza $g$ para $1{,}6\\,\\text{m/s}^2$ mantendo $k$ e $m$ fixos e veja $\\Delta x$ cair mais de $6\\times$!' }
  ],
  errosComuns: [
    'Usar o comprimento total $L$ em vez da elongação $\\Delta x = L - L_0$.',
    'Esquecer de converter $\\Delta x$ de $\\text{cm}$ para $\\text{m}$ antes de calcular $k$ em $\\text{N/m}$.'
  ],
  conexao: 'Diretamente ligado ao roteiro prático da bancada de M7 (Preset Lei de Hooke no Laboratório de Dados).'
};
