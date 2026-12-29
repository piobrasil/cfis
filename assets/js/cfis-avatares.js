/* =========================================================================
   CFIS — Avatares Ilustrados (estilo mascotes CMAT) + Acessórios SVG
   • 8 bustos ilustrados (moletom escuro + cordões destaque CFIS, ~136 KB total)
   • 8 acessórios vetoriais (+ "Nenhum") com calibração fina por animal
   • Código compacto: "animal:acessorio" (ex.: "coruja:capacete" — ~16 B)
   ========================================================================= */
(function () {
  'use strict';

  var ANIMAIS = [
    { id: 'raposa',   nome: 'Raposa',   bg: '#FFEDD5', ey: 51, ex: 13.5, cy: 29, ny: 60 },
    { id: 'gato',     nome: 'Gato',     bg: '#FEF3C7', ey: 51, ex: 13.5, cy: 27, ny: 59 },
    { id: 'cachorro', nome: 'Cachorro', bg: '#FEF9C3', ey: 51, ex: 13.0, cy: 28, ny: 58 },
    { id: 'panda',    nome: 'Panda',    bg: '#E2E8F0', ey: 51, ex: 12.0, cy: 29, ny: 58 },
    { id: 'urso',     nome: 'Urso',     bg: '#F3E8D8', ey: 49, ex: 13.0, cy: 26, ny: 56 },
    { id: 'coelho',   nome: 'Coelho',   bg: '#FCE7F3', ey: 54, ex: 12.5, cy: 36, ny: 62 },
    { id: 'coruja',   nome: 'Coruja',   bg: '#DBEAFE', ey: 49, ex: 13.5, cy: 26, ny: 58 },
    { id: 'sapo',     nome: 'Sapo',     bg: '#DCFCE7', ey: 44, ex: 15.5, cy: 32, ny: 61 }
  ];

  var ACESSORIOS = [
    { id: 'nenhum',   nome: 'Nenhum' },
    { id: 'oculos',   nome: 'Óculos' },
    { id: 'capacete', nome: 'Capacete' },
    { id: 'piercing', nome: 'Piercing' },
    { id: 'tatuagem', nome: 'Tatuagem' },
    { id: 'fone',     nome: 'Fone' },
    { id: 'coroa',    nome: 'Coroa' },
    { id: 'bigode',   nome: 'Bigode' },
    { id: 'bandana',  nome: 'Bandana' }
  ];

  var ANIMAL_MAP = {};
  ANIMAIS.forEach(function (a) { ANIMAL_MAP[a.id] = a; });
  var ACESS_MAP = {};
  ACESSORIOS.forEach(function (c) { ACESS_MAP[c.id] = c; });

  function getBase() {
    if (typeof document !== 'undefined' && document.body) {
      var b = document.body.getAttribute('data-base') || '';
      if (b && !/\/$/.test(b)) b += '/';
      return b;
    }
    return '';
  }

  function parse(code) {
    var s = String(code || 'raposa:nenhum').toLowerCase().trim();
    var parts = s.split(':');
    var animal = ANIMAL_MAP[parts[0]] ? parts[0] : 'raposa';
    var acess = ACESS_MAP[parts[1]] ? parts[1] : 'nenhum';
    return { animal: animal, acessorio: acess };
  }

  // Acessórios em viewBox 0 0 100 100, calibrados pelas coordenadas (ex, ey, cy, ny) de cada animal
  function camadaAcessorio(id, an) {
    var ey = an ? an.ey : 50;
    var ex = an ? an.ex : 13;
    var cy = an ? an.cy : 28;
    var ny = an ? an.ny : 59;
    var lx = 50 - ex;
    var rx = 50 + ex;

    if (id === 'oculos') {
      var lw = 21, lh = 15, ry = ey - lh / 2;
      return (
        '<g stroke="#0F172A" stroke-width="3" stroke-linejoin="round">' +
          '<rect x="' + (lx - lw / 2).toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + lw + '" height="' + lh + '" rx="4.5" fill="rgba(56,189,248,0.22)"/>' +
          '<rect x="' + (rx - lw / 2).toFixed(1) + '" y="' + ry.toFixed(1) + '" width="' + lw + '" height="' + lh + '" rx="4.5" fill="rgba(56,189,248,0.22)"/>' +
          '<line x1="' + (lx + lw / 2).toFixed(1) + '" y1="' + (ey - 1).toFixed(1) + '" x2="' + (rx - lw / 2).toFixed(1) + '" y2="' + (ey - 1).toFixed(1) + '"/>' +
          '<line x1="' + (lx - lw / 2).toFixed(1) + '" y1="' + (ey - 2).toFixed(1) + '" x2="18" y2="' + (ey - 4).toFixed(1) + '"/>' +
          '<line x1="' + (rx + lw / 2).toFixed(1) + '" y1="' + (ey - 2).toFixed(1) + '" x2="82" y2="' + (ey - 4).toFixed(1) + '"/>' +
        '</g>' +
        '<line x1="' + (lx - 6).toFixed(1) + '" y1="' + (ry + 3).toFixed(1) + '" x2="' + (lx - 1).toFixed(1) + '" y2="' + (ry + 9).toFixed(1) + '" stroke="#FFF" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>' +
        '<line x1="' + (rx - 6).toFixed(1) + '" y1="' + (ry + 3).toFixed(1) + '" x2="' + (rx - 1).toFixed(1) + '" y2="' + (ry + 9).toFixed(1) + '" stroke="#FFF" stroke-width="1.8" stroke-linecap="round" opacity="0.75"/>'
      );
    }
    if (id === 'capacete') {
      var brim = cy + 6;
      return (
        '<path d="M23 ' + brim + ' C23 ' + (brim - 26) + ' 77 ' + (brim - 26) + ' 77 ' + brim + ' Z" fill="#FACC15" stroke="#92400E" stroke-width="2.6"/>' +
        '<rect x="44" y="' + (brim - 24) + '" width="12" height="23" rx="5" fill="#FEF08A" stroke="#92400E" stroke-width="1.8"/>' +
        '<path d="M18 ' + (brim - 1) + ' L82 ' + (brim - 1) + ' C82 ' + (brim + 5.5) + ' 18 ' + (brim + 5.5) + ' 18 ' + (brim - 1) + ' Z" fill="#EAB308" stroke="#92400E" stroke-width="2.2"/>' +
        '<text x="50" y="' + (brim - 8) + '" text-anchor="middle" font-size="11" font-weight="900" font-family="ui-sans-serif,sans-serif" fill="#00526B">E</text>'
      );
    }
    if (id === 'piercing') {
      return (
        '<circle cx="24" cy="' + (ey + 4) + '" r="3.4" fill="none" stroke="#F59E0B" stroke-width="2.6"/>' +
        '<circle cx="76" cy="' + (ey + 4) + '" r="3.4" fill="none" stroke="#F59E0B" stroke-width="2.6"/>' +
        '<circle cx="75" cy="' + (ey + 11) + '" r="2.2" fill="#F8FAFC" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M45 ' + (ny + 1) + ' A5 5 0 0 0 55 ' + (ny + 1) + '" fill="none" stroke="#F59E0B" stroke-width="2.5" stroke-linecap="round"/>'
      );
    }
    if (id === 'tatuagem') {
      var ty = ey + 11;
      return (
        '<polygon points="69,' + (ty - 6) + ' 63,' + (ty + 2) + ' 67.5,' + (ty + 2) + ' 65,' + (ty + 9) + ' 74,' + (ty - 1) + ' 69.5,' + (ty - 1) + '" fill="#EA580C" stroke="#FFFFFF" stroke-width="1.2" stroke-linejoin="round"/>' +
        '<path d="M27 ' + ty + ' L30 ' + (ty - 4) + ' L33 ' + ty + ' L30 ' + (ty + 4) + ' Z" fill="#0F172A" opacity="0.86" stroke="#FFF" stroke-width="0.8"/>'
      );
    }
    if (id === 'fone') {
      var fy = ey - 3;
      return (
        '<path d="M20 ' + fy + ' C20 ' + (cy - 18) + ' 80 ' + (cy - 18) + ' 80 ' + fy + '" fill="none" stroke="#0F172A" stroke-width="5.2" stroke-linecap="round"/>' +
        '<path d="M20 ' + fy + ' C20 ' + (cy - 18) + ' 80 ' + (cy - 18) + ' 80 ' + fy + '" fill="none" stroke="#EA580C" stroke-width="2" stroke-linecap="round"/>' +
        '<rect x="13" y="' + (fy - 5) + '" width="12" height="22" rx="6" fill="#00526B" stroke="#0F172A" stroke-width="2.4"/>' +
        '<rect x="75" y="' + (fy - 5) + '" width="12" height="22" rx="6" fill="#00526B" stroke="#0F172A" stroke-width="2.4"/>' +
        '<path d="M19 ' + (fy + 15) + ' Q28 ' + (ny + 12) + ' 44 ' + (ny + 8) + '" fill="none" stroke="#0F172A" stroke-width="2.4" stroke-linecap="round"/>' +
        '<circle cx="45" cy="' + (ny + 8) + '" r="2.7" fill="#FB923C" stroke="#0F172A" stroke-width="1.2"/>'
      );
    }
    if (id === 'coroa') {
      var base = cy + 3;
      return (
        '<polygon points="31,' + base + ' 34,' + (base - 17) + ' 43,' + (base - 7) + ' 50,' + (base - 21) + ' 57,' + (base - 7) + ' 66,' + (base - 17) + ' 69,' + base + '" fill="#FACC15" stroke="#92400E" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="50" cy="' + (base - 9) + '" r="2.8" fill="#E21B3C"/>' +
        '<circle cx="39" cy="' + (base - 5) + '" r="2.1" fill="#1368CE"/>' +
        '<circle cx="61" cy="' + (base - 5) + '" r="2.1" fill="#1368CE"/>'
      );
    }
    if (id === 'bigode') {
      var my = ny + 3;
      return (
        '<path d="M50 ' + my + ' C45 ' + (my - 5) + ' 34 ' + (my - 3) + ' 33 ' + (my + 5) + ' C38 ' + (my + 6) + ' 45 ' + (my + 4) + ' 50 ' + my + ' C55 ' + (my + 4) + ' 62 ' + (my + 6) + ' 67 ' + (my + 5) + ' C66 ' + (my - 3) + ' 55 ' + (my - 5) + ' 50 ' + my + ' Z" fill="#1E293B" stroke="#0F172A" stroke-width="1"/>'
      );
    }
    if (id === 'bandana') {
      var by = cy + 7;
      return (
        '<path d="M24 ' + by + ' Q50 ' + (by - 9) + ' 76 ' + by + ' L77 ' + (by + 8) + ' Q50 ' + (by - 1) + ' 23 ' + (by + 8) + ' Z" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.8"/>' +
        '<polygon points="75,' + (by + 2) + ' 90,' + (by - 2) + ' 86,' + (by + 7) + '" fill="#DC2626" stroke="#7F1D1D" stroke-width="1.2"/>' +
        '<polygon points="75,' + (by + 5) + ' 91,' + (by + 12) + ' 84,' + (by + 15) + '" fill="#B91C1C" stroke="#7F1D1D" stroke-width="1.2"/>'
      );
    }
    return '';
  }

  function svg(code, size) {
    var p = parse(code);
    var an = ANIMAL_MAP[p.animal];
    var sz = size || 48;
    var src = getBase() + 'assets/img/avatares/' + p.animal + '.jpg';
    var acc = p.acessorio !== 'nenhum'
      ? '<svg viewBox="0 0 100 100" aria-hidden="true" style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none;">' + camadaAcessorio(p.acessorio, an) + '</svg>'
      : '';
    return (
      '<span class="cdin-av" role="img" aria-label="' + an.nome + '" ' +
      'style="position:relative;display:inline-block;width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;overflow:hidden;flex-shrink:0;background:' + an.bg + ';box-shadow:0 2px 8px rgba(15,23,42,0.22);border:2px solid rgba(255,255,255,0.85);">' +
        '<img src="' + src + '" alt="' + an.nome + '" draggable="false" style="width:100%;height:100%;object-fit:cover;display:block;" />' +
        acc +
      '</span>'
    );
  }

  function svgApenasAcessorio(id, size) {
    var sz = size || 34;
    if (id === 'nenhum') {
      return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100" style="display:block;"><circle cx="50" cy="50" r="30" fill="none" stroke="#94A3B8" stroke-width="5" stroke-dasharray="10,7"/><line x1="29" y1="71" x2="71" y2="29" stroke="#94A3B8" stroke-width="5" stroke-linecap="round"/></svg>';
    }
    var ref = { ey: 50, ex: 13, cy: 36, ny: 62 };
    return '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 100 100" style="display:block;">' +
      '<circle cx="50" cy="52" r="24" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="2"/>' +
      camadaAcessorio(id, ref) + '</svg>';
  }

  window.CDIN_AVATARES = {
    ANIMAIS: ANIMAIS,
    ACESSORIOS: ACESSORIOS,
    parse: parse,
    svg: svg,
    svgAcessorio: svgApenasAcessorio
  };
})();
