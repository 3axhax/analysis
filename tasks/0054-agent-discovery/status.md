# Статус

- 02.12.2026 — реализация на проверке. Подготовлены Link, Markdown negotiation, Content Signals, API catalog/OpenAPI/docs, MCP/Server Card, Skills с digest, WebMCP и AI catalog. БД не менялась; пользователь разрешил работу без дампа.
- Проверки: server build и 12 HTTP-тестов MCP успешны; client build/postbuild, lint и 53 теста успешны; 2 Node-теста discovery/Markdown и HTTP smoke на настоящем Nginx успешны. Подробности в implementation.md.
- DNS-AID выполнен: в авторизованной Timeweb Cloud добавлены SVCB и TXT на _index._agents; обе записи видны, публикация проверена DNS/DoH. Остальные записи не менялись.
- DNSSEC — не настроен: настройка отсутствует в панели, Timeweb Cloud документирует отсутствие поддержки. Смена провайдера не выполнялась.
- Docker проверен повторно: CLI и сокет зависают. Проверки выполнены локальным Node и временным официальным Nginx; системные сервисы и БД не менялись.
- Публикация — ожидает отдельного указания пользователя по AGENTS.md. После неё необходим повторный внешний аудит. 100/100 не подтверждён.
