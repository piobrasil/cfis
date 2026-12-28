/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M5 (Queda Livre)
   Bancadas: queda, horiz, regua
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M5:queda'] = {
  resumo: 'No vácuo (ou com resistência do ar desprezível), todos os corpos caem com a mesma aceleração gravitacional $g$, independentemente da massa. Esta bancada integra queda livre ($v_0 = 0$) e lançamento vertical para cima ($v_0 > 0$), exibindo em tempo real o vetor $\\vec{v}$ e a curva parabólica $y(t)$.',
  svg: '<svg viewBox="0 0 640 152" xmlns="http://www.w3.org/2000/svg" aria-label="Queda livre e lançamento vertical">' +
    '<rect x="6" y="6" width="628" height="140" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="80" y1="126" x2="360" y2="126" stroke="#334155" stroke-width="2"/><polygon points="368,126 358,121 358,131" fill="#334155"/>' +
    '<line x1="80" y1="126" x2="80" y2="24" stroke="#334155" stroke-width="2"/><polygon points="80,18 75,27 85,27" fill="#334155"/>' +
    '<path d="M80 120 Q210 -8 340 126" fill="none" stroke="#00526B" stroke-width="3"/>' +
    '<circle cx="210" cy="59" r="5.5" fill="#D97706"/><text x="210" y="45" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Ápice: v = 0, a = −g!</text>' +
    '<rect x="412" y="28" width="204" height="96" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="514" y="54" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Simetria Subida / Descida</text>' +
    '<text x="514" y="76" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#334155">t<tspan dy="2.4" font-size="74%">subida</tspan><tspan dy="-2.4"> = t</tspan><tspan dy="2.4" font-size="74%">descida</tspan><tspan dy="-2.4"> = v₀/g</tspan></text>' +
    '<text x="514" y="96" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#15803D">H<tspan dy="2.4" font-size="74%">max</tspan><tspan dy="-2.4"> = v₀² / (2g)</tspan></text>' +
    '<text x="514" y="114" text-anchor="middle" font-size="10.5" font-family="monospace" fill="#B91C1C">v<tspan dy="2.4" font-size="74%">retorno</tspan><tspan dy="-2.4"> = −v₀</tspan></text>' +
    '</svg>',
  svgLegenda: 'A gravidade aponta sempre para baixo: retarda a subida e acelera a descida na mesma taxa.',
  teoria: [
    {
      titulo: 'Equações com Eixo y para Cima',
      eq: '$$y(t) = h_0 + v_0 t - \\tfrac{1}{2}g\\,t^2 \\qquad v_y(t) = v_0 - g\\,t \\qquad v_y^2 = v_0^2 - 2g(y - h_0)$$',
      html: 'O sinal negativo em $-g$ reflete apenas a convenção do eixo $+y$ para cima. Na queda livre a partir do repouso ($v_0 = 0$), o tempo até o solo vale $t_q = \\sqrt{2h_0/g}$ e a velocidade de impacto é $v = \\sqrt{2gh_0}$.'
    },
    {
      titulo: 'Proporção de Galileu (1 : 3 : 5)',
      eq: '$$\\Delta y_1 = \\tfrac{1}{2}g, \\quad \\Delta y_2 = \\tfrac{3}{2}g, \\quad \\Delta y_3 = \\tfrac{5}{2}g, \\dots$$',
      html: 'Em cada segundo consecutivo de queda livre ($v_0 = 0$), a distância percorrida cresce na sequência dos números ímpares!'
    }
  ],
  parametros: [
    { nome: 'Altura inicial $h_0$', faixa: '$0$ a $80\\,\\text{m}$', efeito: 'Altera o tempo de queda e a ordenada inicial da parábola.' },
    { nome: 'Velocidade inicial $v_0$', faixa: '$0$ a $35\\,\\text{m/s}$', efeito: 'Em $v_0 = 0$ é queda livre; em $v_0 > 0$ é lançamento vertical.' },
    { nome: 'Gravidade $g$ / Presets', faixa: 'Terra, Lua, etc.', efeito: 'Permite comparar diretamente o mesmo lançamento em outro astro.' }
  ],
  minucias: [
    { titulo: 'Aceleração nunca zera no ápice', desc: 'A velocidade instantânea se anula no topo, mas o campo gravitacional não "desliga" por um instante — por isso $a_y = -g$ durante todo o voo!' },
    { titulo: 'Arrasto do ar (modelo real)', desc: 'Objetos muito leves (pena, papel) atingem rapidamente a velocidade terminal; nesta bancada desprezamos o ar.' }
  ],
  experimentos: [
    { titulo: 'Comparação Terra × Lua', desc: 'Use o mesmo $h_0 = 20\\,\\text{m}$ na Terra ($t = 2{,}0\\,\\text{s}$) e na Lua ($g \\approx 1{,}6\\,\\text{m/s}^2$, $t \\approx 5{,}0\\,\\text{s}$).' }
  ],
  errosComuns: [
    'Achar que um corpo mais pesado cai mais rápido no vácuo.',
    'Afirmar que a aceleração é zero no ponto mais alto.'
  ],
  conexao: 'É a componente vertical exata do <strong>Lançamento Horizontal (M5 2.2)</strong> e do <strong>Oblíquo (M6)</strong>.'
};

window.CFIS_LAB_SAIBAMAIS['M5:horiz'] = {
  resumo: 'No <strong>lançamento horizontal</strong>, o movimento se divide em dois eixos perfeitamente independentes: <strong>MRU na horizontal</strong> ($v_x = v_0$ constante) e <strong>queda livre na vertical</strong> ($v_{0y} = 0$). Consequência incrível: uma bala disparada horizontalmente atinge o solo no <strong>exato mesmo instante</strong> que uma solta do repouso da mesma altura!',
  svg: '<svg viewBox="0 0 640 155" xmlns="http://www.w3.org/2000/svg" aria-label="Independência dos eixos no lançamento horizontal">' +
    '<rect x="6" y="6" width="628" height="143" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="34" y="40" width="44" height="88" fill="#CBD5E1" stroke="#334155" stroke-width="2"/>' +
    '<path d="M78 42 Q290 42 520 126" fill="none" stroke="#00526B" stroke-width="2.8" stroke-dasharray="5,3"/>' +
    '<line x1="78" y1="42" x2="146" y2="42" stroke="#00526B" stroke-width="2.8"/><polygon points="154,42 144,37 144,47" fill="#00526B"/>' +
    '<circle cx="290" cy="70" r="6" fill="#D97706"/>' +
    '<line x1="290" y1="70" x2="354" y2="70" stroke="#00526B" stroke-width="2.4"/><polygon points="362,70 352,65 352,75" fill="#00526B"/>' +
    '<line x1="290" y1="70" x2="290" y2="108" stroke="#B91C1C" stroke-width="2.4"/><polygon points="290,115 285,105 295,105" fill="#B91C1C"/>' +
    '<line x1="290" y1="70" x2="352" y2="106" stroke="#D97706" stroke-width="2.6"/><polygon points="359,110 347,108 353,100" fill="#D97706"/>' +
    '<text x="372" y="74" font-size="10.5" font-weight="800" fill="#00526B">vₓ = v₀ (cte)</text>' +
    '<text x="276" y="102" text-anchor="end" font-size="10.5" font-weight="800" fill="#B91C1C">vᵧ = gt</text>' +
    '<line x1="34" y1="128" x2="588" y2="128" stroke="#334155" stroke-width="2"/>' +
    '<text x="520" y="143" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Alcance A = v₀ · √(2h/g)</text>' +
    '</svg>',
  svgLegenda: 'A resultante v = √(vx² + vy²) tangencia a parábola em todos os pontos.',
  teoria: [
    {
      titulo: 'Equações Paramétricas e Cartesiana',
      eq: '$$x(t) = v_0\\,t \\qquad y(t) = h - \\tfrac{1}{2}g\\,t^2 \\qquad t_q = \\sqrt{\\frac{2h}{g}} \\qquad A = v_0\\sqrt{\\frac{2h}{g}}$$',
      html: 'Note que aumentar $v_0$ <strong>não muda o tempo de queda</strong> $t_q$, mas aumenta proporcionalmente o alcance $A$!'
    },
    {
      titulo: 'Módulo da Velocidade no Impacto',
      eq: '$$v_{\\text{solo}} = \\sqrt{v_0^2 + v_y^2} = \\sqrt{v_0^2 + 2gh}$$',
      html: 'O projétil chega ao solo sempre inclinado, pois $v_x = v_0 > 0$ continua presente até o toque final.'
    }
  ],
  parametros: [
    { nome: 'Altura $h$', faixa: '$10$ a $125\\,\\text{m}$', efeito: 'Determina sozinha o tempo de voo $t_q = \\sqrt{2h/g}$.' },
    { nome: 'Velocidade $v_0$', faixa: '$5$ a $45\\,\\text{m/s}$', efeito: 'Multiplica o alcance $A$ mantendo $t_q$ inalterado.' }
  ],
  minucias: [
    { titulo: 'Vetores dinâmicos', desc: 'Os vetores $\\vec{v}_x$ (azul), $\\vec{v}_y$ (vermelho) e resultante $\\vec{v}$ (âmbar) são desenhados usando <code>CFIS.desenharSeta</code>, mantendo pontas triangulares nítidas durante todo o voo.' },
    { titulo: 'Comparação simultânea', desc: 'A projeção vertical coincide milimetricamente com uma esfera abandonada em queda livre ao lado da borda.' }
  ],
  experimentos: [
    { titulo: 'Invariância de $t_q$', desc: 'Com $h = 45\\,\\text{m}$, varie $v_0$ de $10$ para $40\\,\\text{m/s}$ e confirme que o tempo de queda permanece $3{,}00\\,\\text{s}$!' }
  ],
  errosComuns: [
    'Achar que lançar mais forte horizontalmente faz o objeto demorar mais para cair.',
    'Somar $v_0 + v_y$ algebricamente em vez de usar Pitágoras.'
  ],
  conexao: 'Aplicado em engenharia de transporte de minérios/correias, jatos d’água e lançamento de suprimentos.'
};

window.CFIS_LAB_SAIBAMAIS['M5:regua'] = {
  resumo: 'O <strong>Teste da Régua</strong> mede o seu <strong>tempo de reação humana</strong> ($t_r$) diretamente a partir da distância que a régua cai antes de você pinçá-la: quanto mais longe cai, maior o atraso entre o estímulo visual e o comando muscular!',
  svg: '<svg viewBox="0 0 640 138" xmlns="http://www.w3.org/2000/svg" aria-label="Medição do tempo de reação pela queda livre da régua">' +
    '<rect x="6" y="6" width="628" height="126" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<rect x="110" y="22" width="28" height="94" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>' +
    '<line x1="110" y1="36" x2="124" y2="36" stroke="#92400E" stroke-width="1.5"/><line x1="110" y1="56" x2="124" y2="56" stroke="#92400E" stroke-width="1.5"/>' +
    '<line x1="110" y1="76" x2="124" y2="76" stroke="#92400E" stroke-width="1.5"/><line x1="110" y1="96" x2="124" y2="96" stroke="#92400E" stroke-width="1.5"/>' +
    '<line x1="158" y1="26" x2="158" y2="94" stroke="#B91C1C" stroke-width="2.6"/><polygon points="158,101 153,91 163,91" fill="#B91C1C"/>' +
    '<text x="172" y="66" font-size="11.5" font-weight="800" fill="#B91C1C">d (m)</text>' +
    '<text x="240" y="54" font-size="13" font-weight="800" fill="#00526B">d = ½ g tᵣ²  ⇒  tᵣ = √(2d / g)</text>' +
    '<text x="240" y="80" font-size="11.5" font-family="monospace" fill="#334155">d = 15 cm (0,15 m)  →  tᵣ ≈ 0,175 s (175 ms)</text>' +
    '<text x="240" y="102" font-size="11.5" font-family="monospace" fill="#475569">d = 25 cm (0,25 m)  →  tᵣ ≈ 0,226 s (226 ms)</text>' +
    '</svg>',
  svgLegenda: 'A relação é quadrática: um aumento modesto no tempo de reação faz a régua cair bem mais!',
  teoria: [
    {
      titulo: 'Inversão da Queda Livre',
      eq: '$$d = \\frac{1}{2}g\\,t_r^2 \\implies t_r = \\sqrt{\\frac{2d}{g}} \\qquad (d \\text{ em metros!})$$',
      html: 'Reações visuais humanas típicas variam entre $0{,}15\\,\\text{s}$ e $0{,}30\\,\\text{s}$ (atletas/pilotos ficam perto de $0{,}15$–$0{,}18\\,\\text{s}$; distração ou sono sobem facilmente acima de $0{,}50\\,\\text{s}$).'
    }
  ],
  parametros: [
    { nome: 'Botão Iniciar / Pegar', faixa: 'Tempo real', efeito: 'Dispara a queda após um atraso aleatório para impedir antecipação, convertendo a distância capturada em $t_r$.' }
  ],
  minucias: [
    { titulo: 'Atraso imprevisível', desc: 'A espera aleatória evita que você aperte no ritmo esperado (o que daria reação "falsa" perto de zero).' },
    { titulo: 'Unidade na fórmula', desc: 'A régua é lida em centímetros, mas a fórmula com $g = 9{,}8\\,\\text{m/s}^2$ exige $d$ em <strong>metros</strong> ($\div 100$).' }
  ],
  experimentos: [
    { titulo: 'Série de 5 medidas', desc: 'Faça 5 tentativas seguidas e leve os valores à sub-aba <strong>Medidas Repetidas</strong> do Laboratório de Dados para achar seu $\\bar{t}_r \\pm \\sigma_{\\bar{t}_r}$!' }
  ],
  errosComuns: [
    'Substituir $d$ em centímetros direto na fórmula com $g$ em $\\text{m/s}^2$.',
    'Achar que a régua mais pesada cairia mais rápido e encurtaria o tempo.'
  ],
  conexao: 'Diretamente ligado à distância de reação em segurança viária (M3 2.3): a $108\\,\\text{km/h}$ ($30\\,\\text{m/s}$), $0{,}5\\,\\text{s}$ de distração equivalem a $15\\,\\text{m}$ percorridos <em>antes</em> mesmo de tocar no freio!'
};
