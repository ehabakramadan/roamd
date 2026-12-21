// Roamd v1 — Seasonal Year Planner, AI Rate/Seasonality/Global-Swap Engine,
// Multi-Currency (EGP/USD/EUR/GBP), Budget Tiers, Travel Mode, Party & Pet-Friendly (3 Cats) Filters,
// Memory Vault (IndexedDB Photos) & Cinematic Storyboard Movie Player

(function () {
  const STORAGE_KEY = 'roamd_state_v2';
  const DB_NAME = 'roamd_photos_db_v1';
  const PHOTO_STORE = 'photos';
  const FOUNDER_EMAIL = 'ehabramadan@gmail.com';
  const EPISODES = window.ROAMD_EGYPT_2027 || [];

  // Initialize Firebase Auth (uses existing sos-eg Auth directory so Founder credentials stay secure & never hardcoded)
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
  const FX = window.ROAMD_FX || {
    EGP: { symbol: 'EGP', rate: 1 },
    USD: { symbol: '$', rate: 1 / 50.5 },
    EUR: { symbol: '€', rate: 1 / 54.5 },
    GBP: { symbol: '£', rate: 1 / 64.0 },
  };

  const PARTY_PROFILES = {
    couple: { label: 'Couple (Me & Wife)', mult: 1.0, rooms: 1, note: '1 room · Romantic & flexible pace.' },
    family: { label: 'Family (+ Children)', mult: 1.45, rooms: 2, note: 'Family suite / 2 connecting rooms · Kid-friendly pacing.' },
    extended: { label: 'Extended (+ Elderly Parents)', mult: 1.85, rooms: 3, note: 'Ground-floor / elevator-accessible suites, shorter drives & gentle walking pace.' },
  };

  const BUDGET_PROFILES = {
    low: { label: 'Budget-Friendly', short: 'Low Budget', badge: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
    mid: { label: 'Mid-Range', short: 'Mid Budget', badge: 'bg-sky-50 text-sky-700 border-sky-200' },
    high: { label: 'High / Luxurious', short: 'Luxurious', badge: 'bg-amber-50 text-amber-800 border-amber-200' },
  };

  // ---------- IndexedDB Photo Store ----------
  let dbPromise = null;
  function openPhotoDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      const req = indexedDB.open(DB_NAME, 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(PHOTO_STORE)) {
          db.createObjectStore(PHOTO_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
    return dbPromise;
  }

  async function idbPutPhoto(photo) {
    const db = await openPhotoDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(PHOTO_STORE, 'readwrite');
      tx.objectStore(PHOTO_STORE).put(photo);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbDeletePhoto(id) {
    const db = await openPhotoDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(PHOTO_STORE, 'readwrite');
      tx.objectStore(PHOTO_STORE).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  }

  async function idbGetAllPhotos() {
    try {
      const db = await openPhotoDB();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction(PHOTO_STORE, 'readonly');
        const req = tx.objectStore(PHOTO_STORE).getAll();
        req.onsuccess = () => resolve(req.result || []);
        req.onerror = () => reject(req.error);
      });
    } catch {
      return [];
    }
  }

  function compressImageFile(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxDim = 1400;
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            if (width >= height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          canvas.getContext('2d').drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  // ---------- Persistent App State ----------
  function defaultState() {
    return {
      view: 'year',
      selectedEpisodeId: EPISODES[0]?.id || '',
      tripTab: 'guide',
      regionFilter: 'All',
      guideCatFilter: 'All',
      // AI & Planner Preferences
      currency: 'EGP', // 'EGP' | 'USD' | 'EUR' | 'GBP'
      budgetTier: 'mid', // 'low' | 'mid' | 'high'
      travelMode: 'bleisure', // 'leisure' | 'bleisure' (Leisure + Remote Work)
      partyType: 'family', // 'couple' | 'family' | 'extended'
      petFriendly: true, // Traveling with 3 cats!
      scopeMode: 'global', // 'egypt' | 'global' (Egypt + Global Smart Swaps)
      swappedEpisodes: {}, // { [epId]: true } when user swaps a month to its international alternative
      // Vault & Logs
      vaultSearch: '',
      vaultEpisodeFilter: 'All',
      vaultCatFilter: 'All',
      episodeStatus: {},
      visitedPlaces: {},
      triedFood: {},
      customPlaces: {},
      customFood: {},
      bookings: {},
      episodeNotes: {},
      seriesTitle: 'Your Year, Mapped. Your Memories, Filmed.',
      seasonLabel: 'Season 01 · Egypt 2027 Pilot',
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch {
      return defaultState();
    }
  }

  let state = loadState();
  let photos = [];

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {}
  }

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtMoney(egpAmount) {
    const cur = FX[state.currency] || FX.EGP;
    const val = Math.round(Number(egpAmount || 0) * cur.rate);
    if (state.currency === 'EGP') return `${val.toLocaleString('en-US')} EGP`;
    return `${cur.symbol}${val.toLocaleString('en-US')}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const el = document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.classList.remove('opacity-0', 'translate-y-2');
    el.classList.add('opacity-100', 'translate-y-0');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      el.classList.add('opacity-0', 'translate-y-2');
      el.classList.remove('opacity-100', 'translate-y-0');
    }, 2600);
  }

  // ---------- AI Pricing, Pet & Accessibility Helpers ----------
  function getEpisode(id) {
    return EPISODES.find((e) => e.id === id) || EPISODES[0];
  }
  function getEpisodePlaces(ep) {
    return [...ep.attractions, ...(state.customPlaces[ep.id] || [])];
  }
  function getEpisodeFood(ep) {
    return [...ep.food, ...(state.customFood[ep.id] || [])];
  }
  function getEpisodeBookings(ep) {
    return state.bookings[ep.id] || [];
  }
  function getEpisodePhotos(epId) {
    return photos.filter((p) => p.episodeId === epId);
  }
  function getStatus(epId) {
    return state.episodeStatus[epId] || 'Planned';
  }

  function calcDomestic3NightEgp(ep) {
    const tier = ep.pricing.tiers[state.budgetTier] || ep.pricing.tiers.mid;
    const party = PARTY_PROFILES[state.partyType] || PARTY_PROFILES.family;
    const raw = tier.nightlyEgp * 3 + tier.transportEgp + tier.dailyFoodActEgp * 3;
    return Math.round(raw * party.mult);
  }

  function calcIntl3NightEgp(ep) {
    const base = ep.pricing.intlAlt?.total3NightEgp?.[state.budgetTier] || 0;
    const party = PARTY_PROFILES[state.partyType] || PARTY_PROFILES.family;
    return Math.round(base * party.mult);
  }

  function getPetAdvice(ep) {
    const roadTrips = ['ep-02-siwa', 'ep-03-historic-cairo', 'ep-04-fayoum', 'ep-06-red-sea', 'ep-07-north-coast', 'ep-08-alexandria', 'ep-10-giza-saqqara'];
    if (ep.id === 'ep-11-white-desert') {
      return { ok: false, label: 'Cat Sitter Advised', note: 'Overnight desert tenting isn’t suitable for 3 cats—arrange a trusted Cairo cat-sitter for this 2-night safari.' };
    }
    if (roadTrips.includes(ep.id)) {
      return { ok: true, label: '3-Cat Road-Trip Friendly', note: 'Drive with ventilated cat carriers & book a private villa, serviced chalet, or pet-friendly boutique apartment instead of a standard hotel room.' };
    }
    return { ok: true, label: 'Pet-Friendly Villa / Cabin Check', note: 'Domestic flights cap in-cabin pets per passenger—drive/private van or verify EgyptAir pet-in-cabin & pet-friendly Nubian/Red Sea lodges ahead.' };
  }

  function getAccessibilityNote(ep) {
    if (ep.id === 'ep-11-white-desert' || ep.id === 'ep-02-siwa') {
      return 'Extended-family tip: Long desert drives & uneven dunes—upgrade to a private VIP SUV with frequent rest stops and ground-floor oasis suites.';
    }
    if (ep.id === 'ep-05-south-sinai') {
      return 'Extended-family tip: Skip the Mount Sinai summit hike for elderly parents—visit St. Catherine’s Monastery courtyard & relax at Dahab/Sharm beachfront resorts.';
    }
    return 'Extended-family tip: Request ground-floor or elevator suites, book private air-conditioned transfers, and schedule outdoor sightseeing before 10:30 AM.';
  }

  function computeMetrics() {
    let completedEpisodes = 0, totalPlaces = 0, visitedCount = 0, totalFood = 0, triedCount = 0, totalBookings = 0, annualEstEgp = 0, smartSwapSavingsCount = 0;
    for (const ep of EPISODES) {
      if (getStatus(ep.id) === 'Completed') completedEpisodes++;
      const pls = getEpisodePlaces(ep);
      totalPlaces += pls.length;
      visitedCount += pls.filter((p) => state.visitedPlaces[p.id]).length;
      const fds = getEpisodeFood(ep);
      totalFood += fds.length;
      triedCount += fds.filter((f) => state.triedFood[f.id]?.tried).length;
      totalBookings += getEpisodeBookings(ep).length;

      const dom = calcDomestic3NightEgp(ep);
      const intl = calcIntl3NightEgp(ep);
      if (intl > 0 && intl < dom) smartSwapSavingsCount++;
      annualEstEgp += state.scopeMode === 'global' && state.swappedEpisodes[ep.id] && intl > 0 ? intl : dom;
    }
    return {
      completedEpisodes, totalPlaces, visitedCount, totalFood, triedCount,
      totalBookings, totalPhotos: photos.length, annualEstEgp, smartSwapSavingsCount,
    };
  }

  function catBadgeClass(cat) {
    switch (cat) {
      case 'Touristic': return 'bg-sky-50 text-sky-700 border-sky-200';
      case 'Cultural': return 'bg-amber-50 text-amber-800 border-amber-200';
      case 'Religious': return 'bg-emerald-50 text-emerald-800 border-emerald-200';
      case 'Food': return 'bg-rose-50 text-rose-700 border-rose-200';
      default: return 'bg-slate-100 text-slate-700 border-slate-200';
    }
  }

  function demandBadgeClass(tone) {
    if (tone === 'rose') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (tone === 'amber') return 'bg-amber-50 text-amber-800 border-amber-200';
    return 'bg-emerald-50 text-emerald-700 border-emerald-200';
  }

  function statusBadgeClass(st) {
    if (st === 'Completed') return 'bg-emerald-500/15 text-emerald-700 border-emerald-300';
    if (st === 'Active') return 'bg-amber-500/15 text-amber-800 border-amber-300';
    return 'bg-slate-100 text-slate-600 border-slate-200';
  }

  // ---------- Header ----------
  function renderHeader(metrics) {
    const navItems = [
      { id: 'year', label: '2027 Year Plan', icon: 'calendar-range' },
      { id: 'trip', label: 'Trip Hub', icon: 'compass' },
      { id: 'vault', label: `Memory Vault (${metrics.totalPhotos})`, icon: 'images' },
      { id: 'storyboard', label: 'Storyboard & Movie', icon: 'film' },
      { id: 'studio', label: 'Social Studio', icon: 'megaphone' },
    ];
    return `
      <header class="sticky top-0 z-30 bg-[#FAF8F4]/92 backdrop-blur-xl border-b border-slate-200/80">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-2">
          <button onclick="Roamd.go('year')" class="flex items-center gap-2.5 group cursor-pointer shrink-0">
            <div class="w-9 h-9 rounded-xl bg-[#0F2347] text-white flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              <i data-lucide="compass" class="w-5 h-5 text-emerald-400"></i>
            </div>
            <div class="text-left">
              <div class="roamd-wordmark text-2xl text-[#0F2347]">Roam<span class="roamd-d">d</span><span class="roamd-dot"></span></div>
              <div class="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 -mt-0.5">Year-Long Travel OS</div>
            </div>
          </button>

          <nav class="hidden lg:flex items-center gap-1 bg-white/85 p-1 rounded-2xl border border-slate-200/80 shadow-xs">
            ${navItems
              .map(
                (n) => `
              <button onclick="Roamd.go('${n.id}')" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  state.view === n.id
                    ? 'bg-[#0F2347] text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/80'
                }">
                <i data-lucide="${n.icon}" class="w-3.5 h-3.5"></i>
                <span>${n.label}</span>
              </button>`
              )
              .join('')}
          </nav>

          <div class="flex items-center gap-1.5 sm:gap-2">
            <!-- Multi-Currency Switcher -->
            <div class="inline-flex items-center bg-white rounded-xl border border-slate-200 p-0.5 shadow-xs">
              ${['EGP', 'USD', 'EUR', 'GBP']
                .map(
                  (c) => `
                <button onclick="Roamd.setCurrency('${c}')" class="px-2 py-1 rounded-lg text-[11px] font-extrabold transition-colors cursor-pointer ${
                    state.currency === c ? 'bg-[#0F2347] text-white' : 'text-slate-500 hover:text-slate-900'
                  }">${c}</button>`
                )
                .join('')}
            </div>

            <button onclick="Roamd.openSignIn()" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-extrabold transition-colors cursor-pointer ${
              (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-white border-slate-200 hover:border-slate-300 text-[#0F2347]'
            }">
              <i data-lucide="${(state.userEmail || '').toLowerCase() === FOUNDER_EMAIL ? 'crown' : 'user'}" class="w-3.5 h-3.5 ${(state.userEmail || '').toLowerCase() === FOUNDER_EMAIL ? 'text-amber-600' : 'text-emerald-600'}"></i>
              <span class="hidden sm:inline">${
                (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL
                  ? 'Founder'
                  : state.userEmail
                  ? esc(state.userEmail.split('@')[0])
                  : 'Sign In'
              }</span>
            </button>
            <button onclick="Roamd.openMovie()" class="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold shadow-xs transition-all cursor-pointer">
              <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
              <span class="hidden sm:inline">2027 Movie</span>
            </button>
            <button onclick="Roamd.exportBackup()" title="Export Backup JSON" class="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:text-slate-900 cursor-pointer">
              <i data-lucide="download" class="w-4 h-4"></i>
            </button>
          </div>
        </div>

        <div class="lg:hidden flex items-center gap-1 px-3 pb-2.5 overflow-x-auto">
          ${navItems
            .map(
              (n) => `
            <button onclick="Roamd.go('${n.id}')" class="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold ${
                state.view === n.id ? 'bg-[#0F2347] text-white' : 'bg-white border border-slate-200 text-slate-600'
              }">
              <i data-lucide="${n.icon}" class="w-3.5 h-3.5"></i>
              <span>${n.label}</span>
            </button>`
            )
            .join('')}
        </div>
      </header>
    `;
  }

  // ---------- AI Smart Controls Bar (Budget, Mode, Party, Pets, Global Benchmark) ----------
  function renderAiControlBar(metrics) {
    return `
      <section class="bg-white rounded-3xl border border-slate-200/90 shadow-sm p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div class="flex items-center gap-2">
            <span class="w-7 h-7 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center"><i data-lucide="cpu" class="w-4 h-4"></i></span>
            <div>
              <div class="text-xs font-extrabold text-[#0F2347]">Roamd AI Scenario &amp; Rate Engine</div>
              <div class="text-[11px] text-slate-500">Live-adjusts room rates, flight timing, remote-work scores, pet rules &amp; cheaper international swaps.</div>
            </div>
          </div>
          <div class="text-right">
            <div class="text-[10px] font-bold uppercase tracking-wider text-slate-400">Est. 12-Trip Year Total (3 Nights/Mo)</div>
            <div class="font-mono-num text-lg font-extrabold text-[#0F2347]">${fmtMoney(metrics.annualEstEgp)}</div>
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          <!-- 1. Budget Tier -->
          <div>
            <label class="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Budget Tier</label>
            <div class="grid grid-cols-3 gap-1 bg-slate-100 p-1 rounded-xl">
              ${[
                ['low', 'Budget'],
                ['mid', 'Mid'],
                ['high', 'Luxury'],
              ]
                .map(
                  ([k, lbl]) => `
                <button onclick="Roamd.setBudgetTier('${k}')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                    state.budgetTier === k ? 'bg-[#0F2347] text-white shadow-xs' : 'text-slate-600 hover:text-slate-900'
                  }">${lbl}</button>`
                )
                .join('')}
            </div>
          </div>

          <!-- 2. Travel Mode -->
          <div>
            <label class="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Travel Style</label>
            <div class="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
              <button onclick="Roamd.setTravelMode('bleisure')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                state.travelMode === 'bleisure' ? 'bg-sky-700 text-white shadow-xs' : 'text-slate-600'
              }">💻 Remote + Fun</button>
              <button onclick="Roamd.setTravelMode('leisure')" class="py-1.5 rounded-lg text-[11px] font-extrabold transition-all cursor-pointer ${
                state.travelMode === 'leisure' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600'
              }">🌴 Pure Leisure</button>
            </div>
          </div>

          <!-- 3. Party Composition -->
          <div>
            <label class="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Who Is Traveling?</label>
            <select onchange="Roamd.setPartyType(this.value)" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-800 outline-none cursor-pointer">
              ${Object.entries(PARTY_PROFILES)
                .map(([k, v]) => `<option value="${k}" ${state.partyType === k ? 'selected' : ''}>${v.label}</option>`)
                .join('')}
            </select>
          </div>

          <!-- 4. Pet-Friendly (3 Cats) -->
          <div>
            <label class="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Pets (3 Cats)</label>
            <button onclick="Roamd.togglePets()" class="w-full py-2 px-3 rounded-xl border text-xs font-extrabold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
              state.petFriendly
                ? 'bg-amber-50 border-amber-300 text-amber-900'
                : 'bg-slate-50 border-slate-200 text-slate-500'
            }">
              <span>🐱</span>
              <span>${state.petFriendly ? 'Pet-Friendly ON (3 Cats)' : 'No Pets'}</span>
            </button>
          </div>

          <!-- 5. Scope: Egypt Only vs Global Smart Swaps -->
          <div>
            <label class="block text-[10px] font-extrabold uppercase tracking-wider text-slate-400 mb-1.5">Destination Scope</label>
            <div class="grid grid-cols-2 gap-1 bg-slate-100 p-1 rounded-xl">
              <button onclick="Roamd.setScopeMode('egypt')" class="py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                state.scopeMode === 'egypt' ? 'bg-[#0F2347] text-white shadow-xs' : 'text-slate-600'
              }">🇪🇬 Egypt Only</button>
              <button onclick="Roamd.setScopeMode('global')" class="py-1.5 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                state.scopeMode === 'global' ? 'bg-emerald-600 text-white shadow-xs' : 'text-slate-600'
              }">🌍 + Global Swaps</button>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  // ---------- View 1: 2027 Year Plan ----------
  function renderYearPlan(metrics) {
    const regions = ['All', ...Array.from(new Set(EPISODES.map((e) => e.region)))];
    let filtered = state.regionFilter === 'All' ? EPISODES : EPISODES.filter((e) => e.region === state.regionFilter);

    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-6 fade-up">
        <!-- Hero -->
        <section class="relative overflow-hidden rounded-3xl bg-[#0F2347] text-white p-6 sm:p-8 shadow-xl">
          <div class="absolute inset-0 opacity-20" style="background: radial-gradient(circle at 85% 20%, #10B981 0%, transparent 45%), radial-gradient(circle at 15% 85%, #F59E0B 0%, transparent 45%);"></div>
          <div class="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <div class="lg:col-span-7 space-y-3">
              <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-emerald-300 text-[11px] font-extrabold uppercase tracking-wider">
                <i data-lucide="sparkles" class="w-3.5 h-3.5"></i>
                <span>Global Travel OS · Season 01 Pilot: Egypt 2027</span>
              </div>
              <h1 class="font-editorial text-4xl sm:text-5xl font-bold leading-[1.06]">${esc(state.seriesTitle)}</h1>
              <p class="text-slate-300 text-sm max-w-2xl leading-relaxed">
                Plan your entire year around seasonal climate, holidays, room &amp; flight rates, remote-work Wi-Fi, family &amp; pet comfort—automatically benchmark peak months against global alternatives, and turn your photo vault into a cinematic series.
              </p>
            </div>
            <div class="lg:col-span-5 grid grid-cols-2 gap-3">
              <div class="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                <div class="text-[10px] font-bold uppercase text-slate-400">Chapters Done</div>
                <div class="font-mono-num text-2xl font-bold mt-0.5">${metrics.completedEpisodes}<span class="text-slate-400 text-sm">/12</span></div>
                <div class="text-[11px] text-emerald-300 font-semibold">${metrics.visitedCount}/${metrics.totalPlaces} places visited</div>
              </div>
              <div class="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                <div class="text-[10px] font-bold uppercase text-slate-400">Global Smart Swaps</div>
                <div class="font-mono-num text-2xl font-bold mt-0.5 text-amber-300">${metrics.smartSwapSavingsCount}</div>
                <div class="text-[11px] text-slate-300 font-semibold">Months cheaper abroad</div>
              </div>
              <div class="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                <div class="text-[10px] font-bold uppercase text-slate-400">Memory Vault</div>
                <div class="font-mono-num text-2xl font-bold mt-0.5">${metrics.totalPhotos}</div>
                <div class="text-[11px] text-sky-300 font-semibold">${metrics.totalBookings} bookings saved</div>
              </div>
              <div class="rounded-2xl bg-white/8 border border-white/12 p-3.5">
                <div class="text-[10px] font-bold uppercase text-slate-400">Food &amp; Dining</div>
                <div class="font-mono-num text-2xl font-bold mt-0.5">${metrics.triedCount}<span class="text-slate-400 text-sm">/${metrics.totalFood}</span></div>
                <div class="text-[11px] text-rose-300 font-semibold">Partner &amp; local dishes</div>
              </div>
            </div>
          </div>
        </section>

        <!-- AI Scenario Controls -->
        ${renderAiControlBar(metrics)}

        <!-- Interactive Route Map -->
        <section class="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden">
          <div class="px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2">
              <span class="w-7 h-7 rounded-lg bg-sky-50 border border-sky-200 text-sky-700 flex items-center justify-center"><i data-lucide="map" class="w-4 h-4"></i></span>
              <div>
                <div class="text-xs font-extrabold text-[#0F2347]">Interactive 12-Month Route Map</div>
                <div class="text-[11px] text-slate-500">Click any numbered pin to see climate, live cost estimate, recommended transport (Car / Train / Flight) &amp; open its Trip Hub.</div>
              </div>
            </div>
            <span class="px-2.5 py-1 rounded-full bg-slate-100 text-slate-600 text-[10.5px] font-bold">Season 01 · 12 Destinations Mapped</span>
          </div>
          <div id="roamdYearMap" class="w-full h-72 sm:h-80 z-10"></div>
        </section>

        <!-- Region Filter -->
        <section class="flex flex-wrap items-center justify-between gap-2">
          <div class="text-xs font-bold text-slate-500">
            Showing <span class="text-[#0F2347] font-extrabold">${BUDGET_PROFILES[state.budgetTier].label}</span> estimates in <span class="text-[#0F2347] font-extrabold">${state.currency}</span> for <span class="text-[#0F2347] font-extrabold">${PARTY_PROFILES[state.partyType].label}</span>
          </div>
          <div class="flex flex-wrap items-center gap-1.5">
            ${regions
              .map(
                (r) => `
              <button onclick="Roamd.setRegionFilter('${esc(r)}')" class="px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                  state.regionFilter === r ? 'bg-[#0F2347] text-white border-[#0F2347]' : 'bg-white text-slate-600 border-slate-200'
                }">${esc(r)}</button>`
              )
              .join('')}
          </div>
        </section>

        <!-- 12 Episode Cards -->
        <section class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          ${filtered
            .map((ep) => {
              const domEgp = calcDomestic3NightEgp(ep);
              const intlEgp = calcIntl3NightEgp(ep);
              const intlCheaper = state.scopeMode === 'global' && intlEgp > 0 && intlEgp < domEgp;
              const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);
              const pet = getPetAdvice(ep);
              const wifiLow = state.travelMode === 'bleisure' && ep.remoteWork.score < 7.5;
              const epPhoto = getEpisodePhotos(ep.id)[0];
              const pls = getEpisodePlaces(ep);
              const vCount = pls.filter((p) => state.visitedPlaces[p.id]).length;

              return `
                <article onclick="Roamd.openEpisode('${ep.id}')" class="group bg-white rounded-3xl border shadow-xs hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 overflow-hidden cursor-pointer flex flex-col ${
                isSwapped ? 'border-emerald-400 ring-1 ring-emerald-400/30' : 'border-slate-200/90'
              }">
                  <div class="h-36 relative p-4 flex flex-col justify-between text-white overflow-hidden" style="${
                    epPhoto
                      ? `background: linear-gradient(180deg, rgba(15,35,71,0.35), rgba(15,35,71,0.85)), url('${epPhoto.dataUrl}') center/cover;`
                      : `background: ${ep.heroGradient};`
                  }">
                    <div class="flex items-center justify-between gap-2">
                      <span class="px-2.5 py-0.5 rounded-full bg-black/35 backdrop-blur-md text-[10.5px] font-extrabold uppercase tracking-wider">
                        EP ${String(ep.episode).padStart(2, '0')} · ${ep.monthShort} 2027
                      </span>
                      <span class="px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-md text-[10.5px] font-bold">
                        ☀ ${ep.climate.avgC} · 💻 ${ep.remoteWork.score}/10
                      </span>
                    </div>
                    <div>
                      <div class="text-[11px] font-bold uppercase tracking-wider text-white/80">
                        ${isSwapped ? `🌍 SWAPPED: ${esc(ep.pricing.intlAlt.dest)}` : ep.governorate}
                      </div>
                      <h3 class="font-editorial text-2xl font-bold leading-tight">${ep.title}</h3>
                    </div>
                  </div>

                  <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
                    <div class="space-y-2">
                      <!-- Season Demand + Est Cost -->
                      <div class="flex items-center justify-between gap-2">
                        <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${demandBadgeClass(ep.pricing.demandTone)}">${ep.pricing.demand}</span>
                        <span class="font-mono-num text-sm font-extrabold text-[#0F2347]">${fmtMoney(isSwapped ? intlEgp : domEgp)} <span class="text-[10px] font-sans font-semibold text-slate-400">/ 3n</span></span>
                      </div>

                      <div class="text-[11px] text-slate-600 flex items-center gap-1.5">
                        <i data-lucide="clock" class="w-3.5 h-3.5 text-amber-600 shrink-0"></i>
                        <span class="truncate">${esc(ep.pricing.advanceBooking)}</span>
                      </div>

                      ${
                        intlCheaper
                          ? `<div class="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[11px] space-y-1" onclick="event.stopPropagation()">
                              <div class="flex items-center justify-between gap-2 font-extrabold text-emerald-800">
                                <span>🌍 Cheaper Abroad: ${esc(ep.pricing.intlAlt.dest)}</span>
                                <span class="font-mono-num">${fmtMoney(intlEgp)}</span>
                              </div>
                              <div class="flex items-center justify-between gap-2">
                                <span class="text-[10.5px] text-emerald-700">Save ~${fmtMoney(domEgp - intlEgp)} incl. flights</span>
                                <button onclick="Roamd.toggleIntlSwap('${ep.id}')" class="px-2 py-0.5 rounded-lg text-[10px] font-extrabold cursor-pointer ${
                              isSwapped ? 'bg-[#0F2347] text-white' : 'bg-emerald-600 text-white hover:bg-emerald-700'
                            }">${isSwapped ? '✓ Swapped (Undo)' : 'Swap to Global'}</button>
                              </div>
                            </div>`
                          : ''
                      }

                      <div class="flex flex-wrap gap-1 pt-0.5">
                        ${
                          wifiLow
                            ? `<span class="px-2 py-0.5 rounded-md bg-rose-50 border border-rose-200 text-rose-700 text-[10px] font-bold">⚠ Low Wi-Fi (${ep.remoteWork.score}/10) — Weekend Only</span>`
                            : ''
                        }
                        ${
                          state.petFriendly
                            ? `<span class="px-2 py-0.5 rounded-md border text-[10px] font-bold ${
                                pet.ok ? 'bg-amber-50 border-amber-200 text-amber-800' : 'bg-rose-50 border-rose-200 text-rose-700'
                              }">🐱 ${pet.label}</span>`
                            : ''
                        }
                        ${
                          ep.occasions[0]
                            ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold truncate max-w-full">✨ ${esc(ep.occasions[0])}</span>`
                            : ''
                        }
                      </div>
                    </div>

                    <div class="pt-2.5 border-t border-slate-100 flex items-center justify-between text-[11px] font-bold text-slate-500">
                      <div class="flex items-center gap-3">
                        <span><i data-lucide="map-pin" class="w-3.5 h-3.5 inline text-sky-600"></i> ${vCount}/${pls.length}</span>
                        <span><i data-lucide="image" class="w-3.5 h-3.5 inline text-emerald-600"></i> ${getEpisodePhotos(ep.id).length}</span>
                      </div>
                      <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${statusBadgeClass(getStatus(ep.id))}">${getStatus(ep.id)}</span>
                    </div>
                  </div>
                </article>
              `;
            })
            .join('')}
        </section>
      </main>
    `;
  }

  // ---------- View 2: Trip Hub ----------
  function renderTripHub() {
    const ep = getEpisode(state.selectedEpisodeId);
    const tier = ep.pricing.tiers[state.budgetTier] || ep.pricing.tiers.mid;
    const domEgp = calcDomestic3NightEgp(ep);
    const intlEgp = calcIntl3NightEgp(ep);
    const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);
    const pet = getPetAdvice(ep);
    const places = getEpisodePlaces(ep);
    const foods = getEpisodeFood(ep);
    const bookings = getEpisodeBookings(ep);
    const epPhotos = getEpisodePhotos(ep.id);
    const st = getStatus(ep.id);

    const tabs = [
      { id: 'guide', label: `Places & Culture (${places.length})`, icon: 'landmark' },
      { id: 'food', label: `Food & Partners (${foods.length})`, icon: 'utensils' },
      { id: 'bookings', label: `Tickets & Bookings (${bookings.length})`, icon: 'ticket' },
      { id: 'memories', label: `Photos & Notes (${epPhotos.length})`, icon: 'camera' },
    ];
    const filteredPlaces = state.guideCatFilter === 'All' ? places : places.filter((p) => p.cat === state.guideCatFilter);

    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5 fade-up">
        <div class="flex items-center gap-1.5 overflow-x-auto pb-1">
          ${EPISODES.map(
            (e) => `
            <button onclick="Roamd.openEpisode('${e.id}')" class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
              e.id === ep.id ? 'bg-[#0F2347] text-white border-[#0F2347]' : 'bg-white text-slate-600 border-slate-200'
            }">${e.monthShort} · ${e.governorate.split('(')[0].trim()}</button>`
          ).join('')}
        </div>

        <!-- Episode Hero -->
        <section class="rounded-3xl text-white p-6 sm:p-8 shadow-lg relative overflow-hidden" style="background: ${ep.heroGradient};">
          <div class="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div class="space-y-2 max-w-2xl">
              <div class="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-wider">
                <span class="px-2.5 py-1 rounded-full bg-black/30">EP ${String(ep.episode).padStart(2, '0')} · ${ep.month}</span>
                <span class="px-2.5 py-1 rounded-full bg-white/15">☀ ${ep.climate.avgC} · ${ep.climate.badge}</span>
                <span class="px-2.5 py-1 rounded-full bg-white/15">💻 Remote Score ${ep.remoteWork.score}/10</span>
              </div>
              <h1 class="font-editorial text-4xl sm:text-5xl font-bold leading-none">${ep.title}</h1>
              <p class="text-white/90 text-sm sm:text-base">${ep.governorate} — ${ep.subtitle}</p>
            </div>
            <div class="flex flex-wrap items-center gap-2">
              <select onchange="Roamd.setEpisodeStatus('${ep.id}', this.value)" class="px-3 py-2 rounded-xl bg-white/95 text-[#0F2347] text-xs font-extrabold cursor-pointer">
                ${['Planned', 'Active', 'Completed'].map((opt) => `<option value="${opt}" ${st === opt ? 'selected' : ''}>Status: ${opt}</option>`).join('')}
              </select>
              <button onclick="Roamd.openMovie('${ep.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-black/35 hover:bg-black/50 border border-white/25 text-white text-xs font-extrabold cursor-pointer">
                <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i>
                <span>Play Episode Movie</span>
              </button>
            </div>
          </div>
        </section>

        <!-- AI Pricing, Advance Booking, Global Swap & Party/Pet Panel -->
        <section class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <!-- Budget & Stay Breakdown -->
          <div class="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
            <div class="flex flex-wrap items-center justify-between gap-2">
              <div class="flex items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${BUDGET_PROFILES[state.budgetTier].badge}">${BUDGET_PROFILES[state.budgetTier].label}</span>
                <span class="px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${demandBadgeClass(ep.pricing.demandTone)}">${ep.pricing.demand}</span>
              </div>
              <div class="flex items-center gap-1">
                ${['low', 'mid', 'high']
                  .map(
                    (k) => `
                  <button onclick="Roamd.setBudgetTier('${k}')" class="px-2.5 py-1 rounded-lg text-[11px] font-extrabold cursor-pointer ${
                      state.budgetTier === k ? 'bg-[#0F2347] text-white' : 'bg-slate-100 text-slate-600'
                    }">${k === 'low' ? 'Low' : k === 'mid' ? 'Mid' : 'Luxury'}</button>`
                  )
                  .join('')}
              </div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div class="text-[10px] font-bold uppercase text-slate-400">Recommended Stay</div>
                <div class="text-xs font-extrabold text-slate-900 mt-0.5">${esc(tier.stay)}</div>
                <div class="font-mono-num text-xs font-bold text-emerald-700 mt-1">${fmtMoney(tier.nightlyEgp)} / night</div>
              </div>
              <div class="p-3 rounded-xl bg-slate-50 border border-slate-100">
                <div class="text-[10px] font-bold uppercase text-slate-400">Flights / Transport</div>
                <div class="text-xs font-extrabold text-slate-900 mt-0.5">${esc(tier.transport)}</div>
                <div class="font-mono-num text-xs font-bold text-sky-700 mt-1">${fmtMoney(tier.transportEgp)} est.</div>
              </div>
              <div class="p-3 rounded-xl bg-[#0F2347] text-white">
                <div class="text-[10px] font-bold uppercase text-slate-300">3-Night Est. (${PARTY_PROFILES[state.partyType].rooms} Rm)</div>
                <div class="font-mono-num text-xl font-extrabold text-emerald-300 mt-1">${fmtMoney(domEgp)}</div>
                <div class="text-[10px] text-slate-300 mt-0.5">${PARTY_PROFILES[state.partyType].label}</div>
              </div>
            </div>

            <div class="p-3 rounded-xl bg-amber-50/70 border border-amber-200/80 text-xs space-y-1">
              <div class="font-extrabold text-amber-900">🤖 AI Booking &amp; Rate Strategy · ${esc(ep.pricing.advanceBooking)}</div>
              <p class="text-amber-900/80 leading-relaxed">${esc(ep.pricing.aiAdvice)}</p>
              <div class="text-[11px] font-semibold text-slate-600">✈️ ${esc(ep.pricing.flightTrend)}</div>
            </div>
          </div>

          <!-- Global Smart Swap + Remote Work + Pets + Accessibility -->
          <div class="lg:col-span-5 space-y-3">
            ${
              state.scopeMode === 'global' && ep.pricing.intlAlt
                ? `<div class="bg-white rounded-2xl border p-4 space-y-2 ${intlEgp < domEgp ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'}">
                    <div class="flex items-center justify-between gap-2">
                      <div class="text-xs font-extrabold text-[#0F2347]">🌍 International Benchmark: ${esc(ep.pricing.intlAlt.dest)}</div>
                      <span class="font-mono-num text-xs font-extrabold ${intlEgp < domEgp ? 'text-emerald-700' : 'text-slate-600'}">${fmtMoney(intlEgp)}</span>
                    </div>
                    <div class="text-[11px] font-bold text-slate-500">${esc(ep.pricing.intlAlt.region)} · ${esc(ep.pricing.intlAlt.climate)} · 💻 ${ep.pricing.intlAlt.wifiScore}/10</div>
                    <p class="text-xs text-slate-700 leading-relaxed">${esc(ep.pricing.intlAlt.why)}</p>
                    <button onclick="Roamd.toggleIntlSwap('${ep.id}')" class="px-3 py-1.5 rounded-xl text-xs font-extrabold cursor-pointer ${
                    isSwapped ? 'bg-[#0F2347] text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  }">${isSwapped ? '✓ Swapped to International (Click to Restore Egypt)' : 'Swap This Month to International'}</button>
                  </div>`
                : ''
            }

            <div class="bg-white rounded-2xl border border-slate-200 p-4 space-y-2 text-xs">
              ${(() => {
                const meta = (window.ROAMD_MAP_META || {})[ep.id];
                if (!meta) return '';
                const best = state.petFriendly && meta.transit.car !== 'N/A' && ep.id !== 'ep-12-nubia-abu-simbel' && ep.id !== 'ep-01-luxor-aswan'
                  ? `Car / SUV (Best with 3 Cats)`
                  : meta.transit.best;
                return `
                  <div class="pb-2 mb-2 border-b border-slate-100 space-y-1.5">
                    <div class="flex items-center justify-between">
                      <span class="font-extrabold text-[#0F2347]">🧭 Multimodal Transit</span>
                      <span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-[10px] font-extrabold">Recommended: ${esc(best)}</span>
                    </div>
                    <div class="grid grid-cols-3 gap-1.5 text-[10.5px]">
                      <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="font-extrabold text-slate-700">🚗 Car</div><div class="text-slate-500 mt-0.5">${esc(meta.transit.car)}</div></div>
                      <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="font-extrabold text-slate-700">🚂 Train</div><div class="text-slate-500 mt-0.5">${esc(meta.transit.train)}</div></div>
                      <div class="p-2 rounded-lg bg-slate-50 border border-slate-100"><div class="font-extrabold text-slate-700">✈️ Flight</div><div class="text-slate-500 mt-0.5">${esc(meta.transit.flight)}</div></div>
                    </div>
                  </div>
                `;
              })()}
              <div>
                <span class="font-extrabold text-sky-700">💻 Remote Work (${ep.remoteWork.score}/10):</span>
                <span class="text-slate-700">${esc(ep.remoteWork.wifi)} · ${esc(ep.remoteWork.coworking)}</span>
              </div>
              ${
                state.petFriendly
                  ? `<div><span class="font-extrabold ${pet.ok ? 'text-amber-800' : 'text-rose-700'}">🐱 3-Cat Travel (${pet.label}):</span> <span class="text-slate-700">${esc(pet.note)}</span></div>`
                  : ''
              }
              ${
                state.partyType === 'extended'
                  ? `<div><span class="font-extrabold text-emerald-700">👵 Elderly Parents:</span> <span class="text-slate-700">${esc(getAccessibilityNote(ep))}</span></div>`
                  : `<div><span class="font-extrabold text-emerald-700">👨‍👩‍👧 Family Tip:</span> <span class="text-slate-700">${esc(ep.familyTip)}</span></div>`
              }
            </div>
          </div>
        </section>

        <!-- Sub-tabs -->
        <div class="flex flex-wrap items-center gap-2 border-b border-slate-200 pb-3">
          ${tabs
            .map(
              (t) => `
            <button onclick="Roamd.setTripTab('${t.id}')" class="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold cursor-pointer ${
                state.tripTab === t.id ? 'bg-[#0F2347] text-white' : 'bg-white text-slate-600 border border-slate-200'
              }">
              <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i>
              <span>${t.label}</span>
            </button>`
            )
            .join('')}
        </div>

        ${
          state.tripTab === 'guide'
            ? renderGuideTab(ep, filteredPlaces)
            : state.tripTab === 'food'
            ? renderFoodTab(ep, foods)
            : state.tripTab === 'bookings'
            ? renderBookingsTab(ep, bookings)
            : renderMemoriesTab(ep, epPhotos)
        }
      </main>
    `;
  }

  function renderGuideTab(ep, filteredPlaces) {
    const cats = ['All', 'Touristic', 'Cultural', 'Religious'];
    return `
      <div class="space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">
            ${cats
              .map(
                (c) => `
              <button onclick="Roamd.setGuideCat('${c}')" class="px-3 py-1.5 rounded-full text-xs font-bold border cursor-pointer ${
                  state.guideCatFilter === c ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-200'
                }">${c}</button>`
              )
              .join('')}
          </div>
          <div class="flex flex-wrap gap-1">
            ${ep.occasions.map((o) => `<span class="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10.5px] font-bold">✨ ${esc(o)}</span>`).join('')}
          </div>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${filteredPlaces
            .map((p) => {
              const visited = Boolean(state.visitedPlaces[p.id]);
              return `
                <div class="bg-white rounded-2xl border p-4 flex items-start gap-3 ${visited ? 'border-emerald-300 bg-emerald-50/30' : 'border-slate-200'}">
                  <button onclick="Roamd.togglePlace('${p.id}')" class="mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                visited ? 'bg-emerald-600 border-emerald-600 text-white' : 'bg-white border-slate-300 hover:border-emerald-500'
              }">${visited ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}</button>
                  <div class="flex-1 min-w-0 space-y-1">
                    <div class="flex items-center justify-between gap-2">
                      <h4 class="text-sm font-extrabold ${visited ? 'text-emerald-900 line-through decoration-emerald-400' : 'text-slate-900'}">${esc(p.name)}</h4>
                      <span class="shrink-0 px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${catBadgeClass(p.cat)}">${esc(p.cat)}</span>
                    </div>
                    <p class="text-xs text-slate-600 leading-relaxed">${esc(p.tip)}</p>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <form onsubmit="Roamd.addCustomPlace(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-slate-300 p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <div class="sm:col-span-4">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Add Place / Attraction</label>
            <input name="name" required placeholder="e.g., Sunset Felucca or Hidden Mosque" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Category</label>
            <select name="cat" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white">
              <option>Touristic</option><option>Cultural</option><option>Religious</option>
            </select>
          </div>
          <div class="sm:col-span-4">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Advice / Note</label>
            <input name="tip" placeholder="Best time, tickets, or family tip..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-2">
            <button type="submit" class="w-full py-2 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">+ Add Stop</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderFoodTab(ep, foods) {
    return `
      <div class="space-y-4">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          ${foods
            .map((f) => {
              const entry = state.triedFood[f.id] || { tried: false, rating: 5, note: '' };
              return `
                <div class="bg-white rounded-2xl border p-4 space-y-2.5 ${entry.tried ? 'border-amber-300 bg-amber-50/30' : 'border-slate-200'}">
                  <div class="flex items-start gap-2.5">
                    <button onclick="Roamd.toggleFood('${f.id}')" class="mt-0.5 w-6 h-6 rounded-lg border flex items-center justify-center shrink-0 cursor-pointer ${
                entry.tried ? 'bg-amber-600 border-amber-600 text-white' : 'bg-white border-slate-300 hover:border-amber-500'
              }">${entry.tried ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}</button>
                    <div>
                      <div class="flex flex-wrap items-center gap-1.5">
                        <h4 class="text-sm font-extrabold text-slate-900">${esc(f.name)}</h4>
                        ${f.partner ? `<span class="px-2 py-0.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-[10px] font-extrabold">★ Partner Spot</span>` : ''}
                      </div>
                      <div class="text-xs font-bold text-amber-800 mt-0.5">🍽 ${esc(f.dish)}</div>
                    </div>
                  </div>
                  <p class="text-xs text-slate-600 pl-8">${esc(f.note)}</p>
                  <div class="pl-8 pt-1">
                    <input type="text" value="${esc(entry.note || '')}" onchange="Roamd.saveFoodNote('${f.id}', this.value)" placeholder="Log your family's review or favorite dish here..." class="w-full px-3 py-1.5 rounded-xl bg-slate-50 border border-slate-200 text-xs focus:bg-white focus:border-amber-400 outline-none" />
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>

        <form onsubmit="Roamd.addCustomFood(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-slate-300 p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <div class="sm:col-span-3">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Restaurant / Café</label>
            <input name="name" required placeholder="e.g., Local Seafood Spot" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-4">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Dish We Tried / Recommend</label>
            <input name="dish" required placeholder="e.g., Sayadeya, Feteer, Grilled Sea Bass" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-3">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Notes</label>
            <input name="note" placeholder="View, service, family vibe..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-2">
            <button type="submit" class="w-full py-2 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-xs font-extrabold cursor-pointer">+ Log Dining</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderBookingsTab(ep, bookings) {
    const total = bookings.reduce((s, b) => s + Number(b.costEgp || 0), 0);
    return `
      <div class="space-y-4">
        <div class="flex items-center justify-between bg-white rounded-2xl border border-slate-200 px-4 py-3">
          <div class="text-xs font-bold text-slate-600">Saved Tickets, Hotels &amp; Reservations for <span class="text-[#0F2347] font-extrabold">${ep.month}</span></div>
          <div class="font-mono-num text-sm font-extrabold text-[#0F2347]">Total: ${fmtMoney(total)}</div>
        </div>

        ${
          bookings.length
            ? `<div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                ${bookings
                  .map(
                    (b) => `
                  <div class="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-3">
                    <div class="space-y-1">
                      <div class="flex items-center gap-2">
                        <span class="px-2 py-0.5 rounded-md bg-indigo-50 border border-indigo-200 text-indigo-700 text-[10px] font-extrabold uppercase">${esc(b.type)}</span>
                        <span class="text-xs font-mono-num text-slate-500">${esc(b.date || '')}</span>
                      </div>
                      <h4 class="text-sm font-extrabold text-slate-900">${esc(b.title)}</h4>
                      <div class="text-xs text-slate-600">
                        ${b.ref ? `<span class="font-mono-num font-bold text-[#0F2347]">Ref: ${esc(b.ref)}</span> · ` : ''}
                        ${b.costEgp ? `<span class="font-mono-num font-bold text-emerald-700">${fmtMoney(b.costEgp)}</span>` : ''}
                      </div>
                    </div>
                    <button onclick="Roamd.deleteBooking('${ep.id}', '${b.id}')" class="text-slate-400 hover:text-rose-600 p-1 cursor-pointer">
                      <i data-lucide="trash-2" class="w-4 h-4"></i>
                    </button>
                  </div>`
                  )
                  .join('')}
              </div>`
            : `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">No tickets or bookings logged for ${ep.month} yet. Add your flights, hotel, Nile cruise, or restaurant reservation below.</div>`
        }

        <form onsubmit="Roamd.addBooking(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-slate-300 p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Type</label>
            <select name="type" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white">
              <option>Hotel</option><option>Flight</option><option>Train / Car</option><option>Restaurant</option><option>Ticket / Tour</option>
            </select>
          </div>
          <div class="sm:col-span-3">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Title / Provider</label>
            <input name="title" required placeholder="e.g., EgyptAir CAI–LXR / Sofitel" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Booking Ref</label>
            <input name="ref" placeholder="PNR / Conf #" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs font-mono-num" />
          </div>
          <div class="sm:col-span-2">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">Date</label>
            <input name="date" type="date" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs" />
          </div>
          <div class="sm:col-span-1">
            <label class="block text-[10px] font-bold uppercase text-slate-500 mb-1">EGP</label>
            <input name="costEgp" type="number" min="0" placeholder="0" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-mono-num" />
          </div>
          <div class="sm:col-span-2">
            <button type="submit" class="w-full py-2 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">+ Save Ticket</button>
          </div>
        </form>
      </div>
    `;
  }

  function renderMemoriesTab(ep, epPhotos) {
    return `
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 space-y-3">
          <h3 class="text-sm font-extrabold text-[#0F2347] flex items-center gap-2">
            <i data-lucide="book-open" class="w-4 h-4 text-emerald-600"></i>
            <span>Episode Journal &amp; Storyboard Narration</span>
          </h3>
          <textarea rows="6" onchange="Roamd.saveEpisodeNote('${ep.id}', this.value)" placeholder="Write your memories, highlights, family moments, or movie narration lines for ${ep.month}..." class="w-full p-3.5 rounded-xl bg-slate-50 border border-slate-200 text-xs leading-relaxed focus:bg-white focus:border-emerald-500 outline-none">${esc(state.episodeNotes[ep.id] || '')}</textarea>
          <p class="text-[11px] text-slate-400">Your notes automatically appear as subtitles in the 2027 Movie Player.</p>
        </div>

        <div class="lg:col-span-7 space-y-4">
          <form onsubmit="Roamd.uploadPhoto(event, '${ep.id}')" class="bg-white rounded-2xl border border-dashed border-emerald-300 p-4 space-y-3">
            <div class="flex items-center justify-between">
              <div class="text-xs font-extrabold text-[#0F2347] flex items-center gap-1.5"><i data-lucide="camera" class="w-4 h-4 text-emerald-600"></i><span>Add Photos to ${ep.governorate} Vault</span></div>
              <span class="text-[10.5px] text-slate-400 font-semibold">Saved locally in IndexedDB</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
              <div class="sm:col-span-5"><input name="file" type="file" accept="image/*" multiple required class="w-full text-xs file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-emerald-50 file:text-emerald-700 cursor-pointer" /></div>
              <div class="sm:col-span-3"><select name="category" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"><option>Attraction</option><option>Food</option><option>Culture</option><option>Religious</option><option>Family</option><option>Sunset</option></select></div>
              <div class="sm:col-span-4"><input name="caption" placeholder="Caption (e.g., Sunset over Philae)" class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" /></div>
            </div>
            <button type="submit" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">
              <i data-lucide="upload" class="w-3.5 h-3.5"></i><span>Save to Memory Vault</span>
            </button>
          </form>

          ${
            epPhotos.length
              ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  ${epPhotos
                    .map(
                      (p) => `
                    <div class="group relative bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                      <img onclick="Roamd.openLightbox('${p.id}')" src="${p.dataUrl}" alt="${esc(p.caption)}" class="w-full h-36 object-cover cursor-pointer group-hover:scale-105 transition-transform duration-300" />
                      <button onclick="Roamd.deletePhoto('${p.id}')" class="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                      <div class="p-2.5">
                        <span class="px-1.5 py-0.5 rounded bg-slate-100 text-slate-600 text-[9.5px] font-extrabold uppercase">${esc(p.category)}</span>
                        <div class="text-xs font-bold text-slate-800 truncate mt-1">${esc(p.caption || ep.governorate)}</div>
                      </div>
                    </div>`
                    )
                    .join('')}
                </div>`
              : `<div class="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">No photos logged for ${ep.governorate} yet. Upload photos above so they're organized by city and ready for your Movie!</div>`
          }
        </div>
      </div>
    `;
  }

  // ---------- View 3: Memory Vault ----------
  function renderMemoryVault() {
    const q = (state.vaultSearch || '').trim().toLowerCase();
    const filtered = photos.filter((p) => {
      const ep = getEpisode(p.episodeId);
      if (state.vaultEpisodeFilter !== 'All' && p.episodeId !== state.vaultEpisodeFilter) return false;
      if (state.vaultCatFilter !== 'All' && p.category !== state.vaultCatFilter) return false;
      if (q) {
        const hay = `${p.caption || ''} ${p.category || ''} ${ep?.governorate || ''} ${ep?.title || ''} ${ep?.month || ''}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-6 fade-up">
        <section class="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <div class="text-[11px] font-extrabold uppercase tracking-wider text-emerald-700">Instant Search · Organized by City, Food &amp; Moments</div>
            <h1 class="font-editorial text-4xl font-bold text-[#0F2347]">Personal Memory Vault</h1>
          </div>
          <button onclick="Roamd.openMovie()" class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">
            <i data-lucide="film" class="w-4 h-4 text-emerald-400"></i><span>Play Vault as Movie</span>
          </button>
        </section>

        <section class="bg-white rounded-2xl border border-slate-200 p-3.5 flex flex-wrap items-center gap-2.5">
          <div class="relative flex-1 min-w-[200px]">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"></i>
            <input type="text" value="${esc(state.vaultSearch)}" oninput="Roamd.setVaultSearch(this.value)" placeholder="Search by city, dish, attraction, or caption..." class="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500" />
          </div>
          <select onchange="Roamd.setVaultEpisode(this.value)" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white">
            <option value="All">All 12 Months / Cities</option>
            ${EPISODES.map((e) => `<option value="${e.id}" ${state.vaultEpisodeFilter === e.id ? 'selected' : ''}>${e.monthShort} · ${e.governorate}</option>`).join('')}
          </select>
          <select onchange="Roamd.setVaultCat(this.value)" class="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white">
            ${['All', 'Attraction', 'Food', 'Culture', 'Religious', 'Family', 'Sunset'].map((c) => `<option value="${c}" ${state.vaultCatFilter === c ? 'selected' : ''}>${c === 'All' ? 'All Categories' : c}</option>`).join('')}
          </select>
        </section>

        <form onsubmit="Roamd.uploadPhoto(event, this.episodeId.value)" class="bg-white rounded-2xl border border-dashed border-emerald-300 p-4 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center">
          <div class="sm:col-span-3"><select name="episodeId" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs font-bold bg-white">${EPISODES.map((e) => `<option value="${e.id}">${e.monthShort} · ${e.governorate}</option>`).join('')}</select></div>
          <div class="sm:col-span-2"><select name="category" class="w-full px-2.5 py-2 rounded-xl border border-slate-200 text-xs bg-white"><option>Attraction</option><option>Food</option><option>Culture</option><option>Religious</option><option>Family</option><option>Sunset</option></select></div>
          <div class="sm:col-span-3"><input name="caption" placeholder="Caption / memory..." class="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs" /></div>
          <div class="sm:col-span-2"><input name="file" type="file" accept="image/*" multiple required class="w-full text-[11px] file:py-1 file:px-2 file:rounded-lg file:border-0 file:bg-emerald-50 file:text-emerald-700 file:font-bold" /></div>
          <div class="sm:col-span-2"><button type="submit" class="w-full py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold cursor-pointer">+ Add to Vault</button></div>
        </form>

        ${
          filtered.length
            ? `<section class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                ${filtered
                  .map((p) => {
                    const ep = getEpisode(p.episodeId);
                    return `
                      <div class="group bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs hover:shadow-lg transition-all">
                        <div class="relative h-48 overflow-hidden">
                          <img onclick="Roamd.openLightbox('${p.id}')" src="${p.dataUrl}" alt="${esc(p.caption)}" class="w-full h-full object-cover cursor-pointer group-hover:scale-105 transition-transform duration-300" />
                          <span class="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full bg-black/55 text-white text-[10px] font-extrabold">${ep?.monthShort} · ${esc(ep?.governorate.split('(')[0].trim())}</span>
                          <button onclick="Roamd.deletePhoto('${p.id}')" class="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-3.5 h-3.5"></i></button>
                        </div>
                        <div class="p-3 space-y-1">
                          <span class="px-2 py-0.5 rounded-full border text-[10px] font-extrabold ${catBadgeClass(p.category)}">${esc(p.category)}</span>
                          <div class="text-xs font-bold text-slate-900">${esc(p.caption || ep?.title || '')}</div>
                        </div>
                      </div>`;
                  })
                  .join('')}
              </section>`
            : `<div class="bg-white rounded-3xl border border-slate-200 p-12 text-center space-y-2">
                <div class="w-12 h-12 mx-auto rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center"><i data-lucide="images" class="w-6 h-6"></i></div>
                <div class="text-sm font-extrabold text-[#0F2347]">Your Memory Vault is ready</div>
                <p class="text-xs text-slate-500 max-w-md mx-auto">Upload photos from any trip above or inside any Episode's Trip Hub. Everything stays searchable by city, month, and category.</p>
              </div>`
        }
      </main>
    `;
  }

  // ---------- View 4: 12-Episode Storyboard ----------
  function renderStoryboard() {
    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-6 fade-up">
        <section class="rounded-3xl bg-slate-950 text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div class="space-y-1.5">
            <div class="text-[11px] font-extrabold uppercase tracking-[0.2em] text-amber-400">Roamd Originals · 12-Episode Season</div>
            <h1 class="font-editorial text-4xl font-bold">${esc(state.seriesTitle)}</h1>
            <p class="text-xs sm:text-sm text-slate-400">Your entire year laid out as a cinematic 12-episode storyboard—ready to watch as a family movie or documentary series anytime.</p>
          </div>
          <button onclick="Roamd.openMovie()" class="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-lg cursor-pointer">
            <i data-lucide="play" class="w-4 h-4 fill-current"></i><span>Watch Full 12-Episode Movie</span>
          </button>
        </section>

        <section class="space-y-4">
          ${EPISODES.map((ep) => {
            const epPhotos = getEpisodePhotos(ep.id);
            const visited = getEpisodePlaces(ep).filter((p) => state.visitedPlaces[p.id]);
            const tried = getEpisodeFood(ep).filter((f) => state.triedFood[f.id]?.tried);
            const note = state.episodeNotes[ep.id] || '';
            const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);
            return `
              <div class="bg-white rounded-3xl border border-slate-200 p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center shadow-xs">
                <div class="lg:col-span-3 h-36 rounded-2xl p-4 text-white flex flex-col justify-between relative overflow-hidden" style="${
                  epPhotos[0]
                    ? `background: linear-gradient(180deg, rgba(15,35,71,0.3), rgba(15,35,71,0.85)), url('${epPhotos[0].dataUrl}') center/cover;`
                    : `background: ${ep.heroGradient};`
                }">
                  <span class="text-[10.5px] font-extrabold uppercase tracking-wider bg-black/35 px-2.5 py-0.5 rounded-full w-fit">EP ${String(ep.episode).padStart(2, '0')} · ${ep.monthShort}</span>
                  <div>
                    <div class="text-[11px] font-bold text-white/80">${isSwapped ? ep.pricing.intlAlt.dest : ep.governorate}</div>
                    <div class="font-editorial text-xl font-bold leading-tight">${ep.title}</div>
                  </div>
                </div>
                <div class="lg:col-span-6 space-y-2">
                  <div class="flex flex-wrap items-center gap-2">
                    <span class="px-2.5 py-0.5 rounded-full border text-[10.5px] font-extrabold ${statusBadgeClass(getStatus(ep.id))}">${getStatus(ep.id)}</span>
                    <span class="text-xs font-bold text-slate-500">${ep.season} · ${ep.climate.avgC}</span>
                  </div>
                  <p class="text-xs text-slate-700 leading-relaxed">${note ? `“${esc(note)}”` : esc(ep.subtitle + ' — ' + ep.climate.note)}</p>
                  <div class="flex flex-wrap gap-1.5 pt-1">
                    ${visited.slice(0, 3).map((v) => `<span class="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">✓ ${esc(v.name)}</span>`).join('')}
                    ${tried.slice(0, 2).map((f) => `<span class="px-2 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold">🍽 ${esc(f.dish)}</span>`).join('')}
                    ${epPhotos.length ? `<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-bold">📷 ${epPhotos.length} photo${epPhotos.length > 1 ? 's' : ''}</span>` : ''}
                  </div>
                </div>
                <div class="lg:col-span-3 flex lg:flex-col items-center lg:items-end justify-end gap-2">
                  <button onclick="Roamd.openMovie('${ep.id}')" class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">
                    <i data-lucide="play" class="w-3.5 h-3.5 fill-current"></i><span>Play Episode</span>
                  </button>
                  <button onclick="Roamd.openEpisode('${ep.id}')" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold cursor-pointer">
                    <span>Edit / Add Photos</span><i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
                  </button>
                </div>
              </div>
            `;
          }).join('')}
        </section>
      </main>
    `;
  }

  // ---------- Cinematic Movie Player ----------
  let movieSlides = [], movieIdx = 0, moviePlaying = true, movieTimer = null, movieSpeedMs = 5500;

  function buildMovieSlides(singleEpId) {
    const eps = singleEpId ? [getEpisode(singleEpId)] : EPISODES;
    const slides = [];
    for (const ep of eps) {
      const epPhotos = getEpisodePhotos(ep.id);
      const visited = getEpisodePlaces(ep).filter((p) => state.visitedPlaces[p.id]).map((p) => p.name);
      const tried = getEpisodeFood(ep).filter((f) => state.triedFood[f.id]?.tried).map((f) => f.dish);
      const isSwapped = state.scopeMode === 'global' && Boolean(state.swappedEpisodes[ep.id]);
      const destLabel = isSwapped ? ep.pricing.intlAlt.dest : ep.governorate;

      slides.push({
        headline: ep.title,
        kicker: `EPISODE ${String(ep.episode).padStart(2, '0')} · ${ep.month.toUpperCase()} · ${destLabel.toUpperCase()}`,
        subtitle: state.episodeNotes[ep.id] || ep.subtitle,
        highlights: [...visited.slice(0, 2), ...tried.slice(0, 2)],
        bg: ep.heroGradient,
        photoUrl: epPhotos[0]?.dataUrl || '',
      });
      for (const p of epPhotos) {
        slides.push({
          kicker: `${ep.month.toUpperCase()} · ${destLabel.toUpperCase()} · ${p.category.toUpperCase()}`,
          headline: p.caption || ep.title,
          subtitle: state.episodeNotes[ep.id] || ep.subtitle,
          photoUrl: p.dataUrl,
          bg: ep.heroGradient,
        });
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
      <div class="relative flex-1 overflow-hidden flex flex-col justify-between p-6 sm:p-10">
        <div class="absolute inset-0 overflow-hidden">
          ${s.photoUrl ? `<img src="${s.photoUrl}" class="w-full h-full object-cover kb-active opacity-70" />` : `<div class="w-full h-full kb-active" style="background: ${s.bg};"></div>`}
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/35 to-slate-950/60"></div>
        </div>
        <div class="relative z-10 flex items-center justify-between gap-4">
          <div class="flex items-center gap-3">
            <div class="roamd-wordmark text-xl text-white">Roam<span class="text-emerald-400">d</span><span class="roamd-dot"></span></div>
            <span class="text-xs font-bold text-slate-300 hidden sm:inline">· ${esc(state.seriesTitle)}</span>
          </div>
          <div class="flex items-center gap-2">
            <select onchange="Roamd.setMovieSpeed(Number(this.value))" class="px-2.5 py-1.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-bold cursor-pointer">
              <option value="3500" ${movieSpeedMs === 3500 ? 'selected' : ''} class="text-slate-900">Fast (3.5s)</option>
              <option value="5500" ${movieSpeedMs === 5500 ? 'selected' : ''} class="text-slate-900">Cinematic (5.5s)</option>
              <option value="8000" ${movieSpeedMs === 8000 ? 'selected' : ''} class="text-slate-900">Relaxed (8s)</option>
            </select>
            <button onclick="Roamd.closeMovie()" class="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center cursor-pointer"><i data-lucide="x" class="w-5 h-5"></i></button>
          </div>
        </div>
        <div class="relative z-10 max-w-3xl space-y-3 fade-up pb-4">
          <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-emerald-300 text-[11px] font-extrabold tracking-widest uppercase backdrop-blur-md">${esc(s.kicker)}</div>
          <h2 class="font-editorial text-4xl sm:text-6xl font-bold leading-tight text-white drop-shadow">${esc(s.headline)}</h2>
          <p class="text-sm sm:text-lg text-slate-200 leading-relaxed max-w-2xl">${esc(s.subtitle)}</p>
          ${s.highlights?.length ? `<div class="flex flex-wrap gap-2 pt-1">${s.highlights.map((h) => `<span class="px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-emerald-200 text-xs font-bold">✓ ${esc(h)}</span>`).join('')}</div>` : ''}
        </div>
        <div class="relative z-10 space-y-3">
          <div class="w-full h-1.5 rounded-full bg-white/15 overflow-hidden"><div class="h-full bg-emerald-400 transition-all duration-300" style="width:${pct}%"></div></div>
          <div class="flex items-center justify-between text-xs font-bold text-slate-300">
            <div class="flex items-center gap-2">
              <button onclick="Roamd.moviePrev()" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer">← Prev</button>
              <button onclick="Roamd.movieToggle()" class="px-4 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold cursor-pointer">${moviePlaying ? '❚❚ Pause' : '▶ Play'}</button>
              <button onclick="Roamd.movieNext()" class="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer">Next →</button>
            </div>
            <div class="font-mono-num">Scene ${movieIdx + 1} / ${movieSlides.length}</div>
          </div>
        </div>
      </div>
    `;
    if (window.lucide) lucide.createIcons();
  }

  function scheduleMovieTick() {
    clearTimeout(movieTimer);
    if (!moviePlaying) return;
    movieTimer = setTimeout(() => {
      movieIdx = (movieIdx + 1) % movieSlides.length;
      renderMovieSlide();
      scheduleMovieTick();
    }, movieSpeedMs);
  }

  // ---------- View 5: AI Social Media Studio & Marketing Plan ----------
  function renderSocialStudio(metrics) {
    const ep = getEpisode(state.selectedEpisodeId);
    const domEgp = calcDomestic3NightEgp(ep);
    const intlEgp = calcIntl3NightEgp(ep);
    const igPost = `🌍 EPISODE ${String(ep.episode).padStart(2, '0')} · ${ep.governorate.toUpperCase()} (${ep.month})\n\nWe planned our entire year with Roamd—matching climate (${ep.climate.avgC}), remote-work Wi-Fi (${ep.remoteWork.score}/10), and family + 3-cat travel comfort.\n\n✨ Must-See: ${ep.attractions[0]?.name}\n🍽 Must-Try: ${ep.food[0]?.dish} at ${ep.food[0]?.name}\n💡 Smart Timing: ${ep.pricing.advanceBooking}\n\nFollow our 12-Episode 2027 Travel Series on Roamd — Your Year, Mapped. Your Memories, Filmed.\n#Roamd #RemoteWorkTravel #TravelOS #${ep.governorate.replace(/[^a-zA-Z]/g, '')} #FamilyTravel`;
    const liPost = `Building Roamd in public while living it for 12 months.\n\nMost travel apps only book a flight or pin a restaurant. None help a remote-working founder & family plan an entire year around:\n• Seasonal climate & holiday rate spikes\n• Low / Mid / Luxury budget scenarios in EGP, USD, EUR & GBP\n• Real-time domestic vs. international cost swaps (e.g., ${ep.governorate} at ${fmtMoney(domEgp)} vs. ${ep.pricing.intlAlt?.dest || 'global'} at ${fmtMoney(intlEgp)})\n• Pet-friendly (3 cats!) & multi-generational travel\n• A searchable Memory Vault that turns the year into a 12-episode movie.\n\nEpisode ${String(ep.episode).padStart(2, '0')}: ${ep.title}. Pilot v1 is live at roamd.web.app.`;
    const reelScript = `[0–3s HOOK] Stop scrolling through 10,000 camera roll photos to find one trip.\n[3–8s PROBLEM] Planning a full year of travel around work, weather, holidays, and high-season hotel spikes is chaos.\n[8–15s REVEAL] Meet Roamd—your Year-Long Travel OS. Switch Budget Tiers, toggle Remote Work & Pet-Friendly, and let AI tell you when flying abroad is cheaper than peak local resorts.\n[15–22s MAGIC] Log every attraction, dish, ticket & photo—then hit Play to watch your whole year as a 12-episode movie.\n[22–25s CTA] Try the Roamd Pilot at roamd.web.app.`;

    return `
      <main class="max-w-7xl mx-auto px-4 sm:px-6 py-7 space-y-6 fade-up">
        <section class="rounded-3xl bg-[#0F2347] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xl">
          <div class="space-y-1.5">
            <div class="text-[11px] font-extrabold uppercase tracking-[0.2em] text-emerald-300">Roamd AI Social Media Studio</div>
            <h1 class="font-editorial text-4xl font-bold">Content Generator &amp; Launch Marketing Plan</h1>
            <p class="text-xs sm:text-sm text-slate-300">Generate ready-to-publish Instagram, LinkedIn &amp; Reel scripts from any Episode—plus your 90-day Roamd growth roadmap.</p>
          </div>
          <select onchange="Roamd.selectStudioEpisode(this.value)" class="px-3.5 py-2.5 rounded-xl bg-white text-[#0F2347] text-xs font-extrabold cursor-pointer">
            ${EPISODES.map((e) => `<option value="${e.id}" ${e.id === ep.id ? 'selected' : ''}>EP ${String(e.episode).padStart(2, '0')} · ${e.governorate}</option>`).join('')}
          </select>
        </section>

        <section class="grid grid-cols-1 lg:grid-cols-3 gap-5">
          ${[
            ['Instagram Carousel / Post', 'instagram', 'rose', igPost],
            ['LinkedIn Founder Update', 'linkedin', 'sky', liPost],
            ['25-Sec Reel / TikTok Script', 'video', 'emerald', reelScript],
          ]
            .map(
              ([title, icon, col, txt], i) => `
            <div class="bg-white rounded-3xl border border-slate-200 p-5 flex flex-col justify-between space-y-3 shadow-xs">
              <div class="space-y-2.5">
                <div class="flex items-center justify-between">
                  <span class="text-xs font-extrabold text-[#0F2347] flex items-center gap-2"><i data-lucide="${icon}" class="w-4 h-4 text-${col}-600"></i>${title}</span>
                  <button onclick="Roamd.copyText('studioPost${i}')" class="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-[#0F2347] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer">Copy</button>
                </div>
                <textarea id="studioPost${i}" rows="11" class="w-full p-3 rounded-xl bg-slate-50 border border-slate-200 text-xs leading-relaxed text-slate-700 outline-none focus:bg-white focus:border-emerald-500">${esc(txt)}</textarea>
              </div>
            </div>`
            )
            .join('')}
        </section>

        <section class="bg-white rounded-3xl border border-slate-200 p-6 space-y-4">
          <h2 class="text-base font-extrabold text-[#0F2347]">90-Day Roamd Launch &amp; Partnership Marketing Plan</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <div class="text-[10.5px] font-extrabold uppercase text-emerald-700">Phase 1 · Days 1–30 (Founder Pilot)</div>
              <div class="font-extrabold text-slate-900">“12 Months, 12 Episodes” Live Diary</div>
              <p class="text-slate-600 leading-relaxed">Document your real remote-work + family + 3-cat trips on Instagram Reels &amp; LinkedIn. Invite 25 friends &amp; remote-working couples to test Roamd v1.</p>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <div class="text-[10.5px] font-extrabold uppercase text-amber-700">Phase 2 · Days 31–60 (Partner Flywheel)</div>
              <div class="font-extrabold text-slate-900">Restaurants, Boutique Lodges &amp; Pet-Friendly Stays</div>
              <p class="text-slate-600 leading-relaxed">Onboard 20–30 curated partner restaurants &amp; boutique hotels (El Gouna, Dahab, Luxor, Sahel, Cairo) with “Roamd Member Perks” &amp; affiliate booking links.</p>
            </div>
            <div class="p-4 rounded-2xl bg-slate-50 border border-slate-100 space-y-1.5">
              <div class="text-[10.5px] font-extrabold uppercase text-sky-700">Phase 3 · Days 61–90 (Regional Scale)</div>
              <div class="font-extrabold text-slate-900">MENA &amp; Global Expansion</div>
              <p class="text-slate-600 leading-relaxed">Launch Season 02 packs (UAE, Oman, Jordan, Greece, Turkey, Cyprus) with live airline/hotel affiliate APIs (Skyscanner/Booking/Airbnb) + Pro subscription.</p>
            </div>
          </div>
        </section>
      </main>
    `;
  }

  // ---------- Main Render ----------
  function render() {
    const root = document.getElementById('app');
    if (!root) return;
    const metrics = computeMetrics();
    let body = '';
    if (state.view === 'year') body = renderYearPlan(metrics);
    else if (state.view === 'trip') body = renderTripHub();
    else if (state.view === 'vault') body = renderMemoryVault();
    else if (state.view === 'studio') body = renderSocialStudio(metrics);
    else body = renderStoryboard();

    root.innerHTML = `
      ${renderHeader(metrics)}
      ${body}
      <footer class="max-w-7xl mx-auto px-4 sm:px-6 py-8 mt-6 border-t border-slate-200/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
        <div class="flex items-center gap-2">
          <span class="roamd-wordmark text-base text-[#0F2347]">Roam<span class="roamd-d">d</span><span class="roamd-dot"></span></span>
          <span>· Seasonal Travel OS, AI Rate Engine &amp; Memory Vault · Pilot v1.0</span>
        </div>
        <div>Your Year, Mapped. Your Memories, Filmed. · Built to Scale Globally</div>
      </footer>
    `;
    if (window.lucide) lucide.createIcons();
    if (state.view === 'year') initYearMap();
  }

  let activeMap = null;
  function initYearMap() {
    const el = document.getElementById('roamdYearMap');
    if (!el || !window.L) return;
    if (activeMap) {
      try { activeMap.remove(); } catch {}
      activeMap = null;
    }
    const metaMap = window.ROAMD_MAP_META || {};
    const map = L.map(el, { scrollWheelZoom: false }).setView([27.3, 30.8], 6);
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      maxZoom: 18,
    }).addTo(map);

    const latlngs = [];
    for (const ep of EPISODES) {
      const m = metaMap[ep.id];
      if (!m || !m.coords) continue;
      latlngs.push(m.coords);
      const isDone = getStatus(ep.id) === 'Completed';
      const icon = L.divIcon({
        className: 'roamd-pin',
        html: `<div style="width:28px;height:28px;border-radius:999px;background:${isDone ? '#059669' : '#0F2347'};color:#fff;border:2px solid #fff;box-shadow:0 3px 10px rgba(0,0,0,0.28);display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:800;font-family:JetBrains Mono,monospace;">${ep.episode}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
      });
      const domEgp = calcDomestic3NightEgp(ep);
      L.marker(m.coords, { icon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:Plus Jakarta Sans,sans-serif;min-width:190px;">
            <div style="font-size:10px;font-weight:800;color:#059669;text-transform:uppercase;">EP ${String(ep.episode).padStart(2, '0')} · ${ep.monthShort} 2027</div>
            <div style="font-size:14px;font-weight:800;color:#0F2347;margin:2px 0;">${esc(ep.governorate)}</div>
            <div style="font-size:11px;color:#475569;margin-bottom:6px;">☀ ${ep.climate.avgC} · 💻 ${ep.remoteWork.score}/10 · <b>${fmtMoney(domEgp)}</b>/3n</div>
            <div style="font-size:10.5px;color:#334155;margin-bottom:8px;">🧭 Best: <b>${esc(m.transit.best)}</b></div>
            <button onclick="Roamd.openEpisode('${ep.id}')" style="width:100%;padding:6px 10px;border-radius:8px;background:#0F2347;color:#fff;font-size:11px;font-weight:800;border:none;cursor:pointer;">Open Trip Hub →</button>
          </div>
        `);
    }
    if (latlngs.length > 1) {
      L.polyline(latlngs, { color: '#059669', weight: 2.5, dashArray: '6 8', opacity: 0.75 }).addTo(map);
    }
    activeMap = map;
  }

  // ---------- Public Actions ----------
  window.Roamd = {
    go(view) { state.view = view; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    openEpisode(epId) { state.selectedEpisodeId = epId; state.view = 'trip'; saveState(); render(); window.scrollTo({ top: 0, behavior: 'smooth' }); },
    setCurrency(c) { state.currency = c; saveState(); render(); },
    setBudgetTier(t) { state.budgetTier = t; saveState(); render(); showToast(`Switched to ${BUDGET_PROFILES[t].label}`); },
    setTravelMode(m) { state.travelMode = m; saveState(); render(); },
    setPartyType(p) { state.partyType = p; saveState(); render(); },
    togglePets() { state.petFriendly = !state.petFriendly; saveState(); render(); },
    setScopeMode(s) { state.scopeMode = s; saveState(); render(); },
    toggleIntlSwap(epId) {
      state.swappedEpisodes[epId] = !state.swappedEpisodes[epId];
      saveState();
      showToast(state.swappedEpisodes[epId] ? 'Swapped to international getaway' : 'Restored Egypt destination');
      render();
    },
    setRegionFilter(r) { state.regionFilter = r; render(); },
    setTripTab(t) { state.tripTab = t; saveState(); render(); },
    setGuideCat(c) { state.guideCatFilter = c; render(); },
    setEpisodeStatus(epId, st) { state.episodeStatus[epId] = st; saveState(); showToast(`Episode marked as ${st}`); render(); },
    togglePlace(placeId) { state.visitedPlaces[placeId] = !state.visitedPlaces[placeId]; saveState(); render(); },
    toggleFood(foodId) {
      const curr = state.triedFood[foodId] || { tried: false, rating: 5, note: '' };
      state.triedFood[foodId] = { ...curr, tried: !curr.tried };
      saveState();
      render();
    },
    saveFoodNote(foodId, note) {
      const curr = state.triedFood[foodId] || { tried: true, rating: 5, note: '' };
      state.triedFood[foodId] = { ...curr, tried: true, note };
      saveState();
      showToast('Dining note saved');
    },
    addCustomPlace(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const list = state.customPlaces[epId] || [];
      list.push({ id: 'cp-' + Date.now(), name: f.name.value.trim(), cat: f.cat.value, tip: f.tip.value.trim() || 'Custom stop added.' });
      state.customPlaces[epId] = list;
      saveState();
      showToast('Stop added to itinerary');
      render();
    },
    addCustomFood(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const list = state.customFood[epId] || [];
      const id = 'cf-' + Date.now();
      list.push({ id, name: f.name.value.trim(), dish: f.dish.value.trim(), partner: false, note: f.note.value.trim() || 'Added to dining log.' });
      state.customFood[epId] = list;
      state.triedFood[id] = { tried: true, rating: 5, note: '' };
      saveState();
      showToast('Restaurant & dish logged');
      render();
    },
    addBooking(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const list = state.bookings[epId] || [];
      list.push({ id: 'bk-' + Date.now(), type: f.type.value, title: f.title.value.trim(), ref: f.ref.value.trim(), date: f.date.value, costEgp: Number(f.costEgp.value || 0) });
      state.bookings[epId] = list;
      saveState();
      showToast('Ticket / booking saved');
      render();
    },
    deleteBooking(epId, bkId) {
      state.bookings[epId] = (state.bookings[epId] || []).filter((b) => b.id !== bkId);
      saveState();
      render();
    },
    saveEpisodeNote(epId, val) { state.episodeNotes[epId] = val; saveState(); showToast('Episode journal saved'); },
    async uploadPhoto(ev, epId) {
      ev.preventDefault();
      const f = ev.target;
      const files = Array.from(f.file.files || []);
      if (!files.length) return;
      const category = f.category.value;
      const caption = f.caption.value.trim();
      for (const file of files) {
        const dataUrl = await compressImageFile(file);
        const item = { id: 'ph-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6), episodeId: epId, category, caption: caption || file.name.replace(/\.[^.]+$/, ''), date: new Date().toISOString().slice(0, 10), dataUrl };
        await idbPutPhoto(item);
        photos.unshift(item);
      }
      f.reset();
      showToast(`Saved ${files.length} photo${files.length > 1 ? 's' : ''} to Memory Vault`);
      render();
    },
    async deletePhoto(id) { await idbDeletePhoto(id); photos = photos.filter((p) => p.id !== id); showToast('Photo removed'); render(); },
    setVaultSearch(v) { state.vaultSearch = v; render(); },
    setVaultEpisode(v) { state.vaultEpisodeFilter = v; render(); },
    setVaultCat(v) { state.vaultCatFilter = v; render(); },
    openLightbox(photoId) {
      const p = photos.find((x) => x.id === photoId);
      const modal = document.getElementById('lightboxModal');
      if (!p || !modal) return;
      const ep = getEpisode(p.episodeId);
      modal.innerHTML = `
        <div class="max-w-4xl w-full bg-slate-900 rounded-3xl overflow-hidden border border-white/10 shadow-2xl">
          <div class="relative bg-black flex items-center justify-center max-h-[75vh]">
            <img src="${p.dataUrl}" class="max-h-[75vh] object-contain" />
            <button onclick="Roamd.closeLightbox()" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center cursor-pointer">✕</button>
          </div>
          <div class="p-4 flex items-center justify-between text-white">
            <div>
              <div class="text-[11px] font-extrabold text-emerald-400 uppercase">${ep?.month} · ${ep?.governorate} · ${esc(p.category)}</div>
              <div class="text-sm font-bold mt-0.5">${esc(p.caption)}</div>
            </div>
            <div class="text-xs font-mono-num text-slate-400">${esc(p.date)}</div>
          </div>
        </div>
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    },
    closeLightbox() { const m = document.getElementById('lightboxModal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } },
    openMovie(singleEpId) {
      movieSlides = buildMovieSlides(singleEpId);
      movieIdx = 0;
      moviePlaying = true;
      const modal = document.getElementById('movieModal');
      modal.classList.remove('hidden');
      modal.classList.add('flex');
      renderMovieSlide();
      scheduleMovieTick();
    },
    closeMovie() { clearTimeout(movieTimer); const m = document.getElementById('movieModal'); if (m) { m.classList.add('hidden'); m.classList.remove('flex'); } },
    movieToggle() { moviePlaying = !moviePlaying; renderMovieSlide(); scheduleMovieTick(); },
    movieNext() { movieIdx = (movieIdx + 1) % movieSlides.length; renderMovieSlide(); scheduleMovieTick(); },
    moviePrev() { movieIdx = (movieIdx - 1 + movieSlides.length) % movieSlides.length; renderMovieSlide(); scheduleMovieTick(); },
    setMovieSpeed(ms) { movieSpeedMs = ms; scheduleMovieTick(); },
    selectStudioEpisode(epId) { state.selectedEpisodeId = epId; saveState(); render(); },
    copyText(elId) {
      const el = document.getElementById(elId);
      if (!el) return;
      navigator.clipboard?.writeText(el.value);
      showToast('Copied post to clipboard');
    },
    openSignIn() {
      const modal = document.getElementById('lightboxModal');
      if (!modal) return;
      const isFounder = (state.userEmail || '').toLowerCase() === FOUNDER_EMAIL;
      modal.innerHTML = `
        <div class="max-w-md w-full bg-white rounded-3xl p-6 space-y-4 shadow-2xl border border-slate-200">
          <div class="flex items-center justify-between">
            <div class="roamd-wordmark text-2xl text-[#0F2347]">Roam<span class="roamd-d">d</span><span class="roamd-dot"></span></div>
            <button onclick="Roamd.closeLightbox()" class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center cursor-pointer">✕</button>
          </div>
          <div>
            <h3 class="text-base font-extrabold text-[#0F2347]">Sign In to Roamd</h3>
            <p class="text-xs text-slate-500 mt-0.5">Sign in with your Founder or Traveler account (Firebase Authentication).</p>
          </div>
          ${
            state.userEmail
              ? `<div class="space-y-3">
                  <div class="p-3 rounded-xl border text-xs flex items-center justify-between ${isFounder ? 'bg-amber-50 border-amber-200 text-amber-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'}">
                    <div><div class="font-extrabold">${isFounder ? '👑 Founder Access Active' : '✓ Signed In'}</div><div class="text-[11px] opacity-80">${esc(state.userEmail)}</div></div>
                    <button onclick="Roamd.signOut()" class="px-2.5 py-1 rounded-lg bg-white border border-slate-200 text-rose-700 font-extrabold cursor-pointer">Sign Out</button>
                  </div>
                  <form onsubmit="Roamd.changePassword(event)" class="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5">
                    <div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-600">Account Security · Update Password</div>
                    <input name="newPassword" type="password" minlength="6" required placeholder="New password (min 6 characters)" class="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white text-xs outline-none focus:border-emerald-500" />
                    <div id="pwdMsg" class="text-[11px] font-bold hidden"></div>
                    <div class="flex items-center gap-2">
                      <button type="submit" class="flex-1 py-2 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">Update Password</button>
                      <button type="button" onclick="Roamd.sendResetEmail()" class="px-3 py-2 rounded-xl bg-white border border-slate-200 text-slate-700 text-xs font-bold cursor-pointer">Email Reset Link</button>
                    </div>
                  </form>
                </div>`
              : `<form onsubmit="Roamd.submitSignIn(event)" class="space-y-3">
                  <input name="email" type="email" required placeholder="Email (e.g. ehabramadan@gmail.com)" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500" />
                  <input name="password" type="password" required placeholder="Password" class="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs outline-none focus:border-emerald-500" />
                  <div id="signInErr" class="text-[11px] font-bold text-rose-600 hidden"></div>
                  <button type="submit" class="w-full py-2.5 rounded-xl bg-[#0F2347] hover:bg-slate-800 text-white text-xs font-extrabold cursor-pointer">Sign In</button>
                </form>`
          }
        </div>
      `;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    },
    async submitSignIn(ev) {
      ev.preventDefault();
      const email = ev.target.email.value.trim();
      const password = ev.target.password.value;
      const errEl = document.getElementById('signInErr');
      if (errEl) { errEl.classList.add('hidden'); errEl.textContent = ''; }
      try {
        if (fbAuth) {
          await fbAuth.signInWithEmailAndPassword(email, password);
        }
        state.userEmail = email;
        saveState();
        this.closeLightbox();
        const role = email.toLowerCase() === FOUNDER_EMAIL ? 'Founder' : 'Traveler';
        showToast(`Welcome back, ${role}!`);
        render();
      } catch (e) {
        if (errEl) {
          errEl.textContent = e?.message || 'Sign-in failed. Please check your credentials.';
          errEl.classList.remove('hidden');
        }
      }
    },
    async signOut() {
      try { if (fbAuth) await fbAuth.signOut(); } catch {}
      state.userEmail = '';
      saveState();
      this.closeLightbox();
      showToast('Signed out');
      render();
    },
    async changePassword(ev) {
      ev.preventDefault();
      const pw = ev.target.newPassword.value;
      const msg = document.getElementById('pwdMsg');
      try {
        if (!fbAuth || !fbAuth.currentUser) throw new Error('Please sign in first to update your password.');
        await fbAuth.currentUser.updatePassword(pw);
        ev.target.reset();
        if (msg) { msg.textContent = '✓ Password updated successfully.'; msg.className = 'text-[11px] font-bold text-emerald-700'; }
        showToast('Password updated');
      } catch (e) {
        if (msg) { msg.textContent = e?.message || 'Sign out & sign back in to update password.'; msg.className = 'text-[11px] font-bold text-rose-600'; }
      }
    },
    async sendResetEmail() {
      const msg = document.getElementById('pwdMsg');
      try {
        if (!fbAuth || !state.userEmail) throw new Error('No email on file.');
        await fbAuth.sendPasswordResetEmail(state.userEmail);
        if (msg) { msg.textContent = `✓ Reset email sent to ${state.userEmail}`; msg.className = 'text-[11px] font-bold text-emerald-700'; }
        showToast('Password reset email sent');
      } catch (e) {
        if (msg) { msg.textContent = e?.message || 'Could not send reset email.'; msg.className = 'text-[11px] font-bold text-rose-600'; }
      }
    },
    exportBackup() {
      const blob = new Blob([JSON.stringify({ exportedAt: new Date().toISOString(), state }, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `roamd-egypt-2027-backup.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Roamd backup exported');
    },
  };

  (async function boot() {
    photos = await idbGetAllPhotos();
    if (fbAuth) {
      fbAuth.onAuthStateChanged((user) => {
        if (user?.email && state.userEmail !== user.email) {
          state.userEmail = user.email;
          saveState();
          render();
        }
      });
    }
    render();
  })();
})();
