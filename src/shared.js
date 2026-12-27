import { courses } from '../content.js';
const cabinet = 'https://app.barmenschool.site/login',
  bot = 'https://t.me/MBAcad_bot';
const paths = {
  gift: 'M3 9h18v4H3zM5 13v8h14v-8M12 9v12M12 9C10 0 2 3 6 8Q7 9 12 9C14 0 22 3 18 8Q17 9 12 9Z',
  snow: 'M12 1v22M9 3l3 3 3-3M9 21l3-3 3 3M2.5 6.5l19 11M3 10l4-1-1-4M18 19l-1-4 4-1M2.5 17.5l19-11M3 14l4 1-1 4M18 5l-1 4 4 1',
  chef: 'M6 14a5 5 0 1 1 2-9 5 5 0 0 1 8 0 5 5 0 1 1 2 9v7H6zM6 17h12',
  bell: 'M2 19h20M4 16h16a8 8 0 0 0-16 0ZM12 8V5m-2 0h4',
  arrow: 'M3 12h18m-8-8 8 8-8 8',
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
const action = (text, target, cls = 'link', svg = '') =>
  `<button class="${cls}" data-open="${target}" ${['copy', 'edit'].includes(target) ? '' : 'aria-haspopup="dialog"'}>${text}${svg ? icon(svg) : ''}</button>`;
const ext = (url, text, cls = 'link') =>
  `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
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
const round = (cmd, label, symbol, cls = '') =>
  `<button data-cmd="${cmd}" class="round ${cls}" aria-label="${label}">${icon(symbol)}</button>`;
const hours = (c) => (c.pending ? 'Скоро будет' : `${c.lessons.length} занятий по 2 часа`);
const dateFmt = new Intl.DateTimeFormat('ru-RU', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const reviewLabel = ([date, n]) =>
  `<strong class="quoteSample">${courses[n].name} · <time datetime="${date}">${dateFmt.format(new Date(date))}</time></strong>`;

function reviewMarkup([date, n, text]) {
  return reviewLabel([date, n]) + `<blockquote>«${text}»</blockquote>`;
}
function pageContext(page) {
  const isCourse = page >= 0;
  const selected = Math.max(0, page);
  const course = courses[selected];
  const home = isCourse ? 'index.html' : '';
  const links = (list) =>
    list
      .map(
        (id) =>
          `<a href="${['certificate', 'lessons'].includes(id) ? '' : home}#${id}">${sections[id]}</a>`,
      )
      .join('');

  return { page, isCourse, selected, course, home, links };
}
export {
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
  reviewLabel,
  reviewMarkup,
};
