// كل محتوى الموقع في مكان واحد. عدّل هنا ثم شغّل: node tools/build.mjs

export const px = (id, w = 1600) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}`;

// بيانات التواصل الرسمية — منقولة من hululeg.com
export const site = {
  name: 'حلول',
  tagline: 'حلول أبعد من المتوقع',
  phone: '+20 106 100 1368',
  phoneHref: 'tel:+201061001368',
  email: 'info@hululeg.com',
  branches: [
    {
      key: 'eg',
      name: { ar: 'مصر', en: 'Egypt' },
      address: { ar: '٧ ش عبدالرحمن حسين، الدقي', en: '7 Abdelrahman Hussein St., Dokki' },
      phones: [
        { label: '+20 106 100 1368', href: 'tel:+201061001368' },
        { label: '+20 106 100 1515', href: 'tel:+201061001515' },
      ],
      email: 'info@hululeg.com',
      whatsapp: 'https://wa.me/201061001368',
    },
    {
      key: 'sa',
      name: { ar: 'السعودية', en: 'Saudi Arabia' },
      address: { ar: 'جدة - حي الشرفية - طريق الملك فهد', en: 'Jeddah, Al-Sharafiyah District, King Fahd Road' },
      phones: [{ label: '+966 56 161 1117', href: 'tel:+966561611117' }],
      email: 'info@hololnet.com',
      whatsapp: 'https://wa.me/966561611117',
    },
  ],
  social: [
    { name: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61560764363862', icon: 'facebook' },
    { name: 'Instagram', href: 'https://www.instagram.com/hululegypt/', icon: 'instagram' },
    { name: 'LinkedIn', href: 'https://www.linkedin.com/company/hulul-eg-%D8%AD%D9%84%D9%88%D9%84-%D9%84%D9%84%D8%AA%D8%B3%D9%88%D9%8A%D9%82/', icon: 'linkedin' },
    { name: 'YouTube', href: 'https://www.youtube.com/@HululAgency/', icon: 'youtube' },
  ],
};

// شعارات الشركاء — منقولة من hululeg.com (assets/img/partners)
export const partners = [
  { file: 'partner-1.webp', name: 'Dalia El Haggar', href: 'https://daliaelhaggar.com/en' },
  { file: 'partner-2.webp', name: 'ACDelco', href: 'https://acdelco.e1s.me/en' },
  { file: 'partner-3.webp', name: 'EPD Egy Plan Developments', href: 'https://epd.e1s.me/en' },
  { file: 'partner-4.webp', name: 'Tetra Pharma', href: 'https://tetrapharma-eg.com/en' },
  { file: 'partner-5.webp', name: 'Shorbagy Oasis', href: 'https://shorbagyoasis.com/ar' },
  { file: 'partner-6.webp', name: 'Lokmet Balady', href: '', color: true },
  { file: 'partner-7.webp', name: 'Ekram Mosineen', href: 'https://ekrammosineen.org.sa/ar' },
  { file: 'partner-8.webp', name: 'District 4 Developments', href: '' },
];

export const heroMedia = {
  poster: px(8088396, 1920),
  desktop: 'https://videos.pexels.com/video-files/9808528/9808528-hd_1366_720_25fps.mp4',
  mobile: 'https://videos.pexels.com/video-files/9808528/9808528-sd_960_506_25fps.mp4',
};

export const nav = [
  { label: 'الرئيسية', href: 'index.html', key: 'home' },
  { label: 'من نحن', href: 'about.html', key: 'about' },
  { label: 'خدماتنا', href: 'services.html', key: 'services' },
  { label: 'أعمالنا', href: 'work.html', key: 'work' },
  { label: 'المدونة', href: 'blog.html', key: 'blog' },
  { label: 'تواصل معنا', href: 'contact.html', key: 'contact' },
];

export const services = [
  {
    slug: 'strategy',
    ar: 'الاستراتيجية والاستشارات التسويقية',
    en: 'Marketing Strategy & Consultancy',
    img: 7693745,
    short: 'نبدأ بفهم مشروعك والسوق والجمهور، ونحدد الفرص والتحديات. نضع استراتيجية واضحة تساعدك تاخد قرارات أذكى وتحقق أهدافك.',
    intro: 'كل قرار تسويقي ناجح يبدأ بفهم واضح. نساعدك تفهم السوق وتحدد فرص النمو، من خلال استراتيجيات مبنية على البحث والتحليل وتخطيط واضح لأهدافك.',
    items: [
      'إعداد الاستراتيجيات والخطط التسويقية.',
      'أبحاث السوق وتحليل المنافسين.',
      'تحليل الجمهور المستهدف وبناء Buyer Personas.',
      'تحديد مكانة العلامة التجارية في السوق.',
      'الاستشارات والتقييم التسويقي.',
    ],
    cta: 'ابدأ التخطيط لنجاحك',
  },
  {
    slug: 'branding',
    ar: 'بناء الهوية التجارية',
    en: 'Branding & Identity',
    img: 7598021,
    short: 'نبني هوية تعبر عن شخصية علامتك وتخليها مميزة وسط المنافسين. من الاسم والشعار إلى الألوان والخطوط والتطبيقات البصرية.',
    intro: 'الهوية مش مجرد شعار أو ألوان، لكنها الطريقة اللي الناس بتشوف وتحس بيها علامتك. نبني هوية متكاملة تعكس شخصيتها وتساعدها تتميز وتترك انطباعًا واضحًا لدى جمهورها.',
    items: [
      'استراتيجية وتسمية العلامة التجارية.',
      'تصميم الشعارات والهوية البصرية.',
      'إعداد دليل الهوية واستخداماتها.',
      'صياغة الرسائل ونبرة التواصل.',
      'تطوير وإعادة بناء الهوية التجارية.',
    ],
    cta: 'ابنِ هوية تترك أثرًا',
  },
  {
    slug: 'digital-marketing',
    ar: 'التسويق الرقمي',
    en: 'Digital Marketing',
    img: 7109316,
    short: 'نوصل علامتك للجمهور المناسب من خلال خطط تسويقية مدروسة. ندير الحملات الإعلانية ونحلل الأداء لتحسين النتائج باستمرار.',
    intro: 'مش الهدف مجرد الوصول لعدد أكبر من الناس، لكن الوصول للجمهور المناسب في الوقت المناسب. نخطط وننفذ حملات رقمية تساعد علامتك على جذب العملاء وتحقيق نتائج قابلة للقياس.',
    items: [
      'إعلانات منصات التواصل الاجتماعي (Meta, TikTok, LinkedIn).',
      'إعلانات Google وYouTube.',
      'تحسين محركات البحث SEO.',
      'جذب العملاء المحتملين وإعادة الاستهداف.',
      'التسويق بالبريد الإلكتروني والأتمتة.',
      'تحسين معدلات التحويل.',
      'تحليل الأداء وإعداد التقارير.',
    ],
    cta: 'طوّر نتائجك الرقمية',
  },
  {
    slug: 'social-media',
    ar: 'إدارة منصات التواصل الاجتماعي',
    en: 'Social Media Management',
    img: 13929769,
    short: 'نبني حضورًا رقميًا يعكس هوية علامتك ويتفاعل مع جمهورك. من التخطيط وكتابة المحتوى إلى التصميم والنشر وإدارة الحسابات.',
    intro: 'الحضور القوي على السوشيال ميديا محتاج أكثر من مجرد نشر محتوى. بنبني استراتيجية تواصل تعكس شخصية علامتك، وتقدم محتوى مناسب لجمهورك، وتساعدك تحافظ على حضور مستمر ومؤثر.',
    items: [
      'إعداد استراتيجية وخطة المحتوى.',
      'كتابة المحتوى والكابشنز.',
      'تصميم المنشورات والقصص والإعلانات.',
      'إنتاج وإدارة محتوى Reels.',
      'إدارة الحسابات والتفاعل والرسائل.',
      'متابعة الأداء وتحليل النتائج.',
    ],
    cta: 'ابنِ حضورك الرقمي',
  },
  {
    slug: 'content-production',
    ar: 'صناعة المحتوى والإنتاج الإعلامي',
    en: 'Content Creation & Media Production',
    img: 29043652,
    short: 'نحوّل أفكارك إلى صور وفيديوهات ومحتوى يحكي قصة علامتك. نقدم إنتاجًا إبداعيًا يناسب منصاتك ويجذب انتباه جمهورك.',
    intro: 'كل علامة عندها قصة تستحق إنها تتحكي بشكل مميز. نحول الأفكار إلى محتوى بصري وإبداعي يعبر عن علامتك ويجذب انتباه جمهورك.',
    items: [
      'التوجيه الإبداعي وكتابة السيناريوهات.',
      'التصوير الفوتوغرافي وتصوير الفيديو.',
      'إنتاج الإعلانات والفيديوهات التجارية.',
      'المونتاج والموشن جرافيك.',
      'الرسوم المتحركة.',
      'تصوير المنتجات والمحتوى المؤسسي.',
    ],
    cta: 'خلّي فكرتك تظهر',
  },
  {
    slug: 'web-development',
    ar: 'تطوير المواقع الإلكترونية',
    en: 'Website Development',
    img: 36747234,
    short: 'نصمم ونطور مواقع تجمع بين الشكل الاحترافي وسهولة الاستخدام، وتقدم لعملائك تجربة رقمية تساعدهم يتعرفوا على خدماتك ويتواصلوا معاك.',
    intro: 'موقعك الإلكتروني هو واجهتك الرقمية الأولى. نصمم ونطور مواقع احترافية تجمع بين التصميم الجذاب وسهولة الاستخدام، وتساعد أعمالك على النمو رقميًا.',
    items: [
      'تخطيط وتصميم تجربة وواجهات المستخدم UI/UX.',
      'تصميم وتطوير مواقع الشركات.',
      'تصميم وتطوير المتاجر الإلكترونية.',
      'تصميم صفحات الهبوط Landing Pages.',
      'كتابة محتوى المواقع وتحسين محركات البحث.',
      'الصيانة والتحديثات والدعم الفني.',
    ],
    cta: 'ابدأ حضورك الرقمي',
  },
  {
    slug: 'apps',
    ar: 'تطوير التطبيقات والحلول التقنية',
    en: 'Apps & Technical Solutions',
    img: 11780441,
    short: 'نطور تطبيقات وأنظمة تقنية تناسب طبيعة عملك واحتياجاته، وتساعدك تطور خدماتك وتدير أعمالك بكفاءة أكبر.',
    intro: 'التكنولوجيا المناسبة تقدر تغير طريقة إدارة أعمالك وتقديم خدماتك. نطور تطبيقات وأنظمة تقنية مخصصة تساعد الشركات على تحسين عملياتها وتقديم خدمات أكثر كفاءة.',
    items: [
      'تطوير تطبيقات الهواتف iOS & Android.',
      'تطوير تطبيقات الويب.',
      'تطوير البرامج والأنظمة المخصصة.',
      'ربط الأنظمة والتطبيقات المختلفة.',
      'الدعم الفني والصيانة والتحديثات.',
    ],
    cta: 'طوّر أعمالك بالتكنولوجيا',
  },
  {
    slug: 'ai-solutions',
    ar: 'حلول الذكاء الاصطناعي',
    en: 'AI Solutions',
    img: 16323581,
    short: 'نوظف تقنيات الذكاء الاصطناعي في صناعة محتوى وتجارب وحلول مبتكرة، من فيديوهات AI إلى أدوات مخصصة تساعدك تستكشف إمكانيات جديدة.',
    intro: 'الذكاء الاصطناعي بيفتح أبواب جديدة للإبداع والتطور. نوظف تقنياته في صناعة محتوى وتجارب وحلول مبتكرة تساعد علامتك تستفيد من إمكانيات التكنولوجيا بشكل عملي.',
    items: [
      'إنتاج فيديوهات وإعلانات بالذكاء الاصطناعي.',
      'إنشاء الصور والمشاهد والشخصيات الافتراضية.',
      'التعليق الصوتي والمحتوى المدعوم بالـ AI.',
      'تطوير Chatbots لخدمة العملاء.',
      'أتمتة المهام والعمليات.',
      'حلول ذكاء اصطناعي مخصصة.',
    ],
    cta: 'اكتشف إمكانيات الذكاء الاصطناعي',
  },
  {
    slug: 'influencer-marketing',
    ar: 'التسويق عبر المؤثرين',
    en: 'Influencer Marketing',
    img: 13929323,
    short: 'نختار المؤثرين المناسبين لطبيعة علامتك وجمهورك المستهدف، ونبني حملات تعزز الثقة وتوسع انتشارك وتدعم أهدافك التسويقية.',
    intro: 'التأثير الحقيقي مش مرتبط بعدد المتابعين فقط، لكنه بالثقة والتواصل مع الجمهور المناسب. نساعد علامتك تتواصل مع جمهورها من خلال اختيار المؤثرين المناسبين وإدارة حملات تحقق انتشارًا وتأثيرًا.',
    items: [
      'البحث واختيار المؤثرين.',
      'إعداد استراتيجيات الحملات.',
      'التواصل والتفاوض وإدارة التعاون.',
      'تنسيق المحتوى والحملات الإعلانية.',
      'حملات UGC ومحتوى المستخدمين.',
      'قياس النتائج وتحليل الأداء.',
    ],
    cta: 'وصل رسالتك للجمهور المناسب',
  },
  {
    slug: 'crm',
    ar: 'أنظمة إدارة علاقات العملاء',
    en: 'CRM Solutions',
    img: 7709196,
    short: 'نساعدك تنظم بيانات العملاء وتتابع رحلة كل عميل بسهولة، من أول تواصل لحد إتمام البيع وبناء علاقة مستمرة معاه.',
    intro: 'العلاقة مع العميل لا تنتهي عند أول تواصل. نساعدك تنظم بيانات العملاء وتدير رحلة العميل والمبيعات من أول تواصل وحتى ما بعد البيع، من خلال حلول تساعد فريقك يشتغل بكفاءة أكبر.',
    items: [
      'استشارات واختيار نظام CRM المناسب.',
      'إعداد وتهيئة النظام.',
      'إدارة بيانات العملاء والعملاء المحتملين.',
      'تنظيم مراحل المبيعات والمتابعة.',
      'أتمتة إجراءات العمل.',
      'ربط الأنظمة والتدريب والدعم الفني.',
    ],
    cta: 'نظّم علاقاتك مع عملائك',
  },
];

export const workCategories = [
  { key: 'branding', label: 'الهوية التجارية' },
  { key: 'digital', label: 'التسويق الرقمي' },
  { key: 'social', label: 'إدارة السوشيال ميديا' },
  { key: 'production', label: 'صناعة المحتوى والإنتاج' },
  { key: 'web', label: 'المواقع والتطبيقات' },
  { key: 'other', label: 'حلول أخرى' },
];

// أعمال تعرض الخدمات العشرة (صور وفيديوهات حقيقية من Pexels) — تُستبدل بأعمال حلول مع الوقت
// svc = الخدمة (من services)، والتصنيف في الفلتر بيتحدد من الخدمة
const PV = (f) => `https://videos.pexels.com/video-files/${f}.mp4`;
export const svcCategory = {
  strategy: 'other', branding: 'branding', 'digital-marketing': 'digital', 'social-media': 'social',
  'content-production': 'production', 'web-development': 'web', apps: 'web', 'ai-solutions': 'other',
  'influencer-marketing': 'social', crm: 'other',
};
export const work = [
  { svc: 'branding', type: 'video', src: PV('5475072/5475072-sd_540_960_30fps'), ar: 'تصميم شعار وهوية بصرية لعلامة ناشئة', en: 'Logo and visual identity for a startup brand' },
  { svc: 'content-production', type: 'video', src: PV('9810703/9810703-sd_960_506_25fps'), ar: 'فيلم إعلاني لإطلاق منتج جديد', en: 'Launch commercial for a new product' },
  { svc: 'web-development', type: 'video', src: PV('7308093/7308093-sd_960_540_24fps'), ar: 'تصميم وتطوير متجر إلكتروني', en: 'E-commerce store design and development' },
  { svc: 'social-media', type: 'video', src: PV('9384672/9384672-sd_540_960_24fps'), ar: 'إنتاج Reels شهري وإدارة الحسابات', en: 'Monthly Reels production and account management' },
  { svc: 'strategy', type: 'image', img: 7598015, ar: 'استراتيجية تسويق لإطلاق علامة عقارية', en: 'Launch marketing strategy for a real estate brand' },
  { svc: 'digital-marketing', type: 'video', src: PV('8937986/8937986-sd_540_960_30fps'), ar: 'حملة إعلانية وصفحة هبوط لجذب عملاء محتملين', en: 'Ad campaign and landing page for lead generation' },
  { svc: 'content-production', type: 'video', src: PV('8100342/8100342-sd_960_506_25fps'), ar: 'مونتاج وموشن جرافيك لحملة إعلانية', en: 'Editing and motion graphics for an ad campaign' },
  { svc: 'influencer-marketing', type: 'image', img: 6593731, ar: 'حملة مع صُنّاع محتوى لعلامة عناية', en: 'Creator campaign for a personal care brand' },
  { svc: 'apps', type: 'image', img: 969462, ar: 'تطبيق حجز ومتابعة لخدمات العملاء', en: 'Booking and follow-up app for customer services' },
  { svc: 'crm', type: 'image', img: 7582627, ar: 'تنظيم مسار المبيعات وربط نظام CRM', en: 'Sales pipeline setup and CRM integration' },
  { svc: 'branding', type: 'image', img: 7661590, ar: 'إعادة بناء هوية علامة تقنية', en: 'Rebrand for a technology company' },
  { svc: 'ai-solutions', type: 'image', img: 5125366, ar: 'أتمتة الردود ومتابعة طلبات العملاء', en: 'Automated replies and customer request follow-up' },
  { svc: 'content-production', type: 'video', src: PV('5499091/5499091-sd_960_540_25fps'), ar: 'تصوير محتوى مؤسسي في الاستوديو', en: 'Corporate content shoot in the studio' },
  { svc: 'social-media', type: 'image', img: 13929970, ar: 'خطة محتوى وتصميمات لعلامة أزياء', en: 'Content plan and designs for a fashion brand' },
  { svc: 'web-development', type: 'image', img: 326514, ar: 'موقع شركة متعدد اللغات', en: 'Multilingual corporate website' },
  { svc: 'content-production', type: 'image', img: 8981847, ar: 'تصوير منتجات ومحتوى مؤسسي', en: 'Product and corporate photography' },
];

export const numbers = [
  { value: 1256, prefix: '+', suffix: '', label: 'علامة تجارية' },
  { value: 90, prefix: '', suffix: '%', label: 'رضا العملاء' },
  { value: 10, prefix: '+', suffix: '', label: 'سنوات خبرة' },
];

export const method = [
  { t: 'الاكتشاف والبحث', d: 'نفهم السوق والجمهور والمنافسين، ونكتشف نقاط القوة والفرص.' },
  { t: 'فهم العلامة التجارية', d: 'نتعمق في شخصية البراند ورؤيته وأهدافه، ونحدد ما يميزه.' },
  { t: 'الاستراتيجية والتخطيط', d: 'نحدد التوجه المناسب والرسائل الأساسية، ونرسم خطة واضحة للتنفيذ.' },
  { t: 'الهوية والإبداع', d: 'نبني هوية بصرية متكاملة تعكس شخصية البراند وتوحد حضوره.' },
  { t: 'المحتوى والتصميم', d: 'نصنع محتوى إبداعيًا وتصميمات توصل الرسالة وتجذب الجمهور.' },
  { t: 'التنفيذ والتطوير', d: 'نطلق الحلول، ونقيس الأداء، ونطور باستمرار لتحقيق نتائج أفضل.' },
];

export const why = [
  { t: 'فهم عميق للأعمال', d: 'ندرس طبيعة مشروعك واحتياجاته قبل ما نقترح أي حل، عشان تكون قراراتنا مبنية على فهم حقيقي.' },
  { t: 'خبرة في أسواق متعددة', d: 'خبرتنا في السوق السعودي والخليجي تمنحنا فهمًا أوسع لاختلاف الأسواق والجمهور واحتياجاته.' },
  { t: 'خدمات متكاملة', d: 'نجمع الاستراتيجية والإبداع والتسويق والتكنولوجيا تحت رؤية واحدة، لتكون كل خطواتك مترابطة.' },
  { t: 'تفكير استراتيجي', d: 'ما بنبدأش بالتنفيذ قبل ما نحدد الهدف والطريق الأنسب للوصول له.' },
  { t: 'إبداع مدعوم بالتكنولوجيا', d: 'نمزج الأفكار الإبداعية بأحدث الأدوات والتقنيات لتقديم حلول تواكب تطور السوق.' },
  { t: 'شراكة وتطوير مستمر', d: 'نؤمن إن النجاح مش خطوة واحدة، لكن رحلة من المتابعة والتحليل والتطوير المستمر.' },
];

// صور خلفيات رؤوس الصفحات (Pexels)
export const pageImages = {
  about: 7984480,
  services: 4623109,
  work: 10395639,
  case: 7598015,
  contact: 8939095,
  start: 23496667,
  legal: 39190477,
  blog: 7109316,
};

// آراء العملاء مربوطة بشعارات الشركاء والأعمال الحقيقية اللي اتنفذت لهم.
// quote فاضي = بانتظار نص العميل الحقيقي بعد موافقته (ما بنكتبش كلام على لسان عميل).
export const testimonials = [
  { logo: 'partner-3.webp', name: 'EPD Egy Plan Developments', quote: { ar: '', en: '' },
    work: { ar: 'هوية بصرية · تصميمات سوشيال ميديا · فيديو ترويجي · موقع إلكتروني', en: 'Brand identity · Social media designs · Promo video · Website' } },
  { logo: 'partner-5.webp', name: { ar: 'واحة الشوربجي', en: 'El Shorbagy Oasis' }, quote: { ar: '', en: '' },
    work: { ar: 'تصميم وتطوير الموقع · فيديو ترويجي', en: 'Website design & development · Promo video' } },
  { logo: 'partner-2.webp', name: 'AC Delco Service Center', quote: { ar: '', en: '' },
    work: { ar: 'تصميم وتطوير الموقع · لافتات مركز الخدمة', en: 'Website design & development · Service center signage' } },
  { logo: 'partner-4.webp', name: 'Tetra Pharma', quote: { ar: '', en: '' },
    work: { ar: 'تصميم وتطوير الموقع', en: 'Website design & development' } },
  { logo: 'partner-1.webp', name: 'Dalia El-Haggar Florist', quote: { ar: '', en: '' },
    work: { ar: 'فيديو ترويجي · تصميم وتطوير الموقع', en: 'Promo video · Website design & development' } },
  { logo: 'partner-6.webp', name: { ar: 'مطعم لقمة بلدي', en: 'Lokmet Balady Restaurant' }, quote: { ar: '', en: '' }, color: true,
    work: { ar: 'فيديو ترويجي', en: 'Promo video' } },
  { logo: 'partner-8.webp', name: 'District 4 Developments', quote: { ar: '', en: '' },
    work: { ar: 'تصميمات سوشيال ميديا · فيديو ترويجي', en: 'Social media designs · Promo video' } },
];
