/* =========================================================================
   CFIS — M7 Laboratórios, Animações Conceituais, Exemplos/Desafios & Guias
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';
  const wm = (ctx, w, h) => window.CFIS && window.CFIS.desenharMarcaDagua(ctx, w, h);
  const el = id => document.getElementById(id);
  const fmt = (v, d = 2) => Number(v).toFixed(d).replace('.', ',');
  const mth = root => window.CFIS && window.CFIS.renderizarMath && window.CFIS.renderizarMath(root);

  function grid(ctx, w, h, s = 32) {
    ctx.save(); ctx.strokeStyle = 'rgba(0,82,107,0.06)'; ctx.lineWidth = 1;
    for (let x = s; x < w; x += s) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke(); }
    for (let y = s; y < h; y += s) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke(); }
    ctx.restore();
  }
  function arrow(ctx, x1, y1, x2, y2, col, lw = 3) {
    const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
    if (L < 3) return;
    const ux = dx / L, uy = dy / L, hs = 9;
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hs - uy * 5, y2 - uy * hs + ux * 5); ctx.lineTo(x2 - ux * hs + uy * 5, y2 - uy * hs - ux * 5); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function setFb(fb, cls, html) {
    fb.style.display = 'block'; fb.className = 'lab-feedback ' + cls; fb.innerHTML = html; mth(fb);
  }
  function wireLabTabs() {
    const btns = document.querySelectorAll('.lab-sel-btn[data-lab]');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const alvo = btn.dataset.lab;
      document.querySelectorAll('[data-lab-pane]').forEach(p => { p.style.display = p.dataset.labPane === alvo ? 'block' : 'none'; });
    }));
  }

  function initConceitoM7() {
    let p1 = 0;
    const l1Data = [
      { txt: '1ª Lei (1/3)', ltx: '1ª Lei: $\\vec{F}_R = \\vec{0} \\implies$ mantém repouso ou MRU' },
      { txt: '2ª Lei (2/3)', ltx: '2ª Lei: $\\vec{F}_R = m\\vec{a}$ (aceleração proporcional à força resultante)' },
      { txt: '3ª Lei (3/3)', ltx: '3ª Lei: $\\vec{F}_{AB} = -\\vec{F}_{BA}$ (mesma força, acelerações diferentes!)' }
    ];
    function upd1() {
      ['m7-l1', 'm7-l2', 'm7-l3'].forEach((id, i) => el(id).setAttribute('opacity', i === p1 ? '1' : '0'));
      el('ind-m7-leis').textContent = l1Data[p1].txt;
      const b = el('ltx-m7-leis'); b.innerHTML = l1Data[p1].ltx; mth(b);
    }
    const f1 = document.querySelector('[data-anim="m7-leis"]');
    if (f1) { f1.addEventListener('click', () => { p1 = (p1 + 1) % 3; upd1(); }); upd1(); }

    let p2 = 0;
    const elData = [
      { ny: 62, tit: 'Repouso / MRU', f1: 'N = P = 800 N', f2: 'm = 80 kg, a = 0', txt: 'MRU (1/3)', ltx: 'MRU: $a = 0 \\implies N = P = 800\\,\\text{N}$' },
      { ny: 44, tit: 'Subindo acelerado', f1: 'N = 960 N (mais pesado!)', f2: 'a = +2 m/s² p/ cima', txt: 'Sobe (2/3)', ltx: 'Subindo acel.: $N = 80(10 + 2) = 960\\,\\text{N}$' },
      { ny: 78, tit: 'Descendo acelerado', f1: 'N = 640 N (mais leve!)', f2: 'a = 2 m/s² p/ baixo', txt: 'Desce (3/3)', ltx: 'Descendo acel.: $N = 80(10 - 2) = 640\\,\\text{N}$' }
    ];
    function upd2() {
      const s = elData[p2];
      el('m7-el-n').setAttribute('y2', s.ny);
      el('m7-el-nhd').setAttribute('points', `128,${s.ny - 7} 123,${s.ny + 3} 133,${s.ny + 3}`);
      el('m7-el-tit').textContent = s.tit; el('m7-el-f1').textContent = s.f1; el('m7-el-f2').textContent = s.f2;
      el('ind-m7-dcl').textContent = s.txt;
      const b = el('ltx-m7-dcl'); b.innerHTML = s.ltx; mth(b);
    }
    const f2 = document.querySelector('[data-anim="m7-dcl"]');
    if (f2) { f2.addEventListener('click', () => { p2 = (p2 + 1) % 3; upd2(); }); upd2(); }

    let p3 = 0;
    function upd3() {
      if (p3 === 0) {
        el('m7-bl-f').setAttribute('x1', 254); el('m7-bl-f').setAttribute('x2', 314);
        el('m7-bl-fhd').setAttribute('points', '322,101 312,96 312,106');
        el('m7-bl-flbl').setAttribute('x', 288); el('m7-bl-flbl').textContent = 'F = 60 N';
        el('m7-bl-t').textContent = 'T = 20 N';
        el('m7-bl-sub').textContent = 'F puxa B → o fio arrasta apenas A (10 kg)';
        el('ind-m7-blocos').textContent = 'Puxa B (1/2)';
        const b = el('ltx-m7-blocos'); b.innerHTML = 'Puxando B: $T = m_A a = 10 \\cdot 2 = 20\\,\\text{N}$'; mth(b);
      } else {
        el('m7-bl-f').setAttribute('x1', 64); el('m7-bl-f').setAttribute('x2', 20);
        el('m7-bl-fhd').setAttribute('points', '12,101 22,96 22,106');
        el('m7-bl-flbl').setAttribute('x', 38); el('m7-bl-flbl').textContent = 'F = 60 N';
        el('m7-bl-t').textContent = 'T = 40 N';
        el('m7-bl-sub').textContent = 'F puxa A → o fio arrasta B (20 kg): T dobra!';
        el('ind-m7-blocos').textContent = 'Puxa A (2/2)';
        const b = el('ltx-m7-blocos'); b.innerHTML = 'Puxando A: $T = m_B a = 20 \\cdot 2 = 40\\,\\text{N}$'; mth(b);
      }
    }
    const f3 = document.querySelector('[data-anim="m7-blocos"]');
    if (f3) { f3.addEventListener('click', () => { p3 = 1 - p3; upd3(); }); upd3(); }

    let p4 = 0;
    const hkData = [
      { m: '1 kg', F: 10, x: 0.10, bot: 92, px: 232, py: 98, txt: '1 kg (1/3)' },
      { m: '2 kg', F: 20, x: 0.20, bot: 112, px: 268, py: 70, txt: '2 kg (2/3)' },
      { m: '3 kg', F: 30, x: 0.30, bot: 132, px: 304, py: 42, txt: '3 kg (3/3)' }
    ];
    function upd4() {
      const s = hkData[p4], step = (s.bot - 40) / 6;
      el('m7-hk-spring').setAttribute('d', `M104 20 L104 30 L92 ${30 + step * 0.5} L116 ${30 + step * 1.5} L92 ${30 + step * 2.5} L116 ${30 + step * 3.5} L92 ${30 + step * 4.5} L116 ${30 + step * 5.5} L104 ${s.bot - 10} L104 ${s.bot}`);
      el('m7-hk-m').setAttribute('y', s.bot); el('m7-hk-mlbl').setAttribute('y', s.bot + 17); el('m7-hk-mlbl').textContent = s.m;
      el('m7-hk-pt').setAttribute('cx', s.px); el('m7-hk-pt').setAttribute('cy', s.py);
      el('ind-m7-hooke').textContent = s.txt;
      const b = el('ltx-m7-hooke'); b.innerHTML = `$F = ${s.F}\\,\\text{N}$, $k = 100\\,\\text{N/m} \\implies \\Delta x = ${fmt(s.x, 2)}\\,\\text{m}$`; mth(b);
    }
    const f4 = document.querySelector('[data-anim="m7-hooke"]');
    if (f4) { f4.addEventListener('click', () => { p4 = (p4 + 1) % 3; upd4(); }); upd4(); }
  }

  const EXDES_M7 = {
    'm7-t1': [
      { ex: 'Duas forças de $6\\,\\text{N}$ e $8\\,\\text{N}$ são perpendiculares entre si. Ache $F_R$.' + " <br><strong>Resolução:</strong> " + '$F_R = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\,\\text{N}$.', ch: 'Uma partícula de $10\\,\\text{kg}$ sofre forças perpendiculares de $3\\,\\text{N}$ e $4\\,\\text{N}$. Ache $a$.', re: '$F_R = 5\\,\\text{N } \\implies a = 5/10 = 0{,}5\\,\\text{m/s}^2$.' },
      { ex: 'Um caminhão de massa $5m$ colide com um carro de massa $m$. Compare as forças de impacto.' + " <br><strong>Resolução:</strong> " + 'Pela 3ª Lei de Newton, ambos sofrem força de <strong>mesma intensidade</strong>; o carro sofre aceleração $5\\times$ maior.', ch: 'Uma paraquedista de $80\\,\\text{kg}$ desce a velocidade constante ($g=10$). Qual a resistência do ar?', re: '$F_R = 0 \\implies F_{ar } = P = 800\\,\\text{N}$.' },
      { ex: 'Um corpo de $5\\,\\text{kg}$ segue $S = 3t^2 + 2t + 1$. Calcule a força resultante $F_R$.' + " <br><strong>Resolução:</strong> " + '$a = 6\\,\\text{m/s}^2 \\implies F_R = 5\\cdot 6 = 30\\,\\text{N}$.', ch: 'Um carro de $1\\,200\\,\\text{kg}$ vai de $0$ a $108\\,\\text{km/h}$ em $30\\,\\text{s}$. Ache $F_R$.', re: '$a = 30/30 = 1\\,\\text{m/s }^2 \\implies F_R = 1\\,200\\,\\text{N}$.' },
      { ex: 'Um corpo de $25\\,\\text{kg}$ parte do repouso sob $75\\,\\text{N}$. Qual sua velocidade após $96\\,\\text{m}$?' + " <br><strong>Resolução:</strong> " + '$a = 3\\,\\text{m/s}^2$; $v^2 = 2(3)(96) = 576 \\implies v = 24\\,\\text{m/s}$.', ch: 'Duas forças de $50\\,\\text{N}$ formam $120^\\circ$. Que terceira força anula o sistema?', re: 'A resultante das duas vale $50\\,\\text{N }$; logo a equilibrante vale $50\\,\\text{N}$ em sentido oposto.' },
      { ex: 'Um astronauta sem propulsor está parado fora da nave. Como retornar usando a 3ª Lei?' + " <br><strong>Resolução:</strong> " + 'Arremessando um objeto (ex.: mochila) no sentido oposto à nave.', ch: 'Ao arrebentar o fio de uma pedra girando em círculo sem atrito, qual será sua trajetória?', re: 'Linha reta tangente à circunferência no instante da ruptura (1ª Lei).' }
    ],
    'm7-t2': [
      { ex: 'Um homem de $80\\,\\text{kg}$ está em elevador descendo acelerado a $2\\,\\text{m/s}^2$ ($g=10$). Ache a leitura da balança.' + " <br><strong>Resolução:</strong> " + '$N = m(g - a) = 80(10 - 2) = 640\\,\\text{N}$ (menor que o peso real).', ch: 'Um elevador de $500\\,\\text{kg}$ sobe acelerado a $2\\,\\text{m/s}^2$ ($g=10$). Qual a tração no cabo?', re: '$T = 500(10 + 2) = 6\\,000\\,\\text{N }$.' },
      { ex: 'Um viajante de $70\\,\\text{kg}$ vai à Lua ($g = 1{,}67\\,\\text{m/s}^2$). Quais são sua massa e peso lá?' + " <br><strong>Resolução:</strong> " + 'Massa $= 70\\,\\text{kg}$ (invariável); peso $P = 70\\cdot 1{,}67 \\approx 116{,}9\\,\\text{N}$.', ch: 'Em Júpiter ($g = 25{,}9\\,\\text{m/s}^2$), qual o peso desse viajante de $70\\,\\text{kg}$?', re: '$P = 70\\cdot 25{, }9 = 1\\,813\\,\\text{N}$.' },
      { ex: 'Em Calisto, empuxo de $3\\,260\\,\\text{N}$ mantém descida constante; $2\\,200\\,\\text{N}$ dá $a = 0{,}4\\,\\text{m/s}^2$. Ache a massa.' + " <br><strong>Resolução:</strong> " + '$P = 3\\,260\\,\\text{N}$; $3260 - 2200 = 1060 = m(0{,}4) \\implies m = 2\\,650\\,\\text{kg}$.', ch: 'Qual é a gravidade superficial em Calisto com esses dados?', re: '$g = P/m = 3260/2650 \\approx 1{, }23\\,\\text{m/s}^2$.' },
      { ex: 'Um bloco de $500\\,\\text{kg}$ desce freado (retardado) com $a = 2\\,\\text{m/s}^2$. A tração aumenta ou diminui?' + " <br><strong>Resolução:</strong> " + 'Aumenta! Frenar na descida exige aceleração para cima: $T = 500(10 + 2) = 6\\,000\\,\\text{N}$.', ch: 'E se o elevador de $500\\,\\text{kg}$ subir freado com $a = 2\\,\\text{m/s}^2$, quanto vale $T$?', re: '$T = 500(10 - 2) = 4\\,000\\,\\text{N }$.' },
      { ex: 'O que acontece com a leitura da balança se o cabo do elevador se romper (queda livre)?' + " <br><strong>Resolução:</strong> " + '$a = g \\implies N = m(g - g) = 0\\,\\text{N}$ (imponderabilidade aparente).', ch: 'Num salvamento, $50\\,\\text{kg}$ cai de $81\\,\\text{m}$ até $1\\,\\text{m}$ do solo e para em $0{,}05\\,\\text{s}$ ($g=10$). Qual a força média?', re: '$v = \\sqrt{2(10)(80) } = 40\\,\\text{m/s}$; $a = 800\\,\\text{m/s}^2$; $F = m(g+a) = 50(810) = 40\\,500\\,\\text{N}$.' }
    ],
    'm7-t3': [
      { ex: 'Blocos $A$ ($10\\,\\text{kg}$) e $B$ ($20\\,\\text{kg}$) ligados por fio são puxados por $F = 60\\,\\text{N}$ em $B$. Ache $T$.' + " <br><strong>Resolução:</strong> " + '$a = 60/30 = 2\\,\\text{m/s}^2$; $T = m_A a = 20\\,\\text{N}$.', ch: 'Blocos $A$ ($5\\,\\text{kg}$) e $B$ ($2\\,\\text{kg}$) em contato são empurrados por $F = 21\\,\\text{N}$ em $A$. Qual a força de contato?', re: '$a = 21/7 = 3\\,\\text{m/s }^2$; $C = m_B a = 2\\cdot 3 = 6\\,\\text{N}$.' },
      { ex: 'Dois blocos idênticos ($m, m$) ligados por fio que suporta no máximo $20\\,\\text{N}$. Qual $F_{\\max}$?' + " <br><strong>Resolução:</strong> " + '$T = F/2 \\implies F_{\\max} = 2\\cdot 20 = 40\\,\\text{N}$.', ch: 'Uma locomotiva acelera $3$ vagões de $10\\,\\text{t}$ cada a $2\\,\\text{m/s}^2$. Qual a tração entre o $1^\\circ$ e o $2^\\circ$ vagões?', re: 'O engate puxa $2$ vagões ($20\\,\\text{t }$): $T = 20\\,000\\cdot 2 = 40\\,\\text{kN}$.' },
      { ex: 'Na máquina de Atwood ($m_A = 3\\,\\text{kg}$, $m_B = 1\\,\\text{kg}$, $g=10$), calcule $a$ e $T$.' + " <br><strong>Resolução:</strong> " + '$a = (30 - 10)/4 = 5\\,\\text{m/s}^2$; $T = m_B(g+a) = 15\\,\\text{N}$.', ch: 'Se $m_A = m_B = 5\\,\\text{kg}$ na polia ideal, quanto valem $a$ e $T$?', re: '$a = 0$ e $T = P = 50\\,\\text{N }$.' },
      { ex: 'Dois blocos em contato ($m_1 = 3\\,\\text{kg}$, $m_2 = 2\\,\\text{kg}$), $F = 20\\,\\text{N}$ em $m_1$. Ache o contato $C$.' + " <br><strong>Resolução:</strong> " + '$a = 20/5 = 4\\,\\text{m/s}^2$; $C = m_2 a = 8\\,\\text{N}$.', ch: 'Se a mesma força $20\\,\\text{N}$ for aplicada em $m_2$, qual o novo contato $C$?', re: '$C = m_1 a = 3\\cdot 4 = 12\\,\\text{N }$.' },
      { ex: 'Caminhonete de $2\\,000\\,\\text{kg}$ iça caixote de $80\\,\\text{kg}$ por polia com $a = 1\\,\\text{m/s}^2$ ($g=10$). Ache $T$ e $F$.' + " <br><strong>Resolução:</strong> " + '$T = 80(10+1) = 880\\,\\text{N}$; $F = (2000+80)(1) + 800 = 2\\,880\\,\\text{N}$.', ch: 'Se o cabo suporta até $2\\,000\\,\\text{N}$, esse resgate é seguro?', re: 'Sim! $880\\,\\text{N } < 2\\,000\\,\\text{N}$ (folga ampla).' }
    ],
    'm7-t4': [
      { ex: 'Uma mola de $k = 100\\,\\text{N/m}$ sustenta $2\\,\\text{kg}$ ($g=10$). Calcule $\\Delta x$.' + " <br><strong>Resolução:</strong> " + '$F = 20\\,\\text{N} \\implies \\Delta x = 20/100 = 0{,}20\\,\\text{m}$ ($20\\,\\text{cm}$).', ch: 'Se uma força de $30\\,\\text{N}$ estica uma mola em $15\\,\\text{cm}$, qual é $k$ em $\\text{N/m}$?', re: '$k = 30/0{, }15 = 200\\,\\text{N/m}$.' },
      { ex: 'Qual é o significado físico da inclinação do gráfico $F \\times \\Delta x$?' + " <br><strong>Resolução:</strong> " + 'É a constante elástica $k$ da mola (quanto mais íngreme, mais rígida).', ch: 'Uma mola com $k = 500\\,\\text{N/m}$ recebe $100\\,\\text{N}$. Quanto ela deforma em $\\text{cm}$?', re: '$\\Delta x = 100/500 = 0{, }20\\,\\text{m} = 20\\,\\text{cm}$.' },
      { ex: 'No elevador subindo com $a = 2\\,\\text{m/s}^2$, $1\\,\\text{kg}$ é pendurado em mola de $k = 120\\,\\text{N/m}$. Ache $\\Delta x$.' + " <br><strong>Resolução:</strong> " + '$F_{el} = m(g+a) = 12\\,\\text{N} \\implies \\Delta x = 12/120 = 0{,}10\\,\\text{m}$.', ch: 'Na Lua ($g = 1{,}6\\,\\text{m/s}^2$), qual a elongação de $5\\,\\text{kg}$ em $k = 80\\,\\text{N/m}$?', re: '$F = 8\\,\\text{N } \\implies \\Delta x = 8/80 = 0{,}10\\,\\text{m}$.' },
      { ex: 'O que acontece com a força elástica quando se dobra a deformação $\\Delta x$ dentro do regime linear?' + " <br><strong>Resolução:</strong> " + 'A força também dobra ($F_{el} \\propto \\Delta x$).', ch: 'Se $F = 40\\,\\text{N}$ deforma $0{,}08\\,\\text{m}$, que força deforma $0{,}20\\,\\text{m}$?', re: '$k = 500\\,\\text{N/m } \\implies F = 500\\cdot 0{,}20 = 100\\,\\text{N}$.' },
      { ex: 'Por que a Lei de Hooke deixa de valer se a mola for esticada demais?' + " <br><strong>Resolução:</strong> " + 'Porque ultrapassa o limite elástico, entrando em deformação plástica permanente.', ch: 'Uma balança de mola ($k = 1\\,000\\,\\text{N/m}$) comprime $0{,}60\\,\\text{m}$. Qual a força medida?', re: '$F = 1000\\cdot 0{, }60 = 600\\,\\text{N}$ ($60\\,\\text{kg}$ se $g=10$).' }
    ]
  };

  function initLabBlocos() {
    const cv = el('cv-blocos'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let running = false, x = 0, v = 0, pullSide = 'B', last = performance.now(), pts = 0, curDes = null;
    // Botão dinâmico para inverter o lado da força F (puxar B vs puxar A)
    const pane = document.querySelector('[data-lab-pane="blocos"]');
    const pieceGrp = pane && pane.querySelector('.lab-piece-group');
    let btnInv = el('bl-inv-lado');
    if (pieceGrp && !btnInv) {
      btnInv = document.createElement('button');
      btnInv.type = 'button';
      btnInv.id = 'bl-inv-lado';
      btnInv.className = 'lab-chip amber';
      btnInv.textContent = '⇄ Puxar lado B';
      btnInv.title = 'Alterna entre aplicar F no bloco B ou no bloco A';
      btnInv.addEventListener('click', () => {
        pullSide = pullSide === 'B' ? 'A' : 'B';
        btnInv.textContent = pullSide === 'B' ? '⇄ Puxar lado B' : '⇄ Puxar lado A';
        x = 0; v = 0;
      });
      pieceGrp.appendChild(btnInv);
    }
    document.querySelectorAll('[data-bl-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-bl-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.blMode === 'desafio'; el('bl-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Com $m_A = 10\\,\\text{kg}$, $m_B = 20\\,\\text{kg}$ e $F = 60\\,\\text{N}$, calcule $T$ (N).', ma: 10, mb: 20, f: 60, ans: 20, tol: 0.5, dica: '$a = F/(m_A+m_B)$, depois $T = m_A a$.' },
      { txt: 'Com $m_A = 15\\,\\text{kg}$, $m_B = 15\\,\\text{kg}$ e $F = 90\\,\\text{N}$, calcule $T$ (N).', ma: 15, mb: 15, f: 90, ans: 45, tol: 0.5, dica: 'Massas iguais $\\implies T = F/2$.' },
      { txt: 'Com $m_A = 5\\,\\text{kg}$, $m_B = 20\\,\\text{kg}$ e $F = 100\\,\\text{N}$, calcule $T$ (N).', ma: 5, mb: 20, f: 100, ans: 20, tol: 0.5, dica: '$a = 100/25 = 4\\,\\text{m/s}^2$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('bl-ma').value = curDes.ma; el('bl-mb').value = curDes.mb; el('bl-f').value = curDes.f;
      el('bl-des-txt').innerHTML = curDes.txt; mth(el('bl-des-box'));
      el('bl-des-inp').value = ''; el('bl-des-fb').style.display = 'none';
    }
    el('bl-des-novo').addEventListener('click', novoDes);
    el('bl-des-dica').addEventListener('click', () => { if (curDes) setFb(el('bl-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('bl-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('bl-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('bl-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; el('bl-des-pts').textContent = `Acertos: ${pts}`; setFb(el('bl-des-fb'), 'ok', `✓ Correto! T = ${fmt(curDes.ans, 1)} N.`); }
      else setFb(el('bl-des-fb'), 'erro', `✗ Ainda não. Esperado T = ${fmt(curDes.ans, 1)} N.`);
    });
    el('bl-pre-1').addEventListener('click', () => { el('bl-ma').value = 10; el('bl-mb').value = 20; el('bl-f').value = 60; x = 0; v = 0; });
    el('bl-pre-2').addEventListener('click', () => { el('bl-ma').value = 10; el('bl-mb').value = 20; el('bl-f').value = 120; x = 0; v = 0; });
    el('bl-pre-3').addEventListener('click', () => { el('bl-ma').value = 8; el('bl-mb').value = 8; el('bl-f').value = 40; x = 0; v = 0; });
    el('bl-play').addEventListener('click', () => { running = !running; el('bl-play').textContent = running ? 'Pausar' : 'Iniciar'; });
    el('bl-reset').addEventListener('click', () => { running = false; x = 0; v = 0; el('bl-play').textContent = 'Iniciar'; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const mA = +el('bl-ma').value, mB = +el('bl-mb').value, F = +el('bl-f').value;
      const a = F / (mA + mB), mArrastada = pullSide === 'B' ? mA : mB, T = mArrastada * a;
      if (running) {
        const dir = pullSide === 'B' ? 1 : -1;
        v += a * dt * 1.4;
        x += dir * v * dt * 20;
        if (x > 260 || x < -40) { x = 0; v = 0; }
      }
      el('bl-ma-val').textContent = `${mA} kg`; el('bl-mb-val').textContent = `${mB} kg`; el('bl-f-val').textContent = `${F} N`;
      el('bl-out-a').textContent = `${fmt(a, 2)} m/s²`; el('bl-out-t').textContent = `${fmt(T, 1)} N`;
      el('bl-out-v').textContent = `${fmt(v, 1)} m/s`; el('bl-out-fr').textContent = `${fmt(100 * mArrastada / (mA + mB), 1)}%`;

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      // Piso com hachuras de superfície lisa
      ctx.fillStyle = '#E2E8F0'; ctx.fillRect(0, 298, 600, 102);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 298); ctx.lineTo(600, 298); ctx.stroke();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5;
      for (let hx = 10; hx < 595; hx += 20) { ctx.beginPath(); ctx.moveTo(hx, 298); ctx.lineTo(hx - 10, 310); ctx.stroke(); }

      const wA = 64 + mA * 1.35, hA = 56 + mA * 0.85, wB = 64 + mB * 1.35, hB = 56 + mB * 0.85;
      const xA = Math.max(40, Math.min(340, 110 + x)), xB = xA + wA + 76;
      const yFio = 258;
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(xA + wA, yFio); ctx.lineTo(xB, yFio); ctx.stroke();
      ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
      ctx.fillRect(xA, 298 - hA, wA, hA); ctx.strokeRect(xA, 298 - hA, wA, hA);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 15px monospace'; ctx.textAlign = 'center'; ctx.fillText(`A • ${mA} kg`, xA + wA / 2, 298 - hA / 2 + 5);
      ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.fillRect(xB, 298 - hB, wB, hB); ctx.strokeRect(xB, 298 - hB, wB, hB);
      ctx.fillStyle = '#B45309'; ctx.fillText(`B • ${mB} kg`, xB + wB / 2, 298 - hB / 2 + 5);

      const lenF = Math.min(92, 28 + F * 0.45), lenT = Math.max(18, lenF * (T / F));
      arrow(ctx, xA + wA, 238, xA + wA + lenT, 238, '#15803D', 3.5);
      arrow(ctx, xB, 238, xB - lenT, 238, '#15803D', 3.5);
      if (pullSide === 'B') {
        arrow(ctx, xB + wB, yFio, xB + wB + lenF, yFio, '#B91C1C', 4);
        ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 12px monospace'; ctx.fillText(`F=${F}N`, xB + wB + lenF / 2, yFio - 12);
      } else {
        arrow(ctx, xA, yFio, xA - lenF, yFio, '#B91C1C', 4);
        ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 12px monospace'; ctx.fillText(`F=${F}N`, xA - lenF / 2, yFio - 12);
      }
      ctx.fillStyle = '#15803D'; ctx.font = 'bold 12px monospace'; ctx.fillText(`T=${fmt(T, 1)}N`, xA + wA + 38, 224);

      // Painel de Equações + DCL ao vivo à direita
      ctx.textAlign = 'left';
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
      ctx.fillRect(618, 22, 318, 356); ctx.strokeRect(618, 22, 318, 356);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('DCL ao Vivo & Equações', 636, 48);
      ctx.fillStyle = '#475569'; ctx.font = '11.5px monospace';
      ctx.fillText(`Puxando: Bloco ${pullSide}  |  a = ${fmt(a, 2)} m/s²`, 636, 70);
      ctx.fillStyle = '#15803D'; ctx.font = 'bold 12.5px monospace';
      ctx.fillText(`T = m${pullSide === 'B' ? 'A' : 'B'}·a = ${mArrastada}×${fmt(a, 2)} = ${fmt(T, 1)} N`, 636, 92);

      // Mini DCL Bloco A
      const dclAY = 166, dclAX = 710;
      ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2; ctx.fillRect(dclAX - 22, dclAY - 20, 44, 40); ctx.strokeRect(dclAX - 22, dclAY - 20, 44, 40);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center'; ctx.fillText('A', dclAX, dclAY + 5);
      arrow(ctx, dclAX, dclAY - 20, dclAX, dclAY - 50, '#0284C7', 2.5);
      arrow(ctx, dclAX, dclAY + 20, dclAX, dclAY + 50, '#64748B', 2.5);
      arrow(ctx, dclAX + 22, dclAY, dclAX + 56, dclAY, '#15803D', 3);
      if (pullSide === 'A') arrow(ctx, dclAX - 22, dclAY, dclAX - 64, dclAY, '#B91C1C', 3);
      ctx.font = '10px monospace'; ctx.fillStyle = '#0284C7'; ctx.fillText(`N=${mA * 10}`, dclAX, dclAY - 54);
      ctx.fillStyle = '#64748B'; ctx.fillText(`P=${mA * 10}`, dclAX, dclAY + 62);

      // Mini DCL Bloco B
      const dclBY = 292, dclBX = 710;
      ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2; ctx.fillRect(dclBX - 22, dclBY - 20, 44, 40); ctx.strokeRect(dclBX - 22, dclBY - 20, 44, 40);
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 13px monospace'; ctx.fillText('B', dclBX, dclBY + 5);
      arrow(ctx, dclBX, dclBY - 20, dclBX, dclBY - 50, '#0284C7', 2.5);
      arrow(ctx, dclBX, dclBY + 20, dclBX, dclBY + 50, '#64748B', 2.5);
      arrow(ctx, dclBX - 22, dclBY, dclBX - 56, dclBY, '#15803D', 3);
      if (pullSide === 'B') arrow(ctx, dclBX + 22, dclBY, dclBX + 64, dclBY, '#B91C1C', 3);
      ctx.font = '10px monospace'; ctx.fillStyle = '#0284C7'; ctx.fillText(`N=${mB * 10}`, dclBX, dclBY - 54);
      ctx.fillStyle = '#64748B'; ctx.fillText(`P=${mB * 10}`, dclBX, dclBY + 62);

      ctx.textAlign = 'left'; ctx.fillStyle = '#334155'; ctx.font = '11px monospace';
      ctx.fillText(pullSide === 'B' ? `A: T = ${fmt(T, 1)} N` : `A: F - T = mA·a`, 792, dclAY + 4);
      ctx.fillText(pullSide === 'B' ? `B: F - T = mB·a` : `B: T = ${fmt(T, 1)} N`, 792, dclBY + 4);

      // Barra de resumo da caixa de equações no canto esquerdo superior
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
      ctx.fillRect(28, 22, 310, 74); ctx.strokeRect(28, 22, 310, 74);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 13.5px monospace'; ctx.fillText(`a = F / (mA + mB) = ${fmt(a, 2)} m/s²`, 42, 50);
      ctx.fillStyle = '#15803D'; ctx.fillText(`Fração no fio: ${fmt(100 * mArrastada / (mA + mB), 1)}% de F`, 42, 76);
      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabAtwood() {
    const cv = el('cv-atwood'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let playing = true, pos = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-at-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-at-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.atMode === 'desafio'; el('at-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Elevador de $500\\,\\text{kg}$ sobe acelerado com $a = +2\\,\\text{m/s}^2$. Calcule $T$ (N).', m: 'elevador', m1: 500, p2: 2, ans: 6000, tol: 10, dica: '$T = m(g + a)$.' },
      { txt: 'Elevador de $500\\,\\text{kg}$ desce acelerado com $a = -2\\,\\text{m/s}^2$. Calcule $T$ (N).', m: 'elevador', m1: 500, p2: -2, ans: 4000, tol: 10, dica: '$T = m(g - |a|)$.' },
      { txt: 'Atwood com $m_1 = 30\\,\\text{kg}$ e $m_2 = 10\\,\\text{kg}$ ($g = 10$). Qual $|a|$ (m/s²)?', m: 'atwood', m1: 30, p2: 1, ans: 5, tol: 0.2, dica: '$a = (m_1 - m_2)g/(m_1 + m_2)$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('at-modo').value = curDes.m; el('at-m1').value = curDes.m1; el('at-p2').value = curDes.p2;
      el('at-des-txt').innerHTML = curDes.txt; mth(el('at-des-box'));
      el('at-des-inp').value = ''; el('at-des-fb').style.display = 'none';
    }
    el('at-des-novo').addEventListener('click', novoDes);
    el('at-des-dica').addEventListener('click', () => { if (curDes) setFb(el('at-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('at-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('at-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('at-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; el('at-des-pts').textContent = `Acertos: ${pts}`; setFb(el('at-des-fb'), 'ok', `✓ Correto! ${fmt(curDes.ans, 1)}.`); }
      else setFb(el('at-des-fb'), 'erro', `✗ Ainda não. Esperado ${fmt(curDes.ans, 1)}.`);
    });
    el('at-pre-1').addEventListener('click', () => { el('at-modo').value = 'atwood'; el('at-m1').value = 30; el('at-p2').value = 1; });
    el('at-pre-2').addEventListener('click', () => { el('at-modo').value = 'elevador'; el('at-m1').value = 500; el('at-p2').value = 2; });
    el('at-pre-3').addEventListener('click', () => { el('at-modo').value = 'elevador'; el('at-m1').value = 500; el('at-p2').value = -2; });
    el('at-play').addEventListener('click', () => { playing = !playing; el('at-play').textContent = playing ? 'Pausar' : 'Continuar'; });
    el('at-reset').addEventListener('click', () => { pos = 0; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const modo = el('at-modo').value, m1 = +el('at-m1').value, p2 = +el('at-p2').value, g = 10;
      el('at-m1-val').textContent = `${m1} kg`; el('at-p2-val').textContent = fmt(p2, 1);

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      if (modo === 'elevador') {
        const a = p2, P = m1 * g, T = m1 * (g + a);
        if (playing) { pos += (a === 0 ? 0.4 : a * 0.5) * dt * 28; if (pos > 55) pos = -55; if (pos < -55) pos = 55; }
        el('at-out-t').textContent = `${fmt(T, 0)} N`; el('at-out-p').textContent = `${fmt(P, 0)} N`;
        el('at-out-a').textContent = `${a >= 0 ? '+' : ''}${fmt(a, 1)} m/s²`;
        el('at-out-seg').textContent = T <= 7000 ? 'Seguro' : 'SOBRECARGA!'; el('at-out-seg').style.color = T <= 7000 ? '#15803D' : '#B91C1C';
        const cx = 310, cy = 195 - pos;
        ctx.strokeStyle = T > 7000 ? '#B91C1C' : '#334155'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(cx, 0); ctx.lineTo(cx, cy - 60); ctx.stroke();
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 4; ctx.fillRect(cx - 65, cy - 60, 130, 120); ctx.strokeRect(cx - 65, cy - 60, 130, 120);
        ctx.fillStyle = '#1E293B'; ctx.font = 'bold 15px monospace'; ctx.textAlign = 'center'; ctx.fillText(`${m1} kg`, cx, cy + 5);
        arrow(ctx, cx, cy - 60, cx, cy - 60 - Math.min(90, T / 90), T > 7000 ? '#B91C1C' : '#15803D', 4);
        arrow(ctx, cx + 22, cy + 15, cx + 22, cy + 15 + Math.min(90, P / 90), '#B91C1C', 3.5); ctx.textAlign = 'left';
        ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(500, 62, 410, 260); ctx.strokeRect(500, 62, 410, 260);
        ctx.fillStyle = '#00526B'; ctx.font = 'bold 16px sans-serif'; ctx.fillText('SP1 • Elevador de Obra (Fadiga do Cabo)', 526, 98);
        ctx.fillStyle = T > 7000 ? '#B91C1C' : '#15803D'; ctx.font = 'bold 28px monospace'; ctx.fillText(`T = ${fmt(T, 0)} N`, 526, 146);
        ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 15px monospace'; ctx.fillText(`Peso real P = ${fmt(P, 0)} N  •  N/P = ${fmt(T / P, 2)}×`, 526, 178);
        // Medidor visual de fadiga (0 -> 10 000 N, limite em 7 000 N)
        const gxB = 526, gyB = 202, gwB = 356, ghB = 24;
        const pctLim = Math.min(1, T / 10000);
        ctx.fillStyle = '#E2E8F0'; ctx.fillRect(gxB, gyB, gwB, ghB);
        ctx.fillStyle = T > 7000 ? '#DC2626' : (T > 5600 ? '#D97706' : '#15803D');
        ctx.fillRect(gxB, gyB, gwB * pctLim, ghB);
        const xLim = gxB + gwB * 0.7;
        ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(xLim, gyB - 6); ctx.lineTo(xLim, gyB + ghB + 6); ctx.stroke();
        ctx.fillStyle = '#0F172A'; ctx.font = 'bold 11px monospace'; ctx.fillText('Limite 7000 N', xLim - 38, gyB + ghB + 18);
        ctx.fillStyle = T > 7000 ? '#B91C1C' : '#15803D'; ctx.font = 'bold 13.5px sans-serif';
        ctx.fillText(T > 7000 ? `⚠ ${fmt(100 * T / 7000, 0)}% do limite — SOBRECARGA!` : `✓ ${fmt(100 * T / 7000, 0)}% do limite de fadiga (Seguro)`, 526, 286);
      } else {
        const m2 = Math.max(1, Math.round(Math.abs(p2) * 10 || 10));
        const a = ((m1 - m2) / (m1 + m2)) * g, T = (2 * m1 * m2 * g) / (m1 + m2);
        if (playing) { pos = Math.max(-65, Math.min(65, pos + a * dt * 5)); }
        el('at-out-t').textContent = `${fmt(T, 1)} N`; el('at-out-p').textContent = `${fmt(m1 * g, 0)} / ${fmt(m2 * g, 0)}`;
        el('at-out-a').textContent = `${fmt(Math.abs(a), 2)} m/s²`; el('at-out-seg').textContent = `m₂ = ${m2} kg`; el('at-out-seg').style.color = '#00526B';
        const px = 480, py = 78;
        ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(px, py, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        const y1 = 190 + pos, y2 = 190 - pos;
        ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(px - 34, py); ctx.lineTo(px - 34, y1); ctx.moveTo(px + 34, py); ctx.lineTo(px + 34, y2); ctx.stroke();
        ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#00526B'; ctx.fillRect(px - 68, y1, 68, 56); ctx.strokeRect(px - 68, y1, 68, 56);
        ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.fillRect(px, y2, 68, 56); ctx.strokeRect(px, y2, 68, 56);
        ctx.fillStyle = '#00526B'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'center'; ctx.fillText(`m₁ ${m1}`, px - 34, y1 + 33);
        ctx.fillStyle = '#B45309'; ctx.fillText(`m₂ ${m2}`, px + 34, y2 + 33); ctx.textAlign = 'left';
      }
      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabHooke() {
    const cv = el('cv-hooke'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let osc = 0, t = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-hk-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-hk-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.hkMode === 'desafio'; el('hk-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Mola de $k = 100\\,\\text{N/m}$ com $m = 2{,}5\\,\\text{kg}$ ($g = 10$). Calcule $\\Delta x$ (m).', k: 100, m: 2.5, g: 10, ans: 0.25, tol: 0.01, dica: '$\\Delta x = mg / k$.' },
      { txt: 'Mola de $k = 200\\,\\text{N/m}$ com $m = 6\\,\\text{kg}$ ($g = 10$). Calcule $\\Delta x$ (m).', k: 200, m: 6, g: 10, ans: 0.30, tol: 0.01, dica: '$P = 60\\,\\text{N}$, divida por $200$.' },
      { txt: 'Mola de $k = 50\\,\\text{N/m}$ com $m = 1\\,\\text{kg}$ ($g = 10$). Calcule $\\Delta x$ (m).', k: 50, m: 1, g: 10, ans: 0.20, tol: 0.01, dica: '$10 / 50 = 0{,}20\\,\\text{m}$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('hk-k').value = curDes.k; el('hk-m').value = curDes.m; el('hk-g').value = curDes.g;
      el('hk-des-txt').innerHTML = curDes.txt; mth(el('hk-des-box'));
      el('hk-des-inp').value = ''; el('hk-des-fb').style.display = 'none';
    }
    el('hk-des-novo').addEventListener('click', novoDes);
    el('hk-des-dica').addEventListener('click', () => { if (curDes) setFb(el('hk-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('hk-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('hk-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('hk-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; el('hk-des-pts').textContent = `Acertos: ${pts}`; setFb(el('hk-des-fb'), 'ok', `✓ Correto! Δx = ${fmt(curDes.ans, 3)} m.`); }
      else setFb(el('hk-des-fb'), 'erro', `✗ Ainda não. Esperado ${fmt(curDes.ans, 3)} m.`);
    });
    el('hk-pre-1').addEventListener('click', () => { el('hk-k').value = 50; el('hk-m').value = 1.5; el('hk-g').value = 10; });
    el('hk-pre-2').addEventListener('click', () => { el('hk-k').value = 100; el('hk-m').value = 2.0; el('hk-g').value = 10; });
    el('hk-pre-3').addEventListener('click', () => { el('hk-k').value = 250; el('hk-m').value = 5.0; el('hk-g').value = 10; });
    el('hk-reset').addEventListener('click', () => { osc = 1; t = 0; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const k = +el('hk-k').value, m = +el('hk-m').value, g = +el('hk-g').value;
      const P = m * g, dx = P / k;
      if (osc > 0.01) { t += dt; osc *= Math.exp(-dt * 1.4); } else osc = 0;
      const dxVis = Math.min(200, dx * 240) + Math.sin(t * Math.sqrt(k / m) * 2.2) * 26 * osc;

      el('hk-k-val').textContent = `${k} N/m`; el('hk-m-val').textContent = `${fmt(m, 1)} kg`; el('hk-g-val').textContent = `${fmt(g, 1)} m/s²`;
      el('hk-out-p').textContent = `${fmt(P, 1)} N`; el('hk-out-x').textContent = `${fmt(dx, 3)} m`;
      el('hk-out-cm').textContent = `${fmt(dx * 100, 1)} cm`; el('hk-out-k').textContent = `${k} N/m`;

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      ctx.fillStyle = '#1E293B'; ctx.fillRect(140, 20, 170, 14);
      const sx = 225, y0 = 34, yNat = 110, yEnd = Math.max(70, yNat + dxVis);
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(130, yNat); ctx.lineTo(130, 360); ctx.stroke();
      ctx.fillStyle = '#475569'; ctx.font = '11px monospace';
      for (let i = 0; i <= 4; i++) { const y = yNat + i * 60; ctx.beginPath(); ctx.moveTo(124, y); ctx.lineTo(136, y); ctx.stroke(); ctx.fillText(`${fmt(i * 0.25, 2)}m`, 76, y + 4); }
      const coils = 10, seg = (yEnd - y0 - 20) / coils;
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(sx, y0); ctx.lineTo(sx, y0 + 10);
      for (let i = 0; i < coils; i++) ctx.lineTo(sx + (i % 2 === 0 ? -24 : 24), y0 + 10 + (i + 0.5) * seg);
      ctx.lineTo(sx, yEnd - 10); ctx.lineTo(sx, yEnd); ctx.stroke();
      ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#B45309'; ctx.lineWidth = 3; ctx.fillRect(sx - 34, yEnd, 68, 48); ctx.strokeRect(sx - 34, yEnd, 68, 48);
      ctx.fillStyle = '#FFFFFF'; ctx.font = 'bold 14px monospace'; ctx.textAlign = 'center'; ctx.fillText(`${fmt(m, 1)} kg`, sx, yEnd + 29); ctx.textAlign = 'left';

      const gx = 480, gy = 68, gw = 410, gh = 265;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(gx, gy, gw, gh); ctx.strokeRect(gx, gy, gw, gh);
      arrow(ctx, gx, gy + gh, gx + gw + 12, gy + gh, '#334155', 2); arrow(ctx, gx, gy + gh, gx, gy - 12, '#334155', 2);
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('Gráfico Linear: F = k · Δx', gx + 16, gy - 18);
      ctx.fillText('Δx (m)', gx + gw - 36, gy + gh + 24); ctx.fillText('F (N)', gx - 38, gy + 4);
      const maxX = 1.0, maxF = 120;
      const eEl = 0.5 * k * dx * dx;
      const px = gx + Math.min(gw, (dx / maxX) * gw), py = gy + gh - Math.min(gh, (P / maxF) * gh);
      // Área triangular = Energia Potencial Elástica (Eel = ½·k·Δx²)
      ctx.fillStyle = 'rgba(21, 128, 61, 0.14)';
      ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(px, gy + gh); ctx.lineTo(px, py); ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx, gy + gh);
      const xEndG = Math.min(maxX, maxF / k);
      ctx.lineTo(gx + (xEndG / maxX) * gw, gy + gh - ((k * xEndG) / maxF) * gh); ctx.stroke();
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(px, py, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#15803D'; ctx.font = 'bold 12px monospace';
      ctx.fillText(`Área = Eₑₗ = ½kΔx² = ${fmt(eEl, 2)} J`, gx + 16, gy + 24);
      var hkTxt = '(' + fmt(dx, 2) + ' m, ' + fmt(P, 1) + ' N)';
      ctx.font = 'bold 12px monospace';
      var hkW = ctx.measureText(hkTxt).width + 10;
      var hkX = Math.min(gx + gw - hkW - 4, px + 12);
      var hkY = Math.min(gy + gh - 8, py + 20);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillRect(hkX - 4, hkY - 12, hkW, 17);
      ctx.fillStyle = '#475569'; ctx.fillText(hkTxt, hkX, hkY);
      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  const GUIAS_M7 = {
    blocos: {
      titulo: 'Sistemas de Blocos (F = m·a)',
      subtitulo: 'Aceleração comum e tração interna no fio',
      conceitos: ['Primeiro encontre $a = F/(m_A + m_B)$ tratando o sistema como um único corpo.', 'Depois isole o bloco puxado apenas pelo fio: $T = m_A \\cdot a$.'],
      passos: [
        { titulo: 'Ajuste o sistema acoplado', subitens: ['Modifique $m_A$, $m_B$ e a força externa $F$ pelos controles.'] },
        { titulo: 'Inspecione o DCL em tempo real', subitens: ['Compare o comprimento dos vetores tração $T$ e força $F$ em cada bloco.'] },
        { titulo: 'Calcule $T$ no modo <strong>Desafio</strong>', subitens: ['Ache primeiro $a = F/(m_A+m_B)$, isole o bloco tracionado e valide $T$.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'A10/B20/60 N, SP1 Tanques e Fio Máx 20 N.' }, { nome: 'Iniciar/Reset', desc: 'Anima a aceleração contínua dos blocos.' }],
      dica: 'A tração $T$ é sempre uma fração de $F$: $T = F \\cdot m_A/(m_A+m_B)$.'
    },
    atwood: {
      titulo: 'Atwood & Elevador de Obra',
      subtitulo: 'Tração no cabo, balança e limite estrutural (7000 N)',
      conceitos: ['<strong>Elevador:</strong> $T = m(g + a)$ com $a > 0$ para cima e $a < 0$ para baixo.', '<strong>Atwood:</strong> $a = \\frac{m_1 - m_2}{m_1 + m_2}g$.'],
      passos: [
        { titulo: 'Alterne entre os dois cenários', subitens: ['Troque entre <strong>Elevador</strong> e <strong>Atwood</strong> na barra superior para comparar as equações.'] },
        { titulo: 'Monitore o limite estrutural', subitens: ['Acompanhe a tração no cabo e observe quando entra em alerta acima de $7\\,000\\,\\text{N}$.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Atwood 30/10 kg, Sobe +2 m/s² e Desce −2 m/s².' }, { nome: 'Modo Desafio', desc: 'Valida o cálculo de $T$ e $|a|$.' }],
      dica: 'Frear na descida gera a <strong>mesma</strong> alta tração que acelerar na subida!'
    },
    hooke: {
      titulo: 'Lei de Hooke (F = k·Δx)',
      subtitulo: 'Relação linear entre força e elongação elástica',
      conceitos: ['No equilíbrio estático: $k\\Delta x = mg \\implies \\Delta x = mg/k$.', 'A inclinação da reta $F \\times \\Delta x$ é a constante elástica $k$ (N/m).'],
      passos: [
        { titulo: 'Explore a deformação estática', subitens: ['Varie constante elástica $k$, massa $m$ e gravidade $g$ (ex.: teste a Lua, $g = 1{,}6\\,\\text{m/s}^2$).'] },
        { titulo: 'Observe a dinâmica harmônica', subitens: ['Clique em <strong>Soltar c/ Oscilação</strong> para acompanhar o MHS amortecido em torno do equilíbrio.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Mola Macia, Padrão e Rígida.' }, { nome: 'Gráfico ao vivo', desc: 'Plota o ponto $(\\Delta x, F)$ sobre a reta $F = k\\Delta x$.' }],
      dica: 'Molas rígidas têm $k$ alto e inclinação acentuada no gráfico $F \\times \\Delta x$.'
    }
  };

  function init() {
    initConceitoM7();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M7);
    wireLabTabs(); initLabBlocos(); initLabAtwood(); initLabHooke();
    document.querySelectorAll('[data-lab-guia]').forEach(btn => btn.addEventListener('click', () => {
      const g = GUIAS_M7[btn.dataset.labGuia];
      if (g && window.CFIS && window.CFIS.abrirGuiaBancada) window.CFIS.abrirGuiaBancada(g);
    }));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
