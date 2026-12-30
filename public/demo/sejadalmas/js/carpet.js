/* مولّد نقوش السجاد: يرسم سجادة كاملة (حاشية، متن، ترنج، أركان) على canvas
   كل التصاميم مرسومة بالكود، والصور الحقيقية تنحط بحقل img داخل data.js */
(function () {
  'use strict';
  var TAU = Math.PI * 2;

  var PAL = {
    royal:  { field: '#8E1B22', field2: '#7A151C', border: '#14213F', guard: '#EADFC6', medal: '#F1E6CF', medal2: '#14213F', accent: '#C9A46A', ink: '#1A0F0C', leaf: '#2F6B5E', light: '#F6EEDC', dot: '#C9A46A' },
    ivory:  { field: '#EEE4D0', field2: '#E4D7BD', border: '#8B6A45', guard: '#C9A46A', medal: '#B98F5B', medal2: '#7C2F2B', accent: '#A9824F', ink: '#5A4330', leaf: '#8E9F86', light: '#FBF6EA', dot: '#B98F5B' },
    indigo: { field: '#16295A', field2: '#122250', border: '#E9DFC8', guard: '#B8222E', medal: '#B8222E', medal2: '#E9DFC8', accent: '#D8B46F', ink: '#0B1430', leaf: '#2E8C8A', light: '#F3EAD6', dot: '#D8B46F' },
    turq:   { field: '#1E7B83', field2: '#196E76', border: '#F0E6D0', guard: '#0E3B45', medal: '#F0E6D0', medal2: '#B8862F', accent: '#E2BE77', ink: '#0C2B31', leaf: '#F0E6D0', light: '#FAF3E3', dot: '#E2BE77' },
    noir:   { field: '#100D0B', field2: '#17120F', border: '#8E1B22', guard: '#C9A46A', medal: '#8E1B22', medal2: '#C9A46A', accent: '#C9A46A', ink: '#000000', leaf: '#C9A46A', light: '#F1E6CF', dot: '#8E1B22' },
    blush:  { field: '#E9D3C6', field2: '#E0C6B6', border: '#5B2333', guard: '#C9A46A', medal: '#5B2333', medal2: '#E9D3C6', accent: '#B07A4F', ink: '#3A1620', leaf: '#7E8C6E', light: '#FBF1EA', dot: '#B07A4F' },
    gold:   { field: '#D9C08F', field2: '#CFB47F', border: '#3B2A1A', guard: '#F2E7CF', medal: '#F2E7CF', medal2: '#9A7444', accent: '#7A5A33', ink: '#3B2A1A', leaf: '#7C6A45', light: '#FFF8E8', dot: '#9A7444' }
  };

  function rng(seed) {
    var s = (seed >>> 0) || 7;
    return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return ((s >>> 0) % 100000) / 100000; };
  }

  /* أشكال أساسية */
  function leaf(c, x, y, len, wid, ang, fill, stroke) {
    c.save(); c.translate(x, y); c.rotate(ang);
    c.beginPath(); c.moveTo(0, 0);
    c.quadraticCurveTo(len * 0.45, -wid, len, 0);
    c.quadraticCurveTo(len * 0.45, wid, 0, 0);
    c.fillStyle = fill; c.fill();
    if (stroke) { c.lineWidth = Math.max(0.6, wid * 0.18); c.strokeStyle = stroke; c.stroke(); }
    c.restore();
  }
  function rosette(c, x, y, r, n, c1, c2, c3, ink) {
    var i;
    for (i = 0; i < n; i++) leaf(c, x, y, r, r * 0.42, (i / n) * TAU, c1, ink);
    for (i = 0; i < n; i++) leaf(c, x, y, r * 0.62, r * 0.26, (i + 0.5) / n * TAU, c2, null);
    c.beginPath(); c.arc(x, y, r * 0.3, 0, TAU); c.fillStyle = c3; c.fill();
    c.beginPath(); c.arc(x, y, r * 0.12, 0, TAU); c.fillStyle = c1; c.fill();
  }
  function boteh(c, x, y, s, ang, fill, inner) {
    c.save(); c.translate(x, y); c.rotate(ang); c.scale(s, s);
    c.beginPath(); c.moveTo(0, 10);
    c.bezierCurveTo(-9, 8, -10, -4, -2, -9);
    c.bezierCurveTo(3, -12, 8, -9, 7, -14);
    c.bezierCurveTo(12, -6, 10, 6, 0, 10);
    c.fillStyle = fill; c.fill();
    c.beginPath(); c.arc(-1, 2, 3.2, 0, TAU); c.fillStyle = inner; c.fill();
    c.restore();
  }
  function scallop(c, cx, cy, rx, ry, lobes, depth) {
    c.beginPath();
    for (var i = 0; i <= 240; i++) {
      var t = (i / 240) * TAU;
      var k = 1 + depth * Math.abs(Math.cos(t * lobes / 2));
      var x = cx + Math.cos(t) * rx * k, y = cy + Math.sin(t) * ry * k;
      if (i === 0) c.moveTo(x, y); else c.lineTo(x, y);
    }
    c.closePath();
  }
  /* يرسم نفس العنصر بأربع زوايا متناظرة */
  function sym4(c, cx, cy, fn, vertical) {
    var m = vertical === false ? [[1, 1], [-1, 1]] : [[1, 1], [-1, 1], [1, -1], [-1, -1]];
    for (var i = 0; i < m.length; i++) { c.save(); c.translate(cx, cy); c.scale(m[i][0], m[i][1]); fn(c); c.restore(); }
  }

  /* شريط الحاشية */
  function guardStripe(c, x, y, w, h, p, horizontal, u) {
    c.fillStyle = p.guard; c.fillRect(x, y, w, h);
    var L = horizontal ? w : h, step = Math.max(6, (horizontal ? h : w) * 1.4), n = Math.max(1, Math.round(L / step)); step = L / n;
    c.fillStyle = p.ink;
    for (var i = 0; i < n; i++) {
      var cxp = horizontal ? x + step * (i + 0.5) : x + w / 2, cyp = horizontal ? y + h / 2 : y + step * (i + 0.5);
      var r = (horizontal ? h : w) * 0.28;
      c.beginPath(); c.moveTo(cxp, cyp - r); c.lineTo(cxp + r, cyp); c.lineTo(cxp, cyp + r); c.lineTo(cxp - r, cyp); c.closePath(); c.fill();
    }
    c.strokeStyle = p.ink; c.lineWidth = Math.max(0.8, u * 0.5); c.beginPath();
    if (horizontal) { c.moveTo(x, y + 0.5); c.lineTo(x + w, y + 0.5); c.moveTo(x, y + h - 0.5); c.lineTo(x + w, y + h - 0.5); }
    else { c.moveTo(x + 0.5, y); c.lineTo(x + 0.5, y + h); c.moveTo(x + w - 0.5, y); c.lineTo(x + w - 0.5, y + h); }
    c.stroke();
  }

  function mainBand(c, x, y, w, h, p, horizontal, u) {
    c.fillStyle = p.border; c.fillRect(x, y, w, h);
    var L = horizontal ? w : h, T = horizontal ? h : w;
    var step = T * 1.15, n = Math.max(2, Math.round(L / step)); step = L / n;
    c.save();
    // كرمة متموجة
    c.beginPath();
    for (var i = 0; i <= n * 24; i++) {
      var t = i / (n * 24), a = t * L, off = Math.sin(t * n * TAU) * T * 0.22;
      var px = horizontal ? x + a : x + T / 2 + off, py = horizontal ? y + T / 2 + off : y + a;
      if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.strokeStyle = p.accent; c.lineWidth = Math.max(1, T * 0.045); c.stroke();
    for (i = 0; i < n; i++) {
      var a0 = step * (i + 0.5);
      var qx = horizontal ? x + a0 : x + T / 2, qy = horizontal ? y + T / 2 : y + a0;
      var col = i % 2 ? p.medal : p.guard;
      rosette(c, qx, qy, T * 0.3, 8, col, p.field, p.accent, p.ink);
      var a1 = step * (i + 1);
      var lx = horizontal ? x + a1 : x + T / 2, ly = horizontal ? y + T / 2 : y + a1;
      var ang = horizontal ? 0 : Math.PI / 2;
      leaf(c, lx, ly, T * 0.26, T * 0.09, ang - 0.6, p.leaf, null);
      leaf(c, lx, ly, T * 0.26, T * 0.09, ang + Math.PI + 0.6, p.leaf, null);
      c.beginPath(); c.arc(lx, ly, T * 0.06, 0, TAU); c.fillStyle = p.medal; c.fill();
    }
    c.restore();
  }

  function drawBorder(c, W, H, p, b, u) {
    var g = b * 0.16, m = b - g * 2;
    // الشريط الخارجي
    guardStripe(c, 0, 0, W, g, p, true, u); guardStripe(c, 0, H - g, W, g, p, true, u);
    guardStripe(c, 0, g, g, H - g * 2, p, false, u); guardStripe(c, W - g, g, g, H - g * 2, p, false, u);
    // الحاشية الكبيرة
    mainBand(c, g, g, W - g * 2, m, p, true, u); mainBand(c, g, H - g - m, W - g * 2, m, p, true, u);
    mainBand(c, g, g + m, m, H - (g + m) * 2, p, false, u); mainBand(c, W - g - m, g + m, m, H - (g + m) * 2, p, false, u);
    // زوايا
    [[g + m / 2, g + m / 2], [W - g - m / 2, g + m / 2], [g + m / 2, H - g - m / 2], [W - g - m / 2, H - g - m / 2]].forEach(function (q) {
      c.fillStyle = p.border; c.fillRect(q[0] - m / 2, q[1] - m / 2, m, m);
      rosette(c, q[0], q[1], m * 0.38, 10, p.medal, p.guard, p.accent, p.ink);
    });
    // الشريط الداخلي
    var ix = g + m, iw = W - ix * 2, ih = H - ix * 2;
    guardStripe(c, ix, ix, iw, g, p, true, u); guardStripe(c, ix, H - ix - g, iw, g, p, true, u);
    guardStripe(c, ix, ix + g, g, ih - g * 2, p, false, u); guardStripe(c, W - ix - g, ix + g, g, ih - g * 2, p, false, u);
    return ix + g; // بداية المتن
  }

  /* زخرفة المتن: كروم وأوراق وورود بتناظر رباعي */
  function fieldVines(c, fx, fy, fw, fh, p, r, u, density, vertical) {
    var hw = fw / 2, hh = vertical === false ? fh : fh / 2, cx = fx + hw, cy = vertical === false ? fy : fy + hh;
    var vines = [], k;
    for (k = 0; k < density; k++) {
      vines.push({ x0: r() * hw, y0: r() * hh, x1: r() * hw, y1: r() * hh, cx1: r() * hw, cy1: r() * hh, cx2: r() * hw, cy2: r() * hh, s: 0.7 + r() * 0.6 });
    }
    var flowers = [];
    var cols = Math.max(3, Math.round(hw / (u * 22))), rows = Math.max(3, Math.round(hh / (u * 22)));
    for (var i = 0; i < cols; i++) for (var j = 0; j < rows; j++) {
      flowers.push({ x: (i + 0.5 + (r() - 0.5) * 0.6) * hw / cols, y: (j + 0.5 + (r() - 0.5) * 0.6) * hh / rows, s: 0.6 + r() * 0.7, n: r() > 0.5 ? 6 : 8, b: r() > 0.72 });
    }
    sym4(c, cx, cy, function (q) {
      vines.forEach(function (v) {
        q.beginPath(); q.moveTo(v.x0, v.y0); q.bezierCurveTo(v.cx1, v.cy1, v.cx2, v.cy2, v.x1, v.y1);
        q.strokeStyle = p.accent; q.globalAlpha = 0.85; q.lineWidth = u * 1.1 * v.s; q.stroke(); q.globalAlpha = 1;
        for (var t = 0.1; t < 1; t += 0.14) {
          var mt = 1 - t;
          var x = mt * mt * mt * v.x0 + 3 * mt * mt * t * v.cx1 + 3 * mt * t * t * v.cx2 + t * t * t * v.x1;
          var y = mt * mt * mt * v.y0 + 3 * mt * mt * t * v.cy1 + 3 * mt * t * t * v.cy2 + t * t * t * v.y1;
          leaf(q, x, y, u * 7 * v.s, u * 2.4 * v.s, t * 9 + (Math.round(t * 7) % 2 ? 0.8 : -2.3), p.leaf, null);
        }
      });
      flowers.forEach(function (f) {
        if (f.b) boteh(q, f.x, f.y, u * 0.55 * f.s, f.x * 0.05, p.medal, p.field);
        else rosette(q, f.x, f.y, u * 4.4 * f.s, f.n, f.n === 6 ? p.light : p.medal, p.accent, p.dot, null);
      });
    }, vertical);
  }

  function medallion(c, cx, cy, rx, ry, p, u, corner) {
    // ظل خفيف
    scallop(c, cx, cy, rx * 1.04, ry * 1.04, 16, 0.09); c.fillStyle = p.ink; c.globalAlpha = 0.25; c.fill(); c.globalAlpha = 1;
    scallop(c, cx, cy, rx, ry, 16, 0.09); c.fillStyle = p.medal; c.fill(); c.lineWidth = u * 1.2; c.strokeStyle = p.ink; c.stroke();
    scallop(c, cx, cy, rx * 0.8, ry * 0.8, 12, 0.1); c.fillStyle = p.medal2; c.fill(); c.strokeStyle = p.accent; c.lineWidth = u; c.stroke();
    var R = Math.min(rx, ry), i;
    for (i = 0; i < 16; i++) {
      var a = i / 16 * TAU;
      leaf(c, cx + Math.cos(a) * rx * 0.36, cy + Math.sin(a) * ry * 0.36, R * 0.32, R * 0.08, a, p.leaf, null);
    }
    for (i = 0; i < 8; i++) {
      var b = (i + 0.5) / 8 * TAU;
      rosette(c, cx + Math.cos(b) * rx * 0.62, cy + Math.sin(b) * ry * 0.62, R * 0.1, 8, p.medal, p.light, p.accent, p.ink);
    }
    scallop(c, cx, cy, R * 0.34, R * 0.34, 8, 0.14); c.fillStyle = p.field; c.fill(); c.strokeStyle = p.accent; c.lineWidth = u; c.stroke();
    rosette(c, cx, cy, R * 0.26, 12, p.medal, p.light, p.accent, p.ink);
    if (!corner) {
      // السرترنج فوق وجوه
      [-1, 1].forEach(function (s) {
        var py = cy + s * ry * 1.17;
        c.beginPath(); c.moveTo(cx, py - s * R * 0.16); c.quadraticCurveTo(cx + R * 0.16, py, cx, py + s * R * 0.16); c.quadraticCurveTo(cx - R * 0.16, py, cx, py - s * R * 0.16);
        c.fillStyle = p.medal; c.fill(); c.strokeStyle = p.ink; c.lineWidth = u; c.stroke();
        rosette(c, cx, py + s * R * 0.25, R * 0.09, 8, p.medal2, p.light, p.accent, null);
      });
    }
  }

  function lattice(c, fx, fy, fw, fh, p, u) {
    var s = u * 34, x, y;
    c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
    c.strokeStyle = p.accent; c.globalAlpha = 0.55; c.lineWidth = u * 0.9;
    for (x = -fh; x < fw + fh; x += s) {
      c.beginPath(); c.moveTo(fx + x, fy); c.lineTo(fx + x + fh, fy + fh); c.stroke();
      c.beginPath(); c.moveTo(fx + x, fy + fh); c.lineTo(fx + x + fh, fy); c.stroke();
    }
    c.globalAlpha = 1;
    for (x = 0; x <= fw + s; x += s) for (y = 0; y <= fh + s; y += s) {
      rosette(c, fx + x, fy + y, u * 6, 8, p.medal, p.light, p.accent, p.ink);
      rosette(c, fx + x + s / 2, fy + y + s / 2, u * 3.6, 6, p.light, p.accent, p.medal, null);
    }
    c.restore();
  }

  function mihrab(c, fx, fy, fw, fh, p, u, r) {
    var cx = fx + fw / 2, ax = fx + fw * 0.12, aw = fw * 0.76, top = fy + fh * 0.1, shoulder = fy + fh * 0.34, bottom = fy + fh * 0.93;
    // خلفية الكوشة
    c.fillStyle = p.medal2; c.fillRect(fx, fy, fw, shoulder - fy + u * 4);
    c.save(); c.beginPath(); c.rect(fx, fy, fw, shoulder - fy); c.clip();
    fieldVines(c, fx, fy, fw, (shoulder - fy), { accent: p.accent, leaf: p.light, medal: p.medal, field: p.medal2, light: p.light, dot: p.dot }, r, u * 0.8, 5, false);
    c.restore();
    // القوس
    c.beginPath(); c.moveTo(ax, bottom); c.lineTo(ax, shoulder);
    c.bezierCurveTo(ax, top + fh * 0.12, cx - aw * 0.12, top + fh * 0.03, cx, top);
    c.bezierCurveTo(cx + aw * 0.12, top + fh * 0.03, ax + aw, top + fh * 0.12, ax + aw, shoulder);
    c.lineTo(ax + aw, bottom); c.closePath();
    c.fillStyle = p.field; c.fill(); c.lineWidth = u * 3; c.strokeStyle = p.accent; c.stroke();
    c.save(); c.clip();
    fieldVines(c, ax, top, aw, bottom - top, p, r, u * 0.9, 9, false);
    // القنديل
    var ly = top + fh * 0.2;
    c.strokeStyle = p.accent; c.lineWidth = u * 1.2; c.beginPath(); c.moveTo(cx, top); c.lineTo(cx, ly); c.stroke();
    c.beginPath(); c.moveTo(cx - u * 12, ly); c.quadraticCurveTo(cx - u * 15, ly + u * 22, cx, ly + u * 30); c.quadraticCurveTo(cx + u * 15, ly + u * 22, cx + u * 12, ly); c.closePath();
    c.fillStyle = p.medal; c.fill(); c.strokeStyle = p.ink; c.stroke();
    rosette(c, cx, ly + u * 14, u * 6, 8, p.light, p.accent, p.dot, null);
    c.restore();
    // أعمدة
    [ax + u * 6, ax + aw - u * 6].forEach(function (x) {
      c.fillStyle = p.accent; c.fillRect(x - u * 2, shoulder, u * 4, bottom - shoulder);
      for (var y = shoulder + u * 8; y < bottom; y += u * 14) { c.beginPath(); c.arc(x, y, u * 2.6, 0, TAU); c.fillStyle = p.medal; c.fill(); }
    });
    c.fillStyle = p.medal2; c.fillRect(fx, bottom, fw, fy + fh - bottom);
    for (var x = fx + u * 10; x < fx + fw; x += u * 20) rosette(c, x, bottom + (fy + fh - bottom) / 2, u * 4.5, 8, p.medal, p.light, p.accent, null);
  }

  function tree(c, fx, fy, fw, fh, p, u, r) {
    var cx = fx + fw / 2, base = fy + fh * 0.86;
    // مزهرية
    c.beginPath(); c.moveTo(cx - fw * 0.12, base); c.quadraticCurveTo(cx - fw * 0.2, base + fh * 0.06, cx - fw * 0.08, base + fh * 0.11);
    c.lineTo(cx + fw * 0.08, base + fh * 0.11); c.quadraticCurveTo(cx + fw * 0.2, base + fh * 0.06, cx + fw * 0.12, base); c.closePath();
    c.fillStyle = p.medal; c.fill(); c.strokeStyle = p.ink; c.lineWidth = u; c.stroke();
    rosette(c, cx, base + fh * 0.06, u * 7, 8, p.medal2, p.light, p.accent, null);
    function branch(x, y, ang, len, depth) {
      var x2 = x + Math.cos(ang) * len, y2 = y + Math.sin(ang) * len;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(ang + 0.4) * len * 0.5, y + Math.sin(ang + 0.4) * len * 0.5, x2, y2);
      c.strokeStyle = p.accent; c.lineWidth = Math.max(u * 0.8, depth * u * 1.1); c.stroke();
      leaf(c, (x + x2) / 2, (y + y2) / 2, u * 9, u * 3, ang - 1.1, p.leaf, null);
      leaf(c, (x + x2) / 2, (y + y2) / 2, u * 9, u * 3, ang + 1.1, p.leaf, null);
      if (depth <= 0) {
        if (r() > 0.4) rosette(c, x2, y2, u * 5.5, 8, p.medal, p.light, p.accent, p.ink);
        else boteh(c, x2, y2, u * 0.6, ang + 1.6, p.medal2, p.light);
        return;
      }
      branch(x2, y2, ang - 0.45 - r() * 0.25, len * 0.72, depth - 1);
      branch(x2, y2, ang + 0.35 + r() * 0.2, len * 0.68, depth - 1);
    }
    c.save(); c.beginPath(); c.rect(fx, fy, fw / 2 + 1, fh); c.clip();
    branch(cx, base, -Math.PI / 2, fh * 0.2, 5);
    c.restore();
    // نعكس النص الأيمن من الأيسر
    c.save(); c.beginPath(); c.rect(cx, fy, fw / 2, fh); c.clip();
    c.translate(cx * 2, 0); c.scale(-1, 1);
    c.drawImage(c.canvas, 0, 0, c.canvas.width, c.canvas.height, 0, 0, c.canvas.width, c.canvas.height);
    c.restore();
  }

  /* ملمس العقد واللمعة */
  function finish(c, W, H, u, silk, flat) {
    var t = document.createElement('canvas'); var k = Math.max(3, Math.round(u * 1.6)); t.width = k; t.height = k;
    var q = t.getContext('2d');
    q.fillStyle = 'rgba(0,0,0,0.10)'; q.fillRect(0, k - 1, k, 1); q.fillRect(k - 1, 0, 1, k);
    q.fillStyle = 'rgba(255,255,255,0.05)'; q.fillRect(0, 0, k - 1, 1);
    c.fillStyle = c.createPattern(t, 'repeat'); c.fillRect(0, 0, W, H);
    var g = flat ? c.createLinearGradient(0, 0, 0, H) : c.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, 'rgba(255,255,255,' + (silk ? 0.12 : 0.05) + ')');
    g.addColorStop(0.5, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(0,0,0,0.12)');
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }

  /* الدالة الرئيسية */
  function render(opts) {
    var W = opts.w, H = opts.h, p = PAL[opts.pal] || PAL.royal, r = rng(opts.seed || 3);
    var cv = opts.canvas || document.createElement('canvas'); cv.width = W; cv.height = H;
    var c = cv.getContext('2d', opts.cpu ? { willReadFrequently: true } : undefined);
    var u = Math.min(W, H) / 220;
    var b = Math.min(W, H) * 0.13;
    var f = drawBorder(c, W, H, p, b, u);
    var fx = f, fy = f, fw = W - f * 2, fh = H - f * 2;
    c.save(); c.beginPath(); c.rect(fx, fy, fw, fh); c.clip();
    var g = c.createRadialGradient(fx + fw / 2, fy + fh / 2, 0, fx + fw / 2, fy + fh / 2, Math.max(fw, fh) * 0.7);
    g.addColorStop(0, p.field); g.addColorStop(1, p.field2); c.fillStyle = g; c.fillRect(fx, fy, fw, fh);
    var d = opts.design || 'medallion';
    if (d === 'medallion' || d === 'corner') {
      fieldVines(c, fx, fy, fw, fh, p, r, u, 7);
      sym4(c, fx + fw / 2, fy + fh / 2, function (q) { medallion(q, fw / 2, fh / 2, fw * 0.3, fh * 0.2, p, u, true); });
      medallion(c, fx + fw / 2, fy + fh / 2, fw * 0.3, fh * 0.21, p, u, false);
    } else if (d === 'afshan') {
      fieldVines(c, fx, fy, fw, fh, p, r, u, 5);
      lattice(c, fx, fy, fw, fh, p, u);
    } else if (d === 'mihrab') {
      mihrab(c, fx, fy, fw, fh, p, u, r);
    } else if (d === 'tree') {
      fieldVines(c, fx, fy, fw, fh, p, r, u * 0.7, 3);
      tree(c, fx, fy, fw, fh, p, u, r);
    }
    c.restore();
    c.strokeStyle = p.ink; c.lineWidth = u; c.strokeRect(fx, fy, fw, fh);
    finish(c, W, H, u, opts.silk);
    return cv;
  }

  /* شريط حاشية مستقل للفواصل بين الأقسام */
  function band(w, h, pal) {
    var cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    var c = cv.getContext('2d'), p = PAL[pal] || PAL.royal, u = h / 40, g = h * 0.16;
    guardStripe(c, 0, 0, w, g, p, true, u);
    mainBand(c, 0, g, w, h - g * 2, p, true, u);
    guardStripe(c, 0, h - g, w, g, p, true, u);
    finish(c, w, h, u * 0.7, false, true);
    return cv;
  }

  /* خريطة العقد: نسخة صغيرة كل بكسل فيها عقدة */
  function knotMap(src, kw) {
    var kh = Math.round(kw * src.height / src.width);
    var cv = document.createElement('canvas'); cv.width = kw; cv.height = kh;
    var c = cv.getContext('2d', { willReadFrequently: true }); c.imageSmoothingQuality = 'high'; c.drawImage(src, 0, 0, kw, kh);
    var km = { canvas: cv, w: kw, h: kh, _d: null };
    // ألوان العقد تنقرى بس لما نحتاجها (العدسة والشانه)
    Object.defineProperty(km, 'data', { get: function () { if (!km._d) km._d = c.getImageData(0, 0, kw, kh).data; return km._d; } });
    return km;
  }
  /* يرسم العقد مكبّرة: كل عقدة شكل منفوخ بظل */
  function drawKnots(ctx, km, sx, sy, cols, rows, cell, ox, oy) {
    ox = ox || 0; oy = oy || 0; var data = km.data;
    for (var j = 0; j < rows; j++) for (var i = 0; i < cols; i++) {
      var x = Math.min(km.w - 1, Math.max(0, Math.floor(sx + i))), y = Math.min(km.h - 1, Math.max(0, Math.floor(sy + j)));
      var k = (y * km.w + x) * 4, rr = data[k], gg = data[k + 1], bb = data[k + 2];
      var px = ox + i * cell, py = oy + j * cell;
      ctx.fillStyle = 'rgb(' + (rr * 0.55 | 0) + ',' + (gg * 0.55 | 0) + ',' + (bb * 0.55 | 0) + ')';
      ctx.fillRect(px, py, cell, cell);
      ctx.fillStyle = 'rgb(' + rr + ',' + gg + ',' + bb + ')';
      ctx.beginPath();
      ctx.ellipse(px + cell * 0.3, py + cell * 0.5, cell * 0.26, cell * 0.44, 0.25, 0, TAU);
      ctx.ellipse(px + cell * 0.7, py + cell * 0.5, cell * 0.26, cell * 0.44, -0.25, 0, TAU);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.16)';
      ctx.fillRect(px + cell * 0.2, py + cell * 0.18, cell * 0.16, cell * 0.3);
      ctx.fillRect(px + cell * 0.62, py + cell * 0.18, cell * 0.16, cell * 0.3);
    }
  }

  /* نسخة سريعة: العقد ككتل مع ظل جاهز، بدل رسم كل عقدة لوحدها */
  function wovenFast(km, cell) {
    var out = document.createElement('canvas'); out.width = km.w * cell; out.height = km.h * cell;
    var c = out.getContext('2d'); c.imageSmoothingEnabled = false;
    c.drawImage(km.canvas, 0, 0, out.width, out.height);
    var t = document.createElement('canvas'); t.width = cell; t.height = cell;
    var q = t.getContext('2d');
    q.fillStyle = 'rgba(0,0,0,0.28)'; q.fillRect(0, 0, cell, cell);
    q.globalCompositeOperation = 'destination-out';
    q.beginPath(); q.ellipse(cell * 0.3, cell * 0.5, cell * 0.27, cell * 0.46, 0.25, 0, TAU); q.ellipse(cell * 0.7, cell * 0.5, cell * 0.27, cell * 0.46, -0.25, 0, TAU); q.fill();
    q.globalCompositeOperation = 'source-over';
    q.fillStyle = 'rgba(255,255,255,0.14)'; q.fillRect(cell * 0.2, cell * 0.18, Math.max(1, cell * 0.16), cell * 0.3); q.fillRect(cell * 0.62, cell * 0.18, Math.max(1, cell * 0.16), cell * 0.3);
    c.fillStyle = c.createPattern(t, 'repeat'); c.fillRect(0, 0, out.width, out.height);
    return out;
  }

  window.Carpet = { wovenFast: wovenFast, render: render, band: band, knotMap: knotMap, drawKnots: drawKnots, PAL: PAL, rng: rng, rosette: rosette, leaf: leaf };
})();
