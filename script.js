// Словарь переводов (RU / EN)
const TRANSLATIONS = {
  ru: {
    pageTitle: 'SkyPulse — Прогноз погоды',
    brandSub: 'Погода и качество воздуха',
    searchPlaceholder: 'Поиск города (Бишкек, Москва)...',
    searchBtn: 'Найти',
    searchingBtn: 'Поиск...',
    geoBtn: 'Моё место',
    retryBtn: 'Повторить',
    addFav: 'В избранное',
    inFav: 'В избранном',
    adviceBadge: 'Совет',
    hourlyTitle: 'Погода на 24 часа',
    highlightsTitle: 'Подробности на сегодня',
    dailyTitle: 'Прогноз на 7 дней',
    aqiTitle: 'Качество воздуха (AQI)',
    lblFeels: 'Ощущается как',
    subFeels: 'Комфортная температура',
    lblHumidity: 'Влажность',
    subHumidity: 'Относительная влажность',
    lblWind: 'Ветер',
    subWind: 'Скорость у поверхности',
    lblUv: 'УФ-индекс',
    lblPressure: 'Давление',
    subPressure: 'Атмосферное давление',
    lblSun: 'Восход / Закат',
    subSun: 'Световой день',
    lblPm25: 'Частицы PM2.5',
    lblPm10: 'Частицы PM10',
    now: 'Сейчас',
    today: 'Сегодня',
    max: 'Макс',
    min: 'Мин',
    rain: 'Осадки',
    windUnit: 'км/ч',
    pressureUnit: 'гПа',
    airUnit: 'мкг/м³',
    updating: 'Обновление...',
    offline: 'Оффлайн',
    cached: 'Кэш',
    noCities: 'Города не найдены',
    notFound: (q) => `Город «${q}» не найден. Проверьте написание.`,
    geoUnsupported: 'Геолокация не поддерживается вашим браузером.',
    geoDetecting: 'Определяем ваше местоположение...',
    geoDenied: 'Доступ к геолокации отклонён. Показан выбранный город.',
    myLocation: 'Моё место',
    apiOfflineErr: 'Не удалось подключиться к API — показаны демонстрационные данные. Нажмите «Повторить» при наличии сети.',
    apiRetryErr: 'Ошибка обновления данных. Проверьте интернет-соединение.',
    uvLevels: ['Низкий', 'Умеренный', 'Высокий', 'Очень высокий'],
    aqiLevels: ['Отличное', 'Хорошее', 'Умеренное', 'Плохое', 'Нет данных'],
    advice: {
      rain: 'Ожидаются осадки — лучше взять зонт и непромокаемую обувь.',
      snow: 'Идёт снег — одевайтесь теплее и будьте осторожны на дорогах.',
      freezing: 'Морозная погода — наденьте тёплую куртку, шапку и перчатки.',
      cool: 'Прохладно — подойдёт ветровка или лёгкая куртка.',
      uv: 'Высокий УФ-индекс — используйте солнцезащитные очки и крем.',
      wind: 'Сильный ветер — лучше выбрать одежду с защитой от ветра.',
      good: 'Комфортная погода — отличное время для прогулки на свежем воздухе!'
    },
    weather: {
      clearDay: 'Ясно',
      clearNight: 'Ясная ночь',
      partly: 'Переменная облачность',
      overcast: 'Пасмурно',
      fog: 'Туман',
      drizzle: 'Морось',
      rain: 'Дождь',
      snow: 'Снег',
      storm: 'Гроза',
      cloudy: 'Облачно'
    },
    footerPrefix: 'Данные:'
  },
  en: {
    pageTitle: 'SkyPulse — Weather Forecast',
    brandSub: 'Weather & Air Quality',
    searchPlaceholder: 'Search city (Bishkek, Tokyo)...',
    searchBtn: 'Search',
    searchingBtn: 'Loading...',
    geoBtn: 'My Location',
    retryBtn: 'Retry',
    addFav: 'Save',
    inFav: 'Saved',
    adviceBadge: 'Tip',
    hourlyTitle: '24-Hour Forecast',
    highlightsTitle: "Today's Highlights",
    dailyTitle: '7-Day Forecast',
    aqiTitle: 'Air Quality (AQI)',
    lblFeels: 'Feels Like',
    subFeels: 'Apparent temperature',
    lblHumidity: 'Humidity',
    subHumidity: 'Relative air moisture',
    lblWind: 'Wind Speed',
    subWind: '10m surface wind',
    lblUv: 'UV Index',
    lblPressure: 'Pressure',
    subPressure: 'Surface pressure',
    lblSun: 'Sunrise / Sunset',
    subSun: 'Local daylight',
    lblPm25: 'PM2.5 Particles',
    lblPm10: 'PM10 Particles',
    now: 'Now',
    today: 'Today',
    max: 'High',
    min: 'Low',
    rain: 'Rain',
    windUnit: 'km/h',
    pressureUnit: 'hPa',
    airUnit: 'µg/m³',
    updating: 'Updating...',
    offline: 'Offline',
    cached: 'Cached',
    noCities: 'No matching cities found',
    notFound: (q) => `City "${q}" was not found. Try another spelling.`,
    geoUnsupported: 'Geolocation is not supported by your browser.',
    geoDetecting: 'Detecting your location...',
    geoDenied: 'Location access denied. Showing selected city.',
    myLocation: 'My Location',
    apiOfflineErr: 'Could not reach live API — showing offline preview. Click Retry when online.',
    apiRetryErr: 'Could not update weather data. Check your internet connection.',
    uvLevels: ['Low', 'Moderate', 'High', 'Very High'],
    aqiLevels: ['Excellent', 'Good', 'Moderate', 'Poor', 'No data'],
    advice: {
      rain: 'Rain is expected — take an umbrella and waterproof shoes.',
      snow: 'Snowy conditions — dress warmly and watch your step.',
      freezing: 'Freezing temperatures — wear a warm coat, hat, and gloves.',
      cool: 'A bit chilly — a light jacket or windbreaker is recommended.',
      uv: 'High UV index — wear sunglasses and sunscreen.',
      wind: 'Strong winds — choose windproof outerwear.',
      good: 'Comfortable weather — great conditions for a walk outside!'
    },
    weather: {
      clearDay: 'Clear Sky',
      clearNight: 'Clear Night',
      partly: 'Partly Cloudy',
      overcast: 'Overcast',
      fog: 'Foggy',
      drizzle: 'Drizzle',
      rain: 'Rain',
      snow: 'Snow',
      storm: 'Thunderstorm',
      cloudy: 'Cloudy'
    },
    footerPrefix: 'Data:'
  }
};

// Города по умолчанию (с названиями на двух языках)
const DEFAULT_CITIES = [
  { id: 'bishkek', nameRu: 'Бишкек', nameEn: 'Bishkek', countryRu: 'Кыргызстан', countryEn: 'Kyrgyzstan', latitude: 42.8746, longitude: 74.5698 },
  { id: 'almaty', nameRu: 'Алматы', nameEn: 'Almaty', countryRu: 'Казахстан', countryEn: 'Kazakhstan', latitude: 43.2220, longitude: 76.8512 },
  { id: 'moscow', nameRu: 'Москва', nameEn: 'Moscow', countryRu: 'Россия', countryEn: 'Russia', latitude: 55.7558, longitude: 37.6173 },
  { id: 'london', nameRu: 'Лондон', nameEn: 'London', countryRu: 'Великобритания', countryEn: 'United Kingdom', latitude: 51.5074, longitude: -0.1278 },
  { id: 'tokyo', nameRu: 'Токио', nameEn: 'Tokyo', countryRu: 'Япония', countryEn: 'Japan', latitude: 35.6762, longitude: 139.6503 }
];

// Состояние приложения
const state = {
  lang: 'ru',
  unit: 'C',
  location: DEFAULT_CITIES[0],
  weatherData: null,
  airData: null,
  savedCities: []
};

// Элементы DOM
const cityInput = document.getElementById('cityInput');
const searchForm = document.getElementById('searchForm');
const searchBtn = document.getElementById('searchBtn');
const searchDropdown = document.getElementById('searchDropdown');
const geoBtn = document.getElementById('geoBtn');
const refreshBtn = document.getElementById('refreshBtn');
const favBtn = document.getElementById('favBtn');
const favIcon = document.getElementById('favIcon');
const favLabel = document.getElementById('favLabel');
const btnLangRu = document.getElementById('btnLangRu');
const btnLangEn = document.getElementById('btnLangEn');
const btnCelsius = document.getElementById('btnCelsius');
const btnFahrenheit = document.getElementById('btnFahrenheit');
const citiesBar = document.getElementById('citiesBar');
const statusBanner = document.getElementById('statusBanner');
const statusMessage = document.getElementById('statusMessage');
const retryBtn = document.getElementById('retryBtn');
const dashboardGrid = document.getElementById('dashboardGrid');
const heroCard = document.getElementById('heroCard');
const liveBadge = document.getElementById('liveBadge');
const liveBadgeText = document.getElementById('liveBadgeText');

let searchTimer = null;

function t() {
  return TRANSLATIONS[state.lang];
}

function getCityName(city) {
  if (city.isMyLocation) return t().myLocation;
  if (state.lang === 'ru') return city.nameRu || city.name || '';
  return city.nameEn || city.name || '';
}

function getCityCountry(city) {
  if (state.lang === 'ru') return city.countryRu || city.country || '';
  return city.countryEn || city.country || '';
}

function getCityKey(city) {
  return `${city.latitude.toFixed(2)}_${city.longitude.toFixed(2)}`;
}

// Безопасная работа с localStorage
function loadSavedCities() {
  try {
    const raw = localStorage.getItem('skypulse_saved_cities');
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed.slice(0, 6);
    }
  } catch (err) {
    // Игнорируем ошибку, если storage недоступен
  }
  return [];
}

function persistSavedCities(list) {
  try {
    localStorage.setItem('skypulse_saved_cities', JSON.stringify(list));
  } catch (err) {
    // Игнорируем ошибку
  }
}

function loadLanguage() {
  try {
    const saved = localStorage.getItem('skypulse_lang');
    if (saved === 'en' || saved === 'ru') return saved;
  } catch (err) {
    // Игнорируем
  }
  return 'ru';
}

function isCitySaved(city) {
  const key = getCityKey(city);
  return state.savedCities.some((c) => getCityKey(c) === key);
}

function toggleFavoriteCity() {
  const current = state.location;
  const key = getCityKey(current);
  if (isCitySaved(current)) {
    state.savedCities = state.savedCities.filter((c) => getCityKey(c) !== key);
  } else {
    state.savedCities = [current, ...state.savedCities].slice(0, 6);
  }
  persistSavedCities(state.savedCities);
  updateFavButton();
  renderCityChips();
}

function removeSavedCity(city) {
  const key = getCityKey(city);
  state.savedCities = state.savedCities.filter((c) => getCityKey(c) !== key);
  persistSavedCities(state.savedCities);
  updateFavButton();
  renderCityChips();
}

function updateFavButton() {
  if (isCitySaved(state.location)) {
    favBtn.classList.add('saved');
    favIcon.textContent = '★';
    favLabel.textContent = t().inFav;
  } else {
    favBtn.classList.remove('saved');
    favIcon.textContent = '☆';
    favLabel.textContent = t().addFav;
  }
}

// Применение языка ко всем статическим элементам интерфейса
function applyStaticLanguage() {
  const dict = t();
  document.documentElement.lang = state.lang;
  document.title = dict.pageTitle;
  document.getElementById('brandSub').textContent = dict.brandSub;
  cityInput.placeholder = dict.searchPlaceholder;
  if (!searchBtn.disabled) searchBtn.textContent = dict.searchBtn;
  document.getElementById('geoBtnLabel').textContent = dict.geoBtn;
  retryBtn.textContent = dict.retryBtn;
  document.getElementById('adviceBadge').textContent = dict.adviceBadge;
  document.getElementById('hourlyTitle').textContent = dict.hourlyTitle;
  document.getElementById('highlightsTitle').textContent = dict.highlightsTitle;
  document.getElementById('dailyTitle').textContent = dict.dailyTitle;
  document.getElementById('aqiTitle').textContent = dict.aqiTitle;
  document.getElementById('lblFeels').textContent = dict.lblFeels;
  document.getElementById('subFeels').textContent = dict.subFeels;
  document.getElementById('lblHumidity').textContent = dict.lblHumidity;
  document.getElementById('subHumidity').textContent = dict.subHumidity;
  document.getElementById('lblWind').textContent = dict.lblWind;
  document.getElementById('subWind').textContent = dict.subWind;
  document.getElementById('lblUv').textContent = dict.lblUv;
  document.getElementById('lblPressure').textContent = dict.lblPressure;
  document.getElementById('subPressure').textContent = dict.subPressure;
  document.getElementById('lblSun').textContent = dict.lblSun;
  document.getElementById('subSun').textContent = dict.subSun;
  document.getElementById('lblPm25').textContent = dict.lblPm25;
  document.getElementById('lblPm10').textContent = dict.lblPm10;
  document.getElementById('footerText').innerHTML =
    `${dict.footerPrefix} <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo Weather &amp; Air Quality API</a> · HTML, CSS &amp; JavaScript`;

  btnLangRu.classList.toggle('active', state.lang === 'ru');
  btnLangEn.classList.toggle('active', state.lang === 'en');
  updateFavButton();
  renderCityChips();
  renderWeather();
}

function setLanguage(lang) {
  state.lang = lang;
  try {
    localStorage.setItem('skypulse_lang', lang);
  } catch (err) {
    // Игнорируем
  }
  applyStaticLanguage();
}

function formatTemp(celsius) {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return '--°';
  const val = state.unit === 'C' ? celsius : (celsius * 9) / 5 + 32;
  return `${Math.round(val)}°`;
}

// Коды погоды WMO
function getWeatherInfo(code, isDay = 1) {
  const w = t().weather;
  if (code === 0) return { label: isDay ? w.clearDay : w.clearNight, icon: isDay ? 'sun' : 'moon' };
  if (code === 1 || code === 2) return { label: w.partly, icon: isDay ? 'partly' : 'cloud' };
  if (code === 3) return { label: w.overcast, icon: 'cloud' };
  if (code === 45 || code === 48) return { label: w.fog, icon: 'fog' };
  if ([51, 53, 55, 56, 57].includes(code)) return { label: w.drizzle, icon: 'rain' };
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return { label: w.rain, icon: 'rain' };
  if ([71, 73, 75, 77, 85, 86].includes(code)) return { label: w.snow, icon: 'snow' };
  if ([95, 96, 99].includes(code)) return { label: w.storm, icon: 'storm' };
  return { label: w.cloudy, icon: 'cloud' };
}

function getWeatherAdvice(tempC, code, wind, uv) {
  const adv = t().advice;
  if ([61, 63, 65, 80, 81, 82, 95, 96, 99].includes(code)) return adv.rain;
  if ([71, 73, 75, 77, 85, 86].includes(code)) return adv.snow;
  if (tempC <= 0) return adv.freezing;
  if (tempC <= 12) return adv.cool;
  if (uv >= 6) return adv.uv;
  if (wind >= 25) return adv.wind;
  return adv.good;
}

function getWeatherSvg(type, size = 30, onHero = false) {
  const cloudStroke = onHero ? '#FFFFFF' : '#64748B';
  const cloudFill = onHero ? 'rgba(255,255,255,0.28)' : '#F1F5F9';
  const sunColor = onHero ? '#FDE047' : '#F59E0B';
  const sunFill = onHero ? 'rgba(253,224,71,0.35)' : '#FEF3C7';
  const rainStroke = onHero ? '#BAE6FD' : '#0284C7';

  const icons = {
    sun: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${sunColor}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4" fill="${sunFill}"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
    moon: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${onHero ? '#E0E7FF' : '#6366F1'}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" fill="${onHero ? 'rgba(224,231,255,0.25)' : '#EEF2FF'}"/></svg>`,
    partly: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="9" r="3.5" stroke="${sunColor}" fill="${sunFill}"/><path d="M9 3v1M3 9h1M5.2 5.2l.7.7M12.8 5.2l-.7.7" stroke="${sunColor}"/><path d="M17.5 19H9a4 4 0 0 1-.4-7.98 5.5 5.5 0 0 1 10.6 1.78A3.5 3.5 0 0 1 17.5 19Z" stroke="${cloudStroke}" fill="${cloudFill}"/></svg>`,
    cloud: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${cloudStroke}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 19H9a5 5 0 1 1 .9-9.92A6 6 0 0 1 21 12.5 3.5 3.5 0 0 1 17.5 19Z" fill="${cloudFill}"/></svg>`,
    fog: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${cloudStroke}" stroke-width="2" stroke-linecap="round"><path d="M4 10h16"/><path d="M6 14h12"/><path d="M4 18h14"/></svg>`,
    rain: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 15H9a4.5 4.5 0 1 1 .8-8.92A5.5 5.5 0 0 1 20 9.5 3.5 3.5 0 0 1 17.5 15Z" stroke="${cloudStroke}" fill="${cloudFill}"/><path d="M9 18l-1 3M13 18l-1 3M17 18l-1 3" stroke="${rainStroke}"/></svg>`,
    snow: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 15H9a4.5 4.5 0 1 1 .8-8.92A5.5 5.5 0 0 1 20 9.5 3.5 3.5 0 0 1 17.5 15Z" stroke="${cloudStroke}" fill="${cloudFill}"/><circle cx="9" cy="19" r="1.1" fill="${rainStroke}" stroke="none"/><circle cx="13" cy="20" r="1.1" fill="${rainStroke}" stroke="none"/><circle cx="17" cy="19" r="1.1" fill="${rainStroke}" stroke="none"/></svg>`,
    storm: `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.5 15H9a4.5 4.5 0 1 1 .8-8.92A5.5 5.5 0 0 1 20 9.5 3.5 3.5 0 0 1 17.5 15Z" stroke="${cloudStroke}" fill="${cloudFill}"/><path d="m13 15-2 4h3l-2 4" stroke="${sunColor}"/></svg>`
  };
  return icons[type] || icons.cloud;
}

function setLoadingState(isLoading) {
  if (isLoading) {
    dashboardGrid.classList.add('loading-overlay');
    searchBtn.disabled = true;
    searchBtn.textContent = t().searchingBtn;
    refreshBtn.disabled = true;
    liveBadge.classList.add('loading');
    liveBadgeText.textContent = t().updating;
  } else {
    dashboardGrid.classList.remove('loading-overlay');
    searchBtn.disabled = false;
    searchBtn.textContent = t().searchBtn;
    refreshBtn.disabled = false;
    liveBadge.classList.remove('loading');
  }
}

function showStatus(message, type = 'info') {
  statusMessage.textContent = message;
  statusBanner.className = `status-banner ${type}`;
  retryBtn.style.display = type === 'error' ? 'inline-flex' : 'none';
}

function hideStatus() {
  statusBanner.className = 'status-banner';
}

function renderCityChips() {
  citiesBar.innerHTML = '';
  const activeKey = getCityKey(state.location);

  DEFAULT_CITIES.forEach((city) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'city-chip';
    if (getCityKey(city) === activeKey) {
      btn.classList.add('active');
    }
    btn.textContent = getCityName(city);
    btn.addEventListener('click', () => selectLocation(city));
    citiesBar.appendChild(btn);
  });

  state.savedCities.forEach((saved) => {
    if (DEFAULT_CITIES.some((c) => getCityKey(c) === getCityKey(saved))) {
      return;
    }
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'city-chip';
    if (getCityKey(saved) === activeKey) {
      chip.classList.add('active');
    }

    const labelSpan = document.createElement('span');
    labelSpan.textContent = `★ ${getCityName(saved)}`;
    chip.appendChild(labelSpan);

    const removeSpan = document.createElement('span');
    removeSpan.className = 'chip-remove';
    removeSpan.textContent = '×';
    removeSpan.addEventListener('click', (e) => {
      e.stopPropagation();
      removeSavedCity(saved);
    });
    chip.appendChild(removeSpan);

    chip.addEventListener('click', () => selectLocation(saved));
    citiesBar.appendChild(chip);
  });
}

async function fetchAllWeather(location) {
  setLoadingState(true);
  hideStatus();

  const weatherUrl =
    `https://api.open-meteo.com/v1/forecast` +
    `?latitude=${encodeURIComponent(location.latitude)}` +
    `&longitude=${encodeURIComponent(location.longitude)}` +
    `&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m,surface_pressure` +
    `&hourly=temperature_2m,weather_code,precipitation_probability` +
    `&daily=weather_code,temperature_2m_max,temperature_2m_min,uv_index_max,sunrise,sunset,precipitation_probability_max` +
    `&timezone=auto`;

  const airUrl =
    `https://air-quality-api.open-meteo.com/v1/air-quality` +
    `?latitude=${encodeURIComponent(location.latitude)}` +
    `&longitude=${encodeURIComponent(location.longitude)}` +
    `&current=european_aqi,pm2_5,pm10`;

  try {
    const [weatherRes, airRes] = await Promise.all([
      fetch(weatherUrl),
      fetch(airUrl).catch(() => null)
    ]);

    if (!weatherRes.ok) {
      throw new Error(`API error: ${weatherRes.status}`);
    }

    state.weatherData = await weatherRes.json();
    if (airRes && airRes.ok) {
      state.airData = await airRes.json();
    } else {
      state.airData = null;
    }

    liveBadgeText.textContent = 'Live';
    renderWeather();
  } catch (err) {
    if (!state.weatherData) {
      state.weatherData = getFallbackWeatherData();
      state.airData = { current: { european_aqi: 32, pm2_5: 9.4, pm10: 16.2 } };
      liveBadgeText.textContent = t().offline;
      renderWeather();
      showStatus(t().apiOfflineErr, 'error');
    } else {
      liveBadgeText.textContent = t().cached;
      showStatus(t().apiRetryErr, 'error');
    }
  } finally {
    setLoadingState(false);
  }
}

function renderWeather() {
  const data = state.weatherData;
  if (!data || !data.current) return;

  const dict = t();
  const locale = state.lang === 'ru' ? 'ru-RU' : 'en-US';
  const current = data.current;
  const daily = data.daily;
  const hourly = data.hourly;

  const cityTitle = getCityName(state.location);
  const countryTitle = getCityCountry(state.location);
  document.getElementById('locationName').textContent = countryTitle
    ? `${cityTitle}, ${countryTitle}`
    : cityTitle;

  const dateObj = new Date(current.time);
  const formattedDate = Number.isNaN(dateObj.getTime())
    ? current.time
    : dateObj.toLocaleDateString(locale, {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        hour: '2-digit',
        minute: '2-digit'
      });
  document.getElementById('locationDate').textContent = formattedDate;

  const condInfo = getWeatherInfo(current.weather_code, current.is_day);
  heroCard.classList.remove('theme-night', 'theme-rain');
  if (!current.is_day) {
    heroCard.classList.add('theme-night');
  } else if (condInfo.icon === 'rain' || condInfo.icon === 'storm') {
    heroCard.classList.add('theme-rain');
  }

  document.getElementById('currentTemp').textContent = formatTemp(current.temperature_2m);
  document.getElementById('weatherCondition').textContent = condInfo.label;
  document.getElementById('tempMinMax').textContent =
    `${dict.max} ${formatTemp(daily.temperature_2m_max[0])} · ${dict.min} ${formatTemp(daily.temperature_2m_min[0])}`;
  document.getElementById('heroIcon').innerHTML = getWeatherSvg(condInfo.icon, 104, true);

  const uvVal = daily.uv_index_max && daily.uv_index_max[0] !== undefined ? daily.uv_index_max[0] : 0;
  document.getElementById('weatherAdvice').textContent = getWeatherAdvice(
    current.temperature_2m,
    current.weather_code,
    current.wind_speed_10m,
    uvVal
  );

  document.getElementById('metricFeels').textContent = formatTemp(current.apparent_temperature);
  document.getElementById('metricHumidity').textContent = `${Math.round(current.relative_humidity_2m)}%`;
  document.getElementById('metricWind').textContent = `${Math.round(current.wind_speed_10m)} ${dict.windUnit}`;
  document.getElementById('metricUv').textContent = uvVal.toFixed(1);
  document.getElementById('metricUvSub').textContent =
    uvVal < 3 ? dict.uvLevels[0] : uvVal < 6 ? dict.uvLevels[1] : uvVal < 8 ? dict.uvLevels[2] : dict.uvLevels[3];
  document.getElementById('metricPressure').textContent = `${Math.round(current.surface_pressure)} ${dict.pressureUnit}`;

  const sunrise = daily.sunrise && daily.sunrise[0] ? daily.sunrise[0].slice(11, 16) : '--:--';
  const sunset = daily.sunset && daily.sunset[0] ? daily.sunset[0].slice(11, 16) : '--:--';
  document.getElementById('metricSun').textContent = `${sunrise} / ${sunset}`;

  // Почасовой прогноз
  const hourlyContainer = document.getElementById('hourlyContainer');
  hourlyContainer.innerHTML = '';
  const currentHourPrefix = current.time.slice(0, 13);
  let startIdx = hourly.time.findIndex((tStr) => tStr.startsWith(currentHourPrefix));
  if (startIdx < 0) startIdx = 0;

  for (let i = startIdx; i < Math.min(startIdx + 24, hourly.time.length); i++) {
    const timeStr = hourly.time[i].slice(11, 16);
    const hCode = hourly.weather_code[i];
    const hTemp = hourly.temperature_2m[i];
    const hRain = hourly.precipitation_probability ? hourly.precipitation_probability[i] : 0;
    const hInfo = getWeatherInfo(hCode, 1);

    const item = document.createElement('div');
    item.className = i === startIdx ? 'hourly-item now' : 'hourly-item';
    item.innerHTML = `
      <span class="hourly-time">${i === startIdx ? dict.now : timeStr}</span>
      ${getWeatherSvg(hInfo.icon, 26)}
      <span class="hourly-temp">${formatTemp(hTemp)}</span>
      <span class="hourly-rain">${hRain}%</span>
    `;
    hourlyContainer.appendChild(item);
  }

  // Прогноз на 7 дней
  const dailyContainer = document.getElementById('dailyContainer');
  dailyContainer.innerHTML = '';
  const weekMin = Math.min(...daily.temperature_2m_min);
  const weekMax = Math.max(...daily.temperature_2m_max);
  const span = Math.max(weekMax - weekMin, 1);

  for (let i = 0; i < daily.time.length; i++) {
    const dDate = new Date(`${daily.time[i]}T12:00:00`);
    const dayName =
      i === 0
        ? dict.today
        : dDate.toLocaleDateString(locale, { weekday: 'short' });
    const dInfo = getWeatherInfo(daily.weather_code[i], 1);
    const rainProb = daily.precipitation_probability_max
      ? daily.precipitation_probability_max[i]
      : 0;

    const lowVal = daily.temperature_2m_min[i];
    const highVal = daily.temperature_2m_max[i];
    const leftPct = ((lowVal - weekMin) / span) * 100;
    const widthPct = Math.max(((highVal - lowVal) / span) * 100, 10);

    const row = document.createElement('div');
    row.className = 'daily-row';
    row.innerHTML = `
      <span class="daily-day">${dayName.charAt(0).toUpperCase() + dayName.slice(1)}</span>
      <span>${getWeatherSvg(dInfo.icon, 22)}</span>
      <div class="daily-cond-wrap">
        <span class="daily-cond">${dInfo.label}</span>
        <span class="daily-rain">${dict.rain} ${rainProb}%</span>
      </div>
      <div class="range-track" aria-hidden="true">
        <div class="range-fill" style="left: ${leftPct.toFixed(1)}%; width: ${widthPct.toFixed(1)}%;"></div>
      </div>
      <div class="daily-temps">
        <span>${formatTemp(highVal)}</span>
        <span class="temp-low">${formatTemp(lowVal)}</span>
      </div>
    `;
    dailyContainer.appendChild(row);
  }

  // Качество воздуха (AQI)
  const aqiEl = document.getElementById('aqiValue');
  const aqiStatus = document.getElementById('aqiStatus');
  const aqiMarker = document.getElementById('aqiMarker');
  const pm25El = document.getElementById('aqiPm25');
  const pm10El = document.getElementById('aqiPm10');

  if (state.airData && state.airData.current) {
    const aqi = state.airData.current.european_aqi;
    const pm25 = state.airData.current.pm2_5;
    const pm10 = state.airData.current.pm10;

    aqiEl.textContent = aqi !== undefined ? Math.round(aqi) : '--';
    pm25El.textContent = pm25 !== undefined ? `${pm25.toFixed(1)} ${dict.airUnit}` : '--';
    pm10El.textContent = pm10 !== undefined ? `${pm10.toFixed(1)} ${dict.airUnit}` : '--';

    const markerPct = Math.min(Math.max((aqi / 100) * 100, 4), 96);
    aqiMarker.style.left = `${markerPct}%`;

    aqiStatus.className = 'aqi-pill';
    if (aqi <= 20) {
      aqiStatus.classList.add('aqi-good');
      aqiStatus.textContent = dict.aqiLevels[0];
    } else if (aqi <= 40) {
      aqiStatus.classList.add('aqi-fair');
      aqiStatus.textContent = dict.aqiLevels[1];
    } else if (aqi <= 60) {
      aqiStatus.classList.add('aqi-mod');
      aqiStatus.textContent = dict.aqiLevels[2];
    } else {
      aqiStatus.classList.add('aqi-poor');
      aqiStatus.textContent = dict.aqiLevels[3];
    }
  } else {
    aqiEl.textContent = '--';
    aqiStatus.textContent = dict.aqiLevels[4];
    pm25El.textContent = '--';
    pm10El.textContent = '--';
  }
}

function selectLocation(city) {
  state.location = city;
  searchDropdown.classList.remove('open');
  updateFavButton();
  renderCityChips();
  fetchAllWeather(city);
}

async function searchCities(query) {
  const trimmed = query.trim();
  if (trimmed.length < 2) {
    searchDropdown.classList.remove('open');
    return [];
  }

  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(trimmed)}&count=5&language=${state.lang}&format=json`;
  try {
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = await res.json();
    return data.results || [];
  } catch (err) {
    return [];
  }
}

function renderDropdown(results) {
  if (!results.length) {
    searchDropdown.innerHTML = `<div class="dropdown-item" style="color: var(--text-muted); cursor: default;">${t().noCities}</div>`;
    searchDropdown.classList.add('open');
    return;
  }

  searchDropdown.innerHTML = '';
  results.forEach((place) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'dropdown-item';
    const region = [place.admin1, place.country].filter(Boolean).join(', ');
    btn.innerHTML = `
      <span><strong>${place.name}</strong></span>
      <span class="dropdown-sub">${region}</span>
    `;
    btn.addEventListener('click', () => {
      cityInput.value = place.name;
      selectLocation({
        name: place.name,
        country: place.country || '',
        latitude: place.latitude,
        longitude: place.longitude
      });
    });
    searchDropdown.appendChild(btn);
  });
  searchDropdown.classList.add('open');
}

cityInput.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(async () => {
    const results = await searchCities(cityInput.value);
    if (cityInput.value.trim().length >= 2) {
      renderDropdown(results);
    }
  }, 280);
});

cityInput.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    searchDropdown.classList.remove('open');
  }
});

searchForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = cityInput.value.trim();
  if (!query) return;
  const results = await searchCities(query);
  if (results.length > 0) {
    const top = results[0];
    selectLocation({
      name: top.name,
      country: top.country || '',
      latitude: top.latitude,
      longitude: top.longitude
    });
  } else {
    showStatus(t().notFound(query), 'info');
  }
});

document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-wrapper')) {
    searchDropdown.classList.remove('open');
  }
});

geoBtn.addEventListener('click', () => {
  if (!navigator.geolocation) {
    showStatus(t().geoUnsupported, 'info');
    return;
  }
  showStatus(t().geoDetecting, 'info');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      selectLocation({
        isMyLocation: true,
        country: `${pos.coords.latitude.toFixed(2)}, ${pos.coords.longitude.toFixed(2)}`,
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude
      });
    },
    () => {
      showStatus(t().geoDenied, 'info');
    },
    { timeout: 8000 }
  );
});

refreshBtn.addEventListener('click', () => {
  fetchAllWeather(state.location);
});

favBtn.addEventListener('click', toggleFavoriteCity);

btnLangRu.addEventListener('click', () => setLanguage('ru'));
btnLangEn.addEventListener('click', () => setLanguage('en'));

btnCelsius.addEventListener('click', () => {
  state.unit = 'C';
  btnCelsius.classList.add('active');
  btnFahrenheit.classList.remove('active');
  renderWeather();
});

btnFahrenheit.addEventListener('click', () => {
  state.unit = 'F';
  btnFahrenheit.classList.add('active');
  btnCelsius.classList.remove('active');
  renderWeather();
});

retryBtn.addEventListener('click', () => {
  fetchAllWeather(state.location);
});

function getFallbackWeatherData() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const isoPrefix = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}T${pad(now.getHours())}:00`;
  const hourlyTimes = [];
  const hourlyTemps = [];
  const hourlyCodes = [];
  const hourlyRain = [];
  for (let i = 0; i < 24; i++) {
    const d = new Date(now.getTime() + i * 3600000);
    hourlyTimes.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:00`);
    hourlyTemps.push(Math.round(3 + Math.sin((i / 24) * Math.PI * 2) * 5));
    hourlyCodes.push(i % 5 === 0 ? 2 : 0);
    hourlyRain.push(i % 6 === 0 ? 15 : 5);
  }
  const dailyTimes = [];
  for (let i = 0; i < 7; i++) {
    const d = new Date(now.getTime() + i * 86400000);
    dailyTimes.push(`${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`);
  }
  return {
    current: {
      time: isoPrefix,
      temperature_2m: 4,
      relative_humidity_2m: 62,
      apparent_temperature: 1,
      is_day: 1,
      weather_code: 1,
      wind_speed_10m: 11,
      surface_pressure: 1018
    },
    hourly: {
      time: hourlyTimes,
      temperature_2m: hourlyTemps,
      weather_code: hourlyCodes,
      precipitation_probability: hourlyRain
    },
    daily: {
      time: dailyTimes,
      weather_code: [1, 0, 2, 3, 61, 1, 0],
      temperature_2m_max: [7, 8, 6, 4, 3, 6, 9],
      temperature_2m_min: [-2, -1, -2, -3, -4, -2, 0],
      uv_index_max: [3.2, 3.5, 2.8, 2.1, 1.8, 3.0, 3.6],
      sunrise: [`${dailyTimes[0]}T07:52`],
      sunset: [`${dailyTimes[0]}T17:38`],
      precipitation_probability_max: [10, 5, 20, 35, 70, 15, 5]
    }
  };
}

state.lang = loadLanguage();
state.savedCities = loadSavedCities();
applyStaticLanguage();
fetchAllWeather(state.location);
