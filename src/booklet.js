import { courses } from '../content.js';
import { viewFor, pdfLink, leaf, inside, outside } from '../book.js';
export function booklet(n, gift, back = false) {
  const label = gift ? 'Подарочный сертификат' : 'Сертификат за курс';
  const screen = `<div class="watchTop"><a class="logo" href="index.html?course=${courses[n].id}#certificate">Шейк<b>&amp;</b>Ворк</a>
 <div class="watchMenu"><a ${gift ? '' : 'aria-current="page"'} href="${viewFor(n, false)}">За курс</a><a ${gift ? 'aria-current="page"' : ''} href="${viewFor(n, true)}">В подарок</a></div>
 ${pdfLink(n, gift, 'downloadBook')}</div>
 <div class="watchRow"><h1>${label}</h1><div class="watchTools">${courses.map((c, i) => `<button data-index="${i}" aria-pressed="${i === n}">${c.name}</button>`).join('')}</div></div>
 <div class="watchArea"><div class="showBooks"><div class="solo">${leaf(n, gift, back ? 'back' : 'front')}</div><div id="spread">${inside(n, gift)}</div></div>
 <div class="watchFoot"><button data-side="front" aria-pressed="${!back}">Лицевая обложка</button><button data-side="back" aria-pressed="${back}">Оборот обложки</button></div></div>
 <p class="printTip">${n > 1 ? 'Программа курса скоро появится. ' : ''}А4, двусторонняя печать по короткому краю · После сгиба — книжечка А5</p>`;
  return { screen, print: outside(n, gift) + inside(n, gift) };
}
