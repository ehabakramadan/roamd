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
      { month: 'Jan', monthAr: 'يناير', city: 'Marrakech & Agafay Desert', cityAr: 'مراكش وصحراء أغافاي', avgC: '20°C', bestFor: 'Crisp winter sun, riads & snow-capped Atlas views', bestForAr: 'شمس الشتاء الدافئة والرياض وإطلالة ثلوج الأطلس', est3nEgp: 54000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/35/%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg/1280px-%22Ein_lebendiger_Ort%2C_der_von_Touristen_und_Einheimischen_gleicherma%C3%9Fen_gesch%C3%A4tzt_wird%22._08.jpg' },
      { month: 'Feb', monthAr: 'فبراير', city: 'Tafraoute & Anti-Atlas', cityAr: 'تافراوت وجبال الأطلس الصغير', avgC: '21°C', bestFor: 'Almond Blossom Festival & pink granite valleys', bestForAr: 'موسم أزهار اللوز والوديان الوردية الهادئة', est3nEgp: 42000, wifi: '8.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Panorama_Djebel_el_Kest.jpg/1280px-Panorama_Djebel_el_Kest.jpg' },
      { month: 'Mar', monthAr: 'مارس', city: 'Fes & Meknes', cityAr: 'فاس ومكناس', avgC: '22°C', bestFor: 'Ancient medinas, artisan tanneries & cool spring', bestForAr: 'المدن العتيقة والحرف اليدوية وربيع معتدل', est3nEgp: 45000, wifi: '8.8/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0d/Bab_Bou_Jeloud_Frame_Minaret_Fes_Nov25_A7CR_09127-8_HDR3.jpg/1280px-Bab_Bou_Jeloud_Frame_Minaret_Fes_Nov25_A7CR_09127-8_HDR3.jpg' },
      { month: 'Apr', monthAr: 'أبريل', city: 'Chefchaouen (The Blue Pearl)', cityAr: 'شفشاون (اللؤلؤة الزرقاء)', avgC: '21°C', bestFor: 'Blue alleys, Rif Mountain waterfalls & mild breezes', bestForAr: 'الأزقة الزرقاء وشلالات جبال الريف والجو الربيعي', est3nEgp: 46000, wifi: '8.7/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg/1280px-Chefchaouen-the-blue-city-of-morocco-with-palm-trees-and-the-mountain-view-in-the-backrgound.jpg' },
      { month: 'May', monthAr: 'مايو', city: 'Dades Valley & Rose Oasis', cityAr: 'وادي دادس وقلعة مكونة', avgC: '24°C', bestFor: 'Valley of Roses harvest & dramatic gorges', bestForAr: 'موسم حصاد الورود والمضايق الجبلية الساحرة', est3nEgp: 44000, wifi: '8.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/17/%22Spektakul%C3%A4re_Haarnadelkurven%22._04.jpg/1280px-%22Spektakul%C3%A4re_Haarnadelkurven%22._04.jpg' },
      { month: 'Jun', monthAr: 'يونيو', city: 'Essaouira Atlantic Coast', cityAr: 'الصويرة وساحل الأطلسي', avgC: '24°C', bestFor: 'Breezy ocean ramparts, seafood & Gnaoua music', bestForAr: 'نسمة المحيط الأطلسي والمأكولات البحرية ومهرجان كناوة', est3nEgp: 48000, wifi: '9.1/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/65/%22Ein_bemerkenswertes_historisches_Denkmal%22._16.jpg/1280px-%22Ein_bemerkenswertes_historisches_Denkmal%22._16.jpg' },
      { month: 'Jul', monthAr: 'يوليو', city: 'Tangier & Asilah', cityAr: 'طنجة وأصيلة', avgC: '27°C', bestFor: 'Mediterranean-meets-Atlantic coast & whitewashed art town', bestForAr: 'تلاقي المتوسط والأطلسي وفنون مدينة أصيلة الساحلية', est3nEgp: 52000, wifi: '9.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Tanger_cor.jpg/1280px-Tanger_cor.jpg' },
      { month: 'Aug', monthAr: 'أغسطس', city: 'Ifrane & Middle Atlas Cedar Lakes', cityAr: 'إفران وغابات الأرز بالأطلس المتوسط', avgC: '24°C', bestFor: 'Cool alpine cedar forests escaping August heat', bestForAr: 'غابات الأرز الباردة والهروب من حر أغسطس', est3nEgp: 47000, wifi: '8.8/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/40/Fes_to_Merzouga_%2855322835409%29.jpg/1280px-Fes_to_Merzouga_%2855322835409%29.jpg' },
      { month: 'Sep', monthAr: 'سبتمبر', city: 'Taghazout & Agadir Bay', cityAr: 'تغازوت وخليج أكادير', avgC: '26°C', bestFor: 'Golden Atlantic surf beaches & calm coastal resorts', bestForAr: 'شواطئ الأطلسي الذهبية والمنتجعات الساحلية الهادئة', est3nEgp: 50000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/42/Taghazout_%2854959952205%29.jpg/1280px-Taghazout_%2854959952205%29.jpg' },
      { month: 'Oct', monthAr: 'أكتوبر', city: 'Merzouga & Erg Chebbi Sahara', cityAr: 'مرزوكة وكثبان الصحراء الكبرى', avgC: '25°C', bestFor: 'Golden Sahara dunes, camel treks & luxury star camps', bestForAr: 'الكثبان الذهبية ومخيمات النجوم الفاخرة في أفضل جو', est3nEgp: 58000, wifi: '7.5/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/Merzouga_Dunes_2011.jpg/1280px-Merzouga_Dunes_2011.jpg' },
      { month: 'Nov', monthAr: 'نوفمبر', city: 'Ouarzazate & Aït Benhaddou', cityAr: 'ورزازات وقصر آيت بن حدو', avgC: '21°C', bestFor: 'Cinema kasbahs, palm groves & calm autumn light', bestForAr: 'قصور السينما التاريخية وواحات النخيل في ضوء الخريف', est3nEgp: 46000, wifi: '8.4/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d5/Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg/1280px-Ksar_A%C3%AFt_Benhaddou%2C_Marocco_%28%D8%A3%D9%8A%D8%AA_%D8%A8%D9%86_%D8%AD%D8%AF%D9%88%D8%8C_%D8%A7%D9%84%D9%85%D8%BA%D8%B1%D8%A8%2C_%E2%B4%B0%E2%B5%A2%E2%B5%9C_%E2%B5%83%E2%B4%B0%E2%B4%B7%E2%B4%B7%E2%B5%93%29.jpg' },
      { month: 'Dec', monthAr: 'ديسمبر', city: 'Rabat & Casablanca Heritage', cityAr: 'الرباط والدار البيضاء', avgC: '19°C', bestFor: 'Coastal palaces, Hassan II Mosque & winter cafés', bestForAr: 'القصور الساحلية ومسجد الحسن الثاني ومقاهي الشتاء', est3nEgp: 52000, wifi: '9.4/10', photo: 'https://thumb.wikimedia.org/wikipedia/en/thumb/c/ce/Hassan_II_mosque%2C_Casablanca_2.jpg/1280px-Hassan_II_mosque%2C_Casablanca_2.jpg' },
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
      { month: 'Jan', monthAr: 'يناير', city: 'Arachova & Mount Parnassus', cityAr: 'أراخوفا وجبل بارناسوس', avgC: '7°C', bestFor: 'Alpine stone village, Delphi oracle & cozy fireplaces', bestForAr: 'قرية حجرية جبلية ومعبد دلفي وأجواء شتوية دافئة', est3nEgp: 52000, wifi: '9.1/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5c/GR-arachova.jpg/1280px-GR-arachova.jpg' },
      { month: 'Feb', monthAr: 'فبراير', city: 'Thessaloniki & Meteora', cityAr: 'سالونيك وميتيورا', avgC: '11°C', bestFor: 'Clifftop monasteries, vibrant food scene & calm cafes', bestForAr: 'أديرة فوق القمم الصخرية وأشهر مطاعم اليونان', est3nEgp: 49000, wifi: '9.5/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Meteora%27s_monastery_2.jpg/1280px-Meteora%27s_monastery_2.jpg' },
      { month: 'Mar', monthAr: 'مارس', city: 'Nafplio & Peloponnese', cityAr: 'نافبليو وشبه جزيرة البيلوبونيز', avgC: '16°C', bestFor: 'Venetian seaside old town, citrus groves & mild walks', bestForAr: 'بلدة ساحلية تاريخية وبساتين برتقال وجو معتدل', est3nEgp: 51000, wifi: '9.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ab/%CE%94%CE%B7%CE%BC%CE%B1%CF%81%CF%87%CE%B5%CE%AF%CE%BF_%CE%9D%CE%B1%CF%85%CF%80%CE%BB%CE%AF%CE%BF%CF%85%2C_Nafplio_Town_Hall.jpg/1280px-%CE%94%CE%B7%CE%BC%CE%B1%CF%81%CF%87%CE%B5%CE%AF%CE%BF_%CE%9D%CE%B1%CF%85%CF%80%CE%BB%CE%AF%CE%BF%CF%85%2C_Nafplio_Town_Hall.jpg' },
      { month: 'Apr', monthAr: 'أبريل', city: 'Athens & Hydra Island', cityAr: 'أثينا وجزيرة هيدرا', avgC: '20°C', bestFor: 'Acropolis without crowds, car-free harbor & spring sun', bestForAr: 'الأكروبوليس بدون زحام وميناء هيدرا الهادئ في الربيع', est3nEgp: 56000, wifi: '9.5/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2c/1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg/1280px-1029_Acropolis_of_Athens_in_Greece_at_night_Photo_by_Giles_Laurent.jpg' },
      { month: 'May', monthAr: 'مايو', city: 'Santorini & Folegandros', cityAr: 'سانتوريني وفوليغاندروس', avgC: '23°C', bestFor: 'Iconic caldera sunsets at 35% lower pre-summer rates', bestForAr: 'غروب سانتوريني الشهير بأسعار أقل ٣٥٪ قبل زحمة الصيف', est3nEgp: 64000, wifi: '9.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Oia_sunset_-_panoramio_%282%29.jpg/1280px-Oia_sunset_-_panoramio_%282%29.jpg' },
      { month: 'Jun', monthAr: 'يونيو', city: 'Crete (Chania & Elounda)', cityAr: 'كريت (خانيا وإيلوندا)', avgC: '27°C', bestFor: 'Family villas, turquoise lagoons & olive farm dining', bestForAr: 'فيلات عائلية وبحيرات فيروزية ومزارع الزيتون', est3nEgp: 62000, wifi: '9.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Aerial_view_of_the_Old_Venetian_Harbour_in_Chania%2C_Greece.jpg/1280px-Aerial_view_of_the_Old_Venetian_Harbour_in_Chania%2C_Greece.jpg' },
      { month: 'Jul', monthAr: 'يوليو', city: 'Corfu & Ionian Emerald Bays', cityAr: 'كورفو وخلجان البحر الأيوني', avgC: '29°C', bestFor: 'Shaded cypress beaches, Venetian forts & breezy bays', bestForAr: 'شواطئ خضراء مظللة وقلاع فينيسية ونسيم بحري لطيف', est3nEgp: 66000, wifi: '9.1/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Pontikonisi.jpg/1280px-Pontikonisi.jpg' },
      { month: 'Aug', monthAr: 'أغسطس', city: 'Lefkada & Kefalonia', cityAr: 'ليفكادا وكيفالونيا', avgC: '29°C', bestFor: 'Electric-blue Ionian coves & lush mountain villages', bestForAr: 'خلجان فيروزية مبهرة وقرى جبلية بعيدة عن زحام ميكونوس', est3nEgp: 68000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Lefkada-2007.JPG/1280px-Lefkada-2007.JPG' },
      { month: 'Sep', monthAr: 'سبتمبر', city: 'Milos, Paros & Naxos', cityAr: 'ميلوس وباروس وناكسوس', avgC: '26°C', bestFor: 'Warmest Aegean sea & 30% lower rates than August', bestForAr: 'أدفأ مياه بحر إيجة بأسعار أقل ٣٠٪ من أغسطس', est3nEgp: 63000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Chora_Milos.jpg/1280px-Chora_Milos.jpg' },
      { month: 'Oct', monthAr: 'أكتوبر', city: 'Rhodes & Symi Island', cityAr: 'رودس وجزيرة سيمي', avgC: '23°C', bestFor: 'Medieval Old Town, warm Dodecanese sea & pastel harbors', bestForAr: 'المدينة القديمة التاريخية ومياه دافئة وميناء سيمي الملون', est3nEgp: 58000, wifi: '9.3/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2e/Rhodes_sentinel2_%28cropped%29.jpg/1280px-Rhodes_sentinel2_%28cropped%29.jpg' },
      { month: 'Nov', monthAr: 'نوفمبر', city: 'Zagori Stone Villages & Ioannina', cityAr: 'قرى زاغوري الحجرية ويوانينا', avgC: '13°C', bestFor: 'Autumn foliage, arched stone bridges & mountain pies', bestForAr: 'ألوان الخريف والجسور الحجرية التاريخية والطبيعة الجبلية', est3nEgp: 48000, wifi: '8.9/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d2/%CE%93%CE%B5%CF%86%CF%85%CF%81%CE%B9_%CE%9A%CE%BF%CE%BA%CE%BA%CE%BF%CF%81%CE%B7.jpg/1280px-%CE%93%CE%B5%CF%86%CF%85%CF%81%CE%B9_%CE%9A%CE%BF%CE%BA%CE%BA%CE%BF%CF%81%CE%B7.jpg' },
      { month: 'Dec', monthAr: 'ديسمبر', city: 'Athens Riviera & Festive Plaka', cityAr: 'ريفيرا أثينا وحي بلاكا الشتوي', avgC: '14°C', bestFor: 'Mild winter sun, museums without queues & seaside cafes', bestForAr: 'شمس شتوية دافئة ومتاحف بدون طوابير ومقاهي البحر', est3nEgp: 52000, wifi: '9.6/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Carrer_del_barri_de_Plaka%2C_Atenes.JPG/1280px-Carrer_del_barri_de_Plaka%2C_Atenes.JPG' },
    ]
  },
  turkey: {
    id: 'turkey',
    flag: '🇹🇷',
    nameEn: 'Turkey',
    nameAr: 'تركيا',
    seasonTagEn: 'Season Pack · Full 12-Month Edition',
    seasonTagAr: 'باقة تركيا · خطة ١٢ شهر كاملة',
    heroPhoto: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg',
    heroHeadlineEn: 'Where Bosphorus mornings meet turquoise bays.',
    heroHeadlineAr: 'من إشراقة البوسفور لفيروز الريفيرا وجبال الشمال.',
    heroSubEn: 'From Uludağ winter snow and April tulips in Istanbul to Black Sea highlands in July and Cappadocia balloons in October—every month timed right.',
    heroSubAr: 'من ثلوج أولوداغ وبورصة في الشتاء وتوليب إسطنبول في أبريل لمرتفعات طرابزون في الصيف وبالونات كابادوكيا في أكتوبر.',
    vars: {
      '--bg-canvas': '#FAF7F5',
      '--bg-tint': '#F3E9E6',
      '--ink': '#1F1817',
      '--accent': '#B91C1C',      // Ottoman Tulip Crimson
      '--accent-soft': '#FEF2F2',
      '--secondary': '#0F766E',   // Bosphorus Turquoise
      '--gold': '#B45309',        // Grand Bazaar Gold
    },
    patternSvg: `<svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg"><path d="M40 8 Q56 26 40 48 Q24 26 40 8 Z" fill="none" stroke="#B91C1C" stroke-width="0.7" opacity="0.11"/></svg>`,
    highlights: [
      { month: 'Jan', monthAr: 'يناير', city: 'Bursa & Uludağ Snow Retreat', cityAr: 'بورصة وجبل أولوداغ الثلجي', avgC: '4°C', bestFor: 'Cable car snow peaks, thermal spas & Iskender kebab', bestForAr: 'تلفريك القمم الثلجية والينابيع الساخنة وإسكندر كباب', est3nEgp: 48000, wifi: '9.1/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Uluda%C4%9F_-_Olympos_Misios.jpg/1280px-Uluda%C4%9F_-_Olympos_Misios.jpg' },
      { month: 'Feb', monthAr: 'فبراير', city: 'Cappadocia Winter Balloons', cityAr: 'كابادوكيا والبالون الشتوي', avgC: '6°C', bestFor: 'Snow-dusted fairy chimneys & cozy cave suites', bestForAr: 'المداخن الثلجية وفنادق الكهوف الدافئة بأسعار مميزة', est3nEgp: 52000, wifi: '8.9/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/59/Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg/1280px-Cappadocia_balloon_trip%2C_Ortahisar_Castle_%2811893715185%29.jpg' },
      { month: 'Mar', monthAr: 'مارس', city: 'Sapanca & Abant Lake', cityAr: 'صبنجة وبحيرة أبانت', avgC: '13°C', bestFor: 'Peaceful lakeside wooden bungalows near Istanbul', bestForAr: 'أكواخ خشبية هادئة على البحيرة قريبة من إسطنبول', est3nEgp: 46000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/TR_Sakarya_asv2021-10_img01_Lake_Sapanca_airview.jpg/1280px-TR_Sakarya_asv2021-10_img01_Lake_Sapanca_airview.jpg' },
      { month: 'Apr', monthAr: 'أبريل', city: 'Istanbul Tulip Season', cityAr: 'إسطنبول وموسم التوليب', avgC: '17°C', bestFor: 'Emirgan Park tulips, Bosphorus ferries & mild walks', bestForAr: 'حديقة أميرجان بالتوليب وجولات البوسفور في أجمل ربيع', est3nEgp: 56000, wifi: '9.6/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Hagia_Sophia_%28228968325%29.jpeg/1280px-Hagia_Sophia_%28228968325%29.jpeg' },
      { month: 'May', monthAr: 'مايو', city: 'Antalya & Kaş Turquoise Coast', cityAr: 'أنطاليا وكاش وساحل الفيروز', avgC: '25°C', bestFor: 'Warm Mediterranean bays before July humidity', bestForAr: 'شواطئ المتوسط الدافئة قبل حر وزحام يوليو', est3nEgp: 54000, wifi: '9.3/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/7/73/Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg/1280px-Falezlerden_Antalya_Konyaalt%C4%B1_Plaj%C4%B1na_do%C4%9Fru_bir_g%C3%B6r%C3%BCn%C3%BCm.jpg' },
      { month: 'Jun', monthAr: 'يونيو', city: 'Fethiye, Ölüdeniz & Göcek', cityAr: 'فتحية وأولودينيز وجوجك', avgC: '28°C', bestFor: 'Blue Lagoon yachting & calm pine-lined coves', bestForAr: 'رحلات اليخوت في اللاجون الأزرق والخلجان الصافية', est3nEgp: 60000, wifi: '9.1/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Fethiye_Town_in_Daylight_%28cropped%29.jpg/1280px-Fethiye_Town_in_Daylight_%28cropped%29.jpg' },
      { month: 'Jul', monthAr: 'يوليو', city: 'Trabzon & Uzungöl Highlands', cityAr: 'طرابزون وأوزنجول (الشمال الأخضر)', avgC: '22°C', bestFor: 'Cool misty green mountains escaping summer heat', bestForAr: 'المرتفعات الخضراء والضباب البارد هرباً من حر الصيف', est3nEgp: 55000, wifi: '8.7/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Uzung%C3%B6l%2C_Trabzon.jpg/1280px-Uzung%C3%B6l%2C_Trabzon.jpg' },
      { month: 'Aug', monthAr: 'أغسطس', city: 'Rize & Ayder Alpine Plateau', cityAr: 'ريزا وهضبة أيدر وشلالاتها', avgC: '21°C', bestFor: 'Tea plantations, waterfalls & alpine wooden lodges', bestForAr: 'مزارع الشاي والشلالات والأكواخ الجبلية الباردة', est3nEgp: 54000, wifi: '8.5/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Ayder_Yaylasi_%40_Rize-Turkey.JPG/1280px-Ayder_Yaylasi_%40_Rize-Turkey.JPG' },
      { month: 'Sep', monthAr: 'سبتمبر', city: 'Bodrum & Alaçatı (Çeşme)', cityAr: 'بودروم وألاتشاتي (تشيشمي)', avgC: '26°C', bestFor: 'Stone boutique towns & warm Aegean sea without crowds', bestForAr: 'البيوت الحجرية الأنيقة وبحر إيجة الدافئ بدون زحام', est3nEgp: 62000, wifi: '9.4/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Sunset_over_Bodrum_I.jpg/1280px-Sunset_over_Bodrum_I.jpg' },
      { month: 'Oct', monthAr: 'أكتوبر', city: 'Cappadocia Golden Autumn', cityAr: 'كابادوكيا في ذروة الخريف', avgC: '19°C', bestFor: 'Clear sunrise balloon skies & red valley sunsets', bestForAr: 'أصفى سماء لطيران البالون عند الشروق ووديان الخريف', est3nEgp: 58000, wifi: '9.0/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/G%C3%B6reme_town_and_valley_2015.JPG/1280px-G%C3%B6reme_town_and_valley_2015.JPG' },
      { month: 'Nov', monthAr: 'نوفمبر', city: 'Izmir, Ephesus & Pamukkale', cityAr: 'إزمير وأفسس وباموكالي', avgC: '17°C', bestFor: 'Ancient Roman cities & warm travertine thermal pools', bestForAr: 'الآثار الرومانية وينابيع باموكالي البيضاء الدافئة', est3nEgp: 49000, wifi: '9.2/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5d/Pamukkale%2C_Denizli_2026_68.jpg/1280px-Pamukkale%2C_Denizli_2026_68.jpg' },
      { month: 'Dec', monthAr: 'ديسمبر', city: 'Istanbul Winter & Grand Bazaar', cityAr: 'إسطنبول الشتوية والبازار الكبير', avgC: '10°C', bestFor: 'Hot salep by the Bosphorus, shopping & historic hammams', bestForAr: 'السحلب الساخن على البوسفور والتسوق والحمامات التاريخية', est3nEgp: 52000, wifi: '9.6/10', photo: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/d/de/Istanbul_asv2021-11_img41_Grand_Bazaar.jpg/1280px-Istanbul_asv2021-11_img41_Grand_Bazaar.jpg' },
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
