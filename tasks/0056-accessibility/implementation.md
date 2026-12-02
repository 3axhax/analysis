# Реализация

На главной выделен main landmark (AnalysisPage.tsx). Скрытое file input получает aria-label «Выбрать PDF с анализами». Клавиатурная dropzone имеет role button и имя из видимого содержимого; обработка файлов и Enter/Space остаётся штатной react-dropzone. Текстовые ссылки карточек статей и раскрываемого списка получили inline-flex/min-h-6 (минимум 24px). Навигация ссылок и details сохранены.

API, схема и данные БД, медицинские тексты, согласие и Метрика не меняются. Миграций нет. Локальный дамп до работы создан и проверен без раскрытия данных.

Воспроизведение: публичный мобильный Lighthouse 13.6.0 — 90/100, label, landmark-one-main, target-size. Локальные lint, 55 тестов, TypeScript/Vite/SSR build 119 страниц прошли. Проверка браузерным Lighthouse выполнена на http://localhost:4173/ (production-preview с локальным API). Итог в status.md. Автоматический аудит не заменяет полную ручную проверку доступности.

Публикация не выполнена. Для поставки по отдельному указанию: стандартный Git/main workflow DEPLOYMENT.md и пересборка только client_analysis; backend/БД/PDF обновлять не требуется. Rollback — предыдущий клиентский образ.


## Публикация 02.12.2026

Код f220e7f опубликован из main через Git pull в /var/analysis/analysis. Проверены действующая цепочка Compose, build context и Nginx. Собран и активирован только analysis-client_analysis:f220e7f с override runtime/compose.client-f220e7f.yaml; внешний Nginx перечитан. Конфиги, backend, PostgreSQL и PDF сохранены, время запуска остальных контейнеров не изменилось.

Мобильный Lighthouse 13.6.0 публичной главной https://proanalize.ru/: Accessibility 100/100, ни одного audit со score 0, runtimeError отсутствует. Отчёт вне Git: /private/tmp/analysis-accessibility-production.json. Это автоматический CLI-аудит опубликованного сайта. HTTP-проверки успешны: HTML gzip 70 804 байта, JS gzip 228 170 байт, 13 WebP, inline CSS, SSR cookie notice, Markdown, Link discovery, API health. Поставка завершена; предыдущий клиентский образ f420f95 сохранён для rollback.
