import { action, ext, bot } from './shared.js';
import { courses } from '../content.js';
const $ = (selector) => document.querySelector(selector);
export const titles = {
  signup: 'Запись на курс',
  review: 'Оставить отзыв',
  question: 'Задать вопрос',
  partner: 'Предложить сотрудничество',
};
export const choose = (n, field = 'course', activeOnly = false) =>
  `<label>Курс<select name="${field}">${courses.map((c, i) => (activeOnly && c.pending ? '' : `<option value="${i}" ${n === i ? 'selected' : ''}>${c.title}${c.pending ? ' · Скоро будет' : ''}</option>`)).join('')}</select></label>`;
export function form(key, n) {
  const review = key === 'review',
    signup = key === 'signup',
    partner = key === 'partner';
  return `<form novalidate id="request" data-kind="${key}">
 ${partner ? '<label>Заведение<input name="company" autocomplete="organization" maxlength="120" required placeholder="Название и город"></label>' : choose(n, 'course', signup || review)}
 <label>Имя<input name="first" autocomplete="given-name" required minlength="2" maxlength="80" placeholder="Как к вам обращаться"></label>
 ${!review ? '<label>Телефон или Telegram<input name="contact" required minlength="5" maxlength="60" autocapitalize="off" spellcheck="false" placeholder="+7 или @username"></label>' : ''}
 ${signup ? '<label>Удобное время<select name="time"><option>Будни днём</option><option>Будни вечером</option><option>Выходные</option><option>Любое время</option></select></label>' : ''}
 <label>${review ? 'Текст отзыва' : partner ? 'Ваше предложение' : signup ? 'Комментарий (необязательно)' : 'Вопрос'}<textarea maxlength="1500" name="note" ${signup ? '' : 'required'} placeholder="${signup ? 'Что важно учесть при подборе группы?' : 'Напишите несколько слов'}"></textarea></label>
 <p class="notice">Вы сможете проверить текст и отправить его координатору в Telegram.</p><button class="primary" type="submit">Подготовить ${review ? 'отзыв' : signup ? 'заявку' : 'сообщение'}</button>
 </form>`;
}

function flag(field, message) {
  const note = document.createElement('span');
  note.className = 'errorText';
  note.id = 'error-' + field.name;
  note.textContent = message;
  field.setAttribute('aria-invalid', 'true');
  field.setAttribute('aria-describedby', note.id);
  field.after(note);
}
function clearError(field) {
  if (!field.hasAttribute('aria-invalid')) return;
  document.getElementById(field.getAttribute('aria-describedby'))?.remove();
  field.removeAttribute('aria-invalid');
  field.removeAttribute('aria-describedby');
}
export function attachForms(panel, show) {
  let lastForm = null;
  panel.addEventListener('close', () => {
    if (!panel.open) lastForm = null;
  });
  panel.addEventListener('input', (e) => clearError(e.target));
  panel.addEventListener('submit', (e) => {
    e.preventDefault();
    const form = e.target,
      fields = Object.fromEntries(new FormData(form)),
      kind = form.dataset.kind;
    for (const el of form.querySelectorAll('[required]')) {
      clearError(el);
      const value = el.value.trim();
      const bad =
        !value ||
        value.length < el.minLength ||
        (el.name === 'contact' &&
          !(
            /^@[a-zA-Z][a-zA-Z0-9_]{4,31}$/.test(el.value.trim()) ||
            (/^\+?[0-9() -]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, '')))
          ));
      if (bad) {
        flag(
          el,
          el.name === 'contact'
            ? 'Введите телефон или имя в Telegram с символом @.'
            : value
              ? 'Введите не меньше двух символов.'
              : 'Заполните это поле.',
        );
        continue;
      }
    }
    const firstError = form.querySelector('[aria-invalid=true]');
    if (firstError) {
      firstError.focus();
      return;
    }
    for (const key of Object.keys(fields)) fields[key] = fields[key].trim();
    lastForm = { fields, kind, title: $('#modal-title').textContent };
    const lines = [
      lastForm.title,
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
      `<p>Скопируйте текст и отправьте его в чате с ботом академии.</p><textarea id="draft" aria-label="Ваш текст" rows="8"></textarea><div class="actions">${action('Скопировать', 'copy', 'primary')}${ext(bot, 'Бот академии')}</div><a class="link file" download="shake-work.txt">Скачать текст</a>${action('Изменить данные', 'edit', 'link')}`,
    );
    $('#draft').value = lines;
    $('[data-open="copy"]').setAttribute('aria-live', 'polite');
    const refresh = () => {
      const value = $('#draft').value;
      $('.file').href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(value);
      $('[data-open="copy"]').disabled = !value.trim();
    };
    refresh();
    $('#draft').oninput = () => {
      refresh();
      $('[data-open="copy"]').textContent = 'Скопировать';
    };
  });

  return function edit() {
    if (lastForm) {
      const { kind, title, fields } = lastForm;
      show(title, form(kind, Number(fields.course)));
      for (const [key, value] of Object.entries(fields))
        $('#request').elements.namedItem(key).value = value;
      return;
    }
  };
}
