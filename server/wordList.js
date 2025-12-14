// ===== wordList.js =====

// قائمة الكلمات منظمة حسب المواضيع
export const wordListsByTopic = {
  'أشياء يومية': [
    { secret: "طائرة", hint: "وسيلة نقل جوية" },
    { secret: "سيارة", hint: "وسيلة نقل برية" },
    { secret: "منزل", hint: "مكان السكن" },
    { secret: "كتاب", hint: "مصدر للمعرفة" },
    { secret: "هاتف", hint: "جهاز للاتصال" },
    { secret: "كمبيوتر", hint: "جهاز إلكتروني" },
    { secret: "ساعة", hint: "أداة لمعرفة الوقت" },
    { secret: "نظارة", hint: "أداة للرؤية" },
    { secret: "حذاء", hint: "غطاء للقدم" },
    { secret: "قميص", hint: "ملابس علوية" },
    { secret: "بنطلون", hint: "ملابس سفلية" },
    { secret: "قبعة", hint: "غطاء للرأس" },
    { secret: "حقيبة", hint: "حاوية لحمل الأشياء" },
    { secret: "مفتاح", hint: "أداة للفتح" },
    { secret: "قلم", hint: "أداة للكتابة" },
    { secret: "مصباح", hint: "مصدر للضوء" },
    { secret: "سرير", hint: "أثاث للنوم" },
    { secret: "كرسي", hint: "أثاث للجلوس" },
    { secret: "طاولة", hint: "أثاث للجلوس" },
    { secret: "باب", hint: "مدخل المنزل" },
    { secret: "نافذة", hint: "فتحة في الجدار" },
    { secret: "مطبخ", hint: "مكان الطبخ" },
    { secret: "حمام", hint: "مكان الاستحمام" },
    { secret: "صالة", hint: "غرفة الجلوس" },
    { secret: "مكتب", hint: "مكان العمل" }
  ],
  'طعام وشراب': [
    { secret: "تفاح", hint: "فاكهة حمراء أو خضراء" },
    { secret: "موز", hint: "فاكهة صفراء طويلة" },
    { secret: "برتقال", hint: "فاكهة برتقالية" },
    { secret: "فراولة", hint: "فاكهة حمراء صغيرة" },
    { secret: "عنب", hint: "فاكهة صغيرة مستديرة" },
    { secret: "بطيخ", hint: "فاكهة كبيرة خضراء" },
    { secret: "طماطم", hint: "خضار أحمر" },
    { secret: "خيار", hint: "خضار أخضر طويل" },
    { secret: "جزر", hint: "خضار برتقالي" },
    { secret: "بصل", hint: "خضار أبيض يسبب الدموع" },
    { secret: "ثوم", hint: "نبات ذو رائحة قوية" },
    { secret: "خبز", hint: "طعام أساسي من الدقيق" },
    { secret: "أرز", hint: "حبوب بيضاء" },
    { secret: "معكرونة", hint: "طعام إيطالي" },
    { secret: "بيض", hint: "طعام من الدجاج" },
    { secret: "جبن", hint: "منتجات ألبان" },
    { secret: "حليب", hint: "سائل أبيض" },
    { secret: "عسل", hint: "مادة حلوة من النحل" },
    { secret: "قهوة", hint: "مشروب بني ساخن" },
    { secret: "شاي", hint: "مشروب ساخن" },
    { secret: "ماء", hint: "سائل شفاف" },
    { secret: "عصير", hint: "مشروب من الفواكه" },
    { secret: "شوكولاتة", hint: "حلوى بنية" },
    { secret: "كعك", hint: "حلوى مخبوزة" },
    { secret: "آيس كريم", hint: "حلوى مجمدة" }
  ],
  'طبيعة': [
    { secret: "شمس", hint: "نجم في السماء" },
    { secret: "قمر", hint: "جرم سماوي ليلاً" },
    { secret: "نجمة", hint: "نقطة مضيئة في السماء" },
    { secret: "بحر", hint: "مسطح مائي كبير" },
    { secret: "نهر", hint: "مجرى مائي" },
    { secret: "جبل", hint: "تضاريس عالية" },
    { secret: "غابة", hint: "منطقة مليئة بالأشجار" },
    { secret: "صحراء", hint: "منطقة جافة" },
    { secret: "شجرة", hint: "نبات كبير" },
    { secret: "زهرة", hint: "جزء ملون من النبات" },
    { secret: "ورقة", hint: "جزء أخضر من النبات" },
    { secret: "عشب", hint: "نبات قصير أخضر" },
    { secret: "طائر", hint: "حيوان يطير" },
    { secret: "أسد", hint: "ملك الغابة" },
    { secret: "فيل", hint: "حيوان كبير بخرطوم" },
    { secret: "حصان", hint: "حيوان للركوب" },
    { secret: "كلب", hint: "حيوان أليف" },
    { secret: "قطة", hint: "حيوان أليف صغير" },
    { secret: "سمك", hint: "حيوان مائي" },
    { secret: "دب", hint: "حيوان كبير فروي" },
    { secret: "ذئب", hint: "حيوان بري" },
    { secret: "أرنب", hint: "حيوان صغير بأذنين طويلتين" },
    { secret: "فراشة", hint: "حشرة ملونة تطير" },
    { secret: "نحلة", hint: "حشرة تصنع العسل" },
    { secret: "ثعبان", hint: "حيوان زاحف طويل" }
  ],
  'أماكن': [
    { secret: "مدرسة", hint: "مكان التعلم" },
    { secret: "مستشفى", hint: "مكان العلاج" },
    { secret: "مطعم", hint: "مكان الطعام" },
    { secret: "سوق", hint: "مكان التسوق" },
    { secret: "مطار", hint: "مكان الطائرات" },
    { secret: "محطة", hint: "مكان القطارات" },
    { secret: "مكتبة", hint: "مكان الكتب" },
    { secret: "مسجد", hint: "مكان العبادة" },
    { secret: "حديقة", hint: "مكان للترفيه" },
    { secret: "ملعب", hint: "مكان للرياضة" },
    { secret: "شاطئ", hint: "مكان بجانب البحر" },
    { secret: "جسر", hint: "طريق فوق الماء" },
    { secret: "نفق", hint: "طريق تحت الأرض" },
    { secret: "سور", hint: "حاجز عالي" },
    { secret: "برج", hint: "مبنى عالي" },
    { secret: "قلعة", hint: "مبنى قديم محصن" },
    { secret: "قصر", hint: "مبنى فاخر كبير" },
    { secret: "متحف", hint: "مكان للآثار" },
    { secret: "مسرح", hint: "مكان للعروض" },
    { secret: "سينما", hint: "مكان للأفلام" },
    { secret: "مقهى", hint: "مكان للقهوة" },
    { secret: "فندق", hint: "مكان للإقامة" },
    { secret: "بنك", hint: "مكان للمال" },
    { secret: "صيدلية", hint: "مكان للأدوية" },
    { secret: "محطة وقود", hint: "مكان للبنزين" }
  ],
  'أدوات': [
    { secret: "مطرقة", hint: "أداة للطرق" },
    { secret: "مفك", hint: "أداة للفك" },
    { secret: "منشار", hint: "أداة للقطع" },
    { secret: "كماشة", hint: "أداة للقبض" },
    { secret: "سكين", hint: "أداة للقطع" },
    { secret: "مقص", hint: "أداة للقطع" },
    { secret: "شوكة", hint: "أداة للأكل" },
    { secret: "ملعقة", hint: "أداة للأكل" },
    { secret: "صحن", hint: "وعاء للطعام" },
    { secret: "كوب", hint: "وعاء للشرب" },
    { secret: "زجاجة", hint: "وعاء للشرب" },
    { secret: "سطل", hint: "وعاء كبير" },
    { secret: "مكنسة", hint: "أداة للتنظيف" },
    { secret: "فرشاة", hint: "أداة للتنظيف" },
    { secret: "منشفة", hint: "أداة للتنشيف" },
    { secret: "صابون", hint: "مادة للتنظيف" },
    { secret: "شامبو", hint: "مادة للشعر" },
    { secret: "معجون أسنان", hint: "مادة للأسنان" },
    { secret: "فرشاة أسنان", hint: "أداة للأسنان" },
    { secret: "مشط", hint: "أداة للشعر" },
    { secret: "مرآة", hint: "أداة للانعكاس" },
    { secret: "مصباح", hint: "مصدر للضوء" },
    { secret: "شمعة", hint: "مصدر للضوء" },
    { secret: "بطارية", hint: "مصدر للطاقة" },
    { secret: "كابل", hint: "سلك للربط" }
  ],
  'رياضة': [
    { secret: "كرة قدم", hint: "رياضة بالقدم" },
    { secret: "كرة سلة", hint: "رياضة باليد" },
    { secret: "كرة طائرة", hint: "رياضة بالشبكة" },
    { secret: "تنس", hint: "رياضة بالكرة الصغيرة" },
    { secret: "سباحة", hint: "رياضة في الماء" },
    { secret: "ركض", hint: "رياضة بالجري" },
    { secret: "دراجة", hint: "وسيلة نقل رياضية" },
    { secret: "ملاكمة", hint: "رياضة قتالية" },
    { secret: "جودو", hint: "فن قتالي" },
    { secret: "جمباز", hint: "رياضة مرونة" },
    { secret: "رفع أثقال", hint: "رياضة القوة" },
    { secret: "تسلق", hint: "رياضة الجبال" },
    { secret: "تزلج", hint: "رياضة على الجليد" },
    { secret: "غوص", hint: "رياضة تحت الماء" },
    { secret: "صيد", hint: "رياضة الصيد" },
    { secret: "رماية", hint: "رياضة بالبندقية" },
    { secret: "فروسية", hint: "رياضة على الحصان" },
    { secret: "جولف", hint: "رياضة بالكرة الصغيرة" },
    { secret: "بيسبول", hint: "رياضة أمريكية" },
    { secret: "هوكي", hint: "رياضة على الجليد" }
  ],
  'مهن': [
    { secret: "طبيب", hint: "يعالج المرضى" },
    { secret: "ممرض", hint: "يساعد الطبيب" },
    { secret: "معلم", hint: "يعلم الطلاب" },
    { secret: "مهندس", hint: "يصمم المباني" },
    { secret: "محامي", hint: "يدافع في المحاكم" },
    { secret: "شرطي", hint: "يحافظ على الأمن" },
    { secret: "رجل إطفاء", hint: "يطفئ الحرائق" },
    { secret: "طيار", hint: "يقود الطائرة" },
    { secret: "سائق", hint: "يقود السيارة" },
    { secret: "طباخ", hint: "يطبخ الطعام" },
    { secret: "نادل", hint: "يخدم في المطعم" },
    { secret: "حلاق", hint: "يقص الشعر" },
    { secret: "نجار", hint: "يعمل بالخشب" },
    { secret: "حداد", hint: "يعمل بالحديد" },
    { secret: "خياط", hint: "يخيط الملابس" },
    { secret: "مصور", hint: "يصور الصور" },
    { secret: "موسيقي", hint: "يعزف الموسيقى" },
    { secret: "رسام", hint: "يرسم الصور" },
    { secret: "كاتب", hint: "يكتب الكتب" },
    { secret: "صحفي", hint: "يكتب الأخبار" },
    { secret: "مذيع", hint: "يقدم البرامج" },
    { secret: "ممثل", hint: "يمثل الأدوار" },
    { secret: "رياضي", hint: "يمارس الرياضة" },
    { secret: "تاجر", hint: "يبيع البضائع" },
    { secret: "محاسب", hint: "يحسب الأموال" }
  ]
};

// قائمة الكلمات الافتراضية (جميع المواضيع)
export const defaultWordList = Object.values(wordListsByTopic).flat();

// الحصول على قائمة كلمات حسب الموضوع
export function getWordListByTopic(topic) {
  if (topic && wordListsByTopic[topic]) {
    return wordListsByTopic[topic];
  }
  return defaultWordList;
}

// الحصول على جميع المواضيع المتاحة
export function getAvailableTopics() {
  return Object.keys(wordListsByTopic);
}

// تحليل ملف الكلمات المخصص
export function parseCustomWordList(text) {
  const lines = text.split('\n').map(line => line.trim()).filter(line => line);
  const words = [];
  
  for (const line of lines) {
    const match = line.match(/^(.+?):\s*(.+)$/);
    if (match) {
      words.push({
        secret: match[1].trim(),
        hint: match[2].trim()
      });
    }
  }
  
  return words;
}

// الحصول على كلمة عشوائية
export function getRandomWord(wordList) {
  if (!wordList || wordList.length === 0) {
    return defaultWordList[Math.floor(Math.random() * defaultWordList.length)];
  }
  return wordList[Math.floor(Math.random() * wordList.length)];
}
