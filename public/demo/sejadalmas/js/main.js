(function () {
  'use strict';
  var S = window.SITE, C = window.Carpet;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var small = window.innerWidth < 760;
  var DPR = Math.min(window.devicePixelRatio || 1, small ? 1.25 : 1.6);
  function whenNear(el, fn, margin) {
    var ob = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { ob.disconnect(); fn(); } }, { rootMargin: margin || '400px 0px' });
    ob.observe(el);
  }
  function ar(n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function arN(n) { return ar(Math.round(n).toLocaleString('en-US')).replace(/,/g, '٬'); }
  function wa(text) { return 'https://wa.me/' + S.whatsapp + (text ? '?text=' + encodeURIComponent(text) : ''); }
  function byId(id) { for (var i = 0; i < S.carpets.length; i++) if (S.carpets[i].id === id) return S.carpets[i]; return S.carpets[0]; }

  /* كاش للسجاد المرسوم */
  var cache = {};
  function carpet(item, w) {
    var key = item.id + '@' + w;
    if (!cache[key]) cache[key] = C.render({ w: w, h: Math.round(w * 1.5), design: item.design, pal: item.pal, seed: item.seed, silk: item.silk });
    return cache[key];
  }
  function carpetCpu(item, w) {
    var key = 'cpu:' + item.id + '@' + w;
    if (!cache[key]) cache[key] = C.render({ w: w, h: Math.round(w * 1.5), design: item.design, pal: item.pal, seed: item.seed, silk: item.silk, cpu: true });
    return cache[key];
  }
  function copyTo(cv, src, w, h) { cv.width = w; cv.height = h; var c = cv.getContext('2d'); c.drawImage(src, 0, 0, w, h); return c; }

  /* روابط الواتساب */
  $$('[data-wa]').forEach(function (a) { a.href = wa('هلا، أريد أستفسر عن سجاد الماس كاشان'); a.target = '_blank'; a.rel = 'noopener'; });
  $('#mapBtn').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(S.mapQuery);

  /* شاشة التحميل */
  var loader = $('#loader');
  function inlineLogo(el, cb) {
    var done = false;
    function fallback() { if (done) return; done = true; el.innerHTML = '<img src="images/logo.svg" alt="">'; cb && cb(); }
    if (!window.fetch || location.protocol === 'file:') return fallback();
    fetch('images/logo.svg').then(function (r) { return r.text(); }).then(function (t) { if (done) return; done = true; el.innerHTML = t; cb && cb(); }).catch(fallback);
    setTimeout(fallback, 1200);
  }
  inlineLogo($('#loaderLogo'), function () { requestAnimationFrame(function () { loader.classList.add('draw'); }); });
  function hideLoader() {
    if (!loader || loader.classList.contains('out')) return;
    loader.classList.add('out'); document.body.classList.remove('is-loading');
    setTimeout(function () { loader.style.display = 'none'; startLoom(); }, reduce ? 50 : 900);
  }
  setTimeout(hideLoader, reduce ? 200 : 2100);

  /* الهيدر والخيط */
  var hdr = $('#hdr'), bar = $('#threadBar');
  function onScroll() {
    var y = window.scrollY, h = document.documentElement.scrollHeight - innerHeight;
    hdr.classList.toggle('scrolled', y > 40);
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
  }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () { var o = nav.classList.toggle('open'); burger.setAttribute('aria-expanded', o); document.body.classList.toggle('nav-open', o); });
  $$('#nav a').forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('nav-open'); }); });

  /* ظهور عند التمرير */
  var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { threshold: 0.18, rootMargin: '0px 0px -6% 0px' });
  function watch(el) { if (reduce) el.classList.add('in'); else io.observe(el); }
  $$('.sec-head, .rv').forEach(watch);

  /* النول: السجادة تنسج نفسها */
  var loom = $('#loom'), loomStarted = false;
  function startLoom() {
    if (loomStarted) return; loomStarted = true;
    var item = S.carpets[0];
    var w = Math.round(loom.clientWidth * DPR) || 480, h = Math.round(w * 1.5);
    var src = C.render({ w: w, h: h, design: item.design, pal: item.pal, seed: item.seed });
    loom.width = w; loom.height = h;
    var c = loom.getContext('2d');
    var total = 2250000 * 12, counter = $('#knotCount');
    if (reduce) { c.drawImage(src, 0, 0); counter.textContent = arN(total); loom.parentNode.classList.add('done'); return; }
    var dur = 4200, t0 = null, warp = document.createElement('canvas'); warp.width = w; warp.height = h;
    var wc = warp.getContext('2d'); wc.fillStyle = '#15100C'; wc.fillRect(0, 0, w, h);
    var step = Math.max(3, Math.round(4 * DPR));
    for (var x = 1; x < w; x += step) { wc.fillStyle = 'rgba(234,223,198,' + (0.22 + (x % 3) * 0.05) + ')'; wc.fillRect(x, 0, Math.max(1, DPR * 0.8), h); }
    function frame(t) {
      if (!t0) t0 = t;
      var k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 2.2);
      var y0 = Math.round(h * (1 - e));
      c.drawImage(warp, 0, 0);
      if (h - y0 > 0) c.drawImage(src, 0, y0, w, h - y0, 0, y0, w, h - y0);
      if (k < 1) {
        var row = Math.max(4, Math.round(6 * DPR)), sx = w * ((t / 380) % 1);
        c.drawImage(src, 0, Math.max(0, y0 - row), sx, row, 0, Math.max(0, y0 - row), sx, row);
        var g = c.createLinearGradient(0, y0 - 18 * DPR, 0, y0 + 2); g.addColorStop(0, 'rgba(201,164,106,0)'); g.addColorStop(1, 'rgba(201,164,106,.55)');
        c.fillStyle = g; c.fillRect(0, y0 - 18 * DPR, w, 18 * DPR + 2);
        c.fillStyle = '#E8C98A'; c.fillRect(0, y0 - 1, w, Math.max(2, 2 * DPR));
        c.fillStyle = '#C9A46A'; c.beginPath(); c.ellipse(sx, y0 - row / 2, 16 * DPR, 4 * DPR, 0, 0, Math.PI * 2); c.fill();
        counter.textContent = arN(total * e);
        requestAnimationFrame(frame);
      } else { counter.textContent = arN(total); loom.parentNode.classList.add('done'); }
    }
    requestAnimationFrame(frame);
  }

  /* فواصل الحاشية */
  var bandCache = {};
  $$('.band').forEach(function (b) {
    var p = b.getAttribute('data-pal');
    if (!bandCache[p]) { var cv = C.band(Math.round(720 * DPR), Math.round(56 * DPR), p); bandCache[p] = cv.toDataURL('image/png'); }
    b.style.setProperty('--bg', 'url(' + bandCache[p] + ')');
    watch(b);
  });

  /* المراحل */
  var stepsEl = $('#steps');
  S.steps.forEach(function (s, i) {
    var li = document.createElement('li'); li.className = 'step rv'; li.style.setProperty('--d', (i * 0.12) + 's');
    li.innerHTML = '<span class="step-n">' + ar(i + 1) + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p>';
    stepsEl.appendChild(li); watch(li);
  });
  watch(stepsEl);

  /* المجموعة */
  var grid = $('#grid'), filters = $('#filters');
  S.cats.forEach(function (c, i) {
    var b = document.createElement('button'); b.type = 'button'; b.textContent = c.label; b.setAttribute('role', 'tab'); b.dataset.cat = c.id;
    if (!i) b.classList.add('on');
    b.addEventListener('click', function () {
      $$('button', filters).forEach(function (x) { x.classList.toggle('on', x === b); });
      $$('.card', grid).forEach(function (card) {
        var show = c.id === 'all' || card.dataset.cat === c.id;
        card.classList.toggle('hide', !show);
      });
    });
    filters.appendChild(b);
  });
  S.carpets.forEach(function (it, i) {
    var a = document.createElement('button'); a.type = 'button'; a.className = 'card rv'; a.dataset.cat = it.cat; a.style.setProperty('--d', ((i % 4) * 0.08) + 's');
    a.innerHTML = '<div class="card-media"><div class="fringe top"></div><canvas></canvas><div class="fringe bot"></div><span class="roll"></span></div>' +
      '<div class="card-txt"><h3>' + it.name + '</h3><p class="en">' + it.en + '</p><div class="chips"><span>' + ar(it.reed) + ' شانه</span><span>' + it.sizes.map(function (s) { return ar(s); }).join(' · ') + '</span></div></div>';
    a.addEventListener('click', function () { openModal(it); });
    grid.appendChild(a); watch(a);
    (function (cv) {
      whenNear(a, function () {
        var w = Math.round((cv.clientWidth || 260) * DPR);
        if (it.img) { var im = new Image(); im.onload = function () { copyTo(cv, im, w, Math.round(w * 1.5)); }; im.src = it.img; }
        else setTimeout(function () { copyTo(cv, carpet(it, w), w, Math.round(w * 1.5)); }, 0);
      }, '300px 0px');
    })(a.querySelector('canvas'));
  });

  /* نافذة التفاصيل */
  var modal = $('#modal'), current = null;
  function openModal(it) {
    current = it;
    $('#mTitle').textContent = it.name; $('#mEn').textContent = it.en; $('#mStory').textContent = it.story;
    var g = null; S.grades.forEach(function (x) { if (x.reed === it.reed) g = x; });
    $('#mSpecs').innerHTML = '<div><dt>الشانه</dt><dd>' + ar(it.reed) + '</dd></div><div><dt>التراكم</dt><dd>' + (g ? arN(g.density) : '') + '</dd></div><div><dt>المقاسات</dt><dd>' + it.sizes.map(ar).join('، ') + '</dd></div><div><dt>الضمان</dt><dd>إلى ٢٠ سنة</dd></div>';
    $('#mWa').href = wa('هلا، أريد أستفسر عن سجادة "' + it.name + '" (' + it.reed + ' شانه) من موقع سجاد الماس');
    var cv = $('#mCv'), w = Math.round(Math.min(520, innerWidth * 0.8) * DPR);
    copyTo(cv, carpet(it, w), w, Math.round(w * 1.5));
    modal.hidden = false; requestAnimationFrame(function () { modal.classList.add('open'); });
    document.body.classList.add('lock');
  }
  function closeModal() { modal.classList.remove('open'); document.body.classList.remove('lock'); setTimeout(function () { modal.hidden = true; }, 300); }
  $$('[data-close]', modal).forEach(function (b) { b.addEventListener('click', closeModal); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !modal.hidden) closeModal(); });
  $('#mRoom').addEventListener('click', function () { closeModal(); setRug(current); $('#room').scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' }); });

  /* قرّب للعقدة + القلب */
  whenNear($('#closer'), function () {
    var it = byId('aaj-kashan'), front = $('#zoomSrc'), back = $('#backCv'), lens = $('#lens'), lc = $('#lensCv').getContext('2d');
    var stage = $('.flip .front');
    var w = Math.round((front.clientWidth || 420) * DPR), src = carpetCpu(it, w);
    copyTo(front, src, w, Math.round(w * 1.5));
    var km = C.knotMap(src, 220), backDone = false;
    // الظهر: عقد مقلوبة، ترسم أول ما تنقلب
    function drawBack() {
      if (backDone) return; backDone = true;
      var woven = C.wovenFast(km, Math.max(2, Math.round(w / km.w)));
      back.width = woven.width; back.height = woven.height;
      var bc = back.getContext('2d'); bc.translate(back.width, 0); bc.scale(-1, 1); bc.drawImage(woven, 0, 0);
    }
    function lensAt(fx, fy) {
      var r = stage.getBoundingClientRect();
      var px = Math.max(0, Math.min(1, fx)), py = Math.max(0, Math.min(1, fy));
      var hl = (lens.offsetWidth || 240) / 2;
      lens.style.transform = 'translate(' + (px * r.width - hl) + 'px,' + (py * r.height - hl) + 'px)';
      lc.clearRect(0, 0, 240, 240);
      lc.save(); lc.beginPath(); lc.arc(120, 120, 118, 0, Math.PI * 2); lc.clip();
      C.drawKnots(lc, km, px * km.w - 10, py * km.h - 10, 20, 20, 12, 0, 0);
      lc.restore();
    }
    lensAt(0.5, 0.42);
    function move(e) {
      var r = stage.getBoundingClientRect();
      lensAt((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      $('#lensHint').classList.add('gone');
    }
    stage.addEventListener('pointermove', move);
    stage.addEventListener('pointerdown', function (e) { move(e); });
    $('#flipBtn').addEventListener('click', function () {
      drawBack();
      var f = $('#flip').classList.toggle('flipped');
      this.textContent = f ? 'رجّعها للوجه' : 'اقلب السجادة';
    });
  });

  /* الشانه */
  whenNear($('#density'), function () {
    var cv = $('#densityCv'), c = cv.getContext('2d'), box = $('#grades'), info = $('#gradeInfo');
    var src = carpetCpu(S.carpets[0], small ? 520 : 700), kms = {};
    function show(g) {
      var size = 460, cols = Math.ceil(size / g.cell);
      var kw = Math.round(cols / 0.42);
      if (!kms[g.reed]) kms[g.reed] = C.knotMap(src, kw);
      var km = kms[g.reed];
      cv.classList.remove('show'); void cv.offsetWidth;
      c.clearRect(0, 0, size, size);
      C.drawKnots(c, km, km.w / 2 - cols / 2, km.h / 2 - cols / 2, cols, cols, g.cell, 0, 0);
      cv.classList.add('show');
      info.innerHTML = '<div class="gi"><b>' + ar(g.reed) + '</b><span>شانه</span></div><div class="gi"><b>' + arN(g.density) + '</b><span>تراكم</span></div><div class="gi"><b>' + arN(g.reed * g.density / 3) + '</b><span>عقدة بالمتر المربع تقريباً</span></div><div class="gi"><b>' + ar(g.colors) + '</b><span>لون لحد</span></div><p>' + g.note + '</p>';
    }
    S.grades.forEach(function (g, i) {
      var b = document.createElement('button'); b.type = 'button'; b.textContent = ar(g.reed); b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { $$('button', box).forEach(function (x) { x.classList.toggle('on', x === b); }); show(g); });
      box.appendChild(b);
      if (i === S.grades.length - 1) { b.classList.add('on'); show(g); }
    });
  });

  /* بغرفتك */
  var rug = $('#roomRug'), roomCv = $('#roomCv');
  function setRug(it) {
    var w = Math.round((small ? 300 : 420) * DPR), src = carpet(it, w);
    roomCv.width = Math.round(w * 1.5); roomCv.height = w;
    var c = roomCv.getContext('2d'); c.save(); c.translate(roomCv.width, 0); c.rotate(Math.PI / 2); c.drawImage(src, 0, 0); c.restore();
    $$('#roomPicks button').forEach(function (b) { b.classList.toggle('on', b.dataset.id === it.id); });
    if (!reduce) { rug.classList.remove('unroll'); void rug.offsetWidth; rug.classList.add('unroll'); }
  }
  S.carpets.forEach(function (it) {
    var b = document.createElement('button'); b.type = 'button'; b.dataset.id = it.id; b.setAttribute('aria-label', it.name);
    var cv = document.createElement('canvas'); b.appendChild(cv);
    var s = document.createElement('span'); s.textContent = it.name; b.appendChild(s);
    b.addEventListener('click', function () { setRug(it); });
    $('#roomPicks').appendChild(b);
    whenNear($('#room'), function () { setTimeout(function () { copyTo(cv, carpet(it, Math.round(64 * DPR)), Math.round(64 * DPR), Math.round(96 * DPR)); }, 60); }, '200px 0px');
  });
  $$('#roomSizes button').forEach(function (b) {
    b.addEventListener('click', function () { $$('#roomSizes button').forEach(function (x) { x.classList.toggle('on', x === b); }); rug.style.setProperty('--s', b.dataset.s); });
  });
  var roomSeen = false;
  new IntersectionObserver(function (es) { if (es[0].isIntersecting && !roomSeen) { roomSeen = true; setRug(S.carpets[0]); } }, { rootMargin: '200px' }).observe($('#room'));

  /* اللوحات */
  var frames = $('#frames');
  S.tableaux.forEach(function (t, i) {
    var f = document.createElement('figure'); f.className = 'frame rv f' + i; f.style.setProperty('--d', (i * 0.12) + 's');
    f.innerHTML = '<div class="frame-mould"><div class="frame-mat"><canvas></canvas></div></div><figcaption><b>' + t.name + '</b><span>' + ar(t.size) + '</span></figcaption>';
    frames.appendChild(f); watch(f);
    var drawn = false;
    new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting || drawn) return; drawn = true;
      var cv = f.querySelector('canvas'), W = i === 2 ? 360 : 300, H = i === 2 ? 540 : 450;
      if (t.img) { var im = new Image(); im.onload = function () { copyTo(cv, im, W, H); }; im.src = t.img; return; }
      var out = window.Art.tableau(t.id, W, H, i === 2 ? 120 : 110);
      copyTo(cv, out, out.width, out.height);
    }, { rootMargin: '300px' }).observe(f);
    if (finePointer && !reduce) {
      f.addEventListener('pointermove', function (e) { var r = f.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5; f.style.transform = 'perspective(900px) rotateY(' + (x * 7) + 'deg) rotateX(' + (-y * 7) + 'deg)'; });
      f.addEventListener('pointerleave', function () { f.style.transform = ''; });
    }
  });

  /* ختم الضمان */
  (function () {
    var d = '', n = 24, cx = 200, cy = 200, i;
    for (i = 0; i < n; i++) {
      var a = i / n * Math.PI * 2, b = (i + 1) / n * Math.PI * 2, m = (a + b) / 2;
      var x1 = cx + Math.cos(a) * 130, y1 = cy + Math.sin(a) * 130, x2 = cx + Math.cos(b) * 130, y2 = cy + Math.sin(b) * 130;
      var qx = cx + Math.cos(m) * 162, qy = cy + Math.sin(m) * 162;
      d += (i ? 'L' : 'M') + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'Q' + qx.toFixed(1) + ' ' + qy.toFixed(1) + ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
    }
    $('#sealPetals').setAttribute('d', d + 'Z');
    watch($('#seal'));
  })();

  /* العناية */
  var icons = [
    '<path d="M6 40h36M12 40l4-26h16l4 26M18 14V6h12v8"/>',
    '<path d="M24 6c-8 10-12 16-12 22a12 12 0 0 0 24 0c0-6-4-12-12-22z"/>',
    '<path d="M24 8a16 16 0 1 1-15 10M9 8v10h10"/>',
    '<path d="M8 30c4-8 10-8 16 0s12 8 16 0M8 20c4-8 10-8 16 0s12 8 16 0"/>'
  ];
  S.care.forEach(function (k, i) {
    var d = document.createElement('div'); d.className = 'care-card rv'; d.style.setProperty('--d', (i * 0.1) + 's');
    d.innerHTML = '<svg viewBox="0 0 48 48" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + icons[i] + '</svg><h3>' + k.t + '</h3><p>' + k.d + '</p>';
    $('#careGrid').appendChild(d); watch(d);
  });

  /* نموذج الطلب */
  var sel = $('#askDesign');
  S.carpets.forEach(function (it) { var o = document.createElement('option'); o.textContent = it.name; sel.appendChild(o); });
  var other = document.createElement('option'); other.textContent = 'نقشة ثانية شفتها بالإنستغرام'; sel.appendChild(other);
  $('#ask').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var msg = 'هلا سجاد الماس، آني ' + f.n.value.trim() + '\nأريد أستفسر عن سجادة:\nالنقشة: ' + f.d.value + '\nالمقاس: ' + f.s.value + '\nالشانه: ' + f.g.value + (f.m.value.trim() ? '\nملاحظة: ' + f.m.value.trim() : '');
    window.open(wa(msg), '_blank', 'noopener');
  });
})();
