// =========================================================================
// PharmaVision 3.0 — Offline UI Internationalization Engine (Phase 2a)
// Supports: Arabic ('ar', RTL default) | English ('en', LTR)
// Extensible: add 'fr' (French) later as one sibling entry inside UI_I18N.
// Independent from RX_CARD_I18N (Pictorial Rx patient card 6-language map).
// =========================================================================

const PV_UI_LANG_KEY = 'pv_ui_lang';

const UI_I18N = {
  ar: {
    meta: {
      code: 'ar',
      dir: 'rtl',
      title: 'PharmaVision 3.0 | المساعد الدوائي البصري',
      toggleLabel: 'EN',
      toggleAria: 'التبديل إلى اللغة الإنجليزية',
      toggleTitle: 'Switch to English'
    },
    header: {
      bylinePrefix: 'ابتكار وتطوير:',
      author: 'أحمد المخلافي',
      studentTitle: 'تفعيل/إيقاف وضع الطالب',
      studentAria: 'وضع الطالب',
      settingsTitle: 'الإعدادات',
      settingsAria: 'الإعدادات',
      themeAria: 'تبديل المظهر',
      themeToLight: 'التبديل إلى الوضع النهاري',
      themeToDark: 'التبديل إلى الوضع الليلي',
      proStripAria: 'حالة اشتراك PharmaVision Pro',
      actionDetails: 'تفاصيل الباقة ◂',
      actionActivate: 'تفعيل الآن ◂',
      navAria: 'أقسام التطبيق'
    },
    nav: {
      doseLong: 'حاسبة الجرعات',
      doseShort: 'جرعات',
      organizerLong: 'أدوية العائلة',
      organizerShort: 'العائلة',
      radarLong: 'رادار التداخلات',
      radarShort: 'تداخلات',
      brandsLong: 'موسوعة البدائل',
      brandsShort: 'البدائل',
      admeLong: 'رحلة الدواء',
      admeShort: 'رحلة',
      labLong: 'مختبر الصيدلة',
      labShort: 'مختبر',
      proLong: 'أدوات سريرية',
      proShort: 'سريرية',
      errorsLong: 'أخطاء شائعة',
      errorsShort: 'أخطاء'
    },
    lic: {
      proActiveBadge: 'Pro مفعّل ✓',
      activateProBadge: 'فعّل Pro',
      freePlanBadge: 'النسخة المجانية',
      trialBadge: 'تجربة Pro: متبقي {days}',
      trialPlanLabel: 'فترة تجريبية مجانية ({days} أيام)',
      trialExpiredLabel: 'انتهت الفترة التجريبية المجانية',
      planLabels: {
        lifetime: 'اشتراك دائم (مؤسس)',
        annual: 'اشتراك سنوي (Pro)',
        yearly: 'اشتراك سنوي (Pro)',
        monthly: 'اشتراك شهري (Pro)',
        semi_annual: 'اشتراك نصف سنوي (Pro)',
        quarterly: 'اشتراك ربع سنوي (Pro)',
        trial: 'فترة تجريبية مجانية'
      },
      modalSubtitle: 'نظام تفعيل مشفّر يعمل 100% بدون إنترنت',
      modalCloseAria: 'إغلاق نافذة PharmaVision Pro',
      statusActiveTitle: '✅ PharmaVision Pro مفعّل',
      statusLifetime: 'الباقة مفعّلة مدى الحياة بدون تاريخ انتهاء 🎉',
      statusExpires: 'متبقي {days} • ينتهي في <bdi dir="ltr">{date}</bdi>',
      statusTrialPill: 'فترة تجريبية',
      statusTrialBody: 'جميع ميزات <bdi dir="ltr">Pro</bdi> مفتوحة حالياً للتجربة حتى <bdi dir="ltr">{date}</bdi>.',
      statusExpiredProTitle: 'انتهت صلاحية اشتراك Pro',
      statusExpiredTrialTitle: 'انتهت الفترة التجريبية المجانية (7 أيام)',
      statusExpiredProBody: 'انتهت باقتك السابقة ({label}) في <bdi dir="ltr">{date}</bdi>. أدخل كود تجديد لفتح الميزات فوراً.',
      statusExpiredTrialBody: 'الميزات الأساسية مفتوحة مجاناً للأبد. أدخل كود التفعيل أو اطلبه عبر واتساب لإعادة فتح ميزات Pro.',
      freeTitle: 'النسخة المجانية (للأبد)',
      freeItems: [
        '✓ حاسبة الجرعات الوزنية (<bdi dir="ltr">71</bdi> دواءً)',
        '✓ موسوعة البدائل المحلية (<bdi id="proListBrandsCount" dir="ltr">{brands}</bdi> صنفاً) ورابط الحاسبة',
        '✓ فحص التداخل الدوائي بين دواءين (<bdi dir="ltr">2</bdi> أدوية فقط)',
        '✓ منظّم أدوية العائلة ومختبر الصيدلة'
      ],
      proTitle: 'النسخة الاحترافية (Pro للصيدليات)',
      proItems: [
        '★ الروشتة المصوّرة والناطقة بالصوت (تصوير علب الأدوية + فحص تداخلات تلقائي + تسجيل إرشاد صوتي وفيديو جاهز لواتساب وحفظ سجلات المزمنين).',
        '★ هوية الصيدلية وبطاقة الإرشاد الدوائي باسم وشعار الصيدلية (<bdi dir="ltr">PNG / WhatsApp / PDF</bdi>).',
        '★ رادار التداخلات المتعدد (فحص <bdi dir="ltr">3</bdi> إلى <bdi dir="ltr">6</bdi> أدوية دفعة واحدة).',
        '★ حزمة الحاسبات السريرية (التسريب الوريدي، وظائف الكلى، والتركيزات والتخفيفات).',
        '★ يعمل 100% بدون إنترنت وتحديثات مستمرة للأصناف المحلية.'
      ],
      codeLabel: 'لديك كود تفعيل؟',
      codeHint: 'أدخل الكود مع أو بدون شرطات — يتم التحقق محلياً ببصمة مشفّرة <bdi dir="ltr">SHA-256</bdi> دون إنترنت.',
      codePlaceholder: 'PV3-XXXX-XXXX',
      activateBtn: 'تفعيل النسخة الاحترافية الآن',
      waBtn: 'اطلب كود التفعيل عبر واتساب',
      privacyNote: 'بيانات التفعيل وهوية الصيدلية محفوظة محلياً داخل جهازك فقط — لا يُرسل أي شيء لأي خادم.',
      invalidCodeMsg: 'كود التفعيل غير صحيح. تأكد من كتابة الحروف والأرقام بشكل صحيح أو اطلب كوداً عبر واتساب.',
      activatedMsg: '🎉 مبروك! تم تفعيل PharmaVision Pro بنجاح — {label}. جميع الأدوات الاحترافية مفتوحة الآن.',
      activatedToast: 'تم تفعيل {label} بنجاح 🎉',
      requireToast: 'انتهت الفترة التجريبية — فعّل PharmaVision Pro لفتح {feature} 🔒',
      defaultFeature: 'ميزات Pro',
      waOpenedToast: 'فُتحت رسالة طلب التفعيل في واتساب 💬',
      settingsActivateTitle: '🔒 فعّل PharmaVision Pro',
      settingsTrialSub: 'مفتوح حتى {date}',
      settingsExpiredSub: 'انتهت الفترة التجريبية — الميزات الأساسية مجانية للأبد',
      settingsManageBtn: 'إدارة وتفعيل Pro',
      settingsDaysLeft: '{label} — متبقي {days}'
    },
    settings: {
      title: 'إعدادات PharmaVision',
      closeAria: 'إغلاق الإعدادات',
      langTitle: '🌐 لغة واجهة التطبيق',
      langAr: 'العربية',
      langEn: 'English',
      langNote: 'تتغيّر لغة الواجهة فوراً وتبقى «لغة بطاقة المريض» في الروشتة المصوّرة مستقلة تماماً.',
      themeTitle: '🎨 المظهر (محفوظ تلقائياً)',
      themeDark: '🌙 ليلي',
      themeLight: '☀️ نهاري',
      fontTitle: '🔠 حجم الخط',
      fontNormal: 'عادي',
      fontMedium: 'متوسط',
      fontLarge: 'كبير',
      studentTitle: '🎓 وضع الطالب والمصطلحات العلمية',
      studentSub: 'يُظهر القوانين الصيدلانية والأسماء الأكاديمية بالإنجليزية',
      roundingTitle: '💉 تقريب سحب الجرعة بالسرنجة',
      roundExact: 'دقيق (0.1 مل)',
      roundPractical: 'عملي (0.5 مل)',
      roundNote: '🛡️ شرط أمان صيدلاني: لا يُقرّب أي مقدار أقل من <b>2 مل</b>، ويظهر الرقم الدقيق دائماً بجانب المقرّب.',
      installBtn: '📲 تثبيت التطبيق',
      aboutBtn: '👨‍⚕️ عن المطور',
      shareBtn: '📤 مشاركة التطبيق مع الأصدقاء والعائلة',
      resetBtn: '↺ إعادة ضبط الإعدادات',
      clearBtn: '🗑️ مسح البيانات',
      offlineReady: 'جاهز للعمل بدون إنترنت',
      browserMode: 'وضع المتصفح القياسي'
    },
    brand: {
      title: '🏥 هوية الصيدلية',
      desc: 'تظهر هذه البيانات على بطاقات الإرشاد الدوائي التي تصدّرها أو تطبعها للمرضى (محفوظة محلياً 100%).',
      lockMsg: '🔒 انتهت الفترة التجريبية — فعّل <bdi dir="ltr">PharmaVision Pro</bdi> لتعديل هوية الصيدلية وتصدير بطاقات الإرشاد الدوائي.',
      lockBtn: '⚡ تفعيل Pro الآن',
      nameLabel: 'اسم الصيدلية',
      namePh: 'صيدلية الشفاء الحديثة',
      pharmacistLabel: 'اسم الصيدلي المشرف (اختياري)',
      pharmacistPh: 'د. أحمد المخلافي',
      addressLabel: 'العنوان / الفرع',
      addressPh: 'تعز - شارع جمال',
      phoneLabel: 'رقم الهاتف / الواتساب',
      phonePh: '77XXXXXXX',
      logoLabel: 'شعار الصيدلية (Logo — اختياري)',
      uploadLogo: '📤 رفع شعار الصيدلية',
      removeLogo: '🗑️ حذف الشعار',
      logoHint: 'يُصغّر ويُضغط تلقائياً (<bdi dir="ltr">≤ 240px</bdi>) لحفظ خفيف في الجهاز.',
      previewLabel: 'معاينة مصغّرة لترويسة البطاقة:',
      saveBtn: '💾 حفظ الهوية',
      resetBtn: '↺ استعادة الافتراضي',
      miniDefaultName: 'صيدلية الشفاء الحديثة',
      miniDefaultSub: 'الصيدلي المشرف • بطاقة إرشاد دوائي',
      miniSupervising: 'إشراف: {name}',
      miniCardSub: 'بطاقة إرشاد دوائي للمريض',
      miniFootHint: 'أضف العنوان ورقم الواتساب ليظهرا هنا',
      miniLogoAlt: 'شعار الصيدلية'
    },
    backup: {
      title: '💾 النسخ الاحتياطي والاستعادة (أوفلاين)',
      safeBadge: 'آمن 100%',
      noneYet: 'لم يتم أخذ نسخة احتياطية بعد',
      lastPrefix: 'آخر نسخة احتياطية:',
      desc: 'يُحفظ ملف بيانات صيدليتك ومرضاك وأدويتك المخصصة على جهازك فقط. اشتراك <bdi dir="ltr">Pro</bdi> وكود التفعيل مرتبطان بالجهاز ولا يُنسخان لحماية التراخيص.',
      downloadBtn: 'حفظ نسخة احتياطية (<bdi dir="ltr">.json</bdi>)',
      shareBtn: 'مشاركة النسخة (واتساب / <bdi dir="ltr">Drive</bdi>)',
      restoreBtn: 'استعادة من ملف نسخة (<bdi dir="ltr">.json</bdi>)'
    },
    dose: {
      profilesTitle: 'ملفات العائلة المحفوظة',
      saveCurrentBtn: '+ حفظ البيانات الحالية',
      card1Title: '1. بيانات المريض والدواء',
      patientLabel: 'اسم المريض (اختياري لبطاقة الجرعة)',
      saveProfileBtn: '+ حفظ كملف',
      patientPh: 'مثال: الطفل عمر',
      selectMedLabel: 'اختر الدواء أو ابحث عنه',
      addMedBtn: '+ إضافة دواء',
      searchAria: 'البحث عن دواء',
      searchPh: 'ابحث بالاسم العلمي أو التجاري...',
      deleteCustomBtn: '🗑️ حذف هذا الدواء المخصّص',
      noResultsOpt: 'لا توجد نتائج — اضغط (+ إضافة دواء)',
      noResultsAlert: '🔍 <strong>لا توجد نتائج مطابقة للبحث.</strong> امسح كلمة البحث أو اضغط «+ إضافة دواء» لحفظ مستحضر مخصّص.',
      customTitle: '➕ إضافة دواء مخصّص (يُحفظ في جهازك)',
      closeBtn: '✕ إغلاق',
      cmTypeOral: 'شراب / معلق / نقط (يُحسب بالوزن)',
      cmTypeTopical: 'جل / كريم / مرهم / قطرة موضعية',
      cmNamePh: 'اسم الدواء والتركيز (مثال: سيفاكلور 250 ملجم/5 مل)',
      cmConcMgPh: 'التركيز (ملجم) مثل 250',
      cmConcMlPh: 'لكل (مل) مثل 5 أو 1',
      cmMgPerKgPh: 'الجرعة (ملجم/كجم للمرة)',
      cmMaxMgPh: 'أقصى جرعة للمرة (ملجم)',
      cmEvery6: 'كل 6 ساعات',
      cmEvery8: 'كل 8 ساعات',
      cmEvery12: 'كل 12 ساعة',
      cmOnceDaily: 'مرة يومياً',
      cmDropsLabel: 'نقط بالقطّارة',
      cmActivePh: 'المادة الفعالة (اختياري)',
      cmIndicationPh: 'دواعي الاستعمال',
      cmUsagePh: 'طريقة الاستخدام والمدة (مثال: طبقة رقيقة مرتين يومياً)',
      cmNotePh: 'ملاحظة أو تحذير (اختياري)',
      cmSaveBtn: '💾 حفظ وتشغيل الدواء الآن',
      weightLabel: 'الوزن (كجم):',
      weightRangeAria: 'شريط ضبط الوزن',
      ageBasedBadge: 'ℹ️ تُحسب الجرعة حسب العمر',
      ageLabel: 'العمر (أشهر / سنوات)',
      ageUnitAria: 'وحدة العمر',
      years: 'سنة',
      months: 'شهر',
      startTimeLabel: 'وقت أول جرعة',
      card2Title: '2. المؤشر البصري للجرعة',
      toolSyringeDefault: 'محقن فموي',
      toolSyringeMax: 'محقن فموي ({max} مل)',
      toolSyringeOver: 'أكبر من المحقن (20 مل)',
      toolDropper: 'قطّارة طبية',
      resSingleLbl: 'الجرعة الواحدة',
      resActiveLbl: 'المادة الفعالة',
      resFreqLbl: 'التكرار',
      unitMl: 'مل',
      unitMg: 'ملجم',
      unitKg: 'كجم',
      freqOnce: 'مرة يومياً',
      freqEvery: 'كل {h} ساعات',
      syrAria: 'رسم توضيحي للمحقن الفموي',
      syrNoteExact: 'اسحب حتى علامة {ml} مل (تعادل تقريباً {tsp} ملعقة قياسية سعة 5 مل).',
      syrNotePractical: 'اسحب عملياً حتى علامة {disp} مل (الدقيق: {ml} مل ≈ {tsp} ملعقة قياسية 5 مل).',
      syrNoteOver: '⚠️ الجرعة ({ml} مل) أكبر من محقن واحد — قسّمها إلى {draws} سحبات متساوية (≈ {each} مل لكل سحبة) أو استخدم كوب القياس المدرّج.',
      dropperNote: 'الكمية: {ml} مل (≈ {drops} نقطة افتراضياً بمعدل 20 نقطة/مل — اعتمد على تدريج المل بالقطّارة المرفقة لاختلاف حجم القطرة بين الشركات).',
      roundSafeNote: 'أمان (< 2 مل): بدون تقريب ({ml} مل)',
      roundPracticalNote: 'عملياً: ≈ {disp} مل (الدقيق: {ml} مل)',
      roundExactNote: 'سحب عملي دقيق: {disp} مل',
      errWeight: '⚠️ <strong>يرجى إدخال وزن صحيح بين 3 و 200 كجم</strong> لحساب الجرعة بدقة (للرضع أقل من 3 كجم يجب استشارة الطبيب مباشرة).',
      errAge: '⚠️ <strong>يرجى إدخال عمر صحيح</strong> (يمكن إدخال 0 لحديثي الولادة بوحدة الأشهر) للتحقق من أمان الدواء العمري.',
      alertAgeWarn: 'تحذير عمري مهم: هذا الدواء لا يُنصح به عادة لعمر أقل من {minAge} إلا بإشراف طبيب مباشر.',
      alertWeightMin: 'تحذير وزن مهم: لا يُنصح بهذا الدواء لمن يقل وزنهم عن {min} كجم إلا بإشراف طبيب مختص.',
      alertWeightMax: 'تنبيه وزن: هذا التركيز مخصص عادةً لمن يقل وزنهم عن {max} كجم؛ استشر الطبيب لاختيار البديل المناسب.',
      alertCappedPeds: 'تم ضبط السقف الآمن للأطفال: وصلت الجرعة للحد الأقصى الموصى به ({cap} ملجم للجرعة الواحدة).',
      alertCapped: 'تم ضبط السقف الآمن: وصلت الجرعة للحد الأقصى للجرعة الواحدة ({cap} ملجم).',
      alertUsagePrefix: 'إرشاد الاستخدام:',
      topicalDefaultTitle: '🧴 دليل الاستخدام الموضعي',
      topicalDefaultBadge: 'لا يُحسب بالوزن',
      topicalActive: 'المادة الفعالة:',
      topicalIndication: 'دواعي الاستعمال:',
      topicalUsage: 'طريقة الاستخدام:',
      topicalDuration: 'المدة المعتادة:',
      topicalNotePrefix: 'تنبيه صيدلاني مهم:',
      exportPngBtn: 'تحميل بطاقة الجرعة كصورة (بتوقيعك)',
      rxCardLaunchBtn: 'إصدار بطاقة إرشاد للمريض (<bdi dir="ltr">Pro</bdi>)',
      pmapLaunchBtn: 'إضافة للروشتة المصوّرة (<bdi dir="ltr">Pro</bdi>)',
      timelineTitle: '🕒 جدول المواعيد المقترح خلال 24 ساعة',
      doseSlotLabel: 'الجرعة {n}',
      maxDailyWithCap: '🛡️ الحد الأقصى اليومي لهذا المريض (حسب الوزن/العمر): {doseCount} ({cap} ملجم{capType}) / 24 ساعة • مجموع جرعات هذا المريض: {calc} ملجم / 24 ساعة',
      maxDailyNoCap: '🛡️ الحد الأقصى اليومي لهذا المريض (حسب الوزن/العمر): {doseCount} ({calc} ملجم) / 24 ساعة',
      capPeds: ' — سقف الأطفال',
      capProduct: ' — سقف المستحضر',
      doseCountOne: 'جرعة واحدة',
      doseCountTwo: 'جرعتان',
      doseCountMany: '{n} جرعات',
      ageYears: '{n} سنوات',
      ageMonths: '{n} أشهر',
      deleteProfileAria: 'حذف ملف {name}',
      patientFallback: 'المريض',
      weightAgeBased: 'حسب العمر',
      dropsSuffix: '(≈ {drops} نقطة)',
      freqOnce24: 'مرة واحدة كل 24 ساعة',
      settingsCloseAria: 'إغلاق الإعدادات'
    },
    cat: {
      all: 'الكل',
      fever: '🌡️ حرارة وألم',
      antibiotic: '🦠 مضادات حيوية',
      allergy: '🤧 حساسية وتنفس',
      gi: '🤢 هضمي وديدان',
      vitamins: '💊 فيتامينات ومعادن',
      topical: '🧴 جل وكريمات وقطرات',
      custom: '⭐ أدويتي'
    },
    clinical: {
      title: 'الأمان في الحمل والرضاعة',
      adultRef: 'مرجع للبالغات',
      avoidBanner: 'تحذير حمل بارز: ممنوع / يُتجنب في الحمل',
      criticalPeriod: '🗓️ الفترة الحرجة: {trim}',
      pregnancy: '🤰 الحمل',
      lactation: '🤱 الرضاعة الطبيعية',
      badgeSafe: '🟢 آمن عموماً',
      badgeCaution: '🟡 يُستخدم بحذر',
      badgeAvoid: '🔴 يُتجنب / ممنوع'
    },
    abx: {
      title: 'حسبة عبوات المضاد الحيوي وصلاحية الشراب',
      badge: 'للمضادات السائلة فقط',
      courseLabel: 'مدة الكورس العلاجي',
      courseAria: 'مدة الكورس',
      bottleLabel: 'حجم العبوة المتوفرة',
      bottleAria: 'حجم العبوة',
      dayOpt: '{d} أيام',
      mlOpt: '{sz} مل',
      resultLine: 'الكمية الإجمالية المطلوبة للكورس: <span class="text-teal-400">{total} مل</span> — تحتاج <span class="text-teal-400">{bottles} ({size} مل)</span> حتى لا ينقطع العلاج.',
      calcLine: 'الحسبة: {single} مل × {perDay}/يوم × {days} أيام = {total} مل{leftover}',
      dosePerDayOne: 'جرعة واحدة',
      dosePerDayTwo: 'جرعتين',
      dosePerDayMany: '{n} جرعات',
      leftoverPart: ' • الفائض التقريبي: {ml} مل',
      stabilityAlertTitle: 'تنبيه صلاحية بعد الحلّ:',
      stabilityAlertIntro: 'مدة الكورس المختارة (<strong>{days} أيام</strong>) أطول من مدة صلاحية الشراب بعد التحضير (<strong>{stab} أيام</strong>).',
      stabilityMoreBottles: 'حتى لو تكفي <strong>{volBottles} ({size} مل)</strong> حسابياً للحجم، يجب إتلاف المتبقي بعد اليوم {stab} وفتح عبوة جديدة — أي ستحتاج فعلياً إلى <strong>{effBottles} على الأقل</strong>.',
      stabilityOpenOne: 'لا تُحضّر العبوات كلها دفعة واحدة؛ افتح العبوة التالية عند انتهاء صلاحية الأولى (اليوم {stab}) أو نفادها أيهما أقرب.',
      azithNote: 'ℹ️ ملاحظة: بعض أنظمة أزيثرومايسين لـ 5 أيام تستخدم نصف الجرعة من اليوم الثاني إلى الخامس حسب وصفة الطبيب؛ الحسبة أعلاه مبنية على الجرعة الكاملة يومياً كحد أعلى احتياطي.',
      stabilityTitle: '🧪 صلاحية الشراب بعد التحضير:'
    },
    studentSteps: {
      title: 'خطوات الحساب الرياضي للجرعة',
      step1: '1) القانون المستخدم',
      step2: '2) التعويض بالأرقام الفعلية',
      step3: '3) الناتج النهائي',
      practicalBit: ' | تقريب عملي: ≈ {disp} mL',
      safetyCap: ' (سقف الأمان: <span class="pv-math-ltr">{cap} mg/day</span>)',
      dailyTotal: 'الإجمالي اليومي:'
    }
  },

  en: {
    meta: {
      code: 'en',
      dir: 'ltr',
      title: 'PharmaVision 3.0 | Visual Pharmacy Assistant',
      toggleLabel: 'عربي',
      toggleAria: 'Switch to Arabic',
      toggleTitle: 'التبديل إلى العربية'
    },
    header: {
      bylinePrefix: 'Created & Developed by:',
      author: 'Ahmed Almeakhlafi',
      studentTitle: 'Toggle Student Mode',
      studentAria: 'Student Mode',
      settingsTitle: 'Settings',
      settingsAria: 'Settings',
      themeAria: 'Toggle theme',
      themeToLight: 'Switch to Light Mode',
      themeToDark: 'Switch to Dark Mode',
      proStripAria: 'PharmaVision Pro Plan Status',
      actionDetails: 'Plan Details ▸',
      actionActivate: 'Activate Now ▸',
      navAria: 'App Sections'
    },
    nav: {
      doseLong: 'Dosages',
      doseShort: 'Dosages',
      organizerLong: 'Family',
      organizerShort: 'Family',
      radarLong: 'Interactions',
      radarShort: 'Interactions',
      brandsLong: 'Alternatives',
      brandsShort: 'Alternatives',
      admeLong: 'Journey',
      admeShort: 'Journey',
      labLong: 'Lab',
      labShort: 'Lab',
      proLong: 'Clinical',
      proShort: 'Clinical',
      errorsLong: 'Errors',
      errorsShort: 'Errors'
    },
    lic: {
      proActiveBadge: 'Pro Active ✓',
      activateProBadge: 'Free Plan',
      freePlanBadge: 'Free Plan',
      trialBadge: 'Pro Trial: {days} left',
      trialPlanLabel: 'Free Trial ({days} days)',
      trialExpiredLabel: 'Free trial ended',
      planLabels: {
        lifetime: 'Lifetime (Founder)',
        annual: 'Annual Plan (Pro)',
        yearly: 'Annual Plan (Pro)',
        monthly: 'Monthly Plan (Pro)',
        semi_annual: '6-Month Plan (Pro)',
        quarterly: 'Quarterly Plan (Pro)',
        trial: 'Free Trial'
      },
      modalSubtitle: 'Encrypted activation system — works 100% offline',
      modalCloseAria: 'Close PharmaVision Pro window',
      statusActiveTitle: '✅ PharmaVision Pro Active',
      statusLifetime: 'Lifetime access enabled with no expiration date 🎉',
      statusExpires: '{days} remaining • Expires <bdi dir="ltr">{date}</bdi>',
      statusTrialPill: 'Free Trial',
      statusTrialBody: 'All <bdi dir="ltr">Pro</bdi> features are unlocked for trial until <bdi dir="ltr">{date}</bdi>.',
      statusExpiredProTitle: 'Pro Subscription Expired',
      statusExpiredTrialTitle: 'Free Trial Ended (7 days)',
      statusExpiredProBody: 'Your previous plan ({label}) expired on <bdi dir="ltr">{date}</bdi>. Enter a renewal code to unlock immediately.',
      statusExpiredTrialBody: 'Core features remain free forever. Enter an activation code or request one via WhatsApp to unlock Pro.',
      freeTitle: 'Free Forever',
      freeItems: [
        '✓ Weight-based Dosage Calculator (71 meds)',
        '✓ Local Alternatives Encyclopedia (<bdi id="proListBrandsCount" dir="ltr">{brands}</bdi> items) & calculator link',
        '✓ 2-Drug Interaction Check (pair only)',
        '✓ Family Medication Organizer & Pharmacy Lab'
      ],
      proTitle: 'Pro for Pharmacies',
      proItems: [
        '★ Pictorial & Talking Voice Rx (real box photos + automatic interaction shield + WhatsApp video/audio guide + chronic patient records).',
        '★ Pharmacy Branding & Patient Counseling Cards (PNG / WhatsApp / PDF).',
        '★ Multi-Drug Interaction Radar (check 3 to 6 medications at once).',
        '★ Clinical Calculators Suite (IV Drip Rate, Cockcroft-Gault CrCl, Concentrations & Dilutions).',
        '★ 100% offline operation with continuous local drug updates.'
      ],
      codeLabel: 'Have an activation code?',
      codeHint: 'Enter with or without dashes — verified locally with SHA-256 hash offline.',
      codePlaceholder: 'PV3-XXXX-XXXX',
      activateBtn: 'Activate Pro Now',
      waBtn: 'Request Activation Code via WhatsApp',
      privacyNote: 'Activation data and pharmacy branding stay strictly on your device — nothing is sent to any server.',
      invalidCodeMsg: 'Invalid activation code. Check the characters and try again, or request a code via WhatsApp.',
      activatedMsg: '🎉 Congratulations! PharmaVision Pro activated — {label}. All professional tools are now unlocked.',
      activatedToast: '{label} activated successfully 🎉',
      requireToast: 'Trial ended — activate PharmaVision Pro to unlock {feature} 🔒',
      defaultFeature: 'Pro features',
      waOpenedToast: 'WhatsApp activation request opened 💬',
      settingsActivateTitle: '🔒 Free Plan — Activate Pro',
      settingsTrialSub: 'Unlocked until {date}',
      settingsExpiredSub: 'Trial ended — core features remain free forever',
      settingsManageBtn: 'Plan Details',
      settingsDaysLeft: '{label} — {days} remaining'
    },
    settings: {
      title: 'PharmaVision Settings',
      closeAria: 'Close Settings',
      langTitle: '🌐 App Interface Language',
      langAr: 'العربية',
      langEn: 'English',
      langNote: 'Changes the app interface immediately. Patient Card language inside Pictorial Rx stays completely independent.',
      themeTitle: '🎨 Appearance (auto-saved)',
      themeDark: '🌙 Dark',
      themeLight: '☀️ Light',
      fontTitle: '🔠 Font Size',
      fontNormal: 'Normal',
      fontMedium: 'Medium',
      fontLarge: 'Large',
      studentTitle: '🎓 Student Mode & Academic Terms',
      studentSub: 'Shows pharmacology formulas, derivations, and academic English labels',
      roundingTitle: '💉 Oral Syringe Dose Rounding',
      roundExact: 'Exact (0.1 mL)',
      roundPractical: 'Practical (0.5 mL)',
      roundNote: '🛡️ Safety rule: doses under <b>2 mL</b> are never rounded, and the exact volume is always shown beside the rounded value.',
      installBtn: '📲 Install App',
      aboutBtn: '👨‍⚕️ About Developer',
      shareBtn: '📤 Share App with Colleagues & Family',
      resetBtn: '↺ Reset Settings',
      clearBtn: '🗑️ Clear Saved Data',
      offlineReady: 'Ready to work offline',
      browserMode: 'Standard browser mode'
    },
    brand: {
      title: '🏥 Pharmacy Identity',
      desc: 'Displayed on patient counseling cards exported or printed for patients (100% locally stored).',
      lockMsg: '🔒 Free trial ended — activate <bdi dir="ltr">PharmaVision Pro</bdi> to customize pharmacy identity and export counseling cards.',
      lockBtn: '⚡ Activate Pro Now',
      nameLabel: 'Pharmacy Name',
      namePh: 'e.g., Al-Shifa Modern Pharmacy',
      pharmacistLabel: 'Supervising Pharmacist (Optional)',
      pharmacistPh: 'e.g., Dr. Ahmed Almeakhlafi',
      addressLabel: 'Address / Branch',
      addressPh: 'City - Street Name',
      phoneLabel: 'Phone / WhatsApp',
      phonePh: '77XXXXXXX',
      logoLabel: 'Pharmacy Logo (Optional)',
      uploadLogo: '📤 Upload Logo',
      removeLogo: '🗑️ Remove Logo',
      logoHint: 'Auto-resized and compressed (≤ 240px) for lightweight local storage.',
      previewLabel: 'Mini header preview:',
      saveBtn: '💾 Save Identity',
      resetBtn: '↺ Restore Default',
      miniDefaultName: 'Al-Shifa Modern Pharmacy',
      miniDefaultSub: 'Supervising Pharmacist • Counseling Card',
      miniSupervising: 'Supervised by: {name}',
      miniCardSub: 'Patient Counseling Card',
      miniFootHint: 'Add address & WhatsApp number to display here',
      miniLogoAlt: 'Pharmacy logo'
    },
    backup: {
      title: '💾 Offline Backup & Restore',
      safeBadge: '100% Safe',
      noneYet: 'No backup created yet',
      lastPrefix: 'Last backup:',
      desc: 'Your pharmacy profile, patients, and custom drugs are saved only on your device. Pro licenses stay device-bound and are never copied.',
      downloadBtn: 'Save Backup (.json)',
      shareBtn: 'Share Backup (WhatsApp / Drive)',
      restoreBtn: 'Restore from Backup (.json)'
    },
    dose: {
      profilesTitle: 'Saved Family Profiles',
      saveCurrentBtn: '+ Save Current',
      card1Title: '1. Patient & Medication Details',
      patientLabel: 'Patient Name (optional for card)',
      saveProfileBtn: '+ Save Profile',
      patientPh: 'e.g., Omar',
      selectMedLabel: 'Select or search medication',
      addMedBtn: '+ Add Drug',
      searchAria: 'Search medications',
      searchPh: 'Search generic or brand name (Arabic/English)...',
      deleteCustomBtn: '🗑️ Delete this custom drug',
      noResultsOpt: 'No results — tap (+ Add Drug)',
      noResultsAlert: '🔍 <strong>No matching medications found.</strong> Clear the search or tap “+ Add Drug” to save a custom medication.',
      customTitle: '➕ Add Custom Drug (saved locally)',
      closeBtn: '✕ Close',
      cmTypeOral: 'Syrup / Suspension / Drops (weight-based)',
      cmTypeTopical: 'Gel / Cream / Ointment / Topical Drops',
      cmNamePh: 'Drug name & strength (e.g., Cefaclor 250 mg/5 mL)',
      cmConcMgPh: 'Strength (mg) e.g., 250',
      cmConcMlPh: 'Per (mL) e.g., 5 or 1',
      cmMgPerKgPh: 'Dose (mg/kg per dose)',
      cmMaxMgPh: 'Max single dose (mg)',
      cmEvery6: 'Every 6 hours',
      cmEvery8: 'Every 8 hours',
      cmEvery12: 'Every 12 hours',
      cmOnceDaily: 'Once daily',
      cmDropsLabel: 'Administered by dropper',
      cmActivePh: 'Active ingredient (optional)',
      cmIndicationPh: 'Indication',
      cmUsagePh: 'Usage & duration (e.g., thin layer twice daily)',
      cmNotePh: 'Note or warning (optional)',
      cmSaveBtn: '💾 Save & Use Drug Now',
      weightLabel: 'Weight (kg):',
      weightRangeAria: 'Weight slider',
      ageBasedBadge: 'ℹ️ Dose calculated by age',
      ageLabel: 'Age (months / years)',
      ageUnitAria: 'Age unit',
      years: 'Years',
      months: 'Months',
      startTimeLabel: 'First Dose Time',
      card2Title: '2. Visual Dose Indicator',
      toolSyringeDefault: 'Oral Syringe',
      toolSyringeMax: 'Oral Syringe ({max} mL)',
      toolSyringeOver: 'Exceeds Syringe (20 mL)',
      toolDropper: 'Medical Dropper',
      resSingleLbl: 'Single Dose',
      resActiveLbl: 'Active Dose',
      resFreqLbl: 'Frequency',
      unitMl: 'mL',
      unitMg: 'mg',
      unitKg: 'kg',
      freqOnce: 'Once daily',
      freqEvery: 'Every {h} hrs',
      syrAria: 'Oral syringe visual diagram',
      syrNoteExact: 'Draw up to the {ml} mL mark (approx. {tsp} standard 5 mL teaspoon).',
      syrNotePractical: 'Practical draw: {disp} mL (exact: {ml} mL ≈ {tsp} standard 5 mL tsp).',
      syrNoteOver: '⚠️ Dose ({ml} mL) exceeds one syringe — split into {draws} equal draws (≈ {each} mL each) or use a graduated cup.',
      dropperNote: 'Volume: {ml} mL (≈ {drops} drops at 20 drops/mL default — follow mL markings on the included dropper as drop size varies by brand).',
      roundSafeNote: 'Safety (< 2 mL): not rounded ({ml} mL)',
      roundPracticalNote: 'Practical: ≈ {disp} mL (exact: {ml} mL)',
      roundExactNote: 'Exact practical draw: {disp} mL',
      errWeight: '⚠️ <strong>Enter a valid weight between 3 and 200 kg</strong> for accurate dosing (consult a physician directly for infants under 3 kg).',
      errAge: '⚠️ <strong>Enter a valid age</strong> (0 is allowed for newborns in months) to verify age safety.',
      alertAgeWarn: 'Important age warning: not usually recommended under {minAge} without direct physician supervision.',
      alertWeightMin: 'Important weight warning: not recommended under {min} kg without specialist supervision.',
      alertWeightMax: 'Weight notice: this strength is typically for patients under {max} kg; consult a physician for an alternative.',
      alertCappedPeds: 'Pediatric safety cap applied: single dose capped at the recommended maximum ({cap} mg).',
      alertCapped: 'Safety cap applied: single dose capped at the maximum ({cap} mg).',
      alertUsagePrefix: 'Usage Guidance:',
      topicalDefaultTitle: '🧴 Topical Usage Guide',
      topicalDefaultBadge: 'Not weight-based',
      topicalActive: 'Active Ingredient:',
      topicalIndication: 'Indication:',
      topicalUsage: 'How to Use:',
      topicalDuration: 'Typical Duration:',
      topicalNotePrefix: 'Important Pharmacist Note:',
      exportPngBtn: 'Download Dosage Card (with Signature)',
      rxCardLaunchBtn: 'Issue Patient Counseling Card (Pro)',
      pmapLaunchBtn: 'Add to Pictorial Rx (Pro)',
      timelineTitle: '🕒 Suggested 24-Hour Schedule',
      doseSlotLabel: 'Dose {n}',
      maxDailyWithCap: '🛡️ Patient Daily Maximum (weight/age): {doseCount} ({cap} mg{capType}) / 24h • Total for this patient: {calc} mg / 24h',
      maxDailyNoCap: '🛡️ Patient Daily Maximum (weight/age): {doseCount} ({calc} mg) / 24h',
      capPeds: ' — Pediatric Cap',
      capProduct: ' — Product Cap',
      doseCountOne: '1 dose',
      doseCountTwo: '2 doses',
      doseCountMany: '{n} doses',
      ageYears: '{n} years',
      ageMonths: '{n} months',
      deleteProfileAria: 'Delete profile {name}',
      patientFallback: 'Patient',
      weightAgeBased: 'By age',
      dropsSuffix: '(≈ {drops} drops)',
      freqOnce24: 'Once every 24 hours',
      settingsCloseAria: 'Close Settings'
    },
    cat: {
      all: 'All',
      fever: '🌡️ Fever & Pain',
      antibiotic: '🦠 Antibiotics',
      allergy: '🤧 Allergy & Resp.',
      gi: '🤢 GI & Worms',
      vitamins: '💊 Vitamins & Minerals',
      topical: '🧴 Gels, Creams & Drops',
      custom: '⭐ My Drugs'
    },
    clinical: {
      title: 'Safety in Pregnancy & Lactation',
      adultRef: 'Adult Reference',
      avoidBanner: 'Major Pregnancy Warning: Avoid / Contraindicated in Pregnancy',
      criticalPeriod: '🗓️ Critical Period: {trim}',
      pregnancy: '🤰 Pregnancy',
      lactation: '🤱 Breastfeeding',
      badgeSafe: '🟢 Generally Safe',
      badgeCaution: '🟡 Use with Caution',
      badgeAvoid: '🔴 Avoid / Contraindicated'
    },
    abx: {
      title: 'Antibiotic Course & Bottle Calculator',
      badge: 'Liquid antibiotics only',
      courseLabel: 'Course Duration',
      courseAria: 'Course duration',
      bottleLabel: 'Available Bottle Size',
      bottleAria: 'Bottle size',
      dayOpt: '{d} days',
      mlOpt: '{sz} mL',
      resultLine: 'Total volume required: <span class="text-teal-400">{total} mL</span> — dispense <span class="text-teal-400">{bottles} ({size} mL)</span> to complete the course.',
      calcLine: 'Calc: {single} mL × {perDay}/day × {days} days = {total} mL{leftover}',
      dosePerDayOne: '1 dose',
      dosePerDayTwo: '2 doses',
      dosePerDayMany: '{n} doses',
      leftoverPart: ' • Approx. leftover: {ml} mL',
      stabilityAlertTitle: 'Reconstitution Stability Alert:',
      stabilityAlertIntro: 'Selected course (<strong>{days} days</strong>) exceeds stability after reconstitution (<strong>{stab} days</strong>).',
      stabilityMoreBottles: 'Even though <strong>{volBottles} ({size} mL)</strong> covers the volume, discard any remainder after day {stab} and open a fresh bottle — dispense at least <strong>{effBottles}</strong>.',
      stabilityOpenOne: 'Do not reconstitute all bottles at once; open the next bottle when the first expires (day {stab}) or runs out, whichever comes first.',
      azithNote: 'ℹ️ Note: some 5-day azithromycin regimens use half the dose on days 2–5 per prescriber; this estimate uses the full daily dose as a conservative upper bound.',
      stabilityTitle: '🧪 Stability After Reconstitution:'
    },
    studentSteps: {
      title: 'Step-by-Step Dose Derivation',
      step1: '1) Formula Used',
      step2: '2) Substitution with Patient Values',
      step3: '3) Final Result',
      practicalBit: ' | Practical rounding: ≈ {disp} mL',
      safetyCap: ' (Safety cap: <span class="pv-math-ltr">{cap} mg/day</span>)',
      dailyTotal: 'Daily total:'
    }
  }
};

function normalizeAppLang(code) {
  const c = String(code || 'ar').trim().toLowerCase();
  return Object.prototype.hasOwnProperty.call(UI_I18N, c) ? c : 'ar';
}

let pvUiLang = (() => {
  try {
    return normalizeAppLang(localStorage.getItem(PV_UI_LANG_KEY) || 'ar');
  } catch {
    return 'ar';
  }
})();

function getAppLang() {
  return pvUiLang;
}

function isAppEn() {
  return pvUiLang === 'en';
}

function resolveI18nPath(dict, keyPath) {
  if (!dict || !keyPath) return undefined;
  const parts = String(keyPath).split('.');
  let cur = dict;
  for (const p of parts) {
    if (cur && Object.prototype.hasOwnProperty.call(cur, p)) {
      cur = cur[p];
    } else {
      return undefined;
    }
  }
  return cur;
}

// Central safe translator with automatic Arabic fallback
function t(key, params) {
  let val = resolveI18nPath(UI_I18N[pvUiLang], key);
  if (val === undefined) {
    val = resolveI18nPath(UI_I18N.ar, key);
  }
  if (typeof val !== 'string') {
    return val === undefined ? '' : val;
  }
  if (!params) return val;
  return val.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined && params[k] !== null ? String(params[k]) : `{${k}}`));
}

function formatPlanDays(n) {
  const num = Math.max(0, Math.round(Number(n) || 0));
  if (pvUiLang === 'en') return num === 1 ? '1 day' : `${num} days`;
  if (num === 1) return 'يوم واحد';
  if (num === 2) return 'يومان';
  if (num >= 3 && num <= 10) return `${num} أيام`;
  return `${num} يوماً`;
}

function formatPlanLabel(planKey, fallbackLabel) {
  const dict = UI_I18N[pvUiLang] && UI_I18N[pvUiLang].lic && UI_I18N[pvUiLang].lic.planLabels;
  if (dict && planKey && dict[planKey]) return dict[planKey];
  if (pvUiLang === 'ar') return fallbackLabel || '';
  const arLabels = UI_I18N.ar.lic.planLabels;
  for (const [k, v] of Object.entries(arLabels)) {
    if (fallbackLabel && fallbackLabel === v && dict && dict[k]) return dict[k];
  }
  return fallbackLabel || '';
}

function formatBottleCount(n) {
  const num = Math.max(1, Math.round(Number(n) || 1));
  if (pvUiLang === 'en') return num === 1 ? '1 bottle' : `${num} bottles`;
  if (num === 1) return 'عبوة واحدة';
  if (num === 2) return 'عبوتين';
  if (num >= 3 && num <= 10) return `${num} عبوات`;
  return `${num} عبوة`;
}

function formatDoseCount(n) {
  const num = Math.max(1, Math.round(Number(n) || 1));
  if (num === 1) return t('dose.doseCountOne');
  if (num === 2) return t('dose.doseCountTwo');
  return t('dose.doseCountMany', { n: num });
}

function formatMeridiem(timeStr) {
  const s = String(timeStr || '');
  if (pvUiLang === 'en') {
    return s.replace(/\s*ص(?=\s|$)/g, ' AM').replace(/\s*م(?=\s|$)/g, ' PM');
  }
  return s;
}

function applyStaticI18n() {
  const meta = (UI_I18N[pvUiLang] || UI_I18N.ar).meta;
  document.documentElement.lang = meta.code;
  document.documentElement.dir = meta.dir;
  document.title = meta.title;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const txt = t(key);
    if (typeof txt === 'string') el.textContent = txt;
  });
  document.querySelectorAll('[data-i18n-html]').forEach(el => {
    const key = el.getAttribute('data-i18n-html');
    const html = t(key);
    if (typeof html === 'string') el.innerHTML = html;
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const txt = t(key);
    if (typeof txt === 'string') el.setAttribute('placeholder', txt);
  });
  document.querySelectorAll('[data-i18n-title]').forEach(el => {
    const key = el.getAttribute('data-i18n-title');
    const txt = t(key);
    if (typeof txt === 'string') el.setAttribute('title', txt);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    const key = el.getAttribute('data-i18n-aria');
    const txt = t(key);
    if (typeof txt === 'string') el.setAttribute('aria-label', txt);
  });

  // Update Free/Pro comparison lists cleanly while preserving dynamic #proListBrandsCount
  const brandsCountEl = document.getElementById('proListBrandsCount');
  const brandsCount = brandsCountEl ? brandsCountEl.textContent : '135';
  const freeList = document.getElementById('proFreeItemsList');
  if (freeList) {
    const items = resolveI18nPath(UI_I18N[pvUiLang], 'lic.freeItems') || UI_I18N.ar.lic.freeItems;
    freeList.innerHTML = items.map(it => `<li>${it.replace('{brands}', brandsCount)}</li>`).join('');
  }
  const proList = document.getElementById('proPaidItemsList');
  if (proList) {
    const items = resolveI18nPath(UI_I18N[pvUiLang], 'lic.proItems') || UI_I18N.ar.lic.proItems;
    proList.innerHTML = items.map(it => `<li>${it}</li>`).join('');
  }

  // Quick toggle button in Header
  const hBtn = document.getElementById('langToggleBtn');
  if (hBtn) {
    hBtn.textContent = meta.toggleLabel;
    hBtn.setAttribute('aria-label', meta.toggleAria);
    hBtn.setAttribute('title', meta.toggleTitle);
  }

  // Settings modal language segmented buttons
  const arBtn = document.getElementById('pvLangAr');
  const enBtn = document.getElementById('pvLangEn');
  if (arBtn) {
    arBtn.classList.toggle('active', pvUiLang === 'ar');
    arBtn.setAttribute('aria-pressed', String(pvUiLang === 'ar'));
  }
  if (enBtn) {
    enBtn.classList.toggle('active', pvUiLang === 'en');
    enBtn.setAttribute('aria-pressed', String(pvUiLang === 'en'));
  }
}

function setAppLang(lang, opts = {}) {
  const next = normalizeAppLang(lang);
  pvUiLang = next;
  if (!opts.skipSave) {
    try { localStorage.setItem(PV_UI_LANG_KEY, next); } catch {}
  }
  applyStaticI18n();
  if (!opts.skipRerender && typeof window.onPvAppLangChanged === 'function') {
    try { window.onPvAppLangChanged(next); } catch (e) { console.warn('[i18n rerender]', e); }
  }
  return next;
}
