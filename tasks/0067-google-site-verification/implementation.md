# Публичный файл Google Search Console

Пользовательский googlecc7a147b8f6182cc.html скопирован без изменений в client/public. В client/nginx/client.conf разрешён только точный URL этого файла. Публичный адрес: https://proanalize.ru/googlecc7a147b8f6182cc.html . Счётчики аналитики не добавлялись. Файл нужно сохранять после подтверждения владения.

15.12.2026 код 5120ea8 опубликован через origin/main и серверный Git pull в /var/analysis/analysis. Собран и активирован только analysis-client_analysis:5120ea8 с runtime/compose.client-5120ea8.yaml поверх фактической Compose-цепочки. Backend, БД и PDF сохранены, Nginx только reload. Предыдущий клиент dcbaea6 оставлен для отката.

Проверки: побайтное сравнение с исходным файлом, diff whitespace, TypeScript/Vite/SSR build 119 страниц, Nginx syntax до/после активации, публичные HTTPS 200 и точное содержимое с сервера и локального компьютера (User-Agent Googlebot), API health. Память сборщика ограничена 768 МБ, CPU — 1; после сборки лимит возвращён к 512 МБ, сборщик остановлен. Volumes, данные и конфиги не удалялись; свободно 11 ГБ.

Rollback: предыдущий клиентский образ dcbaea6 и Nginx reload. Миграций и изменений БД нет. Публикация файла не означает, что пользователь уже нажал подтверждение в Google Search Console или страницы включены в индекс.
