/* كل محتوى الموقع هنا: غيّر النصوص والأرقام والسجاد من هذا الملف
   demo: true يعني معلومة تجريبية لازم تتأكد من الماس قبل النشر الرسمي
   لإضافة صورة حقيقية لأي سجادة: img: 'images/carpets/اسم.webp' */
window.SITE = {
  name: 'سجاد الماس كاشان',
  nameEn: 'ALMAS KASHAN CARPET',
  tagline: 'حكايةٌ من تراثِ إيران العريق',
  whatsapp: '9647869993335',
  phoneShow: '+964 786 999 3335',
  instagram: 'https://www.instagram.com/sejadalmas/',
  igHandle: 'sejadalmas',
  facebookName: 'sejad almas',
  followers: '43.8K',
  posts: '418',
  branch: 'فرع العراق: محافظة النجف الأشرف، شارع جامعة سلام',
  hours: 'متوفرين على مدار اليوم بالواتساب',
  mapQuery: 'سجاد الماس كاشان النجف شارع جامعة سلام',

  /* درجات الشانه: الأرقام تقريبية للعرض (demo) */
  grades: [
    { reed: 700,  density: 2550, colors: 8,  cell: 18, note: 'خيار عملي للاستعمال اليومي والغرف الكثيرة الحركة.' },
    { reed: 1000, density: 3000, colors: 10, cell: 14, note: 'توازن حلو بين الدقة والسعر، نقشة واضحة وناعمة.' },
    { reed: 1200, density: 3600, colors: 12, cell: 11, note: 'تفاصيل أدق وألوان أكثر، تنفع للمجالس والضيوف.' },
    { reed: 1500, density: 4500, colors: 14, cell: 8,  note: 'أعلى دقة بالمجموعة، نقشة تقرب من اليدوي ولمعة واضحة.' }
  ],

  /* المجموعة: أسماء وتفاصيل تجريبية (demo) تتبدل بمنتجات الماس الحقيقية */
  carpets: [
    { id: 'toranj-malaki', name: 'ترنج ملكي', en: 'Royal Toranj', design: 'medallion', pal: 'royal', seed: 11, reed: 1500, sizes: ['6 م', '9 م', '12 م'], cat: 'medallion', story: 'ترنج كاشاني كلاسيكي بقلب أحمر وحاشية كحلية، روح البيت العراقي الأصيل.', demo: true },
    { id: 'aaj-kashan', name: 'عاج كاشان', en: 'Ivory Kashan', design: 'medallion', pal: 'ivory', seed: 12, reed: 1500, sizes: ['6 م', '9 م', '12 م'], cat: 'medallion', silk: true, story: 'كريمي وذهبي بلمعة حريرية، يناسب الصالات الفاتحة والديكور الحديث.', demo: true },
    { id: 'afshan-layl', name: 'أفشان الليل', en: 'Night Afshan', design: 'afshan', pal: 'indigo', seed: 13, reed: 1200, sizes: ['6 م', '9 م', '12 م'], cat: 'afshan', story: 'نقشة منثورة على كحلي غامق، بدون ترنج، تتوزع الورود على كل السجادة.', demo: true },
    { id: 'mihrab-firouz', name: 'محراب فيروزي', en: 'Turquoise Mihrab', design: 'mihrab', pal: 'turq', seed: 14, reed: 1200, sizes: ['سجادة صلاة', '1.5 م', '2 م'], cat: 'mihrab', story: 'سجادة صلاة بقوس وقنديل، فيروزي وذهبي، تنفع هدية وللمساجد والحسينيات.', demo: true },
    { id: 'shajarat-almas', name: 'شجرة الماس', en: 'Tree of Life', design: 'tree', pal: 'noir', seed: 15, reed: 1500, sizes: ['6 م', '9 م'], cat: 'tree', story: 'شجرة الحياة تطلع من مزهرية، أسود وذهبي وأحمر بنفس ألوان الماس.', demo: true },
    { id: 'kahraman', name: 'كهرمان', en: 'Amber', design: 'medallion', pal: 'gold', seed: 16, reed: 1000, sizes: ['6 م', '9 م', '12 م'], cat: 'medallion', story: 'ذهبي دافي بترنج كريمي، يدفّي المجلس ويكمل الخشب والإضاءة الصفراء.', demo: true },
    { id: 'gul-sham', name: 'ورد شامي', en: 'Damask Rose', design: 'afshan', pal: 'blush', seed: 17, reed: 1000, sizes: ['6 م', '9 م'], cat: 'afshan', story: 'وردي هادئ بنقوش البوتة، يناسب غرف النوم والبنات.', demo: true },
    { id: 'mihrab-ahmar', name: 'محراب الأصالة', en: 'Heritage Mihrab', design: 'mihrab', pal: 'royal', seed: 18, reed: 1500, sizes: ['سجادة صلاة', '1.5 م'], cat: 'mihrab', story: 'سجادة صلاة حمراء وكحلية بخطوط قوية، تعيش سنين.', demo: true }
  ],

  cats: [
    { id: 'all', label: 'الكل' },
    { id: 'medallion', label: 'ترنج' },
    { id: 'afshan', label: 'أفشان' },
    { id: 'mihrab', label: 'سجاد صلاة' },
    { id: 'tree', label: 'شجرة الحياة' }
  ],

  /* اللوحات المنسوجة: رسوم تجريبية تتبدل بصور لوحات الماس */
  tableaux: [
    { id: 'birds', name: 'طيور الربيع', size: '60 × 90 سم', demo: true },
    { id: 'vase', name: 'مزهرية كاشان', size: '70 × 100 سم', demo: true },
    { id: 'land', name: 'غروب الجبال', size: '60 × 120 سم', demo: true }
  ],

  steps: [
    { t: 'النقشة', d: 'التصميم ينرسم مربع مربع، كل مربع عقدة بلون محدد.' },
    { t: 'الخيوط والصبغ', d: 'خيوط مختارة وألوان ثابتة ما تبهت مع الغسل والشمس.' },
    { t: 'النسج', d: 'النول ينسج صف بعد صف بشانه عالية حتى تطلع النقشة واضحة.' },
    { t: 'الغسل والتشطيب', d: 'غسل وكي وقص وبر متساوي، وفحص كل سجادة قبل التغليف.' },
    { t: 'لبيتك بالنجف', d: 'تختارها بالمعرض أو بالواتساب، وتوصلك مع ضمانها.' }
  ],

  care: [
    { t: 'الكنس', d: 'اكنسها باتجاه الوبر مرة أو مرتين بالأسبوع، بدون فرشاة دوّارة قوية.' },
    { t: 'البقع', d: 'نشّف البقعة بقطعة بيضاء بدون فرك، وبعدين ماء بارد وقليل صابون.' },
    { t: 'التدوير', d: 'دوّرها كل ست شهور حتى ينتوزع المشي والشمس بالتساوي.' },
    { t: 'الغسل', d: 'غسيل كامل مرة بالسنة عند مختص، ولا تنشرها بشمس مباشرة طويلة.' }
  ]
};
