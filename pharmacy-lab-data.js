// ========================================================
// PharmaVision v2.2 — بيانات الأخطاء الدوائية الشائعة وقوانين مختبر الصيدلة
// مراجع صيدلانية معتمدة: Ansel's، Remington، StatPearls (NCBI)، Mosteller (NEJM 1987)
// ========================================================

const LAB_CLINICAL_DISCLAIMER =
  'ملاحظة أكاديمية: قواعد كلارك ويونج وفريد تُستخدم للتعليم والتقدير التاريخي فقط؛ في الممارسة السريرية الحديثة يُعتمد الحساب المباشر حسب الوزن (mg/kg) أو مساحة سطح الجسم (mg/m²) من المراجع المعتمدة مثل BNFc وLexicomp.';

const PHARMACY_FORMULAS = [
  {
    id: 'clark',
    order: 1,
    color: 'teal',
    titleAr: "قاعدة كلارك",
    titleEn: "Clark's Rule",
    formulaAr: 'الجرعة = (الوزن بالباوند ÷ 150) × جرعة البالغ',
    formulaHtml: "(Weight<sub>lb</sub> ÷ 150) × Adult Dose",
    formulaNoteEn: '1 kg = 2.20462 lb  •  Metric approx: (Weight<sub>kg</sub> ÷ 70) × Adult Dose',
    ageGroupAr: 'الأطفال (اعتماداً على الوزن)',
    clinicalNoteAr: 'تفترض متوسط وزن البالغ 150 رطلاً (~68–70 كجم)؛ تُستخدم كمعادلة تقديرية تعليمية.',
    reference: "Ansel's Pharmaceutical Calculations / StatPearls (NBK541104)"
  },
  {
    id: 'young',
    order: 2,
    color: 'emerald',
    titleAr: "قاعدة يونج",
    titleEn: "Young's Rule",
    formulaAr: 'الجرعة = [العمر بالسنوات ÷ (العمر + 12)] × جرعة البالغ',
    formulaHtml: '[Age<sub>yrs</sub> ÷ (Age<sub>yrs</sub> + 12)] × Adult Dose',
    formulaNoteEn: 'Historically applied for children aged ~1–12 years',
    ageGroupAr: 'الأطفال 1–12 سنة (اعتماداً على العمر)',
    clinicalNoteAr: 'لا تضع وزن الطفل في الحسبان، لذا يُفضّل الحساب بالوزن (mg/kg) في الممارسة السريرية.',
    reference: "Ansel's Pharmaceutical Calculations / Remington"
  },
  {
    id: 'fried',
    order: 3,
    color: 'purple',
    titleAr: "قاعدة فريد",
    titleEn: "Fried's Rule",
    formulaAr: 'الجرعة = (العمر بالأشهر ÷ 150) × جرعة البالغ',
    formulaHtml: '(Age<sub>months</sub> ÷ 150) × Adult Dose',
    formulaNoteEn: 'Historically applied for infants (< 1–2 years)',
    ageGroupAr: 'الرضّع أقل من 1–2 سنة (بالأشهر)',
    clinicalNoteAr: 'قاعدة تاريخية للرضّع؛ يجب الرجوع لمراجع الأطفال المعتمدة قبل وصف أي دواء للرضيع.',
    reference: 'Remington / StatPearls (NBK541104)'
  },
  {
    id: 'cowling',
    order: 4,
    color: 'rose',
    titleAr: 'قاعدة كاولينج',
    titleEn: "Cowling's Rule",
    formulaAr: 'الجرعة = [(العمر + 1) ÷ 24] × جرعة البالغ',
    formulaHtml: '[(Age<sub>yrs</sub> + 1) ÷ 24] × Adult Dose',
    formulaNoteEn: 'Uses age at next birthday (Age + 1) ÷ 24',
    ageGroupAr: 'الأطفال (العمر في عيد الميلاد القادم)',
    clinicalNoteAr: 'تقدير تاريخي أكاديمي يستخدم عمر الطفل في عيد ميلاده القادم؛ لا يُغني عن الحساب بالوزن (mg/kg).',
    reference: "Ansel's Pharmaceutical Calculations / Remington"
  },
  {
    id: 'bsa',
    order: 5,
    color: 'sky',
    titleAr: 'مساحة سطح الجسم (BSA)',
    titleEn: 'Mosteller BSA Formula',
    formulaAr: 'BSA = √((الطول بالسم × الوزن بالكجم) ÷ 3600)',
    formulaHtml: '√[(H<sub>cm</sub> × W<sub>kg</sub>) ÷ 3600]  |  Dose = (BSA ÷ 1.73) × Adult Dose',
    formulaNoteEn: 'Standard adult reference BSA = 1.73 m²',
    ageGroupAr: 'الأطفال والبالغون (دقيق للأدوية الحساسة)',
    clinicalNoteAr: 'الأدق نسبياً من قواعد العمر والوزن وحدها لارتباطها بكتلة الأيض، وتُعتمد في أدوية الأورام وبعض العلاجات التخصصية.',
    reference: 'Mosteller RD, N Engl J Med 1987; 317:1098'
  },
  {
    id: 'iv',
    order: 6,
    color: 'amber',
    titleAr: 'معايرة القطرات الوريدية',
    titleEn: 'IV Drip Rate',
    formulaAr: 'القطرات/دقيقة = (الحجم × معامل التقطير) ÷ الدقائق',
    formulaHtml: '(Vol<sub>mL</sub> × Drop Factor) ÷ Time<sub>min</sub>  |  mL/hr = Vol<sub>mL</sub> ÷ Time<sub>hr</sub>',
    formulaNoteEn: 'Macro: 10, 15, 20 gtt/mL  •  Micro (Pediatric): 60 gtt/mL',
    ageGroupAr: 'المحاليل الوريدية (البالغون والأطفال)',
    clinicalNoteAr: 'تحقق دائماً من معامل التقطير (gtt/mL) المطبوع على عبوة جهاز المحاليل قبل ضبط المعدل.',
    reference: "Ansel's Pharmaceutical Calculations"
  }
];

const ERRORS_DATA = [
  { icon: '🥄', title: 'استخدام ملعقة الطعام لقياس الشراب', text: 'ملاعق المطبخ تختلف أحجامها بنسبة تصل إلى 50%! استخدم دائماً المحقن الفموي المدرّج أو الكوب المعياري المرفق بالدواء.' },
  { icon: '💊', title: 'مضاعفة الجرعة عند نسيانها', text: 'إذا نسيت جرعة واقترب موعد التالية، تخطّ الفائتة وخذ الجرعة المعتادة فقط؛ المضاعفة قد تدخلك في نطاق السمية.' },
  { icon: '🥛', title: 'تناول بعض المضادات مع الحليب أو الحديد', text: 'المضادات مثل سيبروفلوكساسين والتتراسيكلين يضعف امتصاصها بشدة مع الحليب أو الكالسيوم؛ اترك فاصل ساعتين على الأقل.' },
  { icon: '✂️', title: 'سحق أو كسر الحبوب ممتدة المفعول (SR / XR)', text: 'كسر هذه الأقراص يطلق كامل الجرعة اليومية دفعة واحدة في الدم مما يسبب خطراً حقيقياً.' },
  { icon: '🤒', title: 'الجمع بين دوائين يحتويان على باراسيتامول', text: 'كثير من أدوية الزكام والإنفلونزا تحتوي باراسيتامول؛ أخذ خافض حرارة إضافي معها قد يسبب جرعة زائدة على الكبد.' },
  { icon: '🛑', title: 'إيقاف المضاد الحيوي فور تحسن الأعراض', text: 'التوقف المبكر يسمح للبكتيريا المتبقية بتطوير مقاومة تجعل المضاد غير فعال مستقبلاً.' }
];
