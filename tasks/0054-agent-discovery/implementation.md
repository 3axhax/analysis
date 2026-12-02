# Обнаружение сайта агентами

## Реализация

- Клиентский Nginx возвращает Link на API catalog, OpenAPI, документацию и AI catalog.
- `Accept: text/markdown` выбирает статическую Markdown-версию публичной страницы, созданную из того же HTML при prerender. HTML остаётся по умолчанию, `text/markdown;q=0` отключает Markdown. Ответы разделяются `Vary: Accept`. Формы, скрипты, навигация, элементы ввода и всплывающие UI исключены; заголовки, списки, таблицы и ссылки сохраняются.
- Результаты, admin, неизвестные URL и внутренние build-пути не получают Markdown. Служебные страницы сохраняют noindex.
- Публикуются `/.well-known/api-catalog` (application/linkset+json), `/.well-known/ai-catalog.json`, `/.well-known/mcp/server-card.json`, `/.well-known/agent-skills/index.json` с SHA-256 артефакта, `/docs/openapi.json`, `/docs/agents.md`, `/llms.txt`. Discovery-ресурсы доступны с CORS `*` без credentials.
- Robots и заголовок Content-Signal объявляют search=yes, ai-input=yes, ai-train=no. Это предпочтения использования публичного контента, а не техническая авторизация.
- Реальный stateless Streamable HTTP MCP работает на `/api/mcp`; поддерживает initialize, ping, initialized, tools/list, tools/call. Только `search_public_catalog` и `get_public_article`, на основе существующей публичной проекции каталога. Методы результатов, сохранения, PDF и admin отсутствуют. Проверяются Origin, MIME/Accept, версия, форма JSON-RPC, размеры и аргументы. Ошибки не отражают аргументы и исключения БД.
- WebMCP регистрирует те же инструменты через `document.modelContext` только на известных публичных страницах; AbortSignal убирает инструменты при переходе. В браузерах без WebMCP нет изменений.

## DNS: выполнено 02.12.2026

В пользовательской авторизованной панели Timeweb Cloud добавлены только две записи (TTL 600):

```dns
_index._agents.proanalize.ru. 600 IN SVCB 1 proanalize.ru. alpn="h2" port="443"
_index._agents.proanalize.ru. 600 IN TXT "path=/.well-known/ai-catalog.json"
```

SVCB подтверждён DNS-запросом; TXT — через Google DNS-over-HTTPS, Answer содержит заданный путь. В панели обе записи видны. SVCB содержит транспорт и целевой сервер, дополнительный путь передаётся TXT на том же owner согласно fallback draft-mozleywilliams-dawn-dnsaid-00 §4. В панели SVCB нет произвольных SvcParamKeys.

DNSSEC не включён: в управлении доменом отсутствует соответствующая настройка, официальная статья Timeweb Cloud сообщает об отсутствии поддержки. Смена DNS-провайдера не выполнялась. Существующие A/MX/TXT/NS не менялись.

## Спецификации

- https://www.rfc-editor.org/rfc/rfc8288
- https://www.rfc-editor.org/rfc/rfc9727
- https://github.com/cloudflare/agent-skills-discovery-rfc (0.2.0)
- https://github.com/Agent-Card/ai-catalog (specVersion 0.9)
- https://github.com/modelcontextprotocol/experimental-ext-server-card (v1 schema)
- https://modelcontextprotocol.io/specification/2025-11-25/basic/transports
- https://webmachinelearning.github.io/webmcp/ (Document API, 29.11.2026)
- https://datatracker.ietf.org/doc/html/draft-mozleywilliams-dawn-dnsaid-00
- https://timeweb.cloud/blog/chto-takoe-dnssec

Публикуется актуальная схема Server Card, а не устаревшие поля из раннего SEP-1649. Страница предоставленного отчёта вернула 404; использовался приложенный пользователем список замечаний. Наличие файлов не считается подтверждением итоговой оценки.

## Проверки

- Server build — успешно.
- MCP HTTP tests — 12/12, Nest test app с mock публичного каталога, без соединения с БД. Проверены инициализация, инструменты, параметры, ошибки, заголовки и Origin.
- Client build/postbuild — успешно, в том числе с синтетическим публичным каталогом (8 страниц).
- Client lint — успешно; все клиентские тесты — 53/53 (9 WebMCP).
- Node discovery/Markdown tests — 2/2; SHA-256, ссылки ресурсов, таблицы, списки и исключение форм.
- Реальный Nginx HTTP smoke — успешно. HTML/Markdown, q=0, Vary/Link, MIME/CORS, статьи/разделы, noindex результата/admin, 404 и недоступность внутренних build-путей.
- Docker CLI и прямой сокет повторно не ответили. Для Nginx собран официальный nginx.org 1.28.0 с официальным PCRE2 10.46 во временном каталоге; системные сервисы не менялись. Проверка: `python3 client/scripts/verify-agent-http.py <nginx> <mime.types>` после client build с `ARTICLE_CATALOG_FILE` на `public-catalog.fixture.json` этой задачи.
- Предупреждения сборки CSS, размера JS и SSR i18next существовали независимо от задачи; сборку не блокируют.

## Данные, поставка и rollback

Изменений схемы, справочников и результатов нет; дамп не создавался по явному разрешению пользователя. Не добавлены токены или персональные поля.

Нужна поставка клиента и backend по DEPLOYMENT.md. Внешний Nginx продолжает проксировать `/.well-known/` и публичные страницы в клиент, `/api/mcp` — через существующий `/api/` в backend. Runtime/secrets не копировать. Перед запуском backend проверить ожидающие startup migrations. Build должен получить актуальный публичный каталог штатным способом, синтетический fixture предназначен только для тестов.

Rollback: вернуть код предыдущего релиза, собрать затронутые сервисы. Отдельно удалить только две добавленные DNS-записи, если отменяется обнаружение; не менять остальные записи. Публикация и повторный внешний балл пока не выполнены, 100/100 не заявляется. DNSSEC требует отдельного решения по провайдеру/делегированию.
