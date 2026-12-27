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
  viewer.innerHTML = `<div class="watchTop"><a class="logo" href="index.html?course=${courses[n].id}#certificate">Шейк<b>&amp;</b>Ворк</a>
 <div class="watchMenu"><a ${gift ? '' : 'aria-current="page"'} href="${viewFor(n, false)}">За курс</a><a ${gift ? 'aria-current="page"' : ''} href="${viewFor(n, true)}">В подарок</a></div>
 ${pdfLink(n, gift, 'downloadBook', '↓')}</div>
 <div class="watchRow"><h1>${label}</h1><div class="watchTools">${courses.map((c, i) => `<button data-index="${i}" aria-pressed="${i === n}">${c.name}</button>`).join('')}</div></div>
 <div class="watchArea"><div class="showBooks"><div class="solo">${leaf(n, gift, back ? 'back' : 'front')}</div><div id="spread">${inside(n, gift)}</div></div>
 <div class="watchFoot"><button data-side="front" aria-pressed="${!back}">Лицевая обложка</button><button data-side="back" aria-pressed="${back}">Оборот обложки</button></div></div>
 <p class="printTip">${n > 1 ? 'Программа курса скоро появится. ' : ''}А4, двусторонняя печать по короткому краю · После сгиба — книжечка А5</p>`;
  printed.innerHTML = outside(n, gift) + inside(n, gift);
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
  if (n !== active || !viewer.firstChild) {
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
