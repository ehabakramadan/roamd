// ROAMD — Verified Official Egypt Ticket Prices (Egyptian/Arab vs Foreigner) & Transit Rates
// Sources: egymonuments.com, tickets.gem.eg, obs.enr.gov.eg (ENR Talgo), egyptair.com

window.ROAMD_OFFICIAL_RATES = {
  sources: [
    { nameEn: 'Ministry of Antiquities (egymonuments.com)', nameAr: 'وزارة السياحة والآثار (egymonuments.com)', url: 'https://egymonuments.com' },
    { nameEn: 'Grand Egyptian Museum (tickets.gem.eg)', nameAr: 'المتحف المصري الكبير (tickets.gem.eg)', url: 'https://tickets.gem.eg' },
    { nameEn: 'Egypt Railways ENR (obs.enr.gov.eg)', nameAr: 'سكك حديد مصر (obs.enr.gov.eg)', url: 'https://obs.enr.gov.eg' },
    { nameEn: 'EgyptAir Domestic (egyptair.com)', nameAr: 'مصر للطيران (egyptair.com)', url: 'https://www.egyptair.com' },
  ],
  carRentalDailyEgp: {
    economy: 1250, // Nissan Sunny / Accent
    suv: 2800,     // Kia Sportage / Tucson
    van: 4800,     // 7-seater / Family Van with driver
  },
  byEpisode: {
    'ep-01-luxor-aswan': {
      tickets: [
        { nameEn: 'Karnak Temple', nameAr: 'معبد الكرنك', egEgp: 40, intlEgp: 600, url: 'https://egymonuments.com' },
        { nameEn: 'Valley of the Kings (3 tombs)', nameAr: 'وادي الملوك (٣ مقابر)', egEgp: 40, intlEgp: 750, url: 'https://egymonuments.com' },
        { nameEn: 'Luxor Temple', nameAr: 'معبد الأقصر', egEgp: 40, intlEgp: 500, url: 'https://egymonuments.com' },
        { nameEn: 'Philae Temple (Aswan)', nameAr: 'معبد فيلة (أسوان)', egEgp: 40, intlEgp: 550, url: 'https://egymonuments.com' },
      ],
      transitRates: {
        trainEgEgp: 700,   // Talgo 1st/2nd class round-trip estimate for Egyptians
        trainIntlEgp: 7800, // Talgo ~$75–$85 USD each way for foreigners
        flightEgp: 9800,   // EgyptAir CAI–LXR/ASW RT base
        carDailyEgp: 2800,
      },
    },
    'ep-02-siwa': {
      tickets: [
        { nameEn: 'Shali Fortress & Siwa Oasis Sites', nameAr: 'قلعة شالي ومعبد آمون', egEgp: 30, intlEgp: 200, url: 'https://egymonuments.com' },
        { nameEn: 'Great Sand Sea 4×4 Permit & Safari', nameAr: 'تصريح سفاري بحر الرمال', egEgp: 600, intlEgp: 1500, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 2800 },
    },
    'ep-03-historic-cairo': {
      tickets: [
        { nameEn: 'NMEC (Royal Mummies Hall)', nameAr: 'المتحف القومي للحضارة', egEgp: 90, intlEgp: 550, url: 'https://nmec.gov.eg' },
        { nameEn: 'Al-Muizz & Islamic Monuments Pass', nameAr: 'تذكرة آثار شارع المعز', egEgp: 30, intlEgp: 220, url: 'https://egymonuments.com' },
        { nameEn: 'Sultan Hassan & Al-Rifa’i Mosques', nameAr: 'مسجدا السلطان حسن والرفاعي', egEgp: 20, intlEgp: 220, url: 'https://egymonuments.com' },
        { nameEn: 'Coptic Museum (Coptic Cairo)', nameAr: 'المتحف القبطي', egEgp: 30, intlEgp: 280, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 1250 },
    },
    'ep-04-fayoum': {
      tickets: [
        { nameEn: 'Wadi El Hitan & Wadi El Rayan Reserve', nameAr: 'محمية وادي الحيتان والريان', egEgp: 100, intlEgp: 500, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 2800 },
    },
    'ep-05-south-sinai': {
      tickets: [
        { nameEn: 'Ras Mohammed National Park', nameAr: 'محمية رأس محمد', egEgp: 60, intlEgp: 260, url: 'https://egymonuments.com' },
        { nameEn: 'St. Catherine Protectorate Entry', nameAr: 'محمية سانت كاترين', egEgp: 40, intlEgp: 260, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 7600, carDailyEgp: 2800 },
    },
    'ep-06-red-sea': {
      tickets: [
        { nameEn: 'Giftun / Orange Bay Marine Reserve Fee', nameAr: 'رسوم محمية الجفتون وأورانج باي', egEgp: 120, intlEgp: 260, url: 'https://egymonuments.com' },
        { nameEn: 'Hurghada Grand Aquarium', nameAr: 'جراند أكواريوم الغردقة', egEgp: 400, intlEgp: 1650, url: 'https://hurghadaaquarium.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 7400, carDailyEgp: 2800 },
    },
    'ep-07-north-coast': {
      tickets: [
        { nameEn: 'El Alamein Military Museum', nameAr: 'متحف العلمين الحربي', egEgp: 30, intlEgp: 180, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 2800 },
    },
    'ep-08-alexandria': {
      tickets: [
        { nameEn: 'Citadel of Qaitbay', nameAr: 'قلعة قايتباي', egEgp: 60, intlEgp: 200, url: 'https://egymonuments.com' },
        { nameEn: 'Bibliotheca Alexandrina', nameAr: 'مكتبة الإسكندرية', egEgp: 15, intlEgp: 150, url: 'https://bibalex.org' },
        { nameEn: 'Montaza Royal Gardens Entry', nameAr: 'حدائق قصر المنتزه', egEgp: 50, intlEgp: 200, url: 'https://egymonuments.com' },
      ],
      transitRates: {
        trainEgEgp: 450,   // Talgo CAI–ALX RT for Egyptians
        trainIntlEgp: 4500, // Talgo ~$40–$50 USD each way for foreigners
        flightEgp: 0,
        carDailyEgp: 1250,
      },
    },
    'ep-09-marsa-alam': {
      tickets: [
        { nameEn: 'Wadi El Gemal National Park', nameAr: 'محمية وادي الجمال', egEgp: 60, intlEgp: 260, url: 'https://egymonuments.com' },
        { nameEn: 'Sataya Dolphin House Marine Permit', nameAr: 'تصريح محمية سطايح للدلافين', egEgp: 150, intlEgp: 500, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 9600, carDailyEgp: 2800 },
    },
    'ep-10-giza-saqqara': {
      tickets: [
        { nameEn: 'Grand Egyptian Museum (GEM)', nameAr: 'المتحف المصري الكبير (GEM)', egEgp: 220, intlEgp: 1830, url: 'https://tickets.gem.eg' },
        { nameEn: 'Giza Pyramids Plateau', nameAr: 'هضبة أهرامات الجيزة', egEgp: 60, intlEgp: 700, url: 'https://egymonuments.com' },
        { nameEn: 'Great Pyramid Interior (Khufu)', nameAr: 'دخول الهرم الأكبر (خفرع/خوفو)', egEgp: 150, intlEgp: 1500, url: 'https://egymonuments.com' },
        { nameEn: 'Saqqara Step Pyramid Complex', nameAr: 'منطقة آثار سقارة', egEgp: 60, intlEgp: 600, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 1250 },
    },
    'ep-11-white-desert': {
      tickets: [
        { nameEn: 'White Desert National Park Permit', nameAr: 'تصريح محمية الصحراء البيضاء', egEgp: 80, intlEgp: 260, url: 'https://egymonuments.com' },
        { nameEn: 'Golden Mummies & Bawiti Tombs', nameAr: 'المومياوات الذهبية بالواحات', egEgp: 30, intlEgp: 200, url: 'https://egymonuments.com' },
      ],
      transitRates: { trainEgEgp: 0, trainIntlEgp: 0, flightEgp: 0, carDailyEgp: 2800 },
    },
    'ep-12-nubia-abu-simbel': {
      tickets: [
        { nameEn: 'Abu Simbel Temples', nameAr: 'معبدا أبو سمبل', egEgp: 40, intlEgp: 822, url: 'https://egymonuments.com' },
        { nameEn: 'Nubian Museum (Aswan)', nameAr: 'متحف النوبة بأسوان', egEgp: 40, intlEgp: 400, url: 'https://egymonuments.com' },
        { nameEn: 'Monastery of St. Simeon', nameAr: 'دير الأنبا سمعان', egEgp: 20, intlEgp: 150, url: 'https://egymonuments.com' },
      ],
      transitRates: {
        trainEgEgp: 850,
        trainIntlEgp: 8800,
        flightEgp: 10500,
        carDailyEgp: 2800,
      },
    },
  },
};
