/* =========================================================================
   CFIS — M9 Laboratórios, Animações Conceituais, Exemplos/Desafios & Guias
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
    const ux = dx / L, uy = dy / L;
    const hs = Math.min(L * 0.65, Math.max(9.5, lw * 3.1));
    const hw = Math.max(hs * 0.52, Math.min(hs * 0.65, lw * 1.15));
    const shaftEnd = Math.max(0, L - hs * 0.85);
    ctx.save(); ctx.strokeStyle = col; ctx.fillStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'butt';
    if (shaftEnd > 0.5) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x1 + ux * shaftEnd, y1 + uy * shaftEnd); ctx.stroke();
    }
    ctx.beginPath(); ctx.moveTo(x2, y2); ctx.lineTo(x2 - ux * hs - uy * hw, y2 - uy * hs + ux * hw); ctx.lineTo(x2 - ux * hs + uy * hw, y2 - uy * hs - ux * hw); ctx.closePath(); ctx.fill();
    ctx.restore();
  }
  function setFb(fb, cls, html) {
    fb.style.display = 'block'; fb.className = 'lab-feedback ' + cls; fb.innerHTML = html; mth(fb);
  }

  function initConceitoM9() {
    let p1 = 0;
    const mcuData = [
      { ang: 0, txt: '0° (1/4)', lbl: 'φ = 0° (0 rad)', ltx: '$\\varphi = 0^\\circ = 0\\,\\text{rad}$ • $\\vec{v}$ aponta para cima ($+y$)', arc: 'M176 82' },
      { ang: 90, txt: '90° (2/4)', lbl: 'φ = 90° (π/2 rad)', ltx: '$\\varphi = 90^\\circ = \\frac{\\pi}{2}\\,\\text{rad}$ • $t = T/4$, $\\vec{v}$ aponta para $-x$', arc: 'M176 82 A50 50 0 0 0 126 32' },
      { ang: 180, txt: '180° (3/4)', lbl: 'φ = 180° (π rad)', ltx: '$\\varphi = 180^\\circ = \\pi\\,\\text{rad}$ • $t = T/2$, $\\vec{v}$ aponta para $-y$', arc: 'M176 82 A50 50 0 1 0 76 82' },
      { ang: 270, txt: '270° (4/4)', lbl: 'φ = 270° (3π/2 rad)', ltx: '$\\varphi = 270^\\circ = \\frac{3\\pi}{2}\\,\\text{rad}$ • $t = 3T/4$, $\\vec{v}$ aponta para $+x$', arc: 'M176 82 A50 50 0 1 0 126 132' }
    ];
    function upd1() {
      const s = mcuData[p1], th = s.ang * Math.PI / 180, cx = 126, cy = 82, R = 50;
      const px = cx + R * Math.cos(th), py = cy - R * Math.sin(th);
      const ux = -Math.sin(th), uy = -Math.cos(th);
      const vx = px + 36 * ux, vy = py + 36 * uy;
      const tipX = px + 44 * ux, tipY = py + 44 * uy;
      el('m9-mcu-r').setAttribute('x2', px); el('m9-mcu-r').setAttribute('y2', py);
      el('m9-mcu-p').setAttribute('cx', px); el('m9-mcu-p').setAttribute('cy', py);
      el('m9-mcu-v').setAttribute('x1', px); el('m9-mcu-v').setAttribute('y1', py);
      el('m9-mcu-v').setAttribute('x2', vx); el('m9-mcu-v').setAttribute('y2', vy);
      el('m9-mcu-vh').setAttribute('points', `${tipX},${tipY} ${tipX - ux * 10 - uy * 5},${tipY - uy * 10 + ux * 5} ${tipX - ux * 10 + uy * 5},${tipY - uy * 10 - ux * 5}`);
      el('m9-mcu-arc').setAttribute('d', s.arc);
      el('m9-mcu-ang').textContent = s.lbl;
      el('ind-m9-mcu').textContent = s.txt;
      const b = el('ltx-m9-mcu'); b.innerHTML = s.ltx; mth(b);
    }
    const f1 = document.querySelector('[data-anim="m9-mcu"]');
    if (f1) { f1.addEventListener('click', () => { p1 = (p1 + 1) % 4; upd1(); }); upd1(); }

    let p2 = 0;
    const acpData = [
      { r: 52, len: 32, txt: 'Base (1/3)', t1: 'a(cp) → centro', t2: 'v = 10 m/s, R = 5 m', t3: 'a(cp) = 20 m/s²', ltx: 'Base: $v = 10\\,\\text{m/s}$, $R = 5\\,\\text{m} \\Rightarrow a_{cp} = 20\\,\\text{m/s}^2$' },
      { r: 52, len: 50, txt: '2× v (2/3)', t1: '4× maior!', t2: 'v = 20 m/s, R = 5 m', t3: 'a(cp) = 80 m/s²', ltx: 'Dobrar $v$: $a_{cp} = \\frac{(2v)^2}{R} = 4\\times 20 = 80\\,\\text{m/s}^2$' },
      { r: 30, len: 24, txt: 'Raio menor (3/3)', t1: 'Curva fechada', t2: 'v = 10 m/s, R = 2,5 m', t3: 'a(cp) = 40 m/s²', ltx: 'Metade do raio: $a_{cp} = \\frac{10^2}{2{,}5} = 40\\,\\text{m/s}^2$ (dobra!)' }
    ];
    function upd2() {
      const s = acpData[p2], px = 126 + s.r, vLen = p2 === 1 ? 56 : 40;
      el('m9-acp-p').setAttribute('cx', px);
      el('m9-acp-vec').setAttribute('x1', px); el('m9-acp-vec').setAttribute('x2', px - s.len + 7);
      el('m9-acp-hd').setAttribute('points', `${px - s.len},82 ${px - s.len + 10},77 ${px - s.len + 10},87`);
      el('m9-acp-v').setAttribute('x1', px); el('m9-acp-v').setAttribute('x2', px); el('m9-acp-v').setAttribute('y2', 82 - vLen);
      el('m9-acp-vhd').setAttribute('points', `${px},${82 - vLen - 6} ${px - 5},${82 - vLen + 4} ${px + 5},${82 - vLen + 4}`);
      el('m9-acp-sq').setAttribute('x', px - 8);
      el('m9-acp-lbl').textContent = s.t1; el('m9-acp-sub').textContent = s.t2; el('m9-acp-sub2').textContent = s.t3;
      el('ind-m9-acp').textContent = s.txt;
      const b = el('ltx-m9-acp'); b.innerHTML = s.ltx; mth(b);
    }
    const f2 = document.querySelector('[data-anim="m9-acp"]');
    if (f2) { f2.addEventListener('click', () => { p2 = (p2 + 1) % 3; upd2(); }); upd2(); }

    let p3 = 0;
    function upd3() {
      const deg = p3 * 60;
      el('m9-eixo-g').setAttribute('transform', `rotate(${-deg} 132 82)`);
      el('ind-m9-eixo').textContent = `${deg}° (${p3 + 1}/4)`;
      const b = el('ltx-m9-eixo');
      b.innerHTML = `Mesmo eixo ($\\Delta\\varphi = ${deg}^\\circ$): $\\omega_A = \\omega_B$ e $v_B = 2\\,v_A$`; mth(b);
    }
    const f3 = document.querySelector('[data-anim="m9-eixo"]');
    if (f3) { f3.addEventListener('click', () => { p3 = (p3 + 1) % 4; upd3(); }); upd3(); }

    let p4 = 0;
    function upd4() {
      const a = p4 * 90, b = p4 * 45;
      el('m9-cor-a').setAttribute('transform', `rotate(${a} 98 78)`);
      el('m9-cor-b').setAttribute('transform', `rotate(${b} 246 78)`);
      el('ind-m9-correia').textContent = `Passo ${p4 + 1}/4`;
      const bx = el('ltx-m9-correia');
      bx.innerHTML = `$v_A = v_B$, $R_B = 2R_A \\implies$ A girou $${a}^\\circ$ enquanto B girou $${b}^\\circ$`; mth(bx);
    }
    const f4 = document.querySelector('[data-anim="m9-correia"]');
    if (f4) { f4.addEventListener('click', () => { p4 = (p4 + 1) % 4; upd4(); }); upd4(); }
  }

  const EXDES_M9 = {
    'm9-t1': [
      { ex: 'Um carrossel completa $2$ voltas em $30\\,\\text{s}$. Calcule $T$ e $f$.' + " <br><strong>Resolução:</strong> " + '$T = 30/2 = 15\\,\\text{s}$ e $f = 1/15 \\approx 0{,}067\\,\\text{Hz}$.', ch: 'Um corpo faz $20$ voltas em $10\\,\\text{s}$. Calcule $T$ e $f$.', re: '$T = 10/20 = 0{, }50\\,\\text{s}$ e $f = 2{,}0\\,\\text{Hz}$.' },
      { ex: 'Converta $180\\,\\text{rpm}$ para $\\text{Hz}$ e $\\text{rad/s}$.' + " <br><strong>Resolução:</strong> " + '$f = 180/60 = 3\\,\\text{Hz}$; $\\omega = 2\\pi(3) = 6\\pi \\approx 18{,}8\\,\\text{rad/s}$.', ch: 'Converta $4\\,500\\,\\text{rpm}$ para $\\text{Hz}$.', re: '$f = 4500/60 = 75\\,\\text{Hz }$.' },
      { ex: 'Um ponto em $R = 0{,}15\\,\\text{m}$ tem $T = 10\\,\\text{s}$. Calcule $\\omega$ e $v$ ($\\pi = 3{,}14$).' + " <br><strong>Resolução:</strong> " + '$\\omega = 2\\pi/10 = 0{,}628\\,\\text{rad/s}$; $v = 0{,}628\\cdot 0{,}15 \\approx 0{,}094\\,\\text{m/s}$.', ch: 'Se $f = 10\\,\\text{Hz}$ e $R = 0{,}5\\,\\text{m}$, ache $v$ ($\\pi = 3{,}14$).', re: '$v = 2\\pi f R = 2(3{, }14)(10)(0{,}5) = 31{,}4\\,\\text{m/s}$.' },
      { ex: 'Qual é o período do ponteiro dos minutos de um relógio?' + " <br><strong>Resolução:</strong> " + '$1$ volta completa a cada $60\\,\\text{min} = 3\\,600\\,\\text{s}$.', ch: 'E qual é a frequência do ponteiro dos segundos em $\\text{Hz}$?', re: '$T = 60\\,\\text{s } \\implies f = 1/60\\,\\text{Hz}$.' },
      { ex: 'Uma roda de $R = 0{,}30\\,\\text{m}$ gira a $75\\,\\text{Hz}$. Ache $v$ com $\\pi = 3$.' + " <br><strong>Resolução:</strong> " + '$v = 2(3)(75)(0{,}30) = 135\\,\\text{m/s}$ ($486\\,\\text{km/h}$).', ch: 'Um rotor gira a $5\\,\\text{Hz}$ com $R = 0{,}40\\,\\text{m}$ ($\\pi = 3$). Calcule $v$.', re: '$v = 2(3)(5)(0{, }40) = 12\\,\\text{m/s}$.' }
    ],
    'm9-t2': [
      { ex: 'Um carro faz uma curva de $R = 50\\,\\text{m}$ a $20\\,\\text{m/s}$. Calcule $a_{cp}$.' + " <br><strong>Resolução:</strong> " + '$a_{cp} = 20^2/50 = 400/50 = 8{,}0\\,\\text{m/s}^2$.', ch: 'A $10\\,\\text{m/s}$ numa curva de $R = 25\\,\\text{m}$, quanto vale $a_{cp}$?', re: '$a_{cp } = 100/25 = 4{,}0\\,\\text{m/s}^2$.' },
      { ex: 'Uma centrífuga gira a $\\omega = 10\\,\\text{rad/s}$ com $R = 0{,}2\\,\\text{m}$. Ache $a_{cp}$.' + " <br><strong>Resolução:</strong> " + '$a_{cp} = \\omega^2 R = 100\\cdot 0{,}2 = 20\\,\\text{m/s}^2$.', ch: 'Se $\\omega$ dobrar para $20\\,\\text{rad/s}$ no mesmo raio, qual a nova $a_{cp}$?', re: 'Quadruplica: $a_{cp } = 4\\times 20 = 80\\,\\text{m/s}^2$.' },
      { ex: 'Por que existe aceleração no MCU se a rapidez é constante?' + " <br><strong>Resolução:</strong> " + 'Porque a direção e o sentido do vetor velocidade $\\vec{v}$ mudam a cada instante.', ch: 'Para onde aponta $\\vec{a}_{cp}$ durante todo o MCU?', re: 'Sempre radialmente para o centro da trajetória, perpendicular a $\\vec{v }$.' },
      { ex: 'Uma sonda orbita com $v = 8\\,000\\,\\text{m/s}$ e $R = 6{,}4\\times 10^6\\,\\text{m}$. Estime $a_{cp}$.' + " <br><strong>Resolução:</strong> " + '$a_{cp} = 6{,}4\\times 10^7 / 6{,}4\\times 10^6 = 10\\,\\text{m/s}^2$.', ch: 'Um ponto com $R = 2\\,\\text{m}$ sofre $a_{cp} = 18\\,\\text{m/s}^2$. Qual sua rapidez $v$?', re: '$v = \\sqrt{18\\cdot 2 } = \\sqrt{36} = 6\\,\\text{m/s}$.' },
      { ex: 'Um motor tem $f = 1\\,\\text{Hz}$ e $R = 1\\,\\text{m}$ ($\\pi = 3$). Ache $a_{cp}$.' + " <br><strong>Resolução:</strong> " + '$\\omega = 2\\pi = 6\\,\\text{rad/s} \\implies a_{cp} = 6^2(1) = 36\\,\\text{m/s}^2$.', ch: 'No mesmo raio ($1\\,\\text{m}$), se $f = 2\\,\\text{Hz}$ ($\\pi = 3$), qual $a_{cp}$?', re: '$\\omega = 12\\,\\text{rad/s } \\implies a_{cp} = 144\\,\\text{m/s}^2$.' }
    ],
    'm9-t3': [
      { ex: 'Bambolês de raios $0{,}5$, $0{,}75$ e $1{,}2\\,\\text{m}$ giram juntos (saia baiana). Compare $\\omega_1, \\omega_2, \\omega_3$.' + " <br><strong>Resolução:</strong> " + 'Por serem coaxiais (mesmo corpo rígido), $\\omega_1 = \\omega_2 = \\omega_3$.', ch: 'Qual bambolê tem maior velocidade linear $v$?', re: 'O maior ($r_3 = 1{, }2\\,\\text{m}$), pois $v = \\omega r$.' },
      { ex: 'Uma engrenagem gira a $10\\,\\text{Hz}$. Compare $v$ em $A$ ($0{,}5\\,\\text{m}$) e $B$ ($1{,}0\\,\\text{m}$).' + " <br><strong>Resolução:</strong> " + '$\\omega = 62{,}8\\,\\text{rad/s}$; $v_A = 31{,}4\\,\\text{m/s}$ e $v_B = 62{,}8\\,\\text{m/s}$ (dobro!).', ch: 'Qual é o período $T$ de rotação dos pontos $A$ e $B$?', re: 'Ambos têm o mesmo período $T = 1/10 = 0{, }10\\,\\text{s}$.' },
      { ex: 'Compare Macapá (Equador), São Paulo e Selekhard (Ártico) na rotação da Terra.' + " <br><strong>Resolução:</strong> " + 'Mesmo $T$ ($24\\,\\text{h}$) e mesmo $\\omega$; Macapá tem o maior raio ao eixo, logo maior $v$.', ch: 'Qual dessas três cidades possui menor velocidade tangencial?', re: 'Selekhard (mais próxima do polo, menor raio até o eixo de rotação).' },
      { ex: 'Um disco gira a $45\\,\\text{rpm}$. Ache $f$ em $\\text{Hz}$ e $T$ em $\\text{s}$.' + " <br><strong>Resolução:</strong> " + '$f = 45/60 = 0{,}75\\,\\text{Hz}$ e $T = 1/0{,}75 \\approx 1{,}33\\,\\text{s}$.', ch: 'Um disco de $R_B = 3 R_A$ gira no mesmo eixo. Qual a razão $v_B/v_A$?', re: '$v_B/v_A = R_B/R_A = 3$.' },
      { ex: 'Um velocímetro lê $\\omega$ do eixo calibrado p/ aro $20\\text{"}$. Trocando p/ $22\\text{"}$ e lendo $100\\,\\text{km/h}$, qual a $v$ real?' + " <br><strong>Resolução:</strong> " + '$v_{\\text{real}} = 100 \\times (22/20) = 110\\,\\text{km/h}$.', ch: 'Se a roda cair de $20\\text{"}$ p/ $18\\text{"}$ e o painel marcar $100\\,\\text{km/h}$, qual a $v$ real?', re: '$v_{\\text{real }} = 100 \\times (18/20) = 90\\,\\text{km/h}$.' }
    ],
    'm9-t4': [
      { ex: 'Duas polias $A$ ($10\\,\\text{cm}$) e $B$ ($20\\,\\text{cm}$) ligadas por correia. Se $f_A = 40\\,\\text{rpm}$, ache $f_B$.' + " <br><strong>Resolução:</strong> " + '$f_B = f_A R_A / R_B = 40\\cdot 10/20 = 20\\,\\text{rpm}$.', ch: 'Se $R_A = 15\\,\\text{cm}$, $R_B = 5\\,\\text{cm}$ e $f_A = 20\\,\\text{rpm}$, ache $f_B$.', re: '$f_B = 20\\cdot 15/5 = 60\\,\\text{rpm }$.' },
      { ex: 'Engrenagens $A$ ($32$ dentes), $B$ ($64$) e $C$ ($96$, $R_C=12\\,\\text{cm}$, $\\omega_C=6\\,\\text{rad/s}$). Ache $v_B$ e $\\omega_A$.' + " <br><strong>Resolução:</strong> " + '$v_B = v_C = 6\\cdot 12 = 72\\,\\text{cm/s}$; $\\omega_A = \\omega_C(96/32) = 18\\,\\text{rad/s}$.', ch: 'Se trocarmos $A$ por $16$ dentes (mesma $C$), qual a nova $\\omega_A$?', re: '$\\omega_A = 6\\cdot (96/16) = 36\\,\\text{rad/s }$ (dobra!).' },
      { ex: 'Um trator anda em linha reta com rodas traseiras maiores que as dianteiras. Compare $v$ e $\\omega$.' + " <br><strong>Resolução:</strong> " + 'Mesma distância linear percorrida: $v_f = v_t$, mas como $R_f < R_t$, tem-se $\\omega_f > \\omega_t$.', ch: 'Em uma bicicleta, para a roda traseira dar mais voltas por pedalada, qual coroa deve ser maior?', re: 'Coroa dianteira (D) grande e catraca traseira (T) pequena.' },
      { ex: 'Um sistema tem $A(8)$, $B(24)$ no eixo 2 com $C(8)$, engrenada em $D(24)$. Se $f_M = 13{,}5\\,\\text{Hz}$, ache $f_R$.' + " <br><strong>Resolução:</strong> " + '$f_B = f_C = 13{,}5/3 = 4{,}5\\,\\text{Hz}$; $f_D = f_R = 4{,}5/3 = 1{,}5\\,\\text{Hz}$.', ch: 'Qual é o fator total de redução desse conjunto de 4 engrenagens?', re: 'Redução de $3 \\times 3 = 9\\times$ ($f_R = f_M / 9$).' },
      { ex: 'O sentido de rotação muda na transmissão por correia aberta ou por engrenagens em contato direto?' + " <br><strong>Resolução:</strong> " + 'Por correia aberta: mesmo sentido. Por engrenagens em contato externo: sentidos opostos.', ch: 'E uma engrenagem intermediária $B$ entre $A$ e $C$ altera a razão $f_A/f_C$?', re: 'Não! Apenas mantém o sentido igual entre $A$ e $C$ ($v_A = v_B = v_C$).' }
    ]
  };

  function wireLabTabs() {
    const btns = document.querySelectorAll('.lab-sel-btn[data-lab]');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const alvo = btn.dataset.lab;
      document.querySelectorAll('[data-lab-pane]').forEach(p => { p.style.display = p.dataset.labPane === alvo ? 'block' : 'none'; });
    }));
  }

  function initLabDisco() {
    const cv = el('cv-disco'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let playing = true, theta = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-dk-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-dk-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.dkMode === 'desafio';
      el('dk-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Com $f = 2{,}0\\,\\text{Hz}$ e $R_B = 0{,}50\\,\\text{m}$ ($\\pi = 3{,}14$), calcule $v_B$ (m/s).', f: 2.0, ra: 0.25, rb: 0.50, ans: 6.28, tol: 0.15, dica: 'Use $v_B = 2\\pi f R_B$.' },
      { txt: 'Com $f = 1{,}0\\,\\text{Hz}$ e $R_B = 1{,}00\\,\\text{m}$ ($\\pi = 3{,}14$), calcule $a_{cp,B}$ (m/s²).', f: 1.0, ra: 0.50, rb: 1.00, ans: 39.48, tol: 1.0, dica: 'Primeiro ache $\\omega = 2\\pi f$, depois $a_{cp} = \\omega^2 R_B$.' },
      { txt: 'Com $f = 0{,}5\\,\\text{Hz}$, calcule o período $T$ em segundos.', f: 0.5, ra: 0.4, rb: 0.8, ans: 2.0, tol: 0.05, dica: '$T = 1/f$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('dk-f').value = curDes.f; el('dk-ra').value = curDes.ra; el('dk-rb').value = curDes.rb;
      el('dk-des-txt').innerHTML = curDes.txt; mth(el('dk-des-box'));
      el('dk-des-inp').value = ''; el('dk-des-fb').style.display = 'none';
    }
    el('dk-des-novo').addEventListener('click', novoDes);
    el('dk-des-dica').addEventListener('click', () => { if (curDes) setFb(el('dk-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('dk-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const v = parseFloat(String(el('dk-des-inp').value).replace(',', '.'));
      if (isNaN(v)) return setFb(el('dk-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(v - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m9", "desafio", true); el('dk-des-pts').textContent = `Acertos: ${pts}`; setFb(el('dk-des-fb'), 'ok', `✓ Correto! Valor ≈ ${fmt(curDes.ans, 2)}.`); }
      else setFb(el('dk-des-fb'), 'erro', `✗ Ainda não. Esperado ≈ ${fmt(curDes.ans, 2)}.`); if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m9", "desafio", false);
    });
    el('dk-pre-1').addEventListener('click', () => { el('dk-f').value = 10; el('dk-ra').value = 0.5; el('dk-rb').value = 1.0; });
    el('dk-pre-2').addEventListener('click', () => { el('dk-f').value = 0.75; el('dk-ra').value = 0.4; el('dk-rb').value = 1.2; });
    el('dk-pre-3').addEventListener('click', () => { el('dk-f').value = 0.5; el('dk-ra').value = 0.5; el('dk-rb').value = 1.2; });
    el('dk-play').addEventListener('click', () => { playing = !playing; el('dk-play').textContent = playing ? 'Pausar' : 'Continuar'; });
    el('dk-reset').addEventListener('click', () => { theta = 0; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const f = +el('dk-f').value, rA = +el('dk-ra').value, rB = +el('dk-rb').value;
      const w = 2 * Math.PI * f, T = f > 0 ? 1 / f : Infinity, vA = w * rA, vB = w * rB, acpB = w * w * rB;
      // Frequência REAL de giro (ω = 2πf, sem clamp artificial!)
      if (playing && f > 0) theta += w * dt;
      el('dk-f-val').textContent = `${fmt(f, 1)} Hz`; el('dk-ra-val').textContent = `${fmt(rA, 2)} m`; el('dk-rb-val').textContent = `${fmt(rB, 2)} m`;
      el('dk-out-w').textContent = `${fmt(w, 2)} rad/s`; el('dk-out-t').textContent = f > 0 ? `${fmt(T, f >= 10 ? 3 : 2)} s` : '∞ s';
      el('dk-out-v').textContent = `${fmt(vA, 2)} / ${fmt(vB, 2)}`; el('dk-out-acp').textContent = `${fmt(acpB, 1)} m/s²`;

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      const cx = 250, cy = 200, maxR = 152, sc = maxR / 1.5;
      ctx.fillStyle = '#E0F2FE'; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(cx, cy, rB * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(217,119,6,0.12)'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2; ctx.setLineDash([5, 4]);
      ctx.beginPath(); ctx.arc(cx, cy, rA * sc, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); ctx.setLineDash([]);
      // Rastro de movimento proporcional à frequência (ajuda a perceber rotações altas em telas de 60 Hz)
      if (playing && f >= 3) {
        const trailArc = Math.min(Math.PI * 1.4, w * 0.018);
        ctx.save();
        ctx.strokeStyle = 'rgba(0,82,107,0.32)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.arc(cx, cy, rB * sc, -theta, -(theta - trailArc), false); ctx.stroke();
        ctx.strokeStyle = 'rgba(217,119,6,0.32)'; ctx.lineWidth = 4;
        ctx.beginPath(); ctx.arc(cx, cy, rA * sc, -theta, -(theta - trailArc), false); ctx.stroke();
        ctx.restore();
      }
      const ax = cx + rA * sc * Math.cos(theta), ay = cy - rA * sc * Math.sin(theta);
      const bx = cx + rB * sc * Math.cos(theta), by = cy - rB * sc * Math.sin(theta);
      // Arco de fase φ(t)
      const phi = ((theta % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2);
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(cx, cy, 24, 0, -phi, true); ctx.stroke();
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 11px monospace'; ctx.fillText(`φ=${Math.round(phi * 180 / Math.PI)}°`, cx + 28, cy + 12);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 11.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`ω = ${fmt(w, 2)} rad/s  •  ${Math.round(f * 60)} rpm`, cx, 382);
      ctx.textAlign = 'left';
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(bx, by); ctx.stroke();
      const vAlen = Math.min(72, Math.max(14, vA * 4.5)), vBlen = Math.min(100, Math.max(18, vB * 4.5));
      arrow(ctx, ax, ay, ax - Math.sin(theta) * vAlen, ay - Math.cos(theta) * vAlen, '#D97706', 3);
      arrow(ctx, bx, by, bx - Math.sin(theta) * vBlen, by - Math.cos(theta) * vBlen, '#15803D', 3.5);
      arrow(ctx, bx, by, bx - Math.cos(theta) * Math.min(60, rB * sc * 0.6), by + Math.sin(theta) * Math.min(60, rB * sc * 0.6), '#B91C1C', 3);
      ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(cx, cy, 5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#D97706'; ctx.strokeStyle = '#FFFFFF'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(ax, ay, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(bx, by, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 13px monospace';
      ctx.fillText('A', ax + 11, ay + 4); ctx.fillText('B', bx + 11, by + 4); ctx.fillText('O', cx - 16, cy + 16);

      const gx = 520, gy = 68, gw = 385, gh = 260;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5; ctx.fillRect(gx, gy, gw, gh); ctx.strokeRect(gx, gy, gw, gh);
      arrow(ctx, gx, gy + gh, gx + gw + 10, gy + gh, '#334155', 2);
      arrow(ctx, gx, gy + gh, gx, gy - 12, '#334155', 2);
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 12px sans-serif';
      ctx.fillText('Gráfico linear: v = ω · R', gx + 14, gy - 18);
      ctx.fillText('R (m)', gx + gw - 36, gy + gh + 24);
      ctx.fillText('v (m/s)', gx - 42, gy + 4);
      const maxV = Math.max(10, w * 1.5 * 1.1);
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(gx + gw, gy + gh - (w * 1.5 / maxV) * gh); ctx.stroke();
      const pAx = gx + (rA / 1.5) * gw, pAy = gy + gh - (vA / maxV) * gh;
      const pBx = gx + (rB / 1.5) * gw, pBy = gy + gh - (vB / maxV) * gh;
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(pAx, pAy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.arc(pBx, pBy, 6.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.font = 'bold 11.5px monospace';
      var bTxt = 'B (' + fmt(rB, 2) + ', ' + fmt(vB, 1) + ')';
      var bW = ctx.measureText(bTxt).width + 10;
      var bX = Math.min(gx + gw - bW - 4, Math.max(gx + 6, pBx - bW / 2));
      var bY = Math.min(gy + gh - 8, pBy + 22);
      ctx.fillStyle = 'rgba(255,255,255,0.92)'; ctx.fillRect(bX - 4, bY - 12, bW, 16);
      ctx.fillStyle = '#475569';
      ctx.fillText(`A (${fmt(rA,2)}, ${fmt(vA,1)})`, pAx + 8, pAy + 16);
      ctx.fillText(bTxt, bX, bY);
      ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('■ a(cp) → centro', gx + 18, gy + 24);
      ctx.fillStyle = '#15803D'; ctx.fillText('■ v(B) tangente', gx + 150, gy + 24);
      wm(ctx, W, H);
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabPolias() {
    const cv = el('cv-polias'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let angA = 0, angB = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-pl-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pl-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.plMode === 'desafio';
      el('pl-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Correia: $R_A = 10\\,\\text{cm}$, $R_B = 20\\,\\text{cm}$, $f_A = 40\\,\\text{rpm}$. Calcule $f_B$ (rpm).', t: 'correia', ra: 10, rb: 20, fa: 40, ans: 20, tol: 0.5, dica: '$f_B = f_A R_A / R_B$.' },
      { txt: 'Engrenagens: $Z_A = 10$, $Z_B = 30$, $f_A = 90\\,\\text{rpm}$. Calcule $f_B$ (rpm).', t: 'engrenagem', ra: 10, rb: 30, fa: 90, ans: 30, tol: 0.5, dica: '$f_A Z_A = f_B Z_B$.' },
      { txt: 'Coaxial: $f_A = 60\\,\\text{rpm}$, $R_A = 10$, $R_B = 25$. Qual $f_B$ (rpm)?', t: 'coaxial', ra: 10, rb: 25, fa: 60, ans: 60, tol: 0.5, dica: 'No mesmo eixo, $f_B = f_A$!' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('pl-tipo').value = curDes.t; el('pl-ra').value = curDes.ra; el('pl-rb').value = curDes.rb; el('pl-fa').value = curDes.fa;
      el('pl-des-txt').innerHTML = curDes.txt; mth(el('pl-des-box'));
      el('pl-des-inp').value = ''; el('pl-des-fb').style.display = 'none';
    }
    el('pl-des-novo').addEventListener('click', novoDes);
    el('pl-des-dica').addEventListener('click', () => { if (curDes) setFb(el('pl-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('pl-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const v = parseFloat(String(el('pl-des-inp').value).replace(',', '.'));
      if (isNaN(v)) return setFb(el('pl-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(v - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m9", "desafio", true); el('pl-des-pts').textContent = `Acertos: ${pts}`; setFb(el('pl-des-fb'), 'ok', `✓ Correto! ${fmt(curDes.ans, 1)} rpm.`); }
      else setFb(el('pl-des-fb'), 'erro', `✗ Incorreto. Esperado ${fmt(curDes.ans, 1)} rpm.`);
    });
    el('pl-pre-1').addEventListener('click', () => { el('pl-tipo').value = 'correia'; el('pl-ra').value = 10; el('pl-rb').value = 20; el('pl-fa').value = 40; });
    el('pl-pre-2').addEventListener('click', () => { el('pl-tipo').value = 'engrenagem'; el('pl-ra').value = 10; el('pl-rb').value = 30; el('pl-fa').value = 60; });
    el('pl-pre-3').addEventListener('click', () => { el('pl-tipo').value = 'coaxial'; el('pl-ra').value = 12; el('pl-rb').value = 24; el('pl-fa').value = 50; });

    function drawWheel(x, y, r, ang, col, fill, teeth) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(ang);
      ctx.fillStyle = fill; ctx.strokeStyle = col; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (teeth) {
        const n = Math.max(8, Math.round(r / 4.5)); ctx.fillStyle = col;
        for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2; ctx.save(); ctx.rotate(a); ctx.fillRect(r - 2, -3.5, 7, 7); ctx.restore(); }
      }
      ctx.strokeStyle = col; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-r + 4, 0); ctx.lineTo(r - 4, 0); ctx.moveTo(0, -r + 4); ctx.lineTo(0, r - 4); ctx.stroke();
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(r - 8, 0, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fill();
    }

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const tipo = el('pl-tipo').value, rA = +el('pl-ra').value, rB = +el('pl-rb').value, fA = +el('pl-fa').value;
      const fB = tipo === 'coaxial' ? fA : fA * (rA / rB);
      const wA = 2 * Math.PI * (fA / 60), wB = 2 * Math.PI * (fB / 60);
      const vA = wA * (rA / 100), vB = wB * (rB / 100);
      angA += Math.min(wA, 6) * dt * 0.65;
      angB += (tipo === 'engrenagem' ? -1 : 1) * Math.min(wB, 6) * dt * 0.65;

      el('pl-ra-val').textContent = rA; el('pl-rb-val').textContent = rB; el('pl-fa-val').textContent = `${fA} rpm`;
      el('pl-out-fb').textContent = `${fmt(fB, 1)} rpm`; el('pl-out-rel').textContent = `${fmt(fB / fA, 2)}×`;
      el('pl-out-v').textContent = `${fmt(vA, 2)} / ${fmt(vB, 2)}`;
      el('pl-out-dir').textContent = tipo === 'engrenagem' ? 'Oposto a A' : 'Igual a A';

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      const sc = 4.2, pxA = rA * sc, pxB = rB * sc;
      if (tipo === 'coaxial') {
        const cx = 480, cy = 200;
        if (pxB >= pxA) { drawWheel(cx, cy, pxB, angB, '#00526B', '#E0F2FE', false); drawWheel(cx, cy, pxA, angA, '#D97706', 'rgba(254,243,199,0.85)', false); }
        else { drawWheel(cx, cy, pxA, angA, '#D97706', '#FEF3C7', false); drawWheel(cx, cy, pxB, angB, '#00526B', 'rgba(224,242,254,0.85)', false); }
        ctx.fillStyle = '#1E293B'; ctx.font = 'bold 14px sans-serif'; ctx.textAlign = 'center';
        ctx.fillText(`Mesmo eixo: ω(A) = ω(B) • v(B)/v(A) = ${fmt(rB / rA, 2)}`, cx, 368); ctx.textAlign = 'left';
      } else {
        const xA = 320, xB = tipo === 'engrenagem' ? xA + pxA + pxB + 8 : 650, cy = 200;
        if (tipo === 'correia') {
          const d = xB - xA, th = Math.asin(Math.max(-0.95, Math.min(0.95, (pxA - pxB) / d)));
          const tx1 = xA + pxA * Math.sin(th), ty1 = cy - pxA * Math.cos(th);
          const tx2 = xB + pxB * Math.sin(th), ty2 = cy - pxB * Math.cos(th);
          const bx1 = xA + pxA * Math.sin(th), by1 = cy + pxA * Math.cos(th);
          const bx2 = xB + pxB * Math.sin(th), by2 = cy + pxB * Math.cos(th);
          ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 4.5; ctx.beginPath();
          ctx.moveTo(tx1, ty1); ctx.lineTo(tx2, ty2);
          ctx.moveTo(bx1, by1); ctx.lineTo(bx2, by2);
          ctx.stroke();
          // Marcadores animados na correia (mostram vA = vB)
          const fase = (angA * pxA * 0.015) % 1;
          ctx.fillStyle = '#D97706';
          for (let k = 0; k < 5; k++) {
            const u = ((k / 5) + fase) % 1;
            ctx.beginPath(); ctx.arc(tx1 + (tx2 - tx1) * u, ty1 + (ty2 - ty1) * u, 3.2, 0, Math.PI * 2); ctx.fill();
            const u2 = ((k / 5) - fase + 1) % 1;
            ctx.beginPath(); ctx.arc(bx1 + (bx2 - bx1) * u2, by1 + (by2 - by1) * u2, 3.2, 0, Math.PI * 2); ctx.fill();
          }
        }
        drawWheel(xA, cy, pxA, angA, '#D97706', '#FEF3C7', tipo === 'engrenagem');
        drawWheel(xB, cy, pxB, angB, '#00526B', '#E0F2FE', tipo === 'engrenagem');
        ctx.fillStyle = '#B45309'; ctx.font = 'bold 13px monospace'; ctx.textAlign = 'center';
        ctx.fillText(`A (${rA}) • ${fA} rpm`, xA, cy + pxA + 28);
        ctx.fillStyle = '#00526B'; ctx.fillText(`B (${rB}) • ${fmt(fB, 1)} rpm`, xB, cy + pxB + 28);
        // Cartão de transmissão e torque
        const torqueGain = rB / rA;
        ctx.textAlign = 'left'; ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5;
        ctx.fillRect(28, 22, 290, 74); ctx.strokeRect(28, 22, 290, 74);
        ctx.fillStyle = '#00526B'; ctx.font = 'bold 12.5px monospace';
        ctx.fillText(`Razão: 1 : ${fmt(rB / rA, 2)}  (${fmt(fB / fA, 2)}× rpm)`, 42, 48);
        ctx.fillStyle = '#15803D'; ctx.fillText(`Torque B/A ≈ ${fmt(torqueGain, 2)}×`, 42, 74);
      }
      wm(ctx, W, H);
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabPneu() {
    const cv = el('cv-pneu'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let playing = true, ang = 0, road = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-pn-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-pn-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.pnMode === 'desafio';
      el('pn-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Calibrado p/ $20\\text{"}$, trocado p/ $22\\text{"}$, marcando $100\\,\\text{km/h}$. Qual a velocidade real?', vi: 100, d0: 20, d1: 22, ans: 110, tol: 1, dica: '$v_{\\text{real}} = v_{\\text{ind}} \\cdot (D_1/D_0)$.' },
      { txt: 'Calibrado p/ $20\\text{"}$, trocado p/ $24\\text{"}$, marcando $80\\,\\text{km/h}$. Qual a velocidade real?', vi: 80, d0: 20, d1: 24, ans: 96, tol: 1, dica: '+20% no diâmetro ⇒ +20% na velocidade real.' },
      { txt: 'Calibrado p/ $20\\text{"}$, trocado p/ $18\\text{"}$, marcando $100\\,\\text{km/h}$. Qual a velocidade real?', vi: 100, d0: 20, d1: 18, ans: 90, tol: 1, dica: 'Roda menor avança menos por volta.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('pn-vi').value = curDes.vi; el('pn-d0').value = curDes.d0; el('pn-d1').value = curDes.d1;
      el('pn-des-txt').innerHTML = curDes.txt; mth(el('pn-des-box'));
      el('pn-des-inp').value = ''; el('pn-des-fb').style.display = 'none';
    }
    el('pn-des-novo').addEventListener('click', novoDes);
    el('pn-des-dica').addEventListener('click', () => { if (curDes) setFb(el('pn-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('pn-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const v = parseFloat(String(el('pn-des-inp').value).replace(',', '.'));
      if (isNaN(v)) return setFb(el('pn-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(v - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m9", "desafio", true); el('pn-des-pts').textContent = `Acertos: ${pts}`; setFb(el('pn-des-fb'), 'ok', `✓ Correto! ${fmt(curDes.ans, 1)} km/h.`); }
      else setFb(el('pn-des-fb'), 'erro', `✗ Incorreto. Esperado ${fmt(curDes.ans, 1)} km/h.`);
    });
    el('pn-pre-1').addEventListener('click', () => { el('pn-vi').value = 100; el('pn-d0').value = 20; el('pn-d1').value = 20; });
    el('pn-pre-2').addEventListener('click', () => { el('pn-vi').value = 100; el('pn-d0').value = 20; el('pn-d1').value = 22; });
    el('pn-pre-3').addEventListener('click', () => { el('pn-vi').value = 490; el('pn-d0').value = 24; el('pn-d1').value = 24; });
    el('pn-play').addEventListener('click', () => { playing = !playing; el('pn-play').textContent = playing ? 'Pausar' : 'Continuar'; });
    el('pn-reset').addEventListener('click', () => { ang = 0; road = 0; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const vi = +el('pn-vi').value, d0 = +el('pn-d0').value, d1 = +el('pn-d1').value;
      const vr = vi * (d1 / d0), err = ((d1 - d0) / d0) * 100, vms = vr / 3.6;
      if (playing) { ang += (vi / 80) * dt * 2.2; road = (road + vr * dt * 1.1) % 60; }
      el('pn-vi-val').textContent = `${vi} km/h`; el('pn-d0-val').textContent = `${d0}"`; el('pn-d1-val').textContent = `${d1}"`;
      el('pn-out-vi').textContent = `${vi} km/h`; el('pn-out-vr').textContent = `${fmt(vr, 1)} km/h`;
      el('pn-out-err').textContent = `${err >= 0 ? '+' : ''}${fmt(err, 1)}%`;
      el('pn-out-seg').textContent = vms <= 150 ? 'Seguro' : 'RISCO!';
      el('pn-out-seg').style.color = vms <= 150 ? '#15803D' : '#B91C1C';

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      ctx.fillStyle = '#334155'; ctx.fillRect(0, 326, W, 74);
      ctx.fillStyle = '#FDE047'; for (let x = -road; x < W; x += 60) ctx.fillRect(x, 358, 30, 6);
      const cx = 290, r0 = d0 * 4.2, r1 = d1 * 4.2, cy = 326 - r1;
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 2.5; ctx.setLineDash([6, 4]);
      ctx.beginPath(); ctx.arc(cx, 326 - r0, r0, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
      ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang);
      ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(0, 0, r1, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#E2E8F0'; ctx.beginPath(); ctx.arc(0, 0, r1 * 0.68, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 4;
      for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r1 * 0.68, Math.sin(a) * r1 * 0.68); ctx.stroke(); }
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(r1 * 0.84, 0, 6, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.5; ctx.fillRect(520, 56, 400, 240); ctx.strokeRect(520, 56, 400, 240);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('VELOCÍMETRO (lê ω do eixo)', 546, 88);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 34px monospace'; ctx.fillText(`${vi} km/h`, 546, 128);
      ctx.fillStyle = '#475569'; ctx.font = 'bold 13px sans-serif'; ctx.fillText('VELOCIDADE REAL (v = ω · R)', 546, 166);
      ctx.fillStyle = vms > 150 ? '#B91C1C' : '#D97706'; ctx.font = 'bold 34px monospace'; ctx.fillText(`${fmt(vr, 1)} km/h`, 546, 206);
      // Barra de desvio percentual (erro do radar)
      const deltaKm = vr - vi;
      const eBarX = 546, eBarY = 226, eBarW = 340, eBarH = 16;
      ctx.fillStyle = '#E2E8F0'; ctx.fillRect(eBarX, eBarY, eBarW, eBarH);
      const mid = eBarX + eBarW / 2, fillW = Math.max(-eBarW / 2, Math.min(eBarW / 2, (err / 40) * (eBarW / 2)));
      ctx.fillStyle = Math.abs(err) < 0.5 ? '#15803D' : (err > 0 ? '#DC2626' : '#0284C7');
      ctx.fillRect(fillW >= 0 ? mid : mid + fillW, eBarY, Math.abs(fillW), eBarH);
      ctx.strokeStyle = '#0F172A'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(mid, eBarY - 3); ctx.lineTo(mid, eBarY + eBarH + 3); ctx.stroke();
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 12px monospace';
      ctx.fillText(`Desvio: ${deltaKm >= 0 ? '+' : ''}${fmt(deltaKm, 1)} km/h (${err >= 0 ? '+' : ''}${fmt(err, 1)}%)  •  ${fmt(vms, 1)} m/s`, 546, 272);
      wm(ctx, W, H);
      requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  const GUIAS_M9 = {
    disco: {
      titulo: 'Disco Girante ($v$ e $a_{cp}$)',
      subtitulo: 'Relações $v = \\omega R$ e $a_{cp} = \\omega^2 R$ no mesmo eixo',
      conceitos: ['Todos os pontos do disco têm a <strong>mesma</strong> frequência $f$, período $T$ e velocidade angular $\\omega$.', 'A velocidade linear $v = \\omega R$ cresce <strong>linearmente</strong> com o raio.'],
      passos: [
        { titulo: 'Configure frequência e raios', subitens: ['Ajuste $f$, $R_A$ e $R_B$ para comparar pontos no mesmo corpo rígido (mesma $\\omega$).'] },
        { titulo: 'Analise os vetores de velocidade e aceleração', subitens: ['Observe os vetores tangenciais ($\\vec{v}$) e o vetor radial centrípeto ($\\vec{a}_{cp}$) apontando para o centro.'] },
        { titulo: 'Pratique no modo <strong>Desafio</strong>', subitens: ['Calcule $v = \\omega R$ ou $a_{cp} = \\omega^2 R$ e confirme sua resposta.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Engrenagem 10 Hz, Disco 45 rpm e Saia Baiana.' }, { nome: 'Gráfico v × R', desc: 'Mostra os pontos A e B sobre a reta de inclinação $\\omega$.' }],
      dica: 'Aceleração centrípeta depende do <strong>quadrado</strong> de $v$ (e de $\\omega$)!'
    },
    polias: {
      titulo: 'Polias, Engrenagens & Coaxial',
      subtitulo: 'Transmissão de rotação sem escorregamento',
      conceitos: ['<strong>Correia / Engrenagens:</strong> $v_A = v_B \\implies f_A R_A = f_B R_B$ (e $f_A Z_A = f_B Z_B$).', '<strong>Coaxial:</strong> $f_A = f_B$ e $\\omega_A = \\omega_B$.'],
      passos: [
        { titulo: 'Escolha o tipo de acoplamento', subitens: ['Alterne entre correia aberta, cruzada e engrenagens/contato externo.'] },
        { titulo: 'Ajuste raios e frequência de entrada', subitens: ['Varie $R_A$, $R_B$ e $f_A$ acompanhando o sentido de giro e a razão $f_B/f_A = R_A/R_B$.'] }
      ],
      interacoes: [{ nome: 'Seletor de acoplamento', desc: 'Alterna entre correia, engrenagens e coaxial.' }, { nome: 'Modo Desafio', desc: 'Testa o cálculo de $f_B$ nos três casos.' }],
      dica: 'Engrenagens externas em contato sempre invertem o sentido de rotação.'
    },
    pneu: {
      titulo: 'Velocímetro & Troca de Aro',
      subtitulo: 'Efeito do raio real na velocidade linear e no limite do pneu',
      conceitos: ['O velocímetro mede $\\omega$ do eixo calibrado para o diâmetro original $D_0$.', 'Com aro maior ($D_1 > D_0$), a velocidade real supera a indicada por $D_1/D_0$.'],
      passos: [
        { titulo: 'Compare aro original e instalado', subitens: ['Observe o contorno tracejado (aro original) versus o pneu atual para visualizar a mudança no raio efetivo $R$.'] },
        { titulo: 'Teste o caso extremo', subitens: ['Carregue o preset <strong>McLaren F1 LM</strong> e verifique o limite tangencial de $150\\,\\text{m/s}$.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Original 20", Troca 22" e McLaren F1 LM.' }, { nome: 'Alerta de segurança', desc: 'Sinaliza risco se $v > 150\\,\\text{m/s}$.' }],
      dica: 'Trocar o pneu por um $10\\%$ maior faz o carro andar $10\\%$ mais rápido do que o painel mostra.'
    }
  };

  function init() {
    initConceitoM9();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M9);
    wireLabTabs(); initLabDisco(); initLabPolias(); initLabPneu();
    document.querySelectorAll('[data-lab-guia]').forEach(btn => btn.addEventListener('click', () => {
      const g = GUIAS_M9[btn.dataset.labGuia];
      if (g && window.CFIS && window.CFIS.abrirGuiaBancada) window.CFIS.abrirGuiaBancada(g);
    }));
  }
  if (window.CFIS && window.CFIS.aoMudarTema) { window.CFIS.aoMudarTema(function () { document.querySelectorAll(".lab-hero-stage input[type=range]").forEach(function (inp) { inp.dispatchEvent(new Event("input")); }); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
