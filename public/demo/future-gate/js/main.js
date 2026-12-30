/* تشغيل الموقع والحركات. كل بيانات الشركة بملف config.js، لا تحتاج تعدل هذا الملف. */
(function () {
  "use strict";
  const S = window.SITE || {};
  const ART = window.FG_ART;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // نصوص الواجهة الثابتة بلغتين
  const UI = {
    ar: {
      lang: "EN", "nav.projects": "المشاريع", "nav.awards": "إنجازاتنا", "nav.journey": "رحلتك ويانا", "nav.why": "ليش البوابة", "nav.contact": "تواصل ويانا",
      "cta.register": "سجّل اهتمامك", "cta.explore": "استكشف المشاريع", "cta.visit": "احجز زيارة ميدانية", "cta.interest": "سجّل اهتمامك بهذا المشروع", "cta.ask": "اسألنا عنه", "cta.details": "التفاصيل",
      "awards.kick": "إنجازاتنا", "awards.title": "أرقام تحچي عن ثقة المطوّرين بينا", "awards.text": "تكريمات حصلت عليها البوابة من أكبر المطوّرين العقاريين ببغداد.",
      "projects.kick": "المشاريع", "projects.title": "مشاريع نسوّقها ببغداد", "projects.note": "معلومات المشاريع من موقع الشركة وحسابها على إنستغرام. الأسعار عند الطلب.",
      "journey.kick": "رحلتك ويانا", "journey.title": "من أول سؤال لحد المفتاح",
      "why.kick": "ليش بوابة المستقبل", "why.title": "نرافقك بكل خطوة",
      "sold.kick": "مباع 100%", "sold.title": "مجمعات بعناها بالكامل", "sold.text": "مجمعات سكنية سوّقتها البوابة لحد آخر وحدة، واليوم عوائل ساكنة بيها.",
      "abroad.kick": "بغداد – عمّان",
      "reg.kick": "سجّل اهتمامك", "reg.title": "خلّي مستشارنا يتواصل وياك", "reg.text": "املأ البيانات ونجهزلك رسالة جاهزة، ترسلها إلنا ونرد عليك بالأسعار وخطط الدفع وموعد الزيارة.",
      "f.name": "الاسم", "f.nameErr": "اكتب اسمك", "f.phone": "رقم الهاتف", "f.phoneErr": "اكتب رقم صحيح", "f.project": "المشروع اللي يهمك", "f.unit": "نوع الوحدة", "f.pay": "طريقة الدفع",
      "f.notes": "ملاحظات", "f.notesPh": "المساحة اللي تحتاجها، عدد الغرف، أي سؤال...", "f.visit": "أريد زيارة ميدانية للمشروع", "f.submit": "جهّز طلبي", "f.any": "أي مشروع يناسبني",
      "done.title": "طلبك جاهز", "done.copy": "نسخ الرسالة", "done.copied": "تم النسخ", "done.edit": "تعديل الطلب",
      "done.hintWa": "اضغط الزر حتى ترسله إلنا على واتساب.", "done.hintIg": "اضغط الزر: تنسخ الرسالة وتنفتح محادثتنا على إنستغرام، الصقها وأرسلها.",
      "send.wa": "أرسل على واتساب", "send.ig": "انسخ الطلب وافتح إنستغرام",
      "msg.hi": "مرحباً بوابة المستقبل، أريد أسجّل اهتمامي:", "msg.name": "الاسم", "msg.phone": "الهاتف", "msg.project": "المشروع", "msg.unit": "نوع الوحدة", "msg.pay": "الدفع", "msg.visit": "أريد زيارة ميدانية", "msg.notes": "ملاحظات", "msg.ask": "مرحباً، أريد معلومات عن مشروع ",
      "faq.kick": "أسئلة شائعة", "faq.title": "عندك سؤال؟",
      "contact.kick": "تواصل ويانا", "contact.title": "بابنا مفتوح إلك", "contact.map": "افتح موقعنا على خرائط Google",
      "c.hotline": "الخط الساخن", "c.phone": "الهاتف", "c.wa": "واتساب", "c.ig": "إنستغرام", "c.email": "الإيميل", "c.addr": "العنوان", "c.hours": "أوقات الدوام",
      "q.call": "اتصل بالخط الساخن", "q.ig": "راسلنا على إنستغرام", "q.wa": "واتساب مباشر",
      "t.towers": "أبراج سكنية", "t.city": "مدينة متكاملة", "t.villas": "فلل", "t.compound": "مجمع سكني",
      "st.available": "متاح للحجز", "st.soon": "قريباً", "st.sold": "مباع بالكامل",
      "m.dev": "المطوّر", "m.type": "النوع", "m.status": "الحالة", "m.place": "الموقع",
      demo: "نسخة تجريبية للعرض: الصور رسومات توضيحية لحد إضافة صور الشركة.", demoPill: "نسخة تجريبية", float: "راسلنا", sold100: "مباع"
    },
    en: {
      lang: "ع", "nav.projects": "Projects", "nav.awards": "Achievements", "nav.journey": "Your journey", "nav.why": "Why us", "nav.contact": "Contact",
      "cta.register": "Register interest", "cta.explore": "Explore projects", "cta.visit": "Book a site visit", "cta.interest": "Register interest in this project", "cta.ask": "Ask about it", "cta.details": "Details",
      "awards.kick": "Achievements", "awards.title": "Numbers that show developers trust us", "awards.text": "Honours Future Gate earned from Baghdad's biggest real estate developers.",
      "projects.kick": "Projects", "projects.title": "Projects we market in Baghdad", "projects.note": "Project details from the company's website and Instagram. Prices on request.",
      "journey.kick": "Your journey", "journey.title": "From the first question to the keys",
      "why.kick": "Why Future Gate", "why.title": "With you at every step",
      "sold.kick": "100% sold", "sold.title": "Compounds we sold out", "sold.text": "Residential compounds Future Gate marketed down to the last unit, now home to families.",
      "abroad.kick": "Baghdad – Amman",
      "reg.kick": "Register interest", "reg.title": "Let an advisor reach out to you", "reg.text": "Fill in your details and we'll prepare a ready message. Send it to us and we'll reply with prices, payment plans and a visit time.",
      "f.name": "Name", "f.nameErr": "Enter your name", "f.phone": "Phone", "f.phoneErr": "Enter a valid number", "f.project": "Project you're interested in", "f.unit": "Unit type", "f.pay": "Payment",
      "f.notes": "Notes", "f.notesPh": "Size you need, bedrooms, any question...", "f.visit": "I'd like a site visit", "f.submit": "Prepare my request", "f.any": "Any project that suits me",
      "done.title": "Your request is ready", "done.copy": "Copy message", "done.copied": "Copied", "done.edit": "Edit request",
      "done.hintWa": "Tap the button to send it to us on WhatsApp.", "done.hintIg": "Tap the button: the message is copied and our Instagram chat opens. Paste and send.",
      "send.wa": "Send on WhatsApp", "send.ig": "Copy and open Instagram",
      "msg.hi": "Hello Future Gate, I'd like to register my interest:", "msg.name": "Name", "msg.phone": "Phone", "msg.project": "Project", "msg.unit": "Unit type", "msg.pay": "Payment", "msg.visit": "I'd like a site visit", "msg.notes": "Notes", "msg.ask": "Hello, I'd like information about ",
      "faq.kick": "FAQ", "faq.title": "Got a question?",
      "contact.kick": "Contact", "contact.title": "Our door is open", "contact.map": "Open us on Google Maps",
      "c.hotline": "Hotline", "c.phone": "Phone", "c.wa": "WhatsApp", "c.ig": "Instagram", "c.email": "Email", "c.addr": "Address", "c.hours": "Opening hours",
      "q.call": "Call the hotline", "q.ig": "Message us on Instagram", "q.wa": "WhatsApp us",
      "t.towers": "Residential towers", "t.city": "Integrated city", "t.villas": "Villas", "t.compound": "Residential compound",
      "st.available": "Available", "st.soon": "Coming soon", "st.sold": "Sold out",
      "m.dev": "Developer", "m.type": "Type", "m.status": "Status", "m.place": "Location",
      demo: "Demo preview: images are illustrations until the company's photos are added.", demoPill: "Demo", float: "Message us", sold100: "Sold"
    }
  };

  let lang = S.defaultLang === "en" ? "en" : "ar";
  try { const saved = localStorage.getItem("fg-lang"); if (saved === "ar" || saved === "en") lang = saved; } catch (e) {}
  const T = v => v == null ? "" : typeof v === "object" && !Array.isArray(v) ? (v[lang] ?? v.ar ?? "") : v;
  const U = k => UI[lang][k] ?? UI.ar[k] ?? "";
  const get = (o, path) => path.split(".").reduce((a, k) => a?.[k], o);

  const I = {
    pin: '<path d="M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/>',
    phone: '<path d="M5 3h4l2 5-3 2a12 12 0 0 0 6 6l2-3 5 2v4a2 2 0 0 1-2 2A18 18 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
    wa: '<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4z"/><path d="M9 8.5c0 3.2 3 6.5 6.5 6.5l1-1.6-2-1-1 .8c-1-.4-2.2-1.6-2.6-2.6l.8-1-1-2z"/>',
    instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
    facebook: '<path d="M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z"/>',
    tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.5 3 2.5 5 5.5 5"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9l5 3-5 3z"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    hot: '<path d="M12 3c1 4 6 6 6 11a6 6 0 0 1-12 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-6 1-9z"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
    doc: '<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5M10 13h6M10 17h6"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4a3 3 0 0 0 4 4M16 6h4a3 3 0 0 1-4 4M12 13v4M8 21h8M9 17h6"/>'
  };
  const ic = (n, cls = "ic") => `<svg viewBox="0 0 24 24" class="${cls}" aria-hidden="true">${I[n] || ""}</svg>`;

  // روابط التواصل
  const igUser = (S.social?.instagram || "").replace(/\/+$/, "").split("/").pop();
  const waNum = String(S.whatsapp || "").replace(/[^0-9]/g, "");
  const hasWa = !!waNum;
  const msgLink = (t = "") => hasWa ? `https://wa.me/${waNum}${t ? "?text=" + encodeURIComponent(t) : ""}` : (igUser ? `https://ig.me/m/${igUser}` : (S.social?.instagram || "#"));
  const copy = t => navigator.clipboard?.writeText(t).catch(() => {});

  // الألوان من الإعدادات
  const C = S.colors || {};
  const root = document.documentElement.style;
  Object.entries({ navy: C.navy, royal: C.royal, blue: C.blue, sky: C.sky, gold: C.gold, light: C.light, ink: C.ink }).forEach(([k, v]) => v && root.setProperty("--" + k, v));

  const media = (p, label) => p.image
    ? `<img src="${esc(p.image)}" alt="${esc(T(p.name))}" loading="lazy" decoding="async"${p.focus ? ` style="object-position:${esc(p.focus)}"` : ""} onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'art',innerHTML:FG_ART.art('${esc(p.art || p.type)}','${esc(p.id)}')}))">`
    : `<div class="art">${ART.art(p.art || p.type, p.id, label)}</div>`;

  /* ---------------- عرض المحتوى (يتعاد عند تبديل اللغة) ---------------- */
  let filter = "all";
  function render() {
    const html = document.documentElement;
    html.lang = lang; html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = `${T(S.name)} | ${T(S.nameFull)}`;
    $$("[data-t]").forEach(el => el.textContent = T(get(S, el.dataset.t)));
    $$("[data-i]").forEach(el => el.textContent = U(el.dataset.i));
    $("#f-notes").placeholder = U("f.notesPh");
    $$("[data-logo-light]").forEach(el => el.src = S.logoLight || S.logo);

    // العنوان الرئيسي مقسّم كلمات للحركة
    $("#hero-title").innerHTML = T(S.hero?.title).split(" ").map((w, i, a) => `<span class="w"><span style="--i:${i}">${esc(w)}</span></span>` + (/\.$/.test(w) && i < a.length - 1 ? "<br>" : " ")).join("");

    $("#stats").innerHTML = (S.stats || []).map(s => `<div class="stat"><b data-count="${s.n}" data-pre="${esc(s.pre)}" data-suf="${esc(s.suf)}">${esc(s.pre)}${s.n}${esc(s.suf)}</b><span>${esc(T(s.label))}</span></div>`).join("");

    const names = (S.projects || []).map(p => T(p.name));
    const mq = names.map(n => `<span>${esc(n)}</span><i></i>`).join("");
    $("#marquee").innerHTML = mq + mq;

    $("#awards-list").innerHTML = (S.awards || []).map((a, i) => `<article class="aw${a.image ? " has-img" : ""}" data-rv style="--d:${i}">
      ${a.image ? `<div class="aw-media"><img src="${esc(a.image)}" alt="${esc(T(a.title))}" loading="lazy" decoding="async"${a.focus ? ` style="object-position:${esc(a.focus)}"` : ""} onerror="this.parentNode.remove()"></div>` : ""}
      <span class="aw-shine"></span>
      <div class="aw-rank"><small>#</small><b>${esc(a.rank)}</b></div>
      <div class="aw-ic">${ic("trophy")}</div>
      <h3>${esc(T(a.title))}</h3><p>${esc(T(a.by))}</p></article>`).join("");

    $("#filters").innerHTML = (S.types || []).map(t => `<button type="button" class="chip${t.key === filter ? " on" : ""}" data-f="${esc(t.key)}" aria-pressed="${t.key === filter}">${esc(T(t.label))}</button>`).join("");
    renderGrid(false);

    $("#j-steps").innerHTML = (S.journey || []).map((s, i) => `<li data-step="${i}"><span class="js-n">0${i + 1}</span><div><h3>${esc(T(s.title))}</h3><p>${esc(T(s.text))}</p></div></li>`).join("");
    $("#j-slides").innerHTML = (S.journey || []).map((s, i) => `<figure class="j-slide" data-s="${i}">
      <div class="js-img">${s.image ? `<img src="${esc(s.image)}" alt="${esc(T(s.title))}" loading="lazy" decoding="async" onerror="this.replaceWith(Object.assign(document.createElement('div'),{className:'art',innerHTML:FG_ART.art('towers','journey-${i}')}))">` : `<div class="art">${ART.art("towers", "journey-" + i)}</div>`}</div>
      <span class="jl jl-a"></span><span class="jl jl-b"></span>
      <figcaption><span>0${i + 1}</span>${esc(T(s.title))}</figcaption></figure>`).join("");

    $("#why-list").innerHTML = (S.why || []).map((w, i) => `<article class="why-c" data-rv style="--d:${i}"><span class="why-ic">${ic(w.icon)}</span><h3>${esc(T(w.title))}</h3><p>${esc(T(w.text))}</p></article>`).join("");

    $("#sold-list").innerHTML = (S.sold || []).map((s, i) => `<article class="sold-c" data-rv style="--d:${i}">
      <svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="44"/><circle class="rp" cx="50" cy="50" r="44" pathLength="100"/></svg>
      <div class="ring-t"><b>100%</b><small>${esc(U("sold100"))}</small></div>
      <div><span class="sold-tag">${esc(U("st.sold"))}</span><h3>${esc(T(s.name))}</h3><p>${esc(T(s.note))}</p></div></article>`).join("");

    const cities = T(S.abroad?.cities) || [];
    $("#ab-route").innerHTML = `<svg viewBox="0 0 320 120" aria-hidden="true"><path class="ab-path" d="M290 80 C 220 10, 100 10, 30 70" pathLength="100"/><circle cx="290" cy="80" r="7"/><circle cx="30" cy="70" r="7"/></svg>
      <span class="ab-c a">${esc(cities[0] || "")}</span><span class="ab-c b">${esc(cities[1] || "")}</span>`;

    $("#faq-list").innerHTML = (S.faq || []).map((f, i) => `<details${i === 0 ? " open" : ""}><summary>${esc(T(f.q))}<i></i></summary><div class="fa"><p>${esc(T(f.a))}</p></div></details>`).join("");

    // نموذج التسجيل
    const opts = arr => arr.map(v => `<option>${esc(v)}</option>`).join("");
    const keep = $("#f-project").selectedIndex;
    $("#f-project").innerHTML = `<option value="">${esc(U("f.any"))}</option>` + (S.projects || []).filter(p => p.status !== "sold").map(p => `<option value="${esc(p.id)}">${esc(T(p.name))}</option>`).join("");
    if (keep > 0) $("#f-project").selectedIndex = keep;
    $("#f-unit").innerHTML = opts(T(S.unitTypes) || []);
    $("#f-pay").innerHTML = opts(T(S.payTypes) || []);

    // أزرار التواصل
    const quick = [];
    if (S.hotline) quick.push(`<a class="btn btn-gold" href="tel:${esc(S.hotline)}">${ic("phone")}<span>${esc(U("q.call"))}</span><b class="num">${esc(S.hotline)}</b></a>`);
    quick.push(`<a class="btn btn-glass" href="${esc(msgLink())}" target="_blank" rel="noopener">${ic(hasWa ? "wa" : "instagram")}<span>${esc(U(hasWa ? "q.wa" : "q.ig"))}</span></a>`);
    $("#reg-quick").innerHTML = quick.join("");

    const cards = [];
    if (S.hotline) cards.push(["hot", U("c.hotline"), `<a class="num" href="tel:${esc(S.hotline)}">${esc(S.hotline)}</a>`]);
    if (S.phone) cards.push(["phone", U("c.phone"), `<a class="num" dir="ltr" href="tel:${esc(String(S.phone).replace(/\s+/g, ""))}">${esc(S.phone)}</a>`]);
    if (hasWa) cards.push(["wa", U("c.wa"), `<a class="num" dir="ltr" href="${esc(msgLink())}" target="_blank" rel="noopener">+${esc(waNum)}</a>`]);
    if (igUser) cards.push(["instagram", U("c.ig"), `<a dir="ltr" href="${esc(S.social.instagram)}" target="_blank" rel="noopener">@${esc(igUser)}</a>`]);
    if (S.email) cards.push(["mail", U("c.email"), `<a dir="ltr" href="mailto:${esc(S.email)}">${esc(S.email)}</a>`]);
    if (T(S.address)) cards.push(["pin", U("c.addr"), esc(T(S.address))]);
    if (T(S.hours)) cards.push(["clock", U("c.hours"), esc(T(S.hours))]);
    $("#contact-cards").innerHTML = cards.map(([i, l, v]) => `<div class="ct-card"><span class="ct-ic">${ic(i)}</span><div><small>${esc(l)}</small><p>${v}</p></div></div>`).join("");
    const ml = $("#map-link"); if (S.mapLink) ml.href = S.mapLink; else ml.hidden = true;

    $$("[data-social]").forEach(el => el.innerHTML = Object.entries(S.social || {}).filter(([, u]) => u).map(([k, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(k)}">${ic(k)}</a>`).join(""));

    const fl = $("#float-msg"); fl.href = msgLink(); fl.innerHTML = ic(hasWa ? "wa" : "instagram") + `<span>${esc(U("float"))}</span>`; fl.setAttribute("aria-label", U("float"));
    $("#demo-pill").hidden = !S.demo; $$(".demo-note").forEach(e => e.hidden = !S.demo);
    $("#year").textContent = new Date().getFullYear();

    if (!$("#reg-done").hidden) buildMsg();
    observe();
    countersReset();
  }

  function renderGrid(animate) {
    const list = (S.projects || []).filter(p => filter === "all" || p.type === filter);
    const build = () => {
      $("#grid").innerHTML = list.map((p, i) => `<article class="card${p.featured && filter === "all" ? " wide" : ""}" data-rv style="--d:${i % 3}" tabindex="0" role="button" data-id="${esc(p.id)}" aria-label="${esc(T(p.name))}">
        <div class="c-media">${media(p)}<span class="c-st st-${esc(p.status)}">${esc(U("st." + p.status))}</span>${p.badge ? `<span class="c-badge">${ic("trophy")}${esc(T(p.badge))}</span>` : ""}</div>
        <div class="c-body"><span class="c-type">${esc(U("t." + p.type))}</span><h3>${esc(T(p.name))}</h3>
        <p class="c-place">${ic("pin")}${esc(T(p.place))}</p>
        <ul class="c-facts">${(T(p.facts) || []).map(f => `<li>${esc(f)}</li>`).join("")}</ul>
        <span class="c-more">${esc(U("cta.details"))}${ic("arrow")}</span></div></article>`).join("");
      observe(true);
      if (fine && !reduce) $$("#grid .card").forEach(tilt);
    };
    if (animate && !reduce && document.startViewTransition) document.startViewTransition(build);
    else if (animate && !reduce) { $("#grid").classList.add("swap"); setTimeout(() => { build(); $("#grid").classList.remove("swap"); }, 220); }
    else build();
  }

  /* ---------------- الحركات ---------------- */
  let io;
  function observe(force) {
    if (reduce || !("IntersectionObserver" in window)) { $$("[data-rv]").forEach(e => e.classList.add("in")); return; }
    io = io || new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: .14, rootMargin: "0px 0px -6% 0px" });
    $$("[data-rv]:not(.in)").forEach(e => { if (force && e.getBoundingClientRect().top < innerHeight) requestAnimationFrame(() => e.classList.add("in")); else io.observe(e); });
  }

  // عدّاد الأرقام
  let cio;
  function countersReset() {
    const els = $$("[data-count]");
    if (reduce) return;
    els.forEach(el => el.textContent = el.dataset.pre + "0" + el.dataset.suf);
    cio && cio.disconnect();
    cio = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return; cio.unobserve(e.target);
      const el = e.target, n = +el.dataset.count, t0 = performance.now(), d = 1600;
      const step = t => { const k = Math.min(1, (t - t0) / d), v = Math.round(n * (1 - Math.pow(1 - k, 4))); el.textContent = el.dataset.pre + v + el.dataset.suf; if (k < 1) requestAnimationFrame(step); };
      requestAnimationFrame(step);
    }), { threshold: .6 });
    els.forEach(el => cio.observe(el));
  }

  // ميلان البطاقات مع الماوس
  function tilt(card) {
    card.addEventListener("pointermove", e => {
      const r = card.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      card.style.setProperty("--rx", (-y * 6).toFixed(2) + "deg"); card.style.setProperty("--ry", (x * 8).toFixed(2) + "deg");
      card.style.setProperty("--mx", (x * 100 + 50).toFixed(1) + "%"); card.style.setProperty("--my", (y * 100 + 50).toFixed(1) + "%");
    });
    card.addEventListener("pointerleave", () => { card.style.setProperty("--rx", "0deg"); card.style.setProperty("--ry", "0deg"); });
  }

  // المشهد الرئيسي: طبقات الأبراج
  const heroImg = S.hero?.image;
  const drawSky = () => ["#sky-0", "#sky-1", "#sky-2"].forEach((s, i) => { $(s).innerHTML = ART.skyline(i); $(s).hidden = false; });
  if (heroImg) {
    // صورة حقيقية: تصير طبقة تتحرك مع السكرول بدل الرسم، والرسم يرجع وحده إذا الصورة ما انفتحت
    $$("#sky-0, #sky-1, #sky-2, .h-moon").forEach(l => l.hidden = true);
    const ph = document.createElement("div");
    ph.className = "h-layer h-photo"; ph.dataset.depth = "0.22";
    ph.innerHTML = `<img src="${esc(heroImg)}" alt="" fetchpriority="high" decoding="async">`;
    $(".h-fog").before(ph);
    $("#hero-sky").classList.add("has-photo");
    $("img", ph).addEventListener("error", () => {
      $("#hero-sky").classList.remove("has-photo"); ph.hidden = true; $(".h-moon").hidden = false; drawSky();
    });
  } else drawSky();

  const layers = $$(".h-layer");
  let mx = 0, my = 0, ticking = false;
  const header = $("#top");
  let lastY = scrollY;
  // قياسات ثابتة تنحسب مرة وحدة (وعند تغيير حجم الشاشة) بدل كل حركة سكرول
  let vh = innerHeight, jTop = 0, jLen = 1, heroIn = null, solid = null, hidden = null;
  function measure() { vh = innerHeight; jTop = jSec.offsetTop; jLen = Math.max(1, jSec.offsetHeight - vh); }
  function onScroll() {
    if (ticking) return; ticking = true;
    requestAnimationFrame(() => {
      const y = scrollY;
      const s1 = y > 40, h1 = y > 600 && y > lastY && !document.body.classList.contains("menu-open");
      if (s1 !== solid) { solid = s1; header.classList.toggle("solid", s1); }
      if (h1 !== hidden) { hidden = h1; header.classList.toggle("hide", h1); }
      lastY = y;
      if (!reduce) {
        if (y < vh * 1.2) {
          layers.forEach(l => { const d = +l.dataset.depth; l.style.transform = `translate3d(${(mx * d * 30).toFixed(1)}px, ${(y * d).toFixed(1)}px, 0)`; });
          heroIn = heroIn || $(".hero-in");
          heroIn.style.transform = `translate3d(0, ${(y * .35).toFixed(1)}px, 0)`; heroIn.style.opacity = Math.max(0, 1 - y / (vh * .75)).toFixed(3);
        }
        if (y > jTop - vh && y < jTop + jLen + vh) journey(y);
      }
      ticking = false;
    });
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", () => { measure(); onScroll(); }, { passive: true });
  addEventListener("load", () => { measure(); onScroll(); });
  if (fine && !reduce) addEventListener("pointermove", e => { mx = e.clientX / innerWidth - .5; my = e.clientY / innerHeight - .5; onScroll(); }, { passive: true });

  // رحلة الزبون: تتقدم مع السكرول
  const jSec = $("#journey");
  let jStep = -1;
  const jBar = $("#j-bar");
  function journey(y) {
    const p = Math.min(1, Math.max(0, ((y ?? scrollY) - jTop) / jLen));
    jBar.style.transform = `scaleX(${p.toFixed(4)})`;
    const n = (S.journey || []).length, s = Math.min(n - 1, Math.floor(p * n * .999));
    const local = Math.min(1, Math.max(0, p * n - s));
    const curImg = $("#j-slides .j-slide.cur .js-img > *");
    if (curImg) curImg.style.transform = `translate3d(0, ${(local * -3).toFixed(2)}%, 0)`;
    if (s !== jStep) {
      jStep = s;
      $$("#j-steps li").forEach((li, i) => { li.classList.toggle("on", i === s); li.classList.toggle("done", i < s); });
      $$("#j-slides .j-slide").forEach((f, i) => { f.classList.toggle("on", i <= s); f.classList.toggle("cur", i === s); });
      $("#j-num").textContent = "0" + (s + 1); jSec.dataset.step = s;
    }
  }

  /* ---------------- التفاعل ---------------- */
  $("#lang").addEventListener("click", () => {
    lang = lang === "ar" ? "en" : "ar"; try { localStorage.setItem("fg-lang", lang); } catch (e) {}
    const go = () => { render(); jStep = -1; measure(); journey(); };
    if (!reduce && document.startViewTransition) document.startViewTransition(go); else go();
  });

  $("#filters").addEventListener("click", e => {
    const b = e.target.closest("[data-f]"); if (!b || b.dataset.f === filter) return;
    filter = b.dataset.f;
    $$("#filters .chip").forEach(c => { const on = c.dataset.f === filter; c.classList.toggle("on", on); c.setAttribute("aria-pressed", on); });
    renderGrid(true);
  });

  // نافذة تفاصيل المشروع
  const modal = $("#modal");
  let lastFocus = null, current = null;
  function openModal(id) {
    const p = (S.projects || []).find(x => x.id === id); if (!p) return;
    current = p; lastFocus = document.activeElement;
    $("#m-media").innerHTML = media(p);
    $("#m-type").textContent = U("t." + p.type);
    $("#m-title").textContent = T(p.name);
    $("#m-place").innerHTML = ic("pin") + esc(T(p.place));
    $("#m-desc").textContent = T(p.desc);
    $("#m-facts").innerHTML = (T(p.facts) || []).map(f => `<li>${esc(f)}</li>`).join("");
    const meta = [[U("m.type"), U("t." + p.type)], [U("m.status"), U("st." + p.status)]];
    if (T(p.dev)) meta.unshift([U("m.dev"), T(p.dev)]);
    $("#m-meta").innerHTML = meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("");
    $("#m-msg").href = msgLink(U("msg.ask") + T(p.name));
    modal.setAttribute("aria-hidden", "false"); modal.classList.add("open"); document.body.classList.add("lock");
    setTimeout(() => $(".m-x", modal).focus(), 50);
  }
  function closeModal() { modal.classList.remove("open"); modal.setAttribute("aria-hidden", "true"); document.body.classList.remove("lock"); lastFocus?.focus?.(); }
  $("#grid").addEventListener("click", e => { const c = e.target.closest(".card"); if (c) openModal(c.dataset.id); });
  $("#grid").addEventListener("keydown", e => { const c = e.target.closest(".card"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openModal(c.dataset.id); } });
  modal.addEventListener("click", e => { if (e.target.closest("[data-close]")) closeModal(); });
  $("#m-msg").addEventListener("click", () => { if (!hasWa) copy(U("msg.ask") + T(current?.name)); });
  $("#m-reg").addEventListener("click", () => { const sel = $("#f-project"); sel.value = current?.status !== "sold" ? current.id : ""; closeModal(); });
  addEventListener("keydown", e => { if (e.key === "Escape") { if (modal.classList.contains("open")) closeModal(); if (document.body.classList.contains("menu-open")) toggleMenu(false); } });

  // القائمة بالموبايل
  const burger = $("#burger");
  function toggleMenu(open) { document.body.classList.toggle("menu-open", open); burger.setAttribute("aria-expanded", open); }
  burger.addEventListener("click", () => toggleMenu(!document.body.classList.contains("menu-open")));
  $$("#menu a").forEach(a => a.addEventListener("click", () => toggleMenu(false)));

  // نموذج تسجيل الاهتمام
  const form = $("#reg-form");
  function buildMsg() {
    const v = n => form.elements[n].value.trim();
    const pid = v("project"), p = (S.projects || []).find(x => x.id === pid);
    const lines = [U("msg.hi"), `${U("msg.name")}: ${v("name")}`, `${U("msg.phone")}: ${v("tel")}`, `${U("msg.project")}: ${p ? T(p.name) : U("f.any")}`, `${U("msg.unit")}: ${v("unit")}`, `${U("msg.pay")}: ${v("pay")}`];
    if (form.elements.visit.checked) lines.push(U("msg.visit"));
    if (v("notes")) lines.push(`${U("msg.notes")}: ${v("notes")}`);
    const txt = lines.join("\n");
    $("#reg-msg").textContent = txt;
    $("#reg-send").href = msgLink(txt);
    $("#reg-send").innerHTML = ic(hasWa ? "wa" : "instagram") + esc(U(hasWa ? "send.wa" : "send.ig"));
    $("#done-hint").textContent = U(hasWa ? "done.hintWa" : "done.hintIg");
    return txt;
  }
  form.addEventListener("submit", e => {
    e.preventDefault();
    let ok = true;
    const nm = form.elements.name, ph = form.elements.tel;
    const okN = nm.value.trim().length > 1, okP = /^[+0-9][0-9\s-]{6,}$/.test(ph.value.trim());
    nm.closest(".fld").classList.toggle("bad", !okN); ph.closest(".fld").classList.toggle("bad", !okP);
    if (!okN || !okP) { ok = false; (okN ? ph : nm).focus(); }
    if (!ok) return;
    buildMsg();
    form.hidden = true; $("#reg-done").hidden = false; $("#reg-done").focus();
  });
  form.addEventListener("input", e => e.target.closest(".fld")?.classList.remove("bad"));
  $("#reg-send").addEventListener("click", () => { if (!hasWa) copy($("#reg-msg").textContent); });
  $("#reg-copy").addEventListener("click", async () => { try { await navigator.clipboard.writeText($("#reg-msg").textContent); $("#reg-copy").textContent = U("done.copied"); setTimeout(() => $("#reg-copy").textContent = U("done.copy"), 1800); } catch (e) { } });
  $("#reg-again").addEventListener("click", () => { $("#reg-done").hidden = true; form.hidden = false; form.elements.name.focus(); });

  /* ---------------- البداية ---------------- */
  render();
  measure();
  onScroll();
  const reveal = () => { document.body.classList.remove("is-loading"); document.body.classList.add("ready"); setTimeout(() => $("#loader")?.remove(), 1400); };
  if (reduce) reveal();
  else {
    let done = false; const go = () => { if (done) return; done = true; setTimeout(reveal, 1100); };
    (document.fonts?.ready || Promise.resolve()).then(go); setTimeout(go, 1800);
  }
})();
