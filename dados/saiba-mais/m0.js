/* =========================================================================
   CFIS — Saiba Mais • Módulo M0: SI, Ordem de Grandeza & Metrologia
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m0 = {
    codigo: 'M0',
    unidade: 'Unidade 1',
    titulo: 'Introdução à Física, SI, Ordem de Grandeza & Metrologia',
    subtitulo: 'Aprenda a falar a língua universal da Engenharia: grandezas e unidades do SI, potências de 10, estimativas de ordem de grandeza, conversões compostas e incerteza experimental.',
    arquivoModulo: 'modulos/m0-metrologia.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 5 • Fundamentos',
        tituloCurto: 'Grandezas & Método',
        titulo: 'Grandezas Físicas & Método Científico',
        resumoExpandido:
          'Uma <strong>grandeza física</strong> é qualquer propriedade mensurável (comprimento, massa, tempo, temperatura). Na Física e na Engenharia, um número solto não significa nada: toda medida é sempre um <strong>valor numérico multiplicado por uma unidade</strong> ($G = \\{\\text{valor}\\} \\times [\\text{unidade}]$). O método científico conecta observação, modelagem matemática e validação experimental.',
        introducao:
          '<p>Se alguém disser “a barra mede 5”, você não sabe se ela cabe no seu bolso ($5\\,\\mathrm{cm}$), na sala ($5\\,\\mathrm{m}$) ou se é maior que uma quadra. A unidade dá significado físico ao número.</p>' +
          '<p>Na Engenharia, esquecer ou misturar unidades não é apenas perder ponto em prova — já causou perdas bilionárias, como a sonda <em>Mars Climate Orbiter</em> (NASA, 1999), perdida porque um software usava libras-força e outro esperava newtons.</p>',
        ponteMatematica: [
          '<strong>Unidade se comporta como letra na álgebra:</strong> você só pode somar ou subtrair medidas com a <em>mesma</em> unidade ($2\\,\\mathrm{m} + 3\\,\\mathrm{m} = 5\\,\\mathrm{m}$). Não existe $2\\,\\mathrm{m} + 3\\,\\mathrm{s}$.',
          '<strong>Na multiplicação e divisão, as unidades também se multiplicam/dividem:</strong> $\\dfrac{10\\,\\mathrm{m}}{2\\,\\mathrm{s}} = 5\\,\\mathrm{m/s}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 215" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Ciclo do método científico e anatomia de uma medida">' +
            '<defs>' +
              '<marker id="m0s-arr" viewBox="0 0 10 10" refX="2.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 z" fill="#00526B"/></marker>' +
            '</defs>' +
            '<rect x="6" y="6" width="668" height="203" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">O ciclo da Física Experimental e da Engenharia</text>' +
            '<rect x="34" y="62" width="166" height="84" rx="10" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/>' +
            '<text x="117" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">1. OBSERVAR &amp; MEDIR</text>' +
            '<text x="117" y="108" text-anchor="middle" font-size="10.2" fill="#334155">número + unidade + erro</text>' +
            '<text x="117" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#00526B">Ex.: L = 1,240 ± 0,005 m</text>' +
            '<path d="M204 104 L250 104" stroke="#00526B" stroke-width="2.4" marker-end="url(#m0s-arr)"/>' +
            '<rect x="256" y="62" width="168" height="84" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="340" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">2. MODELAR</text>' +
            '<text x="340" y="108" text-anchor="middle" font-size="10.2" fill="#334155">equações &amp; hipóteses</text>' +
            '<text x="340" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#B45309">G = {valor} × [unidade]</text>' +
            '<path d="M428 104 L474 104" stroke="#00526B" stroke-width="2.4" marker-end="url(#m0s-arr)"/>' +
            '<rect x="480" y="62" width="166" height="84" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="563" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#15803D">3. VALIDAR NO LAB</text>' +
            '<text x="563" y="108" text-anchor="middle" font-size="10.2" fill="#334155">testar previsões</text>' +
            '<text x="563" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#15803D">compatível com o erro?</text>' +
            '<path d="M563 148 C563 188, 117 188, 117 150" fill="none" stroke="#00526B" stroke-width="1.8" stroke-dasharray="6,4" marker-end="url(#m0s-arr)"/>' +
            '<text x="340" y="196" text-anchor="middle" font-size="10" font-weight="700" fill="#00526B">Se o experimento divergir além da incerteza, aprimora-se o modelo!</text>' +
          '</svg>',
        legendaSvg: 'Na Engenharia, uma lei física só vale quando suas previsões concordam com os dados medidos dentro da faixa de incerteza.',
        deducao: {
          titulo: 'Passo a passo: como interpretar e verificar uma medida física',
          condicao: 'toda medição real possui uma unidade explícita.',
          passos: [
            {
              titulo: 'Identifique o valor e a unidade',
              eq: '$$G = \\{\\text{valor numérico}\\} \\times [\\text{unidade}]$$',
              explicacao: 'Exemplo: $m = 2{,}5\\,\\mathrm{kg}$ significa $2{,}5$ vezes o padrão de $1$ quilograma.'
            },
            {
              titulo: 'Troque a unidade por uma equivalente (fator de conversão = 1)',
              eq: '$$2{,}5\\,\\mathrm{kg} = 2{,}5 \\times \\left(1000\\,\\mathrm{g}\\right) = 2500\\,\\mathrm{g}$$',
              explicacao: 'A grandeza física real (a massa do objeto) não mudou! Quando a unidade fica $1000\\times$ menor ($\\mathrm{kg} \\to \\mathrm{g}$), o número fica $1000\\times$ maior.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Ao medir uma peça metálica, um estudante anota apenas “$12{,}4$”. O que falta para que seja uma grandeza física completa?',
          solucao: 'Falta a <strong>unidade</strong> (ex.: $\\mathrm{mm}$ ou $\\mathrm{cm}$) e, em laboratório, a <strong>incerteza</strong> do instrumento (ex.: $12{,}40 \\pm 0{,}05\\,\\mathrm{mm}$). Sem unidade não há como distinguir $12{,}4\\,\\mathrm{mm}$ de $12{,}4\\,\\mathrm{cm}$!'
        },
        simbolos: [
          { simbolo: '$G$', nome: 'Grandeza física', detalhe: 'Propriedade que pode ser medida' },
          { simbolo: '$\\{\\text{valor}\\}$', nome: 'Medida numérica', detalhe: 'Escalar real (ex.: $12{,}4$)' },
          { simbolo: '$[\\text{unidade}]$', nome: 'Padrão de comparação', detalhe: 'Ex.: $\\mathrm{m}$, $\\mathrm{kg}$, $\\mathrm{s}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Aeroespacial — Mars Climate Orbiter (1999)',
            texto: 'A sonda custou cerca de US$ 125 milhões e entrou na atmosfera de Marte baixa demais por um erro de conversão entre $\\mathrm{lbf\\cdot s}$ e $\\mathrm{N\\cdot s}$ (fator de $4{,}45\\times$).'
          },
          {
            titulo: 'Aviação — Gimli Glider (1983)',
            texto: 'Um Boeing 767 ficou sem combustível em voo porque o abastecimento foi calculado em libras em vez de quilogramas ($1\\,\\mathrm{kg} \\approx 2{,}205\\,\\mathrm{lb}$).'
          }
        ],
        historia:
          'Até a Revolução Francesa, cada cidade e profissão tinha seu próprio “pé”, “palmo” ou “libra”. O desejo de criar padrões universais — válidos “para todos os tempos, para todos os povos” — deu origem ao sistema métrico decimal em 1799.',
        errosComuns: [
          '<strong>Escrever resposta sem unidade:</strong> em Engenharia, “$v = 12$” está incompleto — é $12\\,\\mathrm{m/s}$, $12\\,\\mathrm{km/h}$ ou $12\\,\\mathrm{cm/s}$?',
          '<strong>Somar grandezas em unidades diferentes:</strong> converta sempre antes de somar ($1\\,\\mathrm{m} + 50\\,\\mathrm{cm} = 1{,}5\\,\\mathrm{m}$, nunca $51$).'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 5 • Padronização Global',
        tituloCurto: 'SI & Prefixos',
        titulo: 'Sistema Internacional (SI) & Prefixos',
        resumoExpandido:
          'O <strong>Sistema Internacional de Unidades (SI)</strong> define <strong>7 grandezas de base</strong> (com destaque na Mecânica para $\\mathrm{m}$, $\\mathrm{kg}$ e $\\mathrm{s}$). Para lidar tanto com escalas microscópicas quanto gigantescas sem escrever dezenas de zeros, usamos <strong>prefixos de potência de 10</strong> (como $\\mathrm{G}$, $\\mathrm{M}$, $\\mathrm{k}$, $\\mathrm{m}$, $\\mu$ e $\\mathrm{n}$).',
        introducao:
          '<p>Um fio de cabelo tem cerca de $0{,}00007\\,\\mathrm{m}$, enquanto a distância entre duas cidades é $120000\\,\\mathrm{m}$. Escrever tantos zeros dá margem a erros graves.</p>' +
          '<p>Os prefixos do SI são simplesmente apelidos para potências de 10: $\\mathrm{k}$ (quilo) vale $10^3 = 1000$, $\\mathrm{m}$ (mili) vale $10^{-3} = 0{,}001$, $\\mu$ (micro) vale $10^{-6}$, e assim por diante.</p>',
        ponteMatematica: [
          '<strong>Expoente positivo ($10^n$):</strong> desloca a vírgula $n$ casas para a <em>direita</em> ($10^3 = 1000$).',
          '<strong>Expoente negativo ($10^{-n}$):</strong> desloca a vírgula $n$ casas para a <em>esquerda</em> ($10^{-3} = 0{,}001$).',
          '<strong>Produto e divisão de potências de 10:</strong> $10^a \\cdot 10^b = 10^{a+b}$ e $\\dfrac{10^a}{10^b} = 10^{a-b}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Escala de prefixos do Sistema Internacional de nano a giga">' +
            '<rect x="6" y="6" width="668" height="183" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Escala de prefixos do SI (cada salto principal vale 10³ = 1 000×)</text>' +
            '<line x1="50" y1="100" x2="630" y2="100" stroke="#334155" stroke-width="2.6"/>' +
            '<circle cx="70" cy="100" r="7" fill="#B91C1C"/><text x="70" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#B91C1C">n (nano)</text><text x="70" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10⁻⁹</text><text x="70" y="142" text-anchor="middle" font-size="9" fill="#64748B">transistor</text>' +
            '<circle cx="160" cy="100" r="7" fill="#D97706"/><text x="160" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">μ (micro)</text><text x="160" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10⁻⁶</text><text x="160" y="142" text-anchor="middle" font-size="9" fill="#64748B">bactéria</text>' +
            '<circle cx="250" cy="100" r="7" fill="#D97706"/><text x="250" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">m (mili)</text><text x="250" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10⁻³</text><text x="250" y="142" text-anchor="middle" font-size="9" fill="#64748B">folha / pino</text>' +
            '<circle cx="340" cy="100" r="10" fill="#00526B"/><text x="340" y="74" text-anchor="middle" font-size="12.5" font-weight="900" fill="#00526B">UNIDADE</text><text x="340" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="800" fill="#00526B">10⁰ = 1</text><text x="340" y="142" text-anchor="middle" font-size="9" fill="#00526B">m, s, g, N, W</text>' +
            '<circle cx="430" cy="100" r="7" fill="#15803D"/><text x="430" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">k (quilo)</text><text x="430" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10³</text><text x="430" y="142" text-anchor="middle" font-size="9" fill="#64748B">estrada</text>' +
            '<circle cx="520" cy="100" r="7" fill="#15803D"/><text x="520" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">M (mega)</text><text x="520" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10⁶</text><text x="520" y="142" text-anchor="middle" font-size="9" fill="#64748B">usina (MW)</text>' +
            '<circle cx="610" cy="100" r="7" fill="#00526B"/><text x="610" y="76" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">G (giga)</text><text x="610" y="124" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">10⁹</text><text x="610" y="142" text-anchor="middle" font-size="9" fill="#64748B">dados / GPa</text>' +
            '<text x="340" y="172" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Atenção: maiúsculas e minúsculas mudam tudo! m (mili = 10⁻³) ≠ M (mega = 10⁶)</text>' +
          '</svg>',
        legendaSvg: 'Na Engenharia, prefira sempre múltiplos de $10^3$ (notação de engenharia). Note a exceção do $\\mathrm{cm}$ ($10^{-2}\\,\\mathrm{m}$), muito usado em réguas.',
        deducao: {
          titulo: 'Passo a passo: substituindo o prefixo pela potência de 10',
          condicao: 'toda conversão entre prefixos troca o símbolo pela potência equivalente.',
          passos: [
            {
              titulo: 'Escreva a medida original com o prefixo',
              eq: '$$I = 250\\,\\mathrm{mA}$$',
              explicacao: 'Queremos saber quanto vale $250$ miliampères em ampères ($\\mathrm{A}$).'
            },
            {
              titulo: 'Troque o prefixo $\\mathrm{m}$ por $10^{-3}$',
              eq: '$$I = 250 \\times 10^{-3}\\,\\mathrm{A} = 0{,}250\\,\\mathrm{A}$$',
              explicacao: 'Deslocamos a vírgula $3$ casas para a esquerda e obtemos o valor diretamente na unidade base.'
            },
            {
              titulo: 'Regra de ouro: se a unidade muda de tamanho, o número compensa',
              eq: '$$1{,}5\\,\\mathrm{km} = 1{,}5 \\times 10^3\\,\\mathrm{m} = 1500\\,\\mathrm{m}$$',
              explicacao: 'Atenção: na massa, a unidade de base do SI é o <strong>quilograma ($\\mathrm{kg}$)</strong> — já vem com o prefixo “k”!'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Converta uma densidade de $\\rho = 2{,}7\\,\\mathrm{g/cm^3}$ (alumínio) para o SI ($\\mathrm{kg/m^3}$).',
          solucao: 'Como $1\\,\\mathrm{g/cm^3} = 1\\,000\\,\\mathrm{kg/m^3}$, temos $\\rho = 2{,}7 \\times 10^3 = \\mathbf{2\\,700\\,\\mathrm{kg/m^3}}$.'
        },
        simbolos: [
          { simbolo: '$\\mathrm{m, kg, s}$', nome: 'Base da Mecânica', detalhe: 'Comprimento, massa e tempo' },
          { simbolo: '$\\mathrm{A, K}$', nome: 'Elétrica e Térmica', detalhe: 'Corrente elétrica e temperatura' },
          { simbolo: '$\\mathrm{mol, cd}$', nome: 'Matéria e Luz', detalhe: 'Quantidade de matéria e intens. luminosa' },
          { simbolo: '$\\mathrm{c}=10^{-2}$', nome: 'Centi (exceção útil)', detalhe: '$1\\,\\mathrm{m} = 100\\,\\mathrm{cm}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Engenharia Civil e Mecânica (MPa e GPa)',
            texto: 'A resistência do concreto é medida em megapascals ($\\sim 30\\,\\mathrm{MPa}$); o módulo de elasticidade do aço está na faixa de $200\\,\\mathrm{GPa}$.'
          },
          {
            titulo: 'Microeletrônica (nm e μm)',
            texto: 'Transistores modernos têm dimensões de poucos nanômetros ($\\sim 3\\,\\mathrm{nm}$), enquanto o diâmetro de um fio de cobre fino mede centenas de micrômetros.'
          }
        ],
        historia:
          'Em <strong>2019</strong>, o SI passou pela maior revisão de sua história: todas as 7 unidades de base deixaram de depender de objetos físicos (como o antigo cilindro de platina-irídio do quilograma em Paris) e passaram a ser definidas por <strong>constantes fundamentais da natureza</strong> (como $c$, $h$ e $e$).',
        errosComuns: [
          '<strong>Confundir $\\mathrm{m}$ (mili, $10^{-3}$) com $\\mathrm{M}$ (mega, $10^{6}$):</strong> é um erro de <strong>1 bilhão de vezes</strong> ($10^9$)!',
          '<strong>Usar grama ($\\mathrm{g}$) no lugar de quilograma ($\\mathrm{kg}$) em $F = m a$:</strong> para obter força em newtons ($\\mathrm{N}$), a massa deve estar em $\\mathrm{kg}$.'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 5 • Estimativas Rápidas',
        tituloCurto: 'Notação & Ordem de Grandeza',
        titulo: 'Notação Científica & Ordem de Grandeza',
        resumoExpandido:
          'A <strong>notação científica</strong> padroniza qualquer número na forma $N = a \\times 10^n$, com $1 \\le |a| < 10$ e $n$ inteiro. Já a <strong>ordem de grandeza (OG)</strong> arredonda o número para a <strong>potência de 10 mais próxima</strong> — e o ponto de corte exato não é $5$, e sim <strong>$\\sqrt{10} \\approx 3{,}16$</strong>!',
        introducao:
          '<p>Na Engenharia, antes de acreditar no número da calculadora, você precisa checar se a resposta “faz sentido”: uma ponte tem ordem de $10^2\\,\\mathrm{m}$ ou $10^6\\,\\mathrm{m}$? Um prédio pesa $10^7\\,\\mathrm{kg}$ ou $10^2\\,\\mathrm{kg}$?</p>' +
          '<p>A ordem de grandeza treina esse “faro numérico” (problemas de Fermi) em segundos.</p>',
        ponteMatematica: [
          '<strong>Por que o corte é $\\sqrt{10} \\approx 3{,}16$ e não $5$?</strong> Porque na escala de potências de 10 (escala logarítmica), o meio entre $10^0 = 1$ e $10^1 = 10$ é $10^{0{,}5} = \\sqrt{10} \\approx 3{,}16$.',
          '<strong>Conferência rápida:</strong> $\\log_{10}(3{,}16) \\approx 0{,}5$, exatamente a metade entre $0$ e $1$!'
        ],
        svg:
          '<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reta logarítmica mostrando o ponto de corte raiz de 10 aproximadamente 3,16">' +
            '<rect x="6" y="6" width="668" height="163" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Por que o corte da ordem de grandeza é √10 ≈ 3,16?</text>' +
            '<rect x="60" y="76" width="280" height="22" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.6"/>' +
            '<rect x="340" y="76" width="280" height="22" rx="4" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="200" y="91" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">OG = 10ⁿ   (se |a| &lt; 3,16)</text>' +
            '<text x="480" y="91" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">OG = 10ⁿ⁺¹   (se |a| ≥ 3,16)</text>' +
            '<line x1="60" y1="68" x2="60" y2="108" stroke="#00526B" stroke-width="2.5"/>' +
            '<text x="60" y="126" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">10⁰ = 1</text>' +
            '<line x1="340" y1="60" x2="340" y2="112" stroke="#B91C1C" stroke-width="3"/>' +
            '<text x="340" y="54" text-anchor="middle" font-size="11" font-weight="900" fill="#B91C1C">Meio log: 10⁰·⁵ = √10 ≈ 3,16</text>' +
            '<line x1="620" y1="68" x2="620" y2="108" stroke="#D97706" stroke-width="2.5"/>' +
            '<text x="620" y="126" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#B45309">10¹ = 10</text>' +
            '<text x="340" y="152" text-anchor="middle" font-size="9.8" fill="#475569">Exemplo: 4,2 × 10³ → como 4,2 ≥ 3,16, a ordem de grandeza é 10⁴ (e não 10³!)</text>' +
          '</svg>',
        legendaSvg: 'Na escala de razões (multiplicativa), $3{,}16$ está $3{,}16\\times$ acima de $1$ e $3{,}16\\times$ abaixo de $10$.',
        deducao: {
          titulo: 'Passo a passo: colocando em notação científica e achando a OG',
          condicao: '$1 \\le |a| < 10$ e $n \\in \\mathbb{Z}$.',
          passos: [
            {
              titulo: 'Mova a vírgula até restar um único algarismo diferente de zero antes dela',
              eq: '$$48\\,000 = 4{,}8 \\times 10^4$$',
              explicacao: 'A vírgula andou $4$ casas para a esquerda, então compensamos multiplicando por $10^4$.'
            },
            {
              titulo: 'Compare a mantissa $a$ com $\\sqrt{10} \\approx 3{,}16$',
              eq: '$$4{,}8 \\ge 3{,}16 \\implies \\text{OG}(48\\,000) = 10^{4+1} = 10^5$$',
              explicacao: 'Em escala logarítmica, $48\\,000$ está mais perto de $100\\,000$ ($10^5$) do que de $10\\,000$ ($10^4$).'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Escreva $0{,}00048\\,\\mathrm{m}$ e $6\\,370\\,000\\,\\mathrm{m}$ em notação científica e indique a ordem de grandeza de cada um.',
          solucao: '$0{,}00048 = 4{,}8 \\times 10^{-4}\\,\\mathrm{m}$ (como $4{,}8 \\ge 3{,}16$, OG $= \\mathbf{10^{-3}\\,\\mathrm{m}}$); $6\\,370\\,000 = 6{,}37 \\times 10^{6}\\,\\mathrm{m}$ (OG $= \\mathbf{10^{7}\\,\\mathrm{m}}$).'
        },
        simbolos: [
          { simbolo: '$a$', nome: 'Mantissa / coeficiente', detalhe: 'Sempre entre $1$ e $9{,}999\\dots$' },
          { simbolo: '$n$', nome: 'Expoente inteiro', detalhe: 'Número de casas deslocadas' },
          { simbolo: '$\\sqrt{10}$', nome: 'Limiar de corte', detalhe: '$\\approx 3{,}16$' }
        ],
        aplicacoes: [
          {
            titulo: 'Verificação rápida de projetos (Sanity Check)',
            texto: 'Antes de detalhar o cálculo de uma viga ou bomba, engenheiros estimam a ordem de grandeza da força, vazão e potência para detectar erros de vírgula ou unidade.'
          },
          {
            titulo: 'Dimensionamento energético e ambiental',
            texto: 'Estimar o consumo diário de água de uma cidade ($\\sim 150\\,\\mathrm{L/hab\\cdot dia} \\times N_{\\text{hab}}$) fornece rapidamente a ordem de grandeza do reservatório necessário.'
          }
        ],
        historia:
          'O físico <strong>Enrico Fermi</strong> ficou famoso por ensinar seus alunos a estimar quantidades aparentemente impossíveis (como o número de afinadores de piano em Chicago) apenas decompondo o problema em ordens de grandeza razoáveis.',
        errosComuns: [
          '<strong>Usar $5$ como ponto de corte:</strong> na regra física padrão adotada na maioria dos vestibulares e cursos de Engenharia, o corte é $\\sqrt{10} \\approx 3{,}16$.',
          '<strong>Deixar $a \\ge 10$ ou $a < 1$:</strong> $42 \\times 10^2$ não está em notação científica; reescreva como $4{,}2 \\times 10^3$.'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 5 • Dimensões Compostas',
        tituloCurto: 'Área, Volume & Tempo',
        titulo: 'Conversões de Área, Volume & Tempo',
        resumoExpandido:
          'Em dimensões compostas, o fator de conversão também é elevado à potência! Como $1\\,\\mathrm{m} = 10^2\\,\\mathrm{cm}$, uma área fica $(10^2)^2 = 10^4\\,\\mathrm{cm^2}$ e um volume fica $(10^2)^3 = 10^6\\,\\mathrm{cm^3}$. Guarde também: <strong>$1\\,\\mathrm{m^3} = 1000\\,\\mathrm{L}$</strong> e <strong>$1\\,\\mathrm{L} = 1\\,\\mathrm{dm^3} = 1000\\,\\mathrm{cm^3}$</strong>.',
        introducao:
          '<p>Um dos erros mais frequentes em hidráulica, construção civil e laboratórios é pensar que $1\\,\\mathrm{m^2} = 100\\,\\mathrm{cm^2}$. Imagine um ladrilho quadrado de $1\\,\\mathrm{m} \\times 1\\,\\mathrm{m}$: cabem $100$ quadradinhos de $1\\,\\mathrm{cm}$ em cada lado — logo, cabem $100 \\times 100 = 10\\,000$ quadradinhos!</p>',
        ponteMatematica: [
          '<strong>Potência de potência:</strong> $(10^a)^b = 10^{a\\cdot b}$. Por isso $(10^2\\,\\mathrm{cm})^2 = 10^4\\,\\mathrm{cm^2}$ e $(10^2\\,\\mathrm{cm})^3 = 10^6\\,\\mathrm{cm^3}$.',
          '<strong>Tempo não é decimal:</strong> $1\\,\\mathrm{h} = 60\\,\\mathrm{min} = 3600\\,\\mathrm{s}$. Logo, $1{,}5\\,\\mathrm{h}$ é $1\\,\\mathrm{h}\\,30\\,\\mathrm{min}$ (nunca $1\\,\\mathrm{h}\\,50\\,\\mathrm{min}$!).'
        ],
        svg:
          '<svg viewBox="0 0 680 210" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre conversão linear, de área e de volume">' +
            '<rect x="6" y="6" width="668" height="198" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">A regra da potência nas conversões (1 m = 100 cm)</text>' +
            '<!-- 1D -->' +
            '<rect x="26" y="54" width="194" height="130" rx="10" fill="#EBF5F8" stroke="#00526B" stroke-width="1.6"/>' +
            '<text x="123" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">1D • Comprimento</text>' +
            '<line x1="56" y1="118" x2="190" y2="118" stroke="#00526B" stroke-width="5" stroke-linecap="round"/>' +
            '<text x="123" y="106" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">1 m = 10² cm</text>' +
            '<text x="123" y="160" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">fator = 100</text>' +
            '<!-- 2D -->' +
            '<rect x="243" y="54" width="194" height="130" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="340" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">2D • Área</text>' +
            '<rect x="308" y="90" width="64" height="46" fill="rgba(217,119,6,0.28)" stroke="#D97706" stroke-width="2"/>' +
            '<text x="340" y="117" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">100×100</text>' +
            '<text x="340" y="160" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#B45309">1 m² = 10⁴ cm²</text>' +
            '<!-- 3D -->' +
            '<rect x="460" y="54" width="194" height="130" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="1.6"/>' +
            '<text x="557" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">3D • Volume</text>' +
            '<polygon points="526,102 562,102 562,134 526,134" fill="rgba(21,128,61,0.28)" stroke="#15803D" stroke-width="1.8"/>' +
            '<polygon points="526,102 544,88 580,88 562,102" fill="rgba(21,128,61,0.16)" stroke="#15803D" stroke-width="1.8"/>' +
            '<polygon points="562,102 580,88 580,120 562,134" fill="rgba(21,128,61,0.36)" stroke="#15803D" stroke-width="1.8"/>' +
            '<text x="557" y="154" text-anchor="middle" font-size="10.8" font-family="monospace" font-weight="800" fill="#15803D">1 m³ = 10⁶ cm³</text>' +
            '<text x="557" y="172" text-anchor="middle" font-size="10.2" font-weight="800" fill="#14532D">= 1 000 L</text>' +
          '</svg>',
        legendaSvg: 'O expoente da unidade acompanha o fator de conversão: linear ($10^2$), área ($10^4$) e volume ($10^6$).',
        deducao: {
          titulo: 'Passo a passo: por que 1 m³ equivale a 1 000 litros',
          condicao: 'definição de litro: $1\\,\\mathrm{L} = 1\\,\\mathrm{dm^3}$ (cubo de $10\\,\\mathrm{cm}$ de lado).',
          passos: [
            {
              titulo: 'Parta da relação linear entre metro e decímetro',
              eq: '$$1\\,\\mathrm{m} = 10\\,\\mathrm{dm}$$',
              explicacao: 'Cabem $10$ decímetros em $1$ metro.'
            },
            {
              titulo: 'Eleve os dois lados ao cubo',
              eq: '$$(1\\,\\mathrm{m})^3 = (10\\,\\mathrm{dm})^3 \\implies 1\\,\\mathrm{m^3} = 1000\\,\\mathrm{dm^3} = 1000\\,\\mathrm{L}$$',
              explicacao: 'Cabem $10 \\times 10 \\times 10 = 1000$ caixas de $1$ litro dentro de um cubo de $1\\,\\mathrm{m}$ de lado.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um reservatório de $2{,}5\\,\\mathrm{m^3}$ abastece garrafas de $500\\,\\mathrm{mL}$. Quantas garrafas podem ser enchidas?',
          solucao: '$2{,}5\\,\\mathrm{m^3} = 2\\,500\\,\\mathrm{L} = 2\\,500\\,000\\,\\mathrm{mL}$. Dividindo por $500\\,\\mathrm{mL}$: $N = \\mathbf{5\\,000\\text{ garrafas}}$.'
        },
        simbolos: [
          { simbolo: '$1\\,\\mathrm{m^2}$', nome: 'Metro quadrado', detalhe: '$10^4\\,\\mathrm{cm^2} = 10^6\\,\\mathrm{mm^2}$' },
          { simbolo: '$1\\,\\mathrm{m^3}$', nome: 'Metro cúbico', detalhe: '$1000\\,\\mathrm{L} = 10^6\\,\\mathrm{cm^3}$' },
          { simbolo: '$1\\,\\mathrm{mL}$', nome: 'Mililitro', detalhe: '$= 1\\,\\mathrm{cm^3}$' },
          { simbolo: '$1\\,\\mathrm{h}$', nome: 'Hora', detalhe: '$60\\,\\mathrm{min} = 3600\\,\\mathrm{s}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Caixas d’água e reservatórios prediais',
            texto: 'Um tanque de $2{,}5\\,\\mathrm{m^3}$ armazena $2500\\,\\mathrm{L}$ — aproximadamente o consumo diário de $15$ pessoas.'
          },
          {
            titulo: 'Concretagem de lajes',
            texto: 'Uma laje de $100\\,\\mathrm{m^2}$ com $10\\,\\mathrm{cm}$ ($0{,}10\\,\\mathrm{m}$) de espessura exige $100 \\times 0{,}10 = 10\\,\\mathrm{m^3}$ de concreto (pouco mais de $1$ caminhão-betoneira).'
          }
        ],
        historia:
          'O próprio conceito de <strong>litro</strong> nasceu em 1795 como o volume de um cubo de lado igual a $1/10$ do metro ($1\\,\\mathrm{dm}$). Essa escolha inteligente vinculou comprimento, volume e massa ($1\\,\\mathrm{L}$ de água $\\approx 1\\,\\mathrm{kg}$).',
        errosComuns: [
          '<strong>Multiplicar área por $100$ em vez de $10\\,000$:</strong> sempre eleve o fator de conversão à mesma potência da unidade!',
          '<strong>Achar que $2{,}4\\,\\mathrm{h} = 2\\,\\mathrm{h}\\,40\\,\\mathrm{min}$:</strong> $0{,}4\\,\\mathrm{h} = 0{,}4 \\times 60 = 24\\,\\mathrm{min}$!'
        ]
      },
      {
        id: 't5',
        kicker: 'Tópico 5 de 5 • Laboratório & Qualidade',
        tituloCurto: 'Algarismos & Incerteza',
        titulo: 'Metrologia, Algarismos Significativos & Incerteza',
        resumoExpandido:
          'Nenhuma medida experimental é exata! Os <strong>algarismos significativos (AS)</strong> indicam até onde nosso instrumento consegue enxergar com confiança. Quando repetimos uma medição $n$ vezes, relatamos a <strong>média</strong> $\\bar{x}$ acompanhada da <strong>incerteza da média</strong> $\\sigma_{\\bar{x}} = s / \\sqrt{n}$: $x = (\\bar{x} \\pm \\sigma_{\\bar{x}})\\,\\text{unid.}$',
        introducao:
          '<p>Se você medir o diâmetro de um eixo com uma régua escolar, talvez leia $2{,}3\\,\\mathrm{cm}$. Com um paquímetro, lê $2{,}34\\,\\mathrm{cm}$. Com um micrômetro, $2{,}342\\,\\mathrm{cm}$. O objeto é o mesmo — o que mudou foi a <strong>precisão do instrumento</strong>.</p>' +
          '<p>Escrever $2{,}34000\\,\\mathrm{cm}$ com uma régua escolar é mentir sobre a precisão do instrumento! Os algarismos significativos e a incerteza expressam a honestidade científica da medida.</p>',
        ponteMatematica: [
          '<strong>Média aritmética ($\\bar{x}$):</strong> soma todos os valores medidos e divide pela quantidade $n$.',
          '<strong>Desvio-padrão amostral ($s$):</strong> mede o <em>espalhamento</em> das medidas em torno da média (usa $n-1$ no denominador).',
          '<strong>Raiz quadrada em $\\sigma_{\\bar{x}} = s/\\sqrt{n}$:</strong> para reduzir a incerteza da média pela metade ($\\div 2$), você precisa medir <strong>$4\\times$ mais vezes</strong>!'
        ],
        svg:
          '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Diferença entre precisão e exatidão em alvos de tiro">' +
            '<rect x="6" y="6" width="668" height="183" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Exatidão (perto do alvo real) vs. Precisão (medidas agrupadas)</text>' +
            '<!-- Alvo 1 -->' +
            '<circle cx="130" cy="102" r="46" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>' +
            '<circle cx="130" cy="102" r="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>' +
            '<circle cx="130" cy="102" r="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.4"/>' +
            '<circle cx="128" cy="100" r="3.5" fill="#15803D"/><circle cx="134" cy="103" r="3.5" fill="#15803D"/><circle cx="129" cy="106" r="3.5" fill="#15803D"/><circle cx="132" cy="97" r="3.5" fill="#15803D"/>' +
            '<text x="130" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Exato e preciso (ideal)</text>' +
            '<!-- Alvo 2 -->' +
            '<circle cx="340" cy="102" r="46" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>' +
            '<circle cx="340" cy="102" r="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>' +
            '<circle cx="340" cy="102" r="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.4"/>' +
            '<circle cx="362" cy="76" r="3.5" fill="#D97706"/><circle cx="368" cy="80" r="3.5" fill="#D97706"/><circle cx="360" cy="83" r="3.5" fill="#D97706"/><circle cx="366" cy="74" r="3.5" fill="#D97706"/>' +
            '<text x="340" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Preciso, mas com erro sistemático</text>' +
            '<!-- Alvo 3 -->' +
            '<circle cx="550" cy="102" r="46" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.6"/>' +
            '<circle cx="550" cy="102" r="28" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.4"/>' +
            '<circle cx="550" cy="102" r="10" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.4"/>' +
            '<circle cx="526" cy="82" r="3.5" fill="#B91C1C"/><circle cx="574" cy="118" r="3.5" fill="#B91C1C"/><circle cx="566" cy="74" r="3.5" fill="#B91C1C"/><circle cx="534" cy="126" r="3.5" fill="#B91C1C"/>' +
            '<text x="550" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Baixa precisão (muito ruído)</text>' +
          '</svg>',
        legendaSvg: 'Erro sistemático (ex.: balança descalibrada) desloca o alvo inteiro; erro aleatório espalha os tiros ao redor da média.',
        deducao: {
          titulo: 'Passo a passo: calculando e escrevendo o resultado com incerteza',
          condicao: '$n$ medições independentes da mesma grandeza ($x_1, x_2, \\dots, x_n$).',
          passos: [
            {
              titulo: 'Calcule a média das medições',
              eq: '$$\\bar{x} = \\frac{1}{n}\\sum_{i=1}^{n} x_i$$',
              explicacao: 'A média é a melhor estimativa do valor verdadeiro quando só há ruído aleatório.'
            },
            {
              titulo: 'Calcule o desvio-padrão amostral $s$',
              eq: '$$s = \\sqrt{\\frac{\\sum_{i=1}^{n}(x_i - \\bar{x})^2}{n - 1}}$$',
              explicacao: 'Elevamos os desvios ao quadrado para que erros positivos e negativos não se cancelem.'
            },
            {
              titulo: 'Calcule o erro padrão da média e arredonde a incerteza',
              eq: '$$\\sigma_{\\bar{x}} = \\frac{s}{\\sqrt{n}} \\implies x = (\\bar{x} \\pm \\sigma_{\\bar{x}})\\,\\text{unidade}$$',
              explicacao: 'A última casa decimal da média $\\bar{x}$ deve coincidir com a casa decimal da incerteza $\\sigma_{\\bar{x}}$!'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Em 4 medições de um tempo obteve-se $\\bar{t} = 2{,}40\\,\\mathrm{s}$ e desvio padrão amostral $s = 0{,}08\\,\\mathrm{s}$. Qual a incerteza da média?',
          solucao: '$\\sigma_{\\bar{t}} = \\dfrac{s}{\\sqrt{n}} = \\dfrac{0{,}08}{\\sqrt{4}} = \\mathbf{0{,}04\\,\\mathrm{s}}$. Resultado: $t = \\mathbf{(2{,}40 \\pm 0{,}04)\\,\\mathrm{s}}$.'
        },
        simbolos: [
          { simbolo: '$\\bar{x}$', nome: 'Média amostral', detalhe: 'Melhor estimativa central' },
          { simbolo: '$s$', nome: 'Desvio-padrão', detalhe: 'Dispersão típica de 1 medida' },
          { simbolo: '$\\sigma_{\\bar{x}}$', nome: 'Incerteza da média', detalhe: 'Diminui com $1/\\sqrt{n}$' },
          { simbolo: '$n$', nome: 'Nº de repetições', detalhe: 'Quanto maior, mais confiável' }
        ],
        aplicacoes: [
          {
            titulo: 'Controle de qualidade industrial (ISO / Six Sigma)',
            texto: 'Peças automotivas são aprovadas apenas se a medida estiver dentro da tolerância (ex.: $20{,}00 \\pm 0{,}05\\,\\mathrm{mm}$).'
          },
          {
            titulo: 'Calibração de instrumentos de laboratório',
            texto: 'Todo certificado de calibração de paquímetro, balança ou multímetro traz explicitamente a incerteza expandida da medição.'
          }
        ],
        historia:
          '<strong>Carl Friedrich Gauss</strong> desenvolveu no início do século XIX o método dos mínimos quadrados e a curva normal (gaussiana) para lidar com incertezas em medições astronômicas — a base de toda a estatística experimental moderna.',
        errosComuns: [
          '<strong>Copiar todas as 8 casas da calculadora:</strong> se a incerteza é $\\pm 0{,}2$, escrever $3{,}47281\\pm 0{,}2$ não faz sentido; arredonde para $3{,}5 \\pm 0{,}2$.',
          '<strong>Achar que medir com instrumento digital elimina o erro:</strong> mesmo displays digitais têm resolução limitada (último dígito) e erro de calibração.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Propagação de Incertezas & Metrologia Industrial",
      "subtitulo": "Como engenheiros combinam incertezas correlacionadas, amostras pequenas (t de Student) e tolerâncias geométricas.",
      "ondeQuebra": {
        "resumo": "A regra simples de somar desvios ou usar apenas $\\sigma_{\\bar{x}} = s/\\sqrt{n}$ falha quando há poucas repetições ($n < 10$), erros sistemáticos (calibração) ou grandezas medidas de forma dependente na mesma fórmula:",
        "eq": "$$u_c(y) = \\sqrt{\\sum_{i=1}^{N}\\left(\\frac{\\partial f}{\\partial x_i}\\,u(x_i)\\right)^2}$$",
        "pontos": [
          "<strong>Incerteza do Tipo A vs. Tipo B (GUM/ISO):</strong> além da dispersão estatística ($s/\\sqrt{n}$), todo instrumento carrega resolução, histerese, deriva térmica e erro de calibração.",
          "<strong>Amostras pequenas:</strong> para $n = 3$ ou $5$ repetições, o fator de abrangência $t$ de Student (para 95% de confiança) é bem maior que $2$ ($t_{95\\%,\\,\\nu=2} = 4{,}30$!).",
          "<strong>Correlação e algarismos significativos:</strong> arredondar resultados intermediários destrói a propagação — mantenha dígitos extras até o resultado final."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Probabilidade & Estatística",
          "texto": "Distribuição t de Student, intervalos de confiança, propagação de variância e testes de hipótese para controle de qualidade."
        },
        {
          "disciplina": "Metrologia & Fabricação",
          "texto": "Tolerâncias GD&T, ajuste eixo-furo, incerteza expandida $U = k\\,u_c$ e certificação RBC/INMETRO."
        },
        {
          "disciplina": "Cálculo Diferencial",
          "texto": "As derivadas parciais $\\partial f/\\partial x_i$ atuam como coeficientes de sensibilidade: mostram qual sensor mais polui seu resultado."
        }
      ],
      "desafio": {
        "titulo": "Onde investir: numa balança melhor ou numa trena melhor?",
        "enunciado": "Para medir a densidade $\\rho = m / (\\pi r^2 h)$ de um cilindro metálico, você dispõe de verba para melhorar <strong>apenas um</strong> instrumento: a balança ($m$), o paquímetro ($r$) ou a régua ($h$). Todas as grandezas têm hoje incerteza relativa de $1\\%$. <strong>Qual você escolhe e por quê?</strong>",
        "criterios": [
          "Aplicar propagação relativa e perceber que o expoente $2$ em $r^2$ multiplica a sensibilidade do raio por $2$ (logo, $4\\times$ na variância!).",
          "Argumentar que reduzir $u(r)/r$ entrega o maior ganho global na incerteza combinada $u_c(\\rho)/\\rho$.",
          "Considerar erros sistemáticos práticos (ex.: cilindro ligeiramente ovalado ou temperatura da peça)."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Metrologia (M0): medir densidade rho = m/(pi*r^2*h) com 1% de incerteza relativa em m, r e h, podendo melhorar só um instrumento. Conduza com perguntas socráticas sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Vuolo — Fundamentos da Teoria de Erros",
          "texto": "Referência brasileira clássica e enxuta para entender GUM, derivadas parciais na incerteza e ajuste por MMQ."
        },
        {
          "tipo": "Leitura",
          "titulo": "Taylor — Introdução à Análise de Erros",
          "texto": "Explicação cristalina de incerteza relativa, propagação e diferença entre erro aleatório e sistemático."
        },
        {
          "tipo": "Projeto",
          "titulo": "Auditoria de incerteza no Lab de Dados",
          "texto": "Compare a média e a incerteza de $n=3$ versus $n=10$ medidas do mesmo objeto usando a sub-aba Medidas Repetidas.",
          "href": "lab-dados.html",
          "linkLabel": "Abrir Lab de Dados →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 1 (Medição): SI, mudança de unidades, padrões e algarismos significativos.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Capítulo 1 (Medição e Vetores): unidades, estimativas de ordem de grandeza e incerteza.' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica — Vol. 1: Mecânica (Blucher).', onde: 'Capítulo 1 (Introdução): papel da medida, escalas da natureza e ordem de grandeza.' },
      { autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.', obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).', onde: 'Capítulo 2 (Física Básica) e Capítulo 5 (Tempo e Distância): como medimos o mundo em diferentes escalas.' }
    ]
  };
})();
