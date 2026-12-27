import { courses } from './content.js';
const seals = courses.map((c) => c.title);
const brandBook = '<span class="bBrand">Шейк<b>&amp;</b>Ворк</span>';
const fileFor = (n, gift) => 'booklets/orange-' + courses[n].id + (gift ? '-gift' : '') + '.pdf';
// Браузеры могут игнорировать download между локальными файлами.
function pdfLink(n, gift, className) {
  const local = typeof location !== 'undefined' && location.protocol === 'file:';
  const attrs = local ? 'target="_blank" rel="noopener"' : 'download';
  const label = local ? 'Открыть PDF' : 'Скачать PDF';
  return `<a class="${className}" href="${fileFor(n, gift)}" ${attrs}>${label}</a>`;
}
const viewFor = (n, gift) => (gift ? 'gift' : 'certificate') + '.html?course=' + courses[n].id;
const bookCopy = [
  [
    'За стойкой',
    'Каждый коктейль начинается с вопроса о вкусе. Прислушайтесь к гостю, выберите основу и найдите свой баланс.',
    'Научитесь читать рецепты и собирать коктейли. Попробуйте разные сочетания и придумайте свой напиток.',
    'Свой ритм.\nСвой рецепт.',
    [
      'Инвентарь и организация бара',
      'Крепкие напитки и сочетания',
      'Классические коктейли',
      'Сиропы, настои и свой рецепт',
      'Общение с гостем в час пик',
    ],
  ],
  [
    'В зале',
    'Хорошую подачу замечают по мелочам. Приборы уже на столе, горячее подано вовремя, а гостю удобно задать вопрос.',
    'Попробуйте провести стол от знакомства с гостями до расчёта. Разберитесь в меню и поработайте в паре с коллегой.',
    'Внимание\nк деталям.',
    [
      'Устройство ресторана',
      'Меню и винная карта',
      'Работа с заказом и кассой',
      'Диалог с гостем',
      'Сервировка и порядок подачи',
    ],
  ],
  [
    'На кухне',
    'У каждого повара есть блюдо, с которого всё началось. Запишите его название и сохраните эту страницу на память.',
    'Желаю найти свой вкус, попробовать новые сочетания и приготовить блюдо, которое захочется повторить.',
    'Дело\nво вкусе.',
    [],
  ],
  [
    'У входа',
    'Знакомство с рестораном начинается у двери. Иногда достаточно встретить человека по имени, чтобы он почувствовал себя своим.',
    'Пусть каждое знакомство начинается с улыбки. Желаю легко находить общий язык с самыми разными людьми.',
    'Всё начинается\nс приветствия.',
    [],
  ],
];
let bookId = 0;
function engraving(n) {
  const id = 'art' + ++bookId,
    steel = `url(#${id}s)`,
    shine = `url(#${id}l)`;
  const star = (x, y, r) =>
    `<path fill="var(--cream)" transform="translate(${x} ${y}) scale(${r / 25})" d="M0 -25Q2 -2 23 0Q2 2 0 25Q-2 2 -23 0Q-2 -2 0 -25"/>`;
  const citrus = `<g transform="translate(303 273) rotate(-17)"><circle r="65" fill="#ff932b" stroke="#1b1512" stroke-width="4"/><circle r="57" fill="#ffecc6"/>${Array.from({ length: 10 }, (_, i) => `<path transform="rotate(${i * 36})" d="M5 4L51 3Q51 17 42 27Z" fill="${i % 2 ? '#ff8b17' : '#ed590c'}"/>`).join('')}</g>`;
  const bell = `<g fill="${steel}" stroke="#271e19" stroke-width="3"><rect x="187" y="106" width="26" height="48"/><rect x="168" y="98" width="64" height="14" rx="7"/><path d="M65 269C65 90 335 90 335 269Z" fill="${shine}"/><path d="M76 246C78 198 127 158 151 158Q110 183 97 246Z" fill="white" opacity=".8" stroke="none"/><rect x="55" y="256" width="290" height="21" rx="9"/><rect x="42" y="277" width="316" height="20" rx="8" fill="#282527"/><rect x="32" y="293" width="336" height="13" rx="6"/></g>`;
  const shapes = [
    `<g transform="rotate(21 200 200)" fill="${steel}" stroke="#221c19" stroke-width="3"><rect x="146" y="16" width="98" height="70" rx="16"/>${[30, 42, 54, 66].map((y) => `<path d="M146 ${y}h98" stroke-width="2"/>`).join('')}<path d="M101 146Q103 92 143 78H246Q288 91 291 146Z"/><path d="M107 154L131 362Q135 385 261 362L285 154Z"/><rect x="98" y="135" width="196" height="25" rx="6"/><path d="M116 174L139 350M278 174L254 350" stroke="white" stroke-width="3"/></g>${citrus}
 <g transform="translate(89 143) rotate(-21)" stroke="white" fill="#ace1ee99" stroke-width="3"><rect x="-32" y="-32" width="64" height="64" rx="10"/><path d="M-25 -22L15 -22L22 -14M-23 -16L-23 13" fill="none"/></g>`,
    `<g transform="rotate(-10 200 218)" stroke="#251d17" stroke-width="3" fill="${steel}"><path d="M98 324Q161 312 195 284L265 263L310 277L233 322L178 374Z" fill="var(--cream)"/><path d="M65 243C67 67 334 67 336 243Z" fill="${shine}"/><ellipse cx="200" cy="106" rx="23" ry="15"/><path d="M88 225Q94 154 162 133Q124 149 110 225Z" fill="#fff" stroke="none"/><rect x="58" y="229" width="286" height="21" rx="8"/><path d="M7 251H393L348 277H54Z"/><path d="M51 270H350" stroke="#fff"/><path d="M160 326L121 358M179 335L152 366"/></g><path d="M302 103q29 -18 15 -43m22 63q28 -10 26 -41" stroke="var(--cream)" fill="none" stroke-width="6" stroke-linecap="round"/>`,
    `<g transform="rotate(-26 200 240)" stroke="#211914" stroke-width="4"><rect x="208" y="242" width="195" height="29" rx="14" fill="${steel}"/><path d="M15 196L46 282C68 326 207 326 236 282L272 195" fill="${steel}"/><ellipse cx="143" cy="196" rx="129" ry="46" fill="#252222" stroke="#faf0dc" stroke-width="8"/><path d="M45 195Q150 131 241 202" fill="none" stroke="#6b6864"/></g>
 <g fill="#e63c19" stroke="#391c0c" stroke-width="3"><circle cx="142" cy="143" r="31"/><circle cx="240" cy="75" r="23"/><path d="M116 135l25 -3 9 -15 3 17 15 9 -21 -2 -5 15 -6 -15Z" fill="#527b32"/><path d="M193 158Q183 94 119 61Q207 60 193 158ZM216 197Q222 119 318 114Q299 184 216 197Z" fill="#95bd52"/></g><path d="M106 204Q134 158 167 190M244 206Q253 150 291 155" fill="none" stroke="#ffbb3a" stroke-width="13" stroke-linecap="round"/>`,
    `<g transform="translate(50 13) rotate(-12 135 180)"><rect x="18" y="42" width="244" height="289" rx="12" fill="#392f30" stroke="#15120f" stroke-width="4"/><rect x="28" y="33" width="227" height="287" rx="7" fill="var(--cream)" stroke="#1e1a1b" stroke-width="3"/><rect x="79" y="16" width="116" height="34" rx="12" fill="${steel}" stroke="#151413" stroke-width="3"/><path d="M54 77H213M54 98H180" stroke="#605855" stroke-width="7"/></g><g transform="translate(34 66) scale(.93)">${bell}</g><path d="M309 133l31 -46M328 155l47 -15" stroke="var(--cream)" stroke-linecap="round" stroke-width="7"/>`,
  ];
  const rays = Array.from({ length: 32 }, (_, i) => {
    let r = i % 2 ? 108 : i % 4 ? 158 : 188,
      a = (i * Math.PI) / 16;
    return 200 + r * Math.sin(a) + ',' + (200 + r * Math.cos(a));
  }).join(' ');
  return `<svg class="bPicture" viewBox="0 0 400 400" role="img" aria-label="${['Шейкер, лёд и апельсин', 'Подача блюда под клошем', 'Сковорода с овощами и зеленью', 'Журнал бронирований и звонок'][n]}"><defs>
 <linearGradient id="${id}s"><stop stop-color="#909193"/><stop offset=".14" stop-color="#fbfbfa"/><stop offset=".26" stop-color="#494548"/><stop offset=".49" stop-color="#c1bebd"/><stop offset=".69" stop-color="#fcfaf7"/><stop offset=".92" stop-color="#444243"/><stop offset="1" stop-color="#c5c7cc"/></linearGradient>
 <radialGradient id="${id}l" cx=".35" cy=".2" r=".87"><stop stop-color="#fff"/><stop offset=".35" stop-color="#c7c7c7"/><stop offset=".72" stop-color="#5a5554"/><stop offset=".95" stop-color="#ddd"/><stop offset="1" stop-color="#868686"/></radialGradient></defs>
 <polygon class="burst" points="${rays}"/>${shapes[n]}${star(60, 86, 24)}${star(352, 204, 17)}${star(92, 339, 12)}</svg>`;
}
const keepsakes = [
  'От первого точного налива до собственного коктейля. На занятиях вы работали с инвентарём, рецептами и заказами гостей.',
  'От встречи гостей до последнего счёта. На занятиях вы подбирали блюда, принимали заказы и готовили зал к работе.',
  'Какое блюдо особенно запомнилось? Сохраните здесь его название и совет, к которому захочется вернуться.',
  'Какие слова помогли гостю почувствовать себя как дома? Пусть здесь останется фраза, которую захочется повторить.',
];
function leaf(n, gift, side) {
  const [where, remark, invite, motto, topics] = bookCopy[n],
    title = courses[n].name;
  const kind = gift ? 'Подарочный сертификат' : 'Сертификат';
  const header = `<div class="bHead">${brandBook}<span>Академия ресторанных<br>профессий · Москва</span></div>`;
  const rule = (label, cls = '') => `<div class="bRule ${cls}">${label}</div>`;
  let body;
  if (side === 'front')
    body = `${header}<div class="bCoverType">${gift ? 'Подарочный' : 'О прохождении курса'}</div><div class="bTitle">Сертификат</div>${engraving(n)}<div class="bBase"><div>${title}</div><span>${bookCopy[n][0]}</span></div>`;
  if (side === 'back')
    body = `${header}<div class="bMotto">${motto.replace('\n', '<br>')}</div><div class="bQuote">${remark}</div><div class="bBottom">${gift ? 'Дата занятия согласуется с координатором академии.' : 'Шейк&Ворк · ' + title}</div>`;
  if (side === 'left')
    body = `<div class="bKicker">${title} · ${where.toLowerCase()}</div><div class="bSub">${gift ? 'Для тебя' : topics.length ? 'Практика на курсе' : 'На память'}</div>
 <div class="bText">${gift ? invite : keepsakes[n]}</div>
 ${gift ? '<div class="bWish">Моё пожелание</div>' + rule('') + rule('') + rule('') : topics.length ? `<div class="bTopics">${topics.map((t, i) => `<div><b>0${i + 1}</b>${t}</div>`).join('')}</div>` : '<div class="bWish">Заметки с курса</div>' + rule('') + rule('') + rule('')}
 <div class="bBottom">${topics.length ? '5 встреч по 2 часа' : 'Шейк&Ворк'}<span>${title}</span></div>`;
  if (side === 'right')
    body = `${header}<div class="bSub">${kind}</div><div class="bText">${gift ? 'Приглашение на курс' : 'За прохождение курса'} «${seals[n]}»</div>
 <div class="bNames">${(gift ? ['Кому', 'От кого', 'Действителен до'] : ['Фамилия', 'Имя', 'Отчество']).map((x) => rule(x)).join('')}</div>
 <div class="bSign"><div>${rule(gift ? 'Номер сертификата' : 'Итоговая работа, баллы из 100')}${rule('Дата выдачи')}</div><div class="bSeal">М. П.</div></div>
 <div class="bBottom">${gift ? 'Подпись представителя академии' : 'Подпись наставника'}<i></i></div>`;
  return `<div class="folio ${side} ${gift ? 'isGift' : 'isCourse'}"><div class="leaf">${body}</div></div>`;
}
const outside = (n, g) => `<div class="spread">${leaf(n, g, 'back')}${leaf(n, g, 'front')}</div>`;
const inside = (n, g) => `<div class="spread">${leaf(n, g, 'left')}${leaf(n, g, 'right')}</div>`;

export { fileFor, viewFor, pdfLink, leaf, inside, outside };
