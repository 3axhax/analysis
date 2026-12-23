# Липидограмма и четыре показателя

Страница [липидограммы](/analizy/lipidnyy-obmen/) использует состав группы из каталога, показывает разбор бланка и сохраняет форму. В [общий холестерин](/pokazateli/cholesterol/) добавлен раздел о беременности. Для [ЛПНП](/pokazateli/ldl-cholesterol/), [ЛПВП](/pokazateli/hdl-cholesterol/) и [триглицеридов](/pokazateli/triglycerides/) обновлены тексты, ссылки и метаданные. Лабораторные диапазоны остались динамическими. Группа получила Article и BloodTest. Расчёты и БД не менялись.

## Редакционная проверка

Использованы инструкции SEO-фабрики, семантика outputs/seo-v2/core.csv и материалы common об обмене липидов. Ссылок на внутренние материалы на сайте нет. Примеры условные. Изменения касаются справочных статей.

- [ESC/EAS](https://academic.oup.com/eurheartj/article/41/1/111/5556353) — цели ЛПНП для взрослых по категориям риска и ограничения формулы Фридвальда.
- [EAS/EFLM](https://pubmed.ncbi.nlm.nih.gov/27235445/) — пороги для триглицеридов в зависимости от приёма пищи. [ACC](https://www.acc.org/Latest-in-Cardiology/ten-points-to-remember/2021/07/27/21/04/2021-ACC-ECDP-Hypertriglyceridemia) — риск панкреатита.
- [NHS](https://www.nhs.uk/conditions/high-cholesterol/cholesterol-levels/) — ориентиры ЛПВП и расчёт не-ЛПВП. [AHA](https://www.heart.org/en/health-topics/cholesterol/hdl-good-ldl-bad-cholesterol-and-triglycerides) — ограничения защитного эффекта ЛПВП. [HEART UK](https://www.heartuk.org.uk/cholesterol/pregnancy-and-blood-fats) — беременность.

## Проверки

TypeScript, ESLint компонентов, 14 тестов alt-article-template, build:preview (124 страницы). Для пяти HTML проверены seo_guard, validate_schema, один H1, canonical, внутренние ссылки и дата. Chrome при ширине 320 px — без горизонтальной прокрутки.
При ширине 1366 px после загрузки на всех пяти страницах проверены отсутствие переполнения и возврат наверх по кнопке.

## Иллюстрации
Встроенная генерация OpenAI, затем save_webp из images.py фабрики. Четыре сюжета в трёх размерах (480, 800, 1200 px). Проверены сборка, ESLint, загрузка изображений и ширина страниц в Chrome при 320 и 1366 px.

## Карточки липидограммы
Сверены страницы 37–40 презентации. Различающиеся пороги не обобщены. Для взрослых использованы ориентиры NHS, ESC/EAS и EAS/EFLM из раздела выше. АЛТ и АСТ вынесены отдельно. Проверены TypeScript, ESLint, четыре карточки и отсутствие переполнения в Chrome на 320 и 1366 px.

## Дополнения к пяти статьям
Сверены темы питания и дополнительных фракций. Добавлены схема превращений с отдельным пояснением о захвате промежуточных частиц печенью, таблицы продуктов и замен, блоки об образе жизни и показаниях к обследованию. Единые пороги риска не переносились. Источники для проверки — Endotext, AHA, MedlinePlus, NHS и NIDDK. Две иллюстрации OpenAI подготовлены через save_webp фабрики в трёх размерах. Chrome 320 и 1366 px — все пять страниц без горизонтальной прокрутки, проверен переход к #ldl-food. Сборка, ESLint компонентов и 14 тестов шаблона прошли.

## SEO-аудит и доработка по пунктам 1–6

- Содержание липидограммы ведёт к семи разделам. Три Title уточнены по семантике. В формах ЛПНП и триглицеридов оставлен один H2, доступное имя формы берётся из него. Ссылки на главы Endotext подписаны.
- Дополнения к статье об общем холестерине сверены с [AHA](https://www.heart.org/en/health-topics/cholesterol/about-cholesterol/common-misconceptions-about-cholesterol). Для ЛПВП использован [MSD Manual](https://www.msdmanuals.com/professional/endocrine-and-metabolic-disorders/lipid-disorders/isolated-elevated-high-density-lipoprotein-cholesterol-hdl-c-levels), для триглицеридов — [MedlinePlus](https://medlineplus.gov/ency/article/003493.htm) и [NHLBI](https://www.nhlbi.nih.gov/health/high-blood-triglycerides). Данные справочников и расчёты не менялись.
- Метаданные Open Graph и Twitter Cards формируются из общего объекта страницы в page-metadata.mjs. Изображение берётся из ImageObject, запасной вариант — /images/social-default.png на основе pa.svg. Публичные URL берутся из canonical. Приватные и служебные страницы исключены. Обновление при навигации проверяет social-metadata.test.tsx.
- В сборке проверены 124 публичные страницы и 12 файлов без canonical, все пять статей прошли seo_guard и validate_schema. Проверены переходы Chrome при ширине 320 и 1366 px, отсутствие дубликатов тегов и горизонтальной прокрутки. Пройдены 125 тестов клиента. Внешние сервисы предпросмотра не вызывались.
