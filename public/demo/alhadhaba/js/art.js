/* رسوم توضيحية مولّدة بالكود: واجهات، ديكورات داخلية، مراحل البناء، خريطة، أيقونات */
(function () {
  'use strict';
  var G = '#E3B943', WARM = '#FFD58A';
  var uid = 0;
  function id(p) { uid += 1; return p + uid; }
  function attrs(a) { var s = ''; for (var k in a) { if (a[k] !== undefined && a[k] !== null) s += ' ' + k + '="' + a[k] + '"'; } return s; }
  function el(t, a, inner) { return '<' + t + attrs(a) + (inner === undefined ? '/>' : '>' + inner + '</' + t + '>'); }
  function rect(x, y, w, h, a) { a = a || {}; a.x = x; a.y = y; a.width = w; a.height = h; return el('rect', a); }
  function line(x1, y1, x2, y2, a) { a = a || {}; a.x1 = x1; a.y1 = y1; a.x2 = x2; a.y2 = y2; return el('line', a); }
  function poly(pts, a) { a = a || {}; a.points = pts; return el('polygon', a); }
  function path(d, a) { a = a || {}; a.d = d; return el('path', a); }
  function circ(cx, cy, r, a) { a = a || {}; a.cx = cx; a.cy = cy; a.r = r; return el('circle', a); }
  function ell(cx, cy, rx, ry, a) { a = a || {}; a.cx = cx; a.cy = cy; a.rx = rx; a.ry = ry; return el('ellipse', a); }
  function archD(x, y, w, h) { var r = w / 2; return 'M' + x + ' ' + (y + h) + 'V' + (y + r) + 'A' + r + ' ' + r + ' 0 0 1 ' + (x + w) + ' ' + (y + r) + 'V' + (y + h) + 'Z'; }
  function lin(gid, x1, y1, x2, y2, stops) {
    var s = stops.map(function (st) { return el('stop', { offset: st[0], 'stop-color': st[1], 'stop-opacity': st[2] === undefined ? 1 : st[2] }); }).join('');
    return el('linearGradient', { id: gid, x1: x1, y1: y1, x2: x2, y2: y2 }, s);
  }
  function rad(gid, stops) {
    var s = stops.map(function (st) { return el('stop', { offset: st[0], 'stop-color': st[1], 'stop-opacity': st[2] === undefined ? 1 : st[2] }); }).join('');
    return el('radialGradient', { id: gid }, s);
  }
  function glow(cx, cy, r, gid, cls) { return circ(cx, cy, r, { fill: 'url(#' + gid + ')', 'class': cls || 'glw' }); }
  function stoneJoints(x, y, w, h, row, col, color, op) {
    var s = '', r = 0;
    for (var yy = y + row; yy < y + h; yy += row) { s += line(x, yy, x + w, yy, { stroke: color, 'stroke-width': .8, opacity: op }); }
    for (var y0 = y; y0 < y + h; y0 += row) {
      var off = (r % 2) ? col / 2 : 0;
      for (var xx = x + off + col; xx < x + w; xx += col) { s += line(xx, y0, xx, Math.min(y0 + row, y + h), { stroke: color, 'stroke-width': .8, opacity: op }); }
      r++;
    }
    return s;
  }

  /* ---------- واجهة بأقواس (تنرسم بخطوط ذهبية للبطل) ---------- */
  function facadeArchShapes() {
    var S = [];
    function add(t, a, f, extra) { S.push({ t: t, a: a, f: f, x: extra || {} }); }
    add('rect', { x: 110, y: 130, width: 62, height: 270 }, '#2A2622');
    add('rect', { x: 428, y: 130, width: 62, height: 270 }, '#2A2622');
    add('rect', { x: 118, y: 146, width: 46, height: 104 }, 'url(#latt)');
    add('rect', { x: 436, y: 146, width: 46, height: 104 }, 'url(#latt)');
    add('rect', { x: 172, y: 92, width: 256, height: 308 }, 'url(#stone)', { joints: [172, 92, 256, 308] });
    add('rect', { x: 160, y: 70, width: 280, height: 24 }, '#CDBFA8');
    add('rect', { x: 100, y: 118, width: 400, height: 12 }, '#BFB09A');
    add('rect', { x: 166, y: 252, width: 268, height: 14 }, '#C4B59E');
    add('path', { d: archD(194, 122, 82, 126) }, 'url(#glass)', { win: true });
    add('path', { d: archD(324, 122, 82, 126) }, 'url(#glass)', { win: true });
    add('path', { d: archD(254, 296, 92, 104) }, '#1B1816', { door: true });
    add('rect', { x: 196, y: 300, width: 34, height: 62 }, 'url(#glass)', { win: true });
    add('rect', { x: 370, y: 300, width: 34, height: 62 }, 'url(#glass)', { win: true });
    add('rect', { x: 172, y: 94, width: 256, height: 16 }, 'url(#latt)');
    add('rect', { x: 172, y: 92, width: 10, height: 308 }, '#E6DCCB');
    add('rect', { x: 418, y: 92, width: 10, height: 308 }, '#E6DCCB');
    add('rect', { x: 290, y: 122, width: 20, height: 130 }, '#D9CDB9');
    add('rect', { x: 188, y: 226, width: 94, height: 22 }, 'url(#rail)');
    add('rect', { x: 318, y: 226, width: 94, height: 22 }, 'url(#rail)');
    add('rect', { x: 20, y: 376, width: 214, height: 34 }, '#2E2924');
    add('rect', { x: 366, y: 376, width: 214, height: 34 }, '#2E2924');
    add('rect', { x: 234, y: 350, width: 18, height: 60 }, '#3A342D');
    add('rect', { x: 348, y: 350, width: 18, height: 60 }, '#3A342D');
    add('rect', { x: 14, y: 370, width: 226, height: 8 }, '#4A433B');
    add('rect', { x: 360, y: 370, width: 226, height: 8 }, '#4A433B');
    add('rect', { x: 40, y: 400, width: 520, height: 10 }, '#3A3530');
    return S;
  }
  function archMullions(stroke, sw, op) {
    var s = '';
    [[194, 122], [324, 122]].forEach(function (p) {
      var cx = p[0] + 41, cy = p[1] + 41;
      for (var i = 1; i < 6; i++) {
        var ang = Math.PI - (Math.PI * i / 6);
        s += line(cx, cy, cx + Math.cos(ang) * 41, cy - Math.sin(ang) * 41, { stroke: stroke, 'stroke-width': sw, opacity: op, pathLength: 1, 'class': 'dl' });
      }
      s += line(p[0], cy, p[0] + 82, cy, { stroke: stroke, 'stroke-width': sw, opacity: op, pathLength: 1, 'class': 'dl' });
      s += line(cx, cy, cx, p[1] + 126, { stroke: stroke, 'stroke-width': sw, opacity: op, pathLength: 1, 'class': 'dl' });
    });
    s += line(300, 296, 300, 400, { stroke: stroke, 'stroke-width': sw, opacity: op, pathLength: 1, 'class': 'dl' });
    return s;
  }
  function defsCommon(p) {
    return lin(p + 'sky', 0, 0, 0, 1, [[0, '#0C0D12'], [1, '#1E1A14']]) +
      lin(p + 'glass', 0, 0, 0, 1, [[0, '#2B3440'], [1, '#14171C']]) +
      lin(p + 'glassOn', 0, 0, 0, 1, [[0, '#FFE2A8'], [1, '#E9A955']]) +
      rad(p + 'g', [[0, WARM, .85], [.4, WARM, .25], [1, WARM, 0]]) +
      lin(p + 'up', 0, 1, 0, 0, [[0, WARM, .55], [1, WARM, 0]]);
  }
  function facadeArch(opt) {
    opt = opt || {};
    var p = id('fa');
    var draw = !!opt.draw;
    var defs = el('defs', {},
      defsCommon(p) +
      lin(p + 'st', 0, 0, 0, 1, [[0, '#E1D6C3'], [1, '#C8BAA2']]) +
      el('pattern', { id: p + 'lt', width: 10, height: 10, patternUnits: 'userSpaceOnUse' }, rect(0, 0, 10, 10, { fill: '#1E1B18' }) + path('M5 0L10 5L5 10L0 5Z', { fill: 'none', stroke: '#8D7B5E', 'stroke-width': 1 })) +
      el('pattern', { id: p + 'rl', width: 8, height: 22, patternUnits: 'userSpaceOnUse' }, rect(0, 0, 8, 2, { fill: '#2A2520' }) + rect(3, 0, 2, 22, { fill: '#2A2520' })));
    function fix(f) { return f.replace('url(#stone)', 'url(#' + p + 'st)').replace('url(#latt)', 'url(#' + p + 'lt)').replace('url(#glass)', 'url(#' + p + 'glass)').replace('url(#rail)', 'url(#' + p + 'rl)'); }
    var shapes = facadeArchShapes();
    var fill = '', lines = '';
    shapes.forEach(function (s, i) {
      var a = Object.assign({}, s.a);
      var fa = Object.assign({}, a, { fill: fix(s.f) });
      if (s.x.win) fa['class'] = 'win';
      fill += el(s.t, fa);
      if (s.x.joints) fill += stoneJoints(s.x.joints[0], s.x.joints[1], s.x.joints[2], s.x.joints[3], 24, 64, '#A8987F', .7);
      var la = Object.assign({}, a, { fill: 'none', stroke: G, 'stroke-width': 1.4, pathLength: 1, 'class': 'dl', style: '--i:' + i });
      lines += el(s.t, la);
    });
    fill += archMullions('#9A8A70', 1.2, .9);
    // lights
    var lights = '';
    [[160, 300], [440, 300]].forEach(function (l) { lights += rect(l[0] - 4, l[1] - 10, 8, 16, { fill: '#2A2520' }) + glow(l[0], l[1] - 2, 46, p + 'g'); });
    [[200, 400], [400, 400]].forEach(function (u) { lights += poly((u[0] - 6) + ',' + u[1] + ' ' + (u[0] + 6) + ',' + u[1] + ' ' + (u[0] + 26) + ',' + (u[1] - 150) + ' ' + (u[0] - 26) + ',' + (u[1] - 150), { fill: 'url(#' + p + 'up)', 'class': 'glw' }); });
    var winOn = '';
    shapes.forEach(function (s) { if (s.x.win) { winOn += el(s.t, Object.assign({}, s.a, { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on' })); } });
    lights += glow(243, 344, 34, p + 'g') + glow(357, 344, 34, p + 'g') + rect(237, 338, 12, 10, { fill: '#FFE2A8' }) + rect(351, 338, 12, 10, { fill: '#FFE2A8' });
    var sky2 = draw ? '' : '';
    var stars = '';
    for (var si = 0; si < 22; si++) stars += circ((si * 131 + 37) % 600, 12 + (si * 47) % 70, si % 4 ? 1 : 1.5, { fill: '#F3E6C4', 'class': 'twk', style: 'animation-delay:' + (si % 5) * .5 + 's' });
    stars += circ(548, 48, 16, { fill: '#F1E4C3', opacity: .85 }) + circ(556, 42, 15, { fill: '#101116' });
    var plants = ell(76, 392, 30, 22, { fill: '#25301F' }) + ell(524, 392, 30, 22, { fill: '#25301F' }) + ell(92, 380, 18, 16, { fill: '#33412A' }) + ell(508, 380, 18, 16, { fill: '#33412A' });
    var sky = draw ? '' : rect(0, 0, 600, 460, { fill: 'url(#' + p + 'sky)' });
    var ground = rect(0, 410, 600, 50, { fill: '#121110' });
    var out = defs + sky +
      el('g', { 'class': 'fill-layer' }, stars + ground + fill + el('g', { 'class': 'win-layer' }, winOn + archMullions('#8A6B3B', 1.1, .8)) + el('g', { 'class': 'light-layer' }, lights) + plants) +
      (draw ? el('g', { 'class': 'line-layer' }, lines + archMullions(G, 1, .8) + line(20, 410, 580, 410, { stroke: G, 'stroke-width': 1.4, pathLength: 1, 'class': 'dl' })) : '');
    return out;
  }

  /* ---------- واجهة حديثة بالترافرتين ---------- */
  function facadeModern() {
    var p = id('fm');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'tr', 0, 0, 1, 1, [[0, '#E2D2B6'], [1, '#C6B191']]));
    var s = d + rect(0, 0, 600, 460, { fill: 'url(#' + p + 'sky)' }) + rect(0, 400, 600, 60, { fill: '#121110' });
    s += rect(90, 84, 250, 316, { fill: 'url(#' + p + 'tr)' });
    for (var y = 84 + 30; y < 400; y += 30) s += line(90, y, 340, y, { stroke: '#A99271', 'stroke-width': .8, opacity: .8 });
    for (var r = 0, y2 = 84; y2 < 400; y2 += 30, r++) for (var x = 90 + (r % 2 ? 60 : 120); x < 340; x += 120) s += line(x, y2, x, y2 + 30, { stroke: '#A99271', 'stroke-width': .8, opacity: .6 });
    s += rect(340, 124, 170, 276, { fill: '#272524' });
    for (var fx = 352; fx < 505; fx += 14) s += rect(fx, 132, 5, 120, { fill: '#8C6A3E' });
    s += rect(140, 116, 58, 148, { fill: 'url(#' + p + 'glass)', 'class': 'win' }) + rect(232, 116, 58, 148, { fill: 'url(#' + p + 'glass)', 'class': 'win' });
    s += rect(140, 116, 58, 148, { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on' }) + rect(232, 116, 58, 148, { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on', style: 'animation-delay:.6s' });
    s += rect(340, 262, 170, 8, { fill: '#3A3836' }) + rect(350, 230, 150, 32, { fill: 'rgba(170,190,200,.18)', stroke: '#5b5b5b' });
    s += rect(360, 300, 140, 100, { fill: '#1A1918' });
    for (var gy = 306; gy < 400; gy += 9) s += line(362, gy, 498, gy, { stroke: '#2E2C2A', 'stroke-width': 3 });
    s += rect(236, 300, 52, 100, { fill: '#3B2A20' }) + rect(236, 300, 52, 100, { fill: 'none', stroke: G, 'stroke-width': 1, opacity: .6 }) + circ(278, 352, 2.5, { fill: G });
    s += glow(222, 316, 40, p + 'g') + rect(219, 308, 6, 12, { fill: '#222' });
    s += rect(90, 84, 250, 6, { fill: '#F0E3CB' }) + rect(70, 396, 460, 6, { fill: '#2C2925' });
    s += path('M60 400 C 58 340 64 300 70 270', { stroke: '#4A3A28', 'stroke-width': 6, fill: 'none' });
    for (var k = 0; k < 7; k++) { var a = -1.1 + k * .37; s += path('M70 270 q ' + (Math.cos(a) * 40) + ' ' + (-20) + ' ' + (Math.cos(a) * 66) + ' ' + (Math.sin(a) * 30 + 22), { stroke: '#3E5A33', 'stroke-width': 5, fill: 'none', 'stroke-linecap': 'round' }); }
    s += poly('150,400 162,400 190,250 122,250', { fill: 'url(#' + p + 'up)', 'class': 'glw' }) + poly('254,400 266,400 294,250 226,250', { fill: 'url(#' + p + 'up)', 'class': 'glw' });
    return s;
  }

  /* ---------- واجهة معرض تجاري ---------- */
  function facadeCommercial() {
    var p = id('fc');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'in', 0, 0, 0, 1, [[0, '#F6D79C'], [1, '#B98345']]));
    var s = d + rect(0, 0, 600, 460, { fill: 'url(#' + p + 'sky)' }) + rect(0, 400, 600, 60, { fill: '#141312' });
    s += rect(60, 60, 480, 140, { fill: '#1D1D1F' });
    for (var x = 60; x <= 540; x += 60) s += line(x, 60, x, 200, { stroke: '#3A3833', 'stroke-width': 1 });
    for (var y = 60; y <= 200; y += 35) s += line(60, y, 540, y, { stroke: '#3A3833', 'stroke-width': 1 });
    s += rect(150, 120, 300, 48, { fill: '#111' }) + el('text', { x: 300, y: 154, 'text-anchor': 'middle', fill: G, 'font-family': 'Alexandria, sans-serif', 'font-size': 26, 'font-weight': 600, 'class': 'sign' }, 'معرض الهضبة');
    s += glow(300, 144, 150, p + 'g');
    s += rect(60, 200, 480, 10, { fill: G, opacity: .85 });
    s += rect(60, 210, 480, 190, { fill: 'url(#' + p + 'in)', 'class': 'win-on', style: 'opacity:1' });
    s += rect(60, 210, 480, 190, { fill: 'rgba(20,20,22,.28)' });
    // ديكور داخلي ظاهر
    s += rect(100, 330, 90, 50, { fill: '#5C4635' }) + rect(108, 300, 74, 34, { fill: '#7B6655', rx: 10 });
    s += line(260, 230, 260, 290, { stroke: '#2a2a2a' }) + path('M240 290h40l-8 18h-24z', { fill: '#2B2B2B' }) + rect(225, 340, 70, 40, { fill: '#3B2D24' });
    s += rect(330, 250, 150, 100, { fill: '#3A2E26' });
    for (var i = 0; i < 3; i++) s += rect(340 + i * 48, 262, 36, 76, { fill: '#6C5644', rx: 18 });
    for (var mx = 60; mx <= 540; mx += 80) s += rect(mx - 1.5, 210, 3, 190, { fill: G });
    s += rect(60, 300, 480, 2, { fill: G, opacity: .5 });
    s += rect(40, 398, 520, 6, { fill: '#2C2925' });
    return s;
  }

  /* ---------- غرفة منظور ---------- */
  function room(p, c) {
    return poly('0,0 600,0 430,90 170,90', { fill: c.ceil }) +
      poly('0,0 170,90 170,300 0,420', { fill: c.left }) +
      poly('600,0 430,90 430,300 600,420', { fill: c.right }) +
      rect(170, 90, 260, 210, { fill: c.back }) +
      poly('170,300 430,300 600,420 0,420', { fill: 'url(#' + p + 'fl)' });
  }
  function floorVeins(op) {
    return path('M120 360 C 200 340 260 380 360 350 S 520 380 580 360', { stroke: '#D8D0C4', 'stroke-width': .8, fill: 'none', opacity: op }) +
      path('M40 400 C 140 380 220 410 300 392 S 470 410 560 396', { stroke: '#D8D0C4', 'stroke-width': .6, fill: 'none', opacity: op * .8 });
  }
  function living() {
    var p = id('lv');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'fl', 0, 0, 0, 1, [[0, '#8F877E'], [1, '#5F5851']]) + lin(p + 'scr', 0, 0, 0, 1, [[0, '#FFDDA0'], [1, '#E7A556']]));
    var s = d + room(p, { ceil: '#2C2723', left: '#675E55', right: '#5C544C', back: '#3A2A21' });
    for (var x = 176; x < 330; x += 11) s += rect(x, 90, 2, 210, { fill: '#2A1E17' });
    s += rect(332, 104, 86, 196, { fill: 'url(#' + p + 'scr)', 'class': 'win-on' });
    for (var gy = 104; gy < 300; gy += 14) for (var gx = 332; gx < 418; gx += 12) s += rect(gx + 2, gy + 2, 8, 10, { fill: 'rgba(60,35,15,.55)' });
    s += glow(375, 200, 130, p + 'g');
    s += line(170, 92, 430, 92, { stroke: WARM, 'stroke-width': 2, opacity: .9 });
    s += poly('30,90 120,120 120,210 30,200', { fill: '#3A3631', stroke: '#8F826F', 'stroke-width': 2 }) + path('M50 160 C 70 120 95 170 110 140', { stroke: '#B79A6C', 'stroke-width': 3, fill: 'none' });
    s += floorVeins(.35) + poly('120,330 480,330 560,400 40,400', { fill: '#4F4842', opacity: .9 });
    s += rect(330, 300, 90, 40, { fill: WARM, opacity: .08 });
    s += rect(195, 252, 210, 52, { fill: '#8A8178', rx: 16 }) + rect(205, 236, 190, 30, { fill: '#9A9187', rx: 14 });
    s += path('M440 300 q 70 -14 120 20 v 60 h -130 z', { fill: '#857C73' }) + path('M60 310 q 40 -30 110 -6 v 66 h -120 z', { fill: '#857C73' });
    s += rect(240, 322, 130, 16, { fill: '#C2B8AC', rx: 3 }) + rect(270, 338, 70, 26, { fill: '#2A2622' });
    s += line(300, 0, 300, 70, { stroke: '#6D6050' });
    var dots = '';
    for (var i = 0; i < 34; i++) { var a = i * 2.39996, r = 6 + Math.sqrt(i) * 13; var cx = 300 + Math.cos(a) * r * 1.5, cy = 105 + Math.sin(a) * r * .55; dots += line(300, 70, cx, cy, { stroke: '#7E705C', 'stroke-width': .5, opacity: .6 }) + circ(cx, cy, 2.6, { fill: '#FFE7B5', 'class': 'twk', style: 'animation-delay:' + (i % 7) * .3 + 's' }); }
    s += dots + glow(300, 105, 90, p + 'g');
    s += line(120, 230, 120, 300, { stroke: '#2a2a2a', 'stroke-width': 2 }) + path('M104 232h32l-6-26h-20z', { fill: '#F4D9A8', 'class': 'win-on' }) + glow(120, 225, 50, p + 'g');
    return s;
  }
  function dining() {
    var p = id('dn');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'fl', 0, 0, 0, 1, [[0, '#6E665E'], [1, '#3F3A35']]) + lin(p + 'mb', 0, 0, 1, 0, [[0, '#8E857A'], [.5, '#A89E92'], [1, '#7D746A']]));
    var s = d + room(p, { ceil: '#262220', left: '#4A4440', right: '#433D39', back: '#2B2622' });
    for (var x = 186; x < 430; x += 22) s += rect(x, 90, 3, 210, { fill: '#1F1B18' });
    s += rect(190, 196, 220, 46, { fill: 'url(#' + p + 'mb)' }) + path('M195 210 C 240 200 280 236 330 214 S 400 222 405 206', { stroke: '#D9D2C7', 'stroke-width': .8, fill: 'none', opacity: .7 });
    s += line(190, 196, 410, 196, { stroke: WARM, 'stroke-width': 2.4, 'class': 'win-on' }) + glow(300, 200, 120, p + 'g');
    [255, 300, 345].forEach(function (x, i) {
      s += line(x, 0, x, 152, { stroke: '#6A6158' }) + circ(x, 172, 20, { fill: 'rgba(255,230,180,.16)', stroke: '#CFC6B8', 'stroke-width': 1 }) + circ(x, 174, 4, { fill: '#FFE8B8', 'class': 'twk', style: 'animation-delay:' + i * .4 + 's' }) + glow(x, 174, 40, p + 'g');
    });
    s += floorVeins(.25);
    s += ell(300, 296, 140, 24, { fill: '#5B524A' }) + ell(300, 292, 140, 22, { fill: '#6F665D' }) + rect(286, 300, 28, 60, { fill: '#3C3530' }) + ell(300, 362, 46, 8, { fill: '#2E2925' });
    [[170, 306], [232, 318], [368, 318], [430, 306]].forEach(function (c) { s += rect(c[0] - 26, c[1], 52, 70, { fill: '#6E655D', rx: 18 }) + rect(c[0] - 26, c[1] + 40, 52, 30, { fill: '#5F5750', rx: 10 }); });
    return s;
  }
  function laundry() {
    var p = id('ld');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'fl', 0, 0, 0, 1, [[0, '#5E5852'], [1, '#3B3632']]) + lin(p + 'mb', 0, 0, 1, 1, [[0, '#E0D8CC'], [1, '#B9AFA2']]));
    var s = d + room(p, { ceil: '#3B3530', left: '#9C9285', right: '#8F8578', back: '#B9AE9F' });
    for (var x = 170; x < 230; x += 30) s += rect(x + 1, 92, 28, 206, { fill: '#C4BAAB', stroke: '#A69B8C' }) + rect(x + 13, 150, 2, 26, { fill: '#1A1A1A' });
    s += rect(232, 150, 136, 40, { fill: 'url(#' + p + 'mb)' }) + line(232, 150, 368, 150, { stroke: WARM, 'stroke-width': 2.2, 'class': 'win-on' }) + glow(300, 152, 90, p + 'g');
    for (var sx = 236; sx < 366; sx += 26) { s += rect(sx, 110, 22, 8, { fill: '#7D7770' }) + rect(sx, 118, 22, 8, { fill: '#9A948C' }) + rect(sx, 126, 22, 8, { fill: '#6E6862' }); }
    s += rect(232, 100, 136, 3, { fill: '#8F8578' }) + rect(232, 136, 136, 3, { fill: '#8F8578' });
    [[240, 214], [306, 214]].forEach(function (w) { s += rect(w[0], w[1], 58, 72, { fill: '#ECE8E2', rx: 4 }) + circ(w[0] + 29, w[1] + 42, 20, { fill: '#3A3A3C' }) + circ(w[0] + 29, w[1] + 42, 14, { fill: '#7E8C96' }) + rect(w[0] + 6, w[1] + 6, 20, 5, { fill: '#C9C4BC' }); });
    s += rect(232, 286, 136, 14, { fill: '#A89D8E' });
    s += rect(370, 92, 60, 208, { fill: '#C9BFB0', stroke: '#A69B8C' });
    for (var cy = 120; cy < 300; cy += 44) s += circ(400, cy, 12, { fill: '#3B342D' });
    s += rect(380, 110, 2, 24, { fill: '#1A1A1A' });
    s += floorVeins(.3);
    s += poly('430,90 600,0 600,420 430,300', { fill: '#857B6E' }) + rect(470, 160, 2, 60, { fill: '#1A1A1A' }) + rect(540, 150, 2, 70, { fill: '#1A1A1A' });
    return s;
  }
  function office() {
    var p = id('of');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'fl', 0, 0, 0, 1, [[0, '#9A938B'], [1, '#6A645E']]) + lin(p + 'sk', 0, 0, 0, 1, [[0, '#DDE3E0'], [1, '#B9C5B7']]));
    var s = d + room(p, { ceil: '#EAE6DF', left: '#CFC9C0', right: '#BDB6AC', back: '#D8D2C8' });
    s += rect(320, 104, 100, 190, { fill: 'url(#' + p + 'sk)' }) + ell(350, 260, 40, 34, { fill: '#7E9873' }) + ell(400, 250, 30, 40, { fill: '#6C8762' }) + rect(320, 104, 100, 190, { fill: 'none', stroke: '#1C1C1C', 'stroke-width': 4 });
    for (var y = 120; y < 290; y += 34) s += rect(182, y, 110, 4, { fill: '#6B5644' });
    for (var b = 0; b < 12; b++) s += rect(186 + (b % 6) * 17, 104 + Math.floor(b / 6) * 68, 10, 16, { fill: ['#3E3A36', '#9C8466', '#C8BFB1', '#5D4A3A'][b % 4] });
    s += line(200, 20, 400, 20, { stroke: '#FFF', 'stroke-width': 4 }) + line(150, 50, 450, 50, { stroke: '#FFF', 'stroke-width': 3, opacity: .8 });
    s += poly('430,90 600,0 600,420 430,300', { fill: 'rgba(40,40,40,.08)' });
    for (var gx = 0; gx < 3; gx++) s += line(430 + gx * 57, 90 - gx * 30, 430 + gx * 57, 300 + gx * 40, { stroke: '#151515', 'stroke-width': 4 });
    s += line(430, 200, 600, 190, { stroke: '#151515', 'stroke-width': 3 });
    s += floorVeins(.4);
    s += poly('160,300 360,300 400,330 120,330', { fill: '#8C6E52' }) + rect(120, 330, 280, 10, { fill: '#6B5240' }) + rect(130, 340, 10, 50, { fill: '#2A2A2A' }) + rect(380, 340, 10, 50, { fill: '#2A2A2A' });
    s += rect(230, 262, 70, 40, { fill: '#1E1E1E', rx: 3 }) + rect(260, 300, 10, 4, { fill: '#333' });
    s += rect(240, 340, 60, 50, { fill: '#2C2C2E', rx: 12 }) + rect(246, 300, 48, 46, { fill: '#3A3A3D', rx: 12 });
    return s;
  }
  function shop() {
    var p = id('sh');
    var d = el('defs', {}, defsCommon(p) + lin(p + 'fl', 0, 0, 0, 1, [[0, '#D9D1C6'], [1, '#B4AA9D']]) + lin(p + 'wd', 0, 0, 1, 1, [[0, '#CFA676'], [1, '#B0845A']]));
    var s = d + room(p, { ceil: '#2B2724', left: '#C7B9A6', right: '#BDAF9B', back: '#C29A6D' });
    s += rect(170, 90, 260, 210, { fill: 'url(#' + p + 'wd)' });
    var cols = [182, 214, 246, 278, 310, 342, 374, 400];
    var k = 0;
    [[100, 74], [182, 74]].forEach(function (row) {
      for (var c = 0; c < 8; c++) {
        var x = 178 + c * 31, w = 24, h = row[1];
        if ((c + (row[0] > 150 ? 1 : 0)) % 3 === 0) { s += rect(x - 4, row[0] + 18, 56 > 0 ? 32 : 0, 28, { fill: '#7B5638', rx: 14 }); }
        else { s += rect(x, row[0], w, h, { fill: '#7B5638', rx: 12 }); s += circ(x + 12, row[0] + h - 16, 6, { fill: ['#E8C9A0', '#C46A4C', '#F0E0C4', '#9E6B3F'][k++ % 4] }); }
      }
    });
    s += line(170, 92, 430, 92, { stroke: WARM, 'stroke-width': 2 }) + glow(300, 170, 150, p + 'g');
    for (var i = 0; i < 5; i++) s += circ(210 + i * 45, 40 - Math.abs(2 - i) * 6, 4, { fill: '#FFE6B0', 'class': 'twk', style: 'animation-delay:' + i * .3 + 's' });
    s += floorVeins(.2);
    s += rect(130, 298, 340, 66, { fill: 'rgba(230,240,245,.22)', stroke: '#E8E3DA' }) + rect(130, 364, 340, 26, { fill: '#5A4230' });
    for (var j = 0; j < 9; j++) s += rect(148 + j * 35, 340, 24, 14, { fill: ['#E7C38E', '#C77E58', '#F3E3C8', '#A3683D'][j % 4], rx: 5 });
    s += line(130, 330, 470, 330, { stroke: '#E8E3DA', opacity: .7 });
    return s;
  }

  var ARTS = { 'facade-arch': function () { return facadeArch({}); }, 'facade-modern': facadeModern, 'facade-commercial': facadeCommercial, living: living, dining: dining, laundry: laundry, office: office, shop: shop };
  function art(name) {
    var vb = name.indexOf('facade') === 0 ? '0 0 600 460' : '0 0 600 420';
    return '<svg viewBox="' + vb + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' + (ARTS[name] ? ARTS[name]() : '') + '</svg>';
  }

  /* ---------- مراحل البناء ---------- */
  function processArt() {
    var p = id('pr');
    var s = el('defs', {}, defsCommon(p) +
      el('pattern', { id: p + 'grid', width: 20, height: 20, patternUnits: 'userSpaceOnUse' }, path('M20 0H0V20', { fill: 'none', stroke: G, 'stroke-width': .5, opacity: .18 })) +
      lin(p + 'st', 0, 0, 0, 1, [[0, '#E1D6C3'], [1, '#C8BAA2']]));
    s += rect(0, 0, 520, 440, { fill: 'url(#' + p + 'grid)', 'class': 'p-grid' });
    // stars
    var stars = '';
    for (var i = 0; i < 18; i++) stars += circ((i * 137) % 520, 14 + (i * 53) % 110, 1.1, { fill: '#F3E6C4', 'class': 'twk', style: 'animation-delay:' + (i % 6) * .4 + 's' });
    s += el('g', { 'class': 'p-stars' }, stars);
    // sketch
    var sk = '';
    var dash = { fill: 'none', stroke: G, 'stroke-width': 1.3, 'stroke-dasharray': '6 5', pathLength: undefined };
    sk += rect(130, 110, 260, 270, dash) + path(archD(168, 150, 70, 96), dash) + path(archD(282, 150, 70, 96), dash) + path(archD(220, 290, 80, 90), dash) + line(118, 100, 402, 100, dash);
    sk += line(130, 80, 390, 80, { stroke: G, 'stroke-width': 1 }) + path('M130 74v12M390 74v12', { stroke: G }) + el('text', { x: 260, y: 72, fill: G, 'font-size': 13, 'text-anchor': 'middle', 'font-family': 'Outfit, sans-serif' }, '12.00 m');
    sk += circ(445, 120, 26, { fill: 'none', stroke: G, 'stroke-width': 1, opacity: .7 }) + path('M445 94v52M419 120h52', { stroke: G, 'stroke-width': .8, opacity: .7 }) + path('M436 360 L470 250 L478 254 L444 364 Z', { fill: G, opacity: .9 }) + path('M436 360 l3 10 l5 -6z', { fill: '#F6E7B8' });
    s += el('g', { 'class': 'p-sketch' }, sk);
    // structure
    var st = '';
    st += rect(0, 380, 520, 60, { fill: '#1A1816' }) + rect(110, 372, 300, 14, { fill: '#6E6B67', 'class': 'p-slab' });
    for (var rx = 116; rx < 410; rx += 12) st += line(rx, 372, rx, 386, { stroke: '#A9733F', 'stroke-width': 1.2, 'class': 'p-rebar' });
    st += line(110, 379, 410, 379, { stroke: '#A9733F', 'stroke-width': 1.2, 'class': 'p-rebar' });
    [134, 210, 296, 372].forEach(function (x, i) {
      st += rect(x, 240, 14, 132, { fill: '#8A8784', 'class': 'p-col', style: '--d:' + (i * .08) + 's' });
      st += rect(x, 112, 14, 128, { fill: '#8A8784', 'class': 'p-col', style: '--d:' + (.45 + i * .08) + 's' });
    });
    st += rect(122, 232, 276, 12, { fill: '#9B9894', 'class': 'p-beam', style: '--d:.35s' }) + rect(122, 102, 276, 12, { fill: '#9B9894', 'class': 'p-beam', style: '--d:.8s' });
    s += el('g', { 'class': 'p-struct' }, st);
    // crane
    var cr = '';
    for (var cy = 380; cy > 40; cy -= 20) cr += path('M456 ' + cy + 'L472 ' + (cy - 20) + 'M472 ' + cy + 'L456 ' + (cy - 20), { stroke: G, 'stroke-width': 1, opacity: .7 });
    cr += line(456, 380, 456, 40, { stroke: G, 'stroke-width': 1.6 }) + line(472, 380, 472, 40, { stroke: G, 'stroke-width': 1.6 }) + line(240, 40, 500, 40, { stroke: G, 'stroke-width': 2 }) + line(240, 52, 456, 52, { stroke: G, 'stroke-width': 1 }) + rect(486, 40, 16, 22, { fill: G, opacity: .8 });
    cr += el('g', { 'class': 'p-hook' }, line(300, 52, 300, 140, { stroke: G, 'stroke-width': 1 }) + rect(282, 140, 36, 10, { fill: '#9B9894' }));
    s += el('g', { 'class': 'p-crane' }, cr);
    // finish
    var fn = '';
    fn += rect(130, 114, 260, 118, { fill: 'url(#' + p + 'st)' }) + rect(130, 244, 260, 128, { fill: 'url(#' + p + 'st)' });
    fn += stoneJoints(130, 114, 260, 118, 22, 56, '#A8987F', .7) + stoneJoints(130, 244, 260, 128, 22, 56, '#A8987F', .7);
    fn += rect(118, 96, 284, 18, { fill: '#CDBFA8' }) + rect(122, 230, 276, 14, { fill: '#C4B59E' }) + line(118, 114, 402, 114, { stroke: G, 'stroke-width': 1.2 });
    fn += path(archD(168, 132, 70, 96), { fill: 'url(#' + p + 'glass)' }) + path(archD(282, 132, 70, 96), { fill: 'url(#' + p + 'glass)' });
    fn += path(archD(220, 282, 80, 90), { fill: '#1B1816' }) + rect(150, 276, 44, 64, { fill: 'url(#' + p + 'glass)' }) + rect(326, 276, 44, 64, { fill: 'url(#' + p + 'glass)' });
    s += el('g', { 'class': 'p-finish' }, fn);
    // lights / handover
    var lt = '';
    lt += path(archD(168, 132, 70, 96), { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on' }) + path(archD(282, 132, 70, 96), { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on', style: 'animation-delay:.5s' });
    lt += rect(150, 276, 44, 64, { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on' }) + rect(326, 276, 44, 64, { fill: 'url(#' + p + 'glassOn)', 'class': 'win-on' });
    lt += glow(120, 290, 40, p + 'g') + glow(400, 290, 40, p + 'g') + poly('172,380 182,380 206,240 148,240', { fill: 'url(#' + p + 'up)' }) + poly('338,380 348,380 372,240 314,240', { fill: 'url(#' + p + 'up)' });
    lt += ell(96, 374, 26, 18, { fill: '#2C3A25' }) + ell(424, 374, 26, 18, { fill: '#2C3A25' });
    lt += el('g', { 'class': 'p-key' }, rect(392, 392, 116, 34, { rx: 17, fill: G }) + circ(410, 409, 6, { fill: 'none', stroke: '#0A0A0B', 'stroke-width': 2.2 }) + path('M416 409h14v5', { fill: 'none', stroke: '#0A0A0B', 'stroke-width': 2.2 }) + el('text', { x: 470, y: 414, fill: '#0A0A0B', 'font-size': 13, 'font-weight': 600, 'text-anchor': 'middle', 'font-family': 'Alexandria, sans-serif' }, 'تم التسليم'));
    s += el('g', { 'class': 'p-light' }, lt);
    // paper plan
    var pl = '';
    pl += rect(0, 0, 300, 230, { fill: '#F2ECE0', rx: 6 }) + rect(14, 14, 272, 202, { fill: 'none', stroke: '#B8AE9D', 'stroke-width': 1 });
    var pc = { fill: 'none', stroke: '#2A2622', 'stroke-width': 3 };
    pl += rect(36, 34, 228, 150, pc) + line(130, 34, 130, 120, pc) + line(36, 120, 200, 120, pc) + line(200, 84, 264, 84, pc) + line(200, 84, 200, 184, pc);
    pl += path('M130 92 a 22 22 0 0 1 22 22', { fill: 'none', stroke: '#2A2622', 'stroke-width': 1 }) + path('M60 120 a 22 22 0 0 0 22 22', { fill: 'none', stroke: '#2A2622', 'stroke-width': 1 });
    ['صالة', 'مطبخ', 'نوم', 'استقبال'].forEach(function (t, i) { pl += el('text', { x: [82, 232, 232, 118][i], y: [80, 62, 138, 158][i], 'font-size': 12, 'text-anchor': 'middle', fill: '#5B5349', 'font-family': 'IBM Plex Sans Arabic, sans-serif' }, t); });
    pl += line(36, 200, 264, 200, { stroke: '#8E8577', 'stroke-width': 1 }) + el('text', { x: 150, y: 214, 'font-size': 10, 'text-anchor': 'middle', fill: '#8E8577', 'font-family': 'Outfit, sans-serif' }, '12.00');
    pl += el('g', { transform: 'translate(238 188) rotate(-14)' }, el('g', { 'class': 'p-stamp' }, circ(0, 0, 28, { fill: 'none', stroke: '#B8912C', 'stroke-width': 2.5 }) + circ(0, 0, 22, { fill: 'none', stroke: '#B8912C', 'stroke-width': 1 }) + el('text', { y: 4, 'font-size': 11, 'font-weight': 700, 'text-anchor': 'middle', fill: '#B8912C', 'font-family': 'Alexandria, sans-serif' }, 'مُصادَق')));
    s += el('g', { 'class': 'p-plan' }, el('g', { transform: 'translate(110 90)' }, pl));
    return s;
  }

  /* ---------- خريطة توضيحية ---------- */
  function mapArt() {
    var p = id('mp');
    var s = el('defs', {}, rad(p + 'g', [[0, G, .5], [1, G, 0]]));
    s += rect(0, 0, 520, 400, { fill: '#141416' });
    var blocks = [[20, 20, 140, 90], [180, 20, 120, 60], [320, 20, 180, 100], [20, 140, 100, 110], [140, 120, 150, 70], [320, 150, 80, 90], [420, 150, 80, 110], [20, 280, 160, 100], [200, 230, 100, 150], [320, 280, 180, 100]];
    blocks.forEach(function (b) { s += rect(b[0], b[1], b[2], b[3], { fill: '#1E1E21', rx: 6 }); });
    s += path('M0 214 C 120 206 260 222 520 200', { stroke: '#2D2C2A', 'stroke-width': 22, fill: 'none' }) + path('M0 214 C 120 206 260 222 520 200', { stroke: G, 'stroke-width': 1.5, fill: 'none', 'stroke-dasharray': '10 8', opacity: .7 });
    s += path('M306 0 V400', { stroke: '#2A2927', 'stroke-width': 14 }) + path('M0 120 H520', { stroke: '#252422', 'stroke-width': 8 }) + path('M120 400 L190 214', { stroke: '#252422', 'stroke-width': 8 });
    s += el('text', { x: 90, y: 246, fill: '#CFC6B4', 'font-size': 14, 'font-family': 'IBM Plex Sans Arabic, sans-serif' }, 'شارع 14 رمضان');
    // mosque
    s += el('g', { transform: 'translate(352 168)' }, path('M0 40 V24 a 18 18 0 0 1 36 0 V40 Z', { fill: '#3A3833' }) + rect(42, 0, 8, 40, { fill: '#3A3833' }) + circ(46, -3, 4, { fill: '#3A3833' }) + el('text', { x: 18, y: 58, 'text-anchor': 'middle', fill: '#9E9688', 'font-size': 12, 'font-family': 'IBM Plex Sans Arabic, sans-serif' }, 'جامع سعدية العمري'));
    s += circ(270, 236, 60, { fill: 'url(#' + p + 'g)', 'class': 'pulse' });
    s += el('g', { transform: 'translate(270 236)' }, path('M0 0 C -18 -22 -20 -30 -20 -38 a 20 20 0 0 1 40 0 c 0 8 -2 16 -20 38 Z', { fill: G }) + circ(0, -38, 8, { fill: '#0A0A0B' }));
    s += el('text', { x: 270, y: 262, 'text-anchor': 'middle', fill: G, 'font-size': 14, 'font-weight': 600, 'font-family': 'Alexandria, sans-serif' }, 'الهضبة');
    return s;
  }

  /* ---------- أيقونات الخدمات ---------- */
  var ICONS = {
    arch: '<path d="M8 40 24 8 40 40"/><path d="M14 28h20"/><circle cx="24" cy="8" r="3"/><path d="M6 44h36"/>',
    interior: '<path d="M10 30h28v8H10z"/><path d="M8 26v14M40 26v14"/><path d="M14 30v-6h20v6"/><path d="M24 6v8"/><path d="M18 14h12l-3 6h-6z"/>',
    build: '<path d="M10 44V8h4v36"/><path d="M14 10h26"/><path d="M14 14l8-4"/><path d="M34 10v10"/><path d="M28 20h12v8H28z"/><path d="M6 44h36"/>',
    finish: '<path d="M8 10h26v10H8z"/><path d="M34 15h6v10H22v6"/><path d="M19 31h6v13h-6z"/>'
  };
  function icon(k) { return '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[k] + '</svg>'; }

  window.HDArt = { art: art, heroFacade: function () { return facadeArch({ draw: true }); }, process: processArt, map: mapArt, icon: icon };
})();
