/* =========================================================================
   CFIS — Saiba Mais • Módulo M3: MUV & Análise Gráfica
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m3 = {
    codigo: 'M3',
    unidade: 'Unidade 1',
    titulo: 'MUV & Análise Gráfica',
    subtitulo: 'Entenda de uma vez por todas o que é aceleração constante, como cada equação nasce sem decorar fórmulas, o papel dos sinais e como ler gráficos s×t, v×t e a×t na Engenharia.',
    arquivoModulo: 'modulos/m3-muv.html',

    topicos: [
      /* =========================== TÓPICO 1 =========================== */
      {
        id: 't1',
        kicker: 'Tópico 1 de 5 • Taxa de Variação da Velocidade',
        tituloCurto: 'Aceleração & v(t)',
        titulo: 'Aceleração Escalar & Equação da Velocidade',
        resumoExpandido:
          '<strong>Aceleração</strong> mede o quanto a velocidade muda a cada segundo. No <strong>Movimento Uniformemente Variado (MUV)</strong>, essa mudança acontece sempre no mesmo ritmo: se um carro ganha $3\\,\\mathrm{m/s}$ no primeiro segundo, ganha mais $3\\,\\mathrm{m/s}$ no próximo e assim por diante. Por isso, o gráfico $v\\times t$ é uma <strong>reta</strong> descrita por $v(t) = v_0 + a\\,t$.',
        introducao:
          '<p>Quando você pisa de leve e de forma constante no acelerador de um carro em uma reta plana, o ponteiro do velocímetro não salta: ele sobe em passos iguais a cada segundo. Se a cada $1\\,\\mathrm{s}$ a velocidade aumenta em $2\\,\\mathrm{m/s}$ (cerca de $7{,}2\\,\\mathrm{km/h}$), dizemos que a aceleração é $a = +2\\,\\mathrm{m/s^2}$.</p>' +
          '<p>Um jeito muito útil de ler a unidade $\\mathrm{m/s^2}$ em voz alta é: <em>“metros por segundo, por segundo”</em> — ou seja, quantos $\\mathrm{m/s}$ são somados (ou subtraídos) à velocidade em cada segundo que passa.</p>',
        ponteMatematica: [
          '<strong>O símbolo $\\Delta$ (“delta”):</strong> significa sempre <em>valor final menos valor inicial</em>. Assim, $\\Delta v = v - v_0$ e $\\Delta t = t - t_0$.',
          '<strong>Conversão rápida $\\mathrm{km/h} \\leftrightarrow \\mathrm{m/s}$:</strong> para passar de $\\mathrm{km/h}$ para $\\mathrm{m/s}$, <strong>divida por $3{,}6$</strong>. Para voltar, <strong>multiplique por $3{,}6$</strong>. Exemplo: $72\\,\\mathrm{km/h} \\div 3{,}6 = 20\\,\\mathrm{m/s}$.',
          '<strong>Equação da reta ($y = b + m x$):</strong> no gráfico $v\\times t$, o eixo vertical é $v$ (no lugar de $y$), o horizontal é $t$ (no lugar de $x$), $v_0$ é onde a reta corta o eixo vertical ($t=0$) e $a$ é a <strong>inclinação</strong> da reta.'
        ],
        svg:
          '<svg viewBox="0 0 680 260" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Evolução da velocidade segundo a segundo e gráfico v por t">' +
            '<rect x="6" y="6" width="320" height="248" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="166" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Escada da velocidade (a = +2 m/s²)</text>' +
            '<line x1="36" y1="212" x2="296" y2="212" stroke="#334155" stroke-width="2"/>' +
            '<rect x="46" y="182" width="46" height="30" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<text x="69" y="201" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">4 m/s</text>' +
            '<text x="69" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">t = 0 s</text>' +
            '<rect x="108" y="152" width="46" height="60" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<rect x="108" y="152" width="46" height="30" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="131" y="171" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">+2</text>' +
            '<text x="131" y="201" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">6 m/s</text>' +
            '<text x="131" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">t = 1 s</text>' +
            '<rect x="170" y="122" width="46" height="90" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<rect x="170" y="122" width="46" height="30" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="193" y="141" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">+2</text>' +
            '<text x="193" y="201" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">8 m/s</text>' +
            '<text x="193" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">t = 2 s</text>' +
            '<rect x="232" y="92" width="46" height="120" rx="4" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<rect x="232" y="92" width="46" height="30" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.6"/>' +
            '<text x="255" y="111" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">+2</text>' +
            '<text x="255" y="201" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">10 m/s</text>' +
            '<text x="255" y="230" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">t = 3 s</text>' +
            '<text x="166" y="58" text-anchor="middle" font-size="10.5" font-weight="700" fill="#B45309">Cada degrau âmbar vale exatamente +2 m/s</text>' +
            '<text x="166" y="75" text-anchor="middle" font-size="10" fill="#475569">porque a aceleração é constante</text>' +

            '<rect x="348" y="6" width="326" height="248" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="511" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Mesmo movimento no gráfico v × t</text>' +
            '<line x1="396" y1="208" x2="646" y2="208" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="652,208 642,203 642,213" fill="#334155"/>' +
            '<line x1="396" y1="208" x2="396" y2="54" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="396,48 391,58 401,58" fill="#334155"/>' +
            '<text x="388" y="58" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">v</text>' +
            '<text x="646" y="226" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">t (s)</text>' +
            '<text x="388" y="164" text-anchor="end" font-size="10" font-weight="800" fill="#00526B">v₀=4</text>' +
            '<line x1="396" y1="160" x2="606" y2="76" stroke="#D97706" stroke-width="3.2"/>' +
            '<polygon points="466,132 536,132 536,104" fill="rgba(217,119,6,0.18)" stroke="#D97706" stroke-width="1.6" stroke-dasharray="4,3"/>' +
            '<text x="501" y="147" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">Δt = 1 s</text>' +
            '<text x="542" y="121" font-size="10" font-weight="800" fill="#B45309">Δv = +2 m/s</text>' +
            '<circle cx="396" cy="160" r="4.5" fill="#00526B"/>' +
            '<circle cx="466" cy="132" r="4" fill="#D97706"/>' +
            '<circle cx="536" cy="104" r="4" fill="#D97706"/>' +
            '<circle cx="606" cy="76" r="4" fill="#D97706"/>' +
            '<text x="515" y="238" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">Inclinação = Δv / Δt = +2 m/s²</text>' +
          '</svg>',
        legendaSvg: 'A mesma ideia em duas linguagens: à esquerda, a velocidade sobe em degraus iguais; à direita, esses degraus formam uma reta de inclinação constante no gráfico $v\\times t$.',
        deducao: {
          titulo: 'Dedução passo a passo: da definição de aceleração até v(t) = v₀ + a·t',
          condicao: 'aceleração escalar constante ($a = a_m = \\text{cte}$) e cronômetro zerado no início ($t_0 = 0$).',
          passos: [
            {
              titulo: 'Partimos da definição de aceleração média',
              eq: '$$a_m = \\frac{\\Delta v}{\\Delta t} = \\frac{v - v_0}{t - t_0}$$',
              explicacao: 'A aceleração média compara o quanto a velocidade mudou ($v - v_0$) com o tempo gasto para essa mudança ($t - t_0$).'
            },
            {
              titulo: 'Aplicamos as condições do MUV ($a_m = a$ e $t_0 = 0$)',
              eq: '$$a = \\frac{v - v_0}{t}$$',
              explicacao: 'Como o ritmo de variação é constante, a aceleração média coincide com a instantânea em qualquer instante. Zerando o cronômetro no início, $t - 0 = t$.'
            },
            {
              titulo: 'Multiplicamos os dois lados por $t$ (para tirar o denominador)',
              eq: '$$a \\cdot t = v - v_0$$',
              explicacao: 'Tudo que divide do lado direito passa multiplicando para o lado esquerdo — assim eliminamos a fração.'
            },
            {
              titulo: 'Somamos $v_0$ aos dois lados para isolar $v$',
              eq: '$$v(t) = v_0 + a\\,t$$',
              explicacao: 'Pronto! A velocidade final é a velocidade inicial somada ao “ganho” (ou perda, se $a<0$) acumulado ao longo do tempo $t$.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um carro acelera de $36\\,\\mathrm{km/h}$ para $108\\,\\mathrm{km/h}$ em $5{,}0\\,\\mathrm{s}$. Calcule sua aceleração média no SI.',
          solucao: 'Convertendo: $v_0 = 10\\,\\mathrm{m/s}$ e $v = 30\\,\\mathrm{m/s}$. Logo $a = \\dfrac{30 - 10}{5{,}0} = \\mathbf{4{,}0\\,\\mathrm{m/s}^2}$.'
        },
        simbolos: [
          { simbolo: '$v(t)$', nome: 'Velocidade no instante t', detalhe: 'Unidade SI: $\\mathrm{m/s}$' },
          { simbolo: '$v_0$', nome: 'Velocidade inicial (t = 0)', detalhe: 'Unidade SI: $\\mathrm{m/s}$' },
          { simbolo: '$a$', nome: 'Aceleração escalar constante', detalhe: 'Unidade SI: $\\mathrm{m/s^2}$' },
          { simbolo: '$t$', nome: 'Intervalo de tempo', detalhe: 'Unidade SI: $\\mathrm{s}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Testes automotivos (0 a 100 km/h)',
            texto: 'Um carro popular faz $0 \\to 100\\,\\mathrm{km/h}$ ($27{,}8\\,\\mathrm{m/s}$) em cerca de $10\\,\\mathrm{s}$, o que dá $a \\approx 2{,}8\\,\\mathrm{m/s^2}$ ($\\approx 0{,}28\\,g$). Um esportivo pode superar $8\\,\\mathrm{m/s^2}$.'
          },
          {
            titulo: 'Decolagem de aeronaves',
            texto: 'Aviões comerciais aceleram com $a \\approx 2{,}5\\,\\text{a}\\,3{,}5\\,\\mathrm{m/s^2}$ na pista. É essa aceleração constante que permite dimensionar o comprimento mínimo de decolagem.'
          },
          {
            titulo: 'Elevadores prediais',
            texto: 'Por conforto humano, engenheiros limitam a aceleração de partida e parada de elevadores a cerca de $0{,}8\\,\\text{a}\\,1{,}2\\,\\mathrm{m/s^2}$ (evita aquela sensação brusca no estômago).'
          },
          {
            titulo: 'Acelerômetros em smartphones',
            texto: 'O sensor MEMS do celular mede continuamente a aceleração em $\\mathrm{m/s^2}$ — é assim que aplicativos como o <em>Phyphox</em> coletam dados reais de laboratório.'
          }
        ],
        historia:
          'Durante quase dois mil anos (desde Aristóteles), acreditava-se que corpos pesados caíam mais rápido apenas por terem mais massa e sem uma descrição matemática precisa da mudança de velocidade. Foi <strong>Galileu Galilei</strong>, no início do século XVII, quem percebeu que a natureza mais simples de movimento variado é aquela em que a velocidade cresce em <em>partes iguais em tempos iguais</em> — exatamente a definição do MUV.',
        errosComuns: [
          '<strong>Esquecer de converter $\\mathrm{km/h}$ para $\\mathrm{m/s}$:</strong> nunca misture $v$ em $\\mathrm{km/h}$ com $a$ em $\\mathrm{m/s^2}$ e $t$ em $\\mathrm{s}$.',
          '<strong>Escrever $\\mathrm{m/s}$ para aceleração:</strong> $\\mathrm{m/s}$ é velocidade; aceleração é sempre $\\mathrm{m/s^2}$ (pois divide $\\mathrm{m/s}$ por $\\mathrm{s}$).',
          '<strong>Trocar $v$ e $v_0$ no $\\Delta v$:</strong> $\\Delta v = v_{\\text{final}} - v_{\\text{inicial}}$. Se o carro freia de $20$ para $5\\,\\mathrm{m/s}$, $\\Delta v = 5 - 20 = -15\\,\\mathrm{m/s}$ (negativo!).'
        ]
      },

      /* =========================== TÓPICO 2 =========================== */
      {
        id: 't2',
        kicker: 'Tópico 2 de 5 • Regra de Sinais',
        tituloCurto: 'Acelerado vs. Retardado',
        titulo: 'Movimento Acelerado vs. Retardado (e Inversão de Sentido)',
        resumoExpandido:
          'O sinal da aceleração sozinho <strong>não diz</strong> se o corpo está ganhando ou perdendo rapidez. O que decide isso é se <strong>velocidade ($v$) e aceleração ($a$) têm o mesmo sinal ou sinais opostos</strong>: se $v \\cdot a > 0$, o movimento é <strong>acelerado</strong> (o módulo $|v|$ aumenta); se $v \\cdot a < 0$, é <strong>retardado</strong> (o módulo $|v|$ diminui).',
        introducao:
          '<p>Imagine uma rua reta com uma seta pintada no chão indicando o sentido positivo (para a direita). Se um carro está andando <strong>de ré</strong> para a esquerda, a velocidade dele é negativa ($v < 0$). Agora, se alguém o empurra <em>ainda mais para a esquerda</em>, a aceleração também aponta para a esquerda ($a < 0$).</p>' +
          '<p>Ele está ficando mais rápido ou mais devagar? <strong>Mais rápido!</strong> Mesmo com $a$ negativa. Portanto, “aceleração negativa” não é sinônimo de frear: significa apenas que o vetor aceleração aponta no sentido oposto ao eixo escolhido.</p>',
        ponteMatematica: [
          '<strong>Regra de sinais do produto:</strong> sinais iguais dão positivo ($+\\times +=+$ e $-\\times -=+$); sinais diferentes dão negativo ($+\\times -=-$ e $-\\times +=-$).',
          '<strong>Módulo (rapidez) $|v|$:</strong> é o valor da velocidade <em>sem o sinal</em> (o número que aparece no velocímetro). Por exemplo, tanto $v = +10\\,\\mathrm{m/s}$ quanto $v = -10\\,\\mathrm{m/s}$ têm rapidez $|v| = 10\\,\\mathrm{m/s}$.',
          '<strong>Inversão de sentido:</strong> sempre que $v$ muda de sinal (de $+$ para $-$ ou vice-versa), ela precisa passar por zero: $v(t_{\\text{inv}}) = 0 \\implies t_{\\text{inv}} = -v_0 / a$.'
        ],
        svg:
          '<svg viewBox="0 0 680 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Os quatro casos de combinação entre os sinais de v e a">' +
            '<!-- Card 1 -->' +
            '<rect x="8" y="8" width="324" height="100" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="22" y="30" font-size="11.5" font-weight="800" fill="#15803D">1. Progressivo ACELERADO (v &gt; 0, a &gt; 0)</text>' +
            '<line x1="28" y1="68" x2="188" y2="68" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="64" y="48" width="34" height="20" rx="4" fill="#00526B"/>' +
            '<line x1="98" y1="54" x2="152" y2="54" stroke="#15803D" stroke-width="3.2"/><polygon points="158,54 148,49 148,59" fill="#15803D"/>' +
            '<text x="128" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">v →</text>' +
            '<line x1="98" y1="84" x2="146" y2="84" stroke="#D97706" stroke-width="3.2"/><polygon points="152,84 142,79 142,89" fill="#D97706"/>' +
            '<text x="122" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">a →</text>' +
            '<text x="206" y="64" font-size="10.5" font-weight="800" fill="#14532D">v·a &gt; 0</text>' +
            '<text x="206" y="80" font-size="9.8" fill="#166534">|v| aumenta</text>' +

            '<!-- Card 2 -->' +
            '<rect x="348" y="8" width="324" height="100" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.8"/>' +
            '<text x="362" y="30" font-size="11.5" font-weight="800" fill="#B91C1C">2. Progressivo RETARDADO (v &gt; 0, a &lt; 0)</text>' +
            '<line x1="368" y1="68" x2="528" y2="68" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="430" y="48" width="34" height="20" rx="4" fill="#00526B"/>' +
            '<line x1="464" y1="54" x2="516" y2="54" stroke="#15803D" stroke-width="3.2"/><polygon points="522,54 512,49 512,59" fill="#15803D"/>' +
            '<text x="492" y="46" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">v →</text>' +
            '<line x1="430" y1="84" x2="384" y2="84" stroke="#D97706" stroke-width="3.2"/><polygon points="378,84 388,79 388,89" fill="#D97706"/>' +
            '<text x="406" y="98" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">← a</text>' +
            '<text x="546" y="64" font-size="10.5" font-weight="800" fill="#991B1B">v·a &lt; 0</text>' +
            '<text x="546" y="80" font-size="9.8" fill="#B91C1C">|v| diminui</text>' +

            '<!-- Card 3 -->' +
            '<rect x="8" y="122" width="324" height="100" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.8"/>' +
            '<text x="22" y="144" font-size="11.5" font-weight="800" fill="#B91C1C">3. Retrógrado RETARDADO (v &lt; 0, a &gt; 0)</text>' +
            '<line x1="28" y1="182" x2="188" y2="182" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="92" y="162" width="34" height="20" rx="4" fill="#00526B"/>' +
            '<line x1="92" y1="168" x2="44" y2="168" stroke="#15803D" stroke-width="3.2"/><polygon points="38,168 48,163 48,173" fill="#15803D"/>' +
            '<text x="66" y="160" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">← v</text>' +
            '<line x1="126" y1="198" x2="174" y2="198" stroke="#D97706" stroke-width="3.2"/><polygon points="180,198 170,193 170,203" fill="#D97706"/>' +
            '<text x="152" y="212" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">a →</text>' +
            '<text x="206" y="178" font-size="10.5" font-weight="800" fill="#991B1B">v·a &lt; 0</text>' +
            '<text x="206" y="194" font-size="9.8" fill="#B91C1C">|v| diminui</text>' +

            '<!-- Card 4 -->' +
            '<rect x="348" y="122" width="324" height="100" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="362" y="144" font-size="11.5" font-weight="800" fill="#15803D">4. Retrógrado ACELERADO (v &lt; 0, a &lt; 0)</text>' +
            '<line x1="368" y1="182" x2="528" y2="182" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="456" y="162" width="34" height="20" rx="4" fill="#00526B"/>' +
            '<line x1="456" y1="168" x2="404" y2="168" stroke="#15803D" stroke-width="3.2"/><polygon points="398,168 408,163 408,173" fill="#15803D"/>' +
            '<text x="428" y="160" text-anchor="middle" font-size="9.5" font-weight="800" fill="#15803D">← v</text>' +
            '<line x1="456" y1="198" x2="408" y2="198" stroke="#D97706" stroke-width="3.2"/><polygon points="402,198 412,193 412,203" fill="#D97706"/>' +
            '<text x="430" y="212" text-anchor="middle" font-size="9.5" font-weight="800" fill="#B45309">← a</text>' +
            '<text x="546" y="178" font-size="10.5" font-weight="800" fill="#14532D">v·a &gt; 0</text>' +
            '<text x="546" y="194" font-size="9.8" fill="#166534">|v| aumenta</text>' +
          '</svg>',
        legendaSvg: 'Regra visual infalível: setas de $v$ e $a$ no <strong>mesmo sentido</strong> = acelerado (verde). Setas em <strong>sentidos opostos</strong> = retardado (vermelho).',
        deducao: {
          titulo: 'Passo a passo: encontrando o instante da inversão de sentido (v = 0)',
          condicao: 'corpo inicialmente em movimento com aceleração oposta à velocidade ($v_0 \\cdot a < 0$).',
          passos: [
            {
              titulo: 'Escrevemos a função da velocidade',
              eq: '$$v(t) = v_0 + a\\,t$$',
              explicacao: 'A cada segundo, a velocidade se aproxima de zero porque $a$ tem sinal contrário ao de $v_0$.'
            },
            {
              titulo: 'Impusemos a condição de inversão ($v = 0$)',
              eq: '$$0 = v_0 + a\\,t_{\\text{inv}}$$',
              explicacao: 'Para deixar de ir para um lado e começar a voltar, o móvel precisa parar por um único instante.'
            },
            {
              titulo: 'Isolamos o tempo $t_{\\text{inv}}$',
              eq: '$$a\\,t_{\\text{inv}} = -v_0 \\implies t_{\\text{inv}} = -\\frac{v_0}{a}$$',
              explicacao: 'Como $v_0$ e $a$ têm sinais opostos, a razão $-v_0/a$ sempre resulta em um tempo positivo!'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um móvel obedece a $v(t) = -12 + 3t$ (SI). Em que instante ele inverte o sentido e para $t = 2\\,\\mathrm{s}$ o movimento é acelerado ou retardado?',
          solucao: 'Inverte o sentido quando $v = 0 \\implies -12 + 3t = 0 \\implies t = \\mathbf{4\\,\\mathrm{s}}$. Em $t = 2\\,\\mathrm{s}$, $v = -6 < 0$ e $a = +3 > 0$ (sinais opostos): <strong>retardado</strong>!'
        },
        simbolos: [
          { simbolo: '$v \\cdot a > 0$', nome: 'Acelerado', detalhe: 'Mesmo sinal: rapidez $|v|$ cresce' },
          { simbolo: '$v \\cdot a < 0$', nome: 'Retardado', detalhe: 'Sinais opostos: rapidez $|v|$ diminui' },
          { simbolo: '$v > 0$', nome: 'Progressivo', detalhe: 'Avança a favor do eixo $s$' },
          { simbolo: '$v < 0$', nome: 'Retrógrado', detalhe: 'Anda contra o eixo $s$' }
        ],
        aplicacoes: [
          {
            titulo: 'Bola lançada para cima (gravidade $g$)',
            texto: 'Adotando o eixo para cima, $a = -g$ o tempo todo. Na subida ($v > 0$), $v\\cdot a < 0$ (retardado). No topo, $v = 0$. Na descida ($v < 0$), $v\\cdot a > 0$ (acelerado!).'
          },
          {
            titulo: 'Controle de tração e frenagem regenerativa',
            texto: 'Em veículos elétricos, ao desacelerar, o motor aplica um torque oposto ao movimento ($v\\cdot a < 0$) para recuperar energia cinética e recarregar a bateria.'
          }
        ],
        historia:
          'A distinção rigorosa entre o sinal de uma grandeza (escolha de referencial) e o aumento ou diminuição de sua intensidade só se consolidou quando a Física passou a usar eixos cartesianos e vetores — um legado direto de <strong>René Descartes</strong> e <strong>Isaac Newton</strong>.',
        errosComuns: [
          '<strong>Achar que $v = 0$ no ponto mais alto significa $a = 0$:</strong> falso! Na inversão de sentido, a velocidade zera por um instante, mas a aceleração continua agindo (é ela que faz o corpo voltar).'
        ]
      },

      /* =========================== TÓPICO 3 =========================== */
      {
        id: 't3',
        kicker: 'Tópico 3 de 5 • Equação Horária Quadrática',
        tituloCurto: 'Posição s(t) & Galileu',
        titulo: 'Posição no MUV & Números Ímpares de Galileu',
        resumoExpandido:
          'A posição no MUV cresce com o <strong>quadrado do tempo</strong> ($t^2$), formando uma <strong>parábola</strong> no gráfico $s\\times t$: $s(t) = s_0 + v_0 t + \\frac{1}{2} a t^2$. Partindo do repouso ($v_0 = 0$), a cada segundo consecutivo a distância percorrida cresce na proporção dos números ímpares: <strong>$1 : 3 : 5 : 7 \\dots$</strong>.',
        introducao:
          '<p>No Movimento Uniforme (MRU), se você dobra o tempo, dobra a distância. No MUV não é assim: além de andar mais tempo, o corpo também está ficando mais rápido! Esse duplo efeito é o motivo de aparecer um $t^2$ na fórmula.</p>' +
          '<p>O truque geométrico genial para descobrir $s(t)$ sem usar Cálculo Diferencial é olhar para a <strong>área do trapézio</strong> embaixo da reta no gráfico $v\\times t$.</p>',
        ponteMatematica: [
          '<strong>Área do trapézio:</strong> $A = \\dfrac{(\\text{base maior} + \\text{base menor}) \\times \\text{altura}}{2}$. No gráfico $v\\times t$, as bases são $v_0$ e $v$, e a altura (deitada) é o tempo $t$.',
          '<strong>Retângulo + Triângulo (outro jeito de ver a mesma área):</strong> um trapézio pode ser fatiado em um retângulo de área $v_0 \\cdot t$ embaixo e um triângulo de área $\\frac{1}{2} \\cdot t \\cdot (a t) = \\frac{1}{2} a t^2$ em cima.',
          '<strong>Concavidade da parábola ($y = c + bx + ax^2$):</strong> o coeficiente de $t^2$ é $\\frac{1}{2}a$. Se $a > 0$, a parábola abre para cima (sorriso $\\cup$); se $a < 0$, abre para baixo ($\\cap$).'
        ],
        svg:
          '<svg viewBox="0 0 680 245" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Decomposição da área do gráfico v por t em retângulo e triângulo e proporção de Galileu">' +
            '<!-- Esquerda: Retângulo + Triângulo -->' +
            '<rect x="6" y="6" width="328" height="232" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="170" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">De onde nasce cada termo de s(t)?</text>' +
            '<line x1="48" y1="196" x2="306" y2="196" stroke="#334155" stroke-width="2"/>' +
            '<line x1="48" y1="196" x2="48" y2="50" stroke="#334155" stroke-width="2"/>' +
            '<rect x="48" y="136" width="212" height="60" fill="rgba(0,82,107,0.16)" stroke="#00526B" stroke-width="1.8"/>' +
            '<polygon points="48,136 260,136 260,64" fill="rgba(217,119,6,0.22)" stroke="#D97706" stroke-width="1.8"/>' +
            '<line x1="48" y1="136" x2="260" y2="64" stroke="#D97706" stroke-width="3"/>' +
            '<text x="154" y="170" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Retângulo = v₀ · t</text>' +
            '<text x="195" y="116" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Triângulo</text>' +
            '<text x="195" y="130" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">= ½ · a · t²</text>' +
            '<text x="41" y="140" text-anchor="end" font-size="10" font-weight="800" fill="#00526B">v₀</text>' +
            '<text x="41" y="68" text-anchor="end" font-size="10" font-weight="800" fill="#B45309">v</text>' +
            '<text x="260" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#475569">t</text>' +
            '<text x="267" y="102" font-size="9.5" font-weight="800" fill="#B45309">a·t</text>' +
            '<text x="170" y="228" text-anchor="middle" font-size="10" font-weight="700" fill="#334155">Δs = Área total = v₀·t + ½·a·t²</text>' +

            '<!-- Direita: Escada 1:3:5 de Galileu -->' +
            '<rect x="348" y="6" width="326" height="232" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="511" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">Números ímpares de Galileu (v₀ = 0)</text>' +
            '<line x1="378" y1="90" x2="648" y2="90" stroke="#334155" stroke-width="2"/>' +
            '<!-- Barras de deslocamento acumulado 1, 4, 9 -->' +
            '<rect x="378" y="72" width="28" height="18" fill="#15803D" rx="2"/>' +
            '<text x="392" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#15803D">1d</text>' +
            '<rect x="406" y="72" width="84" height="18" fill="#D97706" rx="2"/>' +
            '<text x="448" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">+3d</text>' +
            '<rect x="490" y="72" width="140" height="18" fill="#B91C1C" rx="2"/>' +
            '<text x="560" y="64" text-anchor="middle" font-size="10" font-weight="800" fill="#B91C1C">+5d</text>' +
            '<circle cx="378" cy="90" r="4" fill="#0F172A"/>' +
            '<circle cx="406" cy="90" r="4" fill="#15803D"/>' +
            '<circle cx="490" cy="90" r="4" fill="#D97706"/>' +
            '<circle cx="630" cy="90" r="4" fill="#B91C1C"/>' +
            '<text x="378" y="110" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#475569">0s</text>' +
            '<text x="406" y="110" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#15803D">1s</text>' +
            '<text x="490" y="110" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#B45309">2s</text>' +
            '<text x="630" y="110" text-anchor="middle" font-size="9.5" font-family="monospace" fill="#B91C1C">3s</text>' +
            '<!-- Resumo -->' +
            '<rect x="374" y="128" width="274" height="90" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>' +
            '<text x="388" y="150" font-size="10.5" font-weight="800" fill="#15803D">• 1º segundo (0 → 1 s):  1 d   (total = 1² d = 1 d)</text>' +
            '<text x="388" y="172" font-size="10.5" font-weight="800" fill="#B45309">• 2º segundo (1 → 2 s): +3 d   (total = 2² d = 4 d)</text>' +
            '<text x="388" y="194" font-size="10.5" font-weight="800" fill="#B91C1C">• 3º segundo (2 → 3 s): +5 d   (total = 3² d = 9 d)</text>' +
            '<text x="511" y="212" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">sendo d = ½·a·(1 s)²</text>' +
          '</svg>',
        legendaSvg: 'À esquerda, a decomposição visual da fórmula $s(t)$ em um retângulo ($v_0 t$) mais um triângulo ($\\frac{1}{2}at^2$). À direita, os saltos ímpares $1:3:5$ descobertos por Galileu.',
        deducao: {
          titulo: 'Dedução passo a passo: da área do trapézio até s(t) = s₀ + v₀t + ½at²',
          condicao: '$a = \\text{cte}$ e $t_0 = 0$.',
          passos: [
            {
              titulo: 'Escrevemos o deslocamento como área do trapézio em $v \\times t$',
              eq: '$$\\Delta s = \\frac{(v_0 + v)\\,t}{2}$$',
              explicacao: 'Em qualquer gráfico $v \\times t$, a área entre a curva e o eixo do tempo equivale ao deslocamento $\\Delta s$. No MUV essa figura é um trapézio.'
            },
            {
              titulo: 'Substituímos $v$ por $v_0 + a\\,t$',
              eq: '$$\\Delta s = \\frac{\\big(v_0 + (v_0 + a\\,t)\\big)\\,t}{2} = \\frac{(2v_0 + a\\,t)\\,t}{2}$$',
              explicacao: 'Trocamos $v$ pela equação já deduzida no Tópico 1. Note que $v_0 + v_0 = 2v_0$.'
            },
            {
              titulo: 'Aplicamos a distributiva com $t$ e dividimos cada termo por $2$',
              eq: '$$\\Delta s = \\frac{2v_0 t + a\\,t^2}{2} = v_0 t + \\frac{1}{2}a\\,t^2$$',
              explicacao: 'No primeiro termo, o $2$ de cima cancela com o $2$ de baixo ($\\frac{2v_0 t}{2} = v_0 t$). No segundo termo, sobra $\\frac{1}{2}a t^2$.'
            },
            {
              titulo: 'Trocamos $\\Delta s$ por $s(t) - s_0$ e isolamos $s(t)$',
              eq: '$$s(t) = s_0 + v_0 t + \\frac{1}{2}a\\,t^2$$',
              explicacao: 'Somamos $s_0$ aos dois lados e chegamos à equação horária completa da posição no MUV.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Partindo do repouso com $a = 2\\,\\mathrm{m/s}^2$, que distância o corpo percorre nos primeiros $4\\,\\mathrm{s}$?',
          solucao: '$s - s_0 = \\frac{1}{2}at^2 = \\frac{1}{2}(2)(4^2) = \\mathbf{16\\,\\mathrm{m}}$. Pelos números de Galileu: $1 + 3 + 5 + 7 = 16\\,\\mathrm{m}$!'
        },
        simbolos: [
          { simbolo: '$s(t)$', nome: 'Posição no instante t', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$s_0$', nome: 'Posição inicial (t = 0)', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$v_0 t$', nome: 'Parcela se não acelerasse', detalhe: 'Mesma do MRU ($\\mathrm{m}$)' },
          { simbolo: '$\\frac{1}{2}a t^2$', nome: 'Parcela extra da aceleração', detalhe: 'Fator $\\frac{1}{2}$ vem da área do triângulo' }
        ],
        aplicacoes: [
          {
            titulo: 'Análise de queda e tempo de voo',
            texto: 'Na construção civil e em segurança do trabalho, a altura de queda livre segue $h = \\frac{1}{2}g t^2$ (com $g \\approx 9{,}8\\,\\mathrm{m/s^2}$). Uma queda de $5\\,\\mathrm{m}$ leva apenas $\\approx 1\\,\\mathrm{s}$.'
          },
          {
            titulo: 'Dimensionamento de pistas e rampas',
            texto: 'Ao projetar rampas de escape de caminhões ou pistas de teste, a função quadrática determina a distância percorrida a cada instante durante a aceleração ou frenagem.'
          }
        ],
        historia:
          'Sem relógios digitais, <strong>Galileu Galilei</strong> usou um plano inclinado bem polido e um <em>clepsidra</em> (relógio de água) para “desacelerar” a gravidade. Pesando a água escoada a cada trecho, ele comprovou em <em>Duas Novas Ciências</em> (1638) que a distância total cresce como o quadrado do tempo ($1, 4, 9, 16\\dots$) — um marco fundador da Ciência Experimental.',
        errosComuns: [
          '<strong>Esquecer o $\\frac{1}{2}$ antes de $a t^2$:</strong> erro clássico! Lembre que o termo $\\frac{1}{2}at^2$ é a área de um <em>triângulo</em>, não de um retângulo.',
          '<strong>Elevar $(a t)^2$ em vez de $a (t^2)$:</strong> apenas o tempo $t$ está ao quadrado na fórmula.'
        ]
      },

      /* =========================== TÓPICO 4 =========================== */
      {
        id: 't4',
        kicker: 'Tópico 4 de 5 • Eliminando o Tempo',
        tituloCurto: 'Torricelli & Frenagem',
        titulo: 'Equação de Torricelli & Distância de Frenagem',
        resumoExpandido:
          'Quando um problema <strong>não informa o tempo</strong> (e nem pede o tempo), usamos a equação de Torricelli: $v^2 = v_0^2 + 2\\,a\\,\\Delta s$. Ela revela uma lição vital para a Engenharia e o trânsito: <strong>dobrar a velocidade quadruplica a distância de frenagem</strong> ($d \\propto v_0^2$).',
        introducao:
          '<p>Em muitas situações reais — um carro freando bruscamente antes de um obstáculo, um projétil acelerando dentro de um cano ou uma pedra atingindo o chão — ninguém cronometrou quanto tempo durou o trajeto. O que sabemos são as <strong>velocidades</strong> e a <strong>distância</strong>.</p>' +
          '<p>Torricelli é simplesmente a combinação inteligente das equações dos Tópicos 1 e 3 feita para <em>sumir com a letra $t$</em>.</p>',
        ponteMatematica: [
          '<strong>Produto notável (diferença de quadrados):</strong> $(v + v_0)(v - v_0) = v^2 - v_0^2$. É exatamente essa identidade algébrica que simplifica a conta em uma única linha.',
          '<strong>Proporcionalidade quadrática:</strong> na frenagem até parar ($v = 0$), temos $d = \\dfrac{v_0^2}{2|a|}$. Se $v_0$ dobra ($2v_0$), $(2v_0)^2 = 4 v_0^2$, ou seja, a distância vira <strong>$4\\times$ maior</strong>!'
        ],
        svg:
          '<svg viewBox="0 0 680 205" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual da distância de frenagem ao dobrar a velocidade">' +
            '<rect x="6" y="6" width="668" height="193" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">Efeito quadrático de Torricelli na frenagem (mesmo freio: |a| = 5 m/s²)</text>' +
            '<!-- Linha 1: 15 m/s -->' +
            '<text x="26" y="72" font-size="11" font-weight="800" fill="#1E293B">54 km/h</text>' +
            '<text x="26" y="87" font-size="9.5" fill="#64748B">(15 m/s)</text>' +
            '<rect x="96" y="60" width="38" height="22" rx="4" fill="#00526B"/>' +
            '<rect x="134" y="64" width="110" height="14" rx="3" fill="#BBF7D0" stroke="#15803D" stroke-width="1.6"/>' +
            '<text x="189" y="74.5" text-anchor="middle" font-size="9.5" font-weight="800" fill="#14532D">d = 22,5 m</text>' +
            '<rect x="244" y="54" width="6" height="34" rx="2" fill="#15803D"/>' +
            '<!-- Linha 2: 30 m/s -->' +
            '<text x="26" y="138" font-size="11" font-weight="800" fill="#B91C1C">108 km/h</text>' +
            '<text x="26" y="153" font-size="9.5" fill="#64748B">(30 m/s)</text>' +
            '<rect x="96" y="126" width="38" height="22" rx="4" fill="#00526B"/>' +
            '<rect x="134" y="130" width="440" height="14" rx="3" fill="#FECACA" stroke="#B91C1C" stroke-width="1.6"/>' +
            '<line x1="244" y1="126" x2="244" y2="148" stroke="#B91C1C" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="354" y1="126" x2="354" y2="148" stroke="#B91C1C" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<line x1="464" y1="126" x2="464" y2="148" stroke="#B91C1C" stroke-width="1.2" stroke-dasharray="3,2"/>' +
            '<text x="354" y="140.5" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">d = 90,0 m  (4 × maior!)</text>' +
            '<rect x="574" y="120" width="6" height="34" rx="2" fill="#B91C1C"/>' +
            '<text x="340" y="182" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">Dobrou a velocidade (2×) → a energia cinética e a distância de parada quadruplicam (2² = 4×)</text>' +
          '</svg>',
        legendaSvg: 'A mesma desaceleração de freio precisa de <strong>4 vezes mais pista</strong> para parar um carro ao dobro da velocidade (sem contar ainda a distância percorrida durante o tempo de reação do motorista!).',
        deducao: {
          titulo: 'Dedução passo a passo: eliminando o tempo t até v² = v₀² + 2·a·Δs',
          condicao: '$a = \\text{cte}$ e $a \\neq 0$.',
          passos: [
            {
              titulo: 'Isolamos o tempo $t$ na equação da velocidade',
              eq: '$$v = v_0 + a\\,t \\implies t = \\frac{v - v_0}{a}$$',
              explicacao: 'Subtraímos $v_0$ dos dois lados e depois dividimos por $a$ (permitido pois $a \\neq 0$).'
            },
            {
              titulo: 'Substituímos esse $t$ na fórmula da área do trapézio',
              eq: '$$\\Delta s = \\left(\\frac{v + v_0}{2}\\right) \\cdot \\left(\\frac{v - v_0}{a}\\right)$$',
              explicacao: 'Colocamos a expressão de $t$ dentro de $\\Delta s = \\frac{(v_0+v)t}{2}$.'
            },
            {
              titulo: 'Multiplicamos os numeradores usando o produto notável',
              eq: '$$\\Delta s = \\frac{v^2 - v_0^2}{2a}$$',
              explicacao: 'Em cima, $(v+v_0)(v-v_0) = v^2 - v_0^2$. Em baixo, $2 \\cdot a = 2a$.'
            },
            {
              titulo: 'Multiplicamos por $2a$ e isolamos $v^2$',
              eq: '$$2a\\,\\Delta s = v^2 - v_0^2 \\implies v^2 = v_0^2 + 2\\,a\\,\\Delta s$$',
              explicacao: 'Pronto! Uma relação direta entre velocidades, aceleração e deslocamento — totalmente livre do tempo $t$.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um veículo a $20\\,\\mathrm{m/s}$ freia com desaceleração de $a = -4\\,\\mathrm{m/s}^2$. Qual a distância de frenagem até parar?',
          solucao: 'Por Torricelli: $0^2 = 20^2 + 2(-4)\\Delta s \\implies 8\\Delta s = 400 \\implies \\Delta s = \\mathbf{50\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: '$v^2$', nome: 'Quadrado da vel. final', detalhe: 'Unidade SI: $\\mathrm{m^2/s^2}$' },
          { simbolo: '$v_0^2$', nome: 'Quadrado da vel. inicial', detalhe: 'Unidade SI: $\\mathrm{m^2/s^2}$' },
          { simbolo: '$a$', nome: 'Aceleração escalar', detalhe: 'Negativa na frenagem ($v>0$)' },
          { simbolo: '$\\Delta s$', nome: 'Deslocamento no trecho', detalhe: 'Unidade SI: $\\mathrm{m}$' }
        ],
        aplicacoes: [
          {
            titulo: 'Perícia de acidentes e radares',
            texto: 'Peritos medem as marcas de pneu no asfalto ($\\Delta s$) e o atrito da pista ($a$) para estimar a velocidade inicial $v_0 = \\sqrt{2|a|\\Delta s}$ antes da colisão.'
          },
          {
            titulo: 'Engenharia de tráfego (distância de visibilidade)',
            texto: 'Normas rodoviárias somam a distância de reação ($v_0 \\cdot t_r$) à distância de frenagem de Torricelli ($v_0^2 / 2|a|$) para definir onde colocar placas, semáforos e faixas de pedestres.'
          }
        ],
        historia:
          '<strong>Evangelista Torricelli</strong> (1608–1647) foi discípulo de Galileu em Florença e é famoso também pelo barômetro de mercúrio. Na cinemática, a relação que leva seu nome antecipava uma conexão profunda com a conservação de energia: multiplicando $v^2 = v_0^2 + 2a\\Delta s$ por $\\frac{m}{2}$, obtemos exatamente o <strong>Teorema Trabalho-Energia Cinética</strong>!',
        errosComuns: [
          '<strong>Esquecer de tirar a raiz quadrada no final:</strong> a fórmula calcula $v^2$, não $v$.',
          '<strong>Usar $a > 0$ numa frenagem com $v_0 > 0$:</strong> você acabaria encontrando $v^2 < 0$ (raiz de número negativo!) ou uma velocidade maior que a inicial.'
        ]
      },

      /* =========================== TÓPICO 5 =========================== */
      {
        id: 't5',
        kicker: 'Tópico 5 de 5 • Leitura Integrada',
        tituloCurto: 'Gráficos: Áreas & Inclinações',
        titulo: 'Áreas & Inclinações nos Gráficos s×t, v×t e a×t',
        resumoExpandido:
          'Os três gráficos do MUV formam uma única escada lógica. Para <strong>descer</strong> ($s \\to v \\to a$), lemos a <strong>inclinação</strong> (taxa de variação / derivada). Para <strong>subir</strong> ($a \\to v \\to s$), calculamos a <strong>área sob a curva</strong> (acúmulo / integral). Além disso, apenas no MUV vale a média aritmética $v_m = \\frac{v_0 + v_f}{2}$.',
        introducao:
          '<p>Muitos alunos decoram dezenas de fórmulas separadas quando, na verdade, quase toda a Cinemática cabe em uma imagem mental só: <strong>inclinação desce o andar, área sobe o andar</strong>.</p>' +
          '<p>Essa mesma ideia é exatamente o coração do Cálculo (Derivadas e Integrais) que você usará ao longo de toda a Engenharia.</p>',
        ponteMatematica: [
          '<strong>Inclinação (coeficiente angular):</strong> é “quanto sobe dividido por quanto anda” ($\\dfrac{\\Delta y}{\\Delta x}$). Quanto mais empinada a reta, maior o valor.',
          '<strong>Área com sinal:</strong> áreas <em>acima</em> do eixo do tempo somam ($+$); áreas <em>abaixo</em> do eixo do tempo subtraem ($-$), pois ali o corpo está andando no sentido retrógrado.',
          '<strong>Quando vale $v_m = \\frac{v_0+v_f}{2}$?</strong> <em>Somente</em> quando $a$ é constante (reta no gráfico $v\\times t$). Se a aceleração mudar no meio do caminho, use sempre $v_m = \\Delta s / \\Delta t$.'
        ],
        svg:
          '<svg viewBox="0 0 680 235" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa conceitual ligando gráficos s por t, v por t e a por t por inclinação e área">' +
            '<defs>' +
              '<marker id="sm-arr-b" viewBox="0 0 10 10" refX="2.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 z" fill="#00526B"/></marker>' +
              '<marker id="sm-arr-g" viewBox="0 0 10 10" refX="2.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M0 0.8 L10 5 L0 9.2 z" fill="#15803D"/></marker>' +
            '</defs>' +
            '<rect x="6" y="6" width="668" height="223" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="29" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">O mapa mestre dos gráficos do MUV (ponte para Derivadas e Integrais)</text>' +

            '<!-- Caixa s x t -->' +
            '<rect x="26" y="64" width="166" height="122" rx="10" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/>' +
            '<text x="109" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">s × t  (Parábola)</text>' +
            '<line x1="50" y1="164" x2="170" y2="164" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="50" y1="164" x2="50" y2="98" stroke="#334155" stroke-width="1.6"/>' +
            '<path d="M50 162 Q108 162 162 104" fill="none" stroke="#00526B" stroke-width="2.8"/>' +
            '<text x="109" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">a &gt; 0 → concav. p/ cima</text>' +

            '<!-- Caixa v x t -->' +
            '<rect x="257" y="64" width="166" height="122" rx="10" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="340" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">v × t  (Reta inclinada)</text>' +
            '<line x1="281" y1="164" x2="401" y2="164" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="281" y1="164" x2="281" y2="98" stroke="#334155" stroke-width="1.6"/>' +
            '<polygon points="281,164 281,142 390,104 390,164" fill="rgba(217,119,6,0.22)"/>' +
            '<line x1="281" y1="142" x2="390" y2="104" stroke="#D97706" stroke-width="2.8"/>' +
            '<text x="340" y="152" text-anchor="middle" font-size="10" font-weight="800" fill="#B45309">Δs</text>' +
            '<text x="340" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">Área = Δs | Inclin. = a</text>' +

            '<!-- Caixa a x t -->' +
            '<rect x="488" y="64" width="166" height="122" rx="10" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="571" y="86" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">a × t  (Constante)</text>' +
            '<line x1="512" y1="164" x2="632" y2="164" stroke="#334155" stroke-width="1.6"/>' +
            '<line x1="512" y1="164" x2="512" y2="98" stroke="#334155" stroke-width="1.6"/>' +
            '<rect x="512" y="122" width="108" height="42" fill="rgba(21,128,61,0.22)"/>' +
            '<line x1="512" y1="122" x2="620" y2="122" stroke="#15803D" stroke-width="2.8"/>' +
            '<text x="566" y="147" text-anchor="middle" font-size="10" font-weight="800" fill="#15803D">Δv</text>' +
            '<text x="571" y="179" text-anchor="middle" font-size="9.2" font-weight="700" fill="#475569">Área = Δv | Inclin. = 0</text>' +

            '<!-- Setas ida (inclinação) -->' +
            '<path d="M196 108 L252 108" stroke="#00526B" stroke-width="2.4" marker-end="url(#sm-arr-b)"/>' +
            '<text x="224" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="#00526B">Inclinação</text>' +
            '<path d="M427 108 L483 108" stroke="#00526B" stroke-width="2.4" marker-end="url(#sm-arr-b)"/>' +
            '<text x="455" y="99" text-anchor="middle" font-size="9" font-weight="800" fill="#00526B">Inclinação</text>' +

            '<!-- Setas volta (área) -->' +
            '<path d="M252 146 L196 146" stroke="#15803D" stroke-width="2.4" marker-end="url(#sm-arr-g)"/>' +
            '<text x="224" y="160" text-anchor="middle" font-size="9" font-weight="800" fill="#15803D">Área</text>' +
            '<path d="M483 146 L427 146" stroke="#15803D" stroke-width="2.4" marker-end="url(#sm-arr-g)"/>' +
            '<text x="455" y="160" text-anchor="middle" font-size="9" font-weight="800" fill="#15803D">Área</text>' +

            '<text x="340" y="212" text-anchor="middle" font-size="10.2" font-weight="700" fill="#334155">Para a direita (→): inclinação = derivada    •    Para a esquerda (←): área = integral</text>' +
          '</svg>',
        legendaSvg: 'Memorize esta ponte: ela funciona no MUV e continuará funcionando no Módulo 4 (Derivadas na Cinemática) e em toda a Engenharia.',
        deducao: {
          titulo: 'Dedução passo a passo: por que $v_m = (v_0 + v_f) / 2$ no MUV',
          condicao: 'aceleração escalar constante ($a = \\text{cte}$).',
          passos: [
            {
              titulo: 'Partimos da definição universal de velocidade média',
              eq: '$$v_m = \\frac{\\Delta s}{\\Delta t}$$',
              explicacao: 'Esta definição vale sempre — em qualquer movimento.'
            },
            {
              titulo: 'Trocamos $\\Delta s$ pela área do trapézio no gráfico $v \\times t$',
              eq: '$$\\Delta s = \\frac{(v_0 + v_f)\\,\\Delta t}{2}$$',
              explicacao: 'Como o gráfico $v \\times t$ do MUV é uma reta, a área entre $t_0$ e $t_f$ é exatamente um trapézio.'
            },
            {
              titulo: 'Substituímos na velocidade média e cancelamos $\\Delta t$',
              eq: '$$v_m = \\frac{\\frac{(v_0 + v_f)\\,\\Delta t}{2}}{\\Delta t} = \\frac{v_0 + v_f}{2}$$',
              explicacao: 'O $\\Delta t$ em cima e em baixo se cancelam, sobrando a média aritmética simples entre $v_0$ e $v_f$.'
            }
          ]
        },
        exemploResolvido: {
          enunciado: 'No gráfico $v \\times t$, a velocidade sobe linearmente de $4\\,\\mathrm{m/s}$ ($t=0$) para $12\\,\\mathrm{m/s}$ ($t=4\\,\\mathrm{s}$). Ache $a$ e $\\Delta s$.',
          solucao: 'Inclinação: $a = \\dfrac{12-4}{4} = \\mathbf{2{,}0\\,\\mathrm{m/s}^2}$. Área do trapézio: $\\Delta s = \\dfrac{(4+12)\\cdot 4}{2} = \\mathbf{32\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: 'Inclinação($s\\times t$)', nome: 'Velocidade $v$', detalhe: 'Taxa de variação da posição' },
          { simbolo: 'Inclinação($v\\times t$)', nome: 'Aceleração $a$', detalhe: 'Taxa de variação da velocidade' },
          { simbolo: 'Área($v\\times t$)', nome: 'Deslocamento $\\Delta s$', detalhe: 'Com sinal ($+$ acima, $-$ abaixo)' },
          { simbolo: 'Área($a\\times t$)', nome: 'Variação $\\Delta v$', detalhe: 'Soma-se a $v_0$ para achar $v_f$' }
        ],
        aplicacoes: [
          {
            titulo: 'Perfis de movimento de elevadores e trens',
            texto: 'Engenheiros controlam o conforto e o consumo energético desenhando exatamente o trapézio no gráfico $v\\times t$ (aceleração → cruzeiro → frenagem).'
          },
          {
            titulo: 'Análise de dados experimentais (Phyphox / Lab de Dados)',
            texto: 'Quando o sensor mede $a(t)$, somar retângulos (integração numérica) recupera $v(t)$, e uma segunda integração recupera a posição $s(t)$ — exatamente o princípio da navegação inercial (IMU).'
          }
        ],
        historia:
          'Antes mesmo de Galileu, no século XIV, os estudiosos de Oxford (<strong>Calculadores de Merton</strong>) e <strong>Nicole Oresme</strong> já usavam gráficos geométricos para demonstrar o <em>Teorema da Velocidade Média</em> — relacionando a área de um triângulo à de um retângulo de altura média $\\frac{v_0+v_f}{2}$.',
        errosComuns: [
          '<strong>Calcular a área até o eixo vertical em vez do eixo do tempo:</strong> a área física é sempre entre a curva e o eixo horizontal ($t$).',
          '<strong>Usar $v_m = \\frac{v_0+v_f}{2}$ em um movimento com aceleração variável:</strong> se o gráfico $v\\times t$ não for uma única reta, essa fórmula falha.'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Jerk (d³x/dt³), Frenagem Real & Perfis de Movimento",
      "subtitulo": "Por que elevadores, trens e robôs industriais não podem saltar instantaneamente de a = 0 para a = a_max.",
      "ondeQuebra": {
        "resumo": "No MUV ideal, a aceleração é uma constante que liga e desliga em degrau instantâneo. Em máquinas e no conforto humano, o que sentimos como \"tranco\" é a <strong>taxa de variação da aceleração (jerk)</strong>:",
        "eq": "$$j(t) = \\frac{da}{dt} = \\frac{d^3 x}{dt^3} \\qquad a(t) = \\text{perfil S-curve}$$",
        "pontos": [
          "<strong>Conforto e desgaste mecânico:</strong> degraus bruscos em $a(t)$ excitam vibrações estruturais e aumentam fadiga em cabos, engrenagens e eixos.",
          "<strong>Frenagem real (ABS e reação):</strong> a distância de parada combina $d_{\\text{reação}} = v_0 t_r$ + frenagem limitada por atrito variável ($\\mu(v)$, pista molhada, aquecimento do disco).",
          "<strong>Aceleração não uniforme:</strong> carros reais aceleram com torque/potência limitados — em alta velocidade, $a(v) \\approx P/(mv)$ cai hiperbolicamente!"
        ]
      },
      "conexoes": [
        {
          "disciplina": "Cálculo Integral",
          "texto": "A área sob o gráfico $a(t)$ é $\\Delta v$, e a área sob $v(t)$ é $\\Delta s$ — funciona para qualquer curva suave, não só retas e trapézios."
        },
        {
          "disciplina": "Automação & Robótica (CNC)",
          "texto": "Controladores de motores planejam trajetórias <em>S-curve</em> (jerk limitado) para ganhar velocidade sem vibrar a ferramenta."
        },
        {
          "disciplina": "Engenharia de Tráfego",
          "texto": "Projeto de tempo de sinal amarelo, raios de curva e distâncias mínimas de visibilidade usam frenagem + tempo de percepção-reação."
        }
      ],
      "desafio": {
        "titulo": "Por que dobrar a velocidade quadruplica (ou mais) o risco de colisão?",
        "enunciado": "Um motorista urbano passa de $40\\,\\mathrm{km/h}$ para $80\\,\\mathrm{km/h}$ na mesma via seca, com tempo de reação de $1{,}0\\,\\mathrm{s}$ e mesma desaceleração máxima. <strong>Compare o peso do termo de reação vs. frenagem</strong> — e explique o que aconteceria se o engenheiro ignorasse o limite de jerk em um elevador hospitalar.",
        "criterios": [
          "Separar $d_{\\text{total}} = v_0 t_r + v_0^2/(2a)$ e mostrar que um termo escala com $v_0$ e o outro com $v_0^2$.",
          "Traduzir o resultado em impacto prático (ex.: energia cinética cresce $4\\times$ e a velocidade no ponto em que o carro de $40\\,\\mathrm{km/h}$ já parou ainda é assustadoramente alta!).",
          "Explicar fisicamente por que limitar $j = da/dt$ evita quedas de pacientes e vibrações em cabos de elevador."
        ],
        "promptGuru": "Estou no desafio aberto 'Para ir Além' de MUV (M3): comparar distância de parada a 40 km/h vs 80 km/h com reação de 1 s e pensar no papel do jerk em um elevador hospitalar. Me faça perguntas socráticas sem entregar os cálculos prontos!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Beer & Johnston — Dinâmica (Cap. 11)",
          "texto": "Apresenta cinemática retilínea com gráficos não lineares, aceleração variável $a(v)$ e $a(s)$."
        },
        {
          "tipo": "Leitura",
          "titulo": "Notas sobre S-Curve Motion Profiles",
          "texto": "Padrão de indústria para entender por que servos, impressoras 3D e elevadores controlam jerk."
        },
        {
          "tipo": "Projeto",
          "titulo": "Perfil real de elevador com acelerômetro",
          "texto": "Use o Phyphox dentro de um elevador, integre $a(t)$ numericamente e examine os resíduos de um ajuste MUV no Lab de Dados.",
          "href": "lab-dados.html?preset=mruv",
          "linkLabel": "Abrir preset MRUV →"
        }
      ]
    },


    referencias: [
      {
        autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.',
        obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).',
        onde: 'Capítulo 2 (Movimento Retilíneo): definição de aceleração, MUV, derivação das equações cinemáticas e interpretação gráfica.'
      },
      {
        autor: 'TIPLER, P. A.; MOSCA, G.',
        obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).',
        onde: 'Capítulo 2 (Movimento em Uma Dimensão): velocidade e aceleração médias e instantâneas, movimento com aceleração constante e exemplos resolvidos de frenagem.'
      },
      {
        autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.',
        obra: 'Mecânica Vetorial para Engenheiros: Dinâmica (McGraw-Hill).',
        onde: 'Capítulo 11 (Cinemática de Partículas): abordagem orientada à Engenharia, métodos gráficos e curvas s-t, v-t e a-t.'
      },
      {
        autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.',
        obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).',
        onde: 'Capítulo 8 (Movimento): intuição física sobre velocidade, aceleração, taxas de variação e a ponte natural com o Cálculo.'
      },
      {
        autor: 'NUSSENZVEIG, H. M.',
        obra: 'Curso de Física Básica — Vol. 1: Mecânica (Blucher).',
        onde: 'Capítulo 2 (Cinemática Escalar): rigor conceitual, história (Galileu e plano inclinado) e análise dimensional.'
      }
    ]
  };
})();
