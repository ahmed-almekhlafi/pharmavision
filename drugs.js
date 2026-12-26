// ========================================================
// PharmaVision v2.2 — قاعدة بيانات الأدوية والمستحضرات
// ========================================================

const DRUG_CATEGORIES = [
  { id: 'all',        label: 'الكل' },
  { id: 'fever',      label: '🌡️ حرارة وألم' },
  { id: 'antibiotic', label: '🦠 مضادات حيوية' },
  { id: 'allergy',    label: '🤧 حساسية وتنفس' },
  { id: 'gi',         label: '🤢 هضمي وديدان' },
  { id: 'vitamins',   label: '💊 فيتامينات ومعادن' },
  { id: 'topical',    label: '🧴 جل وكريمات وقطرات' },
  { id: 'custom',     label: '⭐ أدويتي' }
];

const DEFAULT_MEDS = {
  // ==================== 1. خافضات الحرارة والمسكنات ====================
  para120: {
    type: 'oral', cat: 'fever',
    name: 'باراسيتامول شراب 120 ملجم/5 مل',
    brands: 'Paracetamol Acetaminophen أدول فيفادول بنادول تيمبرا ريفانين Adol Fevadol Panadol Tempra',
    mgPerKg: 15, mgPerMl: 24, maxSingleMg: 500, maxDailyMg: 2000, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 2, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن — الخيار الأول لتسكين الألم وخفض الحرارة في جميع أشهر الحمل بأقل جرعة فعالة ولأقصر مدة.' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُفرز بكميات ضئيلة جداً في حليب الأم لا تضر الرضيع.' },
    ref: 'BNFc / Lexicomp / LactMed',
    note: 'خافض حرارة ومسكن آمن (15 ملجم/كجم للجرعة). يُعطى كل 6 ساعات عند اللزوم بحد أقصى 4 جرعات يومياً.'
  },
  para160: {
    type: 'oral', cat: 'fever',
    name: 'باراسيتامول شراب 160 ملجم/5 مل',
    brands: 'Paracetamol Tylenol تايلينول شراب تيمبرا 160',
    mgPerKg: 15, mgPerMl: 32, maxSingleMg: 500, maxDailyMg: 2000, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 2, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن — الخيار الأول لتسكين الألم وخفض الحرارة في جميع أشهر الحمل بأقل جرعة فعالة ولأقصر مدة.' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُفرز بكميات ضئيلة جداً في حليب الأم.' },
    ref: 'BNFc / Lexicomp / LactMed',
    note: 'تركيز 160 ملجم/5 مل؛ تأكد من مطابقة التركيز المكتوب على العبوة قبل القياس.'
  },
  para250: {
    type: 'oral', cat: 'fever',
    name: 'باراسيتامول مركز 250 ملجم/5 مل',
    brands: 'Paracetamol 250 أدول 250 فيفادول فورت بنادول أطفال Adol Fevadol Panadol',
    mgPerKg: 15, mgPerMl: 50, maxSingleMg: 1000, pedsMaxSingleMg: 500, pedsMaxAgeMonths: 144, pedsMinAdultWeightKg: 50, maxDailyMg: 4000, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن — الخيار الأول لتسكين الألم وخفض الحرارة في جميع أشهر الحمل بأقل جرعة فعالة ولأقصر مدة.' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُفرز بكميات ضئيلة جداً في حليب الأم.' },
    ref: 'BNFc / Lexicomp / LactMed',
    note: 'مناسب غالباً للأطفال الأكبر سناً لتقليل حجم الشراب. لا تتجاوز 4 جرعات (وبحد أقصى 4000 ملجم للبالغين) خلال 24 ساعة.'
  },
  paraDrops: {
    type: 'oral', cat: 'fever',
    name: 'باراسيتامول نقط فموية 100 ملجم/1 مل',
    brands: 'Paracetamol Drops أدول نقط بنادول نقط فيفادول نقط Adol Drops',
    mgPerKg: 15, mgPerMl: 100, maxSingleMg: 240, maxDailyMg: 960, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 1, isDrops: true,
    pregnancy: { status: 'safe', text: 'آمن عموماً (مستحضر مخصص للرضع).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية.' },
    ref: 'BNFc / Lexicomp',
    note: 'نقط مركزة للرضع؛ استخدم القطّارة المرفقة بدقة. تنبيه: أي ارتفاع حرارة لرضيع أقل من 3 أشهر يستدعي مراجعة الطبيب فوراً.'
  },
  ibu100: {
    type: 'oral', cat: 'fever',
    name: 'إيبوبروفين شراب 100 ملجم/5 مل',
    brands: 'Ibuprofen بروفين سابوفين نوروفين أدفيل بروفينال Brufen Sapofen Nurofen Advil',
    mgPerKg: 10, mgPerMl: 20, maxSingleMg: 400, maxDailyMg: 1200, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'avoid', text: 'يُتجنب في الحمل، ويُمنع تماماً ابتداءً من الأسبوع 20 وفي الثلث الثالث (خطر إغلاق القناة الشريانية للجنين ونقص السائل الأمنيوسي).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ ينتقل بكميات ضئيلة جداً في الحليب ويُعد من أفضل المسكنات للمرضع.' },
    ref: 'FDA / BNFc / LactMed',
    note: 'يُعطى بعد الأكل أو الحليب لحماية المعدة. يُمنع للرضع أقل من 6 أشهر أو في حالات الجفاف الشديد والجدري المائي.'
  },
  ibu200: {
    type: 'oral', cat: 'fever',
    name: 'إيبوبروفين مركز 200 ملجم/5 مل',
    brands: 'Ibuprofen Forte بروفين فورت نوروفين مركز Brufen 200',
    mgPerKg: 10, mgPerMl: 40, maxSingleMg: 400, maxDailyMg: 1200, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'avoid', text: 'يُتجنب في الحمل، ويُمنع تماماً ابتداءً من الأسبوع 20 وفي الثلث الثالث (خطر على قلب وكلى الجنين).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ انتقاله لحليب الأم ضئيل جداً.' },
    ref: 'FDA / BNFc / LactMed',
    note: 'تركيز مضاعف (200 ملجم/5 مل). يُعطى بعد الطعام وتجنبه عند وجود حساسية الصدر أو الجفاف.'
  },

  // ==================== 2. المضادات الحيوية ====================
  amox125: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين معلق 125 ملجم/5 مل',
    brands: 'Amoxicillin أموكسيل هايموكس جلفاموكس أوموكس Amoxil Hymox Julphamox',
    mgPerKg: 15, mgPerMl: 25, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 1, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً في جميع أشهر الحمل عند وجود داعٍ طبي وبإشراف الطبيب.' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُراقَب الرضيع فقط لأي إسهال خفيف أو فطريات فموية نادرة.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 75, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 14 يوماً بعد الحلّ بالماء (بعض العلامات التجارية تحدّد 7 أيام — راجع نشرة العبوة).',
    note: 'مضاد حيوي (45 ملجم/كجم/يوم مقسمة كل 8 ساعات؛ وقد يرفعها الطبيب لالتهاب الأذن الحاد). يُرج جيداً ويُكمل الكورس كاملاً.'
  },
  amox250: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين معلق 250 ملجم/5 مل',
    brands: 'Amoxicillin 250 أموكسيل 250 هايموكس 250 جلفاموكس Amoxil Hymox',
    mgPerKg: 15, mgPerMl: 50, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 3, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً في جميع أشهر الحمل عند وجود داعٍ طبي وبإشراف الطبيب.' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يمر بكميات قليلة جداً في الحليب.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 75, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 14 يوماً بعد الحلّ بالماء (بعض العلامات التجارية تحدّد 7 أيام — راجع نشرة العبوة).',
    note: 'يُرج جيداً قبل الاستعمال. تأكد من عدم وجود حساسية من البنسلين قبل الإعطاء.'
  },
  aug156: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين + كلافولانيك 156 ملجم/5 مل',
    brands: 'Augmentin 156 Amoclan Klavox Curam أوجمنتين 156 أموكلان كلافوكس كيورام ميجاموكس',
    mgPerKg: 10, mgPerMl: 25, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 3, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل بوصفة طبية (يُتجنب فقط في حالات التمزق المبكر للأغشية قبل الأوان PPROM).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ قد يسبب أحياناً إسهالاً خفيفاً لدى الرضيع.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 75, 100], stabilityDays: 7,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 7 أيام فقط بعد الحلّ بالماء، ثم يُتلف الباقي (راجع نشرة العبوة).',
    note: 'الحساب على أساس مادة الأموكسيسيلين (125 ملجم/5 مل). يُعطى مع الطعام ويُحفظ بالثلاجة بعد الحل لمدة 7 أيام.'
  },
  aug312: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين + كلافولانيك 312 ملجم/5 مل',
    brands: 'Augmentin 312 Amoclan 312 Klavox Curam أوجمنتين 312 أموكلان كلافوكس كيورام',
    mgPerKg: 10, mgPerMl: 50, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل بوصفة طبية (يُتجنب في حالات التمزق المبكر للأغشية PPROM).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية مع مراقبة الرضيع لأي إسهال خفيف.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 75, 100], stabilityDays: 7,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 7 أيام فقط بعد الحلّ بالماء، ثم يُتلف الباقي (راجع نشرة العبوة).',
    note: 'الحساب على أساس الأموكسيسيلين (250 ملجم/5 مل). يُعطى مع بداية الأكل لتقليل الإسهال واضطراب المعدة.'
  },
  aug228: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين + كلافولانيك 228 ملجم/5 مل (كل 12 ساعة)',
    brands: 'Augmentin 228 Amoclan 228 Klavox 228 أوجمنتين 228 أموكلان كلافوكس',
    mgPerKg: 15, mgPerMl: 40, maxSingleMg: 875, maxDailyMg: 1750, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 3, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل بوصفة طبية (يُتجنب في حالات التمزق المبكر للأغشية PPROM).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية مع مراقبة الرضيع لأي إسهال خفيف.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 70, 75, 100], stabilityDays: 7,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 7 أيام فقط بعد الحلّ بالماء (تصل بعض العلامات إلى 10 أيام — راجع نشرة العبوة).',
    note: 'الحساب على أساس الأموكسيسيلين (200 ملجم/5 مل) بمعدل كل 12 ساعة. يُحفظ في الثلاجة بعد التحضير.'
  },
  aug457: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين + كلافولانيك 457 ملجم/5 مل (كل 12 ساعة)',
    brands: 'Augmentin 457 Amoclan 457 Klavox 457 Curam أوجمنتين 457 أموكلان كلافوكس كيورام',
    mgPerKg: 15, mgPerMl: 80, maxSingleMg: 875, maxDailyMg: 1750, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل بوصفة طبية (يُتجنب في حالات التمزق المبكر للأغشية PPROM).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية مع مراقبة الرضيع لأي إسهال خفيف.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 70, 75, 100], stabilityDays: 7,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 7 أيام فقط بعد الحلّ بالماء (تصل بعض العلامات إلى 10 أيام — راجع نشرة العبوة).',
    note: 'الحساب على أساس الأموكسيسيلين (400 ملجم/5 مل) كل 12 ساعة. يُرج جيداً ويُعطى مع الطعام.'
  },
  aug600: {
    type: 'oral', cat: 'antibiotic',
    name: 'أموكسيسيلين + كلافولانيك ES 600 ملجم/5 مل',
    brands: 'Augmentin ES 600 Amoclan ES أوجمنتين 600',
    mgPerKg: 45, mgPerMl: 120, maxSingleMg: 1000, maxWeightKg: 40, maxDailyMg: 2000, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 3, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً عند الحاجة بوصفة طبية (وهذا التركيز مخصص أساساً للأطفال أقل من 40 كجم).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية.' },
    ref: 'FDA / BNFc / Lexicomp',
    defaultCourseDays: 10, courseOptions: [5, 7, 10], bottleSizes: [50, 75, 100], stabilityDays: 7,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 7 أيام بعد الحلّ بالماء (تصل بعض النشرات المعتمدة إلى 10 أيام — راجع نشرة العبوة).',
    note: 'تركيز الجرعة العالية (90 ملجم/كجم/يوم كل 12 ساعة) لالتهاب الأذن الوسطى الحاد للأطفال أقل من 40 كجم بإشراف الطبيب.'
  },
  azith200: {
    type: 'oral', cat: 'antibiotic',
    name: 'أزيثرومايسين معلق 200 ملجم/5 مل',
    brands: 'Azithromycin Zithromax Zomax Azomax أزيثرومايسين زيثروماكس زوماكس أزوماكس أزيماك',
    mgPerKg: 10, mgPerMl: 40, maxSingleMg: 500, maxDailyMg: 500, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل عند وجود داعٍ طبي (يُعد من أكثر الماكروليدات أماناً في الحمل).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُفرز بكميات قليلة ويُراقَب الرضيع لأي اضطراب هضمي خفيف.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 3, courseOptions: [3, 5], bottleSizes: [15, 30], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة المعتدلة (أقل من 30°م) أو بالثلاجة حسب الشركة وتُستخدم خلال 10 أيام بعد الحلّ (بعض العلامات 5 أيام — راجع نشرة العبوة).',
    note: 'جرعة قياسية 10 ملجم/كجم مرة واحدة يومياً لمدة 3 أيام (أو 5 أيام بنظام نصف الجرعة من اليوم الثاني حسب الطبيب).'
  },
  cefix100: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفكسيم معلق 100 ملجم/5 مل',
    brands: 'Cefixime Suprax Winex Cefix سيفكسيم سوبراكس وينكس سيفكس',
    mgPerKg: 8, mgPerMl: 20, maxSingleMg: 400, maxDailyMg: 400, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل عند وجود داعٍ طبي وبإشراف الطبيب (من السيفالوسبورينات المتوافقة مع الحمل).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ يُفرز بكميات ضئيلة جداً مع مراقبة الرضيع لأي إسهال خفيف نادر.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة أو بالثلاجة وتُستخدم خلال 14 يوماً بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: '8 ملجم/كجم مرة يومياً (أو تقسم كل 12 ساعة حسب وصفة الطبيب). يُرج جيداً قبل الاستخدام.'
  },
  cefdin125: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفدينير معلق 125 ملجم/5 مل',
    brands: 'Cefdinir Omnicef Adcef سيفدينير أومنيسيف أدسيف',
    mgPerKg: 7, mgPerMl: 25, maxSingleMg: 300, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 6, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 100], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة المعتدلة (15–25°م) محكمة الإغلاق وتُستخدم خلال 10 أيام بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: '7 ملجم/كجم كل 12 ساعة (أو 14 ملجم/كجم مرة يومياً). قد يتلون البراز بلون مائل للأحمر عند إعطائه مع مكملات الحديد.'
  },
  cefdin250: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفدينير معلق 250 ملجم/5 مل',
    brands: 'Cefdinir 250 Omnicef سيفدينير 250 أومنيسيف',
    mgPerKg: 7, mgPerMl: 50, maxSingleMg: 300, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 12, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [30, 60, 100], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة المعتدلة (15–25°م) محكمة الإغلاق وتُستخدم خلال 10 أيام بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: 'يُفصل بينه وبين مكملات الحديد ومضادات الحموضة بساعتين على الأقل.'
  },
  cefalex125: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفاليكسين معلق 125 ملجم/5 مل',
    brands: 'Cephalexin Cefalexin Keflex Ospexin سيفاليكسين كفلكس أوسبيكسين',
    mgPerKg: 12.5, mgPerMl: 25, maxSingleMg: 500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 1, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 75, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 14 يوماً بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: 'مضاد حيوي من الجيل الأول للسيفالوسبورينات (25–50 ملجم/كجم/يوم). يُحفظ في الثلاجة بعد التحضير.'
  },
  cefalex250: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفاليكسين معلق 250 ملجم/5 مل',
    brands: 'Cephalexin 250 Keflex Ospexin سيفاليكسين 250 كفلكس',
    mgPerKg: 12.5, mgPerMl: 50, maxSingleMg: 500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 6, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 75, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 14 يوماً بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: 'يُرج جيداً قبل كل جرعة ويُستكمل طوال المدة الموصوفة.'
  },
  cefadrox250: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفادروكسيل معلق 250 ملجم/5 مل',
    brands: 'Cefadroxil Duricef Biodroxil سيفادروكسيل ديوريسيف بيودروكسيل',
    mgPerKg: 15, mgPerMl: 50, maxSingleMg: 1000, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 6, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) محكمة الإغلاق وتُستخدم خلال 14 يوماً بعد الحلّ؛ تجنّب تركها خارج الثلاجة بالأجواء الحارة (راجع نشرة العبوة).',
    note: '30 ملجم/كجم/يوم مقسمة كل 12 ساعة. يُؤخذ مع الطعام أو بدونه.'
  },
  cefurox125: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفوروكسيم معلق 125 ملجم/5 مل',
    brands: 'Cefuroxime Zinnat Zinoximor سيفوروكسيم زينات',
    mgPerKg: 10, mgPerMl: 25, maxSingleMg: 250, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 3, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [50, 70, 100], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 10 أيام بعد الحلّ بماء بارد/مغلي ومبرّد (راجع نشرة العبوة).',
    note: 'يجب إعطاؤه مع الطعام أو الحليب لتحسين الامتصاص. طعمه مر قليلاً؛ لا يُخلط مع مشروبات ساخنة.'
  },
  cefurox250: {
    type: 'oral', cat: 'antibiotic',
    name: 'سيفوروكسيم معلق 250 ملجم/5 مل',
    brands: 'Cefuroxime 250 Zinnat سيفوروكسيم 250 زينات',
    mgPerKg: 10, mgPerMl: 50, maxSingleMg: 500, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 12, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [50, 70, 100], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 10 أيام بعد الحلّ بماء بارد/مغلي ومبرّد (راجع نشرة العبوة).',
    note: 'يُعطى مع الطعام كل 12 ساعة ويُحفظ مبرداً بعد الحل.'
  },
  clarith125: {
    type: 'oral', cat: 'antibiotic',
    name: 'كلاريثروميسين معلق 125 ملجم/5 مل',
    brands: 'Clarithromycin Klacid Claritt كلاريثروميسين كلاسيد كلاريت',
    mgPerKg: 7.5, mgPerMl: 25, maxSingleMg: 500, maxDailyMg: 1000, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُفضّل اختيار بدائل أكثر أماناً أثناء الحمل عند توفرها (مثل البنسلينات أو أزيثرومايسين) واستشارة الطبيب.' },
    lactation: { status: 'safe', text: 'مقبول أثناء الرضاعة الطبيعية (كمية ضئيلة جداً في الحليب) مع مراقبة الرضيع لأي إسهال أو فطريات فموية.' },
    ref: 'NHS / LactMed / BNFc',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 70, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة (أقل من 25°م) ولا تُوضع بالثلاجة (التبريد يزيد سماكة المعلّق)، وتُستخدم خلال 14 يوماً بعد الحلّ (راجع نشرة العبوة).',
    note: '7.5 ملجم/كجم كل 12 ساعة. لا يُحفظ في الثلاجة بعد التحضير (يُحفظ في حرارة الغرفة).'
  },
  clarith250: {
    type: 'oral', cat: 'antibiotic',
    name: 'كلاريثروميسين معلق 250 ملجم/5 مل',
    brands: 'Clarithromycin 250 Klacid كلاريثروميسين 250 كلاسيد',
    mgPerKg: 7.5, mgPerMl: 50, maxSingleMg: 500, maxDailyMg: 1000, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُفضّل اختيار بدائل أكثر أماناً أثناء الحمل عند توفرها (مثل البنسلينات أو أزيثرومايسين) واستشارة الطبيب.' },
    lactation: { status: 'safe', text: 'مقبول أثناء الرضاعة الطبيعية (كمية ضئيلة جداً في الحليب) مع مراقبة الرضيع لأي إسهال أو فطريات فموية.' },
    ref: 'NHS / LactMed / BNFc',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 70, 100], stabilityDays: 14,
    reconstitutionStability: 'تُحفظ في درجة حرارة الغرفة (أقل من 25°م) ولا تُوضع بالثلاجة، وتُستخدم خلال 14 يوماً بعد الحلّ (راجع نشرة العبوة).',
    note: 'يُرج جيداً قبل الإعطاء ويُحفظ بدرجة حرارة الغرفة لمدة أقصاها 14 يوماً بعد التحضير.'
  },
  metro125: {
    type: 'oral', cat: 'antibiotic',
    name: 'ميترونيدازول معلق 125 ملجم/5 مل',
    brands: 'Metronidazole Flagyl Amrizole ميترونيدازول فلاجيل أمريزول نيدازول',
    mgPerKg: 7.5, mgPerMl: 25, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 1, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُستخدم بحذر وبوصفة طبية فقط؛ تُتجنب الجرعات العالية خصوصاً في الثلث الأول من الحمل ما لم تكن الفائدة تفوق المخاطر.' },
    lactation: { status: 'caution', text: 'ينتقل إلى حليب الأم وقد يكسبه طعماً معدنياً خفيفاً؛ مقبول عموماً بالجرعات الاعتيادية بإشراف الطبيب مع تجنّب الجرعة المفردة العالية.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [3, 5, 7, 10], bottleSizes: [60, 100, 120], stabilityDays: 30,
    reconstitutionStability: 'معلّق جاهز غالباً (لا يحتاج حلاً بالماء)؛ يُحفظ بدرجة حرارة الغرفة (أقل من 25–30°م) بعيداً عن الضوء، ويُستخدم خلال المدة المدونة على العبوة (عادةً حتى 30 يوماً بعد الفتح — راجع نشرة العبوة).',
    note: '7.5 ملجم/كجم كل 8 ساعات (للأميبا قد يصف الطبيب جرعة أعلى). يُعطى مع الطعام أو بعده لتقليل طعمه المعدني.'
  },
  metro200: {
    type: 'oral', cat: 'antibiotic',
    name: 'ميترونيدازول معلق 200 ملجم/5 مل',
    brands: 'Metronidazole 200 Flagyl ميترونيدازول 200 فلاجيل',
    mgPerKg: 7.5, mgPerMl: 40, maxSingleMg: 500, maxDailyMg: 1500, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 12, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُستخدم بحذر وبوصفة طبية فقط؛ تُتجنب الجرعات العالية خصوصاً في الثلث الأول من الحمل.' },
    lactation: { status: 'caution', text: 'يمر إلى حليب الأم بكميات ملحوظة؛ يُستخدم بالجرعات الاعتيادية تحت إشراف طبي مع مراقبة الرضيع.' },
    ref: 'BNFc / Lexicomp / LactMed',
    defaultCourseDays: 7, courseOptions: [3, 5, 7, 10], bottleSizes: [60, 100, 120], stabilityDays: 30,
    reconstitutionStability: 'معلّق جاهز غالباً (لا يحتاج حلاً بالماء)؛ يُحفظ بدرجة حرارة الغرفة (أقل من 25–30°م) بعيداً عن الضوء، ويُستخدم خلال المدة المدونة على العبوة (عادةً حتى 30 يوماً بعد الفتح — راجع نشرة العبوة).',
    note: 'قد يغمق لون البول قليلاً أثناء الاستخدام وهذا طبيعي وغير مقلق.'
  },
  erythro200: {
    type: 'oral', cat: 'antibiotic',
    name: 'إريثرومايسين معلق 200 ملجم/5 مل',
    brands: 'Erythromycin Erythrocin إريثرومايسين إريثروسين',
    mgPerKg: 10, mgPerMl: 40, maxSingleMg: 500, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 1, isDrops: false,
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 100], stabilityDays: 10,
    reconstitutionStability: 'تُحفظ بالثلاجة (2–8°م) وتُستخدم خلال 10 أيام بعد الحلّ بالماء (راجع نشرة العبوة).',
    note: 'بديل شائع لمن لديهم حساسية البنسلين. قد يسبب مغصاً خفيفاً لذا يُفضل إعطاؤه مع الطعام.'
  },
  cotrim240: {
    type: 'oral', cat: 'antibiotic',
    name: 'كوتريموكسازول معلق 240 ملجم/5 مل',
    brands: 'Cotrimoxazole Septrin Bactrim Sutrim سيبترين باكتريم سوتريم',
    mgPerKg: 4, mgPerMl: 8, maxSingleMg: 160, maxDailyMg: 320, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 2, isDrops: false,
    pregnancy: { status: 'avoid', text: 'يُتجنب أثناء الحمل خصوصاً في الثلث الأول (تداخله مع حمض الفوليك) وفي أواخر الحمل (خطر اليرقان لدى المولود)، ولا يُستخدم إلا عند عدم وجود بديل وبإشراف طبي.' },
    lactation: { status: 'caution', text: 'مقبول لرضيع سليم مكتمل النمو بعد الشهرين؛ يُتجنب إذا كان الرضيع مصاباً بأنيميا الفول (G6PD) أو اليرقان أو خديجاً.' },
    ref: 'BNFc / LactMed / StatPearls',
    defaultCourseDays: 7, courseOptions: [5, 7, 10], bottleSizes: [60, 100], stabilityDays: 30,
    reconstitutionStability: 'معلّق جاهز غالباً (لا يحتاج حلاً بالماء)؛ يُحفظ بدرجة حرارة الغرفة (15–25°م) بعيداً عن الضوء، ويُتبع تاريخ الفتح/الانتهاء الموضح على العبوة (راجع نشرة العبوة).',
    note: 'الحساب على أساس تريميثوبريم (40 ملجم/5 مل). يُمنع تماماً لمرضى أنيميا الفول (G6PD) والرضع أقل من شهرين.'
  },

  // ==================== 3. الحساسية والزكام والجهاز التنفسي ====================
  cet5: {
    type: 'oral', cat: 'allergy',
    name: 'سيتيريزين شراب 5 ملجم/5 مل',
    brands: 'Cetirizine Zyrtec Alerid Artiz سيتيريزين زيرتك أليريد أرتيز',
    mgPerKg: 0, mgPerMl: 1, maxSingleMg: 10, maxDailyMg: 10, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    ageBased: [{ maxM: 24, mg: 2.5 }, { maxM: 72, mg: 2.5 }, { maxM: 144, mg: 5 }, { maxM: 9999, mg: 10 }],
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل عند الحاجة (من الخيارات المفضلة بين مضادات الحساسية؛ يُفضل باستشارة الطبيب خاصة بالثلث الأول).' },
    lactation: { status: 'safe', text: 'آمن عموماً أثناء الرضاعة الطبيعية بالجرعات المعتادة؛ يُراقَب الرضيع فقط لأي نعاس خفيف نادر.' },
    ref: 'BNFc / Lexicomp / LactMed',
    note: 'مضاد حساسية تُحسب جرعته حسب العمر. يُفضل إعطاؤه مساءً لأنه قد يسبب نعاساً خفيفاً لدى البعض.'
  },
  lora5: {
    type: 'oral', cat: 'allergy',
    name: 'لوراتادين شراب 5 ملجم/5 مل',
    brands: 'Loratadine Claritine Lorinase Lorin لوراتادين كلاريتين لورينيز لورين',
    mgPerKg: 0, mgPerMl: 1, maxSingleMg: 10, maxDailyMg: 10, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 24, isDrops: false,
    ageBased: [{ maxM: 72, mg: 5 }, { maxM: 9999, mg: 10 }],
    pregnancy: { status: 'safe', text: 'آمن عموماً أثناء الحمل عند الحاجة (يُعد من أكثر مضادات الحساسية أماناً وتفضيلاً للحامل).' },
    lactation: { status: 'safe', text: 'آمن أثناء الرضاعة الطبيعية؛ ينتقل بكميات ضئيلة جداً ولا يسبب النعاس للرضيع.' },
    ref: 'BNFc / Lexicomp / LactMed',
    note: 'مضاد حساسية غير مسبب للنعاس (5 ملجم لعمر 2–5 سنوات، و10 ملجم لعمر 6 سنوات فأكثر).'
  },
  deslo25: {
    type: 'oral', cat: 'allergy',
    name: 'ديسلوراتادين شراب 2.5 ملجم/5 مل',
    brands: 'Desloratadine Aerius Deslora ديسلوراتادين أيريوس ديسلورا',
    mgPerKg: 0, mgPerMl: 0.5, maxSingleMg: 5, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    ageBased: [{ maxM: 12, mg: 1 }, { maxM: 72, mg: 1.25 }, { maxM: 144, mg: 2.5 }, { maxM: 9999, mg: 5 }],
    note: 'مضاد حساسية من الجيل الثاني لا يسبب النعاس، يُعطى مرة واحدة يومياً.'
  },
  levo25: {
    type: 'oral', cat: 'allergy',
    name: 'ليفوسيتيريزين شراب 2.5 ملجم/5 مل',
    brands: 'Levocetirizine Xyzal ليفوسيتيريزين زيزال',
    mgPerKg: 0, mgPerMl: 0.5, maxSingleMg: 5, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    ageBased: [{ maxM: 72, mg: 1.25 }, { maxM: 144, mg: 2.5 }, { maxM: 9999, mg: 5 }],
    note: 'يُعطى مساءً مرة واحدة يومياً لعلاج الحساسية الأنفية والشرى (الأرتيكاريا).'
  },
  cpm2: {
    type: 'oral', cat: 'allergy',
    name: 'كلورفينيرامين شراب 2 ملجم/5 مل',
    brands: 'Chlorpheniramine Piriton Histop Allermine هستوب بيري تون ألرمين',
    mgPerKg: 0, mgPerMl: 0.4, maxSingleMg: 4, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 24, isDrops: false,
    ageBased: [{ maxM: 72, mg: 1 }, { maxM: 144, mg: 2 }, { maxM: 9999, mg: 4 }],
    note: 'مضاد حساسية من الجيل الأول يسبب النعاس. لا يُنصح به للأطفال دون سنتين.'
  },
  salb2: {
    type: 'oral', cat: 'allergy',
    name: 'سالبيوتامول شراب 2 ملجم/5 مل',
    brands: 'Salbutamol Ventolin Butalin سالبيوتامول فنتولين بيوتالين',
    mgPerKg: 0.1, mgPerMl: 0.4, maxSingleMg: 4, pedsMaxSingleMg: 2, pedsMaxAgeMonths: 144, pedsMinAdultWeightKg: 40, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 24, isDrops: false,
    note: 'موسّع للشعب الهوائية (0.1 ملجم/كجم كل 8 ساعات، والحد المعتاد للأطفال دون 12 سنة هو 2 ملجم/جرعة). ملاحظة: البخاخ (الاستنشاق) هو الخيار الأفضل والأقل آثاراً جانبية مقارنة بالشراب.'
  },
  pred15: {
    type: 'oral', cat: 'allergy',
    name: 'بريدنيزولون شراب 15 ملجم/5 مل',
    brands: 'Prednisolone Xilone Pediapred Predsol بريدنيزولون زيلون بريدسول',
    mgPerKg: 1, mgPerMl: 3, maxSingleMg: 40, maxDailyMg: 40, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُعد من الكورتيزونات المفضلة عند الضرورة الطبية في الحمل، لكن يجب استخدامه بإشراف الطبيب مع مراقبة سكر وضغط الدم.' },
    lactation: { status: 'safe', text: 'متوافق مع الرضاعة الطبيعية بجرعات حتى 40 ملجم/يوم (يمر بكمية ضئيلة جداً في الحليب وفق BNF).' },
    ref: 'BNF / LactMed',
    note: 'كورتيكوستيرويد فموي (1 ملجم/كجم/يوم). يُصرف بإشراف طبي فقط ويُعطى صباحاً بعد الطعام.'
  },
  pred5: {
    type: 'oral', cat: 'allergy',
    name: 'بريدنيزولون شراب 5 ملجم/5 مل',
    brands: 'Prednisolone 5 Predsol بريدنيزولون 5 بريدسول',
    mgPerKg: 1, mgPerMl: 1, maxSingleMg: 40, maxDailyMg: 40, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُعد من الكورتيزونات المفضلة عند الضرورة الطبية في الحمل، لكن يُستخدم بإشراف الطبيب مع مراقبة سكر وضغط الدم.' },
    lactation: { status: 'safe', text: 'متوافق مع الرضاعة الطبيعية بجرعات حتى 40 ملجم/يوم وفق BNF.' },
    ref: 'BNF / LactMed',
    note: 'يُعطى صباحاً بعد الأكل، ولا يُوقف فجأة إذا استمر استخدامه لأكثر من أسبوعين.'
  },
  ambrox15: {
    type: 'oral', cat: 'allergy',
    name: 'أمبروكسول شراب 15 ملجم/5 مل (مذيب بلغم)',
    brands: 'Ambroxol Mucosolvan أمبروكسول ميوكوسولفان',
    mgPerKg: 0, mgPerMl: 3, maxSingleMg: 30, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 24, isDrops: false,
    ageBased: [{ maxM: 72, mg: 7.5 }, { maxM: 144, mg: 15 }, { maxM: 9999, mg: 30 }],
    note: 'مذيب للبلغم يُعطى بعد الطعام مع الإكثار من شرب الماء. لا يُنصح به للأطفال دون سنتين.'
  },
  ivy35: {
    type: 'oral', cat: 'allergy',
    name: 'شراب ورق اللبلاب 35 ملجم/5 مل (للسعال)',
    brands: 'Prospan Ivy Leaf Ezpan بروسبان لبلاب إيزيبان كحة',
    mgPerKg: 0, mgPerMl: 7, maxSingleMg: 52.5, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 24, isDrops: false,
    ageBased: [{ maxM: 72, mg: 17.5 }, { maxM: 144, mg: 35 }, { maxM: 9999, mg: 35 }],
    note: 'مستخلص عشبي مهدئ للسعال ومذيب للبلغم (للبالغين قد يُعطى 5 مل 3 مرات يومياً).'
  },

  // ==================== 4. الجهاز الهضمي والقيء والديدان ====================
  ondan4: {
    type: 'oral', cat: 'gi',
    name: 'أوندانسيترون شراب 4 ملجم/5 مل (مضاد قيء)',
    brands: 'Ondansetron Zofran Danset أوندانسيترون زوفران دانسيت ترجيع',
    mgPerKg: 0.15, mgPerMl: 0.8, maxSingleMg: 4, maxDailyMg: 12, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 6, isDrops: false,
    pregnancy: { status: 'caution', text: 'يُتجنب في الثلث الأول من الحمل (خطر طفيف جداً لتشوّه الشفة أو الحنك)؛ يُستخدم فقط كخيار ثانٍ للقيء الشديد بإشراف طبي دقيق.' },
    lactation: { status: 'caution', text: 'البيانات البشرية حول انتقاله لحليب الأم محدودة؛ يُستخدم عند الحاجة فقط وتحت إشراف الطبيب.' },
    ref: 'EMA / BNFc / LactMed',
    note: 'مضاد للقيء (0.15 ملجم/كجم). يُعطى بإشراف الطبيب قبل البدء بمحلول الجفاف بـ 20–30 دقيقة.'
  },
  domp5: {
    type: 'oral', cat: 'gi',
    name: 'دومبيريدون معلق 5 ملجم/5 مل',
    brands: 'Domperidone Motilium Dompy دومبيريدون موتيليوم دومبي قيء غثيان',
    mgPerKg: 0.25, mgPerMl: 1, maxSingleMg: 10, maxDailyMg: 30, intervalH: 8, maxDailyDoses: 3, minAgeMonths: 144, minWeightKg: 35, isDrops: false,
    pregnancy: { status: 'caution', text: 'بيانات استخدامه في الحمل محدودة؛ لا يُستخدم إلا عند الحاجة الواضحة وبإشراف طبي.' },
    lactation: { status: 'caution', text: 'يمر بكميات قليلة في حليب الأم، لكنه يُستخدم بحذر وبإشراف طبي نظراً لمحاذير القلب.' },
    ref: 'EMA / BNFc / LactMed',
    note: 'تحذير أمان: توصي وكالة الأدوية الأوروبية (EMA) بعدم استخدامه لمن هم دون 12 سنة أو أقل من 35 كجم، وممنوع لمرضى اضطرابات نظم القلب (إطالة QT) أو مع أدوية تطيل QT. يُعطى قبل الطعام بـ 15–30 دقيقة لأقصر مدة ممكنة.'
  },
  simeth40: {
    type: 'oral', cat: 'gi',
    name: 'سيميثيكون نقط 40 ملجم/1 مل (للمغص والغازات)',
    brands: 'Simethicone Dentinox Infacol Disflatyl سيميثيكون دنتينوكس إنفاكول ديسفلاتيل مغص غازات',
    mgPerKg: 0, mgPerMl: 40, maxSingleMg: 40, intervalH: 6, maxDailyDoses: 4, minAgeMonths: 0, isDrops: true,
    ageBased: [{ maxM: 24, mg: 20 }, { maxM: 9999, mg: 40 }],
    note: 'آمن جداً للمغص والغازات عند الرضع؛ يُرج جيداً ويُعطى بعد الرضاعة أو قبل النوم.'
  },
  lactulose: {
    type: 'oral', cat: 'gi',
    name: 'لاكتيولوز شراب 3.35 جم/5 مل (للإمساك)',
    brands: 'Lactulose Duphalac لاكتيولوز دوفالاك إمساك',
    mgPerKg: 0, mgPerMl: 670, maxSingleMg: 10050, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 1, isDrops: false,
    ageBased: [{ maxM: 12, mg: 1675 }, { maxM: 72, mg: 3350 }, { maxM: 144, mg: 6700 }, { maxM: 9999, mg: 10050 }],
    note: 'ملين لطيف يعمل خلال 24–48 ساعة. احرص على شرب كمية كافية من الماء معه.'
  },
  nitazox100: {
    type: 'oral', cat: 'gi',
    name: 'نيتازوكسانيد معلق 100 ملجم/5 مل',
    brands: 'Nitazoxanide Nanazoxid Cryptonaz نيتازوكسانيد نانازوكسيد إسهال',
    mgPerKg: 0, mgPerMl: 20, maxSingleMg: 500, intervalH: 12, maxDailyDoses: 2, minAgeMonths: 12, isDrops: false,
    ageBased: [{ maxM: 48, mg: 100 }, { maxM: 144, mg: 200 }, { maxM: 9999, mg: 500 }],
    note: 'يُعطى مع الطعام كل 12 ساعة لمدة 3 أيام لعلاج الإسهال الطفيلي والفيروسي.'
  },
  albend200: {
    type: 'oral', cat: 'gi',
    name: 'ألبيندازول معلق 200 ملجم/5 مل (مضاد ديدان)',
    brands: 'Albendazole Zentel Alzental ألبيندازول زينتيل ألزنتال ديدان',
    mgPerKg: 0, mgPerMl: 40, maxSingleMg: 400, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 12, isDrops: false,
    ageBased: [{ maxM: 24, mg: 200 }, { maxM: 9999, mg: 400 }],
    note: 'جرعة واحدة لعلاج الديدان المعوية (وغالباً تُكرر بعد أسبوعين للديدان الدبوسية حسب توجيه الطبيب).'
  },

  // ==================== 5. الفيتامينات والمعادن ====================
  zinc20: {
    type: 'oral', cat: 'vitamins',
    name: 'زنك شراب 20 ملجم/5 مل (للإسهال والمناعة)',
    brands: 'Zinc Sulfate Sulfozinc زنك شراب سلفوزنك إسهال',
    mgPerKg: 0, mgPerMl: 4, maxSingleMg: 20, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 1, isDrops: false,
    ageBased: [{ maxM: 6, mg: 10 }, { maxM: 9999, mg: 20 }],
    note: 'توصية منظمة الصحة العالمية لدعم علاج الإسهال: 10 ملجم لأقل من 6 أشهر، و20 ملجم لـ 6 أشهر فأكثر، يومياً لمدة 10–14 يوماً.'
  },
  zinc10: {
    type: 'oral', cat: 'vitamins',
    name: 'زنك شراب 10 ملجم/5 مل',
    brands: 'Zinc 10 زنك 10',
    mgPerKg: 0, mgPerMl: 2, maxSingleMg: 20, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 1, isDrops: false,
    ageBased: [{ maxM: 6, mg: 10 }, { maxM: 9999, mg: 20 }],
    note: 'يُعطى مع الطعام إذا سبب غثياناً بسيطاً للمعدة.'
  },
  iron50: {
    type: 'oral', cat: 'vitamins',
    name: 'حديد شراب 50 ملجم/5 مل (بوليمالتوز)',
    brands: 'Iron Ferose Maltofer حديد فيروز مالتوفر فقر دم أنيميا',
    mgPerKg: 3, mgPerMl: 10, maxSingleMg: 100, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 4, isDrops: false,
    note: 'جرعة علاج نقص الحديد (3 ملجم حديد عنصري/كجم/يوم). يُفضل مع فيتامين C وبعيداً عن الحليب والشاي بساعتين.'
  },
  ironDrops50: {
    type: 'oral', cat: 'vitamins',
    name: 'حديد نقط فموية 50 ملجم/1 مل',
    brands: 'Ferose Drops Maltofer Drops فيروز نقط مالتوفر نقط حديد',
    mgPerKg: 3, mgPerMl: 50, maxSingleMg: 50, intervalH: 24, maxDailyDoses: 1, minAgeMonths: 4, isDrops: true,
    note: 'نقط حديد للرضع؛ قد تغمق لون البراز بشكل طبيعي، ويُفضل مسح الأسنان بعد إعطائها.'
  },

  // ==================== 6. جل وكريمات وقطرات ومستحضرات موضعية ====================
  dermatix: {
    type: 'topical', cat: 'topical',
    name: 'جل ديرماتيكس ألترا (Dermatix Ultra Gel)',
    brands: 'Dermatix Ultra Silicone Gel ديرماتيكس جل ندبات آثار جروح حروق عمليات',
    active: 'Cyclopentasiloxane + Vitamin C Ester (جل السيليكون)',
    indication: 'تسطيح وتنعيم وتخفيف مظهر الندبات الناتجة عن العمليات الجراحية والحروق والجروح، وتقليل الاحمرار والحكة المصاحبة لها.',
    usage: 'تُنظف المنطقة وتُجفف جيداً، ثم تُوضع طبقة رقيقة جداً (بحجم حبة بازلاء لندبة بطول 15 سم) مرتين يومياً صباحاً ومساءً، وتُترك لتجف خلال 1–2 دقيقة دون فرك قوي.',
    duration: 'عادةً 2–3 أشهر على الأقل، وقد تمتد حتى 6 أشهر للندبات القديمة أو السميكة.',
    note: 'يُستخدم فقط على الجلد السليم بعد التئام الجرح بالكامل وإزالة الغرز؛ يُمنع وضعه على الجروح المفتوحة أو الأغشية المخاطية أو حول العين.'
  },
  contractubex: {
    type: 'topical', cat: 'topical',
    name: 'جل كونتراكتيوبكس (Contractubex Gel)',
    brands: 'Contractubex كونتراكتيوبكس ندبات آثار جروح',
    active: 'Allium Cepa Extract + Heparin + Allantoin',
    indication: 'تحسين مظهر الندبات وآثار الجروح والحروق والعمليات (بديل شائع لجل السيليكون).',
    usage: 'يُدلك بلطف على الندبة 2–3 مرات يومياً حتى يُمتص بالكامل.',
    duration: 'عدة أسابيع إلى أشهر حسب عمر وحجم الندبة.',
    note: 'يُستخدم فقط بعد التئام الجرح تماماً. قد يسبب حكة خفيفة طبيعية مع تجدد الجلد.'
  },
  fucidin: {
    type: 'topical', cat: 'topical',
    name: 'كريم / مرهم فيوسيدين (Fucidin 2%)',
    brands: 'Fucidin Fusidic Acid فيوسيدين أبو أسد مضاد حيوي كريم مرهم',
    active: 'Fusidic Acid 2% (مضاد حيوي موضعي)',
    indication: 'الالتهابات الجلدية البكتيرية السطحية مثل القوباء والدمامل والجروح الملتهبة بكتيرياً.',
    usage: 'تُوضع طبقة رقيقة على المنطقة المصابة 3 مرات يومياً (أو مرتين إذا غُطيت بضمادة).',
    duration: '7 إلى 10 أيام.',
    note: 'الكريم (خط أحمر) للوجه والمناطق الرطبة، والمرهم (خط برتقالي) للمناطق الجافة. تجنّب الاستخدام العشوائي لتفادي المقاومة البكتيرية.'
  },
  fucicort: {
    type: 'topical', cat: 'topical',
    name: 'كريم فيوسيكورت (Fucicort)',
    brands: 'Fucicort فيوسيكورت خط أحمر وأصفر أكزيما',
    active: 'Fusidic Acid 2% + Betamethasone 0.1%',
    indication: 'الأكزيما والتهابات الجلد التحسسية المصحوبة بعدوى بكتيرية.',
    usage: 'طبقة رقيقة مرتين يومياً على المنطقة المصابة فقط.',
    duration: 'فترة قصيرة لا تتجاوز 7–14 يوماً بإشراف الطبيب.',
    note: 'يحتوي على كورتيزون قوي؛ يُمنع استخدامه للوجه لفترات طويلة أو لمنطقة الحفاض عند الأطفال أو بغرض التفتيح.'
  },
  bactroban: {
    type: 'topical', cat: 'topical',
    name: 'مرهم باكتروبان / موبيروسين (Bactroban 2%)',
    brands: 'Bactroban Mupirocin باكتروبان موبيروسين أفوبان مضاد حيوي موضعي',
    active: 'Mupirocin 2%',
    indication: 'القوباء (Impetigo) والتهابات الجلد البكتيرية الموضعية والجروح السطحية الملتهبة.',
    usage: 'طبقة رقيقة على المنطقة المصابة 3 مرات يومياً.',
    duration: '5 إلى 10 أيام.',
    note: 'يُراجع الطبيب إذا لم يظهر تحسن خلال 3–5 أيام.'
  },
  mebo: {
    type: 'topical', cat: 'topical',
    name: 'مرهم ميبو (MEBO Ointment)',
    brands: 'MEBO ميبو حروق جروح',
    active: 'Beta-sitosterol 0.25% (زيت السمسم وشمع العسل)',
    indication: 'الحروق السطحية وحروق الدرجة الأولى والثانية، الجروح، قرح الفراش، وتشققات الحلمة.',
    usage: 'طبقة رقيقة (بسُمك 1 مم) كل 4–6 ساعات إذا تُرك مكشوفاً، أو كل 12 ساعة مع ضمادة.',
    duration: 'حتى التئام الجلد بالكامل.',
    note: 'تُمسح البقايا القديمة بلطف قبل وضع الطبقة الجديدة. يُمنع لمن لديه حساسية من السمسم.'
  },
  bepanthen: {
    type: 'topical', cat: 'topical',
    name: 'كريم / مرهم بيبانثين (Bepanthen 5%)',
    brands: 'Bepanthen Panthenol Dexpanthenol بيبانثين بانثينول ترطيب حفاض',
    active: 'Dexpanthenol 5% (بروفيتامين B5)',
    indication: 'ترطيب البشرة الجافة والمتشققة، الوقاية من التهاب الحفاض وعلاجه، وتهدئة الجلد.',
    usage: 'يُدهن بلطف مرة إلى عدة مرات يومياً (وعند كل تغيير حفاض للأطفال).',
    duration: 'آمن للاستخدام اليومي حسب الحاجة.',
    note: 'الكريم الأزرق للترطيب اليومي والوجه، والمرهم الوردي لحماية بشرة الأطفال والتهاب الحفاض.'
  },
  sudocrem: {
    type: 'topical', cat: 'topical',
    name: 'كريم سودوكريم (Sudocrem)',
    brands: 'Sudocrem Zinc Oxide سودوكريم تسلخات حفاض زنك',
    active: 'Zinc Oxide 15.25% + Benzyl Alcohol + Lanolin',
    indication: 'تسلخات والتهاب الحفاض عند الأطفال، والاحمرار السطحي البسيط للجلد.',
    usage: 'طبقة رقيقة جداً على جلد نظيف وجاف مع تدليك خفيف حتى يصبح شبه شفاف.',
    duration: 'عند كل تغيير حفاض حتى زوال الاحمرار.',
    note: 'للاستعمال الخارجي فقط؛ يُجنب ملامسة العينين والفم.'
  },
  daktacort: {
    type: 'topical', cat: 'topical',
    name: 'كريم دكتاكورت (Daktacort)',
    brands: 'Daktacort دكتاكورت فطريات تسلخات',
    active: 'Miconazole 2% + Hydrocortisone 1%',
    indication: 'الالتهابات الفطرية الجلدية المصحوبة باحمرار وحكة شديدة (مثل فطريات الثنيات وبين الأصابع).',
    usage: 'طبقة رقيقة مرتين يومياً صباحاً ومساءً.',
    duration: 'عادةً 7 أيام ثم يُستكمل بمضاد فطريات خالٍ من الكورتيزون.',
    note: 'راجع نشرة العبوة لظروف الحفظ (بعض الإصدارات تُحفظ بالثلاجة 2–8 م° وبعضها أقل من 25 م°)، وتجنب الاستخدام المطوّل بسبب الهيدروكورتيزون.'
  },
  canesten: {
    type: 'topical', cat: 'topical',
    name: 'كريم كانستين (Canesten 1%)',
    brands: 'Canesten Clotrimazole كانستين كلوتريمازول فطريات تينيا',
    active: 'Clotrimazole 1% (مضاد فطريات)',
    indication: 'الفطريات الجلدية (التينيا، قدم الرياضي، فطريات الثنيات والتسلخات الفطرية).',
    usage: 'طبقة رقيقة مرتين إلى 3 مرات يومياً مع تدليك لطيف.',
    duration: '2 إلى 4 أسابيع (يُستمر أسبوعاً بعد اختفاء الأعراض لمنع عودة العدوى).',
    note: 'تجفيف المنطقة جيداً وإكمال المدة أساس نجاح العلاج.'
  },
  lamisil: {
    type: 'topical', cat: 'topical',
    name: 'كريم لاميزيل (Lamisil 1%)',
    brands: 'Lamisil Terbinafine لاميزيل تيربينافين فطريات قدم',
    active: 'Terbinafine Hydrochloride 1%',
    indication: 'فطريات القدم (قدم الرياضي)، وسعفة الجسم والفخذين (التينيا).',
    usage: 'طبقة رقيقة مرة أو مرتين يومياً على جلد نظيف وجاف.',
    duration: 'أسبوع إلى أسبوعين حسب نوع العدوى.',
    note: 'تُغسل اليدان بعد التطبيق، ويُجنب ملامسة العينين.'
  },
  hydrocort1: {
    type: 'topical', cat: 'topical',
    name: 'كريم هيدروكورتيزون 1% (Hydrocortisone 1%)',
    brands: 'Hydrocortisone Alfocort هيدروكورتيزون ألفاكورت حساسية حكة',
    active: 'Hydrocortisone 1% (كورتيزون موضعي لطيف)',
    indication: 'الحكة الخفيفة، لدغات الحشرات، الحساسية الجلدية البسيطة، والأكزيما الخفيفة.',
    usage: 'طبقة رقيقة مرة إلى مرتين يومياً.',
    duration: 'بحد أقصى 7 أيام بدون استشارة طبية.',
    note: 'لا يُستخدم على العدوى الفطرية أو البكتيرية غير المعالجة أو الجروح المفتوحة.'
  },
  voltarenGel: {
    type: 'topical', cat: 'topical',
    name: 'جل فولتارين / أولفن (Voltaren Emulgel)',
    brands: 'Voltaren Olfen Diclofenac Gel فولتارين أولفن جل مفاصل عضلات',
    active: 'Diclofenac Diethylamine 1% – 2.32%',
    indication: 'تخفيف آلام العضلات والمفاصل والالتواءات والشد العضلي.',
    usage: 'تُدلك المنطقة المؤلمة بكمية مناسبة (2–4 جم) 3–4 مرات يومياً (أو مرتين لتركيز الفورت 2.32%).',
    duration: 'حتى أسبوعين، مع مراجعة الطبيب إذا لم يتحسن الألم خلال 7 أيام.',
    pregnancy: { status: 'avoid', text: 'يُتجنب في الحمل ويُمنع تماماً في الثلث الثالث (مضادات الالتهاب الموضعية NSAIDs قد تُمتص جزئياً).' },
    lactation: { status: 'safe', text: 'مقبول عموماً موضعياً عند عدم وضعه على منطقة الصدر ومنع ملامسة الرضيع لمكان الدهن.' },
    ref: 'FDA / BNF / LactMed',
    note: 'لا يُوضع على جروح مفتوحة وتُغسل اليدان بعد الدهن. يُمنع في الثلث الثالث من الحمل.'
  },
  calamine: {
    type: 'topical', cat: 'topical',
    name: 'لوشن كالامين (Calamine Lotion)',
    brands: 'Calamine كالامين جدري حكة حساسية',
    active: 'Calamine + Zinc Oxide',
    indication: 'تهدئة الحكة وتبريد الجلد في حالات الجدري المائي، لدغات الحشرات، وحروق الشمس الخفيفة.',
    usage: 'تُرج العبوة جيداً وتُمسح المنطقة بقطنة مبللة 3–4 مرات يومياً.',
    duration: 'حسب الحاجة حتى هدوء الحكة.',
    note: 'للاستعمال الخارجي فقط؛ يُجنب وضعه على الجروح المفتوحة أو حول العينين.'
  },
  betadine: {
    type: 'topical', cat: 'topical',
    name: 'محلول بيتادين مطهر (Betadine 10%)',
    brands: 'Betadine Povidone Iodine بيتادين مطهر جروح يود',
    active: 'Povidone-Iodine 10%',
    indication: 'تطهير الجروح السطحية والخدوش والحروق البسيطة للوقاية من العدوى.',
    usage: 'يُوضع بلطف على المنطقة المصابة بشاش أو قطنة نظيفة.',
    duration: 'عند الحاجة أثناء العناية بالجرح.',
    note: 'يُستخدم بحذر لمرضى الغدة الدرقية والرضع والحوامل، ويُجنب مساحات الجلد الواسعة لفترات طويلة.'
  },
  differin: {
    type: 'topical', cat: 'topical',
    name: 'جل ديفرين (Differin 0.1%)',
    brands: 'Differin Adapalene ديفرين أدابالين حب شباب حبوب',
    active: 'Adapalene 0.1% (ريتينويد موضعي)',
    indication: 'علاج حب الشباب الخفيف والمتوسط والرؤوس السوداء.',
    usage: 'كمية بحجم حبة البازلاء لكامل الوجه مساءً قبل النوم على بشرة جافة تماماً (ابدأ 2–3 مرات أسبوعياً ثم تدريجياً يومياً).',
    duration: 'تظهر النتائج الواضحة خلال 8–12 أسبوعاً.',
    pregnancy: { status: 'avoid', text: 'يُتجنب استخدامه أثناء الحمل (من مشتقات الريتينويد الموضعية، والاحتياط الطبي يوصي بإيقافه أثناء الحمل).' },
    lactation: { status: 'caution', text: 'امتصاصه عبر الجلد ضئيل جداً؛ عند استخدامه بإشراف الطبيب يُجنب منطقة الصدر وتُمنع ملامسة الرضيع للجلد المعالج.' },
    ref: 'StatPearls / LactMed',
    note: 'يُتجنب أثناء الحمل. يجب استخدام مرطب لطيف وواقي شمس نهاراً وتجنب محيط العين والفم.'
  },
  nystatinOral: {
    type: 'topical', cat: 'topical',
    name: 'نقط نيستاتين للفم (Nystatin 100,000 IU/mL)',
    guideTitle: '👄 دليل الاستخدام الموضعي للفم',
    guideBadge: 'لا يُحسب بالوزن',
    brands: 'Nystatin Mycostatin نيستاتين مايكوستاتين فطريات فم قلاع',
    active: 'Nystatin (مضاد فطريات موضعي للفم)',
    indication: 'علاج فطريات الفم واللسان (القلاع الفموي) لدى الرضع والأطفال والبالغين.',
    usage: 'للرضع: 1–2 مل تُوزع على جانبي الفم 4 مرات يومياً بعد الرضاعة؛ وللكبار: 1–6 مل مع المضمضة وإبقائه قليلاً قبل البلع.',
    duration: '7–14 يوماً (يُستمر 48 ساعة بعد زوال البقع البيضاء).',
    note: 'يُرج جيداً قبل الاستعمال، وتُعقّم اللهاية وزجاجات الرضاعة لمنع عودة الفطريات.'
  },
  daktarinOral: {
    type: 'topical', cat: 'topical',
    name: 'جل دكتارين للفم (Daktarin Oral Gel 2%)',
    guideTitle: '👄 دليل الاستخدام الموضعي للفم',
    guideBadge: 'لا يُحسب بالوزن',
    brands: 'Daktarin Miconazole Oral Gel دكتارين جل فم فطريات قلاع',
    active: 'Miconazole 20 mg/g',
    indication: 'علاج فطريات الفم واللسان (القلاع الفموي).',
    usage: 'ربع ملعقة قياس للرضع (4–24 شهراً) ونصف ملعقة للأطفال والبالغين 4 مرات يومياً بعد الأكل؛ يُوزع داخل الفم بلطف.',
    duration: 'يُستمر أسبوعاً بعد اختفاء الأعراض.',
    note: 'يُمنع تماماً للرضع أقل من 4 أشهر (بسبب خطر الاختناق)، ويُوضع بكميات صغيرة في مقدمة الفم لا مؤخرة الحلق.'
  },
  ors: {
    type: 'topical', cat: 'topical',
    name: 'محلول معالجة الجفاف (ORS)',
    guideTitle: '💧 دليل الاستخدام الفموي (محلول الإرواء)',
    guideBadge: 'يُشرب برشفات متكررة',
    brands: 'ORS Oral Rehydration Salts أملاح إرواء محلول جفاف إسهال',
    active: 'أملاح الصوديوم والبوتاسيوم والسترات والجلوكوز (WHO)',
    indication: 'تعويض السوائل والأملاح والوقاية من الجفاف في حالات الإسهال والقيء.',
    usage: 'يُذاب الكيس في الكمية الدقيقة من الماء النظيف المغلي والمبرد (حسب المكتوب على الكيس: 200 مل أو 1 لتر) ويُعطى برشفات صغيرة متكررة بعد كل إسهال.',
    duration: 'طوال فترة الإسهال والقيء.',
    note: 'يُتخلص من المحلول المتبقي بعد 24 ساعة. لا تغلِ المحلول بعد الإذابة ولا تضف إليه سكراً.'
  },
  salineNasal: {
    type: 'topical', cat: 'topical',
    name: 'قطرة / بخاخ الأنف الملحي (Normal Saline 0.9%)',
    brands: 'Saline Otrivin Baby Apisal Lyse محلول ملحي قطرة أنف أوتريفين بيبي أبيسال',
    active: 'Sodium Chloride 0.9%',
    indication: 'تنظيف وترطيب الأنف وتخفيف الاحتقان والانسداد عند الرضع والأطفال والبالغين.',
    usage: '1–2 قطرة أو بخة في كل فتحة أنف قبل الرضاعة والنوم أو عند الحاجة.',
    duration: 'آمن تماماً للاستخدام اليومي والمتكرر.',
    note: 'الخيار الأول والأكثر أماناً لانسداد الأنف عند الرضع دون سن السنتين.'
  },
  otrivinPed: {
    type: 'topical', cat: 'topical',
    name: 'قطرة أوتريفين للأطفال (Otrivin 0.05%)',
    brands: 'Otrivin Xylometazoline أوتريفين أطفال احتقان أنف',
    active: 'Xylometazoline 0.05%',
    indication: 'تخفيف احتقان وانسداد الأنف المؤقت للأطفال (من 2 إلى 11 سنة).',
    usage: '1–2 قطرة في كل فتحة أنف مرة إلى مرتين يومياً عند الحاجة.',
    duration: 'بحد أقصى 3–5 أيام متتالية فقط.',
    note: 'يُمنع تجاوز 5 أيام لتفادي الاحتقان الارتدادي، ولا يُستخدم للرضع دون سنتين.'
  },
  tobrex: {
    type: 'topical', cat: 'topical',
    name: 'قطرة عين توبريكس (Tobrex 0.3%)',
    brands: 'Tobrex Tobramycin توبريكس قطرة عين التهاب رمد',
    active: 'Tobramycin 0.3% (مضاد حيوي للعين)',
    indication: 'التهاب الملتحمة والعدوى البكتيرية السطحية للعين.',
    usage: '1–2 قطرة في العين المصابة كل 4–6 ساعات حسب وصفة الطبيب.',
    duration: '5 إلى 7 أيام.',
    note: 'تجنّب ملامسة طرف القطّارة للعين. تُرمى العبوة بعد 28 يوماً من فتحها.'
  },
  refreshTears: {
    type: 'topical', cat: 'topical',
    name: 'قطرة مرطبة للعين (Refresh Tears / Systane)',
    brands: 'Refresh Tears Systane ريفريش تيرز سيستان جفاف عين دموع صناعية',
    active: 'Carboxymethylcellulose (دموع اصطناعية)',
    indication: 'ترطيب جفاف العين وتخفيف الإجهاد من الشاشات والتهيج البسيط.',
    usage: '1–2 قطرة في كل عين عند الحاجة.',
    duration: 'آمنة للاستخدام اليومي.',
    note: 'إذا كنت تستخدم قطرة طبية أخرى، اترك فاصلاً 5–10 دقائق بين القطرتين.'
  }
};

