import {
  courses,
  workshops,
  reviewSamples,
  stories,
  articles,
  docs,
  partners,
  faq,
  hosts,
} from './content.js';
import {
  cabinet,
  bot,
  icon,
  action,
  ext,
  url,
  price,
  hours,
  sections,
  round,
  pageContext,
  reviewMarkup,
} from './src/shared.js';
import { samplePair } from './src/samples.js';
const storyCards = (source, id) =>
  source.map(
    ([, title, desc], i) =>
      `<button class="story" aria-haspopup="dialog" data-open="${id}${i}"><span>${id === 'story' ? courses[i].name : title}</span><strong>${id === 'story' ? title : desc}</strong></button>`,
  );
const docLinks = docs.map((title, i) => action(title, 'doc' + i, 'doc')).join('');
function lessonOverview({ isCourse, page, course }) {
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
 <img src="cast/${h.image}.webp" width="${i ? 880 : 680}" height="500" loading="lazy" decoding="async" alt="${h.name} в кадре из урока">
 <div class="castText"><div class="castMeta">${courses[i].name} · ${h.count}</div>
 <h3>${h.name}</h3><strong>${h.role}</strong>
 <p>${h.intro}</p><ul>${h.topics.map((t) => `<li>${t}</li>`).join('')}</ul>
 </div></article>`;
         })
         .join('')}</div>`
 }</div></section>`;
}
function samples({ selected: current, isCourse, course }) {
  return `<section id="certificate" class="samples"><div class="wrap block">
 <div class="heading"><h2>Сертификаты</h2>${isCourse ? `<span>${course.name} · Образцы</span>` : `<div class="sampleChoices" role="group" aria-label="Курс для образцов">${courses.map((c, i) => `<button data-sample="${i}" aria-pressed="${i === current}">${c.name}</button>`).join('')}</div>`}</div>
 <div id="sampleSet" aria-live="polite">${samplePair(current)}</div></div></section>`;
}
function courseBody(context) {
  const { course, page } = context;
  return `
<section id="program" class="wrap block">
<div class="heading"><h2>Программа курса</h2>${action('Сравнить курсы', 'compare')}</div>
${
  course.pending
    ? `<div class="pendingProgram"><p class="large">Скоро будет</p><p>Оставьте контакт, если хотите узнать о выходе программы.</p>${action('Узнать о старте', 'question' + page, 'primary')}</div></section>`
    : `<div class="split program">
<div class="programIntro"><p class="large">${course.title}</p><p>${course.audience}</p><p>${workshops[page].goal}</p><strong class="cost">${hours(course)} · ${price(course)}</strong>
${action('Записаться на курс', 'signup', 'primary')}</div>
<div class="lessonList"><button class="link expandAll" aria-controls="classList" data-cmd="expand" aria-expanded="false">Раскрыть все занятия</button><div id="classList">${course.lessons.map(([title, desc], i) => `<details ${!i ? 'open' : ''}><summary><small>0${i + 1}</small> <span>${title}</span> ${icon('plus')}</summary><p>${desc}</p><p class="theory">${workshops[page].theory[i]}</p><p class="practice"><b>Пример задания</b>${workshops[page].topics[i][0]}</p><p class="result"><b>Что получится</b>${workshops[page].topics[i][1]}</p></details>`).join('')}</div></div>
</div></section>
<section class="dark"><div class="wrap block">
<div class="split"><h2>На практике</h2><div><p class="large">${course.guide}</p><p>${course.task}</p></div></div>
<div class="case split"><div><div class="eyebrow">✳ Новогодняя смена</div><h3>${workshops[page].seasonal}</h3></div><div><p>${workshops[page].challenge}</p><details><summary>Как разобрать задачу ${icon('plus')}</summary><p>${workshops[page].debrief}</p></details></div></div></div></section>`
}
${lessonOverview(context)}
<section class="wrap block"><div class="heading"><h2>К первой смене</h2></div>
<div class="grid trio">${storyCards(stories, 'story')[page]}
${storyCards(articles, 'article')[page]}
<button class="story" aria-haspopup="dialog" data-open="job${page}"><span>Вакансии</span><strong>${course.role}</strong></button></div>
</section>
${samples(context)}
${
  course.pending
    ? ''
    : `<section class="partners dark"><div class="wrap block"><h2>${course.title.replace('-', '-<wbr>')}</h2>
<p class="large">Москва · ${hours(course)} · ${price(course)}</p>
<div class="actions">${action('Записаться', 'signup', 'primary') + action('Оплата курса', 'pay' + page, 'outline')}</div></div></section>`
}
<section class="wrap block"><div class="heading"><h2>Другие курсы</h2>${action('Сравнить программы', 'compare')}</div>
<div class="grid trio">${courses.map((c, i) => (i === page ? '' : `<a class="doc" href="${url(i)}">${c.name}</a>`)).join('')}</div></section>`;
}
function homeBody(context) {
  const { selected } = context;
  return `<section class="wrap block" id="courses">
<div class="heading"><h2>Выберите курс</h2>${action('Сравнить программы', 'compare')}</div>
<div class="grid">${courses.map((c, i) => `<a class="poster" href="${url(i)}"><strong>${c.name}</strong><span>${c.pending ? c.overview : workshops[i].summary}</span><b>${c.pending ? 'Скоро будет' : hours(c) + ' · ' + c.price}</b></a>`).join('')}</div></section>
${lessonOverview(context)}
<section id="school" class="dark"><div class="wrap block">
<div class="split"><div><h2>Как проходят занятия</h2><p class="large">В «Шейк&amp;Ворк» можно ошибиться, спросить и попробовать ещё раз.</p>
</div><div id="studio"><p>У каждой встречи есть задача на два часа. Например, принять заказ у компании, которая спешит в театр. Сначала наставник показывает, что спросить у гостей и как узнать время подачи на кухне.</p>
<p>Дальше вы работаете в парах. Один играет гостя, другой ведёт стол. Потом меняетесь ролями. Сразу видно, какую деталь вы забыли уточнить и когда гостю пришлось ждать.</p>
<p>В конце вместе разбираете одну сложную ситуацию и повторяете её с новой вводной. На этот раз один гость просит отдельный счёт, а другому нужно забрать заказ с собой.</p></div>
</div>
<div class="heading subhead" id="experts"><h2>Кто ведёт занятия</h2><span>Бармен и официант</span></div>
<div class="split mentors">${courses
    .slice(0, 2)
    .map(
      (c, i) =>
        `<article><h3>${icon(c.icon)} ${c.guide}</h3><p>${c.task}</p><a class="link" href="${url(i)}#program">Программа курса</a></article>`,
    )
    .join('')}</div></div></section>
<section id="stories" class="wrap block"><div class="heading"><h2>Истории со смены</h2><span>Ситуации для разбора на занятиях</span></div><div class="grid">${storyCards(stories, 'story').join('')}</div></section>

<section id="reviews" aria-label="Отзывы участников" class="color"><div class="wrap block split"><div><h2>Отзывы</h2><p>Что запомнилось на занятиях? Расскажите, что получилось сразу и что пришлось отрабатывать несколько раз.</p><div class="actions">${action('Все отзывы', 'archive', 'outline')}${action('Оставить отзыв', 'review', 'link')}</div></div>
<div><div id="quote" aria-live="polite" aria-atomic="true">${reviewMarkup(reviewSamples[0])}</div><div class="pager">${round('backReview', 'Предыдущий отзыв', 'arrow', 'reverse')}${round('nextReview', 'Следующий отзыв', 'arrow')}<span id="reviewIndex">1 / ${reviewSamples.length}</span></div></div></div></section>
${samples(context)}
<section id="partners" class="partners dark"><div class="wrap block"><h2>Пригласите стажёров</h2><p>Рестораны, кофейни, бары и ночные клубы Москвы могут пригласить участников на практику и предложить первую смену.</p>
<div class="venues">${partners.map(([name, ...list]) => `<div><span>${name}</span>${list.map((n) => `<strong>${n}</strong>`).join('')}</div>`).join('')}</div>

${action('Предложить сотрудничество', 'partner', 'outline')}</div></section>
<section class="wrap block" id="jobs"><div class="heading"><h2>Вакансии</h2><span>Где искать первую работу в Москве</span></div>
${courses.map((c, i) => `<details><summary>${icon(c.icon)} <span>${c.role}</span> ${icon('plus')}</summary><p><strong>${c.workplace}.</strong> ${c.duty}</p>${ext(c.jobs, i ? 'Открыть вакансии на hh.ru' : 'Открыть вакансии в Telegram')}</details>`).join('')}</section>
<section class="light" id="blog"><div class="wrap block"><div class="heading"><h2>Блог академии</h2></div><div class="grid">${storyCards(articles, 'article').join('')}</div></div></section>
<section class="wrap block" id="faq"><div class="heading"><h2>Частые вопросы</h2></div>${faq.map(([q, a]) => `<details><summary><span>${q}</span> ${icon('plus')}</summary><p>${a}</p></details>`).join('')}</section>
<section class="color" id="contacts"><div class="wrap block split"><div><h2>Контакты</h2><p class="large">Очные мастер-классы в Москве</p><p>Уточните расписание, адрес студии для вашего курса и наличие мест в группе.</p>${action('Записаться', 'signup', 'primary')}</div>
<div class="contactlist">${ext(bot, 'Бот академии в Telegram', 'doc')}${ext(cabinet, 'Кабинет участника', 'doc')}${action('Задать вопрос', 'question', 'doc')}${action('Оплата курса', 'pay' + selected, 'doc')}${action('Предложить сотрудничество', 'partner', 'doc')}</div></div></section>
<section class="wrap block" id="docs"><div class="heading"><h2>Документы</h2></div><p>Запросите у координатора документы, которые хотите изучить до записи.</p><div class="documentList">${docLinks}</div></section>
`;
}
export function renderPage(page) {
  const context = pageContext(page);
  const { isCourse, home, course, links } = context;
  const logo = `<a class="logo" href="${home || '#home'}" title="На главную">Шейк<b>&amp;</b>Ворк<span>Академия</span></a>`;
  const group = (key, content) =>
    `<div class="group"><button aria-expanded="false" aria-controls="nav-${key}">${sections[key]} ${icon('down')}</button><div class="fold" id="nav-${key}"><a href="${home}#${key}">${key === 'courses' ? 'Все курсы' : 'Об академии'}</a>${content}</div></div>`;
  const courseLinks = courses.map((c, i) => '<a href="' + url(i) + '">' + c.name + '</a>').join('');
  const heroTitle = isCourse ? course.name : 'Академия<br><span>ресторанных</span><br>профессий';
  const heading = isCourse
    ? course.lead
    : 'Попробуйте себя за стойкой, на кухне или в зале. Начать можно без опыта. Очные занятия в Москве.';
  const footer = `<footer class="dark"><div class="wrap"><div class="footerTop">${logo}<a class="round" href="#home" aria-label="Наверх">${icon('arrow', 'vertical')}</a></div>
<div class="footNav" role="navigation" aria-label="Все разделы">${links(Object.keys(sections))}${ext(cabinet, 'Кабинет участника')}</div><div class="footerBottom"><span>© Шейк&amp;Ворк · Москва, 2026</span></div></div></footer>`;
  const sceneName = isCourse ? course.id : 'counter';

  const scene = `<div class="actionScene" data-scene="${sceneName}" aria-hidden="true">
<picture><source media="(max-width: 700px), (max-height: 500px) and (max-width: 950px)" srcset="motion/${sceneName}-small.webp">
<img src="motion/${sceneName}.webp" alt="" fetchpriority="high"></picture>
<video muted playsinline loop preload="none" tabindex="-1" disablepictureinpicture></video>
</div>`;
  const snowfall = `<div class="snowfall" aria-hidden="true">${Array.from(
    { length: 34 },
    (_, i) =>
      `<i style="left:${(i * 53 + 7) % 100}%;width:${2 + (i % 4)}px;animation-delay:-${((i * 29) % 101) / 5}s;animation-duration:${9 + (i % 9)}s"></i>`,
  ).join('')}</div>`;

  return `<div id="app"><a class="skip" href="#main">К содержанию</a>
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
<div class="tag">${icon('snow', 'snowflake')}${isCourse ? `<a href="${home}#courses">Все курсы</a> <b aria-hidden="true"></b> Москва ${!page ? '· 18+' : ''}` : `Очные мастер-классы`}</div>
<h1>${heroTitle}</h1></div><div class="heroCopy">
<p>${heading}</p>${isCourse ? `<div class="heroInfo">${hours(course)}${course.pending ? '' : ' · ' + course.price}</div>` : ''}
<div class="actions"><a class="primary" href="${isCourse ? '#program' : '#courses'}">${isCourse ? 'Программа курса' : 'Выбрать курс'}</a>
</div>${isCourse ? '' : `<a class="holidayGift" href="#certificate">${icon('gift')} Подарить курс на Новый год</a>`}</div></div>
</section>

${isCourse ? `<div class="reading">${courseBody(context)}</div>` : homeBody(context)}
</main>
${footer}</div>
<dialog id="panel" aria-labelledby="modal-title"></dialog>`;
}
