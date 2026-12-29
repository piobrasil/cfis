/* =========================================================================
   CFIS — Banco Enxuto de Resgate de Pré-Requisitos (Check-in/Revisão)
   Foco: micro-questões cirúrgicas de cálculo, unidades, sinais e pegadinhas
   clássicas alinhadas a REVISAO_POR_MODULO (estrutura-fisica.js).
   Cobertura completa: M0–M9 (62 micro-questões).
   ========================================================================= */
(function () {
  'use strict';

  window.CDIN_RESGATE_QUESTOES = {
    m0: [
      {
        id: 'f1m0r1', nivel: 'basico', tema: 'Conversão de área',
        q: 'No SI, uma área de $1\\,\\text{m}^2$ equivale a quantos $\\text{cm}^2$?',
        alternativas: ['$10^2\\,\\text{cm}^2$', '$10^3\\,\\text{cm}^2$', '$10^4\\,\\text{cm}^2$', '$10^6\\,\\text{cm}^2$'],
        correta: 2, gab: '$10^4\\,\\text{cm}^2$',
        res: '$1\\,\\text{m} = 10^2\\,\\text{cm}$, logo $1\\,\\text{m}^2 = (10^2\\,\\text{cm})^2 = 10^4\\,\\text{cm}^2$.'
      },
      {
        id: 'f1m0r2', nivel: 'basico', tema: 'Conversão de volume',
        q: 'Um reservatório possui volume de $2\\,\\text{m}^3$. Em litros, isso equivale a:',
        alternativas: ['$20\\,\\text{L}$', '$200\\,\\text{L}$', '$2.000\\,\\text{L}$', '$20.000\\,\\text{L}$'],
        correta: 2, gab: '$2.000\\,\\text{L}$',
        res: '$1\\,\\text{m}^3 = 1.000\\,\\text{L}$, portanto $2\\,\\text{m}^3 = 2.000\\,\\text{L}$.'
      },
      {
        id: 'f1m0r3', nivel: 'basico', tema: 'Algarismos significativos',
        q: 'Quantos algarismos significativos tem a medida $0{,}00450\\,\\text{m}$?',
        alternativas: ['$2$', '$3$', '$5$', '$6$'],
        correta: 1, gab: '$3$',
        res: 'Zeros à esquerda não contam; o zero final após a vírgula conta: $4$, $5$ e $0$ ($3$ algarismos significativos).'
      },
      {
        id: 'f1m0r4', nivel: 'basico', tema: 'Exatidão vs. precisão',
        q: 'Várias medições dão $9{,}81,\\;9{,}82,\\;9{,}80$ para um valor real de $12{,}50$. Essas medidas são:',
        alternativas: ['Exatas e precisas', 'Precisas, mas não exatas', 'Exatas, mas não precisas', 'Nem exatas nem precisas'],
        correta: 1, gab: 'Precisas, mas não exatas',
        res: 'Estão muito próximas entre si (alta precisão/repetibilidade), porém longe do valor real (baixa exatidão).'
      },
      {
        id: 'f1m0r5', nivel: 'basico', tema: 'Notação científica',
        q: 'O número $0{,}00032$ em notação científica correta é:',
        alternativas: ['$32 \\times 10^{-5}$', '$3{,}2 \\times 10^{-4}$', '$0{,}32 \\times 10^{-3}$', '$3{,}2 \\times 10^{4}$'],
        correta: 1, gab: '$3{,}2 \\times 10^{-4}$',
        res: 'A mantissa fica entre $1$ e $10$: deslocamos a vírgula $4$ casas para a direita ($10^{-4}$).'
      },
      {
        id: 'f1m0r6', nivel: 'basico', tema: 'Prefixo micro',
        q: 'O prefixo métrico $\\mu$ (micro) representa qual potência de $10$?',
        alternativas: ['$10^{-3}$', '$10^{-6}$', '$10^{-9}$', '$10^{6}$'],
        correta: 1, gab: '$10^{-6}$',
        res: 'mili $= 10^{-3}$, micro $= 10^{-6}$, nano $= 10^{-9}$.'
      },
      {
        id: 'f1m0r7', nivel: 'basico', tema: 'Multiplicação de potências',
        q: 'Simplificando $(2 \\times 10^3) \\cdot (4 \\times 10^{-5})$, obtemos:',
        alternativas: ['$8 \\times 10^{-15}$', '$8 \\times 10^{-2}$', '$6 \\times 10^{-2}$', '$8 \\times 10^{2}$'],
        correta: 1, gab: '$8 \\times 10^{-2}$',
        res: 'Multiplicamos os números ($2\\cdot 4=8$) e somamos os expoentes ($3+(-5)=-2$).'
      },
      {
        id: 'f1m0r8', nivel: 'basico', tema: 'Ordem de grandeza',
        q: 'Qual é o valor de $5\\,\\text{km}$ em milímetros ($\\text{mm}$)?',
        alternativas: ['$5 \\times 10^3\\,\\text{mm}$', '$5 \\times 10^5\\,\\text{mm}$', '$5 \\times 10^6\\,\\text{mm}$', '$5 \\times 10^9\\,\\text{mm}$'],
        correta: 2, gab: '$5 \\times 10^6\\,\\text{mm}$',
        res: '$1\\,\\text{km} = 10^3\\,\\text{m}$ e $1\\,\\text{m} = 10^3\\,\\text{mm} \\implies 5\\,\\text{km} = 5 \\times 10^6\\,\\text{mm}$.'
      }
    ],
    m1: [
      {
        id: 'f1m1r1', nivel: 'basico', tema: 'Grandezas adimensionais',
        q: 'Numa equação física, o argumento de $\\sin(kx)$ e constantes puras como $\\pi$ têm dimensão:',
        alternativas: ['$L$', '$T^{-1}$', 'Adimensional ($M^0L^0T^0 = 1$)', '$L T^{-1}$'],
        correta: 2, gab: 'Adimensional ($1$)',
        res: 'Argumentos de funções trigonométricas/exponenciais e números puros são sempre adimensionais.'
      },
      {
        id: 'f1m1r2', nivel: 'basico', tema: 'Homogeneidade dimensional',
        q: 'Se uma fórmula física soma $A + B$, então obrigatoriamente:',
        alternativas: ['$[A] = [B]$', '$[A] = [B]^2$', '$[A]\\cdot[B] = 1$', '$A$ e $B$ são escalares'],
        correta: 0, gab: '$[A] = [B]$',
        res: 'Só é possível somar ou subtrair grandezas que tenham exatamente a mesma dimensão.'
      },
      {
        id: 'f1m1r3', nivel: 'basico', tema: 'Dimensão da aceleração',
        q: 'Na análise dimensional (base $M, L, T$), a aceleração possui dimensão:',
        alternativas: ['$L T^{-1}$', '$L T^{-2}$', '$M L T^{-2}$', '$L^2 T^{-2}$'],
        correta: 1, gab: '$L T^{-2}$',
        res: 'Unidade SI: $\\text{m/s}^2 \\implies [a] = L T^{-2}$.'
      },
      {
        id: 'f1m1r4', nivel: 'basico', tema: 'Dimensão da força',
        q: 'A partir de $F = ma$, a dimensão de força é:',
        alternativas: ['$M L T^{-1}$', '$M L T^{-2}$', '$M L^2 T^{-2}$', '$M L^2 T^{-3}$'],
        correta: 1, gab: '$M L T^{-2}$',
        res: '$[F] = [m][a] = M \\cdot L T^{-2} = M L T^{-2}$.'
      },
      {
        id: 'f1m1r5', nivel: 'intermediario', tema: 'Álgebra de expoentes',
        q: 'Se $L^x T^y = L^1 T^{-2}$, os expoentes $x$ e $y$ valem:',
        alternativas: ['$x=1,\\;y=2$', '$x=1,\\;y=-2$', '$x=-2,\\;y=1$', '$x=0,\\;y=-2$'],
        correta: 1, gab: '$x=1,\\;y=-2$',
        res: 'No método LEGO igualamos o expoente de cada base ($M, L, T$) separadamente.'
      },
      {
        id: 'f1m1r6', nivel: 'basico', tema: 'Dimensão da frequência',
        q: 'A frequência $f = 1/T$ (em hertz, $\\text{Hz}$) tem dimensão:',
        alternativas: ['$T$', '$T^{-1}$', '$L T^{-1}$', '$1$'],
        correta: 1, gab: '$T^{-1}$',
        res: '$[f] = 1/[T] = T^{-1}$ (inverso do tempo).'
      }
    ],
    m2: [
      {
        id: 'f1m2r1', nivel: 'basico', tema: 'Conversão km/h → m/s',
        q: 'Converta $90\\,\\text{km/h}$ para $\\text{m/s}$:',
        alternativas: ['$20\\,\\text{m/s}$', '$25\\,\\text{m/s}$', '$30\\,\\text{m/s}$', '$324\\,\\text{m/s}$'],
        correta: 1, gab: '$25\\,\\text{m/s}$',
        res: '$90 \\div 3{,}6 = 25\\,\\text{m/s}$.'
      },
      {
        id: 'f1m2r2', nivel: 'basico', tema: 'Conversão m/s → km/h',
        q: 'Uma velocidade de $10\\,\\text{m/s}$ equivale a:',
        alternativas: ['$2{,}78\\,\\text{km/h}$', '$30\\,\\text{km/h}$', '$36\\,\\text{km/h}$', '$60\\,\\text{km/h}$'],
        correta: 2, gab: '$36\\,\\text{km/h}$',
        res: '$10 \\times 3{,}6 = 36\\,\\text{km/h}$.'
      },
      {
        id: 'f1m2r3', nivel: 'basico', tema: 'Deslocamento vs. distância',
        q: 'Um objeto vai de $s_i = 0$ até $s = 12\\,\\text{m}$ e retorna até $s_f = 4\\,\\text{m}$. Qual é a distância percorrida e o deslocamento?',
        alternativas: ['$d=4\\,\\text{m}$; $\\Delta s=4\\,\\text{m}$', '$d=20\\,\\text{m}$; $\\Delta s=4\\,\\text{m}$', '$d=12\\,\\text{m}$; $\\Delta s=20\\,\\text{m}$', '$d=20\\,\\text{m}$; $\\Delta s=-4\\,\\text{m}$'],
        correta: 1, gab: '$d=20\\,\\text{m}$; $\\Delta s=4\\,\\text{m}$',
        res: '$\\Delta s = 4 - 0 = 4\\,\\text{m}$; $d = |12-0| + |4-12| = 12 + 8 = 20\\,\\text{m}$.'
      },
      {
        id: 'f1m2r4', nivel: 'intermediario', tema: 'Média harmônica',
        q: 'Em uma viagem dividida em duas <em>metades de mesma distância</em> a $v_1$ e $v_2$, a velocidade média é:',
        alternativas: ['$\\frac{v_1+v_2}{2}$', '$\\frac{2v_1v_2}{v_1+v_2}$', '$\\sqrt{v_1v_2}$', '$v_1+v_2$'],
        correta: 1, gab: '$\\frac{2v_1v_2}{v_1+v_2}$',
        res: 'Em distâncias iguais usa-se a média harmônica (sempre menor que a média aritmética se $v_1\\neq v_2$).'
      },
      {
        id: 'f1m2r5', nivel: 'basico', tema: 'Inclinação no gráfico $s\\text{–}t$',
        q: 'No MRU, a inclinação da reta no gráfico posição × tempo ($s\\text{–}t$) fornece:',
        alternativas: ['A aceleração $a$', 'A velocidade $v$', 'O deslocamento $\\Delta s$', 'O tempo total'],
        correta: 1, gab: 'A velocidade $v$',
        res: '$v = \\Delta s / \\Delta t$, que é o coeficiente angular da reta em $s\\text{–}t$.'
      },
      {
        id: 'f1m2r6', nivel: 'basico', tema: 'Encontro no MRU',
        q: 'Dois móveis partem um ao encontro do outro a $v_A = 10\\,\\text{m/s}$ e $v_B = 15\\,\\text{m/s}$. A velocidade relativa de aproximação é:',
        alternativas: ['$5\\,\\text{m/s}$', '$12{,}5\\,\\text{m/s}$', '$25\\,\\text{m/s}$', '$150\\,\\text{m/s}$'],
        correta: 2, gab: '$25\\,\\text{m/s}$',
        res: 'Em sentidos opostos, somamos os módulos: $v_{\\text{rel}} = 10 + 15 = 25\\,\\text{m/s}$.'
      }
    ],
    m3: [
      {
        id: 'f1m3r1', nivel: 'basico', tema: 'Acelerado vs. retardado',
        q: 'Quando a velocidade $v$ e a aceleração $a$ têm <em>sinais opostos</em>, o movimento é:',
        alternativas: ['Acelerado', 'Retardado (frenagem)', 'Uniforme', 'Circular'],
        correta: 1, gab: 'Retardado',
        res: 'Mesmo sinal $\\implies$ acelerado; sinais opostos $\\implies$ retardado (o módulo de $v$ diminui).'
      },
      {
        id: 'f1m3r2', nivel: 'basico', tema: 'Erro clássico em $s(t)$',
        q: 'Na função horária $s(t) = 5 + 3t + 4t^2$ (SI), qual é o valor da aceleração $a$?',
        alternativas: ['$4\\,\\text{m/s}^2$', '$8\\,\\text{m/s}^2$', '$3\\,\\text{m/s}^2$', '$2\\,\\text{m/s}^2$'],
        correta: 1, gab: '$8\\,\\text{m/s}^2$',
        res: 'Comparando com $s_0 + v_0t + \\frac{1}{2}at^2$: $\\frac{1}{2}a = 4 \\implies a = 8\\,\\text{m/s}^2$!'
      },
      {
        id: 'f1m3r3', nivel: 'basico', tema: 'Movimento acelerado negativo',
        q: 'Se em certo instante $v = -10\\,\\text{m/s}$ e $a = -3\\,\\text{m/s}^2$, o corpo está:',
        alternativas: ['Freando', 'Acelerando no sentido negativo', 'Parado', 'Com velocidade constante'],
        correta: 1, gab: 'Acelerando no sentido negativo',
        res: 'Como $v$ e $a$ têm o mesmo sinal ($-$), o módulo da velocidade aumenta (de $10$ para $13\\,\\text{m/s}$ em $1\\,\\text{s}$).'
      },
      {
        id: 'f1m3r4', nivel: 'basico', tema: 'Torricelli',
        q: 'A equação de Torricelli ($v^2 = v_0^2 + 2a\\Delta s$) é ideal quando o problema:',
        alternativas: ['Não informa nem pede o tempo $t$', 'Tem aceleração variável', 'É MRU ($a=0$)', 'Envolve atrito nulo apenas'],
        correta: 0, gab: 'Não envolve o tempo $t$',
        res: 'Torricelli elimina explicitamente a variável tempo $t$ para $a = \\text{cte}$.'
      },
      {
        id: 'f1m3r5', nivel: 'basico', tema: 'Área sob $v\\text{–}t$',
        q: 'No gráfico $v\\text{–}t$ de um MUV, a área sob a curva entre $t_1$ e $t_2$ representa:',
        alternativas: ['A aceleração $a$', 'O deslocamento $\\Delta s$', 'A velocidade média', 'A posição inicial $s_0$'],
        correta: 1, gab: 'O deslocamento $\\Delta s$',
        res: 'A área líquida sob $v(t)$ fornece exatamente o deslocamento $\\Delta s$.'
      },
      {
        id: 'f1m3r6', nivel: 'intermediario', tema: 'Velocidade média no MUV',
        q: 'Num MUV, um carro passa de $v_0 = 10\\,\\text{m/s}$ a $v = 30\\,\\text{m/s}$ em $4\\,\\text{s}$. Sua velocidade média é:',
        alternativas: ['$15\\,\\text{m/s}$', '$20\\,\\text{m/s}$', '$25\\,\\text{m/s}$', '$40\\,\\text{m/s}$'],
        correta: 1, gab: '$20\\,\\text{m/s}$',
        res: 'Somente com $a = \\text{cte}$ vale $v_m = \\frac{v_0+v}{2} = \\frac{10+30}{2} = 20\\,\\text{m/s}$.'
      }
    ],
    m4: [
      {
        id: 'f1m4r1', nivel: 'basico', tema: 'Secante vs. tangente',
        q: 'Geometricamente, a derivada $ds/dt$ em um ponto corresponde à inclinação da reta:',
        alternativas: ['Secante entre dois pontos distantes', 'Tangente naquele instante', 'Horizontal', 'Vertical'],
        correta: 1, gab: 'Tangente naquele instante',
        res: 'A secante dá velocidade média; no limite $\\Delta t \\to 0$ surge a tangente (velocidade instantânea).'
      },
      {
        id: 'f1m4r2', nivel: 'basico', tema: 'Regra da potência',
        q: 'A derivada de $s(t) = 3t^4 - 2t + 5$ em relação a $t$ é:',
        alternativas: ['$12t^3 - 2$', '$3t^3 - 2$', '$12t^4 - 2t$', '$12t^3 + 3$'],
        correta: 0, gab: '$12t^3 - 2$',
        res: 'Desce o expoente e subtrai $1$: $(3\\cdot 4)t^3 - 2 + 0 = 12t^3 - 2$.'
      },
      {
        id: 'f1m4r3', nivel: 'basico', tema: 'Inversão de sentido',
        q: 'Uma partícula inverte o sentido de movimento quando:',
        alternativas: ['$s(t) = 0$', '$a(t) = 0$', '$v(t) = 0$ com troca de sinal', '$v(t)$ é constante'],
        correta: 2, gab: '$v(t) = 0$ com troca de sinal',
        res: 'A parada momentânea com inversão ocorre onde a derivada $v(t)$ cruza o eixo zero.'
      },
      {
        id: 'f1m4r4', nivel: 'basico', tema: 'Segunda derivada',
        q: 'A aceleração instantânea $a(t)$ é obtida a partir de $s(t)$ como:',
        alternativas: ['$a(t) = ds/dt$', '$a(t) = d^2s/dt^2$', '$a(t) = \\int s\\,dt$', '$a(t) = s(t)/t^2$'],
        correta: 1, gab: '$d^2s/dt^2$',
        res: '$v = ds/dt$ e $a = dv/dt = d^2s/dt^2$.'
      },
      {
        id: 'f1m4r5', nivel: 'intermediario', tema: 'Derivada de constante',
        q: 'Se $s(t) = 12\\,\\text{m}$ (parada), quanto valem $v(t)$ e $a(t)$?',
        alternativas: ['$v=12,\\;a=0$', '$v=0,\\;a=0$', '$v=0,\\;a=12$', '$v=12t,\\;a=12$'],
        correta: 1, gab: '$v=0,\\;a=0$',
        res: 'A derivada de qualquer constante é zero.'
      },
      {
        id: 'f1m4r6', nivel: 'basico', tema: 'Significado de $\\int a\\,dt$',
        q: 'A integral $\\int_{t_1}^{t_2} a(t)\\,dt$ representa:',
        alternativas: ['O deslocamento $\\Delta s$', 'A variação de velocidade $\\Delta v$', 'A aceleração média', 'A força resultante'],
        correta: 1, gab: '$\\Delta v$',
        res: 'Integrando a aceleração no tempo recuperamos $\\Delta v = v(t_2) - v(t_1)$.'
      }
    ],
    m5: [
      {
        id: 'f1m5r1', nivel: 'basico', tema: 'Ápice do lançamento vertical',
        q: 'No ponto mais alto de um lançamento vertical (sem ar), valem:',
        alternativas: ['$v_y = 0$ e $a_y = 0$', '$v_y = 0$ e $a_y = -g$', '$v_y \\neq 0$ e $a_y = -g$', '$v_y = g$ e $a_y = 0$'],
        correta: 1, gab: '$v_y = 0$ e $a_y = -g$',
        res: 'A velocidade zera por um instante, mas a gravidade $g \\approx 9{,}81\\,\\text{m/s}^2$ continua atuando para baixo!'
      },
      {
        id: 'f1m5r2', nivel: 'basico', tema: 'Independência de massa',
        q: 'No vácuo, soltando simultaneamente uma bola de $1\\,\\text{kg}$ e outra de $10\\,\\text{kg}$ da mesma altura:',
        alternativas: ['A de $10\\,\\text{kg}$ chega $10\\times$ antes', 'Chegam juntas ao solo', 'A de $1\\,\\text{kg}$ chega antes', 'Depende do raio'],
        correta: 1, gab: 'Chegam juntas ao solo',
        res: 'Sem resistência do ar, todos os corpos caem com a mesma aceleração $g$, independentemente da massa.'
      },
      {
        id: 'f1m5r3', nivel: 'basico', tema: 'Altura e tempo de queda',
        q: 'Partindo do repouso em queda livre, a altura percorrida após o tempo $t$ é:',
        alternativas: ['$gt$', '$gt^2$', '$\\frac{1}{2}gt^2$', '$\\sqrt{2gt}$'],
        correta: 2, gab: '$\\frac{1}{2}gt^2$',
        res: 'Com $v_0 = 0$ e $a = g$: $h = \\frac{1}{2}gt^2$.'
      },
      {
        id: 'f1m5r4', nivel: 'basico', tema: 'Simetria temporal',
        q: 'Um objeto lançado para cima leva $2{,}5\\,\\text{s}$ para atingir a altura máxima. O tempo total de voo (até voltar ao nível inicial) é:',
        alternativas: ['$2{,}5\\,\\text{s}$', '$5{,}0\\,\\text{s}$', '$1{,}25\\,\\text{s}$', '$10{,}0\\,\\text{s}$'],
        correta: 1, gab: '$5{,}0\\,\\text{s}$',
        res: 'Sem ar, $t_{\\text{subida}} = t_{\\text{descida}} \\implies t_{\\text{total}} = 2 \\times 2{,}5 = 5{,}0\\,\\text{s}$.'
      },
      {
        id: 'f1m5r5', nivel: 'basico', tema: 'Velocidade de retorno',
        q: 'Lançado para cima com $v_0 = 20\\,\\text{m/s}$ (sem ar), ao retornar ao ponto de partida o módulo da velocidade é:',
        alternativas: ['$0\\,\\text{m/s}$', '$10\\,\\text{m/s}$', '$20\\,\\text{m/s}$', '$40\\,\\text{m/s}$'],
        correta: 2, gab: '$20\\,\\text{m/s}$',
        res: 'Por simetria, retorna com mesmo módulo ($20\\,\\text{m/s}$), porém sentido oposto ($-20\\,\\text{m/s}$).'
      },
      {
        id: 'f1m5r6', nivel: 'intermediario', tema: 'Escala $h \\propto t^2$',
        q: 'Para que a altura máxima de um lançamento vertical <em>quadruplique</em>, a velocidade inicial $v_0$ deve:',
        alternativas: ['Dobrar', 'Triplicar', 'Quadruplicar', 'Crescer $16\\times$'],
        correta: 0, gab: 'Dobrar',
        res: '$h_{\\max} = \\frac{v_0^2}{2g}$: dobrando $v_0$, $h_{\\max}$ fica $2^2 = 4$ vezes maior.'
      }
    ],
    m6: [
      {
        id: 'f1m6r1', nivel: 'basico', tema: 'Alcance máximo',
        q: 'Em terreno plano e sem resistência do ar, o ângulo de lançamento que maximiza o alcance horizontal é:',
        alternativas: ['$30^\\circ$', '$45^\\circ$', '$60^\\circ$', '$90^\\circ$'],
        correta: 1, gab: '$45^\\circ$',
        res: '$A = \\frac{v_0^2\\sin(2\\theta)}{g}$ é máximo quando $\\sin(2\\theta) = 1 \\implies \\theta = 45^\\circ$.'
      },
      {
        id: 'f1m6r2', nivel: 'basico', tema: 'Ângulos complementares',
        q: 'Com a mesma velocidade inicial $v_0$ (terreno plano), um lançamento a $30^\\circ$ tem o mesmo alcance que um lançamento a:',
        alternativas: ['$45^\\circ$', '$60^\\circ$', '$75^\\circ$', '$15^\\circ$'],
        correta: 1, gab: '$60^\\circ$',
        res: 'Ângulos complementares ($30^\\circ + 60^\\circ = 90^\\circ$) têm o mesmo $\\sin(2\\theta)$ e o mesmo alcance.'
      },
      {
        id: 'f1m6r3', nivel: 'basico', tema: 'Velocidade no ápice',
        q: 'No ponto mais alto de um lançamento oblíquo (sem ar), a velocidade resultante é:',
        alternativas: ['Zero', '$v_0\\cos\\theta$ (horizontal)', '$v_0\\sin\\theta$ (vertical)', '$v_0$'],
        correta: 1, gab: '$v_0\\cos\\theta$',
        res: 'A componente vertical zera ($v_y = 0$), mas a horizontal permanece constante ($v_x = v_0\\cos\\theta \\neq 0$).'
      },
      {
        id: 'f1m6r4', nivel: 'basico', tema: 'Decomposição inicial',
        q: 'Para um projétil lançado com $v_0$ formando ângulo $\\theta$ com a horizontal, as componentes iniciais são:',
        alternativas: ['$v_{0x}=v_0\\sin\\theta,\\;v_{0y}=v_0\\cos\\theta$', '$v_{0x}=v_0\\cos\\theta,\\;v_{0y}=v_0\\sin\\theta$', 'Ambas iguais a $v_0$', '$v_{0x}=v_0,\\;v_{0y}=0$'],
        correta: 1, gab: '$v_{0x}=v_0\\cos\\theta,\\;v_{0y}=v_0\\sin\\theta$',
        res: 'Cateto adjacente ($x$) usa $\\cos\\theta$; cateto oposto ($y$) usa $\\sin\\theta$.'
      },
      {
        id: 'f1m6r5', nivel: 'basico', tema: 'Independência dos eixos',
        q: 'No lançamento oblíquo ideal, os movimentos nos eixos $x$ e $y$ são, respectivamente:',
        alternativas: ['MUV e MRU', 'MRU e MUV', 'Ambos MRU', 'Ambos MUV'],
        correta: 1, gab: 'MRU e MUV',
        res: 'Horizontal: $a_x = 0$ (MRU). Vertical: $a_y = -g$ (MUV).'
      },
      {
        id: 'f1m6r6', nivel: 'intermediario', tema: 'Lançamento horizontal',
        q: 'Uma bola rola horizontalmente para fora de uma mesa enquanto outra cai verticalmente da mesma altura. Sem ar:',
        alternativas: ['A que cai reto chega antes', 'A lançada chega antes', 'Chegam ao chão juntas', 'Depende da velocidade horizontal'],
        correta: 2, gab: 'Chegam ao chão juntas',
        res: 'O tempo de queda depende apenas de $h$ e $g$ (ambas têm $v_{0y} = 0$).'
      }
    ],
    m7: [
      {
        id: 'f1m7r1', nivel: 'basico', tema: 'Balança no elevador',
        q: 'Uma balança de piso dentro de um elevador mede diretamente:',
        alternativas: ['A massa em kg', 'A força Normal $N$', 'O peso verdadeiro $mg$ sempre', 'A aceleração $a$'],
        correta: 1, gab: 'A força Normal $N$',
        res: 'A leitura aparente é a Normal: $N = m(g + a)$ acelerando para cima e $N = m(g - a)$ para baixo.'
      },
      {
        id: 'f1m7r2', nivel: 'basico', tema: 'Ação e reação',
        q: 'As forças de ação e reação (3ª Lei de Newton) <em>nunca</em> se anulam porque:',
        alternativas: ['Têm módulos diferentes', 'Têm o mesmo sentido', 'Atuam em corpos distintos', 'Só existem em repouso'],
        correta: 2, gab: 'Atuam em corpos distintos',
        res: 'Um par ação-reação tem mesmo módulo e direção, sentidos opostos, mas age sempre em dois corpos diferentes.'
      },
      {
        id: 'f1m7r3', nivel: 'basico', tema: 'Peso e Normal',
        q: 'Um livro em repouso sobre uma mesa sofre Peso $\\vec{P}$ e Normal $\\vec{N}$. Essas duas forças:',
        alternativas: ['Formam um par ação-reação', 'Não formam par ação-reação (agem no mesmo corpo)', 'Têm sentidos iguais', 'São sempre diferentes em módulo'],
        correta: 1, gab: 'Não formam par ação-reação',
        res: 'Ambas atuam no livro e se equilibram ($F_R=0$). A reação ao peso está no centro da Terra!'
      },
      {
        id: 'f1m7r4', nivel: 'basico', tema: 'Inércia',
        q: 'Se a força resultante sobre um corpo em movimento se tornar subitamente nula, ele:',
        alternativas: ['Para imediatamente', 'Mantém velocidade vetorial constante (MRU)', 'Continua acelerando', 'Volta à origem'],
        correta: 1, gab: 'Mantém MRU',
        res: 'Pela 1ª Lei de Newton, $F_R = 0 \\implies a = 0 \\implies \\vec{v} = \\text{cte}$.'
      },
      {
        id: 'f1m7r5', nivel: 'basico', tema: '2ª Lei de Newton',
        q: 'Uma massa de $4\\,\\text{kg}$ sob força resultante de $20\\,\\text{N}$ adquire aceleração de:',
        alternativas: ['$0{,}2\\,\\text{m/s}^2$', '$5\\,\\text{m/s}^2$', '$16\\,\\text{m/s}^2$', '$80\\,\\text{m/s}^2$'],
        correta: 1, gab: '$5\\,\\text{m/s}^2$',
        res: '$a = F_R / m = 20 / 4 = 5\\,\\text{m/s}^2$.'
      },
      {
        id: 'f1m7r6', nivel: 'basico', tema: 'Queda livre no elevador',
        q: 'Se o cabo de um elevador se romper (queda livre, $a = g$ para baixo), a leitura da balança será:',
        alternativas: ['$mg$', '$2mg$', '$0$', '$mg/2$'],
        correta: 2, gab: '$0$',
        res: '$N = m(g - g) = 0$ (sensação de imponderabilidade).'
      }
    ],
    m8: [
      {
        id: 'f1m8r1', nivel: 'basico', tema: 'Atrito estático em repouso',
        q: 'Um bloco está <em>parado</em> com $f_{e,\\max} = 50\\,\\text{N}$. Se você empurra horizontalmente com $F = 20\\,\\text{N}$, o atrito vale:',
        alternativas: ['$50\\,\\text{N}$', '$20\\,\\text{N}$', '$30\\,\\text{N}$', '$0\\,\\text{N}$'],
        correta: 1, gab: '$20\\,\\text{N}$',
        res: 'Enquanto parado, o atrito estático apenas equilibra a força aplicada: $f_e = F = 20\\,\\text{N} \\le \\mu_e N$!'
      },
      {
        id: 'f1m8r2', nivel: 'basico', tema: 'Normal no plano inclinado',
        q: 'Num plano inclinado de ângulo $\\theta$ com a horizontal (sem outras forças normais), a força Normal vale:',
        alternativas: ['$mg$', '$mg\\sin\\theta$', '$mg\\cos\\theta$', '$mg\\tan\\theta$'],
        correta: 2, gab: '$mg\\cos\\theta$',
        res: 'No eixo perpendicular à rampa, $N = P_y = mg\\cos\\theta$ (não $mg$!).'
      },
      {
        id: 'f1m8r3', nivel: 'basico', tema: 'Estático vs. cinético',
        q: 'Em geral, comparando os coeficientes de atrito entre duas superfícies secas:',
        alternativas: ['$\\mu_e > \\mu_c$', '$\\mu_e < \\mu_c$', '$\\mu_e = 0$', '$\\mu_c$ sempre é $1$'],
        correta: 0, gab: '$\\mu_e > \\mu_c$',
        res: 'Costuma exigir mais força para iniciar o deslizamento do que para mantê-lo.'
      },
      {
        id: 'f1m8r4', nivel: 'basico', tema: 'Ângulo limite de repouso',
        q: 'Um bloco está na iminência de escorregar numa rampa de inclinação $\\theta$. O coeficiente $\\mu_e$ vale:',
        alternativas: ['$\\sin\\theta$', '$\\cos\\theta$', '$\\tan\\theta$', '$1/\\tan\\theta$'],
        correta: 2, gab: '$\\tan\\theta$',
        res: '$mg\\sin\\theta = \\mu_e mg\\cos\\theta \\implies \\mu_e = \\tan\\theta$.'
      },
      {
        id: 'f1m8r5', nivel: 'basico', tema: 'Sentido do atrito',
        q: 'A força de atrito sempre se opõe:',
        alternativas: ['Ao peso', 'À velocidade do centro de massa sempre', 'Ao deslizamento (ou tendência) entre as superfícies', 'À força normal'],
        correta: 2, gab: 'Ao deslizamento relativo entre superfícies',
        res: 'É por isso que o atrito estático nos pneus pode acelerar um carro para frente!'
      },
      {
        id: 'f1m8r6', nivel: 'intermediario', tema: 'Unidade de $\\mu$',
        q: 'O coeficiente de atrito $\\mu$ (estático ou cinético) possui unidade:',
        alternativas: ['Newtons ($\\text{N}$)', '$\\text{N/m}$', 'Adimensional (sem unidade)', '$\\text{kg}$'],
        correta: 2, gab: 'Adimensional',
        res: 'Como $\\mu = f / N$, a razão entre duas forças cancela as unidades.'
      }
    ],
    m9: [
      {
        id: 'f1m9r1', nivel: 'basico', tema: 'Sentido em transmissões',
        q: 'Duas engrenagens externas engrenadas diretamente (ou correia cruzada) giram:',
        alternativas: ['No mesmo sentido', 'Em sentidos opostos', 'Com mesma $a_c$', 'Com mesma $\\omega$ sempre'],
        correta: 1, gab: 'Em sentidos opostos',
        res: 'Correia aberta mantém o sentido; correia cruzada e engrenagens externas invertem o giro.'
      },
      {
        id: 'f1m9r2', nivel: 'basico', tema: 'Curva plana sem derrapar',
        q: 'A velocidade máxima de um carro numa curva plana horizontal de raio $R$ e atrito $\\mu_e$ é:',
        alternativas: ['$\\mu_e g R$', '$\\sqrt{\\mu_e g R}$', '$\\sqrt{g R / \\mu_e}$', '$\\frac{\\mu_e g}{R}$'],
        correta: 1, gab: '$\\sqrt{\\mu_e g R}$',
        res: 'O atrito fornece a força centrípeta: $\\mu_e mg = mv^2/R \\implies v_{\\max} = \\sqrt{\\mu_e g R}$.'
      },
      {
        id: 'f1m9r3', nivel: 'basico', tema: 'Conversão rpm → rad/s',
        q: 'Uma rotação de $120\\,\\text{rpm}$ corresponde a quantos $\\text{rad/s}$?',
        alternativas: ['$2\\pi\\,\\text{rad/s}$', '$4\\pi\\,\\text{rad/s}$', '$2\\,\\text{rad/s}$', '$60\\pi\\,\\text{rad/s}$'],
        correta: 1, gab: '$4\\pi\\,\\text{rad/s}$',
        res: '$\\omega = \\frac{2\\pi N}{60} = \\frac{2\\pi\\cdot 120}{60} = 4\\pi\\,\\text{rad/s}$.'
      },
      {
        id: 'f1m9r4', nivel: 'basico', tema: 'Aceleração centrípeta',
        q: 'Se a velocidade $v$ de um carro numa curva dobrar (mesmo raio $R$), a força centrípeta necessária:',
        alternativas: ['Dobra', 'Triplica', 'Quadruplica', 'Cai pela metade'],
        correta: 2, gab: 'Quadruplica',
        res: '$F_c = mv^2/R$: dobrando $v$, $(2v)^2 = 4v^2$.'
      },
      {
        id: 'f1m9r5', nivel: 'basico', tema: 'Período e frequência',
        q: 'Se um disco realiza $5$ voltas por segundo ($f = 5\\,\\text{Hz}$), seu período $T$ vale:',
        alternativas: ['$5\\,\\text{s}$', '$0{,}2\\,\\text{s}$', '$0{,}5\\,\\text{s}$', '$10\\pi\\,\\text{s}$'],
        correta: 1, gab: '$0{,}2\\,\\text{s}$',
        res: '$T = 1/f = 1/5 = 0{,}2\\,\\text{s}$.'
      },
      {
        id: 'f1m9r6', nivel: 'basico', tema: 'Polias no mesmo eixo',
        q: 'Duas polias solidárias no mesmo eixo giram com:',
        alternativas: ['Mesma velocidade linear $v$', 'Mesma velocidade angular $\\omega$', 'Mesmo raio $R$', 'Sentidos opostos'],
        correta: 1, gab: 'Mesma velocidade angular $\\omega$',
        res: 'No mesmo eixo, $\\omega_1 = \\omega_2$ (e $v = \\omega R$ é maior na polia externa).'
      }
    ]
  };
})();
