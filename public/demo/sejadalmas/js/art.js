/* رسوم اللوحات المنسوجة (تجريبية): ترسم ثم تتحول لعقد حتى تبين منسوجة */
(function () {
  'use strict';
  var TAU = Math.PI * 2;
  function grad(c, y0, y1, a, b) { var g = c.createLinearGradient(0, y0, 0, y1); g.addColorStop(0, a); g.addColorStop(1, b); return g; }
  function blossom(c, x, y, r, col, mid) {
    for (var i = 0; i < 5; i++) { var a = i / 5 * TAU; c.beginPath(); c.arc(x + Math.cos(a) * r * 0.55, y + Math.sin(a) * r * 0.55, r * 0.5, 0, TAU); c.fillStyle = col; c.fill(); }
    c.beginPath(); c.arc(x, y, r * 0.3, 0, TAU); c.fillStyle = mid; c.fill();
  }
  function bird(c, x, y, s, flip, body, wing, chest) {
    c.save(); c.translate(x, y); c.scale(flip ? -s : s, s);
    c.beginPath(); c.moveTo(-34, 6); c.lineTo(-62, 22); c.lineTo(-56, 2); c.closePath(); c.fillStyle = wing; c.fill(); // ذيل
    c.beginPath(); c.ellipse(0, 0, 36, 22, -0.25, 0, TAU); c.fillStyle = body; c.fill();
    c.beginPath(); c.ellipse(8, 8, 22, 13, -0.2, 0, TAU); c.fillStyle = chest; c.fill();
    c.beginPath(); c.ellipse(-8, -4, 24, 12, -0.45, 0, TAU); c.fillStyle = wing; c.fill();
    c.beginPath(); c.arc(28, -14, 14, 0, TAU); c.fillStyle = body; c.fill();
    c.beginPath(); c.moveTo(40, -16); c.lineTo(52, -12); c.lineTo(40, -9); c.closePath(); c.fillStyle = '#E7B04B'; c.fill();
    c.beginPath(); c.arc(32, -17, 3, 0, TAU); c.fillStyle = '#111'; c.fill();
    c.beginPath(); c.arc(33, -18, 1, 0, TAU); c.fillStyle = '#fff'; c.fill();
    c.restore();
  }
  function birds(c, W, H) {
    c.fillStyle = grad(c, 0, H, '#1D3A3A', '#0E1E22'); c.fillRect(0, 0, W, H);
    var g = c.createRadialGradient(W * 0.5, H * 0.4, 0, W * 0.5, H * 0.4, W * 0.7); g.addColorStop(0, 'rgba(120,170,160,.35)'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = '#3B2A20'; c.lineCap = 'round';
    c.lineWidth = W * 0.035; c.beginPath(); c.moveTo(-10, H * 0.8); c.bezierCurveTo(W * 0.3, H * 0.62, W * 0.55, H * 0.7, W + 10, H * 0.45); c.stroke();
    c.lineWidth = W * 0.018; c.beginPath(); c.moveTo(W * 0.45, H * 0.68); c.quadraticCurveTo(W * 0.5, H * 0.45, W * 0.32, H * 0.26); c.stroke();
    c.beginPath(); c.moveTo(W * 0.7, H * 0.58); c.quadraticCurveTo(W * 0.85, H * 0.4, W * 0.8, H * 0.18); c.stroke();
    var pts = [[.12, .74], [.22, .68], [.33, .27], [.38, .36], [.47, .5], [.8, .2], [.86, .3], [.76, .38], [.9, .48], [.6, .62], [.27, .78], [.95, .4], [.42, .2], [.72, .26]];
    pts.forEach(function (p, i) { blossom(c, p[0] * W, p[1] * H, W * (0.04 + (i % 3) * 0.012), i % 2 ? '#F2A9B8' : '#E77D95', '#F7E3A1'); });
    for (var i = 0; i < 18; i++) { var a = i * 1.7; c.save(); c.translate(W * (0.15 + (i * 0.047) % 0.8), H * (0.3 + (i * 0.091) % 0.5)); c.rotate(a); c.beginPath(); c.ellipse(0, 0, W * 0.03, W * 0.011, 0, 0, TAU); c.fillStyle = '#5F8D5A'; c.fill(); c.restore(); }
    bird(c, W * 0.38, H * 0.58, W / 300, false, '#5E8FB8', '#2F5D86', '#E9D5B4');
    bird(c, W * 0.66, H * 0.5, W / 330, true, '#7FA7C9', '#3D6C93', '#F0DFC2');
  }
  function vase(c, W, H) {
    c.fillStyle = grad(c, 0, H, '#1A1210', '#2C1D15'); c.fillRect(0, 0, W, H);
    c.fillStyle = '#3A2A1F'; c.fillRect(0, H * 0.82, W, H * 0.18);
    var cx = W / 2, by = H * 0.84;
    // ورد
    var fl = [[.5, .22, '#C8323F'], [.34, .3, '#F0E2C8'], [.66, .3, '#E7A23B'], [.42, .42, '#E77D95'], [.6, .44, '#C8323F'], [.28, .46, '#7FA7C9'], [.72, .5, '#F0E2C8'], [.5, .36, '#F2C56B'], [.38, .2, '#E7A23B'], [.62, .18, '#E77D95']];
    c.strokeStyle = '#3F5C3A'; c.lineWidth = W * 0.012;
    fl.forEach(function (f) { c.beginPath(); c.moveTo(cx, H * 0.6); c.quadraticCurveTo((cx + f[0] * W) / 2, H * 0.5, f[0] * W, f[1] * H); c.stroke(); });
    for (var i = 0; i < 16; i++) { c.save(); c.translate(W * (0.3 + (i * 0.037) % 0.42), H * (0.3 + (i * 0.067) % 0.3)); c.rotate(i * 2.1); c.beginPath(); c.ellipse(0, 0, W * 0.045, W * 0.016, 0, 0, TAU); c.fillStyle = i % 2 ? '#4E7A4A' : '#6A955D'; c.fill(); c.restore(); }
    fl.forEach(function (f, k) {
      var x = f[0] * W, y = f[1] * H, r = W * (0.06 + (k % 3) * 0.01);
      for (var j = 3; j > 0; j--) { blossom(c, x, y, r * j / 3, j === 3 ? f[2] : (j === 2 ? 'rgba(255,255,255,.22)' : f[2]), j === 1 ? '#F7E3A1' : f[2]); }
    });
    // المزهرية
    c.beginPath(); c.moveTo(cx - W * 0.1, H * 0.58); c.quadraticCurveTo(cx - W * 0.22, H * 0.72, cx - W * 0.12, by); c.lineTo(cx + W * 0.12, by); c.quadraticCurveTo(cx + W * 0.22, H * 0.72, cx + W * 0.1, H * 0.58); c.closePath();
    c.fillStyle = grad(c, H * 0.58, by, '#2C5A8C', '#173353'); c.fill();
    c.strokeStyle = '#D9B36A'; c.lineWidth = W * 0.01; c.beginPath(); c.moveTo(cx - W * 0.16, H * 0.7); c.lineTo(cx + W * 0.16, H * 0.7); c.stroke();
    window.Carpet.rosette(c, cx, H * 0.76, W * 0.05, 8, '#F0E2C8', '#D9B36A', '#C8323F', null);
  }
  function land(c, W, H) {
    c.fillStyle = grad(c, 0, H * 0.6, '#F2B36B', '#E4704A'); c.fillRect(0, 0, W, H);
    c.beginPath(); c.arc(W * 0.62, H * 0.42, W * 0.09, 0, TAU); c.fillStyle = '#FBE3A6'; c.fill();
    function ridge(y, amp, col, seed) { c.beginPath(); c.moveTo(0, H); for (var x = 0; x <= W; x += 4) c.lineTo(x, y + Math.sin(x * 0.012 + seed) * amp + Math.sin(x * 0.031 + seed * 2) * amp * 0.5); c.lineTo(W, H); c.closePath(); c.fillStyle = col; c.fill(); }
    ridge(H * 0.48, H * 0.06, '#9C4A44', 1); ridge(H * 0.56, H * 0.05, '#6E3440', 3); ridge(H * 0.66, H * 0.04, '#3E2A3A', 5);
    c.fillStyle = grad(c, H * 0.72, H, '#3B5A4A', '#1E3029'); c.fillRect(0, H * 0.74, W, H * 0.26);
    c.beginPath(); c.moveTo(W * 0.45, H * 0.74); c.quadraticCurveTo(W * 0.3, H * 0.86, W * 0.42, H); c.lineTo(W * 0.62, H); c.quadraticCurveTo(W * 0.5, H * 0.86, W * 0.55, H * 0.74); c.closePath(); c.fillStyle = '#E9A45E'; c.globalAlpha = 0.7; c.fill(); c.globalAlpha = 1;
    for (var i = 0; i < 7; i++) { var x = W * (0.06 + i * 0.14), y = H * (0.8 + (i % 2) * 0.05); c.fillStyle = '#16241E'; c.beginPath(); c.moveTo(x, y - H * 0.12); c.lineTo(x + W * 0.03, y); c.lineTo(x - W * 0.03, y); c.closePath(); c.fill(); }
    c.strokeStyle = '#3E2A3A'; c.lineWidth = 2; for (i = 0; i < 4; i++) { var bx = W * (0.25 + i * 0.07), byy = H * (0.25 + (i % 2) * 0.04); c.beginPath(); c.moveTo(bx - 8, byy); c.quadraticCurveTo(bx - 4, byy - 5, bx, byy); c.quadraticCurveTo(bx + 4, byy - 5, bx + 8, byy); c.stroke(); }
  }
  var FN = { birds: birds, vase: vase, land: land };
  function tableau(id, W, H, knots) {
    var src = document.createElement('canvas'); src.width = W; src.height = H;
    FN[id](src.getContext('2d'), W, H);
    var km = window.Carpet.knotMap(src, knots);
    var out = document.createElement('canvas'); var cell = Math.max(3, Math.round(W / knots));
    out.width = km.w * cell; out.height = km.h * cell;
    window.Carpet.drawKnots(out.getContext('2d'), km, 0, 0, km.w, km.h, cell, 0, 0);
    return out;
  }
  window.Art = { tableau: tableau };
})();
