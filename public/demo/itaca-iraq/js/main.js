(function () {
  'use strict';
  var D = window.ITACA, T = window.ITACA_TEX, S = window.ITACA_SCENE;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var byId = {}; D.tiles.forEach(function (t) { byId[t.id] = t; });
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var sizeTxt = function (s) { return s.replace('x', '×'); };
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  var Q = [], qBusy = false;
  function later(fn) { Q.push(fn); if (!qBusy) { qBusy = true; setTimeout(runQ, 30); } }
  function runQ() { var t0 = performance.now(); while (Q.length && performance.now() - t0 < 24) Q.shift()(); if (Q.length) setTimeout(runQ, 16); else qBusy = false; }
  function lazy(node, fn) {
    if (!('IntersectionObserver' in window)) { later(fn); return; }
    var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { o.disconnect(); later(fn); } }, { rootMargin: '700px 0px' });
    o.observe(node);
  }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 3600); }

  /* ---------- loader ---------- */
  function ready() { document.body.classList.add('ready'); }
  window.addEventListener('load', function () { setTimeout(ready, reduce ? 0 : 700); });
  setTimeout(ready, 3000);

  /* ---------- header ---------- */
  var hdr = $('#hdr');
  function onScroll() { hdr.classList.toggle('solid', window.scrollY > 30); }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var open = !nav.classList.contains('open');
    nav.classList.toggle('open', open); burger.setAttribute('aria-expanded', open);
  });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); }); });

  /* ---------- reveal ---------- */
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;
  function watch(n) { if (io && !reduce) io.observe(n); else n.classList.add('in'); }
  function split(h) {
    var i = 0;
    (function walk(n) {
      Array.prototype.slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            var w = el('span', 'w'), wi = el('span', 'wi'); wi.textContent = part; wi.style.setProperty('--i', i++); w.appendChild(wi); frag.appendChild(w);
          });
          n.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    })(h);
  }
  $$('h2.reveal').forEach(function (h) { h.classList.remove('reveal'); h.classList.add('split'); });
  $$('.split').forEach(function (h) { split(h); });
  $$('.reveal, .split').forEach(watch);

  /* ---------- hero slab ---------- */
  var heroIds = ['calacatta-oro', 'nero-marquina', 'verde', 'travertino', 'onice'];
  var heroSw = $('#heroSw'), face = $('#slabFace');
  function setHero(id) {
    var t = byId[id];
    var u = 'url(' + T.url(t, 560) + ')', nx = $('#slabNext');
    if (!face.style.backgroundImage) { face.style.backgroundImage = u; }
    else {
      nx.style.transition = 'none'; nx.style.opacity = 0; nx.style.backgroundImage = u;
      requestAnimationFrame(function () { nx.style.transition = ''; nx.style.opacity = 1; });
      clearTimeout(setHero._t);
      setHero._t = setTimeout(function () { face.style.backgroundImage = u; nx.style.transition = 'none'; nx.style.opacity = 0; }, 900);
    }
    $('#heroName').textContent = t.name;
    $('#heroSize').textContent = sizeTxt(t.sizes[0]);
    $('#heroFin').textContent = D.finishes[t.finishes[0]];
    $$('.swatch', heroSw).forEach(function (b) { b.classList.toggle('on', b.dataset.id === id); });
  }
  heroIds.forEach(function (id) {
    var b = el('button', 'swatch'); b.dataset.id = id; b.setAttribute('aria-label', byId[id].ar);
    b.style.backgroundColor = byId[id].tex.base;
    later(function () { b.style.backgroundImage = 'url(' + T.url(byId[id], 320) + ')'; });
    b.addEventListener('click', function () { setHero(id); heroAuto = false; });
    heroSw.appendChild(b);
  });
  var heroAuto = !reduce, hi = 0;
  setHero(heroIds[0]);
  setInterval(function () { if (!heroAuto || document.hidden) return; hi = (hi + 1) % heroIds.length; setHero(heroIds[hi]); }, 5200);
  var slab = $('#heroSlab'), stage = $('#slabStage');
  if (!reduce && window.matchMedia('(hover: hover)').matches) {
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      slab.style.transform = 'rotateY(' + (-16 + x * 18) + 'deg) rotateX(' + (6 - y * 10) + 'deg)';
    });
    stage.addEventListener('pointerleave', function () { slab.style.transform = ''; });
  }

  /* ---------- ticker ---------- */
  var words = ['رخامي', 'حجري', 'خشبي', 'كونكريت', 'تيرازو', 'لامع', 'مطفي', 'ساتان', '120×120', '60×120', '80×160', 'جمال ينلمس وأقل بالسعر'];
  var tk = $('#ticker'), html = words.map(function (w) { return '<span>' + w + '</span>'; }).join('');
  tk.innerHTML = html + html;

  /* ---------- about + stats ---------- */
  $('#aboutTxt').textContent = D.about;
  var stats = $('#stats');
  D.stats.forEach(function (s) {
    var d = el('div', 'stat reveal', '<b data-n="' + s.n + '" data-pre="' + (s.pre || '') + '" data-suf="' + (s.suf || '') + '">' + (s.pre || '') + '0' + (s.suf || '') + '</b><span>' + s.label + '</span>');
    stats.appendChild(d); watch(d);
  });
  var cio = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      var b = e.target, n = +b.dataset.n, t0 = performance.now(), dur = reduce ? 1 : 1400;
      (function f(now) {
        var p = Math.min(1, (now - t0) / dur), v = Math.round(n * (1 - Math.pow(1 - p, 3)));
        b.textContent = b.dataset.pre + v + b.dataset.suf; if (p < 1) requestAnimationFrame(f);
      })(t0);
    });
  }, { threshold: .6 }) : null;
  $$('.stat b').forEach(function (b) { if (cio) cio.observe(b); else b.textContent = b.dataset.pre + b.dataset.n + b.dataset.suf; });

  /* ---------- collections ---------- */
  var colls = [
    { look: 'marble', id: 'statuario', photo: 'marble-bathroom', sub: 'عروق طبيعية ولمعة فخمة' },
    { look: 'stone', id: 'travertino', photo: 'stone-travertine', sub: 'ملمس الحجر ودفاه' },
    { look: 'wood', id: 'rovere', photo: 'wood', sub: 'شكل الخشب وقوة السيراميك' },
    { look: 'cement', id: 'cemento', photo: 'concrete', sub: 'طابع مودرن هادي' },
    { look: 'terrazzo', id: 'terrazzo', photo: 'terrazzo', sub: 'حبيبات ملونة ومرحة' }
  ];
  var cg = $('#collGrid');
  colls.forEach(function (c, i) {
    var b = el('button', 'coll reveal');
    b.style.transitionDelay = (i * 70) + 'ms';
    b.innerHTML = '<div class="coll-tex coll-photo" style="background-color:' + byId[c.id].tex.base + '"><img src="images/photos/' + c.photo + '.webp" alt="' + D.looks[c.look] + '" loading="lazy" width="736" height="1000"><span class="coll-swatch"></span></div><div class="coll-body"><i></i><h3>' + D.looks[c.look] + '</h3><small>' + c.sub + '</small></div>';
    b.addEventListener('click', function () { state.look = c.look; syncChips(); renderGrid(); $('#catalog').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });
    cg.appendChild(b); watch(b);
    lazy(b, function () { $('.coll-swatch', b).style.backgroundImage = 'url(' + T.url(byId[c.id], 320) + ')'; });
  });

  /* ---------- catalog ---------- */
  var state = { use: '', look: '', size: '', finish: '', q: '' };
  var allSizes = [];
  D.tiles.forEach(function (t) { t.sizes.forEach(function (s) { if (allSizes.indexOf(s) < 0) allSizes.push(s); }); });
  allSizes.sort(function (a, b) { var A = a.split('x'), B = b.split('x'); return A[0] * A[1] - B[0] * B[1]; });
  var opts = {
    use: [['', 'الكل']].concat(Object.keys(D.uses).map(function (k) { return [k, D.uses[k]]; })),
    look: [['', 'الكل']].concat(Object.keys(D.looks).map(function (k) { return [k, D.looks[k]]; })),
    size: [['', 'الكل']].concat(allSizes.map(function (s) { return [s, '<bdi>' + sizeTxt(s) + '</bdi>']; })),
    finish: [['', 'الكل']].concat(Object.keys(D.finishes).map(function (k) { return [k, D.finishes[k]]; }))
  };
  $$('.chips').forEach(function (box) {
    var key = box.dataset.key;
    opts[key].forEach(function (o) {
      var b = el('button', 'chip', o[1]); b.type = 'button'; b.dataset.v = o[0];
      b.addEventListener('click', function () { state[key] = o[0]; syncChips(); renderGrid(); });
      box.appendChild(b);
    });
  });
  function syncChips() {
    $$('.chips').forEach(function (box) { $$('.chip', box).forEach(function (b) { b.classList.toggle('on', b.dataset.v === state[box.dataset.key]); }); });
  }
  $('#q').addEventListener('input', function (e) { state.q = e.target.value.trim().toLowerCase(); renderGrid(); });
  $('#reset').addEventListener('click', function () { state = { use: '', look: '', size: '', finish: '', q: '' }; $('#q').value = ''; syncChips(); renderGrid(); });
  function match(t) {
    if (state.use && t.uses.indexOf(state.use) < 0) return false;
    if (state.look && t.look !== state.look) return false;
    if (state.size && t.sizes.indexOf(state.size) < 0) return false;
    if (state.finish && t.finishes.indexOf(state.finish) < 0) return false;
    if (state.q && (t.name + ' ' + t.ar + ' ' + D.looks[t.look]).toLowerCase().indexOf(state.q) < 0) return false;
    return true;
  }
  var grid = $('#grid');
  function renderGrid() {
    if (document.startViewTransition && !reduce && grid.children.length) { document.startViewTransition(renderGridNow); return; }
    renderGridNow();
  }
  function renderGridNow() {
    var list = D.tiles.filter(match);
    grid.innerHTML = '';
    list.forEach(function (t, i) {
      var b = el('button', 'card'); b.type = 'button';
      b.style.animationDelay = Math.min(i * 45, 450) + 'ms';
      b.style.viewTransitionName = 'tile-' + t.id;
      var gloss = t.finishes[0] === 'gloss' ? ' gloss' : '';
      b.innerHTML = '<div class="card-tex' + gloss + '" style="background-color:' + t.tex.base + '"><span class="tag">' + D.looks[t.look] + '</span></div>' +
        '<div class="card-body"><h3>' + t.name + '</h3><p class="ar">' + t.ar + '</p><div class="card-meta">' +
        t.uses.map(function (u) { return '<span>' + D.uses[u] + '</span>'; }).join('') +
        '<span>' + t.finishes.map(function (f) { return D.finishes[f]; }).join(' / ') + '</span>' +
        '<span dir="ltr">' + sizeTxt(t.sizes[0]) + (t.sizes.length > 1 ? ' +' + (t.sizes.length - 1) : '') + '</span></div></div>';
      b.addEventListener('click', function () {
        if (!document.startViewTransition || reduce) { openTile(t.id); return; }
        var tex = $('.card-tex', b); tex.style.viewTransitionName = 'tile-open'; b.style.viewTransitionName = 'none';
        var vt = document.startViewTransition(function () { tex.style.viewTransitionName = ''; $('#zoomImg').style.viewTransitionName = 'tile-open'; openTile(t.id); });
        vt.finished.finally(function () { $('#zoomImg').style.viewTransitionName = ''; b.style.viewTransitionName = 'tile-' + t.id; });
      });
      grid.appendChild(b);
      lazy(b, function () { $('.card-tex', b).style.backgroundImage = 'url(' + T.url(t, 320) + ')'; });
    });
    $('#count').textContent = list.length + ' موديل';
    $('#empty').hidden = list.length > 0;
  }
  syncChips(); renderGridNow();

  /* ---------- tile detail ---------- */
  var modal = $('#modal'), cur = null, mState = {}, lastFocus = null;
  function openTile(id) {
    cur = byId[id]; lastFocus = document.activeElement;
    mState = { size: cur.sizes[0], finish: cur.finishes[0], room: 'tile' };
    $('#mLine').textContent = cur.line + ' · ' + D.looks[cur.look];
    $('#mTitle').textContent = cur.name;
    $('#mAr').textContent = cur.ar;
    $('#mNote').textContent = cur.note;
    var big = T.url(cur, 768, 0.9);
    $('#zoomImg').style.backgroundImage = 'url(' + big + ')';
    $('#lens').style.backgroundImage = 'url(' + big + ')';
    var ms = $('#mSize'); ms.innerHTML = '';
    cur.sizes.forEach(function (s) { var b = el('button', s === mState.size ? 'on' : '', sizeTxt(s)); b.dataset.v = s; ms.appendChild(b); });
    var mf = $('#mFin'); mf.innerHTML = '';
    cur.finishes.forEach(function (f) { var b = el('button', f === mState.finish ? 'on' : '', D.finishes[f]); b.dataset.v = f; mf.appendChild(b); });
    $$('#mRoom button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === 'tile'); });
    $('#calcIn').value = '';
    updateModal();
    modal.hidden = false; document.body.style.overflow = 'hidden';
    setTimeout(function () { $('.x', modal).focus(); }, 50);
  }
  function closeModal() { modal.hidden = true; document.body.style.overflow = ''; if (lastFocus) lastFocus.focus(); }
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  function segPick(box, cb) {
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || !box.contains(b)) return;
      $$('button', box).forEach(function (x) { x.classList.toggle('on', x === b); });
      cb(b.dataset.v);
    });
  }
  segPick($('#mSize'), function (v) { mState.size = v; updateModal(); });
  segPick($('#mFin'), function (v) { mState.finish = v; updateModal(); });
  segPick($('#mRoom'), function (v) { mState.room = v; updateModal(); });
  function updateModal() {
    var wh = mState.size.split('x').map(Number), max = Math.max(wh[0], wh[1]);
    var r = $('#mRatio'); r.style.width = Math.round(wh[0] / max * 64) + 'px'; r.style.height = Math.round(wh[1] / max * 64) + 'px';
    $('#mRatioTxt').textContent = wh[0] + ' × ' + wh[1] + ' سم، سماكة ' + cur.thick + ' ملم';
    $('#zoomGloss').style.opacity = mState.finish === 'gloss' ? 1 : mState.finish === 'satin' ? .45 : 0;
    var sp = [
      ['الاستخدام', cur.uses.map(function (u) { return D.uses[u]; }).join(' و')],
      ['المظهر', D.looks[cur.look]],
      ['اللمعة', D.finishes[mState.finish]],
      ['السماكة', cur.thick + ' ملم'],
      ['مقاومة الاحتكاك', 'PEI ' + cur.pei],
      ['امتصاص الماء', 'أقل من 0.5٪'],
      ['المتر بالكارتونة', (D.box[mState.size] || 1.44) + ' م²']
    ];
    $('#mSpecs').innerHTML = sp.map(function (s) { return '<tr><td>' + s[0] + '</td><td>' + s[1] + '</td></tr>'; }).join('');
    var zoom = $('#zoom'), scene = $('#mScene');
    if (mState.room === 'tile') { zoom.hidden = false; scene.hidden = true; }
    else {
      zoom.hidden = true; scene.hidden = false;
      S.render(scene, { room: mState.room, tile: cur, size: mState.size, finish: mState.finish, layout: cur.look === 'wood' ? 'offset' : 'straight' });
    }
    calc();
  }
  function calc() {
    var a = parseFloat(($('#calcIn').value || '').replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(',', '.'));
    var out = $('#calcOut');
    if (!a || a <= 0) { out.textContent = 'اكتب المساحة وتطلعلك الكمية'; return; }
    var need = a * 1.1, per = D.box[mState.size] || 1.44, boxes = Math.ceil(need / per);
    var wh = mState.size.split('x').map(Number), pcs = Math.ceil(need / (wh[0] * wh[1] / 10000));
    out.innerHTML = 'تحتاج تقريباً <b>' + boxes + ' كارتونة</b> (' + pcs + ' قطعة)، ويا ١٠٪ احتياط للقص.';
  }
  $('#calcIn').addEventListener('input', calc);

  /* zoom lens */
  (function () {
    var z = $('#zoom'), lens = $('#lens'), Z = 3;
    function move(e) {
      var r = z.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      lens.style.left = x + 'px'; lens.style.top = y + 'px';
      lens.style.backgroundSize = (r.width * Z) + 'px ' + (r.height * Z) + 'px';
      lens.style.backgroundPosition = (-(x * Z - 95)) + 'px ' + (-(y * Z - 95)) + 'px';
    }
    z.addEventListener('pointerenter', function (e) { z.classList.add('active'); move(e); });
    z.addEventListener('pointerdown', function (e) { z.classList.add('active'); move(e); });
    z.addEventListener('pointermove', move);
    z.addEventListener('pointerleave', function () { z.classList.remove('active'); });
    z.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') z.classList.remove('active'); });
  })();

  /* ---------- enquiry ---------- */
  function enquiryText(t, size, extra) {
    var lines = ['هلا إيتاكا، أريد أستفسر عن سعر الموديل ' + t.name + ' (' + t.ar + ')', 'القياس: ' + sizeTxt(size)];
    if (extra) lines = lines.concat(extra);
    return lines.join('\n');
  }
  function send(text, to) {
    if (to === 'wa' && D.whatsapp) { window.open('https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(text), '_blank', 'noopener'); return; }
    var done = function () { toast('نسخنا الرسالة، الصقها بمحادثة إنستغرام اللي راح تنفتح'); window.open(D.links.dm, '_blank', 'noopener'); };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, done); else done();
  }
  $('#mAsk').addEventListener('click', function () { send(enquiryText(cur, mState.size), D.whatsapp ? 'wa' : 'ig'); });
  $('#mViz').addEventListener('click', function () {
    viz.tile = cur.id; viz.size = mState.size; viz.finish = mState.finish === 'matte' ? 'matte' : 'gloss';
    closeModal(); buildVizTiles(); syncViz(); renderViz();
    $('#visualizer').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
  });

  /* ---------- visualizer ---------- */
  var viz = { room: 'living', tile: 'calacatta-oro', size: '120x120', layout: 'straight', grout: '#e6e0d6', finish: 'gloss' };
  var vScene = $('#vizScene');
  function buildVizTiles() {
    var box = $('#vTile'); box.innerHTML = '';
    D.tiles.forEach(function (t) {
      var b = el('button', 'swatch' + (t.id === viz.tile ? ' on' : '')); b.dataset.v = t.id; b.title = t.name; b.setAttribute('aria-label', t.ar);
      b.style.backgroundColor = t.tex.base;
      later(function () { b.style.backgroundImage = 'url(' + T.url(t, 320) + ')'; });
      box.appendChild(b);
    });
  }
  function buildVizSizes() {
    var t = byId[viz.tile], box = $('#vSize'); box.innerHTML = '';
    if (t.sizes.indexOf(viz.size) < 0) viz.size = t.sizes[0];
    t.sizes.forEach(function (s) { var b = el('button', s === viz.size ? 'on' : '', sizeTxt(s)); b.dataset.v = s; box.appendChild(b); });
  }
  function syncViz() {
    buildVizSizes();
    [['#vRoom', viz.room], ['#vLay', viz.layout], ['#vGrout', viz.grout], ['#vFin', viz.finish]].forEach(function (p) {
      $$(p[0] + ' button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === p[1]); });
    });
    $$('#vTile .swatch').forEach(function (b) { b.classList.toggle('on', b.dataset.v === viz.tile); });
  }
  function renderViz() {
    var t = byId[viz.tile];
    var r = S.render(vScene, { room: viz.room, tile: t, size: viz.size, layout: viz.layout, grout: viz.grout, finish: viz.finish });
    var where = t.uses.indexOf('floor') < 0 ? 'على الجدار' : (viz.room === 'bath' ? 'على الأرضية والجدار' : (viz.room === 'kitchen' ? 'على الأرضية وخلف الكاونتر' : 'على الأرضية'));
    $('#vizCap').innerHTML = '<b>' + t.name + '</b>، قياس <span class="ltr">' + sizeTxt(r.size) + '</span> سم، ' + D.finishes[viz.finish] + '، ' + where + '.';
  }
  $('#vTile').addEventListener('click', function (e) {
    var b = e.target.closest('.swatch'); if (!b) return;
    viz.tile = b.dataset.v; if (byId[viz.tile].look === 'wood') viz.layout = 'offset';
    syncViz(); renderViz();
  });
  segPick($('#vRoom'), function (v) { viz.room = v; renderViz(); });
  segPick($('#vSize'), function (v) { viz.size = v; renderViz(); });
  segPick($('#vLay'), function (v) { viz.layout = v; renderViz(); });
  segPick($('#vGrout'), function (v) { viz.grout = v; renderViz(); });
  segPick($('#vFin'), function (v) { viz.finish = v; renderViz(); });
  buildVizTiles(); syncViz();
  lazy($('#visualizer'), renderViz);

  /* ---------- gloss vs matte ---------- */
  lazy($('#cmpBox'), function () {
    var t = byId.statuario;
    S.render($('#cmpA'), { room: 'living', tile: t, size: '120x120', finish: 'gloss', grout: '#e6e0d6' });
    S.render($('#cmpB'), { room: 'living', tile: t, size: '120x120', finish: 'matte', grout: '#e6e0d6' });
    var box = $('#cmpBox'), h = $('#cmpHandle'), B = $('#cmpB'), drag = false;
    function set(p) { p = Math.max(4, Math.min(96, p)); h.style.left = p + '%'; B.style.clipPath = 'inset(0 0 0 ' + p + '%)'; h.setAttribute('aria-valuenow', Math.round(p)); }
    function at(e) { var r = box.getBoundingClientRect(); set((e.clientX - r.left) / r.width * 100); }
    h.addEventListener('pointerdown', function (e) { drag = true; h.setPointerCapture(e.pointerId); });
    h.addEventListener('pointermove', function (e) { if (drag) at(e); });
    h.addEventListener('pointerup', function () { drag = false; });
    box.addEventListener('click', function (e) { if (e.target !== h && !h.contains(e.target)) at(e); });
    h.addEventListener('keydown', function (e) {
      var v = +h.getAttribute('aria-valuenow');
      if (e.key === 'ArrowLeft') set(v - 5); if (e.key === 'ArrowRight') set(v + 5);
    });
    set(50);
  });

  /* ---------- branches ---------- */
  var pin = '<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg>';
  var bg = $('#brGrid');
  D.branches.forEach(function (b, i) {
    var a = el('a', 'br reveal');
    a.href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(b.q);
    a.target = '_blank'; a.rel = 'noopener';
    a.style.transitionDelay = (i % 3 * 60) + 'ms';
    a.innerHTML = '<span class="br-pin">' + pin + '</span><span><b>' + b.area + '</b><small>' + (b.city === b.area ? 'مركز المحافظة' : b.city) + '</small></span><em>الخريطة</em>';
    bg.appendChild(a); watch(a);
  });

  /* ---------- faq ---------- */
  var fq = $('#faq');
  D.faq.forEach(function (f, i) {
    var d = el('div', 'qa' + (i === 0 ? ' open' : ''), '<button type="button" aria-expanded="' + (i === 0) + '">' + f.q + '<i></i></button><div class="qa-a"><div><p>' + f.a + '</p></div></div>');
    $('button', d).addEventListener('click', function () { var o = d.classList.toggle('open'); this.setAttribute('aria-expanded', o); });
    fq.appendChild(d);
  });

  /* ---------- form ---------- */
  var fb = $('#fBranch'), ft = $('#fTile');
  D.branches.forEach(function (b) { fb.appendChild(new Option(b.area, b.area)); });
  ft.appendChild(new Option('بعدني ما اخترت', ''));
  D.tiles.forEach(function (t) { ft.appendChild(new Option(t.name + ' (' + t.ar + ')', t.id)); });
  if (D.whatsapp) $('#waBtn').hidden = false;
  var to = 'ig';
  $$('#form [type=submit]').forEach(function (b) { b.addEventListener('click', function () { to = b.dataset.to; }); });
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, name = f.name.value.trim(), msg = $('#formMsg');
    if (!name) { msg.textContent = 'اكتب اسمك حتى نجهز الرسالة.'; f.name.focus(); return; }
    var t = byId[f.tile.value];
    var lines = ['هلا إيتاكا، آني ' + name + '.', 'أريد سعر أو استشارة.', 'الفرع الأقرب: ' + f.branch.value];
    if (t) lines.push('الموديل: ' + t.name + ' (' + t.ar + ')');
    if (f.area.value.trim()) lines.push('المساحة: ' + f.area.value.trim() + ' م²');
    if (f.note.value.trim()) lines.push('ملاحظة: ' + f.note.value.trim());
    msg.textContent = 'الرسالة جاهزة.';
    send(lines.join('\n'), to);
  });

  /* ---------- social ---------- */
  var L = D.links, soc = [['إنستغرام', L.instagram], ['فيسبوك', L.facebook], ['إيتاكا للحمامات', L.bathrooms], ['يوتيوب', L.youtube], ['تيك توك', L.tiktok], ['لينكدإن', L.linkedin]];
  var sb = $('#social');
  soc.forEach(function (s) { var a = el('a', '', s[0]); a.href = s[1]; a.target = '_blank'; a.rel = 'noopener'; sb.appendChild(a); });

  /* ---------- pointer effects (mouse only) ---------- */
  if (!reduce && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    grid.addEventListener('pointermove', function (e) {
      var c = e.target.closest('.card'); if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
    $$('.btn').forEach(function (b) {
      b.addEventListener('pointermove', function (e) {
        var r = b.getBoundingClientRect(), x = e.clientX - r.left - r.width / 2, y = e.clientY - r.top - r.height / 2;
        b.style.transform = 'translate(' + (x * 0.22) + 'px,' + (y * 0.3) + 'px)';
      });
      b.addEventListener('pointerleave', function () { b.style.transform = ''; });
    });
  }
  var steps = $('.steps');
  if ('IntersectionObserver' in window) {
    var so = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { steps.classList.add('lit'); so.disconnect(); } }, { threshold: .35 });
    so.observe(steps);
  } else steps.classList.add('lit');
})();
