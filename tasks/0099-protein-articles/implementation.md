# Реализация

Ветка 0099-protein-articles. Обзор ProteinArticle использует каталог группы и общую форму. Для восьми показателей контент подключён через protein-point-content. Общий вывод таблиц, ответов, примеров и источников вынесен из thyroid-point-content в lab-point-content. Сохранены адреса, добавлены метаданные и предметы Schema.org, исправлены названия фракций в статьях. Публичный справочник загружается как прежде.

По этапам 01–03 SEO-фабрики распределены запросы и подготовлены статьи с Писателем. Методические материалы из common проверены по тематическим страницам, включая 22–26 metoda45_c, 7, 11, 19, 34–35 «Биохимии» и 15 «Методички». В статьи не перенесены универсальные «оптимумы», отнесение фибриногена к нормальным гамма-глобулинам сыворотки и однозначная диагностика по сочетаниям.

Сверка с открытыми материалами [MedlinePlus](https://medlineplus.gov/ency/article/003540.htm), [AAFP](https://www.aafp.org/pubs/afp/issues/2005/0101/p105.html), [NICE](https://www.nice.org.uk/guidance/ng35/chapter/Recommendations), [Labcorp](https://www.labcorp.com/tests/001487/protein-electrophoresis-serum) и [Eurofins Biomnis](https://www.eurofins-biomnis.com/referentiel/liendoc/precis/ELECTROPHORESE_PROTEINES.pdf#page=2). Примеры Labcorp переведены из г/дл в г/л с множителем 10. Указаны метод и ограничения. [Результаты повторного аудита](audit.md).

## Иллюстрации и схемы

Для обзора и восьми показателей сгенерированы девять иллюстраций OpenAI на белом фоне. Функция save_webp из images.py SEO-фабрики подготовила версии шириной 480, 800 и 1200 px. ProteinImage задаёт alt и srcSet, AnalysisIntro отвечает за обтекание.
В обзоре добавлены #metabolism и #graphs. Четыре учебные кривые построены в общем масштабе, пунктир служит для сравнения. Они не воспроизводят результаты пациентов. Сверка по [обмену белка](https://pmc.ncbi.nlm.nih.gov/articles/PMC10770649/) и [электрофорезу](https://www.labcorp.com/tests/001487/protein-electrophoresis-serum).
