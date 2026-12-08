# ◉ VentIQ

AI-ассистент для балансировки систем вентиляции: читает планы, ведёт по шагам запуска, считает отклонения, генерирует PDF-отчёт.

## Быстрый старт

```bash
npm install
cp .env.example .env
npm run dev
```

Приложение откроется на http://localhost:5173. По умолчанию работает на мок-данных (`VITE_USE_MOCK=true`).

## Скрипты

| Команда | Что делает |
|---|---|
| `npm run dev` | dev-сервер Vite |
| `npm run build` | typecheck + production-сборка в `dist/` |
| `npm run preview` | локальный просмотр сборки |
| `npm run typecheck` | проверка типов |
| `npm run lint` | ESLint |
| `npm run report` | рендер `report/report.html` → `report/report.pdf` (Puppeteer) |

## Структура

```
src/
  app/          роутер, layout, глобальный стор
  components/   UI-компоненты (Button, StatusPill, DataTable, schema/*)
  screens/      экраны: проекты, загрузка, схема, мастер запуска, отчёт
  lib/          типы, API-клиент, мок-данные, react-query хуки
  styles/       дизайн-токены (CSS-переменные + Tailwind)
report/         HTML-шаблон PDF-отчёта
scripts/        вспомогательные скрипты
```

## Поток

Проекты → Загрузка планов (AI-распознавание) → Схема систем → Мастер запуска:
Подготовка → Проверка → Измерения → Балансировка → Отчёт.

## Допуски

|Δ| ≤ 5% — норма, ≤ 10% — пограничное, > 10% — брак.

## Деплой

Push в `main` собирает приложение и публикует его на GitHub Pages (`.github/workflows/deploy-pages.yml`).
