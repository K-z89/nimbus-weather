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
    summary: (c, hi, lo) => `${c} conditions will continue all day. High ${hi}, low ${lo}.`,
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
    summary: (c, hi, lo) => `شرایط ${c} تمام روز ادامه دارد. بیشینه ${hi}، کمینه ${lo}.`,
    cond: {
      clear: "صاف", mainlyClear: "عمدتاً صاف", partly: "نیمه‌ابری", overcast: "ابری",
      fog: "مه‌آلود", drizzle: "نم‌نم باران", rain: "بارانی", freezingRain: "باران یخ‌زده",
      snow: "برفی", showers: "رگبار باران", snowShowers: "رگبار برف", thunder: "رعدوبرق",
    },
    days: ["یکشنبه", "دوشنبه", "سه‌شنبه", "چهارشنبه", "پنجشنبه", "جمعه", "شنبه"],
  },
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
  const sun = `<circle cx="17" cy="15" r="6" fill="#ffd66b"/><g stroke="#ffd66b" stroke-width="2.4" stroke-linecap="round">
    <path d="M17 4v3M17 23v3M6 15h3M25 15h3M9.2 7.2l2.1 2.1M22.7 20.7l2.1 2.1M24.8 7.2l-2.1 2.1M11.3 20.7l-2.1 2.1"/></g>`;
  const moon = `<path d="M23 20A9.5 9.5 0 1 1 14 5a7.6 7.6 0 0 0 9 15Z" fill="#f4ecd2"/>`;
  const cloud = (x, y, s, fill = "#fff") =>
    `<path transform="translate(${x} ${y}) scale(${s})" d="M8 24a6.5 6.5 0 0 1 .8-12.9A8.5 8.5 0 0 1 25 14a5.8 5.8 0 0 1-1 11.5Z" fill="${fill}"/>`;
  const drops = `<g stroke="#8fd0ff" stroke-width="2.6" stroke-linecap="round"><path d="M13 27l-1.6 4M20 27l-1.6 4M27 27l-1.6 4"/></g>`;
  const flakes = `<g fill="#eaf6ff"><circle cx="13" cy="29" r="1.9"/><circle cx="20" cy="31" r="1.9"/><circle cx="27" cy="29" r="1.9"/></g>`;
  let body = "";
  if (k === "clear" || k === "mainlyClear") body = isDay ? sun : moon;
  else if (k === "partly") body = (isDay ? `<g transform="translate(-4 -4) scale(.82)">${sun}</g>` : `<g transform="translate(-3 -5) scale(.8)">${moon}</g>`) + cloud(4, 9, 0.92);
  else if (k === "overcast") body = cloud(-2, 0, 0.85, "rgba(255,255,255,.72)") + cloud(5, 7, 0.95);
  else if (k === "fog") body = cloud(3, -3, 0.95) + `<g stroke="rgba(255,255,255,.85)" stroke-width="2.6" stroke-linecap="round"><path d="M9 29h20M12 34h15"/></g>`;
  else if (k === "drizzle" || k === "rain" || k === "showers" || k === "freezingRain") body = cloud(3, -4, 0.98) + drops;
  else if (k === "snow" || k === "snowShowers") body = cloud(3, -4, 0.98) + flakes;
  else if (k === "thunder") body = cloud(3, -5, 0.98, "#dfe7f2") + `<path d="M21 24 15.5 33h4.2L17 40l8-10h-4.4l3-6Z" fill="#ffd66b"/>`;
  return `<svg viewBox="0 0 40 40" aria-hidden="true">${body}</svg>`;
}

/* ---------------- state ---------------- */
const store = {
  get(k, d) { try { const v = localStorage.getItem("nimbus:" + k); return v == null ? d : JSON.parse(v); } catch { return d; } },
  set(k, v) { try { localStorage.setItem("nimbus:" + k, JSON.stringify(v)); } catch {} },
};
const state = {
  lang: store.get("lang", "en"),
  unit: store.get("unit", "c"),
  city: store.get("city", { name: "Tehran", country: "Iran", admin1: "Tehran", latitude: 35.69439, longitude: 51.42151, timezone: "Asia/Tehran" }),
  saved: store.get("saved", []),
  data: null, aq: null, demo: false,
};
const t = () => I18N[state.lang];
const faDigits = (s) => state.lang === "fa" ? String(s).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[d]) : String(s);
const temp = (c) => c == null || isNaN(c) ? "--°" : faDigits(Math.round(state.unit === "f" ? c * 9 / 5 + 32 : c)) + "°";
const num = (v, digits = 0) => v == null || isNaN(v) ? "--" : faDigits(Number(v).toFixed(digits));
function fmtTime(iso) {
  if (!iso) return "--:--";
  const d = new Date(iso);
  let h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
  if (state.lang === "fa") return faDigits(`${h}:${m}`);
  const ap = h >= 12 ? "PM" : "AM"; h = h % 12 || 12;
  return `${h}:${m} ${ap}`;
}
const hourLabel = (iso) => {
  const h = new Date(iso).getHours();
  if (state.lang === "fa") return faDigits(h) + ":۰۰";
  return `${h % 12 || 12}${h >= 12 ? "PM" : "AM"}`;
};

/* ---------------- demo fallback data ---------------- */
function demoData() {
  const now = new Date(); now.setMinutes(0, 0, 0);
  const iso = (d) => d.toISOString().slice(0, 16);
  const hourly = { time: [], temperature_2m: [], weather_code: [], precipitation_probability: [], dew_point_2m: [], visibility: [] };
  for (let i = -6; i < 42; i++) {
    const d = new Date(now.getTime() + i * 3600e3), h = d.getHours();
    hourly.time.push(iso(d));
    hourly.temperature_2m.push(24 + 7 * Math.sin((h - 9) / 24 * 2 * Math.PI));
    hourly.weather_code.push(h > 15 && h < 19 ? 61 : h > 10 ? 2 : 1);
    hourly.precipitation_probability.push(h > 15 && h < 19 ? 60 : 10);
    hourly.dew_point_2m.push(13); hourly.visibility.push(22000);
  }
  const daily = { time: [], weather_code: [], temperature_2m_max: [], temperature_2m_min: [], sunrise: [], sunset: [], uv_index_max: [], precipitation_sum: [], precipitation_probability_max: [] };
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
  }
  const isDay = now.getHours() >= 6 && now.getHours() < 20 ? 1 : 0;
  return {
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    current: { time: iso(now), temperature_2m: 27.4, relative_humidity_2m: 38, apparent_temperature: 28.6,
      is_day: isDay, precipitation: 0, weather_code: isDay ? 1 : 0, pressure_msl: 1016,
      wind_speed_10m: 14, wind_direction_10m: 315, wind_gusts_10m: 26 },
    hourly, daily,
  };
}

/* ---------------- data ---------------- */
async function loadWeather() {
  const { latitude: lat, longitude: lon } = state.city;
  const url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
    "&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,pressure_msl,wind_speed_10m,wind_direction_10m,wind_gusts_10m" +
    "&hourly=temperature_2m,weather_code,precipitation_probability,dew_point_2m,visibility" +
    "&daily=weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max" +
    "&timezone=auto&forecast_days=10&past_hours=6";
  const aqUrl = "https://air-quality-api.open-meteo.com/v1/air-quality?latitude=" + lat + "&longitude=" + lon +
    "&current=us_aqi,pm2_5,pm10&timezone=auto";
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
    state.data = demoData(); state.demo = true; state.aq = { us_aqi: 42, pm2_5: 9.8 };
  }
  render();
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
  $("#unit-btn").textContent = state.unit === "c" ? "°C" : "°F";
  $("#lang-btn").textContent = state.lang === "en" ? "فارسی" : "EN";

  /* hero */
  $("#city-name").textContent = state.city.name;
  $("#hero-temp").textContent = temp(cur.temperature_2m);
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
  buildClouds(fam);
  startParticles(fam);

  /* hourly */
  $("#hourly-summary").textContent = L.summary(cond, temp(daily.temperature_2m_max[0]), temp(daily.temperature_2m_min[0]));
  const start = currentHourIndex(data);
  const hours = [];
  for (let i = start; i < Math.min(start + 24, hourly.time.length); i++) {
    const h = new Date(hourly.time[i]).getHours();
    hours.push({
      label: i === start ? L.now : hourLabel(hourly.time[i]),
      code: hourly.weather_code[i], temp: hourly.temperature_2m[i],
      pop: hourly.precipitation_probability ? hourly.precipitation_probability[i] : null,
      isDay: h >= 6 && h < 20 ? 1 : 0, now: i === start,
    });
  }
  const row = $("#hourly-row");
  row.innerHTML = hours.map((h) => `
    <div class="hour${h.now ? " now" : ""}">
      <div class="hour-time">${h.label}</div>
      <div class="hour-icon">${icon(h.code, h.isDay)}</div>
      <div class="hour-pop">${h.pop >= 20 ? faDigits(h.pop) + "%" : ""}</div>
      <div class="hour-temp">${temp(h.temp)}</div>
    </div>`).join("");
  drawHourlyCurve(row, hours);

  /* daily */
  const lo = Math.min(...daily.temperature_2m_min), hi = Math.max(...daily.temperature_2m_max);
  const span = Math.max(hi - lo, 1);
  $("#daily-list").innerHTML = daily.time.map((day, i) => {
    const d = new Date(day + "T12:00:00");
    const name = i === 0 ? L.today : L.days[d.getDay()];
    const dLo = daily.temperature_2m_min[i], dHi = daily.temperature_2m_max[i];
    const left = ((dLo - lo) / span * 100).toFixed(1), width = Math.max((dHi - dLo) / span * 100, 4).toFixed(1);
    const pop = daily.precipitation_probability_max ? daily.precipitation_probability_max[i] : null;
    const nowPct = i === 0 ? Math.min(100, Math.max(0, (cur.temperature_2m - lo) / span * 100)) : null;
    return `<div class="day">
      <div class="day-name">${name}</div>
      <div><div class="day-icon">${icon(daily.weather_code[i], 1)}</div>
      <div class="day-pop">${pop >= 20 ? faDigits(pop) + "%" : ""}</div></div>
      <div class="day-lo">${temp(dLo)}</div>
      <div class="range"><div class="range-fill" style="inset-inline-start:${left}%;width:${width}%"></div>
      ${nowPct != null ? `<div class="range-now" style="inset-inline-start:${nowPct}%"></div>` : ""}</div>
      <div class="day-hi">${temp(dHi)}</div>
    </div>`;
  }).join("");

  /* details */
  const hiIdx = start;
  $("#feels-val").textContent = temp(cur.apparent_temperature);
  const diff = cur.apparent_temperature - cur.temperature_2m;
  $("#feels-note").textContent = Math.abs(diff) < 1.5 ? L.feelsSimilar : diff > 0 ? L.feelsWarmer : L.feelsColder;

  const uv = daily.uv_index_max ? daily.uv_index_max[0] : null;
  $("#uv-val").textContent = num(uv);
  const uvBand = uv == null ? null : uv < 3 ? [L.uvLow, L.uvNoteLow] : uv < 6 ? [L.uvMod, L.uvNoteMod]
    : uv < 8 ? [L.uvHigh, L.uvNoteHigh] : uv < 11 ? [L.uvVeryHigh, L.uvNoteHigh] : [L.uvExtreme, L.uvNoteExtreme];
  $("#uv-label").textContent = uvBand ? uvBand[0] : "";
  $("#uv-note").textContent = uvBand ? uvBand[1] : "";
  $("#uv-dot").style.left = uv == null ? "0%" : Math.min(uv / 12 * 100, 100) + "%";

  $("#wind-val").textContent = num(cur.wind_speed_10m);
  $("#wind-unit").textContent = state.lang === "fa" ? "کیلومتر/ساعت" : "km/h";
  $("#wind-gust").textContent = cur.wind_gusts_10m != null ? `${L.gusts} ${num(cur.wind_gusts_10m)} ${$("#wind-unit").textContent}` : "";
  $("#compass-needle").style.transform = `rotate(${(cur.wind_direction_10m || 0) + 180}deg)`;

  $("#sunrise-val").textContent = fmtTime(daily.sunrise[0]);
  $("#sunset-note").textContent = `${L.sunset}: ${fmtTime(daily.sunset[0])}`;
  drawSunArc(daily.sunrise[0], daily.sunset[0], cur.time);

  const precip24 = daily.precipitation_sum ? daily.precipitation_sum[0] : null;
  $("#precip-val").textContent = precip24 == null ? "--" : num(precip24, precip24 < 10 ? 1 : 0) + " mm";
  const nextPrecip = daily.precipitation_sum && daily.precipitation_sum[1] != null ? daily.precipitation_sum[1] : null;
  $("#precip-note").textContent = nextPrecip > 0.1
    ? `${num(nextPrecip, 1)} mm ${L.precipNext}` : L.precipNone;

  $("#humidity-val").textContent = num(cur.relative_humidity_2m) + "%";
  const dew = hourly.dew_point_2m ? hourly.dew_point_2m[hiIdx] : null;
  $("#dew-note").textContent = dew != null ? `${L.dewPoint} ${temp(dew)}.` : "";

  const vis = hourly.visibility ? hourly.visibility[hiIdx] : null;
  $("#visibility-val").textContent = vis == null ? "--" : num(vis / 1000, vis < 10000 ? 1 : 0) + " km";
  $("#visibility-note").textContent = vis == null ? "" : vis >= 20000 ? L.visClear : vis >= 10000 ? L.visGood : vis >= 4000 ? L.visHazy : L.visFog;

  $("#pressure-val").textContent = num(cur.pressure_msl);
  const pAngle = cur.pressure_msl == null ? 0 : Math.max(-80, Math.min(80, (cur.pressure_msl - 1013) * 2.2));
  $("#pressure-needle").style.transform = `rotate(${pAngle}deg)`;

  const aqCard = $("#card-aq");
  if (state.aq && state.aq.us_aqi != null) {
    aqCard.hidden = false;
    const aqi = state.aq.us_aqi;
    $("#aq-val").textContent = num(aqi);
    $("#aq-label").textContent = aqi <= 50 ? L.aqGood : aqi <= 100 ? L.aqMod : aqi <= 150 ? L.aqSensitive
      : aqi <= 200 ? L.aqUnhealthy : aqi <= 300 ? L.aqVery : L.aqHazard;
    $("#aq-dot").style.left = Math.min(aqi / 300 * 100, 100) + "%";
    $("#aq-note").textContent = `${L.aqNote}: ${num(state.aq.pm2_5, 1)} µg/m³`;
  } else aqCard.hidden = true;

  $("#updated-at").textContent = `${L.updated} ${fmtTime(cur.time)}`;
  renderSaved();
  updateSaveBtn();
}

function drawHourlyCurve(row, hours) {
  const old = row.querySelector("#hourly-curve"); if (old) old.remove();
  if (hours.length < 2) return;
  const w = hours.length * 64, h = 34, pad = 6;
  const temps = hours.map((x) => x.temp);
  const lo = Math.min(...temps), hi = Math.max(...temps), span = Math.max(hi - lo, 1);
  const pts = temps.map((v, i) => [i * 64 + 32, pad + (1 - (v - lo) / span) * (h - pad * 2)]);
  const path = pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1)).join(" ");
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.id = "hourly-curve"; svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.setAttribute("width", w); svg.setAttribute("height", h);
  svg.innerHTML = `<path d="${path}" fill="none" stroke="rgba(255,255,255,.75)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>` +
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
  if (!kind || reducedMotion) { ctx.clearRect(0, 0, canvas.width, canvas.height); return; }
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
      for (const d of drops) {
        ctx.moveTo(d.x, d.y); ctx.lineTo(d.x - 2.4, d.y + d.l);
        d.y += d.s * dt; d.x -= 1.6 * dt;
        if (d.y > canvas.height) { d.y = -20; d.x = Math.random() * (canvas.width + 100); }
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
  state.city = city; store.set("city", city);
  $("#city-name").textContent = city.name;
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

buildStars();
loadWeather();
setInterval(loadWeather, 15 * 60 * 1000);
if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
