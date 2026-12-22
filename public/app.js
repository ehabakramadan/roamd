// roamd — "Roam the world, in season."
// Complete Makeover: Bespoke Bilingual Logo (ROAMD / رومد), Dynamic Country & City Cultural Themes,
// 12-Month Interactive Season Ribbon, Multi-Select Party & All-Tier Budget Engine,
// Interactive Map, Multi-Image Galleries, Live Shows, Per-Attraction Media/Ticket Upload,
// Memory Vault (IndexedDB), Story Player, Founder Firebase Auth & WhatsApp/Social Studio.

(function () {
  const STORAGE_KEY = 'roamd_v4_season';
  const DB_NAME = 'roamd_photos_db_v1';
  const PHOTO_STORE = 'photos';
  const FOUNDER_EMAIL = 'ehabramadan@gmail.com';
  const EPISODES = window.ROAMD_EGYPT_2027 || [];
  const THEMES = window.ROAMD_COUNTRY_THEMES || {};
  const CITY_ACCENTS = window.ROAMD_CITY_ACCENTS || {};
  const AR_DATA = window.ROAMD_AR_CONTENT || { regions: {}, categories: {}, episodes: {} };
  const OFFICIAL = window.ROAMD_OFFICIAL_RATES || { sources: [], carRentalDailyEgp: { economy: 1250, suv: 2800, van: 4800 }, byEpisode: {} };
  const LOCAL_FINDS = window.ROAMD_LOCAL_FINDS || {};
  const MEDIA = window.ROAMD_MEDIA_CATALOG || { galleries: {}, places: {}, food: {} };

  // Official Online Booking / Reservation Links for Attractions, Shows & Restaurants
  const BOOKING_LINKS = {
    // Attractions & Museums
    'gz-1': { url: 'https://tickets.gem.eg', en: 'Book GEM Ticket ↗', ar: 'احجز تذكرة المتحف ↗' },
    'gz-2': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'gz-3': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'gz-4': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'lx-1': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'lx-2': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'lx-3': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'lx-5': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'nb-1': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'nb-4': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'cr-1': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'cr-2': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'cr-3': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'cr-5': { url: 'https://nmec.gov.eg', en: 'Book NMEC Ticket ↗', ar: 'احجز تذكرة الحضارة ↗' },
    'ax-1': { url: 'https://www.bibalex.org', en: 'Official Website ↗', ar: 'الموقع الرسمي ↗' },
    'ax-2': { url: 'https://egymonuments.com', en: 'Official E-Ticket ↗', ar: 'احجز تذكرة أونلاين ↗' },
    'rs-5': { url: 'https://hurghadaaquarium.com', en: 'Book Tickets ↗', ar: 'احجز تذكرتك ↗' },
    // Live Shows & Concerts
    'lx-s1': { url: 'https://www.soundandlight.com.eg', en: 'Book Show ↗', ar: 'احجز العرض ↗' },
    'gz-s1': { url: 'https://www.soundandlight.com.eg', en: 'Book Show ↗', ar: 'احجز العرض ↗' },
    'nb-s1': { url: 'https://www.soundandlight.com.eg', en: 'Book Show ↗', ar: 'احجز العرض ↗' },
    'ax-s1': { url: 'https://www.cairoopera.org', en: 'Book Opera ↗', ar: 'احجز الأوبرا ↗' },
    'nc-s1': { url: 'https://tazkarti.com', en: 'Tazkarti Tickets ↗', ar: 'تذاكر تذكرتي ↗' },
    // Reservation-Recommended Restaurants
    'gz-f1': { url: 'https://www.pier88group.com/khufus', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'nc-f1': { url: 'https://www.sachirestaurant.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'nc-f3': { url: 'https://www.pier88group.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'lx-f1': { url: 'https://www.sofra.com.eg', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'lx-f2': { url: 'https://all.accor.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'nb-f2': { url: 'https://all.accor.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'cr-f2': { url: 'https://www.abouelsid.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'sw-f2': { url: 'https://www.adrereamellal.com', en: 'Reserve ↗', ar: 'احجز ↗' },
    'fy-f2': { url: 'https://www.lazibinn.com', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
    'rs-f3': { url: 'https://casacook.com/casa-cook-el-gouna', en: 'Reserve Table ↗', ar: 'احجز طاولة ↗' },
  };
  const FX = window.ROAMD_FX || {
    EGP: { symbol: 'EGP', rate: 1 },
    USD: { symbol: '$', rate: 1 / 50.5 },
    EUR: { symbol: '€', rate: 1 / 54.5 },
    GBP: { symbol: '£', rate: 1 / 64.0 },
  };

  // Arabic month & city display names for natural Egyptian Arabic localization
  const AR_EPISODES = {
    'ep-01-luxor-aswan': { month: 'يناير ٢٠٢٧', monthShort: 'يناير', gov: 'الأقصر وأسوان', title: 'إشراقة النيل الذهبي', sub: 'معابد ومركب شراعي وشمس الشتاء الدافية على النيل' },
    'ep-02-siwa': { month: 'فبراير ٢٠٢٧', monthShort: 'فبراير', gov: 'واحة سيوة', title: 'بحيرات الملح والنجوم', sub: 'هدوء الصحراء وبحيرات الملح الفيروزية قبل رمضان' },
    'ep-03-historic-cairo': { month: 'مارس ٢٠٢٧', monthShort: 'مارس', gov: 'القاهرة التاريخية', title: 'فوانيس القاهرة القديمة', sub: 'شارع المعز والقاهرة القبطية وليالي رمضان والعيد' },
    'ep-04-fayoum': { month: 'أبريل ٢٠٢٧', monthShort: 'أبريل', gov: 'الفيوم وقرية تونس', title: 'الفخار والشلالات والبحيرة السحرية', sub: 'قرية تونس ووادي الريان ووادي الحيتان في ربيع مصر' },
    'ep-05-south-sinai': { month: 'مايو ٢٠٢٧', monthShort: 'مايو', gov: 'جنوب سيناء ودهب', title: 'جبال سيناء والشعاب المرجانية', sub: 'سانت كاترين ودهب وشرم الشيخ في شم النسيم والعيد' },
    'ep-06-red-sea': { month: 'يونيو ٢٠٢٧', monthShort: 'يونيو', gov: 'الجونة وسهل حشيش', title: 'المارينا واللاجون والشغل أونلاين', sub: 'أحلى شهر للشغل من البحر الأحمر وجزر الجفتون' },
    'ep-07-north-coast': { month: 'يوليو ٢٠٢٧', monthShort: 'يوليو', gov: 'الساحل ورأس الحكمة', title: 'فيروز الساحل الشمالي', sub: 'مراسي وألماظة باي ورأس الحكمة والعلمين الجديدة' },
    'ep-08-alexandria': { month: 'أغسطس ٢٠٢٧', monthShort: 'أغسطس', gov: 'الإسكندرية ورشيد', title: 'عروس البحر المتوسط', sub: 'مكتبة الإسكندرية وقلعة قايتباي والمنتزه ومدينة رشيد' },
    'ep-09-marsa-alam': { month: 'سبتمبر ٢٠٢٧', monthShort: 'سبتمبر', gov: 'مرسى علم وبورت غالب', title: 'الدلافين والشعاب البكر', sub: 'بيت الدلافين سطايح وأبو دباب ومحمية وادي الجمال' },
    'ep-10-giza-saqqara': { month: 'أكتوبر ٢٠٢٧', monthShort: 'أكتوبر', gov: 'الجيزة وسقارة', title: 'الأهرامات والمتحف الكبير', sub: 'المتحف المصري الكبير وهضبة الجيزة وسقارة ودهشور' },
    'ep-11-white-desert': { month: 'نوفمبر ٢٠٢٧', monthShort: 'نوفمبر', gov: 'الصحراء البيضاء', title: 'تحت مليار نجمة', sub: 'الصحراء البيضاء والسوداء وجبل الكريستال والواحات البحرية' },
    'ep-12-nubia-abu-simbel': { month: 'ديسمبر ٢٠٢٧', monthShort: 'ديسمبر', gov: 'النوبة وأبو سمبل', title: 'ألوان النوبة وختام السنة', sub: 'جزيرة إلفنتين وغرب سهيل ومعبد أبو سمبل في شمس ديسمبر' },
  };

  const EPISODE_EXTRAS = {
    'ep-01-luxor-aswan': { show: { id: 'lx-s1', name: 'Karnak Sound & Light Show + Sunrise Balloon', cat: 'Live Show', tip: 'Dramatic night illumination walking through the ancient temple columns.' }, gallery: ['/images/ep01-luxor.jpg', '/images/ep01-luxor-karnak.jpg', '/images/ep01-luxor-balloons.jpg', '/images/ep01-aswan-philae.jpg', '/images/ep12-nubia.jpg'] },
    'ep-02-siwa': { show: { id: 'sw-s1', name: 'Siwan Amazigh Flute & Campfire Music Night', cat: 'Live Show', tip: 'Acoustic traditional desert music under the stars at Fatnas Island.' }, gallery: ['/images/ep02-siwa.jpg'] },
    'ep-03-historic-cairo': { show: { id: 'cr-s1', name: 'Al-Tannoura Sufi Whirling Show (Wekalet El Ghouri)', cat: 'Live Show', tip: 'Mesmerizing traditional Egyptian Sufi dance & live percussion in a 1504 courtyard.' }, gallery: ['/images/ep03-cairo.jpg'] },
    'ep-04-fayoum': { show: { id: 'fy-s1', name: 'Tunis Village Pottery Festival & Sunset Dune Ride', cat: 'Live Show', tip: 'Live artisan demonstrations, folk music, and sandboarding at Magic Lake.' }, gallery: ['/images/ep04-fayoum.jpg'] },
    'ep-05-south-sinai': { show: { id: 'sn-s1', name: 'Bedouin Stargazing & Oud Night (Wadi Gnai)', cat: 'Live Show', tip: 'Live Bedouin oud music, mountain tea, and telescope night sky show.' }, gallery: ['/images/ep05-sinai.jpg'] },
    'ep-06-red-sea': { show: { id: 'rs-s1', name: 'Abu Tig Marina Live Music & Sunset Yacht Cruise', cat: 'Live Show', tip: 'Open-air waterfront acoustic evenings and cinema under the stars in El Gouna.' }, gallery: ['/images/ep06-redsea.jpg'] },
    'ep-07-north-coast': { show: { id: 'nc-s1', name: 'New Alamein Summer Festival & Beach Concerts', cat: 'Live Show', tip: 'Major Arabic & international live concerts right on the Mediterranean.' }, gallery: ['/images/ep07-sahel.jpg'] },
    'ep-08-alexandria': { show: { id: 'ax-s1', name: 'Alexandria Opera House (Sayed Darwish Theatre)', cat: 'Live Show', tip: 'Classical Arabic & orchestral evenings in a 1921 Belle Époque theatre.' }, gallery: ['/images/ep08-alexandria.jpg'] },
    'ep-09-marsa-alam': { show: { id: 'ma-s1', name: 'Port Ghalib Marina Nubian & Ababda Night', cat: 'Live Show', tip: 'Waterfront live folk performances & sunset dolphin-reef excursion.' }, gallery: ['/images/ep09-marsa.jpg'] },
    'ep-10-giza-saqqara': { show: { id: 'gz-s1', name: 'Pyramids Sound & Light + Cairo Opera House', cat: 'Live Show', tip: 'Classic illuminated Sphinx show or evening concert at the Cairo Opera.' }, gallery: ['/images/ep10-giza.jpg'] },
    'ep-11-white-desert': { show: { id: 'wd-s1', name: 'Milky Way Desert Astronomy & Campfire Storytelling', cat: 'Live Show', tip: 'Nature’s greatest live show—zero light pollution under a billion stars.' }, gallery: ['/images/ep11-whitedesert.jpg'] },
    'ep-12-nubia-abu-simbel': { show: { id: 'nb-s1', name: 'Abu Simbel Sound & Light + Nubian Folk Drumming', cat: 'Live Show', tip: 'Projected history on Ramses II’s facade plus joyful Nubian music on Elephantine.' }, gallery: ['/images/ep12-nubia.jpg', '/images/ep12-abu-simbel.jpg', '/images/ep01-aswan-philae.jpg'] }
  };

  // Firebase Auth
  let fbAuth = null;
  try {
    if (window.firebase && !window.firebase.apps.length) {
      window.firebase.initializeApp({
        projectId: 'sos-eg',
        appId: '1:245475644089:web:445af39792dacf18870168',
        apiKey: 'AIzaSyBT952Ol6j0kESYob86bLybWJEk-AOM_Rg',
        authDomain: 'sos-eg.firebaseapp.com',
      });
    }
    fbAuth = window.firebase ? window.firebase.auth() : null;
  } catch {}

  // IndexedDB Photo Store
  let dbPromise = null;
  function openPhotoDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => { if (!req.result.objectStoreNames.contains(PHOTO_STORE)) req.result.createObjectStore(PHOTO_STORE, { keyPath: 'id' }); };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }
  async function idbPutPhoto(photo) { const db = await openPhotoDB(); return new Promise((res, rej) => { const tx = db.transaction(PHOTO_STORE, 'readwrite'); tx.objectStore(PHOTO_STORE).put(photo); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
  async function idbDeletePhoto(id) { const db = await openPhotoDB(); return new Promise((res, rej) => { const tx = db.transaction(PHOTO_STORE, 'readwrite'); tx.objectStore(PHOTO_STORE).delete(id); tx.oncomplete = res; tx.onerror = () => rej(tx.error); }); }
  async function idbGetAllPhotos() { try { const db = await openPhotoDB(); return await new Promise((res, rej) => { const tx = db.transaction(PHOTO_STORE, 'readonly'); const req = tx.objectStore(PHOTO_STORE).getAll(); req.onsuccess = () => res(req.result || []); req.onerror = () => rej(req.error); }); } catch { return []; } }
  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) { height = Math.round((height * maxDim) / width); width = maxDim; }
            else { width = Math.round((width * maxDim) / height); height = maxDim; }
          }
          const c = document.createElement('canvas'); c.width = width; c.height = height;
          c.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(c.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject; img.src = reader.result;
      };
      reader.onerror = reject; reader.readAsDataURL(file);
    });
  }

  // State
  function defaultState() {
    return {
      view: 'year',
      country: 'egypt', // 'egypt' | 'morocco' | 'greece' | 'italy'
      selectedEpisodeId: EPISODES[0]?.id || '',
      tripTab: 'guide',
      regionFilter: 'All',
      guideCatFilter: 'All',
      showMap: true,
      lang: 'en',
      residency: 'eg', // 'eg' (Egyptian/Arab) | 'intl' (Foreigner)
      currency: 'EGP',
      budgetTier: 'all',
      timeframe: 'year', // '1w' | '2w' | '1m' | '2m' | 'year' | 'custom'
      customFrom: '2027-01-10',
      customTo: '2027-01-24',
      nightsPerTrip: 3,
      travelMode: 'bleisure',
      party: { solo: false, couple: true, children: false, childrenCount: 2, childrenAges: [6, 10], parents: false, friends: false, friendsCount: 2, pets: false, petType: 'Cats', petCount: 3 },
      scopeMode: 'global',
      swappedEpisodes: {},
      userEmail: '',
      vaultSearch: '',
      vaultEpisodeFilter: 'All',
      vaultCatFilter: 'All',
      episodeStatus: {},
      visitedPlaces: {},
      triedFood: {},
      doneFinds: {},
      customFinds: {},
      packedItems: {},
      customPacking: {},
      customPlaces: {},
      customFood: {},
      bookings: {},
      episodeNotes: {},
      pastTrips: [],
      showPastTripForm: false,
      companionsMenuOpen: false,
      openFilterMenu: null,
      profileMenuOpen: false,
      profileTab: 'overview',
      profile: { displayName: '', homeCity: 'Cairo', bio: '', avatar: '' },
      travelDocs: [],
      trash: [],
    };
  }
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return { ...defaultState(), ...parsed, party: { ...defaultState().party, ...(parsed.party || {}) } };
    } catch { return defaultState(); }
  }
  let state = loadState();
  let photos = [];
  function saveState() { try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch {} }

  function esc(str) { return String(str ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function num(val) {
    const s = String(val ?? '');
    if (state.lang !== 'ar') return s;
    const arDigits = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return s.replace(/[0-9]/g, (d) => arDigits[Number(d)]);
  }
  function fmtMoney(egpAmount) {
    const cur = FX[state.currency] || FX.EGP;
    const val = Math.round(Number(egpAmount || 0) * cur.rate);
    const formatted = val.toLocaleString('en-US');
    if (state.currency === 'EGP') {
      return state.lang === 'ar' ? `${num(formatted)} ج.م` : `${formatted} EGP`;
    }
    return state.lang === 'ar' ? `${cur.symbol}${num(formatted)}` : `${cur.symbol}${formatted}`;
  }
  function arEp(epId) { return (AR_DATA.episodes || {})[epId] || null; }
  function locRegion(r) { return state.lang === 'ar' ? (AR_DATA.regions?.[r] || r) : r; }
  function locCat(c) { return state.lang === 'ar' ? (AR_DATA.categories?.[c] || c) : c; }
  function locPlace(epId, p) {
    if (state.lang !== 'ar') return p;
    const tr = arEp(epId)?.places?.[p.id];
    return tr ? { ...p, name: tr.name, tip: tr.tip } : p;
  }
  function locFood(epId, f) {
    if (state.lang !== 'ar') return f;
    const tr = arEp(epId)?.food?.[f.id];
    return tr ? { ...f, name: tr.name, dish: tr.dish, note: tr.note } : f;
  }
  function locTier(epId, tierKey, tierObj) {
    if (state.lang !== 'ar') return tierObj;
    const tr = arEp(epId)?.tiers?.[tierKey];
    return tr ? { ...tierObj, stay: tr.stay, transport: tr.transport } : tierObj;
  }
  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('opacity-0', 'translate-y-2');
    el.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.classList.add('opacity-0', 'translate-y-2'); el.classList.remove('opacity-100', 'translate-y-0'); }, 2600);
  }

  // Copy Dictionary (EN + natural Egyptian Arabic)
  const COPY = {
    en: {
      navExplore: 'Explore', navPlan: 'Planner', navVault: 'Memories', navStory: 'Story', navStudio: 'Studio',
      signIn: 'Sign in', founder: 'Founder',
      ctaExplore: 'Plan Your Year', ctaStory: 'Preview Year Story',
      tailorTitle: 'Shape your year', tailorSub: 'Choose your budget, companions, work style, and global rate checks.',
      estYear: 'Estimated year', nightsMo: 'nights/mo',
      budgetTier: 'Budget', bAll: 'All', bLow: 'Budget', bMid: 'Mid', bHigh: 'Luxury',
      whosGoing: 'Companions', selectMulti: '(select multiple)',
      pSolo: 'Solo', pCouple: 'Couple', pChildren: 'Children', pParents: 'Elderly Parents', pFriends: 'Friends', pPets: 'Pets',
      friendsCountLbl: 'Friends', petTypeLbl: 'Pet Type', petCountLbl: 'Pets',
      childrenCountLbl: 'Children', childLbl: 'Child', yrsLbl: 'yrs',
      styleScope: 'Style & Scope', mBleisure: 'Remote + Leisure', mLeisure: 'Pure Leisure',
      sGlobal: '+ Global Swaps', sEgypt: 'Local Only',
      routeTitle: '12-Month Route Atlas', routeSub: 'Tap any numbered stop to inspect climate, transit, and live costs.',
      hideMap: 'Hide map', showMap: 'Show map',
      twelveTitle: 'Twelve Months, In Season', twelveSub: 'Every chapter timed to the finest weather, local occasions, and hotel value.',
      galleryTitle: 'Destination Gallery',
      tabPlaces: 'Places, Culture & Shows', tabFood: 'Dining & Dishes', tabFinds: 'Try & Souvenirs', tabBook: 'Tickets & Bookings', tabPhotos: 'Photos & Notes',
      tryHeading: 'Signature Things to Try', trySub: 'Authentic local experiences you shouldn’t miss here.',
      souvenirHeading: 'Souvenirs to Buy', souvenirSub: 'Meaningful local crafts & treats to bring home.',
      addFindPlaceholder: 'Add your own experience or souvenir...',
      addTryBtn: '+ Add Experience', addSouvenirBtn: '+ Add Souvenir',
      addPhotoTicket: '+ Photo / Ticket',
      vaultTitle: 'Memories', vaultSub: 'Every photo and ticket you save—instantly searchable by city, attraction, or dish.',
      storyTitle: 'Twelve Chapters of 2027', storySub: 'Relive your year through effortless visual storytelling—a quiet, widescreen travel anthology.',
      playStory: 'Play Full Year Story',
      backToEgypt: 'Open Full 12-Month Egypt Pilot →',
      foundingBanner: 'Founding Member Offer · Register in January 2027 for 1 Full Year of roamd Pro Free →',
      addPastTrip: '+ Add Past Trip',
      pastTripTitle: 'Archive a Past Trip',
      pastTripSub: 'Upload photos or tickets from earlier trips—we automatically read each photo’s date to organize it in your memories.',
      savePastTrip: 'Save Past Trip',
      vaultEmptyTitle: 'Your memories start here',
      vaultEmptySub: 'Attach photos or tickets on any attraction or restaurant, or archive a past trip above.',
      vaultSearchPh: 'Search by city, dish, attraction, or ticket...',
      allChapters: 'All Chapters & Past Trips',
      allCats: 'All Categories',
      playChapter: 'Play Chapter',
      openPlanner: 'Open Planner →',
      signInDesc: 'Sign in or create your roamd account to save trips, memories & movies.',
      emailPh: 'Email',
      passwordPh: 'Password',
      signOut: 'Sign out',
      signUp: 'Create Account',
      continueGoogle: 'Continue with Google',
      continuePhone: 'Continue with Phone (SMS)',
      orEmail: 'or with email',
      tfLabel: 'Trip Duration',
      tfYear: 'Full Year (12 Months)',
      tf2m: '2 Months (60 Days)',
      tf1m: '1 Month (30 Days)',
      tf2w: '2 Weeks (14 Days)',
      tf1w: '1 Week (7 Days)',
      tfCustom: 'Custom Dates',
      dateFrom: 'From',
      dateTo: 'To',
      tfPlanTitle: 'Custom Timeframe Itinerary',
      tfPlanSub: 'Optimized route order, nights per stop, transit, and live budget for your exact travel window.',
      tfDay: 'Days',
      tfNights: 'nights',
      tfTotalEst: 'Estimated trip total',
      exportMp4: 'Export MP4',
      exportTitle: 'Export Story Video',
      exportSub: 'Free, instant video created right on your device—ready for WhatsApp, Reels, or TV.',
      exportVertical: 'Vertical 9:16 (Instagram Reels, TikTok & WhatsApp)',
      exportSquare: 'Square 1:1 (Instagram Feed Post)',
      exportWide: 'Landscape 16:9 (Facebook, YouTube & TV)',
      exportMusic: 'Include calm ambient soundtrack',
      exportStart: 'Generate & Download Video',
      exportCancel: 'Cancel',
      residencyLabel: 'Ticket & Train Pricing',
      resEg: 'Egyptian / Arab',
      resIntl: 'Foreigner',
      officialRatesTitle: 'Official Tickets & Transit Rates',
      officialRatesSub: 'Verified Egyptian/Arab vs. Foreigner rates from official portals.',
      carRentalLabel: 'Car Rental (Daily)',
      trainLabel: 'ENR Talgo / Train (RT)',
      flightLabel: 'EgyptAir Flight (RT)',
      perNight: 'night',
      partnerBadge: 'Partner',
      gmapsTitle: 'Google Maps & Directions',
      gmapsOpen: 'Open in Google Maps ↗',
      gmapsDir: 'Directions from Cairo ↗',
      gmapsPin: 'Map ↗',
      srcGallery: 'Phone Gallery / Apple Photos',
      srcCamera: 'Take Photo',
      srcDrive: 'Google Drive',
      drivePh: 'Paste Google Drive photo links (one per line)...',
      driveImport: 'Import from Drive',
      openDrive: 'Open Google Drive ↗',
      stayBooking: 'Booking.com ↗',
      stayHotels: 'Google Hotels ↗',
      stayTierLowDesc: 'Boutique guesthouse / serviced stay · Great value & local charm',
      stayTierMidDesc: '4★–5★ resort or heritage hotel · Strong Wi-Fi, pool & breakfast',
      stayTierHighDesc: 'Iconic 5★ luxury palace / eco-lodge · VIP comfort & private service',
    },
    ar: {
      navExplore: 'استكشف', navPlan: 'خطتي', navVault: 'ذكرياتي', navStory: 'حكايتي', navStudio: 'ستوديو',
      signIn: 'دخول', founder: 'المؤسس',
      ctaExplore: 'خطط لسنتك', ctaStory: 'عرض حكاية السنة',
      tailorTitle: 'ظبّط سنتك على مزاجك', tailorSub: 'اختار الميزانية ومين مسافر معاك وشغلك أونلاين والمقارنة العالمية.',
      estYear: 'التكلفة التقديرية للسنة', nightsMo: 'ليالي/شهر',
      budgetTier: 'الميزانية', bAll: 'الكل', bLow: 'اقتصادية', bMid: 'متوسطة', bHigh: 'فاخرة',
      whosGoing: 'مين مسافر معاك؟', selectMulti: '(اختار أكتر من واحد)',
      pSolo: 'مسافر لوحدي', pCouple: 'أنا وزوجتي', pChildren: 'الأولاد', pParents: 'الوالد والوالدة', pFriends: 'أصدقاء', pPets: 'حيوانات أليفة',
      friendsCountLbl: 'عدد الأصدقاء', petTypeLbl: 'النوع', petCountLbl: 'العدد',
      childrenCountLbl: 'عدد الأولاد', childLbl: 'طفل', yrsLbl: 'سنة',
      styleScope: 'الأسلوب والنطاق', mBleisure: 'شغل أونلاين + فسحة', mLeisure: 'فسحة بس',
      sGlobal: '+ بدائل عالمية', sEgypt: 'محلي بس',
      routeTitle: 'أطلس رحلات الـ ١٢ شهر', routeSub: 'اضغط على أي مدينة على الخريطة عشان تشوف الجو والمواصلات والأسعار.',
      hideMap: 'إخفاء الخريطة', showMap: 'إظهار الخريطة',
      twelveTitle: '١٢ شهر في أجمل مواسمهم', twelveSub: 'كل رحلة في أحلى جو ليها ومع الأعياد وأفضل أسعار الفنادق.',
      galleryTitle: 'معرض صور الوجهة',
      tabPlaces: 'الأماكن والثقافة والعروض', tabFood: 'المطاعم والأكل', tabFinds: 'تجارب وهدايا تذكارية', tabBook: 'التذاكر والحجوزات', tabPhotos: 'الصور والمذكرات',
      tryHeading: 'تجارب لازم تجربها هنا', trySub: 'أنشطة وتجارب محلية أصيلة ما تتفوتش في المدينة دي.',
      souvenirHeading: 'هدايا وتذكارات تشتريها', souvenirSub: 'مشغولات يدوية ومنتجات محلية أصيلة تاخدها معاك.',
      addFindPlaceholder: 'أضف تجربة أو هدية تذكارية بنفسك...',
      addTryBtn: '+ أضف تجربة', addSouvenirBtn: '+ أضف تذكار',
      addPhotoTicket: '+ صورة / تذكرة',
      vaultTitle: 'الذكريات', vaultSub: 'كل صورك وتذاكرك متصنفة بالمدينة والمكان والأكلة — تلاقي أي ذكرى في ثواني.',
      storyTitle: '١٢ فصل من حكاية ٢٠٢٧', storySub: 'اتفرج على رحلات سنتك كلها كفيلم تسجيلي هادي وممتع.',
      playStory: 'شغّل حكاية السنة',
      backToEgypt: 'افتح خطة الـ ١٢ شهر الكاملة لمصر ←',
      foundingBanner: 'عرض الأعضاء المؤسسين · سجّل في يناير ٢٠٢٧ واحصل على سنة كاملة مجاناً من ROAMD Pro',
      addPastTrip: '+ أضف رحلة سابقة',
      pastTripTitle: 'أضف رحلة سابقة للأرشيف',
      pastTripSub: 'ارفع صور أو تذاكر أي رحلة قديمة — هنقرا تاريخ كل صورة تلقائي ونرتبها في خزنتك.',
      savePastTrip: 'حفظ الرحلة السابقة',
      vaultEmptyTitle: 'ذكرياتك تبدأ من هنا',
      vaultEmptySub: 'ارفع صور أو تذاكر من أي معلم أو مطعم، أو أضف رحلة سابقة من الزرار فوق.',
      vaultSearchPh: 'ابحث بالمدينة، الأكلة، المكان، أو التذكرة...',
      allChapters: 'كل الشهور والرحلات السابقة',
      allCats: 'كل التصنيفات',
      playChapter: 'شغّل الفصل',
      openPlanner: 'افتح التفاصيل ←',
      signInDesc: 'سجّل دخول أو اعمل حساب جديد لحفظ رحلاتك وذكرياتك وأفلامك.',
      emailPh: 'البريد الإلكتروني',
      passwordPh: 'كلمة المرور',
      signOut: 'تسجيل خروج',
      signUp: 'إنشاء حساب جديد',
      continueGoogle: 'المتابعة بحساب جوجل',
      continuePhone: 'المتابعة برقم الموبايل (SMS)',
      orEmail: 'أو بالبريد الإلكتروني',
      tfLabel: 'مدة الرحلة',
      tfYear: 'السنة كاملة (١٢ شهر)',
      tf2m: 'شهرين (٦٠ يوم)',
      tf1m: 'شهر واحد (٣٠ يوم)',
      tf2w: 'أسبوعين (١٤ يوم)',
      tf1w: 'أسبوع واحد (٧ أيام)',
      tfCustom: 'تواريخ مخصصة',
      dateFrom: 'من',
      dateTo: 'إلى',
      tfPlanTitle: 'خطة رحلتك حسب المدة',
      tfPlanSub: 'أفضل ترتيب للمدن وعدد الليالي والمواصلات والتكلفة التقديرية بالظبط على قد وقتك.',
      tfDay: 'الأيام',
      tfNights: 'ليالي',
      tfTotalEst: 'التكلفة التقديرية للرحلة',
      exportMp4: 'تحميل فيديو MP4',
      exportTitle: 'تصدير فيديو حكايتك',
      exportSub: 'فيديو مجاني وفوري بيتجهز على موبايلك أو جهازك — جاهز للواتساب والريلز أو التليفزيون.',
      exportVertical: 'رأسي 9:16 (ريلز إنستغرام، تيك توك وواتساب)',
      exportSquare: 'مربع 1:1 (بوست إنستغرام)',
      exportWide: 'عريض 16:9 (فيسبوك، يوتيوب وتليفزيون)',
      exportMusic: 'إضافة موسيقى هادئة في الخلفية',
      exportStart: 'تجهيز وتحميل الفيديو',
      exportCancel: 'إلغاء',
      residencyLabel: 'تسعير التذاكر والقطارات',
      resEg: 'مصري / عربي',
      resIntl: 'أجنبي / دولي',
      officialRatesTitle: 'الأسعار الرسمية للتذاكر والمواصلات',
      officialRatesSub: 'أسعار محدثة للمصريين والأجانب من المنصات الرسمية.',
      carRentalLabel: 'إيجار سيارة (يومي)',
      trainLabel: 'قطار تالجو / السكة الحديد',
      flightLabel: 'طيران مصر للطيران (ذهاب وعودة)',
      perNight: 'الليلة',
      partnerBadge: 'شريك',
      gmapsTitle: 'خريطة جوجل والاتجاهات',
      gmapsOpen: 'افتح في خرائط جوجل ↗',
      gmapsDir: 'الاتجاهات من القاهرة ↗',
      gmapsPin: 'خريطة ↗',
      srcGallery: 'معرض الموبايل / Apple Photos',
      srcCamera: 'تصوير بالكاميرا',
      srcDrive: 'جوجل درايف',
      drivePh: 'الصق روابط صور Google Drive (رابط في كل سطر)...',
      driveImport: 'استيراد من Drive',
      openDrive: 'افتح Google Drive ↗',
      stayBooking: 'Booking.com ↗',
      stayHotels: 'فنادق جوجل ↗',
      stayTierLowDesc: 'بيت ضيافة بوتيك أو شقة فندقية · قيمة ممتازة وطابع محلي دافي',
      stayTierMidDesc: 'فندق أو منتجع ٤–٥ نجوم · واي فاي قوي وحمام سباحة وفطار',
      stayTierHighDesc: 'فندق ٥ نجوم فاخر أو نُزل بيئي أيقوني · خدمة VIP ورفاهية كاملة',
    }
  };
  function t(k) { return (COPY[state.lang] || COPY.en)[k] || COPY.en[k] || k; }
  function epLabel(ep) {
    if (state.lang === 'ar' && AR_EPISODES[ep.id]) return AR_EPISODES[ep.id];
    return { month: ep.month, monthShort: ep.monthShort, gov: ep.governorate, title: ep.title, sub: ep.subtitle };
  }

  // ---------- Bespoke Lowercase Bilingual Logo (roamd + Earth-horizon arc · رومـد + Earth-horizon arc) ----------
  function renderLogo(light = false) {
    const col = light ? '#FFFFFF' : 'var(--ink)';
    const arcCol = light ? '#FDBA74' : 'var(--accent)';
    if (state.lang === 'ar') {
      return `
        <span class="roamd-logo-ar" style="color:${col};">
          <span class="text-[28px] sm:text-[32px] tracking-tight leading-none">رومـد</span>
          <svg width="62" height="8" viewBox="0 0 62 8" class="mt-0.5" aria-hidden="true">
            <path d="M2 6.5 Q31 -1 60 6.5" fill="none" stroke="${arcCol}" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </span>
      `;
    }
    return `
      <span class="roamd-logo-en" dir="ltr" style="color:${col};">
        <span class="text-[27px] sm:text-[31px] font-bold leading-none">roamd</span>
        <svg width="86" height="8" viewBox="0 0 86 8" class="mt-0.5" aria-hidden="true">
          <path d="M2 6.5 Q43 -1 84 6.5" fill="none" stroke="${arcCol}" stroke-width="2.2" stroke-linecap="round"/>
        </svg>
      </span>
    `;
  }

  // ---------- Dynamic Country & City Theme Engine ----------
  function applyTheme() {
    const theme = THEMES[state.country] || THEMES.egypt;
    const root = document.documentElement;
    if (theme?.vars) {
      for (const [k, v] of Object.entries(theme.vars)) root.style.setProperty(k, v);
    }
    if (state.view === 'trip' && state.country === 'egypt' && CITY_ACCENTS[state.selectedEpisodeId]) {
      root.style.setProperty('--accent', CITY_ACCENTS[state.selectedEpisodeId].accent);
    }
    if (theme?.patternSvg) {
      const encoded = 'url("data:image/svg+xml,' + encodeURIComponent(theme.patternSvg) + '")';
      root.style.setProperty('--theme-pattern', encoded);
    }
    const dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    root.dir = dir;
    root.lang = state.lang === 'ar' ? 'ar' : 'en';
    if (document.body) document.body.dir = dir;
  }

  // ---------- Helpers ----------
  function locPetType(pt) {
    if (state.lang !== 'ar') return pt;
    const map = { Cats: 'قطط', Dogs: 'كلاب', 'Cats & Dogs': 'قطط وكلاب', Birds: 'طيور', Other: 'أخرى' };
    return map[pt] || pt;
  }
  function getPetSummary() {
    const p = state.party || {};
    const c = Number(p.petCount || 1);
    const kind = locPetType(p.petType || 'Cats');
    return `${num(c)} ${kind}`;
  }
  function getPartyMultiplier() {
    const p = state.party || {};
    let mult = 0, rooms = 0;
    if (p.solo) { mult += 0.68; rooms += 1; }
    else if (p.couple) { mult += 1.0; rooms += 1; }
    if (p.children) {
      const cc = Math.max(1, Number(p.childrenCount || 1));
      const ages = Array.isArray(p.childrenAges) ? p.childrenAges : [];
      for (let i = 0; i < cc; i++) {
        const age = Number(ages[i] ?? 8);
        if (age <= 2) mult += 0.08;
        else if (age <= 11) mult += 0.25;
        else mult += 0.42;
      }
      rooms += Math.ceil(cc / 2);
    }
    if (p.parents) { mult += 0.75; rooms += 1; }
    if (p.friends) {
      const fc = Math.max(1, Number(p.friendsCount || 2));
      mult += fc * 0.42;
      rooms += Math.ceil(fc / 2);
    }
    if (mult === 0) { mult = 1.0; rooms = 1; }
    return { mult, rooms };
  }
  function getPartySummary() {
    const p = state.party || {};
    const parts = [];
    if (p.solo) parts.push(t('pSolo'));
    else if (p.couple) parts.push(t('pCouple'));
    if (p.children) {
      const cc = Math.max(1, Number(p.childrenCount || 1));
      parts.push(`${num(cc)} ${t('pChildren')}`);
    }
    if (p.parents) parts.push(t('pParents'));
    if (p.friends) parts.push(`${num(p.friendsCount || 2)} ${t('pFriends')}`);
    if (p.pets) parts.push(getPetSummary());
    return parts.length ? parts.join(' + ') : t('pCouple');
  }
  const EPISODE_IATA = {
    'ep-01-luxor-aswan': 'LXR',
    'ep-05-south-sinai': 'SSH',
    'ep-06-red-sea': 'HRG',
    'ep-09-marsa-alam': 'RMF',
    'ep-12-nubia-abu-simbel': 'ASW',
  };
  function getTripDates(ep) {
    if (state.timeframe === 'custom' && state.customFrom && state.customTo) {
      return { checkin: state.customFrom, checkout: state.customTo };
    }
    const m = Math.max(1, Math.min(12, Number(ep?.episode || 1)));
    const nights = Math.max(1, Number(state.nightsPerTrip || 3));
    const start = new Date(Date.UTC(2027, m - 1, 12));
    const end = new Date(start.getTime() + nights * 86400000);
    return {
      checkin: start.toISOString().slice(0, 10),
      checkout: end.toISOString().slice(0, 10),
    };
  }
  function getGuestCounts() {
    const p = state.party || {};
    let adults = p.solo ? 1 : p.couple ? 2 : 1;
    if (p.parents) adults += 2;
    if (p.friends) adults += Math.max(1, Number(p.friendsCount || 2));
    const children = p.children ? Math.max(1, Number(p.childrenCount || 2)) : 0;
    const ages = p.children ? Array.from({ length: children }, (_, i) => Number((p.childrenAges || [])[i] ?? 8)) : [];
    const { rooms } = getPartyMultiplier();
    return { adults, children, ages, rooms };
  }
  function buildBookingComUrl(hotelQuery, ep) {
    const { checkin, checkout } = getTripDates(ep);
    const { adults, children, ages, rooms } = getGuestCounts();
    const [cy, cm, cd] = checkin.split('-').map((n) => String(Number(n)));
    const [oy, om, od] = checkout.split('-').map((n) => String(Number(n)));
    const params = new URLSearchParams({
      ss: hotelQuery,
      checkin,
      checkout,
      checkin_year: cy,
      checkin_month: cm,
      checkin_monthday: cd,
      checkout_year: oy,
      checkout_month: om,
      checkout_monthday: od,
      group_adults: String(adults),
      no_rooms: String(rooms),
      group_children: String(children),
      selected_currency: state.currency || 'EGP',
      sb: '1',
      src_elem: 'sb',
    });
    ages.forEach((a) => params.append('age', String(a)));
    return `https://www.booking.com/searchresults.html?${params.toString()}`;
  }
  function buildGoogleHotelsUrl(hotelQuery, ep) {
    const { checkin, checkout } = getTripDates(ep);
    const q = encodeURIComponent(`${hotelQuery} from ${checkin} to ${checkout}`);
    return `https://www.google.com/travel/hotels?q=${q}`;
  }
  function buildFlightSearchUrl(ep) {
    const iata = EPISODE_IATA[ep.id];
    if (!iata) return 'https://www.egyptair.com';
    const { checkin, checkout } = getTripDates(ep);
    const { adults, children } = getGuestCounts();
    const pax = children ? ` ${adults} adults ${children} children` : adults > 1 ? ` ${adults} adults` : '';
    const q = encodeURIComponent(`EgyptAir flights from CAI to ${iata} on ${checkin} returning ${checkout}${pax}`);
    return `https://www.google.com/travel/flights?q=${q}`;
  }
  function getEpisode(id) {
    const found = EPISODES.find((e) => e.id === id);
    if (found) return found;
    const pt = (state.pastTrips || []).find((x) => x.id === id);
    if (pt) return { id: pt.id, month: pt.date || 'Past Trip', monthShort: pt.date || 'Past', governorate: pt.location, title: pt.title, subtitle: pt.location, isPast: true };
    return EPISODES[0];
  }
  function getEpisodePhoto(ep) {
    const u = photos.find((p) => p.episodeId === ep.id);
    return u ? u.dataUrl : (window.ROAMD_MAP_META || {})[ep.id]?.photo || '/images/ep01-luxor.jpg';
  }
  function getGalleryUrls(ep) {
    const local = EPISODE_EXTRAS[ep.id]?.gallery || [getEpisodePhoto(ep)];
    const wiki = (MEDIA.galleries || {})[ep.id] || [];
    const seen = new Set();
    const out = [];
    for (const u of [...local, ...wiki]) {
      if (u && !seen.has(u)) { seen.add(u); out.push(u); }
    }
    return out;
  }
  function getPlacePhoto(ep, placeId) {
    return (MEDIA.places || {})[placeId] || (window.ROAMD_MAP_META || {})[ep.id]?.photo || '/images/ep01-luxor.jpg';
  }
  function getFoodPhoto(ep, foodId) {
    return (MEDIA.food || {})[foodId] || (window.ROAMD_MAP_META || {})[ep.id]?.photo || '/images/ep01-luxor.jpg';
  }
  function getEpisodePlaces(ep) {
    const extraShow = EPISODE_EXTRAS[ep.id]?.show;
    return [...ep.attractions, ...(extraShow ? [extraShow] : []), ...(state.customPlaces[ep.id] || [])];
  }
  function getEpisodeFood(ep) { return [...ep.food, ...(state.customFood[ep.id] || [])]; }
  function getEpisodeBookings(ep) { return state.bookings[ep.id] || []; }
  function getEpisodePhotos(epId) { return photos.filter((p) => p.episodeId === epId); }
  function getStatus(epId) { return state.episodeStatus[epId] || 'Planned'; }
  function activeTierKey() { return state.budgetTier === 'all' ? 'mid' : state.budgetTier; }
  function getSeasonalRateFactor(ep, customCheckin) {
    const { checkin } = customCheckin ? { checkin: customCheckin } : getTripDates(ep);
    const d = new Date(checkin + 'T00:00:00Z');
    if (isNaN(d.getTime())) return { factor: 1, tagEn: 'Est. Market Rate', tagAr: 'سعر سوقي تقديري' };
    const month = d.getUTCMonth() + 1;
    const day = d.getUTCDate();
    const dow = d.getUTCDay(); // 0=Sun..6=Sat
    const isMidweek = dow >= 0 && dow <= 3;

    if (ep.id === 'ep-01-luxor-aswan' && month === 1 && day >= 16) {
      return { factor: 0.80, tagEn: 'Est. Rate · −20% Post-Jan 15 Value', tagAr: 'تقديري · وفر ٢٠٪ بعد ١٥ يناير' };
    }
    if (ep.id === 'ep-05-south-sinai' && month === 5) {
      if ((day >= 1 && day <= 4) || (day >= 15 && day <= 22)) {
        return { factor: 1.25, tagEn: 'Est. Rate · +25% Holiday Peak', tagAr: 'تقديري · ذروة الأعياد +٢٥٪' };
      }
      if (day >= 6 && day <= 13) {
        return { factor: 0.70, tagEn: 'Est. Rate · −30% Mid-May Value', tagAr: 'تقديري · وفر ٣٠٪ وسط مايو' };
      }
    }
    if ((ep.id === 'ep-04-fayoum' || ep.id === 'ep-07-north-coast') && isMidweek) {
      return { factor: 0.72, tagEn: 'Est. Rate · −28% Mid-Week Value', tagAr: 'تقديري · وفر ٢٨٪ وسط الأسبوع' };
    }
    if (ep.id === 'ep-12-nubia-abu-simbel' && month === 12 && day <= 18) {
      return { factor: 0.65, tagEn: 'Est. Rate · −35% Pre-NYE Value', tagAr: 'تقديري · وفر ٣٥٪ قبل رأس السنة' };
    }
    if (state.timeframe === 'custom' && isMidweek) {
      return { factor: 0.88, tagEn: 'Est. Rate · −12% Weekday Value', tagAr: 'تقديري · وفر ١٢٪ أيام الأسبوع' };
    }
    return { factor: 1.0, tagEn: 'Est. Market Rate', tagAr: 'سعر سوقي تقديري' };
  }
  function calcDomesticForTier(ep, tierKey, customNights) {
    const tier = ep.pricing.tiers[tierKey] || ep.pricing.tiers.mid;
    const { mult } = getPartyMultiplier();
    const { factor } = getSeasonalRateFactor(ep);
    const n = customNights || state.nightsPerTrip || 3;
    return Math.round((tier.nightlyEgp * factor * n + tier.transportEgp + tier.dailyFoodActEgp * n) * mult);
  }
  const TIMEFRAME_ROUTES = {
    '1m': [
      { id: 'ep-10-giza-saqqara', nights: 3, transit: 'Start · Cairo Intl' },
      { id: 'ep-03-historic-cairo', nights: 2, transit: '35 min car' },
      { id: 'ep-08-alexandria', nights: 2, transit: '2.5h train / car' },
      { id: 'ep-02-siwa', nights: 3, transit: 'Private SUV via Marsa Matrouh' },
      { id: 'ep-04-fayoum', nights: 2, transit: 'Highway car transfer' },
      { id: 'ep-11-white-desert', nights: 2, transit: '4×4 desert transfer' },
      { id: 'ep-01-luxor-aswan', nights: 4, transit: '1h flight / sleeper train' },
      { id: 'ep-12-nubia-abu-simbel', nights: 3, transit: '3h Nile train / cruise' },
      { id: 'ep-09-marsa-alam', nights: 3, transit: '4.5h scenic coastal drive' },
      { id: 'ep-06-red-sea', nights: 3, transit: '3h Red Sea highway' },
      { id: 'ep-05-south-sinai', nights: 3, transit: '45m flight / Hurghada–Sharm ferry' },
    ],
    '2m': [
      { id: 'ep-10-giza-saqqara', nights: 5, transit: 'Start · Cairo Intl' },
      { id: 'ep-03-historic-cairo', nights: 5, transit: '35 min car' },
      { id: 'ep-08-alexandria', nights: 5, transit: '2.5h train / car' },
      { id: 'ep-07-north-coast', nights: 5, transit: '2h coastal drive' },
      { id: 'ep-02-siwa', nights: 5, transit: '4h desert highway' },
      { id: 'ep-04-fayoum', nights: 4, transit: 'Private SUV transfer' },
      { id: 'ep-11-white-desert', nights: 3, transit: '4×4 safari transfer' },
      { id: 'ep-01-luxor-aswan', nights: 6, transit: '1h flight / train' },
      { id: 'ep-12-nubia-abu-simbel', nights: 5, transit: '3h Nile cruise / train' },
      { id: 'ep-09-marsa-alam', nights: 5, transit: '4.5h desert-to-sea drive' },
      { id: 'ep-06-red-sea', nights: 6, transit: '3h Red Sea highway' },
      { id: 'ep-05-south-sinai', nights: 6, transit: '45m flight / ferry' },
    ],
    '2w': [
      { id: 'ep-10-giza-saqqara', nights: 3, transit: 'Start · Cairo Intl' },
      { id: 'ep-08-alexandria', nights: 2, transit: '2.5h train / car' },
      { id: 'ep-01-luxor-aswan', nights: 3, transit: '1h domestic flight' },
      { id: 'ep-12-nubia-abu-simbel', nights: 3, transit: '3h Nile train / dahabiya' },
      { id: 'ep-06-red-sea', nights: 3, transit: '4h scenic drive / flight' },
    ],
    '1w': [
      { id: 'ep-01-luxor-aswan', nights: 7, transit: 'Single-base relaxed week · Direct flight / train' },
    ],
  };
  function buildTimeframePlan(tf) {
    let stopsDef = TIMEFRAME_ROUTES[tf];
    let customStartDate = null;
    if (tf === 'custom') {
      const d1 = new Date((state.customFrom || '2027-01-10') + 'T00:00:00');
      const d2 = new Date((state.customTo || '2027-01-24') + 'T00:00:00');
      const totalDays = Math.max(1, Math.min(365, Math.round((d2 - d1) / 86400000) || 3));
      customStartDate = isNaN(d1.getTime()) ? null : d1;
      const startMonthIdx = customStartDate ? customStartDate.getMonth() : 0;
      const seasonalEp = EPISODES[startMonthIdx] || EPISODES[0];

      if (totalDays <= 5) {
        // Short 1–5 day getaway: stay in ONE best-in-season destination (no exhausting city-hopping)
        stopsDef = [
          {
            id: seasonalEp.id,
            nights: totalDays,
            transit: state.lang === 'ar' ? 'وجهة واحدة مثالية لهذا الشهر بدون إرهاق تنقل' : 'Single best-in-season destination · Zero city-hopping',
          },
        ];
      } else if (totalDays <= 9) {
        // 6–9 day trip (~1 week): stay deep in 1 seasonal destination (or 1 region)
        stopsDef = [
          {
            id: seasonalEp.id,
            nights: totalDays,
            transit: state.lang === 'ar' ? 'أسبوع هادي في أفضل وجهة لهذا الموسم' : 'Relaxed full week in this month’s peak-season destination',
          },
        ];
      } else {
        const base = totalDays <= 18 ? TIMEFRAME_ROUTES['2w'] : totalDays <= 40 ? TIMEFRAME_ROUTES['1m'] : TIMEFRAME_ROUTES['2m'];
        const baseTotal = base.reduce((acc, s) => acc + s.nights, 0);
        let rem = totalDays;
        stopsDef = base.map((s, idx) => {
          const n = idx === base.length - 1 ? Math.max(1, rem) : Math.max(1, Math.round((s.nights / baseTotal) * totalDays));
          rem = Math.max(1, rem - n);
          return { ...s, nights: n };
        });
      }
    }
    if (!stopsDef) return null;
    const tk = activeTierKey();
    let day = 1, totalLow = 0, totalHigh = 0, totalActive = 0;
    const stops = stopsDef.map((s) => {
      const ep = getEpisode(s.id);
      const startDay = day;
      const endDay = day + s.nights - 1;
      let dateRange = '';
      if (customStartDate) {
        const sd = new Date(customStartDate.getTime() + (startDay - 1) * 86400000);
        const ed = new Date(customStartDate.getTime() + (endDay - 1) * 86400000);
        const fmt = (d) => d.toLocaleDateString(state.lang === 'ar' ? 'ar-EG' : 'en-US', { month: 'short', day: 'numeric' });
        dateRange = `${fmt(sd)} – ${fmt(ed)}`;
      }
      day += s.nights;
      const costLow = calcDomesticForTier(ep, 'low', s.nights);
      const costHigh = calcDomesticForTier(ep, 'high', s.nights);
      const costActive = calcDomesticForTier(ep, tk, s.nights);
      totalLow += costLow; totalHigh += costHigh; totalActive += costActive;
      return { ep, nights: s.nights, startDay, endDay, dateRange, transit: s.transit, costLow, costHigh, costActive };
    });
    return { totalDays: day - 1, stops, totalLow, totalHigh, totalActive };
  }
  function calcIntlForTier(ep, tierKey) {
    const base3n = ep.pricing.intlAlt?.total3NightEgp?.[tierKey] || 0;
    const { mult } = getPartyMultiplier();
    return Math.round(base3n * ((state.nightsPerTrip || 3) / 3) * mult);
  }
  function getPetAdvice(ep) {
    const petLabel = getPetSummary();
    const roadTrips = ['ep-02-siwa', 'ep-03-historic-cairo', 'ep-04-fayoum', 'ep-06-red-sea', 'ep-07-north-coast', 'ep-08-alexandria', 'ep-10-giza-saqqara'];
    if (ep.id === 'ep-11-white-desert') return { ok: false, label: state.lang === 'ar' ? `يُفضّل جليس لـ ${petLabel}` : `Pet sitter advised (${petLabel})`, note: `Overnight desert camping is not ideal for ${petLabel}—arrange a trusted pet sitter for this 2-night safari.` };
    if (roadTrips.includes(ep.id)) return { ok: true, label: state.lang === 'ar' ? `مناسب لـ ${petLabel} بالسيارة` : `Road-trip friendly (${petLabel})`, note: `Drive with ventilated carriers/harnesses for ${petLabel} and book a private pet-friendly villa, chalet, or apartment.` };
    return { ok: true, label: state.lang === 'ar' ? `تأكيد إقامة لـ ${petLabel}` : `Verify pet-friendly stay (${petLabel})`, note: `Domestic flights cap in-cabin pets—verify airline pet rules for ${petLabel} or book a private van + pet-friendly villa.` };
  }
  function getAccessibilityNote(ep) {
    if (ep.id === 'ep-11-white-desert' || ep.id === 'ep-02-siwa') return 'Long desert drives and soft sand—use a comfortable private SUV with rest stops and ground-floor oasis suites.';
    if (ep.id === 'ep-05-south-sinai') return 'Skip the Mount Sinai summit climb for elderly parents—visit St. Catherine’s Monastery courtyard and beachfront resorts.';
    return 'Request ground-floor or elevator suites, private air-conditioned transfers, and morning sightseeing before 10:30 AM.';
  }
  function computeMetrics() {
    const tk = activeTierKey();
    let annualLow = 0, annualMid = 0, annualHigh = 0, annualActive = 0;
    for (const ep of EPISODES) {
      annualLow += calcDomesticForTier(ep, 'low');
      annualMid += calcDomesticForTier(ep, 'mid');
      annualHigh += calcDomesticForTier(ep, 'high');
      const dom = calcDomesticForTier(ep, tk);
      const intl = calcIntlForTier(ep, tk);
      annualActive += state.scopeMode === 'global' && state.swappedEpisodes[ep.id] && intl > 0 ? intl : dom;
    }
    return { annualLow, annualMid, annualHigh, annualActive };
  }

  // ---------- Calm, Uncrowded Header ----------
  function renderHeader() {
    const isFounder = (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL;
    const links = [
      { id: 'year', label: t('navExplore') },
      { id: 'trip', label: t('navPlan') },
      { id: 'vault', label: t('navVault') },
      { id: 'storyboard', label: t('navStory') },
      { id: 'studio', label: t('navStudio') },
    ];
    return `
      <header class="sticky top-0 z-30 backdrop-blur-xl border-b border-stone-200/70" style="background-color: color-mix(in srgb, var(--bg-canvas) 90%, transparent);">
        <div class="max-w-6xl mx-auto px-5 sm:px-8 h-20 flex items-center justify-between gap-6">
          <button onclick="Roamd.go('year')" class="cursor-pointer text-start">
            ${renderLogo(false)}
          </button>

          <nav class="hidden md:flex items-center gap-9">
            ${links
              .map(
                (l) => `
              <button onclick="Roamd.go('${l.id}')" class="text-[15px] transition-colors cursor-pointer pb-1 ${
                  state.view === l.id
                    ? 'font-semibold border-b-2 border-theme-accent text-stone-950'
                    : 'text-stone-500 hover:text-stone-950 font-medium'
                }">${l.label}</button>`
              )
              .join('')}
          </nav>

          <div class="flex items-center gap-3 sm:gap-4">
            <button onclick="Roamd.toggleLang()" class="text-sm font-semibold px-3.5 py-1.5 rounded-full border border-stone-300/80 bg-white/80 text-stone-800 hover:border-stone-500 cursor-pointer">
              ${state.lang === 'ar' ? 'EN' : 'عربي'}
            </button>

            <select onchange="Roamd.setCurrency(this.value)" aria-label="Currency" class="bg-transparent text-sm font-semibold text-stone-700 hover:text-stone-950 outline-none cursor-pointer">
              ${[['EGP', 'ج.م'], ['USD', 'دولار'], ['EUR', 'يورو'], ['GBP', 'إسترليني']].map(([c, cAr]) => `<option value="${c}" ${state.currency === c ? 'selected' : ''}>${state.lang === 'ar' ? cAr : c}</option>`).join('')}
            </select>

            <div class="relative" data-profile-box="1">
              ${
                state.userEmail
                  ? `<button type="button" onclick="Roamd.toggleProfileMenu()" class="flex items-center gap-2 ps-1.5 pe-3 py-1 rounded-full border transition-colors cursor-pointer ${
                      isFounder ? 'bg-theme-soft text-theme-accent border-theme-accent/30' : 'bg-white text-stone-900 border-stone-300/80 hover:border-stone-500'
                    }">
                      ${
                        state.profile?.avatar
                          ? `<img src="${state.profile.avatar}" class="w-7 h-7 rounded-full object-cover" />`
                          : `<span class="w-7 h-7 rounded-full bg-stone-900 text-white text-xs font-bold flex items-center justify-center uppercase">${esc((state.profile?.displayName || state.userEmail || 'R')[0])}</span>`
                      }
                      <span class="hidden sm:inline text-sm font-semibold max-w-[110px] truncate">${esc(state.profile?.displayName || (isFounder ? t('founder') : state.userEmail.split('@')[0]))}</span>
                      <svg class="w-3.5 h-3.5 opacity-70 transition-transform ${state.profileMenuOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                    </button>
                    ${
                      state.profileMenuOpen
                        ? `<div class="absolute end-0 mt-2 w-60 bg-white rounded-2xl border border-stone-200 shadow-2xl p-2 space-y-0.5 z-40 fade-soft text-start">
                            <div class="px-3 py-2.5 border-b border-stone-100 mb-1">
                              <div class="text-sm font-semibold text-stone-900 truncate">${esc(state.profile?.displayName || (isFounder ? t('founder') : state.userEmail.split('@')[0]))}</div>
                              <div class="text-xs text-stone-500 truncate">${esc(state.userEmail)}</div>
                            </div>
                            <button type="button" onclick="Roamd.openProfile('overview')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'ملفي الشخصي' : 'My Profile'}</span>
                            </button>
                            <button type="button" onclick="Roamd.openProfile('stays')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'الفنادق والحجوزات' : 'Hotels & Bookings'}</span>
                              <span class="text-xs text-stone-400">${num(Object.values(state.bookings || {}).reduce((a, b) => a + (b?.length || 0), 0))}</span>
                            </button>
                            ${
                              isFounder
                                ? `<button type="button" onclick="Roamd.go('studio')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-amber-50/80 hover:bg-amber-100/80 text-sm font-semibold text-amber-950 cursor-pointer">
                                    <span>📣 ${state.lang === 'ar' ? 'استوديو التسويق (المؤسس)' : 'Founder Promo Studio'}</span>
                                    <span class="text-[10px] font-bold uppercase text-amber-700">Admin</span>
                                  </button>`
                                : ''
                            }
                            <button type="button" onclick="Roamd.go('vault')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'سجل الرحلات والذكريات' : 'History & Memories'}</span>
                              <span class="text-xs text-stone-400">${num(photos.length)}</span>
                            </button>
                            <button type="button" onclick="Roamd.openProfile('docs')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'وثائق السفر (جواز، فيزا، رخصة)' : 'Travel Documents Wallet'}</span>
                              <span class="text-xs font-semibold text-teal-700">${num((state.travelDocs || []).length)}</span>
                            </button>
                            <button type="button" onclick="Roamd.openProfile('passport')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'جواز سفر رومـد (الأختام)' : 'roamd Passport Stamps'}</span>
                              <span class="text-xs font-semibold text-theme-accent">${num(getEarnedStamps().length)}/${num(EPISODES.length)}</span>
                            </button>
                            <button type="button" onclick="Roamd.openProfile('settings')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'الإعدادات والحساب' : 'Settings'}</span>
                            </button>
                            <button type="button" onclick="Roamd.toggleLang()" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'اللغة' : 'Language'}</span>
                              <span class="text-xs font-semibold text-theme-accent">${state.lang === 'ar' ? 'العربية → EN' : 'EN → عربي'}</span>
                            </button>
                            <button type="button" onclick="Roamd.openProfile('trash')" class="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-stone-50 text-sm font-medium text-stone-800 cursor-pointer">
                              <span>${state.lang === 'ar' ? 'سلة المحذوفات' : 'Trash'}</span>
                              ${(state.trash || []).length ? `<span class="text-xs font-semibold text-rose-600">${num(state.trash.length)}</span>` : '<span class="text-xs text-stone-400">0</span>'}
                            </button>
                            <div class="pt-1 mt-1 border-t border-stone-100">
                              <button type="button" onclick="Roamd.signOut()" class="w-full text-start px-3 py-2 rounded-xl hover:bg-rose-50 text-sm font-semibold text-rose-700 cursor-pointer">
                                ${t('signOut')}
                              </button>
                            </div>
                          </div>`
                        : ''
                    }`
                  : `<button onclick="Roamd.openSignIn()" class="text-sm font-semibold px-4 py-2 rounded-full transition-colors cursor-pointer bg-stone-900 text-stone-50 hover:bg-stone-800">
                      ${t('signIn')}
                    </button>`
              }
            </div>
          </div>
        </div>
      </header>
    `;
  }

  function renderMobileBottomNav() {
    const items = [
      { id: 'year', label: t('navExplore'), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18zM3.6 9h16.8M3.6 15h16.8M12 3a14.5 14.5 0 010 18M12 3a14.5 14.5 0 000 18"/>' },
      { id: 'trip', label: t('navPlan'), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9 6.75V15m6-6v8.25m.503 3.498l4.875-2.437c.381-.19.622-.58.622-1.006V4.82c0-.836-.88-1.38-1.628-1.006l-3.869 1.934c-.317.159-.69.159-1.006 0L9.503 3.252a1.125 1.125 0 00-1.006 0L3.622 5.689C3.24 5.88 3 6.27 3 6.695V19.18c0 .836.88 1.38 1.628 1.006l3.869-1.934c.317-.159.69-.159 1.006 0l4.994 2.497c.317.158.69.158 1.006 0z"/>' },
      { id: 'vault', label: t('navVault'), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 19.5h16.5a1.5 1.5 0 001.5-1.5V6a1.5 1.5 0 00-1.5-1.5H3.75A1.5 1.5 0 002.25 6v12a1.5 1.5 0 001.5 1.5z"/>' },
      { id: 'storyboard', label: t('navStory'), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M5.25 5.653c0-.856.917-1.398 1.667-.986l11.54 6.348a1.125 1.125 0 010 1.971l-11.54 6.347a1.125 1.125 0 01-1.667-.985V5.653z"/>' },
      { id: 'studio', label: t('navStudio'), icon: '<path stroke-linecap="round" stroke-linejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z"/>' },
    ];
    return `
      <nav class="md:hidden fixed bottom-0 inset-x-0 z-30 border-t border-stone-200/80 backdrop-blur-xl px-2 py-2 flex items-center justify-around" style="background-color: color-mix(in srgb, var(--bg-canvas) 95%, transparent); padding-bottom: max(0.5rem, env(safe-area-inset-bottom));">
        ${items
          .map(
            (l) => `
          <button onclick="Roamd.go('${l.id}')" class="flex flex-col items-center justify-center gap-1 px-3 py-1.5 rounded-2xl min-w-[64px] transition-colors cursor-pointer ${
              state.view === l.id ? 'text-theme-accent bg-theme-soft font-semibold' : 'text-stone-500 font-medium'
            }">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24">${l.icon}</svg>
            <span class="text-[11px] leading-none">${l.label}</span>
          </button>`
          )
          .join('')}
      </nav>
    `;
  }

  // ---------- View 1: Explore & Year Atlas ----------
  function renderYearPlan(metrics) {
    const theme = THEMES[state.country] || THEMES.egypt;
    const isAr = state.lang === 'ar';
    const p = state.party || {};

    return `
      <main>
        <!-- Founding Member clickable top announcement -->
        <button type="button" onclick="${state.userEmail ? "Roamd.openProfile('overview')" : "Roamd.openSignIn('signup')"}" class="w-full block text-center py-2.5 px-4 text-xs sm:text-sm font-medium text-white hover:opacity-95 transition-opacity cursor-pointer" style="background-color: var(--accent);">
          ${t('foundingBanner')}
        </button>

        <!-- Full-Bleed Architectural Travel Hero + Country Theme Switcher + 12-Month Season Ribbon -->
        <section class="relative min-h-[540px] sm:min-h-[600px] w-full overflow-hidden flex flex-col justify-between">
          <img src="${theme.heroPhoto}" alt="${theme.nameEn}" class="absolute inset-0 w-full h-full object-cover transition-all duration-700" />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/40 to-stone-950/25"></div>

          <!-- Top Floating Country Theme Switcher (Fits on 1 Single Line on Mobile & Desktop) -->
          <div class="relative z-10 max-w-6xl mx-auto w-full px-4 sm:px-8 pt-5 sm:pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div class="pill-rail gap-1 sm:gap-1.5 p-1 sm:p-1.5 rounded-full bg-stone-950/50 backdrop-blur-md border border-white/15 max-w-full self-start">
              ${Object.values(THEMES)
                .map(
                  (c) => `
                <button onclick="Roamd.setCountry('${c.id}')" class="px-2.5 sm:px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                    state.country === c.id
                      ? 'bg-white text-stone-900 shadow-sm'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  }">${c.flag} ${isAr ? c.nameAr : c.nameEn}</button>`
                )
                .join('')}
            </div>
            <span class="self-start sm:self-auto px-3.5 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/20 text-white text-[11px] sm:text-xs font-semibold tracking-wider uppercase">
              ${isAr ? theme.seasonTagAr : theme.seasonTagEn}
            </span>
          </div>

          <!-- Center Editorial Headline -->
          <div class="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 py-10 text-white space-y-5">
            <h1 class="font-editorial text-5xl sm:text-7xl font-semibold leading-[1.04] max-w-3xl">
              ${isAr ? theme.heroHeadlineAr : theme.heroHeadlineEn}
            </h1>
            <p class="text-stone-200 text-base sm:text-xl max-w-2xl leading-relaxed font-normal">
              ${isAr ? theme.heroSubAr : theme.heroSubEn}
            </p>
            <div class="pill-rail gap-3 pt-1">
              <button onclick="document.getElementById('planSection')?.scrollIntoView({behavior:'smooth'})" class="px-7 py-3.5 rounded-full bg-white text-stone-900 hover:bg-stone-100 text-sm font-semibold transition-colors cursor-pointer">
                ${t('ctaExplore')}
              </button>
              <button onclick="Roamd.openMovie()" class="px-7 py-3.5 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/25 text-white text-sm font-semibold transition-colors cursor-pointer">
                ${t('ctaStory')}
              </button>
            </div>
          </div>

          <!-- Authentic 35mm Cinema Filmstrip (12-Month Storytelling Reel for ALL Countries) -->
          ${
            state.country === 'egypt'
              ? `<div class="relative z-10 w-full cinema-reel">
                  <div class="cinema-sprockets"></div>
                  <div id="roamdFilmstripTrack" class="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 flex items-stretch gap-3 overflow-x-auto no-scrollbar select-none">
                    ${EPISODES.map((ep, idx) => {
                      const lbl = epLabel(ep);
                      const frameNo = String(idx + 1).padStart(2, '0');
                      return `
                        <button onclick="Roamd.openEpisode('${ep.id}')" class="cinema-frame shrink-0 w-[148px] sm:w-[168px] rounded-lg p-1.5 text-start cursor-pointer group">
                          <div class="flex items-center justify-between text-[9px] font-mono tracking-widest text-amber-400/90 px-0.5 pb-1">
                            <span>${num(frameNo)} · ${esc(lbl.monthShort.toUpperCase())}</span>
                            <span class="text-stone-400">${num(ep.climate.avgC)}</span>
                          </div>
                          <div class="relative w-full aspect-[16/10] rounded-[4px] overflow-hidden bg-black">
                            <img src="${getEpisodePhoto(ep)}" draggable="false" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
                            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
                            <div class="absolute bottom-1 inset-x-1.5 text-[11px] font-semibold text-white truncate">${esc(lbl.gov.split('(')[0].trim())}</div>
                          </div>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <div class="cinema-sprockets"></div>
                </div>`
              : `<div class="relative z-10 w-full cinema-reel">
                  <div class="cinema-sprockets"></div>
                  <div id="roamdFilmstripTrack" class="max-w-6xl mx-auto px-4 sm:px-8 py-2.5 flex items-stretch gap-3 overflow-x-auto no-scrollbar select-none">
                    ${(theme.highlights || []).map((h, idx) => {
                      const frameNo = String(idx + 1).padStart(2, '0');
                      return `
                        <button onclick="Roamd.openCountryChapter('${theme.id}', ${idx})" class="cinema-frame shrink-0 w-[148px] sm:w-[168px] rounded-lg p-1.5 text-start cursor-pointer group">
                          <div class="flex items-center justify-between text-[9px] font-mono tracking-widest text-amber-400/90 px-0.5 pb-1">
                            <span>${num(frameNo)} · ${esc(isAr ? (h.monthAr || h.month) : h.month.toUpperCase())}</span>
                            <span class="text-stone-400">${num(h.avgC)}</span>
                          </div>
                          <div class="relative w-full aspect-[16/10] rounded-[4px] overflow-hidden bg-black">
                            <img src="${h.photo}" onerror="this.onerror=null;this.src='${theme.heroPhoto}'" draggable="false" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 pointer-events-none" />
                            <div class="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent"></div>
                            <div class="absolute bottom-1 inset-x-1.5 text-[11px] font-semibold text-white truncate">${esc(isAr ? (h.cityAr || h.city) : h.city)}</div>
                          </div>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <div class="cinema-sprockets"></div>
                </div>`
          }
        </section>

        ${
          state.country !== 'egypt'
            ? renderCountryPackPreview(theme, isAr)
            : renderEgyptFullYear(metrics, p, isAr)
        }
      </main>
    `;
  }

  function renderCountryPackPreview(theme, isAr) {
    const tf = state.timeframe === 'year' ? '2w' : state.timeframe;
    const targetDays = tf === '2m' ? 60 : tf === '1m' ? 30 : tf === '1w' ? 7 : 14;
    const highlights = theme.highlights || [];
    const perStop = Math.max(2, Math.floor(targetDays / Math.max(1, highlights.length)));
    let curDay = 1;
    let totalEst = 0;
    const timed = highlights.map((h, i) => {
      const n = i === highlights.length - 1 ? Math.max(2, targetDays - curDay + 1) : perStop;
      const start = curDay;
      const end = curDay + n - 1;
      curDay += n;
      const cost = Math.round((h.est3nEgp / 3) * n * getPartyMultiplier().mult);
      totalEst += cost;
      return { ...h, nights: n, start, end, cost };
    });

    return `
      <div id="planSection" class="max-w-6xl mx-auto px-5 sm:px-8 py-12 space-y-10">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">${isAr ? theme.seasonTagAr : theme.seasonTagEn}</div>
            <h2 class="font-editorial text-4xl font-semibold text-stone-900 mt-1">${isAr ? `خطط رحلتك في ${theme.nameAr}` : `Curated Route in ${theme.nameEn}`}</h2>
          </div>
          <div class="pill-rail gap-2.5">
            <select onchange="Roamd.setTimeframe(this.value)" aria-label="${t('tfLabel')}" class="px-4 py-2.5 rounded-full border border-stone-300 bg-white text-sm font-semibold text-stone-800 cursor-pointer">
              <option value="1w" ${tf === '1w' ? 'selected' : ''}>${t('tf1w')}</option>
              <option value="2w" ${tf === '2w' ? 'selected' : ''}>${t('tf2w')}</option>
              <option value="1m" ${tf === '1m' ? 'selected' : ''}>${t('tf1m')}</option>
            </select>
            <button onclick="Roamd.setCountry('egypt')" class="px-5 py-2.5 rounded-full bg-theme-accent text-white text-sm font-semibold cursor-pointer">
              ${t('backToEgypt')}
            </button>
          </div>
        </div>

        <div class="bg-white rounded-3xl border border-stone-200/80 px-6 py-4 flex flex-wrap items-center justify-between gap-4">
          <div class="text-sm text-stone-600">${isAr ? `خطة موسمية مقترحة لـ ${num(highlights.length)} محطات (${esc(getPartySummary())})` : `Curated ${highlights.length}-stop seasonal calendar (${esc(getPartySummary())})`}</div>
          <div class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">${t('tfTotalEst')}: ${fmtMoney(totalEst)}</div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${timed
            .map(
              (h, idx) => `
            <article onclick="Roamd.openCountryChapter('${theme.id}', ${idx})" class="bg-white rounded-3xl border border-stone-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group">
              <div class="relative h-56">
                <img src="${h.photo}" onerror="this.onerror=null;this.src='${theme.heroPhoto}'" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div class="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-transparent to-transparent"></div>
                <span class="absolute top-4 left-4 px-3.5 py-1 rounded-full bg-white/92 text-stone-900 text-xs font-semibold">${esc(isAr ? (h.monthAr || h.month) : h.month)} · ${num(h.nights)} ${t('tfNights')}</span>
                <span class="absolute top-4 right-4 px-3.5 py-1 rounded-full bg-stone-950/60 text-white text-xs font-medium">${num(h.avgC)}</span>
                <div class="absolute bottom-4 left-5 right-5 text-white">
                  <h3 class="font-editorial text-2xl sm:text-3xl font-semibold">${esc(isAr ? (h.cityAr || h.city) : h.city)}</h3>
                </div>
              </div>
              <div class="p-6 space-y-4">
                <div class="flex items-start justify-between gap-4">
                  <div class="space-y-1">
                    <p class="text-sm text-stone-700 leading-relaxed">${esc(isAr ? (h.bestForAr || h.bestFor) : h.bestFor)}</p>
                    <div class="text-xs text-stone-400 font-medium">${isAr ? `واي فاي للعمل عن بُعد: ${num(h.wifi)}` : `Remote Work Wi-Fi: ${esc(h.wifi)}`}</div>
                  </div>
                  <div class="text-end shrink-0">
                    <div class="text-xs text-stone-400">${num(h.nights)} ${t('tfNights')}</div>
                    <div class="text-base font-bold text-stone-900">${fmtMoney(h.cost)}</div>
                  </div>
                </div>
                <div class="flex flex-wrap items-center gap-1.5 pt-2 border-t border-stone-100" onclick="event.stopPropagation()">
                  <a href="https://www.booking.com/searchresults.html?ss=${encodeURIComponent(`${h.city}, ${theme.nameEn}`)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-semibold">${t('stayBooking')}</a>
                  <a href="https://www.google.com/travel/hotels?q=${encodeURIComponent(`${h.city}, ${theme.nameEn}`)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-white hover:bg-stone-100 border border-stone-300 text-stone-800 text-[11px] font-semibold">${t('stayHotels')}</a>
                  <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${h.city}, ${theme.nameEn}`)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-white hover:bg-stone-100 border border-stone-300 text-stone-700 text-[11px] font-semibold">${t('gmapsPin')}</a>
                </div>
              </div>
            </article>`
            )
            .join('')}
        </div>

        ${renderTravelAdvisoryCard(theme.id, isAr)}
      </div>
    `;
  }

  function renderTravelAdvisoryCard(countryId, isAr) {
    const adv = (window.ROAMD_ADVISORIES || {})[countryId];
    const embassies = window.ROAMD_EMBASSIES || {};
    const unrest = window.ROAMD_UNREST_GUARDRAIL || [];
    if (!adv) return '';
    const nat = state.nationality || 'EG';
    const embObj = embassies[nat]?.[countryId] || null;
    const embSearchUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${embObj ? embObj.name : `${nat} Embassy in ${countryId}`}`)}`;
    const em = adv.emergency || {};
    const statusBadge = adv.status === 'danger'
      ? 'bg-rose-100 text-rose-800 border-rose-300'
      : adv.status === 'caution'
        ? 'bg-amber-100 text-amber-900 border-amber-300'
        : 'bg-emerald-100 text-emerald-900 border-emerald-300';
    return `
      <section class="bg-white/95 rounded-3xl border border-stone-200/85 p-6 sm:p-8 shadow-xs space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100 pb-4">
          <div>
            <div class="text-xs font-bold uppercase tracking-[0.18em] text-stone-400">${isAr ? 'قواعد الدخول، السلامة، والطوارئ' : 'Entry Rules, Safety Tips & Emergency Contacts'}</div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${isAr ? 'التأشيرات، المسموح والممنوع، السفارة والطوارئ' : 'Visa, Customs, Dos & Don’ts & Embassy Routing'}</h3>
          </div>
          <span class="self-start sm:self-auto px-3.5 py-1.5 rounded-full border text-xs font-bold ${statusBadge}">
            ${adv.status === 'danger' ? '⛔' : adv.status === 'caution' ? '⚠️' : '✅'} ${esc(isAr ? adv.statusAr : adv.statusEn)}
          </span>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-2xl bg-sky-50/60 border border-sky-200/80 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-xs font-bold uppercase tracking-wider text-sky-900">🛂 ${isAr ? 'التأشيرة وقواعد الدخول' : 'Visa & Entry Rules'}</span>
              ${adv.visaUrl ? `<a href="${adv.visaUrl}" target="_blank" rel="noopener" class="text-[11px] font-bold text-sky-700 hover:underline">${isAr ? 'الموقع الرسمي ↗' : 'Official Portal ↗'}</a>` : ''}
            </div>
            <p class="text-sm text-stone-700 leading-relaxed">${esc(isAr ? adv.visaAr : adv.visaEn)}</p>
          </div>
          <div class="p-4 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-teal-900">🩺 ${isAr ? 'المتطلبات الطبية والتطعيمات' : 'Medical & Health Entry'}</div>
            <p class="text-sm text-stone-700 leading-relaxed">${esc(isAr ? adv.medicalAr : adv.medicalEn)}</p>
          </div>
          <div class="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200/80 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-emerald-900">✓ ${isAr ? 'المسموح به & نصائح افعل (Do’s)' : 'Allowed & Smart Do’s'}</div>
            <p class="text-sm text-stone-700 leading-relaxed">${esc(isAr ? adv.allowedAr : adv.allowedEn)} ${esc(isAr ? adv.dosAr : adv.dosEn)}</p>
          </div>
          <div class="p-4 rounded-2xl bg-rose-50/70 border border-rose-200/90 space-y-1.5">
            <div class="text-xs font-bold uppercase tracking-wider text-rose-900">⛔ ${isAr ? 'الممنوع & تجنّب (Don’ts & Late-Night)' : 'Prohibited & Avoid (Don’ts & Late-Night)'}</div>
            <p class="text-sm text-stone-800 leading-relaxed">${esc(isAr ? adv.prohibitedAr : adv.prohibitedEn)} ${esc(isAr ? adv.dontsAr : adv.dontsEn)}</p>
          </div>
        </div>

        <!-- Emergency Dial Bar & Nationality-Routed Embassy / Consulate -->
        <div class="p-5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="text-xs font-bold uppercase tracking-wider text-stone-900">🆘 ${isAr ? 'أرقام الطوارئ وتوجيه السفارة حسب جنسيتك' : 'Emergency Numbers & Embassy Routing by Nationality'}</div>
              <div class="flex flex-wrap gap-2 mt-2 text-xs font-bold">
                ${em.police ? `<a href="tel:${em.police}" class="px-3 py-1 rounded-full bg-white border border-stone-300 text-stone-900 hover:border-stone-900">🚔 ${isAr ? 'الشرطة' : 'Police'}: ${num(em.police)}</a>` : ''}
                ${em.ambulance ? `<a href="tel:${em.ambulance}" class="px-3 py-1 rounded-full bg-white border border-stone-300 text-rose-700 hover:border-rose-700">🚑 ${isAr ? 'الإسعاف' : 'Ambulance'}: ${num(em.ambulance)}</a>` : ''}
                ${em.touristPolice ? `<a href="tel:${em.touristPolice}" class="px-3 py-1 rounded-full bg-white border border-stone-300 text-teal-800 hover:border-teal-800">🛡️ ${isAr ? 'شرطة السياحة' : 'Tourist Police'}: ${num(em.touristPolice)}</a>` : ''}
                ${em.fire ? `<a href="tel:${em.fire}" class="px-3 py-1 rounded-full bg-white border border-stone-300 text-amber-800 hover:border-amber-800">🚒 ${isAr ? 'المطافئ' : 'Fire'}: ${num(em.fire)}</a>` : ''}
              </div>
            </div>
            <label class="flex items-center gap-2 text-xs font-semibold text-stone-700 shrink-0">
              <span>${isAr ? 'جنسيتك:' : 'Your Nationality:'}</span>
              <select onchange="Roamd.setNationality(this.value)" class="px-3 py-2 rounded-xl border border-stone-300 bg-white text-xs font-bold text-stone-900 outline-none cursor-pointer">
                ${Object.entries(embassies)
                  .map(([code, info]) => `<option value="${code}" ${nat === code ? 'selected' : ''}>${isAr ? info.labelAr : info.labelEn}</option>`)
                  .join('')}
              </select>
            </label>
          </div>
          ${
            embObj
              ? `<div class="pt-3 border-t border-stone-200/80 flex flex-wrap items-center justify-between gap-3 text-sm">
                  <div>
                    <div class="font-semibold text-stone-900">🏛️ ${esc(isAr ? (embObj.nameAr || embObj.name) : embObj.name)}</div>
                    <div class="text-xs text-stone-500">${isAr ? 'للطوارئ القنصلية وجوازات السفر' : '24/7 consular assistance & passport emergencies'}</div>
                  </div>
                  <div class="flex items-center gap-2">
                    <a href="tel:${esc(embObj.phone.replace(/\s+/g, ''))}" class="px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-bold">📞 ${esc(embObj.phone)}</a>
                    <a href="${embSearchUrl}" target="_blank" rel="noopener" class="px-4 py-2 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-semibold hover:border-stone-900">📍 ${isAr ? 'موقع السفارة ↗' : 'Embassy Map ↗'}</a>
                  </div>
                </div>`
              : ''
          }
        </div>
      </section>
    `;
  }

  function renderEgyptFullYear(metrics, p, isAr) {
    const regions = ['All', ...Array.from(new Set(EPISODES.map((e) => e.region)))];
    const filtered = state.regionFilter === 'All' ? EPISODES : EPISODES.filter((e) => e.region === state.regionFilter);
    const tfPlan = state.timeframe !== 'year' ? buildTimeframePlan(state.timeframe) : null;

    return `
      <div id="planSection" class="max-w-6xl mx-auto px-5 sm:px-8 py-10 sm:py-12 space-y-10 sm:space-y-12">
        <!-- Why roamd is Different: Plan In Season, Log Real Memories & Visual Travel Storytelling -->
        <section class="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          <div class="bg-white/95 rounded-3xl border border-orange-200/80 p-5 sm:p-6 space-y-2 shadow-xs">
            <div class="text-xs font-bold uppercase tracking-[0.18em] text-[#B8502D]">${isAr ? '٠١ · خطّط بذكاء' : '01 · Plan In Season'}</div>
            <h3 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'رحلاتك في أحلى مواسمها' : 'Unlike Ordinary Travel Planners'}</h3>
            <p class="text-sm text-stone-600 leading-relaxed">${isAr ? 'تخطيط ذكي حسب الجو وأسعار الفنادق والمواصلات وعيلتك وحيواناتك الأليفة وشغلك أونلاين.' : 'Smart seasonal planning tuned to weather, real value, companions, pets, and remote work—not generic checklists.'}</p>
          </div>
          <div class="bg-white/95 rounded-3xl border border-teal-200/80 p-5 sm:p-6 space-y-2 shadow-xs">
            <div class="text-xs font-bold uppercase tracking-[0.18em] text-teal-700">${isAr ? '٠٢ · وثّق لحظة بلحظة' : '02 · Log Your Real Memories'}</div>
            <h3 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'صورك وتذاكرك على كل مكان' : 'Your Living Travel Journal'}</h3>
            <p class="text-sm text-stone-600 leading-relaxed">${isAr ? 'ثبّت صورك وفيديوهاتك وتذاكرك وأكلاتك وملاحظاتك مباشرة على الأماكن اللي زرتها — مع أرشيف لرحلاتك السابقة.' : 'Pin your photos, videos, tickets, dishes, and notes directly to the exact places you visit—plus archive past trips.'}</p>
          </div>
          <div onclick="Roamd.go('storyboard')" class="bg-white/95 rounded-3xl border border-amber-200/80 p-5 sm:p-6 space-y-2 shadow-xs hover:shadow-md transition-shadow cursor-pointer">
            <div class="text-xs font-bold uppercase tracking-[0.18em] text-amber-700">${isAr ? '٠٣ · سرد قصصي سينمائي' : '03 · Travel Storytelling'}</div>
            <h3 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'حكايتك في فيلم MP4 فوري' : 'Turn Journeys Into Cinema'}</h3>
            <p class="text-sm text-stone-600 leading-relaxed">${isAr ? 'بضغطة واحدة حوّل رحلاتك كلها أو أي رحلة لسرد قصصي مصور في فيديو MP4 مجاني بالموسيقى تتفرج عليه مع العيلة.' : 'One-click visual storytelling turns your year—or any single trip—into a downloadable MP4 travel movie with music.'}</p>
          </div>
        </section>

        <!-- Tailor Your Year or Custom Timeframe -->
        <section class="bg-white/95 rounded-3xl border border-stone-200/85 p-6 sm:p-8 shadow-xs space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">${t('tailorTitle')}</h2>
              <p class="text-base text-stone-500 mt-1">${t('tailorSub')}</p>
            </div>
            <div class="sm:text-end">
              <div class="text-xs font-medium text-stone-500">${tfPlan ? `${t('tfTotalEst')} (${num(tfPlan.totalDays)} ${isAr ? 'يوم' : 'days'} · ${esc(getPartySummary())})` : `${t('estYear')} (${num(state.nightsPerTrip)} ${t('nightsMo')} · ${esc(getPartySummary())})`}</div>
              <div class="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900 mt-0.5">
                ${
                  tfPlan
                    ? state.budgetTier === 'all'
                      ? `${fmtMoney(tfPlan.totalLow)} – ${fmtMoney(tfPlan.totalHigh)}`
                      : fmtMoney(tfPlan.totalActive)
                    : state.budgetTier === 'all'
                      ? `${fmtMoney(metrics.annualLow)} – ${fmtMoney(metrics.annualHigh)}`
                      : fmtMoney(metrics.annualActive)
                }
              </div>
            </div>
          </div>

          <!-- Sleek Color-Coded Editorial Box Dropdown Filters (2 Columns on Mobile · 3 Columns on Desktop · Unified Companions-Style Popovers) -->
          ${(() => {
            const renderBoxMenu = (id, label, valueText, options, onSelectFn, palette) => {
              const isOpen = state.openFilterMenu === id;
              return `
                <div class="relative space-y-1.5" data-filter-box="${id}">
                  <span class="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider ${palette.label} truncate">
                    <span class="w-2 h-2 rounded-full ${palette.dot} shrink-0"></span>${label}
                  </span>
                  <button type="button" onclick="Roamd.toggleFilterMenu('${id}')" class="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border ${palette.trigger} text-xs sm:text-sm font-semibold text-stone-900 flex items-center justify-between gap-2 cursor-pointer transition-colors text-start">
                    <span class="truncate">${esc(valueText)}</span>
                    <svg class="w-4 h-4 ${palette.chevron} shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
                  </button>
                  ${
                    isOpen
                      ? `<div class="absolute z-30 mt-2 inset-x-0 min-w-[200px] bg-white rounded-2xl border ${palette.menuBorder} shadow-2xl p-3 space-y-1 fade-soft">
                          ${options
                            .map(([val, optLabel, active]) => `
                              <button type="button" onclick="${onSelectFn(val)}" class="w-full flex items-center justify-between gap-2.5 px-2.5 py-2 rounded-xl ${active ? palette.rowActive : palette.rowHover} text-start cursor-pointer transition-colors">
                                <span class="text-xs sm:text-sm ${active ? 'font-semibold text-stone-950' : 'font-medium text-stone-700'}">${esc(optLabel)}</span>
                                <span class="w-4 h-4 rounded-md border flex items-center justify-center text-[10px] font-bold shrink-0 ${active ? palette.checkActive : 'border-stone-300 bg-white text-transparent'}">✓</span>
                              </button>`)
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>
              `;
            };

            const tfMap = { '1w': t('tf1w'), '2w': t('tf2w'), '1m': t('tf1m'), '2m': t('tf2m'), year: t('tfYear'), custom: t('tfCustom') };
            const budgetMap = { all: t('bAll'), low: t('bLow'), mid: t('bMid'), high: t('bHigh') };
            const styleMap = { bleisure: t('mBleisure'), leisure: t('mLeisure') };
            const scopeMap = { global: t('sGlobal'), egypt: t('sEgypt') };
            const resMap = { eg: t('resEg'), intl: t('resIntl') };

            return `
          <div class="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-4">
            <!-- 1. Trip Duration (Terracotta) -->
            ${renderBoxMenu(
              'timeframe',
              t('tfLabel'),
              tfMap[state.timeframe] || t('tfYear'),
              [['1w', t('tf1w')], ['2w', t('tf2w')], ['1m', t('tf1m')], ['2m', t('tf2m')], ['year', t('tfYear')], ['custom', t('tfCustom')]].map(([k, l]) => [k, l, state.timeframe === k]),
              (v) => `Roamd.setTimeframe('${v}')`,
              {
                label: 'text-[#B8502D]',
                dot: 'bg-[#B8502D]',
                trigger: 'border-orange-200/90 bg-orange-50/70 hover:bg-orange-50',
                chevron: 'text-[#B8502D]',
                menuBorder: 'border-orange-200',
                rowActive: 'bg-orange-50/90',
                rowHover: 'hover:bg-orange-50/50',
                checkActive: 'bg-[#B8502D] border-[#B8502D] text-white',
              }
            )}

            <!-- 2. Budget Tier (Warm Gold) -->
            ${renderBoxMenu(
              'budget',
              t('budgetTier'),
              budgetMap[state.budgetTier] || t('bAll'),
              [['all', t('bAll')], ['low', t('bLow')], ['mid', t('bMid')], ['high', t('bHigh')]].map(([k, l]) => [k, l, state.budgetTier === k]),
              (v) => `Roamd.setBudgetTier('${v}')`,
              {
                label: 'text-amber-700',
                dot: 'bg-amber-600',
                trigger: 'border-amber-200/90 bg-amber-50/70 hover:bg-amber-50',
                chevron: 'text-amber-700',
                menuBorder: 'border-amber-200',
                rowActive: 'bg-amber-50/90',
                rowHover: 'hover:bg-amber-50/50',
                checkActive: 'bg-amber-600 border-amber-600 text-white',
              }
            )}

            <!-- 3. Companions Multi-Select Box Dropdown (Nile Teal) -->
            <div class="relative space-y-1.5" data-filter-box="companions">
              <span class="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-teal-700">
                <span class="w-2 h-2 rounded-full bg-teal-600"></span>${t('whosGoing')}
              </span>
              <button type="button" onclick="Roamd.toggleFilterMenu('companions')" class="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-2xl border border-teal-200/90 bg-teal-50/70 hover:bg-teal-50 text-xs sm:text-sm font-semibold text-stone-900 flex items-center justify-between gap-2 cursor-pointer transition-colors text-start">
                <span class="truncate">${esc(getPartySummary())}</span>
                <svg class="w-4 h-4 text-teal-700 shrink-0 transition-transform ${state.openFilterMenu === 'companions' ? 'rotate-180' : ''}" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
              </button>
              ${
                state.openFilterMenu === 'companions'
                  ? `<div class="absolute z-30 mt-2 inset-x-0 min-w-[230px] bg-white rounded-2xl border border-teal-200 shadow-2xl p-4 space-y-3 fade-soft">
                      <div class="space-y-1.5">
                        ${[['solo', t('pSolo')], ['couple', t('pCouple')], ['children', t('pChildren')], ['parents', t('pParents')], ['friends', t('pFriends')], ['pets', t('pPets')]]
                          .map(
                            ([k, lbl]) => `
                          <label class="flex items-center justify-between gap-3 px-2.5 py-1.5 rounded-xl hover:bg-teal-50/60 cursor-pointer">
                            <span class="text-sm font-medium text-stone-800">${lbl}</span>
                            <input type="checkbox" ${p[k] ? 'checked' : ''} onchange="Roamd.toggleParty('${k}')" class="w-4 h-4 rounded accent-teal-700 cursor-pointer" />
                          </label>`
                          )
                          .join('')}
                      </div>
                      ${
                        p.children
                          ? (() => {
                              const cc = Math.max(1, Number(p.childrenCount || 2));
                              const ages = Array.isArray(p.childrenAges) ? p.childrenAges : [6, 10];
                              return `<div class="pt-2 border-t border-stone-100 space-y-2 px-2">
                                <div class="flex items-center justify-between gap-2">
                                  <span class="text-xs font-semibold text-teal-800">${t('childrenCountLbl')}</span>
                                  <select onchange="Roamd.setChildrenCount(Number(this.value))" class="px-3 py-1 rounded-xl border border-teal-200 bg-teal-50 text-xs font-bold text-teal-900 outline-none cursor-pointer">
                                    ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${cc === n ? 'selected' : ''}>${num(n)}</option>`).join('')}
                                  </select>
                                </div>
                                <div class="grid grid-cols-2 gap-1.5">
                                  ${Array.from({ length: cc }, (_, i) => {
                                    const age = Number(ages[i] ?? (6 + i * 3));
                                    return `<label class="flex items-center justify-between gap-1 px-2 py-1 rounded-lg bg-stone-50 border border-stone-200/80 text-[11px] font-medium text-stone-700">
                                      <span>${t('childLbl')} ${num(i + 1)}</span>
                                      <select onchange="Roamd.setChildAge(${i}, Number(this.value))" class="bg-transparent font-bold text-teal-800 outline-none cursor-pointer">
                                        ${Array.from({ length: 18 }, (_, a) => `<option value="${a}" ${age === a ? 'selected' : ''}>${a === 0 ? (isAr ? 'رضيع' : '<1') : `${num(a)} ${t('yrsLbl')}`}</option>`).join('')}
                                      </select>
                                    </label>`;
                                  }).join('')}
                                </div>
                              </div>`;
                            })()
                          : ''
                      }
                      ${
                        p.friends
                          ? `<div class="pt-2 border-t border-stone-100 flex items-center justify-between gap-2 px-2">
                              <span class="text-xs font-semibold text-teal-800">${t('friendsCountLbl')}</span>
                              <select onchange="Roamd.setPartyDetail('friendsCount', Number(this.value))" class="px-3 py-1 rounded-xl border border-teal-200 bg-teal-50 text-xs font-bold text-teal-900 outline-none cursor-pointer">
                                ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}" ${Number(p.friendsCount || 2) === n ? 'selected' : ''}>${num(n)}</option>`).join('')}
                              </select>
                            </div>`
                          : ''
                      }
                      ${
                        p.pets
                          ? `<div class="pt-2 border-t border-stone-100 flex items-center justify-between gap-2 px-2">
                              <span class="text-xs font-semibold text-teal-800">${t('petCountLbl')}</span>
                              <div class="flex items-center gap-1.5">
                                <select onchange="Roamd.setPartyDetail('petCount', Number(this.value))" class="px-2.5 py-1 rounded-xl border border-teal-200 bg-teal-50 text-xs font-bold text-teal-900 outline-none cursor-pointer">
                                  ${[1, 2, 3, 4, 5, 6].map((n) => `<option value="${n}" ${Number(p.petCount || 3) === n ? 'selected' : ''}>${num(n)}</option>`).join('')}
                                </select>
                                <select onchange="Roamd.setPartyDetail('petType', this.value)" class="px-2.5 py-1 rounded-xl border border-teal-200 bg-teal-50 text-xs font-bold text-teal-900 outline-none cursor-pointer">
                                  ${['Cats', 'Dogs', 'Cats & Dogs', 'Birds', 'Other'].map((pt) => `<option value="${pt}" ${(p.petType || 'Cats') === pt ? 'selected' : ''}>${locPetType(pt)}</option>`).join('')}
                                </select>
                              </div>
                            </div>`
                          : ''
                      }
                      <button type="button" onclick="Roamd.toggleFilterMenu('companions')" class="w-full py-2 rounded-xl bg-teal-700 hover:bg-teal-800 text-white text-xs font-semibold cursor-pointer">${isAr ? 'تم' : 'Done'}</button>
                    </div>`
                  : ''
              }
            </div>

            <!-- 4. Travel Style (Mediterranean Indigo) -->
            ${renderBoxMenu(
              'style',
              isAr ? 'أسلوب السفر' : 'Travel Style',
              styleMap[state.travelMode] || t('mBleisure'),
              [['bleisure', t('mBleisure')], ['leisure', t('mLeisure')]].map(([k, l]) => [k, l, state.travelMode === k]),
              (v) => `Roamd.setTravelMode('${v}')`,
              {
                label: 'text-indigo-700',
                dot: 'bg-indigo-600',
                trigger: 'border-indigo-200/90 bg-indigo-50/70 hover:bg-indigo-50',
                chevron: 'text-indigo-700',
                menuBorder: 'border-indigo-200',
                rowActive: 'bg-indigo-50/90',
                rowHover: 'hover:bg-indigo-50/50',
                checkActive: 'bg-indigo-600 border-indigo-600 text-white',
              }
            )}

            <!-- 5. Scope & Global Rate Checks (Oasis Emerald) -->
            ${renderBoxMenu(
              'scope',
              isAr ? 'نطاق المقارنة' : 'Destination Scope',
              scopeMap[state.scopeMode] || t('sGlobal'),
              [['global', t('sGlobal')], ['egypt', t('sEgypt')]].map(([k, l]) => [k, l, state.scopeMode === k]),
              (v) => `Roamd.setScopeMode('${v}')`,
              {
                label: 'text-emerald-700',
                dot: 'bg-emerald-600',
                trigger: 'border-emerald-200/90 bg-emerald-50/70 hover:bg-emerald-50',
                chevron: 'text-emerald-700',
                menuBorder: 'border-emerald-200',
                rowActive: 'bg-emerald-50/90',
                rowHover: 'hover:bg-emerald-50/50',
                checkActive: 'bg-emerald-600 border-emerald-600 text-white',
              }
            )}

            <!-- 6. Residency Pricing & Monthly Pace (Desert Rose & Sky) -->
            <div class="grid grid-cols-2 gap-2">
              ${renderBoxMenu(
                'residency',
                t('residencyLabel'),
                resMap[state.residency] || t('resEg'),
                [['eg', t('resEg')], ['intl', t('resIntl')]].map(([k, l]) => [k, l, state.residency === k]),
                (v) => `Roamd.setResidency('${v}')`,
                {
                  label: 'text-rose-700',
                  dot: 'bg-rose-600',
                  trigger: 'border-rose-200/90 bg-rose-50/70 hover:bg-rose-50',
                  chevron: 'text-rose-700',
                  menuBorder: 'border-rose-200',
                  rowActive: 'bg-rose-50/90',
                  rowHover: 'hover:bg-rose-50/50',
                  checkActive: 'bg-rose-600 border-rose-600 text-white',
                }
              )}
              ${renderBoxMenu(
                'pace',
                isAr ? 'المدة / شهر' : 'Pace',
                `${num(state.nightsPerTrip)} ${t('nightsMo')}`,
                [2, 3, 5, 7].map((n) => [String(n), `${num(n)} ${t('nightsMo')}`, state.nightsPerTrip === n]),
                (v) => `Roamd.setNights(${v})`,
                {
                  label: 'text-sky-700',
                  dot: 'bg-sky-600',
                  trigger: 'border-sky-200/90 bg-sky-50/70 hover:bg-sky-50',
                  chevron: 'text-sky-700',
                  menuBorder: 'border-sky-200',
                  rowActive: 'bg-sky-50/90',
                  rowHover: 'hover:bg-sky-50/50',
                  checkActive: 'bg-sky-600 border-sky-600 text-white',
                }
              )}
            </div>
          </div>`;
          })()}

          ${
            state.timeframe === 'custom'
              ? `<div class="grid grid-cols-2 gap-3 pt-1 fade-soft">
                  <label class="block space-y-1">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-[#B8502D]">${t('dateFrom')}</span>
                    <input type="date" value="${esc(state.customFrom || '2027-01-10')}" onchange="Roamd.setCustomDates(this.value, null)" class="w-full px-3.5 py-2.5 rounded-2xl border border-orange-200 bg-orange-50/50 text-sm font-semibold text-stone-900 outline-none focus:border-[#B8502D]" />
                  </label>
                  <label class="block space-y-1">
                    <span class="block text-[11px] font-bold uppercase tracking-wider text-[#B8502D]">${t('dateTo')}</span>
                    <input type="date" value="${esc(state.customTo || '2027-01-24')}" onchange="Roamd.setCustomDates(null, this.value)" class="w-full px-3.5 py-2.5 rounded-2xl border border-orange-200 bg-orange-50/50 text-sm font-semibold text-stone-900 outline-none focus:border-[#B8502D]" />
                  </label>
                </div>`
              : ''
          }
        </section>

        ${
          tfPlan
            ? `<section class="bg-white/95 rounded-3xl border border-theme-accent/30 p-6 sm:p-8 shadow-xs space-y-6 fade-soft">
                <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div>
                    <div class="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">${tfPlan.totalDays} ${isAr ? 'يوم عبر مصر' : 'Days Across Egypt'} · ${tfPlan.stops.length} ${isAr ? 'محطات' : 'Stops'}</div>
                    <h3 class="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900 mt-1">${t('tfPlanTitle')}</h3>
                    <p class="text-sm text-stone-500 mt-1">${t('tfPlanSub')}</p>
                  </div>
                  <button onclick="Roamd.setTimeframe('year')" class="text-sm font-semibold text-theme-accent hover:underline cursor-pointer">${isAr ? 'العودة لخطة السنة الكاملة' : 'Switch back to Full Year'}</button>
                </div>
                <div class="grid grid-cols-1 ${tfPlan.stops.length === 1 ? '' : 'md:grid-cols-2'} gap-4">
                  ${tfPlan.stops
                    .map((st, idx) => {
                      const lbl = epLabel(st.ep);
                      const topPlaces = tfPlan.stops.length === 1
                        ? getEpisodePlaces(st.ep).slice(0, 4).map((rp) => locPlace(st.ep.id, rp).name)
                        : [];
                      return `
                        <div onclick="Roamd.openEpisode('${st.ep.id}')" class="group flex flex-col gap-3 p-4 rounded-2xl bg-stone-50/90 hover:bg-white border border-stone-200/80 hover:border-theme-accent/50 hover:shadow-md transition-all cursor-pointer">
                          <div class="flex items-center gap-4">
                            <img src="${getEpisodePhoto(st.ep)}" class="w-20 h-20 rounded-2xl object-cover shrink-0" />
                            <div class="flex-1 min-w-0">
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-xs font-semibold text-theme-accent">${st.dateRange ? esc(st.dateRange) : `${t('tfDay')} ${num(st.startDay)}–${num(st.endDay)}`} · ${num(st.nights)} ${t('tfNights')}</span>
                                <span class="text-xs font-semibold text-stone-900">${state.budgetTier === 'all' ? `${fmtMoney(st.costLow)}–${fmtMoney(st.costHigh)}` : fmtMoney(st.costActive)}</span>
                              </div>
                              <h4 class="font-editorial text-2xl font-semibold text-stone-900 truncate mt-0.5">${tfPlan.stops.length === 1 ? '' : `${num(idx + 1)}. `}${esc(lbl.gov)}</h4>
                              <div class="text-xs text-stone-500 truncate mt-0.5">${esc(st.transit)} · Wi-Fi ${num(st.ep.remoteWork.score)}/${num(10)}</div>
                            </div>
                          </div>
                          ${
                            topPlaces.length
                              ? `<div class="pt-2.5 border-t border-stone-200/70 flex flex-wrap gap-1.5">
                                  ${topPlaces.map((name) => `<span class="px-2.5 py-1 rounded-full bg-white border border-stone-200 text-xs font-medium text-stone-700">${esc(name)}</span>`).join('')}
                                </div>`
                              : ''
                          }
                        </div>
                      `;
                    })
                    .join('')}
                </div>
              </section>`
            : ''
        }

        <!-- Interactive Map -->
        <section class="bg-white/95 rounded-3xl border border-stone-200/85 overflow-hidden shadow-xs">
          <div class="px-6 py-4 flex items-center justify-between border-b border-stone-100">
            <div>
              <h3 class="font-editorial text-2xl font-semibold text-stone-900">${t('routeTitle')}</h3>
              <p class="text-sm text-stone-500">${t('routeSub')}</p>
            </div>
            <button onclick="Roamd.toggleMap()" class="text-sm font-semibold text-theme-accent hover:underline cursor-pointer">${state.showMap ? t('hideMap') : t('showMap')}</button>
          </div>
          ${state.showMap ? `<div id="roamdYearMap" class="w-full h-80 sm:h-96 z-10"></div>` : ''}
        </section>

        <!-- 12 Destinations Grid -->
        <section class="space-y-6">
          <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2 class="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">${t('twelveTitle')}</h2>
              <p class="text-base text-stone-500 mt-1">${t('twelveSub')}</p>
            </div>
            <div class="pill-rail gap-2 pb-1 max-w-full">
              ${regions.map((r) => `<button onclick="Roamd.setRegionFilter('${esc(r)}')" class="px-4 py-1.5 rounded-full text-sm font-medium transition-colors cursor-pointer ${state.regionFilter === r ? 'bg-stone-900 text-white' : 'bg-white border border-stone-200 text-stone-600 hover:border-stone-400'}">${esc(locRegion(r))}</button>`).join('')}
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            ${filtered
              .map((ep) => {
                const lbl = epLabel(ep);
                const photo = getEpisodePhoto(ep);
                const tk = activeTierKey();
                const dom = calcDomesticForTier(ep, tk);
                const domLow = calcDomesticForTier(ep, 'low');
                const domHigh = calcDomesticForTier(ep, 'high');
                const intl = calcIntlForTier(ep, tk);
                const intlCheaper = state.scopeMode === 'global' && intl > 0 && intl < dom;
                const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);
                const pet = getPetAdvice(ep);
                const meta = (window.ROAMD_MAP_META || {})[ep.id];

                return `
                  <article onclick="Roamd.openEpisode('${ep.id}')" class="group bg-white rounded-3xl border overflow-hidden cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1 flex flex-col ${isSwapped ? 'border-theme-secondary ring-1 ring-teal-600/30' : 'border-stone-200/80'}">
                    <div class="relative h-56 overflow-hidden">
                      <img src="${photo}" alt="${esc(lbl.gov)}" loading="lazy" class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-stone-950/20"></div>
                      <div class="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/92 backdrop-blur-sm text-stone-900 text-xs font-semibold">${esc(lbl.month)}</div>
                      <div class="absolute top-4 right-4 px-3 py-1 rounded-full bg-stone-950/60 backdrop-blur-sm text-white text-xs font-medium">${num(ep.climate.avgC)}</div>
                      <div class="absolute bottom-4 left-4 right-4 text-white">
                        <div class="text-xs font-medium uppercase tracking-wider text-orange-200">${isSwapped ? esc(isAr ? (arEp(ep.id)?.intlDest || ep.pricing.intlAlt.dest) : ep.pricing.intlAlt.dest) : esc(lbl.gov)}</div>
                        <h3 class="font-editorial text-2xl sm:text-[26px] font-semibold leading-snug mt-0.5">${esc(lbl.title)}</h3>
                      </div>
                    </div>

                    <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                      <div class="space-y-3">
                        <p class="text-sm text-stone-600 leading-relaxed">${esc(lbl.sub)}</p>
                        <div class="flex items-baseline justify-between pt-1">
                          <div>
                            <div class="text-xs text-stone-400 font-medium">${esc(isAr ? (arEp(ep.id)?.demand || ep.pricing.demand) : ep.pricing.demand)}</div>
                            <div class="text-base font-bold text-stone-900 mt-0.5">
                              ${isSwapped ? fmtMoney(intl) : state.budgetTier === 'all' ? `${fmtMoney(domLow)} – ${fmtMoney(domHigh)}` : fmtMoney(dom)}
                            </div>
                          </div>
                          <div class="text-end text-xs text-stone-500 font-medium">${meta ? esc(isAr && meta.transitAr ? meta.transitAr.best : meta.transit.best) : ''}</div>
                        </div>

                        ${
                          intlCheaper
                            ? `<div class="p-3.5 rounded-2xl bg-teal-50/80 border border-teal-200/80 text-sm space-y-1.5" onclick="event.stopPropagation()">
                                <div class="font-semibold text-teal-900">${isAr ? 'أوفر برّه مصر:' : 'Cheaper abroad:'} ${esc(isAr ? (arEp(ep.id)?.intlDest || ep.pricing.intlAlt.dest) : ep.pricing.intlAlt.dest)} (${fmtMoney(intl)})</div>
                                <div class="flex items-center justify-between gap-2 text-xs text-teal-800">
                                  <span>${isAr ? 'توفير ~' : 'Save ~'}${fmtMoney(dom - intl)}</span>
                                  <button onclick="Roamd.toggleIntlSwap('${ep.id}')" class="font-semibold underline cursor-pointer">${isSwapped ? (isAr ? 'رجّع مصر' : 'Restore Egypt') : (isAr ? 'بدّل للخارج' : 'Swap trip')}</button>
                                </div>
                              </div>`
                            : ''
                        }
                      </div>

                      <div class="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2 text-xs text-stone-500">
                        <span>${
                          state.travelMode === 'bleisure'
                            ? (isAr ? `واي فاي ${num(ep.remoteWork.score)}/${num(10)}` : `Wi-Fi ${ep.remoteWork.score}/10`)
                            : esc(isAr ? (arEp(ep.id)?.season || ({
                                'Peak Winter Sun': 'ذروة شمس الشتاء',
                                'Crisp Desert Winter': 'شتاء الصحراء الدافئ',
                                'Spring & Ramadan': 'ربيع ورمضان',
                                'Spring Oasis': 'ربيع الواحات',
                                'Warm Spring Reefs': 'ربيع البحر والشعاب',
                                'Early Summer Breeze': 'نسيم بداية الصيف',
                                'Peak Mediterranean Summer': 'ذروة صيف المتوسط',
                                'Late Summer Coast': 'أواخر الصيف الساحلي',
                                'Golden Autumn Sea': 'دفء البحر في الخريف',
                                'Ideal Autumn Heritage': 'خريف الآثار المثالي',
                                'Cool Desert Stargazing': 'ليالي الصحراء والنجوم',
                                'Festive Nubian Winter': 'شتاء النوبة الدافئ',
                              }[ep.season] || 'موسم مثالي')) : ep.season)
                        }</span>
                        <span>${esc(p.pets ? pet.label : (isAr ? (arEp(ep.id)?.advanceBooking || ep.pricing.advanceBooking) : ep.pricing.advanceBooking).split('(')[0].trim())}</span>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </section>

        ${renderTravelAdvisoryCard('egypt', isAr)}
      </div>
    `;
  }

  // ---------- View 2: Trip Planner ----------
  function renderTripHub() {
    const ep = getEpisode(state.selectedEpisodeId);
    const lbl = epLabel(ep);
    const photo = getEpisodePhoto(ep);
    const meta = (window.ROAMD_MAP_META || {})[ep.id];
    const cityTone = CITY_ACCENTS[ep.id];
    const p = state.party || {};
    const pet = getPetAdvice(ep);
    const places = getEpisodePlaces(ep);
    const foods = getEpisodeFood(ep);
    const bookings = getEpisodeBookings(ep);
    const epPhotos = getEpisodePhotos(ep.id);
    const st = getStatus(ep.id);
    const tk = activeTierKey();
    const intl = calcIntlForTier(ep, tk);
    const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);

    const localFinds = getEpisodeFinds(ep.id);
    const packingList = buildSmartPackingList(ep);
    const packedCount = packingList.filter((i) => (state.packedItems || {})[i.id]).length;
    const tabs = [
      { id: 'guide', label: `${t('tabPlaces')} (${num(places.length)})` },
      { id: 'food', label: `${t('tabFood')} (${num(foods.length)})` },
      { id: 'finds', label: `${t('tabFinds')} (${num(localFinds.tryList.length + localFinds.souvenirs.length)})` },
      { id: 'packing', label: `${state.lang === 'ar' ? 'حقيبة السفر' : 'Packing'} (${num(packedCount)}/${num(packingList.length)})` },
      { id: 'bookings', label: `${t('tabBook')} (${num(bookings.length)})` },
      { id: 'memories', label: `${t('tabPhotos')} (${num(epPhotos.length)})` },
    ];
    const filteredPlaces = state.guideCatFilter === 'All' ? places : places.filter((x) => x.cat === state.guideCatFilter);

    return `
      <main class="fade-soft">
        <section class="relative h-80 sm:h-[420px] w-full overflow-hidden flex items-end">
          <img src="${photo}" alt="${esc(lbl.gov)}" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/35 to-stone-950/15"></div>
          <div class="relative z-10 max-w-6xl mx-auto w-full px-5 sm:px-8 pb-9 text-white flex flex-col md:flex-row md:items-end justify-between gap-5">
            <div class="space-y-2 max-w-2xl">
              <div class="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-orange-200">
                <span>${esc(lbl.month)} · ${num(ep.climate.avgC)}</span>
                ${cityTone ? `<span class="px-2.5 py-0.5 rounded-full bg-white/15 text-white">${esc(state.lang === 'ar' ? (cityTone.labelAr || cityTone.label) : cityTone.label)}</span>` : ''}
              </div>
              <h1 class="font-editorial text-4xl sm:text-6xl font-semibold leading-tight">${esc(lbl.title)}</h1>
              <p class="text-stone-200 text-base sm:text-lg">${esc(lbl.gov)} — ${esc(lbl.sub)}</p>
            </div>
            <div class="pill-rail gap-3">
              <select onchange="Roamd.setEpisodeStatus('${ep.id}', this.value)" class="px-4 py-2.5 rounded-full bg-white/95 text-stone-900 text-sm font-semibold cursor-pointer outline-none">
                ${[['Planned', state.lang === 'ar' ? 'مخطط لها' : 'Planned'], ['Active', state.lang === 'ar' ? 'جارية الآن' : 'Active'], ['Completed', state.lang === 'ar' ? 'مكتملة' : 'Completed']].map(([opt, optLbl]) => `<option value="${opt}" ${st === opt ? 'selected' : ''}>${optLbl}</option>`).join('')}
              </select>
              <button onclick="Roamd.openMovie('${ep.id}')" class="px-5 py-2.5 rounded-full bg-theme-accent text-white text-sm font-semibold cursor-pointer">
                ${state.lang === 'ar' ? 'شغّل حكاية الرحلة' : 'Play Chapter Story'}
              </button>
            </div>
          </div>
        </section>

        <div class="max-w-6xl mx-auto px-5 sm:px-8 py-8 space-y-8">
          <!-- Persistent Trip Dates & Guests Bar (Synced Globally Across Pages — Live-Updates Booking.com, Google Hotels & Flights!) -->
          ${(() => {
            const { checkin, checkout } = getTripDates(ep);
            const nights = Math.max(1, Math.round((new Date(checkout + 'T00:00:00') - new Date(checkin + 'T00:00:00')) / 86400000) || state.nightsPerTrip || 3);
            return `
              <section class="bg-white/95 rounded-2xl border border-orange-200/80 px-4 sm:px-5 py-3.5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-stone-700">
                  <span class="px-2.5 py-1 rounded-full bg-orange-50 text-[#B8502D] border border-orange-200/80">${num(nights)} ${t('tfNights')}</span>
                  <span class="px-2.5 py-1 rounded-full bg-teal-50 text-teal-800 border border-teal-200/80">${esc(getPartySummary())}</span>
                  ${(() => {
                    const daysLeft = Math.ceil((new Date(checkin + 'T00:00:00') - new Date()) / 86400000);
                    const cdText = daysLeft > 0
                      ? (state.lang === 'ar' ? `⏳ باقي ${num(daysLeft)} يوم` : `⏳ ${daysLeft}d countdown`)
                      : daysLeft >= -nights
                        ? (state.lang === 'ar' ? '✈️ الرحلة جارية الآن' : '✈️ Happening now')
                        : (state.lang === 'ar' ? '✓ رحلة سابقة' : '✓ Past date');
                    return `<span class="px-2.5 py-1 rounded-full bg-amber-50 text-amber-900 border border-amber-200/80">${cdText}</span>`;
                  })()}
                  <button type="button" onclick="Roamd.exportCalendarIcs('${ep.id}')" class="px-2.5 py-1 rounded-full bg-stone-900 hover:bg-stone-800 text-white cursor-pointer transition-colors">
                    📅 ${state.lang === 'ar' ? 'أضف للتقويم (.ics)' : 'Add to Calendar'}
                  </button>
                </div>
                <div class="grid grid-cols-2 gap-2 sm:flex sm:items-center sm:gap-2.5">
                  <label class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700">
                    <span class="text-[#B8502D]">${t('dateFrom')}</span>
                    <input type="date" value="${esc(checkin)}" onchange="Roamd.setTripDates(this.value, null)" class="bg-transparent font-bold text-stone-900 outline-none cursor-pointer" />
                  </label>
                  <label class="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold text-stone-700">
                    <span class="text-[#B8502D]">${t('dateTo')}</span>
                    <input type="date" value="${esc(checkout)}" onchange="Roamd.setTripDates(null, this.value)" class="bg-transparent font-bold text-stone-900 outline-none cursor-pointer" />
                  </label>
                </div>
              </section>
            `;
          })()}

          <!-- Month Switcher -->
          <div class="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
            ${EPISODES.map((e) => {
              const el = epLabel(e);
              return `<button onclick="Roamd.openEpisode('${e.id}')" class="shrink-0 px-4 py-2 rounded-full text-sm font-medium border cursor-pointer transition-colors ${e.id === ep.id ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200 hover:border-stone-400'}">${esc(el.monthShort)} · ${esc(el.gov.split('(')[0].trim())}</button>`;
            }).join('')}
          </div>

          <!-- Editorial Bento Showcase Gallery (Desktop) & Full-Bleed Swipe Carousel (Mobile) -->
          <section class="space-y-3">
            ${(() => {
              const fallback = (window.ROAMD_MAP_META || {})[ep.id]?.photo || '/images/ep01-luxor.jpg';
              const galleryItems = [
                ...getGalleryUrls(ep).map((src, idx) => ({ src, caption: `${lbl.gov} · ${num(idx + 1)}` })),
                ...epPhotos.map((ph) => ({ src: ph.dataUrl, caption: ph.caption || lbl.gov })),
              ];
              const bentoSubs = galleryItems.slice(1, 5);
              return `
                <div class="flex items-center justify-between gap-3">
                  <h2 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">${t('galleryTitle')} · ${esc(lbl.gov)}</h2>
                  <button type="button" onclick="Roamd.openGalleryLightbox('${ep.id}', 0)" class="px-4 py-1.5 rounded-full border border-stone-300 bg-white hover:border-stone-900 text-xs font-semibold text-stone-800 cursor-pointer transition-colors">
                    ${state.lang === 'ar' ? `عرض كل الصور (${num(galleryItems.length)})` : `View all ${galleryItems.length} photos`}
                  </button>
                </div>

                <!-- Desktop: Magazine Bento Grid (1 Large Hero + Clean 2x2 Mosaic) -->
                <div class="hidden md:grid grid-cols-12 gap-2.5 rounded-3xl overflow-hidden border border-stone-200/80 bg-stone-100 h-[400px]">
                  <button type="button" onclick="Roamd.openGalleryLightbox('${ep.id}', 0)" class="${bentoSubs.length ? 'col-span-6' : 'col-span-12'} relative h-full overflow-hidden group cursor-pointer bg-stone-200">
                    <img src="${galleryItems[0]?.src || fallback}" onerror="this.onerror=null;this.src='${fallback}'" alt="${esc(galleryItems[0]?.caption || lbl.gov)}" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                    <span class="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-stone-950/65 backdrop-blur-sm text-white text-xs font-semibold">1 / ${num(galleryItems.length)}</span>
                  </button>
                  ${
                    bentoSubs.length
                      ? `<div class="col-span-6 grid ${bentoSubs.length === 1 ? 'grid-cols-1 grid-rows-1' : bentoSubs.length === 2 ? 'grid-cols-1 grid-rows-2' : 'grid-cols-2 grid-rows-2'} gap-2.5 h-full">
                          ${bentoSubs
                            .map(
                              (item, i) => `
                            <button type="button" onclick="Roamd.openGalleryLightbox('${ep.id}', ${i + 1})" class="relative w-full h-full overflow-hidden group cursor-pointer bg-stone-200">
                              <img src="${item.src}" onerror="this.onerror=null;this.src='${fallback}'" alt="${esc(item.caption)}" loading="lazy" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                              ${
                                i === bentoSubs.length - 1 && galleryItems.length > 5
                                  ? `<span class="absolute inset-0 bg-stone-950/45 flex items-center justify-center text-white text-sm font-bold">+${num(galleryItems.length - 5)} ${state.lang === 'ar' ? 'صور إضافية' : 'more'}</span>`
                                  : ''
                              }
                            </button>`
                            )
                            .join('')}
                        </div>`
                      : ''
                  }
                </div>

                <!-- Mobile: Clean Edge-to-Edge 16:10 Swipeable Carousel -->
                <div class="md:hidden relative">
                  <div id="roamdGalleryTrack" class="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth no-scrollbar" style="-webkit-overflow-scrolling: touch;">
                    ${galleryItems
                      .map(
                        (item, idx) => `
                      <button type="button" onclick="Roamd.openGalleryLightbox('${ep.id}', ${idx})" class="relative shrink-0 w-full aspect-[16/10] rounded-2xl overflow-hidden cursor-pointer border border-stone-200/80 snap-center bg-stone-100">
                        <img src="${item.src}" onerror="this.onerror=null;this.src='${fallback}'" alt="${esc(item.caption)}" loading="lazy" class="w-full h-full object-cover object-center" />
                        <span class="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-stone-950/65 backdrop-blur-sm text-white text-xs font-medium">${num(idx + 1)} / ${num(galleryItems.length)}</span>
                      </button>`
                      )
                      .join('')}
                  </div>
                </div>
              `;
            })()}
          </section>

          <!-- Keyless Interactive Destination Map + Direct Google Maps Links -->
          ${(() => {
            const q = encodeURIComponent(`${ep.governorate}, Egypt`);
            const openUrl = `https://www.google.com/maps/search/?api=1&query=${q}`;
            const dirUrl = `https://www.google.com/maps/dir/?api=1&origin=Cairo,Egypt&destination=${q}`;
            return `
              <section class="bg-white/95 rounded-3xl border border-stone-200/85 overflow-hidden shadow-xs">
                <div class="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-100">
                  <div>
                    <h2 class="font-editorial text-2xl font-semibold text-stone-900">${t('gmapsTitle')} · ${esc(lbl.gov)}</h2>
                  </div>
                  <div class="pill-rail gap-2">
                    <a href="${openUrl}" target="_blank" rel="noopener" class="px-4 py-1.5 rounded-full bg-stone-900 text-white text-xs font-semibold hover:bg-stone-800">${t('gmapsOpen')}</a>
                    <a href="${dirUrl}" target="_blank" rel="noopener" class="px-4 py-1.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-semibold hover:border-stone-900">${t('gmapsDir')}</a>
                  </div>
                </div>
                <div id="roamdTripMap" class="w-full h-64 sm:h-72 z-10"></div>
                ${(() => {
                  const sun = computeGoldenHour(ep);
                  const isAr = state.lang === 'ar';
                  return `
                    <div class="px-5 sm:px-6 py-3.5 bg-gradient-to-r from-amber-50/90 via-orange-50/70 to-indigo-50/60 border-t border-amber-200/60 flex flex-wrap items-center justify-between gap-3 text-xs">
                      <div class="font-bold text-amber-950 flex items-center gap-1.5">
                        <span>☀️</span>
                        <span>${isAr ? 'ساعة الضوء الذهبي للتصوير:' : 'Golden Hour & Magic-Light Clock:'}</span>
                      </div>
                      <div class="flex flex-wrap items-center gap-2 font-semibold">
                        <span class="px-2.5 py-1 rounded-full bg-white/90 border border-amber-200 text-amber-900">${isAr ? 'الشروق' : 'Sunrise'} ${num(sun.sunrise)}</span>
                        <span class="px-2.5 py-1 rounded-full bg-amber-100/90 border border-amber-300 text-amber-950">${isAr ? 'الذهبية مساءً' : 'Golden Hour'} ${num(sun.goldenStart)}–${num(sun.sunset)}</span>
                        <span class="px-2.5 py-1 rounded-full bg-indigo-100/80 border border-indigo-200 text-indigo-900">${isAr ? 'الساعة الزرقاء' : 'Blue Hour'} ${num(sun.sunset)}–${num(sun.blueEnd)}</span>
                      </div>
                    </div>
                  `;
                })()}
              </section>
            `;
          })()}

          <!-- Stays, Rates & Transit -->
          <section class="bg-white/95 rounded-3xl border border-stone-200/90 p-6 sm:p-8 space-y-6">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">${state.lang === 'ar' ? 'الإقامة والأسعار وأفضل وقت للحجز' : 'Stays, Rates & Smart Timing'}</h2>
                <p class="text-sm text-stone-500 mt-0.5">${esc(state.lang === 'ar' ? (arEp(ep.id)?.demand || ep.pricing.demand) : ep.pricing.demand)} · ${esc(state.lang === 'ar' ? (arEp(ep.id)?.advanceBooking || ep.pricing.advanceBooking) : ep.pricing.advanceBooking)}</p>
              </div>
              <div class="pill-rail gap-1.5 pb-1 max-w-full">
                ${[['all', t('bAll')], ['low', t('bLow')], ['mid', t('bMid')], ['high', t('bHigh')]]
                  .map(([k, l]) => `<button onclick="Roamd.setBudgetTier('${k}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold border cursor-pointer ${state.budgetTier === k ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-600 border-stone-200'}">${l}</button>`)
                  .join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 ${state.budgetTier === 'all' ? 'md:grid-cols-3' : 'md:grid-cols-1'} gap-4">
              ${(state.budgetTier === 'all' ? ['low', 'mid', 'high'] : [state.budgetTier])
                .map((k) => {
                  const rawTier = ep.pricing.tiers[k];
                  const tier = locTier(ep.id, k, rawTier);
                  const tot = calcDomesticForTier(ep, k);
                  const tl = k === 'low' ? t('bLow') : k === 'mid' ? t('bMid') : t('bHigh');
                  const desc = k === 'low' ? t('stayTierLowDesc') : k === 'mid' ? t('stayTierMidDesc') : t('stayTierHighDesc');
                  const primaryStay = String(rawTier.stay || '').split('/')[0].split('+')[0].replace(/\(.*?\)/g, '').trim();
                  const stayQuery = `${primaryStay}, ${ep.governorate}, Egypt`;
                  const bookingUrl = buildBookingComUrl(stayQuery, ep);
                  const gHotelsUrl = buildGoogleHotelsUrl(stayQuery, ep);
                  const gMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(stayQuery)}`;
                  const { checkin, checkout } = getTripDates(ep);
                  const seasonal = getSeasonalRateFactor(ep);
                  const adjNightly = Math.round(rawTier.nightlyEgp * seasonal.factor);
                  const accentStyle = k === 'low' ? 'border-emerald-200/90 bg-emerald-50/35' : k === 'mid' ? 'border-amber-200/90 bg-amber-50/35' : 'border-orange-200/90 bg-orange-50/35';
                  return `
                    <div class="p-5 rounded-2xl border ${accentStyle} flex flex-col justify-between gap-3.5">
                      <div class="space-y-2">
                        <div class="flex items-center justify-between gap-2">
                          <span class="text-xs font-bold uppercase tracking-wider text-theme-accent">${tl}</span>
                          <span class="text-lg font-bold text-stone-900">${fmtMoney(tot)}</span>
                        </div>
                        <div class="inline-flex items-center px-2.5 py-0.5 rounded-full text-[11px] font-semibold ${seasonal.factor < 1 ? 'bg-emerald-100 text-emerald-800' : seasonal.factor > 1 ? 'bg-rose-100 text-rose-800' : 'bg-stone-200/70 text-stone-700'}">
                          ${state.lang === 'ar' ? seasonal.tagAr : seasonal.tagEn}
                        </div>
                        <div class="text-base font-semibold text-stone-900 leading-snug">${esc(tier.stay)}</div>
                        <p class="text-xs text-stone-600 leading-relaxed">${esc(desc)}</p>
                        <div class="text-xs font-medium text-stone-700 pt-1">
                          <div>${fmtMoney(adjNightly)} / ${t('perNight')} · ${esc(tier.transport)}</div>
                          <div class="text-stone-500 mt-0.5">${state.lang === 'ar' ? 'جودة الإنترنت:' : 'Wi-Fi:'} ${num(ep.remoteWork.score)}/${num(10)} · ${num(checkin)} → ${num(checkout)}</div>
                        </div>
                      </div>
                      <div class="pill-rail gap-1.5 pt-2.5 border-t border-stone-200/70">
                        <a href="${bookingUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-[11px] font-semibold">${t('stayBooking')}</a>
                        <a href="${gHotelsUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-white hover:border-stone-900 border border-stone-300 text-stone-800 text-[11px] font-semibold">${t('stayHotels')}</a>
                        <a href="${gMapsUrl}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-white hover:border-stone-900 border border-stone-300 text-stone-800 text-[11px] font-semibold">${t('gmapsPin')}</a>
                      </div>
                    </div>
                  `;
                })
                .join('')}
            </div>

            <!-- Official Tickets (Egyptian vs Foreigner) & Real Transit Rates -->
            ${(() => {
              const off = OFFICIAL.byEpisode?.[ep.id];
              if (!off) return '';
              const tr = off.transitRates || {};
              const isEg = state.residency === 'eg';
              return `
                <div class="p-5 rounded-2xl bg-stone-50/90 border border-stone-200/80 space-y-4">
                  <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div class="text-sm font-semibold text-stone-900">${t('officialRatesTitle')}</div>
                      <div class="text-xs text-stone-500">${t('officialRatesSub')}</div>
                    </div>
                    <div class="inline-flex p-1 rounded-full bg-white border border-stone-200 self-start">
                      <button onclick="Roamd.setResidency('eg')" class="px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${isEg ? 'bg-theme-accent text-white' : 'text-stone-600'}">${t('resEg')}</button>
                      <button onclick="Roamd.setResidency('intl')" class="px-3.5 py-1 rounded-full text-xs font-semibold cursor-pointer ${!isEg ? 'bg-stone-900 text-white' : 'text-stone-600'}">${t('resIntl')}</button>
                    </div>
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    ${(off.tickets || [])
                      .map((tkItem) => {
                        const price = isEg ? tkItem.egEgp : tkItem.intlEgp;
                        return `
                          <a href="${tkItem.url}" target="_blank" rel="noopener" class="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white border border-stone-200/80 hover:border-theme-accent transition-colors">
                            <span class="text-sm font-medium text-stone-800">${esc(state.lang === 'ar' ? tkItem.nameAr : tkItem.nameEn)}</span>
                            <span class="text-sm font-bold text-theme-accent shrink-0">${fmtMoney(price)}</span>
                          </a>
                        `;
                      })
                      .join('')}
                  </div>
                  <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                    <div class="px-4 py-2.5 rounded-xl bg-white border border-stone-200/80">
                      <div class="text-[11px] font-semibold uppercase text-stone-400">${t('carRentalLabel')}</div>
                      <div class="text-sm font-bold text-stone-900 mt-0.5">${fmtMoney(tr.carDailyEgp || OFFICIAL.carRentalDailyEgp.economy)}</div>
                    </div>
                    <a href="https://obs.enr.gov.eg" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-white border border-stone-200/80 hover:border-theme-accent">
                      <div class="text-[11px] font-semibold uppercase text-stone-400">${t('trainLabel')}</div>
                      <div class="text-sm font-bold text-stone-900 mt-0.5">${(isEg ? tr.trainEgEgp : tr.trainIntlEgp) ? fmtMoney(isEg ? tr.trainEgEgp : tr.trainIntlEgp) : (state.lang === 'ar' ? 'بالسيارة / طيران' : 'Car / Flight route')}</div>
                    </a>
                    <a href="${buildFlightSearchUrl(ep)}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-xl bg-white border border-stone-200/80 hover:border-theme-accent">
                      <div class="text-[11px] font-semibold uppercase text-stone-400">${t('flightLabel')}</div>
                      <div class="text-sm font-bold text-stone-900 mt-0.5">${tr.flightEgp ? `${fmtMoney(tr.flightEgp)} · ${state.lang === 'ar' ? 'بحث بالتواريخ ↗' : 'Search Dates ↗'}` : (state.lang === 'ar' ? 'مسافة برية قصيرة' : 'Easy drive from Cairo')}</div>
                    </a>
                  </div>
                </div>
              `;
            })()}

            <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div class="p-5 rounded-2xl bg-theme-soft border border-stone-200/70 space-y-2">
                <div class="text-sm font-semibold text-stone-900">${state.lang === 'ar' ? 'نصيحة التوقيت والأسعار' : 'Booking & Seasonality Advice'}</div>
                <p class="text-sm text-stone-700 leading-relaxed">${esc(state.lang === 'ar' ? (arEp(ep.id)?.aiAdvice || ep.pricing.aiAdvice) : ep.pricing.aiAdvice)}</p>
                <p class="text-xs text-stone-500">${esc(state.lang === 'ar' ? (arEp(ep.id)?.flightTrend || ep.pricing.flightTrend) : ep.pricing.flightTrend)}</p>
              </div>
              ${
                state.scopeMode === 'global' && ep.pricing.intlAlt
                  ? `<div class="p-5 rounded-2xl bg-teal-50/60 border border-teal-200/80 space-y-2">
                      <div class="flex items-center justify-between gap-2">
                        <div class="text-sm font-semibold text-teal-950">${state.lang === 'ar' ? 'البديل العالمي:' : 'Global Alternative:'} ${esc(state.lang === 'ar' ? (arEp(ep.id)?.intlDest || ep.pricing.intlAlt.dest) : ep.pricing.intlAlt.dest)}</div>
                        <span class="text-sm font-bold text-teal-800">${fmtMoney(intl)}</span>
                      </div>
                      <p class="text-sm text-teal-900/85 leading-relaxed">${esc(state.lang === 'ar' ? (arEp(ep.id)?.intlWhy || ep.pricing.intlAlt.why) : ep.pricing.intlAlt.why)}</p>
                      <button onclick="Roamd.toggleIntlSwap('${ep.id}')" class="px-4 py-2 rounded-full text-xs font-semibold cursor-pointer ${isSwapped ? 'bg-stone-900 text-white' : 'bg-theme-secondary text-white'}">${isSwapped ? (state.lang === 'ar' ? 'الرجوع لمصر' : 'Restore Egypt') : (state.lang === 'ar' ? 'بدّل هذا الشهر' : 'Swap this month')}</button>
                    </div>`
                  : `<div class="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2"><div class="text-sm font-semibold text-stone-900">${state.lang === 'ar' ? 'الشغل أونلاين' : 'Remote Work'} (${num(ep.remoteWork.score)}/${num(10)})</div><p class="text-sm text-stone-600">${esc(ep.remoteWork.wifi)}. ${esc(ep.remoteWork.vibe)}</p></div>`
              }
            </div>

            ${
              meta
                ? (() => {
                    const tr = state.lang === 'ar' && meta.transitAr ? meta.transitAr : meta.transit;
                    return `<div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70"><div class="text-xs font-semibold uppercase text-stone-400">${state.lang === 'ar' ? 'بالسيارة' : 'By Car'}</div><div class="text-sm font-medium text-stone-800 mt-1">${esc(tr.car)}</div></div>
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70"><div class="text-xs font-semibold uppercase text-stone-400">${state.lang === 'ar' ? 'بالقطار' : 'By Train'}</div><div class="text-sm font-medium text-stone-800 mt-1">${esc(tr.train)}</div></div>
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70"><div class="text-xs font-semibold uppercase text-stone-400">${state.lang === 'ar' ? 'بالطيران · الأفضل:' : 'By Flight · Best:'} ${esc(tr.best)}</div><div class="text-sm font-medium text-stone-800 mt-1">${esc(tr.flight)}</div></div>
                    </div>`;
                  })()
                : ''
            }

            <div class="text-sm text-stone-600 space-y-1.5">
              <div><span class="font-semibold text-stone-900">${state.lang === 'ar' ? `الشغل أونلاين (${num(ep.remoteWork.score)}/${num(10)}):` : `Remote Work (${ep.remoteWork.score}/10):`}</span> ${state.lang === 'ar' ? `واي فاي فندقي مستقر وشبكة ٤G/٥G مناسبة لمكالمات العمل والاجتماعات.` : `${esc(ep.remoteWork.wifi)} · ${esc(ep.remoteWork.coworking)}`}</div>
              ${p.pets ? `<div><span class="font-semibold text-theme-accent">${esc(getPetSummary())} (${esc(pet.label)}):</span> ${state.lang === 'ar' ? 'يُفضّل الحجز في فيلا أو شاليه يسمح بالحيوانات الأليفة مع أقفاص نقل جيدة التهوية.' : esc(pet.note)}</div>` : ''}
              ${p.parents ? `<div><span class="font-semibold text-theme-secondary">${state.lang === 'ar' ? 'الوالد والوالدة:' : 'Elderly Parents:'}</span> ${state.lang === 'ar' ? 'اطلب غرفاً في الدور الأرضي أو قريبة من المصعد، وانتقالات خاصة مكيفة، وجولات صباحية مبكرة قبل ١٠:٣٠ صباحاً.' : esc(getAccessibilityNote(ep))}</div>` : ''}
              <div><span class="font-semibold text-stone-900">${state.lang === 'ar' ? 'ملاحظة عائلية:' : 'Family Note:'}</span> ${state.lang === 'ar' ? 'اجعل الجولات الأساسية في الصباح الباكر، وخصص وقت الظهيرة للراحة بجانب المسبح أو النيل، ثم التمشية وقت الغروب.' : esc(ep.familyTip)}</div>
            </div>
          </section>

          <!-- Sub-Tabs -->
          <div class="pill-rail gap-6 border-b border-stone-200">
            ${tabs.map((tb) => `<button onclick="Roamd.setTripTab('${tb.id}')" class="pb-3 text-base cursor-pointer ${state.tripTab === tb.id ? 'text-stone-950 font-semibold border-b-2 border-theme-accent' : 'text-stone-500 hover:text-stone-900 font-medium'}">${tb.label}</button>`).join('')}
          </div>

          ${
            state.tripTab === 'guide' ? renderGuideTab(ep, filteredPlaces)
            : state.tripTab === 'food' ? renderFoodTab(ep, foods)
            : state.tripTab === 'finds' ? renderFindsTab(ep, localFinds)
            : state.tripTab === 'packing' ? renderPackingTab(ep, packingList)
            : state.tripTab === 'bookings' ? renderBookingsTab(ep, bookings)
            : renderMemoriesTab(ep, epPhotos)
          }
        </div>
      </main>
    `;
  }

  function getDirectorCue(kind, name, isAr) {
    const n = String(name || '').toLowerCase();
    if (kind === 'food') {
      return isAr
        ? 'صوّر ٣ ثوانٍ من البخار أو صبّ الشاي من الأعلى قبل أول لقمة، ولقطة عفوية للمائدة وهي تضحك.'
        : 'Shoot a 3s overhead clip of steam rising or tea pouring before the first bite, plus one candid table smile.';
    }
    if (kind === 'artisan') {
      return isAr
        ? 'اجلس مع الحرفي دقيقتين، اسأله عن قصة حرفته، وصوّر لقطة قريبة ليديه وهو يشكّل القطعة مع الصوت الطبيعي.'
        : 'Sit with the artisan for 2 minutes, ask their craft’s story, and film a 6s close-up of their hands at work.';
    }
    if (kind === 'Religious' || n.includes('mosque') || n.includes('church') || n.includes('monastery') || n.includes('جامع') || n.includes('مسجد') || n.includes('كنيسة') || n.includes('دير')) {
      return isAr
        ? 'حرّك الكاميرا ببطء من العتبة للأعلى نحو القبة أو النوافذ بهدوء واحترام لالتقاط روح المكان والضوء.'
        : 'Tilt slowly upward from the doorway to the dome or light shafts in silence—capture the calm without interrupting worshippers.';
    }
    if (kind === 'Live Show') {
      return isAr
        ? 'صوّر ٥ ثوانٍ من إضاءة العرض ثم لقطة سريعة لابتسامة العيلة — المشاعر الحقيقية هي سر أي فيلم رائع.'
        : 'Capture 5s of stage lighting plus a quick reaction shot of your group smiling—real emotion makes the reel.';
    }
    if (kind === 'Cultural') {
      return isAr
        ? 'استأذن قبل التصوير، ثم التقط لقطة قريبة للتفاصيل التراثية مع ٥ ثوانٍ من أصوات الشارع والحياة المحلية.'
        : 'Ask permission, then frame a close-up of heritage details with 5s of ambient street or workshop sound.';
    }
    return isAr
      ? 'صوّر ٤ ثوانٍ مشي بطيء باتجاه المعلم وقت الضوء الذهبي مع وجود شخص في الكادر لإبراز ضخامة المكان.'
      : 'Film a 4s slow walk toward the landmark at golden hour with a person in frame to reveal true cinematic scale.';
  }

  function renderGuideTab(ep, filteredPlaces) {
    return `
      <div class="space-y-6">
        <div class="space-y-2.5">
          <div class="pill-rail gap-2 pb-1">
            ${['All', 'Touristic', 'Cultural', 'Religious', 'Live Show'].map((c) => `<button onclick="Roamd.setGuideCat('${c}')" class="px-4 py-1.5 rounded-full text-sm font-medium border cursor-pointer ${state.guideCatFilter === c ? 'bg-stone-900 text-white border-stone-900' : 'bg-white text-stone-600 border-stone-200'}">${esc(locCat(c))}</button>`).join('')}
          </div>
          <div class="pill-rail gap-2 pb-1">
            ${ep.occasions.map((o) => `<span class="px-3 py-1 rounded-full bg-theme-soft text-theme-accent text-xs font-semibold">${esc(o)}</span>`).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${filteredPlaces.map((rawP) => {
            const p = locPlace(ep.id, rawP);
            const visited = Boolean(state.visitedPlaces[p.id]);
            const attached = photos.filter((ph) => ph.placeId === p.id);
            const pPhoto = attached[0]?.dataUrl || getPlacePhoto(ep, p.id);
            const fallback = (window.ROAMD_MAP_META || {})[ep.id]?.photo || '/images/ep01-luxor.jpg';
            return `
              <div class="bg-white rounded-2xl border overflow-hidden flex flex-col ${visited ? 'border-teal-300 bg-teal-50/20' : 'border-stone-200/80'}">
                <button type="button" onclick="Roamd.openStaticPhoto('${pPhoto}', '${esc(p.name)}')" class="relative w-full aspect-[16/10] overflow-hidden cursor-pointer group bg-stone-100">
                  <img src="${pPhoto}" onerror="this.onerror=null;this.src='${fallback}'" alt="${esc(p.name)}" loading="lazy" class="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500" />
                  <span class="absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full bg-white/92 backdrop-blur-sm text-stone-800">${esc(locCat(p.cat))}</span>
                </button>
                <div class="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div class="flex items-start gap-3.5">
                    <button onclick="Roamd.togglePlace('${p.id}')" class="mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer text-xs font-bold ${visited ? 'bg-theme-secondary border-transparent text-white' : 'bg-white border-stone-300'}">${visited ? '✓' : ''}</button>
                    <div class="flex-1 space-y-1">
                      <h4 class="text-base font-semibold ${visited ? 'line-through text-stone-400' : 'text-stone-900'}">${esc(p.name)}</h4>
                      <p class="text-sm text-stone-600 leading-relaxed">${esc(p.tip)}</p>
                      <div class="mt-2 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-950 leading-relaxed">
                        <span class="font-bold text-amber-800">🎬 ${state.lang === 'ar' ? 'نصيحة المخرج:' : 'Director’s Cue:'}</span> ${esc(getDirectorCue(p.cat, p.name, state.lang === 'ar'))}
                      </div>
                    </div>
                  </div>
                  <div class="ps-9 flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div class="flex items-center gap-1.5">
                      ${attached.slice(0, 3).map((ph) => `<img onclick="Roamd.openLightbox('${ph.id}')" src="${ph.dataUrl}" class="w-9 h-9 rounded-lg object-cover cursor-pointer border border-stone-200" />`).join('')}
                      ${attached.length ? `<span class="text-xs text-stone-500 font-medium">${num(attached.length)} ${state.lang === 'ar' ? 'محفوظ' : 'saved'}</span>` : ''}
                    </div>
                    <div class="flex flex-wrap items-center gap-2">
                      ${BOOKING_LINKS[p.id] ? `<a href="${BOOKING_LINKS[p.id].url}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full bg-theme-accent hover:opacity-90 text-white text-xs font-semibold transition-opacity">${state.lang === 'ar' ? BOOKING_LINKS[p.id].ar : BOOKING_LINKS[p.id].en}</a>` : ''}
                      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rawP.name}, ${ep.governorate}, Egypt`)}" target="_blank" rel="noopener" class="px-3 py-1.5 rounded-full border border-stone-200 bg-white hover:border-stone-900 text-xs font-semibold text-stone-700 transition-colors">${t('gmapsPin')}</a>
                      <label class="px-3.5 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold text-stone-700 cursor-pointer transition-colors">
                        ${t('addPhotoTicket')}
                        <input type="file" accept="image/*" multiple class="hidden" onchange="Roamd.uploadForPlace(event, '${ep.id}', '${p.id}', '${esc(p.name)}', '${esc(p.cat)}')" />
                      </label>
                    </div>
                  </div>
                </div>
              </div>`;
          }).join('')}
        </div>

        <form onsubmit="Roamd.addCustomPlace(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-stone-300 p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div class="sm:col-span-4"><label class="block text-xs font-medium text-stone-500 mb-1">Add a place or show</label><input name="name" required placeholder="Place, mosque, church, or live show" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          <div class="sm:col-span-2"><label class="block text-xs font-medium text-stone-500 mb-1">Category</label><select name="cat" class="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm bg-white"><option>Touristic</option><option>Cultural</option><option>Religious</option><option>Live Show</option></select></div>
          <div class="sm:col-span-4"><label class="block text-xs font-medium text-stone-500 mb-1">Note</label><input name="tip" placeholder="Timing or family tip..." class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          <div class="sm:col-span-2"><button type="submit" class="w-full py-2.5 rounded-xl bg-stone-900 text-white text-sm font-semibold cursor-pointer">Add</button></div>
        </form>
      </div>
    `;
  }

  function renderFoodTab(ep, foods) {
    return `
      <div class="space-y-6">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${foods.map((rawF) => {
            const f = locFood(ep.id, rawF);
            const entry = state.triedFood[f.id] || { tried: false, note: '' };
            const attached = photos.filter((ph) => ph.placeId === f.id);
            return `
              <div class="bg-white rounded-2xl border overflow-hidden flex flex-col ${entry.tried ? 'border-orange-300 bg-orange-50/20' : 'border-stone-200/80'}">
                <div class="p-5 space-y-3">
                  <div class="flex items-start justify-between gap-3">
                    <div class="flex items-start gap-3">
                      <button onclick="Roamd.toggleFood('${f.id}')" class="mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 cursor-pointer text-xs font-bold ${entry.tried ? 'bg-theme-accent border-transparent text-white' : 'bg-white border-stone-300'}">${entry.tried ? '✓' : ''}</button>
                      <div>
                        <div class="flex items-center gap-2 flex-wrap">
                          <h4 class="text-base font-semibold text-stone-900">${esc(f.name)}</h4>
                          ${f.partner ? `<span class="px-2 py-0.5 rounded-full bg-teal-50 text-theme-secondary text-[11px] font-semibold">${t('partnerBadge')}</span>` : ''}
                        </div>
                        <div class="text-sm font-medium text-theme-accent mt-0.5">${esc(f.dish)}</div>
                      </div>
                    </div>
                    <div class="flex flex-wrap items-center gap-1.5 shrink-0">
                      ${BOOKING_LINKS[f.id] ? `<a href="${BOOKING_LINKS[f.id].url}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-full bg-theme-accent hover:opacity-90 text-white text-xs font-semibold">${state.lang === 'ar' ? BOOKING_LINKS[f.id].ar : BOOKING_LINKS[f.id].en}</a>` : ''}
                      <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${rawF.name}, ${ep.governorate}, Egypt`)}" target="_blank" rel="noopener" class="px-2.5 py-1 rounded-full border border-stone-200 bg-white hover:border-stone-900 text-xs font-semibold text-stone-700">${t('gmapsPin')}</a>
                      <label class="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold text-stone-700 cursor-pointer">
                        ${t('addPhotoTicket')}
                        <input type="file" accept="image/*" multiple class="hidden" onchange="Roamd.uploadForPlace(event, '${ep.id}', '${f.id}', '${esc(f.name + ' — ' + f.dish)}', 'Food')" />
                      </label>
                    </div>
                  </div>
                  <p class="text-sm text-stone-600 ps-9">${esc(f.note)}</p>
                  <div class="ms-9 px-3 py-2 rounded-xl bg-amber-50/70 border border-amber-200/70 text-xs text-amber-950 leading-relaxed">
                    <span class="font-bold text-amber-800">🎬 ${state.lang === 'ar' ? 'نصيحة المخرج:' : 'Director’s Cue:'}</span> ${esc(getDirectorCue('food', f.name, state.lang === 'ar'))}
                  </div>
                  ${attached.length ? `<div class="ps-9 flex gap-1.5">${attached.slice(0, 4).map((ph) => `<img onclick="Roamd.openLightbox('${ph.id}')" src="${ph.dataUrl}" class="w-11 h-11 rounded-lg object-cover cursor-pointer border border-stone-200" />`).join('')}</div>` : ''}
                  <div class="ps-9"><input type="text" value="${esc(entry.note || '')}" onchange="Roamd.saveFoodNote('${f.id}', this.value)" placeholder="${state.lang === 'ar' ? 'اكتب رأي العيلة في الأكلة دي...' : "Write your family's review of this meal..."}" class="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-sm outline-none focus:bg-white focus:border-theme-accent" /></div>
                </div>
              </div>`;
          }).join('')}
        </div>

        <form onsubmit="Roamd.addCustomFood(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-stone-300 p-5 grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
          <div class="sm:col-span-3"><label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'المطعم' : 'Restaurant'}</label><input name="name" required placeholder="${state.lang === 'ar' ? 'اسم المطعم' : 'Restaurant name'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          <div class="sm:col-span-4"><label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'الأكلة' : 'Dish'}</label><input name="dish" required placeholder="${state.lang === 'ar' ? 'الأكلة المفضلة' : 'Favorite dish'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          <div class="sm:col-span-3"><label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'ملاحظة' : 'Note'}</label><input name="note" placeholder="${state.lang === 'ar' ? 'الإطلالة، الأجواء...' : 'View, vibe...'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          <div class="sm:col-span-2"><button type="submit" class="w-full py-2.5 rounded-xl bg-theme-accent text-white text-sm font-semibold cursor-pointer">${state.lang === 'ar' ? 'سجّل الأكلة' : 'Log Meal'}</button></div>
        </form>
      </div>
    `;
  }

  function getEpisodeFinds(epId) {
    const base = LOCAL_FINDS[epId] || { tryList: [], souvenirs: [] };
    const custom = (state.customFinds || {})[epId] || { tryList: [], souvenirs: [] };
    return {
      tryList: [...(base.tryList || []), ...(custom.tryList || [])],
      souvenirs: [...(base.souvenirs || []), ...(custom.souvenirs || [])],
    };
  }

  function renderFindsTab(ep, finds) {
    const isAr = state.lang === 'ar';
    return `
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <!-- Things to Try -->
        <div class="bg-white rounded-3xl border border-orange-200/80 p-6 space-y-4">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-[#B8502D]">${isAr ? 'تجارب محلية' : 'Local Experiences'}</div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${t('tryHeading')}</h3>
            <p class="text-sm text-stone-500">${t('trySub')}</p>
          </div>
          <div class="space-y-2.5">
            ${finds.tryList
              .map((item) => {
                const done = Boolean((state.doneFinds || {})[item.id]);
                const text = isAr ? item.ar || item.en : item.en;
                return `
                  <button type="button" onclick="Roamd.toggleFind('${item.id}')" class="w-full flex items-start gap-3 p-3.5 rounded-2xl border text-start transition-colors cursor-pointer ${done ? 'bg-orange-50/70 border-orange-300' : 'bg-stone-50/70 hover:bg-white border-stone-200/80'}">
                    <span class="mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 text-xs font-bold ${done ? 'bg-[#B8502D] border-transparent text-white' : 'bg-white border-stone-300'}">${done ? '✓' : ''}</span>
                    <span class="text-sm font-medium leading-relaxed ${done ? 'line-through text-stone-400' : 'text-stone-900'}">${esc(text)}</span>
                  </button>
                `;
              })
              .join('')}
          </div>
          <form onsubmit="Roamd.addCustomFind(event, '${ep.id}', 'tryList')" class="flex gap-2 pt-2">
            <input name="text" required placeholder="${t('addFindPlaceholder')}" class="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 text-sm outline-none focus:border-[#B8502D]" />
            <button type="submit" class="px-4 py-2 rounded-xl bg-[#B8502D] text-white text-xs font-semibold cursor-pointer shrink-0">${t('addTryBtn')}</button>
          </form>
        </div>

        <!-- Souvenirs to Buy -->
        <div class="bg-white rounded-3xl border border-amber-200/80 p-6 space-y-4">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-amber-700">${isAr ? 'تسوق وتذكارات' : 'Local Shopping'}</div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${t('souvenirHeading')}</h3>
            <p class="text-sm text-stone-500">${t('souvenirSub')}</p>
          </div>
          <div class="space-y-2.5">
            ${finds.souvenirs
              .map((item) => {
                const done = Boolean((state.doneFinds || {})[item.id]);
                const text = isAr ? item.ar || item.en : item.en;
                return `
                  <button type="button" onclick="Roamd.toggleFind('${item.id}')" class="w-full flex items-start justify-between gap-3 p-3.5 rounded-2xl border text-start transition-colors cursor-pointer ${done ? 'bg-amber-50/70 border-amber-300' : 'bg-stone-50/70 hover:bg-white border-stone-200/80'}">
                    <div class="flex items-start gap-3">
                      <span class="mt-0.5 w-6 h-6 rounded-full border flex items-center justify-center shrink-0 text-xs font-bold ${done ? 'bg-amber-600 border-transparent text-white' : 'bg-white border-stone-300'}">${done ? '✓' : ''}</span>
                      <span class="text-sm font-medium leading-relaxed ${done ? 'line-through text-stone-400' : 'text-stone-900'}">${esc(text)}</span>
                    </div>
                    ${item.estEgp ? `<span class="shrink-0 text-xs font-bold text-amber-800 bg-amber-100/80 px-2.5 py-1 rounded-full">~${fmtMoney(item.estEgp)}</span>` : ''}
                  </button>
                `;
              })
              .join('')}
          </div>
          <form onsubmit="Roamd.addCustomFind(event, '${ep.id}', 'souvenirs')" class="flex gap-2 pt-2">
            <input name="text" required placeholder="${t('addFindPlaceholder')}" class="flex-1 px-3.5 py-2 rounded-xl border border-stone-200 text-sm outline-none focus:border-amber-600" />
            <button type="submit" class="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-semibold cursor-pointer shrink-0">${t('addSouvenirBtn')}</button>
          </form>
        </div>

        <!-- Local Artisans & Makers Spotlight (Support Authentic Workmanship) -->
        ${(() => {
          const art = (window.ROAMD_ARTISANS || {})[ep.id];
          if (!art) return '';
          const pinUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(art.mapQuery)}`;
          return `
            <div class="lg:col-span-2 bg-gradient-to-br from-stone-900 to-stone-800 text-white rounded-3xl p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-md">
              <div class="space-y-2 max-w-2xl">
                <div class="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
                  <span>🏺 ${isAr ? 'ادعم الحرفيين المحليين' : 'Support Local Workmanship · Artisan Spotlight'}</span>
                </div>
                <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-white">${esc(isAr ? art.makerAr : art.makerEn)}</h3>
                <p class="text-sm text-stone-300 leading-relaxed">${esc(isAr ? art.storyAr : art.storyEn)}</p>
                <div class="flex flex-wrap items-center gap-2 pt-1 text-xs">
                  <span class="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-amber-200 font-semibold">${isAr ? 'سعر عادل:' : 'Fair local price:'} ${esc(art.fairPrice)}</span>
                  <span class="px-3 py-1 rounded-full bg-white/10 border border-white/15 text-stone-200">✋ ${esc(isAr ? art.workshopAr : art.workshopEn)}</span>
                </div>
                <div class="mt-2 px-3.5 py-2.5 rounded-2xl bg-amber-400/10 border border-amber-400/25 text-xs text-amber-100 leading-relaxed">
                  <span class="font-bold text-amber-300">🎬 ${isAr ? 'نصيحة المخرج:' : 'Director’s Cue:'}</span> ${esc(getDirectorCue('artisan', art.makerEn, isAr))}
                </div>
              </div>
              <a href="${pinUrl}" target="_blank" rel="noopener" class="shrink-0 px-5 py-3 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs sm:text-sm font-bold text-center transition-colors">
                📍 ${isAr ? 'موقع الورشة على الخريطة ↗' : 'Direct Workshop Pin ↗'}
              </a>
            </div>
          `;
        })()}
      </div>
    `;
  }

  function buildSmartPackingList(ep) {
    const p = state.party || {};
    const items = [
      { id: `${ep.id}-pk-id`, cat: 'Essentials', en: 'Passport / National ID & printed/PDF bookings', ar: 'جواز السفر أو البطاقة وتذاكر الحجوزات' },
      { id: `${ep.id}-pk-sun`, cat: 'Essentials', en: 'Sunglasses, SPF 50 sunscreen & refillable water bottle', ar: 'نظارة شمس، واقي شمس SPF 50 وزجاجة مياه' },
      { id: `${ep.id}-pk-shoes`, cat: 'Essentials', en: 'Comfortable breathable walking shoes', ar: 'حذاء مريح للمشي الطويل' },
    ];
    const beachEps = ['ep-05-south-sinai', 'ep-06-red-sea', 'ep-07-north-coast', 'ep-08-alexandria', 'ep-09-marsa-alam'];
    const desertEps = ['ep-02-siwa', 'ep-04-fayoum', 'ep-11-white-desert'];
    if (beachEps.includes(ep.id)) {
      items.push(
        { id: `${ep.id}-pk-swim`, cat: 'Season & Sea', en: 'Swimwear, reef-safe sunscreen & quick-dry towel', ar: 'ملابس سباحة، واقي شمس آمن للشعاب وفوطة سريعة الجفاف' },
        { id: `${ep.id}-pk-reef`, cat: 'Season & Sea', en: 'Snorkel mask, water shoes & dry phone pouch', ar: 'نظارة غوص، حذاء بحر وجراب موبايل ضد الماء' }
      );
    } else if (desertEps.includes(ep.id)) {
      items.push(
        { id: `${ep.id}-pk-desert`, cat: 'Desert Climate', en: 'Warm fleece / windbreaker for chilly desert nights', ar: 'جاكيت دافئ لليالي الصحراء الباردة' },
        { id: `${ep.id}-pk-scarf`, cat: 'Desert Climate', en: 'Light cotton scarf, lip balm & headlamp', ar: 'شال قطن خفيف، مرطب شفاه وكشاف صغير' }
      );
    } else {
      items.push(
        { id: `${ep.id}-pk-linen`, cat: 'Heritage & City', en: 'Breathable linen/cotton layers + modest scarf for mosques/temples', ar: 'ملابس قطن أو كتان مريحة وشال للمساجد والمعابد' },
        { id: `${ep.id}-pk-eve`, cat: 'Heritage & City', en: 'Light evening jacket for Nile breeze', ar: 'جاكيت خفيف لنسمة النيل بالليل' }
      );
    }
    if (p.children) {
      const ages = Array.isArray(p.childrenAges) ? p.childrenAges : [6, 10];
      const hasToddler = ages.some((a) => Number(a) <= 3);
      items.push(
        { id: `${ep.id}-pk-kids`, cat: 'Children', en: 'Kids sun hats, snacks, wet wipes & travel games', ar: 'كابات شمس للأولاد، سناكس، مناديل مبللة وألعاب سفر' }
      );
      if (hasToddler) {
        items.push({ id: `${ep.id}-pk-baby`, cat: 'Children', en: 'Compact stroller / baby carrier, diapers & baby meds', ar: 'عربية أطفال خفيفة / شيالة، حفاضات وأدوية أطفال' });
      }
    }
    if (p.parents) {
      items.push({ id: `${ep.id}-pk-parents`, cat: 'Elderly Parents', en: 'Daily medication organizer, cushioned footwear & light shawl', ar: 'منظم الأدوية اليومية، حذاء طبي مريح وشال خفيف' });
    }
    if (p.pets) {
      items.push({ id: `${ep.id}-pk-pets`, cat: 'Pets', en: `${getPetSummary()}: ventilated carrier, collapsible bowls, leash & vaccine card`, ar: `${getPetSummary()}: قفص نقل جيد التهوية، أطباق طعام ومياه وشهادة التطعيم` });
    }
    if (state.travelMode === 'bleisure') {
      items.push({ id: `${ep.id}-pk-work`, cat: 'Remote Work', en: 'Laptop, Type-C/EU adapter, 20,000mAh power bank & eSIM/4G backup', ar: 'لابتوب، شاحن، باور بانك 20,000 وباقة إنترنت احتياطية' });
    }
    const custom = (state.customPacking || {})[ep.id] || [];
    return [...items, ...custom];
  }

  function renderPackingTab(ep, packingList) {
    const isAr = state.lang === 'ar';
    const doneCount = packingList.filter((i) => (state.packedItems || {})[i.id]).length;
    const pct = packingList.length ? Math.round((doneCount / packingList.length) * 100) : 0;
    return `
      <div class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-5">
        <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div class="text-xs font-bold uppercase tracking-wider text-teal-700">${isAr ? 'مُخصصة للجو ومين مسافر معاك' : 'Tailored to Weather, Family & Style'}</div>
            <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${isAr ? 'قائمة تجهيز الشنطة الذكية' : 'Smart Packing Checklist'}</h3>
          </div>
          <div class="text-end">
            <div class="text-sm font-bold text-stone-900">${num(doneCount)} / ${num(packingList.length)} ${isAr ? 'جاهز' : 'packed'} (${num(pct)}%)</div>
            <div class="w-40 h-2 rounded-full bg-stone-100 overflow-hidden mt-1">
              <div class="h-full bg-teal-600 transition-all duration-300" style="width:${pct}%"></div>
            </div>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${packingList
            .map((item) => {
              const checked = Boolean((state.packedItems || {})[item.id]);
              return `
                <button type="button" onclick="Roamd.togglePacked('${item.id}')" class="w-full flex items-start gap-3 p-3.5 rounded-2xl border text-start transition-colors cursor-pointer ${checked ? 'bg-teal-50/70 border-teal-300' : 'bg-stone-50/70 hover:bg-white border-stone-200/80'}">
                  <span class="mt-0.5 w-5 h-5 rounded-md border flex items-center justify-center shrink-0 text-[11px] font-bold ${checked ? 'bg-teal-700 border-transparent text-white' : 'bg-white border-stone-300'}">${checked ? '✓' : ''}</span>
                  <div class="flex-1 min-w-0">
                    <div class="text-[10px] font-bold uppercase tracking-wider text-stone-400">${esc(item.cat)}</div>
                    <div class="text-sm font-medium leading-snug ${checked ? 'line-through text-stone-400' : 'text-stone-900'}">${esc(isAr ? item.ar || item.en : item.en)}</div>
                  </div>
                </button>
              `;
            })
            .join('')}
        </div>
        <form onsubmit="Roamd.addCustomPacking(event, '${ep.id}')" class="flex gap-2 pt-2 border-t border-stone-100">
          <input name="text" required placeholder="${isAr ? 'أضف غرض خاص بك للشنطة...' : 'Add your own packing item...'}" class="flex-1 px-4 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-teal-600" />
          <button type="submit" class="px-5 py-2.5 rounded-xl bg-stone-900 text-white text-xs font-semibold cursor-pointer shrink-0">${isAr ? '+ إضافة' : '+ Add Item'}</button>
        </form>
      </div>
    `;
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const r = new FileReader();
      r.onload = () => resolve(r.result);
      r.onerror = reject;
      r.readAsDataURL(file);
    });
  }

  function renderBookingsTab(ep, bookings) {
    const isAr = state.lang === 'ar';
    const total = bookings.reduce((s, b) => s + Number(b.costEgp || 0), 0);
    const defaultSplit = Math.max(1, Number(state.splitCount || (state.party?.friends ? 1 + Number(state.party.friendsCount || 2) : state.party?.couple ? 2 : 1)));
    const perPerson = Math.round(total / defaultSplit);
    return `
      <div class="space-y-5">
        <div class="flex flex-wrap items-center justify-between gap-3 bg-white rounded-2xl border border-stone-200 px-5 py-4">
          <div class="space-y-0.5">
            <span class="text-sm font-semibold text-stone-900">${isAr ? 'التذاكر والحجوزات ومقسّم المصاريف' : 'Saved Reservations & Smart Group Splitter'}</span>
            <div class="text-xs text-stone-500">${isAr ? `الإجمالي: ${fmtMoney(total)}` : `Total: ${fmtMoney(total)}`}</div>
          </div>
          <div class="flex items-center gap-3">
            <div class="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-stone-100 text-xs font-semibold text-stone-700">
              <span>${isAr ? 'تقسيم على:' : 'Split:'}</span>
              <button type="button" onclick="Roamd.setSplitCount(${Math.max(1, defaultSplit - 1)})" class="w-5 h-5 rounded-full bg-white text-stone-900 cursor-pointer">−</button>
              <span class="px-1 font-bold text-stone-950">${num(defaultSplit)}</span>
              <button type="button" onclick="Roamd.setSplitCount(${Math.min(20, defaultSplit + 1)})" class="w-5 h-5 rounded-full bg-white text-stone-900 cursor-pointer">+</button>
            </div>
            <div class="text-end">
              <div class="text-[11px] font-medium text-stone-400">${isAr ? 'للفرد' : 'Per person'}</div>
              <div class="text-base font-bold text-theme-accent">${fmtMoney(perPerson)}</div>
            </div>
          </div>
        </div>
        ${bookings.length ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">${bookings.map((b) => `<div class="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col justify-between gap-3"><div class="flex items-start justify-between gap-3"><div class="space-y-1"><div class="text-xs font-semibold uppercase text-theme-secondary">${esc(b.type)} ${b.date ? '· ' + num(esc(b.date)) : ''}</div><h4 class="text-base font-semibold text-stone-900">${esc(b.title)}</h4><div class="text-sm text-stone-600">${b.ref ? `Ref: ${esc(b.ref)} · ` : ''}${b.costEgp ? fmtMoney(b.costEgp) : ''}</div></div><button onclick="Roamd.deleteBooking('${ep.id}', '${b.id}')" class="text-stone-400 hover:text-rose-600 text-xs font-semibold cursor-pointer">${isAr ? 'حذف' : 'Remove'}</button></div>${b.fileId || b.cloudUrl ? `<div class="flex flex-wrap items-center gap-2 pt-2 border-t border-stone-100">${b.fileId ? `<button type="button" onclick="Roamd.openTicketFile('${b.fileId}')" class="px-3.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-semibold cursor-pointer">📎 ${esc(b.fileName || (isAr ? 'فتح التذكرة' : 'Open Ticket File'))}</button>` : ''}${b.cloudUrl ? `<a href="${esc(b.cloudUrl)}" target="_blank" rel="noopener" class="px-3.5 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-semibold">☁️ ${isAr ? 'فتح من السحابة ↗' : 'Open Cloud Ticket ↗'}</a>` : ''}</div>` : ''}</div>`).join('')}</div>` : `<div class="bg-white rounded-2xl border border-stone-200 p-10 text-center text-sm text-stone-500">${isAr ? 'لا توجد حجوزات أو تذاكر محفوظة لهذه الرحلة بعد.' : 'No bookings or tickets saved for this chapter yet.'}</div>`}
        <form onsubmit="Roamd.addBooking(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-stone-300 p-5 space-y-4">
          <div class="text-sm font-semibold text-stone-900">${isAr ? 'أضف حجز أو ارفع تذكرة (PDF / صورة / رابط سحابي)' : 'Add booking or attach ticket (Device Storage, PDF, Image, or Cloud Drive)'}</div>
          <div class="grid grid-cols-1 sm:grid-cols-12 gap-3 items-end">
            <div class="sm:col-span-2"><label class="block text-xs font-medium text-stone-500 mb-1">${isAr ? 'النوع' : 'Type'}</label><select name="type" class="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm bg-white"><option>Hotel</option><option>Flight</option><option>Train / Car</option><option>Restaurant</option><option>Ticket</option></select></div>
            <div class="sm:col-span-3"><label class="block text-xs font-medium text-stone-500 mb-1">${isAr ? 'اسم الحجز / التذكرة' : 'Booking / Ticket'}</label><input name="title" required placeholder="${isAr ? 'فندق، طيران، أو تذكرة معبد' : 'Hotel, airline, or museum ticket'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
            <div class="sm:col-span-2"><label class="block text-xs font-medium text-stone-500 mb-1">${isAr ? 'رقم الحجز' : 'Reference'}</label><input name="ref" placeholder="Confirmation #" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
            <div class="sm:col-span-3"><label class="block text-xs font-medium text-stone-500 mb-1">${isAr ? 'التاريخ' : 'Date'}</label><input name="date" type="date" class="w-full px-3 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
            <div class="sm:col-span-2"><label class="block text-xs font-medium text-stone-500 mb-1">EGP</label><input name="costEgp" type="number" min="0" placeholder="0" class="w-full px-2.5 py-2.5 rounded-xl border border-stone-200 text-sm" /></div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label class="block p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1.5 cursor-pointer">
              <span class="block text-xs font-bold text-teal-900">📎 ${isAr ? 'ملف من الموبايل / التابلت / الكمبيوتر (PDF أو صورة)' : 'Attach from Phone, Tablet or Desktop (PDF, Image, Pass)'}</span>
              <input name="ticketFile" type="file" accept=".pdf,image/*,.pkpass,.doc,.docx" class="w-full text-xs text-stone-700" />
            </label>
            <div class="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-1.5">
              <span class="block text-xs font-bold text-sky-900">☁️ ${isAr ? 'أو رابط تذكرة من Google Drive / iCloud / Dropbox' : 'Or paste Cloud Drive link (Google Drive, iCloud, Dropbox)'}</span>
              <input name="cloudUrl" type="url" placeholder="https://drive.google.com/..." class="w-full px-3 py-2 rounded-xl border border-sky-200 bg-white text-xs outline-none focus:border-sky-500" />
            </div>
          </div>
          <div class="flex justify-end">
            <button type="submit" class="px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold cursor-pointer">${isAr ? 'حفظ التذكرة والحجز' : 'Save Booking & Ticket'}</button>
          </div>
        </form>
      </div>
    `;
  }

  function parseDriveImageUrls(rawText) {
    const lines = String(rawText || '')
      .split(/[\n,\s]+/)
      .map((s) => s.trim())
      .filter(Boolean);
    const urls = [];
    for (const line of lines) {
      const m1 = line.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/);
      const m2 = line.match(/drive\.google\.com\/(?:open|uc|thumbnail)\?[^#\s]*id=([a-zA-Z0-9_-]{10,})/);
      const id = m1?.[1] || m2?.[1];
      if (id) {
        urls.push(`https://drive.google.com/thumbnail?id=${id}&sz=w1400`);
      } else if (/^https?:\/\/.+\.(jpe?g|png|webp|gif|heic)(\?.*)?$/i.test(line) || line.includes('googleusercontent.com')) {
        urls.push(line);
      }
    }
    return urls;
  }

  function renderMemoriesTab(ep, epPhotos) {
    const isAr = state.lang === 'ar';
    const lbl = epLabel(ep);
    const cityShort = lbl.gov.split('(')[0].trim();
    const prompts = isAr
      ? [
          `أجمل لحظة وقت الغروب في ${cityShort} كانت...`,
          `أكلة محلية أبهرتنا هناك كانت...`,
          `موقف أو حوار مع أهل البلد مش هننساه...`,
          `نصيحة ذهبية لو رجعنا ${cityShort} تاني...`,
        ]
      : [
          `Our favorite golden-hour moment in ${cityShort} was...`,
          `The local dish that surprised us most was...`,
          `A local conversation or moment we'll never forget...`,
          `One golden tip if we return to ${cityShort}...`,
        ];
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div class="lg:col-span-5 bg-white rounded-2xl border border-stone-200 p-6 space-y-3.5">
          <div class="flex items-center justify-between gap-2">
            <h3 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'سرد حكاية الرحلة' : 'Chapter Storytelling'}</h3>
            <div class="flex items-center gap-1.5">
              <button type="button" id="voiceJournalBtn" onclick="Roamd.toggleVoiceJournal('${ep.id}')" class="px-3 py-1.5 rounded-full bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-800 text-xs font-semibold cursor-pointer transition-colors">
                🎙️ ${isAr ? 'احكِ بصوتك' : 'Speak'}
              </button>
              <button type="button" onclick="Roamd.draftChapterStory('${ep.id}')" class="px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-900 text-xs font-semibold cursor-pointer transition-colors">
                ✨ ${isAr ? 'مسودة' : 'Auto-Draft'}
              </button>
            </div>
          </div>
          <div class="flex flex-wrap gap-1.5">
            ${prompts
              .map(
                (pr) => `<button type="button" onclick="Roamd.appendStoryPrompt('${ep.id}', '${esc(pr)}')" class="px-2.5 py-1 rounded-full bg-stone-100 hover:bg-theme-soft hover:text-theme-accent text-[11px] font-medium text-stone-600 cursor-pointer transition-colors text-start">+ ${esc(pr.slice(0, 34))}…</button>`
              )
              .join('')}
          </div>
          <textarea id="chapterStoryBox" rows="6" onchange="Roamd.saveEpisodeNote('${ep.id}', this.value)" placeholder="${isAr ? 'اكتب ذكرياتك وحكاية الرحلة دي عشان تظهر في فيلمك...' : 'Write your story, highlights, or reflections for this chapter...'}" class="w-full p-4 rounded-xl bg-stone-50 border border-stone-200 text-sm leading-relaxed outline-none focus:bg-white focus:border-theme-accent">${esc(state.episodeNotes[ep.id] || '')}</textarea>
          <div class="flex flex-wrap items-center justify-between gap-2 pt-1">
            <button type="button" onclick="Roamd.shareTripLink('${ep.id}')" class="px-3 py-1.5 rounded-full border border-stone-200 hover:border-stone-900 text-xs font-semibold text-stone-700 cursor-pointer">
              🔗 ${isAr ? 'رابط الرحلة' : 'Share Link'}
            </button>
            <div class="flex items-center gap-1.5">
              <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'square')" class="px-3 py-1.5 rounded-full border border-stone-300 bg-white hover:border-stone-900 text-stone-800 text-xs font-semibold cursor-pointer">
                🖼️ ${isAr ? 'بوست (PNG)' : 'Post PNG'}
              </button>
              <button type="button" onclick="Roamd.openExportModal('${ep.id}')" class="px-3.5 py-1.5 rounded-full bg-stone-900 text-white text-xs font-semibold cursor-pointer">
                🎬 ${t('exportMp4')}
              </button>
            </div>
          </div>
        </div>
        <div class="lg:col-span-7 space-y-5">
          <div class="bg-white rounded-2xl border border-dashed border-stone-300 p-5 space-y-4">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="text-sm font-semibold text-stone-900">${isAr ? 'إضافة صور أو تذاكر من:' : 'Add photos or tickets from:'}</div>
              <select id="curUploadCat" class="px-3 py-1.5 rounded-xl border border-stone-200 text-xs font-semibold bg-stone-50">
                <option>Attraction</option><option>Food</option><option>Culture</option><option>Religious</option><option>Family</option><option>Ticket</option>
              </select>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <label class="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-teal-50 hover:bg-teal-100 border border-teal-200 text-teal-900 text-xs font-semibold cursor-pointer transition-colors text-center">
                <span>📱 ${t('srcGallery')}</span>
                <input type="file" accept="image/*,.heic,.heif" multiple class="hidden" onchange="Roamd.quickUploadFiles(event, '${ep.id}')" />
              </label>
              <label class="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-orange-50 hover:bg-orange-100 border border-orange-200 text-[#B8502D] text-xs font-semibold cursor-pointer transition-colors text-center">
                <span>📷 ${t('srcCamera')}</span>
                <input type="file" accept="image/*" capture="environment" class="hidden" onchange="Roamd.quickUploadFiles(event, '${ep.id}')" />
              </label>
              <button type="button" onclick="document.getElementById('driveBoxCurrent')?.classList.toggle('hidden')" class="flex items-center justify-center gap-2 px-4 py-3 rounded-2xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-900 text-xs font-semibold cursor-pointer transition-colors">
                <span>☁️ ${t('srcDrive')}</span>
              </button>
            </div>
            <form id="driveBoxCurrent" onsubmit="Roamd.importDrivePhotos(event, '${ep.id}')" class="hidden pt-2 border-t border-stone-100 space-y-2.5 fade-soft">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs font-semibold text-sky-800">${t('srcDrive')}</span>
                <a href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener" class="text-xs font-semibold text-sky-700 hover:underline">${t('openDrive')}</a>
              </div>
              <textarea name="driveLinks" rows="2" required placeholder="${t('drivePh')}" class="w-full p-3 rounded-xl border border-sky-200 bg-sky-50/40 text-xs outline-none focus:bg-white focus:border-sky-500"></textarea>
              <div class="flex items-center gap-2">
                <input name="caption" placeholder="${isAr ? 'وصف اختياري...' : 'Optional caption...'}" class="flex-1 px-3 py-2 rounded-xl border border-stone-200 text-xs" />
                <button type="submit" class="px-4 py-2 rounded-full bg-sky-700 text-white text-xs font-semibold cursor-pointer">${t('driveImport')}</button>
              </div>
            </form>
          </div>
          ${epPhotos.length ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-4">${epPhotos.map((p) => `<div class="group relative bg-white rounded-2xl border border-stone-200 overflow-hidden"><img onclick="Roamd.openLightbox('${p.id}')" src="${p.dataUrl}" class="w-full h-40 object-cover cursor-pointer" /><button onclick="Roamd.deletePhoto('${p.id}')" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-stone-950/60 text-white text-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer">✕</button><div class="p-3"><div class="text-xs text-stone-400">${esc(p.category)}</div><div class="text-sm font-medium text-stone-800 truncate">${esc(p.caption)}</div></div></div>`).join('')}</div>` : `<div class="bg-white rounded-2xl border border-stone-200 p-8 text-center text-sm text-stone-500">${isAr ? 'لسه مفيش صور أو تذاكر محفوظة هنا.' : 'No photos or tickets saved here yet.'}</div>`}
        </div>
      </div>
    `;
  }

  // ---------- View 3: Memory Vault (with lightweight Past Trip archive) ----------
  function renderMemoryVault() {
    const q = (state.vaultSearch || '').trim().toLowerCase();
    const pastTrips = state.pastTrips || [];
    const filtered = photos.filter((p) => {
      const ep = getEpisode(p.episodeId);
      if (state.vaultEpisodeFilter !== 'All' && p.episodeId !== state.vaultEpisodeFilter) return false;
      if (state.vaultCatFilter !== 'All' && p.category !== state.vaultCatFilter) return false;
      if (q && !`${p.caption || ''} ${p.category || ''} ${p.location || ''} ${p.date || ''} ${ep?.governorate || ''} ${ep?.title || ''}`.toLowerCase().includes(q)) return false;
      return true;
    });

    return `
      <main class="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-8 fade-soft">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <h1 class="font-editorial text-4xl sm:text-5xl font-semibold text-stone-900">${t('vaultTitle')}</h1>
            <p class="text-base text-stone-500 mt-1">${t('vaultSub')}</p>
          </div>
          <div class="pill-rail gap-2.5">
            <button onclick="Roamd.togglePastTripForm()" class="px-5 py-2.5 rounded-full border border-stone-300 bg-white hover:border-stone-900 text-stone-800 text-sm font-semibold cursor-pointer">${t('addPastTrip')}</button>
            <button onclick="Roamd.openMovie()" class="px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold cursor-pointer">${t('playStory')}</button>
          </div>
        </div>

        ${
          state.showPastTripForm
            ? `<form onsubmit="Roamd.addPastTrip(event)" class="bg-white rounded-3xl border border-theme-accent/30 p-6 shadow-xs space-y-4 fade-soft">
                <div class="flex items-start justify-between gap-4">
                  <div>
                    <h2 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">${t('pastTripTitle')}</h2>
                    <p class="text-sm text-stone-500 mt-0.5">${t('pastTripSub')}</p>
                  </div>
                  <button type="button" onclick="Roamd.togglePastTripForm()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-500 hover:text-stone-900 cursor-pointer">✕</button>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-12 gap-3.5">
                  <div class="sm:col-span-4">
                    <label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'اسم الرحلة' : 'Trip Name'}</label>
                    <input name="title" required placeholder="${state.lang === 'ar' ? 'مثال: صيف اليونان أو إجازة أسوان' : 'e.g. Summer in Athens or Aswan 2025'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                  </div>
                  <div class="sm:col-span-4">
                    <label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'المدينة / البلد' : 'City / Country'}</label>
                    <input name="location" required placeholder="${state.lang === 'ar' ? 'مثال: روما، إيطاليا' : 'e.g. Rome, Italy'}" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                  </div>
                  <div class="sm:col-span-4">
                    <label class="block text-xs font-medium text-stone-500 mb-1">${state.lang === 'ar' ? 'التاريخ (تلقائي من الصورة)' : 'Date (auto from photo)'}</label>
                    <input name="date" type="date" class="w-full px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                  </div>
                </div>
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <label class="block p-3.5 rounded-2xl bg-teal-50/70 border border-teal-200 space-y-1.5 cursor-pointer">
                    <span class="block text-xs font-bold text-teal-900">📱 ${t('srcGallery')}</span>
                    <input name="files" type="file" accept="image/*,.heic,.heif" multiple class="w-full text-xs text-stone-700" />
                  </label>
                  <div class="p-3.5 rounded-2xl bg-sky-50/70 border border-sky-200 space-y-1.5">
                    <div class="flex items-center justify-between gap-2">
                      <span class="text-xs font-bold text-sky-900">☁️ ${t('srcDrive')}</span>
                      <a href="https://drive.google.com/drive/my-drive" target="_blank" rel="noopener" class="text-[11px] font-semibold text-sky-700 hover:underline">${t('openDrive')}</a>
                    </div>
                    <textarea name="driveLinks" rows="2" placeholder="${t('drivePh')}" class="w-full p-2 rounded-xl border border-sky-200 bg-white text-xs outline-none focus:border-sky-500"></textarea>
                  </div>
                </div>
                <div class="flex justify-end">
                  <button type="submit" class="px-6 py-2.5 rounded-full bg-theme-accent text-white text-sm font-semibold cursor-pointer">${t('savePastTrip')}</button>
                </div>
              </form>`
            : ''
        }

        <div class="bg-white rounded-2xl border border-stone-200 p-4 flex flex-wrap gap-3">
          <input type="text" value="${esc(state.vaultSearch)}" oninput="Roamd.setVaultSearch(this.value)" placeholder="${t('vaultSearchPh')}" class="flex-1 min-w-[220px] px-4 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
          <select onchange="Roamd.setVaultEpisode(this.value)" class="px-4 py-2.5 rounded-xl border border-stone-200 text-sm bg-white">
            <option value="All">${t('allChapters')}</option>
            ${EPISODES.map((e) => `<option value="${e.id}" ${state.vaultEpisodeFilter === e.id ? 'selected' : ''}>${esc(epLabel(e).monthShort)} · ${esc(epLabel(e).gov)}</option>`).join('')}
            ${pastTrips.map((pt) => `<option value="${pt.id}" ${state.vaultEpisodeFilter === pt.id ? 'selected' : ''}>${esc(pt.date || 'Past')} · ${esc(pt.title)}</option>`).join('')}
          </select>
          <select onchange="Roamd.setVaultCat(this.value)" class="px-4 py-2.5 rounded-xl border border-stone-200 text-sm bg-white">
            ${['All', 'Attraction', 'Food', 'Culture', 'Religious', 'Live Show', 'Family', 'Ticket', 'Past Trip'].map((c) => `<option value="${c}" ${state.vaultCatFilter === c ? 'selected' : ''}>${c === 'All' ? t('allCats') : c}</option>`).join('')}
          </select>
        </div>

        ${filtered.length ? `<div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">${filtered.map((p) => { const ep = getEpisode(p.episodeId); const lbl = ep.isPast ? { month: p.date || ep.month, title: ep.title } : epLabel(ep); return `<div class="group bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs"><div class="relative h-56 overflow-hidden"><img onclick="Roamd.openLightbox('${p.id}')" src="${p.dataUrl}" class="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-500" /><button onclick="Roamd.deletePhoto('${p.id}')" class="absolute top-3 right-3 w-8 h-8 rounded-full bg-stone-950/60 text-white text-xs opacity-100 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer">✕</button></div><div class="p-4"><div class="text-xs font-medium text-theme-accent">${esc(lbl.month)} · ${esc(p.location || p.category)}</div><div class="text-base font-semibold text-stone-900 mt-0.5">${esc(p.caption || lbl.title)}</div></div></div>`; }).join('')}</div>` : `<div class="bg-white rounded-3xl border border-stone-200 p-12 sm:p-14 text-center space-y-2"><h3 class="font-editorial text-3xl font-semibold text-stone-900">${t('vaultEmptyTitle')}</h3><p class="text-sm text-stone-500 max-w-md mx-auto">${t('vaultEmptySub')}</p></div>`}
      </main>
    `;
  }

  // ---------- View 4: Story Anthology ----------
  function renderStoryboard() {
    return `
      <main class="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-8 fade-soft">
        <section class="rounded-3xl bg-stone-950 text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div class="space-y-2">
            <h1 class="font-editorial text-4xl sm:text-5xl font-semibold">${t('storyTitle')}</h1>
            <p class="text-stone-400 text-base">${t('storySub')}</p>
          </div>
          <div class="pill-rail gap-3 shrink-0">
            <button onclick="Roamd.openExportModal()" class="px-6 py-3.5 rounded-full bg-white text-stone-900 hover:bg-stone-100 text-sm font-semibold cursor-pointer">${t('exportMp4')}</button>
            <button onclick="Roamd.openMovie()" class="px-6 py-3.5 rounded-full bg-theme-accent text-white text-sm font-semibold cursor-pointer">${t('playStory')}</button>
          </div>
        </section>

        <div class="space-y-5">
          ${EPISODES.map((ep) => {
            const lbl = epLabel(ep);
            return `
              <div class="bg-white rounded-3xl border border-stone-200/80 p-5 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div class="md:col-span-4 h-44 rounded-2xl overflow-hidden relative">
                  <img src="${getEpisodePhoto(ep)}" class="w-full h-full object-cover" />
                  <span class="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/90 text-stone-900 text-xs font-semibold">${esc(lbl.monthShort)}</span>
                </div>
                <div class="md:col-span-5 space-y-2">
                  <div class="text-xs font-semibold uppercase tracking-wider text-theme-accent">${esc(lbl.gov)} · ${ep.climate.avgC}</div>
                  <h3 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900">${esc(lbl.title)}</h3>
                  <p class="text-sm text-stone-600 leading-relaxed">${esc(state.episodeNotes[ep.id] || lbl.sub)}</p>
                </div>
                <div class="md:col-span-3 flex flex-wrap md:flex-col items-center md:items-end gap-2.5">
                  <button onclick="Roamd.openMovie('${ep.id}')" class="px-5 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold cursor-pointer">${t('playChapter')}</button>
                  <button onclick="Roamd.openExportModal('${ep.id}')" class="px-4 py-1.5 rounded-full border border-stone-300 bg-white hover:border-stone-900 text-stone-800 text-xs font-semibold cursor-pointer">${t('exportMp4')}</button>
                  <button onclick="Roamd.openEpisode('${ep.id}')" class="text-sm font-medium text-stone-500 hover:text-stone-900 cursor-pointer">${t('openPlanner')}</button>
                </div>
              </div>`;
          }).join('')}
        </div>
      </main>
    `;
  }

  // ---------- View 5: Studio (Traveler Post & Reel Creator + Founder Admin Promo Mode) ----------
  const STUDIO_PLATFORM_TEMPLATES = [
    {
      id: 'platform-seasonal',
      labelEn: '🌍 Platform · Seasonal Intelligence',
      labelAr: '🌍 المنصة · السفر في موسمه',
      photo: '/images/ep01-luxor.jpg',
      kickerEn: '4 COUNTRIES · 48 SEASONAL CHAPTERS',
      kickerAr: '٤ دول · ٤٨ فصل موسمي',
      headlineEn: 'Stop traveling off-season.',
      headlineAr: 'بطّل تسافر في التوقيت الغلط.',
      subEn: 'Egypt, Morocco, Greece & Turkey—timed month-by-month.',
      subAr: 'مصر والمغرب واليونان وتركيا — متوزعة على أحلى شهور السنة.',
      waEn: '🌍 *roamd — Stop traveling off-season.*\n\nPlan Egypt, Morocco, Greece & Turkey month-by-month around peak weather, real ticket rates, and zero peak-crowd markups.\n\n✨ Start planning free (no app download needed):\n👉 https://roamd.web.app',
      waAr: '🌍 *رومـد — بطّل تسافر في التوقيت الغلط.*\n\nخطط لرحلاتك في مصر والمغرب واليونان وتركيا شهراً بشهر حسب أحلى جو وأفضل أسعار بدون زحام.\n\n✨ ابدأ التخطيط مجاناً فوراً:\n👉 https://roamd.web.app',
      igEn: 'Stop guessing which month to travel. ✈️✨\n\nroamd maps Egypt, Morocco, Greece & Turkey month-by-month so you always arrive in peak weather—at 30–35% lower shoulder-season rates.\n\n✅ 35mm Cinema Filmstrip calendar\n✅ Budget, Mid & Luxury real cost estimates\n✅ Golden Hour photography clock\n\nStart planning free → roamd.web.app\n#roamd #RoamInSeason #SmartTravel',
      igAr: 'بطّل تخمّن أحلى شهر للسفر! ✈️✨\n\nمنصة رومـد بتوزعلك مصر والمغرب واليونان وتركيا شهراً بشهر عشان تسافر في أحلى جو وبأسعار أقل.\n\n✅ شريط فيلم سينمائي ٣٥مم لشهور السنة\n✅ تقديرات حقيقية للميزانية (اقتصادي، متوسط، فاخر)\n✅ ساعة الضوء الذهبي للتصوير\n\nابدأ التخطيط مجاناً ← roamd.web.app\n#رومد #roamd #سفر_في_موسمه',
      fbEn: 'Why guess when to travel?\n\nroamd plans Egypt, Morocco, Greece & Turkey around each destination’s golden weather window—matching your budget, family, and remote-work Wi-Fi needs.\n\nStart planning free right in your browser:\n👉 https://roamd.web.app',
      fbAr: 'ليه تخمّن وقت السفر؟\n\nمنصة رومـد بتخططلك مصر والمغرب واليونان وتركيا في أجمل مواسمها حسب الجو والميزانية والعيلة والعمل عن بُعد.\n\nابدأ التخطيط مجاناً من متصفحك فوراً:\n👉 https://roamd.web.app',
      liEn: 'Most travel sites show you where to go. Almost none tell you WHEN to go.\n\nWe built roamd to solve seasonal timing across Egypt, Morocco, Greece & Turkey—pairing real climate windows with family-age logistics, remote-work Wi-Fi scores, and instant travel storytelling.\n\nExplore the web app: https://roamd.web.app',
      liAr: 'معظم مواقع السفر بتقولك تروح فين، لكن قليل جداً اللي يقولك تروح إمتى.\n\nبنينا منصة رومـد عشان نحل مشكلة التوقيت الموسمي في مصر والمغرب واليونان وتركيا مع تفاصيل العيلة والعمل عن بُعد والسرد القصصي.\n\nجرّب المنصة مجاناً: https://roamd.web.app',
      ttEn: '🎬 15s PLATFORM HOOK (Seasonal Timing)\n\n[0–3s]: "90% of travelers book the right city in the wrong month…"\n[3–8s]: Scroll the 35mm cinema filmstrip on roamd across Egypt, Morocco, Greece & Turkey.\n[8–15s]: Show weather + budget drop → CTA: "Start planning free at roamd.web.app"',
      ttAr: '🎬 سكربت ١٥ ثانية (السفر في موسمه)\n\n[٠–٣ ثواني]: "٩٠٪ من الناس بتختار المدينة الصح في الشهر الغلط…"\n[٣–٨ ثواني]: استعرض شريط الفيلم ٣٥مم في رومـد على مصر والمغرب واليونان وتركيا.\n[٨–١٥ ثانية]: اعرض فرق الجو والسعر ← "ابدأ التخطيط مجاناً على roamd.web.app"',
    },
    {
      id: 'platform-cinema',
      labelEn: '🎬 Platform · Memories & MP4 Movie',
      labelAr: '🎬 المنصة · الذكريات وفيلم الرحلة',
      photo: '/images/ep02-siwa.jpg',
      kickerEn: 'MEMORIES · VOICE JOURNAL · MP4 MOVIE',
      kickerAr: 'ذكرياتي · مذكرات صوتية · فيلم MP4',
      headlineEn: 'Turn your trips into cinema.',
      headlineAr: 'حوّل رحلاتك لفيلم وحكاية.',
      subEn: 'Director’s Cues, voice-to-text notes & 1-tap MP4 travel reels.',
      subAr: 'نصائح المخرج للتصوير، مذكرات صوتية، وتصدير فيديو MP4 فوري.',
      waEn: '🎬 *roamd — Turn your trips into cinema.*\n\nGet Movie Director’s Cues at every temple, café & workshop, speak your travel journal with Voice-to-Text, and export a free MP4 reel in 9:16, 1:1, or 16:9.\n\n👉 Start planning free: https://roamd.web.app',
      waAr: '🎬 *رومـد — حوّل رحلاتك لفيلم وحكاية.*\n\nخد نصائح المخرج للتصوير في كل معبد ومطعم، سجّل مذكراتك بالصوت، وصدّر فيلم MP4 لرحلتك مجاناً بأي مقاس.\n\n👉 ابدأ التخطيط مجاناً: https://roamd.web.app',
      igEn: 'Your travel photos shouldn’t die in your camera roll. 🎞️✨\n\nroamd gives you Director’s Cues on location, voice-to-text journaling in English & Arabic, and a 1-tap MP4 travel movie exporter—100% free.\n\nStart planning at roamd.web.app\n#roamd #TravelMovie #VisualStorytelling',
      igAr: 'صور سفرك تستاهل تعيش مش تتركن في الموبايل. 🎞️✨\n\nرومـد بيديك نصائح المخرج للتصوير في كل مكان، تسجيل مذكرات بالصوت، وتصدير فيلم MP4 فوري لرحلتك مجاناً.\n\nابدأ التخطيط على roamd.web.app\n#رومد #roamd #فيلم_السفر',
      fbEn: 'More than a travel planner—roamd is your personal movie director on the road.\n\nCapture authentic scenes with location-aware Director’s Cues, dictate memories by voice, and export a ready-to-share MP4 travel movie in seconds.\n\nTry it free at https://roamd.web.app',
      fbAr: 'أكتر من مجرد مخطط رحلات — رومـد هو مخرج رحلتك الشخصي.\n\nصوّر لحظات حقيقية بنصائح المخرج في كل موقع، سجّل ذكرياتك بالصوت، وصدّر فيلم MP4 جاهز للمشاركة في ثواني.\n\nجرّبه مجاناً على https://roamd.web.app',
      liEn: 'Travel apps usually end when the flight lands. With roamd, that’s where storytelling begins.\n\nWe built location-aware Director’s Cues, bilingual voice-to-text journaling, and an in-browser MP4 story engine so travelers keep real memories—not just receipts.\n\nSee it live: https://roamd.web.app',
      liAr: 'معظم تطبيقات السفر بتنتهي عند حجز التذكرة، لكن في رومـد هنا بتبدأ الحكاية.\n\nبنينا نصائح المخرج للتصوير، المذكرات الصوتية، ومحرك تصدير فيديوهات MP4 مباشر من المتصفح.\n\nشوفه لايف: https://roamd.web.app',
      ttEn: '🎬 15s PLATFORM HOOK (Cinema Engine)\n\n[0–3s]: "Stop leaving 800 travel photos rotting in your camera roll…"\n[3–8s]: Show Director’s Cue + Voice Journal + Auto-Draft Story in roamd.\n[8–15s]: Play the exported 9:16 MP4 reel → "Free at roamd.web.app"',
      ttAr: '🎬 سكربت ١٥ ثانية (فيلم الرحلة)\n\n[٠–٣ ثواني]: "بطّل تسيب ٨٠٠ صورة سفر مركونين في الموبايل…"\n[٣–٨ ثواني]: اعرض نصيحة المخرج + المذكرات الصوتية + مسودة القصة.\n[٨–١٥ ثانية]: اعرض فيلم 9:16 النهائي ← "مجاناً على roamd.web.app"',
    },
    {
      id: 'platform-family',
      labelEn: '👨‍👩‍👧‍👦 Platform · Family, Kids, Pets & Wi-Fi',
      labelAr: '👨‍👩‍👧‍👦 المنصة · العيلة والأطفال والعمل',
      photo: '/images/ep06-red-sea.jpg',
      kickerEn: 'REAL-LIFE TRAVEL FILTERS',
      kickerAr: 'فلاتر مصممة لحياتك الحقيقية',
      headlineEn: 'Built for how you actually travel.',
      headlineAr: 'مصمم لطريقة سفرك الحقيقية.',
      subEn: 'Kids’ ages, elderly comfort, pet-friendly stays & remote-work Wi-Fi.',
      subAr: 'أعمار الأطفال، راحة كبار السن، اصطحاب الحيوانات، وسرعة الواي فاي.',
      waEn: '👨‍👩‍👧‍👦 *roamd — Built for how you actually travel.*\n\nFilter trips by kids’ ages (toddlers, kids, teens), elderly comfort, pet-friendly stays, remote-work Wi-Fi, and smart packing checklists.\n\n👉 Start planning free: https://roamd.web.app',
      waAr: '👨‍👩‍👧‍👦 *رومـد — مصمم لطريقة سفرك الحقيقية.*\n\nفلتر رحلتك حسب أعمار الأطفال، راحة كبار السن، الحيوانات الأليفة، سرعة الواي فاي للعمل، وقائمة تجهيز الشنطة الذكية.\n\n👉 ابدأ التخطيط مجاناً: https://roamd.web.app',
      igEn: 'Traveling with toddlers, parents, pets, or a laptop? 🧳💻\n\nroamd adapts every destination, packing checklist, and hotel search to your exact crew—not a generic tourist template.\n\nStart planning free → roamd.web.app\n#roamd #FamilyTravel #RemoteWorkTravel',
      igAr: 'مسافر مع أطفال، أهلك، حيوانك الأليف، أو بتشتغل أونلاين؟ 🧳💻\n\nرومـد بيظبطلك كل وجهة وقائمة تجهيز الشنطة والفنادق على مقاس عيلتك بالظبط.\n\nابدأ التخطيط مجاناً ← roamd.web.app\n#رومد #سفر_عائلي #العمل_عن_بعد',
      fbEn: 'Planning a family trip shouldn’t take 14 spreadsheets.\n\nSet your exact travel crew—kids’ ages, elderly parents, pets, or remote-work Wi-Fi—and roamd builds your tailored seasonal plan, packing list, and group expense split automatically.\n\nStart planning free: https://roamd.web.app',
      fbAr: 'تخطيط رحلة العيلة مش محتاج ١٤ ملف إكسل.\n\nاختار أفراد رحلتك — أعمار الأطفال، كبار السن، الحيوانات الأليفة، أو العمل عن بُعد — ورومـد بيجهزلك الخطة وقائمة الشنطة وتقسيم المصاريف أوتوماتيك.\n\nابدأ التخطيط مجاناً: https://roamd.web.app',
      liEn: 'Real travelers aren’t one-size-fits-all.\n\nThat’s why roamd tailors seasonal plans, packing lists, and hotel comparisons around kids’ ages, multi-generational comfort, pet travel, and verified Wi-Fi scores.\n\nExplore free at https://roamd.web.app',
      liAr: 'المسافرين مش قالب واحد.\n\nعشان كده رومـد بيخصص الخطط الموسمية وقوائم الشنطة والفنادق حسب أعمار الأطفال وراحة كبار السن والعمل عن بُعد.\n\nجرّبه مجاناً: https://roamd.web.app',
      ttEn: '🎬 15s PLATFORM HOOK (Real-Life Crew)\n\n[0–3s]: "Traveling with kids, parents, AND a laptop?"\n[3–9s]: Tap Companions filter + Smart Packing Checklist + Group Expense Splitter.\n[9–15s]: "One free web app handles it all → roamd.web.app"',
      ttAr: '🎬 سكربت ١٥ ثانية (رحلة العيلة)\n\n[٠–٣ ثواني]: "مسافر مع أطفال وأهلك واللابتوب؟"\n[٣–٩ ثواني]: اضغط فلتر المرافقين + قائمة الشنطة الذكية + تقسيم المصاريف.\n[٩–١٥ ثانية]: "منصة واحدة مجانية بترتبلك كل حاجة ← roamd.web.app"',
    },
    {
      id: 'platform-vault',
      labelEn: '🛂 Platform · Travel Wallet, Visas & Embassies',
      labelAr: '🛂 المنصة · محفظة الوثائق والتأشيرات',
      photo: '/images/ep03-cairo.jpg',
      kickerEn: 'TRAVEL WALLET · VISAS · EMBASSIES',
      kickerAr: 'محفظة الوثائق · التأشيرات · السفارات',
      headlineEn: 'Every document & rule, one pocket.',
      headlineAr: 'وثائقك وتأشيراتك في مكان واحد.',
      subEn: 'Private on-device passport vault, customs rules & embassy routing.',
      subAr: 'حفظ آمن للجواز والتأشيرة والرخصة على جهازك مع قواعد الدخول والسفارات.',
      waEn: '🛂 *roamd — Every travel document & rule in one place.*\n\nKeep private on-device copies of your passport, visas, and international driving license—plus instant visa rules, customs dos/don’ts, and your nationality’s embassy.\n\n👉 Start planning free: https://roamd.web.app',
      waAr: '🛂 *رومـد — كل وثائق سفرك وقواعد الدخول في مكان واحد.*\n\nاحفظ نسخ الجواز والتأشيرات ورخصة القيادة الدولية بأمان على جهازك، مع قواعد التأشيرة والجمارك وأرقام سفارتك.\n\n👉 ابدأ التخطيط مجاناً: https://roamd.web.app',
      igEn: 'Never scramble for your passport copy or embassy number at the airport. 🛂✨\n\nroamd includes a private on-device Travel Documents Wallet (with 6-month expiry alerts), customs & medical checklists, and nationality-based embassy routing.\n\nStart planning free → roamd.web.app\n#roamd #TravelSmart #TravelWallet',
      igAr: 'ما تدورش على صورة الجواز أو رقم السفارة في المطار تاني. 🛂✨\n\nرومـد فيه محفظة وثائق سفر خاصة على جهازك (مع تنبيه قبل انتهاء الصلاحية بـ ٦ شهور)، وقواعد الجمارك وأرقام سفارتك حسب جنسيتك.\n\nابدأ التخطيط مجاناً ← roamd.web.app\n#رومد #roamd #سفر_آمن',
      fbEn: 'Peace of mind before you board.\n\nroamd combines your private on-device Travel Documents Wallet (passports, visas, international driving licenses) with country entry rules, customs guidance, and emergency embassy contacts.\n\nTry it free at https://roamd.web.app',
      fbAr: 'راحة بال قبل ما تركب الطيارة.\n\nرومـد بيجمعلك محفظة وثائق السفر الآمنة على جهازك (الجواز، التأشيرات، الرخصة الدولية) مع قواعد الدخول والجمارك وأرقام السفارات والطوارئ.\n\nجرّبه مجاناً على https://roamd.web.app',
      liEn: 'Travel confidence comes from preparation—not last-minute searches.\n\nroamd pairs a private on-device Travel Documents Wallet (zero cloud upload of sensitive IDs) with localized entry, medical, customs, and embassy guidance.\n\nTry it free: https://roamd.web.app',
      liAr: 'راحة البال في السفر بتبدأ من التجهيز الصح.\n\nرومـد بيوفر محفظة وثائق سفر خاصة على جهازك بدون رفع بيانات حساسة مع دليل التأشيرات والجمارك والسفارات.\n\nجرّبه مجاناً: https://roamd.web.app',
      ttEn: '🎬 15s PLATFORM HOOK (Travel Wallet)\n\n[0–3s]: "The travel safety trick I wish I had before my last flight…"\n[3–9s]: Open roamd Travel Documents Wallet + Visa & Embassy routing.\n[9–15s]: "Private on your phone & 100% free → roamd.web.app"',
      ttAr: '🎬 سكربت ١٥ ثانية (محفظة السفر)\n\n[٠–٣ ثواني]: "ميزة أمان في السفر كان نفسي أعرفها قبل آخر رحلة…"\n[٣–٩ ثواني]: افتح محفظة وثائق السفر + دليل التأشيرات والسفارات في رومـد.\n[٩–١٥ ثانية]: "خاصة على موبايلك ومجانية ١٠٠٪ ← roamd.web.app"',
    },
    {
      id: 'platform-founding',
      labelEn: '🎁 Platform · Founding Member Offer (Jan 2027)',
      labelAr: '🎁 المنصة · عرض الأعضاء المؤسسين (يناير ٢٠٢٧)',
      photo: '/images/ep12-nubia.jpg',
      kickerEn: 'FOUNDING MEMBER OFFER · JAN 2027',
      kickerAr: 'عرض الأعضاء المؤسسين · يناير ٢٠٢٧',
      headlineEn: '1 Year of roamd Pro, Free.',
      headlineAr: 'سنة كاملة من رومـد Pro مجاناً.',
      subEn: 'Register in January 2027 & unlock all seasonal planners + Studio.',
      subAr: 'سجّل في يناير ٢٠٢٧ واحصل على كل خطط المواسم والستوديو مجاناً.',
      waEn: '🎁 *Founding Member Offer — 1 Year of roamd Pro FREE!*\n\nRegister in January 2027 and unlock full seasonal travel planning for Egypt, Morocco, Greece & Turkey, Travel Documents Wallet, and instant MP4 travel movies.\n\n👉 Claim your spot now: https://roamd.web.app',
      waAr: '🎁 *عرض الأعضاء المؤسسين — سنة كاملة من رومـد Pro مجاناً!*\n\nسجّل في يناير ٢٠٢٧ واستمتع بخطط المواسم لمصر والمغرب واليونان وتركيا، ومحفظة الوثائق، وتصدير أفلام الرحلات مجاناً.\n\n👉 احجز مكانك دلوقتي: https://roamd.web.app',
      igEn: '🎁 FOUNDING MEMBER OFFER — 1 YEAR PRO FREE\n\nRegister on roamd in January 2027 and get 1 full year of Pro access at $0:\n• 4 Countries · 48 Seasonal Chapters\n• Private Travel Documents Wallet\n• Local Artisans & Director’s Cues\n• Instant MP4 Travel Movie Exporter\n\nClaim free access → roamd.web.app\n#roamd #FoundingMember #TravelPlanner',
      igAr: '🎁 عرض الأعضاء المؤسسين — سنة Pro مجاناً\n\nسجّل في رومـد خلال يناير ٢٠٢٧ واحصل على سنة كاملة مجاناً:\n• ٤ دول · ٤٨ فصل موسمي\n• محفظة وثائق السفر الخاصة\n• الحرفيون المحليون ونصائح المخرج\n• تصدير أفلام MP4 فورية لرحلاتك\n\nسجّل مجاناً ← roamd.web.app\n#رومد #roamd #عرض_المؤسسين',
      fbEn: 'We’re celebrating our launch with a Founding Member Offer: register in January 2027 and enjoy 1 full year of roamd Pro completely free.\n\nPlan your year in season across Egypt, Morocco, Greece & Turkey, and turn every journey into a movie.\n\nStart planning now: https://roamd.web.app',
      fbAr: 'بنحتفل بإطلاق رومـد بعرض الأعضاء المؤسسين: سجّل في يناير ٢٠٢٧ واحصل على سنة كاملة من رومـد Pro مجاناً.\n\nخطط لسنتك في أجمل مواسم مصر والمغرب واليونان وتركيا وحوّل كل رحلة لفيلم.\n\nابدأ التخطيط دلوقتي: https://roamd.web.app',
      liEn: 'Launching roamd’s Founding Member Offer for January 2027: everyone who registers this month receives 1 full year of Pro access free.\n\nNo credit card, no app-store friction—just open the web app and start planning your year in season.\n\nJoin here: https://roamd.web.app',
      liAr: 'أطلقنا عرض الأعضاء المؤسسين لمنصة رومـد في يناير ٢٠٢٧: أي مسافر يسجل الشهر ده بيحصل على سنة كاملة Pro مجاناً بدون بطاقة ائتمان.\n\nابدأ التخطيط دلوقتي: https://roamd.web.app',
      ttEn: '🎬 15s LAUNCH HOOK (Founding Offer)\n\n[0–3s]: "Free 1-year Pro travel planner if you register this January…"\n[3–10s]: Quick montage of 35mm filmstrip, Travel Wallet, Director’s Cues & MP4 export.\n[10–15s]: "Claim your Founding Member spot at roamd.web.app"',
      ttAr: '🎬 سكربت ١٥ ثانية (عرض المؤسسين)\n\n[٠–٣ ثواني]: "سنة كاملة Pro مجاناً لو سجلت في يناير ٢٠٢٧…"\n[٣–١٠ ثواني]: لقطات سريعة لشريط الفيلم ومحفظة الوثائق وتصدير الفيديو.\n[١٠–١٥ ثانية]: "احجز مكانك كعضو مؤسس على roamd.web.app"',
    },
  ];

  function getStudioPostData() {
    const isFounder = (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL;
    const isAr = state.lang === 'ar';
    const mode = isFounder && state.studioMode === 'founder' ? 'founder' : 'traveler';
    const ep = getEpisode(state.selectedEpisodeId);
    const lbl = epLabel(ep);
    const campaignId = mode === 'founder' ? (state.studioCampaign || 'destination') : 'destination';
    const cal = window.ROAMD_MARKETING_2027;
    const calPost = mode === 'founder' && cal && state.studioCalendarPostId
      ? cal.ALL_POSTS.find((p) => p.id === state.studioCalendarPostId)
      : null;
    if (calPost) {
      return {
        mode, isFounder, isAr, ep, lbl, campaignId: calPost.id,
        photo: calPost.photo,
        kicker: isAr ? calPost.kickerAr : calPost.kickerEn,
        headline: isAr ? calPost.headlineAr : calPost.headlineEn,
        subline: isAr ? calPost.subAr : calPost.subEn,
        slogan, ctaBadge,
        waMsg: isAr ? calPost.waAr : calPost.waEn,
        igPost: isAr ? calPost.igAr : calPost.igEn,
        fbPost: isAr ? calPost.fbAr : calPost.fbEn,
        liPost: isAr ? calPost.liAr : calPost.liEn,
        ttScript: isAr ? calPost.ttAr : calPost.ttEn,
        fileSlug: calPost.id,
        dateLabel: calPost.dateLabel,
      };
    }
    const plat = STUDIO_PLATFORM_TEMPLATES.find((p) => p.id === campaignId);
    const slogan = isAr ? 'لف العالم في أجمل مواسمه.' : 'Roam the world, in season.';
    const ctaBadge = isAr ? 'ابدأ التخطيط · roamd.web.app' : 'Start planning · roamd.web.app';
    if (plat) {
      return {
        mode, isFounder, isAr, ep, lbl, campaignId,
        photo: plat.photo,
        kicker: isAr ? plat.kickerAr : plat.kickerEn,
        headline: isAr ? plat.headlineAr : plat.headlineEn,
        subline: isAr ? plat.subAr : plat.subEn,
        slogan, ctaBadge,
        waMsg: isAr ? plat.waAr : plat.waEn,
        igPost: isAr ? plat.igAr : plat.igEn,
        fbPost: isAr ? plat.fbAr : plat.fbEn,
        liPost: isAr ? plat.liAr : plat.liEn,
        ttScript: isAr ? plat.ttAr : plat.ttEn,
        fileSlug: plat.id,
      };
    }
    const dom = calcDomesticForTier(ep, activeTierKey());
    const userNote = (state.episodeNotes[ep.id] || '').trim();
    const topPlace = ep.attractions[0] ? locPlace(ep.id, ep.attractions[0]).name : '';
    const topFood = ep.food[0] ? locFood(ep.id, ep.food[0]) : null;
    const shortGov = (isAr ? lbl.gov : ep.governorate).replace(/\s*\([^)]*\)\s*/g, '').replace(/\s*&\s*Ras El Hekma/i, '').trim();
    return {
      mode, isFounder, isAr, ep, lbl, campaignId: 'destination',
      photo: getEpisodePhoto(ep),
      kicker: isAr ? `${lbl.month} · ${num(ep.climate.avgC)} · في أجمل مواسمها` : `${ep.month.toUpperCase()} · ${ep.climate.avgC} · IN SEASON`,
      headline: shortGov,
      subline: isAr ? (userNote || lbl.title) : (userNote || ep.title),
      slogan, ctaBadge,
      waMsg: isAr
        ? (mode === 'founder'
            ? `🌍 *رومـد — ${lbl.month}: ${lbl.gov}*\n_${lbl.title}_\n\n☀️ ${num(ep.climate.avgC)} · أجمل موسم للسفر\n✨ لا تفوّت: ${topPlace}\n🍽️ أكلة مميزة: ${topFood?.dish || ''} في ${topFood?.name || ''}\n💰 التكلفة التقديرية (${num(state.nightsPerTrip)} ليالي): ${fmtMoney(dom)}\n\nابدأ التخطيط لسنتك مجاناً:\n👉 https://roamd.web.app`
            : `🌍 *${lbl.month}: ${lbl.gov}*\n${userNote || lbl.sub}\n\n✨ ${topPlace}\n🍽️ ${topFood?.dish || ''} — ${topFood?.name || ''}\n\nمخطط ومشارك عبر رومـد ← https://roamd.web.app/?trip=${ep.id}`)
        : (mode === 'founder'
            ? `🌍 *roamd — ${ep.month}: ${ep.governorate}*\n_${ep.title}_\n\n☀️ ${ep.climate.avgC} · Best in season\n✨ Must-see: ${ep.attractions[0]?.name}\n🍽️ Must-try: ${ep.food[0]?.dish} at ${ep.food[0]?.name}\n💰 Est. (${state.nightsPerTrip} nights): ${fmtMoney(dom)}\n\nStart planning your year in season free:\n👉 https://roamd.web.app`
            : `🌍 *${lbl.month}: ${lbl.gov}*\n${userNote || lbl.sub}\n\n✨ ${ep.attractions[0]?.name}\n🍽️ ${ep.food[0]?.dish} — ${ep.food[0]?.name}\n\nPlanned & shared on roamd → https://roamd.web.app/?trip=${ep.id}`),
      igPost: isAr
        ? (mode === 'founder'
            ? `بطّل تسافر في التوقيت الغلط! ✈️✨\n\nالفصل ${num(String(ep.episode).padStart(2, '0'))} · ${lbl.gov} (${lbl.month})\n• جو مثالي ${num(ep.climate.avgC)}\n• واي فاي للعمل عن بُعد ${num(ep.remoteWork.score)}/${num(10)}\n• حرفيون محليون، أكلات أصيلة وساعة الضوء الذهبي للتصوير\n\n🎁 عرض الأعضاء المؤسسين: سجّل في يناير ٢٠٢٧ واحصل على سنة Pro مجاناً\nابدأ التخطيط ← roamd.web.app\n#رومد #roamd #سفر_في_موسمه`
            : `${lbl.gov} · ${lbl.month} ✨\n\n${userNote || `استكشاف ${lbl.gov} في أجمل مواسمها (${num(ep.climate.avgC)}).`}\n\nأجمل المعالم: ${topPlace}\nأطيب أكلة: ${topFood?.dish || ''} في ${topFood?.name || ''}\n\n#رومد #roamd`)
        : (mode === 'founder'
            ? `Stop traveling off-season. ✈️✨\n\nChapter ${String(ep.episode).padStart(2, '0')} · ${ep.governorate} (${ep.month})\n• ${ep.climate.avgC} peak weather\n• ${ep.remoteWork.score}/10 remote-work Wi-Fi\n• Real Egyptian artisans, local dishes & Golden Hour clock\n\n🎁 Founding Member Offer: Register in Jan 2027 for 1 Year Pro Free\nStart planning → roamd.web.app\n#roamd #RoamInSeason #TravelStorytelling`
            : `${lbl.gov} · ${lbl.month} ✨\n\n${userNote || `Exploring ${lbl.gov} in its finest season (${ep.climate.avgC}).`}\n\nHighlights: ${ep.attractions.slice(0, 2).map((a) => a.name).join(' · ')}\nFavorite bite: ${ep.food[0]?.dish} at ${ep.food[0]?.name}\n\n#roamd #RoamInSeason`),
      fbPost: isAr
        ? (mode === 'founder'
            ? `ليه تخمّن وقت السفر لـ ${lbl.gov}؟\n\n${lbl.month} هو أجمل وقت لزيارة ${lbl.gov} (${num(ep.climate.avgC)}). على منصة رومـد تخطط رحلتك حسب الجو وراحة العيلة والأطفال والأسعار الحقيقية، وتحوّل صورك ومذكراتك الصوتية لفيلم سفر فوري.\n\nابدأ التخطيط مجاناً:\n👉 https://roamd.web.app`
            : `رحلتنا في ${lbl.month} إلى ${lbl.gov} — ${userNote || lbl.sub}\n\nشوف خطة رحلتنا الكاملة: https://roamd.web.app/?trip=${ep.id}`)
        : (mode === 'founder'
            ? `Why guess when to visit ${ep.governorate}?\n\n${ep.month} is ${ep.governorate}'s golden window (${ep.climate.avgC}). On roamd, you plan every trip around peak weather, family & pet comfort, real ticket rates, and local makers — then turn your photos & voice notes into a cinematic travel movie.\n\nStart planning free:\n👉 https://roamd.web.app`
            : `Our ${lbl.month} trip to ${lbl.gov} — ${userNote || lbl.sub}\n\nSee our full seasonal route & highlights: https://roamd.web.app/?trip=${ep.id}`),
      liPost: isAr
        ? `نطوّر منصة رومـد (roamd) — لف العالم في أجمل مواسمه.\n\nمعظم منصات السفر تكتفي بقوائم عامة، لكننا بنينا رومـد على ٣ ركائز:\n١. التوقيت الموسمي الذكي (مصر، المغرب، اليونان، وتركيا شهراً بشهر)\n٢. تفاصيل الحياة الحقيقية (أعمار الأطفال، كبار السن، الحيوانات الأليفة، العمل عن بُعد، التأشيرات والسفارات)\n٣. السرد القصصي البصري (مذكرات صوتية وتحويل الرحلة لفيلم MP4 فوري).\n\nابدأ التخطيط مجاناً: https://roamd.web.app`
        : `Building roamd — Roam the world, in season.\n\nMost travel platforms stop at generic checklists. We built roamd around three pillars:\n1. Seasonal Intelligence (Egypt, Morocco, Greece & Turkey timed month-by-month)\n2. Real-Life Context (children's ages, elderly parents, pets, remote-work Wi-Fi, visa & embassy routing)\n3. Visual Storytelling (voice-to-text journaling + instant in-browser MP4 travel movies).\n\nStart planning at https://roamd.web.app`,
      ttScript: isAr
        ? (mode === 'founder'
            ? `🎬 سكربت تيك توك / ريلز ١٥ ثانية (${lbl.gov})\n\n[٠–٣ ثواني · النص على الشاشة]: "الناس كلها بتسافر ${lbl.gov} في الشهر الغلط…"\n[٣–٧ ثواني]: اعرض شريط الفيلم السينمائي ٣٥مم في رومـد على شهر ${lbl.month} (${num(ep.climate.avgC)}) وساعة الضوء الذهبي.\n[٧–١١ ثانية]: اضغط ذكرياتي ← احكِ بصوتك + مسودة القصة.\n[١١–١٥ ثانية]: اعرض فيلم الـ MP4 النهائي ← "ابدأ التخطيط مجاناً على roamd.web.app"`
            : `🎬 فكرة ريلز ١٥ ثانية لرحلتك (${lbl.gov})\n\n[٠–٣ ثواني]: لقطة شروق أو غروب في ${lbl.gov}\n[٣–٨ ثواني]: لقطات سريعة من ${topPlace} وأكلة ${topFood?.dish || ''}\n[٨–١٥ ثانية]: صدّر فيديو 9:16 جاهز مباشرة من ستوديو رومـد!`)
        : (mode === 'founder'
            ? `🎬 15-SEC TIKTOK / REELS HOOK SCRIPT (${ep.governorate})\n\n[0–3s HOOK · On-screen text]: "Everyone visits ${ep.governorate} in the wrong month…"\n[3–7s CLIP]: Show roamd 35mm cinema filmstrip scrolling to ${ep.month} (${ep.climate.avgC}) + Golden Hour clock.\n[7–11s CLIP]: Tap Memories → Voice Journal + Auto-Draft Story.\n[11–15s PAYOFF]: Play exported 9:16 roamd travel movie → Text: "Start planning free at roamd.web.app"`
            : `🎬 15-SEC TRIP REEL IDEA (${lbl.gov})\n\n[0–3s]: Sunrise / Golden Hour clip from ${lbl.gov}\n[3–8s]: Quick cuts of ${ep.attractions[0]?.name} & ${ep.food[0]?.dish}\n[8–15s]: Export your 9:16 MP4 reel right here in Studio!`),
      fileSlug: ep.id,
    };
  }

  function renderStudioPreviewCard(d, ratioClass, sizeLabel) {
    const style = state.studioLayout || 'editorial';
    const isVert = ratioClass.includes('9/16');
    const isLand = ratioClass.includes('191/100');
    const longHead = (d.headline || '').length > 20;
    const headSize = isLand
      ? (longHead ? 'text-sm sm:text-base' : 'text-lg')
      : isVert
        ? (longHead ? 'text-lg' : 'text-2xl')
        : (longHead ? 'text-lg sm:text-xl' : 'text-2xl');

    if (style === 'cinema') {
      return `
        <div class="relative w-full ${ratioClass} rounded-2xl overflow-hidden bg-[#0E0D0C] shadow-md border border-stone-800 select-none flex flex-col">
          <div class="h-4 bg-[#141210] border-b border-stone-800 flex items-center justify-between px-2.5 text-[8px] font-mono text-amber-400/90">
            <span>ROAMD 35MM · ${d.ep ? String(d.ep.episode).padStart(2, '0') + 'A' : 'PRO'}</span>
            <span>${sizeLabel}</span>
          </div>
          <div class="relative flex-1 overflow-hidden">
            <img src="${esc(d.photo)}" alt="${esc(d.headline)}" class="absolute inset-0 w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/45"></div>
            <div class="relative z-10 h-full flex flex-col justify-between p-3.5 text-white">
              <div class="flex items-start justify-between">
                <div>
                  <div class="font-bold tracking-tight text-base leading-none text-[#FAF7F2]">${d.isAr ? 'رومـد' : 'roamd'}</div>
                  <svg class="mt-0.5 w-11 h-1.5" viewBox="0 0 80 12" fill="none"><path d="M2 10 Q40 1 78 10" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/></svg>
                </div>
                <span class="px-2 py-0.5 rounded-sm bg-amber-400/95 text-stone-950 text-[9px] font-bold tracking-wider uppercase">${esc(d.kicker.split('·')[0].trim())}</span>
              </div>
              <div class="space-y-1">
                <div class="font-editorial font-semibold leading-[1.08] text-white break-words ${headSize}">${esc(d.headline)}</div>
                ${!isLand ? `<div class="text-[10.5px] text-stone-200/90 line-clamp-2">${esc(d.subline)}</div>` : ''}
              </div>
            </div>
          </div>
          <div class="px-3 py-2 bg-[#141210] border-t border-stone-800 flex items-center justify-between gap-2 text-white">
            <span class="text-[9.5px] text-stone-300 truncate">${esc(d.slogan)}</span>
            <span class="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[9px] font-bold whitespace-nowrap">${esc(d.ctaBadge)}</span>
          </div>
        </div>
      `;
    }

    if (style === 'glass') {
      return `
        <div class="relative w-full ${ratioClass} rounded-2xl overflow-hidden bg-stone-950 shadow-md border border-stone-200/80 select-none">
          <img src="${esc(d.photo)}" alt="${esc(d.headline)}" class="absolute inset-0 w-full h-full object-cover" />
          <div class="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75"></div>
          <div class="relative z-10 h-full flex flex-col justify-between ${isLand ? 'p-3' : 'p-3.5'} text-white">
            <div class="flex items-center justify-between gap-2">
              <div class="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/20 flex items-center gap-1.5">
                <span class="font-bold text-xs text-[#FAF7F2]">${d.isAr ? 'رومـد' : 'roamd'}</span>
                <span class="w-1.5 h-1.5 rounded-full bg-amber-400"></span>
              </div>
              <span class="px-2 py-0.5 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[9.5px] font-semibold text-stone-200">${sizeLabel}</span>
            </div>
            <div class="rounded-2xl bg-black/50 backdrop-blur-md border border-white/20 ${isLand ? 'p-2.5' : 'p-3.5'} space-y-1.5">
              <div class="text-[9.5px] font-bold uppercase tracking-[0.14em] text-amber-300">${esc(d.kicker)}</div>
              <div class="font-editorial font-semibold leading-[1.1] text-white break-words ${headSize}">${esc(d.headline)}</div>
              ${!isLand ? `<div class="text-[10.5px] text-stone-200/90 line-clamp-2">${esc(d.subline)}</div>` : ''}
              <div class="pt-1.5 border-t border-white/15 flex items-center justify-between gap-1.5 flex-wrap">
                <span class="text-[9.5px] text-stone-200/90">${esc(d.slogan)}</span>
                <span class="px-2 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[9px] font-bold whitespace-nowrap">${esc(d.ctaBadge)}</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    // Default: Magazine Editorial Cover (inset gold hairline frame + crisp hierarchy)
    return `
      <div class="relative w-full ${ratioClass} rounded-2xl overflow-hidden bg-stone-950 shadow-md border border-stone-200/80 select-none">
        <img src="${esc(d.photo)}" alt="${esc(d.headline)}" class="absolute inset-0 w-full h-full object-cover" />
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/92 via-stone-950/20 to-stone-950/55"></div>
        <div class="absolute inset-2.5 rounded-xl border border-amber-200/30 pointer-events-none"></div>
        <div class="relative z-10 h-full flex flex-col justify-between ${isLand ? 'p-4' : 'p-5'} text-white">
          <div class="flex items-start justify-between gap-2">
            <div>
              <div class="font-bold tracking-tight ${isLand ? 'text-base' : 'text-lg'} leading-none text-[#FAF7F2]">${d.isAr ? 'رومـد' : 'roamd'}</div>
              <svg class="mt-1 ${isLand ? 'w-11' : 'w-14'} h-2" viewBox="0 0 80 12" fill="none"><path d="M2 10 Q40 1 78 10" stroke="#F59E0B" stroke-width="3" stroke-linecap="round"/></svg>
            </div>
            <span class="px-2 py-0.5 rounded-full bg-black/55 backdrop-blur-xs border border-amber-300/30 text-[9.5px] font-semibold text-amber-200">${sizeLabel}</span>
          </div>
          <div class="space-y-1.5 min-w-0">
            <div class="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300 leading-snug">${esc(d.kicker)}</div>
            <div class="font-editorial font-semibold leading-[1.08] text-white break-words ${headSize}">${esc(d.headline)}</div>
            ${!isLand ? `<div class="text-[11px] text-stone-200/90 line-clamp-2 leading-snug">${esc(d.subline)}</div>` : ''}
            <div class="pt-2 mt-1.5 border-t border-white/20 flex items-center justify-between gap-1.5 flex-wrap">
              <span class="text-[10px] font-medium text-stone-200/90">${esc(d.slogan)}</span>
              <span class="px-2.5 py-0.5 rounded-full bg-amber-400 text-stone-950 text-[9.5px] font-bold whitespace-nowrap">${esc(d.ctaBadge)}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSocialStudio() {
    const d = getStudioPostData();
    const { isFounder, isAr, mode, ep, lbl } = d;

    return `
      <main class="max-w-6xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="text-xs font-semibold uppercase tracking-[0.2em] text-theme-accent">${mode === 'founder' ? (isAr ? 'وضع المؤسس للترويج · @roamd.app' : 'Founder Promo Mode · @roamd.app') : (isAr ? 'ستوديو البوستات والفيديوهات لرحلاتك' : 'Trip Post & Reel Studio')}</div>
            <h1 class="font-editorial text-4xl sm:text-5xl font-semibold text-stone-900">${isAr ? 'ستوديو السوشيال ميديا' : 'Studio'}</h1>
          </div>
          <div class="flex flex-wrap items-center gap-2.5">
            ${
              isFounder
                ? `<div class="inline-flex p-1 rounded-full bg-stone-100 border border-stone-200 text-xs font-semibold">
                    <button type="button" onclick="Roamd.setStudioMode('traveler')" class="px-3.5 py-1.5 rounded-full cursor-pointer ${mode === 'traveler' ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'}">${isAr ? 'وضع المسافر' : 'Traveler Mode'}</button>
                    <button type="button" onclick="Roamd.setStudioMode('founder')" class="px-3.5 py-1.5 rounded-full cursor-pointer ${mode === 'founder' ? 'bg-amber-500 text-white shadow-xs' : 'text-stone-500'}">${isAr ? 'ترويج المنصة (المؤسس)' : 'Founder Promo (Admin)'}</button>
                  </div>`
                : ''
            }
            ${
              mode === 'founder'
                ? `<select onchange="Roamd.selectStudioCampaign(this.value)" class="px-4 py-2.5 rounded-full border border-amber-300 bg-amber-50 text-stone-900 text-xs sm:text-sm font-semibold cursor-pointer">
                    <option value="destination" ${d.campaignId === 'destination' ? 'selected' : ''}>${isAr ? '📍 حملة وجهة موسمية' : '📍 Destination Spotlight'}</option>
                    ${STUDIO_PLATFORM_TEMPLATES.map((p) => `<option value="${p.id}" ${d.campaignId === p.id ? 'selected' : ''}>${esc(isAr ? p.labelAr : p.labelEn)}</option>`).join('')}
                  </select>`
                : ''
            }
            ${
              d.campaignId === 'destination'
                ? `<select onchange="Roamd.selectStudioEpisode(this.value)" class="px-4 py-2.5 rounded-full border border-stone-200 bg-white text-sm font-semibold cursor-pointer">
                    ${EPISODES.map((e) => `<option value="${e.id}" ${e.id === ep.id ? 'selected' : ''}>${esc(epLabel(e).monthShort)} · ${esc(epLabel(e).gov)}</option>`).join('')}
                  </select>`
                : ''
            }
          </div>
        </div>

        <!-- Ultra-Crisp 4K/Retina PNG & MP4 Export Bar -->
        <section class="bg-stone-900 text-white rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div class="text-xs font-bold uppercase tracking-[0.2em] text-amber-300">${isAr ? 'تصدير بجودة فائقة 4K / Retina' : 'Ultra-HD 4K / Retina Export'}</div>
            <h2 class="font-editorial text-2xl font-semibold mt-0.5">${esc(d.headline)}</h2>
            <p class="text-xs text-stone-300 mt-0.5">${isAr ? 'معاينة مباشرة لكل منصة بالأسفل — انسخ، انشر مباشرة، أو حمّل الصورة بدقة 2× فائقة.' : 'Live post previews for every platform below — copy, send/publish, or download ultra-crisp 2× PNGs.'}</p>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <div class="inline-flex p-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-semibold">
              ${[
                ['editorial', isAr ? 'غلاف مجلة' : 'Editorial Cover'],
                ['cinema', isAr ? 'إطار فيلم ٣٥مم' : '35mm Cinema'],
                ['glass', isAr ? 'بطاقة زجاجية' : 'Glass Card'],
              ]
                .map(([k, lblStyle]) => `<button type="button" onclick="Roamd.setStudioLayout('${k}')" class="px-3 py-1 rounded-full cursor-pointer ${(state.studioLayout || 'editorial') === k ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-200 hover:text-white'}">${lblStyle}</button>`)
                .join('')}
            </div>
            <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'square')" class="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer">IG 1:1 (2160px) ↓</button>
            <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'vertical')" class="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer">9:16 (4K) ↓</button>
            <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'landscape')" class="px-3.5 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer">FB 1.91:1 (2400px) ↓</button>
            <button type="button" onclick="Roamd.openExportModal('${ep.id}')" class="px-4 py-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer">🎬 ${isAr ? 'فيديو MP4' : 'Export MP4'}</button>
          </div>
        </section>

        <!-- Live Visual Post Previews + Direct Action Cards (WhatsApp, Instagram, Facebook) -->
        <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <!-- WhatsApp -->
          <div class="bg-white rounded-3xl border border-teal-200 p-5 flex flex-col gap-3.5 shadow-xs">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-stone-900">💬 ${isAr ? 'واتساب (حالة / رسالة)' : 'WhatsApp Status / Share'}</h3>
              <span class="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-0.5 rounded-full">9:16</span>
            </div>
            <div class="max-w-[230px] mx-auto w-full">${renderStudioPreviewCard(d, 'aspect-[9/16]', '2160×3840')}</div>
            <textarea id="studioWa" rows="5" class="w-full p-3 rounded-xl bg-teal-50/40 border border-teal-200/70 text-xs leading-relaxed text-stone-800 outline-none">${esc(d.waMsg)}</textarea>
            <div class="flex flex-wrap gap-1.5 mt-auto">
              <button type="button" onclick="Roamd.copyText('studioWa')" class="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
              <a href="https://wa.me/?text=${encodeURIComponent(d.waMsg)}" target="_blank" rel="noopener" class="px-3.5 py-1.5 rounded-full bg-theme-secondary text-white text-xs font-semibold">${isAr ? 'إرسال على واتساب ↗' : 'Send on WhatsApp ↗'}</a>
              <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'vertical')" class="px-3 py-1.5 rounded-full border border-stone-200 hover:border-stone-900 text-stone-700 text-xs font-semibold cursor-pointer">PNG ↓</button>
            </div>
          </div>

          <!-- Instagram -->
          <div class="bg-white rounded-3xl border border-stone-200 p-5 flex flex-col gap-3.5 shadow-xs">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-stone-900">📸 ${isAr ? 'إنستغرام (بوست مربع)' : 'Instagram Feed Post'}</h3>
              <span class="text-[11px] font-semibold text-pink-700 bg-pink-50 px-2.5 py-0.5 rounded-full">1:1</span>
            </div>
            ${renderStudioPreviewCard(d, 'aspect-square', '2160×2160')}
            <textarea id="studioIg" rows="5" class="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs leading-relaxed text-stone-700 outline-none">${esc(d.igPost)}</textarea>
            <div class="flex flex-wrap gap-1.5 mt-auto">
              <button type="button" onclick="Roamd.copyText('studioIg')" class="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
              <button type="button" onclick="Roamd.publishStudioPost('instagram', 'studioIg', 'square')" class="px-3.5 py-1.5 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 text-white text-xs font-semibold cursor-pointer">${isAr ? 'نشر / مشاركة ↗' : 'Publish / Share ↗'}</button>
              <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'square')" class="px-3 py-1.5 rounded-full border border-stone-200 hover:border-stone-900 text-stone-700 text-xs font-semibold cursor-pointer">PNG ↓</button>
            </div>
          </div>

          <!-- Facebook -->
          <div class="bg-white rounded-3xl border border-stone-200 p-5 flex flex-col gap-3.5 shadow-xs">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-stone-900">📘 ${isAr ? 'فيسبوك (بوست عريض)' : 'Facebook Post'}</h3>
              <span class="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full">1.91:1</span>
            </div>
            ${renderStudioPreviewCard(d, 'aspect-[191/100]', '2400×1260')}
            <textarea id="studioFb" rows="7" class="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs leading-relaxed text-stone-700 outline-none">${esc(d.fbPost)}</textarea>
            <div class="flex flex-wrap gap-1.5 mt-auto">
              <button type="button" onclick="Roamd.copyText('studioFb')" class="px-3 py-1.5 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
              <button type="button" onclick="Roamd.publishStudioPost('facebook', 'studioFb', 'landscape')" class="px-3.5 py-1.5 rounded-full bg-blue-600 hover:bg-blue-700 text-white text-xs font-semibold cursor-pointer">${isAr ? 'نشر على فيسبوك ↗' : 'Publish on Facebook ↗'}</button>
              <button type="button" onclick="Roamd.downloadPromoGraphic('${ep.id}', 'landscape')" class="px-3 py-1.5 rounded-full border border-stone-200 hover:border-stone-900 text-stone-700 text-xs font-semibold cursor-pointer">PNG ↓</button>
            </div>
          </div>
        </div>

        <!-- LinkedIn & TikTok Cards -->
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
          ${
            mode === 'founder'
              ? `<div class="bg-white rounded-3xl border border-stone-200 p-5 space-y-3">
                  <div class="flex items-center justify-between gap-2">
                    <h3 class="text-sm font-bold text-stone-900">💼 ${isAr ? 'قصة المؤسس (لينكدإن)' : 'LinkedIn Founder Story'}</h3>
                    <div class="flex gap-1.5">
                      <button type="button" onclick="Roamd.copyText('studioLi')" class="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
                      <button type="button" onclick="Roamd.publishStudioPost('linkedin', 'studioLi', 'landscape')" class="px-3 py-1 rounded-full bg-sky-700 text-white text-xs font-semibold cursor-pointer">${isAr ? 'نشر ↗' : 'Publish ↗'}</button>
                    </div>
                  </div>
                  <textarea id="studioLi" rows="7" class="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs leading-relaxed text-stone-700 outline-none">${esc(d.liPost)}</textarea>
                </div>`
              : ''
          }
          <div class="bg-white rounded-3xl border border-stone-200 p-5 space-y-3">
            <div class="flex items-center justify-between gap-2">
              <h3 class="text-sm font-bold text-stone-900">🎵 ${isAr ? 'سكربت تيك توك / ريلز (١٥ ثانية)' : 'TikTok / Reels 15s Hook Script'}</h3>
              <div class="flex gap-1.5">
                <button type="button" onclick="Roamd.copyText('studioTt')" class="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-900 hover:text-white text-xs font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
                <button type="button" onclick="Roamd.openExportModal('${ep.id}')" class="px-3 py-1 rounded-full bg-stone-900 text-white text-xs font-semibold cursor-pointer">${isAr ? 'تصدير MP4' : 'Export MP4'}</button>
              </div>
            </div>
            <textarea id="studioTt" rows="7" class="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs leading-relaxed text-stone-700 outline-none">${esc(d.ttScript)}</textarea>
          </div>
        </div>

        ${
          mode === 'founder' && window.ROAMD_MARKETING_2027
            ? (() => {
                const cal = window.ROAMD_MARKETING_2027;
                const selMonth = state.studioCalMonth || 0;
                const selPillar = state.studioCalPillar || 'all';
                const postedMap = state.studioPostedMap || {};
                const filtered = cal.ALL_POSTS.filter((p) => {
                  if (selMonth && p.month !== selMonth) return false;
                  if (selPillar !== 'all' && p.pillar !== selPillar && !(selPillar === 'platform' && p.pillar === 'offer')) return false;
                  return true;
                });
                const postedCount = Object.values(postedMap).filter(Boolean).length;
                return `
                  <section class="bg-white rounded-3xl border border-stone-200 p-6 sm:p-7 space-y-5 shadow-xs">
                    <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                      <div>
                        <div class="text-xs font-bold uppercase tracking-[0.2em] text-theme-accent">${isAr ? 'خطة التسويق الكاملة ٢٠٢٧ · اضغط أي بوست للمعاينة والنشر' : 'Full 2027 Marketing Calendar · Click any post to preview & publish'}</div>
                        <h2 class="font-editorial text-3xl font-semibold text-stone-900 mt-0.5">${isAr ? `تقويم الحملات والمناسبات (${num(cal.ALL_POSTS.length)} بوست جاهز)` : `2027 Campaign & Holiday Calendar (${cal.ALL_POSTS.length} Ready Posts)`}</h2>
                        <p class="text-xs text-stone-500 mt-1">${isAr ? 'يشمل رأس السنة، قبل رمضان، ليالي رمضان، عيد الفطر، شم النسيم، عيد الأضحى، إجازة الصيف، الجمعة البيضاء، ٢٠ بوست لمميزات المنصة، و١٢ وجهة موسمية.' : 'Includes New Year’s Eve, Pre-Ramadan, Ramadan Nights, Eid Al-Fitr, Sham El-Nessim, Eid Al-Adha, Summer Break, Black Friday, 20 Platform Feature variations & 12 Destination Spotlights.'}</p>
                      </div>
                      <span class="px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold whitespace-nowrap">✓ ${isAr ? `تم نشر ${num(postedCount)} / ${num(cal.ALL_POSTS.length)}` : `${postedCount} / ${cal.ALL_POSTS.length} Posted`}</span>
                    </div>

                    <!-- Pillar Filter -->
                    <div class="flex flex-wrap gap-2">
                      ${[
                        ['all', isAr ? `الكل (${num(cal.ALL_POSTS.length)})` : `All (${cal.ALL_POSTS.length})`],
                        ['holiday', isAr ? `🌙 المناسبات والأعياد (${num(cal.HOLIDAY_POSTS.length)})` : `🌙 Holidays & Dates (${cal.HOLIDAY_POSTS.length})`],
                        ['platform', isAr ? `⚡ مميزات المنصة (${num(cal.PLATFORM_POSTS.length)})` : `⚡ Platform Features (${cal.PLATFORM_POSTS.length})`],
                        ['destination', isAr ? `📍 وجهات المواسم (${num(cal.DESTINATION_SCHEDULE.length)})` : `📍 Destinations (${cal.DESTINATION_SCHEDULE.length})`],
                      ]
                        .map(([k, txt]) => `<button type="button" onclick="Roamd.setStudioCalPillar('${k}')" class="px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer border ${selPillar === k ? 'bg-stone-900 text-white border-stone-900' : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-stone-400'}">${txt}</button>`)
                        .join('')}
                    </div>

                    <!-- Month Tabs -->
                    <div class="flex flex-wrap items-center justify-between gap-2">
                      <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
                        <button type="button" onclick="Roamd.setStudioCalMonth(0)" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer ${selMonth === 0 ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">${isAr ? 'كل ٢٠٢٧' : 'All 2027'}</button>
                        ${cal.MONTHS.map((mo) => `<button type="button" onclick="Roamd.setStudioCalMonth(${mo.m})" class="px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap cursor-pointer ${selMonth === mo.m ? 'bg-amber-500 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'}">${esc(isAr ? mo.ar : mo.en.replace(' 2027', ''))}</button>`).join('')}
                      </div>
                      <span class="text-xs font-semibold text-stone-500 whitespace-nowrap">${isAr ? `عرض ${num(filtered.length)} بوست` : `Showing ${filtered.length} post${filtered.length === 1 ? '' : 's'}`}</span>
                    </div>

                    <!-- Clickable Calendar Post Grid -->
                    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
                      ${filtered
                        .map((p) => {
                          const active = state.studioCalendarPostId === p.id;
                          const done = !!postedMap[p.id];
                          const badgeColor = p.pillar === 'holiday' ? 'bg-purple-50 text-purple-800 border-purple-200' : p.pillar === 'destination' ? 'bg-teal-50 text-teal-800 border-teal-200' : 'bg-amber-50 text-amber-800 border-amber-200';
                          return `
                            <div class="rounded-2xl border p-3.5 flex flex-col gap-2.5 transition-all ${active ? 'border-amber-500 bg-amber-50/40 ring-2 ring-amber-400/40' : 'border-stone-200 bg-stone-50/50 hover:border-stone-400'}">
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-[11px] font-bold text-stone-500">${esc(p.dateLabel)}</span>
                                <span class="px-2 py-0.5 rounded-full border text-[10px] font-bold ${badgeColor}">${esc(isAr ? p.groupAr : p.groupEn)}</span>
                              </div>
                              <div onclick="Roamd.selectCalendarPost('${p.id}')" class="flex items-center gap-3 cursor-pointer group">
                                <img src="${esc(p.photo)}" class="w-14 h-14 rounded-xl object-cover shrink-0 border border-stone-200 group-hover:scale-105 transition-transform" />
                                <div class="min-w-0">
                                  <div class="text-sm font-bold text-stone-900 group-hover:text-theme-accent leading-snug line-clamp-2">${esc(isAr ? p.headlineAr : p.headlineEn)}</div>
                                  <div class="text-[11px] text-stone-500 line-clamp-1 mt-0.5">${esc(isAr ? p.subAr : p.subEn)}</div>
                                </div>
                              </div>
                              <div class="flex items-center justify-between gap-2 pt-1.5 border-t border-stone-200/70 mt-auto">
                                <button type="button" onclick="Roamd.selectCalendarPost('${p.id}')" class="px-3 py-1 rounded-full text-xs font-bold cursor-pointer ${active ? 'bg-amber-500 text-white' : 'bg-stone-900 text-white hover:bg-stone-700'}">${isAr ? 'معاينة ونشر ↗' : 'Preview & Publish ↗'}</button>
                                <button type="button" onclick="Roamd.toggleCalendarPosted('${p.id}')" class="px-2.5 py-1 rounded-full text-[11px] font-semibold cursor-pointer border ${done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-600 border-stone-200 hover:border-emerald-500'}">${done ? (isAr ? 'تم النشر ✓' : 'Posted ✓') : (isAr ? 'تحديد كمنشور' : 'Mark Posted')}</button>
                              </div>
                            </div>
                          `;
                        })
                        .join('')}
                    </div>
                  </section>
                `;
              })()
            : ''
        }
      </main>
    `;
  }

  // ---------- Story Player ----------
  let movieSlides = [], movieIdx = 0, moviePlaying = true, movieTimer = null, movieSpeedMs = 5500;
  function buildMovieSlides(singleEpId) {
    const eps = singleEpId ? [getEpisode(singleEpId)] : EPISODES;
    const slides = [];
    for (const ep of eps) {
      const lbl = epLabel(ep);
      const epPhotos = getEpisodePhotos(ep.id);
      slides.push({ kicker: `${lbl.month} · ${lbl.gov}`, headline: lbl.title, subtitle: state.episodeNotes[ep.id] || lbl.sub, photoUrl: getEpisodePhoto(ep) });
      for (const p of epPhotos) slides.push({ kicker: `${lbl.month} · ${lbl.gov} · ${p.category}`, headline: p.caption || lbl.title, subtitle: state.episodeNotes[ep.id] || lbl.sub, photoUrl: p.dataUrl });
    }
    if (!singleEpId) {
      for (const pt of state.pastTrips || []) {
        const ptPhotos = getEpisodePhotos(pt.id);
        for (const p of ptPhotos) slides.push({ kicker: `${p.date || pt.date} · ${pt.location}`, headline: pt.title, subtitle: p.caption || pt.location, photoUrl: p.dataUrl });
      }
    }
    return slides;
  }
  function renderMovieSlide() {
    const modal = document.getElementById('movieModal');
    if (!modal || !movieSlides.length) return;
    const s = movieSlides[movieIdx];
    const pct = (((movieIdx + 1) / movieSlides.length) * 100).toFixed(1);
    modal.innerHTML = `
      <div class="relative flex-1 overflow-hidden flex flex-col justify-between p-6 sm:p-12">
        <div class="absolute inset-0 overflow-hidden"><img src="${s.photoUrl}" class="w-full h-full object-cover kb-active opacity-80" /><div class="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/30 to-stone-950/55"></div></div>
        <div class="relative z-10 flex items-center justify-between">
          ${renderLogo(true)}
          <div class="flex items-center gap-2 sm:gap-3">
            <button onclick="Roamd.closeMovie(); Roamd.openExportModal()" class="px-3.5 py-1.5 rounded-full bg-theme-accent text-white text-xs font-semibold cursor-pointer">${t('exportMp4')}</button>
            <select onchange="Roamd.setMovieSpeed(Number(this.value))" class="px-3 py-1.5 rounded-full bg-white/15 border border-white/25 text-white text-xs font-semibold cursor-pointer">
              <option value="3500" ${movieSpeedMs === 3500 ? 'selected' : ''} class="text-stone-900">Fast (3.5s)</option>
              <option value="5500" ${movieSpeedMs === 5500 ? 'selected' : ''} class="text-stone-900">Cinematic (5.5s)</option>
              <option value="8000" ${movieSpeedMs === 8000 ? 'selected' : ''} class="text-stone-900">Relaxed (8s)</option>
            </select>
            <button onclick="Roamd.closeMovie()" class="w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 text-white text-lg cursor-pointer">✕</button>
          </div>
        </div>
        <div class="relative z-10 max-w-3xl space-y-3 fade-soft pb-4">
          <div class="text-xs uppercase tracking-[0.22em] text-orange-200 font-semibold">${esc(s.kicker)}</div>
          <h2 class="font-editorial text-4xl sm:text-6xl font-semibold leading-tight text-white">${esc(s.headline)}</h2>
          <p class="text-base sm:text-xl text-stone-200 leading-relaxed max-w-2xl">${esc(s.subtitle)}</p>
        </div>
        <div class="relative z-10 space-y-4">
          <div class="w-full h-1 rounded-full bg-white/20 overflow-hidden"><div class="h-full bg-[#FDBA74] transition-all duration-300" style="width:${pct}%"></div></div>
          <div class="flex items-center justify-between text-sm font-medium text-stone-200">
            <div class="flex items-center gap-3">
              <button onclick="Roamd.moviePrev()" class="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer">Prev</button>
              <button onclick="Roamd.movieToggle()" class="px-5 py-2 rounded-full bg-white text-stone-900 font-semibold cursor-pointer">${moviePlaying ? 'Pause' : 'Play'}</button>
              <button onclick="Roamd.movieNext()" class="px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer">Next</button>
            </div>
            <div>${movieIdx + 1} / ${movieSlides.length}</div>
          </div>
        </div>
      </div>
    `;
  }
  function scheduleMovieTick() { clearTimeout(movieTimer); if (!moviePlaying) return; movieTimer = setTimeout(() => { movieIdx = (movieIdx + 1) % movieSlides.length; renderMovieSlide(); scheduleMovieTick(); }, movieSpeedMs); }

  // ---------- Interactive Maps (100% Keyless) ----------
  let activeMap = null;
  let activeTripMap = null;
  function initTripMap() {
    const el = document.getElementById('roamdTripMap');
    if (!el || !window.L) return;
    if (activeTripMap) { try { activeTripMap.remove(); } catch {} activeTripMap = null; }
    const ep = getEpisode(state.selectedEpisodeId);
    const meta = (window.ROAMD_MAP_META || {})[ep.id];
    const coords = meta?.coords || [30.0444, 31.2357];
    const lbl = epLabel(ep);
    const pinColor = CITY_ACCENTS[ep.id]?.accent || '#B8502D';
    const map = L.map(el, { scrollWheelZoom: false }).setView(coords, 11);
    const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 19 }).addTo(map);
    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: '&copy; Esri', maxZoom: 18 });
    L.control.layers({ [state.lang === 'ar' ? 'خريطة' : 'OpenStreetMap']: street, [state.lang === 'ar' ? 'قمر صناعي' : 'Satellite']: satellite }).addTo(map);
    const icon = L.divIcon({
      className: 'roamd-pin',
      html: `<div style="width:32px;height:32px;border-radius:999px;background:${pinColor};color:#fff;border:3px solid #fff;box-shadow:0 4px 12px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;font-family:DM Sans,sans-serif;">${ep.episode}</div>`,
      iconSize: [32, 32], iconAnchor: [16, 16],
    });
    const openUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ep.governorate}, Egypt`)}`;
    L.marker(coords, { icon }).addTo(map).bindPopup(`
      <div style="font-family:DM Sans,sans-serif;min-width:170px;">
        <div style="font-size:11px;font-weight:600;color:${pinColor};">${esc(lbl.month)}</div>
        <div style="font-size:15px;font-weight:700;color:#1B1917;margin:2px 0;">${esc(lbl.gov)}</div>
        <a href="${openUrl}" target="_blank" rel="noopener" style="display:inline-block;margin-top:6px;padding:6px 12px;border-radius:999px;background:#1B1917;color:#fff;font-size:12px;font-weight:600;text-decoration:none;">${t('gmapsOpen')}</a>
      </div>
    `).openPopup();
    activeTripMap = map;
    setTimeout(() => { try { map.invalidateSize(); } catch {} }, 250);
    setTimeout(() => { try { map.invalidateSize(); } catch {} }, 700);
  }
  function initYearMap() {
    const el = document.getElementById('roamdYearMap');
    if (!el || !window.L) return;
    if (activeMap) { try { activeMap.remove(); } catch {} activeMap = null; }
    const metaMap = window.ROAMD_MAP_META || {};
    const map = L.map(el, { scrollWheelZoom: false }).setView([27.3, 30.8], 6);
    const street = L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '&copy; OpenStreetMap contributors', maxZoom: 19 }).addTo(map);
    const satellite = L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', { attribution: '&copy; Esri', maxZoom: 18 });
    L.control.layers({ [state.lang === 'ar' ? 'خريطة' : 'OpenStreetMap']: street, [state.lang === 'ar' ? 'قمر صناعي' : 'Satellite']: satellite }).addTo(map);
    const latlngs = [];
    for (const ep of EPISODES) {
      const m = metaMap[ep.id];
      if (!m?.coords) continue;
      latlngs.push(m.coords);
      const lbl = epLabel(ep);
      const pinColor = CITY_ACCENTS[ep.id]?.accent || '#B8502D';
      const icon = L.divIcon({
        className: 'roamd-pin',
        html: `<div style="width:28px;height:28px;border-radius:999px;background:${pinColor};color:#fff;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.22);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;font-family:DM Sans,sans-serif;">${ep.episode}</div>`,
        iconSize: [28, 28], iconAnchor: [14, 14],
      });
      L.marker(m.coords, { icon }).addTo(map).bindPopup(`
        <div style="font-family:DM Sans,sans-serif;min-width:190px;">
          <div style="font-size:11px;font-weight:600;color:${pinColor};">${esc(lbl.month)}</div>
          <div style="font-size:15px;font-weight:700;color:#1B1917;margin:2px 0;">${esc(lbl.gov)}</div>
          <div style="font-size:12px;color:#57534E;margin-bottom:8px;">${ep.climate.avgC} · ${fmtMoney(calcDomesticForTier(ep, activeTierKey()))} · ${esc(m.transit.best)}</div>
          <div style="display:flex;gap:6px;">
            <button onclick="Roamd.openEpisode('${ep.id}')" style="flex:1;padding:7px 10px;border-radius:999px;background:#1B1917;color:#fff;font-size:12px;font-weight:600;border:none;cursor:pointer;">${state.lang === 'ar' ? 'افتح التفاصيل' : 'Open Planner'}</button>
            <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${ep.governorate}, Egypt`)}" target="_blank" rel="noopener" style="padding:7px 10px;border-radius:999px;background:#F5F5F4;color:#1B1917;font-size:12px;font-weight:600;text-decoration:none;border:1px solid #D6D3D1;">Maps ↗</a>
          </div>
        </div>
      `);
    }
    if (latlngs.length > 1) L.polyline(latlngs, { color: '#B8502D', weight: 2.2, dashArray: '6 8', opacity: 0.7 }).addTo(map);
    activeMap = map;
    setTimeout(() => { try { map.invalidateSize(); } catch {} }, 250);
    setTimeout(() => { try { map.invalidateSize(); } catch {} }, 700);
  }

  // ---------- Main Render ----------
  function render() {
    applyTheme();
    const root = document.getElementById('app');
    if (!root) return;
    const metrics = computeMetrics();
    let body = '';
    if (state.view === 'year') body = renderYearPlan(metrics);
    else if (state.view === 'trip') body = renderTripHub();
    else if (state.view === 'vault') body = renderMemoryVault();
    else if (state.view === 'studio') body = renderSocialStudio();
    else if (state.view === 'profile') body = renderProfileView();
    else body = renderStoryboard();

    root.innerHTML = `
      ${renderHeader()}
      ${body}
      <footer class="max-w-6xl mx-auto px-5 sm:px-8 pt-10 pb-28 md:pb-10 mt-8 border-t border-stone-200/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-stone-500">
        <div class="flex items-center gap-3">
          ${renderLogo(false)}
          <span>· ${state.lang === 'ar' ? 'لف العالم في أجمل مواسمه · سرد قصصي لرحلاتك.' : 'Roam the world, in season · Visual travel storytelling.'}</span>
        </div>
        <div class="flex items-center gap-5">
          <button onclick="Roamd.exportBackup()" class="hover:text-stone-900 font-medium cursor-pointer">${state.lang === 'ar' ? 'نسخة احتياطية' : 'Export Backup'}</button>
        </div>
      </footer>
      ${renderMobileBottomNav()}
    `;
    if (state.view === 'year' && state.country === 'egypt') {
      if (state.showMap) initYearMap();
      enableDragScroll(document.getElementById('roamdFilmstripTrack'));
    }
    if (state.view === 'trip') {
      initTripMap();
      enableDragScroll(document.getElementById('roamdGalleryTrack'));
    }
  }

  function computeGoldenHour(ep) {
    const meta = (window.ROAMD_MAP_META || {})[ep.id];
    const [lat, lon] = meta?.coords || [30.0444, 31.2357];
    const { checkin } = getTripDates(ep);
    const dt = new Date(checkin + 'T12:00:00Z');
    const start = new Date(Date.UTC(dt.getUTCFullYear(), 0, 0));
    const doy = Math.floor((dt - start) / 86400000) || 15;
    const rad = Math.PI / 180;
    const decl = 23.44 * Math.sin(rad * ((360 / 365) * (doy - 81)));
    const cosH = Math.max(-1, Math.min(1, -Math.tan(lat * rad) * Math.tan(decl * rad)));
    const halfDayHrs = (Math.acos(cosH) / rad) / 15;
    const solarNoonLocal = 12 + (30 - lon) / 15; // Egypt UTC+2 meridian = 30°E
    const fmtHr = (h) => {
      const totalMin = Math.round(((h + 24) % 24) * 60);
      const hh = Math.floor(totalMin / 60);
      const mm = String(totalMin % 60).padStart(2, '0');
      const ampm = hh >= 12 ? 'PM' : 'AM';
      const h12 = hh % 12 || 12;
      return `${h12}:${mm} ${ampm}`;
    };
    const rise = solarNoonLocal - halfDayHrs;
    const set = solarNoonLocal + halfDayHrs;
    return {
      sunrise: fmtHr(rise),
      goldenStart: fmtHr(set - 0.85),
      sunset: fmtHr(set),
      blueEnd: fmtHr(set + 0.45),
    };
  }

  function getEarnedStamps() {
    return EPISODES.filter((ep) => {
      const completed = state.episodeStatus[ep.id] === 'Completed';
      const hasVisited = getEpisodePlaces(ep).some((p) => state.visitedPlaces[p.id]);
      const hasPhotos = photos.some((ph) => ph.episodeId === ep.id);
      return completed || hasVisited || hasPhotos;
    });
  }

  // ---------- View 5: Traveler Profile Dashboard ----------
  function renderProfileView() {
    const isAr = state.lang === 'ar';
    const isFounder = (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL;
    const prof = state.profile || {};
    const displayName = prof.displayName || (isFounder ? t('founder') : (state.userEmail ? state.userEmail.split('@')[0] : (isAr ? 'مسافر' : 'Traveler')));
    const allBookings = Object.entries(state.bookings || {}).flatMap(([epId, list]) =>
      (list || []).map((b) => ({ ...b, epId, epName: epLabel(getEpisode(epId)).gov }))
    );
    const visitedCount = Object.values(state.visitedPlaces || {}).filter(Boolean).length;
    const completedTrips = Object.values(state.episodeStatus || {}).filter((s) => s === 'Completed').length + (state.pastTrips || []).length;
    const earnedStamps = getEarnedStamps();
    const travelDocs = state.travelDocs || [];
    const trash = state.trash || [];
    const tabs = [
      { id: 'overview', label: isAr ? 'الملف والسجل' : 'Overview & History' },
      { id: 'docs', label: `🪪 ${isAr ? 'وثائق السفر' : 'Documents'} (${num(travelDocs.length)})` },
      { id: 'passport', label: `🛂 ${isAr ? 'جواز السفر' : 'Passport'} (${num(earnedStamps.length)}/${num(EPISODES.length)})` },
      { id: 'stays', label: `${isAr ? 'الفنادق والحجوزات' : 'Hotels & Bookings'} (${num(allBookings.length)})` },
      { id: 'settings', label: isAr ? 'الإعدادات والحساب' : 'Settings & Account' },
      { id: 'trash', label: `${isAr ? 'المحذوفات' : 'Trash'} (${num(trash.length)})` },
    ];

    return `
      <main class="max-w-5xl mx-auto px-5 sm:px-8 py-10 space-y-8">
        <section class="bg-white rounded-3xl border border-stone-200/80 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <div class="flex items-center gap-5">
            <label class="relative group cursor-pointer shrink-0">
              ${
                prof.avatar
                  ? `<img src="${prof.avatar}" class="w-20 h-20 rounded-full object-cover border-2 border-theme-accent/40" />`
                  : `<div class="w-20 h-20 rounded-full bg-stone-900 text-white text-2xl font-editorial font-semibold flex items-center justify-center uppercase">${esc(displayName[0] || 'R')}</div>`
              }
              <span class="absolute inset-0 rounded-full bg-black/45 text-white text-[11px] font-semibold flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">${isAr ? 'تغيير' : 'Photo'}</span>
              <input type="file" accept="image/*" class="hidden" onchange="Roamd.uploadAvatar(event)" />
            </label>
            <div class="space-y-1">
              <div class="flex items-center gap-2 flex-wrap">
                <h1 class="font-editorial text-3xl sm:text-4xl font-semibold text-stone-900">${esc(displayName)}</h1>
                ${isFounder ? `<span class="px-3 py-0.5 rounded-full bg-theme-soft text-theme-accent text-xs font-bold">${t('founder')}</span>` : ''}
              </div>
              <div class="text-sm text-stone-500">${esc(state.userEmail || (isAr ? 'غير مسجل الدخول' : 'Guest mode'))}${prof.homeCity ? ` · ${esc(prof.homeCity)}` : ''}</div>
              ${prof.bio ? `<p class="text-sm text-stone-600 max-w-xl">${esc(prof.bio)}</p>` : ''}
            </div>
          </div>
          <div class="grid grid-cols-3 gap-3 text-center">
            <div class="px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <div class="font-editorial text-2xl font-semibold text-stone-900">${num(completedTrips)}</div>
              <div class="text-[11px] font-medium text-stone-500">${isAr ? 'رحلات' : 'Trips'}</div>
            </div>
            <div class="px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <div class="font-editorial text-2xl font-semibold text-stone-900">${num(visitedCount)}</div>
              <div class="text-[11px] font-medium text-stone-500">${isAr ? 'معالم' : 'Places'}</div>
            </div>
            <div class="px-4 py-3 rounded-2xl bg-stone-50 border border-stone-200/70">
              <div class="font-editorial text-2xl font-semibold text-stone-900">${num(photos.length)}</div>
              <div class="text-[11px] font-medium text-stone-500">${isAr ? 'ذكريات' : 'Memories'}</div>
            </div>
          </div>
        </section>

        <div class="pill-rail gap-5 border-b border-stone-200">
          ${tabs.map((tb) => `<button onclick="Roamd.setProfileTab('${tb.id}')" class="pb-3 text-sm sm:text-base cursor-pointer ${state.profileTab === tb.id ? 'text-stone-950 font-semibold border-b-2 border-theme-accent' : 'text-stone-500 hover:text-stone-900 font-medium'}">${tb.label}</button>`).join('')}
        </div>

        ${
          state.profileTab === 'overview'
            ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                <form onsubmit="Roamd.saveProfile(event)" class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-4">
                  <h2 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'تعديل الملف الشخصي' : 'Edit Profile'}</h2>
                  <div class="space-y-1">
                    <label class="text-xs font-semibold text-stone-500">${isAr ? 'الاسم المعروض' : 'Display Name'}</label>
                    <input name="displayName" value="${esc(prof.displayName || '')}" placeholder="${esc(displayName)}" class="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm" />
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs font-semibold text-stone-500">${isAr ? 'المدينة' : 'Home City'}</label>
                    <input name="homeCity" value="${esc(prof.homeCity || 'Cairo')}" class="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm" />
                  </div>
                  <div class="space-y-1">
                    <label class="text-xs font-semibold text-stone-500">${isAr ? 'نبذة قصيرة' : 'Travel Bio'}</label>
                    <textarea name="bio" rows="2" placeholder="${isAr ? 'أحب السفر في المواسم الهادئة...' : 'Chasing calm seasons & great local food...'}" class="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm">${esc(prof.bio || '')}</textarea>
                  </div>
                  <button type="submit" class="px-6 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold cursor-pointer">${isAr ? 'حفظ التغييرات' : 'Save Profile'}</button>
                </form>
                <div class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-4">
                  <div class="flex items-center justify-between">
                    <h2 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'سجل الرحلات الأخيرة' : 'Recent Travel History'}</h2>
                    <button onclick="Roamd.go('vault')" class="text-xs font-semibold text-theme-accent hover:underline cursor-pointer">${isAr ? 'فتح الذكريات ↗' : 'Open Memories ↗'}</button>
                  </div>
                  ${
                    (state.pastTrips || []).length
                      ? `<div class="space-y-2.5">${state.pastTrips.slice(0, 5).map((pt) => `<div class="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/70 flex items-center justify-between"><div><div class="text-sm font-semibold text-stone-900">${esc(pt.title)}</div><div class="text-xs text-stone-500">${esc(pt.location)} · ${esc(pt.date)}</div></div></div>`).join('')}</div>`
                      : `<p class="text-sm text-stone-500">${isAr ? 'أضف رحلاتك السابقة من صفحة الذكريات لتظهر هنا في سجلك.' : 'Archive past trips in Memories to build your personal travel history here.'}</p>`
                  }
                </div>
              </div>`
            : state.profileTab === 'docs'
              ? `<div class="space-y-6">
                  <div class="bg-white rounded-3xl border border-teal-200/90 p-6 space-y-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div class="text-xs font-bold uppercase tracking-wider text-teal-700">🔒 ${isAr ? 'محفوظة محلياً على جهازك فقط (تعمل بدون إنترنت)' : 'Private On-Device Storage · Works Offline'}</div>
                        <h2 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${isAr ? 'محفظة وثائق السفر' : 'Travel Documents Wallet'}</h2>
                      </div>
                      <span class="text-xs text-stone-500 max-w-xs">${isAr ? 'للنسخ الاحتياطي والفنادق؛ يُرجى دائماً حمل الجواز والرخصة الأصلية عند المنافذ الحدودية.' : 'Ideal for offline backup & hotel check-in. Always carry physical passport/IDP at border controls.'}</span>
                    </div>

                    ${
                      travelDocs.length
                        ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                            ${travelDocs
                              .map((doc) => {
                                const daysToExp = doc.expiry ? Math.ceil((new Date(doc.expiry + 'T00:00:00') - new Date()) / 86400000) : null;
                                const expWarn = daysToExp !== null && daysToExp < 180;
                                return `
                                  <div class="p-4 rounded-2xl border ${expWarn ? 'border-amber-300 bg-amber-50/40' : 'border-stone-200 bg-stone-50/60'} flex flex-col justify-between gap-3">
                                    <div class="flex items-start justify-between gap-3">
                                      <div class="space-y-0.5">
                                        <span class="inline-block px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-900 text-[11px] font-bold">${esc(doc.docType)}</span>
                                        <div class="text-base font-semibold text-stone-900">${esc(doc.label)}</div>
                                        <div class="text-xs text-stone-500">
                                          ${doc.docNumber ? `${isAr ? 'رقم:' : 'No:'} ${esc(doc.docNumber)}` : ''}
                                          ${doc.expiry ? ` · ${isAr ? 'الانتهاء:' : 'Expires:'} ${num(doc.expiry)}` : ''}
                                        </div>
                                        ${expWarn ? `<div class="text-[11px] font-bold text-amber-800 pt-0.5">⚠️ ${daysToExp <= 0 ? (isAr ? 'الوثيقة منتهية الصلاحية' : 'Document expired') : (isAr ? 'تنتهي خلال أقل من ٦ أشهر (قاعدة السفر)' : 'Expires in < 6 months (passport rule)')}</div>` : ''}
                                      </div>
                                      <button type="button" onclick="Roamd.deleteTravelDoc('${doc.id}')" class="text-xs font-semibold text-rose-600 hover:underline cursor-pointer">${isAr ? 'حذف' : 'Remove'}</button>
                                    </div>
                                    ${doc.fileId ? `<button type="button" onclick="Roamd.openTicketFile('${doc.fileId}')" class="self-start px-3.5 py-1.5 rounded-full bg-stone-900 text-white text-xs font-semibold cursor-pointer">📄 ${isAr ? 'عرض الوثيقة' : 'View Scan / PDF'}</button>` : ''}
                                  </div>
                                `;
                              })
                              .join('')}
                          </div>`
                        : `<div class="p-8 rounded-2xl border border-dashed border-stone-300 text-center text-sm text-stone-500">${isAr ? 'لا توجد وثائق مضافة بعد. ارفع صورة أو PDF لجواز السفر أو الفيزا أو الرخصة الدولية أدناه.' : 'No documents stored yet. Upload a scan or PDF of your Passport, Visa, National ID, or International Driving License below.'}</div>`
                    }

                    <form onsubmit="Roamd.addTravelDoc(event)" class="pt-4 border-t border-stone-100 space-y-3">
                      <div class="text-sm font-semibold text-stone-900">${isAr ? '+ إضافة وثيقة سفر جديدة' : '+ Add Travel Document'}</div>
                      <div class="grid grid-cols-1 sm:grid-cols-12 gap-3">
                        <select name="docType" class="sm:col-span-3 px-3 py-2.5 rounded-xl border border-stone-200 bg-white text-sm font-medium">
                          <option value="Passport">${isAr ? 'جواز سفر (Passport)' : 'Passport'}</option>
                          <option value="Visa">${isAr ? 'تأشيرة (Visa)' : 'Visa'}</option>
                          <option value="International Driving License">${isAr ? 'رخصة قيادة دولية (IDP)' : 'International Driving License'}</option>
                          <option value="Driving License">${isAr ? 'رخصة قيادة محلية' : 'Driving License'}</option>
                          <option value="National ID">${isAr ? 'بطاقة هوية / قومي' : 'National ID'}</option>
                          <option value="Travel Insurance">${isAr ? 'تأمين سفر / تطعيم' : 'Travel Insurance / Health'}</option>
                        </select>
                        <input name="label" required placeholder="${isAr ? 'الاسم (مثال: جواز إيهاب أو شنغن)' : 'Label (e.g. My Passport, Schengen Visa)'}" class="sm:col-span-4 px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                        <input name="docNumber" placeholder="${isAr ? 'رقم الوثيقة (اختياري)' : 'Document # (optional)'}" class="sm:col-span-3 px-3.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                        <input name="expiry" type="date" title="${isAr ? 'تاريخ الانتهاء' : 'Expiry date'}" class="sm:col-span-2 px-2.5 py-2.5 rounded-xl border border-stone-200 text-sm" />
                      </div>
                      <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <label class="flex-1 px-4 py-2.5 rounded-xl bg-teal-50/70 border border-teal-200 text-xs font-semibold text-teal-900 cursor-pointer">
                          📎 ${isAr ? 'ارفع صورة أو PDF من الموبايل / الكمبيوتر:' : 'Upload Scan or PDF (Phone, Camera, or Desktop):'}
                          <input name="docFile" type="file" accept=".pdf,image/*" class="mt-1 block w-full text-xs text-stone-700" />
                        </label>
                        <button type="submit" class="px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold cursor-pointer shrink-0">${isAr ? 'حفظ الوثيقة' : 'Save Document'}</button>
                      </div>
                    </form>
                  </div>
                </div>`
            : state.profileTab === 'passport'
              ? `<div class="bg-[#FAF6EE] rounded-3xl border-2 border-amber-900/20 p-6 sm:p-8 space-y-6">
                  <div class="flex flex-wrap items-center justify-between gap-3 border-b border-amber-900/15 pb-4">
                    <div>
                      <div class="text-[11px] font-mono uppercase tracking-[0.25em] text-amber-900/70">${isAr ? 'جواز سفر رقمي · مجموعة الأختام' : 'DIGITAL TRAVEL PASSPORT · STAMPBOOK'}</div>
                      <h2 class="font-editorial text-3xl font-semibold text-stone-900 mt-1">${isAr ? 'أختام رحلاتك في ٢٠٢٧' : 'Your 2027 Season Stamps'}</h2>
                    </div>
                    <span class="px-4 py-1.5 rounded-full bg-amber-900 text-amber-50 text-xs font-bold">${num(earnedStamps.length)} / ${num(EPISODES.length)} ${isAr ? 'ختم' : 'Stamps Earned'}</span>
                  </div>
                  <div class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    ${EPISODES.map((ep, idx) => {
                      const lbl = epLabel(ep);
                      const earned = earnedStamps.some((e) => e.id === ep.id);
                      const ink = CITY_ACCENTS[ep.id]?.accent || '#B8502D';
                      const rot = ((idx % 5) - 2) * 3;
                      return `
                        <button type="button" onclick="Roamd.openEpisode('${ep.id}')" class="p-4 rounded-2xl border flex flex-col items-center justify-center text-center gap-2 transition-all cursor-pointer ${earned ? 'bg-white border-amber-900/20 shadow-xs hover:shadow-md' : 'bg-stone-100/60 border-dashed border-stone-300 opacity-55 hover:opacity-85'}">
                          <div class="w-24 h-24 rounded-full border-[3px] border-dashed flex flex-col items-center justify-center p-2" style="border-color:${earned ? ink : '#A8A29E'}; color:${earned ? ink : '#78716C'}; transform:rotate(${rot}deg);">
                            <span class="text-[9px] font-mono font-bold uppercase tracking-widest">${esc(lbl.monthShort)} 2027</span>
                            <span class="font-editorial text-sm font-bold leading-tight mt-0.5">${esc(lbl.gov.split('(')[0].trim())}</span>
                            <span class="text-[9px] font-mono mt-0.5">${earned ? '★ STAMPED' : 'LOCKED'}</span>
                          </div>
                        </button>
                      `;
                    }).join('')}
                  </div>
                  <p class="text-xs text-stone-500">${isAr ? 'يُختم جواز سفرك تلقائياً عند إتمام أي رحلة أو تسجيل معلم أو حفظ صورة فيها.' : 'Stamps unlock automatically when you mark a chapter Completed, check off a landmark, or log a photo memory.'}</p>
                </div>`
            : state.profileTab === 'stays'
              ? `<div class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-4">
                  <div class="flex items-center justify-between">
                    <h2 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'الفنادق والتذاكر المحفوظة' : 'Saved Hotels, Flights & Tickets'}</h2>
                    <button onclick="Roamd.go('trip')" class="text-xs font-semibold text-theme-accent hover:underline cursor-pointer">${isAr ? 'إضافة حجز جديد +' : '+ Add Booking'}</button>
                  </div>
                  ${
                    allBookings.length
                      ? `<div class="divide-y divide-stone-100">${allBookings.map((b) => `<div class="py-3.5 flex items-center justify-between gap-4"><div><div class="text-xs font-semibold text-theme-accent">${esc(b.epName)} · ${esc(b.type)}</div><div class="text-sm font-semibold text-stone-900">${esc(b.title)}</div><div class="text-xs text-stone-500">${esc(b.date || '')}${b.ref ? ` · Ref: ${esc(b.ref)}` : ''}</div></div><div class="flex items-center gap-3"><span class="text-sm font-bold text-stone-900">${b.costEgp ? fmtMoney(b.costEgp) : ''}</span><button onclick="Roamd.deleteBooking('${b.epId}', '${b.id}')" class="text-xs font-semibold text-rose-600 hover:underline cursor-pointer">${isAr ? 'حذف' : 'Delete'}</button></div></div>`).join('')}</div>`
                      : `<p class="text-sm text-stone-500">${isAr ? 'لا توجد حجوزات فنادق أو تذاكر محفوظة بعد.' : 'No saved hotel or ticket bookings yet. Add them from any destination’s Tickets & Bookings tab.'}</p>`
                  }
                </div>`
              : state.profileTab === 'settings'
                ? `<div class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-5">
                    <h2 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'الإعدادات والتفضيلات' : 'Preferences & Account'}</h2>
                    <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-2">
                        <div class="text-xs font-semibold text-stone-500">${isAr ? 'اللغة' : 'Language'}</div>
                        <button onclick="Roamd.toggleLang()" class="px-4 py-2 rounded-full bg-stone-900 text-white text-xs font-semibold cursor-pointer">${state.lang === 'ar' ? 'Switch to English' : 'التبديل للعربية'}</button>
                      </div>
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-2">
                        <div class="text-xs font-semibold text-stone-500">${isAr ? 'العملة الافتراضية' : 'Default Currency'}</div>
                        <select onchange="Roamd.setCurrency(this.value)" class="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm font-semibold">
                          ${['EGP', 'USD', 'EUR', 'GBP'].map((c) => `<option value="${c}" ${state.currency === c ? 'selected' : ''}>${c}</option>`).join('')}
                        </select>
                      </div>
                      <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200/70 space-y-2">
                        <div class="text-xs font-semibold text-stone-500">${isAr ? 'تسعير التذاكر' : 'Ticket Pricing Tier'}</div>
                        <select onchange="Roamd.setResidency(this.value)" class="w-full px-3 py-2 rounded-xl border border-stone-200 bg-white text-sm font-semibold">
                          <option value="eg" ${state.residency === 'eg' ? 'selected' : ''}>${t('resEg')}</option>
                          <option value="intl" ${state.residency === 'intl' ? 'selected' : ''}>${t('resIntl')}</option>
                        </select>
                      </div>
                    </div>
                    <div class="flex flex-wrap items-center gap-3 pt-2">
                      <button onclick="Roamd.openSignIn()" class="px-5 py-2.5 rounded-full border border-stone-300 text-sm font-semibold text-stone-800 hover:bg-stone-50 cursor-pointer">${isAr ? 'كلمة المرور والأمان' : 'Password & Security'}</button>
                      <button onclick="Roamd.exportBackup()" class="px-5 py-2.5 rounded-full border border-stone-300 text-sm font-semibold text-stone-800 hover:bg-stone-50 cursor-pointer">${isAr ? 'تصدير نسخة احتياطية' : 'Export JSON Backup'}</button>
                    </div>
                  </div>`
                : `<div class="bg-white rounded-3xl border border-stone-200/80 p-6 space-y-4">
                    <div class="flex items-center justify-between">
                      <h2 class="font-editorial text-2xl font-semibold text-stone-900">${isAr ? 'سلة المحذوفات' : 'Recently Deleted'}</h2>
                      ${trash.length ? `<button onclick="Roamd.emptyTrash()" class="text-xs font-semibold text-rose-600 hover:underline cursor-pointer">${isAr ? 'إفراغ السلة' : 'Empty Trash'}</button>` : ''}
                    </div>
                    ${
                      trash.length
                        ? `<div class="divide-y divide-stone-100">${trash.map((item) => `<div class="py-3 flex items-center justify-between gap-4"><div><div class="text-sm font-semibold text-stone-900">${esc(item.title || item.caption || 'Item')}</div><div class="text-xs text-stone-400">${esc(item.kind)} · ${esc(item.deletedAt || '')}</div></div><button onclick="Roamd.restoreTrashItem('${item.trashId}')" class="px-3.5 py-1.5 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold cursor-pointer">${isAr ? 'استعادة' : 'Restore'}</button></div>`).join('')}</div>`
                        : `<p class="text-sm text-stone-500">${isAr ? 'سلة المحذوفات فارغة.' : 'Trash is empty. Deleted bookings appear here so you can restore them anytime.'}</p>`
                    }
                  </div>`
        }
      </main>
    `;
  }

  // ---------- Touch & Mouse Swipe Gestures (Galleries, Lightbox, Story Player) ----------
  function bindSwipeSurface(el, onNext, onPrev) {
    if (!el || el.dataset.swipeBound) return;
    el.dataset.swipeBound = '1';
    let startX = 0, startY = 0, dragging = false;
    const onStart = (x, y) => { startX = x; startY = y; dragging = true; };
    const onEnd = (x, y) => {
      if (!dragging) return;
      dragging = false;
      const dx = x - startX;
      const dy = y - startY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        const isRtl = document.documentElement.dir === 'rtl';
        const forward = isRtl ? dx > 0 : dx < 0;
        if (forward) onNext(); else onPrev();
      }
    };
    el.addEventListener('touchstart', (e) => { if (e.touches[0]) onStart(e.touches[0].clientX, e.touches[0].clientY); }, { passive: true });
    el.addEventListener('touchend', (e) => { if (e.changedTouches[0]) onEnd(e.changedTouches[0].clientX, e.changedTouches[0].clientY); }, { passive: true });
    el.addEventListener('mousedown', (e) => onStart(e.clientX, e.clientY));
    el.addEventListener('mouseup', (e) => onEnd(e.clientX, e.clientY));
  }

  function enableDragScroll(track) {
    if (!track || track.dataset.dragBound) return;
    track.dataset.dragBound = '1';
    let isDown = false, startX = 0, scrollLeft = 0, moved = false;
    track.style.cursor = 'grab';
    track.addEventListener('mousedown', (e) => {
      isDown = true; moved = false; startX = e.pageX - track.offsetLeft; scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });
    track.addEventListener('mouseleave', () => { isDown = false; track.style.cursor = 'grab'; });
    track.addEventListener('mouseup', () => { isDown = false; track.style.cursor = 'grab'; });
    track.addEventListener('mousemove', (e) => {
      if (!isDown) return;
      const x = e.pageX - track.offsetLeft;
      const walk = x - startX;
      if (Math.abs(walk) > 6) moved = true;
      track.scrollLeft = scrollLeft - walk;
    });
    track.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  }

  document.addEventListener('click', (e) => {
    let changed = false;
    if (state.openFilterMenu && !e.target.closest('[data-filter-box]')) {
      state.openFilterMenu = null;
      state.companionsMenuOpen = false;
      changed = true;
    }
    if (state.profileMenuOpen && !e.target.closest('[data-profile-box]')) {
      state.profileMenuOpen = false;
      changed = true;
    }
    if (changed) render();
  });

  window.addEventListener('keydown', (e) => {
    const lb = document.getElementById('lightboxModal');
    const mv = document.getElementById('movieModal');
    if (lb && !lb.classList.contains('hidden')) {
      if (e.key === 'ArrowRight') window.Roamd?.stepGalleryLightbox(1);
      else if (e.key === 'ArrowLeft') window.Roamd?.stepGalleryLightbox(-1);
      else if (e.key === 'Escape') window.Roamd?.closeLightbox();
    } else if (mv && !mv.classList.contains('hidden')) {
      if (e.key === 'ArrowRight') window.Roamd?.movieNext();
      else if (e.key === 'ArrowLeft') window.Roamd?.moviePrev();
      else if (e.key === 'Escape') window.Roamd?.closeMovie();
    }
  });

  // ---------- Public Actions ----------
  window.Roamd = {
    go(view) { state.view = view; state.profileMenuOpen = false; state.openFilterMenu = null; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    toggleProfileMenu() { state.profileMenuOpen = !state.profileMenuOpen; state.openFilterMenu = null; render(); },
    openProfile(tab = 'overview') { state.view = 'profile'; state.profileTab = tab; state.profileMenuOpen = false; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    setProfileTab(tab) { state.profileTab = tab; saveState(); render(); },
    saveProfile(ev) {
      ev.preventDefault();
      const f = ev.target;
      state.profile = {
        ...(state.profile || {}),
        displayName: (f.displayName?.value || '').trim(),
        homeCity: (f.homeCity?.value || '').trim(),
        bio: (f.bio?.value || '').trim(),
      };
      saveState();
      showToast(state.lang === 'ar' ? 'تم حفظ الملف الشخصي' : 'Profile updated');
      render();
    },
    async uploadAvatar(ev) {
      const file = ev.target.files?.[0];
      if (!file) return;
      const dataUrl = await compressImageFile(file);
      state.profile = { ...(state.profile || {}), avatar: dataUrl };
      saveState();
      showToast(state.lang === 'ar' ? 'تم تحديث الصورة الشخصية' : 'Profile photo updated');
      render();
    },
    async addTravelDoc(ev) {
      ev.preventDefault();
      const f = ev.target;
      let fileId = '';
      const file = f.docFile?.files?.[0];
      if (file) {
        const dataUrl = file.type.startsWith('image/') ? await compressImageFile(file) : await readFileAsDataUrl(file);
        fileId = 'docfile-' + Date.now();
        const item = { id: fileId, episodeId: 'travel-docs', category: 'Document', caption: `${f.docType.value} — ${f.label.value.trim()}`, date: new Date().toISOString().slice(0, 10), dataUrl, mime: file.type || 'application/octet-stream', isTicketDoc: !file.type.startsWith('image/') };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      state.travelDocs = [
        {
          id: 'td-' + Date.now(),
          docType: f.docType.value,
          label: f.label.value.trim(),
          docNumber: (f.docNumber?.value || '').trim(),
          expiry: f.expiry?.value || '',
          fileId,
        },
        ...(state.travelDocs || []),
      ];
      saveState();
      f.reset();
      showToast(state.lang === 'ar' ? 'تم حفظ الوثيقة بأمان على جهازك' : 'Document saved privately on your device');
      render();
    },
    async deleteTravelDoc(docId) {
      const target = (state.travelDocs || []).find((d) => d.id === docId);
      if (target?.fileId) {
        await idbDeletePhoto(target.fileId);
        photos = photos.filter((p) => p.id !== target.fileId);
      }
      state.travelDocs = (state.travelDocs || []).filter((d) => d.id !== docId);
      saveState();
      showToast(state.lang === 'ar' ? 'تم حذف الوثيقة' : 'Document removed');
      render();
    },
    restoreTrashItem(trashId) {
      const idx = (state.trash || []).findIndex((x) => x.trashId === trashId);
      if (idx < 0) return;
      const [item] = state.trash.splice(idx, 1);
      if (item.kind === 'booking' && item.epId && item.payload) {
        state.bookings[item.epId] = [...(state.bookings[item.epId] || []), item.payload];
      }
      saveState();
      showToast(state.lang === 'ar' ? 'تمت الاستعادة' : 'Restored');
      render();
    },
    emptyTrash() {
      state.trash = [];
      saveState();
      showToast(state.lang === 'ar' ? 'تم إفراغ السلة' : 'Trash emptied');
      render();
    },
    setCountry(c) { state.country = c; state.view = 'year'; saveState(); render(); },
    openEpisode(epId) { state.country = 'egypt'; state.selectedEpisodeId = epId; state.view = 'trip'; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    openCountryChapter(countryId, idx) {
      const theme = THEMES[countryId];
      const h = (theme?.highlights || [])[idx];
      const m = document.getElementById('lightboxModal');
      if (!theme || !h || !m) return;
      const isAr = state.lang === 'ar';
      const cityLbl = isAr ? (h.cityAr || h.city) : h.city;
      const monthLbl = isAr ? (h.monthAr || h.month) : h.month;
      const bestLbl = isAr ? (h.bestForAr || h.bestFor) : h.bestFor;
      const lowEst = Math.round(h.est3nEgp * 0.65 * getPartyMultiplier().mult);
      const midEst = Math.round(h.est3nEgp * getPartyMultiplier().mult);
      const highEst = Math.round(h.est3nEgp * 1.65 * getPartyMultiplier().mult);
      const q = encodeURIComponent(`${h.city}, ${theme.nameEn}`);
      m.innerHTML = `
        <div class="max-w-2xl w-full bg-white rounded-3xl overflow-hidden shadow-2xl max-h-[90vh] overflow-y-auto">
          <div class="relative h-60 bg-stone-900">
            <img src="${h.photo}" onerror="this.onerror=null;this.src='${theme.heroPhoto}'" class="w-full h-full object-cover" />
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/25 to-transparent"></div>
            <button onclick="Roamd.closeLightbox()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white cursor-pointer">✕</button>
            <div class="absolute bottom-5 inset-x-6 text-white">
              <div class="text-xs font-bold uppercase tracking-widest text-amber-300">${theme.flag} ${esc(isAr ? theme.nameAr : theme.nameEn)} · ${esc(monthLbl)} · ${num(h.avgC)}</div>
              <h2 class="font-editorial text-3xl sm:text-4xl font-semibold mt-0.5">${esc(cityLbl)}</h2>
            </div>
          </div>
          <div class="p-6 space-y-5">
            <p class="text-sm sm:text-base text-stone-700 leading-relaxed">${esc(bestLbl)}</p>
            <div class="grid grid-cols-3 gap-3 text-center">
              <div class="p-3 rounded-2xl bg-emerald-50 border border-emerald-200"><div class="text-[11px] font-bold text-emerald-800">${t('bLow')}</div><div class="text-sm font-bold text-stone-900 mt-0.5">${fmtMoney(lowEst)}</div></div>
              <div class="p-3 rounded-2xl bg-amber-50 border border-amber-200"><div class="text-[11px] font-bold text-amber-800">${t('bMid')}</div><div class="text-sm font-bold text-stone-900 mt-0.5">${fmtMoney(midEst)}</div></div>
              <div class="p-3 rounded-2xl bg-orange-50 border border-orange-200"><div class="text-[11px] font-bold text-[#B8502D]">${t('bHigh')}</div><div class="text-sm font-bold text-stone-900 mt-0.5">${fmtMoney(highEst)}</div></div>
            </div>
            <div class="px-4 py-3 rounded-2xl bg-amber-50/80 border border-amber-200 text-xs text-amber-950 leading-relaxed">
              <span class="font-bold text-amber-800">🎬 ${isAr ? 'نصيحة المخرج:' : 'Director’s Cue:'}</span> ${esc(getDirectorCue('Touristic', h.city, isAr))}
            </div>
            <div class="text-xs text-stone-500">${isAr ? `واي فاي للعمل عن بُعد: ${num(h.wifi)} · الرفقة: ${esc(getPartySummary())}` : `Remote Work Wi-Fi: ${esc(h.wifi)} · Party: ${esc(getPartySummary())}`}</div>
            <div class="flex flex-wrap gap-2 pt-1">
              <a href="https://www.booking.com/searchresults.html?ss=${q}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full bg-stone-900 text-white text-xs font-semibold">${t('stayBooking')}</a>
              <a href="https://www.google.com/travel/hotels?q=${q}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-semibold">${t('stayHotels')}</a>
              <a href="https://www.google.com/travel/flights?q=${encodeURIComponent(`Flights from Cairo to ${h.city} ${theme.nameEn}`)}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-semibold">${isAr ? 'بحث الطيران ↗' : 'Search Flights ↗'}</a>
              <a href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener" class="px-4 py-2.5 rounded-full border border-stone-300 bg-white text-stone-800 text-xs font-semibold">${t('gmapsOpen')}</a>
            </div>
          </div>
        </div>
      `;
      m.classList.remove('hidden');
      m.classList.add('flex');
    },
    toggleLang() { state.lang = state.lang === 'ar' ? 'en' : 'ar'; saveState(); render(); },
    setCurrency(c) { state.currency = c; saveState(); render(); },
    setBudgetTier(t) { state.budgetTier = t; state.openFilterMenu = null; saveState(); render(); },
    setTimeframe(tf) { state.timeframe = tf; state.openFilterMenu = null; saveState(); render(); },
    setCustomDates(from, to) {
      if (from) state.customFrom = from;
      if (to) state.customTo = to;
      if (state.customFrom && state.customTo && state.customTo < state.customFrom) {
        state.customTo = state.customFrom;
      }
      saveState();
      render();
    },
    setTripDates(from, to) {
      const ep = getEpisode(state.selectedEpisodeId);
      const cur = getTripDates(ep);
      state.timeframe = 'custom';
      state.customFrom = from || cur.checkin;
      state.customTo = to || cur.checkout;
      if (state.customTo < state.customFrom) state.customTo = state.customFrom;
      const diff = Math.max(1, Math.round((new Date(state.customTo + 'T00:00:00') - new Date(state.customFrom + 'T00:00:00')) / 86400000));
      state.nightsPerTrip = diff;
      saveState();
      render();
    },
    setNights(n) { state.nightsPerTrip = n; state.openFilterMenu = null; saveState(); render(); },
    setTravelMode(m) { state.travelMode = m; state.openFilterMenu = null; saveState(); render(); },
    setScopeMode(s) { state.scopeMode = s; state.openFilterMenu = null; saveState(); render(); },
    setResidency(r) { state.residency = r; state.openFilterMenu = null; saveState(); render(); },
    setNationality(n) { state.nationality = n; saveState(); render(); },
    toggleMap() { state.showMap = !state.showMap; saveState(); render(); },
    toggleParty(key) {
      state.party[key] = !state.party[key];
      if (key === 'solo' && state.party.solo) state.party.couple = false;
      if (key === 'couple' && state.party.couple) state.party.solo = false;
      saveState();
      render();
    },
    setPartyDetail(key, val) {
      state.party[key] = val;
      saveState();
      render();
    },
    setChildrenCount(count) {
      const cc = Math.max(1, Math.min(6, Number(count || 1)));
      const prev = Array.isArray(state.party.childrenAges) ? state.party.childrenAges : [6, 10];
      state.party.childrenCount = cc;
      state.party.childrenAges = Array.from({ length: cc }, (_, i) => Number(prev[i] ?? Math.min(16, 4 + i * 3)));
      saveState();
      render();
    },
    setChildAge(idx, age) {
      const cc = Math.max(1, Number(state.party.childrenCount || 2));
      const ages = Array.from({ length: cc }, (_, i) => Number((state.party.childrenAges || [])[i] ?? 8));
      ages[idx] = Math.max(0, Math.min(17, Number(age || 0)));
      state.party.childrenAges = ages;
      saveState();
      render();
    },
    toggleFilterMenu(id) {
      state.openFilterMenu = state.openFilterMenu === id ? null : id;
      state.companionsMenuOpen = state.openFilterMenu === 'companions';
      render();
    },
    toggleCompanionsMenu() {
      this.toggleFilterMenu('companions');
    },
    toggleIntlSwap(epId) { state.swappedEpisodes[epId] = !state.swappedEpisodes[epId]; saveState(); showToast(state.swappedEpisodes[epId] ? 'Swapped to global alternative' : 'Restored Egypt'); render(); },
    setRegionFilter(r) { state.regionFilter = r; render(); },
    setTripTab(t) { state.tripTab = t; saveState(); render(); },
    setGuideCat(c) { state.guideCatFilter = c; render(); },
    setEpisodeStatus(epId, st) { state.episodeStatus[epId] = st; saveState(); showToast(`Marked as ${st}`); render(); },
    togglePlace(id) { state.visitedPlaces[id] = !state.visitedPlaces[id]; saveState(); render(); },
    toggleFind(id) { state.doneFinds = state.doneFinds || {}; state.doneFinds[id] = !state.doneFinds[id]; saveState(); render(); },
    addCustomFind(ev, epId, kind) {
      ev.preventDefault();
      const text = ev.target.text.value.trim();
      if (!text) return;
      state.customFinds = state.customFinds || {};
      const entry = state.customFinds[epId] || { tryList: [], souvenirs: [] };
      entry[kind] = [...(entry[kind] || []), { id: 'cf-' + Date.now(), en: text, ar: text }];
      state.customFinds[epId] = entry;
      saveState();
      showToast(state.lang === 'ar' ? 'تمت الإضافة' : 'Added');
      render();
    },
    toggleFood(id) { const curr = state.triedFood[id] || { tried: false, note: '' }; state.triedFood[id] = { ...curr, tried: !curr.tried }; saveState(); render(); },
    saveFoodNote(id, note) { const curr = state.triedFood[id] || { tried: true, note: '' }; state.triedFood[id] = { ...curr, tried: true, note }; saveState(); showToast('Saved'); },
    addCustomPlace(ev, epId) { ev.preventDefault(); const f = ev.target; const list = state.customPlaces[epId] || []; list.push({ id: 'cp-' + Date.now(), name: f.name.value.trim(), cat: f.cat.value, tip: f.tip.value.trim() || 'Added stop.' }); state.customPlaces[epId] = list; saveState(); showToast('Added'); render(); },
    addCustomFood(ev, epId) { ev.preventDefault(); const f = ev.target; const list = state.customFood[epId] || []; const id = 'cf-' + Date.now(); list.push({ id, name: f.name.value.trim(), dish: f.dish.value.trim(), partner: false, note: f.note.value.trim() || 'Logged.' }); state.customFood[epId] = list; state.triedFood[id] = { tried: true, note: '' }; saveState(); showToast('Logged'); render(); },
    async addBooking(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const list = state.bookings[epId] || [];
      const file = f.ticketFile?.files?.[0];
      let fileId = '';
      let fileName = '';
      if (file) {
        const dataUrl = file.type.startsWith('image/') ? await compressImageFile(file) : await readFileAsDataUrl(file);
        fileId = 'tk-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
        fileName = file.name;
        const item = { id: fileId, episodeId: epId, category: 'Ticket', caption: `${f.title.value.trim()} (${file.name})`, date: f.date.value || new Date().toISOString().slice(0, 10), dataUrl, mime: file.type || 'application/octet-stream', isTicketDoc: !file.type.startsWith('image/') };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      const cloudUrl = (f.cloudUrl?.value || '').trim();
      list.push({ id: 'bk-' + Date.now(), type: f.type.value, title: f.title.value.trim(), ref: f.ref.value.trim(), date: f.date.value, costEgp: Number(f.costEgp.value || 0), fileId, fileName, cloudUrl });
      state.bookings[epId] = list;
      saveState();
      showToast(state.lang === 'ar' ? 'تم حفظ التذكرة والحجز' : 'Booking & ticket saved');
      render();
    },
    openTicketFile(fileId) {
      const p = photos.find((x) => x.id === fileId);
      if (!p) { showToast('Ticket file not found'); return; }
      if (!p.isTicketDoc && String(p.dataUrl || '').startsWith('data:image/')) {
        this.openLightbox(fileId);
        return;
      }
      const w = window.open();
      if (w) {
        w.document.write(`<iframe src="${p.dataUrl}" style="border:0;width:100vw;height:100vh;margin:0;"></iframe>`);
      } else {
        const a = document.createElement('a'); a.href = p.dataUrl; a.download = p.caption || 'ticket.pdf'; a.click();
      }
    },
    deleteBooking(epId, bkId) {
      const list = state.bookings[epId] || [];
      const target = list.find((b) => b.id === bkId);
      if (target) {
        state.trash = [{ trashId: 'tr-' + Date.now(), kind: 'booking', epId, title: target.title, deletedAt: new Date().toISOString().slice(0, 10), payload: target }, ...(state.trash || [])];
      }
      state.bookings[epId] = list.filter((b) => b.id !== bkId);
      saveState();
      showToast(state.lang === 'ar' ? 'تم النقل إلى سلة المحذوفات' : 'Moved to Trash');
      render();
    },
    saveEpisodeNote(epId, val) { state.episodeNotes[epId] = val; saveState(); showToast(state.lang === 'ar' ? 'تم حفظ القصة' : 'Story saved'); },
    togglePacked(itemId) {
      state.packedItems = state.packedItems || {};
      state.packedItems[itemId] = !state.packedItems[itemId];
      saveState();
      render();
    },
    addCustomPacking(ev, epId) {
      ev.preventDefault();
      const val = (ev.target.text?.value || '').trim();
      if (!val) return;
      state.customPacking = state.customPacking || {};
      const list = state.customPacking[epId] || [];
      list.push({ id: `pk-c-${Date.now()}`, cat: state.lang === 'ar' ? 'إضافتي' : 'Custom', en: val, ar: val });
      state.customPacking[epId] = list;
      ev.target.reset();
      saveState();
      showToast(state.lang === 'ar' ? 'تمت الإضافة لقائمة الشنطة' : 'Added to packing list');
      render();
    },
    _voiceRec: null,
    toggleVoiceJournal(epId) {
      const btn = document.getElementById('voiceJournalBtn');
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        showToast(state.lang === 'ar' ? 'المتصفح لا يدعم الإملاء الصوتي — جرب Chrome أو Safari' : 'Voice dictation requires Chrome or Safari.');
        return;
      }
      if (this._voiceRec) {
        try { this._voiceRec.stop(); } catch {}
        this._voiceRec = null;
        if (btn) btn.textContent = state.lang === 'ar' ? '🎙️ احكِ بصوتك' : '🎙️ Speak';
        return;
      }
      const rec = new SR();
      rec.lang = state.lang === 'ar' ? 'ar-EG' : 'en-US';
      rec.continuous = true;
      rec.interimResults = false;
      this._voiceRec = rec;
      if (btn) btn.textContent = state.lang === 'ar' ? '⏹️ إيقاف...' : '⏹️ Listening...';
      rec.onresult = (e) => {
        let chunk = '';
        for (let i = e.resultIndex; i < e.results.length; i++) {
          if (e.results[i].isFinal) chunk += e.results[i][0].transcript + ' ';
        }
        chunk = chunk.trim();
        if (!chunk) return;
        const cur = (state.episodeNotes[epId] || '').trim();
        state.episodeNotes[epId] = cur ? `${cur} ${chunk}` : chunk;
        saveState();
        const box = document.getElementById('chapterStoryBox');
        if (box) box.value = state.episodeNotes[epId];
      };
      rec.onerror = () => {
        this._voiceRec = null;
        if (btn) btn.textContent = state.lang === 'ar' ? '🎙️ احكِ بصوتك' : '🎙️ Speak';
      };
      rec.onend = () => {
        this._voiceRec = null;
        if (btn) btn.textContent = state.lang === 'ar' ? '🎙️ احكِ بصوتك' : '🎙️ Speak';
        showToast(state.lang === 'ar' ? 'تم حفظ القصة الصوتية' : 'Voice memory saved');
      };
      rec.start();
    },
    setSplitCount(n) { state.splitCount = Math.max(1, Math.min(20, Number(n || 1))); saveState(); render(); },
    appendStoryPrompt(epId, promptText) {
      const cur = (state.episodeNotes[epId] || '').trim();
      state.episodeNotes[epId] = cur ? `${cur}\n\n${promptText} ` : `${promptText} `;
      saveState();
      render();
      const box = document.getElementById('chapterStoryBox');
      if (box) { box.focus(); box.selectionStart = box.selectionEnd = box.value.length; }
    },
    draftChapterStory(epId) {
      const ep = getEpisode(epId);
      const lbl = epLabel(ep);
      const city = lbl.gov.split('(')[0].trim();
      const visited = getEpisodePlaces(ep).filter((p) => state.visitedPlaces[p.id]).map((p) => locPlace(ep.id, p).name);
      const dishes = getEpisodeFood(ep).filter((f) => state.triedFood[f.id]).map((f) => locFood(ep.id, f).dish);
      const party = getPartySummary();
      const draft = state.lang === 'ar'
        ? `في ${lbl.month}، سافرنا إلى ${city} (${party}) في أجواء مثالية (${num(ep.climate.avgC)}). ${visited.length ? `استمتعنا بزيارة ${visited.slice(0, 3).join(' و')}. ` : ''}${dishes.length ? `وكان من أجمل اللحظات تذوق ${dishes.slice(0, 2).join(' و')}. ` : ''}فصل لا يُنسى من حكايتنا في ٢٠٢٧.`
        : `In ${lbl.month}, we roamed ${city} (${party}) during its finest season (${ep.climate.avgC}). ${visited.length ? `Highlights included ${visited.slice(0, 3).join(', ')}. ` : ''}${dishes.length ? `We couldn't get enough of ${dishes.slice(0, 2).join(' and ')}. ` : ''}A chapter worth reliving for years to come.`;
      state.episodeNotes[epId] = draft;
      saveState();
      showToast(state.lang === 'ar' ? 'تم إنشاء مسودة القصة' : 'Chapter story drafted');
      render();
    },
    async shareTripLink(epId) {
      const ep = getEpisode(epId);
      const lbl = epLabel(ep);
      const d = getTripDates(ep);
      const url = `${window.location.origin}/?trip=${encodeURIComponent(ep.id)}&from=${encodeURIComponent(d.checkin)}&to=${encodeURIComponent(d.checkout)}`;
      const title = `roamd · ${lbl.gov} (${lbl.month})`;
      const text = state.lang === 'ar' ? `شوف خطة رحلتنا لـ ${lbl.gov} على roamd:` : `Check out our seasonal trip plan for ${lbl.gov} on roamd:`;
      if (navigator.share) {
        try { await navigator.share({ title, text, url }); return; } catch {}
      }
      try {
        await navigator.clipboard.writeText(url);
        showToast(state.lang === 'ar' ? 'تم نسخ رابط الرحلة للمشاركة' : 'Shareable trip link copied');
      } catch {
        showToast(url);
      }
    },
    async uploadPhoto(ev, epId) {
      ev.preventDefault(); const f = ev.target; const files = Array.from(f.file.files || []); if (!files.length) return;
      for (const file of files) { const dataUrl = await compressImageFile(file); const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: epId, category: f.category.value, caption: f.caption.value.trim() || file.name.replace(/\.[^.]+$/, ''), date: new Date().toISOString().slice(0, 10), dataUrl }; await idbPutPhoto(item); photos.unshift(item); }
      f.reset(); showToast(`Saved ${files.length} item${files.length > 1 ? 's' : ''}`); render();
    },
    async uploadForPlace(ev, epId, placeId, placeName, cat) {
      const files = Array.from(ev.target.files || []); if (!files.length) return;
      for (const file of files) { const dataUrl = await compressImageFile(file); const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: epId, placeId, category: cat || 'Attraction', caption: placeName, date: new Date().toISOString().slice(0, 10), dataUrl }; await idbPutPhoto(item); photos.unshift(item); }
      state.visitedPlaces[placeId] = true; saveState(); showToast(`Saved to ${placeName}`); render();
    },
    async deletePhoto(id) { await idbDeletePhoto(id); photos = photos.filter((p) => p.id !== id); showToast('Removed'); render(); },
    setVaultSearch(v) { state.vaultSearch = v; render(); },
    setVaultEpisode(v) { state.vaultEpisodeFilter = v; render(); },
    setVaultCat(v) { state.vaultCatFilter = v; render(); },
    togglePastTripForm() { state.showPastTripForm = !state.showPastTripForm; render(); },
    async quickUploadFiles(ev, epId) {
      const files = Array.from(ev.target.files || []);
      if (!files.length) return;
      const cat = document.getElementById('curUploadCat')?.value || 'Attraction';
      for (const file of files) {
        const dataUrl = await compressImageFile(file);
        const fileDate = file.lastModified ? new Date(file.lastModified).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10);
        const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: epId, category: cat, caption: file.name.replace(/\.[^.]+$/, ''), date: fileDate, dataUrl };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      ev.target.value = '';
      showToast(state.lang === 'ar' ? `تم حفظ ${num(files.length)} صورة` : `Saved ${files.length} photo${files.length > 1 ? 's' : ''}`);
      render();
    },
    async importDrivePhotos(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const urls = parseDriveImageUrls(f.driveLinks?.value || '');
      if (!urls.length) {
        showToast(state.lang === 'ar' ? 'الصق رابط صورة صالح من Google Drive' : 'Paste a valid Google Drive photo link');
        return;
      }
      const cat = document.getElementById('curUploadCat')?.value || 'Attraction';
      const cap = (f.caption?.value || '').trim();
      for (let i = 0; i < urls.length; i++) {
        const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: epId, category: cat, caption: cap || `Google Drive #${i + 1}`, date: new Date().toISOString().slice(0, 10), dataUrl: urls[i] };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      f.reset();
      showToast(state.lang === 'ar' ? `تم استيراد ${num(urls.length)} صورة من Drive` : `Imported ${urls.length} photo${urls.length > 1 ? 's' : ''} from Google Drive`);
      render();
    },
    async addPastTrip(ev) {
      ev.preventDefault();
      const f = ev.target;
      const files = Array.from(f.files?.files || []);
      const driveUrls = parseDriveImageUrls(f.driveLinks?.value || '');
      if (!files.length && !driveUrls.length) {
        showToast(state.lang === 'ar' ? 'اختر صور من الموبايل أو الصق روابط Google Drive' : 'Pick photos from your gallery or paste Google Drive links');
        return;
      }
      const title = f.title.value.trim();
      const location = f.location.value.trim();
      const manualDate = f.date.value;
      const firstDate = manualDate || (files[0]?.lastModified ? new Date(files[0].lastModified).toISOString().slice(0, 10) : new Date().toISOString().slice(0, 10));
      const tripId = 'past-' + Date.now();
      state.pastTrips = [{ id: tripId, title, location, date: firstDate }, ...(state.pastTrips || [])];
      for (const file of files) {
        const dataUrl = await compressImageFile(file);
        const fileDate = manualDate || (file.lastModified ? new Date(file.lastModified).toISOString().slice(0, 10) : firstDate);
        const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: tripId, category: 'Past Trip', location, caption: `${title} · ${file.name.replace(/\.[^.]+$/, '')}`, date: fileDate, dataUrl };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      for (let i = 0; i < driveUrls.length; i++) {
        const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: tripId, category: 'Past Trip', location, caption: `${title} · Drive #${i + 1}`, date: firstDate, dataUrl: driveUrls[i] };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      const total = files.length + driveUrls.length;
      state.showPastTripForm = false;
      saveState();
      showToast(state.lang === 'ar' ? `تم حفظ رحلة "${title}" (${num(total)} صورة)` : `Archived "${title}" (${total} item${total > 1 ? 's' : ''})`);
      render();
    },
    selectStudioEpisode(epId) { state.selectedEpisodeId = epId; state.studioCampaign = 'destination'; state.studioCalendarPostId = null; saveState(); render(); },
    selectStudioCampaign(cid) { state.studioCampaign = cid; state.studioCalendarPostId = null; saveState(); render(); },
    selectCalendarPost(postId) {
      state.studioCalendarPostId = postId;
      saveState();
      render();
      this.openCalendarPreviewModal(postId);
    },
    openCalendarPreviewModal(postId) {
      const m = document.getElementById('lightboxModal');
      if (!m) return;
      state.studioCalendarPostId = postId;
      const d = getStudioPostData();
      const isAr = d.isAr;
      const done = !!(state.studioPostedMap && state.studioPostedMap[postId]);
      m.innerHTML = `
        <div class="max-w-5xl w-full max-h-[92vh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-stone-200 p-5 sm:p-7 space-y-5">
          <div class="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-stone-200">
            <div>
              <div class="text-xs font-bold uppercase tracking-[0.18em] text-theme-accent">${esc(d.dateLabel || d.kicker)}</div>
              <h2 class="font-editorial text-2xl sm:text-3xl font-semibold text-stone-900 mt-0.5">${esc(d.headline)}</h2>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <div class="inline-flex p-1 rounded-full bg-stone-100 border border-stone-200 text-[11px] font-semibold">
                ${[
                  ['editorial', isAr ? 'غلاف مجلة' : 'Editorial Cover'],
                  ['cinema', isAr ? 'فيلم ٣٥مم' : '35mm Cinema'],
                  ['glass', isAr ? 'بطاقة زجاجية' : 'Glass Card'],
                ]
                  .map(([k, lblStyle]) => `<button type="button" onclick="Roamd.setStudioLayout('${k}'); Roamd.openCalendarPreviewModal('${postId}')" class="px-2.5 py-1 rounded-full cursor-pointer ${(state.studioLayout || 'editorial') === k ? 'bg-amber-400 text-stone-950 font-bold' : 'text-stone-600'}">${lblStyle}</button>`)
                  .join('')}
              </div>
              <button type="button" onclick="Roamd.toggleCalendarPosted('${postId}'); Roamd.openCalendarPreviewModal('${postId}')" class="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer border ${done ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-stone-700 border-stone-300'}">${done ? (isAr ? 'تم النشر ✓' : 'Posted ✓') : (isAr ? 'تحديد كمنشور' : 'Mark Posted')}</button>
              <button type="button" onclick="Roamd.closeLightbox()" class="w-9 h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-base cursor-pointer">✕</button>
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div class="rounded-2xl border border-teal-200 p-4 flex flex-col gap-3 bg-teal-50/20">
              <div class="flex items-center justify-between"><span class="text-xs font-bold text-stone-900">💬 ${isAr ? 'واتساب (9:16)' : 'WhatsApp (9:16)'}</span></div>
              <div class="max-w-[190px] mx-auto w-full">${renderStudioPreviewCard(d, 'aspect-[9/16]', '2160×3840')}</div>
              <textarea id="modalCalWa" rows="4" class="w-full p-2.5 rounded-xl bg-white border border-teal-200 text-[11px] leading-relaxed text-stone-800 outline-none">${esc(d.waMsg)}</textarea>
              <div class="flex flex-wrap gap-1.5 mt-auto">
                <button type="button" onclick="Roamd.copyText('modalCalWa')" class="px-2.5 py-1 rounded-full bg-stone-100 text-[11px] font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
                <a href="https://wa.me/?text=${encodeURIComponent(d.waMsg)}" target="_blank" rel="noopener" class="px-3 py-1 rounded-full bg-theme-secondary text-white text-[11px] font-semibold">${isAr ? 'إرسال ↗' : 'Send ↗'}</a>
                <button type="button" onclick="Roamd.downloadPromoGraphic('${d.ep.id}', 'vertical')" class="px-2.5 py-1 rounded-full border border-stone-300 text-[11px] font-semibold cursor-pointer">PNG ↓</button>
              </div>
            </div>

            <div class="rounded-2xl border border-stone-200 p-4 flex flex-col gap-3 bg-stone-50/40">
              <div class="flex items-center justify-between"><span class="text-xs font-bold text-stone-900">📸 ${isAr ? 'إنستغرام (1:1)' : 'Instagram (1:1)'}</span></div>
              ${renderStudioPreviewCard(d, 'aspect-square', '2160×2160')}
              <textarea id="modalCalIg" rows="4" class="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-[11px] leading-relaxed text-stone-800 outline-none">${esc(d.igPost)}</textarea>
              <div class="flex flex-wrap gap-1.5 mt-auto">
                <button type="button" onclick="Roamd.copyText('modalCalIg')" class="px-2.5 py-1 rounded-full bg-stone-100 text-[11px] font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
                <button type="button" onclick="Roamd.publishStudioPost('instagram', 'modalCalIg', 'square')" class="px-3 py-1 rounded-full bg-gradient-to-r from-pink-600 to-amber-500 text-white text-[11px] font-semibold cursor-pointer">${isAr ? 'نشر / مشاركة ↗' : 'Publish ↗'}</button>
                <button type="button" onclick="Roamd.downloadPromoGraphic('${d.ep.id}', 'square')" class="px-2.5 py-1 rounded-full border border-stone-300 text-[11px] font-semibold cursor-pointer">PNG ↓</button>
              </div>
            </div>

            <div class="rounded-2xl border border-stone-200 p-4 flex flex-col gap-3 bg-stone-50/40">
              <div class="flex items-center justify-between"><span class="text-xs font-bold text-stone-900">📘 ${isAr ? 'فيسبوك (1.91:1)' : 'Facebook (1.91:1)'}</span></div>
              ${renderStudioPreviewCard(d, 'aspect-[191/100]', '2400×1260')}
              <textarea id="modalCalFb" rows="6" class="w-full p-2.5 rounded-xl bg-white border border-stone-200 text-[11px] leading-relaxed text-stone-800 outline-none">${esc(d.fbPost)}</textarea>
              <div class="flex flex-wrap gap-1.5 mt-auto">
                <button type="button" onclick="Roamd.copyText('modalCalFb')" class="px-2.5 py-1 rounded-full bg-stone-100 text-[11px] font-semibold cursor-pointer">${isAr ? 'نسخ' : 'Copy'}</button>
                <button type="button" onclick="Roamd.publishStudioPost('facebook', 'modalCalFb', 'landscape')" class="px-3 py-1 rounded-full bg-blue-600 text-white text-[11px] font-semibold cursor-pointer">${isAr ? 'نشر ↗' : 'Publish ↗'}</button>
                <button type="button" onclick="Roamd.downloadPromoGraphic('${d.ep.id}', 'landscape')" class="px-2.5 py-1 rounded-full border border-stone-300 text-[11px] font-semibold cursor-pointer">PNG ↓</button>
              </div>
            </div>
          </div>
        </div>
      `;
      m.classList.remove('hidden');
      m.classList.add('flex');
    },
    setStudioCalMonth(m) { state.studioCalMonth = m; saveState(); render(); },
    setStudioCalPillar(p) { state.studioCalPillar = p; saveState(); render(); },
    toggleCalendarPosted(postId) {
      state.studioPostedMap = state.studioPostedMap || {};
      state.studioPostedMap[postId] = !state.studioPostedMap[postId];
      saveState();
      render();
    },
    setStudioLayout(l) { state.studioLayout = l; saveState(); render(); },
    setStudioMode(m) { state.studioMode = m; saveState(); render(); },
    async _renderPromoCanvas(epId, sizeKey) {
      const d = getStudioPostData();
      // Ultra-crisp 2× Retina / 4K export resolutions
      const dims = sizeKey === 'vertical' ? [2160, 3840] : sizeKey === 'landscape' ? [2400, 1260] : [2160, 2160];
      const [w, h] = dims;
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      const img = new Image();
      img.crossOrigin = 'anonymous';
      await new Promise((res) => { img.onload = res; img.onerror = res; img.src = d.photo; });
      if (img.naturalWidth) {
        const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
      } else {
        ctx.fillStyle = '#141210';
        ctx.fillRect(0, 0, w, h);
      }
      const grad = ctx.createLinearGradient(0, 0, 0, h);
      grad.addColorStop(0, 'rgba(12,10,9,0.58)');
      grad.addColorStop(0.45, 'rgba(12,10,9,0.20)');
      grad.addColorStop(1, 'rgba(12,10,9,0.92)');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const layoutStyle = state.studioLayout || 'editorial';
      if (layoutStyle === 'editorial') {
        const inset = Math.round(w * 0.032);
        ctx.strokeStyle = 'rgba(253,230,138,0.38)';
        ctx.lineWidth = Math.max(3, Math.round(w * 0.002));
        ctx.beginPath();
        ctx.roundRect(inset, inset, w - inset * 2, h - inset * 2, Math.round(w * 0.02));
        ctx.stroke();
      } else if (layoutStyle === 'cinema') {
        const barH = Math.round(h * 0.055);
        ctx.fillStyle = '#141210';
        ctx.fillRect(0, 0, w, barH);
        ctx.fillRect(0, h - Math.round(h * 0.09), w, Math.round(h * 0.09));
        ctx.fillStyle = 'rgba(245,158,11,0.85)';
        ctx.font = `700 ${Math.round(w * 0.015)}px monospace`;
        ctx.textAlign = 'left';
        ctx.fillText(`ROAMD 35MM · ${d.ep ? String(d.ep.episode).padStart(2, '0') + 'A' : 'PRO'}`, Math.round(w * 0.05), Math.round(barH * 0.65));
      } else if (layoutStyle === 'glass') {
        const cardH = Math.round(h * (sizeKey === 'landscape' ? 0.44 : 0.36));
        const cardX = Math.round(w * 0.045);
        const cardY = h - cardH - Math.round(h * 0.035);
        ctx.fillStyle = 'rgba(12,10,9,0.62)';
        ctx.strokeStyle = 'rgba(255,255,255,0.22)';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, w - cardX * 2, cardH, Math.round(w * 0.028));
        ctx.fill();
        ctx.stroke();
      }

      const isAr = d.isAr;
      const pad = Math.round(w * 0.065);
      const fontSans = isAr ? '"IBM Plex Sans Arabic", sans-serif' : '"DM Sans", sans-serif';
      const fontEd = isAr ? '"IBM Plex Sans Arabic", sans-serif' : '"Cormorant Garamond", Georgia, serif';
      const anchorX = isAr ? w - pad : pad;

      // Top wordmark + Earth-horizon arc
      ctx.textAlign = isAr ? 'right' : 'left';
      ctx.fillStyle = '#FAF7F2';
      ctx.font = `700 ${Math.round(w * 0.052)}px ${fontSans}`;
      ctx.fillText(isAr ? 'رومـد' : 'roamd', anchorX, pad + Math.round(w * 0.045));
      ctx.strokeStyle = '#F59E0B';
      ctx.lineWidth = Math.max(8, Math.round(w * 0.005));
      ctx.lineCap = 'round';
      ctx.beginPath();
      if (isAr) {
        ctx.moveTo(w - pad - Math.round(w * 0.16), pad + Math.round(w * 0.064));
        ctx.quadraticCurveTo(w - pad - Math.round(w * 0.08), pad + Math.round(w * 0.052), w - pad, pad + Math.round(w * 0.064));
      } else {
        ctx.moveTo(pad, pad + Math.round(w * 0.064));
        ctx.quadraticCurveTo(pad + Math.round(w * 0.08), pad + Math.round(w * 0.052), pad + Math.round(w * 0.16), pad + Math.round(w * 0.064));
      }
      ctx.stroke();

      // Smart word-wrap & auto-fit helper so long titles like "Red Sea (El Gouna & Sahl Hasheesh)" NEVER clip
      const maxTextW = w - pad * 2;
      const wrapLines = (text, maxW, maxLines) => {
        const words = String(text || '').trim().split(/\s+/);
        const lines = [];
        let cur = '';
        for (const word of words) {
          const test = cur ? `${cur} ${word}` : word;
          if (ctx.measureText(test).width <= maxW || !cur) {
            cur = test;
          } else {
            lines.push(cur);
            cur = word;
            if (lines.length === maxLines - 1) break;
          }
        }
        if (cur) {
          const usedCount = lines.join(' ').split(/\s+/).filter(Boolean).length;
          const remaining = words.slice(usedCount).join(' ');
          lines.push(remaining || cur);
        }
        return lines;
      };
      const fitHeadline = (text, startPx, minPx) => {
        let size = startPx;
        let lines = [];
        while (size >= minPx) {
          ctx.font = `600 ${size}px ${fontEd}`;
          if (ctx.measureText(text).width <= maxTextW) return { size, lines: [text] };
          lines = wrapLines(text, maxTextW, 2);
          if (lines.length <= 2 && lines.every((ln) => ctx.measureText(ln).width <= maxTextW)) {
            return { size, lines };
          }
          size -= 4;
        }
        ctx.font = `600 ${minPx}px ${fontEd}`;
        return { size: minPx, lines: wrapLines(text, maxTextW, 2) };
      };

      // Clean separator hairline + bottom bar metrics
      const footY = h - Math.round(h * 0.052);
      const sepY = footY - Math.round(w * 0.044);

      // Compute fitted headline & subline from bottom up so nothing ever collides or clips
      const startHeadPx = Math.round(w * (sizeKey === 'landscape' ? 0.052 : 0.068));
      const minHeadPx = Math.round(w * (sizeKey === 'landscape' ? 0.032 : 0.042));
      const fitted = fitHeadline(d.headline, startHeadPx, minHeadPx);
      const headLineH = Math.round(fitted.size * 1.14);

      let cursorY = sepY - Math.round(w * 0.036);
      if (sizeKey !== 'landscape' && d.subline) {
        const subPx = Math.round(w * 0.023);
        ctx.font = `400 ${subPx}px ${fontSans}`;
        const subLines = wrapLines(d.subline, maxTextW, 2);
        const subLineH = Math.round(subPx * 1.32);
        ctx.fillStyle = 'rgba(250,247,242,0.88)';
        for (let i = subLines.length - 1; i >= 0; i--) {
          ctx.fillText(subLines[i], anchorX, cursorY, maxTextW);
          cursorY -= subLineH;
        }
        cursorY -= Math.round(w * 0.012);
      }

      ctx.fillStyle = '#FFFFFF';
      ctx.font = `600 ${fitted.size}px ${fontEd}`;
      for (let i = fitted.lines.length - 1; i >= 0; i--) {
        ctx.fillText(fitted.lines[i], anchorX, cursorY, maxTextW);
        cursorY -= headLineH;
      }

      const kickerPx = Math.round(w * 0.022);
      ctx.fillStyle = '#FDBA74';
      ctx.font = `700 ${kickerPx}px ${fontSans}`;
      ctx.fillText(d.kicker, anchorX, cursorY - Math.round(w * 0.008), maxTextW);

      // Hairline separator
      ctx.strokeStyle = 'rgba(255,255,255,0.22)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(pad, sepY);
      ctx.lineTo(w - pad, sepY);
      ctx.stroke();

      // Separated bottom bar: Slogan on start side, Amber CTA pill on end side (auto-fitted)
      const pillFontPx = Math.round(w * 0.019);
      ctx.font = `700 ${pillFontPx}px ${fontSans}`;
      const pillTextW = ctx.measureText(d.ctaBadge).width;
      const pillPadX = Math.round(w * 0.024);
      const pillH = Math.round(w * 0.042);
      const pillW = pillTextW + pillPadX * 2;
      const pillX = isAr ? pad : (w - pad - pillW);
      const pillY = footY - Math.round(pillH * 0.72);
      ctx.fillStyle = '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(pillX, pillY, pillW, pillH, pillH / 2);
      ctx.fill();
      ctx.fillStyle = '#141210';
      ctx.textAlign = 'center';
      ctx.fillText(d.ctaBadge, pillX + pillW / 2, pillY + Math.round(pillH * 0.67));

      const sloganMaxW = maxTextW - pillW - Math.round(w * 0.025);
      ctx.textAlign = isAr ? 'right' : 'left';
      ctx.fillStyle = 'rgba(250,247,242,0.92)';
      ctx.font = `500 ${Math.round(w * 0.021)}px ${fontSans}`;
      ctx.fillText(d.slogan, anchorX, footY, Math.max(120, sloganMaxW));

      return { canvas, w, h, slug: d.fileSlug };
    },
    async downloadPromoGraphic(epId, sizeKey) {
      const { canvas, w, h, slug } = await this._renderPromoCanvas(epId, sizeKey);
      const layoutTag = (state.studioLayout || 'editorial') === 'cinema' ? '35mm-cinema' : (state.studioLayout || 'editorial') === 'glass' ? 'glass-card' : 'editorial-cover';
      const langTag = state.lang === 'ar' ? '-ar' : '';
      const filename = `roamd-${slug}-${layoutTag}${langTag}-${sizeKey}-${w}x${h}.png`;
      const blob = await new Promise((res) => canvas.toBlob(res, 'image/png', 1.0));
      if (blob && typeof window.showSaveFilePicker === 'function') {
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: filename,
            types: [{ description: 'PNG Image', accept: { 'image/png': ['.png'] } }],
          });
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
          showToast(state.lang === 'ar' ? `تم حفظ الصورة (${w}×${h}) في المجلد المختار` : `Saved ${w}×${h} PNG to your chosen folder`);
          return;
        } catch (err) {
          if (err && err.name === 'AbortError') return;
        }
      }
      const url = blob ? URL.createObjectURL(blob) : canvas.toDataURL('image/png', 1.0);
      const a = document.createElement('a');
      a.href = url;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      if (blob) setTimeout(() => URL.revokeObjectURL(url), 4000);
      showToast(state.lang === 'ar' ? `تم تحميل ${filename} في مجلد التنزيلات (Downloads)` : `Saved ${filename} to your Downloads folder`);
    },
    async publishStudioPost(platform, textareaId, sizeKey) {
      const el = document.getElementById(textareaId);
      const text = el ? el.value : '';
      try { await navigator.clipboard?.writeText(text); } catch {}
      if (platform === 'facebook') {
        const shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://roamd.web.app')}&quote=${encodeURIComponent(text)}`;
        window.open(shareUrl, '_blank', 'noopener,width=680,height=640');
        showToast(state.lang === 'ar' ? 'تم نسخ النص وفتح نافذة النشر في فيسبوك' : 'Caption copied & Facebook publish window opened');
        return;
      }
      if (platform === 'linkedin') {
        const shareUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent('https://roamd.web.app')}`;
        window.open(shareUrl, '_blank', 'noopener,width=680,height=640');
        showToast(state.lang === 'ar' ? 'تم نسخ النص وفتح لينكدإن للمشاركة' : 'Post copied & LinkedIn share opened');
        return;
      }
      if (platform === 'instagram') {
        const { canvas, w, h, slug } = await this._renderPromoCanvas(state.selectedEpisodeId, sizeKey || 'square');
        const blob = await new Promise((res) => canvas.toBlob(res, 'image/png', 1.0));
        const file = blob ? new File([blob], `roamd-${slug}-${w}x${h}.png`, { type: 'image/png' }) : null;
        if (file && navigator.canShare && navigator.canShare({ files: [file] })) {
          try {
            await navigator.share({ files: [file], title: 'roamd', text });
            showToast(state.lang === 'ar' ? 'تم فتح نافذة المشاركة' : 'Share sheet opened with PNG & caption');
            return;
          } catch {}
        }
        // Desktop fallback: download ultra-HD PNG + copy caption + open Instagram
        const url = canvas.toDataURL('image/png', 1.0);
        const a = document.createElement('a');
        a.href = url;
        a.download = `roamd-${slug}-${w}x${h}.png`;
        document.body.appendChild(a);
        a.click();
        a.remove();
        window.open('https://www.instagram.com/', '_blank', 'noopener');
        showToast(state.lang === 'ar' ? 'تم نسخ النص وتحميل الصورة بدقة 4K وفتح إنستغرام' : 'Caption copied, 4K PNG downloaded & Instagram opened');
      }
    },
    copyText(elId) { const el = document.getElementById(elId); if (el) { navigator.clipboard?.writeText(el.value); showToast('Copied'); } },
    openStaticPhoto(src, caption) {
      const m = document.getElementById('lightboxModal'); if (!m) return;
      m.innerHTML = `<div class="max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl"><div class="relative bg-black flex items-center justify-center max-h-[78vh]"><img src="${src}" class="max-h-[78vh] object-contain" /><button onclick="Roamd.closeLightbox()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white cursor-pointer">✕</button></div><div class="p-4 text-white text-sm font-semibold">${esc(caption)}</div></div>`;
      m.classList.remove('hidden'); m.classList.add('flex');
    },
    scrollGallery(dir) {
      const track = document.getElementById('roamdGalleryTrack');
      if (!track) return;
      const isRtl = document.documentElement.dir === 'rtl';
      const step = Math.max(260, Math.round(track.clientWidth * 0.78));
      track.scrollBy({ left: dir * step * (isRtl ? -1 : 1), behavior: 'smooth' });
    },
    _galleryItems: [],
    _galleryIdx: 0,
    openGalleryLightbox(epId, idx) {
      const ep = getEpisode(epId);
      const lbl = epLabel(ep);
      const epPhotos = getEpisodePhotos(ep.id);
      this._galleryItems = [
        ...getGalleryUrls(ep).map((src, i) => ({ src, caption: `${lbl.gov} · ${num(i + 1)}` })),
        ...epPhotos.map((ph) => ({ src: ph.dataUrl, caption: ph.caption || lbl.gov })),
      ];
      this._galleryIdx = Math.max(0, Math.min(idx || 0, this._galleryItems.length - 1));
      this._renderGalleryLightbox();
    },
    stepGalleryLightbox(delta) {
      if (!this._galleryItems.length) return;
      this._galleryIdx = (this._galleryIdx + delta + this._galleryItems.length) % this._galleryItems.length;
      this._renderGalleryLightbox();
    },
    _renderGalleryLightbox() {
      const m = document.getElementById('lightboxModal');
      const item = this._galleryItems[this._galleryIdx];
      if (!m || !item) return;
      m.innerHTML = `
        <div id="roamdLightboxCard" class="max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl select-none" style="touch-action: pan-y;">
          <div class="relative bg-black w-full aspect-[16/10] max-h-[72vh] overflow-hidden">
            <img src="${item.src}" draggable="false" class="w-full h-full object-cover object-center pointer-events-none" />
            <button onclick="Roamd.closeLightbox()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/65 text-white cursor-pointer">✕</button>
            ${
              this._galleryItems.length > 1
                ? `<button onclick="Roamd.stepGalleryLightbox(-1)" aria-label="Previous" class="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white text-2xl flex items-center justify-center cursor-pointer">‹</button>
                   <button onclick="Roamd.stepGalleryLightbox(1)" aria-label="Next" class="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-black/60 hover:bg-black/80 text-white text-2xl flex items-center justify-center cursor-pointer">›</button>`
                : ''
            }
          </div>
          <div class="p-4 flex items-center justify-between text-white text-sm">
            <span class="font-semibold">${esc(item.caption)}</span>
            <span class="text-stone-400 text-xs">${num(this._galleryIdx + 1)} / ${num(this._galleryItems.length)} · ${state.lang === 'ar' ? 'اسحب للتنقل' : 'Swipe to browse'}</span>
          </div>
        </div>
      `;
      m.classList.remove('hidden');
      m.classList.add('flex');
      const card = document.getElementById('roamdLightboxCard');
      if (card) bindSwipeSurface(card, () => this.stepGalleryLightbox(1), () => this.stepGalleryLightbox(-1));
    },
    openLightbox(photoId) {
      const p = photos.find((x) => x.id === photoId); const m = document.getElementById('lightboxModal'); if (!p || !m) return;
      const ep = getEpisode(p.episodeId);
      m.innerHTML = `<div class="max-w-4xl w-full bg-stone-900 rounded-3xl overflow-hidden shadow-2xl"><div class="relative bg-black flex items-center justify-center max-h-[75vh]"><img src="${p.dataUrl}" class="max-h-[75vh] object-contain" /><button onclick="Roamd.closeLightbox()" class="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/60 text-white cursor-pointer">✕</button></div><div class="p-5 flex items-center justify-between text-white"><div><div class="text-xs text-orange-300 font-medium">${esc(epLabel(ep).month)} · ${esc(p.category)}</div><div class="text-base font-semibold mt-0.5">${esc(p.caption)}</div></div><div class="text-xs text-stone-400">${esc(p.date)}</div></div></div>`;
      m.classList.remove('hidden'); m.classList.add('flex');
    },
    closeLightbox() { const m = document.getElementById('lightboxModal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } },
    openSignIn(authTab = 'signin') {
      const m = document.getElementById('lightboxModal'); if (!m) return;
      const isFounder = (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL;
      const isSignUp = authTab === 'signup';
      m.innerHTML = `
        <div class="max-w-md w-full bg-white rounded-3xl p-7 space-y-5 shadow-2xl">
          <div class="flex items-center justify-between">${renderLogo(false)}<button onclick="Roamd.closeLightbox()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-600 cursor-pointer">✕</button></div>
          ${
            state.userEmail
              ? `<div class="space-y-4">
                  <div class="p-4 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between">
                    <div>
                      <div class="text-sm font-semibold text-stone-900">${isFounder ? t('founder') : (state.lang === 'ar' ? 'مسافر مسجل' : 'Traveler Account')}</div>
                      <div class="text-xs text-stone-500">${esc(state.userEmail)}</div>
                    </div>
                    <button onclick="Roamd.signOut()" class="text-xs font-semibold text-rose-700 hover:underline cursor-pointer">${t('signOut')}</button>
                  </div>
                  <form onsubmit="Roamd.changePassword(event)" class="space-y-3">
                    <div class="text-xs font-semibold uppercase tracking-wider text-stone-400">${state.lang === 'ar' ? 'تغيير كلمة المرور' : 'Update Password'}</div>
                    <input name="newPassword" type="password" minlength="6" required placeholder="${state.lang === 'ar' ? 'كلمة مرور جديدة (٦ أحرف على الأقل)' : 'New password (min 6 chars)'}" class="w-full px-4 py-2.5 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                    <div id="pwdMsg" class="text-xs font-medium hidden"></div>
                    <div class="flex gap-2">
                      <button type="submit" class="flex-1 py-2.5 rounded-full bg-stone-900 text-white text-sm font-semibold cursor-pointer">${state.lang === 'ar' ? 'تحديث' : 'Update'}</button>
                      <button type="button" onclick="Roamd.sendResetEmail()" class="px-4 py-2.5 rounded-full bg-stone-100 text-stone-700 text-sm font-medium cursor-pointer">${state.lang === 'ar' ? 'إرسال رابط' : 'Email Reset'}</button>
                    </div>
                  </form>
                </div>`
              : `<div class="space-y-4">
                  <p class="text-sm text-stone-500">${t('signInDesc')}</p>
                  <div class="grid grid-cols-1 gap-2.5">
                    <button type="button" onclick="Roamd.signInWithProvider('google')" class="w-full py-2.5 px-4 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-900 text-sm font-semibold flex items-center justify-center gap-2.5 cursor-pointer transition-colors">
                      <svg class="w-4 h-4" viewBox="0 0 24 24"><path fill="#4285F4" d="M23.7 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.6c-.3 1.5-1.1 2.8-2.4 3.6v3h3.9c2.3-2.1 3.6-5.2 3.6-8.8z"/><path fill="#34A853" d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.2 0-5.8-2.1-6.8-5H1.2v3.1C3.2 21.3 7.3 24 12 24z"/><path fill="#FBBC05" d="M5.2 14.3c-.2-.7-.4-1.5-.4-2.3s.1-1.6.4-2.3V6.6H1.2C.4 8.2 0 10.1 0 12s.4 3.8 1.2 5.4l4-3.1z"/><path fill="#EA4335" d="M12 4.8c1.8 0 3.4.6 4.6 1.8l3.5-3.5C18 1.1 15.2 0 12 0 7.3 0 3.2 2.7 1.2 6.6l4 3.1c1-2.9 3.6-4.9 6.8-4.9z"/></svg>
                      <span>${t('continueGoogle')}</span>
                    </button>
                  </div>
                  <div class="flex items-center gap-3 text-xs text-stone-400">
                    <span class="flex-1 h-px bg-stone-200"></span>
                    <span>${t('orEmail')}</span>
                    <span class="flex-1 h-px bg-stone-200"></span>
                  </div>
                  <div class="grid grid-cols-2 p-1 rounded-full bg-stone-100 text-xs font-semibold">
                    <button type="button" onclick="Roamd.openSignIn('signin')" class="py-1.5 rounded-full cursor-pointer ${!isSignUp ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'}">${t('signIn')}</button>
                    <button type="button" onclick="Roamd.openSignIn('signup')" class="py-1.5 rounded-full cursor-pointer ${isSignUp ? 'bg-white text-stone-900 shadow-xs' : 'text-stone-500'}">${t('signUp')}</button>
                  </div>
                  <form onsubmit="Roamd.submitSignIn(event, ${isSignUp})" class="space-y-3">
                    <input name="email" type="email" required placeholder="${t('emailPh')}" class="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                    <input name="password" type="password" minlength="6" required placeholder="${t('passwordPh')}" class="w-full px-4 py-3 rounded-xl border border-stone-200 text-sm outline-none focus:border-theme-accent" />
                    <div id="signInErr" class="text-xs font-medium text-rose-600 hidden"></div>
                    <button type="submit" class="w-full py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold cursor-pointer">${isSignUp ? t('signUp') : t('signIn')}</button>
                  </form>
                </div>`
          }
        </div>
      `;
      m.classList.remove('hidden'); m.classList.add('flex');
    },
    _phoneConfirmResult: null,
    _recaptchaVerifier: null,
    async sendPhoneCode(ev) {
      ev.preventDefault();
      const errEl = document.getElementById('signInErr');
      const btn = document.getElementById('sendSmsBtn');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      let raw = (ev.target.phone?.value || '').replace(/[\s\-()]/g, '');
      if (/^01[0125]\d{8}$/.test(raw)) raw = '+2' + raw;
      if (!raw.startsWith('+')) raw = '+' + raw;
      try {
        if (!fbAuth || !window.firebase?.auth) throw new Error('Auth service unavailable.');
        if (btn) { btn.disabled = true; btn.textContent = state.lang === 'ar' ? 'جاري الإرسال...' : 'Sending...'; }
        if (this._recaptchaVerifier) { try { this._recaptchaVerifier.clear(); } catch {} this._recaptchaVerifier = null; }
        this._recaptchaVerifier = new window.firebase.auth.RecaptchaVerifier('phoneRecaptcha', { size: 'invisible' });
        this._phoneConfirmResult = await fbAuth.signInWithPhoneNumber(raw, this._recaptchaVerifier);
        document.getElementById('phoneVerifyForm')?.classList.remove('hidden');
        showToast(state.lang === 'ar' ? 'تم إرسال كود التحقق برسالة SMS' : 'SMS verification code sent');
      } catch (e) {
        if (errEl) {
          errEl.textContent = e?.message || 'Could not send SMS code.';
          errEl.classList.remove('hidden');
        }
      } finally {
        if (btn) { btn.disabled = false; btn.textContent = state.lang === 'ar' ? 'إرسال الكود' : 'Send Code'; }
      }
    },
    async verifyPhoneCode(ev) {
      ev.preventDefault();
      const errEl = document.getElementById('signInErr');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      const code = (ev.target.code?.value || '').trim();
      try {
        if (!this._phoneConfirmResult) throw new Error(state.lang === 'ar' ? 'أرسل الكود أولاً' : 'Please request an SMS code first.');
        const res = await this._phoneConfirmResult.confirm(code);
        const id = res?.user?.phoneNumber || res?.user?.email || 'Phone Traveler';
        state.userEmail = id;
        saveState();
        this.closeLightbox();
        showToast(state.lang === 'ar' ? 'تم تسجيل الدخول برقم الموبايل' : 'Signed in with phone');
        render();
      } catch (e) {
        if (errEl) {
          errEl.textContent = e?.message || 'Invalid verification code.';
          errEl.classList.remove('hidden');
        }
      }
    },
    async signInWithProvider(providerName) {
      const errEl = document.getElementById('signInErr');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      try {
        if (!fbAuth || !window.firebase?.auth) throw new Error('Auth service unavailable.');
        const provider = new window.firebase.auth.GoogleAuthProvider();
        const res = await fbAuth.signInWithPopup(provider);
        const email = res?.user?.email || res?.user?.displayName || providerName;
        state.userEmail = email;
        saveState();
        this.closeLightbox();
        showToast(email.toLowerCase() === FOUNDER_EMAIL ? 'Welcome back, Founder' : (state.lang === 'ar' ? 'تم تسجيل الدخول بنجاح' : 'Signed in'));
        render();
      } catch (e) {
        if (errEl) {
          const code = e?.code || '';
          if (code === 'auth/operation-not-allowed') {
            errEl.textContent = state.lang === 'ar'
              ? 'يرجى تفعيل جوجل من إعدادات Firebase Authentication.'
              : 'Enable Google sign-in in Firebase Console → Authentication.';
          } else if (code === 'auth/unauthorized-domain') {
            errEl.textContent = state.lang === 'ar'
              ? 'يرجى إضافة roamd.web.app إلى النطاقات المصرح بها في Firebase Authentication.'
              : 'Add roamd.web.app to Authorized Domains in Firebase Console → Authentication.';
          } else {
            errEl.textContent = e?.message || 'Sign-in failed.';
          }
          errEl.classList.remove('hidden');
        }
      }
    },
    async submitSignIn(ev, isSignUp = false) {
      ev.preventDefault(); const email = ev.target.email.value.trim(); const password = ev.target.password.value; const errEl = document.getElementById('signInErr');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      try {
        if (fbAuth) {
          if (isSignUp) await fbAuth.createUserWithEmailAndPassword(email, password);
          else await fbAuth.signInWithEmailAndPassword(email, password);
        }
        state.userEmail = email; saveState(); this.closeLightbox();
        showToast(email.toLowerCase() === FOUNDER_EMAIL ? 'Welcome back, Founder' : (isSignUp ? (state.lang === 'ar' ? 'تم إنشاء الحساب بنجاح' : 'Account created') : (state.lang === 'ar' ? 'تم تسجيل الدخول' : 'Signed in')));
        render();
      }
      catch (e) { if (errEl) { errEl.textContent = e?.message || 'Sign-in failed.'; errEl.classList.remove('hidden'); } }
    },
    async signOut() { try { if (fbAuth) await fbAuth.signOut(); } catch {} state.userEmail = ''; saveState(); this.closeLightbox(); showToast('Signed out'); render(); },
    async changePassword(ev) { ev.preventDefault(); const msg = document.getElementById('pwdMsg'); try { if (!fbAuth?.currentUser) throw new Error('Sign in again to update password.'); await fbAuth.currentUser.updatePassword(ev.target.newPassword.value); ev.target.reset(); if (msg) { msg.textContent = 'Password updated.'; msg.className = 'text-xs font-medium text-teal-700'; } } catch (e) { if (msg) { msg.textContent = e?.message || 'Error'; msg.className = 'text-xs font-medium text-rose-600'; } } },
    async sendResetEmail() { const msg = document.getElementById('pwdMsg'); try { if (!fbAuth || !state.userEmail) throw new Error('No email.'); await fbAuth.sendPasswordResetEmail(state.userEmail); if (msg) { msg.textContent = `Reset link sent to ${state.userEmail}`; msg.className = 'text-xs font-medium text-teal-700'; } } catch (e) { if (msg) { msg.textContent = e?.message || 'Error'; msg.className = 'text-xs font-medium text-rose-600'; } } },
    openMovie(singleEpId) {
      movieSlides = buildMovieSlides(singleEpId); movieIdx = 0; moviePlaying = true;
      const m = document.getElementById('movieModal'); m.classList.remove('hidden'); m.classList.add('flex');
      renderMovieSlide(); scheduleMovieTick();
      bindSwipeSurface(m, () => this.movieNext(), () => this.moviePrev());
    },
    closeMovie() { clearTimeout(movieTimer); const m = document.getElementById('movieModal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } },
    movieToggle() { moviePlaying = !moviePlaying; renderMovieSlide(); scheduleMovieTick(); },
    movieNext() { movieIdx = (movieIdx + 1) % movieSlides.length; renderMovieSlide(); scheduleMovieTick(); },
    moviePrev() { movieIdx = (movieIdx - 1 + movieSlides.length) % movieSlides.length; renderMovieSlide(); scheduleMovieTick(); },
    setMovieSpeed(ms) { movieSpeedMs = ms; scheduleMovieTick(); },
    openExportModal(singleEpId) {
      const m = document.getElementById('lightboxModal');
      if (!m) return;
      const slides = buildMovieSlides(singleEpId);
      const ep = singleEpId ? getEpisode(singleEpId) : null;
      const storyTitle = ep ? `roamd-${ep.id}` : 'roamd-2027-year-story';
      m.innerHTML = `
        <div class="max-w-md w-full bg-white rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl">
          <div class="flex items-start justify-between gap-4">
            <div>
              <h3 class="font-editorial text-3xl font-semibold text-stone-900">${t('exportTitle')}</h3>
              <p class="text-sm text-stone-500 mt-1">${t('exportSub')}</p>
            </div>
            <button onclick="Roamd.cancelExport()" class="w-8 h-8 rounded-full bg-stone-100 text-stone-600 cursor-pointer shrink-0">✕</button>
          </div>
          <div class="space-y-3" id="exportOptionsBox">
            <div class="text-xs font-semibold uppercase tracking-wider text-stone-400">${slides.length} ${state.lang === 'ar' ? 'مشهد جاهز للتصدير' : 'scenes ready'}</div>
            <div class="grid grid-cols-1 gap-2.5">
              <label class="flex items-center gap-3 p-3.5 rounded-2xl border border-stone-200 cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                <input type="radio" name="expAspect" value="9:16" checked class="accent-stone-900" />
                <span class="text-sm font-semibold text-stone-900">${t('exportVertical')}</span>
              </label>
              <label class="flex items-center gap-3 p-3.5 rounded-2xl border border-stone-200 cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                <input type="radio" name="expAspect" value="1:1" class="accent-stone-900" />
                <span class="text-sm font-semibold text-stone-900">${t('exportSquare')}</span>
              </label>
              <label class="flex items-center gap-3 p-3.5 rounded-2xl border border-stone-200 cursor-pointer has-[:checked]:border-stone-900 has-[:checked]:bg-stone-50">
                <input type="radio" name="expAspect" value="16:9" class="accent-stone-900" />
                <span class="text-sm font-semibold text-stone-900">${t('exportWide')}</span>
              </label>
            </div>
            <label class="flex items-center gap-2.5 pt-1 cursor-pointer">
              <input type="checkbox" id="expMusic" checked class="w-4 h-4 accent-stone-900" />
              <span class="text-sm text-stone-700 font-medium">${t('exportMusic')}</span>
            </label>
          </div>
          <div id="exportProgressBox" class="hidden space-y-2.5">
            <div class="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
              <div id="exportProgressBar" class="h-full bg-theme-accent transition-all duration-200" style="width:0%"></div>
            </div>
            <div id="exportProgressLabel" class="text-xs font-medium text-stone-600"></div>
          </div>
          <div id="exportActions" class="flex items-center gap-2.5 pt-1">
            <button id="exportStartBtn" onclick="Roamd.runExport('${singleEpId || ''}', '${esc(storyTitle)}')" class="flex-1 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-sm font-semibold cursor-pointer">${t('exportStart')}</button>
            <button onclick="Roamd.cancelExport()" class="px-4 py-3 rounded-full bg-stone-100 text-stone-700 text-sm font-medium cursor-pointer">${t('exportCancel')}</button>
          </div>
        </div>
      `;
      m.classList.remove('hidden');
      m.classList.add('flex');
    },
    cancelExport() {
      try { window.RoamdExporter?.cancel(); } catch {}
      this.closeLightbox();
    },
    async runExport(singleEpId, storyTitle) {
      if (!window.RoamdExporter?.supportsRecording()) {
        showToast(state.lang === 'ar' ? 'المتصفح لا يدعم تصدير الفيديو' : 'Video export is not supported in this browser.');
        return;
      }
      const aspect = document.querySelector('input[name="expAspect"]:checked')?.value || '9:16';
      const withMusic = Boolean(document.getElementById('expMusic')?.checked);
      const btn = document.getElementById('exportStartBtn');
      const progBox = document.getElementById('exportProgressBox');
      const progBar = document.getElementById('exportProgressBar');
      const progLbl = document.getElementById('exportProgressLabel');
      const optBox = document.getElementById('exportOptionsBox');
      if (btn) { btn.disabled = true; btn.classList.add('opacity-50'); }
      if (optBox) optBox.classList.add('opacity-60', 'pointer-events-none');
      if (progBox) progBox.classList.remove('hidden');

      try {
        const slides = buildMovieSlides(singleEpId || undefined);
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--accent').trim() || '#B8502D';
        const res = await window.RoamdExporter.exportStoryVideo({
          slides,
          aspect,
          secondsPerSlide: slides.length > 8 ? 2.4 : 3.2,
          withMusic,
          lang: state.lang,
          accent,
          title: storyTitle,
          onProgress: (pct, msg) => {
            if (progBar) progBar.style.width = `${pct}%`;
            if (progLbl) progLbl.textContent = `${pct}% · ${msg}`;
          },
        });
        if (!res) return;
        const url = URL.createObjectURL(res.blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = res.filename;
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 15000);
        showToast(state.lang === 'ar' ? 'تم تحميل الفيديو بنجاح!' : `Downloaded ${res.filename}`);
        this.closeLightbox();
      } catch (e) {
        if (progLbl) progLbl.textContent = e?.message || 'Export failed.';
        if (btn) { btn.disabled = false; btn.classList.remove('opacity-50'); }
        if (optBox) optBox.classList.remove('opacity-60', 'pointer-events-none');
      }
    },
    exportCalendarIcs(epId) {
      const ep = getEpisode(epId);
      const lbl = epLabel(ep);
      const { checkin, checkout } = getTripDates(ep);
      const dtStart = checkin.replace(/-/g, '');
      const endDate = new Date(checkout + 'T00:00:00');
      endDate.setDate(endDate.getDate() + 1);
      const dtEnd = endDate.toISOString().slice(0, 10).replace(/-/g, '');
      const uid = `${ep.id}-${dtStart}@roamd.web.app`;
      const topSpots = getEpisodePlaces(ep).slice(0, 4).map((p) => p.name).join(', ');
      const ics = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//roamd//Seasonal Travel Planner//EN',
        'BEGIN:VEVENT',
        `UID:${uid}`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, '').split('.')[0]}Z`,
        `DTSTART;VALUE=DATE:${dtStart}`,
        `DTEND;VALUE=DATE:${dtEnd}`,
        `SUMMARY:roamd — ${lbl.gov} (${lbl.month})`,
        `LOCATION:${ep.governorate}, Egypt`,
        `DESCRIPTION:Highlights: ${topSpots}. View full plan at https://roamd.web.app/?trip=${ep.id}&from=${checkin}&to=${checkout}`,
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');
      const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `roamd-${ep.id}.ics`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 5000);
      showToast(state.lang === 'ar' ? 'تم تحميل ملف التقويم (.ics)' : 'Calendar event (.ics) downloaded');
    },
    exportBackup() { const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2)], { type: 'application/json' }); const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href = url; a.download = 'roamd-backup.json'; a.click(); URL.revokeObjectURL(url); showToast('Backup exported'); },
  };

  (async function boot() {
    photos = await idbGetAllPhotos();
    try {
      const params = new URLSearchParams(window.location.search);
      const sharedTrip = params.get('trip');
      if (sharedTrip && EPISODES.some((e) => e.id === sharedTrip)) {
        state.country = 'egypt';
        state.selectedEpisodeId = sharedTrip;
        state.view = 'trip';
        if (params.get('from')) { state.timeframe = 'custom'; state.customFrom = params.get('from'); }
        if (params.get('to')) { state.timeframe = 'custom'; state.customTo = params.get('to'); }
        saveState();
      }
    } catch {}
    if (fbAuth) fbAuth.onAuthStateChanged((user) => { const uid = user?.email || user?.phoneNumber; if (uid && state.userEmail !== uid) { state.userEmail = uid; saveState(); render(); } });
    render();
  })();
})();
