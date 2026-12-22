// Roamd — Dynamic Country & City Cultural Themes + Global Seasonal Country Packs (EN & Egyptian AR)

window.ROAMD_COUNTRY_THEMES = {
  egypt: {
    id: 'egypt',
    flag: '🇪🇬',
    nameEn: 'Egypt',
    nameAr: 'مصر',
    seasonTagEn: 'Season 01 · Full 12-Month Pilot',
    seasonTagAr: 'الموسم الأول · خطة ١٢ شهر كاملة',
    heroPhoto: '/images/ep01-luxor.jpg',
    heroHeadlineEn: 'Roam the world, in season.',
    heroHeadlineAr: 'لف العالم في أجمل مواسمه.',
    heroSubEn: 'More than a travel planner—your personal journal to plan every trip in season, log your own photos, videos, tickets & dishes on the spot, and turn your journeys into a movie.',
    heroSubAr: 'أكتر من مجرد مخطط رحلات — منصتك الشخصية لتخطيط رحلاتك في أجمل مواسمها، وتوثيق صورك وتذاكرك ومذكراتك لحظة بلحظة، وتحويلها لفيلم وحكاية.',
    vars: {
      '--bg-canvas': '#FAF7F2',
      '--bg-tint': '#F3ECE1',
      '--ink': '#1B1917',
      '--accent': '#B8502D',      // Warm Nile Terracotta
      '--accent-soft': '#FDF2EC',
      '--secondary': '#0F766E',   // Red Sea / Oasis Teal
      '--gold': '#B78338',        // Sandstone Gold
    },
    patternSvg: `<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M40 4 L76 40 L40 76 L4 40 Z" fill="none" stroke="#B78338" stroke-width="0.7" opacity="0.14"/><circle cx="40" cy="40" r="10" fill="none" stroke="#B8502D" stroke-width="0.6" opacity="0.1"/></svg>`,
  },
  morocco: {
    id: 'morocco',
    flag: '🇲🇦',
    nameEn: 'Morocco',
    nameAr: 'المغرب',
    seasonTagEn: 'Season Pack · North Africa Edition',
    seasonTagAr: 'باقة المغرب · شمال أفريقيا',
    heroPhoto: '/images/country-morocco.jpg',
    heroHeadlineEn: 'Courtyards, Atlas peaks & Atlantic winds.',
    heroHeadlineAr: 'سحر الرياض وجبال الأطلس وساحل الأطلسي.',
    heroSubEn: 'From Marrakech riads in crisp winter to Chefchaouen in spring and Essaouira in summer—timed to Morocco’s perfect seasons and boutique rates.',
    heroSubAr: 'من مراكش والرياض في الشتاء الدافي لشفشاون في الربيع والصويرة في الصيف — متوزعة على أحلى مواسم المغرب.',
    vars: {
      '--bg-canvas': '#FBF6F0',
      '--bg-tint': '#F4E8DC',
      '--ink': '#1F1715',
      '--accent': '#B8432E',      // Marrakech Terracotta
      '--accent-soft': '#FCEEEB',
      '--secondary': '#0D6E5B',   // Zellige Emerald
      '--gold': '#C28B32',        // Brass Lantern Gold
    },
    patternSvg: `<svg width="72" height="72" viewBox="0 0 72 72" xmlns="http://www.w3.org/2000/svg"><path d="M36 0 L44 28 L72 36 L44 44 L36 72 L28 44 L0 36 L28 28 Z" fill="none" stroke="#0D6E5B" stroke-width="0.7" opacity="0.13"/></svg>`,
    highlights: [
      { month: 'Jan–Feb', city: 'Marrakech & Agafay Desert', avgC: '20°C', bestFor: 'Riads, souks & Atlas snow views', est3nEgp: 54000, wifi: '9.0/10', photo: '/images/country-morocco.jpg' },
      { month: 'Mar–Apr', city: 'Fes & Chefchaouen (Blue Pearl)', avgC: '22°C', bestFor: 'Historic medinas, crafts & spring valleys', est3nEgp: 46000, wifi: '8.7/10', photo: '/images/country-morocco.jpg' },
      { month: 'Jun–Aug', city: 'Essaouira & Tangier Coast', avgC: '25°C', bestFor: 'Breezy Atlantic escape from summer heat', est3nEgp: 49000, wifi: '9.1/10', photo: '/images/country-morocco.jpg' },
      { month: 'Oct–Nov', city: 'Merzouga & Dades Valley', avgC: '23°C', bestFor: 'Golden Sahara dunes & luxury desert camps', est3nEgp: 58000, wifi: '7.4/10', photo: '/images/country-morocco.jpg' },
    ]
  },
  greece: {
    id: 'greece',
    flag: '🇬🇷',
    nameEn: 'Greece',
    nameAr: 'اليونان',
    seasonTagEn: 'Season Pack · Mediterranean Edition',
    seasonTagAr: 'باقة اليونان · البحر المتوسط',
    heroPhoto: '/images/country-greece.jpg',
    heroHeadlineEn: 'Aegean blues, lived beyond the crowds.',
    heroHeadlineAr: 'زرقة إيجة والجزر اليونانية في أروق مواسمها.',
    heroSubEn: 'Skip August peak crowds—discover Crete, Milos, Rhodes, and Athens in golden shoulder months with 35% lower villa rates and fast island fiber.',
    heroSubAr: 'ابعد عن زحمة وأسعار أغسطس — استمتع بكريت وميلوس ورودس وأثينا في أجمل شهور السنة بأسعار أقل بـ ٣٥٪.',
    vars: {
      '--bg-canvas': '#F7FAFC',
      '--bg-tint': '#EBF3FA',
      '--ink': '#0F172A',
      '--accent': '#1D4ED8',      // Cycladic Cobalt Blue
      '--accent-soft': '#EFF6FF',
      '--secondary': '#0E7490',   // Aegean Cyan
      '--gold': '#4D7C0F',        // Olive Grove Green
    },
    patternSvg: `<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M0 40 Q20 24 40 40 T80 40" fill="none" stroke="#1D4ED8" stroke-width="0.8" opacity="0.11"/></svg>`,
    highlights: [
      { month: 'Apr–May', city: 'Athens, Hydra & Peloponnese', avgC: '23°C', bestFor: 'Acropolis without crowds & spring tavernas', est3nEgp: 56000, wifi: '9.5/10', photo: '/images/country-greece.jpg' },
      { month: 'Jun', city: 'Crete (Chania & Elounda)', avgC: '27°C', bestFor: 'Family villas, turquoise lagoons & olive farms', est3nEgp: 62000, wifi: '9.2/10', photo: '/images/country-greece.jpg' },
      { month: 'Sep', city: 'Milos, Paros & Naxos', avgC: '26°C', bestFor: 'Warmest Aegean sea & 30% lower rates than Aug', est3nEgp: 65000, wifi: '9.0/10', photo: '/images/country-greece.jpg' },
      { month: 'Oct', city: 'Rhodes & Santorini Autumn', avgC: '23°C', bestFor: 'Medieval Old Town & calm caldera sunsets', est3nEgp: 58000, wifi: '9.3/10', photo: '/images/country-greece.jpg' },
    ]
  },
  italy: {
    id: 'italy',
    flag: '🇮🇹',
    nameEn: 'Italy',
    nameAr: 'إيطاليا',
    seasonTagEn: 'Season Pack · European Edition',
    seasonTagAr: 'باقة إيطاليا · أوروبا',
    heroPhoto: '/images/country-italy.jpg',
    heroHeadlineEn: 'La dolce vita, timed to perfection.',
    heroHeadlineAr: 'جمال إيطاليا من أمالفي لتوسكانا في أحلى وقت.',
    heroSubEn: 'From Tuscany’s spring hills and Amalfi’s June cliffs to Rome’s golden October and Dolomites winter retreats—curated for remote work & family.',
    heroSubAr: 'من تلال توسكانا في الربيع وساحل أمالفي في يونيو لروما في أكتوبر — رحلات عائلية مريحة ومناسبة للشغل أونلاين.',
    vars: {
      '--bg-canvas': '#FAF8F3',
      '--bg-tint': '#F1EDE2',
      '--ink': '#231F1D',
      '--accent': '#B45309',      // Siena Terracotta Ochre
      '--accent-soft': '#FEF3C7',
      '--secondary': '#3F6212',   // Tuscan Cypress Olive
      '--gold': '#9A3412',        // Espresso Terracotta
    },
    patternSvg: `<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M10 70 V34 A30 30 0 0 1 70 34 V70" fill="none" stroke="#B45309" stroke-width="0.7" opacity="0.11"/></svg>`,
    highlights: [
      { month: 'Apr–May', city: 'Tuscany (Florence & Val d’Orcia)', avgC: '21°C', bestFor: 'Vineyard villas, Renaissance art & family cooking', est3nEgp: 74000, wifi: '9.3/10', photo: '/images/country-italy.jpg' },
      { month: 'Jun', city: 'Amalfi Coast & Capri', avgC: '26°C', bestFor: 'Lemon groves, cliffside ferries before July peak', est3nEgp: 88000, wifi: '9.0/10', photo: '/images/country-italy.jpg' },
      { month: 'Sep–Oct', city: 'Rome, Sicily & Lake Como', avgC: '22°C', bestFor: 'Golden autumn light, history & harvest dining', est3nEgp: 72000, wifi: '9.5/10', photo: '/images/country-italy.jpg' },
      { month: 'Dec', city: 'Dolomites & Milan Winter', avgC: '5°C', bestFor: 'Alpine chalets, Christmas markets & cozy fires', est3nEgp: 84000, wifi: '9.4/10', photo: '/images/country-italy.jpg' },
    ]
  }
};

// Subtle city-level color soul when inspecting an Egyptian destination inside Trip Planner
window.ROAMD_CITY_ACCENTS = {
  'ep-01-luxor-aswan': { accent: '#B45309', label: 'Sandstone Gold', labelAr: 'ذهب الحجر الرملي' },
  'ep-02-siwa': { accent: '#0E7490', label: 'Salt-Lake Turquoise', labelAr: 'فيروز بحيرات الملح' },
  'ep-03-historic-cairo': { accent: '#9A3412', label: 'Lantern Amber', labelAr: 'كهرمان الفوانيس' },
  'ep-04-fayoum': { accent: '#0F766E', label: 'Oasis Palm', labelAr: 'أخضر نخيل الواحة' },
  'ep-05-south-sinai': { accent: '#C2410C', label: 'Sinai Granite', labelAr: 'جرانيت جبال سيناء' },
  'ep-06-red-sea': { accent: '#0284C7', label: 'Lagoon Azure', labelAr: 'أزرق اللاجون' },
  'ep-07-north-coast': { accent: '#0891B2', label: 'Mediterranean Aqua', labelAr: 'فيروز المتوسط' },
  'ep-08-alexandria': { accent: '#1D4ED8', label: 'Harbor Cobalt', labelAr: 'أزرق الميناء' },
  'ep-09-marsa-alam': { accent: '#0D9488', label: 'Coral Reef Teal', labelAr: 'تركواز الشعاب المرجانية' },
  'ep-10-giza-saqqara': { accent: '#A16207', label: 'Plateau Ochre', labelAr: 'أصفر الهضبة الذهبي' },
  'ep-11-white-desert': { accent: '#334155', label: 'Starlight Indigo', labelAr: 'نيلي سماء النجوم' },
  'ep-12-nubia-abu-simbel': { accent: '#2E4A8F', label: 'Nubian Indigo', labelAr: 'أزرق النوبة الأصيل' },
};
