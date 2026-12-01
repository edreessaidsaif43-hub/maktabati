/* فهرس المكتبة: الصفوف والفصلان الدراسيان والمواد والكتب والدروس.
   لإضافة درس: أضفه داخل books['g<الصف>-<المادة>-t<الفصل>'] مع href لصفحته.
   درس بلا href يظهر «قيد الإعداد». */
window.CATALOG = (() => {
  const S = {
    islamic:   { n: 'التربية الإسلامية', c: '#1f7a8c', g: 'إ' },
    arabic:    { n: 'اللغة العربية', c: '#c2185b', g: 'ع' },
    english:   { n: 'اللغة الإنجليزية', c: '#3b5bdb', g: 'E' },
    math:      { n: 'الرياضيات', c: '#e67700', g: '٣+' },
    science:   { n: 'العلوم', c: '#2b8a3e', g: 'ع' },
    identity:  { n: 'الهوية والمواطنة', c: '#a61e4d', g: 'هـ' },
    social:    { n: 'الدراسات الاجتماعية', c: '#8f5b2e', g: 'د' },
    life:      { n: 'المهارات الحياتية', c: '#0c8599', g: 'م' },
    it:        { n: 'تقنية المعلومات', c: '#495057', g: '</>' },
    pe:        { n: ['التربية البدنية والصحية', 'الرياضة المدرسية'], c: '#d9480f', g: 'ر' },
    art:       { n: ['الفنون البصرية', 'الفنون التشكيلية'], c: '#9c36b5', g: 'ف' },
    music:     { n: ['الفنون الموسيقية', 'المهارات الموسيقية'], c: '#5f3dc4', g: '♪' },
    physics:   { n: 'الفيزياء', c: '#1864ab', g: 'ف' },
    chemistry: { n: 'الكيمياء', c: '#087f5b', g: 'ك' },
    biology:   { n: 'الأحياء', c: '#5c940d', g: 'أ' },
    earth:     { n: 'علوم الأرض والبيئة', c: '#795548', g: 'ب' },
    history:   { n: 'التاريخ', c: '#a0522d', g: 'ت' },
    geography: { n: 'الجغرافيا', c: '#2f9e44', g: 'ج' },
    world:     { n: 'العالم من حولي', c: '#1971c2', g: 'ع' },
    homeland:  { n: 'هذا وطني', c: '#c92a2a', g: 'و' },
  };
  const C1 = ['islamic', 'arabic', 'english', 'math', 'science', 'identity', 'it', 'pe', 'art', 'music'];
  const C2 = ['islamic', 'arabic', 'english', 'math', 'science', 'social', 'life', 'it', 'pe', 'art', 'music'];
  const PB = ['islamic', 'arabic', 'english', 'math', 'physics', 'chemistry', 'biology', 'earth', 'history', 'geography'];
  const NAMES = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس', 'السابع', 'الثامن', 'التاسع', 'العاشر', 'الحادي عشر', 'الثاني عشر'];
  const grades = NAMES.map((name, i) => {
    const g = i + 1;
    const subjects = g <= 4 ? C1 : g <= 10 ? C2 : [...PB, g === 11 ? 'world' : 'homeland'];
    const cycle = g <= 4 ? 'الحلقة الأولى' : g <= 10 ? 'الحلقة الثانية' : 'التعليم ما بعد الأساسي';
    return { g, name: 'الصف ' + name, cycle, subjects };
  });
  const subjectName = (id, g) => { const n = S[id].n; return Array.isArray(n) ? n[g <= 4 ? 0 : 1] : n; };

  const books = {
    'g1-islamic-t1': {
      title: 'ديني حياتي',
      units: [
        { title: 'الوحدة الأولى', lessons: [
          { t: 'سورة الفاتحة', href: 'g1-islamic-fatiha.html', img: 'f-road.jpg',
            goals: ['أتلو سورة الفاتحة وأستمع إلى تلاوتها', 'أعرف معاني كلماتها بالصور', 'أحمد الله وأستعين به'] },
          { t: 'أنا مسلم نظيف', href: 'g1-islamic-clean.html', img: 'c-bus.jpg',
            goals: ['أحفظ حديث: «استاكوا وتنظفوا»', 'أتعرّف أدوات النظافة الشخصية', 'أنظّف أسناني كل يوم'] },
          { t: 'آداب العطاس', href: 'g1-islamic-sneeze.html', img: 's-advice.jpg',
            goals: ['أغطي فمي وأنفي عند العطاس', 'أقول: الحمد لله، وأرد التشميت', 'أحتاط عند الإصابة بالزكام'] },
          { t: 'مولد الصادق الأمين' }, { t: 'النجاسات' }, { t: 'شكرًا يا رب' },
        ] },
        { title: 'الوحدة الثانية', lessons: [
          { t: 'أحب الله ربي' }, { t: 'سورة الناس' }, { t: 'أحق الناس' },
          { t: 'أطيع أمي وأبي' }, { t: 'طهارتي عنواني' }, { t: 'رسولي محمد' },
        ] },
      ],
    },
  };
  const TERMS = ['الفصل الدراسي الأول', 'الفصل الدراسي الثاني'];
  return { S, grades, subjectName, books, TERMS };
})();
