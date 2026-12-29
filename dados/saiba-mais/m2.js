/* =========================================================================
   CFIS — Saiba Mais • Módulo M2: Introdução à Cinemática & MRU
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m2 = {
    codigo: 'M2',
    unidade: 'Unidade 1',
    titulo: 'Introdução à Cinemática & MRU',
    subtitulo: 'Construa a base sólida da Cinemática: referencial, deslocamento vs. distância, velocidade média e harmônica, travessia de corpo extenso, encontro de móveis e leitura gráfica.',
    arquivoModulo: 'modulos/m2-mru.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 6 • Cinemática Escalar',
        tituloCurto: 'Referencial & Trajetória',
        titulo: 'Referencial & Relatividade da Trajetória',
        resumoExpandido:
          '<strong>Repouso, movimento e trajetória não são absolutos</strong>: eles dependem rigorosamente do <strong>referencial</strong> (observador) escolhido. Além disso, quando o tamanho do corpo é desprezível frente às distâncias do problema, tratamo-lo como <strong>ponto material</strong>.',
        introducao:
          '<p>Sentado dentro de um ônibus em velocidade constante, você está em repouso em relação ao motorista, mas se move rapidamente em relação a um poste na calçada.</p>' +
          '<p>Da mesma forma, se você deixar cair uma moeda dentro do trem, para você ela cai em <em>linha reta vertical</em>; para quem está na estação vendo o trem passar, ela desenha uma <em>parábola</em>!</p>',
        ponteMatematica: [
          '<strong>Eixo orientado:</strong> na Cinemática 1D, desenhamos uma reta numérica com origem $0$ e sentido positivo ($+$). Quem está depois do $0$ tem posição positiva; antes do $0$, negativa.'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Trajetória reta no trem versus parabólica na estação">' +
            '<rect x="6" y="6" width="326" height="178" rx="12" fill="#EBF5F8" stroke="#00526B" stroke-width="1.8"/>' +
            '<text x="169" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">Referencial 1: Passageiro no trem</text>' +
            '<line x1="169" y1="54" x2="169" y2="144" stroke="#D97706" stroke-width="3" stroke-dasharray="6,4"/>' +
            '<circle cx="169" cy="54" r="6" fill="#00526B"/><circle cx="169" cy="144" r="6" fill="#D97706"/>' +
            '<text x="169" y="168" text-anchor="middle" font-size="10.8" font-weight="800" fill="#00526B">Trajetória: reta vertical</text>' +
            '<rect x="348" y="6" width="326" height="178" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="1.8"/>' +
            '<text x="511" y="30" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">Referencial 2: Observador na estação</text>' +
            '<path d="M406 54 Q511 54 616 144" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="6,4"/>' +
            '<circle cx="406" cy="54" r="6" fill="#00526B"/><circle cx="616" cy="144" r="6" fill="#D97706"/>' +
            '<line x1="406" y1="54" x2="462" y2="54" stroke="#00526B" stroke-width="2.2"/><polygon points="468,54 458,49 458,59" fill="#00526B"/>' +
            '<text x="436" y="47" text-anchor="middle" font-size="9.5" font-weight="800" fill="#00526B">v<tspan dy="2.4" font-size="74%">trem</tspan></text>' +
            '<text x="511" y="168" text-anchor="middle" font-size="10.8" font-weight="800" fill="#B45309">Trajetória: arco de parábola</text>' +
          '</svg>',
        legendaSvg: 'O mesmo fenômeno físico pode ter trajetórias completamente diferentes dependendo de quem observa.',
        deducao: {
          titulo: 'Critério prático: ponto material vs. corpo extenso',
          condicao: 'compare o tamanho do objeto ($L_{\\text{obj}}$) com a distância típica do problema ($D$).',
          passos: [
            { titulo: 'Se $L_{\\text{obj}} \\ll D$', eq: '$$\\text{Ex.: trem de } 100\\,\\mathrm{m} \\text{ em viagem de } 200\\,\\mathrm{km}$$', explicacao: 'Modelamos como ponto material (partícula) — o comprimento do trem pouco altera a resposta.' },
            { titulo: 'Se $L_{\\text{obj}}$ é comparável a $D$', eq: '$$\\text{Ex.: trem de } 100\\,\\mathrm{m} \\text{ atravessando túnel de } 300\\,\\mathrm{m}$$', explicacao: 'Modelamos como corpo extenso — o comprimento do trem soma ao do túnel!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um passageiro caminha a $1\\,\\mathrm{m/s}$ para a frente dentro de um trem que anda a $20\\,\\mathrm{m/s}$ em relação à estação. Qual sua velocidade em relação (a) ao trem e (b) à estação?',
          solucao: '(a) No referencial do trem: $\\mathbf{1\\,\\mathrm{m/s}}$. (b) No referencial da estação: $20 + 1 = \\mathbf{21\\,\\mathrm{m/s}}$.'
        },
        simbolos: [
          { simbolo: '$s$', nome: 'Posição no eixo', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$0$', nome: 'Origem do referencial', detalhe: 'Ponto escolhido livremente' }
        ],
        aplicacoes: [
          { titulo: 'Controle aéreo e radares', texto: 'Um controlador mede a posição do avião relativa ao solo; o piloto também precisa da velocidade relativa ao ar (vento) para manter sustentação.' },
          { titulo: 'Robótica móvel e drones', texto: 'Sensores embarcam um referencial local do robô que precisa ser convertido para o mapa global da fábrica.' }
        ],
        historia:
          '<strong>Galileu Galilei</strong> foi o primeiro a formular o princípio da relatividade clássica ao imaginar experimentos realizados dentro do porão fechado de um navio em velocidade constante.',
        errosComuns: [
          '<strong>Dizer “está parado” sem dizer em relação a quê:</strong> um satélite geoestacionário está parado em relação à Terra, mas se move a $\\sim 3\\,\\mathrm{km/s}$ em relação ao centro dela.'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 6 • Grandezas Fundamentais',
        tituloCurto: 'Δs vs. Distância',
        titulo: 'Deslocamento (Δs) vs. Distância Percorrida (d)',
        resumoExpandido:
          '<strong>Deslocamento escalar ($\\Delta s = s_f - s_0$)</strong> depende apenas do ponto de partida e do ponto de chegada — podendo ser positivo, negativo ou zero. Já a <strong>distância percorrida ($d$)</strong> é sempre positiva e soma tudo o que o odômetro marcou.',
        introducao:
          '<p>Se você sair de casa, correr $5\\,\\mathrm{km}$ na pista e voltar exatamente para a porta de casa, qual foi sua distância percorrida? $10\\,\\mathrm{km}$. E qual foi seu deslocamento? <strong>Zero</strong>, pois $s_f = s_0$!</p>',
        ponteMatematica: [
          '<strong>Sinal do deslocamento:</strong> $\\Delta s > 0$ (andou no sentido do eixo), $\\Delta s < 0$ (andou contra o eixo), $\\Delta s = 0$ (voltou à origem).'
        ],
        svg:
          '<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação entre deslocamento e distância percorrida numa ida e volta">' +
            '<rect x="6" y="6" width="668" height="163" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="60" y1="108" x2="620" y2="108" stroke="#334155" stroke-width="2.4"/><polygon points="628,108 616,102 616,114" fill="#334155"/>' +
            '<text x="140" y="128" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">s₀ = 10 m</text>' +
            '<text x="340" y="128" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#15803D">s<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> = 30 m</tspan></text>' +
            '<text x="540" y="128" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#B45309">50 m</text>' +
            '<path d="M140 88 L536 88" stroke="#D97706" stroke-width="3"/><polygon points="542,88 530,83 530,93" fill="#D97706"/>' +
            '<text x="340" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Ida: +40 m</text>' +
            '<path d="M540 60 L344 60" stroke="#B91C1C" stroke-width="3"/><polygon points="338,60 350,55 350,65" fill="#B91C1C"/>' +
            '<text x="440" y="52" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B91C1C">Volta: 20 m</text>' +
            '<circle cx="140" cy="108" r="5.5" fill="#00526B"/><circle cx="340" cy="108" r="5.5" fill="#15803D"/>' +
            '<text x="340" y="154" text-anchor="middle" font-size="11" font-weight="800" fill="#1E293B">Δs = 30 − 10 = <tspan fill="#15803D">+20 m</tspan>   |   Distância total d = 40 + 20 = <tspan fill="#B45309">60 m</tspan></text>' +
          '</svg>',
        legendaSvg: 'Quando há inversão de sentido, a distância percorrida ($d$) é sempre estritamente maior que $|\\Delta s|$.',
        deducao: {
          titulo: 'Passo a passo: calculando Δs e d quando há ida e volta',
          condicao: 'identifique cada trecho antes de inverter o sentido.',
          passos: [
            { titulo: 'Deslocamento líquido (só extremos)', eq: '$$\\Delta s = s_f - s_0 = 30 - 10 = +20\\,\\mathrm{m}$$', explicacao: 'Não importa se foi até $50\\,\\mathrm{m}$ e voltou; só conta onde começou e onde terminou.' },
            { titulo: 'Distância total (soma dos módulos)', eq: '$$d = |50 - 10| + |30 - 50| = 40 + 20 = 60\\,\\mathrm{m}$$', explicacao: 'Cada trecho entra sempre positivo.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um carro vai do km $20$ ao km $80$ e depois volta até o km $50$. Calcule o deslocamento $\\Delta s$ e a distância percorrida $d$.',
          solucao: '$\\Delta s = s_f - s_i = 50 - 20 = \\mathbf{+30\\,\\mathrm{km}}$. Já $d = |80-20| + |50-80| = 60 + 30 = \\mathbf{90\\,\\mathrm{km}}$.'
        },
        simbolos: [
          { simbolo: '$\\Delta s$', nome: 'Deslocamento escalar', detalhe: 'Pode ser $+$, $-$ ou $0$' },
          { simbolo: '$d$', nome: 'Distância percorrida', detalhe: 'Sempre $d \\ge 0$' }
        ],
        aplicacoes: [
          { titulo: 'Navegação GPS e logística', texto: 'A linha reta entre dois pontos é o deslocamento; o percurso real pelas ruas (distância) determina combustível e pedágio.' }
        ],
        historia:
          'A distinção entre grandezas escalares puras (como distância) e orientadas/vetoriais (como deslocamento) permitiu descrever curvas e trajetórias complexas em 2D e 3D.',
        errosComuns: [
          '<strong>Calcular velocidade média usando $\\Delta s$ quando o enunciado pede rapidez média (com $d$):</strong> leia com atenção se o corpo inverteu o sentido!'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 6 • Taxa de Variação Média',
        tituloCurto: 'Velocidade Média & Harmônica',
        titulo: 'Velocidade Média, Conversão SI & Média Harmônica',
        resumoExpandido:
          'A velocidade média é sempre <strong>$v_m = \\Delta s / \\Delta t$</strong>. Quando o trajeto é dividido em trechos de <strong>mesmo comprimento</strong> com velocidades diferentes ($v_1, v_2$), a velocidade média <em>não</em> é a média aritmética — e sim a <strong>média harmônica</strong>: $v_m = \\dfrac{2 v_1 v_2}{v_1 + v_2}$.',
        introducao:
          '<p>Se você vai de Campinas a São Paulo a $60\\,\\mathrm{km/h}$ e volta pelo mesmo caminho a $120\\,\\mathrm{km/h}$, a média é $90\\,\\mathrm{km/h}$? <strong>Não!</strong> Você passa <em>muito mais tempo</em> andando devagar ($60$) do que rápido ($120$), então a média real puxa para baixo: dá $80\\,\\mathrm{km/h}$!</p>',
        ponteMatematica: [
          '<strong>Fator $3{,}6$:</strong> $1\\,\\mathrm{m/s} = \\dfrac{10^{-3}\\,\\mathrm{km}}{(1/3600)\\,\\mathrm{h}} = 3{,}6\\,\\mathrm{km/h}$.',
          '<strong>Fração sobre fração:</strong> para somar $\\dfrac{1}{v_1} + \\dfrac{1}{v_2}$, use o MMC: $\\dfrac{v_2 + v_1}{v_1 v_2}$.'
        ],
        svg:
          '<svg viewBox="0 0 680 175" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Comparação visual entre o tempo gasto em dois trechos de mesma distância">' +
            '<rect x="6" y="6" width="668" height="163" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="12.5" font-weight="800" fill="#00526B">Por que a média é 80 km/h e NÃO 90 km/h? (Ida e volta de 120 km)</text>' +
            '<rect x="52" y="60" width="380" height="32" rx="6" fill="#FEE2E2" stroke="#B91C1C" stroke-width="1.8"/>' +
            '<text x="242" y="81" text-anchor="middle" font-size="11" font-weight="800" fill="#991B1B">Ida a 60 km/h → gasta 2,0 h (mais tempo!)</text>' +
            '<rect x="436" y="60" width="190" height="32" rx="6" fill="#DCFCE7" stroke="#15803D" stroke-width="1.8"/>' +
            '<text x="531" y="81" text-anchor="middle" font-size="11" font-weight="800" fill="#166534">Volta a 120 km/h → 1,0 h</text>' +
            '<text x="340" y="124" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Total: 240 km ÷ 3,0 h = 80 km/h  (média harmônica)</text>' +
            '<text x="340" y="148" text-anchor="middle" font-size="9.8" fill="#475569">Fórmula direta: 2 × 60 × 120 / (60 + 120) = 14 400 / 180 = 80 km/h</text>' +
          '</svg>',
        legendaSvg: 'Na mesma distância, o trecho mais lento domina o tempo total e puxa a média para baixo.',
        deducao: {
          titulo: 'Dedução passo a passo: média harmônica para 2 trechos iguais',
          condicao: 'dois trechos com a mesma distância $d$ e velocidades constantes $v_1$ e $v_2$.',
          passos: [
            { titulo: 'Escreva o tempo de cada trecho', eq: '$$t_1 = \\frac{d}{v_1}, \\qquad t_2 = \\frac{d}{v_2}$$', explicacao: 'Da definição $v = d/t$, isolamos $t = d/v$.' },
            { titulo: 'Aplique $v_m = d_{\\text{total}} / t_{\\text{total}}$', eq: '$$v_m = \\frac{2d}{\\frac{d}{v_1} + \\frac{d}{v_2}} = \\frac{2}{\\frac{v_1+v_2}{v_1 v_2}} = \\frac{2 v_1 v_2}{v_1 + v_2}$$', explicacao: 'A distância $d$ corta! O resultado independe do tamanho do trecho.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um veículo percorre a primeira metade de um trajeto a $40\\,\\mathrm{km/h}$ e a segunda metade a $60\\,\\mathrm{km/h}$. Qual a velocidade média total?',
          solucao: 'Como as <strong>distâncias</strong> são iguais, usamos a média harmônica: $v_m = \\dfrac{2 \\cdot 40 \\cdot 60}{40 + 60} = \\dfrac{4\\,800}{100} = \\mathbf{48\\,\\mathrm{km/h}}$ (e não $50\\,\\mathrm{km/h}$!).'
        },
        simbolos: [
          { simbolo: '$v_m$', nome: 'Velocidade média', detalhe: 'Sempre $\\Delta s / \\Delta t$' },
          { simbolo: '$3{,}6$', nome: 'Fator de conversão', detalhe: '$\\mathrm{km/h} \\div 3{,}6 = \\mathrm{m/s}$' }
        ],
        aplicacoes: [
          { titulo: 'Radares de trecho em rodovias', texto: 'Câmeras no início e fim de um trecho calculam $v_m = \\Delta s / \\Delta t$ para fiscalizar a velocidade média do percurso.' },
          { titulo: 'Linhas de produção em série', texto: 'O ritmo médio de uma esteira ou rede de dados segue a lógica harmônica quando cada etapa processa o mesmo volume.' }
        ],
        historia:
          'As três médias clássicas — aritmética, geométrica e harmônica — já eram estudadas pelos pitagóricos na Grécia Antiga (associadas também à música e proporções de cordas).',
        errosComuns: [
          '<strong>Fazer $(v_1 + v_2)/2$ para distâncias iguais:</strong> a média aritmética só vale quando os <em>tempos</em> gastos em cada trecho são iguais!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 6 • Geometria da Travessia',
        tituloCurto: 'Corpo Extenso',
        titulo: 'Corpo Extenso (Trem × Túnel / Esteira)',
        resumoExpandido:
          'Para um corpo de comprimento $L_{\\text{trem}}$ atravessar <strong>totalmente</strong> um túnel de comprimento $L_{\\text{túnel}}$, a frente do trem precisa percorrer a soma dos dois comprimentos: <strong>$\\Delta s_{\\text{total}} = L_{\\text{trem}} + L_{\\text{túnel}}$</strong>.',
        introducao:
          '<p>Acompanhe apenas a <strong>ponta da locomotiva</strong>: o cronômetro dispara quando ela entra no túnel e só para quando o <em>último vagão</em> sai do outro lado. Nesse instante, a ponta da locomotiva já percorreu todo o túnel <strong>mais</strong> o tamanho inteiro do próprio trem!</p>',
        ponteMatematica: [
          '<strong>Fixe um único ponto de referência:</strong> escolher a frente (ou a traseira) do trem evita qualquer erro de contagem.'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Início e fim da travessia completa de um trem por um túnel">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="340" y="28" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">Acompanhe o nariz do trem (ponto vermelho)!</text>' +
            '<!-- Túnel -->' +
            '<rect x="210" y="56" width="240" height="72" rx="4" fill="#E2E8F0" stroke="#475569" stroke-width="2" stroke-dasharray="6,3"/>' +
            '<text x="330" y="75" text-anchor="middle" font-size="10.5" font-weight="800" fill="#334155">L<tspan dy="2.4" font-size="74%">túnel</tspan></text>' +
            '<!-- Trem entrando -->' +
            '<rect x="70" y="88" width="140" height="32" rx="4" fill="#00526B"/>' +
            '<circle cx="210" cy="104" r="5" fill="#EF4444"/>' +
            '<text x="140" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">t = 0 (entra)</text>' +
            '<!-- Trem saindo -->' +
            '<rect x="450" y="88" width="140" height="32" rx="4" fill="rgba(21,128,61,0.85)"/>' +
            '<circle cx="590" cy="104" r="5" fill="#EF4444"/>' +
            '<text x="520" y="108" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">t<tspan dy="2.4" font-size="74%">f</tspan><tspan dy="-2.4"> (saiu todo)</tspan></text>' +
            '<!-- Cota total -->' +
            '<line x1="210" y1="146" x2="590" y2="146" stroke="#B91C1C" stroke-width="2.6"/>' +
            '<line x1="210" y1="138" x2="210" y2="154" stroke="#B91C1C" stroke-width="2"/>' +
            '<line x1="590" y1="138" x2="590" y2="154" stroke="#B91C1C" stroke-width="2"/>' +
            '<text x="400" y="166" text-anchor="middle" font-size="11" font-weight="800" fill="#B91C1C">Δs<tspan dy="2.4" font-size="74%">total</tspan><tspan dy="-2.4"> = L</tspan><tspan dy="2.4" font-size="74%">túnel</tspan><tspan dy="-2.4"> + L</tspan><tspan dy="2.4" font-size="74%">trem</tspan></text>' +
          '</svg>',
        legendaSvg: 'Da entrada da frente à saída da traseira, o nariz do trem percorre exatamente $L_{\\text{túnel}} + L_{\\text{trem}}$.',
        deducao: {
          titulo: 'Passo a passo: tempo total de travessia',
          condicao: 'velocidade escalar constante $v$.',
          passos: [
            { titulo: 'Some os comprimentos', eq: '$$\\Delta s_{\\text{total}} = L_{\\text{trem}} + L_{\\text{túnel}}$$', explicacao: 'É o caminho percorrido por qualquer ponto fixo do trem.' },
            { titulo: 'Divida pela velocidade', eq: '$$\\Delta t = \\frac{L_{\\text{trem}} + L_{\\text{túnel}}}{v}$$', explicacao: 'Para passar por um <em>poste</em> (largura $\\approx 0$), basta fazer $L_{\\text{túnel}} = 0$.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um trem de $180\\,\\mathrm{m}$ a $72\\,\\mathrm{km/h}$ ($20\\,\\mathrm{m/s}$) atravessa um túnel de $320\\,\\mathrm{m}$. Quanto tempo leva para cruzar totalmente?',
          solucao: '$\\Delta s_{\\text{total}} = 180 + 320 = 500\\,\\mathrm{m} \\implies \\Delta t = \\dfrac{500}{20} = \\mathbf{25\\,\\mathrm{s}}$.'
        },
        simbolos: [
          { simbolo: '$L_{\\text{trem}}$', nome: 'Comprimento do móvel', detalhe: 'Unidade SI: $\\mathrm{m}$' },
          { simbolo: '$L_{\\text{túnel}}$', nome: 'Comprimento do obstáculo', detalhe: 'Unidade SI: $\\mathrm{m}$' }
        ],
        aplicacoes: [
          { titulo: 'Sinalização ferroviária e cancelas', texto: 'O fechamento de uma cancela leva em conta o tamanho inteiro da composição ferroviária até o último vagão cruzar a via.' },
          { titulo: 'Esteiras industriais e túneis de secagem', texto: 'O tempo de permanência de uma peça longa dentro de um forno de cura depende da soma peça + forno.' }
        ],
        historia:
          'Com o surgimento das ferrovias no século XIX, problemas envolvendo trens, túneis e horários sincronizados impulsionaram a padronização dos fusos horários e da Cinemática aplicada.',
        errosComuns: [
          '<strong>Usar apenas $L_{\\text{túnel}}$:</strong> isso calcula apenas o instante em que a locomotiva sai, com todo o resto do trem ainda preso lá dentro!'
        ]
      },
      {
        id: 't5',
        kicker: 'Tópico 5 de 6 • MRU',
        tituloCurto: 'Função Horária & Encontro',
        titulo: 'Função Horária do MRU & Encontro de Móveis',
        resumoExpandido:
          'No <strong>Movimento Retilíneo Uniforme (MRU)</strong>, a velocidade é constante ($a = 0$) e a posição cresce linearmente no tempo: <strong>$s(t) = s_0 + v\\,t$</strong>. Dois móveis A e B se encontram no mesmo instante $t_e$ em que ocupam a mesma posição: <strong>$s_A(t_e) = s_B(t_e)$</strong>.',
        introducao:
          '<p>A equação $s(t) = s_0 + v t$ é a receita mais simples da Física: “onde estou agora” = “onde comecei” + “quanto andei”.</p>' +
          '<p>Para saber quando dois carros se alcançam, basta igualar as duas receitas e resolver uma equação do 1º grau.</p>',
        ponteMatematica: [
          '<strong>Função afim ($y = b + ax$):</strong> $s_0$ é o ponto inicial ($t=0$) e $v$ é a taxa de variação constante.'
        ],
        svg:
          '<svg viewBox="0 0 680 190" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico de encontro de dois móveis A e B em MRU">' +
            '<rect x="6" y="6" width="668" height="178" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="80" y1="146" x2="600" y2="146" stroke="#334155" stroke-width="2"/><polygon points="608,146 596,141 596,151" fill="#334155"/>' +
            '<line x1="80" y1="146" x2="80" y2="30" stroke="#334155" stroke-width="2"/><polygon points="80,24 75,34 85,34" fill="#334155"/>' +
            '<text x="72" y="34" text-anchor="end" font-size="11" font-weight="800" fill="#1E293B">s</text>' +
            '<text x="600" y="164" text-anchor="end" font-size="11" font-weight="800" fill="#1E293B">t</text>' +
            '<line x1="80" y1="132" x2="540" y2="40" stroke="#00526B" stroke-width="3"/>' +
            '<text x="195" y="102" font-size="11" font-weight="800" fill="#00526B">Móvel A (v<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> &gt; 0)</tspan></text>' +
            '<line x1="80" y1="48" x2="540" y2="122" stroke="#D97706" stroke-width="3"/>' +
            '<text x="195" y="57" font-size="11" font-weight="800" fill="#B45309">Móvel B (v<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4"> &lt; 0)</tspan></text>' +
            '<circle cx="322" cy="86" r="6" fill="#15803D" stroke="#FFFFFF" stroke-width="2"/>' +
            '<line x1="322" y1="86" x2="322" y2="146" stroke="#15803D" stroke-width="1.6" stroke-dasharray="4,3"/>' +
            '<text x="322" y="164" text-anchor="middle" font-size="10.5" font-weight="800" fill="#15803D">t<tspan dy="2.4" font-size="74%">e</tspan><tspan dy="-2.4"> (encontro)</tspan></text>' +
            '<text x="336" y="79" font-size="10.5" font-weight="800" fill="#15803D">s<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4">(t</tspan><tspan dy="2.4" font-size="74%">e</tspan><tspan dy="-2.4">) = s</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">(t</tspan><tspan dy="2.4" font-size="74%">e</tspan><tspan dy="-2.4">)</tspan></text>' +
          '</svg>',
        legendaSvg: 'No gráfico $s\\times t$, o encontro é simplesmente o ponto onde as duas retas se cruzam.',
        deducao: {
          titulo: 'Dedução passo a passo: instante de encontro de A e B',
          condicao: 'ambos em MRU no mesmo eixo e com $v_A \\neq v_B$.',
          passos: [
            { titulo: 'Iguale as funções horárias', eq: '$$s_{0A} + v_A t_e = s_{0B} + v_B t_e$$', explicacao: 'No encontro, as posições são iguais no mesmo instante.' },
            { titulo: 'Agrupe os termos com $t_e$ de um lado', eq: '$$(v_A - v_B)\\,t_e = s_{0B} - s_{0A}$$', explicacao: 'Subtraímos $v_B t_e$ e $s_{0A}$ dos dois lados.' },
            { titulo: 'Isole $t_e$', eq: '$$t_e = \\frac{s_{0B} - s_{0A}}{v_A - v_B} = \\frac{\\text{distância inicial}}{\\text{velocidade relativa}}$$', explicacao: 'Se $t_e < 0$, o encontro ocorreu antes de $t=0$ (não ocorrerá no futuro).' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Dois carros seguem $s_A(t) = 20 + 10t$ e $s_B(t) = 140 - 20t$ (SI). Quando e onde se encontram?',
          solucao: '$20 + 10t = 140 - 20t \\implies 30t = 120 \\implies t = \\mathbf{4\\,\\mathrm{s}}$. Posição: $s(4) = 20 + 40 = \\mathbf{60\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: '$s_0$', nome: 'Posição inicial', detalhe: 'Em $t=0$' },
          { simbolo: '$v_A - v_B$', nome: 'Velocidade relativa', detalhe: 'Se sentidos opostos, os módulos se somam!' }
        ],
        aplicacoes: [
          { titulo: 'Ultrapassagens e anticolisão (ADAS)', texto: 'Sistemas de frenagem automática estimam o tempo até a colisão (TTC) pela distância relativa dividida pela velocidade relativa.' }
        ],
        historia:
          'A equação linear $s = s_0 + vt$ formaliza o movimento mais simples da natureza — justamente o estado natural dos corpos previsto pela Primeira Lei de Newton.',
        errosComuns: [
          '<strong>Errar o sinal de $v_B$ quando B vem em sentido oposto:</strong> se A vai para a direita ($+20$) e B vem para a esquerda ($-15$), $v_A - v_B = 20 - (-15) = 35\\,\\mathrm{m/s}$.'
        ]
      },
      {
        id: 't6',
        kicker: 'Tópico 6 de 6 • Propriedades Gráficas',
        tituloCurto: 'Gráficos s×t e v×t',
        titulo: 'Inclinação em s×t e Área em v×t',
        resumoExpandido:
          'No MRU, os gráficos entregam tudo visualmente: no gráfico <strong>$s \\times t$</strong> (reta inclinada), a <strong>inclinação é a velocidade</strong> ($v = \\Delta s / \\Delta t$). No gráfico <strong>$v \\times t$</strong> (reta horizontal), a <strong>área do retângulo é o deslocamento</strong> ($\\Delta s = v \\cdot \\Delta t$).',
        introducao:
          '<p>Ler gráficos corretamente economiza tempo e evita fórmulas desnecessárias. Antes de fazer qualquer conta, olhe sempre para os <strong>eixos</strong> (vertical e horizontal) e suas <strong>unidades</strong>.</p>',
        ponteMatematica: [
          '<strong>Inclinação da reta:</strong> escolha dois pontos bem definidos sobre a reta e calcule $\\dfrac{y_2 - y_1}{x_2 - x_1}$.',
          '<strong>Área de retângulo:</strong> $\\text{base} \\times \\text{altura}$. Acima do eixo $t$ soma ($+$); abaixo subtrai ($-$).'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leitura da inclinação em s por t e da área em v por t no MRU">' +
            '<rect x="6" y="6" width="326" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="169" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">Gráfico s × t → Inclinação = v</text>' +
            '<line x1="48" y1="146" x2="298" y2="146" stroke="#334155" stroke-width="2"/><line x1="48" y1="146" x2="48" y2="46" stroke="#334155" stroke-width="2"/>' +
            '<line x1="48" y1="126" x2="280" y2="56" stroke="#00526B" stroke-width="3"/>' +
            '<polygon points="108,108 220,108 220,74" fill="rgba(0,82,107,0.16)" stroke="#00526B" stroke-width="1.5" stroke-dasharray="4,2"/>' +
            '<text x="164" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">Δt</text>' +
            '<text x="228" y="95" font-size="10" font-weight="800" fill="#00526B">Δs</text>' +
            '<text x="169" y="166" text-anchor="middle" font-size="10.2" font-weight="800" fill="#00526B">v = Δs / Δt = tan θ</text>' +
            '<rect x="348" y="6" width="326" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<text x="511" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">Gráfico v × t → Área = Δs</text>' +
            '<line x1="390" y1="146" x2="640" y2="146" stroke="#334155" stroke-width="2"/><line x1="390" y1="146" x2="390" y2="46" stroke="#334155" stroke-width="2"/>' +
            '<rect x="390" y="78" width="200" height="68" fill="rgba(21,128,61,0.2)" stroke="#15803D" stroke-width="1.6"/>' +
            '<line x1="390" y1="78" x2="620" y2="78" stroke="#15803D" stroke-width="3"/>' +
            '<text x="490" y="116" text-anchor="middle" font-size="12" font-weight="900" fill="#15803D">Δs = v · Δt</text>' +
            '<text x="511" y="166" text-anchor="middle" font-size="10.2" font-weight="800" fill="#15803D">Área (retângulo) = deslocamento</text>' +
          '</svg>',
        legendaSvg: 'A mesma dupla “inclinação / área” se mantém no MUV (M3) e evolui para derivadas e integrais no M4.',
        deducao: {
          titulo: 'Passo a passo: cuidado com a escala dos eixos (NUNCA meça ângulo com transferidor!)',
          condicao: 'os eixos podem ter escalas numéricas diferentes.',
          passos: [
            { titulo: 'Leia os valores numéricos de dois pontos', eq: '$$v = \\frac{s_2 - s_1}{t_2 - t_1}$$', explicacao: 'A expressão $\\tan\\theta$ só vale em sentido numérico ($\\Delta s/\\Delta t$); usar transferidor falha se as escalas forem distintas.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Em um gráfico $v \\times t$, um móvel mantém $v = 12\\,\\mathrm{m/s}$ de $t = 2\\,\\mathrm{s}$ a $t = 7\\,\\mathrm{s}$. Qual seu deslocamento?',
          solucao: 'A área do retângulo sob a reta vale $\\Delta s = b \\cdot h = (7 - 2) \\times 12 = \\mathbf{60\\,\\mathrm{m}}$.'
        },
        simbolos: [
          { simbolo: '$\\text{Inclin.}(s\\times t)$', nome: 'Velocidade', detalhe: 'Reta horizontal ($v=0$): parado' },
          { simbolo: '$\\text{Área}(v\\times t)$', nome: 'Deslocamento', detalhe: 'Abaixo do eixo $t$: negativo' }
        ],
        aplicacoes: [
          { titulo: 'Telemetria de trens e esteiras', texto: 'Gráficos de velocidade por tempo permitem auditar rapidamente a distância percorrida entre estações.' }
        ],
        historia:
          'A introdução de gráficos de movimento na Idade Média (Nicole Oresme) e sua consolidação com a Geometria Analítica de Descartes mudaram para sempre o ensino da Física.',
        errosComuns: [
          '<strong>Confundir reta inclinada em $s\\times t$ com aceleração:</strong> reta inclinada em $s\\times t$ significa velocidade <em>constante</em> (MRU), não acelerada!'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Referenciais Não Inerciais, GPS & Limite Clássico",
      "subtitulo": "Quando velocidade constante depende do observador — e até do relógio (GPS e Relatividade Restrita).",
      "ondeQuebra": {
        "resumo": "No MRU clássico, o tempo é universal e velocidades se somam linearmente ($v_{AC} = v_{AB} + v_{BC}$). Quando a velocidade se aproxima da luz $c$ ou o referencial acelera/gira, a cinemática simples precisa de correções:",
        "eq": "$$v_{AC} = \\frac{v_{AB} + v_{BC}}{1 + \\frac{v_{AB}v_{BC}}{c^2}} \\qquad \\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$$",
        "pontos": [
          "<strong>Relatividade na vida real (GPS):</strong> satélites orbitam a $\\sim 3{,}9\\,\\mathrm{km/s}$ e sentem gravidade menor — sem correções relativísticas, o erro de posição acumularia $\\sim 10\\,\\mathrm{km/dia}$!",
          "<strong>Atraso de sinal (tempo de trânsito):</strong> radares, sonares e LiDAR não medem $s(t)$ instantâneo; medem o eco que voltou após $\\Delta t = 2d/v_{\\text{onda}}$.",
          "<strong>Referenciais acelerados:</strong> num carro em curva ou elevador, a descrição mais simples introduz forças inerciais (centrífuga/Coriolis)."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Física Moderna & Telecom",
          "texto": "Sincronização de relógios, navegação por satélite (GNSS), radar Doppler e fibra óptica."
        },
        {
          "disciplina": "Robótica & Veículos Autônomos",
          "texto": "Fusão de odometria ($v\\,\\Delta t$), IMU e LiDAR (filtros de Kalman) para compensar deriva em movimento."
        },
        {
          "disciplina": "Geometria Analítica / Álgebra Linear",
          "texto": "Mudança de referencial equivale a translação/rotação de coordenadas e soma vetorial."
        }
      ],
      "desafio": {
        "titulo": "Rastrear um veículo em túnel sem sinal de GPS",
        "enunciado": "Um carro autônomo entra num túnel de $1{,}2\\,\\mathrm{km}$ a $20\\,\\mathrm{m/s}$ e perde o GPS por $60\\,\\mathrm{s}$. Se o velocímetro tiver apenas um erro sistemático de $+1{,}5\\%$ (ex.: pneu murcho!), <strong>qual será o erro acumulado de posição ao sair do túnel</strong> — e como você reduziria isso sem satélite?",
        "criterios": [
          "Calcular o erro espacial acumulado ($\\Delta s = 0{,}015 \\times 1200 = 18\\,\\mathrm{m}$) — maior que o comprimento de 3 carros!",
          "Propor sensores complementares (radar/LiDAR lendo paredes e placas, marcadores fixos, visão computacional ou correção com IMU).",
          "Explicar a diferença entre erro aleatório (média tende a zero) e viés sistemático (acumula linearmente com o tempo)."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de MRU (M2): um carro perde GPS por 60 s em um túnel de 1,2 km com erro sistemático de +1,5% no velocímetro. Me guie com perguntas socráticas sem dar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 4 (Movimento Relativo)",
          "texto": "Conecta movimento relativo 1D/2D com navegação aérea/marítima e vento lateral."
        },
        {
          "tipo": "Leitura",
          "titulo": "Feynman Lectures Vol. 1 — Cap. 15–16",
          "texto": "Ponte inspiradora da relatividade galileana até as transformações de Lorentz."
        },
        {
          "tipo": "Projeto",
          "titulo": "Ajuste de MRU com erro sistemático",
          "texto": "Grave um carrinho/ciclista passando por marcas conhecidas e verifique no Lab de Dados se o intercepto $b$ e a inclinação $v$ mostram tendência linear real.",
          "href": "lab-dados.html?preset=mru",
          "linkLabel": "Abrir preset MRU →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 2: posição, deslocamento, velocidade média e leitura gráfica.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Capítulo 2: cinemática 1D, movimento uniforme e gráficos.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Dinâmica (McGraw-Hill).', onde: 'Capítulo 11: movimento retilíneo e movimento relativo.' },
      { autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.', obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).', onde: 'Capítulo 8 (Movimento): conceito intuitivo de velocidade e gráficos.' }
    ]
  };
})();
