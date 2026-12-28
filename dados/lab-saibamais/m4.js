/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M4 (Derivadas)
   Bancadas: tangente, poli, otm
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M4:tangente'] = {
  resumo: 'Esta bancada visualiza o coração do Cálculo Diferencial: como a <strong>velocidade média</strong> (inclinação da reta secante entre $P$ e $Q$) converge para a <strong>velocidade instantânea</strong> (inclinação da reta tangente em $P$) quando $\\Delta t \\to 0$. A <strong>Lupa de Zoom Local</strong> revela ainda a ideia de linearidade local: bem de perto, toda curva suave parece reta!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Secante convergindo para tangente">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="64" y1="126" x2="380" y2="126" stroke="#334155" stroke-width="1.8"/><polygon points="388,126 378,121 378,131" fill="#334155"/>' +
    '<line x1="64" y1="126" x2="64" y2="24" stroke="#334155" stroke-width="1.8"/><polygon points="64,18 59,27 69,27" fill="#334155"/>' +
    '<path d="M74 124 Q205 118 355 24" fill="none" stroke="#00526B" stroke-width="3"/>' +
    '<line x1="115" y1="128" x2="320" y2="66" stroke="#15803D" stroke-width="2.6"/>' +
    '<line x1="196" y1="103" x2="328" y2="42" stroke="#D97706" stroke-width="2.2" stroke-dasharray="5,3"/>' +
    '<circle cx="196" cy="103" r="5.5" fill="#15803D"/><text x="184" y="96" font-size="11" font-weight="800" fill="#15803D">P</text>' +
    '<circle cx="328" cy="42" r="5.5" fill="#D97706"/><text x="336" y="42" font-size="11" font-weight="800" fill="#B45309">Q</text>' +
    '<rect x="424" y="28" width="190" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="519" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Limite Fundamental</text>' +
    '<text x="519" y="78" text-anchor="middle" font-size="11" font-family="monospace" fill="#B45309">m<tspan dy="2.4" font-size="74%">sec</tspan><tspan dy="-2.4"> = Δs / Δt</tspan></text>' +
    '<text x="519" y="97" text-anchor="middle" font-size="11" font-family="monospace" fill="#15803D">↓  Δt → 0</text>' +
    '<text x="519" y="115" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#15803D">m<tspan dy="2.4" font-size="74%">tan</tspan><tspan dy="-2.4"> = 2·k·t₀</tspan></text>' +
    '</svg>',
  svgLegenda: 'À medida que Q desliza sobre a parábola até P, o erro $|v_m - v(t_0)| = k\\,\\Delta t$ cai linearmente até zero.',
  teoria: [
    {
      titulo: 'Definição Formal da Derivada',
      eq: '$$v(t_0) = \\lim_{\\Delta t \\to 0} \\frac{s(t_0 + \\Delta t) - s(t_0)}{\\Delta t} = \\frac{ds}{dt}\\bigg|_{t_0}$$',
      html: 'Para $s(t) = k\\,t^2$, expandindo o numerador: $k(t_0 + \\Delta t)^2 - k t_0^2 = 2kt_0\\Delta t + k(\\Delta t)^2$. Dividindo por $\\Delta t$, obtemos $v_m = 2kt_0 + k\\Delta t$!'
    },
    {
      titulo: 'Por que o erro cai linearmente com Δt',
      eq: '$$|v_m - v(t_0)| = k\\,\\Delta t \\xrightarrow{\\;\\Delta t \\to 0\\;} 0$$',
      html: 'Essa identidade explica exatamente o comportamento da <strong>barra de convergência</strong> no painel direito: cortar $\\Delta t$ pela metade corta o erro pela metade!'
    }
  ],
  parametros: [
    { nome: '$t_0$', faixa: '$0{,}5$ a $4{,}5\\,\\text{s}$', efeito: 'Move o ponto de tangência $P$ ao longo da parábola $s(t) = kt^2$.' },
    { nome: '$\\Delta t$', faixa: '$0{,}05$ a $3{,}00\\,\\text{s}$', efeito: 'Aproxima $Q$ de $P$, encolhendo o triângulo $\\Delta t/\\Delta s$ e o erro.' },
    { nome: '▶ Animar Δt → 0', faixa: 'Decaimento exponencial', efeito: 'Diminui $\\Delta t$ suavemente para que tanto a secante larga quanto o limite final fiquem nítidos.' }
  ],
  minucias: [
    { titulo: 'Lupa de zoom adaptativa', desc: 'A janela circular da lupa reduz sua escala <code>spanT</code> automaticamente conforme $\\Delta t$ encolhe — provando visualmente que toda parábola é "localmente reta".' },
    { titulo: 'Triângulo Δt / Δs', desc: 'A razão entre os dois catetos tracejados é sempre exatamente o coeficiente angular da secante laranja.' },
    { titulo: 'Halo de convergência', desc: 'Quando $\\Delta t \\le 0{,}15\\,\\text{s}$, a secante deixa de ser tracejada e um halo verde envolve $P$, sinalizando o limite prático.' }
  ],
  experimentos: [
    { titulo: 'Veja a curva virar reta', desc: 'Clique em <code>▶ Animar Δt → 0</code> mantendo os olhos fixos na Lupa circular à direita.' },
    { titulo: 'Teste da fórmula k·Δt', desc: 'Com $k = 0{,}5$ e $\\Delta t = 2{,}0\\,\\text{s}$, verifique o erro de $1{,}00\\,\\text{m/s}$; em $\\Delta t = 0{,}5\\,\\text{s}$, o erro cai para $0{,}25\\,\\text{m/s}$!' }
  ],
  errosComuns: [
    'Tentar substituir $\\Delta t = 0$ direto em $\\Delta s/\\Delta t$ (indeterminação $0/0$!).',
    'Confundir a velocidade instantânea em $t_0$ com a velocidade média em $[0, t_0]$.'
  ],
  conexao: 'Aplicado na interpretação de dados discretos de sensores (Phyphox / bancada do M4), onde diferenças finitas aproximam derivadas.'
};

window.CFIS_LAB_SAIBAMAIS['M4:poli'] = {
  resumo: 'A bancada do <strong>Polinômio Cinemático</strong> ganhou uma <strong>animação parcelada em duas fases</strong>: primeiro a reta tangente percorre todo $s(t)$ desenhando $v(t) = s\'(t)$ e fazendo <strong>brilhar os pontos vermelhos ($v=0$)</strong> em ambos os gráficos; na sequência, a tangente percorre todo $v(t)$ desenhando $a(t) = v\'(t)$!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Relação parcelada entre s(t), v(t) e a(t)">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="24" y="28" width="160" height="84" rx="8" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/><text x="104" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#00526B">s(t)</text><text x="104" y="76" text-anchor="middle" font-size="10.5" fill="#334155">Máx/mín local</text><circle cx="104" cy="94" r="5" fill="#DC2626"/>' +
    '<line x1="190" y1="70" x2="228" y2="70" stroke="#00526B" stroke-width="2.6"/><polygon points="236,70 225,64 225,76" fill="#00526B"/><text x="213" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">Fase 1: d/dt</text>' +
    '<rect x="242" y="28" width="160" height="84" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/><text x="322" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#B45309">v(t) = s′(t)</text><text x="322" y="76" text-anchor="middle" font-size="10.5" fill="#334155">Cruza o zero (v = 0)</text><circle cx="322" cy="94" r="5" fill="#DC2626"/>' +
    '<line x1="408" y1="70" x2="446" y2="70" stroke="#D97706" stroke-width="2.6"/><polygon points="454,70 443,64 443,76" fill="#D97706"/><text x="431" y="58" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">Fase 2: d/dt</text>' +
    '<rect x="460" y="28" width="156" height="84" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/><text x="538" y="54" text-anchor="middle" font-size="13" font-weight="900" fill="#15803D">a(t) = v′(t)</text><text x="538" y="76" text-anchor="middle" font-size="10.5" fill="#334155">Inflexão se a = 0</text><circle cx="538" cy="94" r="5" fill="#15803D"/>' +
    '<text x="320" y="133" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">A inclinação (coeficiente angular m) da tangente em cada gráfico é a ALTURA do gráfico seguinte!</text>' +
    '</svg>',
  svgLegenda: 'A derivada conecta os três painéis em cascata: s → v → a.',
  teoria: [
    {
      titulo: 'Regra da Potência Aplicada em Cascata',
      eq: '$$s(t) = c_1 t + c_2 t^2 + c_3 t^3 \\implies v(t) = c_1 + 2c_2 t + 3c_3 t^2 \\implies a(t) = 2c_2 + 6c_3 t$$',
      html: 'Repare que $s(t)$ cúbica gera $v(t)$ parabólica e $a(t)$ linear (movimento com <strong>aceleração variável</strong> — não é mais MUV!). Se $c_3 = 0$, voltamos ao MUV clássico!'
    },
    {
      titulo: 'Teste da 2ª Derivada & Inflexão',
      eq: '$$v(t^*) = 0 \\;\\text{ e }\\; \\begin{cases} a(t^*) < 0 \\implies \\text{máximo local} \\\\ a(t^*) > 0 \\implies \\text{mínimo local} \\end{cases} \\qquad a(t_i) = 0 \\implies \\text{inflexão de } s(t)$$',
      html: 'Quando $a(t)$ troca de sinal, a concavidade de $s(t)$ se inverte e $v(t)$ atinge seu máximo ou mínimo!'
    }
  ],
  parametros: [
    { nome: '$c_1, c_2, c_3$', faixa: 'Coeficientes do polinômio', efeito: 'Remodelam instantaneamente as três curvas e recalculam as raízes críticas.' },
    { nome: 'Botões Fase 1 / Fase 2 / Animar', faixa: 'Varredura automática', efeito: 'Executa <code>s→v</code>, <code>v→a</code> ou ambas em sequência com desaceleração automática nos pontos críticos.' },
    { nome: 'Slider de Tempo $t$', faixa: '$0{,}00$ a $6{,}00\\,\\text{s}$', efeito: 'Permite congelar e inspecionar o coeficiente angular <code>m</code> da tangente em qualquer instante.' }
  ],
  minucias: [
    { titulo: 'Câmera lenta automática nas raízes', desc: 'Quando $|t - t^*| < 0{,}22\\,\\text{s}$, a velocidade da varredura cai para $\\sim 0{,}38\\times$ enquanto anéis dourados/vermelhos pulsam simultaneamente em $s(t)$ e $v(t)$.' },
    { titulo: 'Inflexão destacada na Fase 2', desc: 'Ao passar pelo zero de $a(t)$, a tangente em $v(t)$ fica horizontal e verde (<code>v′=0!</code> / <code>a=0!</code>).' }
  ],
  experimentos: [
    { titulo: 'Inversão dupla', desc: 'Escolha o preset <code>Inversão Dupla</code> (<code>c1=0, c2=6, c3=-1</code>) e clique em <code>▶ Animar</code>: observe os dois brilhos em $t = 0$ e $t = 4\\,\\text{s}$!' },
    { titulo: 'Volta ao MUV', desc: 'Zere <code>c3 = 0</code> e veja $a(t)$ virar uma linha horizontal constante.' }
  ],
  errosComuns: [
    'Achar que $v = 0$ implica $a = 0$ (no máximo/mínimo, $a$ é exatamente o que indica a concavidade!).',
    'Trocar o ponto de inflexão ($a=0$) pelo ponto crítico ($v=0$).'
  ],
  conexao: 'O mesmo raciocínio de tangente horizontal é usado em <strong>Otimização Energética (M4 2.3)</strong> e em qualquer problema de máximos e mínimos na engenharia.'
};

window.CFIS_LAB_SAIBAMAIS['M4:otm'] = {
  resumo: 'Por que carros elétricos ou a combustão têm uma <strong>velocidade ótima</strong> de menor consumo por km? Esta bancada decompõe $C(v)$ em <strong>perdas fixas</strong> ($\\alpha/v$, dominantes em baixa velocidade) e <strong>arrasto aerodinâmico</strong> ($\\beta v^2$, que dispara em alta velocidade) — mostrando graficamente e no carro animado por que a curva tem formato em U!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Decomposição da curva de consumo energético">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="64" y1="124" x2="578" y2="124" stroke="#334155" stroke-width="1.8"/><polygon points="586,124 576,119 576,129" fill="#334155"/>' +
    '<line x1="64" y1="124" x2="64" y2="24" stroke="#334155" stroke-width="1.8"/><polygon points="64,18 59,27 69,27" fill="#334155"/>' +
    '<path d="M84 36 Q180 100 540 118" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="5,3"/>' +
    '<path d="M84 122 Q320 118 540 34" fill="none" stroke="#DC2626" stroke-width="2" stroke-dasharray="5,3"/>' +
    '<path d="M84 34 Q230 120 300 96 Q410 72 540 30" fill="none" stroke="#00526B" stroke-width="3.2"/>' +
    '<circle cx="290" cy="94" r="6" fill="#15803D"/><line x1="250" y1="94" x2="330" y2="94" stroke="#15803D" stroke-width="2.4"/>' +
    '<text x="290" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">v*: C′(v*) = 0</text>' +
    '<text x="150" y="54" font-size="10.5" font-weight="700" fill="#1D4ED8">α/v (fixas)</text>' +
    '<text x="458" y="64" font-size="10.5" font-weight="700" fill="#B91C1C">βv² (arrasto)</text>' +
    '</svg>',
  svgLegenda: 'A competição entre α/v (decrescente) e βv² (crescente) cria um único mínimo global em v* = ∛(α/(2β)).',
  teoria: [
    {
      titulo: 'Minimização Analítica de C(v)',
      eq: '$$C(v) = \\frac{\\alpha}{v} + \\beta v^2 \\implies C\'(v) = -\\frac{\\alpha}{v^2} + 2\\beta v = 0 \\implies v^* = \\sqrt[3]{\\frac{\\alpha}{2\\beta}}$$',
      html: 'A 2ª derivada $C\'\'(v) = \\frac{2\\alpha}{v^3} + 2\\beta$ é <strong>sempre positiva</strong> para $\\alpha,\\beta,v > 0$, garantindo que $v^*$ é um mínimo global único.'
    },
    {
      titulo: 'Autonomia de Bateria',
      eq: '$$\\text{Autonomia (km)} = \\frac{E_{\\text{bateria (Wh)}}}{C(v)\\;(\\text{Wh/km})}$$',
      html: 'Na faixa superior do simulador adotamos uma bateria padrão de $60\\,\\text{kWh} = 60\\,000\\,\\text{Wh}$ para traduzir consumo em km rodados!'
    }
  ],
  parametros: [
    { nome: 'Velocidade $v$', faixa: '$25$ a $135\\,\\text{km/h}$', efeito: 'Move o ponto e a tangente, altera as linhas de vento, a barra de perdas e a autonomia.' },
    { nome: 'Veículos (presets)', faixa: 'Compacto EV, SUV, Aerodinâmico', efeito: 'Altera $\\alpha$ (perdas fixas) e $\\beta$ (coeficiente aerodinâmico).' },
    { nome: '▶ Varrer Velocidades', faixa: 'Autoplay com pausa suave', efeito: 'Atravessa toda a curva desacelerando perto do ponto ótimo $v^*$.' }
  ],
  minucias: [
    { titulo: 'Linhas de arrasto proporcionais a v²', desc: 'A quantidade, espessura e opacidade das linhas vermelhas sobre o carro escalam com $\\beta v^2$, ilustrando por que dobrar a velocidade quadruplica a resistência do ar.' },
    { titulo: 'Cor semântica da tangente', desc: 'Âmbar quando $C\'(v) < 0$ (vale acelerar), verde pulsante em $|v - v^*| < 2{,}5$ (ótimo!), vermelho quando $C\'(v) > 0$ (arrasto domina).' }
  ],
  experimentos: [
    { titulo: 'Compacto vs. SUV', desc: 'Alterne entre <code>Compacto EV</code> e <code>SUV Pesado</code> e clique em <code>Ir p/ Ótimo</code> para comparar $v^*$ e a autonomia de $60\\,\\text{kWh}$.' }
  ],
  errosComuns: [
    'Achar que dirigir o mais devagar possível sempre economiza energia (ignora as perdas fixas $\\alpha/v$!).',
    'Esquecer a raiz cúbica ao isolar $v^*$ em $\\alpha/v^2 = 2\\beta v$.'
  ],
  conexao: 'Conecta Cálculo (otimização) à eficiência energética, mobilidade elétrica e redução de emissões (ODS 7/13).'
};
