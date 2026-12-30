/* =====================================================================
   حركة وتشغيل موقع إيوان (لا تحتاج تعدل هذا الملف، البيانات بـ config.js)
   ===================================================================== */
(function () {
  "use strict";
  var S = window.SITE, d = document, W = window;
  var $ = function (id) { return d.getElementById(id); };
  var qa = function (s, r) { return Array.prototype.slice.call((r || d).querySelectorAll(s)); };
  var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
  var clamp = function (v, a, b) { return v < a ? a : v > b ? b : v; };
  var get = function (p) { return p.split(".").reduce(function (o, k) { return o && o[k]; }, S); };
  var reduce = W.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = W.matchMedia("(pointer: fine)").matches;
  var waUrl = function (t) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(t); };
  var arch = function (x, y, w, h) {
    var s = y + h * 0.4;
    return "M" + x + " " + (y + h) + "V" + s + "C" + x + " " + (y + h * 0.2) + " " + (x + w * 0.26) + " " + (y + h * 0.08) + " " + (x + w / 2) + " " + y +
      "C" + (x + w * 0.74) + " " + (y + h * 0.08) + " " + (x + w) + " " + (y + h * 0.2) + " " + (x + w) + " " + s + "V" + (y + h);
  };
  var words = function (el, base) {
    var txt = el.textContent.trim().split(/\s+/);
    el.innerHTML = txt.map(function (w, i) { return '<span class="w" style="--i:' + (i + (base || 0)) + '">' + esc(w) + "</span>"; }).join(" ");
  };

  /* ---------- تعبئة المحتوى ---------- */
  qa("[data-t]").forEach(function (el) { var v = get(el.getAttribute("data-t")); if (v != null) el.textContent = v; });
  qa(".split").forEach(function (el) { words(el); });

  var ht = $("hero-title"), wi = 0;
  ht.innerHTML = S.hero.title.split("|").map(function (line) {
    return '<span class="ln">' + line.trim().split(/\s+/).map(function (w) { return '<span class="w" style="transition-delay:' + (0.12 + (wi++) * 0.09).toFixed(2) + 's">' + esc(w) + "</span>"; }).join(" ") + "</span>";
  }).join("");
  $("hero-img").src = S.hero.image;

  var counter = function (s) { return '<div><b data-n="' + s.n + '" data-pre="' + esc(s.pre) + '" data-suf="' + esc(s.suf) + '">' + esc(s.pre) + "0" + esc(s.suf) + "</b><span>" + esc(s.label) + "</span></div>"; };
  $("hero-stats").innerHTML = S.stats.map(counter).join("");

  // أقواس الواجهة
  var ha = "";
  for (var i = 0; i < 5; i++) {
    var m = i * 22;
    ha += '<path data-k="' + (0.04 + i * 0.035) + '" d="' + arch(40 - m, 31 - m * 0.9, 320 + m * 2, 489 + m * 0.9) + '" stroke-width="' + (i ? 1 : 1.6) + '" opacity="' + (0.8 - i * 0.15) + '"/>';
  }
  $("hero-arches").innerHTML = ha;

  var mq = S.marquee.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("");
  $("marquee").innerHTML = mq + mq + mq + mq;

  $("about-img").src = S.about.image;
  $("about-points").innerHTML = S.about.points.map(function (p) { return "<li>" + esc(p) + "</li>"; }).join("");

  $("stack").innerHTML = S.services.map(function (s, i) {
    var dark = s.scene === "dressing" || s.scene === "showroom";
    return '<article class="card ' + (dark ? "dark" : "light") + '" style="--i:' + i + '">' +
      '<div class="c-txt"><span class="c-en" lang="en">' + esc(s.en) + "</span><h3>" + esc(s.title) + '</h3><p class="lead">' + esc(s.text) + '</p><div class="tags">' +
      s.tags.map(function (t) { return "<span>" + esc(t) + "</span>"; }).join("") + "</div></div>" +
      '<div class="c-vis">' + W.ISO.scene(s.scene) + '</div><span class="shade"></span></article>';
  }).join("");

  // الممر
  var TN = 5, tsvg = $("tn-svg"), tp = "";
  for (i = 0; i < TN; i++) { var g = i * 30; tp += '<path d="' + arch(30 + g, 20 + g, 340 - g * 2, 490 - g) + '" stroke="' + (i ? "#d4682f" : "#ffb27a") + '" stroke-width="' + (i ? 3 : 4) + '" opacity="' + (1 - i * 0.12).toFixed(2) + '"/>'; }
  tp += '<use href="#mark" x="168" y="400" width="64" height="70" style="color:#fb4b00" class="tn-mark"/>';
  tsvg.innerHTML = tp;
  var tpaths = qa("path", tsvg), tlen = tpaths.map(function (p) { var L = 1400; try { L = p.getTotalLength() || L; } catch (er) {} p.style.strokeDasharray = L; p.style.strokeDashoffset = L; return L; });
  $("tn-txt").innerHTML = S.tunnel.map(function (t, i) {
    return '<div class="tn-it" data-i="' + i + '">' + (t.word ? '<div class="tn-w">' + esc(t.word) + "</div>" : '<div class="tn-n" dir="ltr" data-n="' + t.n + '" data-pre="' + esc(t.pre) + '">' + esc(t.pre) + t.n + "</div>") +
      '<div class="tn-l">' + esc(t.line) + "</div>" + (t.sub ? '<div class="tn-s">' + esc(t.sub) + "</div>" : "") + "</div>";
  }).join("");
  var tits = qa(".tn-it");
  $("tn-dots").innerHTML = S.tunnel.map(function () { return "<i></i>"; }).join("");
  var tdots = qa("i", $("tn-dots"));
  function tnCount(el) {
    var n = +el.getAttribute("data-n"), pre = el.getAttribute("data-pre"), t0 = performance.now();
    if (reduce) { el.textContent = pre + n; return; }
    (function f(now) { var t = clamp((now - t0) / 1200, 0, 1); el.textContent = pre + Math.round(n * (1 - Math.pow(1 - t, 3))); if (t < 1) requestAnimationFrame(f); })(t0);
  }

  // الأعمال
  var cat = S.categories[0];
  $("filters").innerHTML = S.categories.map(function (c, i) { return '<button type="button" class="' + (i ? "" : "on") + '" data-c="' + esc(c) + '" aria-pressed="' + (i ? "false" : "true") + '">' + esc(c) + "</button>"; }).join("");
  $("track").innerHTML = S.projects.map(function (p, i) {
    return '<button type="button" class="pj" data-i="' + i + '" data-c="' + esc(p.cat) + '" aria-label="عرض ' + esc(p.title) + '"><div class="pj-img"><img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy" decoding="async">' +
      '<span class="pj-zoom"><svg viewBox="0 0 24 24" class="ic" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg></span></div>' +
      '<div class="pj-cap"><div><h3>' + esc(p.title) + '</h3><span class="pj-cat">' + esc(p.cat) + "</span></div><span>" + esc(p.place) + "</span></div></button>";
  }).join("");
  if (!S.demo) $("demo-note").hidden = true;

  $("ba-before").src = S.sketch.before;
  $("ba-after").src = S.sketch.after;

  // الإضاءة
  var lt = S.light, ltKey = lt.tabs[0].key, ltBad = false, ltAuto = null, ltTouched = false;
  $("lt-tabs").innerHTML = lt.tabs.map(function (t, i) { return '<button type="button" role="tab" data-k="' + esc(t.key) + '" aria-selected="' + (i ? "false" : "true") + '">' + esc(t.name) + "</button>"; }).join("");
  function ltDraw() {
    var t = lt.tabs.filter(function (x) { return x.key === ltKey; })[0];
    $("lt-card").innerHTML = W.LIGHT.scene(ltKey) + '<span class="lt-brand"><svg><use href="#mark"/></svg>EWAN</span>';
    ltSet(ltBad, t);
  }
  function ltSet(bad, t) {
    t = t || lt.tabs.filter(function (x) { return x.key === ltKey; })[0];
    ltBad = bad;
    $("lt-card").classList.toggle("bad", bad);
    $("lt-good").classList.toggle("on", !bad); $("lt-good").setAttribute("aria-pressed", String(!bad));
    $("lt-bad").classList.toggle("on", bad); $("lt-bad").setAttribute("aria-pressed", String(bad));
    $("lt-cap").textContent = bad ? t.bad : t.good;
  }
  ltDraw();
  var stopAuto = function () { ltTouched = true; clearInterval(ltAuto); };
  $("lt-good").addEventListener("click", function () { stopAuto(); ltSet(false); });
  $("lt-bad").addEventListener("click", function () { stopAuto(); ltSet(true); });
  $("lt-tabs").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    stopAuto(); ltKey = b.getAttribute("data-k");
    qa("button", $("lt-tabs")).forEach(function (x) { x.setAttribute("aria-selected", String(x === b)); });
    ltDraw();
  });

  // الخطوات
  $("steps").insertAdjacentHTML("beforeend", S.steps.map(function (s) { return '<li class="step"><h3>' + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></li>"; }).join(""));
  var steps = qa(".step");

  // إنستغرام
  $("ig-link").href = S.instagram;
  var ig = S.posts.map(function (p) { return '<a href="' + esc(S.instagram) + '" target="_blank" rel="noopener" tabindex="-1"><img src="' + esc(p) + '" alt="" loading="lazy" decoding="async"></a>'; }).join("");
  $("ig-mq").innerHTML = ig + ig;

  // الأسئلة
  $("faq").innerHTML = S.faq.map(function (f, i) { return "<details" + (i ? "" : " open") + "><summary>" + esc(f.q) + "</summary><p>" + esc(f.a) + "</p></details>"; }).join("");

  // التواصل
  var tel = "tel:" + S.phone.replace(/\s/g, "");
  $("address").textContent = S.address;
  $("map-link").href = S.mapLink;
  var ic = {
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    wa: '<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.2 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2.2-1.6-2.6-2.6l.8-1-1-2z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6"/>',
    pin: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>'
  };
  var card = function (href, icon, label, val, ltr) { return '<a class="ct rv" href="' + esc(href) + '"' + (/^tel:/.test(href) ? "" : ' target="_blank" rel="noopener"') + '><svg viewBox="0 0 24 24" class="ic" aria-hidden="true">' + ic[icon] + "</svg><small>" + esc(label) + "</small><b" + (ltr ? ' dir="ltr"' : "") + ">" + esc(val) + "</b></a>"; };
  $("ct-cards").innerHTML = card(tel, "phone", "اتصل بينا", S.phone, 1) + card(waUrl(S.waText), "wa", "واتساب", S.phone, 1) +
    card(S.instagram, "ig", "إنستغرام", "@" + S.igHandle, 1) + card(S.mapLink, "pin", "العنوان", S.address);
  $("foot-c").innerHTML = '<a href="' + esc(tel) + '" dir="ltr">' + esc(S.phone) + '</a><a href="' + esc(S.instagram) + '" target="_blank" rel="noopener" dir="ltr">@' + esc(S.igHandle) + '</a><a href="' + esc(S.linktree) + '" target="_blank" rel="noopener" dir="ltr">linktr.ee/' + esc(S.igHandle) + "</a><span>" + esc(S.address) + "</span>";
  qa("[data-wa]").forEach(function (a) { a.href = waUrl(S.waText); });
  $("year").textContent = new Date().getFullYear();

  /* ---------- الحجز ---------- */
  $("f-service").innerHTML = S.bookingServices.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("");
  $("f-place").innerHTML = S.placeTypes.map(function (s) { return "<option>" + esc(s) + "</option>"; }).join("");
  var msg = "";
  $("book-form").addEventListener("submit", function (e) {
    e.preventDefault();
    var n = $("f-name"), p = $("f-phone"), ok = true;
    var digits = p.value.replace(/[^\d]/g, "");
    n.parentNode.classList.toggle("err", !n.value.trim()); if (!n.value.trim()) ok = false;
    var pv = digits.length >= 10 && digits.length <= 14; p.parentNode.classList.toggle("err", !pv); if (!pv) ok = false;
    if (!ok) { (n.value.trim() ? p : n).focus(); return; }
    var lines = ["هلا إيوان، أريد أحجز استشارة:", "الاسم: " + n.value.trim(), "الهاتف: " + p.value.trim(), "الخدمة: " + $("f-service").value, "نوع المكان: " + $("f-place").value];
    if ($("f-size").value) lines.push("المساحة: " + $("f-size").value + " م²");
    if ($("f-area").value.trim()) lines.push("المنطقة: " + $("f-area").value.trim());
    if ($("f-notes").value.trim()) lines.push("الفكرة: " + $("f-notes").value.trim());
    msg = lines.join("\n");
    $("book-msg").textContent = msg;
    $("book-send").href = waUrl(msg);
    $("book-form").hidden = true; $("book-done").hidden = false; $("book-done").focus();
  });
  $("book-again").addEventListener("click", function () { $("book-done").hidden = true; $("book-form").hidden = false; $("f-name").focus(); });
  $("book-copy").addEventListener("click", function () {
    var b = this;
    try { navigator.clipboard.writeText(msg).then(function () { b.textContent = "انتسخت"; setTimeout(function () { b.textContent = "نسخ الرسالة"; }, 1800); }, function () {}); } catch (er) {}
  });

  /* ---------- القائمة ---------- */
  var menu = $("menu"), burger = $("burger");
  burger.addEventListener("click", function () {
    var o = !menu.classList.contains("open");
    menu.classList.toggle("open", o); burger.setAttribute("aria-expanded", String(o)); d.body.classList.toggle("lock", o);
  });
  qa("a", menu).forEach(function (a) { a.addEventListener("click", function () { menu.classList.remove("open"); burger.setAttribute("aria-expanded", "false"); d.body.classList.remove("lock"); }); });

  /* ---------- الأعمال: فلتر، أسهم، عرض بالكبير ---------- */
  var work = $("work"), track = $("track"), tw = $("track-wrap"), hMode = false, hMax = 0;
  var hq = W.matchMedia("(min-width:1000px) and (pointer:fine)"), sq = W.matchMedia("(min-width:901px)"), stackMode = sq.matches;
  function visibleProjects() { return qa(".pj", track).filter(function (b) { return !b.classList.contains("hide"); }); }
  $("filters").addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    cat = b.getAttribute("data-c");
    qa("button", $("filters")).forEach(function (x) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); });
    qa(".pj", track).forEach(function (p) { p.classList.toggle("hide", cat !== S.categories[0] && p.getAttribute("data-c") !== cat); });
    tw.scrollTo({ left: 0 });
    measure(); tick();
  });
  var step = function (dir) { var c = visibleProjects()[0]; var w = c ? c.offsetWidth + 22 : 300; tw.scrollBy({ left: dir * w, behavior: "smooth" }); };
  $("w-next").addEventListener("click", function () { step(-1); });
  $("w-prev").addEventListener("click", function () { step(1); });
  tw.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });

  var lb = $("lb"), lbList = [], lbI = 0, lbFrom = null;
  function lbShow() { var p = S.projects[lbList[lbI]]; $("lb-img").src = p.image; $("lb-img").alt = p.title; $("lb-cap").textContent = p.title + " · " + p.place; }
  track.addEventListener("click", function (e) {
    var b = e.target.closest(".pj"); if (!b) return;
    lbFrom = b; lbList = visibleProjects().map(function (x) { return +x.getAttribute("data-i"); });
    lbI = lbList.indexOf(+b.getAttribute("data-i")); lbShow();
    lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); d.body.classList.add("lock"); $("lb-x").focus();
  });
  function lbClose() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); d.body.classList.remove("lock"); if (lbFrom) lbFrom.focus(); }
  $("lb-x").addEventListener("click", lbClose);
  lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
  $("lb-n").addEventListener("click", function () { lbI = (lbI + 1) % lbList.length; lbShow(); });
  $("lb-p").addEventListener("click", function () { lbI = (lbI - 1 + lbList.length) % lbList.length; lbShow(); });
  d.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") lbClose();
    if (e.key === "ArrowLeft") $("lb-n").click();
    if (e.key === "ArrowRight") $("lb-p").click();
  });

  /* ---------- الرسم والتنفيذ ---------- */
  var ba = $("ba"), range = $("ba-range");
  var setBa = function (v) { ba.style.setProperty("--p", v + "%"); };
  range.addEventListener("input", function () { baTouched = true; setBa(range.value); });
  var baTouched = false;
  function baDemo() {
    if (reduce || baTouched) return;
    var t0 = performance.now();
    (function f(now) {
      if (baTouched) return;
      var t = (now - t0) / 2600; if (t > 1) { setBa(50); range.value = 50; return; }
      var v = 50 + Math.sin(t * Math.PI * 2) * 28; setBa(v.toFixed(1)); range.value = v; requestAnimationFrame(f);
    })(t0);
  }

  /* ---------- الظهور عند الوصول ---------- */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target;
      if (t.classList.contains("card")) t.classList.add("on");
      else t.classList.add("in");
      if (t === ba) baDemo();
      if (t.id === "lt-card" && !ltTouched && !reduce) ltAuto = setInterval(function () { ltSet(!ltBad); }, 4200);
      if (t.querySelector && t.querySelector("[data-n]")) countUp(t);
      io.unobserve(t);
    });
  }, { threshold: 0.18, rootMargin: "0px 0px -6% 0px" });
  qa(".rv,.split,.card").forEach(function (el) { io.observe(el); });

  function countUp(root) {
    qa("[data-n]", root).forEach(function (b) {
      if (b.closest(".tn-it")) return;
      var n = +b.getAttribute("data-n"), pre = b.getAttribute("data-pre") || "", suf = b.getAttribute("data-suf") || "", t0 = performance.now(), dur = 1600;
      if (reduce) { b.textContent = pre + n + suf; return; }
      (function f(now) { var t = clamp((now - t0) / dur, 0, 1), e = 1 - Math.pow(1 - t, 3); b.textContent = pre + Math.round(n * e) + suf; if (t < 1) requestAnimationFrame(f); })(t0);
    });
  }

  /* ---------- السكرول: قراءة ثم كتابة بنفس الإطار ---------- */
  var vh = W.innerHeight, vw = W.innerWidth, lastY = W.scrollY, ticking = false;
  var top = $("top"), wa = qa(".wa-float")[0], heroVis = $("hero-vis"), heroImg = $("hero-img"), abImg = $("about-img");
  var harches = qa("path", $("hero-arches")), cards = qa(".card"), tunnel = $("tunnel"), tglow = $("tn-glow");
  var stFill = $("st-fill"), stepsEl = $("steps"), curTn = -1;

  function measure() {
    vh = W.innerHeight; vw = W.innerWidth;
    hMode = hq.matches && !reduce; stackMode = sq.matches;
    if (!stackMode) cards.forEach(function (c) { c.style.transform = ""; c.lastChild.style.opacity = 0; });
    work.classList.toggle("h", hMode);
    if (hMode) {
      track.style.transform = "";
      hMax = Math.max(0, track.scrollWidth - tw.clientWidth + 40);
      work.style.setProperty("--wh", (hMax + vh * 1.15) + "px");
    } else { track.style.transform = ""; work.style.removeProperty("--wh"); }
  }

  function tick() {
    ticking = false;
    var y = W.scrollY;
    // قراءات
    var hr = heroVis.getBoundingClientRect(), ar = abImg.parentNode.getBoundingClientRect();
    var cr = cards.map(function (c) { return c.getBoundingClientRect(); });
    var tr = tunnel.getBoundingClientRect(), wr = work.getBoundingClientRect(), sr = stepsEl.getBoundingClientRect();
    var sTops = steps.map(function (s) { return s.getBoundingClientRect().top; });

    // الهيدر
    top.classList.toggle("solid", y > 30);
    top.classList.toggle("hide", y > 700 && y > lastY + 2 && !menu.classList.contains("open"));
    if (y < lastY - 2) top.classList.remove("hide");
    lastY = y;
    wa.classList.toggle("show", y > vh * 0.7);

    if (!reduce) {
      // الواجهة
      if (hr.bottom > 0) {
        var hy = Math.min(y, vh);
        harches.forEach(function (p) { p.style.transform = "translateY(" + (-hy * +p.getAttribute("data-k")).toFixed(1) + "px)"; });
      }
      if (ar.bottom > 0 && ar.top < vh) abImg.style.transform = "translateY(" + ((ar.top + ar.height / 2 - vh / 2) * -0.08).toFixed(1) + "px)";
      // البطاقات المتراكبة
      var i;
      if (stackMode) for (i = 0; i < cards.length - 1; i++) {
        var stick = cr[i].top, nx = cr[i + 1].top, gap = vh - stick;
        var p = clamp((vh - nx) / (gap || 1), 0, 1);
        cards[i].style.transform = p > 0 ? "scale(" + (1 - p * 0.06).toFixed(4) + ")" : "";
        cards[i].lastChild.style.opacity = (p * 0.45).toFixed(3);
      }
      // الأرقام: الأقواس تنرسم، والكتابة تتبدل
      if (tr.top < vh && tr.bottom > 0) {
        var tt = clamp(-tr.top / ((tr.height - vh) || 1), 0, 1);
        for (i = 0; i < TN; i++) {
          var a = clamp((tt * 1.25 - i * 0.12) / 0.45, 0, 1);
          tpaths[i].style.strokeDashoffset = (tlen[i] * (1 - a)).toFixed(1);
        }
        tglow.style.opacity = (0.35 + tt * 0.65).toFixed(2);
        var k = tt < 0.34 ? 0 : tt < 0.68 ? 1 : 2;
        if (k !== curTn) {
          tits.forEach(function (el, x) { el.classList.toggle("on", x === k); });
          tdots.forEach(function (el, x) { el.classList.toggle("on", x === k); });
          var nEl = tits[k].querySelector(".tn-n"); if (nEl) tnCount(nEl);
          curTn = k;
        }
      }
      // الأعمال الأفقية
      if (hMode && wr.top < vh && wr.bottom > 0) {
        var wp = clamp(-wr.top / (wr.height - vh), 0, 1);
        track.style.transform = "translate3d(" + (wp * hMax).toFixed(1) + "px,0,0)";
      }
    }
    // الخطوات
    var line = vh * 0.62;
    stFill.style.transform = "scaleY(" + clamp((line - sr.top) / sr.height, 0, 1).toFixed(3) + ")";
    steps.forEach(function (s, j) { s.classList.toggle("on", sTops[j] < line); });
  }
  function onScroll() { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }
  W.addEventListener("scroll", onScroll, { passive: true });
  var rz; W.addEventListener("resize", function () { clearTimeout(rz); rz = setTimeout(function () { measure(); tick(); }, 120); });
  if (hq.addEventListener) hq.addEventListener("change", function () { measure(); tick(); });
  if (reduce) { tits.forEach(function (el, x) { el.classList.toggle("on", !x); }); tdots.forEach(function (el, x) { el.classList.toggle("on", !x); }); curTn = 0; tpaths.forEach(function (p) { p.style.strokeDashoffset = 0; }); }

  /* ---------- مؤشر مضيء وأزرار مغناطيسية ---------- */
  if (fine && !reduce) {
    var cur = $("cursor"), cx = 0, cy = 0, tx = 0, ty = 0, moving = false;
    d.addEventListener("pointermove", function (e) {
      tx = e.clientX; ty = e.clientY; d.body.classList.add("has-cursor");
      if (!moving) { moving = true; requestAnimationFrame(loop); }
    });
    var loop = function () {
      cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
      cur.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      if (Math.abs(tx - cx) + Math.abs(ty - cy) > 0.5) requestAnimationFrame(loop); else moving = false;
    };
    qa(".mag").forEach(function (b) {
      b.addEventListener("pointermove", function (e) { var r = b.getBoundingClientRect(); b.style.transform = "translate(" + ((e.clientX - r.left - r.width / 2) * 0.18).toFixed(1) + "px," + ((e.clientY - r.top - r.height / 2) * 0.25).toFixed(1) + "px)"; });
      b.addEventListener("pointerleave", function () { b.style.transform = ""; });
    });
  }

  /* ---------- شاشة البداية ---------- */
  var started = false, t0 = Date.now();
  function start() {
    if (started) return; started = true;
    $("loader").classList.add("out");
    setTimeout(function () { d.body.classList.add("go"); countUp($("hero-stats")); }, 350);
    setTimeout(function () { $("loader").style.display = "none"; }, 1500);
  }
  measure(); tick();
  var ready = function () { setTimeout(start, Math.max(0, (reduce ? 200 : 2000) - (Date.now() - t0))); };
  if (d.readyState === "complete") ready(); else W.addEventListener("load", ready);
  setTimeout(start, 3800);
  W.addEventListener("load", function () { measure(); tick(); });
})();
