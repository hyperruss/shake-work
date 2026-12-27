const panel = $('#panel');

// Для узких экранов и слабых соединений используем компактную версию.
const compactScene = matchMedia('(max-width: 700px), (max-height: 500px) and (max-width: 950px)');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)');
const frame = $('.actionScene img');
function updateScene() {
  const compact = compactScene.matches || navigator.connection?.saveData;
  const file = 'motion/' + sceneName + (compact ? '-small' : '');
  const poster = file + '.webp';
  const scene = frame.parentElement;
  scene.style.backgroundImage = `url("${poster}")`;
  if (!isCourse) scene.style.setProperty('--counter', `url("${poster}")`);
  frame.onerror = () => {
    if (frame.getAttribute('src') !== poster) frame.src = poster;
  };
  frame.src = reduceMotion.matches ? poster : file + '.gif';
}
compactScene.addEventListener('change', updateScene);
reduceMotion.addEventListener('change', updateScene);
updateScene();
$('.sampleChoices')?.addEventListener('click', (e) => {
  const button = e.target.closest('[data-sample]');
  if (!button) return;
  $$('[data-sample]').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
  $('#sampleSet').innerHTML = samplePair(Number(button.dataset.sample));
});
if (isCourse) $$('.logo').forEach((el) => (el.href = home));

let reviewNo = 0;
const dateFmt = new Intl.DateTimeFormat('ru-RU', {
  year: 'numeric',
  month: 'long',
  day: 'numeric',
  timeZone: 'UTC',
});
const reviewLabel = ([date, n]) =>
  `<strong class="quoteSample">${courses[n].name} · <time datetime="${date}">${dateFmt.format(new Date(date))}</time></strong>`;
function showReview(step = 0) {
  if (!$('#quote')) return;
  const size = reviewSamples.length;
  reviewNo = (reviewNo + step + size) % size;
  const entry = reviewSamples[reviewNo];
  $('#quote').innerHTML = reviewLabel(entry) + `<blockquote>«${entry[2]}»</blockquote>`;
  $('#reviewIndex').textContent = reviewNo + 1 + ' / ' + size;
}
showReview();
function onScroll() {
  $('header').classList.toggle('solid', scrollY > 35);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
const titles = {
  signup: 'Запись на курс',
  review: 'Оставить отзыв',
  question: 'Задать вопрос',
  partner: 'Предложить сотрудничество',
};
const choose = (n, field = 'course', activeOnly = false) =>
  `<label>Курс<select name="${field}">${courses.map((c, i) => (activeOnly && c.pending ? '' : `<option value="${i}" ${n === i ? 'selected' : ''}>${c.title}${c.pending ? ' · Скоро будет' : ''}</option>`)).join('')}</select></label>`;
function form(key, n) {
  const review = key === 'review',
    signup = key === 'signup',
    partner = key === 'partner';
  return `<form id="request" data-kind="${key}">
 ${partner ? '<label>Заведение<input name="company" autocomplete="organization" maxlength="120" required placeholder="Название и город"></label>' : choose(n, 'course', signup || review)}
 <label>Имя<input name="first" autocomplete="given-name" required minlength="2" maxlength="80" placeholder="Как к вам обращаться"></label>
 ${!review ? '<label>Телефон или Telegram<input name="contact" required minlength="5" maxlength="60" autocapitalize="off" spellcheck="false" placeholder="+7 или @username"></label>' : ''}
 ${signup ? '<label>Удобное время<select name="time"><option>Будни днём</option><option>Будни вечером</option><option>Выходные</option><option>Любое время</option></select></label>' : ''}
 <label>${review ? 'Текст отзыва' : partner ? 'Ваше предложение' : signup ? 'Комментарий' : 'Вопрос'}<textarea maxlength="1500" name="note" ${signup ? '' : 'required'} placeholder="${signup ? 'Что важно учесть при подборе группы?' : 'Напишите несколько слов'}"></textarea></label>
 <p class="notice">На следующем шаге скопируйте текст и отправьте его координатору в Telegram.</p><button class="primary" type="submit">Подготовить ${review ? 'отзыв' : signup ? 'заявку' : 'сообщение'} ${icon('arrow')}</button>
 </form>`;
}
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
    show(titles[kind], form(kind, n));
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
        `<a class="link" href="${isCourse ? '#program' : url(n)}">Программа курса ${icon('up')}</a>`,
    );
  }
  if (kind === 'archive')
    return show(
      'Отзывы участников',
      `<div class="switches">${['Все', '2026', '2025'].map((year, i) => `<button data-period="${i ? year : ''}" aria-pressed="${!i}">${year}</button>`).join('')}</div>${reviewSamples.map((item) => `<article class="reviewCard" data-year="${item[0].slice(0, 4)}">${reviewLabel(item)}<p>${item[2]}</p></article>`).join('')}`,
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
let lastForm = null;
panel.addEventListener('close', () => {
  if (panel.open) return;
  panel.replaceChildren();
  lastForm = null;
});
panel.addEventListener('click', (e) => {
  if (e.target === panel) panel.close();
});
panel.addEventListener('submit', (e) => {
  e.preventDefault();
  const form = e.target,
    fields = Object.fromEntries(new FormData(form)),
    kind = form.dataset.kind;
  for (let el of form.querySelectorAll('[required]')) {
    const value = el.value.trim();
    let bad =
      !value ||
      value.length < el.minLength ||
      (el.name === 'contact' &&
        !(
          /^@[a-zA-Z0-9_]{4,32}$/.test(el.value.trim()) ||
          (/^[+0-9() -]+$/.test(el.value) && /^\d{7,15}$/.test(el.value.replace(/\D/g, '')))
        ));
    if (bad) {
      el.setCustomValidity(el.name === 'contact' ? 'Введите телефон или @username' : 'Заполните поле');
      el.reportValidity();
      el.oninput = () => el.setCustomValidity('');
      return;
    }
  }
  for (const key of Object.keys(fields)) fields[key] = fields[key].trim();
  lastForm = { fields, kind, title: $('#modal-title').textContent };
  let lines = [
    titles[kind],
    fields.company ? 'Заведение — ' + fields.company : 'Курс — ' + courses[fields.course].title,
    'Имя — ' + fields.first,
    fields.contact && 'Связь — ' + fields.contact,
    fields.time && 'Удобное время — ' + fields.time,
    fields.note,
  ]
    .filter(Boolean)
    .join('\n');
  show(
    'Текст готов',
    `<p>Скопируйте текст и отправьте его в чате с ботом академии.</p><textarea id="draft" aria-label="Ваш текст" rows="8"></textarea><div class="actions">${action('Скопировать', 'copy', 'primary', '')}${ext(bot, 'Бот академии')}</div><a class="link file" download="shake-work.txt">Скачать текст ${icon('arrow')}</a>${action('Изменить данные', 'edit', 'link')}`,
  );
  $('#draft').value = lines;
  const refresh = () =>
    ($('.file').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent($('#draft').value));
  refresh();
  $('#draft').oninput = () => {
    refresh();
    $('[data-open="copy"]').textContent = 'Скопировать';
  };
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
  if (link && panel.open && !link.target && !link.download) panel.close();
  if (!button) return;
  const { open, cmd } = button.dataset;
  if (open === 'edit' && lastForm) {
    const { kind, title, fields } = lastForm;
    show(title, form(kind, Number(fields.course)));
    for (const [key, value] of Object.entries(fields))
      $('#request').elements.namedItem(key).value = value;
    return;
  }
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
