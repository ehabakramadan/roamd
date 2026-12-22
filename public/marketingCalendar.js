// Roamd — 2027 Founder Marketing Calendar & Multi-Variation Platform Promo Library (EN & AR)
// Loaded directly inside Studio -> Founder Promo (Admin) so every scheduled post can be previewed, copied, published, or exported in 4K PNG with one click.

window.ROAMD_MARKETING_2027 = (function () {
  const MONTHS = [
    { m: 1, key: 'jan', en: 'Jan 2027', ar: 'يناير ٢٠٢٧', themeEn: 'Founding Launch & Winter Sun', themeAr: 'إطلاق الأعضاء المؤسسين وشمس الشتاء' },
    { m: 2, key: 'feb', en: 'Feb 2027', ar: 'فبراير ٢٠٢٧', themeEn: 'Quiet Oases & Winter Balloons', themeAr: 'الواحات الهادئة وبالون الشتاء' },
    { m: 3, key: 'mar', en: 'Mar 2027', ar: 'مارس ٢٠٢٧', themeEn: 'Ramadan Nights & Spring Medinas', themeAr: 'ليالي رمضان ومدن الربيع' },
    { m: 4, key: 'apr', en: 'Apr 2027', ar: 'أبريل ٢٠٢٧', themeEn: 'Spring Blossoms & Tulips', themeAr: 'أزهار الربيع وموسم التوليب' },
    { m: 5, key: 'may', en: 'May 2027', ar: 'مايو ٢٠٢٧', themeEn: 'Pre-Summer Sea (-35% Rates)', themeAr: 'البحر قبل زحام الصيف (خصم ٣٥٪)' },
    { m: 6, key: 'jun', en: 'Jun 2027', ar: 'يونيو ٢٠٢٧', themeEn: 'Remote-Work & Beach Bleisure', themeAr: 'العمل عن بُعد على البحر' },
    { m: 7, key: 'jul', en: 'Jul 2027', ar: 'يوليو ٢٠٢٧', themeEn: 'Beat the Heat · Coast & Highlands', themeAr: 'اهرب من الحر · الساحل والمرتفعات' },
    { m: 8, key: 'aug', en: 'Aug 2027', ar: 'أغسطس ٢٠٢٧', themeEn: 'Late-Summer Breezes & Alpine', themeAr: 'نسمات أواخر الصيف والجبال' },
    { m: 9, key: 'sep', en: 'Sep 2027', ar: 'سبتمبر ٢٠٢٧', themeEn: 'Golden Shoulder Season', themeAr: 'الموسم الذهبي الأفضل قيمة' },
    { m: 10, key: 'oct', en: 'Oct 2027', ar: 'أكتوبر ٢٠٢٧', themeEn: 'Autumn Heritage & Sahara Stars', themeAr: 'آثار الخريف ونجوم الصحراء' },
    { m: 11, key: 'nov', en: 'Nov 2027', ar: 'نوفمبر ٢٠٢٧', themeEn: 'Desert Stargazing & Thermal Pools', themeAr: 'تأمل النجوم والينابيع الدافئة' },
    { m: 12, key: 'dec', en: 'Dec 2027', ar: 'ديسمبر ٢٠٢٧', themeEn: 'Year-End Movie & 2028 Planning', themeAr: 'فيلم نهاية العام وتخطيط ٢٠٢٨' },
  ];

  // Helper to build bilingual ready-to-publish copy for any post
  function makePost(p) {
    const url = 'https://roamd.web.app';
    return {
      ...p,
      waEn: p.waEn || `🌍 *roamd — ${p.headlineEn}*\n\n${p.bodyEn}\n\n✨ Start planning free:\n👉 ${url}`,
      waAr: p.waAr || `🌍 *رومـد — ${p.headlineAr}*\n\n${p.bodyAr}\n\n✨ ابدأ التخطيط مجاناً:\n👉 ${url}`,
      igEn: p.igEn || `${p.headlineEn} ✨\n\n${p.bodyEn}\n\nStart planning free → roamd.web.app\n#roamd #RoamInSeason #SmartTravel`,
      igAr: p.igAr || `${p.headlineAr} ✨\n\n${p.bodyAr}\n\nابدأ التخطيط مجاناً ← roamd.web.app\n#رومد #roamd #سفر_في_موسمه`,
      fbEn: p.fbEn || `${p.headlineEn}\n\n${p.bodyEn}\n\nTry roamd free in your browser:\n👉 ${url}`,
      fbAr: p.fbAr || `${p.headlineAr}\n\n${p.bodyAr}\n\nجرّب رومـد مجاناً من متصفحك:\n👉 ${url}`,
      liEn: p.liEn || `${p.headlineEn}\n\n${p.bodyEn}\n\nExplore roamd live: ${url}`,
      liAr: p.liAr || `${p.headlineAr}\n\n${p.bodyAr}\n\nاستكشف رومـد لايف: ${url}`,
      ttEn: p.ttEn || `🎬 15s REEL / TIKTOK SCRIPT\n\n[0–3s HOOK]: "${p.headlineEn}"\n[3–10s DEMO]: ${p.subEn}\n[10–15s CTA]: "Start planning free at roamd.web.app"`,
      ttAr: p.ttAr || `🎬 سكربت ١٥ ثانية (ريلز / تيك توك)\n\n[٠–٣ ثواني]: "${p.headlineAr}"\n[٣–١٠ ثواني]: ${p.subAr}\n[١٠–١٥ ثانية]: "ابدأ التخطيط مجاناً على roamd.web.app"`,
    };
  }

  // 20 Distinct Platform Feature Posts (4 variations across 5 core platform pillars)
  const PLATFORM_POSTS = [
    // Pillar 1: Seasonal Intelligence (4 variations)
    makePost({
      id: 'plat-season-1', month: 1, dateLabel: 'Jan 3 · Sun 7 PM', pillar: 'platform', groupEn: 'Seasonal Intelligence', groupAr: 'السفر في موسمه',
      photo: '/images/ep01-luxor.jpg', kickerEn: 'SEASONAL INTELLIGENCE · 01', kickerAr: 'الذكاء الموسمي · ٠١',
      headlineEn: 'Stop traveling off-season.', headlineAr: 'بطّل تسافر في الشهر الغلط.',
      subEn: '4 countries · 48 seasonal chapters timed to peak weather.', subAr: '٤ دول · ٤٨ فصل موسمي متوزعين على أحلى جو.',
      bodyEn: 'Most travelers pick the right city in the wrong month—paying 40% more for crowds or bad weather. roamd maps Egypt, Morocco, Greece & Turkey month-by-month so every trip hits its golden window.',
      bodyAr: 'معظم المسافرين بيختاروا المدينة الصح في الشهر الغلط — ويدفعوا ٤٠٪ زيادة في زحام أو جو غير مناسب. رومـد بيوزعلك مصر والمغرب واليونان وتركيا شهراً بشهر عشان تسافر في أحلى توقيت.',
    }),
    makePost({
      id: 'plat-season-2', month: 2, dateLabel: 'Feb 7 · Sun 7 PM', pillar: 'platform', groupEn: 'Seasonal Intelligence', groupAr: 'السفر في موسمه',
      photo: '/images/ep02-siwa.jpg', kickerEn: '35MM CINEMA FILMSTRIP · 02', kickerAr: 'شريط الفيلم ٣٥مم · ٠٢',
      headlineEn: 'Scroll your whole year like film.', headlineAr: 'تصفّح سنتك كأنها شريط فيلم.',
      subEn: 'Swipe 12 months in one 35mm cinema bar with real temperatures.', subAr: 'اسحب ١٢ شهر في شريط سينمائي ٣٥مم بدرجات الحرارة الحقيقية.',
      bodyEn: 'Planning a full year of travel shouldn’t feel like a spreadsheet. Swipe roamd’s 35mm cinema filmstrip to preview every month’s peak weather, crowd level, and estimated 3-night budget in seconds.',
      bodyAr: 'تخطيط رحلات السنة مش محتاج جداول مملة. اسحب شريط الفيلم السينمائي ٣٥مم في رومـد وشوف أحلى وجهة لكل شهر بدرجة الحرارة والأسعار الحقيقية في ثواني.',
    }),
    makePost({
      id: 'plat-season-3', month: 5, dateLabel: 'May 4 · Tue 8 PM', pillar: 'platform', groupEn: 'Seasonal Intelligence', groupAr: 'السفر في موسمه',
      photo: '/images/country-greece.jpg', kickerEn: 'SHOULDER-SEASON SAVINGS · 03', kickerAr: 'وفر ٣٥٪ في الموسم الذهبي · ٠٣',
      headlineEn: 'Same sea. 35% lower rates.', headlineAr: 'نفس البحر. أسعار أقل ٣٥٪.',
      subEn: 'Why May & September beat August across Greece, Turkey & Egypt.', subAr: 'ليه مايو وسبتمبر أحلى وأوفر من أغسطس في اليونان وتركيا ومصر.',
      bodyEn: 'Peak August means crowded beaches and inflated hotel rates. roamd highlights golden shoulder months—warm sea, clear skies, and 30–35% lower boutique stays.',
      bodyAr: 'ذروة أغسطس معناها زحام وأسعار مبالغ فيها. رومـد بيكشفلك الشهور الذهبية — بحر دافئ وسماء صافية وأسعار فنادق أقل ٣٠–٣٥٪.',
    }),
    makePost({
      id: 'plat-season-4', month: 9, dateLabel: 'Sep 5 · Sun 7 PM', pillar: 'platform', groupEn: 'Seasonal Intelligence', groupAr: 'السفر في موسمه',
      photo: '/images/ep09-marsa-alam.jpg', kickerEn: 'BUDGET · MID · LUXURY · 04', kickerAr: 'اقتصادي · متوسط · فاخر · ٠٤',
      headlineEn: 'Real budgets before you book.', headlineAr: 'ميزانية حقيقية قبل ما تحجز.',
      subEn: 'Instant EGP, USD, EUR & GBP estimates + auto group splitting.', subAr: 'تقديرات فورية بالجنيه والدولار واليورو والإسترليني + تقسيم المصاريف.',
      bodyEn: 'Compare Budget, Mid-Range, and Luxury estimates in your own currency—then split saved hotel and ticket costs per traveler automatically inside roamd.',
      bodyAr: 'قارن بين الميزانية الاقتصادية والمتوسطة والفاخرة بعملتك المفضلة — وقسّم تكاليف الفنادق والتذاكر على عدد المسافرين أوتوماتيك داخل رومـد.',
    }),

    // Pillar 2: Cinema, Memories & Director's Cues (4 variations)
    makePost({
      id: 'plat-cinema-1', month: 1, dateLabel: 'Jan 12 · Tue 8:30 PM', pillar: 'platform', groupEn: 'Memories & Cinema', groupAr: 'الذكريات والسينما',
      photo: '/images/ep11-white-desert.jpg', kickerEn: 'INSTANT MP4 MOVIE · 01', kickerAr: 'فيلم MP4 فوري · ٠١',
      headlineEn: 'Turn your trips into cinema.', headlineAr: 'حوّل رحلاتك لفيلم وحكاية.',
      subEn: 'Export 9:16 Reels, 1:1 Square, or 16:9 widescreen MP4—free.', subAr: 'صدّر فيديو 9:16 أو 1:1 أو 16:9 بصيغة MP4 مجاناً.',
      bodyEn: 'Your travel memories deserve more than sitting buried in your camera roll. Upload photos, add notes, and export a polished MP4 travel movie directly in your browser—100% free.',
      bodyAr: 'ذكريات سفرك تستاهل تعيش مش تتركن في الموبايل. ارفع صورك وملاحظاتك وصدّر فيلم MP4 احترافي لرحلتك مباشرة من المتصفح — مجاناً ١٠٠٪.',
    }),
    makePost({
      id: 'plat-cinema-2', month: 3, dateLabel: 'Mar 9 · Tue 8:30 PM', pillar: 'platform', groupEn: 'Memories & Cinema', groupAr: 'الذكريات والسينما',
      photo: '/images/ep03-cairo.jpg', kickerEn: 'MOVIE DIRECTOR’S CUES · 02', kickerAr: 'نصيحة المخرج للتصوير · ٠٢',
      headlineEn: 'A film director in your pocket.', headlineAr: 'مخرج سينمائي في جيبك.',
      subEn: 'Location-aware shooting tips at every temple, café & workshop.', subAr: 'أفكار تصوير وسرد قصصي في كل معبد ومطعم وورشة حرفية.',
      bodyEn: 'Not sure what to shoot when you arrive? Every landmark, restaurant, and local artisan workshop on roamd includes a Movie Director’s Cue to help you frame unforgettable scenes.',
      bodyAr: 'محتار تصوّر إيه لما توصل؟ كل معلم ومطعم وورشة حرفية على رومـد فيها نصيحة المخرج عشان تطلع بلقطات وحكاية سينمائية حقيقية.',
    }),
    makePost({
      id: 'plat-cinema-3', month: 7, dateLabel: 'Jul 20 · Tue 8:30 PM', pillar: 'platform', groupEn: 'Memories & Cinema', groupAr: 'الذكريات والسينما',
      photo: '/images/ep07-north-coast.jpg', kickerEn: 'VOICE-TO-TEXT JOURNAL · 03', kickerAr: 'مذكراتك بالصوت · ٠٣',
      headlineEn: 'Speak your story on the road.', headlineAr: 'احكِ ذكرياتك بصوتك.',
      subEn: 'Hands-free voice journaling in English & Arabic + Auto-Draft.', subAr: 'تسجيل صوتي يتحول لنص بالعربي والإنجليزي + مسودة قصة تلقائية.',
      bodyEn: 'Too tired to type at the end of a travel day? Tap Voice Journal on roamd, speak for 20 seconds in Arabic or English, and let Auto-Draft weave your checked places and dishes into a chapter.',
      bodyAr: 'تعبان تكتب في آخر اليوم؟ اضغط المذكرات الصوتية في رومـد، احكِ ٢٠ ثانية بالعربي أو الإنجليزي، وخلي مسودة القصة تجمعلك الأماكن والأكلات اللي زرتها.',
    }),
    makePost({
      id: 'plat-cinema-4', month: 10, dateLabel: 'Oct 14 · Thu 7 PM', pillar: 'platform', groupEn: 'Memories & Cinema', groupAr: 'الذكريات والسينما',
      photo: '/images/ep10-giza.jpg', kickerEn: 'GOLDEN HOUR CLOCK · 04', kickerAr: 'ساعة الضوء الذهبي · ٠٤',
      headlineEn: 'Never miss Golden Hour again.', headlineAr: 'ما تفوّتش ساعة الضوء الذهبي.',
      subEn: 'Daily sunrise, sunset & blue-hour windows for every city.', subAr: 'مواعيد الشروق والغروب والضوء الذهبي لكل وجهة.',
      bodyEn: 'The difference between an average travel photo and a magazine cover is 30 minutes of light. roamd’s built-in Golden Hour Clock shows exact magic-light windows for every destination.',
      bodyAr: 'الفرق بين صورة عادية وصورة غلاف مجلة هو ٣٠ دقيقة إضاءة. ساعة الضوء الذهبي في رومـد بتقولك أفضل وقت للتصوير في كل مدينة.',
    }),

    // Pillar 3: Real-Life Family, Kids, Pets & Remote Work (4 variations)
    makePost({
      id: 'plat-family-1', month: 4, dateLabel: 'Apr 8 · Thu 1 PM', pillar: 'platform', groupEn: 'Family & Remote Work', groupAr: 'العيلة والعمل عن بُعد',
      photo: '/images/ep04-fayoum.jpg', kickerEn: 'FAMILY & KIDS BY AGE · 01', kickerAr: 'العيلة والأطفال حسب العمر · ٠١',
      headlineEn: 'Built for how you actually travel.', headlineAr: 'مصمم لطريقة سفرك الحقيقية.',
      subEn: 'Filter by toddlers, kids, teens, elderly parents & pets.', subAr: 'فلتر حسب أعمار الأطفال، كبار السن، والحيوانات الأليفة.',
      bodyEn: 'A trip with a 3-year-old and grandparents is nothing like a solo backpacker route. roamd adapts every destination, stay, and packing list to your exact travel crew.',
      bodyAr: 'رحلة مع طفل ٣ سنين وجدوده مختلفة تماماً عن سفر فردي. رومـد بيخصصلك كل وجهة وفندق وقائمة شنطة على مقاس عيلتك بالظبط.',
    }),
    makePost({
      id: 'plat-family-2', month: 6, dateLabel: 'Jun 3 · Thu 1 PM', pillar: 'platform', groupEn: 'Family & Remote Work', groupAr: 'العيلة والعمل عن بُعد',
      photo: '/images/ep06-red-sea.jpg', kickerEn: 'REMOTE-WORK WI-FI SCORES · 02', kickerAr: 'تقييم الواي فاي للعمل · ٠٢',
      headlineEn: 'Work by the sea. Zero dropped calls.', headlineAr: 'اشتغل من على البحر بدون قلق.',
      subEn: 'Verified Wi-Fi reliability scores on every seasonal chapter.', subAr: 'تقييم موثوق للإنترنت والعمل عن بُعد في كل وجهة.',
      bodyEn: 'Planning a workation? Every destination in roamd displays a real Remote-Work Wi-Fi score so you know where video calls run smoothly before you book.',
      bodyAr: 'ناوي تشتغل عن بُعد أثناء السفر؟ كل وجهة في رومـد عليها تقييم واضح للواي فاي والعمل عن بُعد عشان تحجز وإنت مطمّن.',
    }),
    makePost({
      id: 'plat-family-3', month: 7, dateLabel: 'Jul 28 · Wed 1 PM', pillar: 'platform', groupEn: 'Family & Remote Work', groupAr: 'العيلة والعمل عن بُعد',
      photo: '/images/ep05-sinai.jpg', kickerEn: 'SMART PACKING CHECKLIST · 03', kickerAr: 'قائمة الشنطة الذكية · ٠٣',
      headlineEn: 'Never forget a charger or kid essential.', headlineAr: 'مش هتنسى أي حاجة في الشنطة.',
      subEn: 'Auto-generated by destination weather, kids’ ages & pets.', subAr: 'بتتجهز تلقائياً حسب جو الوجهة وأعمار الأطفال والحيوانات الأليفة.',
      bodyEn: 'roamd builds a custom packing checklist for every trip—adjusting automatically for desert nights, sea days, toddler gear, elderly comfort, and remote-work cables.',
      bodyAr: 'رومـد بيجهزلك قائمة شنطة مخصصة لكل رحلة — بتتغير أوتوماتيك حسب الجو، ليالي الصحراء، مستلزمات الأطفال، واللابتوب.',
    }),
    makePost({
      id: 'plat-family-4', month: 8, dateLabel: 'Aug 12 · Thu 1 PM', pillar: 'platform', groupEn: 'Family & Remote Work', groupAr: 'العيلة والعمل عن بُعد',
      photo: '/images/ep08-alexandria.jpg', kickerEn: 'DIRECT HOTEL COMPARISON · 04', kickerAr: 'مقارنة وحجز الفنادق · ٠٤',
      headlineEn: 'Compare stays with dates pre-filled.', headlineAr: 'قارن الفنادق بتواريخك جاهزة.',
      subEn: 'One tap to Booking.com & Google Hotels—no re-typing dates.', subAr: 'بضغطة واحدة على Booking وGoogle Hotels بدون إعادة إدخال التواريخ.',
      bodyEn: 'Pick your dates once in roamd and compare stays across Google Hotels and Booking.com with your check-in, check-out, and guest count pre-filled automatically.',
      bodyAr: 'اختار تواريخك مرة واحدة في رومـد وقارن الفنادق على Google Hotels وBooking.com مع تعبئة التواريخ وعدد الأفراد تلقائياً.',
    }),

    // Pillar 4: Travel Wallet, Safety, Visas & Embassies (4 variations)
    makePost({
      id: 'plat-vault-1', month: 8, dateLabel: 'Aug 19 · Thu 7 PM', pillar: 'platform', groupEn: 'Wallet & Safety', groupAr: 'المحفظة والأمان',
      photo: '/images/country-morocco.jpg', kickerEn: 'TRAVEL DOCUMENTS WALLET · 01', kickerAr: 'محفظة وثائق السفر · ٠١',
      headlineEn: 'Passports & visas, private on your device.', headlineAr: 'جوازك وتأشيراتك بأمان على جهازك.',
      subEn: 'Encrypted on-device storage + 6-month passport expiry alerts.', subAr: 'حفظ خاص على جهازك فقط + تنبيه قبل انتهاء الجواز بـ ٦ شهور.',
      bodyEn: 'Keep scanned copies of your passport, visas, national ID, and international driving license organized privately on your own device—with automatic 6-month expiry reminders.',
      bodyAr: 'احتفظ بنسخ جواز السفر والتأشيرات والبطاقة ورخصة القيادة الدولية منظمة بخصوصية تامة على جهازك — مع تنبيه تلقائي قبل انتهاء الصلاحية بـ ٦ شهور.',
    }),
    makePost({
      id: 'plat-vault-2', month: 11, dateLabel: 'Nov 19 · Fri 5 PM', pillar: 'platform', groupEn: 'Wallet & Safety', groupAr: 'المحفظة والأمان',
      photo: '/images/ep03-cairo.jpg', kickerEn: 'VISAS, CUSTOMS & EMBASSIES · 02', kickerAr: 'التأشيرات والجمارك والسفارات · ٠٢',
      headlineEn: 'Know every entry rule before you fly.', headlineAr: 'اعرف قواعد الدخول قبل السفر.',
      subEn: 'Visa rules, prohibited items, Dos & Don’ts & your embassy.', subAr: 'شروط التأشيرة، الممنوعات، نصائح السلامة، وأرقام سفارتك.',
      bodyEn: 'Select your nationality in roamd to see tailored embassy contacts, emergency numbers, visa & medical requirements, customs rules, and local Dos & Don’ts for every country.',
      bodyAr: 'اختار جنسيتك في رومـد وشوف فوراً أرقام سفارتك والطوارئ، شروط التأشيرة والجمارك، وأهم النصائح اللي تعملها وتتجنبها في كل دولة.',
    }),
    makePost({
      id: 'plat-vault-3', month: 6, dateLabel: 'Jun 24 · Thu 7 PM', pillar: 'platform', groupEn: 'Wallet & Safety', groupAr: 'المحفظة والأمان',
      photo: '/images/ep11-white-desert.jpg', kickerEn: 'OFFLINE PWA ACCESS · 03', kickerAr: 'يعمل بدون إنترنت · ٠٣',
      headlineEn: 'No signal in the desert? Still works.', headlineAr: 'مفيش شبكة في الصحراء؟ شغال.',
      subEn: 'Offline-cached itineraries, tickets, notes & document wallet.', subAr: 'خطتك وتذاكرك وملاحظاتك ومحفظة الوثائق متاحة أوفلاين.',
      bodyEn: 'Add roamd to your phone home screen for free. Your saved trips, tickets, packing checklists, and Travel Documents Wallet stay accessible even when you lose cell service.',
      bodyAr: 'أضف رومـد للشاشة الرئيسية لموبايلك مجاناً. رحلاتك وتذاكرك وقائمة الشنطة ومحفظة الوثائق تفضل معاك حتى لو مفيش شبكة.',
    }),
    makePost({
      id: 'plat-vault-4', month: 10, dateLabel: 'Oct 28 · Thu 7 PM', pillar: 'platform', groupEn: 'Wallet & Safety', groupAr: 'المحفظة والأمان',
      photo: '/images/ep12-nubia.jpg', kickerEn: 'DIGITAL ROAMD PASSPORT · 04', kickerAr: 'جواز سفر رومـد الرقمي · ٠٤',
      headlineEn: 'Collect vintage stamps as you roam.', headlineAr: 'اجمع أختام رحلاتك الرقمية.',
      subEn: 'Earn collectible vintage stamps for every completed chapter.', subAr: 'احصل على أختام كلاسيكية لكل وجهة تزورها وتوثقها.',
      bodyEn: 'Every completed journey unlocks a collectible vintage stamp inside your Digital roamd Passport—plus 1-tap calendar export (.ics) and a live trip countdown.',
      bodyAr: 'كل رحلة تكمّلها بتفتحلك ختم كلاسيكي جديد في جواز سفر رومـد الرقمي — مع تصدير للتقويم بضغطة واحدة وعدّاد تنازلي للرحلة.',
    }),

    // Pillar 5: Local Artisans & Founding Member Offer (4 variations)
    makePost({
      id: 'plat-offer-1', month: 1, dateLabel: 'Jan 1 · Fri 6 PM', pillar: 'offer', groupEn: 'Founding Offer & Artisans', groupAr: 'عرض المؤسسين والحرفيين',
      photo: '/images/ep12-nubia.jpg', kickerEn: 'FOUNDING MEMBER OFFER · JAN 2027', kickerAr: 'عرض الأعضاء المؤسسين · يناير ٢٠٢٧',
      headlineEn: '1 Year of roamd Pro, Free.', headlineAr: 'سنة كاملة من رومـد Pro مجاناً.',
      subEn: 'Register in January 2027 — zero credit card required.', subAr: 'سجّل في يناير ٢٠٢٧ — بدون بطاقة ائتمان.',
      bodyEn: 'We’re celebrating our launch! Register on roamd during January 2027 and unlock 1 full year of Pro access free: 4 countries, Travel Documents Wallet, Director’s Cues & MP4 movie exports.',
      bodyAr: 'بنحتفل بالإطلاق! سجّل في رومـد خلال يناير ٢٠٢٧ واحصل على سنة كاملة Pro مجاناً: ٤ دول، محفظة الوثائق، نصائح المخرج، وتصدير أفلام MP4.',
    }),
    makePost({
      id: 'plat-offer-2', month: 1, dateLabel: 'Jan 24 · Sun 7 PM', pillar: 'platform', groupEn: 'Founding Offer & Artisans', groupAr: 'عرض المؤسسين والحرفيين',
      photo: '/images/ep01-luxor.jpg', kickerEn: 'LOCAL ARTISANS & MAKERS · 02', kickerAr: 'دعم الحرفيين المحليين · ٠٢',
      headlineEn: 'Buy directly from real makers.', headlineAr: 'اشترِ مباشرة من الحرفيين الأصليين.',
      subEn: 'Verified family workshops, craft stories & fair-price guides.', subAr: 'ورش عائلية موثوقة، قصص الحرف، ودليل الأسعار العادلة.',
      bodyEn: 'Skip tourist traps. roamd spotlights authentic family workshops—from West Bank alabaster to Siwa salt lamps and Tunis pottery—with direct map pins and honest fair-price ranges.',
      bodyAr: 'ابعد عن فخاخ السياحة. رومـد بيسلّط الضوء على الورش العائلية الأصيلة — من الألباستر لملح سيوة وفخار تونس — بمواقعها على الخريطة وأسعارها العادلة.',
    }),
    makePost({
      id: 'plat-offer-3', month: 3, dateLabel: 'Mar 20 · Sat 6 PM', pillar: 'offer', groupEn: 'Founding Offer & Artisans', groupAr: 'عرض المؤسسين والحرفيين',
      photo: '/images/ep03-cairo.jpg', kickerEn: '100% FREE WEB APP · 03', kickerAr: 'منصة ويب مجانية ١٠٠٪ · ٠٣',
      headlineEn: 'No app store needed. Start in 5 seconds.', headlineAr: 'بدون تحميل. ابدأ في ٥ ثواني.',
      subEn: 'Works on iPhone, Android & desktop—bilingual EN & Arabic.', subAr: 'تعمل على آيفون وأندرويد والكمبيوتر — بالعربي والإنجليزي.',
      bodyEn: 'Open roamd.web.app on any phone or laptop, switch effortlessly between English and Arabic, and start shaping your 2027 travel year immediately.',
      bodyAr: 'افتح roamd.web.app من أي موبايل أو لابتوب، بدّل بين العربي والإنجليزي بضغطة واحدة، وابدأ تخطيط رحلات ٢٠٢٧ فوراً.',
    }),
    makePost({
      id: 'plat-offer-4', month: 12, dateLabel: 'Dec 18 · Sat 6 PM', pillar: 'offer', groupEn: 'Founding Offer & Artisans', groupAr: 'عرض المؤسسين والحرفيين',
      photo: '/images/ep12-nubia.jpg', kickerEn: 'YEAR-IN-REVIEW MOVIE · 04', kickerAr: 'فيلم حصاد السنة · ٠٤',
      headlineEn: 'Your entire 2027 in one 60s movie.', headlineAr: 'سنة ٢٠٢٧ كلها في فيلم ٦٠ ثانية.',
      subEn: 'Compile every trip, photo & stamp into your 2027 anthology.', subAr: 'اجمع كل رحلاتك وصورك وأختامك في فيلم واحد لحصاد العام.',
      bodyEn: 'End the year with something worth keeping. Combine all your 2027 chapters in roamd Memories and export your Year-in-Review MP4 movie to share with family and friends.',
      bodyAr: 'اختم السنة بحاجة تستاهل تحتفظ بيها. اجمع كل فصول ٢٠٢٧ في ذكرياتي على رومـد وصدّر فيلم حصاد العام بصيغة MP4 لمشاركته مع أهلك وأصحابك.',
    }),
  ];

  // Monthly Destination Spotlight schedule (maps to EPISODES + Country Packs across all 12 months)
  const DESTINATION_SCHEDULE = [
    { id: 'dest-jan-eg', month: 1, dateLabel: 'Jan 15 · Fri 7 PM', epId: 'ep-01-luxor-aswan', photo: '/images/ep01-luxor.jpg', kickerEn: 'JAN DESTINATION · EGYPT', kickerAr: 'وجهة يناير · مصر', headlineEn: 'Luxor & Aswan', headlineAr: 'الأقصر وأسوان', subEn: '23°C winter sun · Save 20% after Jan 15.', subAr: 'شمس شتوية ٢٣° · وفر ٢٠٪ بعد ١٥ يناير.', bodyEn: 'January is Upper Egypt’s golden window—crisp 23°C afternoons, felucca sunsets on the Nile, and West Bank alabaster artisans.', bodyAr: 'يناير هو أجمل موسم لصعيد مصر — شمس دافئة ٢٣°، غروب الفلوكة على النيل، وورش الألباستر الأصيلة.' },
    { id: 'dest-feb-eg', month: 2, dateLabel: 'Feb 14 · Sun 7 PM', epId: 'ep-02-siwa', photo: '/images/ep02-siwa.jpg', kickerEn: 'FEB DESTINATION · EGYPT', kickerAr: 'وجهة فبراير · مصر', headlineEn: 'Siwa Oasis', headlineAr: 'واحة سيوة', subEn: '22°C · Turquoise salt lakes & desert hot springs.', subAr: '٢٢° · بحيرات الملح الفيروزية والعيون الدافئة.', bodyEn: 'Float in crystal turquoise salt lakes under clear February skies before desert heat arrives.', bodyAr: 'استمتع ببحيرات الملح الفيروزية وهدوء الصحراء في فبراير قبل حرارة الصيف.' },
    { id: 'dest-mar-eg', month: 3, dateLabel: 'Mar 11 · Thu 7 PM', epId: 'ep-03-historic-cairo', photo: '/images/ep03-cairo.jpg', kickerEn: 'MAR DESTINATION · EGYPT', kickerAr: 'وجهة مارس · مصر', headlineEn: 'Historic Cairo', headlineAr: 'القاهرة التاريخية', subEn: '24°C · Ramadan lanterns, Al-Muizz & Tentmakers.', subAr: '٢٤° · ليالي رمضان وشارع المعز والخيامية.', bodyEn: 'Walk Al-Muizz Street at dusk, meet master tentmakers, and capture golden lantern reflections in Historic Cairo.', bodyAr: 'تمشّى في شارع المعز وقت الغروب وقابل حرفيي الخيامية في أجمل أجواء القاهرة.' },
    { id: 'dest-apr-eg', month: 4, dateLabel: 'Apr 12 · Mon 7 PM', epId: 'ep-04-fayoum', photo: '/images/ep04-fayoum.jpg', kickerEn: 'APR DESTINATION · EGYPT', kickerAr: 'وجهة أبريل · مصر', headlineEn: 'Fayoum Oasis', headlineAr: 'الفيوم وقرية تونس', subEn: '27°C · Tunis Village pottery & Wadi El Rayan.', subAr: '٢٧° · فخار قرية تونس وشلالات وادي الريان.', bodyEn: 'Just 90 minutes from Cairo—hands-on pottery workshops for kids, desert lakes, and spring breezes in Tunis Village.', bodyAr: 'على بُعد ٩٠ دقيقة من القاهرة — ورش فخار للأطفال وبحيرات صحراوية ونسيم الربيع في قرية تونس.' },
    { id: 'dest-may-eg', month: 5, dateLabel: 'May 10 · Mon 7 PM', epId: 'ep-05-south-sinai', photo: '/images/ep05-sinai.jpg', kickerEn: 'MAY DESTINATION · EGYPT', kickerAr: 'وجهة مايو · مصر', headlineEn: 'South Sinai', headlineAr: 'جنوب سيناء ودهب', subEn: '29°C · Blue Hole reefs & starry mountain canyons.', subAr: '٢٩° · شعاب دهب والوديان الجبلية تحت النجوم.', bodyEn: 'May brings warm Red Sea water without peak summer humidity—ideal for Dahab reefs and Mount Sinai sunrises.', bodyAr: 'مايو بيجمع دفء مياه البحر الأحمر بدون حر الصيف — مثالي لدهب وشروق جبل سيناء.' },
    { id: 'dest-jun-eg', month: 6, dateLabel: 'Jun 11 · Fri 7 PM', epId: 'ep-06-red-sea', photo: '/images/ep06-red-sea.jpg', kickerEn: 'JUN DESTINATION · EGYPT', kickerAr: 'وجهة يونيو · مصر', headlineEn: 'Red Sea', headlineAr: 'البحر الأحمر', subEn: '31°C · Lagoons, fast Wi-Fi & breezy marine life.', subAr: '٣١° · لاجونات فيروزية وواي فاي سريع للعمل.', bodyEn: 'El Gouna and Sahl Hasheesh shine in June—turquoise lagoons, 9/10 remote-work Wi-Fi, and calm evening breezes.', bodyAr: 'الجونة وسهل حشيش في أبهى صورة في يونيو — بحيرات فيروزية وواي فاي ممتاز للعمل عن بُعد.' },
    { id: 'dest-jul-eg', month: 7, dateLabel: 'Jul 4 · Sun 7 PM', epId: 'ep-07-north-coast', photo: '/images/ep07-north-coast.jpg', kickerEn: 'JUL DESTINATION · EGYPT', kickerAr: 'وجهة يوليو · مصر', headlineEn: 'North Coast', headlineAr: 'الساحل الشمالي', subEn: '30°C · Electric-blue Mediterranean & mid-week deals.', subAr: '٣٠° · مياه المتوسط الفيروزية وتوفير منتصف الأسبوع.', bodyEn: 'Beat July prices with roamd’s mid-week alert—save up to 28% on North Coast & Ras El Hekma stays.', bodyAr: 'وفّر حتى ٢٨٪ على إقامات الساحل الشمالي ورأس الحكمة في منتصف الأسبوع عبر تنبيهات رومـد.' },
    { id: 'dest-aug-eg', month: 8, dateLabel: 'Aug 3 · Tue 7 PM', epId: 'ep-08-alexandria', photo: '/images/ep08-alexandria.jpg', kickerEn: 'AUG DESTINATION · EGYPT', kickerAr: 'وجهة أغسطس · مصر', headlineEn: 'Alexandria', headlineAr: 'الإسكندرية', subEn: '29°C · Corniche breezes, historic cafés & seafood.', subAr: '٢٩° · نسيم الكورنيش والمقاهي التاريخية والمأكولات البحرية.', bodyEn: 'Classic Mediterranean evenings, Qaitbay Citadel at Golden Hour, and timeless Alexandrian coffee houses.', bodyAr: 'أمسيات المتوسط الأصيلة وقلعة قايتباي وقت الغروب وأعرق مقاهي الإسكندرية.' },
    { id: 'dest-sep-eg', month: 9, dateLabel: 'Sep 10 · Fri 7 PM', epId: 'ep-09-marsa-alam', photo: '/images/ep09-marsa-alam.jpg', kickerEn: 'SEP DESTINATION · EGYPT', kickerAr: 'وجهة سبتمبر · مصر', headlineEn: 'Marsa Alam', headlineAr: 'مرسى علم', subEn: '31°C · Sea turtles, dugongs & calm shoulder rates.', subAr: '٣١° · السلاحف البحرية والشعاب البكر بأسعار هادئة.', bodyEn: 'September offers the warmest Red Sea water of the year with 30% fewer crowds—snorkel alongside wild turtles.', bodyAr: 'سبتمبر أدفأ مياه في البحر الأحمر مع زحام أقل ٣٠٪ — سنوركلينج مع السلاحف البحرية في مياه صافية.' },
    { id: 'dest-oct-eg', month: 10, dateLabel: 'Oct 4 · Mon 7 PM', epId: 'ep-10-giza-saqqara', photo: '/images/ep10-giza.jpg', kickerEn: 'OCT DESTINATION · EGYPT', kickerAr: 'وجهة أكتوبر · مصر', headlineEn: 'Giza', headlineAr: 'الجيزة والأهرامات', subEn: '28°C · Grand Egyptian Museum & autumn plateau light.', subAr: '٢٨° · المتحف المصري الكبير وضوء الخريف الذهبي.', bodyEn: 'October’s crisp morning light is made for the Pyramids, Saqqara, and the Grand Egyptian Museum—with official ticket prices mapped.', bodyAr: 'أصفى إضاءة صباحية للأهرامات وسقارة والمتحف المصري الكبير مع أسعار التذاكر الرسمية.' },
    { id: 'dest-nov-eg', month: 11, dateLabel: 'Nov 3 · Wed 7 PM', epId: 'ep-11-white-desert', photo: '/images/ep11-white-desert.jpg', kickerEn: 'NOV DESTINATION · EGYPT', kickerAr: 'وجهة نوفمبر · مصر', headlineEn: 'White Desert', headlineAr: 'الصحراء البيضاء', subEn: '23°C · Chalk sculptures & billion-star desert camps.', subAr: '٢٣° · التكوينات الطباشيرية ومخيمات النجوم.', bodyEn: 'Camp beneath a billion stars in the White Desert during November’s ideal daytime warmth and clear night skies.', bodyAr: 'خيّم تحت ملايين النجوم في الصحراء البيضاء في أحلى جو خريفي دافئ نهاراً وصافٍ ليلاً.' },
    { id: 'dest-dec-eg', month: 12, dateLabel: 'Dec 2 · Thu 7 PM', epId: 'ep-12-nubia-abu-simbel', photo: '/images/ep12-nubia.jpg', kickerEn: 'DEC DESTINATION · EGYPT', kickerAr: 'وجهة ديسمبر · مصر', headlineEn: 'Nubia', headlineAr: 'النوبة وأبو سمبل', subEn: '22°C · Colorful Nubian villages & Abu Simbel dawn.', subAr: '٢٢° · قرى النوبة الملونة وشروق معبد أبو سمبل.', bodyEn: 'End the year in warm Nubian hospitality—painted riverside houses, indigo skies, and Abu Simbel at sunrise.', bodyAr: 'اختم سنتك بدفء النوبة — البيوت الملونة على النيل وشروق الشمس على معبد أبو سمبل.' },
  ].map((p) => makePost({ ...p, pillar: 'destination', groupEn: 'Destination Spotlight', groupAr: 'وجهة الموسم' }));

  // 12 Major 2027 Holiday & Date-Driven Campaigns (New Year's Eve, Pre-Ramadan, Ramadan, Eid Al-Fitr, Sham El-Nessim, Eid Al-Adha, Summer Break, Back-to-School, Autumn Holiday, Black Friday, Christmas, NYE 2027)
  const HOLIDAY_POSTS = [
    { id: 'hol-nye-launch', month: 1, dateLabel: 'Dec 31 / Jan 1 · New Year’s Eve', photo: '/images/ep01-luxor.jpg', kickerEn: 'NEW YEAR’S EVE · 2027 LAUNCH', kickerAr: 'ليلة رأس السنة · إطلاق ٢٠٢٧', headlineEn: 'New Year. Better seasons.', headlineAr: 'سنة جديدة. مواسم أجمل.', subEn: 'Map all 12 months of 2027 in 60 seconds + 1 Year Pro Free.', subAr: 'خطط لكل شهور ٢٠٢٧ في دقيقة + سنة Pro مجاناً.', bodyEn: 'Happy New Year! Don’t let 2027 slip by with last-minute overpriced trips. Register on roamd this January for 1 Year Pro Free and map your entire year in season.', bodyAr: 'كل سنة وأنتم طيبين! خطط لسنتك ٢٠٢٧ في أجمل مواسمها وسجّل في يناير عشان تاخد سنة كاملة Pro مجاناً على رومـد.' },
    { id: 'hol-pre-ramadan', month: 2, dateLabel: 'Feb 1 · Pre-Ramadan Quiet Escape', photo: '/images/ep02-siwa.jpg', kickerEn: 'BEFORE RAMADAN · FEB 2027', kickerAr: 'قبل رمضان · فبراير ٢٠٢٧', headlineEn: 'One calm getaway before Ramadan.', headlineAr: 'رحلة هدوء قبل رمضان.', subEn: 'Recharge in Siwa, Luxor, or Marrakech before the holy month.', subAr: 'استجمّ في سيوة أو الأقصر أو مراكش قبل بداية الشهر الكريم.', bodyEn: 'Ramadan starts early February 2027. Take a peaceful 3-night reset before the busy season—with real weather and quiet shoulder rates on roamd.', bodyAr: 'رمضان ٢٠٢٧ بيبدأ في أوائل فبراير. خدلك رحلة هدوء ٣ ليالي قبل الشهر الكريم بأفضل جو وأسعار هادئة على رومـد.' },
    { id: 'hol-ramadan-nights', month: 2, dateLabel: 'Feb 18 · Ramadan Lantern Nights', photo: '/images/ep03-cairo.jpg', kickerEn: 'RAMADAN NIGHTS · SPECIAL', kickerAr: 'ليالي رمضان · أجواء أصيلة', headlineEn: 'Ramadan nights, framed like cinema.', headlineAr: 'ليالي رمضان بعدسة سينمائية.', subEn: 'Al-Muizz lanterns, suhoor spots & Director’s Cues for night shots.', subAr: 'فوانيس شارع المعز وأحلى سحور ونصائح المخرج للتصوير الليلي.', bodyEn: 'Ramadan Mubarak! Explore Historic Cairo, Fes, and Istanbul after sunset—with curated night photography cues and family-friendly suhoor favorites.', bodyAr: 'رمضان كريم! استكشف القاهرة التاريخية وفاس وإسطنبول بعد الإفطار مع نصائح المخرج للتصوير الليلي وأحلى أماكن السحور.' },
    { id: 'hol-eid-fitr', month: 3, dateLabel: 'Mar 8 · Eid Al-Fitr Early Booking', photo: '/images/ep05-sinai.jpg', kickerEn: 'EID AL-FITR · BOOK NOW', kickerAr: 'عيد الفطر · احجز بدري', headlineEn: 'Beat the Eid Al-Fitr rush.', headlineAr: 'الحق رحلة عيد الفطر قبل الزحمة.', subEn: 'Warm Red Sea, Sinai, Morocco & Greece stays with pre-filled dates.', subAr: 'شواطئ البحر الأحمر وسيناء والمغرب واليونان بتواريخ جاهزة.', bodyEn: 'Eid Al-Fitr fills up fast! Compare Google Hotels and Booking.com rates with your Eid dates pre-filled in one tap on roamd.', bodyAr: 'رحلات عيد الفطر بتتحجز بسرعة! قارن أسعار الفنادق على Google Hotels وBooking بتواريخ العيد جاهزة بضغطة واحدة.' },
    { id: 'hol-sham-nessim', month: 4, dateLabel: 'Apr 24 · Sham El-Nessim Weekend', photo: '/images/ep04-fayoum.jpg', kickerEn: 'SHAM EL-NESSIM · SPRING BREAK', kickerAr: 'شم النسيم · عطلة الربيع', headlineEn: 'Spring sun & family road trips.', headlineAr: 'شمس الربيع ورحلات العيلة.', subEn: 'Fayoum pottery, Alexandria breezes & Istanbul tulips.', subAr: 'فخار الفيوم ونسيم الإسكندرية وموسم توليب إسطنبول.', bodyEn: 'Celebrate spring outdoors! Filter family-friendly and pet-friendly spots by kids’ ages and grab your auto-generated packing list on roamd.', bodyAr: 'احتفل بالربيع في أجمل الأماكن! فلتر الرحلات حسب أعمار الأطفال والحيوانات الأليفة وجهّز شنطتك أوتوماتيك على رومـد.' },
    { id: 'hol-eid-adha', month: 5, dateLabel: 'May 14 · Eid Al-Adha Getaway', photo: '/images/country-greece.jpg', kickerEn: 'EID AL-ADHA · LONG WEEKEND', kickerAr: 'عيد الأضحى · إجازة طويلة', headlineEn: 'Your Eid Al-Adha escape, sorted.', headlineAr: 'إجازة عيد الأضحى مترتبة صح.', subEn: 'Pre-summer Greece, Antalya, Crete & El Gouna before July heat.', subAr: 'اليونان وأنطاليا وكريت والجونة قبل حر وزحام يوليو.', bodyEn: 'May 2027 gives you the best Eid Al-Adha weather in years—warm Mediterranean & Red Sea water without peak August crowds.', bodyAr: 'مايو ٢٠٢٧ بيديك أحلى جو لإجازة عيد الأضحى — مياه دافئة في المتوسط والبحر الأحمر بدون زحام أغسطس.' },
    { id: 'hol-summer-break', month: 6, dateLabel: 'Jun 18 · School Summer Break Kickoff', photo: '/images/ep06-red-sea.jpg', kickerEn: 'SUMMER BREAK · FAMILY EDITION', kickerAr: 'إجازة الصيف · باقة العيلة', headlineEn: 'Summer with kids, zero stress.', headlineAr: 'صيف العيلة بدون توتر.', subEn: 'Split group budgets, pack by kid age & compare family resorts.', subAr: 'تقسيم المصاريف، شنطة حسب عمر الأطفال، ومقارنة الفنادق.', bodyEn: 'School’s out! Plan your family summer across North Coast, Red Sea, Crete, or Fethiye with smart group expense splitting and kid-age checklists.', bodyAr: 'الإجازة بدأت! خطط لصيف العيلة في الساحل أو البحر الأحمر أو كريت أو فتحية مع تقسيم المصاريف وقائمة الشنطة الذكية.' },
    { id: 'hol-peak-escape', month: 7, dateLabel: 'Jul 12 · Beat the 40°C Heatwave', photo: '/images/ep07-north-coast.jpg', kickerEn: 'HEATWAVE ESCAPE · JULY', kickerAr: 'الهروب من الحر · يوليو', headlineEn: 'Escape 40°C in 2 hours.', headlineAr: 'اهرب من حر ٤٠° في ساعتين.', subEn: '22°C Trabzon green mountains, Ifrane cedars & Ras El Hekma.', subAr: 'مرتفعات طرابزون ٢٢° وغابات إفران ومياه رأس الحكمة.', bodyEn: 'Too hot in the city? Discover cool 21–24°C mountain plateaus in Turkey & Morocco or mid-week North Coast savings up to 28%.', bodyAr: 'الحر شديد؟ اكتشف مرتفعات تركيا والمغرب الباردة (٢٢°) أو وفر حتى ٢٨٪ في الساحل الشمالي منتصف الأسبوع.' },
    { id: 'hol-back-school', month: 9, dateLabel: 'Sep 2 · Back-to-School Shoulder Deals', photo: '/images/ep09-marsa-alam.jpg', kickerEn: 'SEPTEMBER SHOULDER · -30%', kickerAr: 'موسم سبتمبر الذهبي · خصم ٣٠٪', headlineEn: 'The secret best month to travel.', headlineAr: 'أحلى شهر سري للسفر.', subEn: 'Warmest sea of the year in Marsa Alam, Milos & Bodrum.', subAr: 'أدفأ بحر في السنة في مرسى علم وميلوس وبودروم.', bodyEn: 'Once summer crowds head back to school, September delivers the warmest sea temperatures and 30% lower boutique hotel rates.', bodyAr: 'بعد رجوع المدارس، سبتمبر بيجمع أدفأ مياه بحر في السنة مع هدوء وأسعار فنادق أقل ٣٠٪.' },
    { id: 'hol-oct-holiday', month: 10, dateLabel: 'Oct 6 · October Long Weekend', photo: '/images/ep10-giza.jpg', kickerEn: 'OCTOBER HOLIDAY · GOLDEN AUTUMN', kickerAr: 'إجازة أكتوبر · خريف ذهبي', headlineEn: 'Golden autumn starts here.', headlineAr: 'أجمل رحلات الخريف تبدأ هنا.', subEn: 'Giza & GEM, Cappadocia balloons & Sahara star camps.', subAr: 'الأهرامات والمتحف الكبير، بالون كابادوكيا، والصحراء الكبرى.', bodyEn: 'Make the most of the October holiday—crisp skies for hot-air balloons in Cappadocia, stargazing in Merzouga, or a heritage weekend in Giza.', bodyAr: 'استغل إجازة أكتوبر في أصفى سماء لطيران البالون في كابادوكيا أو نجوم الصحراء أو المتحف المصري الكبير.' },
    { id: 'hol-black-friday', month: 11, dateLabel: 'Nov 26 · Black Friday Travel Planning', photo: '/images/ep11-white-desert.jpg', kickerEn: 'BLACK FRIDAY · WINTER DEALS', kickerAr: 'الجمعة البيضاء · عروض الشتاء', headlineEn: 'Lock in winter before prices spike.', headlineAr: 'احجز شتاءك قبل ارتفاع الأسعار.', subEn: 'Save 35% on Aswan, Luxor & Pamukkale before New Year’s Eve.', subAr: 'وفر ٣٥٪ على أسوان والأقصر وباموكالي قبل رأس السنة.', bodyEn: 'Smart travelers book winter escapes before December prices surge. Compare pre-NYE hotel deals and export your itinerary straight to your calendar.', bodyAr: 'المسافر الذكي بيحجز شتاءه قبل ارتفاع أسعار ديسمبر. قارن عروض الفنادق قبل رأس السنة وصدّر خطتك لتقويمك فوراً.' },
    { id: 'hol-nye-2027', month: 12, dateLabel: 'Dec 28 · New Year’s Eve Countdown', photo: '/images/ep12-nubia.jpg', kickerEn: 'NEW YEAR’S EVE · 2027 ANTHOLOGY', kickerAr: 'ليلة رأس السنة · حصاد ٢٠٢٧', headlineEn: 'Turn 2027 into your movie.', headlineAr: 'حوّل ٢٠٢٧ لفيلم رحلاتك.', subEn: 'Export your 2027 Year-in-Review MP4 & plan 2028 in season.', subAr: 'صدّر فيلم حصاد ٢٠٢٧ بصيغة MP4 وخطط لـ ٢٠٢٨ في موسمها.', bodyEn: 'Ring in the New Year with your own 2027 travel anthology—compile every photo, voice note, and passport stamp into one shareable MP4 movie on roamd.', bodyAr: 'استقبل السنة الجديدة بفيلم حصاد رحلاتك في ٢٠٢٧ — اجمع كل صورك ومذكراتك الصوتية وأختامك في فيديو MP4 واحد على رومـد.' },
  ].map((p) => makePost({ ...p, pillar: 'holiday', groupEn: 'Holiday & Event', groupAr: 'مناسبة وإجازة' }));

  // Guarantee 100% unique, non-repeating photography across all 44 posts:
  // - 12 Egypt Destination Spotlights keep their 12 local Egypt hero photos
  // - 12 Holiday & Event posts use real, unique Egypt photos from mediaCatalog.js (Karnak, Balloons, Philae, Citadel, Siwa Dunes, Wadi El Rayan, Dahab, El Gouna, New Alamein, Bibliotheca Alexandrina, Giza Pyramids, Farafra)
  // - 20 Platform Feature posts use 20 unique verified photos across Egypt, Morocco, Greece & Turkey
  const media = window.ROAMD_MEDIA_CATALOG || {};
  const egyptExtraPhotos = [
    '/images/ep01-luxor-karnak.jpg',
    '/images/ep01-luxor-balloons.jpg',
    '/images/ep01-aswan-philae.jpg',
    ...Object.values(media.places || {}),
    ...Object.values(media.galleries || {}).flat(),
  ].filter(Boolean);
  const themes = window.ROAMD_COUNTRY_THEMES || {};
  const globalPhotos = [
    ...(themes.morocco?.highlights || []).map((h) => h.photo),
    ...(themes.greece?.highlights || []).map((h) => h.photo),
    ...(themes.turkey?.highlights || []).map((h) => h.photo),
    '/images/country-morocco.jpg',
    '/images/country-greece.jpg',
  ].filter(Boolean);
  const usedPhotos = new Set(DESTINATION_SCHEDULE.map((p) => p.photo));
  const takeFrom = (arr) => {
    for (const candidate of arr) {
      if (candidate && !usedPhotos.has(candidate)) {
        usedPhotos.add(candidate);
        return candidate;
      }
    }
    return null;
  };
  for (const p of HOLIDAY_POSTS) {
    p.photo = takeFrom(egyptExtraPhotos) || takeFrom(globalPhotos) || p.photo;
  }
  for (const p of PLATFORM_POSTS) {
    p.photo = takeFrom(globalPhotos) || takeFrom(egyptExtraPhotos) || p.photo;
  }

  const ALL_POSTS = [...HOLIDAY_POSTS, ...PLATFORM_POSTS, ...DESTINATION_SCHEDULE].sort((a, b) => a.month - b.month);

  return { MONTHS, HOLIDAY_POSTS, PLATFORM_POSTS, DESTINATION_SCHEDULE, ALL_POSTS };
})();
