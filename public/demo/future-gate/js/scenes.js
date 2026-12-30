/* رسومات معمارية بألوان بوابة المستقبل، تظهر مكان صور المشاريع لحد ما تضيف صور حقيقية.
   لا تحتاج تعدل هذا الملف. */
(function () {
  const rng = s => { s = s >>> 0 || 1; return () => { s += 0x6d2b79f5; let t = s; t = Math.imul(t ^ t >>> 15, t | 1); t ^= t + Math.imul(t ^ t >>> 7, t | 61); return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
  const hash = str => { let h = 2166136261; for (const c of String(str)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; };
  const f = n => Math.round(n * 10) / 10;
  let uid = 0;

  const SKIES = [
    ["#081629", "#123a7a", "#3b78b8", "#e9c88a"], // ليل مع غروب ذهبي
    ["#0a1b33", "#163f80", "#2d6aa8", "#9cc4e6"], // ليل أزرق
    ["#10264a", "#1f5596", "#6aa3d6", "#f1d9a6"], // غسق
    ["#0b1f3f", "#2b4f8a", "#c58b5a", "#f3c27a"], // غروب ذهبي
    ["#16457f", "#3d7cc0", "#9cc8ec", "#e6f1fb"]  // نهار
  ];

  function sky(id, p, W, H, r, stars) {
    let st = "";
    if (stars) for (let i = 0; i < 26; i++) st += `<circle cx="${f(r() * W)}" cy="${f(r() * H * .45)}" r="${f(.6 + r() * 1.2)}" fill="#fff" opacity="${f(.25 + r() * .5)}"/>`;
    return {
      defs: `<linearGradient id="s${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${p[0]}"/><stop offset=".55" stop-color="${p[1]}"/><stop offset=".86" stop-color="${p[2]}"/><stop offset="1" stop-color="${p[3]}"/></linearGradient>` +
        `<radialGradient id="g${id}" cx=".5" cy="1" r=".7"><stop offset="0" stop-color="${p[3]}" stop-opacity=".55"/><stop offset="1" stop-color="${p[3]}" stop-opacity="0"/></radialGradient>` +
        `<linearGradient id="t${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#1d4a8a"/><stop offset="1" stop-color="#0e2650"/></linearGradient>` +
        `<linearGradient id="d${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0b1d3d"/><stop offset="1" stop-color="#081631"/></linearGradient>` +
        `<pattern id="w${id}" width="14" height="18" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="8" height="10" rx="1" fill="#6ea6dc" opacity=".22"/></pattern>`,
      body: `<rect width="${W}" height="${H}" fill="url(#s${id})"/><rect width="${W}" height="${H}" fill="url(#g${id})"/>${st}`
    };
  }

  // برج بشكل ثلاثي الأبعاد بسيط مع شبابيك
  function tower(id, r, x, base, w, h, o) {
    o = o || {};
    const side = w * .32, top = base - h;
    let lit = "";
    const cols = Math.max(2, Math.floor(w / 14)), rows = Math.floor((h - 20) / 18);
    for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) if (r() < (o.lit ?? .16)) {
      lit += `<rect class="${r() < .25 ? "tw" : ""}" style="--d:${f(r() * 6)}s" x="${f(x + 3 + i * 14)}" y="${f(top + 14 + j * 18)}" width="8" height="10" rx="1" fill="#f6d690" opacity="${f(.55 + r() * .45)}"/>`;
    }
    const crown = o.crown === 1 ? `<path d="M${f(x + w * .2)} ${f(top)}L${f(x + w * .5)} ${f(top - h * .08)}L${f(x + w * .8)} ${f(top)}z" fill="#1d4a8a"/><line x1="${f(x + w * .5)}" y1="${f(top - h * .08)}" x2="${f(x + w * .5)}" y2="${f(top - h * .14)}" stroke="#9cc4e6" stroke-width="2"/><circle cx="${f(x + w * .5)}" cy="${f(top - h * .14)}" r="3" fill="#ffd98a" class="beacon"/>`
      : o.crown === 2 ? `<rect x="${f(x + w * .15)}" y="${f(top - 14)}" width="${f(w * .7)}" height="14" fill="#173e78"/><rect x="${f(x + w * .15)}" y="${f(top - 14)}" width="${f(w * .7)}" height="3" fill="#9cc4e6" opacity=".6"/>` : "";
    return `<g>${crown}<polygon points="${f(x + w)},${f(top)} ${f(x + w + side)},${f(top + side * .35)} ${f(x + w + side)},${f(base)} ${f(x + w)},${f(base)}" fill="url(#d${id})"/>` +
      `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" fill="url(#t${id})"/><rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="${f(h)}" fill="url(#w${id})"/>` +
      `<rect x="${f(x)}" y="${f(top)}" width="${f(w)}" height="3" fill="#a8cdef" opacity=".55"/><rect x="${f(x)}" y="${f(top)}" width="2" height="${f(h)}" fill="#a8cdef" opacity=".35"/>${lit}</g>`;
  }

  function palm(x, y, s) {
    let l = "";
    [-70, -35, 0, 35, 70, 110, -110].forEach(a => { l += `<path d="M0 0q${f(24 * s)} ${f(-10 * s)} ${f(46 * s)} ${f(8 * s)}" transform="translate(${f(x)} ${f(y - 70 * s)}) rotate(${a})" stroke="#0a2a45" stroke-width="${f(5 * s)}" fill="none" stroke-linecap="round"/>`; });
    return `<path d="M${f(x)} ${f(y)}q${f(-6 * s)} ${f(-35 * s)} 0 ${f(-70 * s)}" stroke="#0a2a45" stroke-width="${f(6 * s)}" fill="none"/>${l}`;
  }
  const tree = (x, y, s) => `<ellipse cx="${f(x)}" cy="${f(y - 18 * s)}" rx="${f(18 * s)}" ry="${f(20 * s)}" fill="#0c3550"/><ellipse cx="${f(x - 5 * s)}" cy="${f(y - 24 * s)}" rx="${f(9 * s)}" ry="${f(10 * s)}" fill="#14506d" opacity=".8"/><rect x="${f(x - 1.5 * s)}" y="${f(y - 4 * s)}" width="${f(3 * s)}" height="${f(6 * s)}" fill="#08243a"/>`;

  function villa(x, y, w, h, r) {
    const glass = (gx, gy, gw, gh) => `<rect x="${f(gx)}" y="${f(gy)}" width="${f(gw)}" height="${f(gh)}" fill="#f3cf86" opacity="${f(.65 + r() * .3)}"/><line x1="${f(gx + gw / 2)}" y1="${f(gy)}" x2="${f(gx + gw / 2)}" y2="${f(gy + gh)}" stroke="#c99b4a" stroke-width="1.5" opacity=".6"/>`;
    const h2 = h * .55, w2 = w * .62;
    return `<g><rect x="${f(x)}" y="${f(y - h)}" width="${f(w)}" height="${f(h - h2)}" fill="#dfe8f3"/>` +
      `<rect x="${f(x - 10)}" y="${f(y - h2 - 6)}" width="${f(w + 20)}" height="8" fill="#eef3f9"/>` +
      `<rect x="${f(x + w - w2)}" y="${f(y - h - h2 * .5)}" width="${f(w2)}" height="${f(h2 * .5)}" fill="#c9d6e6"/><rect x="${f(x + w - w2 - 8)}" y="${f(y - h - h2 * .5 - 5)}" width="${f(w2 + 16)}" height="6" fill="#eef3f9"/>` +
      `<rect x="${f(x)}" y="${f(y - h2)}" width="${f(w)}" height="${f(h2)}" fill="#cdd9e8"/>` +
      glass(x + w * .08, y - h2 + 10, w * .5, h2 - 10) + glass(x + w * .66, y - h2 + 10, w * .26, h2 - 22) +
      glass(x + w * .12, y - h + 10, w * .3, h - h2 - 24) + `<rect x="${f(x + w * .55)}" y="${f(y - h + 12)}" width="${f(w * .35)}" height="${f(h - h2 - 26)}" fill="#3b6ea5" opacity=".55"/></g>`;
  }

  function ground(W, H, gy, river) {
    if (!river) return `<rect y="${gy}" width="${W}" height="${H - gy}" fill="#071428"/><rect y="${gy}" width="${W}" height="2" fill="#5a9fd0" opacity=".35"/>`;
    let sh = "";
    for (let i = 0; i < 14; i++) sh += `<rect x="${(i * 97) % W}" y="${gy + 14 + (i * 23) % (H - gy - 20)}" width="${40 + (i * 37) % 90}" height="2" rx="1" fill="#f6d690" opacity=".35"/>`;
    return `<rect y="${gy}" width="${W}" height="${H - gy}" fill="#0b2448"/>${sh}`;
  }

  function art(kind, seed, label) {
    const W = 800, H = 600, id = "a" + (++uid), r = rng(hash(seed || kind));
    const pal = SKIES[Math.floor(r() * SKIES.length)];
    const S = sky(id, pal, W, H, r, true);
    let b = "", gy = 500;
    if (kind === "towers" || kind === "river") {
      gy = kind === "river" ? 430 : 500;
      const v = hash(seed) % 3, parts = [];
      if (v === 0) { // مجموعة أبراج
        const n = 3 + Math.floor(r() * 2); let x = 70 + r() * 40;
        for (let i = 0; i < n; i++) { const w = 90 + r() * 50, h = 240 + r() * 200; parts.push(tower(id, r, x, gy, w, h, { crown: Math.floor(r() * 3), lit: .14 + r() * .1 })); x += w + 40 + r() * 50; }
      } else if (v === 1) { // برجين توأم قريبين
        parts.push(tower(id, r, 60, gy, 120, 280, { crown: 2, lit: .12 }), tower(id, r, 610, gy, 120, 300, { crown: 2, lit: .12 }));
        parts.push(tower(id, r, 250, gy, 140, 400, { crown: 1, lit: .2 }), tower(id, r, 430, gy, 140, 380, { crown: 1, lit: .2 }));
      } else { // برج رئيسي عالي
        parts.push(tower(id, r, 40, gy, 110, 230, { crown: 2, lit: .12 }), tower(id, r, 600, gy, 130, 260, { crown: 0, lit: .12 }));
        parts.push(tower(id, r, 300, gy, 180, 450, { crown: 1, lit: .24 }));
      }
      // أبراج بعيدة
      let bg = "";
      for (let i = 0; i < 9; i++) bg += `<rect x="${f(i * 92 + r() * 30)}" y="${f(gy - 120 - r() * 120)}" width="${f(50 + r() * 30)}" height="${H}" fill="#2a5d9a" opacity=".35"/>`;
      b = bg + parts.join("") + ground(W, H, gy, kind === "river");
      if (kind === "river") b += `<g transform="translate(0 ${gy * 2}) scale(1 -1)" opacity=".22">${parts.join("")}</g><rect y="${gy}" width="${W}" height="${H - gy}" fill="url(#s${id})" opacity=".35"/>`;
      else b += Array.from({ length: 7 }, (_, i) => tree(40 + i * 120 + r() * 40, gy + 6, .9 + r() * .4)).join("");
    } else if (kind === "city") {
      let x = -10, bl = "", bg = "";
      for (let i = 0; i < 10; i++) bg += `<rect x="${f(i * 85 + r() * 20)}" y="${f(330 - r() * 140)}" width="${f(40 + r() * 30)}" height="300" fill="#2a5d9a" opacity=".3"/>`;
      while (x < W) { const w = 60 + r() * 60, h = 90 + r() * 170; bl += tower(id, r, x, 470, w, h, { crown: r() < .3 ? 2 : 0, lit: .2 }); x += w + 26 + r() * 20; }
      let tr = ""; for (let i = 0; i < 12; i++) tr += tree(20 + i * 68 + r() * 20, 486, .8 + r() * .5);
      if (seed === "future-city" || kind === "ziggurat") bg = `<path d="M470 470V420h20v-18h22v-20h24v-22h90v22h24v20h22v18h20v50z" fill="#c9a86a" opacity=".55"/>` + bg;
      b = bg + bl + `<rect y="470" width="${W}" height="130" fill="#071428"/><rect y="500" width="${W}" height="26" fill="#0e2140"/>` +
        `<rect y="512" width="${W}" height="2" fill="#f6d690" opacity=".5"/><rect x="60" y="506" width="140" height="3" rx="2" fill="#ff7a6b" opacity=".55"/><rect x="420" y="517" width="180" height="3" rx="2" fill="#fff2c9" opacity=".6"/>` + tr;
    } else if (kind === "villas" || kind === "waterfront") {
      const wf = kind === "waterfront";
      let bg = "";
      for (let i = 0; i < 8; i++) bg += `<rect x="${f(i * 105 + r() * 30)}" y="${f(300 - r() * 90)}" width="${f(46 + r() * 24)}" height="300" fill="#2a5d9a" opacity=".25"/>`;
      b = bg + `<rect y="470" width="${W}" height="130" fill="#071428"/>` + (hash(seed) % 2 ? villa(200, 470, 420, 240, r) : villa(70, 470, 270, 210, r) + villa(450, 470, 240, 190, r)) +
        `<rect x="40" y="478" width="720" height="34" rx="4" fill="#2f86c9" opacity=".75"/><rect x="40" y="478" width="720" height="34" rx="4" fill="url(#g${id})" opacity=".6"/>` +
        palm(390, 476, 1.15) + palm(770, 476, 1) + palm(30, 476, .9) + (wf ? ground(W, H, 512, true) + `<rect y="512" width="${W}" height="88" fill="url(#s${id})" opacity=".25"/>` : `<rect y="512" width="${W}" height="88" fill="#081831"/>`);
    } else { // compound
      let bl = "";
      const row = (yb, sc, n, op) => { let s = ""; for (let i = 0; i < n; i++) { const w = 90 * sc, x = 30 + i * (W - 60) / n; s += tower(id, r, x, yb, w, (150 + r() * 70) * sc, { crown: 2, lit: .18 }); } return `<g opacity="${op}">${s}</g>`; };
      bl = row(400, .7, 6, .75) + row(470, 1, 4, 1);
      let tr = ""; for (let i = 0; i < 13; i++) tr += tree(10 + i * 64 + r() * 20, 492, .9 + r() * .5);
      b = bl + `<rect y="470" width="${W}" height="130" fill="#071428"/><path d="M0 540Q400 505 800 540V600H0z" fill="#0c2a45"/>` + tr;
    }
    const tag = label ? `<text x="24" y="40" font-family="Manrope,Arial" font-size="15" letter-spacing="3" fill="#cfe4f6" opacity=".7">${label}</text>` : "";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs>${S.defs}</defs>${S.body}${b}${tag}</svg>`;
  }

  // طبقات مشهد الواجهة (بغداد بالليل)
  function skyline(layer) {
    const W = 1600, H = 700, id = "h" + layer, r = rng(77 + layer * 13);
    const defs = `<linearGradient id="t${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="${layer === 2 ? "#163e78" : "#1c4b8c"}"/><stop offset="1" stop-color="${layer === 2 ? "#0b2148" : "#10305f"}"/></linearGradient>` +
      `<linearGradient id="d${id}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0a1c3b"/><stop offset="1" stop-color="#071530"/></linearGradient>` +
      `<pattern id="w${id}" width="14" height="18" patternUnits="userSpaceOnUse"><rect x="3" y="4" width="8" height="10" rx="1" fill="#79b0e4" opacity="${layer === 2 ? .18 : .12}"/></pattern>`;
    let b = "";
    if (layer === 0) {
      for (let x = 0; x < W;) { const w = 40 + r() * 70, h = 160 + r() * 230; b += `<rect x="${f(x)}" y="${f(H - h)}" width="${f(w)}" height="${f(h)}" fill="#3a74b4" opacity=".28"/>`; x += w + 6 + r() * 20; }
    } else if (layer === 1) {
      for (let x = -20; x < W;) { const w = 60 + r() * 60, h = 200 + r() * 260; b += tower(id, r, x, H, w, h, { crown: r() < .3 ? 2 : 0, lit: .1 }); x += w + 40 + r() * 60; }
    } else {
      const spots = [[60, 110, 360], [250, 90, 260], [520, 120, 520, 1], [760, 100, 300], [1000, 130, 470, 1], [1230, 96, 330], [1420, 120, 410]];
      spots.forEach(([x, w, h, c]) => { b += tower(id, r, x, H, w, h, { crown: c ? 1 : 2, lit: .2 }); });
    }
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><defs>${defs}</defs>${b}</svg>`;
  }

  window.FG_ART = { art, skyline };
})();
