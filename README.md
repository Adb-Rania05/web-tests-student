# UI-тесты TestBoard (Playwright)

Форк web-tests-student: практики по архитектуре UI-тестов и лабораторная работа
(публикация объявления и работа с избранным).

## Настройка

1. Node.js 22.15+, затем:
   npm ci
   npx playwright install chromium
2. Скопируйте `.env.example` в `.env` и заполните `E2E_USER_EMAIL`, `E2E_USER_PASSWORD`.
   Файл `.env` локальный и в Git не попадает. Гостевые тесты работают и без него.
3. Положите фотографию объявления в `assets/ad-photo.jpg` (jpg/png, до 5 МБ).

## Структура

- `pages/` — Page Object: локаторы и действия со страницей.
- `helpers/` — запросы к API (`auth.js`, `advertisements.js`) и тестовые данные.
- `fixtures/` — подготовка и очистка: `authedPage`, `apiSession`, `apiAd`, `adCleanup`, `createRequests`.
- `configs/environment.js` — адрес стенда и чтение учётных данных.
- `tests/practice` — тесты практик; `tests/create`, `tests/favorites` — лабораторная.

API: создание/чтение/удаление — `/api/v1/advertisement` (id в query), multipart-поле `photos`.
ID объявления сохраняется сразу после создания; при завершении теста (в том числе после падения)
фикстура проверяет владельца и удаляет только объявления этого теста.

## Запуск

npm test -- tests/practice
npm test -- tests/create tests/favorites --repeat-each=3
npm test
npm test -- -g "имя теста"

## Отчёт

npm run report
При падении сохраняется trace и скриншот — разбор через отчёт Playwright.