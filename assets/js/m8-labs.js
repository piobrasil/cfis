/* =========================================================================
   CFIS — M8 Laboratórios, Animações Conceituais, Exemplos/Desafios & Guias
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
  function wireLabTabs() {
    const btns = document.querySelectorAll('.lab-sel-btn[data-lab]');
    btns.forEach(btn => btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const alvo = btn.dataset.lab;
      document.querySelectorAll('[data-lab-pane]').forEach(p => { p.style.display = p.dataset.labPane === alvo ? 'block' : 'none'; });
    }));
  }

  function initConceitoM8() {
    let p1 = 0;
    const d1 = [
      { cx: 100, cy: 96, lbl: 'F = 20 N → Parado', txt: '20 N (1/3)', ltx: 'Regime estático: $F = 20\\,\\text{N} < 50\\,\\text{N} \\implies F_{at} = 20\\,\\text{N}$' },
      { cx: 160, cy: 48, lbl: 'F = 50 N → Iminência!', txt: '50 N (2/3)', ltx: 'Iminência: $F = \\mu_e N = 50\\,\\text{N}$ (pico do atrito estático!)' },
      { cx: 212, cy: 80, lbl: 'F = 60 N → Deslizando!', txt: '60 N (3/3)', ltx: 'Cinético: $F_{at} = \\mu_c N = 30\\,\\text{N}$, logo $a = 3{,}0\\,\\text{m/s}^2$' }
    ];
    function upd1() {
      const s = d1[p1];
      el('m8-at-pt').setAttribute('cx', s.cx); el('m8-at-pt').setAttribute('cy', s.cy);
      el('m8-at-lbl').textContent = s.lbl; el('ind-m8-atrito').textContent = s.txt;
      const b = el('ltx-m8-atrito'); b.innerHTML = s.ltx; mth(b);
    }
    const f1 = document.querySelector('[data-anim="m8-atrito"]');
    if (f1) { f1.addEventListener('click', () => { p1 = (p1 + 1) % 3; upd1(); }); upd1(); }

    let p2 = 0;
    const d2 = [
      { ang: 'θ = 37° (sen=0,6; cos=0,8)', txt: '37° (1/3)', ltx: '$\\theta = 37^\\circ$: $P_x = 0{,}6\\,mg$ e $N = P_y = 0{,}8\\,mg$' },
      { ang: 'θ = 30° (sen=0,5; cos=0,87)', txt: '30° (2/3)', ltx: '$\\theta = 30^\\circ$: $P_x = 0{,}5\\,mg$ e $N = P_y = 0{,}87\\,mg$' },
      { ang: 'θ = 53° (sen=0,8; cos=0,6)', txt: '53° (3/3)', ltx: '$\\theta = 53^\\circ$: $P_x = 0{,}8\\,mg$ e $N = P_y = 0{,}6\\,mg$ (muito íngreme!)' }
    ];
    function upd2() {
      const s = d2[p2];
      el('m8-pl-ang').textContent = s.ang; el('ind-m8-plano').textContent = s.txt;
      const b = el('ltx-m8-plano'); b.innerHTML = s.ltx; mth(b);
    }
    const f2 = document.querySelector('[data-anim="m8-plano"]');
    if (f2) { f2.addEventListener('click', () => { p2 = (p2 + 1) % 3; upd2(); }); upd2(); }

    let p3 = 0;
    const d3 = [
      { deg: 10, x2: 278, y2: 96, gx: 172, gy: 115, tit: 'θ = 10° < limite → Em repouso', col: '#15803D', txt: '10° (1/3)', ltx: '$\\tan 10^\\circ = 0{,}18 < \\mu_e (0{,}40) \\implies$ <strong>parado</strong>' },
      { deg: 22, x2: 266, y2: 53, gx: 166, gy: 93, tit: 'θ ≈ 21,8° = limite → Iminência!', col: '#D97706', txt: '21,8° (2/3)', ltx: '$\\tan 21{,}8^\\circ \\approx 0{,}40 = \\mu_e \\implies$ <strong>prestes a deslizar!</strong>' },
      { deg: 37, x2: 238, y2: 18, gx: 130, gy: 86, tit: 'θ = 37° > limite → Deslizando!', col: '#B91C1C', txt: '37° (3/3)', ltx: '$\\tan 37^\\circ = 0{,}75 > \\mu_e (0{,}40) \\implies$ <strong>acelera descendo!</strong>' }
    ];
    function upd3() {
      const s = d3[p3];
      el('m8-lm-line').setAttribute('x2', s.x2); el('m8-lm-line').setAttribute('y2', s.y2);
      el('m8-lm-grp').setAttribute('transform', `translate(${s.gx},${s.gy}) rotate(${-s.deg})`);
      el('m8-lm-tit').textContent = s.tit; el('m8-lm-tit').setAttribute('fill', s.col);
      el('ind-m8-limite').textContent = s.txt;
      const b = el('ltx-m8-limite'); b.innerHTML = s.ltx; mth(b);
    }
    const f3 = document.querySelector('[data-anim="m8-limite"]');
    if (f3) { f3.addEventListener('click', () => { p3 = (p3 + 1) % 3; upd3(); }); upd3(); }

    let p4 = 0;
    function upd4() {
      if (p4 === 0) {
        el('m8-od-poly').setAttribute('points', '168,128 312,128 312,38');
        el('m8-od-poly').setAttribute('fill', '#FEE2E2'); el('m8-od-poly').setAttribute('stroke', '#B91C1C');
        el('m8-od-tit').textContent = 'Rampa Íngreme (37°)'; el('m8-od-tit').setAttribute('fill', '#B91C1C');
        el('m8-od-sub').textContent = 'Esforço Pₓ = 60% do peso!'; el('ind-m8-ods10').textContent = '37° (1/2)';
        const b = el('ltx-m8-ods10'); b.innerHTML = 'Sem norma ($37^\\circ$): $P_x = 0{,}60\\,P$ (inviável p/ cadeira de rodas)'; mth(b);
      } else {
        el('m8-od-poly').setAttribute('points', '56,128 312,128 312,106');
        el('m8-od-poly').setAttribute('fill', '#DCFCE7'); el('m8-od-poly').setAttribute('stroke', '#15803D');
        el('m8-od-tit').textContent = 'Rampa Acessível NBR 9050 (4,8°)'; el('m8-od-tit').setAttribute('fill', '#15803D');
        el('m8-od-sub').textContent = 'Esforço Pₓ = 8,3% do peso (7× menor!)'; el('ind-m8-ods10').textContent = '4,8° (2/2)';
        const b = el('ltx-m8-ods10'); b.innerHTML = 'NBR 9050 ($i \\le 8{,}33\\%$): $P_x \\approx 0{,}083\\,P$ (acessível e segura!)'; mth(b);
      }
    }
    const f4 = document.querySelector('[data-anim="m8-ods10"]');
    if (f4) { f4.addEventListener('click', () => { p4 = 1 - p4; upd4(); }); upd4(); }
  }

  const EXDES_M8 = {
    'm8-t1': [
      { ex: 'Bloco de $10\\,\\text{kg}$ ($\\mu_e = 0{,}5$, $\\mu_c = 0{,}3$, $g = 10$). Qual $F_{at}$ para $F = 20\\,\\text{N}$?' + " <br><strong>Resolução:</strong> " + '$F_{at,e,\\max} = 50\\,\\text{N}$. Como $20 < 50$, o bloco fica parado e $F_{at} = 20\\,\\text{N}$.', ch: 'No mesmo bloco, qual a aceleração se aplicarmos $F = 60\\,\\text{N}$?', re: 'Vence o atrito! $F_{at,c } = 30\\,\\text{N} \\implies a = (60-30)/10 = 3\\,\\text{m/s}^2$.' },
      { ex: 'Caixa de $40\\,\\text{kg}$ recebe $160\\,\\text{N}$ ao longo de $9\\,\\text{m}$ ($\\mu_c = 0{,}2$, $g = 10$). Ache $v_f$.' + " <br><strong>Resolução:</strong> " + '$F_{at} = 80\\,\\text{N}$; $a = 80/40 = 2\\,\\text{m/s}^2$; $v^2 = 2(2)(9) = 36 \\implies v = 6\\,\\text{m/s}$.', ch: 'Um bloco desliza a $20\\,\\text{m/s}$ sobre piso áspero ($\\mu_c = 0{,}4$, $g=10$). Que distância percorre até parar?', re: '$a = -4\\,\\text{m/s }^2$; $d = 20^2/(2\\cdot 4) = 50\\,\\text{m}$.' },
      { ex: 'Carro de $1\\,000\\,\\text{kg}$ a $72\\,\\text{km/h}$ freia em $50\\,\\text{m}$ ($g=10$). Ache $F_{at}$, $t$ e $\\mu$.' + " <br><strong>Resolução:</strong> " + '$a = -4\\,\\text{m/s}^2 \\implies F_{at} = 4\\,000\\,\\text{N}$, $t = 5\\,\\text{s}$ e $\\mu = 0{,}4$.', ch: 'Qual a aceleração máxima de uma caminhonete para que uma caixa ($\\mu_e = 0{,}4$) não escorregue?', re: '$a_{\\max } = \\mu_e g = 0{,}4\\cdot 10 = 4{,}0\\,\\text{m/s}^2$.' },
      { ex: 'Bloco de $3\\,\\text{kg}$ pressionado contra parede vertical ($\\mu_c = 0{,}15$, $g=10$). Qual $F$ mantém descida em MRU?' + " <br><strong>Resolução:</strong> " + '$\\mu_c F = P \\implies 0{,}15 F = 30 \\implies F = 200\\,\\text{N}$.', ch: 'Se $F = 20\\,\\text{N}$ gera $a = 3\\,\\text{m/s}^2$ com $F_{at} = 8\\,\\text{N}$, qual a massa $m$?', re: '$20 - 8 = 3m \\implies m = 4\\,\\text{kg }$.' },
      { ex: 'Por que $\\mu_e$ é normalmente maior que $\\mu_c$?' + " <br><strong>Resolução:</strong> " + 'Porque romper o intertravamento microscópico em repouso exige mais força do que manter o deslizamento.', ch: 'Aumentar o peso de uma carga na carroceria melhora a aceleração máxima sem escorregar?', re: 'Não! Pois $a_{\\max } = \\mu_e g$ independe da massa; é melhor aumentar $\\mu_e$ (manta de borracha).' }
    ],
    'm8-t2': [
      { ex: 'Rampa lisa de $37^\\circ$ ($\\sin=0{,}6$), $m = 1\\,\\text{kg}$, $L = 12\\,\\text{m}$ ($g=10$). Ache $a$ e o tempo $t$.' + " <br><strong>Resolução:</strong> " + '$a = g\\sin 37^\\circ = 6\\,\\text{m/s}^2$; $12 = 3t^2 \\implies t = 2\\,\\text{s}$.', ch: 'Um carregador ergue $400\\,\\text{N}$ a $h = 1{,}5\\,\\text{m}$ usando rampa lisa de $L = 3{,}0\\,\\text{m}$. Qual a força mínima?', re: '$\\sin\\theta = 1{, }5/3 = 0{,}5 \\implies F = 400\\cdot 0{,}5 = 200\\,\\text{N}$.' },
      { ex: 'Um corpo de $50\\,\\text{kg}$ sobe rampa lisa ($\\sin\\theta = 0{,}6$) com $a = 2\\,\\text{m/s}^2$. Ache $F$.' + " <br><strong>Resolução:</strong> " + '$F - 300 = 50(2) \\implies F = 400\\,\\text{N}$.', ch: 'Se o mesmo corpo subir a velocidade constante ($a=0$), qual será $F$?', re: '$F = P_x = 500\\cdot 0{, }6 = 300\\,\\text{N}$.' },
      { ex: 'Qual a leitura de uma balança inclinada sob um peso de $100\\,\\text{N}$ a $37^\\circ$ ($\\cos=0{,}8$)?' + " <br><strong>Resolução:</strong> " + 'A balança lê a Normal: $N = P\\cos 37^\\circ = 100\\cdot 0{,}8 = 80\\,\\text{N}$.', ch: 'Para $\\theta = 60^\\circ$ ($\\cos=0{,}5$), quanto marcaria essa mesma balança?', re: '$N = 100\\cdot 0{, }5 = 50\\,\\text{N}$.' },
      { ex: 'Numa rampa de $37^\\circ$ com $50\\,\\text{kg}$ e $\\mu_c = 0{,}30$ ($g=10$), calcule $F_{at,c}$.' + " <br><strong>Resolução:</strong> " + '$N = 500(0{,}8) = 400\\,\\text{N} \\implies F_{at,c} = 0{,}30(400) = 120\\,\\text{N}$.', ch: 'Qual a aceleração resultante descendo essa rampa de $37^\\circ$?', re: '$P_x = 300\\,\\text{N }$; $a = (300 - 120)/50 = 3{,}6\\,\\text{m/s}^2$.' },
      { ex: 'A aceleração de descida sem atrito depende da massa do bloco?' + " <br><strong>Resolução:</strong> " + 'Não! $a = g\\sin\\theta$ vale para qualquer massa.', ch: 'Qual a velocidade final na base de $12\\,\\text{m}$ da rampa acima ($a = 3{,}6\\,\\text{m/s}^2$)?', re: '$v = \\sqrt{2(3{, }6)(12)} = \\sqrt{86{,}4} \\approx 9{,}3\\,\\text{m/s}$.' }
    ],
    'm8-t3': [
      { ex: 'Um bloco começa a escorregar quando a rampa atinge $60^\\circ$. Qual é $\\mu_e$?' + " <br><strong>Resolução:</strong> " + '$\\mu_e = \\tan 60^\\circ = \\sqrt{3} \\approx 1{,}73$.', ch: 'Se um bloco entra em iminência em $\\theta = 45^\\circ$, quanto vale $\\mu_e$?', re: '$\\mu_e = \\tan 45^\\circ = 1{, }00$.' },
      { ex: 'Para a SP1 ($\\mu_e = 0{,}40$, $\\theta = 37^\\circ$), o bloco parte sozinho do repouso?' + " <br><strong>Resolução:</strong> " + '$\\tan 37^\\circ = 0{,}75 > 0{,}40$ (ou $P_x = 300 > F_{at,e,\\max} = 160$): <strong>sim, desliza!</strong>', ch: 'Qual é o ângulo limite aproximado para $\\mu_e = 0{,}40$?', re: '$\\theta_{\\lim } = \\arctan(0{,}40) \\approx 21{,}8^\\circ$.' },
      { ex: 'Por que a massa se cancela na fórmula $\\mu_e = \\tan\\theta_{\\lim}$?' + " <br><strong>Resolução:</strong> " + 'Porque tanto $P_x = mg\\sin\\theta$ quanto $F_{at,e,\\max} = \\mu_e mg\\cos\\theta$ são proporcionais a $mg$.', ch: 'E se dobrarmos a gravidade (ex.: em outro planeta), $\\theta_{\\lim}$ muda?', re: 'Não! A gravidade $g$ também se cancela na igualdade.' },
      { ex: 'Um material tem $\\mu_e = 0{,}75$. Até que ângulo aproximado o bloco permanece em repouso?' + " <br><strong>Resolução:</strong> " + '$\\theta_{\\lim} = \\arctan(0{,}75) \\approx 37^\\circ$.', ch: 'Para $\\theta = 30^\\circ$ ($\\tan 30^\\circ \\approx 0{,}58$) e $\\mu_e = 0{,}60$, o bloco escorrega?', re: 'Não! $0{, }58 < 0{,}60$ (fica em repouso).' },
      { ex: 'Bloco $A$ ($2\\,\\text{kg}$) e $B$ ($1\\,\\text{kg}$) unidos no horizontal sob $F = 18\\,\\text{N}$ em MRU. Ache $\\mu$ e $T$.' + " <br><strong>Resolução:</strong> " + '$\\mu = 18/(30) = 0{,}60$; $T = \\mu m_A g = 12\\,\\text{N}$.', ch: 'No sistema polia (bloco $A$ $3\\,\\text{kg}$ pendurado, $B$ $10\\,\\text{kg}$ na mesa) em MRU, ache $\\mu_c$.', re: '$\\mu_c (100) = 30 \\implies \\mu_c = 0{, }30$.' }
    ],
    'm8-t4': [
      { ex: 'Uma rampa acessível vence $h = 1{,}0\\,\\text{m}$ com inclinação de $8{,}33\\%$. Qual o comprimento horizontal $c$?' + " <br><strong>Resolução:</strong> " + '$c = 1{,}0 / 0{,}0833 \\approx 12\\,\\text{m}$.', ch: 'Qual a vantagem mecânica aproximada dessa rampa em relação a erguer verticalmente?', re: 'Cerca de $12\\times$ menos força ($F \\approx P/12$).' },
      { ex: 'Comparando uma rampa de $37^\\circ$ e outra de $4{,}8^\\circ$, quanto cai a componente $P_x$?' + " <br><strong>Resolução:</strong> " + 'De $0{,}60P$ para $0{,}083P$ — redução de mais de $7\\times$!', ch: 'Em um edifício, por que não construir uma rampa de $30^\\circ$ para cadeirantes?', re: 'Porque exigiria metade do peso em força contínua ($0{, }5P$), tornando-a insegura e inacessível.' },
      { ex: 'Na SP1 (rampa $37^\\circ$, $12\\,\\text{m}$, $\\mu_c=0{,}3$), $v_{\\text{base}} \\approx 9{,}3\\,\\text{m/s} > 8\\,\\text{m/s}$. Como resolver?' + " <br><strong>Resolução:</strong> " + 'Reduzindo o ângulo $\\theta$ ou revestindo a rampa para aumentar $\\mu_c$.', ch: 'Qual aceleração máxima $a$ mantém $v \\le 8\\,\\text{m/s}$ em $12\\,\\text{m}$?', re: '$a \\le v^2/(2L) = 64/24 \\approx 2{, }67\\,\\text{m/s}^2$.' },
      { ex: 'Por que pisos de rampas acessíveis exigem material antiderrapante (alto $\\mu_e$)?' + " <br><strong>Resolução:</strong> " + 'Para impedir escorregamento tanto de pedestres quanto de pneus de cadeiras de rodas em dias úmidos.', ch: 'Numa rampa com umidade, $\\mu_e$ costuma aumentar ou diminuir?', re: 'Diminuir, exigindo margem de segurança extra no projeto.' },
      { ex: 'Qual norma brasileira define a inclinação máxima de rampas acessíveis?' + " <br><strong>Resolução:</strong> " + 'ABNT NBR 9050 — inclinação máxima de $8{,}33\\%$ ($\\approx 4{,}8^\\circ$), reduzindo o esforço $P_x$ em rampas.', ch: 'Num plano inclinado liso, $m_1 = 3\\,\\text{kg}$ ($30^\\circ$) e $m_2 = 2\\,\\text{kg}$ pendurado. Ache $a$ e $T$.', re: '$P_2 = 20\\,\\text{N }$, $P_{1x} = 15\\,\\text{N} \\implies a = 5/5 = 1\\,\\text{m/s}^2$ e $T = 18\\,\\text{N}$.' }
    ]
  };

  function initLabAtrito() {
    const cv = el('cv-atrito'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let pts = 0, curDes = null, bx = 0, last = performance.now();
    document.querySelectorAll('[data-at8-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-at8-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.at8Mode === 'desafio'; el('at8-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Bloco $10\\,\\text{kg}$ ($\\mu_e=0{,}5$, $\\mu_c=0{,}3$, $g=10$), $F = 20\\,\\text{N}$. Quanto vale $F_{at}$ (N)?', m: 10, f: 20, ue: 0.5, uc: 0.3, ans: 20, tol: 0.5, dica: 'Como $20 < \\mu_e N = 50$, está parado: $F_{at} = F$.' },
      { txt: 'Mesmo bloco ($10\\,\\text{kg}$, $\\mu_e=0{,}5$, $\\mu_c=0{,}3$), $F = 60\\,\\text{N}$. Qual $a$ (m/s²)?', m: 10, f: 60, ue: 0.5, uc: 0.3, ans: 3, tol: 0.1, dica: '$a = (F - \\mu_c N)/m$.' },
      { txt: 'Bloco $20\\,\\text{kg}$ ($\\mu_e=0{,}4$, $\\mu_c=0{,}2$), $F = 100\\,\\text{N}$. Quanto vale $F_{at,c}$ (N)?', m: 20, f: 100, ue: 0.4, uc: 0.2, ans: 40, tol: 0.5, dica: '$F_{at,c} = 0{,}2\\cdot 200$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('at8-m').value = curDes.m; el('at8-f').value = curDes.f; el('at8-ue').value = curDes.ue; el('at8-uc').value = curDes.uc;
      el('at8-des-txt').innerHTML = curDes.txt; mth(el('at8-des-box'));
      el('at8-des-inp').value = ''; el('at8-des-fb').style.display = 'none';
    }
    el('at8-des-novo').addEventListener('click', novoDes);
    el('at8-des-dica').addEventListener('click', () => { if (curDes) setFb(el('at8-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('at8-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('at8-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('at8-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", true); el('at8-des-pts').textContent = `Acertos: ${pts}`; setFb(el('at8-des-fb'), 'ok', `✓ Correto! ${fmt(curDes.ans, 1)}.`); }
      else setFb(el('at8-des-fb'), 'erro', `✗ Ainda não. Esperado ${fmt(curDes.ans, 1)}.`); if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", false);
    });
    el('at8-pre-1').addEventListener('click', () => { el('at8-m').value = 10; el('at8-f').value = 20; el('at8-ue').value = 0.5; el('at8-uc').value = 0.3; });
    el('at8-pre-2').addEventListener('click', () => { el('at8-m').value = 10; el('at8-f').value = 50; el('at8-ue').value = 0.5; el('at8-uc').value = 0.3; });
    el('at8-pre-3').addEventListener('click', () => { el('at8-m').value = 10; el('at8-f').value = 60; el('at8-ue').value = 0.5; el('at8-uc').value = 0.3; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const m = +el('at8-m').value, F = +el('at8-f').value, ue = +el('at8-ue').value, uc = Math.min(ue, +el('at8-uc').value);
      const N = m * 10, lim = ue * N, fcin = uc * N;
      let est = 'Repouso', fat = F, a = 0;
      if (Math.abs(F - lim) < 1 && F > 0) { est = 'Iminência!'; fat = lim; }
      else if (F > lim) { est = 'Deslizando'; fat = fcin; a = (F - fcin) / m; bx = (bx + a * dt * 28) % 180; }
      else bx = 0;

      el('at8-m-val').textContent = `${m} kg`; el('at8-f-val').textContent = `${F} N`; el('at8-ue-val').textContent = fmt(ue, 2); el('at8-uc-val').textContent = fmt(uc, 2);
      el('at8-out-est').textContent = est; el('at8-out-est').style.color = est === 'Deslizando' ? '#B91C1C' : (est === 'Iminência!' ? '#D97706' : '#15803D');
      el('at8-out-fat').textContent = `${fmt(fat, 1)} N`; el('at8-out-lim').textContent = `${fmt(lim, 1)} N`; el('at8-out-a').textContent = `${fmt(a, 2)} m/s²`;

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(28, 286, 400, 34);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(28, 286); ctx.lineTo(428, 286); ctx.stroke();
      // Rugosidade visual proporcional a μₑ
      const toothH = 3 + ue * 8;
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.5; ctx.beginPath();
      for (let rx = 34; rx < 424; rx += 14) { ctx.moveTo(rx, 286); ctx.lineTo(rx + 6, 286 + toothH); ctx.lineTo(rx + 12, 286); }
      ctx.stroke();
      const xB = 110 + bx;
      ctx.fillStyle = '#FEF3C7'; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3; ctx.fillRect(xB, 210, 96, 76); ctx.strokeRect(xB, 210, 96, 76);
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 16px monospace'; ctx.textAlign = 'center'; ctx.fillText(`${m} kg`, xB + 48, 254); ctx.textAlign = 'left';
      // Vetores verticais P e N
      arrow(ctx, xB + 48, 210, xB + 48, 152, '#0284C7', 3);
      arrow(ctx, xB + 48, 286, xB + 48, 344, '#64748B', 3);
      ctx.fillStyle = '#0284C7'; ctx.font = 'bold 11px monospace'; ctx.fillText(`N=${N}N`, xB + 56, 162);
      ctx.fillStyle = '#475569'; ctx.fillText(`P=${N}N`, xB + 56, 338);
      if (F > 0) { arrow(ctx, xB + 96, 248, xB + 96 + Math.min(100, 20 + F * 0.45), 248, '#00526B', 4); ctx.fillStyle = '#00526B'; ctx.font = 'bold 12px monospace'; ctx.fillText(`F=${F}N`, xB + 102, 236); }
      if (fat > 0) { arrow(ctx, xB, 274, xB - Math.min(80, 16 + fat * 0.45), 274, '#B91C1C', 4); ctx.fillStyle = '#B91C1C'; ctx.font = 'bold 12px monospace'; ctx.fillText(`Fₐₜ=${fmt(fat, 0)}N`, Math.max(24, xB - 76), 262); }

      const gx = 500, gy = 68, gw = 400, gh = 260;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(gx, gy, gw, gh); ctx.strokeRect(gx, gy, gw, gh);
      const maxX = Math.max(200, lim * 1.4), maxY = Math.max(100, lim * 1.25);
      const pxL = gx + (lim / maxX) * gw, pyL = gy + gh - (lim / maxY) * gh, pyC = gy + gh - (fcin / maxY) * gh;
      // Regiões sombreadas Estático vs Cinético
      ctx.fillStyle = 'rgba(21,128,61,0.08)'; ctx.fillRect(gx, gy, pxL - gx, gh);
      ctx.fillStyle = 'rgba(185,28,28,0.06)'; ctx.fillRect(pxL, gy, gx + gw - pxL, gh);
      ctx.fillStyle = '#15803D'; ctx.font = 'bold 10.5px sans-serif'; ctx.fillText('ESTÁTICO', gx + 8, gy + 16);
      ctx.fillStyle = '#B91C1C'; ctx.fillText('CINÉTICO', Math.min(gx + gw - 62, pxL + 8), gy + 16);
      arrow(ctx, gx, gy + gh, gx + gw + 12, gy + gh, '#334155', 2); arrow(ctx, gx, gy + gh, gx, gy - 12, '#334155', 2);
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 12px sans-serif'; ctx.fillText('Gráfico Fₐₜ × F', gx + 14, gy - 18);
      ctx.fillText('F (N)', gx + gw - 30, gy + gh + 24); ctx.fillText('Fₐₜ (N)', gx - 48, gy + 4);
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.5; ctx.setLineDash([4, 4]);
      ctx.beginPath(); ctx.moveTo(gx, pyL); ctx.lineTo(pxL, pyL); ctx.moveTo(pxL, gy + gh); ctx.lineTo(pxL, pyC); ctx.stroke(); ctx.setLineDash([]);
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(gx, gy + gh); ctx.lineTo(pxL, pyL); ctx.lineTo(pxL, pyC); ctx.lineTo(gx + gw, pyC); ctx.stroke();
      const ptX = gx + Math.min(gw, (F / maxX) * gw), ptY = gy + gh - Math.min(gh, (fat / maxY) * gh);
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(ptX, ptY, 7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#475569'; ctx.font = '11px monospace'; ctx.fillText(`(${F}, ${fmt(fat, 0)})`, Math.min(gx + gw - 70, ptX + 8), Math.max(gy + 16, ptY - 8));
      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabRampa() {
    const cv = el('cv-rampa'); if (!cv) return;
    const W = 960, H = 400, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let running = false, s = 0, v = 0, last = performance.now(), pts = 0, curDes = null;
    document.querySelectorAll('[data-rp-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-rp-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.rpMode === 'desafio'; el('rp-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'SP1: $37^\\circ$ ($\\sin=0{,}6$, $\\cos=0{,}8$), $\\mu_c = 0{,}30$, $g = 10$. Calcule $a$ (m/s²).', th: 37, ue: 0.4, uc: 0.3, ans: 3.6, tol: 0.15, dica: '$a = g(\\sin\\theta - \\mu_c\\cos\\theta)$.' },
      { txt: 'Rampa lisa ($\\mu=0$) a $30^\\circ$. Qual a aceleração $a$ (m/s²)?', th: 30, ue: 0, uc: 0, ans: 5.0, tol: 0.1, dica: '$a = g\\sin 30^\\circ$.' },
      { txt: 'Para $\\mu_e = 0{,}50$, qual o ângulo limite aproximado em graus?', th: 27, ue: 0.5, uc: 0.3, ans: 26.6, tol: 1.0, dica: '$\\theta_{\\lim} = \\arctan(0{,}50)$.' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('rp-th').value = curDes.th; el('rp-ue').value = curDes.ue; el('rp-uc').value = curDes.uc;
      el('rp-des-txt').innerHTML = curDes.txt; mth(el('rp-des-box'));
      el('rp-des-inp').value = ''; el('rp-des-fb').style.display = 'none';
    }
    el('rp-des-novo').addEventListener('click', novoDes);
    el('rp-des-dica').addEventListener('click', () => { if (curDes) setFb(el('rp-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('rp-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('rp-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('rp-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", true); el('rp-des-pts').textContent = `Acertos: ${pts}`; setFb(el('rp-des-fb'), 'ok', `✓ Correto! ${fmt(curDes.ans, 2)}.`); }
      else setFb(el('rp-des-fb'), 'erro', `✗ Ainda não. Esperado ${fmt(curDes.ans, 2)}.`); if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", false);
    });
    el('rp-pre-1').addEventListener('click', () => { el('rp-th').value = 37; el('rp-ue').value = 0.4; el('rp-uc').value = 0.3; s = 0; v = 0; running = false; });
    el('rp-pre-2').addEventListener('click', () => { el('rp-th').value = 22; el('rp-ue').value = 0.4; el('rp-uc').value = 0.3; s = 0; v = 0; running = false; });
    el('rp-pre-3').addEventListener('click', () => { el('rp-th').value = 5; el('rp-ue').value = 0.4; el('rp-uc').value = 0.3; s = 0; v = 0; running = false; });
    el('rp-play').addEventListener('click', () => { s = 0; v = 0; running = true; });
    el('rp-reset').addEventListener('click', () => { s = 0; v = 0; running = false; });

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const thDeg = +el('rp-th').value, th = thDeg * Math.PI / 180;
      const ue = +el('rp-ue').value, uc = Math.min(ue, +el('rp-uc').value);
      const lim = Math.atan(ue) * 180 / Math.PI, g = 10, L = 12;
      const slides = Math.tan(th) > ue;
      const a = slides ? Math.max(0, g * (Math.sin(th) - uc * Math.cos(th))) : 0;
      const vBase = Math.sqrt(2 * a * L);
      if (running && slides) { v += a * dt; s += v * dt; if (s >= L) { s = L; running = false; } }
      el('rp-th-val').textContent = `${thDeg}°`; el('rp-ue-val').textContent = fmt(ue, 2); el('rp-uc-val').textContent = fmt(uc, 2);
      el('rp-out-lim').textContent = `${fmt(lim, 1)}°`; el('rp-out-a').textContent = `${fmt(a, 2)} m/s²`;
      el('rp-out-v').textContent = `${fmt(vBase, 2)} m/s`;
      el('rp-out-seg').textContent = vBase <= 8 ? 'Seguro' : 'Acima!'; el('rp-out-seg').style.color = vBase <= 8 ? '#15803D' : '#B91C1C';

      ctx.clearRect(0, 0, W, H); ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);
      const lenPx = 420, x0 = 140, y0 = 330, xTop = x0 + lenPx * Math.cos(th), yTop = y0 - lenPx * Math.sin(th);
      const limRad = lim * Math.PI / 180;
      ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xTop, y0); ctx.lineTo(xTop, yTop); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Linha tracejada do ângulo limite θ_lim = arctan(μₑ) (desenhada SOBRE a rampa!)
      ctx.save(); ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.6; ctx.setLineDash([7, 5]);
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x0 + 275 * Math.cos(limRad), y0 - 275 * Math.sin(limRad)); ctx.stroke(); ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(255,251,235,0.94)';
      const limLbl = `θₗᵢₘ=${fmt(lim, 1)}°`;
      ctx.font = 'bold 11.5px monospace';
      const limW = ctx.measureText(limLbl).width + 10;
      const limX = x0 + 278 * Math.cos(limRad) - 10, limY = y0 - 278 * Math.sin(limRad) - 6;
      ctx.fillRect(limX - 4, limY - 12, limW, 17);
      ctx.strokeStyle = '#D97706'; ctx.lineWidth = 1; ctx.strokeRect(limX - 4, limY - 12, limW, 17);
      ctx.fillStyle = '#B45309'; ctx.fillText(limLbl, limX, limY);
      ctx.restore();
      // Arco do transferidor com marcações a cada 10°
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.arc(x0, y0, 74, -Math.PI / 3, 0); ctx.stroke();
      for (let d = 10; d <= 60; d += 10) {
        const dr = d * Math.PI / 180;
        ctx.beginPath(); ctx.moveTo(x0 + 69 * Math.cos(dr), y0 - 69 * Math.sin(dr)); ctx.lineTo(x0 + 79 * Math.cos(dr), y0 - 79 * Math.sin(dr)); ctx.stroke();
      }
      ctx.strokeStyle = slides ? '#B91C1C' : '#15803D'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.arc(x0, y0, 58, -th, 0); ctx.stroke();
      ctx.fillStyle = slides ? '#B91C1C' : '#15803D'; ctx.font = 'bold 12px monospace';
      ctx.fillText(`${thDeg}°`, x0 + 82 * Math.cos(th / 2), y0 - 82 * Math.sin(th / 2) + 4);
      const frac = 1 - (s / L), bx = x0 + (xTop - x0) * (0.1 + frac * 0.8), by = y0 + (yTop - y0) * (0.1 + frac * 0.8);
      ctx.save(); ctx.translate(bx, by); ctx.rotate(-th);
      ctx.fillStyle = slides ? '#FEF3C7' : '#DCFCE7'; ctx.strokeStyle = slides ? '#D97706' : '#15803D'; ctx.lineWidth = 3;
      ctx.fillRect(-26, -34, 52, 34); ctx.strokeRect(-26, -34, 52, 34);
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 11px monospace'; ctx.textAlign = 'center'; ctx.fillText(slides ? 'DESLIZA' : 'PARADO', 0, -13);
      // Vetores locais na rampa: N, Px, Fat
      arrow(ctx, 0, -34, 0, -76, '#0284C7', 2.8);
      arrow(ctx, -26, -17, -68, -17, '#00526B', 2.8);
      if (ue > 0 || uc > 0) arrow(ctx, 26, -8, 60, -8, '#B91C1C', 2.8);
      ctx.font = 'bold 10px monospace'; ctx.fillStyle = '#0284C7'; ctx.fillText('N', 12, -68);
      ctx.fillStyle = '#00526B'; ctx.fillText('Pₓ', -62, -25);
      if (ue > 0 || uc > 0) { ctx.fillStyle = '#B91C1C'; ctx.fillText('Fₐₜ', 52, -16); }
      ctx.restore();
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.fillRect(590, 56, 330, 195); ctx.strokeRect(590, 56, 330, 195);
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 15px sans-serif'; ctx.fillText(`θ = ${thDeg}°  vs  limite = ${fmt(lim, 1)}°`, 612, 92);
      ctx.fillStyle = '#1E293B'; ctx.font = 'bold 13px monospace';
      ctx.fillText(`a = ${fmt(a, 2)} m/s²`, 612, 126); ctx.fillText(`v(12 m) = ${fmt(vBase, 2)} m/s`, 612, 154);
      ctx.fillStyle = '#475569'; ctx.font = '11.5px monospace';
      ctx.fillText(`tan θ = ${fmt(Math.tan(th), 2)}  |  μₑ = ${fmt(ue, 2)}`, 612, 180);
      ctx.fillStyle = vBase > 8 ? '#B91C1C' : '#15803D'; ctx.font = 'bold 13px sans-serif';
      ctx.fillText(vBase > 8 ? '⚠ Excede o limite SP1 (8 m/s)!' : '✓ Dentro do limite de segurança!', 612, 222);
      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  function initLabAcoplado() {
    const cv = el('cv-acoplado'); if (!cv) return;
    const W = 960, H = 420, ctx = (window.CFIS && window.CFIS.prepararCanvasHiDPI) ? window.CFIS.prepararCanvasHiDPI(cv, W, H) : cv.getContext('2d');
    let pos = 0, vel = 0, wheelAng = 0, showForces = true, playing = true, last = performance.now(), pts = 0, curDes = null;

    if (el('ac-toggle-forcas')) {
      el('ac-toggle-forcas').addEventListener('click', () => {
        showForces = !showForces;
        el('ac-toggle-forcas').textContent = showForces ? 'Ocultar forças' : 'Mostrar forças';
        el('ac-toggle-forcas').classList.toggle('btn-primary', showForces);
        el('ac-toggle-forcas').classList.toggle('btn-outline', !showForces);
      });
    }
    if (el('ac-play')) {
      el('ac-play').addEventListener('click', () => {
        playing = !playing;
        el('ac-play').textContent = playing ? 'Pausar' : 'Continuar';
      });
    }
    if (el('ac-reset')) {
      el('ac-reset').addEventListener('click', () => { pos = 0; vel = 0; });
    }

    document.querySelectorAll('[data-ac-mode]').forEach(btn => btn.addEventListener('click', () => {
      document.querySelectorAll('[data-ac-mode]').forEach(b => b.classList.remove('ativo')); btn.classList.add('ativo');
      const isD = btn.dataset.acMode === 'desafio'; el('ac-des-box').style.display = isD ? 'block' : 'none';
      if (isD && !curDes) novoDes();
    }));
    const listDes = [
      { txt: 'Plano liso $30^\\circ$, $m_1 = 3\\,\\text{kg}$, $m_2 = 2\\,\\text{kg}$ ($g = 10$). Qual $a$ (m/s²)?', m1: 3, m2: 2, th: 30, u: 0, ans: 1, tol: 0.1, dica: '$P_2 = 20$, $P_{1x} = 15$; divida por $m_1 + m_2$.' },
      { txt: 'Plano liso $30^\\circ$, $m_1 = 50\\,\\text{kg}$, $m_2 = 30\\,\\text{kg}$. Qual $|a|$ (m/s²)?', m1: 50, m2: 30, th: 30, u: 0, ans: 0.625, tol: 0.08, dica: '$(300 - 250)/80$.' },
      { txt: 'Plano liso $30^\\circ$, $m_1 = 4\\,\\text{kg}$, $m_2 = 2\\,\\text{kg}$. Qual $a$?', m1: 4, m2: 2, th: 30, u: 0, ans: 0, tol: 0.05, dica: '$P_{1x} = 20\\,\\text{N} = P_2$!' }
    ];
    function novoDes() {
      curDes = listDes[Math.floor(Math.random() * listDes.length)];
      el('ac-m1').value = curDes.m1; el('ac-m2').value = curDes.m2; el('ac-th').value = curDes.th; el('ac-u').value = curDes.u;
      pos = 0; vel = 0;
      el('ac-des-txt').innerHTML = curDes.txt; mth(el('ac-des-box'));
      el('ac-des-inp').value = ''; el('ac-des-fb').style.display = 'none';
    }
    el('ac-des-novo').addEventListener('click', novoDes);
    el('ac-des-dica').addEventListener('click', () => { if (curDes) setFb(el('ac-des-fb'), 'info', 'Dica: ' + curDes.dica); });
    el('ac-des-chk').addEventListener('click', () => {
      if (!curDes) return;
      const val = parseFloat(String(el('ac-des-inp').value).replace(',', '.'));
      if (isNaN(val)) return setFb(el('ac-des-fb'), 'erro', 'Digite um número válido.');
      if (Math.abs(val - curDes.ans) <= curDes.tol) { pts++; if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", true); el('ac-des-pts').textContent = `Acertos: ${pts}`; setFb(el('ac-des-fb'), 'ok', `✓ Correto! a = ${fmt(curDes.ans, 2)} m/s².`); }
      else setFb(el('ac-des-fb'), 'erro', `✗ Ainda não. Esperado ${fmt(curDes.ans, 2)} m/s².`); if (window.CFIS && window.CFIS.registrarDesafioLab) window.CFIS.registrarDesafioLab("m8", "desafio", false);
    });
    el('ac-pre-1').addEventListener('click', () => { el('ac-m1').value = 3; el('ac-m2').value = 2; el('ac-th').value = 30; el('ac-u').value = 0; pos = 0; vel = 0; });
    el('ac-pre-2').addEventListener('click', () => { el('ac-m1').value = 50; el('ac-m2').value = 30; el('ac-th').value = 30; el('ac-u').value = 0; pos = 0; vel = 0; });
    el('ac-pre-3').addEventListener('click', () => { el('ac-m1').value = 2; el('ac-m2').value = 2; el('ac-th').value = 30; el('ac-u').value = 0.2; pos = 0; vel = 0; });

    function drawVec(x1, y1, x2, y2, col, lw, lbl, ox, oy) {
      if (Math.hypot(x2 - x1, y2 - y1) < 5) return;
      arrow(ctx, x1, y1, x2, y2, col, lw);
      if (lbl) {
        ctx.save();
        ctx.font = 'bold 11px ui-monospace, monospace';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.lineWidth = 3.2; ctx.lineJoin = 'round';
        ctx.strokeStyle = 'rgba(255,255,255,0.92)';
        ctx.strokeText(lbl, x2 + ox, y2 + oy);
        ctx.fillStyle = col;
        ctx.fillText(lbl, x2 + ox, y2 + oy);
        ctx.restore();
      }
    }

    function draw(now) {
      if (window.CFIS && window.CFIS.canvasVisivel && !window.CFIS.canvasVisivel(cv)) {
        last = now; requestAnimationFrame(draw); return;
      }
      const dt = Math.min((now - last) / 1000, 0.05); last = now;
      const m1 = +el('ac-m1').value, m2 = +el('ac-m2').value, thDeg = +el('ac-th').value, u = +el('ac-u').value;
      const th = thDeg * Math.PI / 180, g = 10;
      const P1 = m1 * g, P1x = P1 * Math.sin(th), P1y = P1 * Math.cos(th), P2 = m2 * g;
      const fatMax = u * P1y;
      let a = 0, fatEff = 0, fatDir = 0; // fatDir: +1 sobe rampa, -1 desce rampa
      if (P2 - P1x > fatMax) { a = (P2 - P1x - fatMax) / (m1 + m2); fatEff = fatMax; fatDir = -1; }
      else if (P1x - P2 > fatMax) { a = -(P1x - P2 - fatMax) / (m1 + m2); fatEff = fatMax; fatDir = +1; }
      else {
        fatEff = Math.abs(P2 - P1x);
        fatDir = P2 > P1x ? -1 : (P1x > P2 ? +1 : 0);
      }
      const T = P2 - m2 * a;

      if (playing && Math.abs(a) > 0.04) {
        vel += a * dt * 18;
        pos += vel * dt;
        wheelAng += vel * dt * 0.045;
        if (pos > 78 || pos < -78) { pos = 0; vel = 0; }
      } else if (Math.abs(a) <= 0.04) { vel = 0; }

      el('ac-m1-val').textContent = `${m1} kg`; el('ac-m2-val').textContent = `${m2} kg`;
      el('ac-th-val').textContent = `${thDeg}°`; el('ac-u-val').textContent = fmt(u, 2);
      el('ac-out-px').textContent = `${fmt(P1x, 1)} N`; el('ac-out-p2').textContent = `${fmt(P2, 1)} N`;
      el('ac-out-a').textContent = `${fmt(a, 2)} m/s²`; el('ac-out-t').textContent = `${fmt(T, 1)} N`;

      // Fundo suave de laboratório
      const bg = ctx.createLinearGradient(0, 0, 0, H);
      bg.addColorStop(0, '#F8FAFC'); bg.addColorStop(1, '#F1F5F9');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H); grid(ctx, W, H);

      // Geometria ampla aproveitando toda a área esquerda (x: 52..540)
      const x0 = 58, y0 = 368;
      const maxH = 266;
      const rampBase = Math.min(480, maxH / Math.tan(th));
      const xTop = x0 + rampBase;
      const yTop = y0 - rampBase * Math.tan(th);
      const angR = th;
      const rampLen = Math.hypot(xTop - x0, y0 - yTop);
      const tx = Math.cos(angR), ty = -Math.sin(angR); // unitário ao longo da rampa (p/ cima)
      const nx = -Math.sin(angR), ny = -Math.cos(angR); // normal p/ fora da rampa

      // Solo hachurado
      ctx.fillStyle = '#CBD5E1'; ctx.fillRect(0, y0, 690, H - y0);
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(0, y0); ctx.lineTo(690, y0); ctx.stroke();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 1.4;
      for (let hx = 14; hx < 685; hx += 22) {
        ctx.beginPath(); ctx.moveTo(hx, y0); ctx.lineTo(hx - 10, y0 + 14); ctx.stroke();
      }

      // Plano inclinado realista com gradiente e textura de reforço
      const wedgeGrad = ctx.createLinearGradient(x0, yTop, xTop, y0);
      wedgeGrad.addColorStop(0, '#E2E8F0');
      wedgeGrad.addColorStop(1, '#CBD5E1');
      ctx.fillStyle = wedgeGrad;
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xTop, y0); ctx.lineTo(xTop, yTop); ctx.closePath();
      ctx.fill(); ctx.stroke();

      // Estrutura interna decorativa do plano inclinado (hachura leve)
      ctx.save();
      ctx.strokeStyle = 'rgba(51,65,85,0.12)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(xTop, y0); ctx.lineTo(xTop, yTop); ctx.closePath(); ctx.clip();
      for (let dx = -100; dx < rampBase + 100; dx += 26) {
        ctx.beginPath(); ctx.moveTo(x0 + dx, y0); ctx.lineTo(x0 + dx + 80, yTop); ctx.stroke();
      }
      ctx.restore();

      // Rugosidade na superfície quando μ > 0
      if (u > 0.005) {
        ctx.save();
        ctx.strokeStyle = '#B45309'; ctx.lineWidth = 1.6;
        const tooth = 2 + u * 8;
        ctx.beginPath();
        for (let d = 14; d < rampLen - 16; d += 14) {
          const px = x0 + tx * d, py = y0 + ty * d;
          ctx.moveTo(px, py);
          ctx.lineTo(px + tx * 6 - nx * tooth, py + ty * 6 - ny * tooth);
          ctx.lineTo(px + tx * 12, py + ty * 12);
        }
        ctx.stroke();
        ctx.restore();
      }

      // Arco transferidor do ângulo θ
      ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(x0, y0, 56, -angR, 0); ctx.stroke();
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'left';
      ctx.fillText(`θ=${thDeg}°`, x0 + 62 * Math.cos(angR / 2), y0 - 62 * Math.sin(angR / 2) + 4);

      // Polia montada em suporte metálico afastado da parede do plano inclinado!
      const pR = 20;
      const pDistAlong = 14;
      const pulX = xTop + tx * pDistAlong + nx * (pR + 2) + 38;
      const pulY = yTop + ty * pDistAlong + ny * (pR + 2) - 4;
      // Haste metálica que afasta a polia para a direita (garantindo folga p/ m2!)
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 8; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(xTop - 2, yTop + 4); ctx.lineTo(pulX, pulY); ctx.stroke();
      ctx.strokeStyle = '#94A3B8'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(xTop - 2, yTop + 4); ctx.lineTo(pulX, pulY); ctx.stroke();
      ctx.lineCap = 'butt';

      // Bloco m1 sobre a rampa
      const w1 = 62, h1 = 40;
      const dist1 = Math.max(54, Math.min(rampLen - 52, rampLen * 0.5 + pos));
      const b1x = x0 + tx * dist1, b1y = y0 + ty * dist1;
      const hook1x = b1x + tx * (w1 / 2) + nx * (h1 / 2);
      const hook1y = b1y + ty * (w1 / 2) + ny * (h1 / 2);
      // Tangente do fio na polia (lado superior esquerdo)
      const ropeEnd1X = pulX + nx * pR;
      const ropeEnd1Y = pulY + ny * pR;
      // Fio vertical saindo da borda direita da polia — COM FOLGA DO PLANO INCLINADO!
      const ropeX = pulX + pR;
      const gapReal = ropeX - 28 - xTop; // referência visual de folga!
      const b2w = 56, b2h = 48;
      const b2TopMin = pulY + pR + 24;
      const b2TopMax = y0 - b2h - 14;
      const b2y = Math.max(b2TopMin, Math.min(b2TopMax, (b2TopMin + b2TopMax) * 0.45 + pos * 0.85));

      // Desenhar corda contínua (bloco 1 -> polia -> arco -> bloco 2)
      ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(hook1x, hook1y);
      ctx.lineTo(ropeEnd1X, ropeEnd1Y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(ropeX, pulY);
      ctx.lineTo(ropeX, b2y);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(pulX, pulY, pR, -Math.PI / 2 - angR, 0, false);
      ctx.stroke();

      // Desenhar roda da polia giratória
      ctx.save(); ctx.translate(pulX, pulY); ctx.rotate(wheelAng);
      ctx.fillStyle = '#E2E8F0'; ctx.strokeStyle = '#1E293B'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(0, 0, pR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.8;
      for (let i = 0; i < 4; i++) {
        const ra = i * Math.PI / 2;
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ra) * (pR - 3), Math.sin(ra) * (pR - 3)); ctx.stroke();
      }
      ctx.fillStyle = '#0F172A'; ctx.beginPath(); ctx.arc(0, 0, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Bloco m1 com sombreamento realista + ilhós
      ctx.save(); ctx.translate(b1x, b1y); ctx.rotate(-angR);
      const b1g = ctx.createLinearGradient(0, -h1, 0, 0);
      b1g.addColorStop(0, '#E0F2FE'); b1g.addColorStop(1, '#BAE6FD');
      ctx.fillStyle = b1g; ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(-w1 / 2, -h1, w1, h1, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 12.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`m₁ ${m1}kg`, 0, -h1 / 2 + 4);
      // Olhal do fio
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(w1 / 2, -h1 / 2, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Bloco m2 pendente — CLARAMENTE AFASTADO da parede do plano inclinado!
      const b2x = ropeX - b2w / 2;
      ctx.save();
      const b2g = ctx.createLinearGradient(b2x, b2y, b2x, b2y + b2h);
      b2g.addColorStop(0, '#FEF3C7'); b2g.addColorStop(1, '#FDE68A');
      ctx.fillStyle = b2g; ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.roundRect(b2x, b2y, b2w, b2h, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#B45309'; ctx.font = 'bold 12.5px monospace'; ctx.textAlign = 'center';
      ctx.fillText(`m₂ ${m2}kg`, ropeX, b2y + b2h / 2 + 5);
      // Olhal superior
      ctx.fillStyle = '#334155'; ctx.beginPath(); ctx.arc(ropeX, b2y, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.restore();

      // Cota visual discreta do pequeno espaço entre a parede do plano e m2
      if (gapReal >= -2 && b2x > xTop + 4) {
        ctx.save();
        ctx.strokeStyle = 'rgba(100,116,139,0.55)'; ctx.lineWidth = 1.2; ctx.setLineDash([2, 2]);
        ctx.beginPath(); ctx.moveTo(xTop, b2y + b2h + 8); ctx.lineTo(b2x, b2y + b2h + 8); ctx.stroke();
        ctx.restore();
      }

      // Vetores de Força atuantes nos corpos (ativados/desativados pelo botão!)
      if (showForces) {
        const cm1x = b1x + nx * (h1 / 2), cm1y = b1y + ny * (h1 / 2);
        const maxF = Math.max(P1, P2, T, 25);
        const fSc = 72 / maxF;
        const lenN = Math.max(24, Math.min(72, P1y * fSc));
        const lenP1 = Math.max(28, Math.min(76, P1 * fSc));
        const lenP1x = Math.max(18, Math.min(64, P1x * fSc));
        const lenT = Math.max(22, Math.min(70, T * fSc));
        const lenP2 = Math.max(26, Math.min(76, P2 * fSc));

        // Em m1: N, P1 (vertical) + P1x tracejado, T, Fat
        drawVec(cm1x, cm1y, cm1x + nx * lenN, cm1y + ny * lenN, '#0284C7', 3, 'N', nx * 12, ny * 12);
        drawVec(cm1x, cm1y, cm1x, cm1y + lenP1, '#64748B', 3, 'P₁', 12, 6);
        drawVec(cm1x, cm1y, cm1x - tx * lenP1x, cm1y - ty * lenP1x, '#00526B', 2.6, 'P₁ₓ', -tx * 14, -ty * 14);
        drawVec(hook1x, hook1y, hook1x + tx * lenT, hook1y + ty * lenT, '#15803D', 3, 'T', tx * 12, ty * 12 - 6);
        if (fatEff > 0.3 && fatDir !== 0) {
          const lenFat = Math.max(18, Math.min(54, fatEff * fSc));
          drawVec(b1x, b1y, b1x + tx * fatDir * lenFat, b1y + ty * fatDir * lenFat, '#B91C1C', 2.8, 'Fₐₜ', tx * fatDir * 14, 14);
        }

        // Em m2: P2 e T
        drawVec(ropeX, b2y, ropeX, b2y - lenT, '#15803D', 3, 'T', 16, 4);
        drawVec(ropeX, b2y + b2h, ropeX, b2y + b2h + lenP2, '#B91C1C', 3.2, 'P₂', 18, -2);
      }

      // Painel lateral compacto de Disputa de Forças (x: 702..942)
      const px = 702, py = 26, pw = 238, ph = 290;
      ctx.fillStyle = '#FFFFFF'; ctx.strokeStyle = '#CBD5E1'; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.roundRect(px, py, pw, ph, 14); ctx.fill(); ctx.stroke();
      ctx.textAlign = 'left';
      ctx.fillStyle = '#00526B'; ctx.font = 'bold 14px sans-serif'; ctx.fillText('Disputa de Forças', px + 18, py + 32);

      const totF = Math.max(1, P1x + P2);
      const barX = px + 18, barY = py + 50, barW = pw - 36, barH = 18;
      ctx.fillStyle = '#00526B'; ctx.beginPath(); ctx.roundRect(barX, barY, barW * (P1x / totF), barH, [4, 0, 0, 4]); ctx.fill();
      ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.roundRect(barX + barW * (P1x / totF), barY, barW * (P2 / totF), barH, [0, 4, 4, 0]); ctx.fill();
      ctx.font = 'bold 10.5px monospace'; ctx.fillStyle = '#00526B'; ctx.fillText(`P₁ₓ ${fmt(P1x, 0)}N`, barX, barY + 34);
      ctx.textAlign = 'right'; ctx.fillStyle = '#B45309'; ctx.fillText(`P₂ ${fmt(P2, 0)}N`, barX + barW, barY + 34);
      ctx.textAlign = 'left';

      const rows = [
        ['Fₐₜ', `${fmt(fatEff, 1)} N`, '#B91C1C'],
        ['Tração T', `${fmt(T, 1)} N`, '#15803D'],
        ['Acel. a', `${fmt(a, 2)} m/s²`, '#00526B']
      ];
      rows.forEach((r, idx) => {
        const ry = py + 114 + idx * 36;
        ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(barX, ry - 16, barW, 28, 6); ctx.fill();
        ctx.fillStyle = '#475569'; ctx.font = '600 11px sans-serif'; ctx.fillText(r[0], barX + 10, ry + 2);
        ctx.fillStyle = r[2]; ctx.font = 'bold 12px monospace'; ctx.textAlign = 'right'; ctx.fillText(r[1], barX + barW - 10, ry + 2); ctx.textAlign = 'left';
      });

      ctx.fillStyle = a > 0.04 ? '#B45309' : (a < -0.04 ? '#00526B' : '#15803D');
      ctx.font = 'bold 11.5px sans-serif'; ctx.textAlign = 'center';
      ctx.fillText(a > 0.04 ? '▶ m₂ desce puxando m₁' : (a < -0.04 ? '◀ m₁ desce puxando m₂' : '⚖ Sistema em equilíbrio'), px + pw / 2, py + 244);
      ctx.fillStyle = '#64748B'; ctx.font = '600 10px sans-serif';
      ctx.fillText(showForces ? 'Vetores de força: ON' : 'Vetores de força: OFF', px + pw / 2, py + 268);

      wm(ctx, W, H); requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
  }

  const GUIAS_M8 = {
    atrito: {
      titulo: 'Atrito Estático vs. Cinético',
      subtitulo: 'Transição entre repouso, iminência e movimento',
      conceitos: ['Enquanto $F \\le \\mu_e N$, o bloco fica parado e $F_{at} = F$.', 'Quando $F > \\mu_e N$, o bloco desliza e $F_{at} = \\mu_c N$ (constante).'],
      passos: [
        { titulo: 'Varra a força aplicada $F$', subitens: ['Aumente $F$ lentamente e acompanhe o ponto percorrendo o gráfico $F_{at} \\times F$ (rampa de $45^\\circ$ até o pico estático e patamar cinético).'] },
        { titulo: 'Salte entre os três regimes', subitens: ['Use os presets de <em>Repouso</em>, <em>Iminência</em> e <em>Deslizando</em> para comparar as equações válidas em cada faixa.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'Salta direto para os 3 regimes clássicos da Aula 10.' }, { nome: 'Modo Desafio', desc: 'Valida o cálculo de $F_{at}$ e da aceleração $a$.' }],
      dica: 'Nunca use $\\mu_e N$ para calcular a aceleração quando o corpo já estiver deslizando!'
    },
    rampa: {
      titulo: 'Rampa & Ângulo Limite',
      subtitulo: 'Decomposição do peso e validação da SP1 (8 m/s)',
      conceitos: ['A condição de iminência é $\\mu_e = \\tan\\theta_{\\lim}$, independente da massa.', 'Em movimento: $a = g(\\sin\\theta - \\mu_c\\cos\\theta)$.'],
      passos: [
        { titulo: 'Reproduza a condição inicial', subitens: ['Clique no preset <strong>SP1 (37°)</strong> e solte o bloco para observar a velocidade atingida na base.'] },
        { titulo: 'Redimensione para o limite seguro', subitens: ['Reduza $\\theta$ ou aumente $\\mu_c$ até garantir $v_{\\text{base}} \\le 8\\,\\text{m/s}$.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'SP1 (37°), Ângulo Limite e NBR 9050 (5°).' }, { nome: 'Alerta de impacto', desc: 'Sinaliza se a velocidade final excede $8\\,\\text{m/s}$.' }],
      dica: 'No plano inclinado, a Normal $N = mg\\cos\\theta$ é sempre menor que o peso.'
    },
    acoplado: {
      titulo: 'Bloco + Polia com Atrito',
      subtitulo: 'Competição entre $P_2$ e $P_{1x}$ na polia ideal',
      conceitos: ['O sentido do movimento depende de quem vence: $P_2$ ou $P_{1x} = m_1 g\\sin\\theta$.', 'O atrito sempre se opõe à tendência ou ao sentido efetivo de escorregamento.'],
      passos: [
        { titulo: 'Ajuste o par de blocos e a rampa', subitens: ['Varie $m_1$, $m_2$, ângulo $\\theta$ e atrito cinético $\\mu_c$ comparando $P_2$ e $P_{1x}$.'] },
        { titulo: 'Calcule a aceleração no <strong>Desafio</strong>', subitens: ['Verifique primeiro o sentido do movimento, aplique a 2ª Lei ao conjunto e valide $a$.'] }
      ],
      interacoes: [{ nome: 'Presets', desc: 'A10EA1 (3/2 kg), A10EP2 (50/30) e Com Atrito (0,2).' }, { nome: 'Telemetria ao vivo', desc: 'Exibe $P_{1x}$, $P_2$, $a$ e a tração $T$.' }],
      dica: 'Quando $P_{1x} = P_2$, o sistema fica em equilíbrio mesmo sem atrito!'
    }
  };

  function init() {
    initConceitoM8();
    if (window.CFIS && window.CFIS.iniciarExemploDesafio) window.CFIS.iniciarExemploDesafio(EXDES_M8);
    wireLabTabs(); initLabAtrito(); initLabRampa(); initLabAcoplado();
    document.querySelectorAll('[data-lab-guia]').forEach(btn => btn.addEventListener('click', () => {
      const g = GUIAS_M8[btn.dataset.labGuia];
      if (g && window.CFIS && window.CFIS.abrirGuiaBancada) window.CFIS.abrirGuiaBancada(g);
    }));
  }
  if (window.CFIS && window.CFIS.aoMudarTema) { window.CFIS.aoMudarTema(function () { document.querySelectorAll(".lab-hero-stage input[type=range]").forEach(function (inp) { inp.dispatchEvent(new Event("input")); }); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
