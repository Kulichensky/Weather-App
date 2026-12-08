# SkyPulse — Веб-приложение прогноза погоды (RU / EN)

Минималистичное и адаптивное веб-приложение прогноза погоды в светлом стиле, созданное на чистом **HTML5, CSS3 и Vanilla JavaScript** (без сторонних библиотек) с использованием **Open-Meteo API**.

## Ссылки на проект
- **Живой сайт (GitHub Pages):** [Открыть SkyPulse Weather](https://kulichensky.github.io/Weather-App/)
- **Дизайн-макет (Figma):** [Открыть макет в Figma](https://www.figma.com/design/ze4eDEE9dPpCyDqHsvZp2A/Weather-App?node-id=0-1&t=XrVQxGxv6cZzYQk8-1)
- **Презентация:** [Открыть презентацию (PDF)](https://drive.google.com/file/d/1XJhU191a6d7uVQ13UkrRijcF0bmojL-0/view?usp=sharing)

## Основные возможности
- **Переключение языка (RU / EN):** мгновенная смена языка всего интерфейса, прогнозов, советов и поиска городов.
- **Текущая погода и умный совет:** температура, ощущаемая температура, макс/мин за день и автоматическая рекомендация по одежде и погоде.
- **Почасовой и 7-дневный прогноз:** прокручиваемая лента на 24 часа и прогноз на неделю с визуальной шкалой диапазона температур.
- **Качество воздуха (AQI):** отдельный запрос к **Open-Meteo Air Quality API** (индекс European AQI, частицы PM2.5 и PM10).
- **Поиск городов с автодополнением:** поиск по всему миру через **Open-Meteo Geocoding API**.
- **Избранные города (`localStorage`):** добавление и удаление городов с сохранением между перезагрузками страницы.
- **Геолокация и единицы измерения:** определение текущего местоположения (`Geolocation API`), переключение `°C / °F` и кнопка ручного обновления.

## Используемые технологии и API
- **Frontend:** HTML5, CSS3 (Grid, Flexbox, CSS Variables), Vanilla JavaScript (`async/await`, `fetch`, `localStorage`)
- **Погода:** [Open-Meteo Forecast API](https://open-meteo.com/en/docs) (без API-ключа)
- **Поиск городов:** [Open-Meteo Geocoding API](https://open-meteo.com/en/docs/geocoding-api)
- **Качество воздуха:** [Open-Meteo Air Quality API](https://open-meteo.com/en/docs/air-quality-api)

## Структура проекта
```text
weather-app/
├── index.html      # Семантическая HTML-разметка страницы
├── style.css       # Светлый минималистичный дизайн и адаптивная вёрстка
├── script.js       # Логика, словарь RU/EN, 3 API-эндпоинта и localStorage
└── README.md       # Документация проекта
```

## Установка и запуск
1. Клонируйте репозиторий:
   ```bash
   git clone <your-github-repo-url>
   cd weather-app
   ```
2. Откройте `index.html` в браузере (или запустите через **Live Server** в VS Code).
3. API-ключи и установка зависимостей не требуются — всё работает сразу.
