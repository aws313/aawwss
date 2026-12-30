(function () {
  'use strict';
  var D = window.HD, A = window.HDArt, L = window.HD_LOGO;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia('(pointer: fine)').matches;
  function wa(text) { return 'https://wa.me/' + D.whatsapp + '?text=' + encodeURIComponent(text || D.waText); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };

  /* روابط واتساب */
  $$('[data-wa]').forEach(function (a) { a.href = wa(); a.target = '_blank'; a.rel = 'noopener'; });

  /* شاشة التحميل: الشعار ينرسم */
  var ll = $('#loaderLogo');
  ll.innerHTML = '<path class="lg-fill" fill="#E3B943" fill-rule="evenodd" d="' + L.d + '"/><path class="lg-line" pathLength="1" fill="none" stroke="#E3B943" stroke-width="1.6" d="' + L.d + '"/>';
  var started = false;
  function start() {
    if (started) return; started = true;
    document.body.classList.remove('is-loading');
    document.body.classList.add('is-ready');
    setTimeout(function () { var l = $('#loader'); if (l) l.remove(); }, 900);
    var hf = $('#heroFacade'); if (hf) hf.classList.add('go');
  }
  setTimeout(start, reduce ? 200 : 1900);
  window.addEventListener('load', function () { setTimeout(start, reduce ? 0 : 1500); });

  /* البطل */
  $('#heroFacade').innerHTML = A.heroFacade();
  if (reduce) $('#heroFacade').classList.add('go', 'rm');

  /* الشريط */
  var tk = D.ticker.map(function (t) { return '<span>' + esc(t) + '</span><i>✦</i>'; }).join('');
  $('#ticker').innerHTML = '<div>' + tk + '</div><div aria-hidden="true">' + tk + '</div>';

  /* الخدمات */
  $('#svcGrid').innerHTML = D.services.map(function (s, i) {
    return '<article class="svc reveal" style="--i:' + i + '"><div class="svc-top"><span class="svc-ic">' + A.icon(s.id) + '</span><span class="svc-n">' + pad(i + 1) + '</span></div>' +
      '<h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p><ul>' + s.items.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul></article>';
  }).join('');

  /* مراحل العمل */
  var procArt = $('#procArt');
  procArt.innerHTML = A.process();
  $('#procSteps').innerHTML = D.stages.map(function (s, i) {
    return '<li class="step" data-i="' + i + '"><span class="step-n">' + pad(i + 1) + '</span><div><p class="step-tag">' + esc(s.name) + '</p><h3>' + esc(s.title) + '</h3><p>' + esc(s.text) + '</p></div></li>';
  }).join('');
  var curStage = -1;
  function setStage(k) {
    if (k === curStage) return; curStage = k;
    var cls = 'proc-art';
    for (var j = 0; j <= k; j++) cls += ' on-' + j;
    cls += ' cur-' + k;
    procArt.setAttribute('class', cls);
    $('#procNum').textContent = pad(k + 1);
    $('#procName').textContent = D.stages[k].name;
    $('#procBar').style.transform = 'scaleX(' + ((k + 1) / D.stages.length) + ')';
    $$('.step').forEach(function (li, i) { li.classList.toggle('on', i === k); li.classList.toggle('done', i < k); });
  }
  setStage(0);
  var steps = $$('.step');
  function pickStage() {
    var mid = window.innerHeight * (window.innerWidth < 900 ? 0.72 : 0.5), best = 0;
    steps.forEach(function (li, i) { if (li.getBoundingClientRect().top < mid) best = i; });
    setStage(best);
  }
  steps.forEach(function (li, i) { li.addEventListener('click', function () { setStage(i); }); });

  /* الأرقام */
  $('#nums').innerHTML = D.nums.map(function (n) {
    var v = n.txt ? esc(n.txt) : '<span class="cnt" data-n="' + n.n + '" data-dec="' + n.dec + '">0</span>' + (n.suf ? '<small>' + esc(n.suf) + '</small>' : '');
    return '<div class="num reveal"><b>' + v + '</b><span>' + esc(n.label) + '</span></div>';
  }).join('');
  function countUp(el) {
    var to = +el.dataset.n, dec = +el.dataset.dec, t0 = null;
    if (reduce) { el.textContent = to.toFixed(dec); return; }
    function f(t) { if (!t0) t0 = t; var p = Math.min((t - t0) / 1400, 1), e = 1 - Math.pow(1 - p, 3); el.textContent = (to * e).toFixed(dec); if (p < 1) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }

  /* الأعمال */
  var CAT = { facade: 'واجهات', interior: 'تصميم داخلي', commercial: 'تجاري' };
  var grid = $('#workGrid');
  grid.innerHTML = D.projects.map(function (p, i) {
    var media = p.img ? '<img src="' + esc(p.img) + '" alt="' + esc(p.title) + '" loading="lazy">' : A.art(p.art);
    return '<button class="wcard reveal" data-cat="' + p.cat + '" data-i="' + i + '" style="--i:' + (i % 4) + ';view-transition-name:w' + i + '">' +
      '<span class="wmedia">' + media + '<span class="wbadge">' + esc(CAT[p.cat]) + '</span></span>' +
      '<span class="wtxt"><b>' + esc(p.title) + '</b><span>' + esc(p.type) + '</span></span><span class="warrow" aria-hidden="true">↖</span></button>';
  }).join('');
  function filter(f) {
    $$('.wcard').forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.cat === f); });
  }
  $$('#tabs .tab').forEach(function (t) {
    t.addEventListener('click', function () {
      $$('#tabs .tab').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-selected', 'false'); });
      t.classList.add('on'); t.setAttribute('aria-selected', 'true');
      var f = t.dataset.f;
      if (document.startViewTransition && !reduce) document.startViewTransition(function () { filter(f); });
      else filter(f);
    });
  });

  /* صندوق العرض */
  var lb = $('#lb'), lastFocus = null;
  function openLb(i) {
    var p = D.projects[i];
    $('#lbArt').innerHTML = p.img ? '<img src="' + esc(p.img) + '" alt="">' : A.art(p.art);
    $('#lbType').textContent = p.type === CAT[p.cat] ? p.type : CAT[p.cat] + ' · ' + p.type;
    $('#lbTitle').textContent = p.title;
    $('#lbDesc').textContent = p.desc;
    $('#lbMeta').innerHTML = p.meta.map(function (m) { return '<li>' + esc(m) + '</li>'; }).join('');
    $('#lbCta').href = wa('مرحباً، شفت مشروع "' + p.title + '" بموقعكم وأريد مشروع مثله');
    lastFocus = document.activeElement;
    lb.hidden = false; document.body.classList.add('no-scroll');
    requestAnimationFrame(function () { lb.classList.add('open'); $('.lb-x').focus(); });
  }
  function closeLb() {
    lb.classList.remove('open'); document.body.classList.remove('no-scroll');
    setTimeout(function () { lb.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus();
  }
  grid.addEventListener('click', function (e) { var c = e.target.closest('.wcard'); if (c) openLb(+c.dataset.i); });
  $$('[data-close]', lb).forEach(function (b) { b.addEventListener('click', closeLb); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ليش الهضبة */
  $('#whyList').innerHTML = D.why.map(function (w, i) {
    return '<li class="reveal" style="--i:' + (i % 2) + '"><span>' + pad(i + 1) + '</span><div><h3>' + esc(w.t) + '</h3><p>' + esc(w.d) + '</p></div></li>';
  }).join('');

  /* الاستمارة */
  var type = '';
  $('#typeChips').innerHTML = D.types.map(function (t) { return '<button type="button" class="chip" aria-pressed="false">' + esc(t) + '</button>'; }).join('');
  $$('#typeChips .chip').forEach(function (c) {
    c.addEventListener('click', function () {
      $$('#typeChips .chip').forEach(function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
      c.classList.add('on'); c.setAttribute('aria-pressed', 'true'); type = c.textContent;
    });
  });
  $('#form').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target, msg = $('#fMsg');
    var name = f.name.value.trim(), phone = f.phone.value.trim();
    $$('.fld', f).forEach(function (x) { x.classList.remove('bad'); });
    if (!name || phone.replace(/\D/g, '').length < 7) {
      if (!name) f.name.closest('.fld').classList.add('bad');
      if (phone.replace(/\D/g, '').length < 7) f.phone.closest('.fld').classList.add('bad');
      msg.textContent = 'اكتب اسمك ورقم هاتفك حتى نكدر نرد عليك.'; msg.className = 'f-msg err'; return;
    }
    var lines = ['مرحباً الهضبة، أريد استشارة لمشروع:', 'الاسم: ' + name, 'الهاتف: ' + phone];
    if (type) lines.push('نوع المشروع: ' + type);
    if (f.area.value.trim()) lines.push('المساحة: ' + f.area.value.trim() + ' م²');
    if (f.district.value.trim()) lines.push('المنطقة: ' + f.district.value.trim());
    if (f.notes.value.trim()) lines.push('التفاصيل: ' + f.notes.value.trim());
    window.open(wa(lines.join('\n')), '_blank', 'noopener');
    msg.textContent = 'تمام، فتحنالك واتساب والرسالة جاهزة، بس دوس إرسال.'; msg.className = 'f-msg ok';
  });

  /* التواصل */
  var mapUrl = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(D.mapQuery);
  $('#mapBtn').href = mapUrl;
  $('#mapArt').innerHTML = A.map();
  var ic = {
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    wa: '<path d="M3 21l1.6-4.6A8.5 8.5 0 1 1 8 19.6z"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    pin: '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1"/>'
  };
  function ci(k, label, val, href) {
    var inner = '<span class="c-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + ic[k] + '</svg></span><span class="c-t"><small>' + label + '</small><b>' + val + '</b></span>';
    return href ? '<a class="c-item" href="' + href + '"' + (href.indexOf('http') === 0 ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>' : '<div class="c-item">' + inner + '</div>';
  }
  $('#cList').innerHTML =
    ci('phone', 'اتصل بينا', '<span dir="ltr">' + esc(D.phoneShow) + '</span>', 'tel:' + D.phoneTel) +
    ci('wa', 'واتساب', 'راسلنا هسه', wa()) +
    ci('clock', 'أوقات الدوام', esc(D.hours)) +
    ci('pin', 'العنوان', esc(D.address), mapUrl) +
    ci('ig', 'إنستغرام', '<span dir="ltr">' + esc(D.instagramHandle) + '</span>', D.instagram);
  $('#ftrLinks').innerHTML = '<a href="tel:' + D.phoneTel + '" dir="ltr">' + esc(D.phoneShow) + '</a><a href="' + D.instagram + '" target="_blank" rel="noopener">إنستغرام</a><a href="' + wa() + '" target="_blank" rel="noopener">واتساب</a><a href="#services">خدماتنا</a><a href="#work">أعمالنا</a>';
  $('#yr').textContent = new Date().getFullYear();

  /* تقسيم العناوين لكلمات */
  $$('.split').forEach(function (h) {
    var n = 0;
    (function walk(node) {
      Array.prototype.slice.call(node.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          var frag = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach(function (w) {
            if (!w) return;
            if (/^\s+$/.test(w)) { frag.appendChild(document.createTextNode(w)); return; }
            var o = document.createElement('span'); o.className = 'w';
            var i = document.createElement('span'); i.className = 'wi'; i.style.setProperty('--d', (n++ * 0.07) + 's'); i.textContent = w;
            o.appendChild(i); frag.appendChild(o);
          });
          node.replaceChild(frag, c);
        } else if (c.nodeType === 1 && c.tagName !== 'BR') walk(c);
      });
    })(h);
  });

  /* الظهور عند النزول */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      $$('.cnt', e.target).forEach(countUp);
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal, .split').forEach(function (el) { io.observe(el); });

  /* الهيدر وشريط التقدم */
  var hdr = $('#hdr'), bar = $('#progressBar'), ticking = false;
  function onScroll() {
    ticking = false;
    var y = window.scrollY, h = document.documentElement.scrollHeight - window.innerHeight;
    hdr.classList.toggle('scrolled', y > 30);
    bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';
    pickStage();
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();

  /* القائمة */
  var burger = $('#burger'), nav = $('#nav');
  burger.addEventListener('click', function () {
    var o = !nav.classList.contains('open');
    nav.classList.toggle('open', o); burger.classList.toggle('x', o); burger.setAttribute('aria-expanded', o);
    document.body.classList.toggle('no-scroll', o);
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', function () { nav.classList.remove('open'); burger.classList.remove('x'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('no-scroll'); }); });

  /* لمسات للماوس فقط */
  if (fine && !reduce) {
    $$('.magnetic').forEach(function (b) {
      b.addEventListener('mousemove', function (e) { var r = b.getBoundingClientRect(); b.style.transform = 'translate(' + ((e.clientX - r.left - r.width / 2) * .18) + 'px,' + ((e.clientY - r.top - r.height / 2) * .25) + 'px)'; });
      b.addEventListener('mouseleave', function () { b.style.transform = ''; });
    });
    $$('.svc, .wcard').forEach(function (c) {
      c.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); c.style.setProperty('--mx', (e.clientX - r.left) + 'px'); c.style.setProperty('--my', (e.clientY - r.top) + 'px'); });
    });
    var art = $('#heroArt');
    $('#hero').addEventListener('mousemove', function (e) {
      var x = e.clientX / window.innerWidth - .5, y = e.clientY / window.innerHeight - .5;
      art.style.transform = 'perspective(1200px) rotateY(' + (x * 6) + 'deg) rotateX(' + (-y * 5) + 'deg)';
    });
    $('#hero').addEventListener('mouseleave', function () { art.style.transform = ''; });
  }
})();
