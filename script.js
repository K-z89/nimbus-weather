"use strict";
/* Nimbus Weather — vanilla JS, Open-Meteo data, no API key. */

const $ = (s) => document.querySelector(s);
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

const I18N = {
  en: {
    search: "Search for a city", forecast10: "10-Day Forecast", feelsLike: "Feels Like",
    uvIndex: "UV Index", wind: "Wind", sunrise: "Sunrise", sunset: "Sunset",
    precipitation: "Precipitation", precipToday: "in last 24h", humidity: "Humidity",
    visibility: "Visibility", pressure: "Pressure", airQuality: "Air Quality",
    dataBy: "Data by Open-Meteo", now: "Now", today: "Today", high: "H", low: "L",
    demo: "Live data is unavailable right now, showing demo weather.",
    updated: "Updated", gusts: "Gusts up to", dewPoint: "The dew point is",
    feelsSimilar: "Similar to the actual temperature.",
    feelsWarmer: "Humidity is making it feel warmer.",
    feelsColder: "Wind is making it feel colder.",
    uvLow: "Low", uvMod: "Moderate", uvHigh: "High", uvVeryHigh: "Very High", uvExtreme: "Extreme",
    uvNoteLow: "No protection needed.", uvNoteMod: "Seek shade during midday hours.",
    uvNoteHigh: "Wear sunscreen and a hat.", uvNoteExtreme: "Avoid being outside at midday.",
    precipNext: "expected in the next 24h.", precipNone: "None expected in the next 24h.",
    visClear: "Perfectly clear view.", visGood: "Clear view right now.",
    visHazy: "Haze is reducing visibility.", visFog: "Foggy — drive carefully.",
    aqGood: "Good", aqMod: "Moderate", aqSensitive: "Unhealthy for sensitive groups",
    aqUnhealthy: "Unhealthy", aqVery: "Very unhealthy", aqHazard: "Hazardous",
    aqNote: "US AQI · PM2.5", myLocation: "My Location",
    appearance: "Appearance", appearanceHint: "Make Nimbus yours", themes: "Themes", settings: "Settings",
    temperatureUnit: "Temperature unit", language: "Language", refreshNow: "Refresh weather now",
    conditionsSummary: "Conditions Summary", precipChart: "Precipitation Next 24 Hours",
    windChart: "Wind Next 24 Hours", moonPhase: "Moon Phase",
    chartTotal: "total", chartPeak: "peak", illuminated: "illuminated",
    moonNames: ["New Moon", "Waxing Crescent", "First Quarter", "Waxing Gibbous", "Full Moon", "Waning Gibbous", "Last Quarter", "Waning Crescent"],
    moonNote: (age) => `Moon age ${age} days in the current cycle.`,
    severeTitle: "Severe Weather", severeThunder: "Thunderstorms are occurring. Stay indoors and avoid open areas.",
    severeRain: "Heavy rain may cause flooding and difficult travel conditions.",
    severeSnow: "Heavy snow may disrupt travel. Take extra care outdoors.",
    severeIce: "Freezing precipitation can make roads and paths dangerously icy.",
    severeWind: "Damaging gusts are possible. Secure loose outdoor objects.",
    severeHeat: "Extreme UV levels. Avoid midday sun and use strong protection.",
    summarySentence: (cond, tempNow, hi, lo, rain, wind) =>
      `${cond} and ${tempNow} now, reaching ${hi} today before falling to ${lo} tonight. ${rain} Wind is around ${wind}.`,
    summaryRain: (pop) => `There is a ${pop}% chance of precipitation in the next few hours.`,
    summaryDry: "No significant precipitation is expected in the next few hours.",
    summary: (c, hi, lo) => `${c} conditions will continue all day. High ${hi}, low ${lo}.`,
    myCities: "My Cities", myCitiesHint: "Tap a city, star a default, reorder your favorites",
    shareCard: "Share card", copySummary: "Copy summary", copied: "Summary copied",
    shareTitle: "Nimbus Weather", alertDetails: "Alert details", radar: "Precipitation Map",
    radarUnavailable: "Radar is unavailable right now.", hourlyTrends: "Hourly Trends",
    goldenHour: "Golden Hour", blueHour: "Blue hour", pollen: "Pollen",
    pollenNone: "None", pollenLow: "Low", pollenMod: "Moderate", pollenHigh: "High",
    pollenNote: "Dominant pollen today", timeFormat: "Time format", windUnit: "Wind unit",
    pressureUnit: "Pressure unit", autoRefresh: "Auto-refresh", off: "Off", reduceMotion: "Reduce motion",
    localTime: "Local time", defaultCity: "Default", noCities: "No saved cities yet. Tap the heart to save this one.",
    dayDetails: "Day details", precipChance: "Precipitation chance", maxWind: "Max wind",
    nextHourPrecip: "Precipitation — Next Hours", unitsGroup: "Units", generalGroup: "General",
    searchCities: "Search for a city to add", addCity: "Add",
    minutelyDry: "No precipitation expected in the next few hours.",
    minutelyWet: (mm, when) => `About ${mm} mm of precipitation expected, starting ${when}.`,
    minutelyNow: "now", minutelyIn: (m) => `in about ${m} min`,
    windFrom: (dir) => `Wind is blowing from the ${dir}.`,
    dirs: ["north","northeast","east","southeast","south","southwest","west","northwest"],
    pressureHigh: "High pressure — settled, fair weather is likely.",
    pressureLow: "Low pressure — unsettled weather is possible.",
    pressureNormal: "Pressure is near the seasonal average.",
    humidityNote: (dew) => `The dew point is ${dew} right now.`,
    sunriseNote: (t) => `Sunset: ${t}`, sunsetNote: (t) => `Sunrise: ${t}`,
    temperature: "Temperature", widgets: "Widgets", widgetsHint: "Live previews for your current city",
    aboutData: "About weather data: forecast, air quality and geocoding by Open-Meteo; precipitation radar by RainViewer. Conditions can differ from your exact location.",
    mapPrecip: "Precipitation Map", mapTemp: "Temperature Map", mapWind: "Wind Map",
    mapApprox: "Temperature and wind layers are a local approximation from forecast data, not radar tiles.",
    mapLegendPrecip: "Light → heavy precipitation", mapLegendTemp: "Cold → hot", mapLegendWind: "Calm → strong wind",
    dayExpand: "Show day details", dayCollapse: "Hide day details", fullDetails: "Full details",
    uvProtectLow: "No sun protection needed right now.", uvProtectMod: "Use sunscreen and seek shade around midday.",
    uvProtectHigh: "Sunscreen, a hat and shade are recommended.", uvProtectVery: "Extra protection is essential; limit midday sun.",
    uvProtectExtreme: "Avoid midday sun; unprotected skin can burn quickly.",
    feelsDiffWarmer: (d) => `Feels ${d} warmer than the actual temperature.`,
    feelsDiffColder: (d) => `Feels ${d} colder than the actual temperature.`,
    feelsDiffSame: "Feels about the same as the actual temperature.",
    dewComfortDry: "The air feels dry and comfortable.", dewComfortOk: "Humidity feels comfortable.",
    dewComfortMuggy: "The air feels muggy.", dewComfortOppressive: "The air feels oppressive and very humid.",
    pressureRising: "↗ Rising over the last hours.", pressureFalling: "↘ Falling over the last hours.",
    pressureSteady: "→ Steady over the last hours.",
    precipLastNext: (last, next) => `${last} in the last 24h · ${next} expected in the next 24h.`,
    aqHealthGood: "Air quality is good for outdoor activities.",
    aqHealthMod: "Sensitive people should watch for symptoms outdoors.",
    aqHealthSensitive: "Sensitive groups should reduce prolonged outdoor exertion.",
    aqHealthBad: "Everyone should reduce prolonged outdoor exertion.",
    moonTimes: (rise, set) => `Moonrise ≈ ${rise} · Moonset ≈ ${set} (approx.)`,
    dawnDusk: (dawn, dusk) => `Dawn ${dawn} · Dusk ${dusk}`,
    visSentence: (km) => `You can see about ${km} away right now.`,
    cond: {
      clear: "Clear", mainlyClear: "Mainly Clear", partly: "Partly Cloudy", overcast: "Cloudy",
      fog: "Foggy", drizzle: "Drizzle", rain: "Rain", freezingRain: "Freezing Rain",
      snow: "Snow", showers: "Rain Showers", snowShowers: "Snow Showers", thunder: "Thunderstorms",
    },
    days: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  },
  fa: {
    search: "جستجوی شهر", forecast10: "پیش‌بینی ۱۰ روزه", feelsLike: "دمای محسوس",
    uvIndex: "شاخص UV", wind: "باد", sunrise: "طلوع خورشید", sunset: "غروب خورشید",
    precipitation: "بارش", precipToday: "در ۲۴ ساعت گذشته", humidity: "رطوبت",
    visibility: "دید افقی", pressure: "فشار هوا", airQuality: "کیفیت هوا",
    dataBy: "داده‌ها از Open-Meteo", now: "الان", today: "امروز", high: "بیشینه", low: "کمینه",
    demo: "داده زنده فعلاً در دسترس نیست؛ هوای نمایشی نشان داده می‌شود.",
    updated: "به‌روزرسانی", gusts: "تندباد تا", dewPoint: "نقطه شبنم",
    feelsSimilar: "شبیه دمای واقعی است.",
    feelsWarmer: "رطوبت هوا را گرم‌تر نشان می‌دهد.",
    feelsColder: "باد هوا را سردتر نشان می‌دهد.",
    uvLow: "کم", uvMod: "متوسط", uvHigh: "زیاد", uvVeryHigh: "بسیار زیاد", uvExtreme: "شدید",
    uvNoteLow: "نیازی به محافظت نیست.", uvNoteMod: "ظهر در سایه بمانید.",
    uvNoteHigh: "ضدآفتاب و کلاه استفاده کنید.", uvNoteExtreme: "ظهر از خانه بیرون نروید.",
    precipNext: "در ۲۴ ساعت آینده پیش‌بینی می‌شود.", precipNone: "در ۲۴ ساعت آینده بارشی نیست.",
    visClear: "دید کاملاً شفاف است.", visGood: "دید در حال حاضر خوب است.",
    visHazy: "غبار دید را کم کرده است.", visFog: "مه‌آلود است؛ با احتیاط رانندگی کنید.",
    aqGood: "خوب", aqMod: "متوسط", aqSensitive: "ناسالم برای گروه‌های حساس",
    aqUnhealthy: "ناسالم", aqVery: "بسیار ناسالم", aqHazard: "خطرناک",
    aqNote: "شاخص آمریکا · PM2.5", myLocation: "موقعیت من",
    appearance: "ظاهر برنامه", appearanceHint: "نیمبوس رو به سلیقه خودت دربیار", themes: "تم‌ها", settings: "تنظیمات",
    temperatureUnit: "واحد دما", language: "زبان", refreshNow: "به‌روزرسانی هوا",
    conditionsSummary: "خلاصه شرایط", precipChart: "بارش ۲۴ ساعت آینده",
    windChart: "باد ۲۴ ساعت آینده", moonPhase: "فاز ماه",
    chartTotal: "مجموع", chartPeak: "بیشینه", illuminated: "روشنایی",
    moonNames: ["ماه نو", "هلال افزاینده", "تربیع اول", "ماه افزاینده", "ماه کامل", "ماه کاهنده", "تربیع آخر", "هلال کاهنده"],
    moonNote: (age) => `سن ماه در چرخه فعلی ${age} روز است.`,
    severeTitle: "هشدار هوای شدید", severeThunder: "رعدوبرق در جریان است؛ در فضای باز نمانید.",
    severeRain: "باران شدید می‌تواند باعث آب‌گرفتگی و اختلال در رفت‌وآمد شود.",
    severeSnow: "برف شدید ممکن است رفت‌وآمد را مختل کند؛ با احتیاط بیرون بروید.",
    severeIce: "بارش یخ‌زده می‌تواند جاده‌ها و مسیرها را بسیار لغزنده کند.",
    severeWind: "تندبادهای شدید ممکن است؛ وسایل سبک فضای باز را محکم کنید.",
    severeHeat: "شاخص UV بسیار بالا است؛ از آفتاب ظهر دوری کنید و محافظت جدی داشته باشید.",
    summarySentence: (cond, tempNow, hi, lo, rain, wind) =>
      `الان هوا ${cond} و دما ${tempNow} است؛ امروز تا ${hi} بالا می‌رود و امشب به ${lo} می‌رسد. ${rain} سرعت باد حدود ${wind} است.`,
    summaryRain: (pop) => `احتمال بارش در چند ساعت آینده ${pop}٪ است.`,
    summaryDry: "در چند ساعت آینده بارش قابل‌توجهی پیش‌بینی نمی‌شود.",
    summary: (c, hi, lo) => `شرایط ${c} تمام روز ادامه دارد. بیشینه ${hi}، کمینه ${lo}.`,
    myCities: "شهرهای من", myCitiesHint: "روی شهر بزن، پیش‌فرض رو ستاره‌دار کن، ترتیب رو عوض کن",
    shareCard: "اشتراک کارت", copySummary: "کپی خلاصه", copied: "خلاصه کپی شد",
    shareTitle: "هوای نیمبوس", alertDetails: "جزئیات هشدار", radar: "نقشه بارش",
    radarUnavailable: "رادار فعلاً در دسترس نیست.", hourlyTrends: "روند ساعتی",
    goldenHour: "ساعت طلایی", blueHour: "ساعت آبی", pollen: "گرده",
    pollenNone: "ندارد", pollenLow: "کم", pollenMod: "متوسط", pollenHigh: "زیاد",
    pollenNote: "گرده غالب امروز", timeFormat: "قالب ساعت", windUnit: "واحد باد",
    pressureUnit: "واحد فشار", autoRefresh: "به‌روزرسانی خودکار", off: "خاموش", reduceMotion: "کاهش حرکت",
    localTime: "ساعت محلی", defaultCity: "پیش‌فرض", noCities: "هنوز شهری ذخیره نشده؛ قلب رو بزن تا این شهر ذخیره بشه.",
    dayDetails: "جزئیات روز", precipChance: "احتمال بارش", maxWind: "بیشینه باد",
    nextHourPrecip: "بارش — ساعت‌های آینده", unitsGroup: "واحدها", generalGroup: "عمومی",
    searchCities: "شهری برای اضافه کردن جستجو کن", addCity: "افزودن",
    minutelyDry: "در چند ساعت آینده بارشی پیش‌بینی نمی‌شود.",
    minutelyWet: (mm, when) => `حدود ${mm} میلی‌متر بارش پیش‌بینی می‌شود، شروع ${when}.`,
    minutelyNow: "همین حالا", minutelyIn: (m) => `حدود ${m} دقیقه دیگر`,
    windFrom: (dir) => `باد از سمت ${dir} می‌وزد.`,
    dirs: ["شمال","شمال‌شرقی","شرق","جنوب‌شرقی","جنوب","جنوب‌غربی","غرب","شمال‌غربی"],
    pressureHigh: "فشار بالا — هوای پایدار و صاف محتمل است.",
    pressureLow: "فشار پایین — هوای ناپایدار ممکن است.",
    pressureNormal: "فشار نزدیک میانگین فصلی است.",
    humidityNote: (dew) => `نقطه شبنم در حال حاضر ${dew} است.`,
    sunriseNote: (t) => `غروب خورشید: ${t}`, sunsetNote: (t) => `طلوع خورشید: ${t}`,
    temperature: "دما", widgets: "ویجت‌ها", widgetsHint: "پیش‌نمایش زنده شهر فعلی",
    aboutData: "درباره داده‌های هوا: پیش‌بینی، کیفیت هوا و جستجوی شهر از Open-Meteo و رادار بارش از RainViewer است. شرایط ممکن است با موقعیت دقیق شما متفاوت باشد.",
    mapPrecip: "نقشه بارش", mapTemp: "نقشه دما", mapWind: "نقشه باد",
    mapApprox: "لایه‌های دما و باد تقریب محلی از داده پیش‌بینی‌اند، نه تایل رادار.",
    mapLegendPrecip: "بارش کم ← شدید", mapLegendTemp: "سرد ← گرم", mapLegendWind: "آرام ← باد شدید",
    dayExpand: "نمایش جزئیات روز", dayCollapse: "پنهان کردن جزئیات روز", fullDetails: "جزئیات کامل",
    uvProtectLow: "در حال حاضر نیازی به محافظت در برابر آفتاب نیست.", uvProtectMod: "ضدآفتاب بزنید و ظهر در سایه بمانید.",
    uvProtectHigh: "ضدآفتاب، کلاه و سایه توصیه می‌شود.", uvProtectVery: "محافظت بیشتر ضروری است؛ آفتاب ظهر را محدود کنید.",
    uvProtectExtreme: "از آفتاب ظهر دوری کنید؛ پوست بدون محافظ سریع می‌سوزد.",
    feelsDiffWarmer: (d) => `${d} گرم‌تر از دمای واقعی احساس می‌شود.`,
    feelsDiffColder: (d) => `${d} سردتر از دمای واقعی احساس می‌شود.`,
    feelsDiffSame: "تقریباً مثل دمای واقعی احساس می‌شود.",
    dewComfortDry: "هوا خشک و راحت احساس می‌شود.", dewComfortOk: "رطوبت هوا راحت است.",
    dewComfortMuggy: "هوا شرجی احساس می‌شود.", dewComfortOppressive: "هوا بسیار مرطوب و سنگین است.",
    pressureRising: "↗ در ساعت‌های گذشته در حال افزایش است.", pressureFalling: "↘ در ساعت‌های گذشته در حال کاهش است.",
    pressureSteady: "→ در ساعت‌های گذشته پایدار است.",
    precipLastNext: (last, next) => `${last} در ۲۴ ساعت گذشته · ${next} در ۲۴ ساعت آینده پیش‌بینی می‌شود.`,
    aqHealthGood: "کیفیت هوا برای فعالیت بیرون از خانه خوب است.",
    aqHealthMod: "افراد حساس هنگام فعالیت بیرون مراقب علائم باشند.",
    aqHealthSensitive: "گروه‌های حساس فعالیت طولانی بیرون را کم کنند.",
    aqHealthBad: "همه فعالیت طولانی بیرون از خانه را کم کنند.",
    moonTimes: (rise, set) => `طلوع ماه ≈ ${rise} · غروب ماه ≈ ${set} (تقریبی)`,
    dawnDusk: (dawn, dusk) => `سپیده‌دم ${dawn} · گرگ‌ومیش ${dusk}`,
    visSentence: (km) => `در حال حاضر حدود ${km} را می‌توانید ببینید.`,
    cond: {
      clear: "صاف", mainlyClear: "عمدتاً صاف", partly: "نیمه‌ابری", overcast: "ابری",
      fog: "مه‌آلود", drizzle: "نم‌نم باران", rain: "بارانی", freezingRain: "باران یخ‌زده",
      snow: "برفی", showers: "رگبار باران", snowShowers: "رگبار برف", thunder: "رعدوبرق",
    },
    days: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"],
  },
};


/* ---------------- themes ----------------
   A theme only recolors the sky and glass; weather effects stay live. */
const THEMES = {
  auto: { en: "Auto Sky", fa: "آسمان خودکار", swatch: "linear-gradient(145deg,#155bb5,#63b3ed 55%,#f7c873)", accent: "#8fd0ff" },
  petroleum: {
    en: "Petroleum Indigo", fa: "آبی نفتی و نیلی", custom: true, accent: "#67e8f9",
    swatch: "linear-gradient(145deg,#042f3e,#075e75 42%,#27348b 78%,#4f46e5)",
    day: "linear-gradient(180deg,#032b3a 0%,#064e63 34%,#0b7285 58%,#27348b 100%)",
    night: "linear-gradient(180deg,#010812 0%,#032b3a 38%,#12306e 72%,#312e81 100%)",
    glass: "rgba(103,232,249,.14)", glassStrong: "rgba(103,232,249,.23)", border: "rgba(165,243,252,.34)",
    card: "linear-gradient(160deg,rgba(103,232,249,.20),rgba(39,52,139,.16) 58%,rgba(79,70,229,.14))",
    control: "rgba(3,35,52,.34)",
  },
  cream: {
    en: "Cream Noir", fa: "کرم و مشکی", custom: true, light: true, accent: "#17130d",
    swatch: "linear-gradient(145deg,#fff8e7 0%,#eadfc6 48%,#17130d 100%)",
    day: "linear-gradient(180deg,#fffaf0 0%,#f3e7cf 42%,#d8c5a2 72%,#8a7a61 100%)",
    night: "linear-gradient(180deg,#17130d 0%,#2a2118 42%,#57452f 74%,#a68b64 100%)",
    text: "#17130d", dim: "rgba(23,19,13,.72)", faint: "rgba(23,19,13,.54)",
    glass: "rgba(255,248,231,.58)", glassStrong: "rgba(255,248,231,.76)", border: "rgba(23,19,13,.20)",
    card: "linear-gradient(160deg,rgba(255,250,238,.78),rgba(246,232,205,.58) 58%,rgba(232,214,178,.50))",
    control: "rgba(255,248,231,.62)",
  },
  ocean: { en: "Ocean", fa: "اقیانوس", accent: "#7dd3fc", swatch: "linear-gradient(145deg,#075985,#0284c7,#67e8f9)",
    day: "linear-gradient(180deg,#075985,#0284c7 48%,#7dd3fc)", night: "linear-gradient(180deg,#020617,#0c4a6e 58%,#155e75)",
    glass: "rgba(125,211,252,.16)", glassStrong: "rgba(125,211,252,.25)", border: "rgba(186,230,253,.34)",
    card: "linear-gradient(160deg,rgba(125,211,252,.22),rgba(2,132,199,.13))", control: "rgba(8,47,73,.30)" },
  aurora: { en: "Aurora", fa: "شفق قطبی", accent: "#6ee7b7", swatch: "linear-gradient(145deg,#111827,#065f46,#34d399,#a78bfa)",
    day: "linear-gradient(180deg,#164e63,#0f766e 48%,#6ee7b7 82%,#c4b5fd)", night: "linear-gradient(180deg,#020617,#052e2b 42%,#134e4a 72%,#4c1d95)",
    glass: "rgba(110,231,183,.14)", glassStrong: "rgba(110,231,183,.23)", border: "rgba(167,243,208,.32)",
    card: "linear-gradient(160deg,rgba(110,231,183,.19),rgba(76,29,149,.16))", control: "rgba(4,47,46,.34)" },
  sunset: { en: "Sunset", fa: "غروب", accent: "#fdba74", swatch: "linear-gradient(145deg,#312e81,#be185d,#f97316,#facc15)",
    day: "linear-gradient(180deg,#4338ca,#9d4edd 38%,#f97316 74%,#facc15)", night: "linear-gradient(180deg,#170b36,#581c87 48%,#9a3412 82%,#713f12)",
    glass: "rgba(253,186,116,.16)", glassStrong: "rgba(253,186,116,.25)", border: "rgba(254,215,170,.34)",
    card: "linear-gradient(160deg,rgba(253,186,116,.21),rgba(190,24,93,.14))", control: "rgba(76,29,149,.30)" },
  rose: { en: "Rose", fa: "رز", accent: "#fda4af", swatch: "linear-gradient(145deg,#881337,#e11d48,#fda4af)",
    day: "linear-gradient(180deg,#9f1239,#e11d48 48%,#fda4af 86%,#ffe4e6)", night: "linear-gradient(180deg,#1c0712,#4c0519 52%,#881337)",
    glass: "rgba(253,164,175,.16)", glassStrong: "rgba(253,164,175,.25)", border: "rgba(254,205,211,.34)",
    card: "linear-gradient(160deg,rgba(253,164,175,.21),rgba(225,29,72,.13))", control: "rgba(76,5,25,.30)" },
  forest: { en: "Forest", fa: "جنگل", accent: "#86efac", swatch: "linear-gradient(145deg,#052e16,#166534,#86efac)",
    day: "linear-gradient(180deg,#14532d,#15803d 48%,#86efac 88%,#dcfce7)", night: "linear-gradient(180deg,#02120a,#052e16 55%,#14532d)",
    glass: "rgba(134,239,172,.14)", glassStrong: "rgba(134,239,172,.23)", border: "rgba(187,247,208,.32)",
    card: "linear-gradient(160deg,rgba(134,239,172,.19),rgba(22,101,52,.15))", control: "rgba(5,46,22,.32)" },
  lavender: { en: "Lavender", fa: "اسطوخودوس", accent: "#c4b5fd", swatch: "linear-gradient(145deg,#4c1d95,#8b5cf6,#ddd6fe)",
    day: "linear-gradient(180deg,#6d28d9,#8b5cf6 48%,#c4b5fd 84%,#ede9fe)", night: "linear-gradient(180deg,#120826,#2e1065 55%,#5b21b6)",
    glass: "rgba(196,181,253,.16)", glassStrong: "rgba(196,181,253,.25)", border: "rgba(221,214,254,.34)",
    card: "linear-gradient(160deg,rgba(196,181,253,.21),rgba(109,40,217,.14))", control: "rgba(46,16,101,.30)" },
  midnight: { en: "Midnight", fa: "نیمه‌شب", accent: "#93c5fd", swatch: "linear-gradient(145deg,#020617,#172554,#1e3a8a)",
    day: "linear-gradient(180deg,#172554,#1e40af 52%,#3b82f6)", night: "linear-gradient(180deg,#000208,#020617 48%,#172554)",
    glass: "rgba(147,197,253,.12)", glassStrong: "rgba(147,197,253,.20)", border: "rgba(191,219,254,.28)",
    card: "linear-gradient(160deg,rgba(147,197,253,.16),rgba(30,58,138,.14))", control: "rgba(2,6,23,.38)" },
  sand: { en: "Sand", fa: "شن", light: true, accent: "#92400e", swatch: "linear-gradient(145deg,#fef3c7,#f59e0b,#92400e)",
    day: "linear-gradient(180deg,#fff7ed,#fde68a 48%,#f59e0b 84%,#b45309)", night: "linear-gradient(180deg,#1c1005,#451a03 52%,#92400e)",
    text: "#2b1a08", dim: "rgba(43,26,8,.72)", faint: "rgba(43,26,8,.54)",
    glass: "rgba(255,247,237,.56)", glassStrong: "rgba(255,247,237,.74)", border: "rgba(146,64,14,.22)",
    card: "linear-gradient(160deg,rgba(255,250,240,.76),rgba(253,230,138,.50))", control: "rgba(255,247,237,.58)" },
  mono: { en: "Mono", fa: "تک‌رنگ", accent: "#e5e7eb", swatch: "linear-gradient(145deg,#030712,#4b5563,#e5e7eb)",
    day: "linear-gradient(180deg,#374151,#6b7280 52%,#d1d5db)", night: "linear-gradient(180deg,#000,#111827 55%,#374151)",
    glass: "rgba(229,231,235,.14)", glassStrong: "rgba(229,231,235,.23)", border: "rgba(243,244,246,.30)",
    card: "linear-gradient(160deg,rgba(229,231,235,.19),rgba(75,85,99,.15))", control: "rgba(17,24,39,.34)" },
};

/* WMO weather codes -> condition key + scene family */
function condKey(code) {
  if (code === 0) return "clear";
  if (code === 1) return "mainlyClear";
  if (code === 2) return "partly";
  if (code === 3) return "overcast";
  if (code === 45 || code === 48) return "fog";
  if ([51, 53, 55].includes(code)) return "drizzle";
  if ([56, 57, 66, 67].includes(code)) return "freezingRain";
  if ([61, 63, 65].includes(code)) return "rain";
  if ([71, 73, 75, 77].includes(code)) return "snow";
  if ([80, 81, 82].includes(code)) return "showers";
  if ([85, 86].includes(code)) return "snowShowers";
  if (code >= 95) return "thunder";
  return "partly";
}
function sceneFamily(code) {
  const k = condKey(code);
  if (k === "clear" || k === "mainlyClear") return "clear";
  if (k === "partly" || k === "overcast") return "cloudy";
  if (k === "fog") return "fog";
  if (k === "snow" || k === "snowShowers") return "snow";
  if (k === "thunder") return "storm";
  return "rain";
}

/* Inline SVG weather icons (sun / moon / cloud / rain / snow / storm / fog) */
function icon(code, isDay = 1) {
  const k = condKey(code);
  const sun = `<circle cx="17" cy="15" r="6" fill="#ffd66b"/><g class="sun-rays" stroke="#ffd66b" stroke-width="2.4" stroke-linecap="round">
    <path d="M17 4v3M17 23v3M6 15h3M25 15h3M9.2 7.2l2.1 2.1M22.7 20.7l2.1 2.1M24.8 7.2l-2.1 2.1M11.3 20.7l-2.1 2.1"/></g>`;
  const moon = `<path d="M23 20A9.5 9.5 0 1 1 14 5a7.6 7.6 0 0 0 9 15Z" fill="#f4ecd2"/>`;
  const cloud = (x, y, s, fill = "#fff") =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M8 24a6.5 6.5 0 0 1 .8-12.9A8.5 8.5 0 0 1 25 14a5.8 5.8 0 0 1-1 11.5Z" fill="${fill}"/>`;
  const drops = `<g class="rain-drops" stroke="#8fd0ff" stroke-width="2.6" stroke-linecap="round"><path d="M13 27l-1.6 4M20 27l-1.6 4M27 27l-1.6 4"/></g>`;
  const flakes = `<g class="snow-dots" fill="#eaf6ff"><circle cx="13" cy="29" r="1.9"/><circle cx="20" cy="31" r="1.9"/><circle cx="27" cy="29" r="1.9"/></g>`;
  let body = "";
  if (k === "clear" || k === "mainlyClear") body = isDay ? sun : moon;
  else if (k === "partly") body = (isDay ? `<g transform="translate(-4 -4) scale(.82)">${sun}</g>` : `<g transform="translate(-3 -5) scale(.8)">${moon}</g>`) + cloud(4, 9, 0.92);
  else if (k === "overcast") body = cloud(-2, 0, 0.85, "rgba(255,255,255,.72)") + cloud(5, 7, 0.95);
  else if (k === "fog") body = cloud(3, -3, 0.95) + `<g stroke="rgba(255,255,255,.85)" stroke-width="2.6" stroke-linecap="round"><path d="M9 29h20M12 34h15"/></g>`;
  else if (k === "drizzle" || k === "rain" || k === "showers" || k === "freezingRain") body = cloud(3, -4, 0.98) + drops;
  else if (k === "snow" || k === "snowShowers") body = cloud(3, -4, 0.98) + flakes;
  else if (k === "thunder") body = cloud(3, -5, 0.98, "#dfe7f2") + `<path class="bolt" d="M21 24 15.5 33h4.2L17 40l8-10h-4.4l3-6Z" fill="#ffd66b"/>`;
  return `<svg class="wx-icon" viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
}

/* ---------------- state ---------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("nimbus:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("nimbus:" + k, JSON.stringify(v)); } catch {} },
};
const state = {
  lang: store.get("lang", "en"),
  unit: store.get("unit", "c"),
  city: store.get("defaultCity", null) || store.get("city", { name: "Tehran", country: "Iran", admin1: "Tehran", latitude: 35.69439, longitude: 51.42151, timezone: "Asia/Tehran" }),
  saved: store.get("saved", []),
  theme: store.get("theme", "auto"),
  clock: store.get("clock", "12"), windUnit: store.get("windUnit", "kmh"),
  pressureUnit: store.get("pressureUnit", "hpa"), refreshMin: store.get("refreshMin", 15),
  reduceMotion: store.get("reduceMotion", reducedMotion),
  defaultCity: store.get("defaultCity", null), trend: "feels",
  hourlyMetric: "temp", mapLayer: "precip", expandedDay: null, lastUpdated: null,
  data: null, aq: null, demo: false,
};
const t = () => I18N[state.lang];
const faDigits = (s) => state.lang === "fa" ? String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(s);
const temp = (c) => c == null || isNaN(c) ? "--°" : faDigits(Math.round(state.unit === "f" ? c * 9 / 5 + 32 : c)) + "°";
const num = (v, digits = 0) => v == null || isNaN(v) ? "--" : faDigits(Number(v).toFixed(digits));
function fmtTime(iso) {
  if (!iso) return "--:--";
  const d = new Date(iso);
  let h = d.getHours(); const m = String(d.getMinutes()).padStart(2, "0");
  if (state.clock === "24") return faDigits(`${String(h).padStart(2, "0")}:${m}`);
  if (state.lang === "fa") return faDigits(`${h}:${m}`);
  const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
  return `${h}:${m} ${ap}`;
}
const windConv = (kmh) => kmh == null ? null : state.windUnit === "mph" ? kmh * 0.621371 : state.windUnit === "ms" ? kmh / 3.6 : kmh;
const windUnitLabel = () => state.lang === "fa"
  ? { kmh: "کیلومتر/ساعت", mph: "مایل/ساعت", ms: "متر/ثانیه" }[state.windUnit]
  : { kmh: "km/h", mph: "mph", ms: "m/s" }[state.windUnit];
const windText = (kmh) => `${num(windConv(kmh), state.windUnit === "ms" ? 1 : 0)} ${windUnitLabel()}`;
const pressureConv = (hpa) => hpa == null ? null : state.pressureUnit === "inhg" ? hpa * 0.02953 : state.pressureUnit === "mmhg" ? hpa * 0.75006 : hpa;
const pressureLabel = () => ({ hpa: "hPa", inhg: "inHg", mmhg: "mmHg" })[state.pressureUnit];
const hourLabel = (iso) => {
  const h = new Date(iso).getHours();
  if (state.clock === "24") return faDigits(String(h).padStart(2, "0")) + (state.lang === "fa" ? ":۰۰" : ":00");
  if (state.lang === "fa") return faDigits(h) + ":۰۰";
  return `${h % 12 || 12}${h >= 12 ? "PM" : "AM"}`;
};

/* ---------------- demo fallback data ---------------- */
function demoData() {
  const now = new Date(); now.setMinutes(0, 0, 0);
  const iso = (d) => d.toISOString().slice(0, 16);
  const hourly = { time: [], temperature_2m: [], apparent_temperature: [], weather_code: [], precipitation_probability: [], precipitation: [], wind_speed_10m: [], uv_index: [], dew_point_2m: [], visibility: [], pressure_msl: [], wind_gusts_10m: [], wind_direction_10m: [] };
  for (let i = -6; i < 240; i++) {
    const d = new Date(now.getTime() + i * 3600e3), h = d.getHours();
    hourly.time.push(iso(d));
    hourly.temperature_2m.push(24 + 7 * Math.sin((h - 9) / 24 * 2 * Math.PI));
    hourly.weather_code.push(h > 15 && h < 19 ? 61 : h > 10 ? 2 : 1);
    hourly.precipitation_probability.push(h > 15 && h < 19 ? 60 : 10);
    hourly.precipitation.push(h > 15 && h < 19 ? 1.4 : 0);
    hourly.wind_speed_10m.push(10 + Math.round(8 * Math.abs(Math.sin(h / 3))));
    hourly.apparent_temperature.push(hourly.temperature_2m[hourly.temperature_2m.length - 1] + 1.2);
    hourly.uv_index.push(Math.max(0, 8 * Math.sin((h - 6) / 12 * Math.PI)));
    hourly.dew_point_2m.push(13); hourly.visibility.push(22000);
    hourly.pressure_msl.push(1016 + Math.round(3*Math.sin(i/18)));
    hourly.wind_gusts_10m.push(hourly.wind_speed_10m[hourly.wind_speed_10m.length-1]+12);
    hourly.wind_direction_10m.push(315);
  }
  const daily = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], apparent_temperature_max: [], apparent_temperature_min: [], sunrise: [], sunset: [], uv_index_max: [], precipitation_sum: [], precipitation_probability_max: [], wind_speed_10m_max: [], wind_gusts_10m_max: [] };
  const codes = [1, 2, 61, 0, 0, 2, 80, 1, 3, 0];
  for (let i = 0; i < 10; i++) {
    const d = new Date(now.getTime() + i * 86400e3);
    daily.time.push(iso(d).slice(0, 10)); daily.weather_code.push(codes[i]);
    daily.temperature_2m_max.push(29 + Math.round(4 * Math.sin(i * 1.3)));
    daily.temperature_2m_min.push(19 + Math.round(3 * Math.cos(i)));
    const sr = new Date(d); sr.setHours(6, 12); const ss = new Date(d); ss.setHours(19, 48);
    daily.sunrise.push(iso(sr)); daily.sunset.push(iso(ss));
    daily.uv_index_max.push(7.4); daily.precipitation_sum.push(i === 2 ? 3.2 : 0);
    daily.precipitation_probability_max.push(i === 2 ? 70 : 10);
    daily.apparent_temperature_max.push(daily.temperature_2m_max[i] + 1);
    daily.apparent_temperature_min.push(daily.temperature_2m_min[i] - 1);
    daily.wind_speed_10m_max.push(18 + i); daily.wind_gusts_10m_max.push(30 + i * 2);
  }
  const minutely_15 = { time: [], precipitation: [], weather_code: [] };
  for (let i = 0; i < 16; i++) {
    const d = new Date(now.getTime() + i * 900e3), h = d.getHours();
    minutely_15.time.push(iso(d));
    minutely_15.precipitation.push(h > 15 && h < 19 ? 0.4 : 0);
    minutely_15.weather_code.push(h > 15 && h < 19 ? 61 : 1);
  }
  const isDay = now.getHours() >= 6 && now.getHours() < 20 ? 1 : 0;
  return {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    current: { time: iso(now), temperature_2m: 27.4, relative_humidity_2m: 38, apparent_temperature: 28.6,
      is_day: isDay, precipitation: 0, weather_code: isDay ? 1 : 0, pressure_msl: 1016,
      wind_speed_10m: 14, wind_direction_10m: 315, wind_gusts_10m: 26 },
    hourly, daily, minutely_15,
  };
}

/* ---------------- data ---------------- */
async function loadWeather() {
  document.body.classList.add("loading");
  const { latitude: lat, longitude: lon } = state.city;
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m" +
    "&hourly=temperature_2m,apparent_temperature,weather_code,precipitation_probability,precipitation,wind_speed_10m,uv_index,dew_point_2m,visibility,pressure_msl,wind_gusts_10m,wind_direction_10m" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_gusts_10m_max" +
    "&minutely_15=precipitation,weather_code&timezone=auto&forecast_days=10&past_hours=6";
  const aqUrl = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=" + lat + "&longitude=" + lon +
    "&current=us_aqi,european_aqi,pm2_5,pm10,ozone,nitrogen_dioxide,sulphur_dioxide,carbon_monoxide,alder_pollen,birch_pollen,grass_pollen,mugwort_pollen,olive_pollen,ragweed_pollen&timezone=auto";
  try {
    const [res, aqRes] = await Promise.allSettled([fetch(url), fetch(aqUrl)]);
    if (res.status !== "fulfilled" || !res.value.ok) throw new Error("forecast failed");
    const data = await res.value.json();
    if (!data.current || !data.hourly || !data.daily) throw new Error("bad shape");
    state.data = data; state.demo = false;
    state.aq = null;
    if (aqRes.status === "fulfilled" && aqRes.value.ok) {
      const aq = await aqRes.value.json();
      if (aq.current && aq.current.us_aqi != null) state.aq = aq.current;
    }
  } catch {
    state.data = demoData(); state.demo = true; state.aq = { us_aqi: 42, european_aqi: 31, pm2_5: 9.8, pm10: 18, ozone: 62, nitrogen_dioxide: 14, grass_pollen: 12, birch_pollen: 3 };
  }
  render();
}


/* ---------------- theme + settings sheet ---------------- */
function applyTheme(name = state.theme, animate = false) {
  if (!THEMES[name]) name = "auto";
  state.theme = name;
  store.set("theme", name);
  const theme = THEMES[name], root = document.documentElement.style;
  document.body.dataset.theme = name;
  document.body.classList.toggle("light-theme", !!theme.light);
  root.setProperty("--accent", theme.accent || "#8fd0ff");
  root.setProperty("--theme-day", theme.day || THEMES.auto.swatch);
  root.setProperty("--theme-night", theme.night || THEMES.auto.swatch);
  root.setProperty("--glass", theme.glass || "rgba(255,255,255,.16)");
  root.setProperty("--glass-strong", theme.glassStrong || "rgba(255,255,255,.24)");
  root.setProperty("--glass-border", theme.border || "rgba(255,255,255,.32)");
  root.setProperty("--card-bg", theme.card || "linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.10) 55%,rgba(255,255,255,.14))");
  root.setProperty("--control-bg", theme.control || "rgba(20,50,100,.22)");
  root.setProperty("--text", theme.text || "#fff");
  root.setProperty("--text-dim", theme.dim || "rgba(255,255,255,.78)");
  root.setProperty("--text-faint", theme.faint || "rgba(255,255,255,.58)");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.content = name === "cream" ? "#f3e7cf" : name === "petroleum" ? "#064e63" : "#2f6fd0";
  if (animate && !reducedMotion && !state.reduceMotion) {
    document.body.classList.remove("theme-changing");
    void document.body.offsetWidth;
    document.body.classList.add("theme-changing");
    setTimeout(() => document.body.classList.remove("theme-changing"), 600);
  }
  renderThemeGrid();
  syncSettingsControls();
}
function renderThemeGrid() {
  const grid = $("#theme-grid"); if (!grid) return;
  grid.innerHTML = Object.entries(THEMES).map(([key, theme]) => `
    <button type="button" class="theme-option${state.theme === key ? " selected" : ""}" data-theme="${key}" aria-pressed="${state.theme === key}">
      <span class="theme-check" aria-hidden="true">✓</span>
      <span class="theme-swatch" style="background:${theme.swatch}"></span>
      <span class="theme-name">${theme[state.lang] || theme.en}${theme.custom ? " ✦" : ""}</span>
    </button>`).join("");
  grid.querySelectorAll("[data-theme]").forEach((btn) =>
    btn.addEventListener("click", () => applyTheme(btn.dataset.theme, true)));
}
function syncSettingsControls() {
  document.querySelectorAll("#unit-segment button").forEach((b) =>
    b.classList.toggle("selected", b.dataset.unit === state.unit));
  document.querySelectorAll("#lang-segment button").forEach((b) =>
    b.classList.toggle("selected", b.dataset.lang === state.lang));
  document.querySelectorAll("#clock-segment button").forEach((b) =>
    b.classList.toggle("selected", b.dataset.clock === state.clock));
  document.querySelectorAll("#wind-segment button").forEach((b) =>
    b.classList.toggle("selected", b.dataset.wind === state.windUnit));
  document.querySelectorAll("#pressure-segment button").forEach((b) =>
    b.classList.toggle("selected", b.dataset.pressure === state.pressureUnit));
  document.querySelectorAll("#refresh-segment button").forEach((b) =>
    b.classList.toggle("selected", Number(b.dataset.refresh) === state.refreshMin));
  const mt = $("#motion-toggle");
  if (mt) mt.setAttribute("aria-checked", String(!!state.reduceMotion));
  document.body.classList.toggle("reduce-motion", !!state.reduceMotion);
}
function openSheet() {
  renderThemeGrid(); syncSettingsControls();
  $("#sheet-backdrop").hidden = false;
  document.body.style.overflow = "hidden";
  $("#sheet-close").focus({ preventScroll: true });
}
function closeSheet() {
  $("#sheet-backdrop").hidden = true;
  document.body.style.overflow = "";
}

/* ---------------- v2 detail helpers ---------------- */
let displayedTempC = null, tempAnim = null;
function animateHeroTemp(celsius) {
  const el = $("#hero-temp");
  if (reducedMotion || displayedTempC == null || Math.abs(displayedTempC - celsius) < .05) {
    displayedTempC = celsius; el.textContent = temp(celsius); return;
  }
  if (tempAnim) cancelAnimationFrame(tempAnim);
  const from = displayedTempC, started = performance.now(), duration = 650;
  const tick = (nowMs) => {
    const p = Math.min((nowMs - started) / duration, 1);
    const eased = 1 - Math.pow(1 - p, 3);
    displayedTempC = from + (celsius - from) * eased;
    el.textContent = temp(displayedTempC);
    if (p < 1) tempAnim = requestAnimationFrame(tick);
  };
  tempAnim = requestAnimationFrame(tick);
}
function severeList(data) {
  const L = t(), code = data.current.weather_code, gust = data.current.wind_gusts_10m || 0;
  const uv = data.daily.uv_index_max ? data.daily.uv_index_max[0] : 0;
  const out = [];
  if (code >= 95) out.push(L.severeThunder);
  if ([56, 57, 66, 67].includes(code)) out.push(L.severeIce);
  if ([65, 82].includes(code)) out.push(L.severeRain);
  if ([75, 86].includes(code)) out.push(L.severeSnow);
  if (gust >= 75) out.push(L.severeWind);
  if (uv >= 10) out.push(L.severeHeat);
  return out;
}
function severeMessage(data) {
  const L = t(), code = data.current.weather_code, gust = data.current.wind_gusts_10m || 0;
  const uv = data.daily.uv_index_max ? data.daily.uv_index_max[0] : 0;
  if (code >= 95) return L.severeThunder;
  if ([56, 57, 66, 67].includes(code)) return L.severeIce;
  if ([65, 82].includes(code)) return L.severeRain;
  if ([75, 86].includes(code)) return L.severeSnow;
  if (gust >= 75) return L.severeWind;
  if (uv >= 10) return L.severeHeat;
  return null;
}
function renderSummary(data, cond) {
  const L = t(), start = currentHourIndex(data);
  const pops = (data.hourly.precipitation_probability || []).slice(start, start + 6).filter((v) => v != null);
  const pop = pops.length ? Math.max(...pops) : 0;
  const rain = pop >= 25 ? L.summaryRain(faDigits(pop)) : L.summaryDry;
  const wind = windText(data.current.wind_speed_10m);
  $("#conditions-summary").textContent = L.summarySentence(
    cond, temp(data.current.temperature_2m), temp(data.daily.temperature_2m_max[0]),
    temp(data.daily.temperature_2m_min[0]), rain, wind);
  const alerts = severeList(data);
  $("#severe-banner").hidden = !alerts.length;
  $("#severe-title").textContent = L.severeTitle;
  $("#severe-text").textContent = alerts[0] || "";
  $("#alert-detail").innerHTML = alerts.map((a) => `<li>${a}</li>`).join("");
}
function chartSvg(values, labels, formatter, color) {
  const w = 680, h = 112, base = 88, top = 18;
  const max = Math.max(...values, 1);
  const step = w / values.length, barW = Math.min(18, step * .58);
  const bars = values.map((v, i) => {
    const bh = Math.max(3, (v / max) * (base - top));
    const x = i * step + (step - barW) / 2, y = base - bh;
    const show = i % 4 === 0 || i === values.length - 1;
    return `<rect class="chart-bar" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="5" fill="${color}" opacity="${i === 0 ? 1 : .72}"><title>${labels[i]} · ${formatter(v)}</title></rect>` +
      (show ? `<text class="chart-label" x="${(i * step + step / 2).toFixed(1)}" y="106" text-anchor="middle">${labels[i]}</text>` : "") +
      (v === max && v > 0 ? `<text class="chart-value" x="${(i * step + step / 2).toFixed(1)}" y="${Math.max(11, y - 5).toFixed(1)}" text-anchor="middle">${formatter(v)}</text>` : "");
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="chart"><line x1="0" y1="${base}" x2="${w}" y2="${base}" stroke="currentColor" opacity=".18"/>${bars}</svg>`;
}
function renderCharts(data) {
  const start = currentHourIndex(data), end = Math.min(start + 24, data.hourly.time.length);
  const labels = data.hourly.time.slice(start, end).map((x, i) => i === 0 ? t().now : hourLabel(x));
  const precip = (data.hourly.precipitation || []).slice(start, end).map((v) => Number(v) || 0);
  const wind = (data.hourly.wind_speed_10m || []).slice(start, end).map((v) => Number(v) || 0);
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#8fd0ff";
  $("#precip-chart").innerHTML = chartSvg(precip, labels, (v) => `${num(v, 1)}mm`, accent);
  $("#precip-chart-total").textContent = `${num(precip.reduce((a, b) => a + b, 0), 1)} mm ${t().chartTotal}`;
  $("#wind-chart").innerHTML = chartSvg(wind.map(windConv), labels, (v) => num(v), accent);
  $("#wind-chart-peak").textContent = `${t().chartPeak} ${windText(Math.max(...wind, 0))}`;
}
function renderMoon(dateIso) {
  const synodic = 29.530588853;
  const knownNewMoon = Date.UTC(2000, 0, 6, 18, 14);
  const age = (((new Date(dateIso).getTime() - knownNewMoon) / 86400e3) % synodic + synodic) % synodic;
  const phase = age / synodic;
  const illumination = Math.round((1 - Math.cos(phase * Math.PI * 2)) / 2 * 100);
  const index = Math.floor(((phase + 1 / 16) % 1) * 8);
  $("#moon-val").textContent = `${faDigits(illumination)}%`;
  $("#moon-label").textContent = `${t().moonNames[index]} · ${t().illuminated}`;
  const riseH = (6 + phase * 24) % 24, setH = (riseH + 12.4) % 24;
  const hm = (h) => { const d = new Date(dateIso); d.setHours(Math.floor(h), Math.round((h % 1) * 60), 0, 0); return fmtTime(d.toISOString()); };
  $("#moon-note").textContent = t().moonNote(num(age, 1)) + " " + t().moonTimes(hm(riseH), hm(setH));
  const shift = phase <= .5 ? (phase * 2 * 104 - 104) : ((1 - phase) * 2 * 104 - 104);
  $("#moon-shadow").style.transform = `translateX(${shift.toFixed(1)}%)`;
}
function renderCityDots() {
  const cities = state.saved.length ? state.saved : [state.city];
  $("#city-dots").innerHTML = cities.map((c, i) =>
    `<button type="button" class="city-dot${sameCity(c, state.city) ? " current" : ""}" data-i="${i}" aria-label="${c.name}"></button>`).join("");
  $("#city-dots").querySelectorAll(".city-dot").forEach((dot) =>
    dot.addEventListener("click", () => selectCity(cities[Number(dot.dataset.i)])));
}

/* ---------------- rendering ---------------- */
function currentHourIndex(data) {
  const nowIso = data.current.time.slice(0, 13);
  let idx = data.hourly.time.findIndex((x) => x.slice(0, 13) === nowIso);
  if (idx < 0) idx = 6;
  return idx;
}

function render() {
  const data = state.data; if (!data) return;
  const L = t(), cur = data.current, daily = data.daily, hourly = data.hourly;
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === "fa" ? "rtl" : "ltr";
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = L[el.dataset.i18n] || el.textContent; });
   $("#search-input").placeholder = L.search;
  const csi = $("#city-search-input"); if (csi) csi.placeholder = L.searchCities;
  $("#unit-btn").textContent = state.unit === "c" ? "°C" : "°F";
  $("#lang-btn").textContent = state.lang === "en" ? "فارسی" : "EN";

  /* hero */
  $("#city-name").textContent = state.city.name;
  animateHeroTemp(cur.temperature_2m);
  const cond = L.cond[condKey(cur.weather_code)];
  $("#hero-cond").textContent = cond;
  $("#hero-hl").innerHTML = `${L.high}:${temp(daily.temperature_2m_max[0])}&nbsp;&nbsp;${L.low}:${temp(daily.temperature_2m_min[0])}`;
  const note = $("#hero-note");
  note.hidden = !state.demo; note.textContent = L.demo;

  /* sky scene */
  const fam = sceneFamily(cur.weather_code);
  const hour = new Date(cur.time).getHours();
  const sunsetish = cur.is_day && (hour >= 17 && hour <= 19) && (fam === "clear" || fam === "cloudy");
  const sky = $("#sky");
  sky.dataset.scene = sunsetish ? "sunset" : `${fam}-${cur.is_day ? "day" : "night"}`;
  sky.dataset.night = cur.is_day ? "0" : "1";
  sky.dataset.family = fam;
  document.body.dataset.family = fam;
  buildClouds(fam);
  updateLightning(fam);
  startParticles(fam);

  /* hourly */
  $("#hourly-summary").textContent = L.summary(cond, temp(daily.temperature_2m_max[0]), temp(daily.temperature_2m_min[0]));
  const start = currentHourIndex(data);
  renderHourlyStrip(data, start);
  document.querySelectorAll("[data-hourly]").forEach((b) => {
    b.classList.toggle("selected", b.dataset.hourly === state.hourlyMetric);
    b.setAttribute("aria-selected", String(b.dataset.hourly === state.hourlyMetric));
    b.tabIndex = b.dataset.hourly === state.hourlyMetric ? 0 : -1;
  });

  /* daily: range bars share one global week scale, like iOS */
  const lo = Math.min(...daily.temperature_2m_min), hi = Math.max(...daily.temperature_2m_max);
  const span = Math.max(hi - lo, 1);
  $("#daily-list").innerHTML = daily.time.map((day, i) => {
    const d = new Date(day + "T12:00:00");
    const name = i === 0 ? L.today : L.days[d.getDay()];
    const dLo = daily.temperature_2m_min[i], dHi = daily.temperature_2m_max[i];
    const left = ((dLo - lo) / span * 100).toFixed(1), width = Math.max((dHi - dLo) / span * 100, 4).toFixed(1);
    const pop = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null;
    const nowPct = i === 0 ? Math.min(100, Math.max(0, (cur.temperature_2m - lo) / span * 100)) : null;
    const expanded = state.expandedDay === i;
    const dayHours = data.hourly.time.map((x, idx) => [x, idx]).filter(([x]) => x.startsWith(day));
    const strip = dayHours.filter((_, k) => k % 3 === 0).map(([x, idx]) => {
      const h = new Date(x).getHours();
      return `<div class="day-hour"><span>${hourLabel(x)}</span>${icon(data.hourly.weather_code[idx], h >= 6 && h < 20 ? 1 : 0)}<strong>${temp(data.hourly.temperature_2m[idx])}</strong></div>`;
    }).join("");
    return `<div class="day-wrap${expanded ? " expanded" : ""}">
      <button type="button" class="day" data-day="${i}" aria-expanded="${expanded}" aria-label="${name} ${temp(dHi)} ${temp(dLo)} ${expanded ? L.dayCollapse : L.dayExpand}">
        <span class="day-name">${name}<span class="day-chevron" aria-hidden="true">›</span></span>
        <span><span class="day-icon">${icon(daily.weather_code[i], 1)}</span>
        <span class="day-pop">${pop >= 20 ? "💧" + faDigits(pop) + "%" : ""}</span></span>
        <span class="day-lo">${temp(dLo)}</span>
        <span class="range"><span class="range-fill" style="inset-inline-start:${left}%;width:${width}%"></span>
        ${nowPct != null ? `<span class="range-now" style="inset-inline-start:${nowPct}%"></span>` : ""}</span>
        <span class="day-hi">${temp(dHi)}</span>
      </button>
      <div class="day-expand" ${expanded ? "" : "hidden"}>
        <div class="day-hours-strip">${strip}</div>
        <div class="day-facts">
          <div class="day-fact"><span>${L.sunrise}</span><strong>${fmtTime(daily.sunrise[i])}</strong></div>
          <div class="day-fact"><span>${L.sunset}</span><strong>${fmtTime(daily.sunset[i])}</strong></div>
          <div class="day-fact"><span>${L.precipitation}</span><strong>${num(daily.precipitation_sum?.[i], 1)} mm</strong></div>
          <div class="day-fact"><span>${L.uvIndex}</span><strong>${num(daily.uv_index_max?.[i], 1)}</strong></div>
          <div class="day-fact"><span>${L.maxWind}</span><strong>${windText(daily.wind_speed_10m_max?.[i])}</strong></div>
          <div class="day-fact"><span>${L.feelsLike}</span><strong>${temp(daily.apparent_temperature_max?.[i])} / ${temp(daily.apparent_temperature_min?.[i])}</strong></div>
        </div>
        <button type="button" class="pill-btn day-full-btn" data-day-full="${i}">${L.fullDetails}</button>
      </div>
    </div>`;
  }).join("");
  $("#daily-list").querySelectorAll("[data-day]").forEach((row) =>
    row.addEventListener("click", () => {
      const i = Number(row.dataset.day);
      state.expandedDay = state.expandedDay === i ? null : i;
      haptic(8); render();
    }));
  $("#daily-list").querySelectorAll("[data-day-full]").forEach((btn) =>
    btn.addEventListener("click", () => openDaySheet(Number(btn.dataset.dayFull))));

  /* details */
  const hiIdx = start;
  $("#feels-val").textContent = temp(cur.apparent_temperature);
  const diff = cur.apparent_temperature - cur.temperature_2m;
  $("#feels-note").textContent = (Math.abs(diff) < 1 ? L.feelsDiffSame
    : diff > 0 ? L.feelsDiffWarmer(temp(Math.abs(diff)).replace("°","") + "°") : L.feelsDiffColder(temp(Math.abs(diff)).replace("°","") + "°"))
    + " " + (Math.abs(diff) < 1.5 ? L.feelsSimilar : diff > 0 ? L.feelsWarmer : L.feelsColder);

  const uv = daily.uv_index_max ? daily.uv_index_max[0] : null;
  $("#uv-val").textContent = num(uv);
  const uvBand = uv == null ? null : uv < 3 ? [L.uvLow, L.uvProtectLow] : uv < 6 ? [L.uvMod, L.uvProtectMod]
    : uv < 8 ? [L.uvHigh, L.uvProtectHigh] : uv < 11 ? [L.uvVeryHigh, L.uvProtectVery] : [L.uvExtreme, L.uvProtectExtreme];
  $("#uv-label").textContent = uvBand ? uvBand[0] : "";
  $("#uv-note").textContent = uvBand ? uvBand[1] : "";
  $("#uv-dot").style.left = uv == null ? "0%" : Math.min(uv / 12 * 100, 100) + "%";

  $("#wind-val").textContent = num(windConv(cur.wind_speed_10m), state.windUnit === "ms" ? 1 : 0);
  $("#wind-unit").textContent = windUnitLabel();
  $("#wind-gust").textContent = cur.wind_gusts_10m != null ? `${L.gusts} ${windText(cur.wind_gusts_10m)}` : "";
  $("#wind-dir").textContent = cur.wind_direction_10m != null
    ? L.windFrom(L.dirs[Math.round(((cur.wind_direction_10m % 360) / 45)) % 8]) : "";
  $("#compass-needle").style.transform = `rotate(${(cur.wind_direction_10m || 0) + 180}deg)`;

  const sunNow = new Date(cur.time), srD = new Date(daily.sunrise[0]), ssD = new Date(daily.sunset[0]);
  const showSunset = sunNow >= srD && sunNow < ssD;
  const sunTitle = $("#sun-title");
  if (sunTitle) { sunTitle.dataset.i18n = showSunset ? "sunset" : "sunrise"; sunTitle.textContent = showSunset ? L.sunset : L.sunrise; }
  $("#sunrise-val").textContent = fmtTime(showSunset ? daily.sunset[0] : daily.sunrise[0]);
  $("#sunset-note").textContent = showSunset ? L.sunsetNote(fmtTime(daily.sunrise[0])) : L.sunriseNote(fmtTime(daily.sunset[0]));
  const dawnEl = $("#dawn-note");
  if (dawnEl) {
    const shift = (iso, min) => { const d = new Date(iso); d.setMinutes(d.getMinutes() + min); return d.toISOString(); };
    dawnEl.textContent = L.dawnDusk(fmtTime(shift(daily.sunrise[0], -30)), fmtTime(shift(daily.sunset[0], 30)));
  }
  drawSunArc(daily.sunrise[0], daily.sunset[0], cur.time);

  const precipArr = hourly.precipitation || [];
  const last24 = precipArr.slice(Math.max(0, start - 24), start).reduce((a, v) => a + (Number(v) || 0), 0);
  const next24 = precipArr.slice(start, start + 24).reduce((a, v) => a + (Number(v) || 0), 0);
  $("#precip-val").textContent = num(last24, last24 < 10 ? 1 : 0) + " mm";
  $("#precip-note").textContent = L.precipLastNext(num(last24, 1) + " mm", num(next24, 1) + " mm");

  $("#humidity-val").textContent = num(cur.relative_humidity_2m) + "%";
  const dew = hourly.dew_point_2m ? hourly.dew_point_2m[hiIdx] : null;
  $("#dew-note").textContent = dew != null ? L.humidityNote(temp(dew)) + " " +
    (dew < 10 ? L.dewComfortDry : dew < 16 ? L.dewComfortOk : dew < 21 ? L.dewComfortMuggy : L.dewComfortOppressive) : "";

  const vis = hourly.visibility ? hourly.visibility[hiIdx] : null;
  $("#visibility-val").textContent = vis == null ? "--" : num(vis / 1000, vis < 10000 ? 1 : 0) + " km";
  $("#visibility-note").textContent = vis == null ? "" :
    (vis >= 20000 ? L.visClear : vis >= 10000 ? L.visGood : vis >= 4000 ? L.visHazy : L.visFog)
    + " " + L.visSentence(num(vis / 1000, vis < 10000 ? 1 : 0) + " km");

  $("#pressure-val").textContent = num(pressureConv(cur.pressure_msl), state.pressureUnit === "inhg" ? 2 : 0);
  const pUnit = $("#card-pressure .detail-sub"); if (pUnit) pUnit.textContent = pressureLabel();
  const pAngle = cur.pressure_msl == null ? 0 : Math.max(-80, Math.min(80, (cur.pressure_msl - 1013) * 2.2));
  $("#pressure-needle").style.transform = `rotate(${pAngle}deg)`;
  $("#pressure-note").textContent = cur.pressure_msl == null ? ""
    : cur.pressure_msl >= 1022 ? L.pressureHigh : cur.pressure_msl <= 1002 ? L.pressureLow : L.pressureNormal;
  const trendEl = $("#pressure-trend");
  if (trendEl) {
    const pArr = hourly.pressure_msl || [];
    const past = pArr[Math.max(0, start - 6)], nowP = pArr[start] ?? cur.pressure_msl;
    trendEl.textContent = past == null || nowP == null ? "" :
      nowP - past > 1 ? L.pressureRising : past - nowP > 1 ? L.pressureFalling : L.pressureSteady;
  }

  const aqCard = $("#card-aq");
  if (state.aq && state.aq.us_aqi != null) {
    aqCard.hidden = false;
    const aqi = state.aq.us_aqi;
    $("#aq-val").textContent = num(aqi);
    $("#aq-label").textContent = aqi <= 50 ? L.aqGood : aqi <= 100 ? L.aqMod : aqi <= 150 ? L.aqSensitive
      : aqi <= 200 ? L.aqUnhealthy : aqi <= 300 ? L.aqVery : L.aqHazard;
    $("#aq-dot").style.left = Math.min(aqi / 300 * 100, 100) + "%";
    $("#aq-note").textContent = (aqi <= 50 ? L.aqHealthGood : aqi <= 100 ? L.aqHealthMod
      : aqi <= 150 ? L.aqHealthSensitive : L.aqHealthBad) + ` ${L.aqNote}: ${num(state.aq.pm2_5, 1)} µg/m³`;
  } else aqCard.hidden = true;

  /* AQI breakdown + pollen */
  const aq = state.aq || {};
  const chips = [["PM2.5", aq.pm2_5, "µg/m³"], ["PM10", aq.pm10, "µg/m³"], ["O₃", aq.ozone, "µg/m³"],
    ["NO₂", aq.nitrogen_dioxide, "µg/m³"], ["SO₂", aq.sulphur_dioxide, "µg/m³"], ["CO", aq.carbon_monoxide, "µg/m³"],
    ["EU AQI", aq.european_aqi, ""]]
    .filter(([, v]) => v != null)
    .map(([k, v, u]) => `<span class="aq-chip">${k} · ${num(v)}${u ? " " + u : ""}</span>`).join("");
  $("#aq-breakdown").innerHTML = chips;
  const pollens = [["alder_pollen", "Alder"], ["birch_pollen", "Birch"], ["grass_pollen", "Grass"],
    ["mugwort_pollen", "Mugwort"], ["olive_pollen", "Olive"], ["ragweed_pollen", "Ragweed"]]
    .map(([k, name]) => [name, aq[k]]).filter(([, v]) => v != null)
    .sort((a, b) => b[1] - a[1]);
  if (pollens.length) {
    const [pName, pVal] = pollens[0];
    $("#pollen-val").textContent = num(pVal);
    $("#pollen-label").textContent = pVal < 1 ? L.pollenNone : pVal < 10 ? L.pollenLow : pVal < 50 ? L.pollenMod : L.pollenHigh;
    $("#pollen-note").textContent = `${L.pollenNote}: ${pName} · ${num(pVal)} grains/m³`;
    $("#card-pollen").hidden = false;
  } else $("#card-pollen").hidden = true;

  /* golden / blue hour */
  const shiftMin = (iso, min) => { const d = new Date(iso); d.setMinutes(d.getMinutes() + min); return d.toISOString(); };
  $("#golden-val").textContent = `${fmtTime(daily.sunrise[0])} – ${fmtTime(shiftMin(daily.sunrise[0], 60))}`;
  $("#blue-note").textContent =
    `${L.goldenHour}: ${fmtTime(shiftMin(daily.sunset[0], -60))} – ${fmtTime(daily.sunset[0])} · ` +
    `${L.blueHour}: ${fmtTime(shiftMin(daily.sunrise[0], -30))} / ${fmtTime(shiftMin(daily.sunset[0], 30))}`;

  /* widgets + live pill + mascot */
  $("#widget-feels").textContent = temp(cur.apparent_temperature);
  $("#widget-uv").textContent = num(uv);
  $("#widget-wind").textContent = windText(cur.wind_speed_10m);
  $("#widget-humidity").textContent = num(cur.relative_humidity_2m) + "%";
  $("#live-pill-icon").innerHTML = icon(cur.weather_code, cur.is_day);
  $("#live-pill-text").textContent = `${state.city.name} ${temp(cur.temperature_2m)} · ${cond}`;
  renderMascotGear(cur);
  tickClock();

  renderSummary(data, cond);
  renderMinutely(data);
  updateSkyPosition(data);
  $("#condensed-city").textContent = state.city.name;
  $("#condensed-temp").textContent = temp(cur.temperature_2m);
  $("#condensed-cond").textContent = cond;
  renderTrend(data);
  loadRadar();
  renderCharts(data);
  renderMoon(cur.time);
  state.lastUpdated = new Date();
  $("#updated-at").textContent = `${L.updated} ${fmtTime(state.lastUpdated.toISOString())}`;
  renderWidgetPreviews(data, cond);
  renderMapLayer(data);
  renderSaved();
  renderCityDots();
  updateSaveBtn();
  syncSettingsControls();
  renderThemeGrid();
  document.body.classList.remove("loading", "city-changing");
}

function drawHourlyCurve(row, hours) {
  const old = row.querySelector("#hourly-curve"); if (old) old.remove();
  if (hours.length < 2) return;
  const w = hours.length * 64, h = 34, pad = 6;
  const temps = hours.map((x) => x.value ?? x.temp);
  const lo = Math.min(...temps), hi = Math.max(...temps), span = Math.max(hi - lo, 1);
  const pts = temps.map((v, i) => [i * 64 + 32, pad + (1 - (v - lo) / span) * (h - pad * 2)]);
  const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.id = "hourly-curve"; svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("width", w); svg.setAttribute("height", h);
  const area = path + ` L${pts[pts.length-1][0].toFixed(1)} ${h} L${pts[0][0].toFixed(1)} ${h} Z`;
  svg.innerHTML = `<defs><linearGradient id="hourly-area-grad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="rgba(255,255,255,.42)"/><stop offset="1" stop-color="rgba(255,255,255,.02)"/></linearGradient></defs><path class="hourly-area" d="${area}" fill="url(#hourly-area-grad)"/><path d="${path}" fill="none" stroke="rgba(255,255,255,.85)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
    pts.map((p) => `<circle cx="${p[0]}" cy="${p[1]}" r="3" fill="#fff"/>`).join("");
  const wrap = document.createElement("div");
  wrap.style.cssText = "flex-basis:100%";
  /* curve sits under the hour cells: place as its own row inside scroll area */
  row.style.flexWrap = "wrap"; row.style.width = w + "px";
  wrap.appendChild(svg); row.appendChild(wrap);
}

function drawSunArc(sunriseIso, sunsetIso, nowIso) {
  const sr = new Date(sunriseIso), ss = new Date(sunsetIso), now = new Date(nowIso);
  const frac = Math.min(1, Math.max(0, (now - sr) / Math.max(ss - sr, 1)));
  const angle = Math.PI * (1 - frac);
  const cx = 100 + 92 * Math.cos(angle), cy = 84 - 92 * Math.sin(angle) * 0.82;
  const dot = $("#sun-dot");
  dot.setAttribute("cx", cx.toFixed(1)); dot.setAttribute("cy", Math.max(cy, 8).toFixed(1));
  dot.style.opacity = now >= sr && now <= ss ? "1" : ".35";
  const arc = $("#sun-arc-done");
  const len = arc.getTotalLength ? arc.getTotalLength() : 290;
  arc.style.strokeDasharray = `${len * frac} ${len}`;
}

/* ---------------- sky decoration ---------------- */
function buildStars() {
  const box = $("#stars"); if (box.childElementCount) return;
  let html = "";
  for (let i = 0; i < 130; i++) {
    const s = (Math.random() * 2 + 1).toFixed(1);
    html += `<span class="star" style="left:${(Math.random() * 100).toFixed(2)}%;top:${(Math.random() * 72).toFixed(2)}%;width:${s}px;height:${s}px;animation-delay:${(Math.random() * 3).toFixed(2)}s"></span>`;
  }
  box.innerHTML = html;
}
let cloudFamily = "";
function buildClouds(fam) {
  if (fam === cloudFamily) return; cloudFamily = fam;
  const count = fam === "clear" ? 4 : fam === "cloudy" ? 9 : fam === "fog" ? 7 : 11;
  let html = "";
  for (let i = 0; i < count; i++) {
    const w = 190 + Math.random() * 300, top = Math.random() * 46;
    const dur = 95 + Math.random() * 130, delay = -Math.random() * dur;
    html += `<div class="cloud" style="width:${w.toFixed(0)}px;height:${(w * 0.24).toFixed(0)}px;top:${top.toFixed(1)}vh;left:0;animation-duration:${dur.toFixed(0)}s;animation-delay:${delay.toFixed(0)}s"></div>`;
  }
  $("#clouds").innerHTML = html;
}

let particleAnim = null;
function startParticles(fam) {
  const canvas = $("#particles"), ctx = canvas.getContext("2d");
  if (particleAnim) cancelAnimationFrame(particleAnim);
  particleAnim = null;
  const kind = fam === "rain" || fam === "storm" ? "rain" : fam === "snow" ? "snow" : null;
  if (!kind || reducedMotion || state.reduceMotion) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
  const resize = () => { canvas.width = innerWidth; canvas.height = innerHeight; };
  resize();
  const N = kind === "rain" ? 150 : 110;
  const drops = Array.from({ length: N }, () => ({
    x: Math.random() * canvas.width, y: Math.random() * canvas.height,
    l: kind === "rain" ? 12 + Math.random() * 16 : 1.6 + Math.random() * 2.8,
    s: kind === "rain" ? 11 + Math.random() * 9 : 0.7 + Math.random() * 1.5,
    drift: Math.random() * 1.6 - 0.8, phase: Math.random() * Math.PI * 2,
  }));
  let last = performance.now();
  const tick = (nowMs) => {
    const dt = Math.min((nowMs - last) / 16.7, 3); last = nowMs;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (kind === "rain") {
      ctx.strokeStyle = "rgba(210,235,255,.55)"; ctx.lineWidth = 1.4; ctx.lineCap = "round";
      ctx.beginPath();
      const windKmh = state.data?.current?.wind_speed_10m || 0;
      const windDir = state.data?.current?.wind_direction_10m ?? 270;
      const slant = Math.max(-9, Math.min(9, Math.sin((windDir + 180) * Math.PI / 180) * (2 + windKmh / 6)));
      for (const d of drops) {
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x + slant * (d.l / 16), d.y + d.l);
        d.y += d.s * dt; d.x += slant * 0.55 * dt;
        if (d.y > canvas.height || d.x < -30 || d.x > canvas.width + 30) { d.y = -20; d.x = Math.random() * (canvas.width + 100) - 50; }
      }
      ctx.stroke();
    } else {
      ctx.fillStyle = "rgba(255,255,255,.9)";
      for (const d of drops) {
        ctx.beginPath(); ctx.arc(d.x, d.y, d.l, 0, Math.PI * 2); ctx.fill();
        d.y += d.s * dt; d.x += Math.sin(nowMs / 900 + d.phase) * 0.5 + d.drift * 0.3;
        if (d.y > canvas.height + 6) { d.y = -6; d.x = Math.random() * canvas.width; }
      }
    }
    particleAnim = requestAnimationFrame(tick);
  };
  particleAnim = requestAnimationFrame(tick);
}
addEventListener("resize", () => { if (state.data) startParticles(sceneFamily(state.data.current.weather_code)); });

/* ---------------- search & saved cities ---------------- */
let searchTimer = null, searchSeq = 0;
const input = $("#search-input"), results = $("#search-results");
input.addEventListener("input", () => {
  clearTimeout(searchTimer);
  const q = input.value.trim();
  if (q.length < 2) { results.hidden = true; return; }
  searchTimer = setTimeout(async () => {
    const seq = ++searchSeq;
    try {
      const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=6&format=json&language=" +
        (state.lang === "fa" ? "fa" : "en") + "&name=" + encodeURIComponent(q));
      const data = await r.json();
      if (seq !== searchSeq) return;
      const places = data.results || [];
      results.innerHTML = places.map((p, i) =>
        `<li data-i="${i}"><span>${p.name}</span><span class="place-meta">${[p.admin1, p.country].filter(Boolean).join(", ")}</span></li>`).join("");
      results.hidden = !places.length;
      results.querySelectorAll("li").forEach((li) => li.addEventListener("click", () => {
        const p = places[Number(li.dataset.i)];
        selectCity({ name: p.name, country: p.country, admin1: p.admin1, latitude: p.latitude, longitude: p.longitude, timezone: p.timezone });
        input.value = ""; results.hidden = true; input.blur();
      }));
    } catch { results.hidden = true; }
  }, 280);
});
document.addEventListener("click", (e) => { if (!e.target.closest("#search-wrap")) results.hidden = true; });

function selectCity(city) {
  if (sameCity(city, state.city) && state.data) return;
  state.city = city; store.set("city", city);
  document.body.classList.add("city-changing");
  $("#city-name").textContent = city.name;
  renderCityDots();
  loadWeather();
}
function sameCity(a, b) { return Math.abs(a.latitude - b.latitude) < 0.01 && Math.abs(a.longitude - b.longitude) < 0.01; }
function updateSaveBtn() {
  $("#save-btn").classList.toggle("saved", state.saved.some((c) => sameCity(c, state.city)));
}
$("#save-btn").addEventListener("click", () => {
  const i = state.saved.findIndex((c) => sameCity(c, state.city));
  if (i >= 0) state.saved.splice(i, 1); else state.saved.unshift({ ...state.city });
  state.saved = state.saved.slice(0, 12);
  store.set("saved", state.saved); renderSaved(); updateSaveBtn();
});
function renderSaved() {
  const box = $("#saved-cities");
  box.innerHTML = state.saved.map((c, i) =>
    `<button class="saved-chip${sameCity(c, state.city) ? " current" : ""}" data-i="${i}" type="button">${c.name}<span class="chip-x" data-x="${i}" aria-label="Remove">×</span></button>`).join("");
  box.querySelectorAll(".saved-chip").forEach((chip) => chip.addEventListener("click", (e) => {
    const x = e.target.closest("[data-x]");
    if (x) {
      state.saved.splice(Number(x.dataset.x), 1);
      store.set("saved", state.saved); renderSaved(); updateSaveBtn(); return;
    }
    selectCity(state.saved[Number(chip.dataset.i)]);
  }));
}

$("#geo-btn").addEventListener("click", () => {
  if (!navigator.geolocation) return;
  navigator.geolocation.getCurrentPosition(async (pos) => {
    const { latitude, longitude } = pos.coords;
    let name = t().myLocation;
    try {
      const r = await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${latitude}&longitude=${longitude}&localityLanguage=${state.lang}`);
      const j = await r.json();
      if (j.city || j.locality) name = j.city || j.locality;
    } catch {}
    selectCity({ name, latitude, longitude, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone });
  }, () => {}, { timeout: 8000 });
});

$("#unit-btn").addEventListener("click", () => {
  state.unit = state.unit === "c" ? "f" : "c"; store.set("unit", state.unit); render();
});
$("#lang-btn").addEventListener("click", () => {
  state.lang = state.lang === "en" ? "fa" : "en"; store.set("lang", state.lang); render();
});


/* theme/settings controls */
$("#theme-btn").addEventListener("click", openSheet);
$("#settings-btn").addEventListener("click", openSheet);
$("#sheet-close").addEventListener("click", closeSheet);
$("#sheet-backdrop").addEventListener("click", (e) => { if (e.target.id === "sheet-backdrop") closeSheet(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeSheet(); });
document.querySelectorAll("#unit-segment button").forEach((btn) => btn.addEventListener("click", () => {
  state.unit = btn.dataset.unit; store.set("unit", state.unit); render();
}));
document.querySelectorAll("#lang-segment button").forEach((btn) => btn.addEventListener("click", () => {
  state.lang = btn.dataset.lang; store.set("lang", state.lang); render(); renderThemeGrid();
}));
$("#refresh-btn").addEventListener("click", () => { closeSheet(); loadWeather(); });

/* swipe between saved cities, like paging through places */
let swipeStart = null;
document.addEventListener("touchstart", (e) => {
  if (!e.target.closest("#sheet-backdrop") && !e.target.closest("#hourly-scroll") && !e.target.closest("input"))
    swipeStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
}, { passive: true });
document.addEventListener("touchend", (e) => {
  if (!swipeStart || state.saved.length < 2) { swipeStart = null; return; }
  const dx = e.changedTouches[0].clientX - swipeStart.x;
  const dy = e.changedTouches[0].clientY - swipeStart.y;
  swipeStart = null;
  if (Math.abs(dx) < 72 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
  const current = Math.max(0, state.saved.findIndex((c) => sameCity(c, state.city)));
  const direction = (dx < 0 ? 1 : -1) * (state.lang === "fa" ? -1 : 1);
  const next = (current + direction + state.saved.length) % state.saved.length;
  selectCity(state.saved[next]);
}, { passive: true });

/* compass ticks */
(function ticks() {
  let html = "";
  for (let i = 0; i < 36; i++) {
    const a = i * 10 * Math.PI / 180, long = i % 9 === 0;
    const r1 = long ? 38 : 42, r2 = 45;
    html += `<line x1="${50 + r1 * Math.sin(a)}" y1="${50 - r1 * Math.cos(a)}" x2="${50 + r2 * Math.sin(a)}" y2="${50 - r2 * Math.cos(a)}" stroke="rgba(255,255,255,${long ? .8 : .4})" stroke-width="${long ? 2 : 1.2}"/>`;
  }
  $("#compass-ticks").innerHTML = html;
})();


/* ================= v3 ================= */
let toastTimer = null;
function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { el.hidden = true; }, 2400);
}
function tickClock() {
  const tz = (state.data && state.data.timezone) || state.city.timezone;
  try {
    const fmt = new Intl.DateTimeFormat(state.lang === "fa" ? "fa-IR" : "en-US",
      { hour: "numeric", minute: "2-digit", second: "2-digit", hour12: state.clock !== "24", timeZone: tz });
    const now = fmt.format(new Date());
    $("#hero-clock").textContent = `${t().localTime} · ${now}`;
    $("#live-pill-clock").textContent = now;
  } catch { $("#hero-clock").textContent = ""; }
}
setInterval(tickClock, 1000);

function renderMascotGear(cur) {
  const k = condKey(cur.weather_code);
  let gear = "";
  if (k === "rain" || k === "showers" || k === "drizzle" || k === "thunder" || k === "freezingRain")
    gear = `<svg viewBox="0 0 64 64"><path d="M8 30a24 24 0 0 1 48 0Z" fill="#ff8fab"/><path d="M32 6v26a6 6 0 0 0 12 0" stroke="#33506e" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`;
  else if (k === "snow" || k === "snowShowers" || cur.temperature_2m < 4)
    gear = `<svg viewBox="0 0 64 64"><path d="M14 50q18 9 36 0l-3 9q-15 7-30 0Z" fill="#e11d48"/><path d="M44 56l4 8M38 58l3 8" stroke="#e11d48" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  else if ((k === "clear" || k === "mainlyClear") && cur.is_day)
    gear = `<svg viewBox="0 0 64 64"><g fill="#17130d"><rect x="12" y="32" width="17" height="11" rx="5"/><rect x="35" y="32" width="17" height="11" rx="5"/></g><path d="M29 36h6M12 34l-5-3M52 34l5-3" stroke="#17130d" stroke-width="3" stroke-linecap="round"/></svg>`;
  else if (!cur.is_day)
    gear = `<svg viewBox="0 0 64 64"><path d="M16 24a17 13 0 0 1 32 0Z" fill="#4f46e5"/><circle cx="48" cy="12" r="4.5" fill="#ffd66b"/></svg>`;
  $("#mascot-gear").innerHTML = gear;
}

/* ---- hourly trend tabs ---- */
function renderTrend(data) {
  const start = currentHourIndex(data), end = Math.min(start + 24, data.hourly.time.length);
  const labels = data.hourly.time.slice(start, end).map((x, i) => i === 0 ? t().now : hourLabel(x));
  const accent = getComputedStyle(document.documentElement).getPropertyValue("--accent").trim() || "#8fd0ff";
  let values, fmt;
  if (state.trend === "uv") {
    values = (data.hourly.uv_index || []).slice(start, end).map((v) => Number(v) || 0);
    fmt = (v) => num(v, 1);
  } else if (state.trend === "wind") {
    values = (data.hourly.wind_speed_10m || []).slice(start, end).map((v) => windConv(Number(v) || 0));
    fmt = (v) => num(v);
  } else {
    const src = data.hourly.apparent_temperature || data.hourly.temperature_2m;
    values = src.slice(start, end).map((v) => state.unit === "f" ? v * 9 / 5 + 32 : v);
    fmt = (v) => faDigits(Math.round(v)) + "°";
  }
  $("#trend-chart").innerHTML = chartSvg(values, labels, fmt, accent);
  $("#trend-peak").textContent = `${t().chartPeak} ${fmt(Math.max(...values, 0))}${state.trend === "wind" ? " " + windUnitLabel() : ""}`;
  document.querySelectorAll("[data-trend]").forEach((b) => {
    b.classList.toggle("selected", b.dataset.trend === state.trend);
    b.setAttribute("aria-selected", String(b.dataset.trend === state.trend));
  });
}
document.querySelectorAll("[data-trend]").forEach((b) => b.addEventListener("click", () => {
  state.trend = b.dataset.trend; if (state.data) renderTrend(state.data);
}));

/* ---- precipitation radar (RainViewer tiles, custom canvas) ---- */
const radar = { frames: [], idx: 0, timer: null, host: "", cityKey: "", loading: false };
async function loadRadar() {
  const key = `${state.city.latitude},${state.city.longitude}`;
  if (radar.loading || (radar.cityKey === key && radar.frames.length)) { drawRadar(); return; }
  radar.loading = true; radar.cityKey = key;
  try {
    const r = await fetch("https://api.rainviewer.com/public/weather-maps.json");
    if (!r.ok) throw new Error("radar");
    const j = await r.json();
    radar.host = j.host || "https://tilecache.rainviewer.com";
    radar.frames = [...(j.radar?.past || []), ...(j.radar?.nowcast || [])];
    if (!radar.frames.length) throw new Error("no frames");
    radar.idx = Math.max(0, (j.radar?.past || []).length - 1);
    const slider = $("#radar-slider");
    slider.max = radar.frames.length - 1; slider.value = radar.idx;
    $("#radar-fallback").hidden = true; $("#radar-card").hidden = false;
    drawRadar();
  } catch {
    radar.frames = [];
    $("#radar-fallback").hidden = false;
    $("#radar-time").textContent = "";
  } finally { radar.loading = false; }
}
function tileXY(lat, lon, z) {
  const n = 2 ** z, latRad = lat * Math.PI / 180;
  return { x: (lon + 180) / 360 * n, y: (1 - Math.log(Math.tan(latRad) + 1 / Math.cos(latRad)) / Math.PI) / 2 * n };
}
function drawRadar() {
  const frame = radar.frames[radar.idx]; if (!frame) return;
  const canvas = $("#radar-canvas"), ctx = canvas.getContext("2d");
  const z = 6, { x, y } = tileXY(state.city.latitude, state.city.longitude, z);
  const cx = Math.floor(x), cy = Math.floor(y), fracX = x - cx, fracY = y - cy;
  const tile = 256, scale = canvas.width / (tile * 2.4);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  let loaded = 0, failed = 0;
  for (let dx = -2; dx <= 2; dx++) for (let dy = -2; dy <= 2; dy++) {
    const img = new Image(); img.crossOrigin = "anonymous";
    const px = canvas.width / 2 + ((dx - fracX) * tile) * scale;
    const py = canvas.height / 2 + ((dy - fracY) * tile) * scale;
    img.onload = () => { ctx.globalAlpha = .82; ctx.drawImage(img, px, py, tile * scale, tile * scale); ctx.globalAlpha = 1; loaded++; };
    img.onerror = () => { failed++; if (failed > 18 && !loaded) $("#radar-fallback").hidden = false; };
    img.src = `${radar.host}${frame.path}/256/${z}/${cx + dx}/${cy + dy}/2/1_1.png`;
  }
  $("#radar-time").textContent = fmtTime(new Date(frame.time * 1000).toISOString());
  $("#radar-slider").value = radar.idx;
}
function stopRadar() {
  if (radar.timer) clearInterval(radar.timer);
  radar.timer = null; $("#radar-play").textContent = "▶";
}
$("#radar-play").addEventListener("click", () => {
  if (radar.timer) { stopRadar(); return; }
  if (!radar.frames.length) return;
  $("#radar-play").textContent = "❚❚";
  radar.timer = setInterval(() => { radar.idx = (radar.idx + 1) % radar.frames.length; drawRadar(); }, 650);
});
$("#radar-slider").addEventListener("input", (e) => { stopRadar(); radar.idx = Number(e.target.value); drawRadar(); });

/* ---- day detail sheet ---- */
function openSheetEl(id) { $(id).hidden = false; document.body.style.overflow = "hidden"; }
function closeSheetEl(id) { $(id).hidden = true; document.body.style.overflow = ""; }
document.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () =>
  closeSheetEl(b.dataset.close === "day" ? "#day-backdrop" : "#city-backdrop")));
["#day-backdrop", "#city-backdrop"].forEach((id) =>
  $(id).addEventListener("click", (e) => { if (e.target.id === id.slice(1)) closeSheetEl(id); }));

function openDaySheet(i) {
  const data = state.data; if (!data) return;
  const L = t(), daily = data.daily, day = daily.time[i];
  const d = new Date(day + "T12:00:00");
  $("#day-sheet-title").textContent = i === 0 ? L.today : L.days[d.getDay()];
  $("#day-sheet-subtitle").textContent =
    `${L.cond[condKey(daily.weather_code[i])]} · ${L.high} ${temp(daily.temperature_2m_max[i])} · ${L.low} ${temp(daily.temperature_2m_min[i])}`;
  const hours = data.hourly.time.map((x, idx) => [x, idx]).filter(([x]) => x.startsWith(day));
  const hoursHtml = hours.length ? `<div class="day-hours">` + hours.map(([x, idx]) => {
    const h = new Date(x).getHours();
    return `<div class="hour"><div class="hour-time">${hourLabel(x)}</div>
      <div class="hour-icon">${icon(data.hourly.weather_code[idx], h >= 6 && h < 20 ? 1 : 0)}</div>
      <div class="hour-temp">${temp(data.hourly.temperature_2m[idx])}</div></div>`;
  }).join("") + `</div>` : "";
  const fact = (label, value) => `<div class="day-fact"><span>${label}</span><strong>${value}</strong></div>`;
  $("#day-sheet-body").innerHTML = hoursHtml + `<div class="day-facts">
    ${fact(L.sunrise, fmtTime(daily.sunrise[i]))}
    ${fact(L.sunset, fmtTime(daily.sunset[i]))}
    ${fact(L.precipitation, `${num(daily.precipitation_sum?.[i], 1)} mm`)}
    ${fact(L.precipChance, `${faDigits(daily.precipitation_probability_max?.[i] ?? "--")}%`)}
    ${fact(L.uvIndex, num(daily.uv_index_max?.[i], 1))}
    ${fact(L.maxWind, windText(daily.wind_speed_10m_max?.[i]))}
    ${fact(L.feelsLike, `${temp(daily.apparent_temperature_max?.[i])} / ${temp(daily.apparent_temperature_min?.[i])}`)}
    ${fact(L.gusts, windText(daily.wind_gusts_10m_max?.[i]))}
  </div>`;
  openSheetEl("#day-backdrop");
}

/* ---- city list sheet ---- */
async function fetchMini(city) {
  try {
    const r = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.latitude}&longitude=${city.longitude}&current=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min&timezone=auto&forecast_days=1`);
    if (!r.ok) throw 0;
    const j = await r.json();
    return { ...j.current, hi: j.daily?.temperature_2m_max?.[0], lo: j.daily?.temperature_2m_min?.[0], timezone: j.timezone };
  } catch { return null; }
}
async function openCitySheet() {
  openSheetEl("#city-backdrop");
  const box = $("#city-list"), L = t();
  if (!state.saved.length) { box.innerHTML = `<p class="city-empty">${L.noCities}</p>`; return; }
  box.innerHTML = state.saved.map((c, i) => `
    <div class="city-row" data-i="${i}" role="button" tabindex="0" aria-label="${c.name}">
      <span class="city-main"><strong>${c.name}</strong><span data-time="${i}">${[c.admin1, c.country].filter(Boolean).join(", ")}${state.defaultCity && sameCity(c, state.defaultCity) ? " · ★ " + L.defaultCity : ""}</span><span class="city-cond" data-cond="${i}"></span></span>
      <span class="city-right"><span class="city-temp" data-temp="${i}">--°</span><span class="city-hl" data-hl="${i}"></span></span>
      <span class="city-actions">
        <button type="button" data-act="star" data-i="${i}" class="${state.defaultCity && sameCity(c, state.defaultCity) ? "starred" : ""}" aria-label="Default city">★</button>
        <button type="button" data-act="up" data-i="${i}" aria-label="Move up">↑</button>
        <button type="button" data-act="down" data-i="${i}" aria-label="Move down">↓</button>
        <button type="button" data-act="del" data-i="${i}" aria-label="Delete">×</button>
      </span>
    </div>`).join("");
  box.querySelectorAll(".city-row").forEach((row) => {
    row.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-act]");
      const i = Number(row.dataset.i);
      if (!btn) { closeSheetEl("#city-backdrop"); selectCity(state.saved[i]); return; }
      const act = btn.dataset.act;
      if (act === "del") state.saved.splice(i, 1);
      else if (act === "up" && i > 0) [state.saved[i - 1], state.saved[i]] = [state.saved[i], state.saved[i - 1]];
      else if (act === "down" && i < state.saved.length - 1) [state.saved[i + 1], state.saved[i]] = [state.saved[i], state.saved[i + 1]];
      else if (act === "star") {
        state.defaultCity = state.defaultCity && sameCity(state.saved[i], state.defaultCity) ? null : { ...state.saved[i] };
        store.set("defaultCity", state.defaultCity);
      }
      store.set("saved", state.saved); renderSaved(); renderCityDots(); openCitySheet();
    });
    row.addEventListener("keydown", (e) => { if (e.key === "Enter") row.click(); });
  });
  const minis = await Promise.all(state.saved.map(fetchMini));
  minis.forEach((cur, i) => {
    const row = box.querySelector(`.city-row[data-i="${i}"]`);
    const tEl = box.querySelector(`[data-temp="${i}"]`);
    if (tEl) tEl.textContent = cur ? temp(cur.temperature_2m) : "--°";
    if (!cur || !row) return;
    row.dataset.scene = `${sceneFamily(cur.weather_code)}-${cur.is_day ? "day" : "night"}`;
    const condEl = box.querySelector(`[data-cond="${i}"]`);
    if (condEl) condEl.textContent = L.cond[condKey(cur.weather_code)];
    const hlEl = box.querySelector(`[data-hl="${i}"]`);
    if (hlEl && cur.hi != null) hlEl.textContent = `${L.high}:${temp(cur.hi)}  ${L.low}:${temp(cur.lo)}`;
    const timeEl = box.querySelector(`[data-time="${i}"]`);
    if (timeEl && cur.timezone) {
      try {
        const time = new Intl.DateTimeFormat(state.lang === "fa" ? "fa-IR" : "en-US",
          { hour: "numeric", minute: "2-digit", hour12: state.clock !== "24", timeZone: cur.timezone }).format(new Date());
        timeEl.textContent = time + (state.defaultCity && sameCity(state.saved[i], state.defaultCity) ? " · ★ " + L.defaultCity : "");
      } catch {}
    }
  });
}
$("#city-list-btn").addEventListener("click", openCitySheet);

/* ---- share / copy ---- */
$("#copy-btn").addEventListener("click", async () => {
  const text = `${state.city.name}: ${$("#conditions-summary").textContent}`;
  try { await navigator.clipboard.writeText(text); toast(t().copied); }
  catch { toast(text); }
});
$("#share-btn").addEventListener("click", async () => {
  const data = state.data; if (!data) return;
  const cur = data.current, daily = data.daily;
  const canvas = document.createElement("canvas"); canvas.width = 900; canvas.height = 1150;
  const ctx = canvas.getContext("2d");
  const theme = THEMES[state.theme];
  const grad = ctx.createLinearGradient(0, 0, 0, 1150);
  if (state.theme === "cream") { grad.addColorStop(0, "#fffaf0"); grad.addColorStop(1, "#d8c5a2"); }
  else if (state.theme === "petroleum") { grad.addColorStop(0, "#032b3a"); grad.addColorStop(.6, "#0b7285"); grad.addColorStop(1, "#27348b"); }
  else { grad.addColorStop(0, "#155bb5"); grad.addColorStop(1, "#8fc7ee"); }
  ctx.fillStyle = grad; ctx.fillRect(0, 0, 900, 1150);
  ctx.fillStyle = state.theme === "cream" ? "#17130d" : "#ffffff";
  ctx.textAlign = "center";
  ctx.font = "600 58px -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(state.city.name, 450, 170);
  ctx.font = "200 250px -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(temp(cur.temperature_2m), 450, 450);
  ctx.font = "500 52px -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(t().cond[condKey(cur.weather_code)], 450, 545);
  ctx.font = "500 44px -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText(`${t().high}:${temp(daily.temperature_2m_max[0])}   ${t().low}:${temp(daily.temperature_2m_min[0])}`, 450, 630);
  ctx.font = "400 36px -apple-system, 'Segoe UI', sans-serif";
  const summary = $("#conditions-summary").textContent;
  const words = summary.split(" "); let line = "", y = 760;
  for (const w of words) {
    if (ctx.measureText(line + " " + w).width > 740) { ctx.fillText(line, 450, y); y += 52; line = w; }
    else line = line ? line + " " + w : w;
  }
  if (line) ctx.fillText(line, 450, y);
  ctx.font = "700 38px -apple-system, 'Segoe UI', sans-serif";
  ctx.fillText("☁ Nimbus Weather", 450, 1070);
  const blob = await new Promise((res) => canvas.toBlob(res, "image/png"));
  const file = new File([blob], "nimbus-weather.png", { type: "image/png" });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: t().shareTitle, text: summary }); return; } catch {}
  }
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob); a.download = "nimbus-weather.png"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
});

/* ---- alert toggle, settings, parallax ---- */
$("#alert-toggle").addEventListener("click", () => {
  const detail = $("#alert-detail");
  detail.hidden = !detail.hidden;
  $("#alert-toggle").setAttribute("aria-expanded", String(!detail.hidden));
});
let refreshTimer = null;
function armRefresh() {
  if (refreshTimer) clearInterval(refreshTimer);
  refreshTimer = state.refreshMin > 0 ? setInterval(loadWeather, state.refreshMin * 60 * 1000) : null;
}
document.querySelectorAll("#clock-segment button").forEach((b) => b.addEventListener("click", () => {
  state.clock = b.dataset.clock; store.set("clock", state.clock); render();
}));
document.querySelectorAll("#wind-segment button").forEach((b) => b.addEventListener("click", () => {
  state.windUnit = b.dataset.wind; store.set("windUnit", state.windUnit); render();
}));
document.querySelectorAll("#pressure-segment button").forEach((b) => b.addEventListener("click", () => {
  state.pressureUnit = b.dataset.pressure; store.set("pressureUnit", state.pressureUnit); render();
}));
document.querySelectorAll("#refresh-segment button").forEach((b) => b.addEventListener("click", () => {
  state.refreshMin = Number(b.dataset.refresh); store.set("refreshMin", state.refreshMin);
  armRefresh(); syncSettingsControls();
}));
$("#motion-toggle").addEventListener("click", () => {
  state.reduceMotion = !state.reduceMotion; store.set("reduceMotion", state.reduceMotion);
  syncSettingsControls();
  if (state.data) startParticles(sceneFamily(state.data.current.weather_code));
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") { closeSheetEl("#day-backdrop"); closeSheetEl("#city-backdrop"); }
});
let parallaxTick = false;
function parallax(x, y) {
  if (state.reduceMotion || reducedMotion || parallaxTick) return;
  parallaxTick = true;
  requestAnimationFrame(() => {
    document.documentElement.style.setProperty("--par-x", `${x.toFixed(1)}px`);
    document.documentElement.style.setProperty("--par-y", `${y.toFixed(1)}px`);
    parallaxTick = false;
  });
}
addEventListener("mousemove", (e) => parallax((e.clientX / innerWidth - .5) * -14, (e.clientY / innerHeight - .5) * -9), { passive: true });
addEventListener("scroll", () => parallax(0, Math.min(scrollY * .04, 26)), { passive: true });


/* ================= v4: iPhone fidelity ================= */
/* SF-symbol-like header icons */
const HDR_ICONS = {
  uvIndex: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2.5M12 19.5V22M2 12h2.5M19.5 12H22M4.9 4.9l1.8 1.8M17.3 17.3l1.8 1.8M19.1 4.9l-1.8 1.8M6.7 17.3l-1.8 1.8"/>',
  sunrise: '<path d="M6 18a6 6 0 0 1 12 0"/><path d="M12 5V2M4.5 9 3 7.5M19.5 9 21 7.5M2 21h20M12 9l-2.5 2.5M12 9l2.5 2.5"/>',
  sunset: '<path d="M6 18a6 6 0 0 1 12 0"/><path d="M12 2v3M4.5 9 3 7.5M19.5 9 21 7.5M2 21h20M12 12l-2.5-2.5M12 12l2.5-2.5"/>',
  wind: '<path d="M3 8h9a3 3 0 1 0-3-3M2 12h13a3 3 0 1 1-3 3M3 16h6"/>',
  precipitation: '<path d="M7 15a5 5 0 1 1 1.2-9.8A6 6 0 0 1 19.8 8 4.2 4.2 0 0 1 18 16H8"/><path d="M8 19l-1 2.5M12.5 19l-1 2.5M17 19l-1 2.5"/>',
  feelsLike: '<path d="M14 4a2 2 0 1 0-4 0v9.3a4.5 4.5 0 1 0 4 0Z"/><circle cx="12" cy="18" r="1.6"/>',
  humidity: '<path d="M12 3.5s6 6.6 6 11a6 6 0 1 1-12 0c0-4.4 6-11 6-11Z"/>',
  visibility: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>',
  pressure: '<path d="M4 19a9 9 0 1 1 16 0"/><path d="M12 15l4-5"/><circle cx="12" cy="15" r="1.4"/>',
  airQuality: '<path d="M4 10c4-3 8 3 12 0M4 15c4-3 8 3 12 0M16 6l4 3-4 3"/>',
  moonPhase: '<path d="M20 15A8.5 8.5 0 1 1 9 4a7 7 0 0 0 11 11Z"/>',
  goldenHour: '<circle cx="12" cy="14" r="4"/><path d="M2 20h20M12 4v2M5 7l1.4 1.4M19 7l-1.4 1.4"/>',
  pollen: '<circle cx="12" cy="12" r="3"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4M5.3 5.3l2.8 2.8M15.9 15.9l2.8 2.8M18.7 5.3l-2.8 2.8M8.1 15.9l-2.8 2.8"/>',
  forecast10: '<rect x="3.5" y="5" width="17" height="16" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  radar: '<path d="M9 20 4 6l7 3 4-3 5 4-2 10Z"/><circle cx="12" cy="13" r="2"/>',
  hourlyTrends: '<path d="M3 19 8 11l4 3 5-8 4 5"/>',
  precipChart: '<path d="M5 20v-7M10 20V6M15 20v-10M20 20V9"/>',
  windChart: '<path d="M3 8h9a3 3 0 1 0-3-3M2 12h13a3 3 0 1 1-3 3"/>',
  nextHourPrecip: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.5 2"/>',
};
function injectHeaderIcons() {
  document.querySelectorAll("[data-hdr]").forEach((el) => {
    const path = HDR_ICONS[el.dataset.hdr];
    if (path) el.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  });
}
injectHeaderIcons();

/* next-hours precipitation (minutely_15) */
function renderMinutely(data) {
  const card = $("#minutely-card"); if (!card) return;
  const m = data.minutely_15;
  if (!m || !m.time || !m.precipitation) { card.hidden = true; return; }
  const nowMs = new Date(data.current.time).getTime();
  let start = m.time.findIndex((x) => new Date(x).getTime() >= nowMs - 900e3);
  if (start < 0) start = 0;
  const vals = m.precipitation.slice(start, start + 12).map((v) => Number(v) || 0);
  const labels = m.time.slice(start, start + 12).map((x, i) => i === 0 ? t().now : fmtTime(x).replace(/ [AP]M$/, ""));
  const total = vals.reduce((a, b) => a + b, 0);
  card.hidden = false;
  const accent = "#64d2ff";
  $("#minutely-chart").innerHTML = chartSvg(vals, labels, (v) => `${num(v, 1)}mm`, accent);
  $("#minutely-total").textContent = `${num(total, 1)} mm ${t().chartTotal}`;
  const firstWet = vals.findIndex((v) => v > 0.05);
  $("#minutely-summary").textContent = total <= 0.05 ? t().minutelyDry
    : t().minutelyWet(num(total, 1), firstWet <= 0 ? t().minutelyNow : t().minutelyIn(faDigits(firstWet * 15)));
}

/* sun / moon position in the sky by time of day */
function updateSkyPosition(data) {
  const cur = data.current, daily = data.daily;
  const sr = new Date(daily.sunrise[0]), ss = new Date(daily.sunset[0]), now = new Date(cur.time);
  const root = document.documentElement.style;
  const dayFrac = Math.min(1, Math.max(0, (now - sr) / Math.max(ss - sr, 1)));
  const sunX = 12 + dayFrac * 76;                    /* vw, east -> west */
  const sunY = 46 - Math.sin(dayFrac * Math.PI) * 38; /* vh from top */
  root.setProperty("--sun-x", `${sunX.toFixed(1)}vw`);
  root.setProperty("--sun-y", `${sunY.toFixed(1)}vh`);
  const nightLen = 24 * 3600e3 - (ss - sr);
  let nightFrac = now > ss ? (now - ss) / nightLen : now < sr ? 1 - (sr - now) / nightLen : 0;
  nightFrac = Math.min(1, Math.max(0, nightFrac));
  root.setProperty("--moon-x", `${(10 + nightFrac * 74).toFixed(1)}vw`);
  root.setProperty("--moon-y", `${(40 - Math.sin(nightFrac * Math.PI) * 30).toFixed(1)}vh`);
}

/* condensed sticky header + hero shrink on scroll, like iOS */
let scrollTick = false;
function onScroll() {
  if (scrollTick) return; scrollTick = true;
  requestAnimationFrame(() => {
    scrollTick = false;
    const y = scrollY;
    const p = Math.min(1, Math.max(0, (y - 90) / 170));
    document.documentElement.style.setProperty("--hero-p", p.toFixed(3));
    document.documentElement.style.setProperty("--scroll-shade", Math.min(.42, y / 2600).toFixed(3));
    document.body.classList.toggle("condensed", y > 240);
  });
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* cards fade/slide in as they enter */
if ("IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("inview"); io.unobserve(e.target); } });
  }, { threshold: 0.06, rootMargin: "0px 0px -4% 0px" });
  document.querySelectorAll("#app .card, #widget-strip .card").forEach((c) => { c.classList.add("reveal"); io.observe(c); });
}

/* city sheet search: filter saved + add from geocoding */
let citySearchTimer = null, citySearchSeq = 0;
const cityInput = $("#city-search-input"), cityResults = $("#city-search-results");
if (cityInput) {
  cityInput.placeholder = t().searchCities;
  cityInput.addEventListener("input", () => {
    clearTimeout(citySearchTimer);
    const q = cityInput.value.trim();
    document.querySelectorAll("#city-list .city-row").forEach((row) => {
      row.style.display = !q || row.textContent.toLowerCase().includes(q.toLowerCase()) ? "" : "none";
    });
    if (q.length < 2) { cityResults.hidden = true; return; }
    citySearchTimer = setTimeout(async () => {
      const seq = ++citySearchSeq;
      try {
        const r = await fetch("https://geocoding-api.open-meteo.com/v1/search?count=5&format=json&language=" +
          (state.lang === "fa" ? "fa" : "en") + "&name=" + encodeURIComponent(q));
        const data = await r.json();
        if (seq !== citySearchSeq) return;
        const places = data.results || [];
        cityResults.innerHTML = places.map((pl, i) =>
          `<li data-i="${i}"><span>${pl.name}</span><span class="place-meta">${[pl.admin1, pl.country].filter(Boolean).join(", ")} · + ${t().addCity}</span></li>`).join("");
        cityResults.hidden = !places.length;
        cityResults.querySelectorAll("li").forEach((li) => li.addEventListener("click", () => {
          const pl = places[Number(li.dataset.i)];
          const city = { name: pl.name, country: pl.country, admin1: pl.admin1, latitude: pl.latitude, longitude: pl.longitude, timezone: pl.timezone };
          if (!state.saved.some((c) => sameCity(c, city))) {
            state.saved.unshift(city); state.saved = state.saved.slice(0, 12); store.set("saved", state.saved);
          }
          cityInput.value = ""; cityResults.hidden = true;
          renderSaved(); renderCityDots(); openCitySheet();
        }));
      } catch { cityResults.hidden = true; }
    }, 280);
  });
}

/* swipe a city card to delete (touch) */
(function citySwipeDelete() {
  const list = $("#city-list"); if (!list) return;
  let startX = null, row = null;
  list.addEventListener("touchstart", (e) => {
    row = e.target.closest(".city-row");
    startX = row ? e.touches[0].clientX : null;
  }, { passive: true });
  list.addEventListener("touchmove", (e) => {
    if (!row || startX == null) return;
    const dx = e.touches[0].clientX - startX;
    const dir = state.lang === "fa" ? 1 : -1;
    if (dx * dir > 0) row.style.transform = `translateX(${dx}px)`;
  }, { passive: true });
  list.addEventListener("touchend", (e) => {
    if (!row || startX == null) return;
    const dx = e.changedTouches[0].clientX - startX;
    const dir = state.lang === "fa" ? 1 : -1;
    const i = Number(row.dataset.i);
    row.style.transform = ""; row = null; startX = null;
    if (dx * dir > 110) {
      state.saved.splice(i, 1); store.set("saved", state.saved);
      renderSaved(); renderCityDots(); openCitySheet();
    }
  }, { passive: true });
})();

/* ================= v5: iPhone fidelity + richness ================= */
function haptic(ms = 10) {
  try { if (navigator.vibrate && !state.reduceMotion) navigator.vibrate(ms); } catch {}
}
document.addEventListener("click", (e) => {
  if (e.target.closest("button, .city-row, .saved-chip")) haptic(8);
}, { passive: true });

/* hourly strip with metric tabs + sunrise/sunset markers */
function renderHourlyStrip(data, start) {
  const L = t(), hourly = data.hourly, daily = data.daily;
  const metric = state.hourlyMetric;
  const cells = [];
  const sunEvents = [];
  for (let d = 0; d < Math.min(3, daily.time.length); d++) {
    if (daily.sunrise[d]) sunEvents.push({ iso: daily.sunrise[d], kind: "sunrise", label: L.sunrise });
    if (daily.sunset[d]) sunEvents.push({ iso: daily.sunset[d], kind: "sunset", label: L.sunset });
  }
  for (let i = start; i < Math.min(start + 24, hourly.time.length); i++) {
    const iso = hourly.time[i], h = new Date(iso).getHours();
    for (const ev of sunEvents) {
      if (ev.iso.slice(0, 13) === iso.slice(0, 13) && new Date(ev.iso) >= new Date(hourly.time[start])) {
        cells.push({ sun: ev.kind, label: fmtTime(ev.iso), title: ev.label, value: null });
      }
    }
    let value, display;
    if (metric === "feels") { value = hourly.apparent_temperature?.[i] ?? hourly.temperature_2m[i]; display = temp(value); }
    else if (metric === "precip") { value = Number(hourly.precipitation?.[i]) || 0; display = num(value, 1) + "mm"; }
    else if (metric === "wind") { value = Number(hourly.wind_speed_10m?.[i]) || 0; display = num(windConv(value)); }
    else if (metric === "uv") { value = Number(hourly.uv_index?.[i]) || 0; display = num(value, 1); }
    else { value = hourly.temperature_2m[i]; display = temp(value); }
    cells.push({
      label: i === start ? L.now : hourLabel(iso),
      code: hourly.weather_code[i], temp: hourly.temperature_2m[i], value, display,
      pop: hourly.precipitation_probability ? hourly.precipitation_probability[i] : null,
      isDay: h >= 6 && h < 20 ? 1 : 0, now: i === start,
    });
  }
  const row = $("#hourly-row");
  row.innerHTML = cells.map((c) => c.sun ? `
    <div class="hour sun-marker" title="${c.title}">
      <div class="hour-time">${c.label}</div>
      <div class="hour-icon sun-marker-icon">${c.sun === "sunrise" ? "↑" : "↓"}</div>
      <div class="hour-pop"></div>
      <div class="hour-temp sun-marker-label">${c.title}</div>
    </div>` : `
    <div class="hour${c.now ? " now" : ""}">
      <div class="hour-time">${c.label}</div>
      <div class="hour-icon">${icon(c.code, c.isDay)}</div>
      <div class="hour-pop">${c.pop >= 20 ? faDigits(c.pop) + "%" : ""}</div>
      <div class="hour-temp">${c.display}</div>
    </div>`).join("");
  const curveCells = cells.map((c) => ({ ...c, value: c.value ?? (cells.find((x) => x.value != null)?.value ?? 0) }));
  drawHourlyCurve(row, curveCells);
}
function tabKeyboard(selector, attr, apply) {
  const tabs = [...document.querySelectorAll(selector)];
  tabs.forEach((b, idx) => {
    b.addEventListener("click", () => apply(b.dataset[attr]));
    b.addEventListener("keydown", (e) => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(e.key)) return;
      e.preventDefault();
      const rtl = state.lang === "fa";
      let next = idx;
      if (e.key === "Home") next = 0;
      else if (e.key === "End") next = tabs.length - 1;
      else next = (idx + ((e.key === "ArrowRight") !== rtl ? 1 : -1) + tabs.length) % tabs.length;
      tabs[next].focus(); apply(tabs[next].dataset[attr]);
    });
  });
}
tabKeyboard("[data-hourly]", "hourly", (v) => { state.hourlyMetric = v; haptic(8); if (state.data) render(); });
tabKeyboard("[data-map]", "map", (v) => { state.mapLayer = v; haptic(8); if (state.data) renderMapLayer(state.data); });

/* lightning flash for storms */
let lightningTimer = null;
function updateLightning(fam) {
  if (lightningTimer) { clearInterval(lightningTimer); lightningTimer = null; }
  const el = $("#lightning"); if (!el) return;
  el.classList.remove("flash");
  if (fam !== "storm" || state.reduceMotion || reducedMotion) return;
  const flash = () => {
    if (document.hidden) return;
    el.classList.remove("flash"); void el.offsetWidth; el.classList.add("flash");
    setTimeout(() => el.classList.remove("flash"), 700);
  };
  lightningTimer = setInterval(() => { if (Math.random() < .55) flash(); }, 4200);
}

/* map layers: precip radar tiles; temp/wind local gradient approximation */
function renderMapLayer(data) {
  const L = t(), layer = state.mapLayer;
  document.querySelectorAll("[data-map]").forEach((b) => {
    b.classList.toggle("selected", b.dataset.map === layer);
    b.setAttribute("aria-selected", String(b.dataset.map === layer));
    b.tabIndex = b.dataset.map === layer ? 0 : -1;
  });
  const title = $("#map-title");
  if (title) { title.removeAttribute("data-i18n"); title.textContent = layer === "temp" ? L.mapTemp : layer === "wind" ? L.mapWind : L.mapPrecip; }
  const overlay = $("#map-overlay"), legend = $("#map-legend"), note = $("#map-note");
  const cur = data.current;
  if (layer === "precip") {
    if (overlay) overlay.style.background = "transparent";
    if (legend) legend.textContent = L.mapLegendPrecip;
    if (note) note.textContent = "";
    $("#radar-canvas").style.opacity = "1";
    return;
  }
  $("#radar-canvas").style.opacity = ".28";
  if (layer === "temp") {
    const v = cur.temperature_2m;
    const hue = Math.max(210 - (v + 10) * 5.2, 0);
    if (overlay) overlay.style.background =
      `radial-gradient(circle at 50% 50%, hsla(${hue},92%,55%,.78), hsla(${hue + 45},88%,48%,.42) 46%, hsla(${hue + 95},82%,42%,.16) 78%)`;
    if (legend) legend.textContent = `${L.mapLegendTemp} · ${temp(v)}`;
  } else {
    const v = cur.wind_speed_10m || 0, dir = (cur.wind_direction_10m || 0) + 180;
    const strength = Math.min(.82, .22 + v / 55);
    if (overlay) overlay.style.background =
      `repeating-linear-gradient(${dir}deg, rgba(125,211,252,${strength}) 0 10px, rgba(59,130,246,.18) 10px 26px)`;
    if (legend) legend.textContent = `${L.mapLegendWind} · ${windText(v)}`;
  }
  if (note) note.textContent = L.mapApprox;
}

/* widget previews in settings */
function renderWidgetPreviews(data, cond) {
  const L = t(), cur = data.current, daily = data.daily;
  const hl = `${L.high}:${temp(daily.temperature_2m_max[0])}  ${L.low}:${temp(daily.temperature_2m_min[0])}`;
  const set = (id, v) => { const el = $(id); if (el) el.textContent = v; };
  set("#wp-small-city", state.city.name); set("#wp-med-city", state.city.name);
  set("#wp-small-temp", temp(cur.temperature_2m)); set("#wp-med-temp", temp(cur.temperature_2m));
  set("#wp-small-cond", cond); set("#wp-med-cond", cond);
  set("#wp-small-hl", hl); set("#wp-med-hl", hl);
  const ic = $("#wp-small-icon"); if (ic) ic.innerHTML = icon(cur.weather_code, cur.is_day);
  const start = currentHourIndex(data);
  const hoursEl = $("#wp-med-hours");
  if (hoursEl) hoursEl.innerHTML = data.hourly.time.slice(start, start + 5).map((iso, k) => {
    const i = start + k, h = new Date(iso).getHours();
    return `<div class="wp-hour"><span>${k === 0 ? L.now : hourLabel(iso)}</span>${icon(data.hourly.weather_code[i], h >= 6 && h < 20 ? 1 : 0)}<strong>${temp(data.hourly.temperature_2m[i])}</strong></div>`;
  }).join("");
}
const wc = $("#widget-copy-btn"), ws = $("#widget-share-btn");
if (wc) wc.addEventListener("click", () => $("#copy-btn").click());
if (ws) ws.addEventListener("click", () => $("#share-btn").click());

/* pause particles/lightning when tab hidden */
document.addEventListener("visibilitychange", () => {
  if (!state.data) return;
  if (document.hidden) {
    if (particleAnim) cancelAnimationFrame(particleAnim);
    particleAnim = null;
  } else {
    startParticles(sceneFamily(state.data.current.weather_code));
  }
});

buildStars();
applyTheme(state.theme);
loadWeather();
armRefresh();
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
