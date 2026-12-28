/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M2 (MRU)
   Bancadas: referencial, vm, extenso, anatomia, mru
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M2:referencial'] = {
  resumo: 'A mesma queda de um objeto dentro de um trem em movimento retilíneo uniforme produz <strong>duas trajetórias completamente diferentes</strong> conforme o observador: uma reta vertical para quem viaja no trem e um arco de parábola para quem está parado na estação — mas o <strong>tempo de queda é exatamente igual</strong> nos dois referenciais!',
  svg: '<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" aria-label="Composição de trajetória no trem e na estação">' +
    '<rect x="6" y="6" width="628" height="153" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="28" y="26" width="260" height="114" rx="8" fill="#F0F9FF" stroke="#00526B" stroke-width="1.8"/>' +
    '<text x="158" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Referencial do Trem (vₓ = 0)</text>' +
    '<line x1="158" y1="56" x2="158" y2="118" stroke="#D97706" stroke-width="2.5" stroke-dasharray="5,3"/>' +
    '<polygon points="158,125 152,114 164,114" fill="#D97706"/>' +
    '<circle cx="158" cy="58" r="6" fill="#D97706"/><text x="172" y="92" font-size="10.5" font-family="monospace" font-weight="700" fill="#15803D">vᵧ = gt</text>' +
    '<rect x="336" y="26" width="276" height="114" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
    '<text x="474" y="45" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">Referencial da Estação (vₓ = v<tspan dy="2.4" font-size="74%">trem</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<path d="M364 58 Q468 58 572 124" fill="none" stroke="#D97706" stroke-width="2.6" stroke-dasharray="5,3"/>' +
    '<line x1="364" y1="58" x2="404" y2="58" stroke="#00526B" stroke-width="2.6"/><polygon points="412,58 402,53 402,63" fill="#00526B"/>' +
    '<text x="388" y="52" font-size="10" font-family="monospace" font-weight="800" fill="#00526B">vₓ</text>' +
    '<circle cx="364" cy="58" r="6" fill="#D97706"/><text x="474" y="132" text-anchor="middle" font-size="10" font-family="monospace" font-weight="700" fill="#475569">x = v<tspan dy="2.4" font-size="74%">trem</tspan><tspan dy="-2.4"> · t   e   y = ½gt²</tspan></text>' +
    '</svg>',
  svgLegenda: 'A trajetória depende do referencial adotado, mas o tempo de queda $t_q = \\sqrt{2h/g}$ é invariante (na mecânica clássica).',
  teoria: [
    {
      titulo: 'Transformação de Galileu',
      eq: '$$x_{\\text{est}}(t) = x_{\\text{trem}}(t) + v_{\\text{trem}}\\,t \\qquad \\vec{v}_{\\text{est}} = \\vec{v}_{\\text{trem}} + \\vec{v}_{\\text{rel}}$$',
      html: 'Como o trem se move com velocidade constante, a componente horizontal $v_x = v_{\\text{trem}}$ soma-se ao movimento vertical de queda livre. Ambos são referenciais <strong>inerciais</strong>.'
    },
    {
      titulo: 'Equação da Parábola Vista da Estação',
      eq: '$$t_q = \\sqrt{\\frac{2h}{g}} \\qquad y(x) = \\frac{g}{2v_{\\text{trem}}^2}\\,x^2 \\qquad \\Delta x = v_{\\text{trem}}\\,t_q$$',
      html: 'Eliminando o tempo entre $x = v_{\\text{trem}}t$ e $y = \\tfrac{1}{2}gt^2$, obtemos uma função quadrática em $x$ — provando por que a trajetória vista da plataforma é parabólica.'
    }
  ],
  parametros: [
    { nome: 'Referencial', faixa: 'No Trem / Na Estação', efeito: 'Alterna a câmera e a paralaxe do cenário, ligando/desligando a componente horizontal $\\vec{v}_x$.' },
    { nome: 'Velocidade $v_{\\text{trem}}$', faixa: '$5$ a $35\\,\\text{m/s}$', efeito: 'Abre ou fecha o arco parabólico visto da estação sem mudar o tempo de queda!' },
    { nome: 'Altura $h$', faixa: 'Ajustável', efeito: 'Define o tempo de queda $t_q = \\sqrt{2h/g}$ e, portanto, o alcance horizontal.' }
  ],
  minucias: [
    { titulo: 'Vetores desenhados com ponta nítida', desc: 'Durante a queda, $\\vec{v}_x$ (azul) mantém comprimento constante enquanto $\\vec{v}_y$ (verde) cresce linearmente com $t$.' },
    { titulo: 'Rastro estroboscópico', desc: 'As imagens fantasma em intervalos iguais de tempo mostram o espaçamento vertical crescendo ($1:3:5$) enquanto o horizontal permanece uniforme!' }
  ],
  experimentos: [
    { titulo: 'Invariância do tempo', desc: 'Solte o objeto no Trem e depois na Estação com o mesmo $h$: compare o cronômetro final.' },
    { titulo: 'Alcance linear em v', desc: 'Dobre $v_{\\text{trem}}$ mantendo $h$ fixo e confirme que o alcance horizontal $\\Delta x$ dobra exatamente.' }
  ],
  errosComuns: [
    'Achar que o objeto "cai para trás" dentro de um trem em velocidade constante (só ocorreria se o trem estivesse acelerando!).',
    'Achar que a trajetória parabólica demora mais para chegar ao chão.'
  ],
  conexao: 'Base direta da independência de movimentos que será retomada no <strong>Lançamento Horizontal (M5)</strong> e no <strong>Lançamento Oblíquo (M6)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M2:vm'] = {
  resumo: 'A velocidade média é $\\Delta s/\\Delta t$ — <strong>nunca</strong> simplesmente $(v_1+v_2)/2$ quando os dois trechos têm o mesmo <em>comprimento</em>! Esta bancada compara diretamente o deslocamento vetorial $\\Delta s$, a distância total $d$ e o efeito da média harmônica.',
  svg: '<svg viewBox="0 0 640 132" xmlns="http://www.w3.org/2000/svg" aria-label="Trechos de mesma distância e média harmônica">' +
    '<rect x="6" y="6" width="628" height="120" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Por que a média harmônica pesa mais o trecho lento?</text>' +
    '<rect x="44" y="48" width="180" height="32" rx="6" fill="#00526B"/><text x="134" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">d a 60 km/h (tempo t)</text>' +
    '<rect x="232" y="48" width="360" height="32" rx="6" fill="#D97706"/><text x="412" y="68" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">d a 30 km/h (tempo 2t — o DOBRO do tempo!)</text>' +
    '<text x="320" y="106" text-anchor="middle" font-size="11.5" font-weight="700" fill="#15803D">Média harmônica: vₘ = 2·60·30 / (60+30) = 40 km/h  (&lt; 45 km/h!)</text>' +
    '</svg>',
  svgLegenda: 'Como você passa muito mais tempo no trecho lento, ele puxa a média global para baixo.',
  teoria: [
    {
      titulo: 'Deslocamento vs. Distância Percorrida',
      eq: '$$\\Delta s = s_f - s_0 \\qquad d = |\\Delta s_1| + |\\Delta s_2| \\qquad v_m = \\frac{\\Delta s}{\\Delta t}$$',
      html: 'Se houver inversão de sentido (ida e volta), $\\Delta s$ pode diminuir ou até zerar, enquanto a distância total $d$ sempre soma os módulos dos percursos.'
    },
    {
      titulo: 'Média Harmônica (Distâncias Iguais)',
      eq: '$$v_m = \\frac{2d}{d/v_1 + d/v_2} = \\frac{2v_1 v_2}{v_1 + v_2} \\le \\frac{v_1 + v_2}{2}$$',
      html: 'A média aritmética só vale para intervalos de <strong>tempo iguais</strong>. Para comprimentos iguais, a média harmônica é sempre menor ou igual à aritmética!'
    }
  ],
  parametros: [
    { nome: 'Distância $d_1$ e $d_2$', faixa: '$20$ a $120\\,\\text{m}$', efeito: 'Define o comprimento de cada trecho (e permite testar ida/volta).' },
    { nome: 'Velocidades $v_1$ e $v_2$', faixa: '$5$ a $40\\,\\text{m/s}$', efeito: 'Recalcula os tempos $\\Delta t_1$, $\\Delta t_2$, $v_m$ e a rapidez média $d/\\Delta t$.' }
  ],
  minucias: [
    { titulo: 'Vetores de trecho', desc: 'As setas superior e intermediária no canvas ilustram o sentido orientado de cada trecho (ida azul, retorno/trecho 2 laranja).' },
    { titulo: 'Caso extremo', desc: 'Se $v_2 \\to 0$, o tempo no trecho lento tende ao infinito e $v_m \\to 0$, mesmo que $v_1$ seja enorme.' }
  ],
  experimentos: [
    { titulo: 'Prova da harmônica', desc: 'Ajuste $d_1 = d_2 = 60\\,\\text{m}$, $v_1 = 30\\,\\text{m/s}$ e $v_2 = 15\\,\\text{m/s}$ e verifique $v_m = 20\\,\\text{m/s}$ (e não $22{,}5$).' },
    { titulo: 'Viagem redonda', desc: 'No modo retorno com $d_1 = d_2$, observe $\\Delta s = 0 \\implies v_m = 0$, enquanto a distância total é $2d_1$.' }
  ],
  errosComuns: [
    'Fazer $(v_1+v_2)/2$ para metades iguais de estrada.',
    'Confundir $v_m = \\Delta s/\\Delta t$ (escalar orientada) com rapidez média $d/\\Delta t$.'
  ],
  conexao: 'Aplicado em planejamento de viagens, telemetria de frotas e problemas de encontro com velocidades variáveis.'
};

window.CFIS_LAB_SAIBAMAIS['M2:extenso'] = {
  resumo: 'Quando o comprimento do móvel não é desprezível (trem cruzando ponte, caminhão ultrapassando carreta), ele deixa de ser uma partícula. Para a travessia ser <strong>completa</strong>, a dianteira precisa percorrer a soma dos dois comprimentos.',
  svg: '<svg viewBox="0 0 640 136" xmlns="http://www.w3.org/2000/svg" aria-label="Travessia completa de corpo extenso">' +
    '<rect x="6" y="6" width="628" height="124" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="28" y1="84" x2="612" y2="84" stroke="#334155" stroke-width="2.5"/>' +
    '<rect x="200" y="34" width="210" height="50" fill="rgba(30,41,59,0.12)" stroke="#1E293B" stroke-width="2"/><text x="305" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B">Túnel (L<tspan dy="2.4" font-size="74%">túnel</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<rect x="60" y="54" width="140" height="28" rx="4" fill="#00526B" opacity="0.45"/><text x="130" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Entrada</text>' +
    '<rect x="410" y="54" width="140" height="28" rx="4" fill="#15803D"/><text x="480" y="72" text-anchor="middle" font-size="10" font-weight="700" fill="#FFFFFF">Saída (L<tspan dy="2.4" font-size="74%">trem</tspan><tspan dy="-2.4">)</tspan></text>' +
    '<line x1="200" y1="104" x2="540" y2="104" stroke="#15803D" stroke-width="3"/><polygon points="550,104 538,98 538,110" fill="#15803D"/>' +
    '<text x="375" y="121" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">Δs total da dianteira = L<tspan dy="2.4" font-size="74%">túnel</tspan><tspan dy="-2.4"> + L</tspan><tspan dy="2.4" font-size="74%">trem</tspan></text>' +
    '</svg>',
  svgLegenda: 'Acompanhar um único ponto fixo (a frente ou a traseira) evita perder o próprio comprimento do trem.',
  teoria: [
    {
      titulo: 'Equação da Travessia Completa',
      eq: '$$\\Delta s_{\\text{total}} = L_{\\text{trem}} + L_{\\text{túnel}} \\implies \\Delta t = \\frac{L_{\\text{trem}} + L_{\\text{túnel}}}{v}$$',
      html: 'Se a pergunta for sobre o tempo em que o trem fica <strong>totalmente dentro</strong> do túnel (com $L_{\\text{túnel}} > L_{\\text{trem}}$), a distância cai para $L_{\\text{túnel}} - L_{\\text{trem}}$!'
    }
  ],
  parametros: [
    { nome: 'Comprimento $L_{\\text{trem}}$', faixa: '$40$ a $300\\,\\text{m}$', efeito: 'Altera o tamanho do trem e soma diretamente em $\\Delta s_{\\text{total}}$.' },
    { nome: 'Comprimento do Túnel e $v$', faixa: 'Ajustáveis', efeito: 'Recalcula imediatamente o tempo exato de travessia completa.' }
  ],
  minucias: [
    { titulo: 'Ponto de referência colorido', desc: 'Acompanhe a marcação na dianteira do trem: ela entra em $x=0$ e sai exatamente em $x = L_{\\text{túnel}} + L_{\\text{trem}}$.' },
    { titulo: 'Unidades coerentes', desc: 'Antes de dividir, passe sempre $v$ de $\\text{km/h}$ para $\\text{m/s}$ ($\\div 3{,}6$).' }
  ],
  experimentos: [
    { titulo: 'Trem = túnel', desc: 'Configure $L_{\\text{trem}} = L_{\\text{túnel}}$ e confira que $\\Delta t$ é exatamente o dobro do tempo de uma partícula.' }
  ],
  errosComuns: [
    'Usar apenas $L_{\\text{túnel}}$ esquecendo de somar o comprimento do próprio trem.',
    'Esquecer de converter $\\text{km/h}$ em $\\text{m/s}$.'
  ],
  conexao: 'Diretamente aplicado em engenharia ferroviária, cálculo de sinalização em cruzamentos e tempo seguro de ultrapassagem em rodovias.'
};

window.CFIS_LAB_SAIBAMAIS['M2:anatomia'] = {
  resumo: 'No <strong>Movimento Retilíneo Uniforme (MRU)</strong>, a velocidade é constante e a aceleração é nula. Esta bancada conecta em tempo real a pista ao gráfico linear $s \\times t$ e ao gráfico constante $v \\times t$.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Anatomia gráfica do MRU">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="60" y1="118" x2="275" y2="118" stroke="#334155" stroke-width="2"/><polygon points="282,118 273,113 273,123" fill="#334155"/>' +
    '<line x1="60" y1="118" x2="60" y2="26" stroke="#334155" stroke-width="2"/><polygon points="60,20 55,29 65,29" fill="#334155"/>' +
    '<line x1="60" y1="96" x2="255" y2="34" stroke="#00526B" stroke-width="3"/>' +
    '<text x="52" y="99" text-anchor="end" font-size="10" font-weight="800" fill="#00526B">s₀</text>' +
    '<text x="168" y="42" font-size="10.5" font-weight="800" fill="#00526B">inclinação = v</text>' +
    '<text x="170" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">s(t) = s₀ + vt (reta)</text>' +
    '<line x1="360" y1="118" x2="585" y2="118" stroke="#334155" stroke-width="2"/><polygon points="592,118 583,113 583,123" fill="#334155"/>' +
    '<line x1="360" y1="118" x2="360" y2="26" stroke="#334155" stroke-width="2"/><polygon points="360,20 355,29 365,29" fill="#334155"/>' +
    '<rect x="360" y="64" width="180" height="54" fill="rgba(217,119,6,0.22)"/>' +
    '<line x1="360" y1="64" x2="570" y2="64" stroke="#D97706" stroke-width="3"/>' +
    '<text x="450" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Área = Δs = v·Δt</text>' +
    '<text x="475" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">v(t) = cte (patamar)</text>' +
    '</svg>',
  svgLegenda: 'A inclinação do gráfico s × t e a área do gráfico v × t carregam exatamente a mesma informação física.',
  teoria: [
    {
      titulo: 'Função Horária da Posição',
      eq: '$$s(t) = s_0 + v\\,t \\qquad v = \\frac{\\Delta s}{\\Delta t} = \\text{cte} \\qquad a = 0$$',
      html: 'Se $v > 0$, o movimento é <strong>progressivo</strong> (reta crescente); se $v < 0$, é <strong>retrógrado</strong> (reta decrescente); se $v = 0$, o corpo está em <strong>repouso</strong> (reta horizontal).'
    },
    {
      titulo: 'Interpretação Geométrica Dual',
      eq: '$$\\tan\\alpha = \\frac{\\Delta s}{\\Delta t} = v \\qquad \\text{Área}(v \\times t) = v\\,\\Delta t = \\Delta s$$',
      html: 'Em qualquer gráfico $v \\times t$, regiões <em>abaixo</em> do eixo do tempo representam deslocamento negativo ($\\Delta s < 0$).'
    }
  ],
  parametros: [
    { nome: 'Posição inicial $s_0$', faixa: '$-20$ a $100\\,\\text{m}$', efeito: 'Desloca verticalmente a reta em $s \\times t$ sem alterar sua inclinação.' },
    { nome: 'Velocidade $v$', faixa: '$-15$ a $+15\\,\\text{m/s}$', efeito: 'Inverte o sentido do carro, o vetor $\\vec{v}$ e a inclinação da reta.' }
  ],
  minucias: [
    { titulo: 'Inclinação ≠ posição', desc: 'Um móvel com $s_0 = 80\\,\\text{m}$ e $v = 2\\,\\text{m/s}$ começa mais alto, mas tem reta menos inclinada que outro com $s_0 = 0$ e $v = 10\\,\\text{m/s}$.' },
    { titulo: 'Seta de velocidade nítida', desc: 'Quando $v = 0$ a seta de velocidade some completamente, indicando repouso.' }
  ],
  experimentos: [
    { titulo: 'Retrógrado cruzando a origem', desc: 'Ajuste $s_0 = 60\\,\\text{m}$ e $v = -10\\,\\text{m/s}$ e observe o instante exato $t = 6\\,\\text{s}$ em que o gráfico cruza o zero.' }
  ],
  errosComuns: [
    'Confundir sinal negativo de $v$ com "estar desacelerando" (no MRU, $v < 0$ é velocidade <em>constante</em> no sentido negativo!).',
    'Achar que um gráfico $s \\times t$ inclinado representa a trajetória geométrica do carro.'
  ],
  conexao: 'Prepara diretamente a leitura gráfica do <strong>MUV (M3)</strong> e o conceito de derivada como inclinação (<strong>M4</strong>).'
};

window.CFIS_LAB_SAIBAMAIS['M2:mru'] = {
  resumo: 'O <strong>Simulador de Encontro e Ultrapassagem</strong> resolve visualmente dois móveis simultâneos no mesmo referencial. No instante de encontro, as duas retas se cruzam no gráfico $s \\times t$: $s_A(t_e) = s_B(t_e)$.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Cruzamento de dois móveis em s por t">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="70" y1="118" x2="570" y2="118" stroke="#334155" stroke-width="2"/><polygon points="578,118 568,113 568,123" fill="#334155"/>' +
    '<line x1="70" y1="118" x2="70" y2="26" stroke="#334155" stroke-width="2"/><polygon points="70,19 65,29 75,29" fill="#334155"/>' +
    '<line x1="70" y1="100" x2="520" y2="30" stroke="#00526B" stroke-width="3"/>' +
    '<line x1="70" y1="40" x2="520" y2="108" stroke="#D97706" stroke-width="3"/>' +
    '<line x1="292" y1="66" x2="292" y2="118" stroke="#B91C1C" stroke-width="1.8" stroke-dasharray="4,3"/>' +
    '<circle cx="292" cy="66" r="6.5" fill="#B91C1C" stroke="#FFFFFF" stroke-width="1.8"/>' +
    '<text x="292" y="54" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">Encontro (tₑ, sₑ)</text>' +
    '<text x="530" y="34" font-size="11" font-weight="800" fill="#00526B">A</text>' +
    '<text x="530" y="110" font-size="11" font-weight="800" fill="#B45309">B</text>' +
    '</svg>',
  svgLegenda: 'A interseção das duas retas em s × t fornece simultaneamente o instante tₑ e a posição sₑ do encontro.',
  teoria: [
    {
      titulo: 'Condição Geral de Encontro',
      eq: '$$s_A(t_e) = s_B(t_e) \\implies t_e = \\frac{s_{0B} - s_{0A}}{v_A - v_B}$$',
      html: 'Se $t_e < 0$, os móveis <em>já se cruzaram antes</em> de $t = 0$. Se $v_A = v_B$ (retas paralelas), nunca se encontram (ultrapassagem impossível) — exceto se também tiverem $s_{0A} = s_{0B}$.'
    },
    {
      titulo: 'Velocidade Relativa',
      eq: '$$v_{\\text{rel}} = |v_A - v_B| \\qquad \\text{Mesmo sentido: } |v_A - v_B| \\qquad \\text{Opostos: } |v_A| + |v_B|$$',
      html: 'Em sentidos opostos, a distância encolhe pela <strong>soma</strong> dos módulos; no mesmo sentido, encolhe pela <strong>diferença</strong>.'
    }
  ],
  parametros: [
    { nome: '$s_{0A}, s_{0B}$', faixa: '$0$ a $100\\,\\text{m}$', efeito: 'Posições iniciais de cada móvel na pista e no eixo vertical do gráfico.' },
    { nome: '$v_A, v_B$', faixa: '$-20$ a $+30\\,\\text{m/s}$', efeito: 'Controla se é perseguição (mesmo sinal), colisão frontal (sinais opostos) ou retas paralelas.' }
  ],
  minucias: [
    { titulo: 'Paralelismo gráfico', desc: 'Quando $v_A = v_B$, a distância entre os dois carrinhos na pista permanece rigorosamente constante durante toda a animação.' },
    { titulo: 'Solução algébrica vs. gráfica', desc: 'No modo Desafio, calcular $t_e$ pela fórmula de velocidade relativa é muito mais rápido e menos propenso a erros de sinal.' }
  ],
  experimentos: [
    { titulo: 'Retas paralelas', desc: 'Configure $v_A = v_B = 10\\,\\text{m/s}$ com $s_{0A} \\ne s_{0B}$ e observe que a distância nunca varia.' },
    { titulo: 'Colisão frontal', desc: 'Use $s_{0A} = 0$, $v_A = +15$ e $s_{0B} = 100$, $v_B = -10$ e confirme $t_e = 100/25 = 4{,}0\\,\\text{s}$!' }
  ],
  errosComuns: [
    'Subtrair quando os sentidos são opostos (o sinal negativo em $v_B$ faz $v_A - (-|v_B|) = v_A + |v_B|$!).',
    'Esquecer de substituir $t_e$ de volta em $s_A(t)$ para encontrar a posição do encontro.'
  ],
  conexao: 'Aplicado em controle de tráfego aéreo, logística ferroviária e cálculo de distância de segurança em rodovias.'
};
