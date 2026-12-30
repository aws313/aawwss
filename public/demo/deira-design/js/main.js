/* منطق الموقع. لا تحتاج تعدل هذا الملف: كل التعديلات من js/config.js */
{
  const S = window.SITE;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const C = S.colors || {};
  const root = document.documentElement;
  for (const k in C) root.style.setProperty("--" + k, C[k]);
  const A = C.accent || "#d8714a";
  if (C.brand) root.style.setProperty("--brand", C.brand);

  const I = {
    interior: '<path d="M4 15v-3a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3M2 15h20v4H2zM5 19v2M19 19v2M8 9V6h8v3"/>',
    kitchen: '<path d="M3 10h18v11H3zM3 14h18M12 10v11M7 4h10l1 6H6zM12 1v3"/>',
    decor: '<path d="M12 2v4M8 6h8l2 7H6zM12 13v6M8 21h8M4 21h1M19 21h1"/>',
    build: '<path d="M3 21h18M5 21V10l7-6 7 6v11M9 21v-6h6v6"/>',
    chat: '<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10h8M8 13h5"/>',
    cube: '<path d="M12 2l9 5v10l-9 5-9-5V7z"/><path d="M12 12l9-5M12 12v10M12 12L3 7"/>',
    key: '<circle cx="8" cy="15" r="5"/><path d="M11.5 11.5L21 2M17 6l3 3M15 8l2 2"/>',
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    wa: '<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.2 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2.2-1.6-2.6-2.6l.8-1-1-2z"/>',
    pin: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    mail: '<path d="M3 5h18v14H3z"/><path d="M3 6l9 7 9-7"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    arrow: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11a4 4 0 1 1-4-4M14 3c.5 3 2.5 5 5 5"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="M10 9l5 3-5 3z"/>'
  };
  const ic = (n, c = "") => `<svg class="ic ${c}" viewBox="0 0 24 24" aria-hidden="true">${I[n] || ""}</svg>`;
  const tel = (S.phone || "").replace(/[^\d+]/g, "");
  const wa = (t = "") => `https://wa.me/${S.whatsapp}${t ? "?text=" + encodeURIComponent(t) : ""}`;
  const ph = (img, scene, v, alt, cls = "") => `<div class="ph ${cls}" data-scene="${esc(scene)}" data-v="${v | 0}">${img ? `<img src="${esc(img)}" alt="${esc(alt)}" loading="lazy" decoding="async">` : ""}</div>`;
  const demoTag = t => S.demo ? `<p class="demo">${t}</p>` : "";

  function paint(scope = document) {
    $$(".ph[data-scene]", scope).forEach(el => {
      const drawn = () => { if (!el.style.backgroundImage) el.style.backgroundImage = `url("${window.sceneURL(el.dataset.scene, +el.dataset.v, A)}")`; };
      const im = $("img", el);
      if (!im) { drawn(); return; }
      const bad = () => { im.remove(); drawn(); };
      const ok = () => el.classList.add("has-img");
      if (im.complete) { im.naturalWidth ? ok() : bad(); }
      else { im.addEventListener("error", bad, { once: true }); im.addEventListener("load", ok, { once: true }); }
    });
  }

  /* ---------- النصوص العامة ---------- */
  document.title = `${S.name} | ${S.tagline}`;
  const letter = S.logoLetter || (S.name || "س").trim().charAt(0);
  const logo = S.logo ? `<img class="logo-img" src="${esc(S.logo)}" alt="${esc(S.name)}">` : `<span class="logo-mark">${esc(letter)}</span>`;
  const logoL = S.logoLight ? `<img class="logo-img" src="${esc(S.logoLight)}" alt="${esc(S.name)}">` : logo;
  $$("[data-logo]").forEach(el => el.innerHTML = `${el.closest(".foot") ? logoL : logo}<span class="logo-txt"><b>${esc(S.name)}</b><small>${esc(S.nameEn)}</small></span>`);
  $$("[data-t]").forEach(el => { const v = el.dataset.t.split(".").reduce((o, k) => o?.[k], S); if (v != null) el.textContent = v; });
  $$("[data-tel]").forEach(el => el.href = "tel:" + tel);
  $$("[data-wa]").forEach(el => el.href = wa(el.dataset.wa || "مرحباً، أريد استشارة بخصوص تصميم"));
  $$("[data-phone]").forEach(el => el.textContent = S.phone);
  $("#loader-name").textContent = S.name;
  if (S.logoLight) { const lm = $("#loader-mark"); lm.classList.add("ld-img"); lm.innerHTML = `<img src="${esc(S.logoLight)}" alt="">`; } else $("#loader-mark").textContent = letter;

  /* ---------- الواجهة ---------- */
  const h = S.hero;
  $("#hero-title").innerHTML = h.title.split(" ").map((w, i) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>`).join(" ");
  $("#hero-media").innerHTML = ph(h.image, h.scene, 0, S.name, "hero-ph");
  $("#stats").innerHTML = S.stats.map(s => `<div class="stat"><b data-n="${+s.n}" data-pre="${esc(s.pre)}" data-suf="${esc(s.suf)}">${esc(s.pre)}0${esc(s.suf)}</b><span>${esc(s.label)}</span></div>`).join("");
  if (S.demo) $("#stats").insertAdjacentHTML("afterend", demoTag("أرقام تجريبية، غيّرها من ملف الإعدادات"));

  /* ---------- شريط الخدمات المتحرك ---------- */
  const mq = S.services.map(s => `<span>${esc(s.title)}</span><i></i>`).join("");
  $("#marquee").innerHTML = `<div class="mq-track">${mq.repeat(4)}</div>`;

  /* ---------- الخدمات ---------- */
  const sc = ["living", "kitchen", "decor", "bedroom"];
  $("#services-list").innerHTML = S.services.map((s, i) => `<article class="svc rv" style="--d:${i * 80}ms">${(s.images || []).length ? `<div class="svc-pics">${s.images.slice(0, 2).map((im, k) => ph(im, sc[(i + k) % 4], i + k, s.title)).join("")}</div>` : ""}${ic(s.icon, "svc-ic")}<h3>${esc(s.title)}</h3><p>${esc(s.text)}</p><a class="svc-a" href="#book" data-svc="${esc(s.title)}">احجز استشارة ${ic("arrow")}</a></article>`).join("");

  /* ---------- القصة مع السكرول ---------- */
  $("#story-steps").innerHTML = S.story.map((s, i) => `<div class="st-cap" data-i="${i}"><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div>`).join("");
  $("#story-dots").innerHTML = S.story.map(() => "<i></i>").join("");
  const tilt = [-.6, .5, -.35, .45];
  $("#story-frames").innerHTML = S.story.map((s, i) => `<div class="st-f" style="--r:${tilt[i % 4]}deg"><div class="sheet">${ph(s.image, s.scene || "living", i, s.title)}<span class="sheet-lbl">${esc(s.title)}</span><i class="curl"></i></div><i class="roll"></i></div>`).join("");

  /* ---------- من نحن ---------- */
  const ab = S.about;
  $("#about-media").innerHTML = ph(ab.image, ab.scene, 2, S.name, "ab-1") + ph(ab.image2, ab.scene2, 1, S.name, "ab-2");
  $("#about-points").innerHTML = ab.points.map(p => `<li>${ic("check")}<span>${esc(p)}</span></li>`).join("");

  /* ---------- أعمالنا ---------- */
  $("#filters").innerHTML = S.categories.map((c, i) => `<button type="button" class="chip${i ? "" : " on"}" data-cat="${i ? esc(c) : ""}">${esc(c)}</button>`).join("");
  $("#grid").innerHTML = S.projects.map((p, i) => `<button type="button" class="pj rv" data-i="${i}" data-cat="${esc(p.cat)}" style="--d:${(i % 3) * 90}ms">${ph(p.image, p.scene, p.v, p.title)}<span class="pj-info"><small>${esc(p.cat)} · ${esc(p.place)}</small><b>${esc(p.title)}</b></span></button>`).join("");

  /* ---------- قبل وبعد ---------- */
  const ba = S.beforeAfter;
  $("#ba").innerHTML = `${ph(ba.after, "living", 4, "بعد", "ba-after")}<div class="ba-before">${ph(ba.before, "raw", 0, "قبل")}</div><span class="ba-tag t-b">قبل</span><span class="ba-tag t-a">بعد</span><span class="ba-line"><i></i></span><input type="range" min="0" max="100" value="50" aria-label="اسحب للمقارنة بين قبل وبعد">`;

  /* ---------- الخطوات والآراء والأسئلة ---------- */
  $("#steps").innerHTML = S.steps.map((s, i) => `<li class="step rv" style="--d:${i * 110}ms"><span class="step-ic">${ic(s.icon)}</span><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></li>`).join("");
  $("#reviews").innerHTML = S.testimonials.map(t => `<figure class="rev"><svg class="q" viewBox="0 0 40 30" aria-hidden="true"><path d="M0 30V18C0 8 6 2 16 0l2 4c-6 2-9 6-9 10h7v16zm22 0V18c0-10 6-16 16-18l2 4c-6 2-9 6-9 10h7v16z"/></svg><blockquote>${esc(t.text)}</blockquote><figcaption><b>${esc(t.name)}</b><span>${esc(t.place)}</span></figcaption></figure>`).join("");
  if (S.demo) $("#reviews").insertAdjacentHTML("beforebegin", demoTag("آراء تجريبية للعرض فقط، استبدلها بآراء زبائن حقيقيين"));
  $("#faq-list").innerHTML = S.faq.map((f, i) => `<details${i ? "" : " open"}><summary>${esc(f.q)}<span class="pm"></span></summary><p>${esc(f.a)}</p></details>`).join("");

  /* ---------- الحجز ---------- */
  $("#f-service").innerHTML = '<option value="">اختر الخدمة</option>' + S.bookingServices.map(s => `<option>${esc(s)}</option>`).join("");
  $("#f-place").innerHTML = '<option value="">نوع المكان</option>' + S.placeTypes.map(s => `<option>${esc(s)}</option>`).join("");

  /* ---------- التواصل ---------- */
  const soc = Object.entries(S.social || {}).filter(([, u]) => u);
  const socHTML = soc.map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${k}">${ic(k)}</a>`).join("");
  $$("[data-social]").forEach(el => el.innerHTML = socHTML);
  const waNum = String(S.whatsapp || "").replace(/[^0-9]/g, "");
  const waShow = /^964[0-9]{10}$/.test(waNum) ? `+964 ${waNum.slice(3, 6)} ${waNum.slice(6, 9)} ${waNum.slice(9)}` : (waNum ? "+" + waNum : S.phone);
  $("#contact-cards").innerHTML = [
    ["phone", "اتصل بنا", `<a class="num" href="tel:${esc(tel)}" dir="ltr">${esc(S.phone)}</a>`],
    ["wa", "واتساب", `<a class="num" href="${esc(wa())}" target="_blank" rel="noopener" dir="ltr">${esc(waShow)}</a>`],
    S.email ? ["mail", "البريد", `<a class="mail" href="mailto:${esc(S.email)}" dir="ltr">${esc(S.email)}</a>`]
      : ["instagram", "إنستغرام", `<a class="mail" href="${esc(S.social?.instagram || "#")}" target="_blank" rel="noopener" dir="ltr">@${esc((S.social?.instagram || "").replace(/\/+$/, "").split("/").pop())}</a>`],
    ["clock", "أوقات الدوام", esc(S.hours)]
  ].map(([i, t, v]) => `<div class="cc">${ic(i)}<div><small>${t}</small><span>${v}</span></div></div>`).join("");
  $("#address").textContent = S.address;
  if (S.mapLink) $("#map-link").href = S.mapLink; else $("#map-link").hidden = true;
  $("#year").textContent = new Date().getFullYear();

  paint();

  /* =================== الحركة =================== */

  /* شاشة البداية */
  const loader = $("#loader");
  let started = false;
  const start = () => {
    if (started) return; started = true;
    document.body.classList.add("ready");
    setTimeout(() => loader.remove(), 1200);
    countUp();
  };
  if (reduce) { loader.remove(); document.body.classList.add("ready", "nomo"); }
  else { setTimeout(start, 1700); }

  /* عدّاد الأرقام */
  function countUp() {
    $$("#stats b").forEach(b => {
      const n = +b.dataset.n, t0 = performance.now(), d = 1600;
      const f = t => { const k = Math.min(1, (t - t0) / d), e = 1 - (1 - k) ** 3; b.textContent = b.dataset.pre + Math.round(n * e) + b.dataset.suf; if (k < 1) requestAnimationFrame(f); };
      requestAnimationFrame(f);
    });
  }
  if (reduce) $$("#stats b").forEach(b => b.textContent = b.dataset.pre + b.dataset.n + b.dataset.suf);

  /* ظهور العناصر مع السكرول */
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: .12 });
  $$(".rv").forEach(el => io.observe(el));

  /* الهيدر والقائمة */
  const top = $("#top"), menu = $("#menu"), burger = $("#burger");
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); top.classList.toggle("menu-open", o); });
  $$("#menu a").forEach(a => a.addEventListener("click", () => { menu.classList.remove("open"); top.classList.remove("menu-open"); burger.setAttribute("aria-expanded", false); }));

  /* مشهد القصة: كل مرحلة ورقة ملفوفة تنفتح من الأسفل للأعلى فوق اللي قبلها */
  const story = $("#story"), frames = $$(".st-f"), caps = $$(".st-cap"), dots = $$("#story-dots i"), bar = $("#story-bar");
  const cl = x => Math.max(0, Math.min(1, x));
  const smooth = t => t * t * (3 - 2 * t);
  const sheets = frames.map(el => ({ sh: $(".sheet", el), roll: $(".roll", el), curl: $(".curl", el) }));
  let sCur = 0, sTarget = 0, sRaf = 0, lastI = -1, H = 0;
  const measure = () => { H = frames[0] ? frames[0].offsetHeight : 0; };
  measure();
  addEventListener("resize", () => { measure(); renderStory(sCur); }, { passive: true });
  function renderStory(p) {
    if (!H) measure();
    const n = frames.length, raw = p * (n - 1), k = Math.min(n - 2, Math.floor(raw));
    const f = k + smooth(cl((raw - k - .15) / .7));
    for (let i = 1; i < n; i++) {
      const t = cl(f - (i - 1)), o = sheets[i], y = (1 - t) * H;
      frames[i].style.visibility = t > 0 ? "visible" : "hidden";
      o.sh.style.clipPath = `inset(${((1 - t) * 100).toFixed(3)}% 0 0 0)`;
      const moving = t > 0 && t < 1;
      o.roll.style.opacity = moving ? 1 : 0;
      o.roll.style.transform = `translateY(${(y - 16).toFixed(1)}px) scaleY(${(.35 + .65 * (1 - t)).toFixed(3)})`;
      o.curl.style.opacity = moving ? 1 : 0;
      o.curl.style.transform = `translateY(${y.toFixed(1)}px)`;
    }
    const i = Math.min(n - 1, Math.round(f));
    if (i !== lastI) {
      lastI = i;
      caps.forEach((c, j) => c.classList.toggle("on", j === i));
      dots.forEach((d, j) => d.classList.toggle("on", j <= i));
    }
    bar.style.transform = `scaleX(${p})`;
  }
  function storyLoop() {
    sCur += (sTarget - sCur) * .12;
    if (Math.abs(sTarget - sCur) < .0004) sCur = sTarget;
    renderStory(sCur);
    sRaf = sCur !== sTarget ? requestAnimationFrame(storyLoop) : 0;
  }

  /* السكرول: بارالاكس + القصة + الشريط */
  const heroPh = $("#hero-media"), track = $(".mq-track");
  let last = scrollY, vel = 0, mqx = 0, ticking = false;
  function frame() {
    ticking = false;
    const y = scrollY, vh = innerHeight;
    top.classList.toggle("solid", y > 40);
    if (!reduce) {
      if (y < vh * 1.2) heroPh.style.transform = `translateY(${y * .07}px) scale(${1 + y / vh * .05})`;
      const r = story.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) { sTarget = cl(-r.top / (r.height - vh)); if (!sRaf) sRaf = requestAnimationFrame(storyLoop); }
      vel = vel * .8 + (y - last) * .2;
    }
    last = y;
  }
  addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(frame); } }, { passive: true });
  addEventListener("resize", frame, { passive: true });
  renderStory(reduce ? 1 : 0);
  frame();
  if (!reduce) {
    const mqLoop = () => {
      const w = track.scrollWidth / 4;
      mqx = (mqx + .6 + Math.abs(vel) * .25) % w;
      track.style.transform = `translateX(${mqx}px)`;
      vel *= .95;
      requestAnimationFrame(mqLoop);
    };
    requestAnimationFrame(mqLoop);
  }

  /* فلتر أعمالنا */
  $("#filters").addEventListener("click", e => {
    const b = e.target.closest(".chip"); if (!b) return;
    $$(".chip").forEach(c => c.classList.toggle("on", c === b));
    const c = b.dataset.cat;
    $$(".pj").forEach(p => { const show = !c || p.dataset.cat === c; p.classList.toggle("hide", !show); });
  });

  /* عرض الصور بالكبير */
  const lb = $("#lb"), lbm = $("#lb-media"), lbc = $("#lb-cap");
  let cur = 0, lastFocus = null;
  const vis = () => $$(".pj:not(.hide)").map(p => +p.dataset.i);
  function openLB(i) {
    cur = i; const p = S.projects[i];
    lbm.innerHTML = ph(p.image, p.scene, p.v, p.title);
    paint(lbm);
    lbc.innerHTML = `<small>${esc(p.cat)} · ${esc(p.place)}</small><b>${esc(p.title)}</b>${p.desc ? `<p>${esc(p.desc)}</p>` : ""}${p.area || p.time ? `<span class="lb-meta">${p.area ? `<span>المساحة: ${esc(p.area)}</span>` : ""}${p.time ? `<span>مدة التنفيذ: ${esc(p.time)}</span>` : ""}</span>` : ""}`;
    if (!lb.classList.contains("open")) { lastFocus = document.activeElement; lb.classList.add("open"); lb.setAttribute("aria-hidden", "false"); document.body.style.overflow = "hidden"; $("#lb-x").focus(); }
  }
  function closeLB() { lb.classList.remove("open"); lb.setAttribute("aria-hidden", "true"); document.body.style.overflow = ""; lastFocus?.focus(); }
  function step(d) { const v = vis(); const k = v.indexOf(cur); openLB(v[(k + d + v.length) % v.length]); }
  $("#grid").addEventListener("click", e => { const b = e.target.closest(".pj"); if (b) openLB(+b.dataset.i); });
  $("#lb-x").addEventListener("click", closeLB);
  $("#lb-n").addEventListener("click", () => step(1));
  $("#lb-p").addEventListener("click", () => step(-1));
  lb.addEventListener("click", e => { if (e.target === lb) closeLB(); });
  addEventListener("keydown", e => {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLB();
    if (e.key === "ArrowLeft") step(1);
    if (e.key === "ArrowRight") step(-1);
  });
  let tx = null;
  lb.addEventListener("touchstart", e => tx = e.touches[0].clientX, { passive: true });
  lb.addEventListener("touchend", e => { if (tx == null) return; const d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) step(d > 0 ? 1 : -1); tx = null; });

  /* قبل وبعد */
  const baEl = $("#ba"), baIn = $("input", baEl);
  const setBA = v => baEl.style.setProperty("--x", v + "%");
  baIn.addEventListener("input", () => setBA(baIn.value));
  setBA(50);

  /* الآراء: أزرار التنقل */
  const rv = $("#reviews");
  const rStep = d => { const c = rv.querySelector(".rev"); if (c) rv.scrollBy({ left: d * (c.offsetWidth + 20) * (getComputedStyle(rv).direction === "rtl" ? -1 : 1), behavior: reduce ? "auto" : "smooth" }); };
  $("#rev-n").addEventListener("click", () => rStep(1));
  $("#rev-p").addEventListener("click", () => rStep(-1));

  /* اختيار خدمة من البطاقات يعبي النموذج */
  $$("[data-svc]").forEach(a => a.addEventListener("click", () => {
    const v = a.dataset.svc, sel = $("#f-service");
    const o = [...sel.options].find(o => o.text.includes(v.split(" ")[0]));
    if (o) sel.value = o.value || o.text;
  }));

  /* نموذج الحجز: يجهز رسالة واتساب */
  const form = $("#book-form"), done = $("#book-done");
  const today = new Date(); today.setMinutes(today.getMinutes() - today.getTimezoneOffset());
  $("#f-date").min = today.toISOString().slice(0, 10);
  form.addEventListener("submit", e => {
    e.preventDefault();
    const v = id => $("#" + id).value.trim();
    let bad = false;
    ["f-name", "f-phone", "f-service"].forEach(id => { const el = $("#" + id), ok = !!el.value.trim() && (id !== "f-phone" || el.value.replace(/\D/g, "").length >= 8); el.closest(".fld").classList.toggle("err", !ok); if (!ok) bad = true; });
    if (bad) { form.querySelector(".err input, .err select")?.focus(); return; }
    const lines = [
      "مرحباً، أريد حجز استشارة:",
      "الاسم: " + v("f-name"),
      "الهاتف: " + v("f-phone"),
      "الخدمة: " + v("f-service"),
      v("f-place") && "نوع المكان: " + v("f-place"),
      v("f-size") && "المساحة: " + v("f-size") + " م²",
      v("f-date") && "الموعد المفضل: " + v("f-date"),
      v("f-notes") && "ملاحظات: " + v("f-notes")
    ].filter(Boolean).join("\n");
    $("#book-send").href = wa(lines);
    $("#book-msg").textContent = lines;
    form.hidden = true; done.hidden = false; done.focus();
  });
  $("#book-send").addEventListener("click", () => setTimeout(() => { form.reset(); }, 400));
  $("#book-copy").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText($("#book-msg").textContent); $("#book-copy").textContent = "تم النسخ"; } catch { $("#book-copy").textContent = "انسخ النص يدوياً"; }
  });
  $("#book-again").addEventListener("click", () => { done.hidden = true; form.hidden = false; form.reset(); $("#book-copy").textContent = "نسخ الرسالة"; $("#f-name").focus(); });
  $$(".fld input, .fld select").forEach(el => el.addEventListener("input", () => el.closest(".fld").classList.remove("err")));
}
