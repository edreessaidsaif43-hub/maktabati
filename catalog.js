/* فهرس المكتبة: الصفوف والفصلان الدراسيان والمواد والكتب والدروس.
   لإضافة درس: أضفه داخل books['g<الصف>-<المادة>-t<الفصل>'] مع href لصفحته.
   درس بلا href يظهر «قيد الإعداد». */
window.CATALOG = (() => {
  const S = {
    islamic:   { n: 'التربية الإسلامية', c: '#1f7a8c', g: 'إ', i: '<path d="M15.5 3.5a8.5 8.5 0 1 0 5 14.5 7 7 0 0 1-5-14.5z"/><path d="M18 6.5l.8 1.7 1.7.3-1.3 1.2.3 1.8-1.5-.9-1.5.9.3-1.8-1.3-1.2 1.7-.3z"/>' },
    arabic:    { n: 'اللغة العربية', c: '#c2185b', g: 'ض' },
    english:   { n: 'اللغة الإنجليزية', c: '#3b5bdb', g: 'Aa' },
    math:      { n: 'الرياضيات', c: '#e67700', g: '٣+', i: '<path d="M4 7h6M7 4v6M14 7h6M4.5 15.5l5 5M9.5 15.5l-5 5M14 16h6M14 20h6"/>' },
    science:   { n: 'العلوم', c: '#2b8a3e', g: 'ع', i: '<path d="M9 3h6M10 3v6l-5.5 9.5A2 2 0 0 0 6.2 21h11.6a2 2 0 0 0 1.7-2.5L14 9V3"/><path d="M7 15h10"/>' },
    identity:  { n: 'الهوية والمواطنة', c: '#a61e4d', g: 'هـ', i: '<path d="M5 21V3.5M5 4h12l-2.5 4L17 12H5"/>' },
    social:    { n: 'الدراسات الاجتماعية', c: '#8f5b2e', g: 'د', i: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>' },
    life:      { n: 'المهارات الحياتية', c: '#0c8599', g: 'م', i: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>' },
    it:        { n: 'تقنية المعلومات', c: '#495057', g: '</>', i: '<rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4M9.5 8.5L7.5 10l2 1.5M14.5 8.5l2 1.5-2 1.5"/>' },
    pe:        { n: ['التربية البدنية والصحية', 'الرياضة المدرسية'], c: '#d9480f', g: 'ر', i: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5l4.3 3.1-1.6 5H9.3l-1.6-5z"/><path d="M12 3v4.5M21 10.6l-4.7 0M17.5 19.5l-2.8-3.9M6.5 19.5l2.8-3.9M3 10.6h4.7"/>' },
    art:       { n: ['الفنون البصرية', 'الفنون التشكيلية'], c: '#9c36b5', g: 'ف', i: '<path d="M12 3a9 9 0 1 0 0 18c1.4 0 2-.9 2-1.8 0-1.3-1.2-1.7-.4-2.8.9-1.1 3.2-.2 5-1.4A9 9 0 0 0 12 3z"/><circle cx="7.5" cy="11" r="1.2"/><circle cx="10.5" cy="7" r="1.2"/><circle cx="15.5" cy="8" r="1.2"/>' },
    music:     { n: ['الفنون الموسيقية', 'المهارات الموسيقية'], c: '#5f3dc4', g: '♪', i: '<path d="M9 18V5.5l11-2.5v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>' },
    physics:   { n: 'الفيزياء', c: '#1864ab', g: 'ف', i: '<circle cx="12" cy="12" r="1.6"/><ellipse cx="12" cy="12" rx="10" ry="4"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="10" ry="4" transform="rotate(120 12 12)"/>' },
    chemistry: { n: 'الكيمياء', c: '#087f5b', g: 'ك', i: '<path d="M6 3h12M7.5 3v14.5A3.5 3.5 0 0 0 11 21h2a3.5 3.5 0 0 0 3.5-3.5V3"/><path d="M7.5 12h9"/><circle cx="11" cy="16" r=".8"/><circle cx="13.5" cy="14.5" r=".8"/>' },
    biology:   { n: 'الأحياء', c: '#5c940d', g: 'أ', i: '<path d="M5 19C5 10 10.5 5 20 4c-1 9.5-6 15-15 15z"/><path d="M5 19l8.5-8.5"/>' },
    earth:     { n: 'علوم الأرض والبيئة', c: '#795548', g: 'ب', i: '<path d="M2.5 20l6.5-11 4.5 7 3-4.5 5 8.5z"/><circle cx="17" cy="5.5" r="2"/>' },
    history:   { n: 'التاريخ', c: '#a0522d', g: 'ت', i: '<path d="M3.5 20.5h17M5.5 17.5h13M7 17.5v-8M12 17.5v-8M17 17.5v-8M4 9.5l8-6 8 6z"/>' },
    geography: { n: 'الجغرافيا', c: '#2f9e44', g: 'ج', i: '<path d="M3 6.5l6-3 6 3 6-3v14l-6 3-6-3-6 3z"/><path d="M9 3.5v14M15 6.5v14"/>' },
    world:     { n: 'العالم من حولي', c: '#1971c2', g: 'ع', i: '<circle cx="12" cy="12" r="9"/><path d="M3.5 9h17M3.5 15h17M12 3c2.5 2.5 3.5 5.5 3.5 9s-1 6.5-3.5 9c-2.5-2.5-3.5-5.5-3.5-9s1-6.5 3.5-9z"/>' },
    homeland:  { n: 'هذا وطني', c: '#c92a2a', g: 'و', i: '<path d="M5 21V3.5"/><rect x="5" y="4" width="14" height="10" rx="1"/><path d="M9.5 4v10M9.5 7.3H19M9.5 10.7H19"/>' },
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
    'g1-science-t1': {
      title: 'العلوم',
      units: [
        { title: 'الوحدة الأولى: الكائنات الحية', lessons: [
          { t: 'النَّباتاتُ وَالْحَيَواناتُ كائِناتٌ حَيَّةٌ', href: 'g1-science-living.html', img: 'sl-tree.jpg', goals: ['أُمَيِّزُ الْكائِناتِ الْحَيَّةَ مِنَ الأَشْياءِ غَيْرِ الْحَيَّةِ', 'أَبْحَثُ عَنْ كائِناتٍ حَيَّةٍ حَوْلي'] },
          { t: 'الْبيئاتُ الْمَحَلِّيَّةُ', href: 'g1-science-habitats.html', img: 'sh-scene.jpg', goals: ['أَعْرِفُ أَنَّ لِكُلِّ كائِنٍ حَيٍّ بيئَةً يَعيشُ فيها', 'أَعْرِفُ ما تُوَفِّرُهُ الْبيئَةُ: الْمَسْكَنَ وَالطَّعامَ وَالْماءَ'] },
          { t: 'صَغيرُ الإِنْسانِ وَصَغيرُ الْحَيَوانِ', href: 'g1-science-young.html', img: 'sy-fox.jpg', goals: ['أَعْرِفُ أَنَّ الإِنْسانَ وَالْحَيَوانَ يُنْجِبانِ صِغارًا', 'أَرْبِطُ بَيْنَ الْحَيَوانِ وَصَغيرِهِ'] },
          { t: 'الطَّعامُ وَالشَّرابُ الصِّحِّيُّ', href: 'g1-science-food.html', img: 'sf-lunch.jpg', goals: ['أُمَيِّزُ الطَّعامَ الصِّحِّيَّ مِنْ غَيْرِ الصِّحِّيِّ', 'أَشْرَبُ الْكَثيرَ مِنَ الْماءِ'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1-science-check1.html', img: 'c1-lib.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الأولى'] },
        ] },
        { title: 'الوحدة الثانية: النباتات', lessons: [
          { t: 'أَجْزاءُ النَّباتِ', href: 'g1-science-parts.html', img: 'sp-plant.jpg', goals: ['أُسَمّي أَجْزاءَ النَّباتِ', 'أَعْرِفُ عَمَلَ كُلِّ جُزْءٍ'] },
          { t: 'زِراعَةُ الْبُذورِ', href: 'g1-science-seeds.html', img: 'ss-sprout.jpg', goals: ['أُرَتِّبُ مَراحِلَ نُمُوِّ الْبِذْرَةِ', 'أَعْرِفُ أَنَّ الْبُذورَ تَحْتاجُ إِلى الْماءِ'] },
          { t: 'النَّباتُ وَالضَّوْءُ', href: 'g1-science-light.html', img: 'sg-sun.jpg', goals: ['أَعْرِفُ أَنَّ النَّباتاتِ تَحْتاجُ إِلى الضَّوْءِ', 'أُجَرِّبُ لِأَكْتَشِفَ'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1-science-check2.html', img: 'c2-fatima.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الثّانِيَةِ'] },
        ] },
        { title: 'الوحدة الثالثة: نحن', lessons: [
          { t: 'نَحْنُ مُتَشابِهونَ', href: 'g1-science-alike.html', img: 'sa-kids.jpg', goals: ['أُلاحِظُ أَوْجُهَ التَّشابُهِ بَيْني وَبَيْنَ أَصْدِقائي'] },
          { t: 'نَحْنُ مُخْتَلِفونَ', href: 'g1-science-differ.html', img: 'sd-class.jpg', goals: ['أُلاحِظُ الاخْتِلافاتِ بَيْنَنا', 'أُصَنِّفُ زُمَلائي في مَجْموعاتٍ'] },
          { t: 'أَجْسامُنا', href: 'g1-science-body.html', img: 'sb-body.jpg', goals: ['أُسَمّي الأَجْزاءَ الرَّئيسِيَّةَ في الْجِسْمِ', 'أَعُدُّ أَجْزاءَ جِسْمي'] },
          { t: 'حَواسُّنا الرّائِعَةُ', href: 'g1-science-senses.html', img: 'sn-game.jpg', goals: ['أَعْرِفُ حَواسّي الْخَمْسَ', 'أَرْبِطُ كُلَّ حاسَّةٍ بِعُضْوِها'] },
          { t: 'تَحَقَّقْ مِنْ تَقَدُّمِكَ', href: 'g1-science-check3.html', img: 'c3-swing.jpg', goals: ['أُراجِعُ ما تَعَلَّمْتُهُ في الْوَحْدَةِ الثّالِثَةِ'] },
        ] },
      ],
    },
    'g1-islamic-t1': {
      title: 'ديني حياتي',
      units: [
        { title: 'الوحدة الأولى', lessons: [
          { t: 'سورة الفاتحة', href: 'g1-islamic-fatiha.html', img: 'f-road.jpg',
            goals: ['أَتْلو سورَةَ الْفاتِحَةِ وَأَسْتَمِعُ إِلى تِلاوَتِها', 'أَعْرِفُ مَعانِيَ كَلِماتِها بِالصُّوَرِ', 'أَحْمَدُ اللَّهَ وَأَسْتَعينُ بِهِ'] },
          { t: 'أنا مسلم نظيف', href: 'g1-islamic-clean.html', img: 'c-bus.jpg',
            goals: ['أَحْفَظُ حَديثَ: «اسْتاكُوا وَتَنَظَّفُوا»', 'أَتَعَرَّفُ أَدَواتِ النَّظافَةِ الشَّخْصِيَّةِ', 'أُنَظِّفُ أَسْناني كُلَّ يَوْمٍ'] },
          { t: 'آداب العطاس', href: 'g1-islamic-sneeze.html', img: 's-advice.jpg',
            goals: ['أُغَطّي فَمي وَأَنْفي عِنْدَ الْعُطاسِ', 'أَقولُ: الْحَمْدُ لِلَّهِ، وَأَرُدُّ التَّشْميتَ', 'أَحْتاطُ عِنْدَ الإِصابَةِ بِالزُّكامِ'] },
          { t: 'مَوْلِدُ الصّادِقِ الأَمينِ ﷺ', href: 'g1-islamic-mawlid.html', img: 'm-makkah.jpg', goals: ['أَعْرِفُ مَكانَ مَوْلِدِ الرَّسولِ ﷺ وَزَمانَهُ', 'أَتَعَرَّفُ قِصَّةَ عامِ الْفيلِ', 'أُحِبُّ الرَّسولَ ﷺ وَأُصَلّي عَلَيْهِ'] }, { t: 'النَّجاساتُ', href: 'g1-islamic-najasat.html', img: 'n-circle.jpg', goals: ['أُعَدِّدُ بَعْضَ أَنْواعِ النَّجاساتِ', 'أَكْتَشِفُ النَّجاساتِ مِنْ حَوْلي', 'أَتَجَنَّبُ النَّجاساتِ لِأَكونَ طاهِرًا'] }, { t: 'شُكْرًا يا رَبِّ', href: 'g1-islamic-shukr.html', img: 's2-family.jpg', goals: ['أَشْكُرُ اللَّهَ عَلى نِعَمِهِ بِالْقَوْلِ وَالْفِعْلِ', 'أَصِلُ بَيْنَ النِّعْمَةِ وَشُكْرِها', 'أَحْفَظُ ذِكْرَ الاسْتيقاظِ مِنَ النَّوْمِ'] },
        ] },
        { title: 'الوحدة الثانية', lessons: [
          { t: 'أُحِبُّ اللَّهَ رَبّي', href: 'g1-islamic-uhibbu.html', img: 'h-feed.jpg', goals: ['أَعْرِفُ أَنَّ اللَّهَ رَبّي يَحْفَظُني وَيَرْزُقُني', 'أَسْتَمِعُ إِلى آياتٍ مِنْ سورَةِ الشُّعَراءِ', 'أُحِبُّ اللَّهَ تَعالى رَبّي'] }, { t: 'سُورَةُ النّاسِ', href: 'g1-islamic-nas.html', img: 'na-mushaf.jpg', goals: ['أَتْلو سورَةَ النّاسِ وَأَسْتَمِعُ إِلى تِلاوَتِها', 'أَسْتَعيذُ بِاللَّهِ مِنَ الشَّرِّ', 'أَقولُ لا لِمَنْ يَدْعوني إِلى الشَّرِّ'] }, { t: 'أَحَقُّ النّاسِ', href: 'g1-islamic-ahaqq.html', img: 'a-p2.jpg', goals: ['أَحْفَظُ حَديثَ: مَنْ أَحَقُّ النّاسِ بِحُسْنِ صَحابَتي', 'أَبَرُّ أُمّي وَأَبي', 'أَخْتارُ اللَّفْظَ الْمُناسِبَ مَعَ والِدَيَّ'] },
          { t: 'أُطيعُ أُمّي وَأَبي', href: 'g1-islamic-atee.html', img: 't-p4.jpg', goals: ['أَعْرِفُ أَنَّ طاعَةَ الْوالِدَيْنِ مِنْ طاعَةِ اللَّهِ', 'أَعْتَذِرُ إِذا أَخْطَأْتُ', 'أُساعِدُ والِدَيَّ'] }, { t: 'طَهارَتي عُنْواني', href: 'g1-islamic-tahara.html', img: 'th-p1.jpg', goals: ['أُطَهِّرُ ثَوْبي وَمَكانَ صَلاتي', 'أَتْلو: وَثِيابَكَ فَطَهِّرْ', 'أُحافِظُ عَلى نَظافَةِ الْمَسْجِدِ'] }, { t: 'رَسولي مُحَمَّدٌ ﷺ', href: 'g1-islamic-rasul.html', img: 'r-nasab.jpg', goals: ['أَذْكُرُ نَسَبَ الرَّسولِ ﷺ', 'أَعْرِفُ أَبا الرَّسولِ ﷺ وَأُمَّهُ وَجَدَّهُ وَقَبيلَتَهُ', 'أُصَلّي عَلى الرَّسولِ ﷺ عِنْدَ ذِكْرِهِ'] },
        ] },
      ],
    },
  };

  /* كتب الوزارة الأصلية (تُعرض صفحاتها من مكتبة المناهج العمانية) */
  const MOE = 'https://ict.moe.gov.om/book/PDF/';
  const scans = {
    'g1-islamic-t1': [['dini_hiati_cls1_p1_f1', 'ديني حياتي – الجزء الأول (الكتاب الأصلي)', 92]],
    'g1-arabic-t1': [['cls1_Arabic_F1P1', 'أحب لغتي – الجزء الأول', 152], ['cls1_Arabic_F1P2', 'أحب لغتي – الجزء الثاني', 176]],
    'g1-english-t1': [['cls1_Class_book_1A', 'Team Together – Class Book 1A', 78], ['cls1_Activity_Book_A1', 'Team Together – Activity Book 1A', 46], ['cls1_Sounds_And_Spelling_book_A1', 'Sounds and Spelling 1A', 96]],
    'g1-math-t1': [['cls1_Math_Tahia_p1', 'الرياضيات – كتاب التهيئة', 92], ['Math Telmith class1 p1', 'الرياضيات – كتاب التلميذ', 62], ['Math nashat class1 p1', 'الرياضيات – كتاب النشاط', 78]],
    'g1-science-t1': [['ScienceTahia class1 p1', 'العلوم – كتاب التلميذ', 54], ['Science Nashat class1 p1', 'العلوم – كتاب النشاط', 98]],
    'g1-identity-t1': [['cls1_Identity_Citizenship_P1', 'الهوية والمواطنة', 90]],
    'g1-it-t1': [['cls1_IT_p1', 'عالمي الرقمي', 115]],
  };
  const scanList = key => (scans[key] || []).map(([id, t, n]) => ({ id, t, n, g: +key.match(/^g(\d+)/)[1], base: MOE + key.match(/^g(\d+)/)[1] + '/' + encodeURIComponent(id) + '/', key }));
  const scanById = id => { for (const k in scans) { const f = scanList(k).find(b => b.id === id); if (f) return f; } return null; };
  const cover = key => { const L = scanList(key); if (!L.length) return ''; const m = L.find(b => !/نشاط|تهيئة|Activity|Sounds/.test(b.t)) || L[0]; return m.base + 'files/mobile/1.jpg'; };
  const TERMS = ['الفصل الدراسي الأول', 'الفصل الدراسي الثاني'];
  const icon = (id, cls = '') => S[id].i ? `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${S[id].i}</svg>` : `<span class="${cls} tx" aria-hidden="true">${S[id].g}</span>`;
  const ready = () => Object.entries(books).flatMap(([k, b]) => { const [, g, s, t] = k.match(/^g(\d+)-([a-z]+)-t(\d)$/); return b.units.flatMap(u => u.lessons).filter(l => l.href).map(l => ({ ...l, g: +g, s, term: +t, book: b.title })); });
  return { S, grades, subjectName, books, TERMS, icon, ready, scans, scanList, scanById, cover };
})();
