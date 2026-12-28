/* =========================================================================
   CFIS — Saiba Mais Detalhado dos Laboratórios • Módulo M1 (Análise Dimensional)
   Bancadas: lego, eq, pendulo
   ========================================================================= */
window.CFIS_LAB_SAIBAMAIS = window.CFIS_LAB_SAIBAMAIS || {};

window.CFIS_LAB_SAIBAMAIS['M1:lego'] = {
  resumo: 'O <strong>Montador LEGO Dimensional</strong> mostra que toda grandeza física da Mecânica é uma combinação de potências de apenas três tijolos fundamentais: Massa $[M]$, Comprimento $[L]$ e Tempo $[T]$. Alterar os expoentes $a, b, c$ modifica instantaneamente a unidade derivada no SI.',
  svg: '<svg viewBox="0 0 640 150" xmlns="http://www.w3.org/2000/svg" aria-label="Composição dimensional da Força e Energia">' +
    '<rect x="6" y="6" width="628" height="138" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Construindo grandezas derivadas a partir da base [M], [L], [T]</text>' +
    '<rect x="34" y="54" width="96" height="44" rx="8" fill="#E0F2FE" stroke="#00526B" stroke-width="2"/><text x="82" y="81" text-anchor="middle" font-size="15" font-weight="900" fill="#00526B">[M]¹ (kg)</text>' +
    '<text x="148" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#334155">×</text>' +
    '<rect x="166" y="54" width="96" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/><text x="214" y="81" text-anchor="middle" font-size="15" font-weight="900" fill="#B45309">[L]¹ (m)</text>' +
    '<text x="280" y="82" text-anchor="middle" font-size="18" font-weight="900" fill="#334155">×</text>' +
    '<rect x="298" y="54" width="110" height="44" rx="8" fill="#FEE2E2" stroke="#B91C1C" stroke-width="2"/><text x="353" y="81" text-anchor="middle" font-size="15" font-weight="900" fill="#B91C1C">[T]⁻² (s⁻²)</text>' +
    '<line x1="422" y1="76" x2="462" y2="76" stroke="#15803D" stroke-width="3"/><polygon points="470,76 459,70 459,82" fill="#15803D"/>' +
    '<rect x="478" y="48" width="130" height="56" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>' +
    '<text x="543" y="72" text-anchor="middle" font-size="14" font-weight="900" fill="#15803D">FORÇA (N)</text>' +
    '<text x="543" y="92" text-anchor="middle" font-size="11" font-family="monospace" fill="#166534">kg·m/s²</text>' +
    '<text x="320" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Multiplicar por mais um [L] leva à Energia [M L² T⁻²] (J); dividir por [T] leva à Potência [M L² T⁻³] (W).</text>' +
    '</svg>',
  svgLegenda: 'A unidade derivada no SI é sempre espelho exato da fórmula dimensional.',
  teoria: [
    {
      titulo: 'Álgebra dos Expoentes Dimensionais',
      eq: '$$[G] = M^a\\,L^b\\,T^c \\qquad [X \\cdot Y] = [X]\\,[Y] \\qquad [X^k] = [X]^k$$',
      html: 'Ao multiplicar duas grandezas, <strong>somam-se</strong> os expoentes; ao dividir, <strong>subtraem-se</strong>. Constantes numéricas puras ($2$, $\\pi$, $\\tfrac{1}{2}$) e funções transcendentais ($\\sin$, $\\cos$, $\\ln$, $e^x$) são <strong>adimensionais</strong> ($M^0 L^0 T^0 = 1$).'
    },
    {
      titulo: 'Tabela de Ouro da Mecânica',
      eq: '$$[F]=MLT^{-2} \\quad [E]=ML^2T^{-2} \\quad [P]=ML^2T^{-3} \\quad [p]=ML^{-1}T^{-2}$$',
      html: 'Note que <strong>pressão</strong> ($p = F/A$) divide a força por $L^2$, trocando $L^1 \\to L^{-1}$, enquanto <strong>densidade</strong> ($\\rho = m/V$) tem $M^1 L^{-3} T^0$.'
    }
  ],
  parametros: [
    { nome: 'Expoentes $a, b, c$', faixa: '$-2$ a $+2$ (ou clique nos blocos)', efeito: 'Altera as potências de $[M]$, $[L]$ e $[T]$ e reconhece automaticamente a grandeza física.' },
    { nome: 'Presets rápidos', faixa: 'Força, Energia, Potência, Pressão, Densidade, Veloc.', efeito: 'Carrega a combinação canônica e exibe a unidade equivalente no SI.' }
  ],
  minucias: [
    { titulo: 'Clique direto nos blocos', desc: 'A metade superior de cada bloco no canvas incrementa o expoente em $+1$ e a metade inferior reduz em $-1$.' },
    { titulo: 'Expoente zero não desaparece da álgebra', desc: 'Um bloco com expoente $0$ contribui com fator $1$, indicando independência física daquela dimensão.' }
  ],
  experimentos: [
    { titulo: 'Escada Força → Energia → Potência', desc: 'Comece em Força ($1, 1, -2$), aumente $L$ para $+2$ (Energia/Trabalho) e depois reduza $T$ para $-3$ (Potência).' },
    { titulo: 'Pressão vs. Densidade', desc: 'Compare $(1, -1, -2)$ (Pressão) com $(1, -3, 0)$ (Densidade) e note por que $p = \\rho g h$ é dimensionalmente válido.' }
  ],
  errosComuns: [
    'Trocar o sinal do expoente de $[T]$ (escrever $T^2$ em vez de $T^{-2}$ para aceleração ou força).',
    'Confundir unidade com grandeza (ex.: escrever $\\text{N}$ quando se pede a dimensão $MLT^{-2}$).'
  ],
  conexao: 'É a base do <strong>Teorema $\\Pi$ de Buckingham</strong>, usado em túneis de vento e protótipos navais para escalar experimentos reais.'
};

window.CFIS_LAB_SAIBAMAIS['M1:eq'] = {
  resumo: 'O <strong>Verificador de Equações</strong> testa o <strong>Princípio da Homogeneidade Dimensional</strong>: só é possível somar, subtrair ou igualar termos que possuam exatamente as mesmas dimensões em $M$, $L$ e $T$.',
  svg: '<svg viewBox="0 0 640 138" xmlns="http://www.w3.org/2000/svg" aria-label="Balança de homogeneidade dimensional">' +
    '<rect x="6" y="6" width="628" height="126" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<text x="24" y="29" font-size="12.5" font-weight="800" fill="#00526B">Balança Dimensional: todos os termos devem ter o mesmo "peso" [Mᵃ Lᵇ Tᶜ]</text>' +
    '<rect x="48" y="48" width="140" height="44" rx="8" fill="#E0F2FE" stroke="#00526B" stroke-width="2"/><text x="118" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">s → [L]</text>' +
    '<text x="212" y="76" text-anchor="middle" font-size="18" font-weight="900" fill="#15803D">=</text>' +
    '<rect x="236" y="48" width="140" height="44" rx="8" fill="#E0F2FE" stroke="#00526B" stroke-width="2"/><text x="306" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#00526B">v₀t → [LT⁻¹][T]=[L]</text>' +
    '<text x="400" y="76" text-anchor="middle" font-size="18" font-weight="900" fill="#15803D">+</text>' +
    '<rect x="424" y="48" width="168" height="44" rx="8" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><text x="508" y="75" text-anchor="middle" font-size="13" font-weight="800" fill="#15803D">½at² → [LT⁻²][T²]=[L]</text>' +
    '<text x="320" y="114" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">Se UM único termo divergir (ex.: v₀t² = [LT]), a equação inteira é fisicamente impossível!</text>' +
    '</svg>',
  svgLegenda: 'A análise dimensional detecta erros algébricos em segundos — antes mesmo de substituir números.',
  teoria: [
    {
      titulo: 'Homogeneidade Dimensional',
      eq: '$$A = B + C \\implies [A] = [B] = [C]$$',
      html: 'A igualdade exige dimensões idênticas em ambos os membros. Mas atenção: <strong>homogeneidade é condição necessária, não suficiente!</strong> A equação $s = v_0 t + a t^2$ é dimensionalmente válida, porém erra a constante numérica $\\tfrac{1}{2}$.'
    },
    {
      titulo: 'Argumentos de Funções Transcendentais',
      eq: '$$\\sin(\\omega t),\\; e^{-t/\\tau},\\; \\ln(x/x_0) \\implies [\\omega t] = [t/\\tau] = [x/x_0] = 1$$',
      html: 'Todo argumento dentro de seno, cosseno, exponencial ou logaritmo deve ser adimensional. Daí decorre imediatamente $[\\omega] = T^{-1}$ e $[\\tau] = T$.'
    }
  ],
  parametros: [
    { nome: 'Seleção de Equação', faixa: 'Equações certas e "pegadinhas"', efeito: 'Decompõe cada termo lado a lado em $[M]$, $[L]$ e $[T]$ destacando convergência ou erro.' },
    { nome: 'Modo Teste', faixa: 'Julgar Válida / Inválida', efeito: 'Exige justificar qual termo viola a homogeneidade.' }
  ],
  minucias: [
    { titulo: 'Fator numérico invisível', desc: 'A bancada mostra explicitamente que coeficientes como $\\tfrac{1}{2}$ ou $2\\pi$ não afetam a dimensão de um termo.' },
    { titulo: 'Auditoria de fórmulas', desc: 'Use sempre essa checagem mental ao isolar variáveis em provas (Torricelli, período, energia, centrípeta).' }
  ],
  experimentos: [
    { titulo: 'Caça à equação falsa', desc: 'Compare duas equações muito parecidas e identifique qual expoente de $t$ ou $v$ quebra o equilíbrio entre os termos.' }
  ],
  errosComuns: [
    'Concluir que uma equação está 100% correta só porque passou no teste dimensional (ela pode estar errada por um fator numérico!).',
    'Atribuir dimensão a $\\pi$ ou ao ângulo em radianos.'
  ],
  conexao: 'Diretamente útil para revisar todas as equações de Cinemática (M2–M6), Dinâmica (M7–M8) e MCU (M9).'
};

window.CFIS_LAB_SAIBAMAIS['M1:pendulo'] = {
  resumo: 'Usando apenas análise dimensional, conseguimos prever <strong>sem resolver uma única equação diferencial</strong> como o período $T$ de um pêndulo simples depende do comprimento $L$, da gravidade $g$ — e descobrir que ele <em>independe</em> da massa $m$!',
  svg: '<svg viewBox="0 0 640 165" xmlns="http://www.w3.org/2000/svg" aria-label="Pêndulo simples e dependência sqrt(L/g)">' +
    '<rect x="6" y="6" width="628" height="153" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>' +
    '<line x1="80" y1="26" x2="240" y2="26" stroke="#1E293B" stroke-width="4"/>' +
    '<line x1="160" y1="26" x2="160" y2="128" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,3"/>' +
    '<line x1="160" y1="26" x2="205" y2="118" stroke="#00526B" stroke-width="2.6"/>' +
    '<circle cx="205" cy="118" r="14" fill="#D97706" stroke="#B45309" stroke-width="2"/><text x="205" y="122" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">m</text>' +
    '<text x="195" y="72" font-size="11.5" font-weight="800" fill="#00526B">L</text>' +
    '<text x="169" y="54" font-size="10.5" font-weight="800" fill="#475569">θ</text>' +
    '<rect x="290" y="34" width="320" height="106" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>' +
    '<text x="310" y="58" font-size="12" font-weight="800" fill="#00526B">Sistema dimensional: T = C · mᵃ Lᵇ gᶜ</text>' +
    '<text x="310" y="80" font-size="11" font-family="monospace" fill="#334155">[M]: a = 0        (massa se cancela!)</text>' +
    '<text x="310" y="100" font-size="11" font-family="monospace" fill="#334155">[T]: −2c = 1   ⇒  c = −½</text>' +
    '<text x="310" y="120" font-size="11" font-family="monospace" fill="#15803D" font-weight="700">[L]: b + c = 0 ⇒  b = +½  ⇒ T ∝ √(L/g)</text>' +
    '</svg>',
  svgLegenda: 'O expoente da massa é necessariamente zero porque [M] só aparece em m!',
  teoria: [
    {
      titulo: 'Dedução Dimensional Completa',
      eq: '$$T = C\\,m^a L^b g^c \\implies [T] = M^a L^{b+c} T^{-2c} \\implies T = 2\\pi\\sqrt{\\frac{L}{g}}$$',
      html: 'Igualando os expoentes de $M$, $L$ e $T$ dos dois lados: $a = 0$, $c = -\\tfrac{1}{2}$ e $b = +\\tfrac{1}{2}$. A constante adimensional $C = 2\\pi$ é determinada pelo experimento (ou resolvendo a EDO para pequenos ângulos $\\theta \\lesssim 15^\\circ$).'
    },
    {
      titulo: 'Escala Não Linear (Raiz Quadrada)',
      eq: '$$L \\to 4L \\implies T \\to 2T \\qquad g_{\\text{Lua}} \\approx \\frac{g_{\\text{Terra}}}{6} \\implies T_{\\text{Lua}} \\approx 2{,}45\\,T_{\\text{Terra}}$$',
      html: 'Para dobrar o período de um relógio de pêndulo, você precisa <strong>quadruplicar</strong> o comprimento da haste!'
    }
  ],
  parametros: [
    { nome: 'Comprimento $L$', faixa: '$0{,}5$ a $4{,}0\\,\\text{m}$', efeito: 'Altera o período proporcionalmente a $\\sqrt{L}$ (e a animação oscila em tempo real).' },
    { nome: 'Gravidade / Astro', faixa: 'Terra, Lua, Marte, Júpiter', efeito: 'Mostra imediatamente o pêndulo ficando mais lento na Lua e mais rápido em Júpiter.' },
    { nome: 'Massa $m$', faixa: 'Variação livre', efeito: 'Comprova visualmente que o período $T$ permanece idêntico!' }
  ],
  minucias: [
    { titulo: 'Aproximação de pequenos ângulos', desc: 'A fórmula $T = 2\\pi\\sqrt{L/g}$ usa $\\sin\\theta \\approx \\theta$. Em ângulos grandes ($> 30^\\circ$), o período real é ligeiramente maior.' },
    { titulo: 'Constante $2\\pi$', desc: 'A análise dimensional determina perfeitamente a forma $\\sqrt{L/g}$, mas não consegue encontrar o fator adimensional $2\\pi$.' }
  ],
  experimentos: [
    { titulo: 'Lei dos 4×', desc: 'Compare o período em $L = 1{,}0\\,\\text{m}$ ($T \\approx 2{,}0\\,\\text{s}$) e em $L = 4{,}0\\,\\text{m}$ ($T \\approx 4{,}0\\,\\text{s}$).' },
    { titulo: 'Invariância da massa', desc: 'Dobre a massa mantendo $L$ e $g$ fixos e confirme que o cronômetro do período não muda.' }
  ],
  errosComuns: [
    'Achar que um pêndulo mais pesado oscila mais rápido.',
    'Achar que dobrar $L$ dobra o período $T$ (na verdade multiplica por $\\sqrt{2} \\approx 1{,}41$).'
  ],
  conexao: 'É o mesmo raciocínio de pêndulo simples usado no roteiro prático do módulo e em medições experimentais da gravidade local $g$.'
};
