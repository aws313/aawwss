/* =====================================================================
   رسومات ثلاثية الأبعاد (أيزومترك) بأسلوب منشورات إيوان، بدون صور.
   ISO.scene("dressing" | "office" | "showroom" | "bedroom")
   LIGHT.scene("desk" | "shelf") رسومات درس الإضاءة
   (لا تحتاج تعدل هذا الملف)
   ===================================================================== */
(function () {
  var U = 20, C = 0.8660254, R = 1.2247449, Q = 0.7071068;
  function P(x, y, z) { return [((x - y) * C * U), ((x + y) * 0.5 * U - z * U)]; }
  function f(n) { return Math.round(n * 10) / 10; }
  function pts(a) { return a.map(function (p) { return f(p[0]) + "," + f(p[1]); }).join(" "); }

  function Scene(id) { this.id = id; this.o = []; this.d = 0; this.defs = []; }
  Scene.prototype = {
    add: function (s) { this.o.push(s); return this; },
    g: function (delay, cls) { this.o.push('<g class="' + (cls || "it") + '" style="--d:' + (delay || 0).toFixed(2) + 's">'); return this; },
    e: function () { this.o.push("</g>"); return this; },
    poly: function (a, fill, x) { return this.add('<polygon points="' + pts(a) + '" fill="' + fill + '"' + (x ? " " + x : "") + "/>"); },
    qx: function (x, y1, y2, z1, z2, fill, ex) { return this.poly([P(x, y1, z1), P(x, y2, z1), P(x, y2, z2), P(x, y1, z2)], fill, ex); },
    qy: function (y, x1, x2, z1, z2, fill, ex) { return this.poly([P(x1, y, z1), P(x2, y, z1), P(x2, y, z2), P(x1, y, z2)], fill, ex); },
    qz: function (z, x1, x2, y1, y2, fill, ex) { return this.poly([P(x1, y1, z), P(x2, y1, z), P(x2, y2, z), P(x1, y2, z)], fill, ex); },
    box: function (x, y, z, w, d, h, c) {
      this.qz(z + h, x, x + w, y, y + d, c.t);
      this.qy(y + d, x, x + w, z, z + h, c.l);
      this.qx(x + w, y, y + d, z, z + h, c.r);
      return this;
    },
    ln: function (a, b, col, w, x) { var p = P.apply(null, a), q = P.apply(null, b); return this.add('<line x1="' + f(p[0]) + '" y1="' + f(p[1]) + '" x2="' + f(q[0]) + '" y2="' + f(q[1]) + '" stroke="' + col + '" stroke-width="' + (w || 1) + '" stroke-linecap="round"' + (x ? " " + x : "") + "/>"); },
    led: function (a, b, w) {
      this.ln(a, b, "rgba(255,132,58,.32)", (w || 1) * 7, 'class="halo"');
      return this.ln(a, b, "#ffd2a8", (w || 1) * 1.3);
    },
    cyl: function (cx, cy, z, r, h, top, side) {
      var b = P(cx, cy, z), t = P(cx, cy, z + h), rx = r * U * R, ry = r * U * Q;
      this.add('<ellipse cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + side + '"/>');
      this.add('<rect x="' + f(b[0] - rx) + '" y="' + f(t[1]) + '" width="' + f(rx * 2) + '" height="' + f(b[1] - t[1]) + '" fill="' + side + '"/>');
      return this.add('<ellipse cx="' + f(t[0]) + '" cy="' + f(t[1]) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="' + top + '"/>');
    },
    arcY: function (y, cx, cz, r, a1, a2, fill) {
      var a = [], n = 18, i, t;
      for (i = 0; i <= n; i++) { t = a1 + (a2 - a1) * i / n; a.push(P(cx + r * Math.cos(t), y, cz + r * Math.sin(t))); }
      return this.poly(a, fill);
    },
    room: function (o) {
      var H = o.h || 6.5;
      this.g(0, "it base");
      this.box(-0.4, -0.4, -0.7, 10.4, 10.4, 0.7, { t: o.floor, l: o.slabL || "#120906", r: o.slabR || "#1c0f0a" });
      if (o.floorGlow) this.add('<ellipse cx="' + f(P(5, 5, 0)[0]) + '" cy="' + f(P(5, 5, 0)[1]) + '" rx="150" ry="80" fill="url(#' + this.id + 'fg)"/>');
      this.qx(0, 0, 10, 0, H, o.wallL);
      this.qy(0, 0, 10, 0, H, o.wallR);
      this.qz(H, -0.4, 0, -0.4, 10, o.cap);
      this.qz(H, 0, 10, -0.4, 0, o.cap);
      this.qy(10, -0.4, 0, 0, H, o.capS || "#cdb8a3");
      this.qx(10, -0.4, 0, 0, H, o.capS2 || "#bfa892");
      this.e();
      return this;
    },
    svg: function (cls) {
      var id = this.id;
      var defs = '<defs><radialGradient id="' + id + 'fg"><stop offset="0" stop-color="#ff8a45" stop-opacity=".38"/><stop offset="1" stop-color="#ff8a45" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="' + id + 'cu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb47c"/><stop offset=".55" stop-color="#e0702f"/><stop offset="1" stop-color="#7a3010"/></linearGradient>' +
        '<linearGradient id="' + id + 'cn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd7b0" stop-opacity=".55"/><stop offset="1" stop-color="#ffb27a" stop-opacity="0"/></linearGradient>' +
        this.defs.join("") + "</defs>";
      return '<svg class="iso ' + (cls || "") + '" viewBox="-188 -148 376 368" role="img" aria-hidden="true">' + defs + this.o.join("") + "</svg>";
    }
  };

  var CLOTH = ["#f3e6d8", "#d9b99c", "#c8602b", "#5b3524", "#efe0cf", "#8e5a3b", "#2d1a12", "#e8cdb2"];

  function dressing() {
    var s = new Scene("dr"), i, k, y1, y2, yy, c;
    s.room({ floor: "#3a2216", wallL: "#2e1a12", wallR: "#24150f", cap: "#f2e5d7", floorGlow: 1 });
    // دواليب على الجدار الأيسر
    for (i = 0; i < 3; i++) {
      y1 = 0.4 + i * 2.95; y2 = y1 + 2.75;
      s.g(0.15 + i * 0.12);
      s.box(0, y1, 0, 1.5, 2.75, 5.8, { t: "#4c2c1e", l: "#2a1810", r: "#1b0f0a" });
      s.qx(1.501, y1 + 0.22, y2 - 0.22, 0.35, 5.5, "#43271a");
      if (i !== 1) {
        s.ln([1.52, y1 + 0.3, 4.6], [1.52, y2 - 0.3, 4.6], "#d9a37b", 1.2);
        for (k = 0, yy = y1 + 0.35; yy < y2 - 0.55; k++, yy += 0.36) {
          c = CLOTH[(k * 3 + i) % CLOTH.length];
          s.qx(1.53, yy, yy + 0.3, 2.3 + ((k * 7 + i) % 4) * 0.35, 4.55, c);
        }
        s.qx(1.52, y1 + 0.25, y2 - 0.25, 1.35, 1.45, "#6b4430");
        for (yy = y1 + 0.35; yy < y2 - 0.6; yy += 0.55) s.qx(1.53, yy, yy + 0.38, 0.6, 1.05, (yy * 10 | 0) % 2 ? "#c8602b" : "#efe0cf");
      } else {
        for (k = 0; k < 4; k++) {
          s.qx(1.52, y1 + 0.25, y2 - 0.25, 1.2 + k * 1.1, 1.28 + k * 1.1, "#6b4430");
          for (yy = y1 + 0.35; yy < y2 - 0.5; yy += 0.62) s.qx(1.53, yy, yy + 0.5, 1.29 + k * 1.1, 1.62 + k * 1.1, CLOTH[(k + (yy * 3 | 0)) % CLOTH.length]);
        }
      }
      s.e();
      s.g(1.1 + i * 0.1, "glw");
      s.led([1.52, y1 + 0.3, 5.4], [1.52, y2 - 0.3, 5.4]);
      s.led([1.52, y1 + 0.25, 0.45], [1.52, y1 + 0.25, 5.4], 0.7);
      s.e();
    }
    // رفوف على الجدار الأيمن
    s.g(0.5);
    s.box(2.0, 0, 0, 7.6, 1.0, 5.8, { t: "#4c2c1e", l: "#1b0f0a", r: "#2a1810" });
    s.qy(1.001, 2.25, 9.35, 0.35, 5.5, "#3d2418");
    for (k = 0; k < 3; k++) {
      s.qy(1.01, 2.25, 9.35, 1.7 + k * 1.3, 1.8 + k * 1.3, "#6b4430");
      for (i = 0; i < 7; i++) {
        var bx = 2.5 + i * 0.98, hh = 0.45 + ((i + k) % 3) * 0.18;
        s.qy(1.02, bx, bx + 0.62, 1.8 + k * 1.3, 1.8 + k * 1.3 + hh, (i + k) % 3 === 0 ? "#c8602b" : (i + k) % 3 === 1 ? "#efe0cf" : "#8e5a3b");
      }
    }
    for (i = 0; i < 9; i++) s.qy(1.02, 2.4 + i * 0.77, 2.4 + i * 0.77 + 0.5, 0.45, 0.75, i % 2 ? "#2d1a12" : "#d9b99c");
    s.e();
    s.g(1.3, "glw");
    for (k = 0; k < 3; k++) s.led([2.3, 1.02, 2.95 + k * 1.3], [9.3, 1.02, 2.95 + k * 1.3], 0.8);
    s.led([2.3, 1.02, 5.4], [9.3, 1.02, 5.4]);
    s.e();
    // سجادة وجزيرة ومقعد
    s.g(0.65).qz(0.01, 3.1, 8.4, 3.1, 8.6, "rgba(242,229,215,.09)").e();
    s.g(0.8);
    s.box(4.3, 4.3, 0, 2.8, 2.8, 2.0, { t: "#f3e6d8", l: "#2a170f", r: "#3a2116" });
    s.qz(2.01, 4.6, 6.8, 4.6, 6.8, "rgba(255,190,140,.35)");
    s.qy(7.101, 4.5, 6.9, 0.3, 1.6, "#43271a");
    s.qx(7.101, 4.5, 6.9, 0.3, 1.6, "#4e2e1f");
    s.e();
    s.g(1.5, "glw");
    s.led([4.3, 7.1, 1.85], [7.1, 7.1, 1.85]);
    s.led([7.1, 4.3, 1.85], [7.1, 7.1, 1.85]);
    s.e();
    s.g(0.95).cyl(8.4, 7.9, 0, 0.75, 0.9, "#d4682f", "#8f3d18").e();
    return s.svg("dark");
  }

  function office() {
    var s = new Scene("of"), i;
    s.room({ floor: "#dcc8b2", wallL: "#3a2318", wallR: "#ecdccb", cap: "#f6ece1", slabL: "#a8907a", slabR: "#bca48d", capS: "#d8c3ae", capS2: "#c9b39d" });
    s.g(0.1);
    for (i = 1; i < 12; i++) s.ln([0.01, i * 0.83, 0], [0.01, i * 0.83, 6.5], "#2a170f", 1);
    s.e();
    // لوحة هندسية على الجدار الأيمن
    s.g(0.25);
    s.qy(0.01, 3.6, 7.6, 2.1, 5.4, "#f8f1e9");
    s.qy(0.02, 3.8, 7.4, 2.3, 5.2, "#efe3d5");
    s.arcY(0.03, 4.9, 2.3, 1.1, 0, Math.PI, "#2b1a12");
    s.arcY(0.03, 6.4, 5.2, 1.0, Math.PI, Math.PI * 2, "#c8602b");
    s.qy(0.03, 5.9, 6.9, 2.3, 3.4, "#8e5a3b");
    s.arcY(0.035, 6.9, 3.4, 1.0, Math.PI / 2, Math.PI, "#2b1a12");
    s.e();
    // مكتبة على الجدار الأيسر
    s.g(0.35);
    s.box(0, 0.6, 0, 1.1, 4.2, 5.6, { t: "#5a3524", l: "#2a170f", r: "#24140d" });
    for (i = 0; i < 4; i++) {
      s.qx(1.101, 0.8, 4.6, 0.6 + i * 1.25, 1.6 + i * 1.25, "#3d2418");
      for (var b = 0; b < 6; b++) s.qx(1.11, 0.95 + b * 0.55 + (i % 2) * 0.2, 1.3 + b * 0.55 + (i % 2) * 0.2, 0.6 + i * 1.25, 0.6 + i * 1.25 + 0.55 + ((b + i) % 3) * 0.12, CLOTH[(b + i * 2) % CLOTH.length]);
    }
    s.e();
    s.g(1.2, "glw");
    for (i = 0; i < 4; i++) s.led([1.12, 0.85, 1.55 + i * 1.25], [1.12, 4.55, 1.55 + i * 1.25], 0.7);
    s.e();
    // سجادة
    s.g(0.45).qz(0.01, 2.4, 8.8, 2.6, 9.4, "#c3a688").qz(0.015, 2.7, 8.5, 2.9, 9.1, "#cdb193").e();
    // كرسي المدير
    s.g(0.6);
    s.box(4.9, 3.0, 1.75, 1.2, 0.3, 2.0, { t: "#4a2a1c", l: "#2d1a12", r: "#3a2116" });
    s.cyl(5.5, 3.95, 0, 0.12, 1.45, "#1b0f0a", "#1b0f0a");
    s.box(4.9, 3.35, 1.4, 1.2, 1.15, 0.35, { t: "#4a2a1c", l: "#2d1a12", r: "#3a2116" });
    s.e();
    // المكتب
    s.g(0.75);
    s.box(3.3, 5.2, 0, 1.3, 1.7, 2.3, { t: "#3a2116", l: "#2a170f", r: "#3a2116" });
    s.box(7.3, 5.1, 0, 0.3, 1.9, 2.3, { t: "#3a2116", l: "#2a170f", r: "#3a2116" });
    s.box(3.1, 5.0, 2.3, 4.7, 2.1, 0.22, { t: "#f3e6d8", l: "#c4ab92", r: "#b69a80" });
    s.box(5.0, 5.35, 2.52, 0.12, 1.2, 0.85, { t: "#1b0f0a", l: "#140b08", r: "#2a170f" });
    s.box(6.2, 6.3, 2.52, 0.7, 0.5, 0.12, { t: "#c8602b", l: "#8f3d18", r: "#a64a1f" });
    s.e();
    s.g(1.4, "glw").led([3.15, 7.1, 2.24], [7.75, 7.1, 2.24], 0.8).e();
    // كراسي الضيوف
    s.g(0.9);
    s.box(3.6, 7.9, 1.2, 1.1, 1.1, 0.32, { t: "#efe0cf", l: "#c9b29a", r: "#d9c4ae" });
    s.box(3.6, 9.0, 1.2, 1.1, 0.22, 1.5, { t: "#efe0cf", l: "#c9b29a", r: "#d9c4ae" });
    s.box(5.9, 7.9, 1.2, 1.1, 1.1, 0.32, { t: "#efe0cf", l: "#c9b29a", r: "#d9c4ae" });
    s.box(5.9, 9.0, 1.2, 1.1, 0.22, 1.5, { t: "#efe0cf", l: "#c9b29a", r: "#d9c4ae" });
    s.e();
    return s.svg("light");
  }

  function showroom() {
    var s = new Scene("sh"), i;
    s.room({ floor: "#170c08", wallL: "#1f110c", wallR: "#190e0a", cap: "#e9d6c4", floorGlow: 1, capS: "#3a2116", capS2: "#2a170f" });
    // زعانف نحاسية
    s.g(0.15);
    for (i = 11; i >= 0; i--) s.box(0, 0.4 + i * 0.8, 0, 0.55, 0.22, 6.3, { t: "#ffcfa4", l: "#4a1d0b", r: "url(#shcu)" });
    s.e();
    s.g(0.35);
    for (i = 11; i >= 0; i--) s.box(0.9 + i * 0.75, 0, 0, 0.22, 0.55, 6.3, { t: "#ffcfa4", l: "url(#shcu)", r: "#4a1d0b" });
    s.e();
    // انعكاس على الأرضية
    s.g(0.5);
    for (i = 0; i < 8; i++) s.ln([1.0, 1.2 + i * 1.05, 0.01], [1.6, 1.2 + i * 1.05, 0.01], "rgba(255,140,70,.35)", 3);
    for (i = 0; i < 8; i++) s.ln([1.3 + i * 1.0, 1.0, 0.01], [1.3 + i * 1.0, 1.6, 0.01], "rgba(255,140,70,.3)", 3);
    s.e();
    // بقع الإضاءة
    s.g(1.0, "glw");
    [[4.8, 5.8, 1.0], [7.3, 3.9, 0.8], [7.0, 7.8, 0.7]].forEach(function (c) {
      var t = P(c[0], c[1], 6.5), b = P(c[0], c[1], 0), rx = c[2] * U * R * 1.3, ry = c[2] * U * Q * 1.3;
      s.poly([[t[0] - 4, t[1]], [t[0] + 4, t[1]], [b[0] + rx, b[1]], [b[0] - rx, b[1]]], "url(#shcn)");
      s.add('<ellipse cx="' + f(b[0]) + '" cy="' + f(b[1]) + '" rx="' + f(rx) + '" ry="' + f(ry) + '" fill="rgba(255,190,140,.18)"/>');
    });
    s.e();
    // منصات العرض
    s.g(0.7);
    s.cyl(7.3, 3.9, 0, 0.8, 1.1, "#efe0cf", "#3a2116");
    s.cyl(7.1, 3.8, 1.1, 0.16, 0.9, "#ffcfa4", "#c8602b");
    s.cyl(7.6, 4.2, 1.1, 0.12, 0.55, "#efe0cf", "#2d1a12");
    s.e();
    s.g(0.85);
    s.cyl(4.8, 5.8, 0, 1.0, 1.4, "#f3e6d8", "#2d1a12");
    s.box(4.4, 5.4, 1.4, 0.6, 0.35, 0.7, { t: "#e8cdb2", l: "#c8602b", r: "#a64a1f" });
    s.cyl(5.3, 6.1, 1.4, 0.18, 0.75, "#ffcfa4", "#8e5a3b");
    s.e();
    s.g(1.0);
    s.cyl(7.0, 7.8, 0, 0.7, 0.8, "#efe0cf", "#3a2116");
    s.cyl(7.0, 7.8, 0.8, 0.22, 0.4, "#c8602b", "#8f3d18");
    s.e();
    return s.svg("dark");
  }

  function bedroom() {
    var s = new Scene("bd"), i;
    s.room({ floor: "#7a4a2d", wallL: "#d8c2aa", wallR: "#e8d7c4", cap: "#f6ece1", slabL: "#3a2116", slabR: "#4a2a1c", capS: "#cdb8a3", capS2: "#bfa892" });
    s.g(1.3, "glw");
    s.led([0.02, 0.1, 6.2], [0.02, 9.9, 6.2], 0.8);
    s.led([0.1, 0.02, 6.2], [9.9, 0.02, 6.2], 0.8);
    s.e();
    // دولاب الجدار الأيسر
    s.g(0.2);
    s.box(0, 6.0, 0, 1.3, 3.8, 5.9, { t: "#f3e6d8", l: "#c9b29a", r: "#e6d3bf" });
    for (i = 1; i < 4; i++) s.ln([1.31, 6.0 + i * 0.95, 0.1], [1.31, 6.0 + i * 0.95, 5.8], "#b79c82", 1);
    for (i = 0; i < 4; i++) s.ln([1.32, 6.0 + i * 0.95 + 0.8, 2.6], [1.32, 6.0 + i * 0.95 + 0.8, 3.4], "#8e5a3b", 1.6);
    s.e();
    // لوح السرير
    s.g(0.35);
    s.box(2.3, 0, 0, 5.4, 0.35, 4.0, { t: "#5a3524", l: "#3a2116", r: "#2a170f" });
    s.qy(0.36, 2.9, 7.1, 1.0, 3.3, "#efe2d3");
    for (i = 1; i < 5; i++) s.ln([2.9 + i * 0.84, 0.37, 1.0], [2.9 + i * 0.84, 0.37, 3.3], "#dccbb8", 1);
    s.e();
    s.g(1.2, "glw").led([2.35, 0.36, 3.95], [7.65, 0.36, 3.95], 0.9).e();
    // سجادة
    s.g(0.45).qz(0.01, 2.0, 8.4, 3.6, 8.6, "#c9a98a").e();
    // الكومودينات
    s.g(0.55);
    s.box(1.4, 0.5, 0, 0.8, 0.8, 1.0, { t: "#3a2116", l: "#2a170f", r: "#4a2a1c" });
    s.cyl(1.8, 0.9, 1.0, 0.2, 0.6, "#ffd9b5", "#e8cdb2");
    s.box(7.8, 0.5, 0, 0.8, 0.8, 1.0, { t: "#3a2116", l: "#2a170f", r: "#4a2a1c" });
    s.cyl(8.2, 0.9, 1.0, 0.2, 0.6, "#ffd9b5", "#e8cdb2");
    s.e();
    // السرير
    s.g(0.7);
    s.box(2.7, 0.4, 0, 4.6, 5.4, 0.75, { t: "#3a2116", l: "#2a170f", r: "#4a2a1c" });
    s.box(2.85, 0.5, 0.75, 4.3, 5.2, 0.5, { t: "#f7f0e7", l: "#e3d3c2", r: "#d9c6b3" });
    s.box(3.2, 0.7, 1.25, 1.6, 0.75, 0.45, { t: "#fffaf3", l: "#e8dccd", r: "#efe4d6" });
    s.box(5.2, 0.7, 1.25, 1.6, 0.75, 0.45, { t: "#fffaf3", l: "#e8dccd", r: "#efe4d6" });
    s.box(2.8, 3.9, 1.25, 4.4, 1.3, 0.07, { t: "#c8602b", l: "#8f3d18", r: "#a64a1f" });
    s.e();
    s.g(1.0).box(3.4, 7.0, 0, 3.2, 1.0, 0.85, { t: "#e8cdb2", l: "#8e5a3b", r: "#a8714c" }).e();
    s.g(1.5, "glw");
    [[1.8, 0.9], [8.2, 0.9]].forEach(function (c) { var p = P(c[0], c[1], 1.4); s.add('<circle cx="' + f(p[0]) + '" cy="' + f(p[1]) + '" r="16" fill="rgba(255,170,110,.28)"/>'); });
    s.e();
    return s.svg("light");
  }

  window.ISO = { scene: function (n) { return ({ dressing: dressing, office: office, showroom: showroom, bedroom: bedroom }[n] || dressing)(); } };

  /* ---------- درس الإضاءة: رسم خطي على خلفية كريمية ---------- */
  var INK = "#3a2116", CU = "#d4682f";
  function person(x, y) { // جالس، وجهه لليسار
    return '<g fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="' + x + '" cy="' + (y - 62) + '" r="13" fill="#f6ece1"/>' +
      '<path d="M' + (x + 4) + ' ' + (y - 48) + 'C' + (x + 8) + ' ' + (y - 30) + ' ' + (x + 8) + ' ' + (y - 14) + ' ' + (x + 6) + ' ' + y + '"/>' +
      '<path d="M' + (x + 5) + ' ' + (y - 36) + 'L' + (x - 22) + ' ' + (y - 22) + 'L' + (x - 50) + ' ' + (y - 24) + '"/>' +
      '<path d="M' + (x + 6) + ' ' + y + 'L' + (x - 26) + ' ' + y + 'L' + (x - 28) + ' ' + (y + 40) + '"/></g>';
  }
  function chair(x, y) {
    return '<g fill="' + CU + '"><rect x="' + (x - 34) + '" y="' + (y + 2) + '" width="50" height="8" rx="3"/><rect x="' + (x + 12) + '" y="' + (y - 46) + '" width="8" height="58" rx="3"/>' +
      '<rect x="' + (x - 30) + '" y="' + (y + 10) + '" width="5" height="44"/><rect x="' + (x + 8) + '" y="' + (y + 10) + '" width="5" height="44"/></g>';
  }
  function face(cx, cy, bad) {
    var g = '<g><circle cx="' + cx + '" cy="' + cy + '" r="30" fill="#fbf4ec" stroke="' + INK + '" stroke-width="2"/>' +
      '<circle cx="' + cx + '" cy="' + (cy + 2) + '" r="17" fill="#f1dcc6" stroke="' + INK + '" stroke-width="1.6"/>' +
      '<path d="M' + (cx - 17) + ' ' + (cy - 3) + 'Q' + cx + ' ' + (cy - 24) + ' ' + (cx + 17) + ' ' + (cy - 3) + 'Q' + cx + ' ' + (cy - 12) + ' ' + (cx - 17) + ' ' + (cy - 3) + 'Z" fill="' + INK + '"/>';
    if (bad) g += '<path d="M' + (cx - 15) + ' ' + (cy + 1) + 'Q' + cx + ' ' + (cy + 26) + ' ' + (cx + 15) + ' ' + (cy + 1) + 'Q' + cx + ' ' + (cy + 10) + ' ' + (cx - 15) + ' ' + (cy + 1) + 'Z" fill="rgba(58,33,22,.55)"/>';
    g += '<circle cx="' + (cx - 6) + '" cy="' + (cy + 2) + '" r="1.6" fill="' + INK + '"/><circle cx="' + (cx + 6) + '" cy="' + (cy + 2) + '" r="1.6" fill="' + INK + '"/>' +
      '<path d="M' + (cx - 5) + ' ' + (cy + 10) + 'Q' + cx + ' ' + (cy + (bad ? 8 : 13)) + ' ' + (cx + 5) + ' ' + (cy + 10) + '" fill="none" stroke="' + INK + '" stroke-width="1.5" stroke-linecap="round"/></g>';
    return g;
  }
  function desk() {
    var lampG = '<g class="lg-good"><line x1="200" y1="14" x2="200" y2="58" stroke="' + INK + '" stroke-width="2"/><path d="M178 70 L200 56 L222 70 Z" fill="' + INK + '"/>' +
      '<path class="cone" d="M184 70 L216 70 L330 240 L60 240 Z" fill="url(#lcone)"/></g>';
    var lampB = '<g class="lg-bad"><line x1="292" y1="14" x2="292" y2="80" stroke="' + INK + '" stroke-width="2"/><path d="M280 92 L292 78 L304 92 Z" fill="' + INK + '"/>' +
      '<path class="cone" d="M282 92 L302 92 L316 150 L268 150 Z" fill="url(#lcone2)"/></g>';
    return '<svg class="lsvg" viewBox="0 0 400 300" role="img" aria-label="رسم مكتب وشخص جالس وإضاءة"><defs>' +
      '<linearGradient id="lcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9b5c" stop-opacity=".55"/><stop offset="1" stop-color="#ffb27a" stop-opacity=".05"/></linearGradient>' +
      '<linearGradient id="lcone2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff7a30" stop-opacity=".85"/><stop offset="1" stop-color="#ff7a30" stop-opacity=".35"/></linearGradient></defs>' +
      '<line x1="20" y1="14" x2="380" y2="14" stroke="' + INK + '" stroke-width="2"/><line x1="20" y1="262" x2="380" y2="262" stroke="' + INK + '" stroke-width="2"/>' +
      lampG + lampB +
      '<g fill="none" stroke="' + INK + '" stroke-width="2.2"><path d="M70 176 H240"/><path d="M84 176 V262 M226 176 V262"/></g>' +
      chair(296, 196) + person(290, 196) +
      '<g class="lg-good">' + face(345, 70, false) + '</g><g class="lg-bad">' + face(345, 70, true) + '</g>' +
      '<line x1="318" y1="88" x2="300" y2="120" stroke="' + INK + '" stroke-width="1.4" stroke-dasharray="3 3"/></svg>';
  }
  function shelf() {
    var items = "", i, k, col = ["#c8602b", "#efe0cf", "#8e5a3b", "#3a2116", "#e8cdb2"];
    for (k = 0; k < 3; k++) for (i = 0; i < 4; i++) {
      var x = 36 + i * 46, y = 60 + k * 62, h = 26 + ((i + k) % 3) * 8;
      items += '<rect x="' + x + '" y="' + (y + 44 - h) + '" width="30" height="' + h + '" rx="3" fill="' + col[(i + k * 2) % 5] + '" stroke="' + INK + '" stroke-width="1.4"/>';
    }
    var spots = "";
    for (k = 0; k < 3; k++) spots += '<path d="M' + (20) + ' ' + (58 + k * 62) + ' L' + 220 + ' ' + (58 + k * 62) + ' L' + 220 + ' ' + (104 + k * 62) + ' L20 ' + (104 + k * 62) + 'Z" fill="url(#scone)"/>' +
      '<rect x="110" y="' + (56 + k * 62) + '" width="22" height="5" rx="2" fill="' + INK + '"/>';
    return '<svg class="lsvg" viewBox="0 0 400 300" role="img" aria-label="رسم رفوف معرض ومنتجات وإضاءة"><defs>' +
      '<linearGradient id="scone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb27a" stop-opacity=".7"/><stop offset="1" stop-color="#ffb27a" stop-opacity=".08"/></linearGradient>' +
      '<linearGradient id="fcone" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff9b5c" stop-opacity=".5"/><stop offset="1" stop-color="#ff9b5c" stop-opacity=".05"/></linearGradient></defs>' +
      '<line x1="10" y1="14" x2="390" y2="14" stroke="' + INK + '" stroke-width="2"/><line x1="10" y1="262" x2="390" y2="262" stroke="' + INK + '" stroke-width="2"/>' +
      '<rect x="20" y="30" width="200" height="232" fill="#f2e3d3" stroke="' + INK + '" stroke-width="2"/>' +
      '<g class="lg-good">' + spots + '</g>' +
      '<g fill="' + INK + '"><rect x="20" y="104" width="200" height="5"/><rect x="20" y="166" width="200" height="5"/><rect x="20" y="228" width="200" height="5"/></g>' +
      items +
      '<g class="lg-bad"><rect x="21" y="31" width="198" height="230" fill="rgba(58,33,22,.42)"/><line x1="300" y1="14" x2="300" y2="40" stroke="' + INK + '" stroke-width="2"/><path d="M288 52 L300 38 L312 52Z" fill="' + INK + '"/><path d="M290 52 L310 52 L372 262 L232 262Z" fill="url(#fcone)"/></g>' +
      '<g fill="none" stroke="' + INK + '" stroke-width="2.2" stroke-linecap="round"><circle cx="300" cy="150" r="13" fill="#f6ece1"/><path d="M300 163 V214 M300 178 L280 198 M300 178 L318 196 M300 214 L288 262 M300 214 L312 262"/></g></svg>';
  }
  window.LIGHT = { scene: function (k) { return k === "shelf" ? shelf() : desk(); } };
})();
