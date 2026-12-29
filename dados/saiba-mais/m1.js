/* =========================================================================
   CFIS — Saiba Mais • Módulo M1: Análise Dimensional ("Momento LEGO")
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m1 = {
    codigo: 'M1',
    unidade: 'Unidade 1',
    titulo: 'Análise Dimensional ("Momento LEGO")',
    subtitulo: 'Descubra como desmontar qualquer grandeza física nas peças fundamentais [M], [L] e [T], validar fórmulas em segundos e prever a forma de leis físicas antes mesmo de resolvê-las.',
    arquivoModulo: 'modulos/m1-dimensional.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • O "Momento LEGO"',
        tituloCurto: 'Dimensões [M], [L], [T]',
        titulo: 'Dimensões Fundamentais: [M], [L], [T]',
        resumoExpandido:
          'Na Mecânica, praticamente todas as grandezas são combinações (produtos e divisões) de apenas três “peças de LEGO”: <strong>Massa ($M$)</strong>, <strong>Comprimento ($L$)</strong> e <strong>Tempo ($T$)</strong>. Escrevemos a dimensão de uma grandeza como $[G] = M^a L^b T^c$.',
        introducao:
          '<p>Qual é a diferença entre <em>dimensão</em> e <em>unidade</em>? <strong>Comprimento</strong> ($L$) é a dimensão; metro, centímetro, polegada e quilômetro são <em>unidades</em> diferentes para medir a mesma dimensão.</p>' +
          '<p>Isso é poderoso porque a análise dimensional funciona em qualquer sistema de unidades (SI, imperial, astronômico) — ela revela a estrutura pura da fórmula.</p>',
        ponteMatematica: [
          '<strong>Expoente negativo significa “está no denominador”:</strong> $T^{-1} = \\dfrac{1}{T}$ e $L T^{-2} = \\dfrac{L}{T^2}$.',
          '<strong>Constantes numéricas são adimensionais:</strong> números puros como $2$, $\\frac{1}{2}$, $\\pi$ e $e$ têm dimensão $[1] = M^0 L^0 T^0$ (somem na análise dimensional).'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Blocos LEGO das dimensões fundamentais M, L e T formando velocidade e força">' +
            '<rect x="6" y="6" width="668" height="178" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">As 3 peças fundamentais da Mecânica (“Momento LEGO”)</text>' +
            '<rect x="44" y="54" width="110" height="58" rx="8" fill="#EBF5F8" stroke="#00526B" stroke-width="2.2"/>' +
            '<text x="99" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#00526B">[M]</text>' +
            '<text x="99" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Massa (kg)</text>' +
            '<rect x="174" y="54" width="110" height="58" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="2.2"/>' +
            '<text x="229" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#B45309">[L]</text>' +
            '<text x="229" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Comprimento (m)</text>' +
            '<rect x="304" y="54" width="110" height="58" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2.2"/>' +
            '<text x="359" y="80" text-anchor="middle" font-size="18" font-weight="900" fill="#15803D">[T]</text>' +
            '<text x="359" y="99" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Tempo (s)</text>' +
            '<text x="438" y="88" font-size="22" font-weight="900" fill="#475569">→</text>' +
            '<rect x="470" y="50" width="174" height="66" rx="8" fill="#F8FAFC" stroke="#00526B" stroke-width="2"/>' +
            '<text x="557" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Combinações infinitas</text>' +
            '<text x="557" y="94" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">[v] = L·T⁻¹   |   [F] = M·L·T⁻²</text>' +
            '<text x="557" y="109" text-anchor="middle" font-size="9.5" fill="#64748B">[G] = Mᵃ · Lᵇ · Tᶜ</text>' +
            '<text x="340" y="152" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">Dica: ao escrever a fórmula dimensional, números como 2, ½ e π viram 1 (desaparecem).</text>' +
          '</svg>',
        legendaSvg: 'Troque cada grandeza física por suas peças fundamentais $[M]$, $[L]$ e $[T]$ para enxergar a estrutura da equação.',
        deducao: {
          titulo: 'Passo a passo: encontrando a fórmula dimensional de uma grandeza',
          condicao: 'use sempre uma definição física válida para a grandeza.',
          passos: [
            {
              titulo: 'Escolha uma equação simples que contenha a grandeza',
              eq: '$$v = \\frac{\\Delta s}{\\Delta t}$$',
              explicacao: 'Para velocidade, usamos deslocamento dividido por tempo.'
            },
            {
              titulo: 'Substitua cada termo por sua dimensão',
              eq: '$$[v] = \\frac{[\\Delta s]}{[\\Delta t]} = \\frac{L}{T} = L\\,T^{-1}$$',
              explicacao: 'Subimos o $T$ do denominador trocando o sinal do expoente ($T^1 \\to T^{-1}$).'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Determine a dimensão $[M]^a[L]^b[T]^c$ da <strong>energia cinética</strong> $E_c = \\frac{1}{2}mv^2$.',
          solucao: 'O fator $\\frac{1}{2}$ é adimensional. $[E_c] = [M]\\cdot([L][T]^{-1})^2 = \\mathbf{[M][L]^2[T]^{-2}}$ (mesma dimensão de trabalho e joule!).'
        },
        simbolos: [
          { simbolo: '$[M]$', nome: 'Dimensão de Massa', detalhe: 'SI: $\\mathrm{kg}$' },
          { simbolo: '$[L]$', nome: 'Dimensão de Comprimento', detalhe: 'SI: $\\mathrm{m}$' },
          { simbolo: '$[T]$', nome: 'Dimensão de Tempo', detalhe: 'SI: $\\mathrm{s}$' },
          { simbolo: '$[1]$', nome: 'Adimensional', detalhe: 'Ex.: $\\pi$, ângulo em $\\mathrm{rad}$, $\\sin\\theta$' }
        ],
        aplicacoes: [
          {
            titulo: 'Modelagem em túnel de vento e canais hidráulicos',
            texto: 'Engenheiros combinam dimensões em números adimensionais (como o número de Reynolds) para testar miniaturas de aviões e navios com fidelidade física.'
          },
          {
            titulo: 'Conferência de fórmulas em planilhas e códigos',
            texto: 'Se o código de simulação calcula energia em $M L T^{-2}$ em vez de $M L^2 T^{-2}$, a análise dimensional acusa imediatamente que faltou multiplicar por um comprimento.'
          }
        ],
        historia:
          'Foi <strong>Joseph Fourier</strong>, em 1822 (no clássico <em>Teoria Analítica do Calor</em>), quem formalizou a ideia de que cada grandeza física carrega uma “dimensão” própria independente da unidade escolhida.',
        errosComuns: [
          '<strong>Confundir $[M]$ com metro:</strong> em análise dimensional, $M$ é sempre <strong>Massa</strong>; metro pertence à dimensão $L$ (comprimento).',
          '<strong>Incluir o fator $\\frac{1}{2}$ ou $\\pi$ nas dimensões:</strong> constantes puras são adimensionais e somem.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Regra de Ouro',
        tituloCurto: 'Homogeneidade Dimensional',
        titulo: 'Princípio da Homogeneidade Dimensional',
        resumoExpandido:
          'Em toda equação física correta, <strong>só podemos somar, subtrair ou igualar termos com exatamente a mesma dimensão</strong>: se $A + B = C$, então obrigatoriamente <strong>$[A] = [B] = [C]$</strong>. É o melhor detector de erros que existe!',
        introducao:
          '<p>Ninguém pergunta “quanto dá 5 metros mais 3 segundos?”. Na Física, isso é proibido pelo mesmo motivo: cada parcela de uma soma ou subtração precisa representar o mesmo tipo de grandeza.</p>' +
          '<p>E mais: argumentos de funções como $\\sin(\\theta)$, $\\cos(\\theta)$, $e^x$ e $\\ln(x)$ devem ser sempre <strong>adimensionais</strong>!</p>',
        ponteMatematica: [
          '<strong>Igualdade de potências:</strong> se $M^a L^b T^c = M^x L^y T^z$, então os expoentes de cada letra têm que ser iguais: $a = x$, $b = y$ e $c = z$.'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Verificação dimensional da equação s igual a s0 mais v0 t mais meio a t ao quadrado">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Teste do “detector de erros” em s = s₀ + v₀·t + ½·a·t²</text>' +
            '<rect x="34" y="60" width="120" height="72" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="94" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#00526B">s</text>' +
            '<text x="94" y="114" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="#15803D">[L]</text>' +
            '<text x="172" y="102" font-size="18" font-weight="900" fill="#475569">=</text>' +
            '<rect x="192" y="60" width="120" height="72" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="252" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#00526B">s₀</text>' +
            '<text x="252" y="114" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="#15803D">[L]</text>' +
            '<text x="330" y="102" font-size="18" font-weight="900" fill="#475569">+</text>' +
            '<rect x="350" y="60" width="134" height="72" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="417" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#00526B">v₀ · t</text>' +
            '<text x="417" y="114" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#15803D">(L·T⁻¹)·T = [L]</text>' +
            '<text x="502" y="102" font-size="18" font-weight="900" fill="#475569">+</text>' +
            '<rect x="522" y="60" width="134" height="72" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="589" y="88" text-anchor="middle" font-size="15" font-weight="900" fill="#00526B">½ · a · t²</text>' +
            '<text x="589" y="114" text-anchor="middle" font-size="11.5" font-family="monospace" font-weight="800" fill="#15803D">(L·T⁻²)·T² = [L]</text>' +
            '<text x="340" y="158" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Todos os termos têm dimensão [L] → equação dimensionalmente correta!</text>' +
          '</svg>',
        legendaSvg: 'Atenção: ser dimensionalmente correta é condição <strong>necessária</strong>, mas não suficiente (o método não detecta se falta um fator numérico como $\\frac{1}{2}$).',
        deducao: {
          titulo: 'Passo a passo: checando se v² = v₀² + 2a·Δs faz sentido',
          condicao: 'cada parcela precisa dar a mesma dimensão.',
          passos: [
            {
              titulo: 'Dimensão do lado esquerdo ($v^2$)',
              eq: '$$[v^2] = (L T^{-1})^2 = L^2 T^{-2}$$',
              explicacao: 'Elevamos tanto $L$ quanto $T^{-1}$ ao quadrado.'
            },
            {
              titulo: 'Dimensão do segundo termo da direita ($2 a \\Delta s$)',
              eq: '$$[2 a \\Delta s] = [1] \\cdot (L T^{-2}) \\cdot L = L^2 T^{-2}$$',
              explicacao: 'O número $2$ some; $L \\cdot L = L^2$. Deu exatamente $L^2 T^{-2}$!'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Verifique se a equação $s = s_0 + v t + \\frac{1}{2} a t^2$ é dimensionalmente homogênea.',
          solucao: '$[s] = [L]$; $[s_0] = [L]$; $[vt] = [L][T]^{-1}[T] = [L]$; $[at^2] = [L][T]^{-2}[T]^2 = [L]$. Como todos os termos valem $[L]$, a equação é <strong>homogênea</strong>.'
        },
        simbolos: [
          { simbolo: '$[A]=[B]=[C]$', nome: 'Homogeneidade', detalhe: 'Em $A + B = C$' },
          { simbolo: '$\\sin(\\theta)$', nome: 'Argumento adimensional', detalhe: '$[\\theta] = [1]$ ($\\mathrm{rad}$)' }
        ],
        aplicacoes: [
          {
            titulo: 'Descobrir a unidade de constantes empíricas',
            texto: 'Na equação do arrasto aerodinâmico $F_D = \\frac{1}{2} \\rho C_D A v^2$ ou na constante $k$ da mola ($F = kx$), a homogeneidade garante imediatamente que $[k] = \\mathrm{N/m} = M T^{-2}$.'
          },
          {
            titulo: 'Auditoria rápida em provas e projetos',
            texto: 'Se você esqueceu um quadrado em uma dedução longa, testar a dimensão final revela o erro em 10 segundos.'
          }
        ],
        historia:
          'O princípio da homogeneidade dimensional tornou-se célebre quando <strong>G. I. Taylor</strong> estimou a energia secreta da primeira bomba atômica apenas medindo o raio da bola de fogo em fotografias publicadas!',
        errosComuns: [
          '<strong>Achar que o método confirma constantes numéricas:</strong> $s = s_0 + v_0 t + 7 a t^2$ passa no teste dimensional, mesmo estando fisicamente errada!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Tabela de Referência',
        tituloCurto: 'Grandezas Derivadas',
        titulo: 'Principais Grandezas Derivadas',
        resumoExpandido:
          'Você não precisa decorar uma tabela gigante: sabendo 4 fórmulas básicas ($v = \\Delta s/\\Delta t$, $a = \\Delta v/\\Delta t$, $F = ma$ e $W = F\\cdot d$), você constrói na hora as dimensões de <strong>força, energia, potência e pressão</strong>.',
        introducao:
          '<p>As unidades com nomes de cientistas — <strong>newton (N)</strong>, <strong>joule (J)</strong>, <strong>watt (W)</strong> e <strong>pascal (Pa)</strong> — são apenas abreviações elegantes para combinações de $\\mathrm{kg}$, $\\mathrm{m}$ e $\\mathrm{s}$.</p>',
        ponteMatematica: [
          '<strong>Multiplicar potências de mesma base:</strong> some os expoentes. Ex.: $[E] = [F]\\cdot[d] = (M L T^{-2})\\cdot L = M L^2 T^{-2}$.',
          '<strong>Dividir por $T$:</strong> diminua $1$ no expoente de $T$. Ex.: $[P] = [E]/T = M L^2 T^{-3}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Árvore de derivação dimensional de velocidade até potência e pressão">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">A escada de construção das grandezas derivadas</text>' +
            '<rect x="24" y="68" width="110" height="58" rx="8" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<text x="79" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Velocidade</text>' +
            '<text x="79" y="112" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">L·T⁻¹</text>' +
            '<text x="148" y="101" font-size="14" font-weight="900" fill="#00526B">→</text>' +
            '<rect x="166" y="68" width="110" height="58" rx="8" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<text x="221" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#00526B">Aceleração</text>' +
            '<text x="221" y="112" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">L·T⁻²</text>' +
            '<text x="290" y="101" font-size="14" font-weight="900" fill="#D97706">→</text>' +
            '<rect x="308" y="68" width="116" height="58" rx="8" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
            '<text x="366" y="92" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Força (N)</text>' +
            '<text x="366" y="112" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700" fill="#334155">M·L·T⁻²</text>' +
            '<text x="438" y="84" font-size="13" font-weight="900" fill="#15803D">↗</text>' +
            '<text x="438" y="122" font-size="13" font-weight="900" fill="#B91C1C">↘</text>' +
            '<rect x="462" y="46" width="194" height="50" rx="8" fill="#F0FDF4" stroke="#15803D" stroke-width="1.8"/>' +
            '<text x="559" y="67" text-anchor="middle" font-size="10.8" font-weight="800" fill="#15803D">Energia (J = N·m)</text>' +
            '<text x="559" y="85" text-anchor="middle" font-size="10.2" font-family="monospace" font-weight="700" fill="#334155">M·L²·T⁻²  →  Pot (W): M·L²·T⁻³</text>' +
            '<rect x="462" y="112" width="194" height="50" rx="8" fill="#FEF2F2" stroke="#B91C1C" stroke-width="1.8"/>' +
            '<text x="559" y="133" text-anchor="middle" font-size="10.8" font-weight="800" fill="#B91C1C">Pressão (Pa = N/m²)</text>' +
            '<text x="559" y="151" text-anchor="middle" font-size="10.2" font-family="monospace" font-weight="700" fill="#334155">M·L⁻¹·T⁻²</text>' +
            '<text x="148" y="148" font-size="9" fill="#64748B">÷ T</text><text x="290" y="148" font-size="9" fill="#64748B">× M</text>' +
            '<text x="340" y="182" text-anchor="middle" font-size="9.8" font-weight="700" fill="#475569">Em cada passo, apenas uma operação básica liga uma grandeza à próxima.</text>' +
          '</svg>',
        legendaSvg: 'A partir de $M, L, T$, construímos facilmente todas as unidades mecânicas do SI.',
        deducao: {
          titulo: 'Passo a passo: desmontando 1 watt (W) até as unidades de base',
          condicao: 'potência é energia por unidade de tempo ($P = E / t$).',
          passos: [
            {
              titulo: 'Força em unidades de base (Segunda Lei $F = ma$)',
              eq: '$$1\\,\\mathrm{N} = 1\\,\\mathrm{kg\\cdot m/s^2} \\implies [F] = M L T^{-2}$$',
              explicacao: 'Massa ($\\mathrm{kg}$) multiplicada por aceleração ($\\mathrm{m/s^2}$).'
            },
            {
              titulo: 'Energia / Trabalho ($W = F\\cdot d$)',
              eq: '$$1\\,\\mathrm{J} = 1\\,\\mathrm{N\\cdot m} = 1\\,\\mathrm{kg\\cdot m^2/s^2} \\implies [E] = M L^2 T^{-2}$$',
              explicacao: 'Multiplicamos força por mais um comprimento ($L$).'
            },
            {
              titulo: 'Potência ($P = E / t$)',
              eq: '$$1\\,\\mathrm{W} = 1\\,\\mathrm{J/s} = 1\\,\\mathrm{kg\\cdot m^2/s^3} \\implies [P] = M L^2 T^{-3}$$',
              explicacao: 'Dividimos energia pelo tempo ($T$).'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Sabendo que $P = F/A$, encontre a dimensão de pressão em função de $[M]$, $[L]$ e $[T]$.',
          solucao: '$[F] = [M][L][T]^{-2}$ e $[A] = [L]^2 \\implies [P] = \\dfrac{[M][L][T]^{-2}}{[L]^2} = \\mathbf{[M][L]^{-1}[T]^{-2}}$.'
        },
        simbolos: [
          { simbolo: '$\\mathrm{N}$', nome: 'Newton (força)', detalhe: '$\\mathrm{kg\\cdot m/s^2}$' },
          { simbolo: '$\\mathrm{J}$', nome: 'Joule (energia)', detalhe: '$\\mathrm{kg\\cdot m^2/s^2}$' },
          { simbolo: '$\\mathrm{W}$', nome: 'Watt (potência)', detalhe: '$\\mathrm{kg\\cdot m^2/s^3}$' },
          { simbolo: '$\\mathrm{Pa}$', nome: 'Pascal (pressão)', detalhe: '$\\mathrm{kg/(m\\cdot s^2)}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Conta de energia elétrica (kWh)',
            texto: 'Como $\\mathrm{W} = \\mathrm{J/s}$, multiplicar potência por tempo ($\\mathrm{kW} \\times \\mathrm{h}$) devolve <strong>energia</strong>: $1\\,\\mathrm{kWh} = 3{,}6\\,\\mathrm{MJ}$.'
          },
          {
            titulo: 'Hidráulica e tubulações',
            texto: 'A pressão hidrostática $p = \\rho g h$ tem dimensão $(M L^{-3})(L T^{-2})(L) = M L^{-1} T^{-2}$ — exatamente pascal ($\\mathrm{Pa}$).'
          }
        ],
        historia:
          'Os nomes N, J, W e Pa homenageiam Newton, Joule, Watt e Pascal — uma convenção internacional criada para simplificar a escrita técnica sem perder o vínculo com as unidades fundamentais.',
        errosComuns: [
          '<strong>Achar que kWh é unidade de potência:</strong> $\\mathrm{kW}$ é potência; $\\mathrm{kWh}$ é potência × tempo = <strong>energia</strong>!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Poder Preditivo',
        tituloCurto: 'Pêndulo Simples',
        titulo: 'Descobrindo Leis Físicas: Pêndulo Simples',
        resumoExpandido:
          'A análise dimensional não serve apenas para checar erros — ela permite <strong>descobrir a forma de uma fórmula</strong>! No pêndulo simples, supondo $T = k\\,m^a L^b g^c$, igualar expoentes revela que <strong>a massa desaparece ($a = 0$)</strong> e o período segue $T = k\\sqrt{L/g}$ (com $k = 2\\pi$ vindo da teoria/experimento).',
        introducao:
          '<p>Imagine que você nunca viu a fórmula do período de um pêndulo. Olhando para ele oscilar, parece razoável testar se $T$ depende da massa $m$, do comprimento do fio $L$ e da gravidade $g$. A mágica acontece quando exigimos que os dois lados tenham dimensão $[T]$!</p>',
        ponteMatematica: [
          '<strong>Sistema linear simples:</strong> igualar os expoentes de $M$, $L$ e $T$ transforma o problema físico em 3 equações de 1º grau bem curtas.'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Pêndulo simples e dedução dimensional do período">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="90" y1="36" x2="210" y2="36" stroke="#334155" stroke-width="4" stroke-linecap="round"/>' +
            '<line x1="150" y1="36" x2="150" y2="152" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,3"/>' +
            '<line x1="150" y1="36" x2="196" y2="142" stroke="#00526B" stroke-width="2.5"/>' +
            '<path d="M104 142 Q150 162 196 142" fill="none" stroke="#D97706" stroke-width="2" stroke-dasharray="4,3"/>' +
            '<circle cx="196" cy="142" r="12" fill="#00526B"/>' +
            '<text x="196" y="146" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">m</text>' +
            '<text x="184" y="88" font-size="11" font-weight="800" fill="#00526B">L</text>' +
            '<line x1="115" y1="74" x2="115" y2="108" stroke="#15803D" stroke-width="2.2"/><polygon points="115,114 110,104 120,104" fill="#15803D"/>' +
            '<text x="104" y="96" text-anchor="end" font-size="11" font-weight="800" fill="#15803D">g</text>' +
            '<rect x="256" y="34" width="394" height="140" rx="10" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<text x="276" y="60" font-size="12" font-weight="800" fill="#00526B">Hipótese:  T = k · mᵃ · Lᵇ · gᶜ</text>' +
            '<text x="276" y="86" font-size="11" font-family="monospace" font-weight="700" fill="#334155">M⁰ L⁰ T¹ = Mᵃ · Lᵇ · (L·T⁻²)ᶜ = Mᵃ · Lᵇ⁺ᶜ · T⁻²ᶜ</text>' +
            '<text x="276" y="114" font-size="11" font-weight="700" fill="#15803D">• M:  a = 0        (a massa NÃO importa!)</text>' +
            '<text x="276" y="136" font-size="11" font-weight="700" fill="#B45309">• T:  −2c = 1  ⇒  c = −1/2</text>' +
            '<text x="276" y="158" font-size="11" font-weight="700" fill="#00526B">• L:  b + c = 0  ⇒  b = +1/2   ⇒   T = k·√(L/g)</text>' +
          '</svg>',
        legendaSvg: 'Apenas com álgebra de expoentes, descobrimos que o período depende de $\\sqrt{L/g}$ e independe da massa $m$.',
        deducao: {
          titulo: 'Dedução passo a passo: método de Rayleigh para o pêndulo',
          condicao: 'pequenas oscilações (sem atrito do ar) e constante $k$ adimensional.',
          passos: [
            {
              titulo: 'Escreva a lei em forma de produto com expoentes desconhecidos',
              eq: '$$T = k\\,m^a\\,L^b\\,g^c$$',
              explicacao: 'Aqui $a$, $b$ e $c$ são as incógnitas que queremos descobrir.'
            },
            {
              titulo: 'Substitua cada variável por sua dimensão',
              eq: '$$M^0 L^0 T^1 = M^a \\cdot L^b \\cdot (L T^{-2})^c = M^a\\,L^{b+c}\\,T^{-2c}$$',
              explicacao: 'Agrupamos as mesmas letras usando as regras de potência.'
            },
            {
              titulo: 'Iguale os expoentes de $M$, $T$ e $L$',
              eq: '$$a = 0, \\qquad -2c = 1 \\implies c = -\\tfrac{1}{2}, \\qquad b + c = 0 \\implies b = +\\tfrac{1}{2}$$',
              explicacao: 'Como $c = -1/2$, $g$ vai para o denominador dentro da raiz quadrada; $b = +1/2$ coloca $L$ no numerador.'
            },
            {
              titulo: 'Reescreva a lei física',
              eq: '$$T = k\\,\\frac{L^{1/2}}{g^{1/2}} = k\\sqrt{\\frac{L}{g}} \\quad (\\text{teoria: } k = 2\\pi)$$',
              explicacao: 'Para determinar o valor exato $k = 2\\pi$, basta medir um único pêndulo no laboratório!'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Se o comprimento $L$ de um pêndulo simples quadruplicar ($L\\\' = 4L$), o que ocorre com o período $T = 2\\pi\\sqrt{L/g}$?',
          solucao: '$T\\\' = 2\\pi\\sqrt{4L/g} = 2\\cdot 2\\pi\\sqrt{L/g} = \\mathbf{2T}$: o período dobra (e independe da massa!).'
        },
        simbolos: [
          { simbolo: '$T$', nome: 'Período de 1 oscilação', detalhe: 'Unidade SI: $\\mathrm{s}$' },
          { simbolo: '$L$', nome: 'Comprimento do fio', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$g$', nome: 'Gravidade local', detalhe: '$\\approx 9{,}81\\,\\mathrm{m/s^2}$' },
          { simbolo: '$2\\pi$', nome: 'Constante adimensional', detalhe: 'Vem da resolução dinâmica' }
        ],
        aplicacoes: [
          {
            titulo: 'Medida da gravidade $g$ em laboratório',
            texto: 'Medindo $L$ e o período $T$ de um pêndulo, obtemos $g = 4\\pi^2 L / T^2$ com ótima precisão usando materiais simples.'
          },
          {
            titulo: 'Escalonamento em Engenharia Civil e Naval',
            texto: 'A frequência natural de estruturas e embarcações obedece às mesmas leis de escala dimensional.'
          }
        ],
        historia:
          'Conta-se que o jovem Galileu percebeu que o período de um lustre balançando na Catedral de Pisa era constante comparando-o com sua própria pulsação — descobrindo o <strong>isocronismo do pêndulo</strong>.',
        errosComuns: [
          '<strong>Achar que o pêndulo mais pesado oscila mais rápido:</strong> para pequenas oscilações, a massa $m$ não altera $T$!',
          '<strong>Esquecer de multiplicar por $4$ no comprimento para dobrar o período:</strong> como $T \\propto \\sqrt{L}$, dobrar $T$ exige quadruplicar $L$.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Teorema Π de Buckingham & Modelos em Escala",
      "subtitulo": "Como a análise dimensional vira ferramenta de projeto para aviões, navios e reatores antes mesmo de construir o protótipo.",
      "ondeQuebra": {
        "resumo": "A análise dimensional simples (\"Momento LEGO\") identifica a forma funcional de uma lei quando há até 3 grandezas independentes. Quando surgem mais variáveis (viscosidade, compressibilidade, tensão superficial), é preciso formar <strong>grupos adimensionais $\\Pi$</strong>:",
        "eq": "$$k = n - r \\qquad \\Pi_1 = f(\\Pi_2, \\Pi_3, \\dots, \\Pi_k)$$",
        "pontos": [
          "<strong>Constantes adimensionais invisíveis:</strong> a análise dimensional nunca revela fatores como $1/2$, $2\\pi$ ou funções $C_d(\\mathrm{Re})$ — ela só organiza os agrupamentos.",
          "<strong>Conflito de semelhança:</strong> num modelo reduzido de navio, é quase impossível igualar simultaneamente o número de Reynolds ($\\mathrm{Re}$, viscosidade) e o de Froude ($\\mathrm{Fr}$, ondas gravitacionais).",
          "<strong>Grandezas dimensionalmente mudas:</strong> ângulos em radianos são adimensionais, mas mudam drasticamente a Física (ex.: $\\sin\\theta$ vs $\\theta$)."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Fenômenos de Transportes",
          "texto": "Números de Reynolds ($\\mathrm{Re}$), Mach ($\\mathrm{Ma}$), Froude ($\\mathrm{Fr}$), Nusselt ($\\mathrm{Nu}$) e Prandtl ($\\mathrm{Pr}$)."
        },
        {
          "disciplina": "Álgebra Linear",
          "texto": "Encontrar grupos adimensionais $\\Pi$ equivale literalmente a calcular o <em>espaço nulo</em> (kernel) da matriz de expoentes dimensionais!"
        },
        {
          "disciplina": "Engenharia Aeronáutica & Civil",
          "texto": "Ensaios de carros, pontes e asas em túnel de vento só representam o protótipo real quando os grupos $\\Pi$ coincidem."
        }
      ],
      "desafio": {
        "titulo": "Testar um submarino em miniatura num tanque de laboratório",
        "enunciado": "Você construiu uma maquete $1:10$ de um submarino para medir o arrasto em água. Para manter o mesmo número de Reynolds $\\mathrm{Re} = \\rho v L / \\mu$ do submarino real ($v_{\\text{real}} = 5\\,\\mathrm{m/s}$), <strong>qual velocidade seria necessária no tanque?</strong> Isso é viável na prática — e que truque os engenheiros usam?",
        "criterios": [
          "Aplicar $v_{\\text{mod}} L_{\\text{mod}} = v_{\\text{real}} L_{\\text{real}}$ e notar que $v_{\\text{mod}} = 50\\,\\mathrm{m/s}$ ($180\\,\\mathrm{km/h}$ em água!).",
          "Identificar problemas físicos dessa velocidade (cavitação, potência gigantesca da bomba, vibração estrutural).",
          "Propor alternativas reais: túnel de vento pressurizado, fluido de menor viscosidade cinemática ou extrapolação semi-empírica."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de Análise Dimensional (M1): testar uma maquete 1:10 de submarino em água mantendo o mesmo Reynolds de v_real = 5 m/s. Me faça perguntas socráticas sobre o problema sem entregar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Barenblatt — Scaling",
          "texto": "Clássico acessível sobre como a análise dimensional e as leis de potência revelam estrutura oculta em problemas complexos."
        },
        {
          "tipo": "Leitura",
          "titulo": "Fox & McDonald — Cap. 7 (Análise Dimensional)",
          "texto": "Passo a passo prático do Teorema Π de Buckingham com exemplos de bombas, hélices e tubulações."
        },
        {
          "tipo": "Projeto",
          "titulo": "Estimativa de Fermi (ordem de grandeza)",
          "texto": "Deduza a potência de uma onda sonora ou a frequência de oscilação de uma gota d'água apenas combinando $[M], [L], [T]$ e depois confira com literatura."
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 1 e Capítulo 15 (Oscilações — Pêndulo Simples).' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Seção 1-3 (Dimensões das Grandezas Físicas) e verificação dimensional.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Estática/Dinâmica (McGraw-Hill).', onde: 'Capítulo 1 (Introdução): consistência dimensional em projetos de Engenharia.' },
      { autor: 'NUSSENZVEIG, H. M.', obra: 'Curso de Física Básica — Vol. 1: Mecânica (Blucher).', onde: 'Análise dimensional e o problema do pêndulo simples.' }
    ]
  };
})();
