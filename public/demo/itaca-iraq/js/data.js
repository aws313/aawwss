/* All company details and catalog content live here.
   demo: true marks anything that is an example and must be replaced before going live. */
window.ITACA = {
  demo: true,
  nameAr: 'إيتاكا للسيراميك',
  nameEn: 'ITACA Iraq',
  tagline: 'an italian live',
  about: 'إيتاكا للسيراميك واحدة من أكبر شركات تصنيع السيراميك في العالم، تهدف لتقديم تصاميم فريدة بجودة عالية، وهذا جعلها تغزو الأسواق العالمية لأكثر من ٧٠ دولة.',
  stats: [
    { n: 70, pre: '+', label: 'دولة توصلها تصاميم إيتاكا' },
    { n: 187, suf: 'K', label: 'متابع على إنستغرام' },
    { n: 9, label: 'فروع داخل العراق' }
  ],

  /* Contact. No phone was visible on their public pages, so enquiries go to Instagram.
     Put the WhatsApp number here (digits only, e.g. 9647XXXXXXXXX) and the WhatsApp button appears. */
  whatsapp: '',
  phone: '',
  instagram: 'itaca.iraq',
  links: {
    instagram: 'https://www.instagram.com/itaca.iraq/',
    dm: 'https://ig.me/m/itaca.iraq',
    facebook: 'https://www.facebook.com/itacairaq',
    bathrooms: 'https://www.instagram.com/itacabathrooms.iq',
    youtube: 'https://www.youtube.com/@itacairaq/videos',
    tiktok: 'https://www.tiktok.com/@itaca.iraq',
    linkedin: 'https://www.linkedin.com/company/itaca-iraq/'
  },

  /* Branch names as printed on the footer of their posts. Map buttons open a general search. */
  branches: [
    { city: 'بغداد', area: 'المنصور', q: 'ITACA ceramic Mansour Baghdad' },
    { city: 'بغداد', area: 'الكرادة', q: 'ITACA ceramic Karrada Baghdad' },
    { city: 'بغداد', area: 'زيونة', q: 'ITACA ceramic Zayouna Baghdad' },
    { city: 'واسط', area: 'الكوت', q: 'ITACA ceramic Kut' },
    { city: 'الأنبار', area: 'الفلوجة', q: 'ITACA ceramic Fallujah' },
    { city: 'النجف', area: 'النجف', q: 'ITACA ceramic Najaf' },
    { city: 'البصرة', area: 'البصرة', q: 'ITACA ceramic Basra' },
    { city: 'ديالى', area: 'ديالى', q: 'ITACA ceramic Diyala' },
    { city: 'كربلاء', area: 'كربلاء', q: 'ITACA ceramic Karbala' }
  ],

  looks: { marble: 'رخامي', stone: 'حجري', wood: 'خشبي', cement: 'كونكريت', terrazzo: 'تيرازو' },
  finishes: { gloss: 'لامع', matte: 'مطفي', satin: 'ساتان' },
  uses: { floor: 'أرضيات', wall: 'جدران' },

  /* Demo catalog: model names, sizes and specs are examples, to be replaced with ITACA's real catalog. */
  tiles: [
    { id: 'calacatta-oro', name: 'Calacatta Oro', ar: 'كالاكاتا أورو', look: 'marble', uses: ['floor', 'wall'], sizes: ['120x120', '60x120', '80x160'], finishes: ['gloss', 'matte'], thick: 9, pei: 4, line: 'ستون كوليكشن',
      note: 'أبيض دافي بعروق ذهبية ورمادية، يكبّر المساحة ويعطيها فخامة هادية.',
      tex: { type: 'marble', base: '#f4efe7', base2: '#e9e1d6', vein: '#8d7a62', vein2: '#c9b48e', angle: 35, freq: 2.2, turb: 6.5, sharp: 26, va: 0.85, seed: 11 } },
    { id: 'statuario', name: 'Statuario Bianco', ar: 'ستاتواريو بيانكو', look: 'marble', uses: ['floor', 'wall'], sizes: ['60x120', '120x120', '60x60'], finishes: ['gloss', 'satin'], thick: 9, pei: 4, line: 'ستون كوليكشن',
      note: 'أبيض صافي بعروق رمادية عريضة، يليق بالصالات والحمامات الواسعة.',
      tex: { type: 'marble', base: '#f6f6f4', base2: '#ecebe8', vein: '#4a4d52', vein2: '#9a9ca0', angle: 60, freq: 1.4, turb: 8, sharp: 9, va: 1, seed: 23 } },
    { id: 'nero-marquina', name: 'Nero Marquina', ar: 'نيرو ماركينا', look: 'marble', uses: ['floor', 'wall'], sizes: ['60x120', '120x120'], finishes: ['gloss'], thick: 9, pei: 3, line: 'ستون كوليكشن',
      note: 'أسود عميق بخطوط بيضاء رفيعة، للجدار الرئيسي أو حمام بطابع ليلي.',
      tex: { type: 'marble', base: '#1c1c1e', base2: '#2a2a2c', vein: '#f1efea', vein2: '#8a898d', angle: 25, freq: 2.2, turb: 7, sharp: 16, va: 1, seed: 37 } },
    { id: 'rosa', name: 'Rosa Portogallo', ar: 'روزا بورتوغالو', look: 'marble', uses: ['wall', 'floor'], sizes: ['60x120', '30x60'], finishes: ['gloss', 'satin'], thick: 8, pei: 3, line: 'كولور كوليكشن',
      note: 'وردي ناعم بعروق فاتحة، لمسة جريئة لحمام أو زاوية ضيافة.',
      tex: { type: 'marble', base: '#e9c7c4', base2: '#ddb3b1', vein: '#f7ece8', vein2: '#b98587', angle: 40, freq: 2.4, turb: 7, sharp: 18, va: 0.75, seed: 41 } },
    { id: 'verde', name: 'Verde Alpi', ar: 'فيردي ألبي', look: 'marble', uses: ['wall'], sizes: ['60x120', '120x280'], finishes: ['gloss'], thick: 6, pei: 2, line: 'كولور كوليكشن',
      note: 'أخضر غامق بعروق بيضاء متشابكة، يلبس الجدار مثل قطعة فنية.',
      tex: { type: 'marble', base: '#1e3a33', base2: '#2b4c42', vein: '#e6eee8', vein2: '#7fa092', angle: 55, freq: 2.6, turb: 9, sharp: 10, va: 1, seed: 53 } },
    { id: 'onice', name: 'Onice Miele', ar: 'أونيكس ميلي', look: 'marble', uses: ['wall'], sizes: ['60x120', '120x280'], finishes: ['gloss'], thick: 6, pei: 2, line: 'لوكس كوليكشن',
      note: 'أونيكس عسلي بطبقات متموجة، يتوهج ويا الإضاءة الخلفية.',
      tex: { type: 'onyx', base: '#d9a564', base2: '#f1d6a6', vein: '#fff4de', vein2: '#ffe7b8', freq: 5, turb: 2.2, seed: 61 } },
    { id: 'travertino', name: 'Travertino Navona', ar: 'ترافرتينو نافونا', look: 'stone', uses: ['floor', 'wall'], sizes: ['60x120', '60x60', '30x60'], finishes: ['matte'], thick: 9, pei: 4, line: 'ناتشورال كوليكشن',
      note: 'ترافرتين بيج بخطوط أفقية ومسامات طبيعية، دافي ومريح للعين.',
      tex: { type: 'travertine', base: '#e3d4bd', base2: '#d0bc9d', vein: '#a48e6d', vein2: '#efe4d2', seed: 71 } },
    { id: 'pietra', name: 'Pietra Grigia', ar: 'بيترا غريجيا', look: 'stone', uses: ['floor'], sizes: ['60x60', '60x120', '120x120'], finishes: ['matte'], thick: 10, pei: 5, line: 'ناتشورال كوليكشن',
      note: 'حجر رمادي هادي بملمس طبيعي، يتحمل الحركة العالية والمداخل.',
      tex: { type: 'stone', base: '#a3a19c', base2: '#8c8a85', vein: '#d6d4cf', vein2: '#6f6d69', grain: 16, seed: 83 } },
    { id: 'cemento', name: 'Cemento Fumo', ar: 'تشيمنتو فومو', look: 'cement', uses: ['floor', 'wall'], sizes: ['60x60', '120x120', '60x120'], finishes: ['matte', 'satin'], thick: 9, pei: 4, line: 'اربن كوليكشن',
      note: 'رمادي دخاني بإحساس الكونكريت، للتصاميم المودرن والمطابخ المفتوحة.',
      tex: { type: 'stone', base: '#77736f', base2: '#615e5b', vein: '#9c9894', vein2: '#504d4a', grain: 9, seed: 97 } },
    { id: 'ardesia', name: 'Ardesia Blu', ar: 'أرديزيا بلو', look: 'stone', uses: ['wall', 'floor'], sizes: ['60x120', '120x280'], finishes: ['matte'], thick: 8, pei: 4, line: 'اربن كوليكشن',
      note: 'حجر أزرق مخضر غامق، مثل الجدار اللي يحب يطلع بتصاميم إيتاكا.',
      tex: { type: 'oxide', base: '#33494f', base2: '#284046', vein: '#45606a', vein2: '#1d3035', grain: 7, seed: 103 } },
    { id: 'ossido', name: 'Ossido Verde', ar: 'أوسيدو فيردي', look: 'cement', uses: ['wall'], sizes: ['60x120', '120x280'], finishes: ['matte'], thick: 8, pei: 3, line: 'آرت كوليكشن',
      note: 'أخضر نحاسي بلمسات صدأ، تأثير فني للجدران والكاونترات.',
      tex: { type: 'oxide', base: '#3f6b5e', base2: '#2f5649', vein: '#9a5a32', vein2: '#6c8f7c', grain: 10, seed: 113 } },
    { id: 'terrazzo', name: 'Terrazzo Veneziano', ar: 'تيرازو فينيسيانو', look: 'terrazzo', uses: ['floor', 'wall'], sizes: ['60x60', '60x120'], finishes: ['matte', 'satin'], thick: 9, pei: 4, line: 'آرت كوليكشن',
      note: 'خلفية فاتحة بحبيبات ملونة، مرح بدون ما يفقد الأناقة.',
      tex: { type: 'terrazzo', base: '#ece6dd', base2: '#e2d9cc', grain: 6, chips: ['#c9b7a3', '#8f8a86', '#d6a8a3', '#5b5552', '#e9dfd2', '#b4927a'], seed: 127 } },
    { id: 'rovere', name: 'Rovere Naturale', ar: 'روفيري ناتورالي', look: 'wood', uses: ['floor'], sizes: ['20x120', '20x160'], finishes: ['matte'], thick: 9, pei: 4, line: 'وود كوليكشن',
      note: 'سيراميك بشكل خشب البلوط الطبيعي، دفا الخشب وقوة السيراميك.',
      tex: { type: 'wood', base: '#c8a27a', base2: '#a8805a', vein: '#8a6443', vein2: '#6e4e34', freq: 22, turb: 9, grain: 12, seed: 131 } },
    { id: 'noce', name: 'Noce Scuro', ar: 'نوتشي سكورو', look: 'wood', uses: ['floor'], sizes: ['20x120', '20x160'], finishes: ['matte', 'satin'], thick: 9, pei: 4, line: 'وود كوليكشن',
      note: 'جوزي غامق بعروق واضحة، يليق بغرف النوم والمكاتب.',
      tex: { type: 'wood', base: '#6e4a33', base2: '#553525', vein: '#3e261a', vein2: '#2f1d14', freq: 18, turb: 10, grain: 10, seed: 149 } }
  ],

  /* m² in one box, demo values per size */
  box: { '60x60': 1.44, '60x120': 1.44, '120x120': 1.44, '80x160': 1.28, '30x60': 1.44, '120x280': 3.36, '20x120': 1.2, '20x160': 1.28 },

  faq: [
    { q: 'شنو الفرق بين اللامع والمطفي؟', a: 'اللامع يعكس الضوء ويخلي المكان يبين أوسع، وهو حلو للصالات والجدران. المطفي أهدأ ويقلل الانزلاق، فأحسن للحمامات والمداخل والمطابخ.' },
    { q: 'شلون أعرف كم كارتونة أحتاج؟', a: 'اكتب المساحة بالمتر المربع داخل صفحة أي موديل، والحاسبة تضيف ١٠٪ احتياط للقص وتطلعلك عدد الكراتين التقريبي.' },
    { q: 'أكدر أشوف القطعة قبل لا أشتري؟', a: 'أكيد، كل الموديلات معروضة بفروعنا بالحجم الحقيقي. اختار الموديل من الموقع وتعال للفرع الأقرب حتى تشوفه وتلمسه بإيدك.' },
    { q: 'يتوفر عدكم تقسيط؟', a: 'تفاصيل العروض والتقسيط تتغير، راسلنا على إنستغرام وراح نبلغك بآخر عرض متوفر بفرعك.' }
  ]
};
