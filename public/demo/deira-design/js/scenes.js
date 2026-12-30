/* رسومات بديلة أنيقة تظهر مكان الصور لحد ما تضيف صور الشركة.
   لا تحتاج تعدل هذا الملف. */
(function () {
  const PALS = [
    { wt: "#efe7dc", wb: "#e0d4c4", ft: "#cdb497", fb: "#a3825f", so: "#8f9f96", sd: "#6c7d75", cu: "#efe4d3", wd: "#7a5a3e", dk: "#2f2a26" },
    { wt: "#ebe7e1", wb: "#d9d2c8", ft: "#c2b5a4", fb: "#978672", so: "#cdbba4", sd: "#a8937b", cu: "#f6efe4", wd: "#5b4636", dk: "#2b2622" },
    { wt: "#ece0d6", wb: "#dcc7b7", ft: "#c6a78b", fb: "#9b7656", so: "#b98f7b", sd: "#956d5b", cu: "#f3e6d8", wd: "#6a4a33", dk: "#352820" },
    { wt: "#e6e4de", wb: "#d0ccc3", ft: "#bbae9c", fb: "#8f806e", so: "#6f8590", sd: "#53666f", cu: "#ebe4d8", wd: "#6b5543", dk: "#262a2c" },
    { wt: "#f1eadf", wb: "#e4d7c6", ft: "#d3b997", fb: "#ab8a63", so: "#d9c8ae", sd: "#baa88c", cu: "#f8f2e9", wd: "#8a6544", dk: "#3a3027" }
  ];
  const lg = (id, a, b, h) => `<linearGradient id="${id}" x1="0" y1="0" x2="${h ? 1 : 0}" y2="${h ? 0 : 1}"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
  const glow = `<radialGradient id="gl"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>`;
  const wrap = (defs, body) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice"><defs>${defs}${glow}</defs>${body}</svg>`;

  function room(p, body, o) {
    o = o || {};
    const wx = o.wx ?? 590, ww = o.ww ?? 150, r = ww / 2;
    let fl = "";
    for (let i = -7; i <= 7; i++) fl += `<line x1="${400 + i * 30}" y1="446" x2="${400 + i * 150}" y2="600"/>`;
    const win = o.win === false ? "" :
      `<path d="M${wx - 7} 438V${126 + r}a${r + 7} ${r + 7} 0 0 1 ${ww + 14} 0V438z" fill="${p.cu}"/>` +
      `<path d="M${wx} 432V${126 + r}a${r} ${r} 0 0 1 ${ww} 0V432z" fill="url(#sk)"/>` +
      `<path d="M${wx + 18} 432V${190 + r}" stroke="#fff" stroke-opacity=".5" stroke-width="10"/>` +
      `<g stroke="${p.cu}" stroke-width="5"><line x1="${wx + r}" y1="126" x2="${wx + r}" y2="432"/><line x1="${wx}" y1="300" x2="${wx + ww}" y2="300"/></g>`;
    const beam = o.win === false ? "" : `<polygon points="${wx},446 ${wx + ww},446 ${wx + ww - 40},600 ${wx - 240},600" fill="#fff" opacity=".2"/>`;
    return wrap(lg("wl", p.wt, p.wb) + lg("fl", p.ft, p.fb) + lg("sk", "#fdf6ea", "#dfe8ea"),
      `<rect width="800" height="600" fill="url(#wl)"/>${win}<rect y="446" width="800" height="154" fill="url(#fl)"/>` +
      `<g stroke="${p.fb}" stroke-opacity=".35" stroke-width="2">${fl}</g><rect y="438" width="800" height="8" fill="${p.wb}"/>${beam}${body}`);
  }

  const shadow = (cx, cy, rx, ry) => `<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="#000" opacity=".12"/>`;
  const plant = (x, y, p, s) => {
    s = s || 1;
    let l = "";
    [[-28, -60, -30], [8, -78, 10], [30, -52, 40], [-8, -100, -5], [-40, -30, -55], [36, -90, 25]].forEach(([dx, dy, a]) => {
      l += `<ellipse cx="${x + dx * s}" cy="${y + dy * s}" rx="${12 * s}" ry="${34 * s}" transform="rotate(${a} ${x + dx * s} ${y + dy * s})" fill="#6d8a68"/>`;
    });
    return `${l}<path d="M${x - 24 * s} ${y}h${48 * s}l-6 ${56 * s}h-${36 * s}z" fill="${p.cu}"/>`;
  };

  const S = {
    living(p, a) {
      return room(p,
        `<ellipse cx="330" cy="532" rx="300" ry="46" fill="${p.cu}" opacity=".85"/>` +
        `<rect x="210" y="150" width="200" height="130" fill="${p.cu}" stroke="${p.wd}" stroke-width="6"/><circle cx="285" cy="212" r="36" fill="${a}"/><path d="M220 272Q300 200 402 258" stroke="${p.sd}" stroke-width="10" fill="none"/>` +
        shadow(330, 468, 250, 14) +
        `<rect x="130" y="318" width="400" height="104" rx="30" fill="${p.sd}"/>` +
        `<rect x="160" y="340" width="110" height="74" rx="18" fill="${p.so}"/><rect x="280" y="340" width="110" height="74" rx="18" fill="${p.so}"/><rect x="400" y="340" width="110" height="74" rx="18" fill="${p.so}"/>` +
        `<rect x="178" y="352" width="58" height="52" rx="12" fill="${a}"/><rect x="430" y="356" width="52" height="46" rx="12" fill="${p.cu}"/>` +
        `<rect x="112" y="400" width="436" height="58" rx="20" fill="${p.so}"/><rect x="98" y="368" width="56" height="94" rx="22" fill="${p.sd}"/><rect x="506" y="368" width="56" height="94" rx="22" fill="${p.sd}"/>` +
        `<rect x="128" y="458" width="10" height="16" fill="${p.wd}"/><rect x="522" y="458" width="10" height="16" fill="${p.wd}"/>` +
        shadow(330, 524, 124, 14) + `<rect x="318" y="498" width="24" height="26" fill="${p.wd}"/><ellipse cx="330" cy="498" rx="118" ry="19" fill="${p.wd}"/><ellipse cx="330" cy="493" rx="118" ry="17" fill="${p.ft}"/>` +
        `<rect x="364" y="458" width="18" height="34" rx="8" fill="${p.cu}"/><path d="M373 460q-14-40 -28-52M373 460q8-38 26-54" stroke="${p.wd}" stroke-width="3" fill="none"/>` +
        `<circle cx="64" cy="250" r="110" fill="url(#gl)"/><line x1="64" y1="240" x2="64" y2="472" stroke="${p.dk}" stroke-width="4"/><path d="M34 252h60l-14-50h-32z" fill="${p.cu}"/><ellipse cx="64" cy="474" rx="22" ry="6" fill="${p.dk}"/>` +
        plant(762, 474, p));
    },
    kitchen(p, a) {
      let up = "", low = "", slat = "", st = "", pend = "";
      for (let x = 155; x < 500; x += 115) { up += `<line x1="${x}" y1="110" x2="${x}" y2="240"/>`; low += `<line x1="${x}" y1="336" x2="${x}" y2="440"/>`; }
      for (let x = 270; x < 630; x += 16) slat += `<line x1="${x}" y1="424" x2="${x}" y2="540"/>`;
      [310, 440, 570].forEach(x => {
        st += shadow(x, 560, 40, 7) + `<g stroke="${p.dk}" stroke-width="5"><line x1="${x - 24}" y1="470" x2="${x - 30}" y2="560"/><line x1="${x + 24}" y1="470" x2="${x + 30}" y2="560"/><line x1="${x - 27}" y1="520" x2="${x + 27}" y2="520"/></g><ellipse cx="${x}" cy="468" rx="36" ry="11" fill="${p.dk}"/>`;
      });
      [330, 450, 570].forEach(x => {
        pend += `<circle cx="${x}" cy="275" r="60" fill="url(#gl)"/><line x1="${x}" y1="0" x2="${x}" y2="232" stroke="${p.dk}" stroke-width="2"/><path d="M${x - 34} 262Q${x} 206 ${x + 34} 262z" fill="${a}"/>`;
      });
      return room(p,
        `<rect x="40" y="110" width="460" height="130" fill="${p.so}"/><g stroke="${p.sd}" stroke-width="3">${up}</g>` +
        `<rect x="40" y="240" width="460" height="86" fill="${p.cu}"/><g stroke="${p.wb}" stroke-width="2"><line x1="40" y1="268" x2="500" y2="268"/><line x1="40" y1="296" x2="500" y2="296"/></g>` +
        `<rect x="30" y="320" width="480" height="16" fill="${p.wt}"/><rect x="40" y="336" width="460" height="104" fill="${p.sd}"/><g stroke="${p.so}" stroke-width="3">${low}</g>` +
        `<rect x="80" y="292" width="16" height="28" rx="6" fill="${p.wd}"/><rect x="410" y="286" width="44" height="34" rx="4" fill="${p.wd}"/>` +
        shadow(440, 546, 220, 14) + `<rect x="250" y="420" width="380" height="122" fill="${p.wd}"/><g stroke="#000" stroke-opacity=".14" stroke-width="3">${slat}</g><rect x="232" y="404" width="416" height="18" rx="3" fill="${p.wt}"/>` +
        st + pend, { wx: 600, ww: 140 });
    },
    bedroom(p, a) {
      let sl = "", ch = "";
      for (let x = 132; x < 600; x += 22) sl += `<line x1="${x}" y1="120" x2="${x}" y2="438"/>`;
      for (let x = 230; x < 520; x += 40) ch += `<line x1="${x}" y1="252" x2="${x}" y2="370"/>`;
      const lamp = x => `<circle cx="${x}" cy="360" r="70" fill="url(#gl)"/><rect x="${x - 36}" y="388" width="72" height="70" rx="6" fill="${p.wd}"/><rect x="${x - 4}" y="356" width="8" height="32" fill="${p.dk}"/><path d="M${x - 22} 360h44l-8-30h-28z" fill="${p.cu}"/>`;
      return room(p,
        `<rect x="120" y="120" width="480" height="318" fill="${p.so}" opacity=".5"/><g stroke="${p.sd}" stroke-opacity=".45" stroke-width="2">${sl}</g>` +
        `<ellipse cx="360" cy="540" rx="290" ry="44" fill="${p.cu}" opacity=".8"/>` + lamp(132) + lamp(588) + shadow(360, 470, 220, 12) +
        `<rect x="190" y="240" width="340" height="140" rx="24" fill="${p.sd}"/><g stroke="#000" stroke-opacity=".12" stroke-width="3">${ch}</g>` +
        `<rect x="214" y="318" width="132" height="52" rx="20" fill="${p.cu}"/><rect x="374" y="318" width="132" height="52" rx="20" fill="${p.cu}"/><rect x="320" y="332" width="80" height="40" rx="14" fill="${a}"/>` +
        `<rect x="170" y="362" width="380" height="96" rx="16" fill="${p.wt}"/><path d="M170 398H550V446a12 12 0 0 1-12 12H182a12 12 0 0 1-12-12z" fill="${p.so}"/><rect x="170" y="418" width="380" height="10" fill="${a}" opacity=".75"/>` +
        `<rect x="180" y="456" width="360" height="16" fill="${p.wd}"/>`, { wx: 650, ww: 120 });
    },
    decor(p, a) {
      let n = "";
      [110, 320, 530].forEach((x, i) => {
        n += `<path d="M${x} 432V230a80 80 0 0 1 160 0V432z" fill="${p.wb}"/><path d="M${x + 8} 432V232a72 72 0 0 1 144 0V432z" fill="${p.ft}" opacity=".28"/>` +
          `<rect x="${x}" y="318" width="160" height="8" fill="${p.wd}"/><rect x="${x}" y="384" width="160" height="8" fill="${p.wd}"/>`;
        if (i === 0) n += `<rect x="${x + 60}" y="246" width="34" height="72" rx="16" fill="${a}"/><circle cx="${x + 80}" cy="364" r="20" fill="${p.cu}"/>`;
        if (i === 1) n += `<rect x="${x + 30}" y="300" width="70" height="18" fill="${p.sd}"/><rect x="${x + 36}" y="284" width="60" height="16" fill="${p.cu}"/><rect x="${x + 44}" y="268" width="50" height="16" fill="${a}"/><path d="M${x + 60} 384a26 18 0 0 1 52 0z" fill="${p.wd}"/>`;
        if (i === 2) n += plant(x + 80, 262, p, .7) + `<rect x="${x + 96}" y="350" width="22" height="34" rx="9" fill="${p.cu}"/>`;
      });
      return room(p, n + shadow(400, 500, 330, 10) + `<rect x="80" y="456" width="640" height="34" rx="4" fill="${p.wd}"/><rect x="100" y="490" width="12" height="20" fill="${p.dk}"/><rect x="688" y="490" width="12" height="20" fill="${p.dk}"/>` +
        `<rect x="150" y="438" width="120" height="20" rx="8" fill="${p.so}"/><rect x="520" y="430" width="60" height="28" rx="8" fill="${a}"/>`, { win: false });
    },
    dining(p, a) {
      const chair = x => `<rect x="${x}" y="330" width="56" height="92" rx="26" fill="${p.so}"/>`;
      return room(p,
        `<rect x="90" y="160" width="140" height="180" fill="${p.cu}" stroke="${p.wd}" stroke-width="6"/><path d="M100 330Q160 210 222 300" fill="${a}" opacity=".8"/>` +
        `<line x1="400" y1="0" x2="400" y2="160" stroke="${p.dk}" stroke-width="3"/><circle cx="400" cy="200" r="120" fill="url(#gl)"/>` +
        `<ellipse cx="400" cy="182" rx="92" ry="16" fill="none" stroke="${a}" stroke-width="5"/><ellipse cx="400" cy="206" rx="60" ry="11" fill="none" stroke="${a}" stroke-width="4"/>` +
        `<ellipse cx="400" cy="520" rx="290" ry="40" fill="${p.cu}" opacity=".75"/>` +
        chair(250) + chair(330) + chair(414) + chair(494) + shadow(400, 512, 230, 12) +
        `<rect x="190" y="410" width="420" height="16" rx="4" fill="${p.wd}"/><rect x="214" y="426" width="14" height="84" fill="${p.wd}"/><rect x="572" y="426" width="14" height="84" fill="${p.wd}"/>` +
        `<rect x="384" y="374" width="30" height="36" rx="12" fill="${p.cu}"/><path d="M399 376q-20-30-40-36M399 376q16-34 38-40" stroke="#6d8a68" stroke-width="4" fill="none"/>` +
        `<rect x="140" y="400" width="54" height="16" rx="6" fill="${p.sd}"/><rect x="140" y="320" width="16" height="96" rx="8" fill="${p.sd}"/><rect x="606" y="400" width="54" height="16" rx="6" fill="${p.sd}"/><rect x="644" y="320" width="16" height="96" rx="8" fill="${p.sd}"/>`,
        { wx: 640, ww: 130 });
    },
    exterior(p, a) {
      let sl = "";
      for (let x = 542; x < 700; x += 14) sl += `<line x1="${x}" y1="262" x2="${x}" y2="470"/>`;
      return wrap(lg("sk", "#f7e6d2", "#dbe7ec") + lg("gr", p.ft, p.fb) + lg("gls", "#33454d", "#86a0a8"),
        `<rect width="800" height="600" fill="url(#sk)"/><circle cx="150" cy="120" r="160" fill="url(#gl)"/>` +
        `<rect y="470" width="800" height="130" fill="url(#gr)"/>` +
        `<rect x="110" y="250" width="420" height="220" fill="#f4f0ea"/><rect x="260" y="150" width="380" height="112" fill="#ebe5dc"/>` +
        `<rect x="530" y="262" width="170" height="208" fill="${p.wd}"/><g stroke="#000" stroke-opacity=".18" stroke-width="3">${sl}</g>` +
        `<rect x="245" y="140" width="410" height="12" fill="${p.dk}"/><rect x="95" y="240" width="450" height="12" fill="${p.dk}"/>` +
        `<rect x="140" y="290" width="150" height="150" fill="url(#gls)"/><rect x="300" y="174" width="300" height="62" fill="url(#gls)"/><rect x="560" y="300" width="110" height="90" fill="url(#gls)"/>` +
        `<path d="M150 300l40 0-50 60z" fill="#fff" opacity=".25"/><rect x="330" y="330" width="72" height="140" fill="${p.dk}"/><circle cx="390" cy="402" r="4" fill="${a}"/>` +
        `<path d="M730 474Q722 340 690 232" stroke="#7a5a3e" stroke-width="12" fill="none"/>` +
        `<g stroke="#5f7a55" stroke-width="9" fill="none" stroke-linecap="round"><path d="M690 232q-60-10-100 30"/><path d="M690 232q-40-40-90-36"/><path d="M690 232q20-50 70-56"/><path d="M690 232q60-6 92 34"/><path d="M690 232q10 50 50 70"/><path d="M690 232q-34 30-50 80"/></g>` +
        `<rect y="470" width="800" height="22" fill="${p.wb}"/><rect x="0" y="492" width="800" height="6" fill="${p.dk}" opacity=".15"/>`);
    },
    raw() {
      return wrap(lg("wl", "#cdc8c1", "#b3ada5") + lg("fl", "#a39c93", "#857e75"),
        `<rect width="800" height="600" fill="url(#wl)"/><rect x="590" y="140" width="150" height="292" fill="#e8e4dc"/>` +
        `<g stroke="#9b948b" stroke-width="2" fill="none"><path d="M120 80l30 60-20 40 26 50"/><path d="M420 300l-20 40 30 30"/></g>` +
        `<rect x="200" y="160" width="140" height="90" fill="#dcd6cd" opacity=".7" transform="rotate(-4 270 205)"/>` +
        `<rect y="446" width="800" height="154" fill="url(#fl)"/><circle cx="400" cy="210" r="90" fill="url(#gl)" opacity=".7"/>` +
        `<path d="M400 0V196" stroke="#3a3633" stroke-width="2"/><circle cx="400" cy="206" r="12" fill="#fff3cf"/>` +
        `<g stroke="#7d6a55" stroke-width="7" stroke-linecap="round"><line x1="190" y1="500" x2="250" y2="250"/><line x1="290" y1="500" x2="250" y2="250"/><line x1="206" y1="430" x2="272" y2="430"/><line x1="218" y1="370" x2="262" y2="370"/><line x1="230" y1="310" x2="256" y2="310"/></g>` +
        `<rect x="470" y="448" width="64" height="62" rx="6" fill="#d9d4cc"/><ellipse cx="502" cy="448" rx="32" ry="8" fill="#bfb8ae"/><path d="M640 490q40-20 100 0" stroke="#5a5550" stroke-width="3" fill="none"/>`);
    }
  };

  const cache = {};
  window.sceneURL = function (type, v, accent) {
    const key = type + (v || 0) + accent;
    if (!cache[key]) {
      const f = S[type] || S.living;
      const svg = f(PALS[(v || 0) % PALS.length], accent || "#d8714a");
      cache[key] = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
    }
    return cache[key];
  };
})();
