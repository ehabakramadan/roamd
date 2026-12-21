// Roamd — Egypt 2027 Complete 12-Month Seasonal Planner, Budget Tiers, Global Smart Swaps & Remote-Work Scores

window.ROAMD_FX = {
  EGP: { symbol: 'EGP', rate: 1, decimals: 0 },
  USD: { symbol: '$', rate: 1 / 50.5, decimals: 0 },
  EUR: { symbol: '€', rate: 1 / 54.5, decimals: 0 },
  GBP: { symbol: '£', rate: 1 / 64.0, decimals: 0 },
};

window.ROAMD_EGYPT_2027 = [
  {
    id: 'ep-01-luxor-aswan',
    episode: 1,
    month: 'January 2027',
    monthShort: 'Jan',
    season: 'Peak Winter Sun',
    region: 'Upper Egypt',
    governorate: 'Luxor & Aswan',
    title: 'The Golden Nile Awakening',
    subtitle: 'Temples, Hot-Air Balloons & Winter Sun on the Nile',
    climate: { avgC: '22°C', lowC: '9°C', badge: 'Ideal Winter', note: 'Crisp sunny days, cool evenings—best month of the year for Upper Egypt.' },
    occasions: ['Coptic Christmas (Jan 7)', 'Revolution Day / Police Day (Jan 25)'],
    remoteWork: { score: 8.2, mode: 'Business & Leisure', wifi: 'Fast Wi-Fi in 5★ Nile hotels & West Bank lodges', coworking: 'Hilton Luxor Terrace · Al Moudira Courtyard', vibe: 'Work mornings overlooking the Nile, explore temples at golden hour.' },
    heroGradient: 'linear-gradient(135deg, #1E3A5F 0%, #B45309 65%, #F59E0B 100%)',
    pricing: {
      demand: 'High Season',
      demandTone: 'rose',
      advanceBooking: 'Book 5–6 months ahead (Jul–Aug 2026)',
      flightTrend: 'Peak Cairo–Luxor / Aswan fares (fly Tue/Wed to save ~30%)',
      aiAdvice: 'January is Upper Egypt’s highest-demand month due to European winter travelers. Lock Nile cruises and flights 5–6 months early, or shift after Jan 15 for ~20% lower room rates.',
      tiers: {
        low: { stay: 'West Bank Boutique Guesthouse (Malkata / Al Moudira Annex)', nightlyEgp: 3800, transport: 'Sleeper Train / Economy Domestic', transportEgp: 4200, dailyFoodActEgp: 2200 },
        mid: { stay: 'Hilton Luxor Resort & Spa / Steigenberger Nile Palace', nightlyEgp: 11500, transport: 'EgyptAir Economy (Booked 5m Early)', transportEgp: 9800, dailyFoodActEgp: 4500 },
        high: { stay: 'Sofitel Winter Palace + Private Boutique Dahabiya', nightlyEgp: 32000, transport: 'EgyptAir Business + Private Chauffeur', transportEgp: 24000, dailyFoodActEgp: 9500 }
      },
      intlAlt: {
        dest: 'Muscat & Jabal Akhdar, Oman',
        region: 'MENA · 3.5h Direct Flight',
        climate: '24°C Sunny Winter',
        total3NightEgp: { low: 34000, mid: 62000, high: 125000 },
        why: 'Direct flights from Cairo + warm winter beaches & mountain resorts; comparable or lower than peak Luxor 5★ luxury cruises.',
        wifiScore: 9.2
      }
    },
    attractions: [
      { id: 'lx-1', name: 'Karnak Temple Complex', cat: 'Touristic', tip: 'Arrive at 6:30 AM before tour buses for empty Hypostyle Hall photos.' },
      { id: 'lx-2', name: 'Valley of the Kings & Hatshepsut Temple', cat: 'Touristic', tip: 'Pair with a sunrise hot-air balloon over the West Bank.' },
      { id: 'lx-3', name: 'Luxor Temple Illuminated at Night', cat: 'Cultural', tip: 'Walk the restored Avenue of Sphinxes right after sunset.' },
      { id: 'lx-4', name: 'Abu Haggag Mosque (Inside Luxor Temple)', cat: 'Religious', tip: '13th-century mosque built directly atop ancient temple columns—living history.' },
      { id: 'lx-5', name: 'Philae Temple & Unfinished Obelisk (Aswan)', cat: 'Touristic', tip: 'Take a private motorboat across Lake Nasser at dawn.' }
    ],
    food: [
      { id: 'lx-f1', name: 'Sofra Restaurant & Café (Luxor)', dish: 'Pigeon Stuffed with Freekeh & Tagine', partner: true, note: '1930s heritage house; reserve rooftop for family dinner.' },
      { id: 'lx-f2', name: '1886 Restaurant at Sofitel Winter Palace', dish: 'Fine Dining Nile Heritage Menu', partner: false, note: 'Iconic historic setting for a special family evening.' },
      { id: 'lx-f3', name: 'Al-Sahaby Lane Restaurant', dish: 'Slow-cooked Lamb Fattah & Karkadeh', partner: true, note: 'Direct sunset views over Luxor Temple.' }
    ],
    familyTip: 'Book a 3-night Dahabiya or boutique Nile cruise between Luxor and Aswan so the family unpacks once.'
  },
  {
    id: 'ep-02-siwa',
    episode: 2,
    month: 'February 2027',
    monthShort: 'Feb',
    season: 'Cool Desert Serenity',
    region: 'Western Desert',
    governorate: 'Matrouh (Siwa Oasis)',
    title: 'Salt Lakes & Mud-Brick Stars',
    subtitle: 'Pre-Ramadan Reset in Egypt’s Most Magical Oasis',
    climate: { avgC: '20°C', lowC: '7°C', badge: 'Crisp & Clear', note: 'Sunny desert days, cold starry nights—bring warm layers.' },
    occasions: ['Start of Ramadan 2027 (~Feb 8)', 'Siwa Date Harvest Season Finale'],
    remoteWork: { score: 6.4, mode: 'Leisure / Hybrid', wifi: 'Moderate 4G (bring pocket router for video calls)', coworking: 'Palm-grove eco-lodge lounges', vibe: 'Deep-focus strategy week; schedule heavy Zoom calls for Cairo.' },
    heroGradient: 'linear-gradient(135deg, #0F2347 0%, #0E7490 55%, #38BDF8 100%)',
    pricing: {
      demand: 'Shoulder Season',
      demandTone: 'amber',
      advanceBooking: 'Book 2–3 months ahead (especially Adrère Amellal)',
      flightTrend: 'Road trip via Alamein/Matrouh (zero airfare surge; private SUV ideal)',
      aiAdvice: 'Early February before Ramadan offers mild weather and fair boutique lodge rates. Reserve eco-lodges 3 months ahead.',
      tiers: {
        low: { stay: 'Shali Eco-Lodge / Palm Trees Hotel', nightlyEgp: 2900, transport: 'Self-Drive / Comfortable Bus', transportEgp: 2800, dailyFoodActEgp: 1800 },
        mid: { stay: 'Taziry Eco-Village / Qasr El Salam', nightlyEgp: 8500, transport: 'Private Family SUV + 4x4 Safari', transportEgp: 8500, dailyFoodActEgp: 3600 },
        high: { stay: 'Adrère Amellal Desert Eco-Lodge (All-Inclusive)', nightlyEgp: 38000, transport: 'Private VIP Van + Dedicated Desert Guide', transportEgp: 18000, dailyFoodActEgp: 6000 }
      },
      intlAlt: {
        dest: 'Wadi Rum & Dead Sea, Jordan',
        region: 'MENA · 1.2h Flight from Cairo',
        climate: '19°C Clear Desert',
        total3NightEgp: { low: 29000, mid: 56000, high: 112000 },
        why: 'Ultra-short flight from Cairo + luxury bubble camps with strong 5G; cheaper than Adrère Amellal on the High/Luxury tier.',
        wifiScore: 8.6
      }
    },
    attractions: [
      { id: 'sw-1', name: 'Siwa Salt Lakes (Floating Pools)', cat: 'Touristic', tip: 'Bring fresh water to rinse off after floating in crystal-turquoise brine.' },
      { id: 'sw-2', name: 'Shali Fortress (13th-Century Kershef Ruins)', cat: 'Cultural', tip: 'Climb to the top for panoramic sunset views over 300,000 palm trees.' },
      { id: 'sw-3', name: 'Temple of the Oracle (Amun)', cat: 'Cultural', tip: 'Where Alexander the Great was proclaimed son of Amun.' },
      { id: 'sw-4', name: 'Old Mosque of Shali & Sidi Soliman Shrine', cat: 'Religious', tip: 'Peaceful historic Amazigh mud-brick mosque right at the fortress base.' },
      { id: 'sw-5', name: 'Great Sand Sea 4x4 Safari & Fatnas Island', cat: 'Touristic', tip: 'Sunset tea on Fatnas Island followed by desert campfire dinner.' }
    ],
    food: [
      { id: 'sw-f1', name: 'Abdu Restaurant (Shali Square)', dish: 'Siwan Olive Chicken Tagine & Dates', partner: true, note: 'Warm family atmosphere; try fresh olive oil & mint tea.' },
      { id: 'sw-f2', name: 'Adrère Amellal Eco-Lodge', dish: 'Candlelit Organic Desert Feast', partner: false, note: 'No electricity—pure beeswax candlelight under the stars.' },
      { id: 'sw-f3', name: 'Ola Restaurant', dish: 'Abou Mardam (Underground Sand-Roasted Lamb)', partner: true, note: 'Order 4 hours ahead for authentic underground slow-roast.' }
    ],
    familyTip: 'Break the drive from Cairo with a night in Marsa Matrouh or Alamein so the journey stays relaxed for family.'
  },
  {
    id: 'ep-03-historic-cairo',
    episode: 3,
    month: 'March 2027',
    monthShort: 'Mar',
    season: 'Ramadan Nights & Eid Glow',
    region: 'Greater Cairo',
    governorate: 'Cairo',
    title: 'Lanterns of Historic Cairo',
    subtitle: 'Islamic Cairo, Coptic Heritage & Eid al-Fitr Celebrations',
    climate: { avgC: '24°C', lowC: '13°C', badge: 'Spring Breeze', note: 'Warm days and magical lantern-lit Ramadan evenings.' },
    occasions: ['Ramadan Nights (Al-Muizz & Khan El Khalili)', 'Eid al-Fitr (~Mar 10–12)', 'Mother’s Day (Mar 21)'],
    remoteWork: { score: 9.6, mode: 'Business & Leisure', wifi: 'High-speed Fiber & 5G across Zamalek, Maadi & New Cairo', coworking: 'Consoleya Downtown · The GrEEK Campus · Zamalek Cafés', vibe: 'Flexible daytime work, vibrant evening cultural outings & Sohour.' },
    heroGradient: 'linear-gradient(135deg, #1E1B4B 0%, #9A3412 55%, #F59E0B 100%)',
    pricing: {
      demand: 'Low–Mid (Ramadan Value)',
      demandTone: 'emerald',
      advanceBooking: 'Book 1–2 months ahead (3m ahead for Eid al-Fitr nights)',
      flightTrend: 'No domestic flight needed from Cairo; great Nile hotel Ramadan packages',
      aiAdvice: 'During Ramadan (before Eid), 5-star Cairo Nile hotels often drop room rates by 20–30% while offering unforgettable Iftar/Sohour tents.',
      tiers: {
        low: { stay: 'Boutique Zamalek Apartment / Staycation Base', nightlyEgp: 3200, transport: 'Uber / Careem Local', transportEgp: 1500, dailyFoodActEgp: 2200 },
        mid: { stay: 'Cairo Marriott Zamalek / Kempinski Nile Hotel', nightlyEgp: 12000, transport: 'Private Daily Driver', transportEgp: 4500, dailyFoodActEgp: 4800 },
        high: { stay: 'Four Seasons Nile Plaza / St. Regis Cairo', nightlyEgp: 29000, transport: 'Chauffeured Luxury Sedan + Private Historian', transportEgp: 12000, dailyFoodActEgp: 9500 }
      },
      intlAlt: {
        dest: 'Istanbul, Turkey (Ramadan & Spring)',
        region: 'Europe/MENA · 2.2h Direct Flight',
        climate: '14°C Crisp Spring',
        total3NightEgp: { low: 28000, mid: 52000, high: 118000 },
        why: 'Magical Sultanahmet Ramadan nights & world-class dining; great Eid getaway if booked 3 months ahead.',
        wifiScore: 9.4
      }
    },
    attractions: [
      { id: 'cr-1', name: 'Al-Muizz Street & Qalawun Complex', cat: 'Cultural', tip: 'Walk after Taraweeh prayers when Mamluk facades glow with fanoos lanterns.' },
      { id: 'cr-2', name: 'Sultan Hassan & Al-Rifa’i Mosques', cat: 'Religious', tip: 'Masterpiece of Mamluk architecture; visit in late morning light.' },
      { id: 'cr-3', name: 'Coptic Cairo (Hanging Church, Cavern Church & Ben Ezra)', cat: 'Religious', tip: 'Walk the Holy Family trail and visit the Coptic Museum right next door.' },
      { id: 'cr-4', name: 'Al-Azhar Mosque & Park', cat: 'Religious', tip: 'Golden-hour skyline view of Cairo’s minarets from Al-Azhar Park.' },
      { id: 'cr-5', name: 'National Museum of Egyptian Civilization (NMEC)', cat: 'Touristic', tip: 'Home to the Royal Mummies Hall—quiet, world-class curation.' }
    ],
    food: [
      { id: 'cr-f1', name: 'Naguib Mahfouz Café (Khan El Khalili)', dish: 'Royal Egyptian Mezze & Om Ali', partner: true, note: 'Classic Ramadan Iftar & Sohour spot with live oud music.' },
      { id: 'cr-f2', name: 'Abou El Sid (Zamalek)', dish: 'Molokhia, Hawawshi & Roz Meammar', partner: true, note: 'Celebrate Egyptian home-style classics with family.' },
      { id: 'cr-f3', name: 'El Fishawy Café', dish: 'Spiced Mint Tea & Sahlab', partner: false, note: 'Historic 240-year-old mirrors café in the heart of Khan El Khalili.' }
    ],
    familyTip: 'Book a guided family walking tour of Al-Muizz and Coptic Cairo on two separate days so kids and elders stay energized.'
  },
  {
    id: 'ep-04-fayoum',
    episode: 4,
    month: 'April 2027',
    monthShort: 'Apr',
    season: 'Spring Oasis Escape',
    region: 'Middle Egypt',
    governorate: 'Fayoum',
    title: 'Pottery, Waterfalls & Whales',
    subtitle: 'Tunis Village Artisans, Magic Lake & Wadi El Hitan',
    climate: { avgC: '27°C', lowC: '15°C', badge: 'Warm Spring', note: 'Pleasant mornings, lush greenery around Lake Qarun.' },
    occasions: ['Sinai Liberation Day (Apr 25)', 'Spring Wildflower & Pottery Season'],
    remoteWork: { score: 8.0, mode: 'Business & Leisure', wifi: 'Reliable 4G/Wi-Fi in Tunis Village boutique hotels', coworking: 'Lazib Inn Terrace · Kom El Dikka Garden', vibe: 'Peaceful creative 3–4 day family retreat 90 mins from Cairo.' },
    heroGradient: 'linear-gradient(135deg, #064E3B 0%, #059669 55%, #FBBF24 100%)',
    pricing: {
      demand: 'Low–Shoulder (Best Mid-Week Value)',
      demandTone: 'emerald',
      advanceBooking: 'Book 4–6 weeks ahead (weekends fill fast in Tunis Village)',
      flightTrend: '90-min scenic drive from Cairo—zero flight cost',
      aiAdvice: 'Go Sunday–Wednesday to save up to 35% on Tunis Village boutique suites and have Wadi El Hitan nearly to yourselves.',
      tiers: {
        low: { stay: 'Zad El Mosafer Guesthouse (Tunis Village)', nightlyEgp: 3400, transport: 'Self-Drive + Shared 4x4', transportEgp: 2000, dailyFoodActEgp: 1900 },
        mid: { stay: 'Kom El Dikka Agri-Lodge / Sobek Lodge', nightlyEgp: 8200, transport: 'Self-Drive + Private 4x4 Wadi El Hitan', transportEgp: 5200, dailyFoodActEgp: 3500 },
        high: { stay: 'Lazib Inn Resort & Spa (Private Pool Suite)', nightlyEgp: 21000, transport: 'Private SUV + Curated Safari & Pottery Master', transportEgp: 9500, dailyFoodActEgp: 6500 }
      },
      intlAlt: {
        dest: 'Larnaca & Troodos Mountains, Cyprus',
        region: 'Mediterranean · 1.3h Direct Flight',
        climate: '23°C Spring',
        total3NightEgp: { low: 27000, mid: 49000, high: 98000 },
        why: 'Spring wildflowers & coastal villages just 75 minutes from Cairo; great value before European summer.',
        wifiScore: 9.3
      }
    },
    attractions: [
      { id: 'fy-1', name: 'Wadi El Hitan (Valley of the Whales — UNESCO)', cat: 'Touristic', tip: 'Open-air fossil museum of 40-million-year-old ancient whales in the desert.' },
      { id: 'fy-2', name: 'Tunis Village Pottery Studios', cat: 'Cultural', tip: 'Take a family clay-wheel workshop overlooking Lake Qarun.' },
      { id: 'fy-3', name: 'Wadi El Rayan Waterfalls & Magic Lake', cat: 'Touristic', tip: 'Sandboarding on golden dunes right down to the color-shifting lake.' },
      { id: 'fy-4', name: 'Hanging Mosque (El-Moallaq) & Qaitbay Mosque', cat: 'Religious', tip: '16th-century Ottoman mosque perched beside Bahr Youssef canal.' }
    ],
    food: [
      { id: 'fy-f1', name: 'Ibis Restaurant (Tunis Village)', dish: 'Feteer Meshaltet, Honey & Fava Clay Pots', partner: true, note: 'Best farm-to-table rural breakfast in Fayoum.' },
      { id: 'fy-f2', name: 'Lazib Inn Dining', dish: 'Duck with Oranges & Fresh Lake Fish', partner: true, note: 'Boutique luxury family lunch with poolside serenity.' }
    ],
    familyTip: 'Combine a morning pottery class in Tunis Village with an afternoon 4x4 trip to Magic Lake for an effortless family weekend.'
  },
  {
    id: 'ep-05-south-sinai',
    episode: 5,
    month: 'May 2027',
    monthShort: 'May',
    season: 'Spring Red Sea & Mountains',
    region: 'Sinai Peninsula',
    governorate: 'South Sinai',
    title: 'Sacred Peaks & Coral Canyons',
    subtitle: 'St. Catherine, Dahab Lagoons & Sham El-Nessim / Eid al-Adha',
    climate: { avgC: '30°C', lowC: '20°C', badge: 'Warm & Breezy', note: 'Crystal-clear diving visibility and cool mountain air in St. Catherine.' },
    occasions: ['Labour Day (May 1)', 'Sham El-Nessim (May 3)', 'Eid al-Adha (~May 17–20)'],
    remoteWork: { score: 9.0, mode: 'Business & Leisure', wifi: 'Strong in Dahab coworking hubs & Sharm 5★ resorts', coworking: 'Cowork Inn Dahab · Mojito Seafront · Sharm Resorts', vibe: 'Egypt’s #1 digital-nomad hub in Dahab; sunrise dives before work.' },
    heroGradient: 'linear-gradient(135deg, #0F2347 0%, #0284C7 55%, #EA580C 100%)',
    pricing: {
      demand: 'High around Holidays / Mid between',
      demandTone: 'rose',
      advanceBooking: 'Book 4–6 months ahead for Eid al-Adha / Sham El-Nessim',
      flightTrend: 'CAI–SSH flights double during May 1–4 & May 15–22; fly May 6–13 to save 45%',
      aiAdvice: 'AI Rate Alert: Two major holidays fall in May 2027. Travel May 6–13 for nearly half the resort/flight cost, or compare against Cyprus/Turkey during Eid.',
      tiers: {
        low: { stay: 'Dahab Lagoon Boutique Camp / Bedouin Moon', nightlyEgp: 3100, transport: 'GoBus Elite / Self-Drive', transportEgp: 3200, dailyFoodActEgp: 2000 },
        mid: { stay: 'Swiss Inn Dahab / Jaz Belvedere Sharm', nightlyEgp: 10500, transport: 'EgyptAir Economy CAI–SSH + Transfer', transportEgp: 9500, dailyFoodActEgp: 4200 },
        high: { stay: 'Four Seasons Resort Sharm El Sheikh / Rixos Radamis', nightlyEgp: 34000, transport: 'Business Flights + Private Boat & St. Catherine SUV', transportEgp: 23000, dailyFoodActEgp: 9500 }
      },
      intlAlt: {
        dest: 'Paphos / Ayia Napa, Cyprus',
        region: 'Mediterranean · 1.3h Direct Flight',
        climate: '26°C Warm Beach',
        total3NightEgp: { low: 28000, mid: 51000, high: 108000 },
        why: 'During Eid al-Adha when Sharm prices spike, Cyprus 5★ resorts + direct flights can cost LESS than Sharm High/Luxury tier!',
        wifiScore: 9.4
      }
    },
    attractions: [
      { id: 'sn-1', name: 'Saint Catherine’s Monastery & Mount Sinai', cat: 'Religious', tip: 'UNESCO sacred site (6th century); home to the Burning Bush & ancient library.' },
      { id: 'sn-2', name: 'Blue Lagoon & Ras Abu Galum (Dahab)', cat: 'Touristic', tip: 'Camel or boat ride along coral coast to tranquil turquoise lagoon.' },
      { id: 'sn-3', name: 'Ras Mohammed National Park (Sharm)', cat: 'Touristic', tip: 'World-class snorkeling at Shark & Yolanda Reef + Mangrove Channel.' },
      { id: 'sn-4', name: 'Al-Sahaba Mosque (Old Market Sharm)', cat: 'Religious', tip: 'Stunning Ottoman-Mamluk-Fatimid architectural landmark illuminated at night.' },
      { id: 'sn-5', name: 'Colored Canyon & Bedouin Stargazing', cat: 'Cultural', tip: 'Walk sculpted sandstone walls followed by Bedouin tea under the Milky Way.' }
    ],
    food: [
      { id: 'sn-f1', name: 'Shark Restaurant / Ali Baba (Dahab)', dish: 'Fresh Red Sea Sayadeya & Grilled Calamari', partner: true, note: 'Right on the water in Mashraba; unbeatable sunset view.' },
      { id: 'sn-f2', name: 'Fares Seafood (Sharm El Sheikh)', dish: 'Seafood Soup & Butter-Garlic Shrimp', partner: true, note: 'Local legend for fresh catch with family.' },
      { id: 'sn-f3', name: 'Bedouin Mountain Camp', dish: 'Mandi & Fresh Libba Bread Baked in Sand', partner: false, note: 'Authentic Sinai hospitality.' }
    ],
    familyTip: 'Stay in Dahab’s Lagoon area for shallow sandy beaches for family, and take a cool morning day-trip up to St. Catherine.'
  },
  {
    id: 'ep-06-red-sea',
    episode: 6,
    month: 'June 2027',
    monthShort: 'Jun',
    season: 'Early Summer Marina Life',
    region: 'Red Sea Coast',
    governorate: 'Red Sea (El Gouna & Sahl Hasheesh)',
    title: 'Lagoons, Marinas & Remote Bliss',
    subtitle: 'El Gouna, Sahl Hasheesh & Giftun Islands',
    climate: { avgC: '33°C', lowC: '25°C', badge: 'Dry Sea Breeze', note: 'Low humidity with constant Red Sea breeze—perfect beach & pool weather.' },
    occasions: ['Islamic New Year (~Jun 6)', '30 June Revolution Day (Jun 30)'],
    remoteWork: { score: 9.8, mode: 'Business & Leisure', wifi: 'Top-tier Fiber in El Gouna (G-Space) & Sahl Hasheesh', coworking: 'G-Space El Gouna · Abu Tig Marina Cafés', vibe: 'Best remote-work month in Egypt—morning calls by the marina, afternoon yacht.' },
    heroGradient: 'linear-gradient(135deg, #0C4A6E 0%, #0891B2 55%, #10B981 100%)',
    pricing: {
      demand: 'Shoulder Value',
      demandTone: 'emerald',
      advanceBooking: 'Book 2–3 months ahead (rates dip before July peak)',
      flightTrend: 'Frequent CAI–HRG flights at competitive mid-week prices',
      aiAdvice: 'June sits between European winter peak and Sahel summer rush—Red Sea 5★ resorts offer some of their best value of the year.',
      tiers: {
        low: { stay: 'El Gouna Lagoon Serviced Apartment / Cook’s Club', nightlyEgp: 4800, transport: 'Drive / GoBus Aero', transportEgp: 3000, dailyFoodActEgp: 2600 },
        mid: { stay: 'Ancient Sands / Sheraton Miramar / Veranda Sahl Hasheesh', nightlyEgp: 11800, transport: 'EgyptAir CAI–HRG Economy', transportEgp: 8800, dailyFoodActEgp: 4800 },
        high: { stay: 'Casa Cook El Gouna / The Oberoi Beach Resort Sahl Hasheesh', nightlyEgp: 31000, transport: 'Private Yacht Charter + VIP Transfers', transportEgp: 24000, dailyFoodActEgp: 10000 }
      },
      intlAlt: {
        dest: 'Rhodes or Crete, Greece',
        region: 'Mediterranean · 2h Flight from Cairo',
        climate: '28°C Early Summer',
        total3NightEgp: { low: 32000, mid: 59000, high: 122000 },
        why: 'Early-summer Greek island charm before July crowds; comparable total cost to High-tier Red Sea.',
        wifiScore: 9.0
      }
    },
    attractions: [
      { id: 'rs-1', name: 'Abu Tig Marina & El Gouna Lagoons', cat: 'Touristic', tip: 'Take an evening tok-tok ride and lagoon boat tour at sunset.' },
      { id: 'rs-2', name: 'Sahl Hasheesh Sunken City & Old Town Pier', cat: 'Touristic', tip: 'Snorkel straight off the beach into underwater columns.' },
      { id: 'rs-3', name: 'El Mina Masjid (Hurghada Grand Mosque)', cat: 'Religious', tip: 'Gleaming white marble mosque overlooking the fishing marina.' },
      { id: 'rs-4', name: 'Orange Bay / Mahmya Island (Giftun)', cat: 'Touristic', tip: 'Private family boat day to Maldivian-style sandbars.' },
      { id: 'rs-5', name: 'Sand City & Hurghada Grand Aquarium', cat: 'Cultural', tip: 'Great afternoon family outing away from midday sun.' }
    ],
    food: [
      { id: 'rs-f1', name: 'Zia Amelia / Malu’s Deli (El Gouna)', dish: 'Artisanal Seafood Pasta & Fresh Catch', partner: true, note: 'Relaxed marina-side dining for family evenings.' },
      { id: 'rs-f2', name: 'Star Fish Restaurant (Hurghada)', dish: 'Grilled Red Sea Denis & Tahini', partner: true, note: 'Classic Egyptian Red Sea institution.' },
      { id: 'rs-f3', name: 'Casa Cook Beach Club', dish: 'Mediterranean Sunset Mezze', partner: false, note: 'Unmatched boho-luxury atmosphere.' }
    ],
    familyTip: 'El Gouna’s calm enclosed lagoons are safe and breezy for family swimming even on windy Red Sea days.'
  },
  {
    id: 'ep-07-north-coast',
    episode: 7,
    month: 'July 2027',
    monthShort: 'Jul',
    season: 'Peak Mediterranean Summer',
    region: 'North Coast',
    governorate: 'Matrouh (Sahel & Ras El Hekma)',
    title: 'Turquoise Horizons of Sahel',
    subtitle: 'Marassi, Almaza Bay, Ras El Hekma & New Alamein',
    climate: { avgC: '29°C', lowC: '23°C', badge: 'Peak Summer Sea', note: 'Coolest coastal refuge in Egypt during July heat—emerald water.' },
    occasions: ['23 July Revolution Day (Jul 23)', 'New Alamein Summer Festival'],
    remoteWork: { score: 8.9, mode: 'Business & Leisure', wifi: 'Fast 5G/Fiber across Marassi, Hacienda & New Alamein', coworking: 'Marassi Clubhouse · New Alamein Lounges', vibe: 'Work from shaded sea-view terraces; late-afternoon swims & family dinners.' },
    heroGradient: 'linear-gradient(135deg, #0369A1 0%, #06B6D4 55%, #34D399 100%)',
    pricing: {
      demand: 'Peak High Season',
      demandTone: 'rose',
      advanceBooking: 'Book 5–6 months ahead (Jan–Feb 2027) before rates surge 2×',
      flightTrend: '3.5-hr highway drive from Cairo (avoid Thu PM traffic)',
      aiAdvice: 'AI Smart Swap Alert: Peak July Sahel 5★ resorts can cost MORE than an all-inclusive Mediterranean flight + resort in Turkey or Cyprus! Compare below or book Sahel mid-week (Sun–Wed) 6 months early.',
      tiers: {
        low: { stay: 'New Alamein / Marina Serviced Chalet (Mid-Week)', nightlyEgp: 6500, transport: 'Self-Drive Coastal Highway', transportEgp: 2200, dailyFoodActEgp: 3200 },
        mid: { stay: 'Address Beach Resort Marassi / Jaz Crystal Almaza', nightlyEgp: 21000, transport: 'Self-Drive / Private Car', transportEgp: 4000, dailyFoodActEgp: 6500 },
        high: { stay: 'Rixos Alamein / The G Hotel Seashell / Ras El Hekma Villa', nightlyEgp: 48000, transport: 'Chauffeured SUV + Private Beach Cabana', transportEgp: 14000, dailyFoodActEgp: 13000 }
      },
      intlAlt: {
        dest: 'Antalya / Bodrum, Turkey (All-Inclusive)',
        region: 'Mediterranean · 2h Direct Flight',
        climate: '31°C Turquoise Coast',
        total3NightEgp: { low: 34000, mid: 64000, high: 128000 },
        why: 'CHEAPER than Mid & Luxury Sahel in July EVEN INCLUDING return flights from Cairo + ultra-all-inclusive 5★ dining!',
        wifiScore: 9.3
      }
    },
    attractions: [
      { id: 'nc-1', name: 'Ras El Hekma & Almaza Bay Beaches', cat: 'Touristic', tip: 'Powder-white sand and crystal Caribbean-blue Mediterranean water.' },
      { id: 'nc-2', name: 'El Alamein War Museum & Memorial', cat: 'Cultural', tip: 'Moving WWII historical site—great morning cultural stop.' },
      { id: 'nc-3', name: 'Marassi Marina & New Alamein Promenade', cat: 'Touristic', tip: 'Evening family strolls, concerts, and waterfront dining.' },
      { id: 'nc-4', name: 'Al-Massa Grand Mosque (New Alamein)', cat: 'Religious', tip: 'Serene coastal mosque in the heart of New Alamein.' }
    ],
    food: [
      { id: 'nc-f1', name: 'Sachi by the Sea (Almaza / Marassi)', dish: 'Mediterranean Asian-Fusion & Truffle Sea Bass', partner: true, note: 'Book sunset table a week ahead in July.' },
      { id: 'nc-f2', name: 'Andrea El Sahel', dish: 'Charcoal-Grilled Chicken & Baladi Bread', partner: true, note: 'Beloved Egyptian summer family tradition.' },
      { id: 'nc-f3', name: 'Pier 88 / Masti', dish: 'Coastal Tapas & Sunset Mocktails', partner: false, note: 'Lively evening vibe overlooking the marina.' }
    ],
    familyTip: 'Go mid-week (Sunday–Wednesday) for quieter beaches and better boutique resort rates while working remotely.'
  },
  {
    id: 'ep-08-alexandria',
    episode: 8,
    month: 'August 2027',
    monthShort: 'Aug',
    season: 'Mediterranean Heritage',
    region: 'Mediterranean Coast',
    governorate: 'Alexandria & Beheira (Rashid)',
    title: 'Bride of the Mediterranean',
    subtitle: 'Bibliotheca, Citadel of Qaitbay, Montaza & Historic Rashid',
    climate: { avgC: '30°C', lowC: '24°C', badge: 'Sea Breeze', note: 'Warm coastal days with lively Corniche nights and fresh sea air.' },
    occasions: ['Moulid El-Nabi (~Aug 15 — Traditional Halawet El-Moulid Sweets!)'],
    remoteWork: { score: 9.3, mode: 'Business & Leisure', wifi: 'Excellent Fiber & 5G in Kafr Abdo, San Stefano & Fouad St.', coworking: 'The Space Kafr Abdo · Brazilian Coffee Stores', vibe: 'Work from heritage European-style cafés; evening walks along Stanley Bridge.' },
    heroGradient: 'linear-gradient(135deg, #1E3A8A 0%, #2563EB 55%, #38BDF8 100%)',
    pricing: {
      demand: 'High Summer Domestic',
      demandTone: 'amber',
      advanceBooking: 'Book 2–3 months ahead (especially Four Seasons San Stefano)',
      flightTrend: '2.5-hr highway drive or VIP Talgo Train from Cairo',
      aiAdvice: 'Take the Spanish Talgo VIP train from Cairo for effortless family comfort and zero parking stress along the Corniche.',
      tiers: {
        low: { stay: 'Steigenberger Cecil (Historic Downtown) / Kafr Abdo Flat', nightlyEgp: 4200, transport: 'Talgo VIP Train Round-Trip', transportEgp: 2200, dailyFoodActEgp: 2400 },
        mid: { stay: 'Hilton Alexandria Corniche / Sunrise Alex Avenue', nightlyEgp: 11000, transport: 'Self-Drive + Rashid Day Driver', transportEgp: 4500, dailyFoodActEgp: 4500 },
        high: { stay: 'Four Seasons Hotel Alexandria at San Stefano', nightlyEgp: 28000, transport: 'Private Chauffeur + Private Curator for Rashid', transportEgp: 11000, dailyFoodActEgp: 9000 }
      },
      intlAlt: {
        dest: 'Athens & Hydra Island, Greece',
        region: 'Europe · 2h Direct Flight',
        climate: '31°C Mediterranean',
        total3NightEgp: { low: 35000, mid: 62000, high: 120000 },
        why: 'Direct 2-hour hop to Mediterranean heritage + island day-trip; strong fiber & cafés for remote work.',
        wifiScore: 9.4
      }
    },
    attractions: [
      { id: 'ax-1', name: 'Bibliotheca Alexandrina', cat: 'Cultural', tip: 'Architectural marvel with 4 museums inside—book the guided tour.' },
      { id: 'ax-2', name: 'Citadel of Qaitbay (Site of the Ancient Lighthouse)', cat: 'Touristic', tip: 'Best photographed from the sea wall in late afternoon.' },
      { id: 'ax-3', name: 'Abu El-Abbas El-Mursi Mosque', cat: 'Religious', tip: 'Iconic 18th-century Andalusian-style mosque overlooking the Eastern Harbor.' },
      { id: 'ax-4', name: 'St. Mark’s Coptic Orthodox Cathedral', cat: 'Religious', tip: 'Historic seat of the Coptic Pope founded by Saint Mark the Evangelist.' },
      { id: 'ax-5', name: 'Montaza Royal Gardens & Day Trip to Rashid (Rosetta)', cat: 'Cultural', tip: 'Ottoman brick mansions of Rashid where the Rosetta Stone was discovered.' }
    ],
    food: [
      { id: 'ax-f1', name: 'Fish Market (Bahary Corniche)', dish: 'Grilled Sea Bream & Alexandrian Shrimp', partner: true, note: 'Pick your fresh fish straight from the ice counter.' },
      { id: 'ax-f2', name: 'Mohamed Ahmed (Downtown)', dish: 'Alexandrian Foul, Taameya & Crispy Chips', partner: true, note: 'Legendary morning breakfast institution since 1957.' },
      { id: 'ax-f3', name: 'Delices Patisserie (1922)', dish: 'Classic Mille-Feuille & Moulid Sweets', partner: false, note: 'Historic Belle Époque tearoom on Saad Zaghloul.' }
    ],
    familyTip: 'Sample traditional Halawet El-Moulid (sesame & pistachio sweets) in mid-August during Moulid El-Nabi!'
  },
  {
    id: 'ep-09-marsa-alam',
    episode: 9,
    month: 'September 2027',
    monthShort: 'Sep',
    season: 'Golden Reef Season',
    region: 'Southern Red Sea',
    governorate: 'Red Sea (Marsa Alam & Port Ghalib)',
    title: 'Dolphins, Dugongs & Untouched Reefs',
    subtitle: 'Sataya Dolphin House, Abu Dabbab & Wadi El Gemal',
    climate: { avgC: '31°C', lowC: '24°C', badge: 'Warmest Water', note: 'Peak underwater marine life season with calm, crystal seas.' },
    occasions: ['Back-to-Autumn Quiet Travel Window'],
    remoteWork: { score: 7.8, mode: 'Business & Leisure', wifi: 'Good in Port Ghalib marina & 5★ eco-resorts', coworking: 'Port Ghalib Marina Lounges', vibe: 'Quiet, restorative week; mornings on laptop, afternoons swimming with sea turtles.' },
    heroGradient: 'linear-gradient(135deg, #0F2347 0%, #0D9488 55%, #2DD4BF 100%)',
    pricing: {
      demand: 'Low–Shoulder (Sweet Spot)',
      demandTone: 'emerald',
      advanceBooking: 'Book 2–3 months ahead (limited direct CAI–RMF flights)',
      flightTrend: 'Direct CAI–RMF flights operate select days—book 8–12 weeks ahead',
      aiAdvice: 'September is one of the best value-to-experience windows in Egypt: resorts drop prices ~25% while Red Sea water temperature is at its warmest.',
      tiers: {
        low: { stay: 'Marsa Shagra Eco-Village / Port Ghalib Boutique', nightlyEgp: 4200, transport: 'Drive via Hurghada / Economy Flight', transportEgp: 4500, dailyFoodActEgp: 2400 },
        mid: { stay: 'Hilton Marsa Alam Nubian Resort / Steigenberger Coraya', nightlyEgp: 10500, transport: 'Direct CAI–RMF Economy + Private Boat', transportEgp: 11000, dailyFoodActEgp: 4200 },
        high: { stay: 'The Palace Port Ghalib / Private Sataya Yacht Overnight', nightlyEgp: 24000, transport: 'VIP Transfers + Private Sataya Dolphin Yacht', transportEgp: 22000, dailyFoodActEgp: 7500 }
      },
      intlAlt: {
        dest: 'Zanzibar, Tanzania',
        region: 'Africa · Direct / 1-Stop',
        climate: '28°C Dry Reef Season',
        total3NightEgp: { low: 46000, mid: 78000, high: 145000 },
        why: 'Marsa Alam beats Zanzibar on cost and flight time in September—keep Marsa Alam for unmatched reef value!',
        wifiScore: 7.5
      }
    },
    attractions: [
      { id: 'ma-1', name: 'Sataya Reef (Dolphin House)', cat: 'Touristic', tip: 'Swim respectfully near wild spinner dolphins in a horseshoe lagoon.' },
      { id: 'ma-2', name: 'Abu Dabbab Bay (Sea Turtles & Dugong)', cat: 'Touristic', tip: 'Walk straight from sandy beach to snorkel with giant green sea turtles.' },
      { id: 'ma-3', name: 'Wadi El Gemal National Park & Qulaan Mangroves', cat: 'Cultural', tip: 'Meet Ababda Bedouin community and walk ancient Roman emerald mines.' },
      { id: 'ma-4', name: 'Shrine of Sheikh Abu El-Hassan El-Shazly (Humaithara)', cat: 'Religious', tip: 'Revered desert Sufi spiritual center nestled in the Red Sea mountains.' }
    ],
    food: [
      { id: 'ma-f1', name: 'Hakuna Matata / Divino (Port Ghalib Marina)', dish: 'Fresh Red Sea Catch & Wood-Fired Pizza', partner: true, note: 'Lovely waterfront promenade for family evenings.' },
      { id: 'ma-f2', name: 'Wadi El Gemal Bedouin Coffee Tent', dish: 'Jebena Spiced Ginger Coffee & Fresh Dates', partner: false, note: 'Unforgettable cultural pause by the mangroves.' }
    ],
    familyTip: 'Fly directly into Marsa Alam International Airport (RMF) to save hours of driving.'
  },
  {
    id: 'ep-10-giza-saqqara',
    episode: 10,
    month: 'October 2027',
    monthShort: 'Oct',
    season: 'Golden Autumn Heritage',
    region: 'Greater Cairo / Giza',
    governorate: 'Giza',
    title: 'Pyramids, GEM & The Dawn of Stone',
    subtitle: 'Grand Egyptian Museum, Giza Plateau, Saqqara & Dahshur',
    climate: { avgC: '27°C', lowC: '17°C', badge: 'Perfect Autumn', note: 'Golden autumn light—ideal for outdoor pyramid exploration.' },
    occasions: ['Armed Forces Day (Oct 6)', 'Abu Simbel Sun Festival (Oct 22)'],
    remoteWork: { score: 9.7, mode: 'Business & Leisure', wifi: 'Top Fiber & 5G across Sheikh Zayed, Arkan & Giza', coworking: 'Arkan Plaza · Park St. · Hyatt Regency Lounges', vibe: 'Easy home-base month; day-trip ancient wonders without rushing.' },
    heroGradient: 'linear-gradient(135deg, #451A03 0%, #B45309 55%, #F59E0B 100%)',
    pricing: {
      demand: 'Shoulder–High (Autumn Pick-Up)',
      demandTone: 'amber',
      advanceBooking: 'Book GEM timed tickets & Mena House 2–3 months ahead',
      flightTrend: 'Local Cairo/Giza base—zero flight cost',
      aiAdvice: 'Book Grand Egyptian Museum timed entry online 3–4 weeks ahead and reserve Khufu’s Restaurant 2 weeks prior.',
      tiers: {
        low: { stay: 'Pyramids View Boutique Inn / Home Base', nightlyEgp: 3200, transport: 'Local Car / Uber', transportEgp: 1500, dailyFoodActEgp: 2400 },
        mid: { stay: 'Hyatt Regency Cairo West / Crowne Plaza Arkan', nightlyEgp: 11500, transport: 'Private Driver + Licensed Egyptologist', transportEgp: 5500, dailyFoodActEgp: 4800 },
        high: { stay: 'Marriott Mena House (Pyramid-View Suite)', nightlyEgp: 32000, transport: 'Private VIP Car + Private Curator', transportEgp: 14000, dailyFoodActEgp: 10500 }
      },
      intlAlt: {
        dest: 'Rome, Italy (Autumn Shoulder)',
        region: 'Europe · 3.3h Direct Flight',
        climate: '21°C Golden Autumn',
        total3NightEgp: { low: 44000, mid: 78000, high: 155000 },
        why: 'If you want a European cultural swap, October Rome is cooler and less crowded than summer—though Giza + GEM wins on cost.',
        wifiScore: 9.5
      }
    },
    attractions: [
      { id: 'gz-1', name: 'Grand Egyptian Museum (GEM)', cat: 'Cultural', tip: 'Full Tutankhamun collection + Grand Staircase—dedicate a full day.' },
      { id: 'gz-2', name: 'Giza Plateau & Great Sphinx', cat: 'Touristic', tip: 'Enter via the new Fayoum/GEM side for smooth e-bus access.' },
      { id: 'gz-3', name: 'Saqqara Step Pyramid & Serapeum', cat: 'Touristic', tip: 'Descend into the subterranean granite sarcophagi—jaw-dropping scale.' },
      { id: 'gz-4', name: 'Dahshur (Bent & Red Pyramids)', cat: 'Cultural', tip: 'Quiet, crowd-free desert pyramids where you can climb inside the Red Pyramid.' },
      { id: 'gz-5', name: 'Monastery of St. Mina / Historic Giza Mosques', cat: 'Religious', tip: 'Peaceful spiritual contrast after the bustling plateau.' }
    ],
    food: [
      { id: 'gz-f1', name: 'Khufu’s Restaurant (Inside Giza Plateau)', dish: 'Elevated Egyptian Breakfast with Pyramid View', partner: true, note: 'Ranked among MENA’s 50 Best—reserve 2 weeks ahead.' },
      { id: 'gz-f2', name: '9 Pyramids Lounge', dish: 'Mixed Grill & Oriental Mezze Facing All 9 Pyramids', partner: true, note: 'Unbeatable family photo backdrop.' },
      { id: 'gz-f3', name: 'Andrea Mariouteya / Saqqara Country Club', dish: 'Countryside Grill & Feteer', partner: false, note: 'Lush palm gardens after visiting Saqqara.' }
    ],
    familyTip: 'Split GEM and Giza Plateau onto two separate mornings so nobody gets museum fatigue.'
  },
  {
    id: 'ep-11-white-desert',
    episode: 11,
    month: 'November 2027',
    monthShort: 'Nov',
    season: 'Stargazing Desert Magic',
    region: 'Western Desert',
    governorate: 'New Valley (Bahariya & Farafra)',
    title: 'Chalk Sculptures Under a Billion Stars',
    subtitle: 'White Desert, Black Desert, Crystal Mountain & Bahariya',
    climate: { avgC: '23°C', lowC: '10°C', badge: 'Crisp & Clear', note: 'Peak desert camping season—warm sun by day, crisp starry sky by night.' },
    occasions: ['New Moon Stargazing Window (Mid-November)'],
    remoteWork: { score: 5.5, mode: 'Leisure / Offline', wifi: 'Offline inside White Desert camp; 4G in Bahariya town', coworking: 'Schedule Fri–Sat weekend to stay offline', vibe: 'Take a Fri–Sat offline camp; work from Bahariya eco-lodge on Thu/Sun.' },
    heroGradient: 'linear-gradient(135deg, #0F172A 0%, #334155 50%, #94A3B8 100%)',
    pricing: {
      demand: 'Shoulder Season',
      demandTone: 'emerald',
      advanceBooking: 'Book 6–8 weeks ahead for top glamping operators',
      flightTrend: '4.5-hr desert highway drive from Cairo—no flight needed',
      aiAdvice: 'Target the mid-November New Moon for zero moonlight glare over the Milky Way. Booking directly with Bahariya licensed guides saves ~30%.',
      tiers: {
        low: { stay: 'Classic Desert Camp + Bahariya Oasis Lodge', nightlyEgp: 3600, transport: 'Shared 4x4 Safari from Bahariya', transportEgp: 3500, dailyFoodActEgp: 1800 },
        mid: { stay: 'Tzila Bahariya + Private Comfort Desert Camp', nightlyEgp: 9200, transport: 'Private 4x4 Land Cruiser + Cook & Guide', transportEgp: 9000, dailyFoodActEgp: 3200 },
        high: { stay: 'Luxury White Desert Glamping (Real Beds & Private Chef)', nightlyEgp: 26000, transport: 'VIP SUV Transfer + 2-Car Expedition Support', transportEgp: 19000, dailyFoodActEgp: 6500 }
      },
      intlAlt: {
        dest: 'AlUla, Saudi Arabia (Desert Luxury)',
        region: 'MENA · 2h Direct Flight',
        climate: '24°C Crisp Desert',
        total3NightEgp: { low: 45000, mid: 88000, high: 195000 },
        why: 'White Desert is far more affordable than AlUla—keep White Desert for unbeatable stargazing value!',
        wifiScore: 9.0
      }
    },
    attractions: [
      { id: 'wd-1', name: 'White Desert National Park (Mushroom & Chicken Rock)', cat: 'Touristic', tip: 'Surreal wind-carved chalk formations that glow pink at sunset.' },
      { id: 'wd-2', name: 'Black Desert & Crystal Mountain', cat: 'Touristic', tip: 'Volcanic black cones followed by sparkling quartz crystal ridge.' },
      { id: 'wd-3', name: 'Golden Mummies & Bawiti Heritage (Bahariya)', cat: 'Cultural', tip: 'Ancient oasis tombs & palm-grove hot springs.' },
      { id: 'wd-4', name: 'Old Bawiti Mosque & Desert Reflection', cat: 'Religious', tip: 'Quiet desert dawn prayer under open skies.' }
    ],
    food: [
      { id: 'wd-f1', name: 'White Desert Campfire Feast', dish: 'Bedouin Fire-Roasted Chicken, Rice & Fresh Soup', partner: true, note: 'Cooked fresh over desert embers under the Milky Way.' },
      { id: 'wd-f2', name: 'Bahariya Oasis Palm Garden Lunch', dish: 'Stuffed Vine Leaves, Fresh Dates & Hibiscus', partner: false, note: 'Refuel before heading back toward Cairo.' }
    ],
    familyTip: 'Book a glamping-style desert setup (real beds, warm blankets, private dining tent) for effortless family comfort.'
  },
  {
    id: 'ep-12-nubia-abu-simbel',
    episode: 12,
    month: 'December 2027',
    monthShort: 'Dec',
    season: 'Winter Sun Finale',
    region: 'Nubia & Deep South',
    governorate: 'Aswan (Nubian Villages & Abu Simbel)',
    title: 'Colors of Nubia & The Grand Finale',
    subtitle: 'Elephantine Island, Gharb Soheil & Abu Simbel',
    climate: { avgC: '24°C', lowC: '11°C', badge: 'Warm Winter Finale', note: 'Glorious sunshine while the rest of the world freezes—perfect year-end finale.' },
    occasions: ['Year-End Family Celebration & New Year’s Eve on the Nile'],
    remoteWork: { score: 8.4, mode: 'Business & Leisure', wifi: 'Good Wi-Fi in Old Cataract & Mövenpick Elephantine', coworking: 'Old Cataract Terrace · Elephantine Garden', vibe: 'Reflect on the full 2027 journey and edit your Roamd year-in-review movie!' },
    heroGradient: 'linear-gradient(135deg, #1E3A8A 0%, #D97706 55%, #059669 100%)',
    pricing: {
      demand: 'Peak High Season (Dec 20–31)',
      demandTone: 'rose',
      advanceBooking: 'Book 6 months ahead (by June 2027) for late Dec',
      flightTrend: 'CAI–ASW & ASW–ABS flights sell out early for NYE—fly Dec 5–16 to save 40%',
      aiAdvice: 'AI Smart Swap Alert: Dec 20–31 is Aswan’s priciest week. Visit Dec 5–16 for ~40% lower rates, or compare Dubai/Abu Dhabi on the High/Luxury tier.',
      tiers: {
        low: { stay: 'Elephantine Island Nubian Guesthouse (Kato Dool / Baba Dool)', nightlyEgp: 3600, transport: 'Sleeper Train / Economy Flight + Road to Abu Simbel', transportEgp: 5200, dailyFoodActEgp: 2200 },
        mid: { stay: 'Mövenpick Resort Aswan (Elephantine Island) + Seti Abu Simbel', nightlyEgp: 13500, transport: 'EgyptAir CAI–ASW + ASW–ABS Flights', transportEgp: 14000, dailyFoodActEgp: 4800 },
        high: { stay: 'Sofitel Legend Old Cataract Aswan (Nile Palace Suite)', nightlyEgp: 42000, transport: 'Business Flights + Private Motor Launch & Abu Simbel VIP', transportEgp: 28000, dailyFoodActEgp: 11000 }
      },
      intlAlt: {
        dest: 'Abu Dhabi & Saadiyat Island, UAE',
        region: 'MENA · 3.3h Direct Flight',
        climate: '25°C Winter Sun',
        total3NightEgp: { low: 42000, mid: 78000, high: 158000 },
        why: 'During peak NYE week, Saadiyat 5★ resorts + direct flights can match or beat Old Cataract suite rates with top-tier fiber.',
        wifiScore: 9.9
      }
    },
    attractions: [
      { id: 'nb-1', name: 'Abu Simbel Temples (Ramses II & Nefertari)', cat: 'Touristic', tip: 'Stay overnight in Abu Simbel for the night Sound & Light show + empty dawn entry.' },
      { id: 'nb-2', name: 'Nubian Village (Gharb Soheil) & Elephantine Island', cat: 'Cultural', tip: 'Indigo & turquoise painted houses, spice markets, and warm Nubian music.' },
      { id: 'nb-3', name: 'Monastery of St. Simeon (Anba Hatre) & El-Tabia Mosque', cat: 'Religious', tip: '7th-century desert fortress monastery on West Bank + hilltop mosque in Aswan.' },
      { id: 'nb-4', name: 'Nubian Museum & Botanical Island (Kitchener’s)', cat: 'Cultural', tip: 'Sail by felucca at sunset between granite boulders.' }
    ],
    food: [
      { id: 'nb-f1', name: 'Solaih Nubian Restaurant (Bigeh Island)', dish: 'Authentic Nubian Weka, Clay-Pot Fish & Tamarind', partner: true, note: 'Boat access only, directly facing Philae Temple—magical finale dinner.' },
      { id: 'nb-f2', name: 'The Terrace at Sofitel Legend Old Cataract', dish: 'Afternoon Tea & Sunset Dinner', partner: false, note: 'Agatha Christie’s legendary terrace overlooking Elephantine Island.' },
      { id: 'nb-f3', name: 'Kato Dool Nubian House', dish: 'Traditional Nubian Family Platter & Fresh Mango', partner: true, note: 'Warmest family hospitality on the Nile.' }
    ],
    familyTip: 'End the year on Elephantine Island watching your full 12-Episode Roamd 2027 Movie together!'
  }
];
