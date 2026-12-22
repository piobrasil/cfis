/* =========================================================================
   CFIS — Gerador de QR Code 100% Nativo (JS Puro • Zero Dependências)
   Padrão ISO/IEC 18004 • Modo Byte UTF-8 • ECC Nível L • Versões 1 a 10
   Prof. Dr. Pedro Ivo Brasil
   ========================================================================= */
(function () {
  'use strict';

  // GF(256) com polinômio primitivo 0x11D
  var EXP = new Uint8Array(512);
  var LOG = new Uint8Array(256);
  (function initGF() {
    var x = 1;
    for (var i = 0; i < 255; i++) {
      EXP[i] = x;
      LOG[x] = i;
      x <<= 1;
      if (x & 0x100) x ^= 0x11d;
    }
    for (var j = 255; j < 512; j++) EXP[j] = EXP[j - 255];
  })();

  function gfMul(a, b) {
    if (a === 0 || b === 0) return 0;
    return EXP[LOG[a] + LOG[b]];
  }

  function rsGenerator(deg) {
    var poly = [1];
    for (var i = 0; i < deg; i++) {
      var next = new Array(poly.length + 1).fill(0);
      var factor = EXP[i];
      for (var j = 0; j < poly.length; j++) {
        next[j] ^= poly[j];
        next[j + 1] ^= gfMul(poly[j], factor);
      }
      poly = next;
    }
    return poly;
  }

  function rsEncode(data, ecCount) {
    var gen = rsGenerator(ecCount);
    var res = new Uint8Array(data.length + ecCount);
    res.set(data);
    for (var i = 0; i < data.length; i++) {
      var coef = res[i];
      if (coef !== 0) {
        for (var j = 0; j < gen.length; j++) {
          res[i + j] ^= gfMul(gen[j], coef);
        }
      }
    }
    return res.slice(data.length);
  }

  // Tabela Nível L: [totalCodewords, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data]
  var VERSION_L = {
    1:  [26,  7,  1, 19, 0, 0],
    2:  [44,  10, 1, 34, 0, 0],
    3:  [70,  15, 1, 55, 0, 0],
    4:  [100, 20, 1, 80, 0, 0],
    5:  [134, 26, 1, 108, 0, 0],
    6:  [172, 18, 2, 68, 0, 0],
    7:  [196, 20, 2, 78, 0, 0],
    8:  [242, 24, 2, 97, 0, 0],
    9:  [292, 30, 2, 116, 0, 0],
    10: [346, 18, 2, 68, 2, 69]
  };

  var ALIGN_POS = {
    1: [],
    2: [6, 18],
    3: [6, 22],
    4: [6, 26],
    5: [6, 30],
    6: [6, 34],
    7: [6, 22, 38],
    8: [6, 24, 42],
    9: [6, 26, 46],
    10: [6, 28, 50]
  };

  function utf8Bytes(str) {
    if (typeof TextEncoder !== 'undefined') {
      return Array.from(new TextEncoder().encode(str));
    }
    var out = [];
    for (var i = 0; i < str.length; i++) {
      var c = str.charCodeAt(i);
      if (c < 0x80) out.push(c);
      else if (c < 0x800) out.push(0xc0 | (c >> 6), 0x80 | (c & 0x3f));
      else out.push(0xe0 | (c >> 12), 0x80 | ((c >> 6) & 0x3f), 0x80 | (c & 0x3f));
    }
    return out;
  }

  function pickVersion(byteLen) {
    for (var v = 1; v <= 10; v++) {
      var spec = VERSION_L[v];
      var dataCap = spec[2] * spec[3] + spec[4] * spec[5];
      var countBits = v <= 9 ? 8 : 16;
      var headerBits = 4 + countBits;
      if (headerBits + byteLen * 8 <= dataCap * 8) return v;
    }
    throw new Error('Texto excede capacidade máxima do QR Code (versão 10 L).');
  }

  function buildCodewords(bytes, version) {
    var spec = VERSION_L[version];
    var ecPerBlock = spec[1];
    var g1Count = spec[2], g1Data = spec[3];
    var g2Count = spec[4], g2Data = spec[5];
    var totalData = g1Count * g1Data + g2Count * g2Data;

    var bits = [];
    function pushBits(val, len) {
      for (var i = len - 1; i >= 0; i--) bits.push((val >> i) & 1);
    }

    pushBits(0b0100, 4); // Modo Byte
    pushBits(bytes.length, version <= 9 ? 8 : 16);
    for (var i = 0; i < bytes.length; i++) pushBits(bytes[i], 8);

    var maxBits = totalData * 8;
    var term = Math.min(4, maxBits - bits.length);
    for (var t = 0; t < term; t++) bits.push(0);
    while (bits.length % 8 !== 0) bits.push(0);

    var data = [];
    for (var b = 0; b < bits.length; b += 8) {
      var val = 0;
      for (var k = 0; k < 8; k++) val = (val << 1) | bits[b + k];
      data.push(val);
    }
    var pads = [0xec, 0x11];
    var pIdx = 0;
    while (data.length < totalData) {
      data.push(pads[pIdx % 2]);
      pIdx++;
    }

    // Divide em blocos e gera EC
    var blocks = [];
    var ecBlocks = [];
    var offset = 0;
    for (var i1 = 0; i1 < g1Count; i1++) {
      var blk1 = data.slice(offset, offset + g1Data);
      offset += g1Data;
      blocks.push(blk1);
      ecBlocks.push(Array.from(rsEncode(new Uint8Array(blk1), ecPerBlock)));
    }
    for (var i2 = 0; i2 < g2Count; i2++) {
      var blk2 = data.slice(offset, offset + g2Data);
      offset += g2Data;
      blocks.push(blk2);
      ecBlocks.push(Array.from(rsEncode(new Uint8Array(blk2), ecPerBlock)));
    }

    // Intercalação
    var finalBytes = [];
    var maxDataLen = Math.max(g1Data, g2Data);
    for (var col = 0; col < maxDataLen; col++) {
      for (var bi = 0; bi < blocks.length; bi++) {
        if (col < blocks[bi].length) finalBytes.push(blocks[bi][col]);
      }
    }
    for (var ecCol = 0; ecCol < ecPerBlock; ecCol++) {
      for (var ebi = 0; ebi < ecBlocks.length; ebi++) {
        finalBytes.push(ecBlocks[ebi][ecCol]);
      }
    }
    return finalBytes;
  }

  function bchFormat(ecBits, mask) {
    var data = (ecBits << 3) | mask; // ECC L = 01
    var d = data << 10;
    var gen = 0x537;
    for (var i = 14; i >= 10; i--) {
      if ((d >> i) & 1) d ^= gen << (i - 10);
    }
    return ((data << 10) | d) ^ 0x5412;
  }

  function bchVersion(version) {
    var d = version << 12;
    var gen = 0x1f25;
    for (var i = 17; i >= 12; i--) {
      if ((d >> i) & 1) d ^= gen << (i - 12);
    }
    return (version << 12) | d;
  }

  function createMatrix(version) {
    var size = version * 4 + 17;
    var mat = [];
    var reserved = [];
    for (var r = 0; r < size; r++) {
      mat.push(new Uint8Array(size));
      reserved.push(new Uint8Array(size));
    }

    function setFunc(r, c, val) {
      if (r < 0 || c < 0 || r >= size || c >= size) return;
      mat[r][c] = val ? 1 : 0;
      reserved[r][c] = 1;
    }

    function drawFinder(tr, tc) {
      for (var dr = -1; dr <= 7; dr++) {
        for (var dc = -1; dc <= 7; dc++) {
          var r = tr + dr, c = tc + dc;
          if (r < 0 || c < 0 || r >= size || c >= size) continue;
          var inBox = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
          var dark = inBox && (
            dr === 0 || dr === 6 || dc === 0 || dc === 6 ||
            (dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4)
          );
          setFunc(r, c, dark);
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    // Alignment patterns
    var pos = ALIGN_POS[version];
    for (var i = 0; i < pos.length; i++) {
      for (var j = 0; j < pos.length; j++) {
        var ar = pos[i], ac = pos[j];
        if (reserved[ar][ac]) continue;
        for (var dr = -2; dr <= 2; dr++) {
          for (var dc = -2; dc <= 2; dc++) {
            var adark = Math.max(Math.abs(dr), Math.abs(dc)) !== 1;
            setFunc(ar + dr, ac + dc, adark);
          }
        }
      }
    }

    // Timing patterns
    for (var k = 8; k < size - 8; k++) {
      if (!reserved[6][k]) setFunc(6, k, k % 2 === 0);
      if (!reserved[k][6]) setFunc(k, 6, k % 2 === 0);
    }

    // Dark module
    setFunc(size - 8, 8, true);

    // Reserva áreas de format info
    for (var f = 0; f < 9; f++) {
      if (f !== 6) {
        reserved[8][f] = 1;
        reserved[f][8] = 1;
      }
    }
    for (var f2 = 0; f2 < 8; f2++) {
      reserved[8][size - 1 - f2] = 1;
      reserved[size - 1 - f2][8] = 1;
    }

    // Version info (v >= 7)
    if (version >= 7) {
      var vInfo = bchVersion(version);
      for (var vi = 0; vi < 18; vi++) {
        var bit = (vInfo >> vi) & 1;
        var vr = Math.floor(vi / 3);
        var vc = size - 11 + (vi % 3);
        setFunc(vr, vc, bit);
        setFunc(vc, vr, bit);
      }
    }

    return { size: size, mat: mat, reserved: reserved };
  }

  function applyFormat(mat, size, mask) {
    var fmt = bchFormat(0b01, mask); // Nível L = 01
    for (var i = 0; i < 15; i++) {
      var bit = (fmt >> i) & 1;
      // Vertical
      if (i < 6) mat[i][8] = bit;
      else if (i < 8) mat[i + 1][8] = bit;
      else mat[size - 15 + i][8] = bit;
      // Horizontal
      if (i < 8) mat[8][size - i - 1] = bit;
      else if (i < 9) mat[8][15 - i - 1 + 1] = bit;
      else mat[8][15 - i - 1] = bit;
    }
    mat[size - 8][8] = 1;
  }

  function maskBit(mask, r, c) {
    switch (mask) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      case 7: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return false;
    }
  }

  function penaltyScore(mat, size) {
    var score = 0;
    // Regra 1: corridas horizontais e verticais >= 5
    for (var r = 0; r < size; r++) {
      var runH = 1, runV = 1;
      for (var c = 1; c < size; c++) {
        if (mat[r][c] === mat[r][c - 1]) runH++;
        else { if (runH >= 5) score += 3 + (runH - 5); runH = 1; }
        if (mat[c][r] === mat[c - 1][r]) runV++;
        else { if (runV >= 5) score += 3 + (runV - 5); runV = 1; }
      }
      if (runH >= 5) score += 3 + (runH - 5);
      if (runV >= 5) score += 3 + (runV - 5);
    }
    // Regra 2: blocos 2x2
    for (var r2 = 0; r2 < size - 1; r2++) {
      for (var c2 = 0; c2 < size - 1; c2++) {
        var v = mat[r2][c2];
        if (v === mat[r2][c2 + 1] && v === mat[r2 + 1][c2] && v === mat[r2 + 1][c2 + 1]) {
          score += 3;
        }
      }
    }
    // Regra 4: proporção de módulos escuros
    var dark = 0;
    for (var r3 = 0; r3 < size; r3++) {
      for (var c3 = 0; c3 < size; c3++) dark += mat[r3][c3];
    }
    var pct = (dark * 100) / (size * size);
    score += Math.floor(Math.abs(pct - 50) / 5) * 10;
    return score;
  }

  function generate(text) {
    var bytes = utf8Bytes(String(text || ''));
    var version = pickVersion(bytes.length);
    var codewords = buildCodewords(bytes, version);
    var dataBits = [];
    for (var i = 0; i < codewords.length; i++) {
      for (var b = 7; b >= 0; b--) dataBits.push((codewords[i] >> b) & 1);
    }

    var base = createMatrix(version);
    var size = base.size;
    var bestMat = null;
    var bestScore = Infinity;

    for (var mask = 0; mask < 8; mask++) {
      var mat = base.mat.map(function (row) { return new Uint8Array(row); });
      var bitIdx = 0;
      var up = true;
      for (var col = size - 1; col > 0; col -= 2) {
        if (col === 6) col--;
        for (var step = 0; step < size; step++) {
          var row = up ? (size - 1 - step) : step;
          for (var dc = 0; dc < 2; dc++) {
            var c = col - dc;
            if (!base.reserved[row][c]) {
              var bit = bitIdx < dataBits.length ? dataBits[bitIdx++] : 0;
              mat[row][c] = maskBit(mask, row, c) ? (bit ^ 1) : bit;
            }
          }
        }
        up = !up;
      }
      applyFormat(mat, size, mask);
      var sc = penaltyScore(mat, size);
      if (sc < bestScore) {
        bestScore = sc;
        bestMat = mat;
      }
    }

    return { version: version, size: size, matrix: bestMat };
  }

  function renderCanvas(canvas, text, pxSize) {
    if (!canvas) return null;
    var qr = generate(text);
    var quiet = 4;
    var totalMod = qr.size + quiet * 2;
    var target = pxSize || 260;
    var scale = Math.max(2, Math.floor(target / totalMod));
    var dim = totalMod * scale;

    canvas.width = dim;
    canvas.height = dim;
    var ctx = canvas.getContext('2d');
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, dim, dim);

    ctx.fillStyle = '#0F172A';
    for (var r = 0; r < qr.size; r++) {
      for (var c = 0; c < qr.size; c++) {
        if (qr.matrix[r][c]) {
          ctx.fillRect((c + quiet) * scale, (r + quiet) * scale, scale, scale);
        }
      }
    }
    return qr;
  }

  window.CFIS_QR = {
    generate: generate,
    renderCanvas: renderCanvas
  };
})();
