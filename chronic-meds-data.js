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
  { id: 'gi',       label: '🫃 حماية المعدة' }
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
  }
];
