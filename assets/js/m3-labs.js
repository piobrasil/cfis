/* =========================================================================
   CFIS — Módulo M3 • Laboratório Interativo (4 Bancadas Virtuais)
   1. Anatomia do MUV (carro estroboscópico + gráficos s×t, v×t, a×t)
   2. Acelerado vs. Retardado & Inversão de Sentido (v = 0)
   3. Torricelli & Frenagem antes de Radar / Obstáculo
   4. Comparador v×t — Rebocadores A vs. H (Áreas = Δs)
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var activeLab = 'anatomia';
  var rafId = null, lastTs = null;
  var state = {
    ana: { running: false, t: 0, s0: 0, v0: 4, a: 2, tmax: 8 },
    inv: { running: false, t: 0, v0: 15, a: -3, tmax: 10 },
    fre: { running: false, t: 0, v0: 30, a: -5, dist: 50 },
    reb: { running: false, t: 0, tmax: 30 }
  };

  function byId(id) { return document.getElementById(id); }
  function fmt(n, c) { return window.CFIS ? window.CFIS.fmtBr(n, c) : String(Number(n).toFixed(c || 1)); }
  function wm(ctx, w, h) {
    if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') window.CFIS.desenharMarcaDagua(ctx, w, h);
  }
  function setupCanvas(id, lw, lh) {
    var c = byId(id); if (!c) return null;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = lw * dpr; c.height = lh * dpr;
    var ctx = c.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, lw, lh);
    return { ctx: ctx, w: lw, h: lh };
  }
  function drawCar(ctx, x, y, color, dir) {
    ctx.save(); ctx.translate(x, y); if (dir < 0) ctx.scale(-1, 1);
    ctx.fillStyle = color; ctx.beginPath(); ctx.roundRect(-20, -15, 40, 12, 4); ctx.fill();
    ctx.beginPath(); ctx.moveTo(-10, -15); ctx.lineTo(-5, -24); ctx.lineTo(8, -24); ctx.lineTo(13, -15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E0F2FE'; ctx.beginPath(); ctx.moveTo(-7, -15); ctx.lineTo(-3, -21.5); ctx.lineTo(6, -21.5); ctx.lineTo(10, -15); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#1E293B'; ctx.beginPath(); ctx.arc(-11, -3, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.beginPath(); ctx.arc(11, -3, 4.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  /* 1. ANATOMIA DO MUV */
  function drawAna() {
    var sc = setupCanvas('canvas-m3-ana', 740, 430); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.ana;
    var sCur = s.s0 + s.v0 * s.t + 0.5 * s.a * s.t * s.t;
    var vCur = s.v0 + s.a * s.t;

    var px0 = 48, pw = w - 96, ry = 82;
    ctx.fillStyle = '#F8FAFC'; ctx.beginPath(); ctx.roundRect(px0 - 12, 14, pw + 24, 96, 10); ctx.fill(); ctx.strokeStyle = '#E2E8F0'; ctx.stroke();
    ctx.fillStyle = '#00526B'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'left';
    ctx.fillText('PISTA ESTROBOSCÓPICA (espaçamentos crescem como 1 : 3 : 5 : 7...)', px0, 31);
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(px0, ry - 2, pw, 6);

    function mapR(m) { return px0 + (Math.max(-20, Math.min(140, m)) + 20) / 160 * pw; }
    for (var ti = 0; ti <= Math.floor(s.t); ti++) {
      var si = s.s0 + s.v0 * ti + 0.5 * s.a * ti * ti;
      if (si >= -20 && si <= 140) {
        ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mapR(si), ry - 12, 4, 0, Math.PI * 2); ctx.fill();
      }
    }
    drawCar(ctx, mapR(sCur), ry - 2, '#00526B', vCur >= 0 ? 1 : -1);

    // 3 gráficos: s×t | v×t | a×t
    var gY = 148, gH = 228, gW = 200, gap = 24;
    var gXs = [48, 48 + gW + gap, 48 + (gW + gap) * 2];
    function frame(gx, tit, yMin, yMax, ticks) {
      ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gY, gW, gH);
      ctx.strokeStyle = 'rgba(0,82,107,0.10)'; ctx.lineWidth = 1;
      ticks.forEach(function (tv) {
        var yy = gY + gH - ((tv - yMin) / (yMax - yMin)) * gH;
        ctx.beginPath(); ctx.moveTo(gx, yy); ctx.lineTo(gx + gW, yy); ctx.stroke();
        ctx.fillStyle = '#475569'; ctx.font = '600 9.5px ui-monospace, monospace'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
        ctx.fillText(tv, gx - 5, yy);
      });
      ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.5; ctx.strokeRect(gx, gY, gW, gH);
      ctx.fillStyle = '#00526B'; ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
      ctx.fillText(tit, gx, gY - 6);
      return {
        t: function (tv) { return gx + (tv / s.tmax) * gW; },
        y: function (yv) { return gY + gH - ((yv - yMin) / (yMax - yMin)) * gH; }
      };
    }

    var fS = frame(gXs[0], 's × t (parábola)', -20, 140, [0, 40, 80, 120]);
    ctx.save(); ctx.beginPath(); ctx.rect(gXs[0], gY, gW, gH); ctx.clip();
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 2.6; ctx.beginPath();
    for (var i = 0; i <= 60; i++) {
      var tt = (i / 60) * s.t;
      var sv = s.s0 + s.v0 * tt + 0.5 * s.a * tt * tt;
      if (i === 0) ctx.moveTo(fS.t(tt), fS.y(sv)); else ctx.lineTo(fS.t(tt), fS.y(sv));
    }
    ctx.stroke(); ctx.restore();

    var fV = frame(gXs[1], 'v × t (Área = Δs)', -20, 30, [-10, 0, 10, 20, 30]);
    var y0 = fV.y(0);
    ctx.strokeStyle = '#64748B'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(gXs[1], y0); ctx.lineTo(gXs[1] + gW, y0); ctx.stroke();
    ctx.save(); ctx.beginPath(); ctx.rect(gXs[1], gY, gW, gH); ctx.clip();
    ctx.fillStyle = 'rgba(217,119,6,0.22)';
    ctx.beginPath(); ctx.moveTo(fV.t(0), y0); ctx.lineTo(fV.t(0), fV.y(s.v0)); ctx.lineTo(fV.t(s.t), fV.y(vCur)); ctx.lineTo(fV.t(s.t), y0); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(fV.t(0), fV.y(s.v0)); ctx.lineTo(fV.t(s.tmax), fV.y(s.v0 + s.a * s.tmax)); ctx.stroke();
    ctx.restore();

    var fA = frame(gXs[2], 'a × t (constante)', -6, 6, [-4, -2, 0, 2, 4]);
    ctx.strokeStyle = '#15803D'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(fA.t(0), fA.y(s.a)); ctx.lineTo(fA.t(s.tmax), fA.y(s.a)); ctx.stroke();

    var tipo = (vCur * s.a > 0.01) ? 'Acelerado' : (vCur * s.a < -0.01 ? 'Retardado' : (s.a === 0 ? 'MRU' : 'Inversão (v=0)'));
    byId('val-m3-s0').textContent = s.s0 + ' m';
    byId('val-m3-v0').textContent = s.v0 + ' m/s';
    byId('val-m3-a').textContent = fmt(s.a, 1) + ' m/s²';
    byId('tel-m3-t').textContent = fmt(s.t, 1) + ' s';
    byId('tel-m3-s').textContent = fmt(sCur, 1) + ' m';
    byId('tel-m3-v').textContent = fmt(vCur, 1) + ' m/s';
    byId('tel-m3-tipo').textContent = tipo;
    wm(ctx, w, h);
  }

  /* 2. INVERSÃO DE SENTIDO */
  function drawInv() {
    var sc = setupCanvas('canvas-m3-inv', 740, 340); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.inv;
    var tInv = s.a !== 0 ? (-s.v0 / s.a) : -1;
    var vCur = s.v0 + s.a * s.t;
    var sCur = s.v0 * s.t + 0.5 * s.a * s.t * s.t;

    var gx = 64, gy = 56, gw = 620, gh = 220;
    ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6; ctx.strokeRect(gx, gy, gw, gh);
    function mT(tv) { return gx + (tv / s.tmax) * gw; }
    function mV(vv) { return gy + gh - ((vv + 20) / 40) * gh; }
    var y0 = mV(0);
    ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(gx, y0); ctx.lineTo(gx + gw, y0); ctx.stroke();

    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(s.v0)); ctx.lineTo(mT(s.tmax), mV(s.v0 + s.a * s.tmax)); ctx.stroke();
    if (tInv >= 0 && tInv <= s.tmax) {
      ctx.fillStyle = '#B91C1C'; ctx.beginPath(); ctx.arc(mT(tInv), y0, 7, 0, Math.PI * 2); ctx.fill();
      ctx.font = '800 11.5px ui-monospace, monospace'; ctx.textAlign = 'center';
      ctx.fillText('Inversão: t = ' + fmt(tInv, 2) + ' s', mT(tInv), y0 - 14);
    }
    ctx.fillStyle = '#D97706'; ctx.beginPath(); ctx.arc(mT(s.t), mV(vCur), 6, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#00526B'; ctx.font = '800 13.5px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('v × t — Quando v e a têm sinais opostos, o movimento é RETARDADO', gx, 30);

    byId('val-inv-v0').textContent = s.v0 + ' m/s';
    byId('val-inv-a').textContent = fmt(s.a, 1) + ' m/s²';
    byId('tel-inv-t').textContent = (tInv >= 0 ? fmt(tInv, 2) + ' s' : '—');
    byId('tel-inv-s').textContent = fmt(sCur, 1) + ' m';
    byId('tel-inv-reg').textContent = vCur * s.a > 0 ? 'Acelerado' : (vCur * s.a < 0 ? 'Retardado' : 'v = 0');
    wm(ctx, w, h);
  }

  /* 3. TORRICELLI & FRENAGEM */
  function drawFre() {
    var sc = setupCanvas('canvas-m3-fre', 740, 320); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var s = state.fre;
    var dStop = (s.v0 * s.v0) / (2 * Math.abs(s.a));
    var tStop = s.v0 / Math.abs(s.a);
    var colide = dStop > s.dist;
    var vNoObs = colide ? Math.sqrt(Math.max(0, s.v0 * s.v0 + 2 * s.a * s.dist)) : 0;

    var ry = 200, px0 = 56, maxM = Math.max(120, s.dist + 20, dStop + 10);
    function mX(m) { return px0 + (m / maxM) * (w - 112); }

    ctx.fillStyle = '#F8FAFC'; ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = '#CBD5E1'; ctx.fillRect(px0, ry, w - 112, 10);

    // Obstáculo / Radar
    var ox = mX(s.dist);
    ctx.fillStyle = '#B91C1C'; ctx.fillRect(ox - 5, ry - 66, 10, 66);
    ctx.font = '800 11px ui-monospace, monospace'; ctx.textAlign = 'center';
    ctx.fillText('Obstáculo / Radar (' + s.dist + ' m)', ox, ry - 74);

    // Barra distância de frenagem
    var bxEnd = mX(dStop);
    ctx.fillStyle = colide ? 'rgba(185,28,28,0.22)' : 'rgba(21,128,61,0.22)';
    ctx.fillRect(px0, ry + 16, bxEnd - px0, 22);
    ctx.fillStyle = colide ? '#B91C1C' : '#15803D';
    ctx.fillText('d_parada = v₀²/(2|a|) = ' + fmt(dStop, 1) + ' m', (px0 + bxEnd) / 2, ry + 56);

    var tCur = Math.min(s.t, tStop);
    var xCur = Math.max(0, s.v0 * tCur + 0.5 * s.a * tCur * tCur);
    drawCar(ctx, mX(xCur), ry, colide ? '#B91C1C' : '#00526B', 1);

    ctx.fillStyle = colide ? '#B91C1C' : '#15803D';
    ctx.font = '800 14px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText(colide
      ? ('⚠ ULTRAPASSA! Passa pelo ponto a ' + fmt(vNoObs, 1) + ' m/s (' + fmt(vNoObs * 3.6, 0) + ' km/h)')
      : ('✓ SEGURO! Para ' + fmt(s.dist - dStop, 1) + ' m antes do obstáculo'), 24, 34);

    byId('val-fre-v0').textContent = s.v0 + ' m/s (' + fmt(s.v0 * 3.6, 0) + ' km/h)';
    byId('val-fre-a').textContent = fmt(Math.abs(s.a), 1) + ' m/s²';
    byId('val-fre-d').textContent = s.dist + ' m';
    byId('tel-fre-dp').textContent = fmt(dStop, 1) + ' m';
    byId('tel-fre-tp').textContent = fmt(tStop, 2) + ' s';
    byId('tel-fre-vf').textContent = fmt(vNoObs * 3.6, 1) + ' km/h';
    wm(ctx, w, h);
  }

  /* 4. REBOCADORES A vs. H (v × t com áreas) */
  function drawReb() {
    var sc = setupCanvas('canvas-m3-reb', 740, 340); if (!sc) return;
    var ctx = sc.ctx, w = sc.w, h = sc.h;
    var t = state.reb.t;
    var gx = 64, gy = 54, gw = 610, gh = 228;
    ctx.fillStyle = '#FCFEFF'; ctx.fillRect(gx, gy, gw, gh);
    ctx.strokeStyle = '#334155'; ctx.lineWidth = 1.6; ctx.strokeRect(gx, gy, gw, gh);

    function mT(tv) { return gx + (tv / 30) * gw; }
    function mV(vv) { return gy + gh - (vv / 16) * gh; }

    function vA(tv) { return tv <= 5 ? 2 * tv : 10; }
    function vH(tv) { return (12 / 30) * tv; }
    function areaA(tv) { return tv <= 5 ? tv * tv : 25 + 10 * (tv - 5); }
    function areaH(tv) { return 0.5 * tv * vH(tv); }

    // Área A
    ctx.fillStyle = 'rgba(0,82,107,0.18)';
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0));
    if (t <= 5) { ctx.lineTo(mT(t), mV(vA(t))); }
    else { ctx.lineTo(mT(5), mV(10)); ctx.lineTo(mT(t), mV(10)); }
    ctx.lineTo(mT(t), mV(0)); ctx.closePath(); ctx.fill();

    // Área H
    ctx.fillStyle = 'rgba(217,119,6,0.22)';
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(t), mV(vH(t))); ctx.lineTo(mT(t), mV(0)); ctx.closePath(); ctx.fill();

    // Curvas
    ctx.strokeStyle = '#00526B'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(5), mV(10)); ctx.lineTo(mT(30), mV(10)); ctx.stroke();
    ctx.strokeStyle = '#D97706'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(mT(0), mV(0)); ctx.lineTo(mT(30), mV(12)); ctx.stroke();

    ctx.fillStyle = '#00526B'; ctx.font = '800 13px -apple-system, sans-serif'; ctx.textAlign = 'left';
    ctx.fillText('TELEMETRIA v × t — Modelo A (azul) vs. Modelo H (âmbar) • Δs = Área', gx, 30);

    var aA = areaA(t), aH = areaH(t);
    byId('tel-reb-t').textContent = fmt(t, 1) + ' s';
    byId('tel-reb-a').textContent = fmt(aA, 1) + ' m';
    byId('tel-reb-h').textContent = fmt(aH, 1) + ' m';
    byId('tel-reb-dif').textContent = fmt(Math.abs(aA - aH), 1) + ' m';
    wm(ctx, w, h);
  }

  function redraw() {
    if (activeLab === 'anatomia') drawAna();
    else if (activeLab === 'inversao') drawInv();
    else if (activeLab === 'frenagem') drawFre();
    else drawReb();
  }

  function tick(ts) {
    if (lastTs === null) lastTs = ts;
    var dt = Math.min(0.05, (ts - lastTs) / 1000); lastTs = ts;
    var any = false;
    if (activeLab === 'anatomia' && state.ana.running) {
      state.ana.t = Math.min(state.ana.tmax, state.ana.t + dt * 1.4);
      if (state.ana.t >= state.ana.tmax) state.ana.running = false; else any = true;
    } else if (activeLab === 'inversao' && state.inv.running) {
      state.inv.t = Math.min(state.inv.tmax, state.inv.t + dt * 1.5);
      if (state.inv.t >= state.inv.tmax) state.inv.running = false; else any = true;
    } else if (activeLab === 'frenagem' && state.fre.running) {
      var tsStop = state.fre.v0 / Math.abs(state.fre.a);
      state.fre.t = Math.min(tsStop, state.fre.t + dt * 1.3);
      if (state.fre.t >= tsStop) state.fre.running = false; else any = true;
    } else if (activeLab === 'rebocadores' && state.reb.running) {
      state.reb.t = Math.min(30, state.reb.t + dt * 4.5);
      if (state.reb.t >= 30) state.reb.running = false; else any = true;
    }
    redraw();
    if (any) rafId = requestAnimationFrame(tick); else { rafId = null; lastTs = null; }
  }
  function startLoop() { if (!rafId) { lastTs = null; rafId = requestAnimationFrame(tick); } }
  function selectLab(id) {
    activeLab = id;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.classList.toggle('ativo', b.getAttribute('data-lab-id') === id); });
    document.querySelectorAll('[data-lab-pane]').forEach(function (p) { p.style.display = p.getAttribute('data-lab-pane') === id ? 'grid' : 'none'; });
    redraw();
  }

  document.addEventListener('DOMContentLoaded', function () {
    if (!byId('canvas-m3-ana')) return;
    document.querySelectorAll('.lab-sel-btn[data-lab-id]').forEach(function (b) { b.addEventListener('click', function () { selectLab(b.getAttribute('data-lab-id')); }); });
    byId('m3-s0').addEventListener('input', function () { state.ana.s0 = +this.value; drawAna(); });
    byId('m3-v0').addEventListener('input', function () { state.ana.v0 = +this.value; drawAna(); });
    byId('m3-a').addEventListener('input', function () { state.ana.a = +this.value; drawAna(); });
    byId('btn-m3-ana-play').addEventListener('click', function () { if (state.ana.t >= state.ana.tmax) state.ana.t = 0; state.ana.running = !state.ana.running; startLoop(); });
    byId('btn-m3-ana-reset').addEventListener('click', function () { state.ana.running = false; state.ana.t = 0; drawAna(); });

    byId('inv-v0').addEventListener('input', function () { state.inv.v0 = +this.value; drawInv(); });
    byId('inv-a').addEventListener('input', function () { state.inv.a = +this.value; drawInv(); });
    byId('btn-inv-play').addEventListener('click', function () { if (state.inv.t >= state.inv.tmax) state.inv.t = 0; state.inv.running = true; startLoop(); });
    byId('btn-inv-reset').addEventListener('click', function () { state.inv.running = false; state.inv.t = 0; drawInv(); });

    byId('fre-v0').addEventListener('input', function () { state.fre.v0 = +this.value; state.fre.t = 0; drawFre(); });
    byId('fre-a').addEventListener('input', function () { state.fre.a = -Math.abs(+this.value); state.fre.t = 0; drawFre(); });
    byId('fre-d').addEventListener('input', function () { state.fre.dist = +this.value; state.fre.t = 0; drawFre(); });
    byId('btn-fre-play').addEventListener('click', function () { state.fre.t = 0; state.fre.running = true; startLoop(); });

    byId('btn-reb-play').addEventListener('click', function () { if (state.reb.t >= 30) state.reb.t = 0; state.reb.running = true; startLoop(); });
    byId('btn-reb-reset').addEventListener('click', function () { state.reb.running = false; state.reb.t = 0; drawReb(); });

    document.addEventListener('cfis:tabchange', function (ev) { if (ev.detail && ev.detail.aba === 'lab') redraw(); });
    selectLab('anatomia');
  });
})();
