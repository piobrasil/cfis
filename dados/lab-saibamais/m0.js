/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M0 (Metrologia)
   Bancadas: paquimetro, og, cubo, alvo
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M0:paquimetro'] = {
  resumo: 'Esta bancada reproduz dois instrumentos centrais da metrologia mecânica: o <strong>paquímetro universal com nônio de $0{,}05\\,\\text{mm}$</strong> (20 divisões) e o <strong>micrômetro externo de $0{,}01\\,\\text{mm}$</strong> (50 divisões no tambor). O objetivo é dominar não apenas o número lido, mas a lógica física do vernier, a incerteza instrumental e a conversão correta para o SI.',
  svg: '<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" aria-label="Princípio do nônio/vernier de 0,05 mm">' +
    '<rect x="6" y="6" width="628" height="153" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Princípio do Vernier (resolução = 1 mm / 20 = 0,05 mm)</text>' +
    '<line x1="44" y1="74" x2="584" y2="74" stroke="#334155" stroke-width="2.2"/>' +
    '<line x1="60" y1="48" x2="60" y2="74" stroke="#1E293B" stroke-width="2"/><text x="60" y="43" text-anchor="middle" font-size="10" font-family="monospace" fill="#1E293B">23 mm</text>' +
    '<line x1="200" y1="54" x2="200" y2="74" stroke="#1E293B" stroke-width="1.6"/>' +
    '<line x1="340" y1="54" x2="340" y2="74" stroke="#1E293B" stroke-width="1.6"/>' +
    '<line x1="480" y1="48" x2="480" y2="74" stroke="#1E293B" stroke-width="2"/><text x="480" y="43" text-anchor="middle" font-size="10" font-family="monospace" fill="#1E293B">26 mm</text>' +
    '<rect x="44" y="76" width="540" height="36" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.5"/>' +
    '<line x1="123" y1="76" x2="123" y2="100" stroke="#B91C1C" stroke-width="2.4"/><text x="123" y="110" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B91C1C">0</text>' +
    '<line x1="200" y1="76" x2="200" y2="102" stroke="#15803D" stroke-width="2.6"/><text x="200" y="110" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">coincide!</text>' +
    '<line x1="276" y1="76" x2="276" y2="96" stroke="#00526B" stroke-width="1.6"/>' +
    '<line x1="352" y1="76" x2="352" y2="96" stroke="#00526B" stroke-width="1.6"/>' +
    '<circle cx="200" cy="75" r="10" fill="none" stroke="#15803D" stroke-width="2" stroke-dasharray="3,2"/>' +
    '<text x="320" y="140" text-anchor="middle" font-size="11.5" font-weight="700" fill="#334155">Leitura = 23 mm (antes do zero) + N × 0,05 mm (traço coincidente na Lupa 3×)</text>' +
    '</svg>',
  svgLegenda: 'A coincidência de traços transforma uma pequena fração submilimétrica em um alinhamento visual nítido.',
  teoria: [
    {
      titulo: 'Resolução do Nônio (Paquímetro)',
      eq: '$$R = \\frac{e}{n} = \\frac{1\\,\\text{mm}}{20} = 0{,}05\\,\\text{mm} \\qquad L = L_{\\text{int}} + N \\cdot R$$',
      html: 'Onde $e = 1\\,\\text{mm}$ é a menor divisão da escala fixa e $n = 20$ é o número de divisões do nônio. Cada divisão do nônio mede $0{,}95\\,\\text{mm}$ (em escala simples) ou $1{,}95\\,\\text{mm}$ (dupla), gerando um atraso progressivo de $0{,}05\\,\\text{mm}$ por traço até coincidir exatamente no índice $N$.'
    },
    {
      titulo: 'Passo do Parafuso (Micrômetro)',
      eq: '$$R = \\frac{\\text{passo}}{n_{\\text{tambor}}} = \\frac{0{,}50\\,\\text{mm}}{50} = 0{,}01\\,\\text{mm} \\qquad L = L_{\\text{bainha}} + d \\cdot 0{,}01\\,\\text{mm}$$',
      html: 'A bainha marca milímetros inteiros (acima) e meios milímetros $0{,}5\\,\\text{mm}$ (abaixo). Cada volta completa do tambor avança $0{,}50\\,\\text{mm}$, divididos em $50$ marcas — ampliando a precisão em $5\\times$ sobre o paquímetro.'
    },
    {
      titulo: 'Incerteza Instrumental e Conversão ao SI',
      eq: '$$L = (23{,}45 \\pm 0{,}05)\\,\\text{mm} = (2{,}345 \\pm 0{,}005) \\times 10^{-2}\\,\\text{m}$$',
      html: 'Na prática didática, a incerteza é tomada como a menor divisão (resolução) ou metade dela dependendo do protocolo do laboratório. Ao converter $\\text{mm} \\to \\text{m}$, divida sempre por $10^3$ preservando os algarismos significativos até a casa da incerteza.'
    }
  ],
  parametros: [
    { nome: 'Instrumento', faixa: 'Paquímetro / Micrômetro', efeito: 'Alterna entre resolução de $0{,}05\\,\\text{mm}$ (nônio) e $0{,}01\\,\\text{mm}$ (bainha + tambor).' },
    { nome: 'Medida / Arraste direto', faixa: '$0$–$50\\,\\text{mm}$ (paq.) / $0$–$25\\,\\text{mm}$ (mic.)', efeito: 'Move os bicos/fuso e atualiza simultaneamente a escala principal, o nônio/tambor e a Lupa 3×.' },
    { nome: 'Botões de ajuste fino', faixa: '$\\pm 0{,}05$ ou $\\pm 0{,}01\\,\\text{mm}$', efeito: 'Permite avançar exatamente uma unidade de resolução para estudar o alinhamento de cada traço.' },
    { nome: 'Modo Desafio', faixa: 'Peças aleatórias', efeito: 'Oculta a leitura exata e valida sua resposta com tolerância estrita compatível com a resolução.' }
  ],
  minucias: [
    { titulo: 'Por que existe a Lupa 3×', desc: 'Em leituras reais, o erro de paralaxe acontece quando o olho não está perpendicular à escala. A lupa amplia exatamente a região do traço coincidente.' },
    { titulo: 'Zero do nônio vs. zero da escala', desc: 'Sempre conte os milímetros inteiros à ESQUERDA do zero do nônio — nunca do canto físico do cursor.' },
    { titulo: 'Armadilha do meio milímetro no micrômetro', desc: 'Verifique se a marca inferior de $0{,}5\\,\\text{mm}$ na bainha já ficou visível antes de somar as divisões do tambor.' },
    { titulo: 'Algarismos significativos', desc: 'Mesmo uma leitura exata como $12\\,\\text{mm}$ num paquímetro de $0{,}05\\,\\text{mm}$ deve ser escrita como $12{,}00\\,\\text{mm}$ (zeros à direita são significativos!).' }
  ],
  experimentos: [
    { titulo: 'Caça ao alinhamento', desc: 'Coloque o paquímetro em $15{,}00\\,\\text{mm}$ e dê cliques de $+0{,}05\\,\\text{mm}$ observando na Lupa qual traço do nônio “salta” para o alinhamento.' },
    { titulo: 'Virada de volta no micrômetro', desc: 'No micrômetro, vá de $4{,}48\\,\\text{mm}$ a $4{,}52\\,\\text{mm}$ e veja a marca de $0{,}5\\,\\text{mm}$ surgir enquanto o tambor cruza o zero.' },
    { titulo: 'Treino de precisão', desc: 'No modo Desafio, acerte $5$ leituras seguidas convertendo pelo menos duas mentalmente para metros.' }
  ],
  errosComuns: [
    'Ler o traço inteiro da escala fixa mais <em>próximo</em> do zero do nônio em vez do último traço <strong>antes</strong> dele.',
    'Esquecer de somar $0{,}50\\,\\text{mm}$ no micrômetro quando a linha inferior da bainha já apareceu.',
    'Omitir os zeros finais (escrever $23{,}4\\,\\text{mm}$ em vez de $23{,}40\\,\\text{mm}$).'
  ],
  conexao: 'Dominar resolução e incerteza é a base de todo o <strong>Laboratório de Dados</strong> (propagação de erros) e da tolerância dimensional em peças industriais (ajustes eixo-furo).'
};

window.CFIS_LAB_SAIBAMAIS['M0:og'] = {
  resumo: 'A <strong>notação científica</strong> ($a \\times 10^n$) e a <strong>ordem de grandeza</strong> ($10^{n}$ ou $10^{n+1}$) permitem comparar desde o raio de um núcleo atômico ($\\sim 10^{-15}\\,\\text{m}$) até a distância entre galáxias ($\\sim 10^{24}\\,\\text{m}$) — um intervalo de quase $40$ ordens de grandeza!',
  svg: '<svg viewBox="0 0 640 140" xmlns="http://www.w3.org/2000/svg" aria-label="Critério da média geométrica sqrt(10) na ordem de grandeza">' +
    '<rect x="6" y="6" width="628" height="128" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Critério logarítmico para arredondar a mantissa a ∈ [1, 10)</text>' +
    '<line x1="56" y1="78" x2="584" y2="78" stroke="#334155" stroke-width="2.5"/>' +
    '<rect x="56" y="64" width="264" height="28" fill="rgba(0,82,107,0.16)" rx="4"/>' +
    '<rect x="320" y="64" width="264" height="28" fill="rgba(217,119,6,0.20)" rx="4"/>' +
    '<line x1="320" y1="48" x2="320" y2="104" stroke="#B91C1C" stroke-width="2.8" stroke-dasharray="4,3"/>' +
    '<text x="56" y="114" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">1 (10⁰)</text>' +
    '<text x="320" y="43" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#B91C1C">√10 ≈ 3,16 (10⁰·⁵)</text>' +
    '<text x="584" y="114" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#B45309">10 (10¹)</text>' +
    '<text x="188" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">OG = 10ⁿ</text>' +
    '<text x="452" y="82" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">OG = 10ⁿ⁺¹</text>' +
    '</svg>',
  svgLegenda: 'Na escala logarítmica, o ponto médio entre 1 e 10 não é 5,5, mas sim √10 ≈ 3,16!',
  teoria: [
    {
      titulo: 'Por que √10 ≈ 3,16 e não 5,0?',
      eq: '$$\\log_{10}(a) = 0{,}5 \\iff a = 10^{0{,}5} = \\sqrt{10} \\approx 3{,}162$$',
      html: 'A ordem de grandeza mede distância em <strong>escala logarítmica</strong>. Como $\\log_{10}(1)=0$ e $\\log_{10}(10)=1$, o ponto exatamente equidistante é $10^{0{,}5}=\\sqrt{10}$. Assim, $3{,}0 \\times 10^5$ está mais perto de $10^5$ do que de $10^6$, enquanto $3{,}5 \\times 10^5$ já está mais perto de $10^6$!'
    },
    {
      titulo: 'Notação Científica Canônica',
      eq: '$$x = a \\times 10^{n}, \\qquad 1 \\le |a| < 10,\\; n \\in \\mathbb{Z}$$',
      html: 'Mover a vírgula $k$ casas para a <strong>esquerda</strong> soma $+k$ ao expoente; mover para a <strong>direita</strong> subtrai $k$. Os prefixos do SI (nano $10^{-9}$, micro $10^{-6}$, mili $10^{-3}$, quilo $10^3$, mega $10^6$, giga $10^9$) organizam múltiplos de $10^3$.'
    }
  ],
  parametros: [
    { nome: 'Mantissa $a$', faixa: '$1{,}00$ a $9{,}95$', efeito: 'Desloca o marcador sobre a régua logarítmica atravessando o limiar $\\sqrt{10} \\approx 3{,}16$.' },
    { nome: 'Expoente $n$', faixa: '$-15$ a $+24$', efeito: 'Percorre a escala cósmica desde o núcleo atômico ($\\text{fm}$) até distâncias intergalácticas.' },
    { nome: 'Presets de Escala', faixa: 'Átomo, Célula, Humano, Terra, Sol', efeito: 'Carrega exemplos reais para calibrar a intuição física de tamanhos.' }
  ],
  minucias: [
    { titulo: 'Diferença entre critérios', desc: 'Alguns livros usam $5{,}5$ (média aritmética); na Física universitária e neste curso adotamos $\\sqrt{10} \\approx 3{,}16$ (média geométrica exata em base 10).' },
    { titulo: 'Escala de prefixos SI', desc: 'Nem todo expoente possui prefixo dedicado: por exemplo, $10^2$ é hecto e $10^{-2}$ é centi, mas fora de $[-3, 3]$ os prefixos saltam de 3 em 3.' }
  ],
  experimentos: [
    { titulo: 'Teste do limiar', desc: 'Arraste a mantissa devagar de $3{,}10$ para $3{,}20$ com $n = 6$ e veja a ordem de grandeza saltar de $10^6$ para $10^7$.' },
    { titulo: 'Estimativa de Fermi', desc: 'Estime quantas células humanas enfileiradas cabem em $1\\,\\text{m}$ dividindo as ordens de grandeza dos presets.' }
  ],
  errosComuns: [
    'Usar mantissa fora de $[1, 10)$, como $45 \\times 10^3$, e comparar $45$ diretamente com $3{,}16$.',
    'Erros de sinal em expoentes negativos: $10^{-5}$ é <strong>dez vezes maior</strong> que $10^{-6}$, e não menor!'
  ],
  conexao: 'Estimativas de ordem de grandeza são indispensáveis para checar rapidamente se a resposta de um cálculo de engenharia (M1–M9) é fisicamente plausível.'
};

window.CFIS_LAB_SAIBAMAIS['M0:cubo'] = {
  resumo: 'Por que $1\\,\\text{m}^3 = 1\\,000\\,\\text{L}$ e não $100\\,\\text{L}$? Esta bancada torna o fator <strong>cúbico</strong> ($L^3$) visualmente inesquecível exibindo um cubo de aresta ajustável $a$ com grade $10 \\times 10$ e um cubinho unitário destacado representando exatamente $1/1\\,000$ do volume total.',
  svg: '<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" aria-label="Conversão linear, área e volume">' +
    '<rect x="6" y="6" width="628" height="153" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Como o fator de escala se propaga em 1D, 2D e 3D</text>' +
    '<line x1="60" y1="88" x2="180" y2="88" stroke="#00526B" stroke-width="4"/><text x="120" y="114" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">1D: × 10</text><text x="120" y="130" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">1 m = 10 dm</text>' +
    '<rect x="260" y="54" width="76" height="60" fill="rgba(217,119,6,0.2)" stroke="#D97706" stroke-width="2.5"/><text x="298" y="130" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">1 m² = 100 dm²</text><text x="298" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">2D: × 10²</text>' +
    '<polygon points="462,64 522,64 522,114 462,114" fill="rgba(21,128,61,0.25)" stroke="#15803D" stroke-width="2"/>' +
    '<polygon points="462,64 486,46 546,46 522,64" fill="rgba(21,128,61,0.14)" stroke="#15803D" stroke-width="2"/>' +
    '<polygon points="522,64 546,46 546,96 522,114" fill="rgba(21,128,61,0.36)" stroke="#15803D" stroke-width="2"/>' +
    '<text x="504" y="132" text-anchor="middle" font-size="10" font-family="monospace" fill="#475569">1 m³ = 1000 dm³ (L)</text><text x="492" y="94" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">× 10³</text>' +
    '</svg>',
  svgLegenda: 'Ao multiplicar cada aresta por k, a área cresce por k² e o volume cresce por k³.',
  teoria: [
    {
      titulo: 'Equivalência Oficial m³ ↔ L ↔ cm³',
      eq: '$$1\\,\\text{m}^3 = 1\\,000\\,\\text{dm}^3 = 1\\,000\\,\\text{L} = 10^6\\,\\text{cm}^3 = 10^6\\,\\text{mL}$$',
      html: 'Por definição, $1\\,\\text{L} = 1\\,\\text{dm}^3$ (um cubo de $10\\,\\text{cm}$ de aresta). Em $1\\,\\text{m}$ cabem $10$ cubos de $1\\,\\text{dm}$ ao longo do comprimento, $10$ na largura e $10$ na altura: $10 \\times 10 \\times 10 = 1\\,000\\,\\text{L}$.'
    },
    {
      titulo: 'Densidade e Massa de Água',
      eq: '$$\\rho = \\frac{m}{V} \\implies m = \\rho\\,V \\qquad (\\rho_{\\text{água}} \\approx 1\\,000\\,\\text{kg/m}^3 = 1\\,\\text{kg/L})$$',
      html: 'Cada $1\\,\\text{L}$ de água pura equivale a cerca de $1\\,\\text{kg}$ de massa — e um tanque de apenas $1\\,\\text{m}^3$ cheio já comporta **$1\\,\\text{tonelada}$**!'
    }
  ],
  parametros: [
    { nome: 'Aresta $a$', faixa: '$0{,}1$ a $2{,}0\\,\\text{m}$', efeito: 'Recalcula $A = 6a^2$, $V = a^3$, capacidade em litros e massa de água.' },
    { nome: 'Enchimento', faixa: '$0\\%$ a $100\\%$', efeito: 'Eleva o nível do líquido em perspectiva isométrica mostrando o volume real ocupado.' }
  ],
  minucias: [
    { titulo: 'O cubinho 1/1.000', desc: 'O cubinho laranja no canto frontal superior direito ocupa $0{,}1a \\times 0{,}1a \\times 0{,}1a = 0{,}001\\,a^3$, representando visualmente $1\\,\\text{L}$ quando $a = 1\\,\\text{m}$.' },
    { titulo: 'Dobrar a aresta multiplica o volume por 8', desc: 'Compare $a = 1{,}0\\,\\text{m}$ ($1\\,000\\,\\text{L}$) com $a = 2{,}0\\,\\text{m}$ ($8\\,000\\,\\text{L}$): o fator é $2^3 = 8$, nunca $2$.' }
  ],
  experimentos: [
    { titulo: 'Teste da caixa d’água', desc: 'Ajuste $a = 1{,}0\\,\\text{m}$ e $50\\%$ de enchimento e confira o volume ($500\\,\\text{L}$) e a massa ($500\\,\\text{kg}$).' },
    { titulo: 'Fator cúbico', desc: 'Dobre a aresta de $0{,}5\\,\\text{m}$ ($125\\,\\text{L}$) para $1{,}0\\,\\text{m}$ ($1\\,000\\,\\text{L}$) e valide $1000/125 = 8 = 2^3$.' }
  ],
  errosComuns: [
    'Converter $1\\,\\text{m}^2$ em $100\\,\\text{cm}^2$ (esquece de elevar $100$ ao quadrado: o certo é $10^4\\,\\text{cm}^2$).',
    'Converter $1\\,\\text{m}^3$ em $100\\,\\text{L}$ ou $100\\,\\text{cm}^3$.'
  ],
  conexao: 'Essencial em reservatórios, vazão hidráulica, projetos estruturais e análise de massa específica em todo o curso.'
};

window.CFIS_LAB_SAIBAMAIS['M0:alvo'] = {
  resumo: 'O clássico <strong>Alvo Metrológico</strong> separa visualmente dois conceitos que costumam ser confundidos: <strong>exatidão</strong> (proximidade da média ao valor verdadeiro) e <strong>precisão</strong> (repetibilidade / baixa dispersão entre os disparos).',
  svg: '<svg viewBox="0 0 640 160" xmlns="http://www.w3.org/2000/svg" aria-label="Matriz 2x2 de exatidão e precisão">' +
    '<rect x="6" y="6" width="628" height="148" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<g transform="translate(95,78)"><circle r="44" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><circle r="24" fill="none" stroke="#94A3B8"/><circle r="6" fill="#00526B"/>' +
    '<circle cx="-2" cy="-2" r="3" fill="#15803D"/><circle cx="3" cy="-1" r="3" fill="#15803D"/><circle cx="-1" cy="4" r="3" fill="#15803D"/><circle cx="2" cy="3" r="3" fill="#15803D"/>' +
    '<text y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Exato &amp; Preciso</text></g>' +
    '<g transform="translate(245,78)"><circle r="44" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><circle r="24" fill="none" stroke="#94A3B8"/><circle r="6" fill="#00526B"/>' +
    '<circle cx="20" cy="-18" r="3" fill="#D97706"/><circle cx="23" cy="-14" r="3" fill="#D97706"/><circle cx="17" cy="-13" r="3" fill="#D97706"/><circle cx="21" cy="-20" r="3" fill="#D97706"/>' +
    '<text y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Preciso (viés!)</text></g>' +
    '<g transform="translate(395,78)"><circle r="44" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><circle r="24" fill="none" stroke="#94A3B8"/><circle r="6" fill="#00526B"/>' +
    '<circle cx="-22" cy="-12" r="3" fill="#0284C7"/><circle cx="22" cy="14" r="3" fill="#0284C7"/><circle cx="14" cy="-20" r="3" fill="#0284C7"/><circle cx="-14" cy="18" r="3" fill="#0284C7"/>' +
    '<text y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0284C7">Exato (média)</text></g>' +
    '<g transform="translate(545,78)"><circle r="44" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/><circle r="24" fill="none" stroke="#94A3B8"/><circle r="6" fill="#00526B"/>' +
    '<circle cx="-26" cy="-18" r="3" fill="#B91C1C"/><circle cx="-6" cy="-28" r="3" fill="#B91C1C"/><circle cx="-12" cy="4" r="3" fill="#B91C1C"/><circle cx="-29" cy="-4" r="3" fill="#B91C1C"/>' +
    '<text y="60" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Nenhum dos dois</text></g>' +
    '</svg>',
  svgLegenda: 'O vetor vermelho do centro até o centroide mede o erro sistemático (viés); o raio da nuvem mede o erro aleatório (dispersão).',
  teoria: [
    {
      titulo: 'Erro Sistemático (Viés) vs. Erro Aleatório',
      eq: '$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^n x_i \\qquad s = \\sqrt{\\frac{\\sum_{i=1}^n (x_i - \\bar{x})^2}{n - 1}} \\qquad \\sigma_{\\bar{x}} = \\frac{s}{\\sqrt{n}}$$',
      html: '<strong>Erro sistemático</strong> desloca todas as leituras na mesma direção (ex.: balança descalibrada, erro de zero) e <em>não</em> some repetindo medidas. <strong>Erro aleatório</strong> espalha as leituras em torno da média e sua incerteza diminui com $1/\\sqrt{n}$!'
    },
    {
      titulo: 'Estratégia de Correção',
      eq: '$$\\text{Viés} = \\bar{x} - x_{\\text{ref}} \\qquad \\text{Precisão} \\uparrow \\iff s \\downarrow$$',
      html: 'Para reduzir viés: calibre o instrumento ou zere o ponto de partida. Para aumentar precisão: melhore o procedimento, evite vibrações e aumente o número de repetições $n$.'
    }
  ],
  parametros: [
    { nome: 'Botões de Cenário', faixa: '4 regimes clássicos', efeito: 'Alterna os 4 quadrantes (Exato & Preciso, Só Preciso, Só Exato, Nenhum).' },
    { nome: 'Disparar / Nova Série', faixa: 'Amostra aleatória', efeito: 'Recalcula média (centroide), vetor de viés (seta vermelha) e dispersão.' }
  ],
  minucias: [
    { titulo: 'Vetor de viés', desc: 'A seta vermelha parte exatamente do centro verdadeiro do alvo até o centroide dos tiros — quanto menor ela for, maior a exatidão.' },
    { titulo: 'Repetir não corrige descalibração', desc: 'No modo "Preciso (não exato)", atirar 100 vezes só torna o agrupamento mais confiante em torno do ponto errado!' }
  ],
  experimentos: [
    { titulo: 'Compare média e dispersão', desc: 'Alterne entre "Preciso com viés" e "Exato com dispersão" e compare o tamanho do vetor vermelho e o espalhamento da nuvem.' }
  ],
  errosComuns: [
    'Usar "preciso" e "exato" como sinônimos em relatórios técnicos.',
    'Achar que aumentar o número de medidas corrige um instrumento mal calibrado.'
  ],
  conexao: 'Aplicado diretamente na sub-aba <strong>Medidas Repetidas</strong> do Laboratório de Dados em todas as bancadas experimentais (M0–M9).'
};
