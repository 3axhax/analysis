// Only use public editorial content. Never serialize forms, inputs or result data.
const cbc = '/analizy/obshchiy-analiz-krovi';
const medicalTests = {
  '/analizy/drugie-gormony': ['Исследования гормонов', 'Пролактин и ТТГ'],
  '/analizy/mineralnyy-obmen': ['Исследования минерального обмена'],
  '/pokazateli/urine-calcium-24h': ['Кальций в суточной моче', 'Суточная кальциурия'],
  '/pokazateli/urine-2-pyridone-n1-mna-ratio': ['Отношение 2-пиридона к N¹-метилникотинамиду в моче'],
  '/pokazateli/urine-2-pyridone-creatinine': ['2-пиридон в моче на грамм креатинина'],
  '/pokazateli/urine-n1-methylnicotinamide-creatinine': ['N¹-метилникотинамид в моче на грамм креатинина'],
  '/analizy/vitaminy-i-mikroelementy': ['Анализы на витамины и микроэлементы'],
  '/analizy/pochki': ['Анализы для проверки почек', 'Оценка функции почек'],
  '/analizy/gormony': ['Исследования щитовидной железы', 'Тиреоидный профиль'],
  '/pokazateli/urine-iodine-concentration': ['Концентрация йода в моче', 'UIC'],
};
const bloodTests = {
  '/pokazateli/prolactin': ['Пролактин', 'PRL'],
  '/analizy/vospalenie': ['Маркеры воспаления в крови', 'Анализы на воспаление'],
  '/pokazateli/c-reactive-protein': ['С-реактивный белок', 'СРБ', 'CRP'],
  '/pokazateli/procalcitonin': ['Прокальцитонин', 'PCT'],
  '/pokazateli/erythrocyte-glutathione-peroxidase-activity': ['Активность глутатионпероксидазы в эритроцитах'],
  '/pokazateli/selenoprotein-p': ['Селенопротеин P — белок, который переносит селен'],
  '/pokazateli/serum-selenium': ['Селен в сыворотке крови — как оценить уровень'],
  '/pokazateli/serum-zinc': ['Цинк в сыворотке крови — как понять результат'],
  '/pokazateli/serum-copper': ['Медь в сыворотке крови и её связь с церулоплазмином'],
  '/pokazateli/plasma-total-homocysteine': ['Общий гомоцистеин в плазме крови'],
  '/pokazateli/erythrocyte-folate': ['Фолат в эритроцитах (витамин B9)'],
  '/pokazateli/serum-folate': ['Фолат в сыворотке крови (витамин B9)'],
  '/pokazateli/erythrocyte-glutathione-reductase-activation': ['Коэффициент активации глутатионредуктазы эритроцитов (EGRAC)'],
  '/pokazateli/erythrocyte-transketolase-activity': ['Активность транскетолазы эритроцитов и витамин B1'],
  '/pokazateli/thiamine-diphosphate-erythrocytes': ['Тиаминдифосфат в эритроцитах и обеспеченность витамином B1'],
  '/pokazateli/thiamine-diphosphate-whole-blood': ['Витамин B1 в цельной крови (тиаминдифосфат)'],
  '/pokazateli/alpha-tocopherol-cholesterol-ratio': ['Отношение альфа-токоферола к общему холестерину'],
  '/pokazateli/alpha-tocopherol-total-lipids-ratio': ['Отношение альфа-токоферола к общим липидам'],
  '/pokazateli/alpha-tocopherol': ['Альфа-токоферол (витамин E) в крови'],
  '/pokazateli/vitamin-d-25oh-total': ['Анализ на витамин D — общий 25(OH)D в крови'],
  '/pokazateli/serum-retinol': ['Ретинол (витамин A) в сыворотке крови'],
  '/pokazateli/vitamin-c-plasma': ['Витамин C (аскорбиновая кислота) в плазме'],
  '/pokazateli/vitamin-b12-plasma': ['Общий витамин B12 в плазме крови'],
  '/analizy/elektrolity': ['Электролиты в крови', 'Электролиты'],
  '/pokazateli/na': ['Натрий в крови', 'Na'],
  '/pokazateli/k': ['Калий в крови', 'K'],
  '/pokazateli/cl': ['Хлориды в крови', 'Cl'],
  '/pokazateli/ca': ['Общий кальций в крови', 'Ca'],
  '/pokazateli/ionized-calcium': ['Ионизированный кальций в крови', 'Ca²⁺'],
  '/pokazateli/mg': ['Магний в крови', 'Mg'],
  '/pokazateli/p': ['Фосфор в крови', 'P'],
  '/analizy/belkovyy-obmen': ['Белковый обмен — общий белок и белковые фракции крови', 'Протеинограмма'],
  '/pokazateli/total-protein': ['Общий белок в крови', 'TP'],
  '/pokazateli/albumin-fraction': ['Альбуминовая фракция в анализе крови', 'AF'],
  '/pokazateli/alpha-1-globulin-fraction': ['Альфа-1-глобулины в крови', 'α1-глобулины'],
  '/pokazateli/alpha-2-globulins': ['Альфа-2-глобулины в крови', 'α2-глобулины'],
  '/pokazateli/beta-globulins': ['Бета-глобулины в протеинограмме', 'β-глобулины'],
  '/pokazateli/beta-1-globulins': ['Бета-1-глобулины в крови', 'β1-глобулины'],
  '/pokazateli/beta-2-globulins': ['Бета-2-глобулины в крови', 'β2-глобулины'],
  '/pokazateli/gamma-globulins': ['Гамма-глобулины в крови', 'γ-глобулины'],
  '/pokazateli/tsh': ['Тиреотропный гормон', 'ТТГ', 'TSH'],
  '/pokazateli/ft4': ['Свободный тироксин', 'Т4 свободный', 'FT4'],
  '/pokazateli/ft3': ['Свободный трийодтиронин', 'Т3 свободный', 'FT3'],
  '/pokazateli/antibodies-to-thyroglobulin': ['Антитела к тиреоглобулину', 'АТ-ТГ', 'TgAb'],
  '/pokazateli/antibody-to-thyroid-peroxidase': ['Антитела к тиреопероксидазе', 'АТ-ТПО', 'TPOAb'],
  '/pokazateli/creatinine': ['Креатинин в крови', 'Cr'],
  '/pokazateli/urea': ['Мочевина в крови', 'Ur'],
  '/pokazateli/ammonia': ['Аммиак в крови', 'AMON'],
  '/pokazateli/uric-acid': ['Мочевая кислота в крови', 'UA'],
  '/analizy/uglevodnyy-obmen': ['Анализы на углеводный обмен', 'Показатели углеводного обмена'],
  '/pokazateli/glucose': ['Глюкоза в крови', 'GLUC'],
  '/pokazateli/insulin': ['Инсулин', 'INS'],
  '/pokazateli/glycated-hemoglobin': ['Гликированный гемоглобин', 'HbA1c'],
  '/pokazateli/fructosamine': ['Фруктозамин', 'FRU'],
  '/pokazateli/c-peptide': ['С-пептид', 'C-peptide'],
  '/analizy/anemiya-i-zhelezo': ['Анализы на анемию и избыток железа', 'Показатели обмена железа'],
  '/pokazateli/ferrum': ['Сывороточное железо в крови', 'Fe'],
  '/pokazateli/ferritin': ['Ферритин в крови у взрослых и детей', 'Ферритин'],
  '/pokazateli/transferrin': ['Трансферрин в крови и его роль в переносе железа', 'Трансферрин'],
  '/pokazateli/tibc': ['ОЖСС (общая железосвязывающая способность сыворотки)', 'TIBC'],
  '/pokazateli/transferrin-saturation': ['TSAT (насыщение трансферрина железом)', 'TSAT'],
  '/pokazateli/ceruloplasmin': ['Церулоплазмин в крови и обмен меди', 'Церулоплазмин'],
  '/analizy/pechen': ['Печёночные пробы', 'Биохимические показатели печени'],
  '/pokazateli/alanine-aminotransferase': ['Аланинаминотрансфераза', 'АЛТ', 'ALT'],
  '/pokazateli/aspartate-aminotransferase': ['Аспартатаминотрансфераза', 'АСТ', 'AST'],
  '/pokazateli/alkaline-phosphatase': ['Щелочная фосфатаза', 'ЩФ', 'ALP'],
  '/pokazateli/ggtp': ['Гамма-глутамилтрансфераза', 'ГГТ', 'ГГТП', 'GGT'],
  '/pokazateli/ldh': ['Лактатдегидрогеназа', 'ЛДГ', 'LDH'],
  '/pokazateli/bilirubin': ['Общий билирубин', 'TBIL'],
  '/pokazateli/direct-bilirubin': ['Прямой билирубин', 'DBIL'],
  '/pokazateli/indirect-bilirubin': ['Непрямой билирубин', 'IBIL'],
  '/analizy/lipidnyy-obmen': ['Липидограмма', 'Липидный профиль', 'Липидный спектр'],
  [cbc]: ['Общий анализ крови', 'ОАК', 'CBC'],
  '/pokazateli/cholesterol': ['Анализ крови на общий холестерин', 'Общий холестерин', 'CHOL', 'Total Cholesterol'],
  '/pokazateli/ldl-cholesterol': ['Холестерин ЛПНП', 'LDL'],
  '/pokazateli/hdl-cholesterol': ['Холестерин ЛПВП', 'HDL'],
  '/pokazateli/triglycerides': ['Триглицериды', 'TG'],
  '/pokazateli/hemoglobin': ['Гемоглобин', 'HGB'],
};

function subject(path, origin, title) {
  const test = medicalTests[path] ?? bloodTests[path];
  const url = origin + path + '/';
  // A biomarker may be measured in different specimens or calculated.
  return {
    '@type': medicalTests[path] ? 'MedicalTest' : test ? 'BloodTest' : 'Thing', '@id': url + '#subject', url,
    name: test?.[0] ?? title, alternateName: test?.slice(1),
  };
}

export function articleGraph({ page, path, title, entry, guide, publisher, root }) {
  const { url, inLanguage } = page;
  const { origin } = new URL(url);
  const ref = id => ({ '@id': url + '#' + id });
  const point = path.startsWith('/pokazateli/');
  const group = path.startsWith('/analizy/');
  const trail = [['Главная', origin + '/'], ['Статьи', origin + '/articles']];
  const parent = root?.querySelector('nav a[data-breadcrumb-group]');
  const parentPath = parent?.getAttribute('href');
  if (parentPath && /^\/analizy\/[a-z0-9-]+\/$/.test(parentPath) && parentPath !== path + '/') {
    trail.push([parent.textContent.trim(), origin + parentPath]);
  }
  trail.push([title, url]);
  const crumbs = {
    '@type': 'BreadcrumbList', ...ref('breadcrumbs'),
    itemListElement: trail.map(([name, item], i) => ({
      '@type': 'ListItem', position: i + 1, name, item,
    })),
  };
  page.breadcrumb = ref('breadcrumbs');
  if (group && !bloodTests[path] && !medicalTests[path]) return [page, crumbs]; // Catalog without an article.
  const body = root?.querySelector('main article');
  const headline = body?.querySelector('h1')?.textContent.trim() || entry?.heading || title;
  const article = {
    '@type': 'Article', ...ref('article'), headline, description: page.description,
    mainEntityOfPage: { '@id': page['@id'] }, inLanguage, publisher, author: publisher,
    datePublished: body?.querySelector('time[data-published]')?.getAttribute('datetime') || entry?.published || guide?.published,
    dateModified: body?.querySelector('time[datetime]:not([data-published])')?.getAttribute('datetime') || guide?.updated || entry?.updated,
  };
  page['@type'] = 'MedicalWebPage';
  page.mainEntity = ref('article');
  const nodes = [page, crumbs, article];
  if (point || group) {
    nodes.push(subject(path, origin, title));
    page.about = article.about = ref('subject');
  }
  const image = body?.querySelector('img[src^="/images/"][alt][width][height]');
  if (image) {
    const src = new URL(image.getAttribute('src'), url);
    if (src.origin === origin) {
      nodes.push({
        '@type': 'ImageObject', ...ref('image'), url: src.href,
        width: Number(image.getAttribute('width')), height: Number(image.getAttribute('height')),
        description: image.getAttribute('alt'),
      });
      page.primaryImageOfPage = article.image = ref('image');
    }
  }
  const citations = new Set();
  const mentions = new Map();
  for (const link of body?.querySelectorAll('a[href]') ?? []) {
    if (link.closest('form, [data-reference-filter], #guide-analysis, #article-analysis')) continue;
    const href = link.getAttribute('href');
    let target;
    try { target = new URL(href, url); } catch { continue; }
    if (target.origin !== origin) {
      if (target.protocol === 'https:' && !target.username && !target.password)
        citations.add(target.href);
      continue;
    }
    const key = target.pathname.replace(/\/+$/, '');
    const name = link.textContent.trim();
    if (key !== path && name && /^\/pokazateli\/[a-z0-9-]+$/.test(key))
      mentions.set(key, subject(key, origin, name));
  }
  if (citations.size) article.citation = [...citations].map(url => ({ '@type': 'WebPage', url }));
  if (mentions.size) {
    article.mentions = [...mentions.values()].map(node => ({ '@id': node['@id'] }));
    nodes.push(...mentions.values());
  }
  return nodes;
}
