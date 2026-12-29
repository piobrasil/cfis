/* Reforço Engenharia (M4–M9) */
/* =========================================================================
   CFIS — Saiba Mais • Módulo M7: Leis de Newton, Blocos, Polias & Hooke
   Guia expandido, Ponte Matemática, deduções passo a passo e SVGs autorais
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_SAIBA_MAIS = window.CFIS_SAIBA_MAIS || {};

  window.CFIS_SAIBA_MAIS.m7 = {
    codigo: 'M7',
    unidade: 'Unidade 3',
    titulo: 'Leis de Newton, Sistemas de Blocos, Polias e Lei de Hooke',
    subtitulo: 'Conecte causa e movimento: as 3 Leis de Newton, o Diagrama de Corpo Livre, peso aparente em elevadores, blocos acoplados com tração e elasticidade linear (F = k·Δx).',
    arquivoModulo: 'modulos/m7-newton.html',

    topicos: [
      {
        id: 't1',
        kicker: 'Tópico 1 de 4 • Fundamentos da Dinâmica',
        tituloCurto: 'As 3 Leis de Newton',
        titulo: 'As Três Leis de Newton',
        resumoExpandido:
          '<strong>1ª Lei (Inércia):</strong> se $\\vec{F}_R = \\vec{0}$, o corpo mantém repouso ou MRU. <strong>2ª Lei (Princípio Fundamental):</strong> $\\vec{F}_R = m\\vec{a}$. <strong>3ª Lei (Ação e Reação):</strong> forças sempre nascem em pares iguais e opostos ($\\vec{F}_{AB} = -\\vec{F}_{BA}$), aplicadas em <strong>corpos diferentes</strong> (por isso nunca se anulam!).',
        introducao:
          '<p>A Cinemática (M2–M6) descreve <em>como</em> os corpos se movem; a Dinâmica explica <em>por que</em> eles aceleram ou param. O elo entre força e aceleração é exatamente a massa inercial $m$: quanto maior a massa, mais difícil é mudar sua velocidade.</p>',
        ponteMatematica: [
          '<strong>Força é vetor:</strong> em 1D, adote um sentido positivo; forças a favor somam ($+$), contra subtraem ($-$): $F_R = \\sum F$.',
          '<strong>Unidade de força:</strong> $1\\,\\mathrm{N} = 1\\,\\mathrm{kg\\cdot m/s^2}$. Se a massa estiver em gramas, converta para $\\mathrm{kg}$!'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Resumo visual das três leis de Newton">' +
            '<rect x="6" y="6" width="212" height="173" rx="12" fill="#EBF5F8" stroke="#00526B" stroke-width="2"/>' +
            '<text x="112" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#00526B">1ª Lei • Inércia</text>' +
            '<text x="112" y="72" text-anchor="middle" font-size="15" font-weight="900" fill="#1E293B">F<tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> = 0</tspan></text>' +
            '<text x="112" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#00526B">⇒ v = constante</text>' +
            '<text x="112" y="130" text-anchor="middle" font-size="9.5" fill="#334155">Repouso ou MRU</text>' +
            '<text x="112" y="148" text-anchor="middle" font-size="9.5" fill="#334155">(sempre em ref. inercial)</text>' +
            '<rect x="234" y="6" width="212" height="173" rx="12" fill="#FFFBEB" stroke="#D97706" stroke-width="2"/>' +
            '<text x="340" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#B45309">2ª Lei • Fundamental</text>' +
            '<text x="340" y="72" text-anchor="middle" font-size="16" font-weight="900" fill="#1E293B">F<tspan dy="2.4" font-size="74%">R</tspan><tspan dy="-2.4"> = m · a</tspan></text>' +
            '<text x="340" y="102" text-anchor="middle" font-size="10.2" font-weight="700" fill="#B45309">a na mesma direção de F<tspan dy="2.4" font-size="74%">R</tspan></text>' +
            '<text x="340" y="132" text-anchor="middle" font-size="9.5" fill="#78350F">1 N = 1 kg · m/s²</text>' +
            '<text x="340" y="150" text-anchor="middle" font-size="9.5" fill="#78350F">m = inércia do corpo</text>' +
            '<rect x="462" y="6" width="212" height="173" rx="12" fill="#F0FDF4" stroke="#15803D" stroke-width="2"/>' +
            '<text x="568" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">3ª Lei • Ação e Reação</text>' +
            '<text x="568" y="72" text-anchor="middle" font-size="14.5" font-weight="900" fill="#1E293B">F<tspan dy="2.4" font-size="74%">AB</tspan><tspan dy="-2.4"> = −F</tspan><tspan dy="2.4" font-size="74%">BA</tspan></text>' +
            '<text x="568" y="102" text-anchor="middle" font-size="10" font-weight="700" fill="#15803D">Mesmo módulo e direção</text>' +
            '<text x="568" y="130" text-anchor="middle" font-size="9.5" fill="#14532D">Sentidos opostos em</text>' +
            '<text x="568" y="148" text-anchor="middle" font-size="9.8" font-weight="800" fill="#14532D">CORPOS DIFERENTES!</text>' +
          '</svg>',
        legendaSvg: 'Ação e reação nunca se cancelam porque agem em corpos distintos (ex.: pé empurra o chão, chão empurra o pé).',
        deducao: {
          titulo: 'Passo a passo: por que a 3ª Lei nunca cancela o movimento',
          condicao: 'dois corpos A e B interagindo diretamente.',
          passos: [
            { titulo: 'Isole o corpo A no Diagrama de Corpo Livre', eq: '$$F_{R,A} = F_{BA} + \\text{outras forças em } A$$', explicacao: 'A força $F_{AB}$ age em B, logo <strong>não entra</strong> na conta de A!' },
            { titulo: 'As duas forças só têm mesmo módulo; as acelerações podem ser muito diferentes', eq: '$$a_A = \\frac{F}{m_A}, \\qquad a_B = \\frac{F}{m_B}$$', explicacao: 'Por isso um foguete expulsa gases leves em altíssima aceleração para ganhar empuxo.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Um carrinho de $m = 4\\,\\mathrm{kg}$ recebe $F_1 = 18\\,\\mathrm{N}$ para a direita e $F_2 = 6\\,\\mathrm{N}$ para a esquerda. Qual sua aceleração?',
          solucao: 'A força resultante é $F_R = 18 - 6 = 12\\,\\mathrm{N}$ para a direita. Pela 2ª Lei: $a = F_R/m = 12/4 = \\mathbf{3{,}0\\,\\mathrm{m/s}^2}$.'
        },
        simbolos: [
          { simbolo: '$\\vec{F}_R$', nome: 'Força resultante', detalhe: 'Soma vetorial das forças ($\\mathrm{N}$)' },
          { simbolo: '$m$', nome: 'Massa inercial', detalhe: 'Sempre em $\\mathrm{kg}$' }
        ],
        aplicacoes: [
          { titulo: 'Cinto de segurança e airbag', texto: 'Na freada brusca, o passageiro tende a seguir em frente por inércia (1ª Lei); o cinto fornece a força que o desacelera com segurança.' },
          { titulo: 'Propulsão a jato e foguetes', texto: 'Empurrar gás para trás gera uma força de reação exatamente igual empurrando o foguete para a frente (3ª Lei).' }
        ],
        historia:
          'Publicadas em 1687 na obra-prima <em>Philosophiæ Naturalis Principia Mathematica</em>, as Três Leis de Newton inauguraram a Mecânica Clássica e governam quase toda a Engenharia até hoje.',
        errosComuns: [
          '<strong>Dizer que Peso e Normal são par ação-reação:</strong> falso! Ambas agem no <em>mesmo</em> corpo. A reação ao Peso da bola é a bola puxando a Terra para cima!'
        ]
      },
      {
        id: 't2',
        kicker: 'Tópico 2 de 4 • Diagrama de Corpo Livre',
        tituloCurto: 'Peso, Normal & Elevador',
        titulo: 'Peso, Normal & Peso Aparente no Elevador',
        resumoExpandido:
          'A balança dentro de um elevador <strong>não mede o peso real ($P = mg$)</strong> — ela mede a <strong>força normal ($N$)</strong> que o piso faz em você (“peso aparente”): acelerando para cima, <strong>$N = m(g + a)$</strong> (mais pesado); em repouso/MRU, <strong>$N = mg$</strong>; acelerando para baixo, <strong>$N = m(g - a)$</strong> (mais leve).',
        introducao:
          '<p>Todo mundo já sentiu o frio na barriga quando o elevador começa a descer rápido ou a sensação de “ficar pesado” quando ele arranca para subir. Essa sensação é a mudança real na força normal $N$ comprimindo seus pés!</p>',
        ponteMatematica: [
          '<strong>Regra de montagem do DCL:</strong> escolha o eixo positivo no <em>mesmo sentido da aceleração $a$</em>. Assim, a força que aponta com $a$ entra positiva e a contrária entra negativa.'
        ],
        svg:
          '<svg viewBox="0 0 680 195" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Peso aparente no elevador em três situações: subindo acelerado, MRU e descendo acelerado">' +
            '<rect x="6" y="6" width="212" height="183" rx="12" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.8"/>' +
            '<text x="112" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B91C1C">Acelera p/ CIMA (a ↑)</text>' +
            '<rect x="82" y="76" width="60" height="60" rx="8" fill="#00526B"/><text x="112" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">m</text>' +
            '<line x1="112" y1="76" x2="112" y2="42" stroke="#15803D" stroke-width="3.5"/><polygon points="112,36 106,46 118,46" fill="#15803D"/>' +
            '<text x="126" y="54" font-size="10.5" font-weight="800" fill="#15803D">N maior</text>' +
            '<line x1="112" y1="136" x2="112" y2="156" stroke="#B91C1C" stroke-width="2.6"/><polygon points="112,162 107,153 117,153" fill="#B91C1C"/>' +
            '<text x="112" y="178" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#991B1B">N = m(g + a)</text>' +

            '<rect x="234" y="6" width="212" height="183" rx="12" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.8"/>' +
            '<text x="340" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#15803D">Repouso ou MRU (a = 0)</text>' +
            '<rect x="310" y="76" width="60" height="60" rx="8" fill="#00526B"/><text x="340" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">m</text>' +
            '<line x1="340" y1="76" x2="340" y2="48" stroke="#15803D" stroke-width="3"/><polygon points="340,42 335,51 345,51" fill="#15803D"/>' +
            '<line x1="340" y1="136" x2="340" y2="156" stroke="#B91C1C" stroke-width="3"/><polygon points="340,162 335,153 345,153" fill="#B91C1C"/>' +
            '<text x="340" y="178" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#14532D">N = m·g</text>' +

            '<rect x="462" y="6" width="212" height="183" rx="12" fill="#EBF5F8" stroke="#B8DCE6" stroke-width="1.8"/>' +
            '<text x="568" y="30" text-anchor="middle" font-size="11.5" font-weight="800" fill="#00526B">Acelera p/ BAIXO (a ↓)</text>' +
            '<rect x="538" y="76" width="60" height="60" rx="8" fill="#00526B"/><text x="568" y="110" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">m</text>' +
            '<line x1="568" y1="76" x2="568" y2="56" stroke="#15803D" stroke-width="2.4"/><polygon points="568,50 563,59 573,59" fill="#15803D"/>' +
            '<line x1="568" y1="136" x2="568" y2="160" stroke="#B91C1C" stroke-width="3.5"/><polygon points="568,166 562,156 574,156" fill="#B91C1C"/>' +
            '<text x="582" y="152" font-size="10.5" font-weight="800" fill="#B91C1C">P maior</text>' +
            '<text x="568" y="178" text-anchor="middle" font-size="11" font-family="monospace" font-weight="800" fill="#00526B">N = m(g − a)</text>' +
          '</svg>',
        legendaSvg: 'Em queda livre ($a = g$ para baixo), $N = m(g - g) = 0$ — é a sensação de imponderabilidade dos astronautas em órbita!',
        deducao: {
          titulo: 'Passo a passo: deduzindo N quando o elevador acelera para cima',
          condicao: 'eixo $+y$ para cima (mesmo sentido de $\\vec{a}$).',
          passos: [
            { titulo: 'Aplique a 2ª Lei de Newton no DCL', eq: '$$N - P = m\\,a$$', explicacao: 'A Normal aponta para cima ($+$) e o Peso para baixo ($-$).' },
            { titulo: 'Substitua $P = mg$ e isole $N$', eq: '$$N = mg + ma = m(g + a)$$', explicacao: 'Fatoramos $m$ em evidência. O mesmo vale se o elevador estiver <em>descendo e freando</em> (pois $\\vec{a}$ também aponta para cima!).' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma pessoa de $m = 70\\,\\mathrm{kg}$ está sobre uma balança em um elevador ($g = 10\\,\\mathrm{m/s}^2$). Quanto a balança marca quando o elevador acelera $2\\,\\mathrm{m/s}^2$ (a) para cima e (b) para baixo?',
          solucao: '(a) Subindo acelerado: $N = m(g + a) = 70(12) = \\mathbf{840\\,\\mathrm{N}}$ ($84\\,\\mathrm{kgf}$). (b) Descendo acelerado: $N = m(g - a) = 70(8) = \\mathbf{560\\,\\mathrm{N}}$ ($56\\,\\mathrm{kgf}$).'
        },
        simbolos: [
          { simbolo: '$P = mg$', nome: 'Peso real', detalhe: 'Sempre vertical para baixo' },
          { simbolo: '$N$', nome: 'Normal (peso aparente)', detalhe: 'Sempre perpendicular à superfície' }
        ],
        aplicacoes: [
          { titulo: 'Cabos e freios de elevadores', texto: 'Engenheiros dimensionam cabos e motores considerando o pico de tração $T = m(g + a)$ na partida para cima, acrescido de alto fator de segurança.' }
        ],
        historia:
          'A equivalência entre aceleração e gravidade (sentida em um elevador) inspirou <strong>Albert Einstein</strong> no famoso “experimento mental do elevador”, que levou à Relatividade Geral!',
        errosComuns: [
          '<strong>Olhar só se está subindo ou descendo:</strong> o que importa é o sentido da <strong>aceleração $\\vec{a}$</strong>! Descer freando tem $\\vec{a}$ para cima ($N > mg$).'
        ]
      },
      {
        id: 't3',
        kicker: 'Tópico 3 de 4 • Sistemas Acoplados',
        tituloCurto: 'Blocos & Tração',
        titulo: 'Blocos Ligados por Fio & Tração (T)',
        resumoExpandido:
          'Para resolver sistemas de blocos puxados por um fio ideal (inextensível e de massa desprezível), use a <strong>receita em 2 passos</strong>: (1) trate os blocos juntos como um único corpo para achar a aceleração <strong>$a = \\dfrac{F}{m_A + m_B}$</strong>; (2) isole um único bloco para achar a tração interna <strong>$T = m_A \\cdot a$</strong>.',
        introducao:
          '<p>Quando você puxa o bloco B com força $F$ e o fio puxa o bloco A atrás, o fio é apenas o “mensageiro” da força. A tração $T$ é uma força <strong>interna</strong> ao sistema (se cancela quando olhamos A + B juntos), mas aparece claramente quando isolamos A ou B!</p>',
        ponteMatematica: [
          '<strong>Atenção aos denominadores:</strong> a aceleração do conjunto depende da <em>massa total</em> ($m_A + m_B$); já a força interna $T$ depende de quem o fio está puxando.'
        ],
        svg:
          '<svg viewBox="0 0 680 180" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Dois blocos A e B ligados por fio ideal puxados pela força F">' +
            '<rect x="6" y="6" width="668" height="168" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="50" y1="126" x2="630" y2="126" stroke="#334155" stroke-width="2.4"/>' +
            '<rect x="110" y="76" width="76" height="50" rx="6" fill="#EBF5F8" stroke="#00526B" stroke-width="2.4"/>' +
            '<text x="148" y="106" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">A (m<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<line x1="186" y1="101" x2="296" y2="101" stroke="#334155" stroke-width="3"/>' +
            '<line x1="186" y1="101" x2="224" y2="101" stroke="#D97706" stroke-width="3.2"/><polygon points="230,101 220,96 220,106" fill="#D97706"/>' +
            '<text x="212" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">T</text>' +
            '<line x1="296" y1="101" x2="258" y2="101" stroke="#D97706" stroke-width="3.2"/><polygon points="252,101 262,96 262,106" fill="#D97706"/>' +
            '<text x="272" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">T</text>' +
            '<rect x="296" y="70" width="90" height="56" rx="6" fill="#00526B"/>' +
            '<text x="341" y="103" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">B (m<tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<line x1="386" y1="98" x2="462" y2="98" stroke="#15803D" stroke-width="4"/><polygon points="470,98 458,92 458,104" fill="#15803D"/>' +
            '<text x="428" y="84" text-anchor="middle" font-size="12" font-weight="800" fill="#15803D">F</text>' +
            '<rect x="492" y="48" width="158" height="90" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>' +
            '<text x="571" y="76" text-anchor="middle" font-size="10.5" font-weight="800" fill="#00526B">Sistema (sem atrito)</text>' +
            '<text x="571" y="100" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#1E293B">a = F / (m<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> + m</tspan><tspan dy="2.4" font-size="74%">B</tspan><tspan dy="-2.4">)</tspan></text>' +
            '<text x="571" y="122" text-anchor="middle" font-size="11" font-family="monospace" font-weight="700" fill="#B45309">T = m<tspan dy="2.4" font-size="74%">A</tspan><tspan dy="-2.4"> · a</tspan></text>' +
          '</svg>',
        legendaSvg: 'A tração $T$ é sempre menor que $F$ (pois $T = \\frac{m_A}{m_A + m_B} F$): o fio só precisa acelerar o bloco A!',
        deducao: {
          titulo: 'Dedução passo a passo: somando as equações dos blocos A e B',
          condicao: 'superfície lisa e fio ideal (mesma aceleração $a$ e mesma tração $T$ nas pontas).',
          passos: [
            { titulo: 'Equação de A e de B separadas', eq: '$$A:\\; T = m_A a \\qquad B:\\; F - T = m_B a$$', explicacao: 'No bloco B, $F$ ajuda o movimento ($+$) e $T$ segura para trás ($-$).' },
            { titulo: 'Some as duas equações ($+T$ e $-T$ cancelam!)', eq: '$$F = (m_A + m_B)\\,a \\implies a = \\frac{F}{m_A + m_B}$$', explicacao: 'Descobrimos a aceleração comum dos dois blocos.' },
            { titulo: 'Substitua $a$ na equação de A', eq: '$$T = m_A\\,a = \\frac{m_A}{m_A + m_B}\\,F$$', explicacao: 'A fração da força que passa pelo fio é exatamente a fração da massa que ele puxa.' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Dois blocos, $m_A = 3\\,\\mathrm{kg}$ e $m_B = 2\\,\\mathrm{kg}$, unidos por fio ideal em piso sem atrito, são puxados no bloco $B$ por $F = 20\\,\\mathrm{N}$. Calcule $a$ e a tração $T$.',
          solucao: 'No conjunto: $a = \\dfrac{F}{m_A + m_B} = \\dfrac{20}{5} = \\mathbf{4{,}0\\,\\mathrm{m/s}^2}$. Isolando o bloco $A$: $T = m_A a = 3 \\times 4 = \\mathbf{12\\,\\mathrm{N}}$.'
        },
        simbolos: [
          { simbolo: '$T$', nome: 'Tração no fio', detalhe: 'Sempre puxa (nunca empurra!)' },
          { simbolo: '$m_A + m_B$', nome: 'Massa total', detalhe: 'Inércia do sistema acoplado' }
        ],
        aplicacoes: [
          { titulo: 'Guindastes, rebocadores e vagões ferroviários', texto: 'O engate do primeiro vagão sofre a maior tração de todo o trem — pois precisa acelerar todos os vagões que vêm atrás!' }
        ],
        historia:
          'A máquina de Atwood (1784), dois pesos unidos por fio sobre uma polia, foi projetada exatamente para “diminuir” a aceleração da gravidade e testar a 2ª Lei de Newton em laboratório.',
        errosComuns: [
          '<strong>Achar que a tração no fio é igual à força $F$:</strong> parte de $F$ é gasta para acelerar o próprio bloco B!'
        ]
      },
      {
        id: 't4',
        kicker: 'Tópico 4 de 4 • Elasticidade Linear',
        tituloCurto: 'Lei de Hooke (Molas)',
        titulo: 'Lei de Hooke ($F_{\\text{el}} = k\\,\\Delta x$)',
        resumoExpandido:
          'Dentro do regime elástico linear, a força restauradora de uma mola é diretamente proporcional à sua deformação $\\Delta x = x - x_0$: <strong>$F_{el} = k\\,\\Delta x$</strong>. A <strong>constante elástica $k = \\Delta F / \\Delta x$</strong> ($\\mathrm{N/m}$) mede a rigidez da mola.',
        introducao:
          '<p>Puxe uma mola $1\\,\\mathrm{cm}$ e ela resiste com uma certa força; puxe $2\\,\\mathrm{cm}$ e ela resiste com o dobro da força! Se você passar demais do limite elástico, o metal se deforma permanentemente (regime plástico) e a Lei de Hooke deixa de valer.</p>',
        ponteMatematica: [
          '<strong>Gráfico $F \\times \\Delta x$:</strong> é uma reta passando pela origem! A <strong>inclinação</strong> da reta é a constante $k$, e a <strong>área do triângulo</strong> é a energia potencial elástica ($U_e = \\frac{1}{2}k\\Delta x^2$).'
        ],
        svg:
          '<svg viewBox="0 0 680 185" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gráfico linear de força elástica em função da deformação delta x">' +
            '<rect x="6" y="6" width="668" height="173" rx="12" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
            '<line x1="90" y1="146" x2="360" y2="146" stroke="#334155" stroke-width="2"/><line x1="90" y1="146" x2="90" y2="34" stroke="#334155" stroke-width="2"/>' +
            '<polygon points="90,146 310,146 310,56" fill="rgba(0,82,107,0.14)"/>' +
            '<line x1="90" y1="146" x2="310" y2="56" stroke="#00526B" stroke-width="3.2"/>' +
            '<text x="82" y="42" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">F (N)</text>' +
            '<text x="358" y="164" text-anchor="end" font-size="10.5" font-weight="800" fill="#1E293B">Δx (m)</text>' +
            '<text x="235" y="124" text-anchor="middle" font-size="10" font-weight="800" fill="#00526B">Área = ½·k·Δx²</text>' +
            '<text x="195" y="82" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">Inclinação = k</text>' +
            '<rect x="404" y="48" width="244" height="96" rx="10" fill="#FFFBEB" stroke="#FDE68A"/>' +
            '<text x="526" y="76" text-anchor="middle" font-size="11.5" font-weight="800" fill="#B45309">Lei de Hooke (linear)</text>' +
            '<text x="526" y="102" text-anchor="middle" font-size="12" font-family="monospace" font-weight="800" fill="#78350F">F<tspan dy="2.4" font-size="74%">el</tspan><tspan dy="-2.4"> = k · Δx</tspan></text>' +
            '<text x="526" y="126" text-anchor="middle" font-size="9.8" fill="#78350F">Quanto maior k, mais “dura” a mola!</text>' +
          '</svg>',
        legendaSvg: 'A linearidade $F \\propto \\Delta x$ é a base de dinamômetros, balanças mecânicas e células de carga.',
        deducao: {
          titulo: 'Passo a passo: achando k em um ensaio de mola',
          condicao: 'mola dentro do regime elástico.',
          passos: [
            { titulo: 'Meça dois pontos (ou use um peso conhecido $P = mg$)', eq: '$$k = \\frac{\\Delta F}{\\Delta x} = \\frac{mg}{L - L_0}$$', explicacao: 'Cuidado: $\\Delta x$ é a <em>deformação</em> (estiramento $L - L_0$), nunca o comprimento total $L$!' }
          ]
        },
        exemploResolvido: {
          enunciado: 'Uma mola vertical estica $4{,}0\\,\\mathrm{cm}$ quando suspende uma massa de $0{,}80\\,\\mathrm{kg}$ ($g = 10\\,\\mathrm{m/s}^2$). Qual sua constante elástica $k$?',
          solucao: 'Em equilíbrio: $F_{\\text{el}} = P = 0{,}80 \\times 10 = 8{,}0\\,\\mathrm{N}$ e $\\Delta x = 0{,}04\\,\\mathrm{m}$. Assim $k = 8{,}0/0{,}04 = \\mathbf{200\\,\\mathrm{N/m}}$.'
        },
        simbolos: [
          { simbolo: '$k$', nome: 'Constante elástica', detalhe: 'Unidade SI: $\\mathrm{N/m}$' },
          { simbolo: '$\\Delta x$', nome: 'Deformação', detalhe: '$L - L_0$ (em $\\mathrm{m}$!)' }
        ],
        aplicacoes: [
          { titulo: 'Suspensão automotiva e Engenharia de Materiais', texto: 'Molas de carro têm $k$ da ordem de $20\\,\\text{a}\\,50\\,\\mathrm{kN/m}$. A própria Lei de Hooke em escala de tensão-deformação ($\\sigma = E\\varepsilon$) define o Módulo de Young $E$ do aço e do concreto!' },
          { titulo: 'Dimensionamento de cabos de elevadores e guindastes', texto: 'Na partida acelerada para cima, a tração no cabo sobe para $T = m(g+a)$, superando o peso estático $mg$ — fator crítico de segurança estrutural.' },
          { titulo: 'Suspensões automotivas e molas calibradas (Lei de Hooke)', texto: 'A rigidez equivalente $k$ (em $\\mathrm{N/m}$) define a deflexão sob carga estática e o conforto vibracional do veículo.' }
        ],
        historia:
          '<strong>Robert Hooke</strong> anunciou a lei em 1676 como um anagrama em latim — <em>ceiiinosssttuv</em> — que decifrado dizia <em>Ut tensio, sic vis</em> (“assim como a extensão, assim é a força”).',
        errosComuns: [
          '<strong>Usar o comprimento total $L$ da mola no lugar da deformação $\\Delta x = L - L_0$.</strong>',
          '<strong>Esquecer de converter $\\Delta x$ de $\\mathrm{cm}$ para $\\mathrm{m}$</strong> ao calcular $k$ em $\\mathrm{N/m}$.',
          '<strong>Incluir $m\\cdot a$ como seta de força no DCL:</strong> $m\\vec{a}$ é o resultado da soma vetorial das forças externas reais, nunca uma força extra.',
          '<strong>Confundir ação–reação com equilíbrio:</strong> peso e normal sobre uma mesa agem no <em>mesmo</em> corpo; o par ação–reação age sempre em <em>corpos distintos</em>!',
          '<strong>Usar $k$ em $\\mathrm{N/cm}$ com $\\Delta x$ em metros:</strong> converta sempre para o SI ($1\\,\\mathrm{N/cm} = 100\\,\\mathrm{N/m}$).'
        ]
      }
    ],
    paraIrAlem: {
      "titulo": "Para ir Além — Massa Variável, Molas Não Lineares & Forças Virtuais",
      "subtitulo": "Quando F = m·a não basta: foguetes queimando combustível, histerese em borrachas e formulação de Lagrange.",
      "ondeQuebra": {
        "resumo": "A forma popular $\\vec{F} = m\\vec{a}$ exige <strong>massa constante</strong>. Em foguetes, mangueiras de incêndio ou caminhões despejando areia, vale a forma mais geral ligada ao momento linear — e molas reais também fogem da Lei de Hooke fora da região elástica:",
        "eq": "$$\\vec{F}_{\\text{ext}} = \\frac{d\\vec{p}}{dt} \\qquad F_{\\text{mola}}(x) \\approx -k x - \\alpha x^3$$",
        "pontos": [
          "<strong>Foguetes (equação de Tsiolkovsky):</strong> a velocidade final depende do logaritmo da razão de massas $\\Delta v = v_e\\ln(m_0/m_f)$ — um foguete típico é mais de $85\\%$ combustível!",
          "<strong>Elasticidade não linear e histerese:</strong> elastômeros e tecidos biológicos não seguem reta em $F \\times \\Delta x$ e dissipam energia em cada ciclo de carga/descarga.",
          "<strong>Atuadores com polias reais:</strong> quando a polia tem massa relevante, as trações dos dois lados <em>não são iguais</em> ($T_1 \\ne T_2$)."
        ]
      },
      "conexoes": [
        {
          "disciplina": "Dinâmica (CDIN)",
          "texto": "Momento linear, impulso, massa variável e polias com momento de inércia."
        },
        {
          "disciplina": "Resistência dos Materiais",
          "texto": "Curva tensão–deformação, módulo de Young ($E$), regime plástico e critério de escoamento."
        },
        {
          "disciplina": "Mecânica Analítica",
          "texto": "Equações de Euler–Lagrange substituem diagramas cheios de forças de vínculo ($N$, $T$) usando apenas energia cinética e potencial."
        }
      ],
      "desafio": {
        "titulo": "Um elástico real obedece à Lei de Hooke?",
        "enunciado": "Ao esticar um elástico de borracha com pesos crescentes e depois retirar os pesos na ordem inversa, você percebe que a curva de <em>descarga</em> não coincide com a de <em>carga</em>. <strong>O que significa fisicamente a área entre essas duas curvas</strong> — e onde engenheiros aproveitam exatamente esse fenômeno de propósito?",
        "criterios": [
          "Associar a área sob $F \\times \\Delta x$ ao trabalho mecânico e a área do laço (histerese) à energia dissipada em calor.",
          "Reconhecer onde isso é indesejado (perda de eficiência em molas/correias) e onde é desejado (amortecedores de vibração, pneus, sismógrafos, calçados esportivos).",
          "Propor como testar a faixa linear no Lab de Dados olhando os <strong>resíduos</strong> do ajuste linear em vez de confiar só em $R^2$."
        ],
        "promptGuru": "Quero debater o desafio aberto 'Para ir Além' de Leis de Newton e Hooke (M7): diferenciar uma mola metálica de um elástico com histerese (carga ≠ descarga) e onde a Engenharia usa isso. Faça perguntas socráticas sem dar a resposta pronta!"
      },
      "leiturasEProjetos": [
        {
          "tipo": "Leitura",
          "titulo": "Halliday Vol. 1 — Cap. 9 (Sistemas de Massa Variável)",
          "texto": "Dedução clara da equação do foguete a partir de conservação de momento."
        },
        {
          "tipo": "Leitura",
          "titulo": "Beer & Johnston — Estática/Dinâmica",
          "texto": "Cap. 12: sistemas acoplados avançados e polias com vínculos geométricos."
        },
        {
          "tipo": "Projeto",
          "titulo": "Detectar limite elástico via resíduos",
          "texto": "Teste uma mola ou elástico no Lab de Dados (preset Hooke) e observe quando os resíduos passam a curvar sistematicamente.",
          "href": "lab-dados.html?preset=hooke",
          "linkLabel": "Abrir preset Hooke →"
        }
      ]
    },


    referencias: [
      { autor: 'HALLIDAY, D.; RESNICK, R.; WALKER, J.', obra: 'Fundamentos de Física — Vol. 1: Mecânica (LTC).', onde: 'Capítulo 5 (Força e Movimento I): Leis de Newton, DCL e aplicações.' },
      { autor: 'TIPLER, P. A.; MOSCA, G.', obra: 'Física para Cientistas e Engenheiros — Vol. 1 (LTC).', onde: 'Capítulo 4 (Leis de Newton): sistemas de blocos, polias e força elástica.' },
      { autor: 'BEER, F. P.; JOHNSTON, E. R.; MAZUREK, D. F.', obra: 'Mecânica Vetorial para Engenheiros: Dinâmica (McGraw-Hill).', onde: 'Capítulo 12 (Cinética de Partículas: 2ª Lei de Newton).' },
      { autor: 'FEYNMAN, R. P.; LEIGHTON, R. B.; SANDS, M.', obra: 'Lições de Física de Feynman — Vol. 1 (Bookman).', onde: 'Capítulo 9 (Leis de Newton) e Capítulo 12 (Características da Força).' }
    ]
  };
})();
