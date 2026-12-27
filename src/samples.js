import { courses } from '../content.js';
import { action } from './shared.js';
import { viewFor, pdfLink, leaf, inside } from '../book.js';
export function samplePair(n) {
  const pending = courses[n].pending;
  return `${pending ? '<p class="sampleNote">Программа скоро появится. Здесь можно рассмотреть оба сертификата.</p>' : ''}${[
    false,
    true,
  ]
    .map(
      (gift) => `
 <article class="sampleRow" id="${gift ? 'presentSample' : 'courseSample'}">
 <div class="sampleCopy"><h3>${gift ? 'Подарочный сертификат' : 'Сертификат за курс'}</h3>
 <p>${gift ? 'Внутри можно написать пожелание, указать имя получателя и срок действия подарка.' : 'На развороте есть место для имени, результата итоговой работы и подписи наставника.'}</p>
 <div class="sampleLinks"><a class="link" href="${viewFor(n, gift)}" aria-label="Рассмотреть ${gift ? 'подарочный сертификат' : 'сертификат за курс'}">Рассмотреть</a>
 ${pdfLink(n, gift, 'link')}</div>
 </div><a class="solo" tabindex="-1" aria-hidden="true" href="${viewFor(n, gift)}">${leaf(n, gift, 'front')}</a><a class="pages" tabindex="-1" href="${viewFor(n, gift)}#spread" aria-hidden="true">${inside(n, gift)}</a>
 </article>`,
    )
    .join('')}
 ${pending ? '' : action('Узнать о подарке', 'present' + n, 'primary', 'gift')}`;
}
