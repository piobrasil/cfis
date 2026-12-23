/* =========================================================================
   CFIS — Central de Física • Atividades da Bancada Experimental (M0–M9)
   Aquecimento rápido (loop no início da aba 3) + Situações-Problema &
   Questões de Aprofundamento (botão de apresentação em tela cheia / slides).
   Fontes principais: Novo Cronograma Expandido (Física Experimental I,
   Aulas 1–7) para M0, M2, M3, M5, M6, M8; roteiros clássicos para M1, M4, M7, M9.
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  window.CFIS_BANCADA_ATIVIDADES = {
    m0: {
      tituloDeck: 'Metrologia, Paquímetro & Micrômetro — Situações-Problema e Fixação',
      fonte: 'Cronograma Expandido • Aulas 1 e 3',
      aquecimento: [
        {
          id: 'm0-aq-1',
          tag: 'Diagnóstico • Grandezas',
          enunciado: 'Qual das grandezas abaixo é <strong>vetorial</strong>?',
          opcoes: ['Massa', 'Temperatura', 'Velocidade', 'Energia'],
          correta: 2,
          explicacao: 'Velocidade exige módulo, direção e sentido. Massa, temperatura e energia são escalares.'
        },
        {
          id: 'm0-aq-2',
          tag: 'Diagnóstico • Vetores',
          enunciado: 'A força resultante sobre um corpo depende de:',
          opcoes: [
            'Somente do valor numérico das forças',
            'Somente das direções das forças',
            'Módulo, direção e sentido das forças',
            'Apenas do módulo da maior força'
          ],
          correta: 2,
          explicacao: 'Por ser uma soma vetorial, a resultante depende de módulo, direção e sentido.'
        },
        {
          id: 'm0-aq-3',
          tag: 'Diagnóstico • Vetores',
          enunciado: 'Uma pessoa caminha $3\\,\\text{km}$ para o norte e depois $4\\,\\text{km}$ para o leste. O deslocamento resultante tem módulo:',
          opcoes: ['$5\\,\\text{km}$', '$7\\,\\text{km}$', '$1\\,\\text{km}$', '$12\\,\\text{km}$'],
          correta: 0,
          explicacao: 'Pelo teorema de Pitágoras: $\\sqrt{3^2 + 4^2} = \\sqrt{25} = 5\\,\\text{km}$.'
        },
        {
          id: 'm0-aq-4',
          tag: 'Diagnóstico • SI',
          enunciado: 'Qual das opções <strong>não</strong> é uma unidade fundamental (de base) do Sistema Internacional (SI)?',
          opcoes: ['Metro (m)', 'Segundo (s)', 'Quilograma (kg)', 'Newton (N)'],
          correta: 3,
          explicacao: 'Newton (N) é unidade derivada: $1\\,\\text{N} = 1\\,\\text{kg}\\cdot\\text{m/s}^2$.'
        },
        {
          id: 'm0-aq-5',
          tag: 'Diagnóstico • SI',
          enunciado: 'As unidades de <strong>força</strong> e <strong>energia</strong> no SI são, respectivamente:',
          opcoes: ['Pascal e Joule', 'Newton e Joule', 'Joule e Watt', 'Newton e Pascal'],
          correta: 1,
          explicacao: 'Força é medida em newton (N) e energia/trabalho em joule (J).'
        },
        {
          id: 'm0-aq-6',
          tag: 'Diagnóstico • Significativos',
          enunciado: 'O número $0{,}00450$ tem quantos algarismos significativos?',
          opcoes: ['2', '3', '4', '5'],
          correta: 1,
          explicacao: 'Zeros à esquerda não contam; o zero final após a vírgula conta: 4, 5 e 0 (3 algarismos significativos).'
        },
        {
          id: 'm0-aq-7',
          tag: 'Diagnóstico • Arredondamento',
          enunciado: 'O resultado de $(2{,}5 \\times 3{,}42)$, respeitando algarismos significativos, deve ser:',
          opcoes: ['$8{,}550$', '$8{,}6$', '$9$', '$8{,}55$'],
          correta: 1,
          explicacao: '$2{,}5 \\times 3{,}42 = 8{,}55$. Com 2 algarismos significativos (limitado por $2{,}5$), arredonda-se para $8{,}6$.'
        },
        {
          id: 'm0-aq-8',
          tag: 'Diagnóstico • Arredondamento',
          enunciado: 'O número $12{,}746$ arredondado para <strong>3 algarismos significativos</strong> é:',
          opcoes: ['$12{,}7$', '$12{,}75$', '$12{,}746$', '$13$'],
          correta: 0,
          explicacao: 'O quarto dígito é 4 (< 5), então mantém-se $12{,}7$.'
        },
        {
          id: 'm0-aq-9',
          tag: 'Diagnóstico • Notação Científica',
          enunciado: 'Qual opção representa corretamente $2{,}00 \\times 10^3$ com seus algarismos significativos?',
          opcoes: [
            '$2000$ (sem indicar zeros significativos)',
            '$2 \\times 10^3$ (1 algarismo significativo)',
            '$2{,}0 \\times 10^3$ (2 algarismos significativos)',
            '$2{,}00 \\times 10^3$ (3 algarismos significativos)'
          ],
          correta: 3,
          explicacao: 'A mantissa $2{,}00$ preserva explicitamente os 3 algarismos significativos.'
        }
      ],
      aprofundamento: [
        {
          id: 'm0-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Aula 1',
          titulo: 'Inspeção de Frasco de Coleta (Rio Piracicaba)',
          enunciado: 'A CETESB autuou uma indústria por despejar ácido sulfúrico no Rio Piracicaba, gerando risco ao abastecimento e aos ecossistemas aquáticos. Suponha que a equipe precise medir a altura $h$ e o diâmetro interno $D$ de um frasco cilíndrico com o paquímetro para calcular seu volume $V = \\frac{\\pi D^2}{4}h$.',
          pergunta: 'Registre os valores medidos com algarismos significativos corretos e avalie se uma única medição basta para garantir a confiabilidade.',
          dica: 'Compare a resolução do paquímetro com a variabilidade entre $n = 5$ leituras em pontos diferentes do frasco. Se o frasco for levemente ovalado, o diâmetro varia.'
        },
        {
          id: 'm0-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Controle de Qualidade',
          titulo: 'Análise de Tolerância Metrológica',
          enunciado: 'Se o frasco de coleta tiver especificação nominal de volume $V_{\\text{nom}} \\pm \\Delta V$ (definida na lousa pelo docente), seu grupo deve comparar o volume médio calculado com a faixa de tolerância.',
          pergunta: 'O frasco medido está <strong>aprovado</strong> ou <strong>reprovado</strong>? Quais seriam as consequências de usar um frasco fora da especificação na fiscalização ambiental?',
          dica: 'Considere a incerteza propagada no volume: como $V \\propto D^2$, um erro relativo no diâmetro pesa o <em>dobro</em> no erro relativo do volume!'
        },
        {
          id: 'm0-sp-3',
          tipo: 'situacao',
          tag: 'Situação-Problema 3 • Sustentabilidade (ODS 6, 12, 14)',
          titulo: 'Riscos de Subestimar ou Superestimar Poluentes',
          enunciado: 'O erro de medição no volume do frasco pode levar a resultados incorretos na concentração de poluentes no rio.',
          pergunta: '1) Analise os riscos de subestimar ou superestimar a concentração real.<br/>2) Proponha estratégias de monitoramento confiáveis.',
          dica: 'Subestimar = indústria continua poluindo sem detecção (risco ambiental/saúde). Superestimar = penalidade injusta. Solução: calibração, duplicação/repetição de medidas ($n \\ge 5$) e controle metrológico.'
        },
        {
          id: 'm0-q-1',
          tipo: 'questao',
          tag: 'Fixação • Aula 3 (Instrumentos)',
          enunciado: 'O <strong>paquímetro</strong> é utilizado para medir:',
          opcoes: [
            'Somente massas',
            'Dimensões lineares com maior precisão que a régua',
            'Pressão de gases',
            'Corrente elétrica'
          ],
          correta: 1,
          explicacao: 'Permite medidas externas, internas e de profundidade com resolução típica de $0{,}05\\,\\text{mm}$ ou $0{,}1\\,\\text{mm}$ (ou $0{,}02\\,\\text{mm}$ em modelos de 50 divisões).'
        },
        {
          id: 'm0-q-2',
          tipo: 'questao',
          tag: 'Fixação • Aula 3 (Instrumentos)',
          enunciado: 'Ao utilizar o paquímetro, qual parte é usada para medir <strong>diâmetros internos</strong>?',
          opcoes: ['Bico externo (orelha inferior)', 'Bico interno (orelha superior)', 'Haste de profundidade', 'Tambor graduado'],
          correta: 1,
          explicacao: 'Os bicos internos (orelhas superiores) encostam nas paredes internas de furos e tubos.'
        },
        {
          id: 'm0-q-3',
          tipo: 'questao',
          tag: 'Fixação • Aula 3 (Micrômetro)',
          enunciado: 'A resolução típica de um <strong>micrômetro</strong> comum é de $0{,}01\\,\\text{mm}$. Em um micrômetro, o valor da medição é obtido pela leitura:',
          opcoes: ['Do nônio e da régua', 'Do tambor e da bainha', 'Da haste de profundidade', 'Do relógio comparador'],
          correta: 1,
          explicacao: 'A bainha (escala fixa) fornece milímetros/meios-milímetros e o tambor rotativo fornece os centésimos de milímetro.'
        },
        {
          id: 'm0-q-4',
          tipo: 'questao',
          tag: 'Fixação • Aula 3 (Escolha de Instrumento)',
          enunciado: 'Qual instrumento é mais adequado para medir o diâmetro de um fio de cabelo humano ($\\approx 0{,}07\\,\\text{mm}$)?',
          opcoes: ['Régua comum ($1\\,\\text{mm}$)', 'Paquímetro ($0{,}1\\,\\text{mm}$)', 'Micrômetro ($0{,}01\\,\\text{mm}$)', 'Trena ($1\\,\\text{mm}$)'],
          correta: 2,
          explicacao: 'Apenas o micrômetro tem resolução ($0{,}01\\,\\text{mm}$) menor que a medida desejada, permitindo leitura adequada (o paquímetro de $0{,}1\\,\\text{mm}$ não resolve $0{,}07\\,\\text{mm}$).'
        },
        {
          id: 'm0-q-5',
          tipo: 'questao',
          tag: 'Fixação • Aula 3 (Conversão)',
          enunciado: 'Se um paquímetro indicar $2{,}35\\,\\text{cm}$, qual é esse valor em milímetros?',
          opcoes: ['$0{,}235\\,\\text{mm}$', '$23{,}5\\,\\text{mm}$', '$235\\,\\text{mm}$', '$2{,}35\\,\\text{mm}$'],
          correta: 1,
          explicacao: 'Como $1\\,\\text{cm} = 10\\,\\text{mm}$, temos $2{,}35 \\times 10 = 23{,}5\\,\\text{mm}$.'
        },
        {
          id: 'm0-sp-4',
          tipo: 'situacao',
          tag: 'Contexto Industrial • Aula 3 (ODS 9 e 12)',
          titulo: 'Eixos Elétricos & Chapas de Embalagens',
          enunciado: 'Na fabricação de eixos para motores elétricos (ODS 9) e de latas de alumínio/aço (ODS 12), desvios micrométricos geram falhas mecânicas ou desperdício de matéria-prima.',
          pergunta: 'Em qual etapa do controle de qualidade você usaria o paquímetro e em qual usaria o micrômetro? Justifique considerando resolução e rapidez.',
          dica: 'Paquímetro: medições preliminares e dimensões maiores (comprimento, diâmetro de eixos). Micrômetro: verificação final de tolerância apertada e espessura fina de chapas (até $0{,}01\\,\\text{mm}$).'
        }
      ]
    },

    m1: {
      tituloDeck: 'Análise Dimensional & Pêndulo Simples — Situações-Problema',
      fonte: 'Roteiro Clássico • Módulo M1',
      aquecimento: [
        {
          id: 'm1-aq-1',
          tag: 'Aquecimento • Dimensões',
          enunciado: 'No SI, a dimensão da aceleração é:',
          opcoes: ['$[L\\,T^{-1}]$', '$[L\\,T^{-2}]$', '$[M\\,L\\,T^{-2}]$', '$[L^2\\,T^{-1}]$'],
          correta: 1,
          explicacao: 'Aceleração é variação de velocidade por tempo: $(\\text{m/s})/\\text{s} = \\text{m/s}^2 \\Rightarrow [L\\,T^{-2}]$.'
        },
        {
          id: 'm1-aq-2',
          tag: 'Aquecimento • Pêndulo',
          enunciado: 'Se dobrarmos a <strong>massa</strong> suspensa de um pêndulo simples (mantendo $L$ fixo), seu período $T$:',
          opcoes: ['Dobra', 'Cai pela metade', 'Aumenta por $\\sqrt{2}$', 'Permanece praticamente igual'],
          correta: 3,
          explicacao: 'Pela análise dimensional, o expoente da massa é zero: $T = 2\\pi\\sqrt{L/g}$.'
        },
        {
          id: 'm1-aq-3',
          tag: 'Aquecimento • Pêndulo',
          enunciado: 'Para dobrar o período $T$ de um pêndulo simples, o comprimento $L$ precisa ser multiplicado por:',
          opcoes: ['$2$', '$4$', '$\\sqrt{2}$', '$1/2$'],
          correta: 1,
          explicacao: 'Como $T \\propto \\sqrt{L}$, multiplicar $L$ por $4$ multiplica $T$ por $\\sqrt{4} = 2$.'
        }
      ],
      aprofundamento: [
        {
          id: 'm1-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Análise Dimensional',
          titulo: 'Por que medir $10$ oscilações em vez de $1$?',
          enunciado: 'Um aluno mede apenas $1$ oscilação ($T \\approx 1{,}2\\,\\text{s}$) com erro de reação humano de $\\pm 0{,}2\\,\\text{s}$. Outro mede $10$ oscilações ($t_{10} \\approx 12{,}0\\,\\text{s}$) com o mesmo erro absoluto de $\\pm 0{,}2\\,\\text{s}$.',
          pergunta: 'Compare o erro percentual em $T$ nos dois casos e explique o impacto na determinação de $g = 4\\pi^2 L / T^2$.',
          dica: 'Em 1 oscilação: $\\approx 16{,}7\\%$ de erro em $T$ (e o <em>dobro</em> em $T^2$!). Em 10 oscilações: $\\approx 1{,}7\\%$ de erro em $T$ — redução de 10×.'
        },
        {
          id: 'm1-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Escala',
          titulo: 'Pêndulo na Lua',
          enunciado: 'A gravidade na Lua é cerca de $g_{\\text{Lua}} \\approx g_{\\text{Terra}}/6$.',
          pergunta: 'Se você levasse o pêndulo da bancada para a Lua, ele oscilaria mais rápido ou mais devagar? Por qual fator?',
          dica: 'Como $T \\propto 1/\\sqrt{g}$, o período aumenta por um fator $\\sqrt{6} \\approx 2{,}45$ (oscila mais devagar).'
        }
      ]
    },

    m2: {
      tituloDeck: 'MRU — Situações-Problema, Debate & Análise de Erros',
      fonte: 'Cronograma Expandido • Aula 2',
      aquecimento: [
        {
          id: 'm2-aq-1',
          tag: 'Aquecimento • MRU',
          enunciado: 'No gráfico $s \\times t$ de um Movimento Retilíneo Uniforme (MRU), a curva obtida é:',
          opcoes: ['Uma parábola', 'Uma reta inclinada (ou horizontal se em repouso)', 'Uma hipérbole', 'Uma senoide'],
          correta: 1,
          explicacao: 'A função $s(t) = s_0 + vt$ é afim; sua inclinação constante é a velocidade $v$.'
        },
        {
          id: 'm2-aq-2',
          tag: 'Aquecimento • Conversão SI',
          enunciado: 'Uma velocidade constante de $72\\,\\text{km/h}$ corresponde, no SI, a:',
          opcoes: ['$10\\,\\text{m/s}$', '$15\\,\\text{m/s}$', '$20\\,\\text{m/s}$', '$25{,}9\\,\\text{m/s}$'],
          correta: 2,
          explicacao: 'Dividimos por $3{,}6$: $72 \\div 3{,}6 = 20\\,\\text{m/s}$.'
        },
        {
          id: 'm2-aq-3',
          tag: 'Aquecimento • Bancada',
          enunciado: 'Se a bolha no tubo inclinado sobe em MRU, a velocidade média medida entre $0$–$20\\,\\text{cm}$ e entre $40$–$60\\,\\text{cm}$ deve ser:',
          opcoes: ['Muito menor no trecho final', 'Praticamente igual dentro da incerteza', 'Sempre o dobro no trecho final', 'Zero no trecho inicial'],
          correta: 1,
          explicacao: 'No MRU a velocidade é constante em qualquer trecho após o transiente inicial.'
        }
      ],
      aprofundamento: [
        {
          id: 'm2-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema Introdutória • Aula 2',
          titulo: 'Validando a Uniformidade em Esteiras e Tubulações',
          enunciado: 'O movimento da bolha no plano inclinado ($\\approx 5^\\circ$) simula o deslocamento de objetos em esteiras industriais e de fluidos em tubulações.',
          pergunta: 'Como verificar <strong>experimentalmente</strong> se esse movimento é realmente uniforme — sem apenas "olhar" para a bolha?',
          dica: 'Compare a velocidade média $v_m = \\Delta s/\\Delta t$ em trechos distintos e verifique o ajuste linear $s(t) = vt + s_0$ (critério $R^2 \\ge 0{,}98$ e resíduos aleatórios).'
        },
        {
          id: 'm2-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Produção (ODS 9)',
          titulo: 'Sensores em Linha de Montagem',
          enunciado: 'O movimento da bolha representa uma peça em uma linha de montagem. Se a velocidade variar ao longo da esteira, sensores de sincronismo e braços robóticos podem falhar.',
          pergunta: 'Com base nos dados do seu grupo, qual trecho apresentou maior variação de velocidade? O movimento pode ser considerado uniforme dentro da tolerância experimental?',
          dica: 'Observe o primeiro trecho (onde a bolha ainda acelera após ser solta) e avalie se o tempo de reação humano explica a diferença.'
        },
        {
          id: 'm2-sp-3',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Ambiental (ODS 6 e 12)',
          titulo: 'Transporte de Poluentes em Tubulação',
          enunciado: 'Suponha que o deslocamento da bolha represente partículas poluentes em uma tubulação que deságua em um rio.',
          pergunta: 'Se os cálculos de velocidade forem incorretos, pode-se subestimar ou superestimar a concentração de poluentes. Quais os riscos de cada caso?',
          dica: 'Discuta impacto ambiental (subestimação → despejo acima do limite) e impacto econômico/regulatório (superestimação → parada/multa indevida).'
        },
        {
          id: 'm2-sp-4',
          tipo: 'situacao',
          tag: 'Debate em Roda • Fechamento (Aula 2)',
          titulo: 'Reflexão Final sobre o Experimento',
          enunciado: 'Antes de encerrar o mini-relatório, discuta com a turma três pontos essenciais:',
          pergunta: '1) O que funcionou bem na montagem?<br/>2) Onde surgiram as maiores fontes de erro?<br/>3) Como esses erros poderiam impactar aplicações profissionais de engenharia?',
          dica: 'Destaque o tempo de reação humano, a paralaxe e variações na inclinação; sugira câmera lenta / Phyphox ou sensores fotoelétricos como melhoria.'
        }
      ]
    },

    m3: {
      tituloDeck: 'MRUV — Questões de Fixação & Aplicações (Aula 4)',
      fonte: 'Cronograma Expandido • Aula 4',
      aquecimento: [
        {
          id: 'm3-aq-1',
          tag: 'Aquecimento • MRUV',
          enunciado: 'O gráfico $v \\times t$ de um Movimento Retilíneo Uniformemente Variado (MRUV) é:',
          opcoes: ['Uma linha horizontal', 'Uma linha inclinada', 'Uma parábola', 'Uma curva exponencial'],
          correta: 1,
          explicacao: 'Como $v(t) = v_0 + at$ com $a \\neq 0$ constante, o gráfico é uma reta inclinada.'
        },
        {
          id: 'm3-aq-2',
          tag: 'Aquecimento • MRUV',
          enunciado: 'Um carro parte do repouso com aceleração constante de $2\\,\\text{m/s}^2$. Após $5\\,\\text{s}$, sua velocidade será:',
          opcoes: ['$2\\,\\text{m/s}$', '$5\\,\\text{m/s}$', '$10\\,\\text{m/s}$', '$20\\,\\text{m/s}$'],
          correta: 2,
          explicacao: '$v = v_0 + at = 0 + 2 \\cdot 5 = 10\\,\\text{m/s}$.'
        },
        {
          id: 'm3-aq-3',
          tag: 'Aquecimento • Equação',
          enunciado: 'A equação horária do espaço no MRUV é:',
          opcoes: [
            '$s = s_0 + v\\cdot t$',
            '$s = s_0 + v_0 t + \\frac{1}{2}a t^2$',
            '$v = v_0 + at$',
            '$v^2 = v_0^2 + 2a\\Delta s$'
          ],
          correta: 1,
          explicacao: 'Esta é a função quadrática que relaciona posição e tempo no MRUV.'
        }
      ],
      aprofundamento: [
        {
          id: 'm3-q-1',
          tipo: 'questao',
          tag: 'Fixação • Aula 4',
          enunciado: 'Um objeto em MRUV percorre $80\\,\\text{m}$ em $4\\,\\text{s}$, partindo do repouso. Qual foi sua aceleração?',
          opcoes: ['$5\\,\\text{m/s}^2$', '$10\\,\\text{m/s}^2$', '$15\\,\\text{m/s}^2$', '$20\\,\\text{m/s}^2$'],
          correta: 1,
          explicacao: '$\\Delta s = \\frac{1}{2}at^2 \\Rightarrow 80 = \\frac{1}{2}a(16) = 8a \\Rightarrow a = 10\\,\\text{m/s}^2$.'
        },
        {
          id: 'm3-q-2',
          tipo: 'questao',
          tag: 'Fixação • Aula 4',
          enunciado: 'A velocidade escalar média em um MRUV pode ser calculada por:',
          opcoes: ['$v_m = (v_0 + v)/2$', '$v_m = a\\cdot t$', '$v_m = v_0 + a t$', '$v_m = v^2 - v_0^2$'],
          correta: 0,
          explicacao: 'Como $v(t)$ varia linearmente com o tempo, a média no intervalo coincide com a média aritmética dos extremos.'
        },
        {
          id: 'm3-q-3',
          tipo: 'questao',
          tag: 'Fixação • Aula 4',
          enunciado: 'Um corpo cai em queda livre (desprezando a resistência do ar). Sua aceleração é:',
          opcoes: ['Constante e igual a zero', 'Variável, aumentando com o tempo', 'Constante e igual a $g$', 'Proporcional à massa do corpo'],
          correta: 2,
          explicacao: 'Sem arrasto, todos os corpos caem com a mesma aceleração gravitacional $g$.'
        },
        {
          id: 'm3-q-4',
          tipo: 'questao',
          tag: 'Fixação • Aula 4',
          enunciado: 'Um móvel parte do repouso e atinge $20\\,\\text{m/s}$ após $10\\,\\text{s}$. Qual foi o espaço percorrido?',
          opcoes: ['$50\\,\\text{m}$', '$100\\,\\text{m}$', '$200\\,\\text{m}$', '$400\\,\\text{m}$'],
          correta: 1,
          explicacao: 'Área do triângulo: $\\Delta s = \\frac{10 \\times 20}{2} = 100\\,\\text{m}$ (ou $v_m = 10\\,\\text{m/s} \\times 10\\,\\text{s} = 100\\,\\text{m}$).'
        },
        {
          id: 'm3-q-5',
          tipo: 'questao',
          tag: 'Fixação • Aula 4',
          enunciado: 'Um ciclista reduz sua velocidade de $12\\,\\text{m/s}$ para $0$ em $6\\,\\text{s}$, com desaceleração constante. Sua aceleração é:',
          opcoes: ['$-1\\,\\text{m/s}^2$', '$-2\\,\\text{m/s}^2$', '$-3\\,\\text{m/s}^2$', '$-6\\,\\text{m/s}^2$'],
          correta: 1,
          explicacao: '$a = (0 - 12)/6 = -2\\,\\text{m/s}^2$.'
        },
        {
          id: 'm3-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema • ODS 9 e 15 (Aula 4)',
          titulo: 'Veículos Elétricos & Deslizamento de Encostas',
          enunciado: 'No setor de transportes (ODS 9), testes de aceleração e frenagem de veículos elétricos usam MRUV. Na geotecnia ambiental (ODS 15), o deslizamento inicial de sedimentos em encostas também é modelado por planos inclinados.',
          pergunta: 'Explique como a aceleração experimental obtida na rampa ($2\\times$ inclinação de $\\Delta s \\times t^2$) pode ser usada para estimar o desempenho de frenagem ou prever a intensidade de um deslizamento.',
          dica: 'Aceleração maior implica menor tempo de chegada e maior velocidade de impacto ($v = \\sqrt{2a\\Delta s}$). Comparar $a_{\\text{exp}}$ com $g\\sin\\theta$ revela o papel do atrito na retenção.'
        }
      ]
    },

    m4: {
      tituloDeck: 'Derivadas na Cinemática — Situações-Problema',
      fonte: 'Roteiro Clássico • Módulo M4',
      aquecimento: [
        {
          id: 'm4-aq-1',
          tag: 'Aquecimento • Derivada',
          enunciado: 'Geometricamente, a derivada $ds/dt$ em um instante $t_0$ representa:',
          opcoes: ['A área sob a curva $s \\times t$', 'A inclinação da reta tangente à curva em $t_0$', 'O valor médio de $s$', 'A posição inicial $s_0$'],
          correta: 1,
          explicacao: 'A derivada é o limite das inclinações das retas secantes quando $\\Delta t \\to 0$.'
        },
        {
          id: 'm4-aq-2',
          tag: 'Aquecimento • Regra da Potência',
          enunciado: 'Se $s(t) = 3t^2 + 2t + 5$ (SI), a velocidade instantânea $v(t)$ é:',
          opcoes: ['$6t + 2$', '$3t + 2$', '$6t + 5$', '$t^3 + t^2$'],
          correta: 0,
          explicacao: 'Derivando termo a termo: $ds/dt = 6t + 2$.'
        }
      ],
      aprofundamento: [
        {
          id: 'm4-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Ruído Experimental',
          titulo: 'Por que ajustar uma curva antes de derivar?',
          enunciado: 'Um estudante calcula $(s_{i+1} - s_i)/(t_{i+1} - t_i)$ diretamente em dados medidos a cada $0{,}05\\,\\text{s}$ com erro de $\\pm 0{,}5\\,\\text{cm}$, obtendo picos falsos no gráfico $v \\times t$.',
          pergunta: 'Explique matematicamente por que um $\\Delta t$ muito pequeno amplifica o ruído de medição.',
          dica: 'A incerteza na velocidade estimada é $\\propto \\Delta s_{\\text{erro}} / \\Delta t$. Dividir por um $\\Delta t$ minúsculo multiplica o erro!'
        },
        {
          id: 'm4-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Otimização',
          titulo: 'Velocidade Máxima ou Inversão de Sentido',
          enunciado: 'No aplicativo Phyphox, você analisa um móvel cuja posição primeiro cresce, atinge um topo e depois decresce.',
          pergunta: 'O que acontece com a derivada $v(t) = ds/dt$ exatamente no ponto de máximo de $s(t)$?',
          dica: 'A tangente fica horizontal: $v(t) = 0$. Antes do topo $v > 0$; depois, $v < 0$ (inversão de sentido).'
        }
      ]
    },

    m5: {
      tituloDeck: 'Lançamento Horizontal — Fixação & Análise Crítica (Aula 5)',
      fonte: 'Cronograma Expandido • Aula 5',
      aquecimento: [
        {
          id: 'm5-aq-1',
          tag: 'Aquecimento • Aula 5',
          enunciado: 'Um objeto lançado horizontalmente a $10\\,\\text{m/s}$ de um penhasco de $20\\,\\text{m}$ de altura atinge o solo em ($g = 10\\,\\text{m/s}^2$):',
          opcoes: ['$2\\,\\text{s}$', '$4\\,\\text{s}$', '$5\\,\\text{s}$', '$10\\,\\text{s}$'],
          correta: 0,
          explicacao: '$t = \\sqrt{2h/g} = \\sqrt{40/10} = 2\\,\\text{s}$. A velocidade horizontal não altera o tempo de queda!'
        },
        {
          id: 'm5-aq-2',
          tag: 'Aquecimento • Aula 5',
          enunciado: 'Durante o lançamento horizontal, o módulo da <strong>velocidade vertical</strong> do objeto:',
          opcoes: ['É nulo', 'Aumenta com o tempo', 'É constante', 'Diminui com o tempo'],
          correta: 1,
          explicacao: 'Na vertical ocorre queda livre: $v_y = gt$, aumentando linearmente com o tempo.'
        },
        {
          id: 'm5-aq-3',
          tag: 'Aquecimento • Aula 5',
          enunciado: 'Desprezando o arrasto, o <strong>movimento horizontal</strong> de um projétil no lançamento horizontal é:',
          opcoes: ['Acelerado', 'Retardado', 'Uniforme (MRU)', 'Circular'],
          correta: 2,
          explicacao: 'Não há força horizontal relevante; logo $a_x = 0$ e $v_x = v_0$ permanece constante.'
        }
      ],
      aprofundamento: [
        {
          id: 'm5-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Aula 5 (Teoria)',
          titulo: 'Previsão de Alcance na Bancada',
          enunciado: 'Uma peça é lançada horizontalmente a partir da borda de uma mesa de altura $h$ conhecida.',
          pergunta: 'O que é preciso medir para prever o ponto exato de chegada no piso antes mesmo de realizar o disparo?',
          dica: 'A altura $h$ (para achar $t_{\\text{queda}} = \\sqrt{2h/g}$) e a velocidade de saída $v_0$ na borda horizontal ($x_{\\text{teo}} = v_0 \\cdot t_{\\text{queda}}$).'
        },
        {
          id: 'm5-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Aula 5 (Prática)',
          titulo: 'Teórico vs. Experimental',
          enunciado: 'Compare o alcance teórico ($x_{\\text{teo}}$) com o alcance médio medido ($\\bar{x}_{\\text{exp}}$) no papel carbono/areia.',
          pergunta: 'Quais fatores reais podem explicar a diferença encontrada entre os dois valores?',
          dica: 'Inclinação residual na saída da calha ($v_{0y} \\neq 0$), perda de energia por atrito/rotação na rampa, resistência do ar e erro de paralaxe na marcação com fio de prumo.'
        }
      ]
    },

    m6: {
      tituloDeck: 'Lançamento Oblíquo — Fixação & Situações-Problema (Aula 6)',
      fonte: 'Cronograma Expandido • Aula 6',
      aquecimento: [
        {
          id: 'm6-aq-1',
          tag: 'Aquecimento • Aula 6',
          enunciado: 'A componente <strong>horizontal</strong> da velocidade no lançamento oblíquo (sem arrasto) é:',
          opcoes: ['Variável', 'Constante', 'Crescente', 'Nula'],
          correta: 1,
          explicacao: 'No eixo $x$ o movimento é uniforme: $v_x = v_0 \\cos\\theta$.'
        },
        {
          id: 'm6-aq-2',
          tag: 'Aquecimento • Aula 6',
          enunciado: 'O tempo total de voo de um projétil lançado de uma certa altura depende de:',
          opcoes: [
            'Apenas da velocidade horizontal',
            'Altura inicial e componente vertical da velocidade',
            'Apenas da massa do projétil',
            'Apenas do comprimento da rampa'
          ],
          correta: 1,
          explicacao: 'O tempo de voo é determinado exclusivamente pela cinemática vertical ($y_0$, $v_{0y} = v_0\\sin\\theta$ e $g$).'
        },
        {
          id: 'm6-aq-3',
          tag: 'Aquecimento • Ângulo Ótimo',
          enunciado: 'Sem resistência do ar e partindo do mesmo nível do alvo, o alcance máximo ocorre para qual ângulo $\\theta$?',
          opcoes: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
          correta: 1,
          explicacao: 'Como $A = \\frac{v_0^2}{g}\\sin(2\\theta)$, o seno atinge valor máximo ($1$) quando $2\\theta = 90^\\circ \\Rightarrow \\theta = 45^\\circ$.'
        }
      ],
      aprofundamento: [
        {
          id: 'm6-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Aula 6 (Cálculo)',
          titulo: 'Disparo a $20\\,\\text{m/s}$ e $45^\\circ$',
          enunciado: 'Um projétil é lançado do solo com velocidade inicial $v_0 = 20\\,\\text{m/s}$ formando $\\theta = 45^\\circ$ com a horizontal ($g = 10\\,\\text{m/s}^2$).',
          pergunta: 'Determine o <strong>alcance horizontal</strong> ($A$) e a <strong>altura máxima</strong> ($H_{\\max}$).',
          dica: '$A = \\frac{20^2 \\sin 90^\\circ}{10} = 40\\,\\text{m}$. Como $\\sin^2 45^\\circ = 0{,}5$, $H_{\\max} = \\frac{20^2 \\cdot 0{,}5}{20} = 10\\,\\text{m}$ (sempre $H_{\\max} = A/4$ a $45^\\circ$!).'
        },
        {
          id: 'm6-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Aula 6 (Prática)',
          titulo: 'Variação de Velocidade e Ângulo no Canhão PET',
          enunciado: 'No protótipo com garrafa PET (ODS 14 e 15 — reuso de materiais recicláveis), seu grupo variou o ângulo de lançamento mantendo a pressão/força o mais constante possível.',
          pergunta: 'Se a velocidade $v_0$ ou o ângulo $\\theta$ variarem, como isso impacta separadamente o alcance $A$ e a altura máxima $H_{\\max}$?',
          dica: 'Dobrar $v_0$ quadruplica tanto $A$ quanto $H_{\\max}$ ($\\propto v_0^2$). Aumentar $\\theta$ de $45^\\circ$ para $60^\\circ$ aumenta $H_{\\max}$, mas reduz $A$ (simétrico ao de $30^\\circ$).'
        },
        {
          id: 'm6-q-1',
          tipo: 'questao',
          tag: 'Fixação • Aula 6',
          enunciado: 'Sem resistência do ar e partindo do mesmo nível, o alcance horizontal de um projétil será maior quando:',
          opcoes: ['$v_0$ for máximo', '$\\theta$ subir para $90^\\circ$', '$\\theta$ cair para $0^\\circ$', '$g$ aumentar'],
          correta: 0,
          explicacao: 'De $A = \\frac{v_0^2}{g}\\sin(2\\theta)$, com $\\theta = 45^\\circ$ o termo angular já é máximo; portanto o alcance cresce com $v_0^2$ e diminui com $g$.'
        }
      ]
    },

    m7: {
      tituloDeck: 'Lei de Hooke & Máquina de Atwood — Situações-Problema',
      fonte: 'Roteiro Clássico • Módulo M7',
      aquecimento: [
        {
          id: 'm7-aq-1',
          tag: 'Aquecimento • Lei de Hooke',
          enunciado: 'No gráfico $F \\times \\Delta x$ de uma mola ideal, a <strong>inclinação da reta</strong> fornece:',
          opcoes: ['A massa da mola', 'A constante elástica $k$', 'A aceleração $g$', 'O comprimento natural $L_0$'],
          correta: 1,
          explicacao: 'Como $F = k\\Delta x$, o coeficiente angular da reta é diretamente $k$ (em $\\text{N/m}$).'
        },
        {
          id: 'm7-aq-2',
          tag: 'Aquecimento • Atwood',
          enunciado: 'Na Máquina de Atwood ideal com duas massas iguais ($m_1 = m_2$), a aceleração do sistema é:',
          opcoes: ['$g$', '$g/2$', '$0$', '$2g$'],
          correta: 2,
          explicacao: 'A força resultante é $(m_2 - m_1)g = 0$, então o sistema fica em repouso ou em MRU.'
        }
      ],
      aprofundamento: [
        {
          id: 'm7-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Limite Elástico',
          titulo: 'O que significa a mola não voltar a $L_0$?',
          enunciado: 'Após testar a maior massa do conjunto, um grupo retira todos os pesos e percebe que a mola ficou $0{,}8\\,\\text{cm}$ mais comprida do que no início.',
          pergunta: 'A Lei de Hooke ainda vale para aquele último ponto? Que medida corretiva o grupo deve tomar na análise?',
          dica: 'A mola entrou no regime plástico (deformação permanente). Deve-se identificar a faixa linear e excluir pontos pós-escoamento do ajuste de $k$.'
        },
        {
          id: 'm7-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Associação de Molas',
          titulo: 'Duas molas iguais na mesma carga',
          enunciado: 'Você possui duas molas idênticas de constante $k$ para sustentar um sensor pesado na bancada.',
          pergunta: 'Para deformar o <strong>mínimo possível</strong>, é melhor ligá-las em série ou em paralelo?',
          dica: 'Em paralelo: $k_{\\text{eq}} = 2k$ (divide a carga, deformação cai pela metade). Em série: $k_{\\text{eq}} = k/2$ (deforma o dobro).'
        }
      ]
    },

    m8: {
      tituloDeck: 'Plano Inclinado & Atrito — Fixação & Aplicações (Aula 7)',
      fonte: 'Cronograma Expandido • Aula 7',
      aquecimento: [
        {
          id: 'm8-aq-1',
          tag: 'Aquecimento • Aula 7',
          enunciado: 'Em um plano inclinado <strong>sem atrito</strong>, a aceleração de um corpo que desliza vale:',
          opcoes: ['$g$', '$g\\sin\\theta$', '$g\\cos\\theta$', '$0$'],
          correta: 1,
          explicacao: 'Apenas a componente $P_x = mg\\sin\\theta$ atua ao longo do plano; dividindo por $m$, $a = g\\sin\\theta$.'
        },
        {
          id: 'm8-aq-2',
          tag: 'Aquecimento • Aula 7',
          enunciado: 'A força normal sobre um bloco apoiado em um plano inclinado (sem outras forças perpendiculares ao plano) vale:',
          opcoes: ['$mg$', '$mg\\sin\\theta$', '$mg\\cos\\theta$', '$0$'],
          correta: 2,
          explicacao: 'Equilíbrio na direção perpendicular ao plano: $N = P_y = mg\\cos\\theta$.'
        },
        {
          id: 'm8-aq-3',
          tag: 'Aquecimento • Aula 7',
          enunciado: 'O movimento acelerado de um bloco descendo um plano inclinado (com atrito cinético constante) é exemplo de:',
          opcoes: ['MRU', 'MRUV', 'MCU', 'Repouso'],
          correta: 1,
          explicacao: 'Como $P_x - f_{at,c}$ é constante, a aceleração é constante — portanto MRUV.'
        }
      ],
      aprofundamento: [
        {
          id: 'm8-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Aula 7 (Teoria)',
          titulo: 'Aceleração em Rampa de $30^\\circ$',
          enunciado: 'Determine a aceleração teórica de um corpo descendo um plano inclinado de $\\theta = 30^\\circ$ sem atrito ($g = 10\\,\\text{m/s}^2$).',
          pergunta: 'Qual seria o valor de $a$? E se dobrássemos a massa do bloco?',
          dica: '$a = g\\sin 30^\\circ = 10 \\cdot 0{,}5 = 5\\,\\text{m/s}^2$. A massa se cancela na 2ª Lei de Newton!'
        },
        {
          id: 'm8-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Aula 7 (Prática)',
          titulo: 'Efeito do Atrito nos Resultados Experimentais',
          enunciado: 'Se o plano tiver atrito, como os resultados medidos de posição, tempo e aceleração diferem da previsão teórica sem atrito?',
          pergunta: 'Compare também a rampa seca com a superfície alternativa (lixa ou umedecida) e relacione com a <strong>segurança de encostas (ODS 9 e 15)</strong>.',
          dica: 'O atrito reduz $a$ para $g(\\sin\\theta - \\mu_c\\cos\\theta)$. A umidade reduz $\\mu_e = \\tan\\theta_{\\lim}$, favorecendo deslizamentos em ângulos menores.'
        }
      ]
    },

    m9: {
      tituloDeck: 'MCU & Transmissão por Polias — Situações-Problema',
      fonte: 'Roteiro Clássico • Módulo M9',
      aquecimento: [
        {
          id: 'm9-aq-1',
          tag: 'Aquecimento • Polias',
          enunciado: 'Duas polias de raios diferentes acopladas por uma correia sem escorregamento compartilham a mesma:',
          opcoes: ['Frequência $f$', 'Velocidade angular $\\omega$', 'Velocidade linear $v$ na borda', 'Aceleração centrípeta $a_c$'],
          correta: 2,
          explicacao: 'Todos os pontos da correia (e das bordas sem escorregamento) têm a mesma velocidade escalar $v$.'
        },
        {
          id: 'm9-aq-2',
          tag: 'Aquecimento • Conversão',
          enunciado: 'Uma rotação de $120\\,\\text{rpm}$ equivale a qual frequência em $\\text{Hz}$?',
          opcoes: ['$0{,}5\\,\\text{Hz}$', '$2\\,\\text{Hz}$', '$60\\,\\text{Hz}$', '$7200\\,\\text{Hz}$'],
          correta: 1,
          explicacao: 'Dividimos por $60$: $120 / 60 = 2\\,\\text{Hz}$ (2 voltas por segundo).'
        }
      ],
      aprofundamento: [
        {
          id: 'm9-sp-1',
          tipo: 'situacao',
          tag: 'Situação-Problema 1 • Escorregamento',
          titulo: 'Diagnostique a Correia Frouxa',
          enunciado: 'Na bancada, $D_A = 12\\,\\text{cm}$ e $D_B = 6\\,\\text{cm}$, prevendo $f_B / f_A = 2{,}0$. Porém, no ajuste linear de $f_B \\times f_A$, o grupo obteve inclinação $1{,}72$.',
          pergunta: 'O que provavelmente ocorreu fisicamente durante a coleta e como corrigir a montagem?',
          dica: 'Houve escorregamento da correia (menor tensão ou desgaste), desperdiçando rotação transmitida. Tensionar a correia ou usar polias dentadas/engrenagens resolve.'
        },
        {
          id: 'm9-sp-2',
          tipo: 'situacao',
          tag: 'Situação-Problema 2 • Engrenagens & Bicicleta',
          titulo: 'Subida Íngreme vs. Reta Plana',
          enunciado: 'A mesma relação $f_B/f_A = D_A/D_B$ vale para a coroa ($A$) e a catraca ($B$) de uma bicicleta.',
          pergunta: 'Para subir uma ladeira com menor esforço (maior torque na roda traseira), você deve acoplar a corrente a uma catraca <strong>maior</strong> ou <strong>menor</strong>?',
          dica: 'Catraca maior ($D_B$ maior) reduz a razão $D_A/D_B$, diminuindo a rotação da roda por pedalada e multiplicando o torque disponível.'
        }
      ]
    }
  };
})();
