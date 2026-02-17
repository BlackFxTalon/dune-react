# Dune React

Фан-сайт по настольной игре «Дюна: Империя» в формате SPA.  
Проект реализован на React + TypeScript, с фокусом на каталог карт, фильтрацию, удобную навигацию и готовность к подключению backend API.

## Что внутри

- 10 страниц: Home, Cards, Leaders, Sets, Rating, Factions, FAQ, News, Article, NotFound.
- Ключевая страница `CardsPage` с фильтрами, поиском, сортировкой и виртуализацией списка через `@tanstack/react-virtual`.
- URL-синхронизация фильтров каталога (deep-link: состояние можно шарить ссылкой).
- Общий layout с `Header`/`Footer`, ленивой загрузкой роутов (`React.lazy` + `Suspense`).
- Модальное окно просмотра карточек.
- SEO-компонент на `@vuer-ai/react-helmet-async` (title, description, canonical, OG/Twitter).
- Доступность: skip-link, `aria-*` атрибуты, `prefers-reduced-motion`.

## Технологии

- React 19 + TypeScript
- Vite
- MobX + mobx-react-lite
- React Router v6
- SCSS + CSS Modules
- Axios (подготовка API-слоя)
- ESLint

## Быстрый старт

```bash
npm install
npm run dev
```

Приложение откроется в dev-режиме Vite (обычно `http://localhost:5173`).

## Скрипты

- `npm run dev` - запуск dev-сервера
- `npm run build` - type-check (`tsc --noEmit`) + production build
- `npm run preview` - локальный предпросмотр production-сборки
- `npm run lint` - проверка ESLint

## Структура проекта

```text
src/
  app/           # App, роутинг, точки входа страниц
  components/    # переиспользуемые UI-компоненты
  data/          # моковые JSON-данные
  hooks/         # кастомные хуки
  layouts/       # MainLayout
  models/        # TS-модели и enum-типы
  pages/         # страницы приложения
  services/      # API-клиент и интеграции
  stores/        # MobX stores + контекст
  styles/        # глобальные стили, токены, анимации
  utils/         # утилиты
```

## Архитектура состояния

- `RootStore` агрегирует доменные сторы:
  - `CardsStore`
  - `LeadersStore`
  - `SetsStore`
  - `RatingStore`
  - `FactionsStore`
  - `NewsStore`
  - `UIStore`
- Доступ к сторам через `StoreContext` и хук `useStores`.
- В `CardsStore` реализован pipeline:
  - фильтрация
  - поиск
  - сортировка
  - сериализация/гидратация состояния через query params

## Данные

Сейчас проект работает на моках в `src/data`:

- `cards.json` (340 записей)
- `leaders.json`
- `sets.json`
- `factions.json`
- `players.json`
- `articles.json`
- `faq.json`

## UI/UX и производительность

- Визуальный стиль в тематике Dune: темная палитра, золотые акценты, SCSS-токены.
- CSS-анимации (`src/styles/_animations.scss`) и единый `prefers-reduced-motion` policy.
- Виртуализация карточек в каталоге для стабильной производительности на больших списках.
- Ленивая загрузка страниц и изображений.

## SEO и доступность

- SEO-обвязка через компонент `SEO`.
- Canonical и Open Graph meta для страниц.
- Skip-link к основному контенту.
- Семантическая разметка и базовые `aria-*` паттерны для интерактивных элементов.

## Что дальше (roadmap)

- Подключить реальный backend вместо моковых JSON.
- Расширить API-слой (сейчас базовый клиент в `src/services/apiClient.ts`).
- Добавить обработку ошибок сети и состояние загрузки на уровне сервисов/сторов.
- Добавить тесты бизнес-логики сторов (в первую очередь `CardsStore`).
