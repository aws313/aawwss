/* ITACA demo: procedural ceramic textures (no photos needed).
   Every texture is drawn in the browser from a few numbers in data.js,
   so the catalog stays light and each slab can be zoomed sharply. */
(function () {
  'use strict';

  function rng(seed) {
    var s = (seed >>> 0) || 1;
    return function () { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; return (s >>> 0) / 4294967296; };
  }
  function makeNoise(seed) {
    var r = rng(seed), P = new Uint8Array(512), p = [], G = new Float32Array(256), i, j, t;
    for (i = 0; i < 256; i++) p[i] = i;
    for (i = 255; i > 0; i--) { j = (r() * (i + 1)) | 0; t = p[i]; p[i] = p[j]; p[j] = t; }
    for (i = 0; i < 512; i++) P[i] = p[i & 255];
    for (i = 0; i < 256; i++) G[i] = r();
    return function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
      var u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf), X = xi & 255, Y = yi & 255;
      var a = G[P[P[X] + Y]], b = G[P[P[X + 1] + Y]], c = G[P[P[X] + Y + 1]], d = G[P[P[X + 1] + Y + 1]];
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
    };
  }
  function fbm(n, x, y, o) {
    var s = 0, a = 0.5, f = 1, norm = 0;
    for (var i = 0; i < o; i++) { s += a * n(x * f, y * f); norm += a; f *= 2.03; a *= 0.5; }
    return s / norm;
  }
  function hex(h) { h = h.replace('#', ''); return [parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
  function mix(a, b, t) { return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]; }
  function clamp(x) { return x < 0 ? 0 : x > 1 ? 1 : x; }

  var GEN = {
    marble: function (u, v, n, n2, P) {
      /* domain-warped flow lines + ridged crack network, faded in and out */
      var wx = u + (fbm(n, u * 1.3, v * 1.3, 5) - 0.5) * P.turb * 0.09;
      var wy = v + (fbm(n2, u * 1.3 + 5.2, v * 1.3 + 1.7, 5) - 0.5) * P.turb * 0.09;
      var d = (wx * P.ca + wy * P.sa) * P.freq;
      var line = 1 - Math.abs(Math.sin(d * Math.PI));
      var fade = clamp((fbm(n2, u * 1.8 + 9, v * 1.8, 4) - 0.32) * 2.4);
      var main = Math.pow(line, P.sharp) * fade;
      var ghost = Math.pow(line, 3) * 0.35;
      var rr = fbm(n, wx * 3.2 + 2, wy * 3.2 + 8, 6), ridge = 1 - Math.abs(2 * rr - 1);
      var crack = Math.pow(ridge, P.sharp * 1.6) * clamp((fbm(n, u * 2.5 + 4, v * 2.5 + 4, 3) - 0.42) * 3);
      var cloud = fbm(n2, u * 1.2, v * 1.2, 4);
      var c = mix(P.base, P.base2, clamp((cloud - 0.35) * 2) * 0.8);
      c = mix(c, P.base2, ghost);
      c = mix(c, P.vein2, clamp(crack * 0.8 + main * 0.5));
      c = mix(c, P.vein, clamp(Math.pow(line, P.sharp * 2.2) * fade * P.va));
      return c;
    },
    onyx: function (u, v, n, n2, P) {
      var t = fbm(n, u * 2, v * 2, 6);
      var s = Math.sin((v * P.freq + t * P.turb) * Math.PI);
      var band = (s + 1) / 2;
      var c = mix(P.base, P.base2, Math.pow(band, 1.6));
      var fine = Math.pow(1 - Math.abs(Math.sin((v * P.freq * 5 + t * P.turb * 3) * Math.PI)), 6);
      c = mix(c, P.vein, fine * 0.12);
      var glow = clamp(1.2 - Math.hypot(u - 0.5, v - 0.45) * 1.8);
      return mix(c, P.vein2, glow * 0.25);
    },
    travertine: function (u, v, n, n2, P) {
      var streak = fbm(n, u * 1.1, v * 16, 5);
      var cloud = fbm(n2, u * 2, v * 2, 4);
      var c = mix(P.base, P.base2, clamp((streak - 0.3) * 1.9));
      c = mix(c, P.vein2, clamp((cloud - 0.55) * 1.6) * 0.5);
      var pore = n2(u * 70, v * 26);
      if (pore > 0.9) c = mix(c, P.vein, clamp((pore - 0.9) * 8) * 0.7);
      return c;
    },
    stone: function (u, v, n, n2, P, r) {
      var cloud = fbm(n, u * 2.2, v * 2.2, 6);
      var c = mix(P.base, P.base2, clamp((cloud - 0.3) * 1.8));
      var fl = fbm(n2, u * 9, v * 9, 3);
      c = mix(c, P.vein2, clamp((fl - 0.62) * 3) * 0.45);
      var sp = r();
      if (sp > 0.985) c = mix(c, P.vein, 0.55); else if (sp < 0.012) c = mix(c, P.base2, 0.6);
      var j = (r() - 0.5) * P.grain;
      return [c[0] + j, c[1] + j, c[2] + j];
    },
    wood: function (u, v, n, n2, P, r) {
      var warp = fbm(n, u * 1.2, v * 3, 5);
      var ring = Math.sin((v * P.freq + warp * P.turb) * Math.PI);
      var c = mix(P.base, P.base2, (ring + 1) / 2 * 0.75);
      var fiber = n2(u * 4, v * 380);
      c = mix(c, P.vein, clamp((fiber - 0.55) * 1.8) * 0.45);
      var knot = fbm(n2, u * 3 + 7, v * 3, 3);
      c = mix(c, P.vein2, clamp((knot - 0.66) * 4) * 0.4);
      var j = (r() - 0.5) * P.grain;
      return [c[0] + j, c[1] + j, c[2] + j];
    },
    oxide: function (u, v, n, n2, P, r) {
      var a = fbm(n, u * 2.4, v * 2.4, 6), b = fbm(n2, u * 5, v * 5, 4);
      var c = mix(P.base, P.base2, clamp((a - 0.38) * 2.2));
      c = mix(c, P.vein, clamp((b - 0.6) * 3.2) * 0.85);
      c = mix(c, P.vein2, clamp((a - 0.7) * 4) * 0.6);
      var j = (r() - 0.5) * P.grain;
      return [c[0] + j, c[1] + j, c[2] + j];
    },
    terrazzo: function (u, v, n, n2, P, r) {
      var cloud = fbm(n, u * 3, v * 3, 4);
      var c = mix(P.base, P.base2, clamp((cloud - 0.4) * 1.6) * 0.6);
      var j = (r() - 0.5) * P.grain;
      return [c[0] + j, c[1] + j, c[2] + j];
    }
  };

  function prep(t) {
    var p = t.tex, a = (p.angle || 30) * Math.PI / 180;
    return {
      type: p.type, base: hex(p.base), base2: hex(p.base2 || p.base), vein: hex(p.vein || '#777777'),
      vein2: hex(p.vein2 || p.vein || '#999999'), va: p.va == null ? 0.9 : p.va,
      freq: p.freq || 3, turb: p.turb || 5, sharp: p.sharp || 18, ca: Math.cos(a), sa: Math.sin(a),
      grain: p.grain == null ? 10 : p.grain, chips: p.chips, seed: p.seed || 7
    };
  }

  var cache = {};
  function draw(tile, N) {
    var key = tile.id + '@' + N;
    if (cache[key]) return cache[key];
    var P = prep(tile), cv = document.createElement('canvas');
    cv.width = cv.height = N;
    var ctx = cv.getContext('2d'), img = ctx.createImageData(N, N), d = img.data;
    var n = makeNoise(P.seed), n2 = makeNoise(P.seed * 31 + 5), r = rng(P.seed * 977 + 3), g = GEN[P.type];
    var k = 0, x, y, c;
    for (y = 0; y < N; y++) {
      for (x = 0; x < N; x++) {
        c = g(x / N, y / N, n, n2, P, r);
        d[k++] = c[0]; d[k++] = c[1]; d[k++] = c[2]; d[k++] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);
    if (P.type === 'terrazzo' && P.chips) {
      var cr = rng(P.seed * 13 + 1), count = Math.round(N * N / 380), i, s, m, q, cx, cy;
      for (i = 0; i < count; i++) {
        cx = cr() * N; cy = cr() * N; s = (0.005 + cr() * cr() * 0.035) * N;
        ctx.fillStyle = P.chips[(cr() * P.chips.length) | 0];
        ctx.beginPath(); m = 5 + ((cr() * 3) | 0);
        for (q = 0; q < m; q++) {
          var ang = q / m * Math.PI * 2 + cr() * 0.6, rr = s * (0.6 + cr() * 0.6);
          ctx[q ? 'lineTo' : 'moveTo'](cx + Math.cos(ang) * rr, cy + Math.sin(ang) * rr);
        }
        ctx.closePath(); ctx.fill();
      }
    }
    cache[key] = cv;
    return cv;
  }

  var urls = {};
  function url(tile, N, q) {
    var key = tile.id + '@' + N;
    if (!urls[key]) urls[key] = draw(tile, N).toDataURL('image/jpeg', q || 0.86);
    return urls[key];
  }

  /* A repeating floor/wall unit: real tile proportions, grout, per-tile variation. */
  var furls = {};
  function surface(tile, o) {
    o = o || {};
    var size = (o.size || tile.sizes[0]).split('x').map(Number), wcm = size[0], hcm = size[1];
    var layout = o.layout || 'straight', grout = o.grout || '#d9d2c8', ppc = o.ppc || 2.4;
    var key = [tile.id, wcm, hcm, layout, grout, ppc].join('|');
    if (furls[key]) return furls[key];
    var SRC = 384, src = draw(tile, SRC), tw = Math.round(wcm * ppc), th = Math.round(hcm * ppc);
    var cols = 2, rows = 2;
    if (Math.max(wcm, hcm) / Math.min(wcm, hcm) >= 4) { cols = 1; rows = 4; }
    var W = tw * cols, H = th * rows, cv = document.createElement('canvas');
    cv.width = W; cv.height = H;
    var ctx = cv.getContext('2d'), r = rng(wcm * 131 + hcm * 7 + (tile.tex.seed || 3));
    ctx.fillStyle = grout; ctx.fillRect(0, 0, W, H);
    var gw = Math.max(1, Math.round(ppc * 0.35)), SPAN = 170;
    function put(x, y, sx, sy, sw, sh, b) {
      ctx.drawImage(src, sx, sy, sw, sh, x + gw / 2, y + gw / 2, tw - gw, th - gw);
      ctx.fillStyle = b > 0 ? 'rgba(255,255,255,' + b + ')' : 'rgba(0,0,0,' + (-b) + ')';
      ctx.fillRect(x + gw / 2, y + gw / 2, tw - gw, th - gw);
      ctx.fillStyle = 'rgba(255,255,255,.10)'; ctx.fillRect(x + gw / 2, y + gw / 2, tw - gw, 1);
      ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(x + gw / 2, y + th - gw / 2 - 1, tw - gw, 1);
    }
    var sw = Math.min(SRC, wcm / SPAN * SRC), sh = Math.min(SRC, hcm / SPAN * SRC);
    for (var j = 0; j < rows; j++) {
      var shift = 0;
      if (layout === 'offset') shift = cols === 1 ? (tw * 0.25) * j : (j % 2 ? tw / 2 : 0);
      for (var i = 0; i < cols; i++) {
        var x = ((i * tw + shift) % W + W) % W;
        var sx = r() * (SRC - sw), sy = r() * (SRC - sh), b = (r() - 0.5) * 0.07;
        if (cols === 1 && layout === 'offset') {
          /* plank rows: one plank per row, joint moves along the row */
          var off = (j * 0.37 % 1) * tw;
          put(off, j * th, sx, sy, sw, sh, b); put(off - tw, j * th, sx, sy, sw, sh, b);
          continue;
        }
        put(x, j * th, sx, sy, sw, sh, b);
        if (x + tw > W) put(x - W, j * th, sx, sy, sw, sh, b);
      }
    }
    var out = { url: cv.toDataURL('image/jpeg', 0.85), wcm: wcm * cols, hcm: hcm * rows };
    furls[key] = out;
    return out;
  }

  window.ITACA_TEX = { draw: draw, url: url, surface: surface };
})();
