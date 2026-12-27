// ========================================================
// PharmaVision v2.7 — قاعدة بيانات أشهر الأدوية المزمنة (18 دواءً)
// مراجع إرشادية عامة: BNF / NHS / Lexicomp (للتنظيم والمتابعة، لا تغني عن تعليمات الطبيب)
// ========================================================

const CHRONIC_CATEGORIES = [
  { id: 'all',      label: 'الكل' },
  { id: 'bp',       label: '❤️ الضغط ومدرات البول' },
  { id: 'diabetes', label: '🩸 السكري' },
  { id: 'lipid',    label: '🫀 الكوليسترول' },
  { id: 'anticoag', label: '💊 السيولة والقلب' },
  { id: 'thyroid',  label: '🦋 الغدة الدرقية' },
  { id: 'gi',       label: '🫃 حماية المعدة' },
  { id: 'supp',     label: '🦴 مكملات وهشاشة ومضادات' }
];

const CHRONIC_FOOD_META = {
  empty:  { label: 'على معدة فارغة', icon: '🫙', badgeCls: 'pv-food-empty' },
  before: { label: 'قبل الأكل',      icon: '⏳', badgeCls: 'pv-food-before' },
  with:   { label: 'مع الأكل',       icon: '🍽️', badgeCls: 'pv-food-with' },
  after:  { label: 'بعد الأكل',      icon: '✅', badgeCls: 'pv-food-after' },
  any:    { label: 'مع أو بدون أكل', icon: '🕒', badgeCls: 'pv-food-any' }
};

const CHRONIC_TIME_SLOTS = [
  { id: 'morning', label: 'الصباح',    icon: '🌅', hint: '6 – 11 ص', tone: 'morning' },
  { id: 'noon',    label: 'الظهر',     icon: '☀️', hint: '12 – 4 م', tone: 'noon' },
  { id: 'evening', label: 'المساء',    icon: '🌆', hint: '5 – 8 م',  tone: 'evening' },
  { id: 'bedtime', label: 'قبل النوم', icon: '🌙', hint: '9 – 12 ليلاً', tone: 'bedtime' }
];

const CHRONIC_MEDS_DB = [
  // ===== 1. أدوية الضغط ومدرات البول (5 أدوية) =====
  {
    id: 'amlodipine',
    cat: 'bp',
    nameAr: 'أملوديبين',
    nameEn: 'Amlodipine',
    brandsAr: 'نورفاسك، أملور، أملوكارد',
    brandsEn: 'Norvasc, Amlor',
    defaultDose: 'حبة واحدة 5 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُؤخذ في وقت ثابت يومياً (يفضّل صباحاً لسهولة التذكّر)، مع أو بدون أكل. قد يسبب تورماً خفيفاً بالكاحلين — أخبر الطبيب عند حدوثه.',
    ref: 'BNF / NHS'
  },
  {
    id: 'losartan',
    cat: 'bp',
    nameAr: 'لوزارتان',
    nameEn: 'Losartan',
    brandsAr: 'كوزار، لوزار، سارتان',
    brandsEn: 'Cozaar, Lozar',
    defaultDose: 'حبة واحدة 50 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُؤخذ يومياً في موعد ثابت مع متابعة قراءات الضغط. تجنّب بدائل الملح الغنية بالبوتاسيوم والمسكنات (مثل بروفين) دون استشارة الطبيب.',
    ref: 'BNF / NHS'
  },
  {
    id: 'bisoprolol',
    cat: 'bp',
    nameAr: 'بيسوبرولول',
    nameEn: 'Bisoprolol',
    brandsAr: 'كونكور، بيسوكور، كورودار',
    brandsEn: 'Concor, Bisocor',
    defaultDose: 'حبة واحدة 5 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُؤخذ صباحاً في وقت ثابت مع أو بدون أكل. لا توقف الدواء فجأة أبداً بدون مراجعة الطبيب لتجنّب تسارع النبض أو ارتفاع الضغط.',
    ref: 'BNF / NHS'
  },
  {
    id: 'furosemide',
    cat: 'bp',
    nameAr: 'فوروسيميد (مدرّ بول)',
    nameEn: 'Furosemide',
    brandsAr: 'لازكس، فروسيميد',
    brandsEn: 'Lasix',
    defaultDose: 'حبة واحدة 40 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُفضّل أخذه صباحاً لتفادي الاستيقاظ المتكرر ليلاً للتبول. قُم ببطء عند النهوض لتجنّب الدوخة.',
    ref: 'BNF / NHS'
  },
  {
    id: 'hctz',
    cat: 'bp',
    nameAr: 'هيدروكلوروثيازيد (مدرّ بول)',
    nameEn: 'Hydrochlorothiazide',
    brandsAr: 'إيزيدريكس، هيدروثيازيد',
    brandsEn: 'Esidrex, HCTZ',
    defaultDose: 'حبة واحدة 25 ملجم',
    defaultTimes: ['morning'],
    food: 'after',
    guidance: 'يُؤخذ صباحاً (ويفضّل بعد الفطور) لتقليل كثرة التبول أثناء النوم. احرص على الفحص الدوري للأملاح والكلى.',
    ref: 'BNF / Lexicomp'
  },

  // ===== 2. أدوية السكري (4 أدوية) =====
  {
    id: 'metformin',
    cat: 'diabetes',
    nameAr: 'ميتفورمين',
    nameEn: 'Metformin',
    brandsAr: 'جلوكوفاج، سيدوفاج، ميتفور',
    brandsEn: 'Glucophage, Cidophage',
    defaultDose: 'حبة واحدة 500 أو 850 ملجم',
    defaultTimes: ['morning', 'evening'],
    food: 'after',
    guidance: 'يُؤخذ بعد الأكل مباشرة (أو مع الوجبة) لتقليل المغص والغثيان واضطراب المعدة. يُبتلع كاملاً مع كوب ماء.',
    ref: 'BNF / NHS'
  },
  {
    id: 'glimepiride',
    cat: 'diabetes',
    nameAr: 'جليميبرايد',
    nameEn: 'Glimepiride',
    brandsAr: 'أماريل، دولسيل',
    brandsEn: 'Amaryl',
    defaultDose: 'حبة واحدة 2 ملجم',
    defaultTimes: ['morning'],
    food: 'before',
    guidance: 'يُؤخذ قبل الفطور مباشرة أو مع أول لقمة من الوجبة الرئيسية؛ لا تتخطَّ الفطور بعد أخذه لتفادي هبوط السكر.',
    ref: 'BNF / Lexicomp'
  },
  {
    id: 'sitagliptin',
    cat: 'diabetes',
    nameAr: 'سيتاجليبتين',
    nameEn: 'Sitagliptin',
    brandsAr: 'جانوفيا',
    brandsEn: 'Januvia',
    defaultDose: 'حبة واحدة 100 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُؤخذ مرة واحدة يومياً في موعد ثابت مع أو بدون أكل؛ احتمال تسبّبه بهبوط السكر وحده منخفض.',
    ref: 'BNF / FDA'
  },
  {
    id: 'empagliflozin',
    cat: 'diabetes',
    nameAr: 'إمباجليفلوزين',
    nameEn: 'Empagliflozin',
    brandsAr: 'جارديانس',
    brandsEn: 'Jardiance',
    defaultDose: 'حبة واحدة 10 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُفضّل أخذه صباحاً مع شرب كمية كافية من الماء، لأنه قد يزيد عدد مرات التبول قليلاً.',
    ref: 'BNF / NHS'
  },

  // ===== 3. أدوية الكوليسترول والدهون (3 أدوية) =====
  {
    id: 'atorvastatin',
    cat: 'lipid',
    nameAr: 'أتورفاستاتين',
    nameEn: 'Atorvastatin',
    brandsAr: 'ليبيتور، أتورفا، تورفا',
    brandsEn: 'Lipitor, Atorva',
    defaultDose: 'حبة واحدة 20 ملجم',
    defaultTimes: ['evening'],
    food: 'any',
    guidance: 'يمكن أخذه في أي وقت ثابت يومياً (غالباً مساءً) مع أو بدون أكل. أخبر الطبيب عند أي ألم عضلي غير مبرر.',
    ref: 'BNF / NHS'
  },
  {
    id: 'simvastatin',
    cat: 'lipid',
    nameAr: 'سيمفاستاتين',
    nameEn: 'Simvastatin',
    brandsAr: 'زوكور، سيمفا',
    brandsEn: 'Zocor',
    defaultDose: 'حبة واحدة 20 ملجم',
    defaultTimes: ['bedtime'],
    food: 'any',
    guidance: 'يُؤخذ مساءً أو قبل النوم لأن الجسم يصنّع معظم الكوليسترول ليلاً. تجنّب عصير الجريب فروت، وانتبه لتداخلات كلاريثروميسين.',
    ref: 'BNF / NHS'
  },
  {
    id: 'rosuvastatin',
    cat: 'lipid',
    nameAr: 'روزوفاستاتين',
    nameEn: 'Rosuvastatin',
    brandsAr: 'كريستور، روزوفا',
    brandsEn: 'Crestor',
    defaultDose: 'حبة واحدة 10 ملجم',
    defaultTimes: ['evening'],
    food: 'any',
    guidance: 'يُؤخذ في وقت ثابت يومياً مع أو بدون أكل. اترك فاصلاً ساعتين على الأقل عن مضادات الحموضة المحتوية على ألومنيوم أو مغنيسيوم.',
    ref: 'BNF / Lexicomp'
  },

  // ===== 4. أدوية السيولة والوقاية القلبية (4 أدوية) =====
  {
    id: 'aspirin81',
    cat: 'anticoag',
    nameAr: 'أسبرين القلب',
    nameEn: 'Aspirin 75–100 mg',
    brandsAr: 'جوسبرين، أسبوسيد، أسبرين أطفال',
    brandsEn: 'Jusprin, Aspocid',
    defaultDose: 'حبة واحدة 81 ملجم',
    defaultTimes: ['noon'],
    food: 'after',
    guidance: 'يُؤخذ بعد الأكل لحماية المعدة، وتُبلع الأقراص المغلّفة معوياً كاملة دون كسر أو مضغ.',
    ref: 'BNF / NHS'
  },
  {
    id: 'clopidogrel',
    cat: 'anticoag',
    nameAr: 'كلوبيدوجريل',
    nameEn: 'Clopidogrel',
    brandsAr: 'بلافيكس، كلوبيد',
    brandsEn: 'Plavix',
    defaultDose: 'حبة واحدة 75 ملجم',
    defaultTimes: ['morning'],
    food: 'any',
    guidance: 'يُؤخذ في موعد ثابت يومياً لحماية الشرايين. تجنّب أوميبرازول معه (يُفضّل بانتوبرازول)، وأبلغ طبيبك قبل أي جراحة أو خلع سن.',
    ref: 'BNF / FDA'
  },
  {
    id: 'apixaban',
    cat: 'anticoag',
    nameAr: 'أبيكسابان (مسيل دم)',
    nameEn: 'Apixaban',
    brandsAr: 'إليكويس',
    brandsEn: 'Eliquis',
    defaultDose: 'حبة واحدة 5 ملجم (حسب الوصفة)',
    defaultTimes: ['morning', 'evening'],
    food: 'any',
    guidance: 'يُؤخذ كل 12 ساعة بانتظام صباحاً ومساءً مع أو بدون أكل. لا توقفه دون إذن الطبيب، وراجع عند أي نزيف غير معتاد.',
    ref: 'BNF / NHS'
  },
  {
    id: 'warfarin',
    cat: 'anticoag',
    nameAr: 'وارفارين (مسيل دم)',
    nameEn: 'Warfarin',
    brandsAr: 'ماريفان، كومادين',
    brandsEn: 'Marevan, Coumadin',
    defaultDose: 'حسب فحص السيولة INR',
    defaultTimes: ['evening'],
    food: 'any',
    guidance: 'يُؤخذ في ساعة ثابتة مساءً يومياً مع الحفاظ على ثبات كمية الخضروات الورقية، ومراجعة تحليل INR بانتظام. تجنّب إيبوبروفين.',
    ref: 'BNF / NHS'
  },

  // ===== 5. الغدة الدرقية وحماية المعدة (دواءان) =====
  {
    id: 'levothyroxine',
    cat: 'thyroid',
    nameAr: 'ليفوثيروكسين (الغدة)',
    nameEn: 'Levothyroxine',
    brandsAr: 'إلتروكسين، يوثايروكس',
    brandsEn: 'Eltroxin, Euthyrox',
    defaultDose: 'حبة واحدة 50 مكجم',
    defaultTimes: ['morning'],
    food: 'empty',
    guidance: 'على معدة فارغة صباحاً بماء فقط قبل الفطور والقهوة بنصف ساعة إلى ساعة، ويبعد 4 ساعات على الأقل عن الكالسيوم والحديد ومضادات الحموضة.',
    ref: 'BNF / NHS'
  },
  {
    id: 'omeprazole',
    cat: 'gi',
    nameAr: 'أوميبرازول (حماية المعدة)',
    nameEn: 'Omeprazole',
    brandsAr: 'لوسيك، أوميز، رايسك',
    brandsEn: 'Losec, Omez, Risek',
    defaultDose: 'كبسولة واحدة 20 ملجم',
    defaultTimes: ['morning'],
    food: 'before',
    guidance: 'يُؤخذ قبل الفطور بنصف ساعة إلى ساعة (أو قبل أول وجبة)؛ تُبلع الكبسولة كاملة دون فتح أو مضغ. تجنّب جمعه مع كلوبيدوجريل.',
    ref: 'BNF / NHS'
  },

  // ===== 6. المكملات الغذائية وأدوية الهشاشة والمعدة والمضادات الشائعة (8 إضافات لدعم قواعد الفصل الزمني) =====
  {
    id: 'iron',
    cat: 'supp',
    nameAr: 'مكمل حديد',
    nameEn: 'Iron (Ferrous / Polymaltose)',
    brandsAr: 'فيروز، مالتوفر، فروفيرون، فومارات الحديد',
    brandsEn: 'Ferose, Maltofer, Ferrous Sulfate',
    defaultDose: 'حبة واحدة يومياً',
    defaultTimes: ['noon'],
    food: 'after',
    guidance: 'يُفضّل بعيداً عن دواء الغدة بـ 4 ساعات، وعن الكالسيوم والحليب والشاي والزنك بساعتين على الأقل لتحسين الامتصاص.',
    ref: 'BNF / NHS'
  },
  {
    id: 'calcium',
    cat: 'supp',
    nameAr: 'مكمل كالسيوم',
    nameEn: 'Calcium Carbonate / Citrate',
    brandsAr: 'أوستيوكير، كالسيوم د3، كالترات',
    brandsEn: 'Osteocare, Caltrate, Calcium',
    defaultDose: 'حبة واحدة يومياً',
    defaultTimes: ['evening'],
    food: 'after',
    guidance: 'يُفصل عن دواء الغدة بـ 4 ساعات وعن الحديد أو أليندرونات بساعتين على الأقل. كربونات الكالسيوم يُؤخذ بعد الأكل.',
    ref: 'BNF / NHS'
  },
  {
    id: 'zinc',
    cat: 'supp',
    nameAr: 'مكمل زنك',
    nameEn: 'Zinc Sulfate / Gluconate',
    brandsAr: 'زنك، سلفوزنك، زنك بلس',
    brandsEn: 'Zinc, Sulfozinc',
    defaultDose: 'حبة واحدة يومياً',
    defaultTimes: ['evening'],
    food: 'after',
    guidance: 'يُؤخذ بعد الأكل لتجنّب الغثيان، ويُفصل عن الحديد والمضادات (سيبرو/دوكسيسيكلين) بساعتين على الأقل.',
    ref: 'NIH / BNF'
  },
  {
    id: 'alendronate',
    cat: 'supp',
    nameAr: 'أليندرونات (هشاشة العظام)',
    nameEn: 'Alendronate',
    brandsAr: 'فوساماكس، أليندرونيك',
    brandsEn: 'Fosamax, Alendronic Acid',
    defaultDose: 'حبة واحدة 70 ملجم أسبوعياً',
    defaultTimes: ['morning'],
    food: 'empty',
    guidance: 'على معدة فارغة تماماً بكوب ماء كامل مع البقاء جالساً أو واقفاً 30–60 دقيقة قبل أي طعام أو شراب، وبفصل ساعتين عن الكالسيوم/الحديد.',
    ref: 'BNF / NHS'
  },
  {
    id: 'cholestyramine',
    cat: 'supp',
    nameAr: 'كوليسترامين (خفض الدهون/الصفراء)',
    nameEn: 'Cholestyramine',
    brandsAr: 'كويستران، كوليسترامين',
    brandsEn: 'Questran',
    defaultDose: 'كيس مذاب في الماء',
    defaultTimes: ['noon'],
    food: 'before',
    guidance: 'يرتبط بمعظم الأدوية المزمنة داخل المعدة؛ افصل بقية أدويتك عنه بساعة على الأقل قبله أو 4–6 ساعات بعده.',
    ref: 'BNF / FDA'
  },
  {
    id: 'antacids',
    cat: 'supp',
    nameAr: 'مضادات الحموضة',
    nameEn: 'Antacids (Al/Mg Hydroxide)',
    brandsAr: 'مالوكس، جافيسكون، ريني، موكسال',
    brandsEn: 'Maalox, Gaviscon, Rennie, Moxal',
    defaultDose: 'ملعقة أو حبتان مضغ عند اللزوم',
    defaultTimes: ['bedtime'],
    food: 'after',
    guidance: 'تُؤخذ بعد الأكل أو قبل النوم، وتُفصل ساعتين على الأقل عن المضادات وأدوية القلب/الستاتينات و4 ساعات عن دواء الغدة.',
    ref: 'BNF / NHS'
  },
  {
    id: 'cipro',
    cat: 'supp',
    nameAr: 'سيبروفلوكساسين (مضاد حيوي)',
    nameEn: 'Ciprofloxacin',
    brandsAr: 'سيبروباي، سيبروكسين، تافانيك',
    brandsEn: 'Ciprobay, Ciproxin, Levofloxacin',
    defaultDose: 'حبة واحدة 500 ملجم كل 12 ساعة',
    defaultTimes: ['morning', 'evening'],
    food: 'any',
    guidance: 'تجنّب أخذه مع الحليب أو الحديد أو الكالسيوم أو الزنك أو مضادات الحموضة (ساعتان قبلها أو 4–6 ساعات بعدها).',
    ref: 'BNF / FDA'
  },
  {
    id: 'doxycycline',
    cat: 'supp',
    nameAr: 'دوكسيسيكلين (مضاد حيوي)',
    nameEn: 'Doxycycline',
    brandsAr: 'فيبراميسين، دكسيدار',
    brandsEn: 'Vibramycin, Doxydar',
    defaultDose: 'حبة واحدة 100 ملجم',
    defaultTimes: ['morning', 'evening'],
    food: 'after',
    guidance: 'يُؤخذ مع كوب ماء كامل مع البقاء منتصباً 30 دقيقة، ويُفصل 2–4 ساعات عن الحديد والكالسيوم ومضادات الحموضة.',
    ref: 'BNF / Lexicomp'
  }
];

// ========================================================
// 10 قواعد موثّقة للفصل الزمني الذكي بين الأدوية والمكملات
// ========================================================
const SEPARATION_RULES_DB = [
  {
    id: 'sep_thyroid_iron',
    titleAr: 'فصل دواء الغدة عن الحديد',
    groupA: 'ليفوثيروكسين (دواء الغدة)',
    groupB: 'الحديد (فيروز / مالتوفر)',
    keywordsA: ['ليفوثيروكسين', 'التروكسين', 'يوثايروكس', 'levothyroxine', 'eltroxin', 'euthyrox', 'غده', 'غدة'],
    keywordsB: ['حديد', 'فيروز', 'مالتوفر', 'فروفيرون', 'iron', 'ferrous', 'ferose', 'maltofer'],
    refIdsA: ['levothyroxine'],
    refIdsB: ['iron'],
    minGapLabel: '4 ساعات على الأقل',
    adviceSimple: 'افصل بين دواء الغدة وحبوب الحديد بـ 4 ساعات على الأقل حتى لا يمنع الحديد امتصاص دواء الغدة.',
    suggestedSchedule: 'مثال سهل: دواء الغدة صباحاً على معدة فارغة، وحبوب الحديد بعد الغداء أو العشاء.',
    ref: 'BNF / FDA / Lexicomp'
  },
  {
    id: 'sep_thyroid_ca_antacid',
    titleAr: 'فصل دواء الغدة عن الكالسيوم ومضادات الحموضة',
    groupA: 'ليفوثيروكسين (دواء الغدة)',
    groupB: 'الكالسيوم / مضادات الحموضة',
    keywordsA: ['ليفوثيروكسين', 'التروكسين', 'يوثايروكس', 'levothyroxine', 'eltroxin', 'euthyrox', 'غده', 'غدة'],
    keywordsB: ['كالسيوم', 'اوستيوكير', 'كالترات', 'calcium', 'osteocare', 'caltrate', 'مضاد حموضه', 'مضادات الحموضه', 'مالوكس', 'جافيسكون', 'ريني', 'موكسال', 'antacid', 'maalox', 'gaviscon', 'rennie'],
    refIdsA: ['levothyroxine'],
    refIdsB: ['calcium', 'antacids'],
    minGapLabel: '4 ساعات على الأقل',
    adviceSimple: 'افصل بين دواء الغدة وبين حبوب الكالسيوم أو مضادات الحموضة بـ 4 ساعات على الأقل لضمان امتصاص كامل لهرمون الغدة.',
    suggestedSchedule: 'مثال سهل: دواء الغدة صباحاً، والكالسيوم أو مضاد الحموضة ظهراً/مساءً أو قبل النوم.',
    ref: 'BNF / FDA / Lexicomp'
  },
  {
    id: 'sep_iron_calcium',
    titleAr: 'فصل الحديد عن الكالسيوم (والألبان/الشاي)',
    groupA: 'مكمل الحديد',
    groupB: 'الكالسيوم / الألبان / الشاي',
    keywordsA: ['حديد', 'فيروز', 'مالتوفر', 'فروفيرون', 'iron', 'ferrous', 'ferose', 'maltofer'],
    keywordsB: ['كالسيوم', 'اوستيوكير', 'كالترات', 'calcium', 'osteocare', 'caltrate', 'حليب', 'البان'],
    refIdsA: ['iron'],
    refIdsB: ['calcium'],
    minGapLabel: 'ساعتين على الأقل',
    adviceSimple: 'افصل بين حبوب الحديد والكالسيوم (وكذلك الحليب والشاي والقهوة) بساعتين على الأقل لأن الكالسيوم يقلّل امتصاص الحديد.',
    suggestedSchedule: 'مثال سهل: الحديد بعد الغداء مع عصير حمضيات، والكالسيوم بعد العشاء.',
    ref: 'NHS / BNF'
  },
  {
    id: 'sep_fq_minerals',
    titleAr: 'فصل الفلوروكينولونات عن المعادن ومضادات الحموضة',
    groupA: 'سيبروفلوكساسين / ليفوفلوكساسين',
    groupB: 'الحديد / الكالسيوم / الزنك / المغنيسيوم / مضادات الحموضة',
    keywordsA: ['سيبروفلوكساسين', 'سيبرو', 'سيبروباي', 'سيبروكسين', 'ليفوفلوكساسين', 'تافانيك', 'ciprofloxacin', 'cipro', 'levofloxacin', 'tavanic'],
    keywordsB: ['حديد', 'فيروز', 'مالتوفر', 'iron', 'ferose', 'maltofer', 'كالسيوم', 'اوستيوكير', 'calcium', 'osteocare', 'زنك', 'سلفوزنك', 'zinc', 'مغنيسيوم', 'magnesium', 'مالوكس', 'جافيسكون', 'ريني', 'مضاد حموضه', 'مضادات الحموضه', 'antacid', 'maalox'],
    refIdsA: ['cipro'],
    refIdsB: ['iron', 'calcium', 'zinc', 'antacids'],
    minGapLabel: 'ساعتين قبل أو 4–6 ساعات بعد',
    adviceSimple: 'خذ المضاد الحيوي (سيبروفلوكساسين/ليفوفلوكساسين) قبل الحديد أو الكالسيوم أو الزنك أو مضاد الحموضة بساعتين، أو بعده بـ 4 إلى 6 ساعات حتى لا يبطل مفعول المضاد.',
    suggestedSchedule: 'مثال سهل: المضاد صباحاً ومساءً، والمكملات/مضاد الحموضة ظهراً.',
    ref: 'BNF / FDA'
  },
  {
    id: 'sep_tetra_minerals',
    titleAr: 'فصل التتراسيكلينات (دوكسيسيكلين) عن المعادن',
    groupA: 'دوكسيسيكلين / تتراسيكلين',
    groupB: 'الحديد / الكالسيوم / مضادات الحموضة',
    keywordsA: ['دوكسيسيكلين', 'فيبراميسين', 'دكسيدار', 'تتراسيكلين', 'doxycycline', 'vibramycin', 'tetracycline'],
    keywordsB: ['حديد', 'فيروز', 'مالتوفر', 'iron', 'ferose', 'maltofer', 'كالسيوم', 'اوستيوكير', 'calcium', 'osteocare', 'مالوكس', 'جافيسكون', 'ريني', 'مضاد حموضه', 'مضادات الحموضه', 'antacid', 'maalox'],
    refIdsA: ['doxycycline'],
    refIdsB: ['iron', 'calcium', 'antacids'],
    minGapLabel: '2 إلى 4 ساعات',
    adviceSimple: 'افصل بين دوكسيسيكلين وبين الحديد أو الكالسيوم أو مضادات الحموضة (والحليب) بـ 2 إلى 4 ساعات على الأقل حتى لا يمنع امتصاص المضاد.',
    suggestedSchedule: 'مثال سهل: دوكسيسيكلين بماء فقط في موعده، والمكملات بعد 3 ساعات.',
    ref: 'BNF / Lexicomp'
  },
  {
    id: 'sep_alendronate_ca_iron',
    titleAr: 'فصل دواء هشاشة العظام عن الكالسيوم والحديد والطعام',
    groupA: 'أليندرونات (فوساماكس / هشاشة العظام)',
    groupB: 'الكالسيوم / الحديد / مضادات الحموضة / الطعام',
    keywordsA: ['اليندرونات', 'فوساماكس', 'هشاشه', 'alendronate', 'alendronic', 'fosamax'],
    keywordsB: ['كالسيوم', 'اوستيوكير', 'calcium', 'osteocare', 'حديد', 'فيروز', 'مالتوفر', 'iron', 'ferose', 'maltofer', 'مالوكس', 'جافيسكون', 'antacid', 'مضاد حموضه', 'مضادات الحموضه'],
    refIdsA: ['alendronate'],
    refIdsB: ['calcium', 'iron', 'antacids'],
    minGapLabel: '30–60 دقيقة قبل الطعام (وساعتين عن الكالسيوم/الحديد)',
    adviceSimple: 'خذ دواء هشاشة العظام (أليندرونات) على معدة فارغة تماماً بكوب ماء فقط، وانتظر 30–60 دقيقة قبل أي طعام، وافصله ساعتين على الأقل عن الكالسيوم أو الحديد.',
    suggestedSchedule: 'مثال سهل: أليندرونات عند الاستيقاظ صباحاً، والفطور بعد 30–60 دقيقة، والكالسيوم ظهراً أو مساءً.',
    ref: 'BNF / NHS'
  },
  {
    id: 'sep_ppi_iron',
    titleAr: 'توقيت دواء المعدة (PPI) مع الحديد',
    groupA: 'أوميبرازول / إيزوميبرازول (PPI)',
    groupB: 'مكمل الحديد (أو أدوية تحتاج حموضة)',
    keywordsA: ['اوميبرازول', 'لوسيك', 'اوميز', 'رايسك', 'ايزوميبرازول', 'نيكسيوم', 'بانتوبرازول', 'بانتوزول', 'omeprazole', 'esomeprazole', 'nexium', 'losec', 'pantoprazole'],
    keywordsB: ['حديد', 'فيروز', 'مالتوفر', 'iron', 'ferrous', 'ferose', 'maltofer'],
    refIdsA: ['omeprazole'],
    refIdsB: ['iron'],
    minGapLabel: 'دواء المعدة قبل الفطور بـ 30 دقيقة (وفصل مفضّل)',
    adviceSimple: 'خذ دواء المعدة (مثل أوميبرازول/نيكسيوم) قبل الفطور بـ 30–60 دقيقة. وبما أن تقليل حموضة المعدة قد يقلّل امتصاص الحديد، يُفضّل أخذ الحديد في فترة أخرى مع كوب عصير برتقال (فيتامين C) ومراجعة الطبيب إن لزم.',
    suggestedSchedule: 'مثال سهل: أوميبرازول قبل الفطور بـ 30 دقيقة، والحديد بعد الغداء.',
    ref: 'Lexicomp / BNF'
  },
  {
    id: 'sep_cholestyramine_all',
    titleAr: 'فصل كوليسترامين عن جميع الأدوية المزمنة',
    groupA: 'كوليسترامين (كويستران)',
    groupB: 'معظم الأدوية المزمنة',
    keywordsA: ['كوليسترامين', 'كويستران', 'cholestyramine', 'questran'],
    keywordsB: [],
    matchAnyOther: true,
    refIdsA: ['cholestyramine'],
    refIdsB: [],
    minGapLabel: 'ساعة قبل أو 4–6 ساعات بعد (أقلّها ساعتان)',
    adviceSimple: 'يمتص كوليسترامين (كويستران) معظم الأدوية المزمنة داخل المعدة (مثل دواء الغدة والوارفارين وأدوية الضغط)؛ خذ أدويتك الأخرى قبله بساعة على الأقل أو بعده بـ 4 إلى 6 ساعات.',
    suggestedSchedule: 'مثال سهل: أدوية الصباح قبل كوليسترامين بساعة على الأقل، أو باعد بينهما 4 ساعات.',
    ref: 'BNF / FDA'
  },
  {
    id: 'sep_iron_zinc',
    titleAr: 'فصل الحديد عن الزنك (لتحسين الامتصاص)',
    groupA: 'مكمل الحديد',
    groupB: 'مكمل الزنك',
    keywordsA: ['حديد', 'فيروز', 'مالتوفر', 'iron', 'ferrous', 'ferose', 'maltofer'],
    keywordsB: ['زنك', 'سلفوزنك', 'zinc', 'sulfozinc'],
    refIdsA: ['iron'],
    refIdsB: ['zinc'],
    minGapLabel: 'ساعتين على الأقل',
    adviceSimple: 'افصل بين حبوب الحديد والزنك (بجرعات عالية) بساعتين على الأقل لأن كليهما يتنافسان على نفس مسار الامتصاص في الأمعاء.',
    suggestedSchedule: 'مثال سهل: الحديد ظهراً بعد الغداء، والزنك مساءً بعد العشاء.',
    ref: 'NIH / Lexicomp'
  },
  {
    id: 'sep_antacid_chronic',
    titleAr: 'فصل مضادات الحموضة عن أدوية القلب والمضادات والغدة',
    groupA: 'مضادات الحموضة (ألمنيوم/مغنيسيوم)',
    groupB: 'الستاتينات / أدوية القلب / المضادات / الغدة',
    keywordsA: ['مالوكس', 'جافيسكون', 'ريني', 'موكسال', 'مضاد حموضه', 'مضادات الحموضه', 'antacid', 'maalox', 'gaviscon', 'rennie'],
    keywordsB: ['روزوفاستاتين', 'كريستور', 'rosuvastatin', 'crestor', 'وارفارين', 'ماريفان', 'warfarin', 'marevan', 'ديجوكسين', 'digoxin', 'اوميبرازول', 'omeprazole', 'اسبرين', 'جوسبرين', 'aspirin', 'jusprin'],
    refIdsA: ['antacids'],
    refIdsB: ['rosuvastatin', 'warfarin', 'omeprazole', 'aspirin81'],
    minGapLabel: 'ساعتين على الأقل',
    adviceSimple: 'افصل مضادات الحموضة (مثل مالوكس أو جافيسكون) عن أدوية القلب والمعدة والستاتينات (خصوصاً روزوفاستاتين) والمضادات بساعتين على الأقل لتفادي ضعف الامتصاص.',
    suggestedSchedule: 'مثال سهل: أدوية الصباح والمساء في موعدها، ومضاد الحموضة بعد ساعتين أو قبل النوم.',
    ref: 'BNF / Lexicomp'
  }
];
