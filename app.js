const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const cabinet = 'https://app.barmenschool.site/login',
  bot = 'https://t.me/MBAcad_bot';
const paths = {
  gift: 'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C10 0 2 3 6 8Q7 9 12 9C14 0 22 3 18 8Q17 9 12 9Z',
  snow: 'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11M3 10l4-1-1-4M18 19l-1-4 4-1M2.5 17.5l19-11M3 14l4 1-1 4M18 5l-1 4 4 1',
  chef: 'M6 14a5 5 0 1 1 2-9 5 5 0 0 1 8 0 5 5 0 1 1 2 9v7H6zM6 17h12',
  bell: 'M2 19h20M4 16h16a8 8 0 0 0-16 0ZM12 8V5m-2 0h4',
  arrow: 'M3 12h18m-8-8 8 8-8 8',
  up: 'M5 19 19 5M5 5h14v14',
  down: 'm6 9 6 6 6-6',
  menu: 'M2 8h20M2 16h20',
  close: 'M5 5l14 14M19 5 5 19',
  plus: 'M4 12h16M12 4v16',
  glass: 'M2 5h20L12 15zM12 15v6m-5 0h10M6 9h12m-5-4 4-4',
  cup: 'M3 8h15v5a7 7 0 0 1-7 7h-1a7 7 0 0 1-7-7zM18 9h1a3 3 0 0 1 0 6h-1M2 22h18M8 5c1-1-1-2 0-3m5 3c1-1-1-2 0-3',
  tray: 'M1 18h22M4 21h16M3 18a9 9 0 0 1 18 0M12 9V6m-1-1h2',
  pin: 'M19 10c0 5-7 12-7 12S5 15 5 10a7 7 0 1 1 14 0ZM14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 1 1 5 0Z',
  profile: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
};
const icon = (name, cls = '') =>
  `<svg class="icon ${cls}" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"><path d="${paths[name]}"/></svg>`;
const logo = `<a class="logo" href="#home" aria-label="Шейк&amp;Ворк — главная">Шейк<b>&amp;</b>Ворк<span>Академия</span></a>`;
const action = (text, target, cls = 'link', svg = 'up') =>
  `<button class="${cls}" data-open="${target}">${text} ${svg ? icon(svg) : ''}</button>`;
const ext = (url, text, cls = 'link') =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text} ${icon('up')}</a>`;
const page = Number(document.documentElement.dataset.page),
  isCourse = page >= 0,
  selected = Math.max(0, page);
const course = courses[selected];
const home = isCourse ? 'index.html' : '';
const url = (i) => courses[i].id + '-orange.html';
const price = (c) => (c.pending ? '' : c.price);
const sections = {
  courses: 'Курсы',
  school: 'Об академии',
  studio: 'Как проходят занятия',
  lessons: 'Видеоуроки',
  experts: 'Эксперты',
  stories: 'Истории',
  reviews: 'Отзывы',
  certificate: 'Сертификаты',
  partners: 'Партнёры',
  jobs: 'Вакансии',
  blog: 'Блог',
  faq: 'Частые вопросы',
  contacts: 'Контакты',
  docs: 'Документы',
};
const links = (list) =>
  list
    .map(
      (id) =>
        `<a href="${['certificate', 'lessons'].includes(id) ? '' : home}#${id}">${sections[id]}</a>`,
    )
    .join('');
const group = (key, content) =>
  `<div class="group"><button aria-expanded="false">${sections[key]} ${icon('down')}</button><div class="fold"><a href="${home}#${key}">${key === 'courses' ? 'Все курсы' : 'Об академии'}</a>${content}</div></div>`;
const courseLinks = courses.map((c, i) => '<a href="' + url(i) + '">' + c.name + '</a>').join('');
const round = (cmd, label, symbol, cls = '') =>
  `<button data-cmd="${cmd}" class="round ${cls}" aria-label="${label}">${icon(symbol)}</button>`;
const storyCards = (source, id) =>
  source.map(
    ([, title, desc], i) =>
      `<button class="story" data-open="${id}${i}"><span>${id === 'story' ? courses[i].name : title}</span><strong>${id === 'story' ? title : desc} ${icon('up')}</strong></button>`,
  );
const hours = (c) => (c.pending ? 'Скоро будет' : '5 занятий по 2 часа');
const faq = [
  [
    'Можно прийти без опыта?',
    'Да. На вводной встрече наставник знакомит группу с рабочим местом и показывает базовые действия. На курс бармена принимаем с 18 лет.',
  ],
  [
    'Как выбрать программу?',
    'Если вам интересно придумывать и смешивать напитки, присмотритесь к бару. Повар работает с продуктами и выдачей блюд, официант ведёт стол от заказа до расчёта, а хостес встречает гостей и управляет посадкой.',
  ],
  [
    'Когда и где проходят занятия?',
    'Бармен и официант занимаются очно в Москве. Программы повара и хостес скоро появятся. Укажите удобное время в заявке и запросите у координатора расписание ближайшей группы и точный адрес до оплаты.',
  ],
  [
    'Сколько времени занимает курс?',
    'По направлениям «Бармен» и «Официант» предусмотрено пять двухчасовых встреч. Всего 10 часов по каждому направлению.',
  ],
  [
    'Как найти первую смену?',
    'В разделе «Вакансии» собраны ссылки на предложения без опыта и подсказки для разговора с работодателем. Условия и решение о выходе на смену зависят от конкретного заведения.',
  ],
  [
    'Можно ли оплатить курс на сайте?',
    'В разделе оплаты можно посмотреть стоимость выбранной программы. Онлайн-платежи пока отключены. Запросите актуальные условия у координатора до записи.',
  ],
];
const docLinks = docs.map((title, i) => action(title, 'doc' + i, 'doc')).join('');
const hosts = [
  {
    name: 'Барик',
    image: 'barik',
    count: '10 видеоуроков',
    role: 'Бармен и ваш проводник за стойкой',
    intro:
      'Гость просит что-нибудь свежее и не слишком сладкое. Барик покажет, о чём спросить гостя и как подобрать напиток под его вкус.',
    topics: [
      'Чем отличаются джин, виски, ром, текила и другие крепкие напитки.',
      'Как объяснить вкус вина, выбрать бокал и приготовить «Беллини».',
      'Как проходит экзамен и что спросят о рецептах, брендах и посуде.',
    ],
  },
  {
    name: 'Лера и Даня',
    image: 'lera-danya',
    count: '7 видеоуроков',
    role: 'Лера — наставница, Даня — стажёр',
    intro:
      'Даня видит заказ на кассе, а на кухне его нет. Вместе с Лерой вы найдёте причину и разберётесь, как отправить заказ без дубля.',
    topics: [
      'Как принять заказ, подобрать приборы и подать блюдо, не потянувшись через гостя.',
      'Как ответить на жалобу, разделить счёт и попрощаться с гостями.',
      'Два дополнительных урока о бронировании, листе ожидания и доступном сервисе.',
    ],
  },
];
function lessonOverview() {
  const list = isCourse ? [page] : [0, 1];
  return `<section class="lessonBlock" id="lessons"><div class="wrap block">
 <div class="heading"><h2>${isCourse ? 'Видеоуроки' : 'Герои видеоуроков'}</h2></div>
 ${
   isCourse && course.pending
     ? '<p class="large">Скоро будет</p>'
     : `<div class="castGrid">${list
         .map((i) => {
           const h = hosts[i];
           return `<article class="castItem">
 <img src="cast/${h.image}.webp" width="${i ? 880 : 680}" height="500" loading="lazy" alt="${h.name} в кадре из урока">
 <div class="castText"><div class="castMeta">${courses[i].name} · ${h.count}</div>
 <h3>${h.name}</h3><strong>${h.role}</strong>
 <p>${h.intro}</p><ul>${h.topics.map((t) => `<li>${t}</li>`).join('')}</ul>
 </div></article>`;
         })
         .join('')}</div>`
 }</div></section>`;
}
function samplePair(n) {
  const pending = courses[n].pending;
  return `${pending ? '<p class="sampleNote">Программа скоро появится. Пока показываем образцы книжечек.</p>' : ''}${[
    false,
    true,
  ]
    .map(
      (gift) => `
 <article class="sampleRow" id="${gift ? 'presentSample' : 'courseSample'}">
 <div class="sampleCopy"><h3>${gift ? 'Подарочный сертификат' : 'Сертификат за курс'}</h3>
 <p>${gift ? 'Внутри можно написать пожелание, указать имя получателя и срок действия подарка.' : 'На развороте есть место для имени, результата итоговой работы и подписи наставника.'}</p>
 <div class="sampleLinks"><a class="link" href="${viewFor(n, gift)}">Рассмотреть ${icon('up')}</a>
 ${pdfLink(n, gift, 'link', icon('down'))}</div>
 </div><a class="solo" tabindex="-1" aria-label="Открыть обложку" href="${viewFor(n, gift)}">${leaf(n, gift, 'front')}</a><a class="pages" tabindex="-1" href="${viewFor(n, gift)}#spread" aria-label="Открыть разворот">${inside(n, gift)}</a>
 </article>`,
    )
    .join('')}
 ${pending ? '' : action('Узнать о подарке', 'present' + n, 'primary', 'gift')}`;
}
function samples() {
  const current = isCourse
    ? page
    : Math.max(
        0,
        courses.findIndex((item) => item.id === new URLSearchParams(location.search).get('course')),
      );
  return `<section id="certificate" class="samples"><div class="wrap block">
 <div class="heading"><h2>Сертификаты</h2>${isCourse ? `<span>${course.name} · Образцы</span>` : `<div class="sampleChoices" role="group" aria-label="Курс для образцов">${courses.map((c, i) => `<button data-sample="${i}" aria-pressed="${i === current}">${c.name}</button>`).join('')}</div>`}</div>
 <div id="sampleSet" aria-live="polite">${samplePair(current)}</div></div></section>`;
}
const detail = () => `
<section id="program" class="wrap block">
<div class="heading"><h2>Программа курса</h2>${action('Сравнить курсы', 'compare')}</div>
${
  course.pending
    ? `<div class="pendingProgram"><p class="large">Скоро будет</p><p>Оставьте контакт, если хотите узнать о выходе программы.</p>${action('Узнать о старте', 'question' + page, 'primary')}</div></section>`
    : `<div class="split program">
<div><p class="large">${course.title}</p><p>${course.audience}</p><p>${workshops[page].goal}</p><strong class="cost">${hours(course)} · ${price(course)}</strong>
${action('Записаться на курс', 'signup', 'primary')}</div>
<div><button class="link expandAll" data-cmd="expand" aria-expanded="false">Раскрыть все занятия</button>${course.lessons.map(([title, desc], i) => `<details ${!i ? 'open' : ''}><summary><small>0${i + 1}</small> ${title} ${icon('plus')}</summary><p>${desc}</p><p class="theory">${workshops[page].theory[i]}</p><p class="practice"><b>Пример задания</b>${workshops[page].topics[i][0]}</p><p class="result"><b>Что получится</b>${workshops[page].topics[i][1]}</p></details>`).join('')}</div>
</div></section>
<section class="dark"><div class="wrap block">
<div class="split"><h2>На практике</h2><div><p class="large">${course.guide}</p><p>${course.task}</p></div></div>
<div class="case split"><div><div class="eyebrow">✳ Новогодняя смена</div><h3>${workshops[page].seasonal}</h3></div><div><p>${workshops[page].challenge}</p><details><summary>Как разобрать задачу ${icon('plus')}</summary><p>${workshops[page].debrief}</p></details></div></div></div></section>`
}
${lessonOverview()}
<section class="wrap block"><div class="heading"><h2>К первой смене</h2></div>
<div class="grid trio">${storyCards(stories, 'story')[page]}
${storyCards(articles, 'article')[page]}
<button class="story" data-open="job${page}"><span>Вакансии</span><strong>${course.role} ${icon('up')}</strong></button></div>
</section>
${samples()}
${
  course.pending
    ? ''
    : `<section class="partners dark"><div class="wrap block"><h2>${course.title}</h2>
<p class="large">Москва · ${hours(course)} · ${price(course)}</p>
<div class="actions">${action('Записаться', 'signup', 'primary') + action('Оплата курса', 'pay' + page, 'outline')}</div></div></section>`
}
<section class="wrap block"><div class="heading"><h2>Другие курсы</h2>${action('Сравнить программы', 'compare')}</div>
<div class="grid trio">${courses.map((c, i) => (i === page ? '' : `<a class="doc" href="${url(i)}">${c.name}</a>`)).join('')}</div></section>`;
const heroTitle = isCourse ? course.name : 'Академия<br><span>ресторанных</span><br>профессий';
const heading = isCourse
  ? course.lead
  : 'Попробуйте себя за стойкой, на кухне или в зале. Начать можно без опыта. Очные занятия в Москве.';
const footer = `<footer class="dark"><div class="wrap"><div class="footerTop">${logo}<a class="round" href="#home" aria-label="Наверх">${icon('arrow', 'vertical')}</a></div>
<div class="footNav">${links(Object.keys(sections))}${ext(cabinet, 'Кабинет участника')}</div><div class="footerBottom"><span>© Шейк&amp;Ворк · Москва, 2026</span></div></div></footer>`;
const sceneName = isCourse ? course.id : 'counter';
const scene = `<div class="actionScene" aria-hidden="true"><img alt="" decoding="async" fetchpriority="high"></div>`;
const snowfall = `<div class="snowfall" aria-hidden="true">${Array.from(
  { length: 34 },
  (_, i) =>
    `<i style="left:${(i * 53 + 7) % 100}%;width:${2 + (i % 4)}px;animation-delay:-${((i * 29) % 101) / 5}s;animation-duration:${9 + (i % 9)}s"></i>`,
).join('')}</div>`;
$('#app').innerHTML = `
<a class="skip" href="#main">К содержанию</a>
${isCourse ? scene : ''}
<header><div class="wrap top">${logo}
<nav aria-label="Основное меню">${group('courses', courseLinks)}${group('school', links(['studio', 'lessons', 'experts', 'stories', 'certificate', 'blog', 'faq', 'docs']))}${links(['reviews', 'partners', 'jobs', 'contacts'])}</nav>
<div class="tools">${course.pending ? action('Узнать о старте', 'question' + page, 'outline') : action('Записаться', 'signup', 'outline')}<button class="hamb" aria-haspopup="dialog" aria-controls="panel" aria-label="Все разделы" data-open="menu">${icon('menu')}</button></div>
</div></header>

<main id="main" tabindex="-1">
<section id="home" class="hero ${isCourse ? 'courseHero' : ''}">
${isCourse ? '' : scene}
<div class="festive" aria-hidden="true"></div>${snowfall}
<div class="wrap heroInner"><div class="intro">
<div class="tag">${icon('snow', 'snowflake')}${isCourse ? `<a href="${home}#courses">Все курсы</a> <b></b> Москва ${!page ? '· 18+' : ''}` : `Очные мастер-классы`}</div>
<h1>${heroTitle}</h1></div><div class="heroCopy">
<p>${heading}</p>${isCourse ? `<div class="heroInfo">${hours(course)}${course.pending ? '' : ' · ' + course.price}</div>` : ''}
<div class="actions"><a class="primary" href="${isCourse ? '#program' : '#courses'}">${isCourse ? 'Программа курса' : 'Выбрать курс'} ${icon('arrow', 'diagonal')}</a>
</div>${isCourse ? '' : `<a class="holidayGift" href="#certificate">${icon('gift')} Подарить курс на Новый год</a>`}</div></div>
</section>
${
  isCourse
    ? '<div class="reading">' + detail() + '</div>' + '</main>' + footer
    : `
<section class="wrap block" id="courses">
<div class="heading"><h2>Выберите курс</h2>${action('Сравнить программы', 'compare')}</div>
<div class="grid">${courses.map((c, i) => `<a class="poster" href="${url(i)}"><strong>${c.name} ${icon('up')}</strong><span>${c.pending ? 'Скоро будет' : workshops[i].summary}</span>${c.pending ? '' : `<b>${hours(c)} · ${c.price}</b>`}</a>`).join('')}</div></section>
${lessonOverview()}
<section id="school" class="dark"><div class="wrap block">
<div class="split"><div><h2>Как проходят занятия</h2><p class="large">В «Шейк&amp;Ворк» можно ошибиться, спросить и попробовать ещё раз.</p>
</div><div id="studio"><p>У каждой встречи есть задача на два часа. Например, принять заказ у компании, которая спешит в театр. Сначала наставник показывает, что спросить у гостей и как узнать время подачи на кухне.</p>
<p>Дальше вы работаете в парах. Один играет гостя, другой ведёт стол. Потом меняетесь ролями. Сразу видно, какую деталь вы забыли уточнить и когда гостю пришлось ждать.</p>
<p>В конце вместе разбираете одну сложную ситуацию и повторяете её с новой вводной. На этот раз один гость просит отдельный счёт, а другому нужно забрать заказ с собой.</p></div>
</div>
<div class="heading subhead" id="experts"><h2>Кто ведёт занятия</h2><span>Бармен и официант</span></div>
<div class="split">${courses
        .slice(0, 2)
        .map(
          (c, i) =>
            `<article><h3>${c.guide}</h3><p>${c.task}</p><a class="link" href="${url(i)}#program">Программа ${icon('arrow')}</a></article>`,
        )
        .join('')}</div></div></section>
<section id="stories" class="wrap block"><div class="heading"><h2>Истории со смены</h2><span>Ситуации для разбора на занятиях</span></div><div class="grid">${storyCards(stories, 'story').join('')}</div></section>

<section id="reviews" class="color"><div class="wrap block split"><div><h2>Отзывы</h2><p>Пока здесь 18 примеров. Тексты и даты вымышлены. Если вы уже были на занятии, поделитесь своим опытом.</p><div class="actions">${action('Все отзывы', 'archive', 'outline')}${action('Оставить отзыв', 'review', 'link')}</div></div>
<div><div id="quote" aria-live="polite"></div><div class="pager">${round('backReview', 'Предыдущий отзыв', 'arrow', 'reverse')}${round('nextReview', 'Следующий отзыв', 'arrow')}<span id="reviewIndex"></span></div></div></div></section>
${samples()}
<section id="partners" class="partners dark"><div class="wrap block"><h2>Пригласите стажёров</h2><p>Рестораны, кофейни, бары и ночные клубы Москвы могут пригласить участников на практику и предложить первую смену.</p>
<div class="venues">${partners.map(([name, ...list]) => `<div><span>${name}</span>${list.map((n) => `<strong>${n}</strong>`).join('')}</div>`).join('')}</div>

${action('Предложить сотрудничество', 'partner', 'outline')}</div></section>
<section class="wrap block" id="jobs"><div class="heading"><h2>Вакансии</h2><span>Где искать первую работу в Москве</span></div>
${courses.map((c, i) => `<details><summary>${icon(c.icon)} ${c.role} ${icon('plus')}</summary><p><strong>${c.workplace}.</strong> ${c.duty}</p>${ext(c.jobs, i ? 'Открыть вакансии на hh.ru' : 'Открыть вакансии в Telegram')}</details>`).join('')}</section>
<section class="light" id="blog"><div class="wrap block"><div class="heading"><h2>Блог академии</h2></div><div class="grid">${storyCards(articles, 'article').join('')}</div></div></section>
<section class="wrap block" id="faq"><div class="heading"><h2>Частые вопросы</h2></div>${faq.map(([q, a]) => `<details><summary>${q} ${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>
<section class="color" id="contacts"><div class="wrap block split"><div><h2>Контакты</h2><p class="large">Москва · Очные мастер-классы</p><p>Уточните расписание, адрес студии для вашего курса и наличие мест в группе.</p>${action('Записаться', 'signup', 'primary')}</div>
<div class="contactlist">${ext(bot, 'Бот академии в Telegram', 'doc')}${ext(cabinet, 'Кабинет участника', 'doc')}${action('Задать вопрос', 'question', 'doc')}${action('Оплата курса', 'pay' + selected, 'doc')}${action('Предложить сотрудничество', 'partner', 'doc')}</div></div></section>
<section class="wrap block" id="docs"><div class="heading"><h2>Документы</h2></div><p>Запросите у координатора документы, которые хотите изучить до записи.</p><div class="documentList">${docLinks}</div></section>
</main>
${footer}`
}`;
