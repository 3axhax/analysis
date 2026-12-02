# Проанализируй: публичный каталог для агентов

Сервис предоставляет справочную информацию о лабораторных показателях. Она не является диагнозом.

## REST API

`GET https://proanalize.ru/api/analysisType?view=articles`

Публичный каталог: `groups[]` содержит `alias`, `title`, `pointIds`; `points[]`
содержит `id`, `alias`, `name`, `hint`, `description`. Поля hint и description могут быть null.
Идентификаторы относятся к справочнику показателей. Запрос не возвращает результаты пользователей.

Статья показателя: `https://proanalize.ru/pokazateli/{alias}/`.
Раздел: `https://proanalize.ru/analizy/{alias}/`.
Запрашивайте публичные страницы с `Accept: text/markdown` для Markdown;
без этого заголовка браузер получает HTML. Используется `Vary: Accept`.

Спецификация: https://proanalize.ru/docs/openapi.json
API catalog: https://proanalize.ru/.well-known/api-catalog
AI catalog: https://proanalize.ru/.well-known/ai-catalog.json
Skills: https://proanalize.ru/.well-known/agent-skills/index.json

## MCP

Endpoint: `https://proanalize.ru/api/mcp`, transport: Streamable HTTP,
protocol: `2025-11-25` (также `2025-03-26` и `2025-06-18`). Stateless; авторизация для публичного каталога не требуется.
POST JSON-RPC с `Content-Type: application/json` и
`Accept: application/json, text/event-stream`. GET возвращает 405: отдельного SSE-потока нет.

- `initialize`: возвращает согласованную версию и capabilities.tools.
- `notifications/initialized`: HTTP 202, без тела.
- `tools/list`: два доступных инструмента.
- `tools/call` с `search_public_catalog`: arguments `query` (строка 1–100 символов),
  необязательный `limit` (целое 1–20, по умолчанию 10). Возвращает название, подсказку и URL.
- `tools/call` с `get_public_article`: arguments `alias` из каталога. Возвращает
  публичное описание и ссылку на статью; не рассчитывает медицинскую интерпретацию.

Другие методы, инструменты и дополнительные аргументы не поддерживаются.
Origin, если передан, должен быть origin сайта (либо localhost dev).
Ошибки не отражают аргументы запроса. Инструменты только читают публичный каталог;
они не принимают PDF, измерения, resultId, токены или персональные данные.

## WebMCP

При наличии `document.modelContext` на публичных страницах регистрируются
`search_public_catalog` и `get_public_article`. Они используют тот же публичный
каталог. На страницах результатов и административных страницах инструменты отсутствуют.
Браузеры без WebMCP продолжают работать обычным образом.

## Использование контента

Публичные материалы: search=yes, ai-input=yes, ai-train=no.
Сохраняйте ссылки на статьи и первоисточники, а также условия применимости референсов.
