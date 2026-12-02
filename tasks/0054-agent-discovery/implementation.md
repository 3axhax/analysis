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

## Поставка и повторный аудит 02.12.2026

Пользователь явно разрешил commit/push/main/публикацию. Код 5a113b89c9b5e2b6f924de59735f90739b49c324 доставлен через Git pull в `/var/analysis/analysis`, `main`. Во время поставки HEAD совпал с origin/main. Проверены реальные Compose-файлы, build contexts, images и mounts; новый override `runtime/compose.release-5a113b8.yaml` переопределяет только теги клиента/backend, сохраняя цепочку действующих overrides. Оба образа собраны из согласованного checkout; для статической сборки экспортирован только актуальный публичный каталог штатного API. Клиент сгенерировал 119 страниц.

Новых миграций относительно работающего backend 42e97e0 нет. Пересозданы только clientAnalysis/serverAnalysis с образами `analysis-client_analysis:5a113b8` / `analysis-server_analysis:5a113b8`. Проверены Nginx -t и reload. postgresAnalysis, pythonPDFParser и nginxProxy сохранили StartedAt; runtime, uploads, secrets и сертификаты не изменялись. Бэкапы production не создавались.

Публичный smoke успешен: HTML/Markdown, q=0, Link/Vary, discovery MIME/CORS, SHA-256 Skills, настоящая статья, noindex результата, MCP initialize/list/call/валидация и API health. Реальный внешний сканер также успешно выполнил MCP initialize/tools/list и нашёл два WebMCP-инструмента при загрузке страницы.

Публичный отчёт https://isitagentready.com/proanalize.ru показал **92/100, Level 5 — Agent-Native**, 02.12.2026. Считаемые пункты: Discoverability 3/4, Content 1/1, Bot Access Control 2/2, Discovery 5/5. Единственное обязательное замечание — DNS-AID: запись найдена, но DNSSEC не подтверждён. Необязательные проверки аутентификации/поиска/commerce оценку не снижают. WebMCP-инструмент сканера отдельно возвращает Level 4 при полном наборе checks; итоговый UI выделяет optional checks и показывает Level 5. Оценка 92/100 взята именно из публичного UI, настройки проверки не менялись.

### Уточнение диагноза DNSSEC

Ранее официальная статья Timeweb и отсутствие переключателя в панели давали основания считать DNSSEC недоступным. Фактический DoH-аудит обнаружил DNSKEY (257 3 13, key tag 21330) и RRSIG. Не хватает родительского DS в .ru; AD=false. Следовательно, сначала требуется подтверждение Timeweb о поддерживаемой публикации DS и ротации ключей; автоматическая смена DNS-провайдера не обоснована.

Панель Timeweb при последующей проверке потеряла соединение и осталась пустой после перезагрузки. DS/NS не менялись. Подготовлен `timeweb-dnssec-request.txt`; запрос никуда не отправлен. Автоматически публиковать вычисленный DS без подтверждения актуальности ключа и сопровождения rollover нельзя. Для 100/100 остаётся подтверждённая цепочка DNSSEC и повторный аудит после её настройки.
