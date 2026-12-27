import { courses } from './content.js';
import { viewFor } from './book.js';
import { booklet } from './src/booklet.js';
const gift = document.body.dataset.kind === 'gift';
const params = new URLSearchParams(location.search);
const root = document.documentElement;
root.dataset.theme = 'amber';
const viewer = document.querySelector('.watch'),
  printed = document.querySelector('.prints');
let active = Math.max(
    0,
    courses.findIndex((c) => c.id === params.get('course')),
  ),
  back = false;
function displayBooks() {
  const n = active,
    label = gift ? 'Подарочный сертификат' : 'Сертификат за курс';
  document.title = label + ' · ' + courses[n].name + ' · Шейк&Ворк';

  const { screen, print } = booklet(n, gift, back);
  viewer.innerHTML = screen;
  printed.innerHTML = print;
}
viewer.addEventListener('click', (event) => {
  const choice = event.target.closest('button');
  if (!choice) return;
  if (choice.dataset.index !== undefined) {
    active = Number(choice.dataset.index);
    back = false;
    if (location.protocol === 'file:') {
      location.hash = 'course-' + courses[active].id;
    } else history.replaceState(null, '', viewFor(active, gift));
  } else back = choice.dataset.side === 'back';
  displayBooks();
  viewer
    .querySelector(
      choice.dataset.side
        ? '[data-side="' + choice.dataset.side + '"]'
        : '[data-index="' + active + '"]',
    )
    .focus({ preventScroll: true });
});
function syncSelection() {
  const id = location.hash.startsWith('#course-') ? location.hash.slice(8) : params.get('course');
  const n = Math.max(
    0,
    courses.findIndex((course) => course.id === id),
  );
  if (n !== active || !viewer.firstChild || !viewer.dataset.ready) {
    viewer.dataset.ready = 'true';
    active = n;
    back = false;
    displayBooks();
  }
}
window.addEventListener('hashchange', syncSelection);
syncSelection();
if (location.hash === '#spread')
  document.fonts.ready.then(() =>
    document.getElementById('spread').scrollIntoView({ behavior: 'instant' }),
  );
