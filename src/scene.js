// The responsive picture stays visible until a video frame can actually play.
export function attachScene() {
  const scene = document.querySelector('[data-scene]');
  const video = scene.querySelector('video');
  const compact = matchMedia('(max-width: 700px), (max-height: 500px) and (max-width: 950px)');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const hero = document.querySelector('.hero');
  const home = hero.contains(scene);
  let heroVisible = true;
  let source = '';
  let lastAttempt = '';
  function update() {
    const visible =
      (!home || heroVisible) && !document.hidden && !document.querySelector('dialog[open]');
    const allow = !reduced.matches && !navigator.connection?.saveData;
    hero.classList.toggle('still', !heroVisible || !visible || !allow);
    if (!visible || !allow) {
      video.pause();
      if (!allow) scene.classList.remove('playing');
      return;
    }
    const next = 'motion/' + scene.dataset.scene + (compact.matches ? '-small' : '') + '.mp4';
    if (source !== next) {
      scene.classList.remove('playing');
      source = next;
      video.muted = true;
      video.src = next;
    }
    if (!video.paused || lastAttempt === next) return;
    lastAttempt = next;
    video
      .play()
      .catch((error) => {
        if (error.name !== 'AbortError' && source === next) scene.classList.remove('playing');
      })
      .finally(() => {
        if (lastAttempt === next) lastAttempt = '';
      });
  }
  video.addEventListener('playing', () => scene.classList.add('playing'));
  video.addEventListener('error', () => scene.classList.remove('playing'));
  if ('IntersectionObserver' in window && 'ResizeObserver' in window) {
    // The fixed header can cover the bottom edge of the hero at an anchor.
    const header = document.querySelector('header');
    let observer;
    function observeHero() {
      observer?.disconnect();
      observer = new IntersectionObserver(
        ([entry]) => {
          heroVisible = entry.isIntersecting && entry.intersectionRect.height > 1;
          update();
        },
        { rootMargin: `-${header.offsetHeight + 1}px 0px 0px 0px` },
      );
      observer.observe(hero);
    }
    observeHero();
    new ResizeObserver(observeHero).observe(header);
  }
  compact.addEventListener('change', update);
  reduced.addEventListener('change', update);
  navigator.connection?.addEventListener('change', update);
  document.addEventListener('visibilitychange', update);
  window.addEventListener('pageshow', update);
  new MutationObserver(update).observe(document.querySelector('dialog'), {
    attributes: true,
    attributeFilter: ['open'],
  });
  update();
}
