export interface VideoClip {
  id: string;
  title: string;
  style: string;
  duration: string;
  videoUrl: string;
  thumbnail: string;
}

export interface LetterItem {
  id: number;
  title: string;
  category: 'تقليدية' | 'مضيئة' | 'متحركة' | 'انفينيتي';
  image: string;
  videoThumb: string;
  videoUrl: string;
  videos: VideoClip[];
  material: string;
  lighting: string;
  desc: string;
}

export interface ServiceItem {
  id: number;
  title: string;
  category: string;
  image: string;
  videoThumb: string;
  videoUrl: string;
  videos: VideoClip[];
  desc: string;
  features: string[];
  priceRange: string;
}

export interface GalleryItem {
  id: number;
  title: string;
  category: string;
  image: string;
}

export interface LibraryCategoryMeta {
  id: string;
  arLabel: string;
  enLabel: string;
}

export interface LibraryPhoto {
  id: number;
  title: string;
  categoryId: string;
  categoryAr: string;
  image: string;
  aspect: string;
}

export interface VideoItem {
  id: number;
  title: string;
  duration: string;
  thumbnail: string;
  videoUrl: string;
  category: string;
  style: string;
  description: string;
  clips?: VideoClip[];
  initialClipIndex?: number;
}

function mixkitVideo(mixkitId: string, title: string, style: string, duration: string): VideoClip {
  return {
    id: `clip-${mixkitId}-${style}`,
    title,
    style,
    duration,
    videoUrl: `https://assets.mixkit.co/videos/${mixkitId}/${mixkitId}-720.mp4`,
    thumbnail: `https://assets.mixkit.co/videos/${mixkitId}/${mixkitId}-thumb-720-0.jpg`,
  };
}

export const LETTERS_GALLERY: LetterItem[] = [
  {
    id: 1,
    title: "حروف أكريليك (Acrylic Letters)",
    category: "تقليدية",
    image: "/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg",
    videoThumb: "/assets/library/Acrylic-Letters/acrylic_luxury_marble.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22011/22011-720.mp4",
    videos: [
      mixkitVideo("22011", "تشكيل وتصنيع الحرف المجسم 3D", "تشكيل ثلاثي الأبعاد", "00:22"),
      mixkitVideo("22012", "دقة الحفر والقص للأكريليك النقي", "تفاصيل القص الدقيق", "00:17"),
      mixkitVideo("4447", "السطوع النهائي لحروف الأكريليك بالواجهة", "عرض الواجهة الليلي", "00:18"),
    ],
    material: "أكريليك نقي عالي الجودة مقطوع بالليزر بدقة متناهية",
    lighting: "بدون إضاءة أو إضاءة داخلية اختيارية",
    desc: "تتميز بسطح أملس لامع ومظهر عصري يناسب واجهات المحلات والشركات الكبرى."
  },
  {
    id: 2,
    title: "حروف استانلس ستيل (Stainless Steel)",
    category: "تقليدية",
    image: "/assets/library/Mirror-Letters/mirror_stainless_luxe.jpg",
    videoThumb: "/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg",
    videoUrl: "https://assets.mixkit.co/videos/15031/15031-720.mp4",
    videos: [
      mixkitVideo("15031", "لحام وتجميع حروف الاستانلس 304", "لحام ليزر احترافي", "00:21"),
      mixkitVideo("47295", "تشطيب وصقل الحواف المعدنية للمرآة", "تلميع وصقل المعدن", "00:15"),
      mixkitVideo("24081", "تقطيع ألواح الاستانلس بدقة عالية", "تقطيع المعادن", "00:18"),
    ],
    material: "ستانلس 304 غير قابل للصدأ (ذهبي أو فضي مرآة / مطفأ)",
    lighting: "إضاءة خلفية هالة (Halo) أو حفر بالليزر",
    desc: "تعكس الفخامة الملكية وتتحمل أقصى ظروف الطقس لعقود طويلة."
  },
  {
    id: 3,
    title: "حروف كلادينج (Cladding Letters)",
    category: "تقليدية",
    image: "/assets/library/Cladding-Letters/cladding_khedive_facade.jpg",
    videoThumb: "/assets/aistudio/00_homepage_hero.jpg",
    videoUrl: "https://assets.mixkit.co/videos/47293/47293-720.mp4",
    videos: [
      mixkitVideo("47293", "تجهيز الشاسيه الحديدي للكلادينج", "تثبيت الهياكل", "00:19"),
      mixkitVideo("20995", "تفريغ وتقطيع ألواح الألومنيوم", "قص ماكينات CNC", "00:16"),
      mixkitVideo("27856", "المظهر التجاري للواجهات المضيئة", "واجهة تجارية متكاملة", "00:25"),
    ],
    material: "ألواح كلادينج ألومنيوم مقاومة للحرارة والأمطار",
    lighting: "بارزة مجسمة مع ليد داخلي أو بارز",
    desc: "تتميز بصلابة فائقة وتوافق تام مع واجهات الكلادينج الكبرى."
  },
  {
    id: 4,
    title: "حروف PVC (PVC Letters)",
    category: "تقليدية",
    image: "/assets/library/Acrylic-Letters/acrylic_luxury_marble.jpg",
    videoThumb: "/assets/library/Sign-Boards/exhibition_booth_velora.jpg",
    videoUrl: "https://assets.mixkit.co/videos/21085/21085-720.mp4",
    videos: [
      mixkitVideo("21085", "تشكيل خامات PVC المضغوطة", "تشكيل CNC", "00:15"),
      mixkitVideo("22008", "تنفيذ الحروف المجسمة بدقة الحواف", "تجسيم هندسي", "00:19"),
      mixkitVideo("48517", "تشطيب الطبقات والدهان الحراري", "تشطيب يدوي دقيق", "00:16"),
    ],
    material: "ألواح بي في سي مضغوطة كثيفة وخفيفة الوزن",
    lighting: "دهان دوكو حراري بألوان مخصصة",
    desc: "حل اقتصادي مثالي للديكورات الداخلية ولافتات المكاتب والمعارض."
  },
  {
    id: 5,
    title: "حروف فوم (Foam Letters)",
    category: "تقليدية",
    image: "/assets/library/Sign-Boards/exhibition_booth_velora.jpg",
    videoThumb: "/assets/library/3D-Letters/cnc_wood_craft.jpg",
    videoUrl: "https://assets.mixkit.co/videos/27459/27459-720.mp4",
    videos: [
      mixkitVideo("27459", "تقطيع وتشكيل الأشكال المجسمة الخفيفة", "تشكيل سريع", "00:18"),
      mixkitVideo("44862", "قص المنحنيات الدائرية والزخرفية", "قص منحنيات", "00:20"),
      mixkitVideo("21803", "إنتاج الحروف الكبيرة للمؤتمرات", "تجهيز معارض", "00:16"),
    ],
    material: "فوم عالي الكثافة مقطوع حرارياً",
    lighting: "تشطيب وتشريب دهانات مضادة للرطوبة",
    desc: "خفيفة للغاية ومناسبة للحفلات، المؤتمرات، والديكورات المؤقتة والدائمة."
  },
  {
    id: 6,
    title: "حروف صاج مجلفن (Sheet Metal)",
    category: "تقليدية",
    image: "/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg",
    videoThumb: "/assets/library/Stainless-Steel-Letters/metal_perforated_gns.jpg",
    videoUrl: "https://assets.mixkit.co/videos/32818/32818-720.mp4",
    videos: [
      mixkitVideo("32818", "لحام شاسيه الصاج المجلفن الثقيل", "لحام صناعي", "00:16"),
      mixkitVideo("11717", "قص وتشكيل ألواح الصاج الضخمة", "تقطيع معادن", "00:21"),
      mixkitVideo("47292", "تجميع الحروف العملاقة للأسطح", "تثبيت وتجميع", "00:18"),
    ],
    material: "صاج حديد مجلفن مقاوم للصدأ ومدهون بالفرن الآلي",
    lighting: "إضاءة ليد داخلية أو بارزة",
    desc: "قوة تحمل هائلة للمقاسات الضخمة واليفط العالية على أسطح العمارات."
  },
  {
    id: 7,
    title: "حروف نحاس أصلي (Brass Letters)",
    category: "تقليدية",
    image: "/assets/library/3D-Letters/brass_wood_aurelian.jpg",
    videoThumb: "/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg",
    videoUrl: "https://assets.mixkit.co/videos/47642/47642-720.mp4",
    videos: [
      mixkitVideo("47642", "طرق وتشكيل المعادن النحاسية الفاخرة", "حرفية المعادن", "00:19"),
      mixkitVideo("20977", "معالجة وصهر الخامات المعدنية بالورشة", "صناعة فاخرة", "00:15"),
      mixkitVideo("46082", "تلميع الحروف النحاسية واللمسة النهائية", "صقل وتلميع", "00:17"),
    ],
    material: "نحاس أصلي لامع يعكس البريق الملكي",
    lighting: "إضاءة خلفية هالة ذهبية دافئة",
    desc: "تستخدم للبنوك، الفنادق الكبرى، والعيادات الفاخرة لتعبير عن الأصالة والفخامة."
  },
  {
    id: 8,
    title: "حروف خشبية طبيعية (Wood Letters)",
    category: "تقليدية",
    image: "/assets/library/3D-Letters/cnc_wood_craft.jpg",
    videoThumb: "/assets/library/3D-Letters/brass_wood_aurelian.jpg",
    videoUrl: "https://assets.mixkit.co/videos/44863/44863-720.mp4",
    videos: [
      mixkitVideo("44863", "تتبع الخطوط وقص الأخشاب بدقة", "قص ليزر وراوتر", "00:17"),
      mixkitVideo("45142", "تجهيز ألواح الخشب الطبيعي بالورشة", "تشغيل الأخشاب", "00:24"),
      mixkitVideo("44862", "تفريغ الزخارف الدائرية في الخشب", "تفاصيل فنية", "00:20"),
    ],
    material: "أخشاب طبيعية معالجة (زان أو جوز طبيعي CNC)",
    lighting: "إضاءة موجهة أو مخفية دافئة (Warm White)",
    desc: "تضفي طابعاً دافئاً ومودرن للمعارض والمكاتب والمتاجر الراقية."
  },
  {
    id: 9,
    title: "حروف Front Lit (إضاءة أمامية)",
    category: "مضيئة",
    image: "/assets/library/Front-Lit-Letters/front_lit_lumina.jpg",
    videoThumb: "/assets/library/Acrylic-Letters/acrylic_rgb_edge_s.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4246/4246-720.mp4",
    videos: [
      mixkitVideo("4246", "سطوع الإضاءة الأمامية بالواجهات الليلية", "إضاءة أمامية ساطعة", "00:20"),
      mixkitVideo("40702", "وضوح الحروف المضيئة من مسافات بعيدة", "رؤية ليلية واضحة", "00:15"),
      mixkitVideo("22011", "تصنيع الواجهة الأكريليك مع الإطار المعدني", "تصنيع Front Lit", "00:22"),
    ],
    material: "وجه أكريليك مضيء بالكامل وجوانب معدنية",
    lighting: "ليد أمامي ساطع يضيء وجه الحرف مباشرة",
    desc: "وضوح تام وقوة إضاءة خارقة تضمن رؤية لافتتك من مسافات بعيدة جداً ليلاً."
  },
  {
    id: 10,
    title: "حروف Back Lit (إضاءة خلفية)",
    category: "مضيئة",
    image: "/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg",
    videoThumb: "/assets/library/Back-Lit-Letters/halo_lit_gold_workshop.jpg",
    videoUrl: "https://assets.mixkit.co/videos/41155/41155-720.mp4",
    videos: [
      mixkitVideo("41155", "توهج الإضاءة الخلفية على واجهات المداخل", "إضاءة خلفية فاخرة", "00:14"),
      mixkitVideo("41154", "انعكاس الضوء الخلفي على الجدار ليلاً", "هالة جدارية", "00:16"),
      mixkitVideo("15031", "تجهيز الحامل الخلفي والوجه المعدني المعتم", "تصنيع وتثبيت", "00:21"),
    ],
    material: "وجه معدني معتم وخلفية أكريليك ناشرة للضوء",
    lighting: "إضاءة ليد تنعكس على الحائط لتشكل هالة ساحرة",
    desc: "تمنح مظهراً سينمائياً راقياً ومريحاً للعين في الفنادق والشركات الكبرى."
  },
  {
    id: 11,
    title: "حروف Halo Lit (هالة ضوئية ملكية)",
    category: "مضيئة",
    image: "/assets/library/Back-Lit-Letters/halo_lit_gold_workshop.jpg",
    videoThumb: "/assets/library/Cladding-Letters/halo_rgb_adidas.jpg",
    videoUrl: "https://assets.mixkit.co/videos/41154/41154-720.mp4",
    videos: [
      mixkitVideo("41154", "الهالة الملكية الدائرية حول الحرف المعدني", "هالة ضوئية دافئة", "00:16"),
      mixkitVideo("47295", "صقل وتلميع حواف الاستانلس والذهب", "تشطيب معدني", "00:15"),
      mixkitVideo("35317", "عرض الإضاءة المحيطية على الجدران الداكنة", "عرض جداري فاخر", "00:15"),
    ],
    material: "ستانلس أو نحاس بارز عن الحائط بمسافات مدروسة",
    lighting: "هالة ليد دائرية تحيط بالحرف بالكامل",
    desc: "أرقى أنواع الإضاءة التي تعطي عمقاً ثلاثي الأبعاد وهوية بصرية لا توصف."
  },
  {
    id: 12,
    title: "حروف Side Lit (إضاءة جانبية)",
    category: "مضيئة",
    image: "/assets/library/Stainless-Steel-Letters/side_halo_kaiser_metal.jpg",
    videoThumb: "/assets/library/Stainless-Steel-Letters/metal_perforated_gns.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35317/35317-720.mp4",
    videos: [
      mixkitVideo("35317", "خطوط الإضاءة الجانبية على الحروف الداكنة", "إضاءة جانبية مركزة", "00:15"),
      mixkitVideo("22954", "بريق الحواف الأكريليك في الظلام", "تباين ليلي حاد", "00:16"),
      mixkitVideo("21087", "تشكيل الجوانب الأكريليك الشفافة", "تصنيع Side Lit", "00:20"),
    ],
    material: "وجه معدني فاخر مع شريط أكريليك مضيء في الجوانب",
    lighting: "إضاءة جانبية تخرج من جوانب الحرف ببريق هندسي ساحر",
    desc: "تصميم مبتكر يجمع بين فخامة المعدن الداكن وإشراقة الإضاءة الجانبية."
  },
  {
    id: 13,
    title: "حروف Double Lit (إضاءة مزدوجة)",
    category: "مضيئة",
    image: "/assets/library/Double-Lit-Letters/double_lit_apex.jpg",
    videoThumb: "/assets/library/Smart-Letters/smart_rgb_shine.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22363/22363-720.mp4",
    videos: [
      mixkitVideo("22363", "قوة الإضاءة المزدوجة أمامية وخلفية", "إضاءة مزدوجة 360°", "00:20"),
      mixkitVideo("4447", "سطوع فائق في الواجهات التجارية الكبرى", "توهج مزدوج", "00:18"),
      mixkitVideo("22428", "تجميع الطبقات الأكريليك والمعدنية بدقة", "تجميع مزدوج", "00:16"),
    ],
    material: "وجه أكريليك أوبال مع جسم معدني وخلفية مضيئة بالكامل",
    lighting: "إضاءة أمامية وخلفية متزامنة في آن واحد",
    desc: "تمنح أقصى درجات الإضاءة والوضوح الليلي بتأثير مزدوج مذهل."
  },
  {
    id: 14,
    title: "حروف RGB (ألوان متعددة ذكية)",
    category: "مضيئة",
    image: "/assets/library/Front-Lit-Letters/rgb_front_lit_mart.jpg",
    videoThumb: "/assets/library/LED-Strips/rgb_deep_return_yak.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34076/34076-720.mp4",
    videos: [
      mixkitVideo("34076", "تدرج الألوان الذكي والتحكم الرقمي RGB", "تغيير ألوان RGB", "00:15"),
      mixkitVideo("35327", "انسيابية ألوان الطيف داخل الحروف", "طيف لوني متجدد", "00:15"),
      mixkitVideo("31987", "برمجة لوحات التحكم والإضاءة الذكية", "برمجة إلكترونية", "00:18"),
    ],
    material: "حروف أكريليك ومعدن مجهزة بوحدات ليد RGB متطورة",
    lighting: "تحكم كامل بالألوان عبر الريموت أو تطبيق الهاتف",
    desc: "تتيح لك تغيير ألوان لافتتك بالكامل حسب المناسبة أو الهوية المطلوبة."
  },
  {
    id: 15,
    title: "حروف Neon Flex (نيون سيليكون عصري)",
    category: "مضيئة",
    image: "/assets/library/Neon-Flex-Letters/neon_flex_aurora_studio.jpg",
    videoThumb: "/assets/library/LED-Strips/wave_rgb_controller_revgrp.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4447/4447-720.mp4",
    videos: [
      mixkitVideo("4447", "حروف نيون سيليكون بتدرج لوني مبهر", "نيون فليكس ملون", "00:18"),
      mixkitVideo("4160", "لافتات نيون مضيئة بأشكال عصرية", "نيون تفاعلي", "00:14"),
      mixkitVideo("40702", "تصميمات نيون للمحلات والاستوديوهات", "نيون استوديوهات", "00:15"),
    ],
    material: "سيليكون مرن نيون عالي الجودة آمن وغير قابل للكسر",
    lighting: "إضاءة نيون متصلة ناعمة وساحرة",
    desc: "الموضة الأشهر للمحلات، الاستوديوهات، المعارض، والواجهات الحديثة."
  },
  {
    id: 16,
    title: "حروف Pixel LED (بيكسل ليد تفاعلي)",
    category: "متحركة",
    image: "/assets/library/LED-Modules/pixel_led_perforated.jpg",
    videoThumb: "/assets/library/Smart-Letters/smart_motion_channel.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35708/35708-720.mp4",
    videos: [
      mixkitVideo("35708", "نبضات ومصفوفات وحدات Pixel LED الرقمية", "بيكسل رقمي IC", "00:14"),
      mixkitVideo("18151", "تأثيرات الوميض والنجوم المضيئة بالليد", "وميض تفاعلي", "00:16"),
      mixkitVideo("31983", "اختبار مؤشرات ووحدات التحكم الذكية", "برمجة البكسل", "00:15"),
    ],
    material: "حروف مجهزة بوحدات بكسل ليد رقمية (IC)",
    lighting: "تأثيرات متحركة وبرامج إضاءة مبرمجة بالكمبيوتر",
    desc: "تخطف الأنظار بقوة عبر حركات إضاءة متسلسلة لا تتوقف."
  },
  {
    id: 17,
    title: "حروف Smart Motion (حركة ذكية)",
    category: "متحركة",
    image: "/assets/library/Smart-Letters/smart_motion_channel.jpg",
    videoThumb: "/assets/library/Smart-Letters/wave_effect_bruks.jpg",
    videoUrl: "https://assets.mixkit.co/videos/30337/30337-720.mp4",
    videos: [
      mixkitVideo("30337", "حركة إضاءة ذكية متزامنة عبر الممرات", "حركة ذكية متزامنة", "00:18"),
      mixkitVideo("34332", "مسارات ضوئية سريعة التفاعل", "استجابة فورية", "00:14"),
      mixkitVideo("31987", "ضبط سرعات وأنماط الكنترولر الذكي", "تحكم ذكي", "00:18"),
    ],
    material: "هيكل متطور مع وحدات تحكم ذكية (Smart Controllers)",
    lighting: "إضاءة تفاعلية تستجيب للصوت أو الحركة أو الوقت",
    desc: "التكنولوجيا الأحدث عالمياً للشركات التي تبحث عن التميز المطلق."
  },
  {
    id: 18,
    title: "حروف Chase Effect (تأثير المطاردة)",
    category: "متحركة",
    image: "/assets/library/Smart-Letters/chase_effect_lucky.jpg",
    videoThumb: "/assets/library/LED-Modules/pixel_led_perforated.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34332/34332-720.mp4",
    videos: [
      mixkitVideo("34332", "تأثير جريان ومطاردة الألوان بسرعة عالية", "مطاردة سريعة", "00:14"),
      mixkitVideo("35644", "خطوط ضوئية حمراء متتابعة ومتحركة", "تتابع ضوئي", "00:12"),
      mixkitVideo("4160", "إضاءة متتابعة تجذب أنظار المارة ليلاً", "جذب بصري", "00:14"),
    ],
    material: "حروف مجهزة بمسارات ليد متتابعة",
    lighting: "إضاءة تجري وتطارد بعضها البعض داخل حروف الاسم",
    desc: "حركة بصرية مذهلة تجبر المارة على التركيز التام مع لافتتك."
  },
  {
    id: 19,
    title: "حروف Wave Effect (تأثير الأمواج الضوئية)",
    category: "متحركة",
    image: "/assets/library/LED-Strips/wave_rgb_controller_revgrp.jpg",
    videoThumb: "/assets/library/Smart-Letters/wave_effect_bruks.jpg",
    videoUrl: "https://assets.mixkit.co/videos/18151/18151-720.mp4",
    videos: [
      mixkitVideo("18151", "انسيابية الأمواج الضوئية المتدرجة", "أمواج ضوئية", "00:16"),
      mixkitVideo("34734", "تدرجات ليزرية ناعمة ومتتالية", "تدرج ليزري", "00:15"),
      mixkitVideo("30337", "انتقال الموجة اللونية عبر الواجهة", "موجة متصلة", "00:18"),
    ],
    material: "تصميم هندسي متقدم مع برمجة موجات ليد متدرجة",
    lighting: "إضاءة تنساب على شكل موجات متتالية ساحرة",
    desc: "تضفي طابعاً انسيابياً راقياً على الواجهات والمعارض الكبرى."
  },
  {
    id: 20,
    title: "حروف متغيرة الألوان (Color Changing)",
    category: "متحركة",
    image: "/assets/library/Smart-Letters/color_changing_remote_ue.jpg",
    videoThumb: "/assets/library/Smart-Letters/smart_rgb_shine.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22954/22954-720.mp4",
    videos: [
      mixkitVideo("22954", "تغير تلقائي بين ألوان النيون الساطعة", "تبديل لوني تلقائي", "00:16"),
      mixkitVideo("34076", "دوران وتبدل ملايين التدرجات اللونية", "ملايين الألوان", "00:15"),
      mixkitVideo("22363", "واجهة مضيئة متغيرة الطابع طوال الليل", "تجدد مستمر", "00:20"),
    ],
    material: "أكريليك خاص مع ليد ذكي ووحدة تحكم لاسلكية",
    lighting: "تدرج تلقائي أو يدوي عبر الريموت بين مئات الألوان",
    desc: "تغير مظهر واجهتك بالكامل طوال ساعات الليل لجذب انتباه الجميع."
  },
  {
    id: 21,
    title: "حروف Infinity Mirror (المرايا اللانهائية)",
    category: "انفينيتي",
    image: "/assets/library/Mirror-Letters/infinity_mirror_silver.jpg",
    videoThumb: "/assets/library/Endless-Letters/infinity_3d_purple_r.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35327/35327-720.mp4",
    videos: [
      mixkitVideo("35327", "عمق المرايا اللانهائية داخل الحرف الهندسي", "عمق انفينيتي", "00:15"),
      mixkitVideo("35644", "انعكاس الأضواء المتكرر داخل النفق المرآتي", "انعكاس متكرر", "00:12"),
      mixkitVideo("14134", "إضاءة بنفسجية وزرقاء بعمق لا نهائي", "طيف أزرق وبنفسجي", "00:18"),
    ],
    material: "تقنية مرايا أحادية الاتجاه (Two-way Mirror) مع ليد داخلي عميق",
    lighting: "تأثير بصري يعطي عمقاً لا نهائياً داخل الحرف الواحد",
    desc: "تحفة بصرية مرعبة ومذهلة تجعل الناظر يشعر وكأن الحرف يمتد إلى ما لا نهاية."
  },
  {
    id: 22,
    title: "حروف Endless Tunnel (النفق اللانهائي)",
    category: "انفينيتي",
    image: "/assets/library/Endless-Letters/endless_tunnel_infinite.jpg",
    videoThumb: "/assets/library/Mirror-Letters/infinity_mirror_silver.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35644/35644-720.mp4",
    videos: [
      mixkitVideo("35644", "تجربة النفق الضوئي اللانهائي متعدد الطبقات", "نفق ضوئي عميق", "00:12"),
      mixkitVideo("34731", "نفق دائري مضيء بأطياف خضراء وزرقاء", "نفق دائري متدرج", "00:14"),
      mixkitVideo("35327", "انكسار الضوء في المرايا المتقابلة", "تداخل مرآتي", "00:15"),
    ],
    material: "تصميم هندسي متعدد الطبقات العاكسة والمضيئة",
    lighting: "أنفاق ضوئية متداخلة لا تنتهي",
    desc: "تكنولوجيا المستقبل في الإعلانات، تسرق الأبصار وتمنح شركتك طابعاً تكنولوجياً فائقاً."
  },
  {
    id: 23,
    title: "حروف مرايا لا نهائية (Infinite Mirrors)",
    category: "انفينيتي",
    image: "/assets/library/Endless-Letters/infinity_gold_s.jpg",
    videoThumb: "/assets/library/Endless-Letters/infinity_rgb_hp.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34731/34731-720.mp4",
    videos: [
      mixkitVideo("34731", "انعكاسات ضوئية متتالية لمداخل الشركات", "مرايا فاخرة", "00:14"),
      mixkitVideo("14134", "عمق الألوان الهادئة والمشرقة في آن واحد", "توهج عميق", "00:18"),
      mixkitVideo("23230", "المعايرة الهندسية للطبقات العاكسة", "ضبط هندسي", "00:22"),
    ],
    material: "مرايا عاكسة ذهبية معزولة بدقة هندسية",
    lighting: "انعكاسات ضوئية متسلسلة ومتداخلة",
    desc: "تصميم فاخر جداً للمداخل، الاستقبال، والواجهات الداخلية للشركات الكبرى."
  },
  {
    id: 24,
    title: "حروف Infinity RGB (انفينيتي ملونة)",
    category: "انفينيتي",
    image: "/assets/library/Endless-Letters/infinity_rgb_hp.jpg",
    videoThumb: "/assets/library/Endless-Letters/infinity_gold_s.jpg",
    videoUrl: "https://assets.mixkit.co/videos/14134/14134-720.mp4",
    videos: [
      mixkitVideo("14134", "دمج تقنية المرايا مع ألوان RGB المتحركة", "انفينيتي ملونة", "00:18"),
      mixkitVideo("34076", "نقاط ضوئية متبدلة داخل النفق المرآتي", "نقاط RGB", "00:15"),
      mixkitVideo("35327", "استعراض ألوان الطيف داخل الحرف الثلاثي", "عرض طيفي", "00:15"),
    ],
    material: "دمج تقنية المرايا اللانهائية مع ليد RGB ذكي",
    lighting: "أنفاق ضوئية متغيرة الألوان بلا حدود",
    desc: "الجمع الأقوى بين الإبهار البصري والتقنية الحديثة المتقدمة."
  },
  {
    id: 25,
    title: "حروف Infinity 3D (انفينيتي ثلاثية الأبعاد)",
    category: "انفينيتي",
    image: "/assets/library/Endless-Letters/infinity_3d_purple_r.jpg",
    videoThumb: "/assets/library/Endless-Letters/endless_tunnel_infinite.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34734/34734-720.mp4",
    videos: [
      mixkitVideo("34734", "تأثيرات ليزرية ثلاثية الأبعاد في العمق", "عمق 3D ليزري", "00:15"),
      mixkitVideo("35708", "نقاط مضيئة تتعمق داخل هيكل الحرف", "تجسيم مضاعف", "00:14"),
      mixkitVideo("22008", "تصنيع الإطار الثلاثي الأبعاد المتين", "هيكل 3D متقن", "00:19"),
    ],
    material: "حروف مجسمة 3D بعمق مضاعف ومرايا لا نهائية",
    lighting: "تأثيرات ثلاثية الأبعاد تنبض بالحياة",
    desc: "قمة الفخامة والابداع في صناعة الحروف الإعلانية حصرياً لدى مهندس محمود شعبان."
  },
  {
    id: 26,
    title: "حروف سوفت المضيئة (Soft Letters)",
    category: "مضيئة",
    image: "/assets/library/Soft-Letters/soft_silicone_sola.jpg",
    videoThumb: "/assets/library/Neon-Flex-Letters/neon_flex_aurora_studio.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4447/4447-720.mp4",
    videos: [
      mixkitVideo("4447", "توهج السيليكون الناعم والمتجانس للواجهات", "إضاءة ناعمة دافئة", "00:18"),
      mixkitVideo("41155", "لمسة الإضاءة الدافئة لمداخل الكافيهات والمتاجر", "واجهات متاجر", "00:14"),
      mixkitVideo("22011", "تشكيل القوالب الناعمة والمجسمة بدقة", "تشكيل هندسي", "00:22"),
    ],
    material: "سيليكون مصبوب وأكريليك مصنفر بحواف ناعمة متجانسة",
    lighting: "إضاءة منتشرة ناعمة بلا نقاط ضوئية حادة",
    desc: "تصميم مودرن دافئ يخطف الأنظار للبوتيكات، الكافيهات الفاخرة، والاستوديوهات."
  },
  {
    id: 27,
    title: "حروف الظل الضوئي (Drop Shadow Letters)",
    category: "مضيئة",
    image: "/assets/library/Drop-Shadow-Letters/drop_shadow_nova.jpg",
    videoThumb: "/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg",
    videoUrl: "https://assets.mixkit.co/videos/41154/41154-720.mp4",
    videos: [
      mixkitVideo("41154", "انعكاس الهالة والظل الضوئي على الجدار", "ظل ضوئي خلفي", "00:16"),
      mixkitVideo("35317", "إبراز العمق ثلاثي الأبعاد بالضوء الخلفي", "عمق هندسي", "00:15"),
      mixkitVideo("47295", "تشطيب الحروف المعدنية مع المسامير الفاصلة", "تثبيت Standoffs", "00:15"),
    ],
    material: "معدن برونز أو ستانلس مطفأ مثبت بمسافات بارزة على الحجر",
    lighting: "إضاءة خلفية دافئة ترسم هالة وظلاً معمارياً متدرجاً",
    desc: "فخامة معمارية نادرة تجمع بين نحت الظل وتوهج الإضاءة الخلفية الراقية."
  }
];

export const SERVICES: ServiceItem[] = [
  {
    id: 1,
    title: "واجهات الكلادينج الفاخرة",
    category: "واجهات وتكسيات",
    image: "/assets/library/Cladding-Letters/cladding_khedive_facade.jpg",
    videoThumb: "/assets/aistudio/00_homepage_hero.jpg",
    videoUrl: "https://assets.mixkit.co/videos/47293/47293-720.mp4",
    videos: [
      mixkitVideo("47293", "تجهيز الشاسيه الحديدي لواجهات الكلادينج", "تأسيس هندسي", "00:19"),
      mixkitVideo("27856", "مظهر الواجهات التجارية الحديثة ليلاً", "تشطيب الواجهة", "00:25"),
      mixkitVideo("20995", "قص وتشكيل ألواح الكلادينج بالماكينات", "تشكيل CNC", "00:16"),
    ],
    desc: "تكسيات واجهات المحلات والشركات بأجود ألواح الكلادينج المقاومة للحرارة والأمطار، مع ضمان ضد العيوب وتركيب هندسي دقيق.",
    features: ["مقاومة تامة للعوامل الجوية", "تنوع هائل في الألوان والألواح", "هيكل حديدي مجلفن بالكامل", "ضمان معتمد يصل لـ 10 سنوات"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 2,
    title: "حروف الأكريليك البارزة (3D)",
    category: "حروف بارزة",
    image: "/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg",
    videoThumb: "/assets/library/Acrylic-Letters/acrylic_luxury_marble.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22011/22011-720.mp4",
    videos: [
      mixkitVideo("22011", "تصنيع وتشكيل حروف الأكريليك 3D", "تشكيل الحروف", "00:22"),
      mixkitVideo("22012", "لقطة قريبة لدقة التقطيع والتشطيب", "دقة الليزر", "00:17"),
      mixkitVideo("4246", "سطوع حروف الأكريليك على الواجهة", "سطوع ليلي", "00:20"),
    ],
    desc: "حروف أكريليك مجسمة تقطع بأحدث ماكينات الليزر CNC بدقة متناهية، تمنح علامتك التجارية مظهراً راقياً ومضيئاً.",
    features: ["خامات أكريليك أصلية نقية", "قص ليزر فائق الدقة", "مقاومة للاصفرار والشمس", "ألوان زاهية تخطف الأنظار"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 3,
    title: "حروف استانلس ستيل (مرآة ومطفأ)",
    category: "حروف بارزة",
    image: "/assets/library/Mirror-Letters/mirror_stainless_luxe.jpg",
    videoThumb: "/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg",
    videoUrl: "https://assets.mixkit.co/videos/15031/15031-720.mp4",
    videos: [
      mixkitVideo("15031", "لحام حروف الاستانلس 304 بدقة ليزرية", "لحام ليزر", "00:21"),
      mixkitVideo("47295", "صقل وتشطيب الاستانلس المرآة والمطفأ", "صقل وتلميع", "00:15"),
      mixkitVideo("24081", "تقطيع الحروف المعدنية المقاومة للصدأ", "تقطيع المعادن", "00:18"),
    ],
    desc: "حروف ستانلس ذهبي وفضي عيار 304 المقاوم للصدأ، تعكس الفخامة الملكية وتتحمل أقصى ظروف الطقس لعقود.",
    features: ["ستانلس 304 غير قابل للصدأ", "تشطيب مرآة (ميرور) أو مطفأ (حفر)", "لحام ليزر خالي من العيوب", "مظهر ملكي فخم"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 4,
    title: "الحروف المضيئة LED (إضاءة خلفية وأمامية)",
    category: "إضاءة وتقنيات",
    image: "/assets/library/Double-Lit-Letters/double_lit_apex.jpg",
    videoThumb: "/assets/library/LED-Strips/wave_rgb_controller_revgrp.jpg",
    videoUrl: "https://assets.mixkit.co/videos/41155/41155-720.mp4",
    videos: [
      mixkitVideo("41155", "إضاءة ليد خلفية وأمامية لواجهات المداخل", "إضاءة مزدوجة", "00:14"),
      mixkitVideo("22363", "واجهات تجارية عالية السطوع ليلاً", "سطوع فائق", "00:20"),
      mixkitVideo("41154", "توهج الهالة الخلفية الراقية Halo LED", "هالة ليد", "00:16"),
    ],
    desc: "أنظمة إضاءة ليد كورية ومستوردة عالية السطوع، تمنح حروف واجهتك إشعاعًا ساحرًا ليلاً ونهارًا.",
    features: ["ليد اقتصادي موفر للطاقة", "إضاءة خلفية (Halo) أو أمامية", "مقاوم للماء والرطوبة IP67", "ضمان حقيقي على الليد والمحولات"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 5,
    title: "حروف 3D مجسمة متطورة (Infinity & Smart)",
    category: "حروف بارزة",
    image: "/assets/library/Mirror-Letters/infinity_mirror_silver.jpg",
    videoThumb: "/assets/library/Endless-Letters/endless_tunnel_infinite.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35327/35327-720.mp4",
    videos: [
      mixkitVideo("35327", "تأثير المرايا اللانهائية والعمق ثلاثي الأبعاد", "انفينيتي 3D", "00:15"),
      mixkitVideo("35644", "الأنفاق الضوئية المتداخلة Smart Infinity", "نفق لا نهائي", "00:12"),
      mixkitVideo("34076", "تغيير ألوان RGB داخل المرايا العاكسة", "ألوان ذكية", "00:15"),
    ],
    desc: "تصاميم ثلاثية الأبعاد مبتكرة تدمج الأكريليك والمرايا اللانهائية والمعدن لخلق عمق بصري استثنائي للشركات الكبرى.",
    features: ["تصميم هندسي ثلاثي الأبعاد معقد", "تنسيق خامات متعددة ومرايا لا نهائية", "إبراز الهوية البصرية باحتراف", "تنفيذ مطابق للرسم الهندسي"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 6,
    title: "يفط الفليكس و البانر الدعائي",
    category: "يافتات وبانرات",
    image: "/assets/library/Sign-Boards/flex_lightbox_station_one.jpg",
    videoThumb: "/assets/library/Shop-Facades/nexus_channel_storefront.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4332/4332-720.mp4",
    videos: [
      mixkitVideo("4332", "صناديق وبانرات مضيئة بمقاسات ضخمة", "لوحات طرق", "00:22"),
      mixkitVideo("4442", "طباعة ألوان واضحة للنهار والليل", "طباعة عالية الدقة", "00:17"),
      mixkitVideo("47292", "شد الفليكس على شاسيهات حديدية متينة", "تصنيع الشاسيه", "00:18"),
    ],
    desc: "طباعة ديجيتال عالية الدقة على خامات فليكس ألمانية وفرنسية مقاومة للشمس، مع شد محترف وإضاءة داخلية متساوية.",
    features: ["طباعة بصبغات أصلية لا تبهت", "إضاءة ليد داخلية متجانسة", "شاسيه حديدي قوي ومتين", "سرعة في التنفيذ والتركيب"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 7,
    title: "يفط النيون (Neon & LED Neon)",
    category: "إضاءة وتقنيات",
    image: "/assets/library/Neon-Flex-Letters/neon_flex_aurora_studio.jpg",
    videoThumb: "/assets/library/Soft-Letters/soft_silicone_sola.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4447/4447-720.mp4",
    videos: [
      mixkitVideo("4447", "يفط نيون سيليكون عصرية بألوان متدرجة", "نيون سيليكون", "00:18"),
      mixkitVideo("4160", "لافتات نيون مرنة بتأثيرات حركية", "نيون متحرك", "00:14"),
      mixkitVideo("40702", "إضاءة نيون حديثة للمتاجر والمشاريع", "لافتات متاجر", "00:15"),
    ],
    desc: "نيون سيليكون مرن وعصري (LED Neon Flex) يضفي أجواءً سينمائية وساحرة على المحلات، الشركات، والاستوديوهات.",
    features: ["أشكال عصرية وألوان مبهرة", "مرن وآمن تماماً لا يكسر", "استهلاك منخفض للكهرباء", "تصميم شعارك أو اسمك بدقة"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 8,
    title: "واجهات المحلات التجارية الكاملة",
    category: "واجهات وتكسيات",
    image: "/assets/aistudio/00_homepage_hero.jpg",
    videoThumb: "/assets/library/Cladding-Letters/cladding_khedive_facade.jpg",
    videoUrl: "https://assets.mixkit.co/videos/27856/27856-720.mp4",
    videos: [
      mixkitVideo("27856", "تجهيز واجهات المحلات المتكاملة بالإضاءة", "واجهات متكاملة", "00:25"),
      mixkitVideo("4330", "واجهات عمرانية وتجارية بإضاءة ليلية", "معاينة عمرانية", "00:20"),
      mixkitVideo("32818", "تركيب وتلحيم الهياكل الخارجية للواجهة", "أعمال التركيب", "00:16"),
    ],
    desc: "حلول متكاملة لتجهيز واجهات المحلات من الألف إلى الياء (كلادينج، زجاج سيكوريت، إضاءة، يافتات، وبوابات).",
    features: ["تصميم هندسي 3D مجاني قبل التنفيذ", "التسليم على مفتاح", "أعلى معايير الأمان والجودة", "متابعة وصيانة دورية"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 9,
    title: "تجهيز المعارض والمؤتمرات",
    category: "معارض ومؤتمرات",
    image: "/assets/library/Sign-Boards/exhibition_booth_velora.jpg",
    videoThumb: "/assets/library/Smart-Letters/smart_motion_channel.jpg",
    videoUrl: "https://assets.mixkit.co/videos/30337/30337-720.mp4",
    videos: [
      mixkitVideo("30337", "إضاءة وتجهيز أجنحة المعارض والممرات", "تجهيز أجنحة", "00:18"),
      mixkitVideo("45142", "تنفيذ المنصات والديكورات الخشبية بالورشة", "تصنيع منصات", "00:24"),
      mixkitVideo("21803", "طباعة وتصنيع المجسمات الدعائية للمعارض", "مجسمات العرض", "00:16"),
    ],
    desc: "تصميم وتنفيذ أجنحة المعارض والمؤتمرات بأحدث الديكورات، الشاشات، ومنصات العرض التي تبرز قوة شركتك.",
    features: ["تصميم فريد يلفت الانتباه", "تركيب وفك سريع وآمن", "تجهيزات كهربائية وإضاءة شاملة", "إشراف هندسي كامل"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 10,
    title: "تصميمات وتجهيزات معارض السيارات",
    category: "معارض ومؤتمرات",
    image: "/assets/library/Shop-Facades/car_showroom_exotic_motors.jpg",
    videoThumb: "/assets/library/Cladding-Letters/cladding_khedive_facade.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34731/34731-720.mp4",
    videos: [
      mixkitVideo("34731", "أنظمة إضاءة هندسية لأسقف وواجهات المعارض", "إضاءة هندسية", "00:14"),
      mixkitVideo("35317", "واجهات داخلية مضيئة بشعارات الوكالات", "هوية المعارض", "00:15"),
      mixkitVideo("47293", "تجهيز الهياكل الواسعة والواجهات الزجاجية", "هياكل ضخمة", "00:19"),
    ],
    desc: "ديكورات واجهات وأرضيات وإضاءات خاصة بمعارض السيارات تضفي طابع الفخامة والرقي لعرض السيارات الفارهة.",
    features: ["إضاءة مخصصة لإبراز لمعان السيارات", "أرضيات إيبوكسي وسيراميك فاخر", "لافتات ضخمة وشاشات عرض", "واجهات زجاجية واسعة آمنة"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 11,
    title: "الدعاية الداخلية والخارجية للشركات",
    category: "دعاية وإعلان",
    image: "/assets/library/Drop-Shadow-Letters/drop_shadow_nova.jpg",
    videoThumb: "/assets/library/3D-Letters/brass_wood_aurelian.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22954/22954-720.mp4",
    videos: [
      mixkitVideo("22954", "لافتات الإرشاد والترحيب المضيئة للشركات", "لوحات إرشادية", "00:16"),
      mixkitVideo("41155", "لوحات استقبال الشركات بإضاءة متوازنة", "واجهات استقبال", "00:14"),
      mixkitVideo("23230", "مراجعة النماذج الهندسية قبل التنفيذ", "معايرة الجودة", "00:22"),
    ],
    desc: "لافتات الإرشادات الداخلية، لوحات الشركات، استكرات الحوائط والزجاج، وكل ما يحتاجه مقر شركتك لينطق احترافية.",
    features: ["تغطية شاملة لمقرات الشركات", "خامات معدنية وأكريليك فاخرة", "تركيب نظيف بدون إزعاج", "تصميم موحد لهوية الشركة"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 12,
    title: "كروت شخصية، فلايرات ومطبوعات فاخرة",
    category: "مطبوعات وهويات",
    image: "/assets/library/Sign-Boards/luxury_print_branding_kit.jpg",
    videoThumb: "/assets/library/Acrylic-Letters/acrylic_rgb_edge_s.jpg",
    videoUrl: "https://assets.mixkit.co/videos/25260/25260-720.mp4",
    videos: [
      mixkitVideo("25260", "مراحل الطباعة الرقمية عالية الدقة للمطبوعات", "طباعة فاخرة", "00:18"),
      mixkitVideo("48517", "التقطيع الدقيق للكروت والكتالوجات", "قص وتشطيب", "00:16"),
      mixkitVideo("22012", "طباعة ونحت تفاصيل العلامة التجارية", "تفاصيل دقيقة", "00:17"),
    ],
    desc: "مطبوعات تجارية بلمسات ملكية (كروت بارزة، سلوفان، ليزر كت، كاتالوجات، وفلايرات) تترك انطباعاً لا ينسى لدى عملائك.",
    features: ["ورق مقوى ثقيل فاخر", "تقطيع وحفر بالليزر والسلوفان", "ألوان طباعة واقعية زاهية", "تصميم إبداعي مجاني مع الطلب"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 13,
    title: "ديكورات إعلانية مبتكرة (نحاس وخشب)",
    category: "دعاية وإعلان",
    image: "/assets/library/3D-Letters/cnc_wood_craft.jpg",
    videoThumb: "/assets/library/3D-Letters/brass_wood_aurelian.jpg",
    videoUrl: "https://assets.mixkit.co/videos/44862/44862-720.mp4",
    videos: [
      mixkitVideo("44862", "قص الأخشاب الديكورية للأعمال الإعلانية", "ديكور خشب", "00:20"),
      mixkitVideo("47642", "صياغة وتشكيل النحاس للديكورات الفاخرة", "ديكور نحاس", "00:19"),
      mixkitVideo("44863", "رسم وتنفيذ الشعارات الجدارية البارزة", "شعارات جدارية", "00:17"),
    ],
    desc: "ديكورات جدارية ثلاثية الأبعاد، شعارات بارزة للإستقبال، وخلفيات تصوير مميزة ترفع قيمة علامتك التجارية.",
    features: ["أفكار عصرية غير تقليدية", "تنفيذ بخامات خشبية ومعدنية وأكريليك", "إضاءات مخفية ساحرة", "تركيب دقيق ونظيف"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 14,
    title: "تصميمات دعائية وهويات بصرية",
    category: "مطبوعات وهويات",
    image: "/assets/library/Soft-Letters/soft_silicone_sola.jpg",
    videoThumb: "/assets/library/Sign-Boards/luxury_print_branding_kit.jpg",
    videoUrl: "https://assets.mixkit.co/videos/21087/21087-720.mp4",
    videos: [
      mixkitVideo("21087", "نمذجة وتصنيع نماذج الهوية التجارية 3D", "نمذجة 3D", "00:20"),
      mixkitVideo("22428", "التنفيذ الميكانيكي والهندسي للشعارات", "تنفيذ الشعارات", "00:16"),
      mixkitVideo("25260", "إخراج المطبوعات والهويات البصرية", "إخراج الهوية", "00:18"),
    ],
    desc: "صناعة الهوية البصرية الكاملة، تصميم الشعارات (Logo)، المطبوعات، وإعلانات السوشيال ميديا باحترافية سينمائية.",
    features: ["هوية بصرية متكاملة وفريدة", "تسليم كافة الملفات المفتوحة", "تصاميم مخصصة لتميزك عن المنافسين", "إبداع بلا حدود"],
    priceRange: "حسب المقاس المطلوب"
  },
  {
    id: 15,
    title: "برمجة حروف ذكية وعروض مرئية (Promo)",
    category: "إضاءة وتقنيات",
    image: "/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg",
    videoThumb: "/assets/library/Smart-Letters/chase_effect_lucky.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35708/35708-720.mp4",
    videos: [
      mixkitVideo("35708", "برمجة الإضاءة التفاعلية وعروض Pixel LED", "برمجة بيكسل", "00:14"),
      mixkitVideo("34332", "تأثيرات الإضاءة السريعة للمحلات والواجهات", "مؤثرات حركية", "00:14"),
      mixkitVideo("31987", "إدارة وحدات التحكم وتوقيت العروض", "أنظمة تحكم", "00:18"),
    ],
    desc: "إنتاج عروض مرئية وبرمجة وحدات التحكم الذكية Pixel LED & Smart RGB لتظهر واجهتك بأقوى حلة ممكنة.",
    features: ["تصوير ومونتاج سينمائي 4K", "مؤثرات بصرية وبرمجة ليد مخصصة", "إعلانات جاهزة للنشر والترويج", "إبراز قوة شركتك بأفضل شكل"],
    priceRange: "حسب المقاس المطلوب"
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  { id: 1, title: "واجهة كلادينج ملكية لشركة كبرى", category: "واجهات", image: "/assets/library/Cladding-Letters/cladding_khedive_facade.jpg" },
  { id: 2, title: "حروف Double Lit مضيئة أمامياً وخلفياً", category: "حروف مضيئة", image: "/assets/library/Double-Lit-Letters/double_lit_apex.jpg" },
  { id: 3, title: "حروف استانلس مرآة ذهبي وفضي عيار 304", category: "استانلس", image: "/assets/library/Mirror-Letters/mirror_stainless_luxe.jpg" },
  { id: 4, title: "حروف الظل الضوئي Drop Shadow على الحجر", category: "حروف مضيئة", image: "/assets/library/Drop-Shadow-Letters/drop_shadow_nova.jpg" },
  { id: 5, title: "معرض سيارات بتجهيزات إضاءة هندسية", category: "معارض سيارات", image: "/assets/library/Shop-Facades/car_showroom_exotic_motors.jpg" },
  { id: 6, title: "يفطة نيون سيليكون بتدرج متعدد الألوان", category: "نيون", image: "/assets/library/Neon-Flex-Letters/neon_flex_aurora_studio.jpg" },
  { id: 7, title: "حروف سوفت Soft Letters المضيئة للمتاجر", category: "حروف مضيئة", image: "/assets/library/Soft-Letters/soft_silicone_sola.jpg" },
  { id: 8, title: "حروف خشب طبيعي محفورة بالـ CNC", category: "ديكورات", image: "/assets/library/3D-Letters/cnc_wood_craft.jpg" },
  { id: 9, title: "وحدات ليد وشرائط نيون وتجميع الصاج بالورشة", category: "واجهات", image: "/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg" },
];

export const VIDEOS: VideoItem[] = [
  {
    id: 1,
    title: "حروف نيون مضيئة متدرجة لافتات ليلية",
    duration: "00:18",
    thumbnail: "https://assets.mixkit.co/videos/4447/4447-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4447/4447-720.mp4",
    category: "حروف مضيئة ونيون",
    style: "نيون سيليكون ليلي",
    description: "استعراض حروف النيون المضيئة عالية السطوع وتدرج ألوانها على الواجهات التجارية ليلاً."
  },
  {
    id: 2,
    title: "ممر ثلاثي الأبعاد بحروف ولوحات نيون جدارية",
    duration: "00:15",
    thumbnail: "https://assets.mixkit.co/videos/35317/35317-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35317/35317-720.mp4",
    category: "حروف مضيئة ونيون",
    style: "إضاءة جدارية 3D",
    description: "تركيبات جدارية لإبراز الشعارات واليفط المضيئة داخل الممرات والمعارض التجارية."
  },
  {
    id: 3,
    title: "إضاءة نيون حديثة لمداخل الفنادق والشركات",
    duration: "00:14",
    thumbnail: "https://assets.mixkit.co/videos/41155/41155-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/41155/41155-720.mp4",
    category: "حروف مضيئة ونيون",
    style: "إضاءة مداخل فاخرة",
    description: "توزيع الإضاءة الخلفية والنيون على مداخل المباني الإدارية والفنادق الكبرى."
  },
  {
    id: 4,
    title: "حروف وأرقام نيون مضيئة عالية الوضوح",
    duration: "00:16",
    thumbnail: "https://assets.mixkit.co/videos/22954/22954-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22954/22954-720.mp4",
    category: "حروف مضيئة ونيون",
    style: "نيون إرشادي",
    description: "نماذج واقعية ليفط الأرقام والحروف المضيئة للإرشاد والواجهات المميزة."
  },
  {
    id: 5,
    title: "أنفاق إضاءة RGB هندسية بتأثير المرايا اللانهائية",
    duration: "00:15",
    thumbnail: "https://assets.mixkit.co/videos/35327/35327-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35327/35327-720.mp4",
    category: "انفينيتي و RGB",
    style: "مرايا لا نهائية 3D",
    description: "محاكاة بصرية لتقنية Infinity Mirror ذات الانعكاس العميق وتغير الألوان الذكي."
  },
  {
    id: 6,
    title: "خطوط ضوئية متداخلة بتقنية Endless Tunnel",
    duration: "00:12",
    thumbnail: "https://assets.mixkit.co/videos/35644/35644-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/35644/35644-720.mp4",
    category: "انفينيتي و RGB",
    style: "نفق ضوئي حركي",
    description: "تأثير النفق الضوئي المتواصل لإبهار الزائرين في المعارض والواجهات الحديثة."
  },
  {
    id: 7,
    title: "ممرات ومشاهد إضاءة LED ذكية متسلسلة",
    duration: "00:18",
    thumbnail: "https://assets.mixkit.co/videos/30337/30337-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/30337/30337-720.mp4",
    category: "انفينيتي و RGB",
    style: "برمجة Smart LED",
    description: "أنظمة إضاءة هندسية متزامنة بتحكم رقمي كامل للصالات والمعارض الكبرى."
  },
  {
    id: 8,
    title: "أنفاق ليد دائرية بتدرج لوني تفاعلي",
    duration: "00:14",
    thumbnail: "https://assets.mixkit.co/videos/34731/34731-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/34731/34731-720.mp4",
    category: "انفينيتي و RGB",
    style: "حلقات مضيئة",
    description: "إضاءة دائرية مستمرة تبرز العمق والانسيابية في الديكورات التكنولوجية."
  },
  {
    id: 9,
    title: "تشكيل وطباعة الحروف المجسمة 3D بدقة هندسية",
    duration: "00:22",
    thumbnail: "https://assets.mixkit.co/videos/22011/22011-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22011/22011-720.mp4",
    category: "تصنيع 3D و CNC",
    style: "تصنيع مجسمات",
    description: "لقطات حقيقية لتصنيع وتشكيل الحرف ثلاثي الأبعاد خطوة بخطوة بالماكينة."
  },
  {
    id: 10,
    title: "تصنيع مجسمات وأحرف ثلاثية الأبعاد معقدة",
    duration: "00:19",
    thumbnail: "https://assets.mixkit.co/videos/22008/22008-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22008/22008-720.mp4",
    category: "تصنيع 3D و CNC",
    style: "تشغيل آلي دقيق",
    description: "تنفيذ الأشكال والخطوط المعقدة للشعارات التجارية بأعلى معايير الدقة."
  },
  {
    id: 11,
    title: "ماكينات التشكيل الصناعي للحروف واليفط",
    duration: "00:20",
    thumbnail: "https://assets.mixkit.co/videos/21087/21087-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/21087/21087-720.mp4",
    category: "تصنيع 3D و CNC",
    style: "خطوط إنتاج حديثة",
    description: "تشغيل وحدات الإنتاج الحديثة لتجهيز خامات الأكريليك والبلاستيك الهندسي."
  },
  {
    id: 12,
    title: "لقطات قريبة لرأس الطباعة والتشكيل الحراري",
    duration: "00:17",
    thumbnail: "https://assets.mixkit.co/videos/22012/22012-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/22012/22012-720.mp4",
    category: "تصنيع 3D و CNC",
    style: "تفاصيل ميكانيكية",
    description: "إبراز الدقة المتناهية في بناء طبقات الحروف والمجسمات دون أي فواصل ظاهرة."
  },
  {
    id: 13,
    title: "لحام وتصنيع هياكل الحروف المعدنية بالورشة",
    duration: "00:21",
    thumbnail: "https://assets.mixkit.co/videos/15031/15031-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/15031/15031-720.mp4",
    category: "لحام وليزر ومعادن",
    style: "لحام استانلس",
    description: "أعمال اللحام الاحترافية لهياكل الحروف المعدنية والاستانلس ستيل عيار 304."
  },
  {
    id: 14,
    title: "لحام وتجميع شاسيهات الستانلس ستيل والصاج",
    duration: "00:16",
    thumbnail: "https://assets.mixkit.co/videos/32818/32818-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/32818/32818-720.mp4",
    category: "لحام وليزر ومعادن",
    style: "شاسيهات حديدية",
    description: "تثبيت وتجميع الشاسيهات المعدنية القوية لتحمل اليافتات الضخمة والواجهات."
  },
  {
    id: 15,
    title: "قص وتقطيع المعادن بالشرر الدقيق للواجهات",
    duration: "00:18",
    thumbnail: "https://assets.mixkit.co/videos/24081/24081-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/24081/24081-720.mp4",
    category: "لحام وليزر ومعادن",
    style: "قص معادن",
    description: "تقطيع الألواح المعدنية والنحاسية والحديدية بأبعاد هندسية مطابقة للتصميم."
  },
  {
    id: 16,
    title: "تشطيب وجلخ حواف الحروف المعدنية والستانلس",
    duration: "00:15",
    thumbnail: "https://assets.mixkit.co/videos/47295/47295-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/47295/47295-720.mp4",
    category: "لحام وليزر ومعادن",
    style: "تلميع وجلخ",
    description: "مراحل تنعيم وصقل حواف الاستانلس والنحاس للوصول للمسة مرآة فائقة النعومة."
  },
  {
    id: 17,
    title: "قص وتفريغ المنحنيات الخشبية للحروف الديكورية",
    duration: "00:20",
    thumbnail: "https://assets.mixkit.co/videos/44862/44862-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/44862/44862-720.mp4",
    category: "أخشاب ومطبوعات",
    style: "نجارة وديكور",
    description: "تشكيل الدوائر والمنحنيات في الأخشاب المعالجة للديكورات واللافتات الداخلية."
  },
  {
    id: 18,
    title: "تتبع الخطوط الهندسية في قص لوحات الأخشاب",
    duration: "00:17",
    thumbnail: "https://assets.mixkit.co/videos/44863/44863-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/44863/44863-720.mp4",
    category: "أخشاب ومطبوعات",
    style: "قص خطوط الحروف",
    description: "مراقبة جودة قص الخشب بدقة عالية لتطابق الحرف مع المخطط الهندسي."
  },
  {
    id: 19,
    title: "تجهيز ألواح الخشب واللافتات الداخلية بالمنشار",
    duration: "00:24",
    thumbnail: "https://assets.mixkit.co/videos/45142/45142-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/45142/45142-720.mp4",
    category: "أخشاب ومطبوعات",
    style: "تجهيز منصات العرض",
    description: "إعداد الهياكل الخشبية لأجنحة المعارض وخلفيات لوحات النحاس والخشب."
  },
  {
    id: 20,
    title: "قص وتشطيب المطبوعات والنماذج الورقية الدقيقة",
    duration: "00:16",
    thumbnail: "https://assets.mixkit.co/videos/48517/48517-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/48517/48517-720.mp4",
    category: "أخشاب ومطبوعات",
    style: "مطبوعات وهويات",
    description: "تفاصيل التشطيب الدقيق للكروت الفاخرة والبروشورات والنماذج الإعلانية."
  },
  {
    id: 21,
    title: "واجهات تجارية مضيئة ولافتات متعددة الأشكال",
    duration: "00:25",
    thumbnail: "https://assets.mixkit.co/videos/27856/27856-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/27856/27856-720.mp4",
    category: "واجهات ومعارض",
    style: "واجهات محلات",
    description: "جولة ليلية بين الواجهات التجارية المضاءة بالحروف البارزة ولوحات النيون."
  },
  {
    id: 22,
    title: "عروض الإضاءة التجارية واليفط الضخمة ليلاً",
    duration: "00:20",
    thumbnail: "https://assets.mixkit.co/videos/4246/4246-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4246/4246-720.mp4",
    category: "واجهات ومعارض",
    style: "إعلانات كبرى",
    description: "عرض تفاعلي لقوة جذب اللافتات الضخمة والإضاءات المبهرة ليلاً."
  },
  {
    id: 23,
    title: "لوحات إعلانية عملاقة وشاشات عرض بالواجهات",
    duration: "00:22",
    thumbnail: "https://assets.mixkit.co/videos/4332/4332-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/4332/4332-720.mp4",
    category: "واجهات ومعارض",
    style: "شاشات وبانرات",
    description: "أحدث تقنيات اللوحات العملاقة والشاشات المضيئة في الميادين والمراكز التجارية."
  },
  {
    id: 24,
    title: "لافتات المحلات المضيئة والنيون المفتوح",
    duration: "00:15",
    thumbnail: "https://assets.mixkit.co/videos/40702/40702-thumb-720-0.jpg",
    videoUrl: "https://assets.mixkit.co/videos/40702/40702-720.mp4",
    category: "واجهات ومعارض",
    style: "لافتات عرض",
    description: "نموذج لافتة مضيئة واضحة الألوان لجذب العملاء لمداخل المحلات التجارية."
  }
];

export const VIDEO_CATEGORIES = [
  'الكل',
  'حروف مضيئة ونيون',
  'انفينيتي و RGB',
  'تصنيع 3D و CNC',
  'لحام وليزر ومعادن',
  'أخشاب ومطبوعات',
  'واجهات ومعارض',
];

export const SERVICE_CATEGORIES = [
  'الكل',
  'واجهات وتكسيات',
  'حروف بارزة',
  'إضاءة وتقنيات',
  'يافتات وبانرات',
  'معارض ومؤتمرات',
  'دعاية وإعلان',
  'مطبوعات وهويات',
];

export const GALLERY_CATEGORIES = [
  'الكل',
  'واجهات',
  'حروف مضيئة',
  'استانلس',
  'معارض سيارات',
  'نيون',
  'ديكورات',
];

export const LETTER_CATEGORIES = [
  'الكل',
  'تقليدية',
  'مضيئة',
  'متحركة',
  'انفينيتي',
];

export const IMAGE_LIBRARY_CATEGORIES: LibraryCategoryMeta[] = [
  { id: '3D-Letters', arLabel: 'حروف 3D بارزة', enLabel: '3D Letters' },
  { id: 'Smart-Letters', arLabel: 'حروف ذكية سمارت', enLabel: 'Smart Letters' },
  { id: 'Mirror-Letters', arLabel: 'حروف المرايا', enLabel: 'Mirror Letters' },
  { id: 'Endless-Letters', arLabel: 'حروف لا نهاية', enLabel: 'Endless Letters' },
  { id: 'Double-Lit-Letters', arLabel: 'إضاءة مزدوجة', enLabel: 'Double Lit Letters' },
  { id: 'Soft-Letters', arLabel: 'حروف سوفت', enLabel: 'Soft Letters' },
  { id: 'Drop-Shadow-Letters', arLabel: 'الظل الضوئي', enLabel: 'Drop Shadow Letters' },
  { id: 'Acrylic-Letters', arLabel: 'حروف أكريليك', enLabel: 'Acrylic Letters' },
  { id: 'Stainless-Steel-Letters', arLabel: 'حروف استانلس', enLabel: 'Stainless Steel Letters' },
  { id: 'Cladding-Letters', arLabel: 'حروف كلادينج', enLabel: 'Cladding Letters' },
  { id: 'Neon-Flex-Letters', arLabel: 'نيون فليكس', enLabel: 'Neon Flex Letters' },
  { id: 'Front-Lit-Letters', arLabel: 'إضاءة أمامية', enLabel: 'Front Lit Letters' },
  { id: 'Back-Lit-Letters', arLabel: 'إضاءة خلفية', enLabel: 'Back Lit Letters' },
  { id: 'LED-Modules', arLabel: 'وحدات ليد', enLabel: 'LED Modules' },
  { id: 'LED-Strips', arLabel: 'شرائط الليد', enLabel: 'LED Strips' },
  { id: 'Sign-Boards', arLabel: 'اللوحات واليفط', enLabel: 'Sign Boards' },
  { id: 'Shop-Facades', arLabel: 'واجهات المحلات', enLabel: 'Shop Facades' },
];

export const IMAGE_LIBRARY: LibraryPhoto[] = [
  { id: 1, title: 'حروف نحاس وخشب مجسمة فاخرة — AURELIAN', categoryId: '3D-Letters', categoryAr: 'حروف 3D بارزة', image: '/assets/library/3D-Letters/brass_wood_aurelian.jpg', aspect: '16:9' },
  { id: 2, title: 'حروف خشب جوز طبيعي محفورة بالراوتر CNC — CRAFT', categoryId: '3D-Letters', categoryAr: 'حروف 3D بارزة', image: '/assets/library/3D-Letters/cnc_wood_craft.jpg', aspect: '4:3' },
  { id: 3, title: 'حروف Smart Motion متعددة الألوان بشق جانبي مضيء', categoryId: 'Smart-Letters', categoryAr: 'حروف ذكية سمارت', image: '/assets/library/Smart-Letters/smart_motion_channel.jpg', aspect: '1:1' },
  { id: 4, title: 'حروف Chase RGB تفاعلية بتأثير المطاردة — LUCKY', categoryId: 'Smart-Letters', categoryAr: 'حروف ذكية سمارت', image: '/assets/library/Smart-Letters/chase_effect_lucky.jpg', aspect: '1:1' },
  { id: 5, title: 'حروف Smart RGB بتدرج لوني رقمي — SHINE', categoryId: 'Smart-Letters', categoryAr: 'حروف ذكية سمارت', image: '/assets/library/Smart-Letters/smart_rgb_shine.jpg', aspect: '1:1' },
  { id: 6, title: 'حروف Wave Gradient مضيئة — BRUKS', categoryId: 'Smart-Letters', categoryAr: 'حروف ذكية سمارت', image: '/assets/library/Smart-Letters/wave_effect_bruks.jpg', aspect: '1:1' },
  { id: 7, title: 'حروف Color Changing مع وحدة ريموت كنترول ذكية — UE', categoryId: 'Smart-Letters', categoryAr: 'حروف ذكية سمارت', image: '/assets/library/Smart-Letters/color_changing_remote_ue.jpg', aspect: '4:3' },
  { id: 8, title: 'حروف استانلس مرآة ذهبي وفضي كروم فائق اللمعان — LUXE', categoryId: 'Mirror-Letters', categoryAr: 'حروف المرايا', image: '/assets/library/Mirror-Letters/mirror_stainless_luxe.jpg', aspect: '4:3' },
  { id: 9, title: 'حروف المرايا اللانهائية ستانلس فضي — INFINITY', categoryId: 'Mirror-Letters', categoryAr: 'حروف المرايا', image: '/assets/library/Mirror-Letters/infinity_mirror_silver.jpg', aspect: '16:9' },
  { id: 10, title: 'حروف النفق اللانهائي بالعمق الأزرق والبنفسجي — INFINITE', categoryId: 'Endless-Letters', categoryAr: 'حروف لا نهاية', image: '/assets/library/Endless-Letters/endless_tunnel_infinite.jpg', aspect: '16:9' },
  { id: 11, title: 'حرف R ثلاثي الأبعاد بتقنية Endless 3D البنفسجية', categoryId: 'Endless-Letters', categoryAr: 'حروف لا نهاية', image: '/assets/library/Endless-Letters/infinity_3d_purple_r.jpg', aspect: '1:1' },
  { id: 12, title: 'حرف S ذهبي لا نهائي بعمق مرآتي دافئ', categoryId: 'Endless-Letters', categoryAr: 'حروف لا نهاية', image: '/assets/library/Endless-Letters/infinity_gold_s.jpg', aspect: '1:1' },
  { id: 13, title: 'شعار HP بتأثير Infinity RGB المزدوج', categoryId: 'Endless-Letters', categoryAr: 'حروف لا نهاية', image: '/assets/library/Endless-Letters/infinity_rgb_hp.jpg', aspect: '1:1' },
  { id: 14, title: 'حروف Double Lit إضاءة أمامية وخلفية متزامنة — APEX', categoryId: 'Double-Lit-Letters', categoryAr: 'إضاءة مزدوجة', image: '/assets/library/Double-Lit-Letters/double_lit_apex.jpg', aspect: '4:3' },
  { id: 15, title: 'حروف سوفت المضيئة بتأثير سيليكون ناعم — SOLA', categoryId: 'Soft-Letters', categoryAr: 'حروف سوفت', image: '/assets/library/Soft-Letters/soft_silicone_sola.jpg', aspect: '4:3' },
  { id: 16, title: 'حروف الظل الضوئي Drop Shadow على الحجر الداكن — NOVA', categoryId: 'Drop-Shadow-Letters', categoryAr: 'الظل الضوئي', image: '/assets/library/Drop-Shadow-Letters/drop_shadow_nova.jpg', aspect: '4:3' },
  { id: 17, title: 'حروف أكريليك مضيئة على رخام أسود — LUXURY', categoryId: 'Acrylic-Letters', categoryAr: 'حروف أكريليك', image: '/assets/library/Acrylic-Letters/acrylic_luxury_marble.jpg', aspect: '16:9' },
  { id: 18, title: 'حروف أكريليك 3D منحوتة ومضيئة — LUXURIA', categoryId: 'Acrylic-Letters', categoryAr: 'حروف أكريليك', image: '/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg', aspect: '16:9' },
  { id: 19, title: 'حرف S أكريليك بوجه أبيض وإطار ألوان طيفية', categoryId: 'Acrylic-Letters', categoryAr: 'حروف أكريليك', image: '/assets/library/Acrylic-Letters/acrylic_rgb_edge_s.jpg', aspect: '4:3' },
  { id: 20, title: 'حروف استانلس ومعدن بإضاءة شق جانبي وخلفي — KAISER', categoryId: 'Stainless-Steel-Letters', categoryAr: 'حروف استانلس', image: '/assets/library/Stainless-Steel-Letters/side_halo_kaiser_metal.jpg', aspect: '1:1' },
  { id: 21, title: 'حروف معدنية بجوانب مثقبة مضيئة — GNS', categoryId: 'Stainless-Steel-Letters', categoryAr: 'حروف استانلس', image: '/assets/library/Stainless-Steel-Letters/metal_perforated_gns.jpg', aspect: '1:1' },
  { id: 22, title: 'واجهة كلادينج أسود وذهبي فاخرة — الخديوي', categoryId: 'Cladding-Letters', categoryAr: 'حروف كلادينج', image: '/assets/library/Cladding-Letters/cladding_khedive_facade.jpg', aspect: '16:9' },
  { id: 23, title: 'حروف كلادينج ومعدن بهالة RGB احترافية', categoryId: 'Cladding-Letters', categoryAr: 'حروف كلادينج', image: '/assets/library/Cladding-Letters/halo_rgb_adidas.jpg', aspect: '1:1' },
  { id: 24, title: 'لافتة نيون فليكس مرنة متعددة الألوان — AURORA', categoryId: 'Neon-Flex-Letters', categoryAr: 'نيون فليكس', image: '/assets/library/Neon-Flex-Letters/neon_flex_aurora_studio.jpg', aspect: '16:9' },
  { id: 25, title: 'حروف Front Lit بإطار استانلس مصقول — LUMINA', categoryId: 'Front-Lit-Letters', categoryAr: 'إضاءة أمامية', image: '/assets/library/Front-Lit-Letters/front_lit_lumina.jpg', aspect: '1:1' },
  { id: 26, title: 'حروف Front Lit بتدرج ألوان RGB — MART', categoryId: 'Front-Lit-Letters', categoryAr: 'إضاءة أمامية', image: '/assets/library/Front-Lit-Letters/rgb_front_lit_mart.jpg', aspect: '1:1' },
  { id: 27, title: 'حروف Back Lit ذهبية بهالة خلفية — ORUM & CO', categoryId: 'Back-Lit-Letters', categoryAr: 'إضاءة خلفية', image: '/assets/library/Back-Lit-Letters/back_lit_gold_orum.jpg', aspect: '16:9' },
  { id: 28, title: 'حروف ذهبية بالورشة أثناء اختبار الهالة الخلفية Halo', categoryId: 'Back-Lit-Letters', categoryAr: 'إضاءة خلفية', image: '/assets/library/Back-Lit-Letters/halo_lit_gold_workshop.jpg', aspect: '1:1' },
  { id: 29, title: 'وحدات ليد SMD وهيكل صاج مجلفن قيد التصنيع بالورشة', categoryId: 'LED-Modules', categoryAr: 'وحدات ليد', image: '/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg', aspect: '16:9' },
  { id: 30, title: 'حروف بيكسل ليد مكشوفة لوحدات الإضاءة البرمجية', categoryId: 'LED-Modules', categoryAr: 'وحدات ليد', image: '/assets/library/LED-Modules/pixel_led_perforated.jpg', aspect: '4:3' },
  { id: 31, title: 'شرائط ومسارات ليد موصولة بمحول البرمجة — REVGRP', categoryId: 'LED-Strips', categoryAr: 'شرائط الليد', image: '/assets/library/LED-Strips/wave_rgb_controller_revgrp.jpg', aspect: '1:1' },
  { id: 32, title: 'شرائط إضاءة RGB متدرجة بعمق معدني أسود — YAK', categoryId: 'LED-Strips', categoryAr: 'شرائط الليد', image: '/assets/library/LED-Strips/rgb_deep_return_yak.jpg', aspect: '1:1' },
  { id: 33, title: 'صندوق ضوئي ولافتة فليكس حديثة — STATION ONE', categoryId: 'Sign-Boards', categoryAr: 'اللوحات واليفط', image: '/assets/library/Sign-Boards/flex_lightbox_station_one.jpg', aspect: '16:9' },
  { id: 34, title: 'جناح معرض شركات وتجهيزات عرض — VELORA', categoryId: 'Sign-Boards', categoryAr: 'اللوحات واليفط', image: '/assets/library/Sign-Boards/exhibition_booth_velora.jpg', aspect: '16:9' },
  { id: 35, title: 'حزمة مطبوعات وهويات فاخرة بختم الذهب — AETHELRED', categoryId: 'Sign-Boards', categoryAr: 'اللوحات واليفط', image: '/assets/library/Sign-Boards/luxury_print_branding_kit.jpg', aspect: '16:9' },
  { id: 36, title: 'الواجهة الرئيسية الفاخرة بالأسود والذهبي (Hero Facade)', categoryId: 'Shop-Facades', categoryAr: 'واجهات المحلات', image: '/assets/library/Shop-Facades/hero_luxury_facade.jpg', aspect: '16:9' },
  { id: 37, title: 'معرض سيارات بتصميم إضاءة سداسية وواجهة كبرى — EXOTIC MOTORS', categoryId: 'Shop-Facades', categoryAr: 'واجهات المحلات', image: '/assets/library/Shop-Facades/car_showroom_exotic_motors.jpg', aspect: '16:9' },
  { id: 38, title: 'واجهة متجر تجاري بحروف مضيئة بارزة — NEXUS', categoryId: 'Shop-Facades', categoryAr: 'واجهات المحلات', image: '/assets/library/Shop-Facades/nexus_channel_storefront.jpg', aspect: '1:1' },
];

export interface HomepageVideoStage {
  id: string;
  label: string;
  title: string;
  videoUrl: string;
  posterUrl: string;
}

export interface HomepageVideosConfig {
  heroVideoUrl: string;
  heroPosterUrl: string;
  heroTitle: string;
  manufacturingVideoUrl: string;
  manufacturingPosterUrl: string;
  manufacturingTitle: string;
  manufacturingStages: HomepageVideoStage[];
  updatedAt: string;
}

export const DEFAULT_HOMEPAGE_VIDEOS: HomepageVideosConfig = {
  heroVideoUrl: 'https://assets.mixkit.co/videos/4246/4246-720.mp4',
  heroPosterUrl: '/assets/aistudio/00_homepage_hero.jpg',
  heroTitle: 'عرض سينمائي للواجهات المضيئة والحروف البارزة 3D',
  manufacturingVideoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
  manufacturingPosterUrl: '/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg',
  manufacturingTitle: 'رحلة التصنيع الهندسي من قص الليزر حتى التركيب النهائي',
  manufacturingStages: [
    {
      id: 'laser-cutting',
      label: 'قص الليزر',
      title: 'قص وتقطيع المعادن والاستانلس بالليزر بدقة هندسية',
      videoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
      posterUrl: '/assets/library/Stainless-Steel-Letters/side_halo_kaiser_metal.jpg',
    },
    {
      id: 'acrylic-forming',
      label: 'تشكيل الأكريليك',
      title: 'تشكيل وتفريغ مجسمات الأكريليك الثلاثية الأبعاد CNC',
      videoUrl: 'https://assets.mixkit.co/videos/22011/22011-720.mp4',
      posterUrl: '/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg',
    },
    {
      id: 'led-wiring',
      label: 'تركيب الليد والكهرباء',
      title: 'لحام الحروف وتوزيع وحدات الليد والمحولات الكهربائية',
      videoUrl: 'https://assets.mixkit.co/videos/15031/15031-720.mp4',
      posterUrl: '/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg',
    },
    {
      id: 'final-install',
      label: 'التركيب النهائي',
      title: 'تثبيت الواجهات وتركيب اليفط النهائية على المحلات',
      videoUrl: 'https://assets.mixkit.co/videos/47293/47293-720.mp4',
      posterUrl: '/assets/library/Shop-Facades/hero_luxury_facade.jpg',
    },
  ],
  updatedAt: '2026-12-09T00:00:00.000Z',
};

export interface CraftShowcaseItem {
  id: string;
  tag: string;
  title: string;
  quoteProduct: string;
  desc: string;
  image: string;
  videoClip: VideoClip;
}

export const CRAFT_SHOWCASE_ITEMS: CraftShowcaseItem[] = [
  {
    id: 'craft-fabrication',
    tag: 'خط التصنيع الهندسي',
    title: 'تصنيع الحروف البارزة والليزر',
    quoteProduct: 'حروف استانلس ستيل (Stainless Steel)',
    desc: 'تقطيع ليزر ولحام حروف الاستانلس والصاج بدقة متناهية بدون أي فواصل أو عيوب.',
    image: '/assets/library/Stainless-Steel-Letters/side_halo_kaiser_metal.jpg',
    videoClip: mixkitVideo('24081', 'تصنيع الحروف البارزة بالليزر', 'تصنيع الحروف', '00:18'),
  },
  {
    id: 'craft-install',
    tag: 'تركيب ميداني معتمد',
    title: 'تركيب اليفط واللافتات الضخمة',
    quoteProduct: 'يفط الفليكس و البانر الدعائي',
    desc: 'شاسيهات معدنية مجلفنة وتثبيت آمن ومقاوم للرياح والأمطار على كافة الواجهات.',
    image: '/assets/library/Sign-Boards/flex_lightbox_station_one.jpg',
    videoClip: mixkitVideo('47293', 'تركيب اليفط والشاسيهات المعدنية', 'تركيب اليفط', '00:19'),
  },
  {
    id: 'craft-facades',
    tag: 'واجهات تجارية كاملة',
    title: 'واجهات المحلات والكلادينج الفاخر',
    quoteProduct: 'واجهات المحلات التجارية الكاملة',
    desc: 'تنفيذ واجهات كلادينج ملكية مع زجاج سيكوريت وإضاءة ليلية سينمائية على المفتاح.',
    image: '/assets/library/Shop-Facades/hero_luxury_facade.jpg',
    videoClip: mixkitVideo('27856', 'واجهات المحلات المضيئة ليلاً', 'واجهات المحلات', '00:25'),
  },
  {
    id: 'craft-acrylic',
    tag: 'نقاء ولمعان 3D',
    title: 'حروف الأكريليك المضغوط والـ 3D',
    quoteProduct: 'حروف أكريليك (Acrylic Letters)',
    desc: 'أكريليك تايواني وألماني عالي النفاذية للضوء بقص CNC وتشكيل ثلاثي الأبعاد.',
    image: '/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg',
    videoClip: mixkitVideo('22011', 'تشكيل الأكريليك ثلاثي الأبعاد', 'أكريليك 3D', '00:22'),
  },
  {
    id: 'craft-mirror',
    tag: 'تأثير عمق لا نهائي',
    title: 'حروف المرايا والانفينيتي Infinity',
    quoteProduct: 'حروف Infinity Mirror (المرآة اللانهائية)',
    desc: 'زجاج مرايا مزدوج يعطي بعداً ضوئياً لا نهائياً يخطف أنظار العملاء من بعيد.',
    image: '/assets/library/Mirror-Letters/infinity_mirror_silver.jpg',
    videoClip: mixkitVideo('35327', 'حروف المرايا والانفينيتي RGB', 'حروف المرايا', '00:15'),
  },
  {
    id: 'craft-stainless',
    tag: 'فخامة المعدن 304',
    title: 'حروف الستانلس ستيل الذهبي والفضي',
    quoteProduct: 'حروف Front Lit (إضاءة أمامية)',
    desc: 'استانلس مرآة أو مطفأ مقاوم للصدأ مع إضاءة خلفية هالة (Halo) أو أمامية ناصعة.',
    image: '/assets/library/Mirror-Letters/mirror_stainless_luxe.jpg',
    videoClip: mixkitVideo('15031', 'لحام وتلميع حروف الستانلس', 'حروف الستانلس', '00:21'),
  },
  {
    id: 'craft-soft',
    tag: 'نعومة وضوء متجانس',
    title: 'حروف السوفت Soft Letters',
    quoteProduct: 'حروف السوفت (Soft Letters)',
    desc: 'واجهة سيليكون وأكريليك ناعمة توزع الإضاءة بانسيابية كاملة دون أي نقاط ضوئية.',
    image: '/assets/library/Soft-Letters/soft_silicone_sola.jpg',
    videoClip: mixkitVideo('4447', 'توهج حروف السوفت السيليكونية', 'حروف السوفت', '00:18'),
  },
  {
    id: 'craft-dropshadow',
    tag: 'إبراز معماري راقٍ',
    title: 'حروف الدروب شادو Drop Shadow',
    quoteProduct: 'حروف الدروب شادو (Drop Shadow Letters)',
    desc: 'بروز هندسي على فواصل خلفية يخلق ظلاً ضوئياً طبيعياً فائق الأناقة على الواجهة.',
    image: '/assets/library/Drop-Shadow-Letters/drop_shadow_nova.jpg',
    videoClip: mixkitVideo('41155', 'إضاءة الدروب شادو المعمارية', 'الدروب شادو', '00:14'),
  },
  {
    id: 'craft-led3d',
    tag: 'تقنيات Smart RGB & 3D',
    title: 'إضاءة LED و3D الذكية المبرمجة',
    quoteProduct: 'برمجة حروف ذكية وعروض مرئية (Promo)',
    desc: 'وحدات ليد فائقة السطوع وشرائط Smart RGB بتحكم رقمي كامل للواجهات الحديثة.',
    image: '/assets/library/Smart-Letters/smart_rgb_shine.jpg',
    videoClip: mixkitVideo('35708', 'برمجة عروض LED و3D التفاعلية', 'LED و3D', '00:14'),
  },
];


