/* =========================================================================
   CFIS — Laboratório de Dados • Renderizador de Gráfico (<canvas> HiDPI)
   Grade milimetrada, nice ticks, barras de erro, tooltip e export PNG 2x
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  var ultimaGeometria = null;
  var geometriasPorCanvas = typeof WeakMap === 'function' ? new WeakMap() : null;

  function niceStep(range, targetTicks) {
    if (!isFinite(range) || range <= 0) return 1;
    var rough = range / (targetTicks || 6);
    var pow10 = Math.pow(10, Math.floor(Math.log10(rough)));
    var frac = rough / pow10;
    var nice;
    if (frac <= 1) nice = 1;
    else if (frac <= 2) nice = 2;
    else if (frac <= 2.5) nice = 2.5;
    else if (frac <= 5) nice = 5;
    else nice = 10;
    return nice * pow10;
  }

  function calcularLimites(minVal, maxVal, incluirZero) {
    if (!isFinite(minVal) || !isFinite(maxVal)) return { min: 0, max: 1, step: 0.2 };
    if (incluirZero) {
      if (minVal > 0) minVal = 0;
      if (maxVal < 0) maxVal = 0;
    }
    var range = maxVal - minVal;
    if (range === 0) {
      var pad = Math.abs(minVal) * 0.2 || 1;
      minVal -= pad;
      maxVal += pad;
      range = maxVal - minVal;
    } else {
      minVal -= range * 0.08;
      maxVal += range * 0.10;
      if (incluirZero && minVal < 0 && maxVal > 0 && Math.abs(minVal) < range * 0.12) {
        minVal = 0;
      }
      range = maxVal - minVal;
    }
    var step = niceStep(range, 6);
    var niceMin = Math.floor(minVal / step) * step;
    var niceMax = Math.ceil(maxVal / step) * step;
    return { min: niceMin, max: niceMax, step: step };
  }

  function fmtTick(v, step) {
    if (Math.abs(v) < 1e-12) return '0';
    var abs = Math.abs(v);
    if (abs >= 100000 || (abs > 0 && abs < 0.001)) {
      return v.toExponential(1).replace('.', ',');
    }
    var absStep = Math.abs(step);
    var casas = absStep < 0.01 ? 3
      : absStep < 0.1 ? 2
      : (Math.abs(absStep * 10 - Math.round(absStep * 10)) > 1e-6 && absStep < 1) ? 2
      : absStep < 1 ? 1 : 0;
    return v.toFixed(casas).replace(/(\.\d*?[1-9])0+$/, '$1').replace(/\.0+$/, '').replace('.', ',');
  }

  function desenharGrafico(ctx, w, h, estado, pontoDestacado, forExport) {
    var T = (!forExport && window.CFIS && typeof window.CFIS.temaCanvas === 'function')
      ? window.CFIS.temaCanvas()
      : { dark: false, bg: '#FFFFFF', gridMinor: 'rgba(0, 82, 107, 0.065)', gridMajor: 'rgba(0, 82, 107, 0.16)', axis: '#334155', text: '#1E293B', textSec: '#475569', primary: '#00526B', accent: '#D97706', ok: '#15803D', danger: '#B91C1C', border: '#B8DCE6' };
    var dk = !!T.dark;
    ctx.save();
    ctx.fillStyle = dk ? T.bg : '#FFFFFF';
    ctx.fillRect(0, 0, w, h);

    var padL = Math.max(66, Math.round(w * 0.11));
    var padR = Math.max(24, Math.round(w * 0.04));
    var padT = Math.max(40, Math.round(h * 0.095));
    var padB = Math.max(58, Math.round(h * 0.145));
    var pw = Math.max(60, w - padL - padR);
    var ph = Math.max(60, h - padT - padB);

    var pts = estado.pontos || [];
    var reg = estado.regressao || null;

    var minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    pts.forEach(function (p) {
      if (p.tx < minX) minX = p.tx;
      if (p.tx > maxX) maxX = p.tx;
      var dy = (estado.mostrarBarras && isFinite(p.tdy)) ? p.tdy : 0;
      if (p.ty - dy < minY) minY = p.ty - dy;
      if (p.ty + dy > maxY) maxY = p.ty + dy;
    });

    if (estado.forcarOrigem && pts.length > 0) {
      if (0 < minX) minX = 0;
      if (0 > maxX) maxX = 0;
      if (0 < minY) minY = 0;
      if (0 > maxY) maxY = 0;
    }

    var limX = calcularLimites(minX, maxX, !!estado.forcarOrigem);
    var limY = calcularLimites(minY, maxY, !!estado.forcarOrigem);

    function mapX(x) { return padL + ((x - limX.min) / (limX.max - limX.min)) * pw; }
    function mapY(y) { return padT + ph - ((y - limY.min) / (limY.max - limY.min)) * ph; }

    // Fundo área do gráfico
    ctx.fillStyle = dk ? '#18253D' : '#FCFEFF';
    ctx.fillRect(padL, padT, pw, ph);

    // Subgrade fina (papel milimetrado 5 divisões por tick principal)
    var subX = limX.step / 5;
    var subY = limY.step / 5;
    ctx.strokeStyle = dk ? T.gridMinor : 'rgba(0, 82, 107, 0.065)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (var sx = Math.ceil(limX.min / subX) * subX; sx <= limX.max + subX * 1e-6; sx += subX) {
      var pxSub = mapX(sx);
      ctx.moveTo(pxSub, padT);
      ctx.lineTo(pxSub, padT + ph);
    }
    for (var sy = Math.ceil(limY.min / subY) * subY; sy <= limY.max + subY * 1e-6; sy += subY) {
      var pySub = mapY(sy);
      ctx.moveTo(padL, pySub);
      ctx.lineTo(padL + pw, pySub);
    }
    ctx.stroke();

    // Grade principal
    ctx.strokeStyle = dk ? T.gridMajor : 'rgba(0, 82, 107, 0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (var gx = limX.min; gx <= limX.max + limX.step * 1e-6; gx += limX.step) {
      var pxg = mapX(gx);
      ctx.moveTo(pxg, padT);
      ctx.lineTo(pxg, padT + ph);
    }
    for (var gy = limY.min; gy <= limY.max + limY.step * 1e-6; gy += limY.step) {
      var pyg = mapY(gy);
      ctx.moveTo(padL, pyg);
      ctx.lineTo(padL + pw, pyg);
    }
    ctx.stroke();

    // Moldura dos eixos
    ctx.strokeStyle = dk ? T.axis : '#334155';
    ctx.lineWidth = 1.6;
    ctx.strokeRect(padL, padT, pw, ph);

    // Ticks numéricos
    ctx.fillStyle = dk ? T.textSec : '#475569';
    ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'top';
    for (var tx = limX.min; tx <= limX.max + limX.step * 1e-6; tx += limX.step) {
      ctx.fillText(fmtTick(tx, limX.step), mapX(tx), padT + ph + 7);
    }

    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    for (var ty = limY.min; ty <= limY.max + limY.step * 1e-6; ty += limY.step) {
      ctx.fillText(fmtTick(ty, limY.step), padL - 8, mapY(ty));
    }

    // Título do gráfico
    ctx.fillStyle = dk ? T.primary : '#00526B';
    ctx.font = '800 14.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'middle';
    ctx.fillText(estado.titulo || 'Análise Gráfica Experimental', padL, padT * 0.48);

    // Rótulo eixo X
    ctx.fillStyle = dk ? T.text : '#1E293B';
    ctx.font = '700 12.5px -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'bottom';
    ctx.fillText(estado.rotuloX || 'X', padL + pw / 2, h - 18);

    // Rótulo eixo Y
    ctx.save();
    ctx.translate(20, padT + ph / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(estado.rotuloY || 'Y', 0, 0);
    ctx.restore();

    // Reta ajustada (clipada dentro da área do gráfico)
    if (reg && reg.ok) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(padL, padT, pw, ph);
      ctx.clip();

      var y1 = reg.a * limX.min + reg.b;
      var y2 = reg.a * limX.max + reg.b;
      ctx.strokeStyle = dk ? T.accent : '#D97706';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.moveTo(mapX(limX.min), mapY(y1));
      ctx.lineTo(mapX(limX.max), mapY(y2));
      ctx.stroke();
      ctx.restore();
    }

    // Barras de erro + pontos experimentais
    var telaPts = [];
    pts.forEach(function (p, i) {
      var px = mapX(p.tx);
      var py = mapY(p.ty);
      telaPts.push({ px: px, py: py, ponto: p, idx: i });

      if (estado.mostrarBarras && isFinite(p.tdy) && p.tdy > 0) {
        var pyTop = mapY(p.ty + p.tdy);
        var pyBot = mapY(p.ty - p.tdy);
        ctx.strokeStyle = dk ? 'rgba(56, 189, 248, 0.72)' : 'rgba(0, 82, 107, 0.72)';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(px, pyTop);
        ctx.lineTo(px, pyBot);
        ctx.moveTo(px - 4.5, pyTop);
        ctx.lineTo(px + 4.5, pyTop);
        ctx.moveTo(px - 4.5, pyBot);
        ctx.lineTo(px + 4.5, pyBot);
        ctx.stroke();
      }

      var isHover = (pontoDestacado === i);
      ctx.beginPath();
      ctx.arc(px, py, isHover ? 7 : 4.8, 0, Math.PI * 2);
      ctx.fillStyle = isHover ? (dk ? T.accent : '#D97706') : (dk ? T.primary : '#00526B');
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = dk ? T.bg : '#FFFFFF';
      ctx.stroke();
    });

    // Mensagem se não houver pontos
    if (!pts.length) {
      ctx.fillStyle = '#64748B';
      ctx.font = '600 13px -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('Insira ao menos 2 pontos válidos para visualizar o gráfico.', padL + pw / 2, padT + ph / 2);
    }

    // Caixa da equação + R²
    if (reg && reg.ok) {
      var fmt = window.LAB_MATH ? window.LAB_MATH.formatarNumero : function (v) { return String(v); };
      var sinal = reg.b >= 0 ? ' + ' : ' − ';
      var eqStr = estado.forcarOrigem
        ? ('y = ' + fmt(reg.a, 4) + '·x')
        : ('y = ' + fmt(reg.a, 4) + '·x' + sinal + fmt(Math.abs(reg.b), 4));
      var r2Str = 'R² = ' + fmt(reg.r2, 4);

      ctx.font = '700 11.5px ui-monospace, SFMono-Regular, Menlo, monospace';
      var bw = Math.max(ctx.measureText(eqStr).width, ctx.measureText(r2Str).width) + 22;
      var bh = 44;
      var bx = padL + 12;
      var by = padT + 12;

      ctx.fillStyle = dk ? 'rgba(19, 30, 51, 0.94)' : 'rgba(255, 255, 255, 0.94)';
      ctx.strokeStyle = dk ? T.border : '#B8DCE6';
      ctx.lineWidth = 1.2;
      ctx.fillRect(bx, by, bw, bh);
      ctx.strokeRect(bx, by, bw, bh);

      ctx.fillStyle = dk ? T.primary : '#00526B';
      ctx.textAlign = 'left';
      ctx.textBaseline = 'top';
      ctx.fillText(eqStr, bx + 11, by + 8);
      ctx.fillStyle = reg.r2 >= 0.98 ? (dk ? T.ok : '#15803D') : (reg.r2 >= 0.90 ? (dk ? T.accent : '#B45309') : (dk ? T.danger : '#B91C1C'));
      ctx.fillText(r2Str, bx + 11, by + 24);
    }

    // Marca d'água obrigatória global
    if (window.CFIS && typeof window.CFIS.desenharMarcaDagua === 'function') {
      window.CFIS.desenharMarcaDagua(ctx, w, h);
    }

    ctx.restore();
    return { w: w, h: h, telaPts: telaPts };
  }

  function renderizar(canvas, estado, pontoDestacado) {
    if (!canvas) return;
    var rect = canvas.parentElement.getBoundingClientRect();
    var w = Math.max(320, Math.round(rect.width || 660));
    var h = Math.max(300, Math.min(500, Math.round(w * 0.62)));
    var dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.height = h + 'px';

    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ultimaGeometria = desenharGrafico(ctx, w, h, estado, pontoDestacado);
    if (geometriasPorCanvas) geometriasPorCanvas.set(canvas, ultimaGeometria);
  }

  function detectarPonto(canvas, clientX, clientY) {
    var geom = (geometriasPorCanvas && canvas && geometriasPorCanvas.get(canvas)) || ultimaGeometria;
    if (!geom || !canvas) return null;
    var rect = canvas.getBoundingClientRect();
    var mx = clientX - rect.left;
    var my = clientY - rect.top;
    var melhor = null;
    var menorDist = 18;
    geom.telaPts.forEach(function (item) {
      var d = Math.hypot(mx - item.px, my - item.py);
      if (d < menorDist) {
        menorDist = d;
        melhor = item;
      }
    });
    return melhor;
  }

  function exportarPNG2x(estado, nomeArquivo) {
    var w = 960;
    var h = 580;
    var scale = 2;
    var off = document.createElement('canvas');
    off.width = w * scale;
    off.height = h * scale;
    var ctx = off.getContext('2d');
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    desenharGrafico(ctx, w, h, estado, null, true);

    var url = off.toDataURL('image/png');
    var a = document.createElement('a');
    a.href = url;
    a.download = nomeArquivo || 'cfis-grafico-experimental.png';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  window.LAB_PLOT = {
    renderizar: renderizar,
    detectarPonto: detectarPonto,
    exportarPNG2x: exportarPNG2x
  };
})();
