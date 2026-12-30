/* ITACA demo: room previews. The floor is a real CSS 3D plane carrying the tile surface,
   so tile size, grout and laying pattern show in true perspective. */
(function () {
  'use strict';
  var uid = 0;

  function defs(p) {
    return '<defs>' +
      '<filter id="' + p + 'b" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>' +
      '<filter id="' + p + 'b2" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5"/></filter>' +
      '<linearGradient id="' + p + 'sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eef3f2"/><stop offset=".65" stop-color="#dfe8e2"/><stop offset="1" stop-color="#b9c9b5"/></linearGradient>' +
      '<linearGradient id="' + p + 'sofa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8704f"/><stop offset="1" stop-color="#9c4d34"/></linearGradient>' +
      '<linearGradient id="' + p + 'cream" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf8f3"/><stop offset="1" stop-color="#e3dcd1"/></linearGradient>' +
      '<linearGradient id="' + p + 'wood" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a6446"/><stop offset=".5" stop-color="#a47b58"/><stop offset="1" stop-color="#7a573c"/></linearGradient>' +
      '<linearGradient id="' + p + 'metal" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#b08d57"/><stop offset=".5" stop-color="#e6cf9c"/><stop offset="1" stop-color="#9c7b48"/></linearGradient>' +
      '<radialGradient id="' + p + 'lamp"><stop offset="0" stop-color="#fff3d6" stop-opacity=".9"/><stop offset="1" stop-color="#fff3d6" stop-opacity="0"/></radialGradient>' +
      '</defs>';
  }

  var ART = {
    living: function (p) {
      return defs(p) +
        /* window */
        '<rect x="1010" y="70" width="400" height="530" fill="url(#' + p + 'sky)"/>' +
        '<path d="M1010 600 C1080 520 1160 545 1230 500 C1300 470 1360 520 1410 490 L1410 600Z" fill="#9fb59a" opacity=".55"/>' +
        '<g fill="none" stroke="#efe9df" stroke-width="10"><rect x="1010" y="70" width="400" height="530"/><path d="M1210 70V600M1010 330H1410"/></g>' +
        '<path d="M985 60 C1000 230 990 420 1000 600 L1040 600 C1030 420 1045 230 1030 60Z" fill="#fbf7f0" opacity=".85"/>' +
        '<path d="M1435 60 C1420 230 1430 420 1420 600 L1380 600 C1390 420 1375 230 1390 60Z" fill="#fbf7f0" opacity=".85"/>' +
        /* art on wall */
        '<rect x="420" y="170" width="300" height="210" fill="#efe6d8" stroke="#b9975e" stroke-width="8"/>' +
        '<path d="M440 360 C500 290 560 330 610 260 C640 220 680 250 700 230 L700 360Z" fill="#c9a36d" opacity=".7"/>' +
        '<circle cx="640" cy="230" r="26" fill="#dc137b" opacity=".7"/>' +
        /* shadows */
        '<ellipse cx="560" cy="770" rx="380" ry="34" fill="#000" opacity=".28" filter="url(#' + p + 'b)"/>' +
        '<ellipse cx="880" cy="880" rx="170" ry="22" fill="#000" opacity=".25" filter="url(#' + p + 'b)"/>' +
        '<ellipse cx="1360" cy="800" rx="90" ry="16" fill="#000" opacity=".3" filter="url(#' + p + 'b)"/>' +
        /* sofa */
        '<rect x="190" y="560" width="740" height="150" rx="40" fill="url(#' + p + 'sofa)"/>' +
        '<rect x="230" y="650" width="660" height="100" rx="26" fill="#b45c3f"/>' +
        '<rect x="160" y="610" width="90" height="150" rx="40" fill="#a9553a"/>' +
        '<rect x="870" y="610" width="90" height="150" rx="40" fill="#a9553a"/>' +
        '<rect x="270" y="590" width="170" height="80" rx="24" fill="#e9d9c4"/>' +
        '<rect x="690" y="595" width="150" height="75" rx="24" fill="#dcb9a0"/>' +
        '<path d="M200 760h20v18h-20zM900 760h20v18h-20z" fill="#3b2a20"/>' +
        /* coffee table */
        '<rect x="845" y="800" width="70" height="70" fill="#5a4533"/>' +
        '<ellipse cx="880" cy="800" rx="160" ry="34" fill="#2f3a35"/>' +
        '<ellipse cx="880" cy="794" rx="160" ry="34" fill="#3d4b45"/>' +
        '<path d="M830 790 q20 -40 40 0z" fill="#efe3cf"/>' +
        /* plant */
        '<path d="M1305 700 h110 l-14 100 h-82z" fill="#d9cdbb"/>' +
        '<g fill="#4f6b48"><path d="M1360 700 C1330 600 1250 560 1230 470 C1300 520 1350 580 1365 700Z"/><path d="M1360 700 C1380 590 1450 540 1480 450 C1420 520 1380 590 1355 700Z"/><path d="M1358 700 C1350 580 1360 480 1340 380 C1390 470 1380 590 1366 700Z"/></g>' +
        '<g fill="#6d8a5f"><path d="M1360 700 C1310 640 1240 640 1200 590 C1270 600 1320 640 1362 700Z"/><path d="M1362 700 C1420 640 1480 630 1520 590 C1450 600 1400 640 1358 700Z"/></g>' +
        /* floor lamp */
        '<path d="M110 790 V300" stroke="#2c2724" stroke-width="7"/><path d="M60 300 h100 l-20 -90 h-60z" fill="#efe6d6"/>' +
        '<ellipse cx="110" cy="330" rx="140" ry="120" fill="url(#' + p + 'lamp)"/>' +
        '<ellipse cx="110" cy="792" rx="50" ry="10" fill="#2c2724"/>';
    },
    bath: function (p) {
      return defs(p) +
        '<circle cx="520" cy="250" r="150" fill="#dfe6e6" stroke="url(#' + p + 'metal)" stroke-width="12"/>' +
        '<path d="M430 170 C470 140 520 135 560 150" stroke="#fff" stroke-width="10" fill="none" opacity=".6"/>' +
        '<ellipse cx="520" cy="610" rx="300" ry="20" fill="#000" opacity=".25" filter="url(#' + p + 'b)"/>' +
        '<rect x="250" y="430" width="540" height="130" rx="6" fill="url(#' + p + 'wood)"/>' +
        '<path d="M520 440 v120" stroke="#5e4330" stroke-width="3"/>' +
        '<rect x="235" y="418" width="570" height="22" rx="4" fill="#f3efe8"/>' +
        '<ellipse cx="520" cy="410" rx="105" ry="26" fill="url(#' + p + 'cream)"/>' +
        '<path d="M415 410 q105 60 210 0 v8 q-105 46 -210 0z" fill="#d9d1c5"/>' +
        '<path d="M520 384 v-60 h40 v12" stroke="url(#' + p + 'metal)" stroke-width="10" fill="none"/>' +
        '<rect x="840" y="210" width="12" height="230" fill="url(#' + p + 'metal)"/>' +
        '<rect x="820" y="230" width="60" height="150" rx="6" fill="#efe7da"/>' +
        '<ellipse cx="1210" cy="790" rx="320" ry="36" fill="#000" opacity=".3" filter="url(#' + p + 'b)"/>' +
        '<path d="M900 600 C900 560 930 545 980 545 L1440 545 C1490 545 1520 560 1520 600 C1520 700 1440 770 1300 780 L1120 780 C980 770 900 700 900 600Z" fill="url(#' + p + 'cream)"/>' +
        '<ellipse cx="1210" cy="560" rx="290" ry="30" fill="#e3ddd3"/>' +
        '<ellipse cx="1210" cy="562" rx="262" ry="20" fill="#c9d7d8"/>' +
        '<path d="M1400 520 v-110 h60 v28" stroke="url(#' + p + 'metal)" stroke-width="10" fill="none"/>' +
        '<g fill="#5d7a55"><path d="M210 600 c-10 -80 -60 -110 -80 -170 c50 40 80 90 90 170z"/><path d="M215 600 c10 -90 50 -120 60 -190 c-40 50 -60 110 -70 190z"/></g>' +
        '<rect x="170" y="600" width="80" height="70" rx="8" fill="#e8e0d4"/>';
    },
    kitchen: function (p) {
      return defs(p) +
        '<rect x="0" y="40" width="1600" height="240" fill="url(#' + p + 'wood)"/>' +
        '<g stroke="#5e4330" stroke-width="3"><path d="M320 40v240M640 40v240M960 40v240M1280 40v240"/></g>' +
        '<g fill="#e3cfa4"><rect x="290" y="150" width="8" height="60" rx="4"/><rect x="662" y="150" width="8" height="60" rx="4"/><rect x="930" y="150" width="8" height="60" rx="4"/><rect x="1302" y="150" width="8" height="60" rx="4"/></g>' +
        '<rect x="0" y="278" width="1600" height="10" fill="#000" opacity=".25" filter="url(#' + p + 'b2)"/>' +
        '<rect x="0" y="450" width="1600" height="150" fill="#ece5da"/>' +
        '<g stroke="#cfc6b8" stroke-width="3"><path d="M320 470v130M640 470v130M960 470v130M1280 470v130"/></g>' +
        '<rect x="0" y="436" width="1600" height="20" fill="#2b2a2a"/>' +
        '<rect x="1060" y="410" width="160" height="26" rx="4" fill="#3b3a39"/>' +
        '<path d="M1140 410 v-50 h-30" stroke="url(#' + p + 'metal)" stroke-width="9" fill="none"/>' +
        '<g fill="#d8cfc2"><rect x="240" y="370" width="40" height="66" rx="8"/><rect x="292" y="390" width="34" height="46" rx="8"/></g>' +
        '<ellipse cx="800" cy="890" rx="440" ry="40" fill="#000" opacity=".32" filter="url(#' + p + 'b)"/>' +
        '<rect x="380" y="690" width="840" height="190" fill="#e9e1d5"/>' +
        '<rect x="380" y="690" width="840" height="190" fill="url(#' + p + 'wood)" opacity=".35"/>' +
        '<rect x="360" y="668" width="880" height="30" rx="3" fill="#2b2a2a"/>' +
        '<g stroke="#2c2724" stroke-width="5"><path d="M560 0V420M800 0V400M1040 0V420"/></g>' +
        '<g fill="#dc137b"><path d="M520 420h80l-14-40h-52z"/><path d="M760 400h80l-14-40h-52z"/><path d="M1000 420h80l-14-40h-52z"/></g>' +
        '<g fill="url(#' + p + 'lamp)"><ellipse cx="560" cy="470" rx="120" ry="80"/><ellipse cx="800" cy="450" rx="120" ry="80"/><ellipse cx="1040" cy="470" rx="120" ry="80"/></g>' +
        '<g fill="#c8704f"><rect x="470" y="760" width="110" height="26" rx="10"/><rect x="1020" y="760" width="110" height="26" rx="10"/></g>' +
        '<g stroke="#2c2724" stroke-width="6"><path d="M490 786l-14 140M560 786l14 140M1040 786l-14 140M1110 786l14 140"/></g>' +
        '<g fill="#efe7da"><rect x="700" y="630" width="60" height="40" rx="6"/><circle cx="880" cy="648" r="22" fill="#c9a36d"/></g>';
    }
  };

  var WALL = { living: '#e9e2d8', bath: null, kitchen: '#efe9e0' };
  var WALL_LINE = 0.6; /* wall/floor meeting line, share of height */

  function build(el) {
    var p = 'sc' + (++uid) + '_';
    el.innerHTML =
      '<div class="sc-wall"></div><div class="sc-splash"></div>' +
      '<div class="sc-floor"><div class="sc-sun"></div><div class="sc-refl"></div><div class="sc-sheen"></div></div>' +
      '<svg class="sc-art" viewBox="0 0 1600 1000" preserveAspectRatio="xMidYMid slice" aria-hidden="true"></svg>' +
      '<div class="sc-shade"></div>';
    el._p = p;
    el._parts = {
      wall: el.querySelector('.sc-wall'), splash: el.querySelector('.sc-splash'),
      floor: el.querySelector('.sc-floor'), refl: el.querySelector('.sc-refl'),
      sun: el.querySelector('.sc-sun'), sheen: el.querySelector('.sc-sheen'), art: el.querySelector('.sc-art')
    };
    if (window.ResizeObserver) new ResizeObserver(function () { layout(el); }).observe(el);
    else window.addEventListener('resize', function () { layout(el); });
  }

  function layout(el) {
    var o = el._opts; if (!o) return;
    var W = el.clientWidth || 800, H = el.clientHeight || W * 0.62, P = el._parts;
    el.style.perspective = Math.round(W * 0.8) + 'px';
    el.style.perspectiveOrigin = '50% ' + Math.round(H * 0.38) + 'px';
    var fw = W * 2.6;
    P.floor.style.width = fw + 'px';
    P.floor.style.left = (-(fw - W) / 2) + 'px';
    P.floor.style.top = Math.round(H * WALL_LINE) + 'px';
    P.floor.style.height = Math.round(W * 0.74) + 'px';
    var ppcF = fw / 1300; /* the floor plane is about 13 m wide */
    var s = o.floorSurf;
    P.floor.style.backgroundSize = Math.round(s.wcm * ppcF) + 'px ' + Math.round(s.hcm * ppcF) + 'px';
    var ppcW = W / 460; /* the back wall is about 4.6 m wide */
    if (o.wallSurf) P.wall.style.backgroundSize = Math.round(o.wallSurf.wcm * ppcW) + 'px ' + Math.round(o.wallSurf.hcm * ppcW) + 'px';
    if (o.splashSurf) P.splash.style.backgroundSize = Math.round(o.splashSurf.wcm * ppcW) + 'px ' + Math.round(o.splashSurf.hcm * ppcW) + 'px';
    /* window reflection under the living-room window (window spans 63% to 88% of width) */
    var wl = (fw - W) / 2 + W * 0.632, ww = W * 0.25;
    P.refl.style.left = wl + 'px'; P.refl.style.width = ww + 'px';
    P.sun.style.left = (wl - W * 0.12) + 'px'; P.sun.style.width = (ww * 1.25) + 'px';
  }

  function render(el, o) {
    if (!el._parts) build(el);
    var T = window.ITACA_TEX, P = el._parts, tile = o.tile;
    var size = o.size && tile.sizes.indexOf(o.size) > -1 ? o.size : tile.sizes[0];
    var grout = o.grout || '#e6e0d6', lay = o.layout || 'straight';
    var floorTile = tile;
    /* a wall-only tile goes on the wall; the floor then gets a calm neutral tile */
    if (tile.uses.indexOf('floor') < 0) floorTile = window.ITACA.tiles.filter(function (t) { return t.id === 'pietra'; })[0];
    var fSize = floorTile === tile ? size : '60x120';
    var floorSurf = T.surface(floorTile, { size: fSize, layout: lay, grout: grout });
    P.floor.style.backgroundImage = 'url(' + floorSurf.url + ')';
    var wallSurf = null, splashSurf = null, room = o.room || 'living';
    var wallTile = tile.uses.indexOf('wall') > -1 ? tile : null;
    if (room === 'bath') {
      wallSurf = T.surface(wallTile || window.ITACA.tiles[6], { size: wallTile ? size : '30x60', layout: lay, grout: grout, ppc: 2.4 });
      P.wall.style.backgroundImage = 'url(' + wallSurf.url + ')';
      P.wall.style.backgroundColor = '';
    } else if (room === 'living' && tile.uses.indexOf('floor') < 0) {
      wallSurf = T.surface(tile, { size: size, layout: lay, grout: grout });
      P.wall.style.backgroundImage = 'url(' + wallSurf.url + ')';
    } else {
      P.wall.style.backgroundImage = 'none';
      P.wall.style.backgroundColor = WALL[room];
    }
    if (room === 'kitchen') {
      splashSurf = T.surface(wallTile || window.ITACA.tiles[1], { size: wallTile ? size : '30x60', layout: lay, grout: grout });
      P.splash.style.backgroundImage = 'url(' + splashSurf.url + ')';
      P.splash.style.display = 'block';
    } else P.splash.style.display = 'none';
    if (el._room !== room) { P.art.innerHTML = ART[room](el._p); el._room = room; }
    el.setAttribute('data-room', room);
    el.setAttribute('data-finish', o.finish || 'gloss');
    el._opts = { floorSurf: floorSurf, wallSurf: wallSurf, splashSurf: splashSurf };
    layout(el);
    return { floorTile: floorTile, size: size };
  }

  window.ITACA_SCENE = { render: render };
})();
