# Реализация

Ветка 0098-thyroid-articles. Обзор ThyroidArticle и материалы thyroid-hormones, thyroid-markers подключены через существующие маршруты и шаблон StructuredPointArticle. Использованы адаптивные таблицы, якоря, ссылки между страницами, формы и вывод референсов каталога. Обновлены H1, title, description и разметка предмета исследования.

Сверены страницы 52–53 сохранённой в Git версии пособия. Локальное удаление исходного файла сохранено. Для интерпретации сочетаний использованы [ATA](https://www.thyroid.org/thyroid-function-tests/) и [NICE NG145](https://www.nice.org.uk/guidance/ng145/chapter/Recommendations). Для антител учтены [материалы о тиреоидите Хашимото](https://www.thyroid.org/hashimotos-thyroiditis/), для йода — [ВОЗ](https://www.who.int/data/nutrition/nlis/info/iodine-deficiency) и [NIH](https://ods.od.nih.gov/factsheets/Iodine-HealthProfessional/). Не перенесены единый порог антител, вывод о тяжести заболевания по титру и обязательное расширенное обследование для каждого пациента.

[Аудит и дополнения](audit.md). Проверки воспроизводятся через npm test и npm run build:preview в client, затем validate_schema.py фабрики по HTML семи страниц. Откат затрагивает только файлы клиента из этой задачи.

## Иллюстрации и схемы

Семь исходных иллюстраций созданы встроенным генератором OpenAI. Функция save_webp из images.py SEO-фабрики запущена отдельно от сетевых модулей. Для каждого изображения созданы WebP 480, 800 и 1200 px. Компонент AnalysisIntro размещает картинку справа на широком экране. Обе схемы доступны в обзоре по якорю #regulation. Первая также размещена в статье о ТТГ, вторая — в статьях о свободных Т4 и Т3. Физиология сверена с ATA и [Endotext](https://www.ncbi.nlm.nih.gov/books/NBK285545/).
