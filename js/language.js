(() => {
  const arabic = new Map(Object.entries({
    'Mohammad Altonji': 'محمد التونجي',
    'Mohammad Altonji — home': 'محمد التونجي — الصفحة الرئيسية',
    'Mohammad Altonji — Software Developer': 'محمد التونجي — مطوّر برمجيات',
    'Skip to content': 'تخطَّ إلى المحتوى',
    'Primary': 'التنقّل الرئيسي',
    'About': 'نبذة',
    'Now': 'أعمل حاليًا على',
    'Work': 'المشاريع',
    'Projects': 'المشاريع',
    'Experience': 'الخبرة',
    'Stack': 'التقنيات',
    'Education': 'التعليم',
    'Contact': 'التواصل',
    'Search': 'بحث',
    'Menu': 'القائمة',
    'Open command menu': 'افتح قائمة الأوامر',
    'Command menu': 'قائمة الأوامر',
    '00 // SOFTWARE DEVELOPER — DAMASCUS, SY': '٠٠ // مطوّر برمجيات — دمشق، سوريا',
    'Fast back-ends.': 'أطوّر أنظمة خلفية سريعة.',
    'Shipped products.': 'وأُطلق منتجات رقمية.',
    'Fast back-ends. Shipped products.': 'أطوّر أنظمة خلفية سريعة وأُطلق منتجات رقمية.',
    'Full-stack developer focused on backend systems.': 'مطوّر برمجيات متكامل أركّز على الأنظمة الخلفية.',
    'At DataMed, I made a core search API': 'في DataMed، حسّنت أداء واجهة برمجة البحث الأساسية',
    '45× faster.': 'فأصبحت أسرع بـ٤٥ ضعفًا.',
    'I currently work with the HOPEX team.': 'أعمل حاليًا مع فريق HOPEX.',
    'See the work': 'تصفّح المشاريع',
    'Read the search case study': 'اقرأ دراسة حالة تحسين البحث',
    'Link to this case study': 'رابط دراسة الحالة',
    'Contact and profiles': 'التواصل والحسابات',
    'Email': 'البريد الإلكتروني',
    'Copy email address': 'نسخ البريد الإلكتروني',
    'Copied ✓': 'تم النسخ ✓',
    'Résumé': 'السيرة الذاتية',
    'View / PDF': 'عرض / PDF',
    'View résumé': 'عرض السيرة الذاتية',
    'Download PDF': 'تنزيل PDF',
    'System status': 'حالة العمل',
    'SYS / STATUS': 'الحالة',
    'ONLINE': 'متاح',
    'Status': 'الحالة',
    'Role': 'الدور',
    'Open to opportunities': 'متاح لفرص عمل جديدة',
    'Location': 'الموقع',
    'Damascus, SY · remote OK': 'دمشق، سوريا · متاح للعمل عن بُعد',
    'Local time': 'التوقيت المحلي',
    'Web Developer': 'مطوّر ويب',
    'Web Developer ·': 'مطوّر ويب ·',
    'Web Developer · HOPEX': 'مطوّر ويب · HOPEX',
    'Web & mobile products for clients.': 'منتجات ويب وتطبيقات جوّال للعملاء.',
    'HOPEX · Damascus': 'HOPEX · دمشق',
    'Database to API to screen — I own the whole path, and I measure the result.': 'أعمل على تطوير المنتج من قاعدة البيانات وواجهات البرمجة إلى واجهة المستخدم، وأقيس أثر التغييرات التي أنفّذها.',
    'years building': 'سنوات خبرة في التطوير',
    'faster search API': 'زيادة سرعة واجهة البحث',
    'projects': 'مشاريع',
    'teams': 'فرق',
    'CURRENT': 'حالياً',
    'Current': 'حالياً',
    'PROJECT / 01': 'مشروع / ٠١',
    'BUILD / 02': 'مشروع / ٠٢',
    'STUDY': 'الدراسة',
    'Roya Institute System': 'نظام معهد رؤية',
    'Students, courses, operations.': 'إدارة سجلات الطلاب والدورات والشؤون الإدارية.',
    'Bilingual coupon platform.': 'منصّة قسائم خصم بالعربية والإنجليزية.',
    'B.Sc. Management Information Systems': 'بكالوريوس نظم المعلومات الإدارية',
    'Bachelor of Management Information Systems (MIS)': 'بكالوريوس نظم المعلومات الإدارية',
    'Damascus University · 2024 – now': 'جامعة دمشق · ٢٠٢٤ – الآن',
    'Damascus University': 'جامعة دمشق',
    'Diploma in Programming Engineering': 'دبلوم في هندسة البرمجيات',
    'Technical Computer College': 'المعهد التقاني للحاسوب',
    'Open one. Flip to Architecture.': 'افتح أي مشروع للاطّلاع على تفاصيله ومخطّط بنيته التقنية.',
    'Diagrams are simplified from the real stack.': 'تعرض المخطّطات البنية التقنية لكل مشروع بصورة مبسّطة.',
    'daily use': 'استخدام يومي',
    'In daily use': 'قيد الاستخدام اليومي',
    '2024 — now': '٢٠٢٤ – الآن',
    "Let's build": 'لنعمل',
    'something.': 'معًا.',
    'Phone': 'الهاتف',
    'Name': 'الاسم',
    'Message': 'الرسالة',
    'Jane Doe': 'الاسم الكامل',
    'Role or project, in a few lines…': 'أخبرني باختصار عن فرصة العمل أو المشروع…',
    'Send': 'إرسال الرسالة',
    'Top': 'إلى الأعلى',
    'Jump to…': 'انتقل إلى…',
    'Search commands': 'ابحث عن أمر',
    'navigate': 'تنقّل',
    'select': 'اختيار',
    'Overview': 'نظرة عامة',
    'Architecture': 'البنية التقنية',
    'System flow diagram': 'مخطّط تدفّق النظام',
    'Client': 'العميل',
    'Period': 'الفترة',
    'Building now': 'قيد التطوير',
    'Frontend code on GitHub': 'شيفرة الواجهة الأمامية على GitHub',
    'I redesigned the core search queries and added PostgreSQL indexes.': 'أعدت تصميم استعلامات البحث الأساسية وأضفت فهارس في PostgreSQL.',
    'I integrated Elasticsearch and GDAL for location-based search.': 'دمجت Elasticsearch وGDAL لدعم البحث حسب الموقع الجغرافي.',
    'I standardized deployments across environments with Docker and Git-based CI/CD.': 'وحّدت خطوات النشر بين البيئات باستخدام Docker وخطوط CI/CD المعتمدة على Git.',
    'Search performance': 'أداء البحث',
    'The reported 45× improvement applies to the core search API. Before-and-after timings and benchmark conditions are unavailable here.': 'ينطبق التحسّن المبلّغ عنه، والبالغ ٤٥ ضعفًا، على واجهة البحث الأساسية. لا تتوفّر هنا أزمنة الاستجابة قبل التحسين وبعده أو ظروف القياس.',
    'From claim to redemption': 'من الحصول على القسيمة إلى استخدامها',
    'As a full-stack developer, I worked on the coupon claim and redemption flows. The claim is designed to return the same result on retry. For redemption, staff validate the coupon before confirming its use.': 'عملت على تطوير مسار طلب القسائم واستخدامها. عند إعادة إرسال الطلب، يحصل العميل على النتيجة نفسها. ويتحقّق موظّف الفرع من صلاحيّة القسيمة قبل تأكيد استخدامها.',
    'Illustrative screens with sample data.': 'شاشات توضيحية ببيانات افتراضية.',
    '1. Customer claims an offer': '١. يحصل العميل على القسيمة',
    '2. Staff validate and redeem': '٢. يتحقّق الموظّف من القسيمة ويؤكّد استخدامها',
    'Qpon · Customer': 'Qpon · العميل',
    'Qpon · Branch staff': 'Qpon · موظّف الفرع',
    '15% off at Cedar Studio': 'خصم ١٥٪ لدى استوديو سيدر',
    'Coupon claimed': 'تم الحصول على القسيمة',
    'Valid coupon': 'القسيمة صالحة',
    'Ready to confirm redemption': 'جاهزة لتأكيد الاستخدام',
    'Private project — happy to walk through it.': 'مشروع خاص، يمكنني شرح تفاصيله.',
    'Live website previews': 'معاينات المواقع المباشرة',
    'Show preview': 'عرض المعاينة',
    'Some websites restrict embedding.': 'بعض المواقع تقيّد عرضها داخل صفحات أخرى.',
    'Open website in a new tab': 'فتح الموقع في تبويب جديد',
    'Co-founder · Full-stack': 'شريك مؤسّس ومطوّر برمجيات متكامل',
    'Full-stack developer': 'مطوّر برمجيات متكامل',
    'Back-end developer': 'مطوّر أنظمة خلفية',
    'Back-End Developer': 'مطوّر أنظمة خلفية',
    'Full-Stack Developer': 'مطوّر برمجيات متكامل',
    'Records · schedules · ops': 'السجلات · الجداول · الإدارة',
    'Roya Institute, Rif Dimashq': 'معهد رؤية، ريف دمشق',
    'One platform for student records, course scheduling and administration.': 'منصّة موحّدة لسجلات الطلاب وجدولة الدورات والإدارة.',
    'Student registration and records in one place.': 'تسجيل الطلاب وإدارة سجلاتهم من مكان واحد.',
    'Course scheduling and timetables.': 'جدولة الدورات وإعداد الجداول الدراسية.',
    'NestJS API on PostgreSQL, Next.js front end.': 'واجهة برمجية بـ NestJS مع PostgreSQL، وواجهة أمامية بـ Next.js.',
    'Coupons · QR redemption': 'قسائم خصم تُستخدم عبر رمز QR',
    'A bilingual platform where customers claim coupons, merchants manage campaigns, and branch staff redeem offers.': 'منصّة بالعربية والإنجليزية تتيح للعملاء الحصول على قسائم الخصم، وللتجّار إدارة الحملات، ولموظّفي الفروع التحقّق من القسائم عند استخدامها.',
    'Role-based workspaces with Arabic RTL and English layouts.': 'واجهات بالعربية والإنجليزية، مع صلاحيات تناسب دور كل مستخدم.',
    'Idempotent coupon claims and a two-step QR redemption flow.': 'منع إصدار القسيمة أكثر من مرة عند تكرار الطلب، والتحقّق من استخدامها برمز QR على خطوتين.',
    'doctors.sy — Healthcare Search': 'doctors.sy — البحث عن خدمات الرعاية الصحية',
    '45× faster search': 'بحث أسرع بـ ٤٥ ضعفاً',
    'The search backbone of a healthcare directory — indexed for speed, geo-aware by design.': 'محرك بحث لدليل خدمات الرعاية الصحية، مع فهرسة لتحسين السرعة ودعم البحث حسب الموقع.',
    'Search API 45× faster via PostgreSQL indexing and query redesign.': 'تحسين أداء واجهة برمجة البحث لتصبح أسرع بـ٤٥ ضعفًا، عبر فهرسة البيانات في PostgreSQL وإعادة صياغة الاستعلامات.',
    'Location search with Elasticsearch + GDAL.': 'بحث حسب الموقع باستخدام Elasticsearch وGDAL.',
    'Docker + Git CI/CD across environments.': 'Docker وخطوط CI/CD باستخدام Git عبر بيئات التشغيل.',
    'Docker + Git CI/CD standardise every environment.': 'توحيد بيئات التشغيل باستخدام Docker وخطوط CI/CD.',
    'Almarsa — Tourism Web App': 'المرسى — تطبيق سياحي على الويب',
    'Production · CI/CD': 'بيئة الإنتاج · CI/CD',
    'A tourism web app, from stakeholder requirements to production.': 'تطبيق سياحي على الويب، من تحليل المتطلّبات إلى النشر.',
    'Responsive, mobile-first UI.': 'واجهة متجاوبة مصمّمة للجوّال أولاً.',
    'Automated CI/CD on custom Linux servers.': 'أتمتة CI/CD على خوادم Linux مخصّصة.',
    'Delivery pipeline, simplified.': 'مخطّط مبسّط لخطّ النشر.',
    'Syrian Astronomy Association': 'الجمعية الفلكية السورية',
    'Volunteer developer': 'مطوّر متطوّع',
    'Volunteer Web Developer': 'مطوّر ويب متطوّع',
    '3 yrs maintained': 'صيانة لمدة ٣ سنوات',
    'A custom Django platform for public science outreach, maintained as a volunteer.': 'منصّة Django لنشر الثقافة العلمية، ساهمت في صيانتها تطوّعاً.',
    'Maintained and improved it for three years.': 'صيانة المنصّة وتطويرها على مدى ثلاث سنوات.',
    'Self-Hosted Agile Tooling': 'أدوات أجايل مستضافة ذاتياً',
    'Self-hosted · Scrum': 'استضافة ذاتية · Scrum',
    'Self-hosted Jira and Taiga running an Agile Scrum team.': 'استضافة Jira وTaiga لدعم فريق يعمل بمنهجية Scrum.',
    'Deployed and maintained both instances.': 'نشر وصيانة الخدمتين.',
    'Linux server administration.': 'إدارة خوادم Linux.',
    'Work with the HOPEX team on web and mobile applications.': 'أعمل مع فريق HOPEX على تطبيقات الويب والجوّال.',
    "Built Roya Institute's management system.": 'طوّرت نظام إدارة معهد رؤية.',
    'NestJS APIs with Next.js, React and React Native front ends.': 'واجهات برمجية بـ NestJS وواجهات استخدام بـ Next.js وReact وReact Native.',
    'Docker + Git CI/CD pipelines across environments.': 'خطوط CI/CD باستخدام Docker وGit عبر بيئات التشغيل.',
    'Elasticsearch + GDAL location search.': 'بحث جغرافي باستخدام Elasticsearch وGDAL.',
    'Self-hosted Jira & Taiga for the Scrum team.': 'استضافة Jira وTaiga لفريق Scrum.',
    'Web Development Trainer': 'مدرّب تطوير ويب',
    'Freelance · Remote': 'عمل مستقل · عن بُعد',
    'Mentored students through Django capstone projects.': 'أشرفت على طلاب في مشاريع تخرّج باستخدام Django.',
    'Shipped a production tourism web app.': 'أطلقت تطبيقاً سياحياً على الويب.',
    'CI/CD on custom Linux servers.': 'أتمتة CI/CD على خوادم Linux مخصّصة.',
    'Responsive, mobile-first UIs.': 'واجهات متجاوبة مصمّمة للجوّال أولاً.',
    'Maintained a Django platform for science outreach — 3 years of Django.': 'تولّيت صيانة منصّة Django لنشر الثقافة العلمية على مدى ثلاث سنوات.',
    'Languages': 'اللغات',
    'Front end & mobile': 'الواجهات الأمامية والجوّال',
    'Back end & APIs': 'الواجهات الخلفية وواجهات البرمجة',
    'Data & search': 'البيانات والبحث',
    'Workflow': 'سير العمل',
    'REST API design': 'تصميم واجهات REST',
    'Indexing': 'الفهرسة',
    'Query optimisation': 'تحسين الاستعلامات',
    'Linux servers': 'خوادم Linux',
    'Navigate': 'التنقّل',
    'Actions': 'إجراءات',
    'Links': 'روابط',
    'No matches': 'لا توجد نتائج',
    'Open résumé / CV': 'افتح السيرة الذاتية',
    'Open GitHub': 'افتح GitHub',
    'Open LinkedIn': 'افتح LinkedIn',
    'Email copied to clipboard': 'تم نسخ البريد الإلكتروني',
    'Opening your email app…': 'جارٍ فتح تطبيق البريد الإلكتروني…',
    'Please enter your name.': 'يرجى إدخال اسمك.',
    'Please enter a valid email address.': 'يرجى إدخال بريد إلكتروني صالح.',
    'Please write a short message (10+ characters).': 'يرجى كتابة رسالة من ١٠ أحرف على الأقل.'
  }));

  const originalText = new Map();
  const originalAttributes = [];
  const root = document.documentElement;
  const button = document.getElementById('languageSwitch');

  function arabicText(text) {
    if (text.startsWith('Go to ')) return 'انتقل إلى ' + arabicText(text.slice(6));
    return arabic.get(text) ?? text.replace(/(\d{4}|\d{2}\/\d{4})(\s*[—–]\s*)now$/, '$1$2الآن');
  }

  window.portfolioText = text => root.lang === 'ar' ? arabicText(text) : text;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      return node.parentElement.closest('script, style, #languageSwitch, #pList, #toast, #formErr')
        ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT;
    }
  });
  for (let node = walker.nextNode(); node; node = walker.nextNode()) {
    const source = node.data;
    const translated = arabicText(source.trim());
    if (translated !== source.trim()) {
      originalText.set(node, [source, source.replace(source.trim(), translated)]);
    }
  }
  for (const element of document.querySelectorAll('[aria-label], [placeholder], [title]')) {
    for (const attribute of ['aria-label', 'placeholder', 'title']) {
      const source = element.getAttribute(attribute);
      if (source && arabic.has(source)) originalAttributes.push([element, attribute, source, arabic.get(source)]);
    }
  }

  function applyLanguage(language) {
    const isArabic = language === 'ar';
    root.lang = language;
    root.dir = isArabic ? 'rtl' : 'ltr';
    originalText.forEach(([source, translated], node) => { node.data = isArabic ? translated : source; });
    originalAttributes.forEach(([element, attribute, source, translated]) => {
      element.setAttribute(attribute, isArabic ? translated : source);
    });
    document.title = window.portfolioText('Mohammad Altonji — Software Developer');
    button.lang = isArabic ? 'en' : 'ar';
    button.textContent = isArabic ? 'English' : 'العربية';
    document.getElementById('formErr').hidden = true;
  }

  let savedLanguage;
  try { savedLanguage = localStorage.getItem('portfolio-language'); } catch {}
  applyLanguage(savedLanguage === 'ar' ? 'ar' : 'en');

  button.addEventListener('click', () => {
    const next = root.lang === 'ar' ? 'en' : 'ar';
    applyLanguage(next);
    try { localStorage.setItem('portfolio-language', next); } catch {}
  });
})();
