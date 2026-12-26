export type Language = 'en' | 'ar';

export type ProjectCategory =
  | 'all'
  | 'cement'
  | 'steel'
  | 'bulk-handling'
  | 'heavy-maintenance'
  | 'conferences';

export interface BilingualText {
  en: string;
  ar: string;
}

export interface ProjectItem {
  id: string;
  order: number; // 1 = oldest, 12 = newest
  category: Exclude<ProjectCategory, 'all'>;
  title: BilingualText;
  subtitle: BilingualText;
  sector: BilingualText;
  dateLabel?: BilingualText;
  highlightMetric?: BilingualText;
  coverImage: string;
  images: { src: string; caption: BilingualText }[];
  description: BilingualText;
  scopePoints: { en: string[]; ar: string[] };
}

export const ASSETS = {
  logo: '/assets/shield-logo.png',
  heroVideo: '/assets/aistudio/linkedin-video-82913024-720p_67787e18.mp4',
  mapUrl: 'https://maps.app.goo.gl/VAKn41tqZZGyJZeg6?g_st=ac',
  mapEmbedUrl:
    'https://www.google.com/maps?q=X89F%2BCP5,+Degla+Tower+20-35,+Zahraa+Al+Maadi,+Cairo,+Egypt&z=16&output=embed',
};

export const COMPANY = {
  name: 'Shield Engineering',
  legalName: {
    en: 'Shield for Engineering Services & General Supply',
    ar: 'شيلد للخدمات الهندسية والتوريدات العمومية',
  },
  slogan: {
    en: 'Shield – The Power on Your Side.',
    ar: 'شيلد — القوة التي تقف بجانبك.',
  },
  founded: '2018',
  size: { en: '51–200 Employees', ar: '٥١ – ٢٠٠ موظف' },
  type: { en: 'Privately Held', ar: 'شركة مساهمة مصرية خاصة' },
  industry: { en: 'Engineering Services', ar: 'الخدمات الهندسية والصناعية' },
  hq: {
    en: 'Degla Tower 20–35, Zahraa El Maadi, Cairo, Egypt',
    ar: 'برج دجلة ٢٠–٣٥، زهراء المعادي، القاهرة، مصر',
  },
  plusCode: 'X89F+CP5',
  legalNote: {
    en: 'Established as an Egyptian joint-stock company under Egyptian Investment Law No. 8 of 1997 (Resolution No. 575 of 2006).',
    ar: 'شركة مساهمة مصرية أُسست وفقاً لأحكام قانون الاستثمار المصري رقم ٨ لسنة ١٩٩٧ (قرار رقم ٥٧٥ لسنة ٢٠٠٦).',
  },
  aboutLead: {
    en: 'A single-source engineering contractor built for Egypt’s heavy cement and steel industries — delivering precision fabrication, turnkey erection, rapid plant shutdowns, and dependable maintenance under one roof.',
    ar: 'شريك هندسي متكامل لقطاع الصناعات الثقيلة والأسمنت والصلب في مصر — نقدم التصنيع الدقيق، والتركيبات المتكاملة، وعَمرات الإيقاف السريعة، وعقود الصيانة الموثوقة تحت سقف واحد.',
  },
  aboutBody: {
    en: 'Shield for Engineering Services & General Supply (SES) stands among the leading companies in the Egyptian market for mechanical and steel structure fabrication, installation, commissioning, and industrial plant start-up. Serving heavy industrial facilities as a reliable one-stop partner, we unite engineering design, skilled rigging and mechanical crews, bulk material handling systems, and spare parts supply to deliver safe, on-time, cost-optimal execution — from complementary plant upgrades to full turnkey projects.',
    ar: 'تُعد شركة شيلد للخدمات الهندسية والتوريدات العمومية (SES) من الشركات الرائدة في السوق المصري في مجالات تصنيع وتركيب الهياكل المعدنية والأعمال الميكانيكية، واختبارات التشغيل وبدء الإنتاج للمصانع. نعمل كمنظومة متكاملة تخدم المصانع الثقيلة عبر دمج التصميم الهندسي والفرق الميدانية المتخصصة وأنظمة مناولة المواد السائبة وتوريد قطع الغيار، لنضمن تنفيذاً آمناً ومطابقاً لأعلى معايير الجودة وفي الموعد المحدد — بدءاً من المشروعات التكميلية وحتى مشروعات تسليم المفتاح.',
  },
  vision: {
    en: 'To be the premier engineering projects partner by achieving extraordinary results for our clients, building rewarding careers for our people, and delivering sustainable industrial value.',
    ar: 'أن نكون الشريك الهندسي الأول للمشروعات الصناعية عبر تحقيق نتائج استثنائية لعملائنا، وبناء مسارات مهنية متميزة لكوادرنا، وتقديم قيمة صناعية مستدامة.',
  },
  mission: {
    en: 'To exceed customer expectations through the smartest project execution methods — turning engineering visions into reality with uncompromising quality, strict safety standards, optimal cost, and on-time delivery.',
    ar: 'تجاوز توقعات العملاء عبر أذكى أساليب التنفيذ الهندسي — وتحويل الرؤى الفنية إلى واقع عملي بجودة لا تقبل المساومة، ومعايير سلامة صارمة، وتكلفة مثلى، والتزام تام بالجداول الزمنية.',
  },
};

export const KEY_CLIENTS = [
  {
    name: 'Titan Cement Group',
    ar: 'مجموعة تيتان للأسمنت',
    sector: { en: 'Cement Manufacturing', ar: 'صناعة الأسمنت' },
  },
  {
    name: 'Heidelberg Suez Cement',
    ar: 'هايدلبرج السويس للأسمنت',
    sector: { en: 'Cement & Building Materials', ar: 'الأسمنت ومواد البناء' },
  },
  {
    name: 'Amreyah Cement (AMCC)',
    ar: 'أسمنت العامرية (AMCC)',
    sector: { en: 'Cement Production', ar: 'إنتاج الأسمنت' },
  },
  {
    name: 'Egyptian Steel',
    ar: 'حديد المصريين',
    sector: { en: 'Integrated Steel Plants', ar: 'مصانع الصلب المتكاملة' },
  },
];

export const CAPABILITIES = [
  {
    num: '01',
    title: {
      en: 'Mechanical & Steel Structure Fabrication and Erection',
      ar: 'تصنيع وتركيب الأعمال الميكانيكية والهياكل المعدنية',
    },
    desc: {
      en: 'Detailed engineering, workshop fabrication, heavy-lift crane rigging, and multi-tier structural steel erection for kilns, preheaters, silos, and industrial halls.',
      ar: 'التصميم الهندسي التفصيلي، التصنيع بالورش، الرفع الثقيل بالأوناش، وتركيب الهياكل المعدنية متعددة الطوابق للأفران وأبراج التسخين والصوامع والعنابر الصناعية.',
    },
  },
  {
    num: '02',
    title: {
      en: 'Industrial Plant Commissioning & Start-up',
      ar: 'اختبارات التشغيل وبدء الإنتاج للمصانع',
    },
    desc: {
      en: 'End-to-end mechanical alignment, optical surveying, cold/hot trials, and supervised ramp-up ensuring new production lines achieve target throughput smoothly.',
      ar: 'المحاذاة الميكانيكية الدقيقة والرفع المساحي والتجارب التشغيلية على البارد والساخن، والإشراف على بدء الإنتاج لتحقيق الطاقة التصميمية المستهدفة بكفاءة.',
    },
  },
  {
    num: '03',
    title: {
      en: 'Daily & Unscheduled Mechanical Maintenance Contracts',
      ar: 'عقود الصيانة الميكانيكية اليومية والطارئة',
    },
    desc: {
      en: 'Dedicated on-site engineering and technician teams supporting continuous industrial uptime through preventive checks and rapid emergency interventions.',
      ar: 'فرق هندسية وفنية متمرسة داخل المصانع لضمان استمرارية التشغيل من خلال الصيانة الوقائية والتدخل السريع لمعالجة الأعطال الطارئة.',
    },
  },
  {
    num: '04',
    title: {
      en: 'Complete Plant Shutdowns & Overhauls',
      ar: 'عَمرات وإيقافات المصانع الشاملة',
    },
    desc: {
      en: 'Turnaround maintenance for cement and steel sectors — girth gear changes, mill diaphragms, clinker coolers, and water-cooled furnace ducts with zero-incident safety.',
      ar: 'تنفيذ أعمال الإيقاف الشامل في قطاعي الأسمنت والصلب — استبدال التروس الرئيسية، الحواجز الوسطى للطواحين، مبردات الكلينكر، ومجاري الغازات المبردة بسجل صفري للحوادث.',
    },
  },
  {
    num: '05',
    title: {
      en: 'Industrial Safety & CO2 Fire Fighting Systems',
      ar: 'أنظمة السلامة الصناعية وإطفاء الحريق بغاز CO2',
    },
    desc: {
      en: 'Supply, piping installation, and integration of industrial safety networks and CO2 firefighting protection engineered for heavy manufacturing hazards.',
      ar: 'توريد وتركيب وتكامل شبكات السلامة الصناعية ومنظومات الإطفاء بغاز ثاني أكسيد الكربون المصممة لمخاطر المنشآت الصناعية الثقيلة.',
    },
  },
  {
    num: '06',
    title: {
      en: 'Bulk Material Handling & Spare Parts Supply',
      ar: 'مناولة المواد السائبة وتوريد قطع الغيار',
    },
    desc: {
      en: 'Turnkey telescopic bulk loading spouts (proudly made in Egypt), dust collectors, airslides, conveyors, RDF handling lines, and critical industrial spares.',
      ar: 'منظومات تعبئة الأسمنت السائب التلسكوبية (صناعة مصرية بالكامل)، فلاتر الغبار، مسارات الهواء، السيور الناقلة، خطوط وقود RDF، وقطع الغيار الحيوية.',
    },
  },
];

export const SPECIALTIES = {
  en: [
    'Engineering Services',
    'Industrial Machinery Manufacturing',
    'Mechanical Works',
    'Steel Structures',
    'Plant Maintenance',
    'Shutdowns',
  ],
  ar: [
    'الخدمات الهندسية',
    'تصنيع المعدات والآلات الصناعية',
    'الأعمال الميكانيكية',
    'الهياكل والمنشآت المعدنية',
    'صيانة المصانع',
    'إيقافات وعَمرات المصانع',
  ],
};

// Strictly ordered OLDEST (1) -> NEWEST (12) matching user upload sequence
export const PROJECTS: ProjectItem[] = [
  {
    id: 'shield-introduction',
    order: 1,
    category: 'cement',
    title: {
      en: 'Introduction to Shield (SES)',
      ar: 'التعريف بشركة شيلد للخدمات الهندسية (SES)',
    },
    subtitle: {
      en: 'Integrated industrial services, complementary & turnkey execution',
      ar: 'خدمات صناعية متكاملة ومشروعات تكميلية وتسليم مفتاح',
    },
    sector: { en: 'Industrial Services', ar: 'الخدمات الصناعية' },
    coverImage: '/assets/aistudio/what-do-you-know-about-shield_3bb4a467.jpg',
    images: [
      {
        src: '/assets/aistudio/what-do-you-know-about-shield_3bb4a467.jpg',
        caption: {
          en: 'Heavy conveyor belt rigging and mechanical maintenance at an industrial plant.',
          ar: 'أعمال رفع وتركيب سير ناقل ثقيل وصيانة ميكانيكية داخل أحد المصانع.',
        },
      },
    ],
    description: {
      en: 'What do you know about Shield? We are Shield for Engineering Services & Supplies (SES), a specialist company in industrial services and general supplies. We execute complementary engineering projects spanning mechanical, electrical, firefighting protection systems, civil works, steel structures, and general plant maintenance — as well as complete turnkey industrial projects.',
      ar: 'ماذا تعرف عن شيلد؟ نحن شركة شيلد للخدمات الهندسية والتوريدات (SES)، شركة متخصصة في الخدمات الصناعية والتوريدات المختلفة. ننفذ المشروعات التكميلية التي تشمل الأعمال الميكانيكية والكهربائية وأنظمة الإطفاء والحماية من الحريق والأعمال المدنية والهياكل المعدنية والصيانة العامة، فضلاً عن قدرتنا على تنفيذ مشروعات تسليم المفتاح.',
    },
    scopePoints: {
      en: ['Mechanical & Electrical Works', 'Steel Structure & Civil', 'Firefighting Systems & Maintenance', 'Turnkey Project Delivery'],
      ar: ['الأعمال الميكانيكية والكهربائية', 'الهياكل المعدنية والمدني', 'أنظمة الإطفاء والصيانة', 'تنفيذ مشروعات تسليم مفتاح'],
    },
  },
  {
    id: 'bulk-cement-packaging',
    order: 2,
    category: 'bulk-handling',
    title: {
      en: 'Bulk Cement Packaging Unit',
      ar: 'وحدة تعبئة الأسمنت السائب الجديدة',
    },
    subtitle: {
      en: 'Complete design, supply & erection — 50–60 tons in under 10 minutes',
      ar: 'تصميم وتوريد وتنفيذ كامل — تعبئة ٥٠ إلى ٦٠ طن في أقل من ١٠ دقائق',
    },
    sector: { en: 'Cement Sector', ar: 'قطاع الأسمنت' },
    highlightMetric: { en: '50–60 t / <10 min', ar: '٥٠–٦٠ طن / أقل من ١٠ دقائق' },
    coverImage: '/assets/aistudio/shield-did-another-great-job-in-cement-field-new-project-don-2_c826436f.jpg',
    images: [
      {
        src: '/assets/aistudio/shield-did-another-great-job-in-cement-field-new-project-don-3_4a94951f.jpg',
        caption: {
          en: 'Hoisting structural airslide assembly into the cement silo during erection.',
          ar: 'رفع وتركيب مجرى الهواء المعدني داخل صومعة الأسمنت.',
        },
      },
      {
        src: '/assets/aistudio/shield-did-another-great-job-in-cement-field-new-project-don-2_c826436f.jpg',
        caption: {
          en: 'Bulk cement tanker loading live beneath the newly erected platform.',
          ar: 'تشغيل وتحميل شاحنة الأسمنت السائب أسفل المنصة الجديدة.',
        },
      },
      {
        src: '/assets/aistudio/shield-did-another-great-job-in-cement-field-new-project-don-1_6617364b.jpg',
        caption: {
          en: 'Completed steel loading bay with safety handrails and discharge spout.',
          ar: 'اكتمال منصة التحميل المعدنية مع درابزين السلامة ومنفذ التعبئة.',
        },
      },
    ],
    description: {
      en: 'Shield delivered another landmark achievement in the cement field — adding a complete new bulk cement packaging unit with full engineering design, equipment, materials, and site execution by the Shield team. Engineered to load 50–60 tons of bulk cement in less than 10 minutes while adhering to strict safety standards.',
      ar: 'حققت شيلد إنجازاً جديداً في مجال الأسمنت عبر إضافة وحدة تعبئة أسمنت سائب متكاملة شملت التصميم الهندسي الكامل وتوريد المعدات والخامات والتنفيذ الميداني بأيدي فريق شيلد. صُممت الوحدة لتعبئة ٥٠ إلى ٦٠ طناً من الأسمنت السائب في أقل من ١٠ دقائق مع التزام كامل بمعايير السلامة.',
    },
    scopePoints: {
      en: ['Complete Engineering Design', 'Equipment & Material Supply', 'Steel Platform & Airslide Erection', '50–60 Ton / <10 Min Loading'],
      ar: ['تصميم هندسي كامل', 'توريد المعدات والخامات', 'تركيب المنصة المعدنية ومسار الهواء', 'قدرة تعبئة ٥٠–٦٠ طن في أقل من ١٠ دقائق'],
    },
  },
  {
    id: 'christian-pfeiffer-diaphragm',
    order: 3,
    category: 'heavy-maintenance',
    title: {
      en: 'Christian Pfeiffer Middle Diaphragm',
      ar: 'استبدال الحاجز الأوسط لمطحنة الأسمنت (Christian Pfeiffer)',
    },
    subtitle: {
      en: 'Complete replacement inside a cement ball mill under Shield supervision',
      ar: 'استبدال كامل للحاجز الأوسط داخل مطحنة الكرات تحت إشراف شيلد',
    },
    sector: { en: 'Cement Ball Mill', ar: 'طواحين الأسمنت' },
    coverImage: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-9_eb7efd2d.jpg',
    images: [
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-6_0dda6e45.jpg',
        caption: {
          en: 'Precision caliper inspection of diaphragm bolt spacing inside the mill.',
          ar: 'فحص وقياس دقيق لمسافات التثبيت داخل المطحنة.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-4_b42a10be.jpg',
        caption: {
          en: 'Full structural frame of the new middle diaphragm positioned in the shell.',
          ar: 'تركيب الهيكل الأساسي الكامل للحاجز الأوسط الجديد داخل جسم المطحنة.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-3_c287edee.jpg',
        caption: {
          en: 'Installing slotted grate plates using chain-hoist rigging inside the mill.',
          ar: 'تثبيت ألواح الفصل المشقوقة باستخدام أوناش السحب اليدوية.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-2_4200f083.jpg',
        caption: {
          en: 'Completed diaphragm face fully bolted and inspected.',
          ar: 'الانتهاء من تثبيت وتجميع وجه الحاجز الأوسط بالكامل.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-7_d9cad49f.jpg',
        caption: {
          en: 'Pre-assembled diaphragm ring staged outside the cement plant.',
          ar: 'تجميع حلقة الحاجز الأوسط مسبقاً بساحة المصنع قبل التركيب.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-5_d741f6ca.jpg',
        caption: {
          en: 'Shield engineers torqueing structural fasteners with precision torque wrench.',
          ar: 'شد المسامير الإنشائية بمفتاح العزم القياسي داخل المطحنة.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-1_6b54889d.jpg',
        caption: {
          en: 'Rigging final grate segments through the central diaphragm opening.',
          ar: 'رفع وتركيب آخر قطاعات الشبكة عبر الفتحة المركزية.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-8_bbe87e42.jpg',
        caption: {
          en: 'Mill shell liner removal and bolt-hole alignment inspection.',
          ar: 'فحص ومحاذاة فتحات التثبيت بعد فك البطانة القديمة.',
        },
      },
      {
        src: '/assets/aistudio/a-new-job-added-to-shield-team-changing-the-middle-diaphragm-9_eb7efd2d.jpg',
        caption: {
          en: 'Shield mechanical team executing diaphragm change inside the ball mill.',
          ar: 'فريق شيلد الميكانيكي أثناء تنفيذ عملية استبدال الحاجز داخل المطحنة.',
        },
      },
    ],
    description: {
      en: 'A specialized heavy mechanical scope executed by Shield: complete replacement of the Christian Pfeiffer middle diaphragm inside a Cement Ball Mill. All confined-space, rigging, torqueing, and alignment activities were carried out in strict compliance with plant safety standards under Shield’s expert engineering supervision.',
      ar: 'مهمة ميكانيكية دقيقة ومتخصصة نفذها فريق شيلد: الاستبدال الكامل للحاجز الأوسط (Christian Pfeiffer) داخل مطحنة الكرات بالأسمنت. جرى تنفيذ جميع أعمال الفك والتركيب والشد والمحاذاة داخل الأماكن المغلقة وفق أقصى اشتراطات السلامة وبإشراف هندسي متكامل من شيلد.',
    },
    scopePoints: {
      en: ['Complete Diaphragm Removal & Install', 'Pre-assembly & Precision Fitment', 'Torque Verification & QA Inspection', 'Confined-Space Safety Compliance'],
      ar: ['فك وتركيب الحاجز الأوسط بالكامل', 'التجميع المسبق والمطابقة الدقيقة', 'التحقق من عزوم الربط والجودة', 'التزام كامل بمعايير سلامة الأماكن المغلقة'],
    },
  },
  {
    id: 'cm7-helwan-plant',
    order: 4,
    category: 'cement',
    title: {
      en: 'CM7 Project — Helwan Plant',
      ar: 'مشروع CM7 — مصنع أسمنت حلوان',
    },
    subtitle: {
      en: 'Heavy structural steel tower erection, cyclones & hot gas ducting',
      ar: 'تركيب الأبراج المعدنية الثقيلة والسيكلونات ومجاري الغازات الساخنة',
    },
    sector: { en: 'Cement Plant Expansion', ar: 'توسعات مصانع الأسمنت' },
    coverImage: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-1_55c08357.jpg',
    images: [
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-4_4ecce59f.jpg',
        caption: {
          en: 'Coordinated crane lift of a pre-assembled structural steel tower module.',
          ar: 'رفع وتثبيت وحدة برج معدني مجمّعة مسبقاً تحت إشراف الفريق.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-2_0a8cfe4d.jpg',
        caption: {
          en: 'Welding, assembly, and scaffolding works around process hoppers.',
          ar: 'أعمال اللحام والتجميع والسقالات حول القواديس الصناعية.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-10_0b2df28d.jpg',
        caption: {
          en: 'Round-the-clock night shift structural steel erection.',
          ar: 'استمرار أعمال تركيب الهياكل المعدنية خلال الوردية الليلية.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-1_55c08357.jpg',
        caption: {
          en: 'Overview of the new CM7 steel tower rising adjacent to the rotary kiln.',
          ar: 'لقطة بانورامية لبرج CM7 المعدني الجديد بجوار الفرن الدوار.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-5_2e63c485.jpg',
        caption: {
          en: 'Heavy crawler crane lifting multi-level steel framing section.',
          ar: 'ونش ثقيل يرفع قطاعاً معدنياً متعدد المستويات في موقعه.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-6_8b378084.jpg',
        caption: {
          en: 'Vertical hoisting of large-diameter cyclone and riser duct shell.',
          ar: 'رفع رأسي دقيق لبدن سيكلون ومجرى غاز بقطر ضخم.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-9_0028cd6a.jpg',
        caption: {
          en: 'Rigging and placement of insulated hot gas ducting section.',
          ar: 'رفع وتركيب قطاع مجرى الغازات الساخنة المعزول حرارياً.',
        },
      },
      {
        src: '/assets/aistudio/another-step-on-the-road-of-success-shield-for-engineering-s-7_92774cb1.jpg',
        caption: {
          en: 'Shield engineer overseeing precision alignment of suspended steel frame.',
          ar: 'مهندس شيلد يتابع دقة محاذاة الهيكل المعدني أثناء التثبيت.',
        },
      },
    ],
    description: {
      en: 'Another major milestone in Shield’s engineering strategy: successful execution of the CM7 project at Helwan Cement Plant. The scope encompassed heavy modular steel tower fabrication and erection, day-and-night rigging operations, cyclone housing lifts, process hoppers, and insulated ducting integrated seamlessly alongside live kiln infrastructure.',
      ar: 'خطوة بارزة جديدة في مسيرة شيلد الهندسية عبر تنفيذ مشروع CM7 بمصنع أسمنت حلوان. شمل نطاق العمل تجميع ورفع الأبراج المعدنية الثقيلة على مدار الساعة، وتركيب السيكلونات والقواديس ومجاري الغازات الساخنة المعزولة بتكامل دقيق بجوار خطوط الفرن القائمة.',
    },
    scopePoints: {
      en: ['Modular Steel Tower Erection', 'Day & Night Shift Execution', 'Cyclone & Insulated Duct Rigging', 'Live Plant Integration'],
      ar: ['تركيب أبراج معدنية مجمّعة', 'تنفيذ بنظام الورديات الليلية والنهارية', 'رفع السيكلونات ومجاري الغازات المعزولة', 'تكامل مع خطوط الإنتاج القائمة'],
    },
  },
  {
    id: 'rdf-cement-plant',
    order: 5,
    category: 'cement',
    title: {
      en: 'RDF Project — Cement Plant',
      ar: 'مشروع الوقود البديل (RDF) — مصنع الأسمنت',
    },
    subtitle: {
      en: 'Alternative fuel storage hall, enclosed conveyor bridges & preheater tower tie-in',
      ar: 'عنبر تخزين الوقود البديل وجسور السيور المغطاة والربط ببرج التسخين',
    },
    sector: { en: 'Alternative Energy / Cement', ar: 'الطاقة البديلة والأسمنت' },
    coverImage: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-5_1e414c0d.jpg',
    images: [
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-5_1e414c0d.jpg',
        caption: {
          en: 'High-reach mobile crane hoisting steel feed tower up the preheater.',
          ar: 'ونش عملاق يرفع البرج المعدني المغذي بمحاذاة برج التسخين المسبق.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-1_bc684e88.jpg',
        caption: {
          en: 'Completed RDF storage warehouse equipped with perimeter firefighting lines.',
          ar: 'اكتمال عنبر تخزين الوقود البديل (RDF) مزوداً بشبكة إطفاء الحريق.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-4_66719338.jpg',
        caption: {
          en: 'Completed conveyor gallery entering the cement preheater tower.',
          ar: 'جسر السيور الناقلة المكتمل ومتصلاً ببرج التسخين والفرن.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-3_3eb78f78.jpg',
        caption: {
          en: 'Aerial view linking RDF reception halls to the elevated conveyor line.',
          ar: 'منظر علوي يربط عنابر استقبال RDF بخط النقل العلوي.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-10_ae26d50b.jpg',
        caption: {
          en: 'Vertical lift of prefabricated tower module beside the preheater shaft.',
          ar: 'رفع رأسي لقطاع البرج المعدني بجوار جسم برج التسخين.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-7_7fe96dad.jpg',
        caption: {
          en: 'Ground assembly of structural truss frames prior to crane lifting.',
          ar: 'تجميع الجمالونات المعدنية أرضياً قبل عمليات الرفع بالأوناش.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-8_457df0df.jpg',
        caption: {
          en: 'Complex rigging beneath overhead ducting with full safety supervision.',
          ar: 'مناورة رفع دقيقة أسفل مجاري الغازات العلوية بإشراف السلامة.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-2_d9c17718.jpg',
        caption: {
          en: 'Finished enclosed RDF conveyor gallery with yellow safety walkways.',
          ar: 'الانتهاء من مسار السيور المغطى لوقود RDF مع ممرات الصيانة الآمنة.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-6_8fc2754f.jpg',
        caption: {
          en: 'Dual-team steel staging alongside a heavy Liebherr mobile crane.',
          ar: 'تجهيز القطاعات المعدنية بمشاركة ونش ليبهر الثقيل في الساحة.',
        },
      },
      {
        src: '/assets/aistudio/shield-success-in-carry-out-the-project-of-rdf-in-cement-pla-9_ed507008.jpg',
        caption: {
          en: 'Tandem crane lift elevating a long-span steel truss assembly.',
          ar: 'عملية رفع مزدوجة بونشين متزامنين لقطاع جمالون معدني ثقيل.',
        },
      },
    ],
    description: {
      en: 'Shield successfully executed the Refuse-Derived Fuel (RDF) project in the cement sector — delivering the storage warehouse with integrated fire protection piping, long-span inclined enclosed conveyor galleries, ground-assembled steel trusses, tandem Liebherr crane lifts, and high-elevation tie-in to the preheater tower.',
      ar: 'نجحت شركة شيلد في تنفيذ مشروع الوقود البديل (RDF) داخل قطاع الأسمنت — شاملاً إنشاء عنبر التخزين المزود بشبكة مكافحة الحريق، وجسور السيور المائلة المغطاة، وتجميع الجمالونات المعدنية ورفعها بأوناش مزدوجة ثقيلة، والربط العلوي الدقيق مع برج التسخين المسبق.',
    },
    scopePoints: {
      en: ['RDF Storage Hall & Fire Piping', 'Enclosed Conveyor Gallery Bridge', 'Tandem Heavy Crane Lifts', 'Preheater Tower Steel Tie-in'],
      ar: ['عنبر تخزين RDF وشبكة الإطفاء', 'جسر سيور ناقلة مغطى بالكامل', 'عمليات رفع مزدوجة بالأوناش الثقيلة', 'ربط هيكلي علوي ببرج التسخين'],
    },
  },
  {
    id: 'telescopic-chute-250-300',
    order: 6,
    category: 'bulk-handling',
    title: {
      en: 'Cement Bulk Spout Telescopic Chute',
      ar: 'تصميم وتوريد وتركيب منظومة شوت الأسمنت السائب التلسكوبية',
    },
    subtitle: {
      en: 'Two high-capacity packing units delivering 250–300 t/hr from 3D CAD to live silo',
      ar: 'وحدتان عاليتا القدرة بطاقة ٢٥٠–٣٠٠ طن/ساعة من التصميم ثلاثي الأبعاد حتى التشغيل',
    },
    sector: { en: 'Bulk Material Handling', ar: 'مناولة المواد السائبة' },
    highlightMetric: { en: '250–300 t/hr', ar: '٢٥٠–٣٠٠ طن/ساعة' },
    coverImage: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-2_595f7f79.jpg',
    images: [
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-1_40bdeaa1.jpg',
        caption: {
          en: 'Multi-level steel gantry and elevated baghouse dust collector.',
          ar: 'المنصة المعدنية متعددة المستويات مع فلتر إزالة الغبار العلوي.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-2_595f7f79.jpg',
        caption: {
          en: 'Completed high-capacity bulk loading structure with caged safety ladder.',
          ar: 'اكتمال هيكل التحميل عالي القدرة وسلم السلامة المقفول.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-6_2a880f14.jpg',
        caption: {
          en: 'Fabricated pulse-jet dust collector unit with pneumatic manifold.',
          ar: 'وحدة فلتر الغبار المجمّعة بالكامل مع منظومة الهواء المضغوط.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-5_60721b40.jpg',
        caption: {
          en: 'Civil works: power-troweling reinforced concrete slab finish.',
          ar: 'الأعمال المدنية: تسوية وتنعيم البلاطة الخرسانية المسلحة بالمروحيات.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-3_ac9d7989.jpg',
        caption: {
          en: '3D CAD engineering design drawing — Chute for Silo Bulk Cement Spout.',
          ar: 'مخطط التصميم الهندسي ثلاثي الأبعاد لمنظومة شوت صومعة الأسمنت.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-9_458fe87a.jpg',
        caption: {
          en: 'Winch gearbox and dual wire-rope drum assembly inside loading head.',
          ar: 'مجموعة الجيربوكس والونش الداخلي لرفع وخفض الماسورة التلسكوبية.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-4_b25055e4.jpg',
        caption: {
          en: 'Ready-mix concrete pouring of steel column foundations.',
          ar: 'صب الخرسانة الجاهزة لقواعد وأساسات الأعمدة المعدنية.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-7_7f154e93.jpg',
        caption: {
          en: 'Fabricated airlock and diverter chute assemblies badged Supplied by Shield.',
          ar: 'أجزاء التحويل وبوابات التدفق المصنّعة والموردة من شيلد.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-8_d07a7344.jpg',
        caption: {
          en: 'Telescopic loading spout bellows installed beneath the steel deck.',
          ar: 'تركيب المنفاخ التلسكوبي للتعبئة أسفل المنصة المعدنية.',
        },
      },
      {
        src: '/assets/aistudio/project-design-supply-and-erection-of-cement-bulk-spout-tele-10_ae7b5754.jpg',
        caption: {
          en: 'Final silo tie-in and commissioning via articulated JLG boom lift.',
          ar: 'أعمال الربط النهائي بالصومعة والتشغيل باستخدام الرافعة المفصلية.',
        },
      },
    ],
    description: {
      en: 'Driven by surging demand for bulk cement beyond existing plant capacity, Shield delivered an integrated design, supply, civil, fabrication, and erection package implementing two high-capacity cement bulk loading units rated at 250–300 t/hr — uniting mechanical, production, and civil teams from 3D CAD concept to live commissioning.',
      ar: 'استجابةً لتزايد الطلب على الأسمنت السائب وتجاوز الطاقة التشغيلية القائمة، نفذت شيلد مشروعاً متكاملاً للتصميم والتوريد والأعمال المدنية والتصنيع والتركيب لإضافة وحدتي تعبئة أسمنت سائب عاليتي القدرة بطاقة ٢٥٠ إلى ٣٠٠ طن/ساعة — بتعاون وثيق بين فرق الميكانيكا والإنتاج والمدني من مرحلة الرسم ثلاثي الأبعاد حتى التشغيل الفعلي.',
    },
    scopePoints: {
      en: ['3D CAD Structural & Mechanical Design', 'Civil Foundations & Slab Finishing', 'Pulse-Jet Dust Collection System', '2 × High-Capacity Units (250–300 t/hr)'],
      ar: ['تصميم إنشائي وميكانيكي ثلاثي الأبعاد', 'القواعد والأعمال الخرسانية المدنية', 'منظومة فلاتر إزالة الغبار', 'وحدتان بطاقة ٢٥٠–٣٠٠ طن/ساعة'],
    },
  },
  {
    id: 'steel-plant-disa-line',
    order: 7,
    category: 'steel',
    title: {
      en: 'Steel Plant — Mechanical & Structural Installation',
      ar: 'مصنع الصلب — تركيب المعدات الميكانيكية والهياكل المعدنية',
    },
    subtitle: {
      en: 'Precision rail alignment, DISA FLEX 70 HS line & multi-tier mezzanine steel',
      ar: 'محاذاة السكك الدقيقة وخط DISA FLEX 70 HS والهياكل المعدنية متعددة الطوابق',
    },
    sector: { en: 'Steel & Foundry', ar: 'الصلب والمسابك' },
    coverImage: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-1_9a33dbdc.jpg',
    images: [
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-7_ad09570e.jpg',
        caption: {
          en: 'JLG boom-lift team bolting exterior structural mezzanine columns.',
          ar: 'فريق العمل على الرافعة يقوم بربط أعمدة الهيكل المعدني الخارجي.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-6_b051c4fb.jpg',
        caption: {
          en: 'Shield engineer inspecting the newly erected DISA automated line.',
          ar: 'مهندس شيلد يتفقد خط DISA الآلي بعد إتمام تركيبه.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-5_b67c6492.jpg',
        caption: {
          en: 'Overhead view of structural steel decking spanning the production rail tracks.',
          ar: 'لقطة علوية للهيكل المعدني المعلّق فوق مسارات خطوط الإنتاج.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-4_15bf3db5.jpg',
        caption: {
          en: 'Multi-level steel framework with staircases and yellow perimeter guardrails.',
          ar: 'الهيكل المعدني متعدد الطوابق بالسلالم ودرابزين الأمان الأصفر.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-2_be731f37.jpg',
        caption: {
          en: 'Precision indoor overhead-crane placement of core machinery unit.',
          ar: 'إنزال دقيق لوحدة الماكينة الرئيسية باستخدام الونش العلوي.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-8_8a3bc857.jpg',
        caption: {
          en: 'Bucket elevator and heavy process hopper assembly using Liebherr crane.',
          ar: 'تركيب رافع الدلو والقادوس الثقيل باستخدام ونش ليبهر.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-1_9a33dbdc.jpg',
        caption: {
          en: 'Shield technician performing final checks on the DISA FLEX 70 HS roller line.',
          ar: 'فني شيلد يجري الفحص النهائي لمسار الرولات في خط DISA FLEX 70 HS.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-9_f7ef7e46.jpg',
        caption: {
          en: 'Interior steel framing alignment alongside newly anchored track beds.',
          ar: 'ضبط ومحاذاة الهياكل الداخلية بموازاة خطوط السكك المثبتة.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-3_456dd9d7.jpg',
        caption: {
          en: 'Dual-crane rigging hoisting an oversized steel hopper bay.',
          ar: 'عملية رفع وتركيب قادوس معدني ضخم داخل المبنى الإنشائي.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-11_3b313401.jpg',
        caption: {
          en: 'Plumb-bob verification and tolerance adjustment on guide rail track.',
          ar: 'ضبط الدقة الهندسية والمحاذاة لمسار القضبان الصناعية.',
        },
      },
      {
        src: '/assets/aistudio/we-are-pleased-to-announce-the-successful-installation-of-ke-10_f51c3f6b.jpg',
        caption: {
          en: 'Optical level surveying across the full steel plant rail alignment.',
          ar: 'أعمال الرفع المساحي بالليزر وميزان القامة على كامل امتداد الخط.',
        },
      },
    ],
    description: {
      en: 'We successfully completed the installation of key mechanical equipment and structural steel for a major steel plant project — delivered on time and on budget with unwavering focus on quality and safety. Scope covered optical rail alignment, automated DISA molding line erection, overhead-crane rigging, bucket elevators, hoppers, and multi-tier mezzanine steelwork.',
      ar: 'أتممنا بنجاح تركيب المعدات الميكانيكية الرئيسية والهياكل المعدنية لأحد مصانع الصلب الكبرى — في الموعد المحدد وضمن الميزانية وبتركيز صارم على الجودة والسلامة. شمل العمل الرفع المساحي والمحاذاة الدقيقة للسكك، وتركيب خط DISA الآلي، ورفع القواديس وروافع الدلو، والمنصات المعدنية متعددة المستويات.',
    },
    scopePoints: {
      en: ['DISA FLEX 70 HS Line Erection', 'Optical Level Rail Alignment', 'Multi-Tier Structural Mezzanine', 'On-Time & On-Budget Delivery'],
      ar: ['تركيب خط DISA FLEX 70 HS', 'محاذاة مساحية دقيقة للقضبان', 'هياكل معدنية متعددة الطوابق', 'تسليم في الموعد وضمن الميزانية'],
    },
  },
  {
    id: 'egyptian-steel-shutdown',
    order: 8,
    category: 'steel',
    title: {
      en: 'Egyptian Steel Plant — Shutdown Works',
      ar: 'مصنع حديد المصريين — أعمال الإيقاف الشامل (Shutdown)',
    },
    subtitle: {
      en: 'Zero-incident mechanical installations, water-cooled ducts & equipment refurbishment',
      ar: 'تركيبات ميكانيكية ومجاري غازات مبردة بالمياه وصيانة شاملة بدون حوادث',
    },
    sector: { en: 'Steel Plant Shutdown', ar: 'إيقافات مصانع الصلب' },
    highlightMetric: { en: 'Zero Incidents', ar: 'صفر حوادث' },
    coverImage: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-1_f0bf36a7.jpg',
    images: [
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-1_f0bf36a7.jpg',
        caption: {
          en: 'Heavy mobile crane hoisting exhaust ducting above the Egyptian Steel facade.',
          ar: 'ونش ثقيل يرفع مجرى غازات ضخم أعلى واجهة مصنع حديد المصريين.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-5_6eafd429.jpg',
        caption: {
          en: 'FAUN heavy crane rigging a curved water-cooled furnace elbow section.',
          ar: 'رفع وتوجيه كوع مبرد بالمياه للفرن الكهربائي باستخدام ونش FAUN.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-6_09a11ff3.jpg',
        caption: {
          en: 'Interior view of newly aligned water-cooled membrane wall panels.',
          ar: 'منظر داخلي لألواح التبريد المائية المثبتة بدقة داخل المجرى.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-7_46313b1e.jpg',
        caption: {
          en: 'Shield crew replacing heavy-duty corrugated sidewall conveyor belt.',
          ar: 'فريق شيلد يستبدل السير الناقل الثقيل ذي الحواف المموجة.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-4_0830e70b.jpg',
        caption: {
          en: 'High-precision lifting of the refurbished elbow alongside the meltshop.',
          ar: 'مناورة رفع دقيقة للجزء المجدد بجوار عنبر الصهر.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-2_e92d3f1e.jpg',
        caption: {
          en: 'Multi-point chain rigging of water-cooled panel inside piping bay.',
          ar: 'تركيب لوح تبريد مائي باستخدام خطافات وسلاسل متعددة النقاط.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-8_7e6e8d33.jpg',
        caption: {
          en: 'Shield safety-equipped crew aligning heavy sidewall conveyor segments.',
          ar: 'فريق شيلد بمهمات السلامة يضبط محاذاة السير الناقل.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-9_f6b4a1ed.jpg',
        caption: {
          en: 'Liebherr crane lifting Tenova exhaust duct elbow inside the meltshop bay.',
          ar: 'ونش ليبهر يرفع كوع مجرى العادم Tenova داخل عنبر الصهر.',
        },
      },
      {
        src: '/assets/aistudio/we-re-pleased-to-carry-out-mechanical-work-activities-in-the-3_5b40bc39.jpg',
        caption: {
          en: 'Placing a long water-cooled off-gas duct section onto elevated steel supports.',
          ar: 'تركيب قطاع طويل لمجرى الغازات المبردة أعلى الركائز المعدنية.',
        },
      },
    ],
    description: {
      en: 'Shield carried out comprehensive mechanical maintenance and shutdown activities at Egyptian Steel Plant — delivering safe, on-schedule execution across heavy duct replacements, water-cooled membrane wall panels, piping, conveyor belts, and equipment refurbishment. Completed with zero incidents, on-time milestone delivery, and minimal plant downtime.',
      ar: 'نفذت شيلد أعمال الصيانة الميكانيكية الشاملة خلال فترة الإيقاف الكلي لمصنع حديد المصريين — شاملاً استبدال مجاري الغازات المبردة بالمياه، وألواح التبريد، والأنابيب، والسيور الناقلة الثقيلة، وتجديد المعدات. أُنجزت الأعمال بسجل صفر حوادث وتسليم جميع المراحل في موعدها مع تقليص زمن التوقف إلى الحد الأدنى.',
    },
    scopePoints: {
      en: ['Water-Cooled Off-Gas Duct Change', 'Membrane Wall Panel Replacement', 'Corrugated Conveyor Belt Overhaul', 'Zero Incidents & On-Schedule Restart'],
      ar: ['استبدال مجاري الغازات المبردة بالمياه', 'تركيب ألواح الجدران المائية', 'تجديد السيور الناقلة المموجة', 'صفر حوادث وتشغيل في الموعد المحدد'],
    },
  },
  {
    id: 'main-girth-gear-replacement',
    order: 9,
    category: 'heavy-maintenance',
    title: {
      en: 'Cement Ball Mill — Main Girth Gear Replacement',
      ar: 'استبدال الترس الرئيسي (Main Girth Gear) لمطحنة الأسمنت',
    },
    subtitle: {
      en: 'Load engineering, precision alignment, dial-indicator runout & backlash calibration',
      ar: 'حسابات الرفع الثقيل والمحاذاة الدقيقة وقياسات الانحراف والخلوص النهائي',
    },
    sector: { en: 'Heavy Maintenance / Cement', ar: 'الصيانة الثقيلة / الأسمنت' },
    coverImage: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-3_ee35ef76.jpg',
    images: [
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-6_cff00fdf.jpg',
        caption: {
          en: 'Overhead bridge crane rigging the massive half-ring girth gear segment.',
          ar: 'الونش العلوي يرفع نصف الترس الحلقي العملاق داخل عنبر المطحنة.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-8_76a64d17.jpg',
        caption: {
          en: 'Technician inspecting newly meshed girth gear and drive pinion teeth.',
          ar: 'فحص تعشيق أسنان الترس الرئيسي مع ترس البينيون الجديد.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-9_f25f90d3.jpg',
        caption: {
          en: 'Precision feeler-gauge backlash measurement between mating gear teeth.',
          ar: 'قياس الخلوص (Backlash) بدقة باستخدام الفيلر جيج بين الأسنان المتعشقة.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-4_0d7c9da5.jpg',
        caption: {
          en: 'Drive coupling shaft and pinion bearing alignment by Shield specialists.',
          ar: 'محاذاة عمود الإدارة وكرسي تحميل البينيون بواسطة فريق شيلد.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-12_7c2519fa.jpg',
        caption: {
          en: 'High-tensile liner bolts spanning the circumference of the ball mill.',
          ar: 'مسامير تثبيت البطانات عالية الشد على امتداد جسم مطحنة الكرات.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-5_cbbdde0e.jpg',
        caption: {
          en: 'Flange bolt alignment and jacking screw adjustment on girth gear rim.',
          ar: 'ضبط محاذاة مسامير الفلانشة وبراغي المعايرة على محيط الترس.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-2_aef865d9.jpg',
        caption: {
          en: 'Measuring axial wobble using precision magnetic dial indicator.',
          ar: 'قياس الانحراف المحوري بدقة باستخدام ساعة القياس (Dial Indicator).',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-11_5c34f15d.jpg',
        caption: {
          en: 'Radial runout dial-indicator verification directly on gear tooth profile.',
          ar: 'التحقق من الانحراف القطري مباشرةً على سطح أسنان الترس.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-13_c23e3697.jpg',
        caption: {
          en: 'Controlled oxy-fuel heating during hydraulic drive coupling extraction.',
          ar: 'التسخين المحسوب أثناء سحب الكوبلنج بالزراجين الهيدروليكية.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-14_53e46d7f.jpg',
        caption: {
          en: 'Hi-Force hydraulic puller operating on the drive coupling gear hub.',
          ar: 'استخدام الساحب الهيدروليكي Hi-Force على صرة عمود الإدارة.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-1_f52e1a8a.jpg',
        caption: {
          en: 'Close-up of precision-aligned steel tooth contact pattern.',
          ar: 'لقطة مقربة لتعشيق الأسنان المعدنية بعد الضبط النهائي.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-7_37a4c9e2.jpg',
        caption: {
          en: 'Joint engineering team logging radial and axial runout readings.',
          ar: 'فريق المهندسين يوثق قراءات المحاذاة القطرية والمحورية.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-10_8c0d7296.jpg',
        caption: {
          en: 'Zero-offset flange bolt-hole alignment inspection.',
          ar: 'التحقق من التطابق التام لثقوب مسامير التثبيت.',
        },
      },
      {
        src: '/assets/aistudio/shield-successfully-completed-the-replacement-of-the-main-gi-3_ee35ef76.jpg',
        caption: {
          en: 'Final arched girth gear placement inside the Heidelberg Materials mill bay.',
          ar: 'التركيب النهائي لنصف الترس داخل عنبر مطاحن هايدلبرج ماتيريالز.',
        },
      },
    ],
    description: {
      en: 'A flagship heavy mechanical overhaul: Shield successfully replaced the main Girth Gear on a Cement Ball Mill. From engineered lifting-load calculations and hydraulic coupling extraction to precision radial/axial dial-indicator alignment and final pinion backlash calibration, the entire critical-path operation delivered world-class reliability — returning the mill online running smoothly.',
      ar: 'إنجاز هندسي ضخم في الصيانة الثقيلة: نجحت شيلد في استبدال الترس الرئيسي (Main Girth Gear) لإحدى طواحين الأسمنت. بدءاً من حسابات أحمال الرفع الثقيل وسحب الكوبلنج هيدروليكياً، مروراً بالمحاذاة الدقيقة بساعات القياس القطرية والمحورية وحتى ضبط الخلوص النهائي، عادت المطحنة للعمل بكفاءة وسلاسة تامة.',
    },
    scopePoints: {
      en: ['Engineered Rigging & Load Plan', 'Hydraulic Coupling Extraction', 'Dial-Indicator Radial/Axial Alignment', 'Final Backlash & Smooth Restart'],
      ar: ['حسابات أحمال وخطة رفع هندسية', 'سحب الكوبلنج بالسواحب الهيدروليكية', 'محاذاة دقيقة بساعات القياس', 'ضبط الخلوص النهائي وإعادة التشغيل'],
    },
  },
  {
    id: 'cement-cooler-works',
    order: 10,
    category: 'heavy-maintenance',
    title: {
      en: 'Cement Clinker Cooler Mechanical Works',
      ar: 'الأعمال الميكانيكية الشاملة لمبردات الكلينكر بالأسمنت',
    },
    subtitle: {
      en: 'Grate beds, hydraulic oscillating drives, crusher rotors & optical alignment',
      ar: 'شرائح التبريد ووحدات الدفع الهيدروليكية والكسارة والمحاذاة المساحية',
    },
    sector: { en: 'Cement Coolers', ar: 'مبردات الأسمنت والكلينكر' },
    coverImage: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-12_ff46dc11.jpg',
    images: [
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-9_7c642e6d.jpg',
        caption: {
          en: 'Hydraulic oscillating drive push-rod alignment under the cooler deck.',
          ar: 'تركيب وضبط ذراع الدفع الهيدروليكي أسفل منصة المبرد.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-4_f8c7662c.jpg',
        caption: {
          en: 'Shield engineers inspecting newly laid slotted grate cooler plates.',
          ar: 'فحص شرائح التبريد المثبتة حديثاً أسفل السقف الحراري.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-11_adda3c92.jpg',
        caption: {
          en: 'Quad drive motor and gearbox station mounted on cooler substructure.',
          ar: 'منظومة المحركات الرباعية وصناديق التروس أسفل المبرد.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-6_028faabd.jpg',
        caption: {
          en: 'Heavy-duty crank sprocket and roller chain drive assembly.',
          ar: 'مجموعة الترس القائد والسلسلة الثقيلة لنقل الحركة الميكانيكية.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-8_f66be734.jpg',
        caption: {
          en: 'Full perspective of newly rebuilt modular grate cooler floor.',
          ar: 'منظور كامل لأرضية شرائح التبريد بعد إعادة التأهيل الشامل.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-2_25126c9d.jpg',
        caption: {
          en: 'Rigging team hoisting the clinker cooler hammer crusher rotor.',
          ar: 'رفع وتثبيت عمود ومطارق كسارة الكلينكر بواسطة الفريق.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-12_ff46dc11.jpg',
        caption: {
          en: 'Precision assembly of stepped cooler grate plates on steel rails.',
          ar: 'تجميع ومحاذاة شرائح التبريد المتدرجة على القضبان الحاملة.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-10_daefb1d4.jpg',
        caption: {
          en: 'Shield specialists fitting clevis pivot bearing on oscillating drive.',
          ar: 'تركيب جلب ومحاور الربط في وحدة الدفع الترددية.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-7_b2b79a40.jpg',
        caption: {
          en: 'Support roller and bearing housing inspection close-up.',
          ar: 'فحص دقيق لكرسي الرولمان ومجموعة دحرجة الحامل.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-3_ace1cf7d.jpg',
        caption: {
          en: 'Optical level surveying ensuring razor-flat cooler grate geometry.',
          ar: 'الضبط المساحي بميزان القامة لضمان استواء كامل لمسار المبرد.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-1_336804de.jpg',
        caption: {
          en: 'Full crew inspection inside the brick-lined clinker cooler tunnel.',
          ar: 'معاينة جماعية للفريق داخل نفق التبريد المبطن بالطوب الحراري.',
        },
      },
      {
        src: '/assets/aistudio/experience-expertise-excellence-in-cement-cooler-mechanical-5_fe5af96e.jpg',
        caption: {
          en: 'Chain-block extraction of heavy crusher main shaft & pillow-block bearing.',
          ar: 'رفع العمود الرئيسي للكسارة وكرسي التحميل الثقيل بالسلاسل.',
        },
      },
    ],
    description: {
      en: 'Experience, Expertise & Excellence in Cement Cooler Mechanical Works. From complete grate bed rehabilitation and hydraulic oscillating drives to clinker crusher rotor rigging and precision optical surveying, our team combines engineering depth and practical site mastery to elevate plant reliability and thermal performance. Shield – The Power on Your Side.',
      ar: 'خبرة وتميز هندسي في جميع الأعمال الميكانيكية لمبردات الكلينكر بالأسمنت. من إعادة تأهيل أرضيات شرائح التبريد ووحدات الدفع الهيدروليكية، إلى صيانة كسارات الكلينكر وأعمال الرفع المساحي الدقيق — يجمع فريقنا بين المعرفة الهندسية والمهارة الميدانية لتحقيق أداء تشغيلي موثوق يرفع كفاءة المصنع.',
    },
    scopePoints: {
      en: ['Grate Plate Bed Rehabilitation', 'Hydraulic Drive & Sprocket Systems', 'Clinker Crusher Rotor Overhaul', 'Optical Level Precision Alignment'],
      ar: ['تأهيل أرضيات شرائح التبريد', 'وحدات الدفع الهيدروليكية والتروس', 'عمرة ورفع عمود كسارة الكلينكر', 'ضبط مساحي واستواء كامل'],
    },
  },
  {
    id: 'made-in-egypt-bulk-spout',
    order: 11,
    category: 'bulk-handling',
    title: {
      en: 'Cement Bulk Loading Spout — Made in Egypt',
      ar: 'شوت تعبئة الأسمنت السائب — صناعة مصرية بالكامل',
    },
    subtitle: {
      en: 'Proudly engineered, designed, manufactured & assembled entirely in Egypt',
      ar: 'هندسة وتصميم وتصنيع وتجميع مصري متكامل ١٠٠٪',
    },
    sector: { en: 'Local Manufacturing', ar: 'التصنيع المحلي' },
    highlightMetric: { en: '100% Made in Egypt', ar: 'صناعة مصرية ١٠٠٪' },
    coverImage: '/assets/aistudio/proudly-engineered-and-made-in-egypt-2_e6e9f9b0.jpg',
    images: [
      {
        src: '/assets/aistudio/proudly-engineered-and-made-in-egypt-4_9c03d6f0.jpg',
        caption: {
          en: 'Hoisting the Shield-manufactured bulk loading spout head assembly.',
          ar: 'رفع وحدة رأس الشوت المصنّعة محلياً بواسطة فريق شيلد.',
        },
      },
      {
        src: '/assets/aistudio/proudly-engineered-and-made-in-egypt-1_2662d796.jpg',
        caption: {
          en: 'Logistics delivery and crane offloading of fabricated gantry modules.',
          ar: 'توريد وتنزيل القطاعات والهياكل المعدنية المصنّعة في موقع المصنع.',
        },
      },
      {
        src: '/assets/aistudio/proudly-engineered-and-made-in-egypt-2_e6e9f9b0.jpg',
        caption: {
          en: 'Installed locally manufactured telescopic spout and dust-sealed cone.',
          ar: 'التركيب النهائي للمنفاخ التلسكوبي ومخروط التفريغ محلي الصنع.',
        },
      },
      {
        src: '/assets/aistudio/proudly-engineered-and-made-in-egypt-3_7a02af96.jpg',
        caption: {
          en: 'Completed multi-level bulk dispatch station built in Egypt.',
          ar: 'محطة التحميل السائب متعددة المستويات بعد اكتمال تنفيذها.',
        },
      },
    ],
    description: {
      en: 'Another engineering achievement by Shield: complete engineering, design, manufacturing, assembly, and installation of a new Cement Bulk Loading Spout — proudly made in Egypt. From initial concept and detailed fabrication drawings to workshop production and on-site commissioning, this milestone champions Egyptian industrial capability without compromising global quality.',
      ar: 'إنجاز هندسي جديد تفخر به شيلد: التصميم والهندسة والتصنيع والتجميع والتركيب الكامل لوحدة شوت تعبئة أسمنت سائب جديدة مصنوعة بالكامل في مصر. بدءاً من الفكرة الهندسية والرسومات التفصيلية وحتى التصنيع والاختبار الميداني، يجسد هذا المشروع التزامنا بدعم الصناعة المصرية بأعلى معايير الجودة العالمية.',
    },
    scopePoints: {
      en: ['End-to-End Local Design & Engineering', 'Egyptian Workshop Manufacturing', 'Factory Assembly & Rigging', 'Practical Turnkey Industrial Solution'],
      ar: ['تصميم وهندسة محلية متكاملة', 'تصنيع كامل بالورش المصرية', 'تجميع ورفع وتركيب ميداني', 'حل صناعي عملي بجودة عالمية'],
    },
  },
  {
    id: 'aicce29-cairo-2026',
    order: 12,
    category: 'conferences',
    title: {
      en: '29th Arab International Cement Conference (AICCE29)',
      ar: 'المؤتمر العربي الدولي الـ ٢٩ للأسمنت ومواد البناء (AICCE29)',
    },
    subtitle: {
      en: 'Cairo, Egypt · 23–25 November 2026 — Global partnerships & future vision',
      ar: 'القاهرة، مصر · ٢٣–٢٥ نوفمبر ٢٠٢٦ — شراكات دولية ورؤية للمستقبل',
    },
    sector: { en: 'International Exhibition', ar: 'المؤتمرات والمعارض الدولية' },
    dateLabel: { en: '23–25 Nov 2026', ar: '٢٣–٢٥ نوفمبر ٢٠٢٦' },
    coverImage: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-4_5efae7af.jpg',
    images: [
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-1_3968fc52.jpg',
        caption: {
          en: 'Shield leadership team with EBO bulk & port handling partners.',
          ar: 'قيادات شيلد مع شركاء EBO لحلول الموانئ ومناولة المواد السائبة.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-3_7d9ba67f.jpg',
        caption: {
          en: 'Networking with DAL and FONS Technology International specialists.',
          ar: 'لقاء مهني مع ممثلي DAL و FONS Technology International.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-2_152d1055.jpg',
        caption: {
          en: 'Technical review of Coriolis mass flow metering solutions at Fengbo.',
          ar: 'مناقشة فنية حول أنظمة القياس والتدفق الذكية في جناح Fengbo.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-4_5efae7af.jpg',
        caption: {
          en: 'Main conference plenary session at AICCE29 in Cairo.',
          ar: 'الجلسة الرئيسية للمؤتمر العربي الدولي الـ ٢٩ للأسمنت بالقاهرة.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-10_7038efe7.jpg',
        caption: {
          en: 'Strategic dialogue at the Sinoma CDI exhibition lounge.',
          ar: 'لقاء استراتيجي في جناح Sinoma CDI للمشروعات الهندسية.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-5_819d8111.jpg',
        caption: {
          en: 'Exploring technology collaboration at the CNBM pavilion.',
          ar: 'بحث فرص التعاون التكنولوجي مع مسؤولي CNBM.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-6_b8ead262.jpg',
        caption: {
          en: 'Discussing green cement & sustainable process upgrades with global experts.',
          ar: 'مناقشة تقنيات الأسمنت الأخضر والتطوير المستدام مع الخبراء الدوليين.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-8_641a510b.jpg',
        caption: {
          en: 'Evaluating engineered conveyor spares with IndoChains.',
          ar: 'استعراض مكونات السيور وقطع الغيار الهندسية مع IndoChains.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-7_e2195161.jpg',
        caption: {
          en: 'Shield team at the official AICCE29 Cairo conference backdrop.',
          ar: 'فريق شيلد أمام اللوحة الرسمية لمؤتمر AICCE29 بالقاهرة.',
        },
      },
      {
        src: '/assets/aistudio/a-valuable-opportunity-a-remarkable-experience-a-vision-for-9_c968ff13.jpg',
        caption: {
          en: 'Partnership meetings at the Alimex industrial booth.',
          ar: 'اجتماعات شراكة وتعاون في جناح Alimex الصناعي.',
        },
      },
    ],
    description: {
      en: 'Shield proudly participated in the 29th Arab International Cement & Building Materials Conference (AICCE29), held in Cairo, Egypt, from 23–25 November 2026. Engaging directly with global industry leaders, OEMs, and specialists opened new channels for knowledge exchange, green cement innovation, and strategic partnerships shaping the future of the region’s cement industry.',
      ar: 'شاركت شركة شيلد بفخر في فعاليات المؤتمر والمعرض العربي الدولي التاسع والعشرين لصناعة الأسمنت ومواد البناء (AICCE29) بالقاهرة خلال الفترة من ٢٣ إلى ٢٥ نوفمبر ٢٠٢٦. مثّل المؤتمر منصة مميزة لتبادل الخبرات مع كبرى الشركات والخبراء الدوليين، واستكشاف أحدث تقنيات الأسمنت الأخضر، وتوسيع شبكة الشراكات الاستراتيجية لمستقبل الصناعة.',
    },
    scopePoints: {
      en: ['Cairo, Egypt · 23–25 Nov 2026', 'Global OEM & EPC Networking', 'Green Cement & Automation Insights', 'Strategic Future Partnerships'],
      ar: ['القاهرة، مصر · ٢٣–٢٥ نوفمبر ٢٠٢٦', 'التواصل مع كبرى الشركات العالمية', 'استكشاف تقنيات الأسمنت الأخضر والأتمتة', 'بناء شراكات استراتيجية مستقبلية'],
    },
  },
];

export const UI = {
  nav: {
    operations: { en: 'Operations', ar: 'الأعمال' },
    capabilities: { en: 'Capabilities', ar: 'القدرات' },
    about: { en: 'About', ar: 'عن الشركة' },
    clients: { en: 'Clients', ar: 'العملاء' },
    location: { en: 'Location', ar: 'الموقع' },
  },
  intro: {
    skip: { en: 'Skip Intro', ar: 'تخطي' },
    tagline: { en: 'Industrial Engineering & Turnkey Execution', ar: 'الهندسة الصناعية والمشروعات المتكاملة' },
  },
  hero: {
    eyebrow: { en: 'Zahraa El Maadi · Cairo, Egypt', ar: 'زهراء المعادي · القاهرة، مصر' },
    lead: {
      en: 'Mechanical & steel structure fabrication, complete plant shutdowns, commissioning, and turnkey solutions trusted by Egypt’s leading cement and steel plants.',
      ar: 'تصنيع وتركيب الهياكل المعدنية والأعمال الميكانيكية، وعَمرات الإيقاف الشاملة، والتشغيل التجريبي، وحلول تسليم المفتاح لأكبر مصانع الأسمنت والصلب في مصر.',
    },
    primaryCta: { en: 'Explore Operations', ar: 'استعرض سجل الأعمال' },
    secondaryCta: { en: 'View Headquarters', ar: 'موقع المقر الرئيسي' },
    metrics: [
      { value: '2018', label: { en: 'Founded', ar: 'سنة التأسيس' } },
      { value: '51–200', label: { en: 'Engineers & Staff', ar: 'مهندس وفني' } },
      { value: '12', label: { en: 'Documented Milestones', ar: 'محطة ومشروع موثّق' } },
      { value: '101', label: { en: 'Site Field Photos', ar: 'صورة ميدانية موثقة' } },
    ],
    pauseVideo: { en: 'Pause video', ar: 'إيقاف الفيديو' },
    playVideo: { en: 'Play video', ar: 'تشغيل الفيديو' },
  },
  operations: {
    title: { en: 'Operations & Track Record', ar: 'سجل العمليات وسوابق الأعمال' },
    subtitle: {
      en: 'Ordered chronologically from our earliest milestone to our latest participation — every image captured live on site.',
      ar: 'مرتّب زمنياً من الأقدم إلى الأحدث — كل صورة موثقة مباشرة من مواقع التنفيذ الفعلية.',
    },
    searchPlaceholder: {
      en: 'Search projects, equipment, plants...',
      ar: 'ابحث في المشاريع، المعدات، المصانع...',
    },
    oldestFirst: { en: 'Oldest → Newest', ar: 'الأقدم ← الأحدث' },
    newestFirst: { en: 'Newest → Oldest', ar: 'الأحدث ← الأقدم' },
    views: {
      grid: { en: 'Grid', ar: 'شبكة' },
      timeline: { en: 'Timeline', ar: 'خط زمني' },
      table: { en: 'Ledger', ar: 'جدول' },
    },
    categories: {
      all: { en: 'All', ar: 'الكل' },
      cement: { en: 'Cement Plants', ar: 'مصانع الأسمنت' },
      steel: { en: 'Steel & Shutdowns', ar: 'الصلب والإيقافات' },
      'bulk-handling': { en: 'Bulk Handling', ar: 'مناولة السائب' },
      'heavy-maintenance': { en: 'Heavy Maintenance', ar: 'الصيانة الثقيلة' },
      conferences: { en: 'Conferences', ar: 'المؤتمرات' },
    },
    photosLabel: { en: 'photos', ar: 'صورة' },
    inspectProject: { en: 'View Case Study', ar: 'عرض التفاصيل' },
    emptyState: {
      en: 'No matching operations found. Try clearing your search or selecting another sector.',
      ar: 'لا توجد نتائج مطابقة. جرّب مسح البحث أو اختيار تصنيف آخر.',
    },
    resetFilters: { en: 'Reset Filters', ar: 'إعادة ضبط البحث' },
    tableHeaders: {
      index: { en: '#', ar: '#' },
      project: { en: 'Project / Milestone', ar: 'المشروع / المحطة' },
      sector: { en: 'Sector', ar: 'القطاع' },
      media: { en: 'Gallery', ar: 'الصور' },
      action: { en: 'Details', ar: 'التفاصيل' },
    },
  },
  capabilities: {
    title: { en: 'What We Do', ar: 'مجالات عملنا وقدراتنا الهندسية' },
    subtitle: {
      en: 'An integrated industrial contracting partner covering fabrication, heavy rigging, shutdown turnarounds, safety systems, and local manufacturing.',
      ar: 'شريك مقاولات صناعية متكامل يغطي التصنيع، والرفع الثقيل، وعَمرات الإيقاف، وأنظمة السلامة، والتصنيع المحلي.',
    },
    specialtiesLabel: { en: 'Core Specialties', ar: 'التخصصات الرئيسية' },
  },
  about: {
    title: { en: 'About Shield Engineering', ar: 'عن شركة شيلد الهندسية' },
    visionTitle: { en: 'Our Vision', ar: 'رؤيتنا' },
    missionTitle: { en: 'Our Mission', ar: 'رسالتنا' },
    profileTitle: { en: 'Corporate Profile', ar: 'البطاقة التعريفية' },
    rows: {
      legalName: { en: 'Legal Entity', ar: 'الكيان القانوني' },
      industry: { en: 'Industry', ar: 'المجال المهني' },
      founded: { en: 'Established', ar: 'تاريخ التأسيس' },
      size: { en: 'Company Size', ar: 'حجم الشركة' },
      type: { en: 'Ownership', ar: 'نوع الملكية' },
      hq: { en: 'Headquarters', ar: 'المقر الرئيسي' },
    },
  },
  clients: {
    title: { en: 'Trusted by Industry Leaders', ar: 'موثوقون من كبرى الكيانات الصناعية' },
    subtitle: {
      en: 'Proven execution inside Egypt’s highest-demand cement and steel manufacturing plants.',
      ar: 'سجل تنفيذ فعلي داخل أكبر وأهم مصانع الأسمنت والصلب في مصر.',
    },
  },
  location: {
    title: { en: 'Headquarters Location', ar: 'موقع المقر الرئيسي' },
    subtitle: {
      en: 'Visit Shield Engineering at our Cairo headquarters in Zahraa El Maadi.',
      ar: 'المقر الرئيسي لشركة شيلد الهندسية في زهراء المعادي، القاهرة.',
    },
    addressLabel: { en: 'Office Address', ar: 'العنوان' },
    plusCodeLabel: { en: 'Map Reference', ar: 'مرجع الخريطة' },
    openMaps: { en: 'Open in Google Maps', ar: 'فتح الموقع على خرائط Google' },
  },
  modal: {
    close: { en: 'Close', ar: 'إغلاق' },
    scopeTitle: { en: 'Execution Scope', ar: 'نطاق التنفيذ' },
    prevProject: { en: 'Previous Milestone', ar: 'المشروع السابق' },
    nextProject: { en: 'Next Milestone', ar: 'المشروع التالي' },
    milestone: { en: 'Milestone', ar: 'محطة' },
  },
  footer: {
    replayIntro: { en: 'Replay Intro', ar: 'إعادة الافتتاحية' },
    rights: {
      en: '© 2026 Shield Engineering — All rights reserved.',
      ar: '© ٢٠٢٦ شيلد الهندسية — جميع الحقوق محفوظة.',
    },
  },
};
