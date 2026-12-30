/* =====================================================================
   ملف الإعدادات: كل بيانات بوابة المستقبل موجودة هنا فقط.
   كل نص مكتوب بلغتين: ar للعربي و en للإنكليزي. غيّر النص بين علامات التنصيص "..." واحفظ.
   الصور: ضع الصورة في مجلد images واكتب مسارها بـ image، مثل "images/hayat.jpg".
   إذا تركت image فارغ يظهر رسم معماري بألوان الشركة مكانها، فالموقع ما يطلع مكسور.
   ===================================================================== */
window.SITE = {
  // true = تظهر علامة "نسخة تجريبية". خليها false قبل التسليم.
  demo: true,

  // اللغة اللي يفتح بيها الموقع أول مرة: "ar" أو "en"
  defaultLang: "ar",

  name: { ar: "بوابة المستقبل", en: "Future Gate" },
  nameFull: { ar: "بوابة المستقبل للاستثمار والتطوير العقاري", en: "Future Gate Real Estate" },

  // الشعار: الملفات داخل images (SVG أصلي + PNG)
  logo: "images/logo-mark.svg",            // العلامة الزرقاء (للخلفيات الفاتحة)
  logoLight: "images/logo-mark-light.svg", // العلامة البيضاء (الهيدر الغامق، شاشة البداية، الفوتر)

  // ألوان الهوية (من الشعار ومنشورات الشركة)
  colors: {
    navy: "#0a1b33",   // الأساسي الغامق
    royal: "#123a7a",  // الأزرق الملكي
    blue: "#1b5fa8",   // أزرق الشعار
    sky: "#5a9fd0",    // الأزرق الفاتح
    gold: "#d3b06a",   // الذهبي (الجوائز)
    light: "#f4f7fb",  // خلفية الأقسام الفاتحة
    ink: "#0d1a2e"     // لون النص
  },

  // التواصل
  hotline: "6367",               // الخط الساخن (من موقع الشركة، ومطبوع على سيارتهم)
  phone: "",                     // رقم الهاتف، مثال "+964 770 123 4567". فارغ = يختفي
  whatsapp: "",                  // رقم الواتساب بدون + ومسافات، مثال "9647701234567". فارغ = الأزرار تفتح إنستغرام
  email: "",                     // الإيميل الرسمي. فارغ = يختفي
  address: { ar: "بغداد، المنصور", en: "Al-Mansour, Baghdad" },
  hours: { ar: "السبت – الخميس، 10 صباحاً – 6 مساءً", en: "Sat – Thu, 10 AM – 6 PM" },
  mapLink: "https://www.google.com/maps/search/?api=1&query=Future+Gate+Real+Estate+Al+Mansour+Baghdad",

  social: {                      // اترك أي واحد فارغ حتى يختفي
    instagram: "https://instagram.com/future.gate.iq",
    facebook: "https://www.facebook.com/future.gate.iq/",
    tiktok: "",
    youtube: ""
  },

  hero: {
    kicker: { ar: "المسوّق العقاري الأول في العراق", en: "Iraq's leading real estate marketer" },
    title: { ar: "انت المستقبل .. واحنا بوابتك", en: "You are the future. We are your gate." },
    text: {
      ar: "مبيعات عقارية وخدمات استثمار بخبرة تسويق احترافية. نرافقك من أول سؤال لحد ما تستلم مفتاح بيتك.",
      en: "Leading real estate sales and investment services with professional marketing expertise. We stay with you from the first question to the day you get your keys."
    },
    image: "images/hero.webp"   // صورة خلفية الواجهة (صورة ليلية لأبراج الشركة). فارغ "" = مشهد أبراج مرسوم متحرك
  },

  // الأرقام (من منشورات الشركة على إنستغرام)
  stats: [
    { n: 20, pre: "+", suf: "", label: { ar: "مشروع سكني ببغداد", en: "Residential projects in Baghdad" } },
    { n: 5, pre: "+", suf: "K", label: { ar: "عائلة لكت سكنها ويانا", en: "Families found their home with us" } },
    { n: 5, pre: "+", suf: "", label: { ar: "مشاريع احنا وكيلها الحصري", en: "Projects where we're the exclusive agent" } }
  ],

  // الجوائز والإنجازات (من منشورات الشركة). image: صورة الجائزة (فارغ "" = أيقونة)، focus: الجزء اللي يبين منها
  awards: [
    { rank: "1", image: "images/awards/modon.webp", focus: "center 84%", title: { ar: "المركز الأول بمبيعات مدينة المستقبل", en: "1st place in Future City sales" }, by: { ar: "مع المطوّر العقاري مدن MODON", en: "with developer MODON" } },
    { rank: "1", image: "images/awards/damac.webp", focus: "center 52%", title: { ar: "المركز الأول بمبيعات داماك هيلز بغداد", en: "1st place in DAMAC Hills Baghdad sales" }, by: { ar: "الربع الثالث 2026", en: "Q3 2026" } },
    { rank: "2", image: "images/awards/top2.webp", focus: "center 28%", title: { ar: "TOP 2 بين المسوّقين", en: "TOP 2 among marketers" }, by: { ar: "مسابقة تكريم الشركات التسويقية", en: "Marketing Companies Honouring Competition" } }
  ],

  // أنواع المشاريع (للفلتر). key ثابت، لا تغيّره
  types: [
    { key: "all", label: { ar: "الكل", en: "All" } },
    { key: "towers", label: { ar: "أبراج سكنية", en: "Residential towers" } },
    { key: "city", label: { ar: "مدن متكاملة", en: "Integrated cities" } },
    { key: "villas", label: { ar: "فلل", en: "Villas" } },
    { key: "compound", label: { ar: "مجمعات سكنية", en: "Compounds" } }
  ],

  // المشاريع اللي تسوقها البوابة (المعلومات من موقع الشركة وحسابها)
  // type: towers | city | villas | compound      status: available | soon | sold
  // badge: شارة ذهبية اختيارية    featured: true = بطاقة عريضة    image: صورة المشروع (فارغ "" = رسم)
  // focus: أي جزء من الصورة يبين بالبطاقة، مثال "center 40%" (الرقم الثاني: 0% فوك، 100% جوة)
  // انسخ مشروع كامل بين { } حتى تضيف واحد جديد، أو احذفه حتى تشيله
  projects: [
    { id: "damac", type: "villas", status: "available", featured: true,
      badge: { ar: "الأول بمبيعات الربع الثالث", en: "#1 in Q3 sales" },
      name: { ar: "داماك هيلز بغداد", en: "DAMAC Hills Baghdad" },
      place: { ar: "بغداد", en: "Baghdad" }, dev: { ar: "داماك العقارية", en: "DAMAC Properties" },
      desc: { ar: "مجتمع فلل مغلق بثلاث مجموعات (فيروز، مسك، لمار): فلل 4 و5 غرف من 296 إلى 748 م².", en: "A gated villa community in three clusters (Fairuz, Misk, Lamar): 4 and 5 bedroom villas from 296 to 748 m²." },
      facts: { ar: ["مجتمع مغلق", "4 و5 غرف", "296–748 م²"], en: ["Gated community", "4 & 5 bedrooms", "296–748 m²"] },
      image: "images/projects/damac.webp", focus: "center 55%" },
    { id: "hayat", type: "towers", status: "available",
      name: { ar: "أبراج الحياة", en: "Al Hayat Towers" },
      place: { ar: "الغزالية", en: "Al-Ghazaliya" }, dev: { ar: "", en: "" },
      desc: { ar: "مدينة أبراج متكاملة على 63 دونم: 26 برج لحد 30 طابق و40% مساحات خضراء.", en: "An integrated tower community on 63 dunams: 26 towers up to 30 floors and 40% green space." },
      facts: { ar: ["26 برج سكني", "لحد 30 طابق", "40% خضراء"], en: ["26 towers", "Up to 30 floors", "40% green"] },
      image: "images/projects/hayat.webp", focus: "center 50%" },
    { id: "fakher", type: "towers", status: "available", art: "river",
      name: { ar: "أبراج الفاخر السكنية", en: "Al Fakher Residence Towers" },
      place: { ar: "حي القادسية", en: "Al-Qadisiya" }, dev: { ar: "", en: "" },
      desc: { ar: "ثلاث أبراج بارتفاع 56 و52 و46 طابق تطل على دجلة، بمهبط طائرات ونادي رياضي وحماية 24 ساعة.", en: "Three towers of 56, 52 and 46 floors overlooking the Tigris, with a helipad, gym and 24/7 security." },
      facts: { ar: ["إطلالة على دجلة", "56 طابق", "حماية 24 ساعة"], en: ["Tigris views", "56 floors", "24/7 security"] },
      image: "images/projects/fakher.webp", focus: "center 44%" },
    { id: "future-city", type: "city", status: "available", featured: true,
      badge: { ar: "المركز الأول بالمبيعات", en: "#1 in sales" },
      name: { ar: "مدينة المستقبل", en: "Future City" },
      place: { ar: "قرب زقورة عكركوف", en: "Near the Aqarquf Ziggurat" }, dev: { ar: "مدن للتطوير العقاري", en: "MODON Real Estate Development" },
      desc: { ar: "فلل بستة نماذج من 215 إلى 526 م²، وأبراج مراسي فوق منصة تجارية، جنب غابة حضرية.", en: "Villas in six models from 215 to 526 m², plus the Marasi towers over a retail podium, next to an urban forest." },
      facts: { ar: ["فلل 215–526 م²", "أبراج مراسي", "غابة حضرية"], en: ["Villas 215–526 m²", "Marasi towers", "Urban forest"] },
      image: "images/projects/future-city.webp", focus: "center 50%" },
    { id: "golden", type: "city", status: "available",
      name: { ar: "المدينة الذهبية", en: "Golden City" },
      place: { ar: "طريق مطار المثنى، قرب جسر الشالجية", en: "Al-Muthanna Airport Rd, by Shalchiya Bridge" }, dev: { ar: "", en: "" },
      desc: { ar: "مجمع متكامل على 160,000 م²: 70% مساحات خضراء ومائية، مواقف ذكية بثلاث طوابق ومنطقة تجارية كبيرة.", en: "An integrated 160,000 m² development: 70% green and water areas, three-level smart parking and a large retail district." },
      facts: { ar: ["160,000 م²", "70% خضراء ومائية", "مواقف ذكية"], en: ["160,000 m²", "70% green & water", "Smart parking"] },
      image: "images/projects/golden.webp", focus: "center 58%" },
    { id: "ocr", type: "towers", status: "available",
      name: { ar: "OCR جدار سيتي", en: "OCR Jedar City" },
      place: { ar: "المرحلة الثالثة", en: "Phase three" }, dev: { ar: "مجموعة الجدار", en: "Al-Jedar Group" },
      desc: { ar: "المرحلة الثالثة من مشروع OCR: أبراج سكنية، 10 شقق بكل طابق و6 مصاعد، ووحدات 155 و223 م².", en: "Phase three of OCR: residential towers with 10 apartments per floor and 6 elevators, units of 155 and 223 m²." },
      facts: { ar: ["6 مصاعد", "155 م²", "223 م²"], en: ["6 elevators", "155 m²", "223 m²"] },
      image: "images/projects/ocr.webp", focus: "center 50%" },
    { id: "budoor", type: "city", status: "available",
      name: { ar: "مدينة بدور بغداد", en: "Budoor Baghdad City" },
      place: { ar: "قرب مطار بغداد الدولي", en: "Near Baghdad International Airport" }, dev: { ar: "", en: "" },
      desc: { ar: "مدينة خدمية على 1,600 دونم، 5 دقائق عن المطار، بمنطقتي الكاردنز والبوليفارد وبيوت من 160 إلى 220 م².", en: "A 1,600-dunam serviced city five minutes from the airport, with the Gardens and Boulevard zones and homes from 160 to 220 m²." },
      facts: { ar: ["1,600 دونم", "5 دقائق عن المطار", "160–220 م²"], en: ["1,600 dunams", "5 min to airport", "160–220 m²"] },
      image: "images/projects/budoor.webp", focus: "center 50%" },
    { id: "budoor-wf", type: "villas", status: "available", art: "waterfront",
      name: { ar: "بدور ووترفرونت", en: "Budoor Waterfront" },
      place: { ar: "ضمن مدينة بدور بغداد", en: "Inside Budoor Baghdad City" }, dev: { ar: "", en: "" },
      desc: { ar: "أكثر من 1,800 فيلا فاخرة على الماء بأنظمة بيت ذكي، بأربع مساحات من 250 إلى 600 م².", en: "More than 1,800 waterfront luxury villas with smart-home systems, in four sizes from 250 to 600 m²." },
      facts: { ar: ["واجهة مائية", "بيت ذكي", "250–600 م²"], en: ["Waterfront", "Smart home", "250–600 m²"] },
      image: "images/projects/budoor-wf.webp", focus: "center 62%" },
    { id: "lamac", type: "towers", status: "available",
      name: { ar: "أبراج لاماك السكنية", en: "Lamac Towers" },
      place: { ar: "الكرادة، قرب ساحة كهرمانة", en: "Karrada, near Kahramana Square" }, dev: { ar: "", en: "" },
      desc: { ar: "أربع أبراج شقق ذكية بقلب الكرادة، بمساحات من 83.5 إلى 178 م².", en: "Four smart-apartment towers in central Karrada, from 83.5 to 178 m²." },
      facts: { ar: ["4 أبراج", "شقق ذكية", "83.5–178 م²"], en: ["4 towers", "Smart apartments", "83.5–178 m²"] },
      image: "images/projects/lamac.webp", focus: "center 62%" },
    { id: "emperor", type: "compound", status: "available",
      name: { ar: "إمبيرور هيلز", en: "Emperor Hills" },
      place: { ar: "الطريق السريع، قرب حي العدل", en: "Expressway, near Al-Adl" }, dev: { ar: "", en: "" },
      desc: { ar: "22 عمارة بارتفاع 16 طابق، بمنطقة خضراء ومسار ركض وجسر مشاة.", en: "22 buildings of 16 floors with a green district, jogging track and pedestrian bridge." },
      facts: { ar: ["22 عمارة", "16 طابق", "مسار ركض"], en: ["22 buildings", "16 floors", "Jogging track"] },
      image: "images/projects/emperor.webp", focus: "center 44%" },
    { id: "wedd", type: "compound", status: "available",
      name: { ar: "مجمع الود السكني", en: "Al-Wedd Compound" },
      place: { ar: "تقاطع العامرية", en: "Al-Amiriya junction" }, dev: { ar: "", en: "" },
      desc: { ar: "مشروع على 127,500 م² بـ57 فيلا و24 برج بارتفاع 15 طابق، وأكثر من 70% مساحات خضراء وترفيهية.", en: "A 127,500 m² project with 57 villas and 24 fifteen-floor towers, over 70% green and leisure space." },
      facts: { ar: ["57 فيلا", "24 برج", "+70% خضراء"], en: ["57 villas", "24 towers", "70%+ green"] },
      image: "images/projects/wedd.webp", focus: "center 55%" },
    { id: "rehab", type: "compound", status: "available",
      name: { ar: "مجمع الرحاب السكني", en: "Al-Rehab Compound" },
      place: { ar: "السيدية، قرب تقاطع الدراويش", en: "Al-Saydiya, near Darawish junction" }, dev: { ar: "", en: "" },
      desc: { ar: "سبع أبراج بارتفاع 18 طابق على 52,000 م²: 1,008 وحدة كلها شقق ركنية و65% مساحات خضراء.", en: "Seven 18-floor towers on 52,000 m²: 1,008 units, every apartment a corner unit, 65% green space." },
      facts: { ar: ["1,008 وحدة", "كل الشقق ركنية", "65% خضراء"], en: ["1,008 units", "All corner units", "65% green"] },
      image: "images/projects/rehab.webp", focus: "center 50%" },
    { id: "swiss", type: "compound", status: "available",
      name: { ar: "المجمع السويسري السكني", en: "Swiss Compound" },
      place: { ar: "الغزالية، طريق أبو غريب السريع", en: "Al-Ghazaliya, Abu Ghraib Expressway" }, dev: { ar: "", en: "" },
      desc: { ar: "ست أبراج بارتفاع 19 طابق على 46,000 م²: 662 وحدة وبرج تجاري ومواقف تحت الأرض.", en: "Six 19-floor towers on 46,000 m²: 662 units, a commercial tower and underground parking." },
      facts: { ar: ["662 وحدة", "برج تجاري", "مواقف تحت الأرض"], en: ["662 units", "Commercial tower", "Underground parking"] },
      image: "images/projects/swiss.webp", focus: "center 60%" }
  ],

  // مجمعات بيعت بالكامل (من موقع الشركة)
  sold: [
    { name: { ar: "مجمع الروان السكني", en: "Al-Rawan Compound" }, note: { ar: "544 شقة، بيعت خلال سنتين", en: "544 apartments, sold within two years" } },
    { name: { ar: "مجمع الرتاج السكني", en: "Al-Rataj Compound" }, note: { ar: "167 دار، بيعت بأقل من سنة", en: "167 homes, sold in under a year" } },
    { name: { ar: "مجمع الجنائن", en: "Al-Janayen Compound" }, note: { ar: "مباع بالكامل ومسكون اليوم", en: "Fully sold and lived in today" } }
  ],

  // رحلة الزبون (القسم اللي يتحرك وية السكرول). image: صورة كل خطوة، تنفتح مثل البوابة
  journey: [
    { image: "images/steps/consult.webp", title: { ar: "سؤالك الأول", en: "Your first question" }, text: { ar: "تحچي ويا مستشار يعرف المشاريع، يفهم ميزانيتك وشنو تحتاج عائلتك.", en: "Talk to an advisor who knows every project and understands your budget and your family's needs." } },
    { image: "images/steps/visit.webp", title: { ar: "زيارة ميدانية منظمة", en: "An organised site visit" }, text: { ar: "نرتبلك زيارة للمجمع، تشوف الموقع والنماذج بعينك قبل ما تقرر.", en: "We arrange a visit so you see the site and the show units yourself before you decide." } },
    { image: "images/steps/contract.webp", title: { ar: "الوحدة وخطة الدفع", en: "Your unit and payment plan" }, text: { ar: "معلومات واضحة عن الأسعار وطرق الدفع والتسليم، وتختار الأنسب إلك.", en: "Clear information on prices, payment plans and handover, so you choose what fits you." } },
    { image: "images/steps/keys.webp", title: { ar: "مفتاح بيتك", en: "The keys to your home" }, text: { ar: "نتابع وياك خطوة بخطوة لحد ما تستلم مفتاح بيتك.", en: "We follow up with you step by step until you receive your keys." } }
  ],

  why: [
    { icon: "user", title: { ar: "مستشار يعرف المشاريع", en: "Advisors who know the projects" }, text: { ar: "فريق مبيعات يعرف كل مشروع بالتفصيل، من المخطط للخدمات.", en: "A sales team that knows every project in detail, from master plan to amenities." } },
    { icon: "pin", title: { ar: "زيارات منظمة", en: "Organised visits" }, text: { ar: "نرتب الزيارة وياك ونرافقك بالموقع.", en: "We plan the visit with you and accompany you on site." } },
    { icon: "doc", title: { ar: "معلومات واضحة قبل القرار", en: "Clear facts before you decide" }, text: { ar: "الأسعار وخطط الدفع والتسليم قدامك قبل ما تقرر.", en: "Prices, payment plans and handover laid out before you commit." } },
    { icon: "shield", title: { ar: "وكيل حصري لمشاريع مختارة", en: "Exclusive agent for select projects" }, text: { ar: "مطوّرين اختارونا مسوّق حصري لمشاريعهم.", en: "Developers chose us as the exclusive marketer of their projects." } }
  ],

  // للعراقيين بالخارج
  abroad: {
    title: { ar: "مشاريع بغداد، للعراقيين وين ما كانوا", en: "Baghdad's projects, for Iraqis wherever they are" },
    text: { ar: "نوصل مشاريع بغداد للعراقيين بالخارج، ومن فعالياتنا عرض مشروع داماك هيلز بغداد بالعاصمة الأردنية عمّان.", en: "We bring Baghdad's projects to Iraqis abroad. One of our events presented DAMAC Hills Baghdad in Amman, Jordan." },
    cities: { ar: ["بغداد", "عمّان"], en: ["Baghdad", "Amman"] }
  },

  faq: [
    { q: { ar: "شنو تشتغل بوابة المستقبل؟", en: "What does Future Gate do?" }, a: { ar: "نسوّق ونبيع وحدات بمشاريع سكنية ببغداد: أبراج، مجمعات، مدن متكاملة وفلل، ونرافقك لحد الاستلام.", en: "We market and sell units in Baghdad's residential projects: towers, compounds, integrated cities and villas, and stay with you until handover." } },
    { q: { ar: "شكد أسعار الوحدات؟", en: "How much do units cost?" }, a: { ar: "الأسعار تختلف حسب المشروع والمساحة وخطة الدفع. سجّل اهتمامك ونرسلك الأسعار المحدّثة.", en: "Prices depend on the project, the size and the payment plan. Register your interest and we'll send the latest prices." } },
    { q: { ar: "اكو تقسيط؟", en: "Are instalments available?" }, a: { ar: "أغلب المشاريع بيها خطط دفع بالأقساط، ومستشارنا يشرحلك خيارات كل مشروع.", en: "Most projects offer instalment plans, and our advisor explains the options for each one." } },
    { q: { ar: "أقدر أزور المشروع قبل ما أقرر؟", en: "Can I visit before deciding?" }, a: { ar: "إي، نرتبلك زيارة ميدانية منظمة للمجمع.", en: "Yes, we arrange an organised site visit for you." } },
    { q: { ar: "شلون أتواصل وياكم؟", en: "How can I reach you?" }, a: { ar: "اتصل على الخط الساخن 6367، أو راسلنا على إنستغرام future.gate.iq.", en: "Call our hotline 6367, or message us on Instagram at future.gate.iq." } }
  ],

  // خيارات نموذج تسجيل الاهتمام
  unitTypes: { ar: ["شقة", "فيلا", "دار", "بعدني ما قررت"], en: ["Apartment", "Villa", "House", "Not sure yet"] },
  payTypes: { ar: ["أقساط", "كاش", "أحتاج استشارة"], en: ["Instalments", "Cash", "I need advice"] }
};
