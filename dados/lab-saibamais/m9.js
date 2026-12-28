/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M9 (MCU)
   Bancadas: disco, polias, pneu
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M9:disco'] = {
  resumo: 'No <strong>Disco Girante</strong>, todos os pontos compartilham exatamente o mesmo período $T$, frequência $f$ e velocidade angular $\\omega = 2\\pi f$. A velocidade linear $v = \\omega R$ e a aceleração centrípeta $a_{cp} = \\omega^2 R$ crescem <strong>linearmente com o raio</strong>. O slider vai de <strong>$0$ a $10\\,\\text{Hz}$ com rotação real na tela!</strong>',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Disco girante com vetores v e acp">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<circle cx="150" cy="78" r="56" fill="#E0F2FE" stroke="#00526B" stroke-width="2.4"/>' +
    '<circle cx="150" cy="78" r="28" fill="rgba(217,119,6,0.12)" stroke="#D97706" stroke-width="1.8" stroke-dasharray="4,3"/>' +
    '<line x1="150" y1="78" x2="206" y2="78" stroke="#334155" stroke-width="1.8"/>' +
    '<circle cx="178" cy="78" r="5" fill="#D97706"/><line x1="178" y1="78" x2="178" y2="56" stroke="#D97706" stroke-width="2.6"/><polygon points="178,49 173,59 183,59" fill="#D97706"/>' +
    '<circle cx="206" cy="78" r="5" fill="#00526B"/><line x1="206" y1="78" x2="206" y2="36" stroke="#15803D" stroke-width="2.8"/><polygon points="206,29 201,39 211,39" fill="#15803D"/>' +
    '<line x1="206" y1="78" x2="178" y2="78" stroke="#B91C1C" stroke-width="2.8"/><polygon points="170,78 180,73 180,83" fill="#B91C1C"/>' +
    '<text x="215" y="42" font-size="10.5" font-weight="800" fill="#15803D">v<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> = 2v</tspan><tspan dy="2.4" font-size="74%">A</tspan></text>' +
    '<text x="190" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B91C1C">a<tspan dy="2.4" font-size="74%">cp</tspan></text>' +
    '<rect x="300" y="26" width="310" height="104" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="455" y="50" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Escala Real (0 a 10 Hz • 0 a 600 rpm)</text>' +
    '<text x="455" y="74" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#334155">1 Hz = 1 volta/s = 60 rpm (T = 1,00 s)</text>' +
    '<text x="455" y="95" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B45309">10 Hz = 10 voltas/s = 600 rpm (T = 0,10 s)</text>' +
    '<text x="455" y="116" text-anchor="middle" font-size="10" fill="#475569">Em telas de 60 fps, 10 Hz equivale a 60°/quadro!</text>' +
    '</svg>',
  svgLegenda: 'A rotação usa exatamente θ += 2πf·Δt em tempo real — sem fator de desaceleração artificial.',
  teoria: [
    {
      titulo: 'Cinemática Angular e Linear do MCU',
      eq: '$$\\omega = 2\\pi f = \\frac{2\\pi}{T} \\qquad v = \\omega R \\qquad a_{cp} = \\frac{v^2}{R} = \\omega^2 R$$',
      html: 'Para $f = 0\\,\\text{Hz}$, o período tende ao infinito ($T = \\infty\\,\\text{s}$) e o disco permanece em repouso. Em $\\text{rpm}$: $f(\\text{Hz}) = f(\\text{rpm})/60$.'
    },
    {
      titulo: 'Aceleração Centrípeta e Frequência',
      eq: '$$a_{cp} = 4\\pi^2 f^2 R$$',
      html: 'Como $f$ aparece <strong>ao quadrado</strong>, dobrar a rotação quadruplica a aceleração centrípeta! A $10\\,\\text{Hz}$ e $R = 1\\,\\text{m}$, $a_{cp} \\approx 3\\,948\\,\\text{m/s}^2$ (quase $400\\,g$!).'
    }
  ],
  parametros: [
    { nome: 'Frequência $f$', faixa: '$0{,}0$ a $10{,}0\\,\\text{Hz}$', efeito: 'Altera a rotação REAL ($\\omega = 2\\pi f$), o gráfico $v \\times R$, o rastro e a leitura em rpm.' },
    { nome: '$R_A$ e $R_B$', faixa: '$0{,}20$–$1{,}20$ e $0{,}40$–$1{,}50\\,\\text{m}$', efeito: 'Move os pontos ao longo da reta de inclinação $\\omega$ no gráfico $v \\times R$.' }
  ],
  minucias: [
    { titulo: 'Por que limitar em 10 Hz?', desc: 'Acima de ~15–30 Hz em monitores de $60\\,\\text{fps}$ surge o <strong>efeito estroboscópico (aliasing)</strong>, fazendo o disco parecer girar mais devagar ou ao contrário. Até $10\\,\\text{Hz}$ ($600\\,\\text{rpm}$), a rotação real permanece totalmente nítida e didática.' },
    { titulo: 'Rastro angular de movimento', desc: 'A partir de $3\\,\\text{Hz}$, um arco translúcido acompanha $A$ e $B$ para tornar perceptível a alta velocidade mesmo quando o aliasing ocorre.' }
  ],
  experimentos: [
    { titulo: 'Compare 1 Hz, 5 Hz e 10 Hz', desc: 'Cronometre 10 voltas a $1\\,\\text{Hz}$ ($10\\,\\text{s}$) e depois suba para $5\\,\\text{Hz}$ e $10\\,\\text{Hz}$ observando o rastro angular e o salto em $a_{cp}$ ($100\\times$ maior!).' },
    { titulo: 'Raio dobrado', desc: 'Ajuste $R_A = 0{,}50\\,\\text{m}$ e $R_B = 1{,}00\\,\\text{m}$ a $1\\,\\text{Hz}$ e confira $v_B = 2v_A$ e $a_{cp,B} = 2a_{cp,A}$.' }
  ],
  errosComuns: [
    'Achar que pontos mais internos têm menor frequência $f$ (no mesmo corpo rígido, todos têm a mesma $f$ e $\\omega$!).',
    'Confundir $a_{cp} = 0$ no MCU (só a aceleração <em>tangencial</em> é zero; a centrípeta é sempre não nula!).'
  ],
  conexao: 'Explica centrífugas industriais, discos rígidos, rotação da Terra (Macapá vs. polos) e aliasing em vídeos e áudio digital (Nyquist).'
};

window.CFIS_LAB_SAIBAMAIS['M9:polias'] = {
  resumo: 'Três maneiras clássicas de transmitir rotação: <strong>correia aberta</strong> (mesmo sentido, $v_A = v_B$), <strong>engrenagens em contato externo</strong> (sentidos opostos, $v_A = v_B$) e <strong>acoplamento coaxial</strong> (mesmo eixo, $\\omega_A = \\omega_B$).',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Transmissão por correia e engrenagens">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<circle cx="110" cy="76" r="26" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6"/><circle cx="240" cy="76" r="44" fill="#E0F2FE" stroke="#00526B" stroke-width="2.6"/>' +
    '<line x1="108" y1="50" x2="236" y2="32" stroke="#1E293B" stroke-width="2.8"/><line x1="108" y1="102" x2="236" y2="120" stroke="#1E293B" stroke-width="2.8"/>' +
    '<text x="175" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Correia: vA = vB (mesmo sentido)</text>' +
    '<line x1="336" y1="22" x2="336" y2="132" stroke="#CBD5E1" stroke-dasharray="4,3"/>' +
    '<circle cx="430" cy="76" r="26" fill="#FEF3C7" stroke="#D97706" stroke-width="2.6" stroke-dasharray="6,3"/>' +
    '<circle cx="502" cy="76" r="44" fill="#E0F2FE" stroke="#00526B" stroke-width="2.6" stroke-dasharray="6,3"/>' +
    '<text x="475" y="135" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">Engrenagens: vA = vB (sentido oposto!)</text>' +
    '</svg>',
  svgLegenda: 'A polia menor sempre gira mais rápido; a maior entrega mais torque!',
  teoria: [
    {
      titulo: 'Leis de Transmissão',
      eq: '$$\\text{Correia/Engren.: } f_A R_A = f_B R_B \\quad (f_A Z_A = f_B Z_B) \\qquad \\text{Coaxial: } f_A = f_B$$',
      html: 'O ganho ideal de torque acompanha a razão inversa das frequências: $\\tau_B / \\tau_A = R_B / R_A = f_A / f_B$ (conservando a potência $P = \\tau\\omega$).'
    }
  ],
  parametros: [
    { nome: 'Tipo', faixa: 'Correia / Engrenagens / Coaxial', efeito: 'Muda a geometria, o sentido relativo de rotação e qual grandeza é igualada.' },
    { nome: '$R_A/Z_A$ e $R_B/Z_B$', faixa: '$5$ a $30$', efeito: 'Altera o tamanho/dentes das rodas e a razão de transmissão e torque.' },
    { nome: '$f_A$', faixa: '$10$ a $120\\,\\text{rpm}$', efeito: 'Define a frequência motora de entrada.' }
  ],
  minucias: [
    { titulo: 'Marcadores laranja na correia', desc: 'Os pontos móveis sobre as retas da correia ilustram visualmente que a velocidade linear periférica $v_A = v_B$ é a mesma em todo o trecho.' },
    { titulo: 'Relação de torque', desc: 'O cartão no canto superior esquerdo exibe automaticamente a razão $1 : R_B/R_A$ e o ganho de torque $\\tau_B/\\tau_A$.' }
  ],
  experimentos: [
    { titulo: 'Marchas de bicicleta', desc: 'Use <code>Correia</code> com $R_A = 24$ (coroa grande) e $R_B = 8$ (catraca pequena): a roda traseira dá $3$ voltas por pedalada!' }
  ],
  errosComuns: [
    'Aplicar $f_A R_A = f_B R_B$ em rodas no mesmo eixo (no coaxial, $f_A = f_B$!).',
    'Esquecer que engrenagens em contato externo invertem o sentido.'
  ],
  conexao: 'Aplicado em bicicletas, caixas de câmbio automotivas, tornos e turbinas eólicas.'
};

window.CFIS_LAB_SAIBAMAIS['M9:pneu'] = {
  resumo: 'O velocímetro do carro <strong>não mede a velocidade no asfalto</strong> — ele lê a velocidade angular $\\omega$ da caixa de transmissão calibrada para o diâmetro original $D_0$. Ao trocar para um conjunto maior ($D_1 > D_0$), cada volta da roda avança mais e a velocidade real ultrapassa a do painel!',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Efeito do diâmetro do pneu no velocímetro">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="40" y1="122" x2="600" y2="122" stroke="#334155" stroke-width="2.5"/>' +
    '<circle cx="150" cy="84" r="38" fill="none" stroke="#94A3B8" stroke-width="2.4" stroke-dasharray="5,3"/>' +
    '<circle cx="150" cy="74" r="48" fill="rgba(217,119,6,0.16)" stroke="#D97706" stroke-width="3"/>' +
    '<circle cx="150" cy="74" r="5" fill="#1E293B"/>' +
    '<text x="395" y="54" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">v<tspan dy="2.4" font-size="74%">real</tspan><tspan dy="-2.4"> = v</tspan><tspan dy="2.4" font-size="74%">ind</tspan><tspan dy="-2.4"> · (D₁ / D₀)</tspan></text>' +
    '<text x="395" y="80" text-anchor="middle" font-size="11" font-family="monospace" fill="#B45309">20&quot; → 22&quot; (+10%): painel 100 km/h → real 110 km/h!</text>' +
    '<text x="395" y="102" text-anchor="middle" font-size="11" font-family="monospace" fill="#0284C7">20&quot; → 18&quot; (−10%): painel 100 km/h → real 90 km/h</text>' +
    '</svg>',
  svgLegenda: 'Como ω é o mesmo no eixo, a velocidade tangencial no piso escala linearmente com o raio efetivo!',
  teoria: [
    {
      titulo: 'Relação Linear de Erro do Velocímetro',
      eq: '$$\\omega = \\frac{v_{\\text{ind}}}{R_0} = \\frac{v_{\\text{real}}}{R_1} \\implies v_{\\text{real}} = v_{\\text{ind}}\\cdot\\frac{D_1}{D_0} \\qquad \\text{Erro}(\\%) = \\frac{D_1 - D_0}{D_0}\\times 100$$',
      html: 'O mesmo erro percentual afeta também o hodômetro (quilometragem registrada): com pneu maior, o carro percorre mais km do que marca no painel!'
    }
  ],
  parametros: [
    { nome: 'Painel ($v_{\\text{ind}}$)', faixa: '$40$ a $490\\,\\text{km/h}$', efeito: 'Velocidade que o sensor do eixo reporta.' },
    { nome: 'Orig. ($D_0$) e Novo ($D_1$)', faixa: '$14\\text{"}$–$26\\text{"}$ • $14\\text{"}$–$30\\text{"}$', efeito: 'Desenha o aro original tracejado atrás do pneu real e atualiza a barra de desvio.' }
  ],
  minucias: [
    { titulo: 'Limite periférico SP1 (150 m/s)', desc: 'Em supercarros (como o preset <code>McLaren F1 LM</code>), a velocidade periférica do pneu se aproxima de $150\\,\\text{m/s}$ ($540\\,\\text{km/h}$), gerando forças centrífugas gigantescas na borracha!' },
    { titulo: 'Importância do perfil do pneu', desc: 'Na prática, aumentar a roda mantendo o <em>diâmetro externo total</em> igual (perfil mais baixo) evita o erro no velocímetro.' }
  ],
  experimentos: [
    { titulo: 'Multa de radar', desc: 'Use <code>Troca 22"</code> com painel em <code>100 km/h</code> e veja o desvio de <code>+10,0%</code> (<code>110 km/h</code> reais)!' }
  ],
  errosComuns: [
    'Achar que o carro anda mais devagar com roda maior porque ela "pesa mais" — para uma mesma rotação do eixo, ele anda <strong>mais rápido</strong>!'
  ],
  conexao: 'Aplicado em engenharia automotiva, calibração de radares e segurança de pneus de alta velocidade.'
};
