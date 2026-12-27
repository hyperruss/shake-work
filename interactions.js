import { courses, reviewSamples, articles, stories, docs } from './content.js';
import {
  cabinet,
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
} from './src/shared.js';
import { attachForms, titles, form, choose } from './src/forms.js';
import { samplePair } from './src/samples.js';
import { attachScene } from './src/scene.js';
const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];

const { course, page, isCourse, home, links, selected } = pageContext(
  Number(document.documentElement.dataset.page),
);
const panel = $('#panel');
attachScene();
const edit = attachForms(panel, show);
function chooseSample(n) {
  $$('[data-sample]').forEach((button) =>
    button.setAttribute('aria-pressed', String(Number(button.dataset.sample) === n)),
  );
  $('#sampleSet').innerHTML = samplePair(n);
}
if (!isCourse) {
  const requested = new URLSearchParams(location.search).get('course');
  const index = courses.findIndex((item) => item.id === requested);
  if (index >= 0 || location.protocol === 'file:') chooseSample(Math.max(0, index));
  $('.sampleChoices').addEventListener('click', (event) => {
    const button = event.target.closest('[data-sample]');
    if (button && button.getAttribute('aria-pressed') !== 'true')
      chooseSample(Number(button.dataset.sample));
  });
} else if (location.protocol === 'file:') chooseSample(selected);
let reviewNo = 0;
function showReview(step = 0) {
  if (!$('#quote')) return;
  const size = reviewSamples.length;
  reviewNo = (reviewNo + step + size) % size;
  const entry = reviewSamples[reviewNo];
  $('#quote').innerHTML = reviewMarkup(entry);
  $('#reviewIndex').textContent = reviewNo + 1 + ' / ' + size;
}

let solid;
function onScroll() {
  const scrolled = scrollY > 35;
  if (solid === scrolled) return;
  solid = scrolled;
  $('header').classList.toggle('solid', solid);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
function show(title, html, variant = '') {
  panel.className = variant;
  panel.innerHTML = `<div class="panelBar">${round('close', 'Закрыть', 'close', 'close')}</div><div class="inside"><h2 id="modal-title">${title}</h2>${html}</div>`;
  if (!panel.open) panel.showModal();
  panel.scrollTop = 0;
  $('.close').focus({ preventScroll: true });
}

function openView(target) {
  const kind = target.replace(/[0-9]+$/, ''),
    n = Number(target.slice(kind.length) || selected),
    c = courses[n];

  if (titles[kind]) {
    show(kind === 'question' && c.pending ? 'Узнать о старте' : titles[kind], form(kind, n));
    if (kind === 'question' && c.pending)
      $('textarea[name="note"]').value = 'Сообщите, пожалуйста, когда начнётся набор на курс.';
    return;
  }
  if (kind === 'menu')
    return show(
      'Меню',
      `<div class="menuCourses">${courses.map((c, i) => `<a href="${url(i)}">${c.name}</a>`).join('')}</div>
 <div class="menuList"><a href="${home}#home">Главная</a>${links(Object.keys(sections))}</div><div class="menuList">${ext(cabinet, 'Кабинет участника')}${action('Оплата курса', 'pay' + selected)}</div>
 <div class="actions">${course.pending ? action('Узнать о старте', 'question' + page, 'primary') : action('Записаться', 'signup', 'primary')}</div>`,
      'menuPanel',
    );
  if (kind === 'compare')
    return show(
      'Сравнить курсы',
      courses
        .map(
          (item, i) =>
            `<a class="doc" href="${url(i)}"><span>${item.name}<small>${hours(item)}</small></span><span>${price(item)}</span></a>`,
        )
        .join(''),
    );
  if (kind === 'job')
    return show(c.role, `<h3>${c.workplace}</h3><p>${c.duty}</p>${ext(c.jobs, 'Посмотреть вакансии')}`);
  if (kind === 'story' || kind === 'article') {
    const article = kind === 'article',
      data = article ? articles[n] : stories[n];
    return show(
      article ? data[2] : data[1],
      (article ? data[3].map(([t, d]) => `<h3>${t}</h3><p>${d}</p>`).join('') : `<p>${data[2]}</p>`) +
        `<a class="link" href="${isCourse ? '#program' : url(n) + '#program'}">Программа курса</a>`,
    );
  }
  if (kind === 'archive')
    return show(
      'Отзывы участников',
      `<div class="switches">${['Все', ...new Set(reviewSamples.map(([date]) => date.slice(0, 4)))].map((year, i) => `<button data-period="${i ? year : ''}" aria-pressed="${!i}">${year}</button>`).join('')}</div>${reviewSamples.map((item) => `<article class="reviewCard" data-year="${item[0].slice(0, 4)}">${reviewLabel(item)}<p>${item[2]}</p></article>`).join('')}`,
    );

  if (kind === 'doc') {
    show(
      docs[n],
      `<p>Координатор пришлёт актуальную версию по запросу. Укажите, как с вами связаться.</p>${action('Запросить документ', 'askdoc' + n, 'primary')}`,
    );
    return;
  }
  if (kind === 'askdoc') {
    show(docs[n], form('question', selected));
    $('textarea[name="note"]').value = 'Пришлите, пожалуйста, документ «' + docs[n] + '».';
    return;
  }
  if (kind === 'terms') {
    show('Условия оплаты', form('question', n));
    $('textarea[name="note"]').value =
      'Подскажите, пожалуйста, дату старта ближайшей группы и условия оплаты курса.';
    return;
  }
  if (kind === 'present') {
    show('Подарить курс', form('question', n));
    $('textarea[name="note"]').value =
      'Хочу оформить подарочный сертификат. Подскажите, как это сделать?';
    return;
  }
  if (kind === 'pay' && c.pending)
    return show(
      c.name,
      choose(n, 'pay') + '<p>Скоро будет</p>' + action('Узнать о старте', 'question' + n, 'primary'),
    );
  if (kind === 'pay')
    return show(
      'Оплата курса',
      choose(n, 'pay') +
        `<p>Москва · ${hours(c)}</p><strong class="cost">${price(c)}</strong><p>Уточните дату старта группы и запросите у координатора договор и условия оплаты.</p>${action('Запросить условия', 'terms' + n, 'primary')}<div class="actions">${action('Оферта', 'doc1')}${action('Возврат', 'doc2')}</div>`,
    );
}
panel.addEventListener('change', (e) => {
  if (e.target.name === 'pay') {
    openView('pay' + e.target.value);
    panel.querySelector('[name="pay"]').focus({ preventScroll: true });
  }
});

panel.addEventListener('close', () => {
  if (panel.open) return;
  panel.replaceChildren();
});
panel.addEventListener('click', (e) => {
  if (e.target !== panel) return;
  const r = panel.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)
    panel.close();
});
function dropdown(button) {
  $$('.group button').forEach((el) =>
    el.setAttribute(
      'aria-expanded',
      el === button && el.getAttribute('aria-expanded') !== 'true' ? 'true' : 'false',
    ),
  );
}
document.addEventListener('click', async (e) => {
  const button = e.target.closest('button'),
    link = e.target.closest('a');
  dropdown(e.target.closest('.group>button'));
  if (link && panel.open && !link.target && !link.download) {
    panel.close();
    if (link.getAttribute('href').startsWith('#')) {
      const target = document.getElementById(link.hash.slice(1));
      if (target) {
        target.setAttribute('tabindex', '-1');
        target.focus({ preventScroll: true });
      }
    }
  }
  if (!button) return;
  const { open, cmd } = button.dataset;
  if (open === 'edit') return edit();
  if (open === 'copy') {
    const box = $('#draft');
    box.select();
    try {
      await navigator.clipboard.writeText(box.value);
      button.textContent = 'Скопировано';
    } catch {
      button.textContent = document.execCommand('copy') ? 'Скопировано' : 'Выделено для копирования';
    }
    return;
  }
  if (open) openView(open);
  if (cmd === 'close') panel.close();
  if (cmd === 'expand') {
    const expand = !lessons.every((el) => el.open);
    lessons.forEach((el) => (el.open = expand));
    syncLessons();
  }
  if (button.hasAttribute('data-period')) {
    $$('[data-period]').forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    $$('[data-year]').forEach(
      (b) => (b.hidden = !!button.dataset.period && b.dataset.year !== button.dataset.period),
    );
  }
  if (cmd === 'backReview' || cmd === 'nextReview') showReview(cmd === 'backReview' ? -1 : 1);
});

const lessons = $$('.program details');
function syncLessons() {
  const expanded = lessons.every((el) => el.open);
  const control = $('.expandAll');
  control.setAttribute('aria-expanded', String(expanded));
  control.textContent = expanded ? 'Свернуть все занятия' : 'Раскрыть все занятия';
}
lessons.forEach((el) => el.addEventListener('toggle', syncLessons));
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    const current = $('.group button[aria-expanded=true]');
    dropdown();
    current?.focus();
  }
});
document.addEventListener('focusin', (e) => {
  const current = $('.group button[aria-expanded=true]');
  if (current && !current.parentElement.contains(e.target)) dropdown();
});
if (location.hash) {
  const hash = location.hash.slice(1);
  document.fonts.ready.then(() =>
    requestAnimationFrame(() => {
      if (location.hash.slice(1) === hash)
        document.getElementById(hash)?.scrollIntoView({ behavior: 'instant' });
    }),
  );
}
